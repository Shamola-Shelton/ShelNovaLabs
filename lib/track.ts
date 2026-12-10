type Gtag = (command: "event", name: string, params?: Record<string, string | number>) => void;

/** Sends an analytics event when Google Analytics is configured; otherwise does nothing. */
export function track(name: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") gtag("event", name, params);
}
