import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, PUBLISHER } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez l'équipe de Paris Sportifs Agréés pour toute question, correction ou demande relative à vos données personnelles.",
  alternates: { canonical: "/contact" },
};
export default function ContactPage() {
  return (
    <>
      <h1>Contact</h1>
      <p className="lead">
        Une question, une correction à signaler ou une demande concernant vos données personnelles ? Écrivez-nous.
      </p>

      <div className="card" style={{ maxWidth: 640 }}>
        <p>
          <strong>E-mail :</strong> <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          {PUBLISHER.address && (
            <>
              <br />
              <strong>Adresse postale :</strong> {[PUBLISHER.name, PUBLISHER.address].filter(Boolean).join(", ")}
            </>
          )}
          {PUBLISHER.phone && (
            <>
              <br />
              <strong>Téléphone :</strong> {PUBLISHER.phone}
            </>
          )}
        </p>

        <form action={`mailto:${CONTACT_EMAIL}`} method="post" encType="text/plain">
          <label htmlFor="name">Nom</label>
          <input id="name" name="nom" type="text" required />
          <label htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" required />
          <label htmlFor="subject">Objet</label>
          <select id="subject" name="objet">
            <option>Question générale</option>
            <option>Signaler une erreur</option>
            <option>Données personnelles (RGPD)</option>
            <option>Partenariat</option>
          </select>
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={6} required />
          <p style={{ fontSize: 13, color: "var(--muted)" }}>
            Vos données sont utilisées uniquement pour répondre à votre demande. Voir notre{" "}
            <Link href="/confidentialite">politique de confidentialité</Link>.
          </p>
          <button className="btn" type="submit">Envoyer</button>
        </form>
      </div>

      <p style={{ marginTop: 24 }}>
        Nous ne sommes pas un opérateur de jeux : pour toute question concernant votre compte joueur, contactez
        directement le service client de l'opérateur concerné.
      </p>
    </>
  );
}
