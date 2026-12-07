"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GOOGLE_TAG_ID } from "@/lib/site";

export const OPEN_COOKIE_BANNER_EVENT = "open-cookie-banner";
const CONSENT_KEY = "cookie_consent_v1";

type Choice = "accepted" | "refused";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

function loadGoogleTag() {
  if (!GOOGLE_TAG_ID || document.getElementById("gtag-js")) return;
  const s = document.createElement("script");
  s.id = "gtag-js";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GOOGLE_TAG_ID)}`;
  document.head.appendChild(s);
  window.gtag("js", new Date());
  window.gtag("config", GOOGLE_TAG_ID);
}

function applyConsent(choice: Choice) {
  const value = choice === "accepted" ? "granted" : "denied";
  window.gtag("consent", "update", {
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
    analytics_storage: value,
  });
  if (choice === "accepted") loadGoogleTag();
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY) as Choice | null;
    if (stored) applyConsent(stored);
    else setVisible(true);

    const open = () => setVisible(true);
    window.addEventListener(OPEN_COOKIE_BANNER_EVENT, open);
    return () => window.removeEventListener(OPEN_COOKIE_BANNER_EVENT, open);
  }, []);

  const choose = (choice: Choice) => {
    localStorage.setItem(CONSENT_KEY, choice);
    applyConsent(choice);
    setVisible(false);
  };

  return (
    <div className={`cookie-banner${visible ? " visible" : ""}`} role="dialog" aria-label="Consentement aux cookies">
      <strong>Cookies</strong>
      <p style={{ margin: "6px 0 0" }}>
        Nous utilisons des cookies de mesure d&apos;audience et publicitaires (Google) uniquement avec votre accord.
        Vous pouvez accepter, refuser ou modifier votre choix à tout moment. <Link href="/cookies">En savoir plus</Link>
      </p>
      <div className="actions">
        <button className="btn" onClick={() => choose("accepted")}>Tout accepter</button>
        <button className="btn" onClick={() => choose("refused")}>Tout refuser</button>
      </div>
    </div>
  );
}
