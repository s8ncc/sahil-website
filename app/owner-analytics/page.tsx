import type { Metadata } from "next";
import OwnerAnalyticsPanel from "./owner-analytics-panel";

export const metadata: Metadata = {
  title: "Not found — Sahil Singh",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OwnerAnalyticsPage() {
  return (
    <main className="owner-analytics" aria-labelledby="owner-analytics-title">
      <OwnerAnalyticsPanel />
    </main>
  );
}
