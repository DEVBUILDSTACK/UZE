"use client";

import { useEffect } from "react";

/**
 * Content Desk Command Center — deep link out to the C3 hub console.
 *
 * The module lives in the console (super-admin-panel), off its left nav.
 * This route performs a full-page navigation to the console's
 * content-performance route; the destination URL comes from configuration
 * (NEXT_PUBLIC_CONTENT_PERFORMANCE_URL), never a hard-coded host. There is
 * no embedded view of the console here — no iframe, no copied module.
 */
const PANEL_URL =
  process.env.NEXT_PUBLIC_CONTENT_PERFORMANCE_URL ??
  "http://localhost:3000/content-performance";

export default function C3ContentPerformance() {
  useEffect(() => {
    window.location.href = PANEL_URL;
  }, []);

  return (
    <>
      <p className="c3-eyebrow">C3 Admin Hub</p>
      <h1>Content Desk Command Center</h1>
      <p className="c3-muted">
        Opening the Content Desk Command Center module in the C3 hub console — loop
        state and gates, outcomes by handle, AI expenditure, and the deploy
        interface. If the console does not open on its own,{" "}
        <a href={PANEL_URL}>continue to the module</a>.
      </p>
    </>
  );
}
