"use client";

import { Analytics } from "@vercel/analytics/next";
import type { BeforeSendEvent } from "@vercel/analytics";
import { useSyncExternalStore } from "react";

export const OWNER_ANALYTICS_OPT_OUT_KEY = "sahil-owner-analytics-opt-out-v1";
export const OWNER_ANALYTICS_OPT_OUT_VALUE = "1";
export const OWNER_ANALYTICS_ROUTE = "/owner-analytics";

function isOwnerAnalyticsPath(pathname: string): boolean {
  return pathname === OWNER_ANALYTICS_ROUTE || pathname.startsWith(`${OWNER_ANALYTICS_ROUTE}/`);
}

export function isVercelAppHost(hostname: string): boolean {
  const normalized = hostname.trim().toLowerCase().replace(/\.$/u, "");
  return normalized.length > ".vercel.app".length && normalized.endsWith(".vercel.app");
}

function hasOwnerOptOut(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    return window.localStorage.getItem(OWNER_ANALYTICS_OPT_OUT_KEY) === OWNER_ANALYTICS_OPT_OUT_VALUE;
  } catch {
    // Storage can be disabled or blocked. Keep public visitors opted in.
    return false;
  }
}

export function beforeSend(event: BeforeSendEvent): BeforeSendEvent | null {
  let eventUrl: URL;

  try {
    eventUrl = new URL(
      event.url,
      typeof window === "undefined" ? "https://sahil-analytics.invalid" : window.location.href,
    );
  } catch {
    return null;
  }

  if (isOwnerAnalyticsPath(eventUrl.pathname)) {
    return null;
  }

  if (typeof window !== "undefined" && isOwnerAnalyticsPath(window.location.pathname)) {
    return null;
  }

  const privacyControl = typeof navigator !== "undefined" &&
    "globalPrivacyControl" in navigator && navigator.globalPrivacyControl === true;

  if (privacyControl || hasOwnerOptOut()) {
    return null;
  }

  eventUrl.search = "";
  eventUrl.hash = "";
  return { ...event, url: eventUrl.href };
}

const subscribeToNothing = () => () => {};

export default function VercelAnalytics() {
  // The first browser render has to match the exported HTML, which has no analytics.
  // Checking window during render made React rebuild the page and drop the saved theme.
  const isVercelHost = useSyncExternalStore(
    subscribeToNothing,
    () => isVercelAppHost(window.location.hostname),
    () => false,
  );

  if (!isVercelHost) {
    return null;
  }

  return <Analytics beforeSend={beforeSend} />;
}
