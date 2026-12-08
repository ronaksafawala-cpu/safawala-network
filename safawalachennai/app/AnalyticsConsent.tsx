"use client";

import { useEffect, useState } from "react";

const preferenceKey = "safawala-analytics";
const inquiryEvent = "safawala:whatsapp-inquiry";

export default function AnalyticsConsent({ measurementId }: { measurementId: string }) {
  const [preference, setPreference] = useState<string | null>(null);
  const [showOptions, setShowOptions] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(preferenceKey);
      setPreference(saved === "accept" || saved === "decline" ? saved : "unset");
    } catch {
      setPreference("unset");
    }
  }, []);

  useEffect(() => {
    if (preference !== "accept") return;

    const analytics = window as Window & { dataLayer?: unknown[] };
    analytics.dataLayer ??= [];
    function gtag(..._args: unknown[]) {
      analytics.dataLayer?.push(arguments);
    }

    const pageLocation = window.location.origin + window.location.pathname;
    gtag("js", new Date());
    gtag("config", measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: pageLocation,
      page_referrer: "",
    });
    gtag("event", "page_view", { page_location: pageLocation, page_referrer: "" });

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
    document.head.appendChild(script);

    const trackInquiry = () => gtag("event", "whatsapp_inquiry_click", {
      page_location: window.location.origin + window.location.pathname,
      page_referrer: "",
    });
    window.addEventListener(inquiryEvent, trackInquiry);

    return () => {
      window.removeEventListener(inquiryEvent, trackInquiry);
      script.remove();
    };
  }, [measurementId, preference]);

  function choose(choice: "accept" | "decline") {
    const withdrawing = choice === "decline" && preference === "accept";
    try {
      window.localStorage.setItem(preferenceKey, choice);
    } catch {
      // Storage may be blocked. Consent then applies for this page only.
    }
    if (withdrawing) {
      Object.assign(window, { ["ga-disable-" + measurementId]: true });
      for (const cookie of document.cookie.split(";")) {
        const name = cookie.trim().split("=")[0];
        if (name === "_ga" || name.startsWith("_ga_")) {
          const hostname = window.location.hostname;
          document.cookie = name + "=; Max-Age=0; Path=/";
          document.cookie = name + "=; Max-Age=0; Path=/; Domain=" + hostname;
          if (hostname.startsWith("www.")) {
            document.cookie = name + "=; Max-Age=0; Path=/; Domain=" + hostname.slice(4);
          }
        }
      }
      window.location.reload();
    }
    setPreference(choice);
    setShowOptions(false);
  }

  if (preference === null) return null;
  if (preference !== "unset" && !showOptions) {
    return <aside className="analytics-preference"><button type="button" onClick={() => setShowOptions(true)}>Cookie settings</button></aside>;
  }

  return (
    <aside className="analytics-preference" aria-label="Analytics preferences">
      <p>Allow optional analytics to help us improve this website? <a href="/privacy">Privacy policy</a></p>
      <div>
        <button type="button" onClick={() => choose("decline")}>Decline analytics</button>
        <button type="button" onClick={() => choose("accept")}>Allow analytics</button>
      </div>
    </aside>
  );
}
