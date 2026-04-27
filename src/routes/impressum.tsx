import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { title: "Impressum — DNS-Thiele Sicherheitstechnik" },
      { name: "description", content: "Impressum und Anbieterkennzeichnung gemäß § 5 TMG für DNS-Thiele Sicherheitstechnik & Einbruchschutz, Kaufungen." },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Impressum — DNS-Thiele Sicherheitstechnik" },
      { property: "og:description", content: "Anbieterkennzeichnung gemäß § 5 TMG." },
    ],
  }),
  component: ImpressumPage,
});

function ImpressumPage() {
  return (
    <main className="relative min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-6">
        <Link to="/" className="text-sm text-electric hover:underline">← Zurück zur Startseite</Link>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-gradient mt-6 mb-10">
          Impressum
        </h1>

        <div className="space-y-8 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Angaben gemäß § 5 TMG</h2>
            <p>
              DNS-Thiele Sicherheitstechnik & Einbruchschutz<br />
              Inhaber: Bastian Thiele<br />
              Rieckswiesen 4<br />
              34260 Kaufungen<br />
              Deutschland
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Kontakt</h2>
            <p>
              Telefon: <a href="tel:05605929315" className="text-electric hover:underline">05605 929315</a><br />
              E-Mail: <a href="mailto:info@dnsthiele.de" className="text-electric hover:underline">info@dnsthiele.de</a><br />
              Web: <a href="https://dnsthiele.de" className="text-electric hover:underline">dnsthiele.de</a>
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Umsatzsteuer-ID</h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
              <em>[Bitte ergänzen]</em>
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
              Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
            </h2>
            <p>
              Bastian Thiele<br />
              Rieckswiesen 4<br />
              34260 Kaufungen
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">EU-Streitschlichtung</h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur
              Online-Streitbeilegung (OS) bereit:{" "}
              <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noreferrer" className="text-electric hover:underline">
                https://ec.europa.eu/consumers/odr/
              </a>
              <br />
              Unsere E-Mail-Adresse finden Sie oben im Impressum.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
              Verbraucherstreitbeilegung / Universalschlichtungsstelle
            </h2>
            <p>
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren
              vor einer Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Haftung für Inhalte</h2>
            <p>
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte
              auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach
              §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht
              verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
              überwachen oder nach Umständen zu forschen, die auf eine
              rechtswidrige Tätigkeit hinweisen.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Haftung für Links</h2>
            <p>
              Unser Angebot enthält Links zu externen Websites Dritter, auf deren
              Inhalte wir keinen Einfluss haben. Deshalb können wir für diese
              fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der
              verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber
              der Seiten verantwortlich.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">Urheberrecht</h2>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
              diesen Seiten unterliegen dem deutschen Urheberrecht.
              Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
              Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
              schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
