"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "../data/portfolio";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      return; // Clipboard blocked: the address is still a mailto link.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <span className="copy-email">
      <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      <button type="button" onClick={handleCopy} aria-label="Copy email address">
        {copied ? "Copied" : "Copy"}
      </button>
    </span>
  );
}
