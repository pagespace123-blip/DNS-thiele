import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title: "Datenschutzerklärung — DNS-Thiele Sicherheitstechnik" },
      { name: "description", content: "Datenschutzerklärung gemäß DSGVO für DNS-Thiele Sicherheitstechnik & Einbruchschutz, Kaufungen." },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Datenschutzerklärung — DNS-Thiele Sicherheitstechnik" },
      { property: "og:description", content: "Informationen zur Verarbeitung personenbezogener Daten gemäß DSGVO." },
    ],
  }),
  component: DatenschutzPage,
});

function DatenschutzPage() {
  return (
    <main className="relative min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-6">
        <Link to="/" className="text-sm text-electric hover:underline">← Zurück zur Startseite</Link>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-gradient mt-6 mb-10">
          Datenschutzerklärung
        </h1>

        <div className="space-y-8 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">1. Datenschutz auf einen Blick</h2>
            <p>
              Die folgenden Hinweise geben einen einfachen Überblick darüber,
              was mit Ihren personenbezogenen Daten passiert, wenn Sie diese
              Website besuchen. Personenbezogene Daten sind alle Daten, mit
              denen Sie persönlich identifiziert werden können.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
              2. Verantwortliche Stelle
            </h2>
            <p>
              Verantwortlich für die Datenverarbeitung auf dieser Website ist:<br /><br />
              DNS-Thiele Sicherheitstechnik & Einbruchschutz<br />
              Bastian Thiele<br />
              Rieckswiesen 4<br />
              34260 Kaufungen<br />
              Telefon: <a href="tel:05605929315" className="text-electric hover:underline">05605 929315</a><br />
              E-Mail: <a href="mailto:info@dnsthiele.de" className="text-electric hover:underline">info@dnsthiele.de</a>
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
              3. Erfassung allgemeiner Informationen
            </h2>
            <p>
              Wenn Sie auf unsere Website zugreifen, werden automatisch
              Informationen allgemeiner Natur erfasst (Server-Logfiles). Diese
              umfassen u. a. Browsertyp, Betriebssystem, Domainnamen Ihres
              Internet-Service-Providers, IP-Adresse und ähnliches. Die
              Verarbeitung erfolgt gemäß Art. 6 Abs. 1 lit. f DSGVO auf Basis
              unseres berechtigten Interesses an einer fehlerfreien Darstellung
              und der Sicherheit unserer Website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
              4. SSL- bzw. TLS-Verschlüsselung
            </h2>
            <p>
              Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der
              Übertragung vertraulicher Inhalte eine SSL- bzw.
              TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie
              an „https://" in der Adresszeile Ihres Browsers.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
              5. Kontaktaufnahme
            </h2>
            <p>
              Wenn Sie uns per Telefon, E-Mail oder Kontaktformular
              kontaktieren, werden Ihre Angaben zur Bearbeitung der Anfrage und
              für den Fall von Anschlussfragen bei uns gespeichert.
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO
              (Vertragsanbahnung) bzw. Art. 6 Abs. 1 lit. f DSGVO
              (berechtigtes Interesse an der Beantwortung Ihrer Anfrage).
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
              6. Google Maps
            </h2>
            <p>
              Diese Website nutzt den Kartendienst Google Maps der Google
              Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland.
              Beim Aufruf werden Ihre IP-Adresse und ggf. weitere Informationen
              an Google übertragen. Weitere Informationen finden Sie in der
              Datenschutzerklärung von Google:{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="text-electric hover:underline">
                policies.google.com/privacy
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
              7. Ihre Rechte
            </h2>
            <p>
              Sie haben jederzeit das Recht auf Auskunft (Art. 15 DSGVO),
              Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO),
              Einschränkung der Verarbeitung (Art. 18 DSGVO),
              Datenübertragbarkeit (Art. 20 DSGVO) und Widerspruch (Art. 21
              DSGVO). Zudem können Sie sich bei einer
              Datenschutz-Aufsichtsbehörde beschweren.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
              8. Speicherdauer
            </h2>
            <p>
              Personenbezogene Daten werden nur so lange gespeichert, wie es
              für die Erfüllung des jeweiligen Zwecks erforderlich ist oder
              gesetzliche Aufbewahrungspflichten dies vorsehen.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
              9. Aktualität dieser Datenschutzerklärung
            </h2>
            <p>
              Wir behalten uns vor, diese Datenschutzerklärung anzupassen,
              damit sie stets den aktuellen rechtlichen Anforderungen entspricht.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
