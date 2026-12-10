"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/**
 * One listener for the whole site. Conversion links are classified by where they
 * go, so new CTAs are tracked without extra markup. `data-track` overrides the
 * event name and `data-track-label` adds context.
 */
function classify(a: HTMLAnchorElement): string | null {
  if (a.dataset.track) return a.dataset.track;
  const href = a.getAttribute("href") ?? "";
  if (href.startsWith("/contact")) return "start_project";
  if (href.includes("wa.me/")) return "whatsapp";
  if (href.startsWith("mailto:")) return "email";
  if (href.includes("play.google.com")) return "play_store";
  return null;
}

export default function ClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const a = (event.target as Element | null)?.closest?.("a");
      if (!a) return;
      const name = classify(a);
      if (!name) return;
      track(`click_${name}`, {
        label: a.dataset.trackLabel ?? a.textContent?.trim().slice(0, 60) ?? "",
        page: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
