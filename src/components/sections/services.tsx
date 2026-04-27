type Service = {
  title: string;
  desc: string;
  icon: React.ReactNode;
};

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const SERVICES: Service[] = [
  {
    title: "Alarmanlagen",
    desc: "Funkbasierte AJAX-Alarmsysteme mit App-Steuerung und Live-Alerts.",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Videoüberwachung",
    desc: "IP- & 4G-Kameras in HD. Aufzeichnung, KI-Erkennung, Fernzugriff.",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <rect x="2" y="7" width="14" height="10" rx="2" />
        <path d="M16 10l6-3v10l-6-3z" />
      </svg>
    ),
  },
  {
    title: "Netzwerktechnik",
    desc: "Stabile Netzwerke — Haus, Hof und sogar Garten zuverlässig vernetzt.",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <circle cx="12" cy="12" r="2.5" />
        <circle cx="4" cy="5" r="1.6" />
        <circle cx="20" cy="5" r="1.6" />
        <circle cx="4" cy="19" r="1.6" />
        <circle cx="20" cy="19" r="1.6" />
        <path d="M5.5 6L10 11M18.5 6L14 11M5.5 18L10 13M18.5 18L14 13" />
      </svg>
    ),
  },
  {
    title: "Einbruchschutz",
    desc: "Mechanik & Elektronik kombiniert. Türen, Fenster, Rolltore.",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <rect x="5" y="10" width="14" height="10" rx="2" />
        <path d="M8 10V7a4 4 0 018 0v3" />
      </svg>
    ),
  },
  {
    title: "Fernzugriff per App",
    desc: "Voller Zugriff auf alle Systeme — von überall, jederzeit, sicher.",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
        <path d="M11 18h2" />
      </svg>
    ),
  },
  {
    title: "Beratung & Planung",
    desc: "Individuelle Sicherheitskonzepte vor Ort — kostenlos & unverbindlich.",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M3 6h18M3 12h12M3 18h18" />
        <circle cx="19" cy="12" r="2.5" />
      </svg>
    ),
  },
];

export function Services() {
  return (
    <section id="leistungen" className="relative py-24 sm:py-32 bg-[var(--navy-deep)]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl mb-14 text-center mx-auto">
          <div className="reveal inline-flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-gold" />
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">
              Unsere Leistungen
            </span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <h2
            className="reveal text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            data-delay="100"
          >
            Alles für Ihre Sicherheit. <span className="text-gold">Aus einer Hand.</span>
          </h2>
          <p className="reveal mt-5 text-base sm:text-lg text-foreground/70" data-delay="200">
            Vom ersten Beratungsgespräch bis zur fertigen Installation —
            persönlich, professionell und auf den Punkt.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden">
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              className="reveal group relative bg-[var(--card)] p-8 hover:bg-[color-mix(in_oklab,var(--card)_70%,var(--gold)_8%)] transition-colors duration-300"
              data-delay={`${i * 80}`}
            >
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-md bg-[var(--navy-deep)] text-gold ring-1 ring-gold/30 mb-6">
                <div className="h-7 w-7">{s.icon}</div>
              </div>
              <h3 className="font-display text-xl font-bold mb-3 text-white">
                {s.title}
              </h3>
              <p className="text-sm text-foreground/70 leading-relaxed">{s.desc}</p>

              <a
                href="#kontakt"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold group-hover:gap-3 transition-all"
              >
                Mehr erfahren
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
