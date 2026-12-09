import type { Metadata } from "next";
import LegalShell from "../../components/LegalShell";
import { BUSINESS as B } from "../../lib/legal";

export const metadata: Metadata = {
  title: "Impressum | GROOMS",
  description: "Impressum / Legal notice of GROOMS, Berlin.",
  alternates: { canonical: "/impressum" },
};

export default function Impressum() {
  return (
    <LegalShell
      de={
        <>
          <h1 className="h2">Impressum</h1>

          <h2>Angaben gemäß § 5 DDG</h2>
          <p>
            {B.name}
            <br />
            Inhaber: {B.owner}
            <br />
            {B.street}
            <br />
            {B.postcodeCity}
            <br />
            {B.country}
          </p>

          <h2>Kontakt</h2>
          <p>
            Telefon: <a href={`tel:${B.phone.replace(/\s/g, "")}`}>{B.phone}</a>
            <br />
            E-Mail: <a href={`mailto:${B.email}`}>{B.email}</a>
          </p>

          <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
          <p>
            {B.owner}
            <br />
            {B.street}, {B.postcodeCity}
          </p>

          <h2>Verbraucherstreitbeilegung</h2>
          <p>
            Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle teilzunehmen.
          </p>

          <h2>Haftung für Inhalte</h2>
          <p>
            Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich.
            Wir sind jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen. Bei
            Bekanntwerden von Rechtsverletzungen entfernen wir entsprechende Inhalte umgehend.
          </p>

          <h2>Haftung für Links</h2>
          <p>
            Unser Angebot enthält Links zu externen Websites Dritter (z. B. Instagram), auf deren Inhalte wir keinen Einfluss
            haben. Für diese fremden Inhalte übernehmen wir keine Gewähr; verantwortlich ist stets der jeweilige Anbieter.
          </p>

          <h2>Urheberrecht</h2>
          <p>
            Die durch uns erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Eine
            Vervielfältigung oder Verwendung bedarf unserer schriftlichen Zustimmung.
          </p>

          <p className="legal-date">Stand: {B.updated}</p>
        </>
      }
      en={
        <>
          <h1 className="h2">Legal notice (Impressum)</h1>
          <p className="bk-muted">The German version is the legally binding one. This translation is for convenience.</p>

          <h2>Information pursuant to § 5 DDG</h2>
          <p>
            {B.name}
            <br />
            Owner: {B.owner}
            <br />
            {B.street}
            <br />
            {B.postcodeCity}
            <br />
            {B.countryEn}
          </p>

          <h2>Contact</h2>
          <p>
            Phone: <a href={`tel:${B.phone.replace(/\s/g, "")}`}>{B.phone}</a>
            <br />
            Email: <a href={`mailto:${B.email}`}>{B.email}</a>
          </p>

          <h2>Responsible for content (§ 18 (2) MStV)</h2>
          <p>
            {B.owner}
            <br />
            {B.street}, {B.postcodeCity}
          </p>

          <h2>Consumer dispute resolution</h2>
          <p>We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.</p>

          <h2>Liability for content and links</h2>
          <p>
            We are responsible for our own content under general law. We are not obliged to monitor third-party information
            that is transmitted or stored, and we remove infringing content promptly once we become aware of it. Our site links
            to external websites (for example Instagram) whose content we do not control; the respective provider is
            responsible for it.
          </p>

          <h2>Copyright</h2>
          <p>
            Content and works created by us are subject to German copyright law. Any reproduction or use requires our
            written consent.
          </p>

          <p className="legal-date">Last updated: {B.updatedEn}</p>
        </>
      }
    />
  );
}
