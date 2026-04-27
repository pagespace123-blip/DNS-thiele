const STEPS = [
  {
    n: "01",
    title: "Kostenlose Beratung vor Ort",
    desc: "Bastian Thiele kommt persönlich zu Ihnen. Wir analysieren Ihre Situation — kostenlos und unverbindlich.",
  },
  {
    n: "02",
    title: "Individuelle Planung",
    desc: "Maßgeschneidertes Sicherheitskonzept. Transparente Festpreis-Angebote, ehrliche Empfehlungen.",
  },
  {
    n: "03",
    title: "Installation & Support",
    desc: "Professionelle Installation an einem Tag. Danach: 24/7 erreichbar — auch nach der Inbetriebnahme.",
  },
];

export function Process() {
  return (
    <section
      id="prozess"
      className="relative py-24 sm:py-32 bg-[color-mix(in_oklab,var(--navy-deep)_85%,black)]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <div className="reveal inline-flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-gold" />
              <span className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">
                So arbeiten wir
              </span>
            </div>
            <h2
              className="reveal text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
              data-delay="100"
            >
              Drei Schritte zu echter Sicherheit.
            </h2>
            <p className="reveal mt-5 text-foreground/70" data-delay="200">
              Klar, transparent und ohne Risiko. Sie entscheiden, was am Ende
              umgesetzt wird — wir liefern eine ehrliche Empfehlung.
            </p>
            <a
              href="tel:05605929315"
              className="reveal mt-8 inline-flex items-center gap-2 btn-gold rounded-full px-6 py-3 text-sm"
              data-delay="300"
            >
              Beratungstermin vereinbaren
            </a>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-1 gap-5">
            {STEPS.map((s, i) => (
              <div
                key={s.n}
                className="reveal relative bg-[var(--card)] border-l-4 border-gold rounded-md p-7 sm:p-8 flex gap-6"
                data-delay={`${i * 120}`}
              >
                <div className="font-display text-5xl sm:text-6xl font-extrabold text-gold/30 leading-none flex-shrink-0">
                  {s.n}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm sm:text-base text-foreground/75 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
