import type { Metadata } from "next";
import LegalShell from "../../components/LegalShell";
import { BUSINESS as B } from "../../lib/legal";

export const metadata: Metadata = {
  title: "Datenschutzerklärung | GROOMS",
  description: "Datenschutzerklärung / Privacy policy of GROOMS, Berlin.",
  alternates: { canonical: "/datenschutz" },
};

export default function Datenschutz() {
  return (
    <LegalShell
      de={
        <>
          <h1 className="h2">Datenschutzerklärung</h1>
          <p>
            Wir nehmen den Schutz Ihrer personenbezogenen Daten ernst. Diese Erklärung zeigt, welche Daten wir bei der Nutzung
            dieser Website verarbeiten, wofür und welche Rechte Sie haben.
          </p>

          <h2>1. Verantwortlicher</h2>
          <p>
            {B.name}, Inhaber: {B.owner}
            <br />
            {B.street}, {B.postcodeCity}, {B.country}
            <br />
            E-Mail: <a href={`mailto:${B.email}`}>{B.email}</a> · Telefon: {B.phone}
          </p>

          <h2>2. Hosting und Server-Logdateien</h2>
          <p>
            Diese Website wird bei Vercel Inc. (USA) gehostet. Beim Aufruf werden technisch notwendige Daten (z. B. IP-Adresse,
            Datum und Uhrzeit, aufgerufene Seite, Browser) vorübergehend in Server-Logdateien verarbeitet, um die Seite
            auszuliefern und ihre Sicherheit zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
            Interesse an einem sicheren und stabilen Betrieb). Soweit Daten in die USA übermittelt werden, geschieht dies auf
            Grundlage von Standardvertragsklauseln und/oder des EU-US Data Privacy Framework.
          </p>

          <h2>3. Terminbuchung</h2>
          <p>
            Wenn Sie online einen Termin buchen, verarbeiten wir die von Ihnen eingegebenen Daten: Name, E-Mail-Adresse,
            Telefonnummer, optionale Anmerkungen sowie die gebuchte Leistung, Zeit und den Standort. Wir nutzen diese Daten,
            um Ihren Termin zu verwalten, Sie bei Änderungen zu erreichen (die Telefonnummer ist dafür erforderlich) und
            Ihnen eine Bestätigung zu senden. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Durchführung vorvertraglicher
            Maßnahmen bzw. des Vertrags).
          </p>
          <p>
            Die Buchungsdaten werden in einer Datenbank bei Supabase gespeichert. Wir speichern sie nur so lange, wie es für
            die Abwicklung erforderlich ist oder gesetzliche Aufbewahrungspflichten bestehen. Sie können jederzeit die Löschung
            Ihrer Daten verlangen.
          </p>

          <h2>4. E-Mails (Bestätigung, Erinnerung)</h2>
          <p>
            Zur Terminbestätigung, bei Änderungen oder Stornierungen und zur Erinnerung am Vortag senden wir Ihnen E-Mails.
            Der Versand erfolgt über unseren E-Mail-Anbieter Hostinger. Die Bestätigung enthält einen persönlichen Link, mit
            dem Sie Ihren Termin verwalten oder absagen können; bitte geben Sie diesen Link nicht weiter. Rechtsgrundlage ist
            Art. 6 Abs. 1 lit. b DSGVO.
          </p>

          <h2>5. Warteliste „Hair Profile“</h2>
          <p>
            Wenn Sie sich für die Warteliste eintragen, speichern wir Ihren Namen, Ihren Standort und Ihre E-Mail-Adresse, um
            Sie über den Start zu informieren. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die Sie
            jederzeit mit Wirkung für die Zukunft widerrufen können (formlos per E-Mail an {B.email}).
          </p>

          <h2>6. Cookies und lokale Speicherung</h2>
          <p>
            Wir verwenden keine Tracking- oder Werbe-Cookies und keine Analyse-Dienste. Im Speicher Ihres Browsers legen wir
            lediglich Ihre Einstellungen (Sprache und helles/dunkles Design) ab, damit sie erhalten bleiben; sie enthalten keine
            personenbezogenen Daten und werden nicht an uns übertragen. Für den geschützten Verwaltungsbereich der Website
            werden Anmelde-Cookies ausschließlich für befugte Mitarbeitende verwendet. Diese Zugriffe sind technisch
            erforderlich (§ 25 Abs. 2 TDDDG), eine Einwilligung ist hierfür nicht nötig.
          </p>

          <h2>7. Schriftarten</h2>
          <p>
            Die auf dieser Website verwendeten Schriftarten werden von unserem eigenen Server ausgeliefert. Es findet keine
            Verbindung zu Servern von Google oder anderen Schriftanbietern statt.
          </p>

          <h2>8. Externe Links</h2>
          <p>
            Wir verlinken auf Instagram sowie auf Kartendienste (z. B. Google Maps). Erst wenn Sie einen solchen Link anklicken,
            werden Daten an den jeweiligen Anbieter übertragen; für diese Verarbeitung gelten deren Datenschutzbestimmungen.
          </p>

          <h2>9. Ihre Rechte</h2>
          <p>
            Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der
            Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen die Verarbeitung auf Grundlage
            berechtigter Interessen (Art. 21). Eine erteilte Einwilligung können Sie jederzeit widerrufen. Wenden Sie sich
            dazu an {B.email}.
          </p>
          <p>
            Sie haben außerdem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren, z. B. bei der Berliner
            Beauftragten für Datenschutz und Informationsfreiheit (www.datenschutz-berlin.de).
          </p>

          <h2>10. Sicherheit</h2>
          <p>
            Diese Website nutzt eine verschlüsselte Übertragung (HTTPS). Der Zugriff auf gespeicherte Buchungsdaten ist auf
            befugte Personen beschränkt.
          </p>

          <p className="legal-date">Stand: {B.updated}</p>
        </>
      }
      en={
        <>
          <h1 className="h2">Privacy policy</h1>
          <p className="bk-muted">The German version is the legally binding one. This translation is for convenience.</p>
          <p>
            We take the protection of your personal data seriously. This policy explains which data we process when you use
            this website, why, and what rights you have.
          </p>

          <h2>1. Controller</h2>
          <p>
            {B.name}, owner: {B.owner}
            <br />
            {B.street}, {B.postcodeCity}, {B.countryEn}
            <br />
            Email: <a href={`mailto:${B.email}`}>{B.email}</a> · Phone: {B.phone}
          </p>

          <h2>2. Hosting and server logs</h2>
          <p>
            This website is hosted by Vercel Inc. (USA). When you visit, technically necessary data (such as IP address, date
            and time, page requested, browser) is processed temporarily in server logs to deliver the page and keep it secure.
            Legal basis: Art. 6(1)(f) GDPR (legitimate interest in secure, stable operation). Where data is transferred to the
            USA, this is based on standard contractual clauses and/or the EU-US Data Privacy Framework.
          </p>

          <h2>3. Booking an appointment</h2>
          <p>
            When you book online, we process the data you enter: name, email address, phone number, optional notes, and the
            service, time and location you chose. We use it to manage your appointment, to reach you if something changes
            (this is why the phone number is required) and to send you a confirmation. Legal basis: Art. 6(1)(b) GDPR
            (steps prior to and performance of a contract).
          </p>
          <p>
            Booking data is stored in a database operated by Supabase. We keep it only as long as needed to handle your
            appointment or as long as legal retention duties apply. You can request deletion at any time.
          </p>

          <h2>4. Emails (confirmation, reminder)</h2>
          <p>
            We email you to confirm your appointment, about changes or cancellations, and a reminder the day before. Emails
            are sent through our email provider Hostinger. The confirmation contains a personal link to manage or cancel your
            appointment; please do not share it. Legal basis: Art. 6(1)(b) GDPR.
          </p>

          <h2>5. “Hair Profile” waitlist</h2>
          <p>
            If you join the waitlist, we store your name, location and email address to tell you when it launches. Legal basis:
            your consent (Art. 6(1)(a) GDPR), which you can withdraw at any time with effect for the future (informally, by
            email to {B.email}).
          </p>

          <h2>6. Cookies and local storage</h2>
          <p>
            We do not use tracking or advertising cookies or analytics services. Your browser only stores your preferences
            (language and light/dark theme) so they are remembered; they contain no personal data and are not sent to us. For
            the protected admin area, login cookies are used solely for authorised staff. These are technically necessary
            (§ 25(2) TDDDG), so no consent is required.
          </p>

          <h2>7. Fonts</h2>
          <p>
            The fonts used on this website are served from our own server. No connection is made to Google or any other font
            provider.
          </p>

          <h2>8. External links</h2>
          <p>
            We link to Instagram and to map services (for example Google Maps). Data is only sent to those providers once you
            click such a link; their privacy policies apply to that processing.
          </p>

          <h2>9. Your rights</h2>
          <p>
            You have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing
            (Art. 18), data portability (Art. 20) and to object to processing based on legitimate interests (Art. 21). You may
            withdraw consent at any time. Contact {B.email}. You also have the right to lodge a complaint with a supervisory
            authority, for example the Berlin Commissioner for Data Protection and Freedom of Information
            (www.datenschutz-berlin.de).
          </p>

          <h2>10. Security</h2>
          <p>This website uses encrypted transmission (HTTPS). Access to stored booking data is limited to authorised persons.</p>

          <p className="legal-date">Last updated: {B.updatedEn}</p>
        </>
      }
    />
  );
}
