"use client";

import type { ReactNode } from "react";
import { OPEN_COOKIE_BANNER_EVENT } from "./CookieConsent";

export default function OpenCookiesLink({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <a
      href="#"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        window.dispatchEvent(new Event(OPEN_COOKIE_BANNER_EVENT));
      }}
    >
      {children}
    </a>
  );
}
