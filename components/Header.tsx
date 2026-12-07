"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HELPLINE, HELPLINE_URL, NAV_LINKS } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();

  return (
    <>
      <div className="legal-bar">
        <span className="badge-18">18+</span>
        Interdit aux mineurs. Les jeux d&apos;argent et de hasard peuvent être dangereux : pertes d&apos;argent, conflits
        familiaux, addiction… Retrouvez nos conseils sur{" "}
        <a href={HELPLINE_URL} target="_blank" rel="noopener">
          joueurs-info-service.fr
        </a>{" "}
        ({HELPLINE} – appel non surtaxé).
      </div>

      <header className="site-header">
        <div className="header-inner container">
          <Link className="logo" href="/">
            Paris Sportifs <span>Agréés</span>
          </Link>
          <nav className="main-nav" aria-label="Navigation principale">
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
