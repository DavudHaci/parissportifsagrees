import Link from "next/link";
import { HELPLINE } from "@/lib/site";
import OpenCookiesLink from "./OpenCookiesLink";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>Paris Sportifs Agréés</h4>
            <p>
              Comparateur indépendant d&apos;opérateurs de paris sportifs agréés par l&apos;ANJ. Nous ne proposons aucun
              jeu d&apos;argent et n&apos;acceptons aucune mise. Site financé par l&apos;affiliation.
            </p>
          </div>
          <div>
            <h4>Informations</h4>
            <ul>
              <li><Link href="/methodologie">Méthodologie</Link></li>
              <li><Link href="/a-propos">À propos</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/mentions-legales">Mentions légales</Link></li>
            </ul>
          </div>
          <div>
            <h4>Vos droits</h4>
            <ul>
              <li><Link href="/confidentialite">Politique de confidentialité</Link></li>
              <li><Link href="/cookies">Politique cookies</Link></li>
              <li><OpenCookiesLink>Gérer mes cookies</OpenCookiesLink></li>
              <li><Link href="/jeu-responsable">Jeu responsable</Link></li>
            </ul>
          </div>
        </div>
        <div className="mandatory-message">
          <span className="badge-18">18+</span>
          Les jeux d&apos;argent et de hasard peuvent être dangereux : pertes d&apos;argent, conflits familiaux,
          addiction… Retrouvez nos conseils sur joueurs-info-service.fr ({HELPLINE} – appel non surtaxé).
        </div>
        <p className="copyright">© {new Date().getFullYear()} Paris Sportifs Agréés – Interdit aux mineurs.</p>
      </div>
    </footer>
  );
}
