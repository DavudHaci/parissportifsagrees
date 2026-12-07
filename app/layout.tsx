import type { Metadata } from "next";
import type { ReactNode } from "react";
import AgeGate from "@/components/AgeGate";
import CookieConsent from "@/components/CookieConsent";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} : comparatif des opérateurs agréés ANJ en France`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Comparatif indépendant des opérateurs de paris sportifs agréés par l'Autorité nationale des jeux (ANJ). Réservé aux majeurs. Jouer comporte des risques.",
};

// Google Consent Mode v2 : tout est refusé tant que l'utilisateur n'a pas accepté (exigence UE / CNIL).
const consentDefaults = `
window.dataLayer = window.dataLayer || [];
window.gtag = function(){ window.dataLayer.push(arguments); };
window.gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500
});
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <script dangerouslySetInnerHTML={{ __html: consentDefaults }} />
      </head>
      <body>
        <Header />
        <main>
          <div className="container">{children}</div>
        </main>
        <Footer />
        <AgeGate />
        <CookieConsent />
      </body>
    </html>
  );
}
