type EventName =
  | "pattern_replay"
  | "pattern_copy_cli"
  | "pattern_copy_code"
  | "pattern_copy_prompt"
  | "sponsor_click"
  | "sponsor_checkout_start";

declare global {
  interface Window {
    umami?: { track: (name: string, data?: Record<string, string>) => void };
  }
}

export function initAnalytics() {
  const id = import.meta.env.VITE_UMAMI_WEBSITE_ID;
  if (!id || document.querySelector("script[data-website-id]")) return;
  const script = document.createElement("script");
  script.defer = true;
  script.src = "https://cloud.umami.is/script.js";
  script.dataset.websiteId = id;
  document.head.appendChild(script);
}

export function track(name: EventName, data?: Record<string, string>) {
  window.umami?.track(name, data);
}
