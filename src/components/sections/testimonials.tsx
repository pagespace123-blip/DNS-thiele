const REVIEWS = [
  {
    text: "Vor der Installation hatten wir nachts einen Einbruchversuch. Seitdem können wir endlich wieder ruhiger schlafen. Beratung war sehr gut, Produkte wirklich toll.",
    name: "James Colburn",
    initial: "JC",
    role: "Privatkunde",
  },
  {
    text: "Alarmanlage und Videoüberwachung per 4G. Absicherung der Rolltore funktioniert einwandfrei. Das gesamte System wurde professionell installiert und funktioniert reibungslos.",
    name: "Martin Jonson",
    initial: "MJ",
    role: "Geschäftskunde",
  },
  {
    text: "Froh endlich eine kompetente Firma in Sachen Netzwerk und Sicherheit gefunden zu haben. Sogar unser Garten ist vernetzt. Alles empfehlenswert!",
    name: "Zufriedener Kunde",
    initial: "ZK",
    role: "Privatkunde",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-gold">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="stimmen" className="relative py-24 sm:py-32 bg-[var(--navy-deep)]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl mb-14 text-center mx-auto">
          <div className="reveal inline-flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-gold" />
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">
              Kundenstimmen
            </span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <h2
            className="reveal text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            data-delay="100"
          >
            Vertrauen, das man <span className="text-gold">hört.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {REVIEWS.map((r, i) => (
            <figure
              key={r.name}
              className="reveal relative bg-[var(--card)] rounded-md p-7 flex flex-col border-t-2 border-gold"
              data-delay={`${i * 120}`}
            >
              <Stars />
              <blockquote className="mt-5 text-foreground/85 leading-relaxed text-sm sm:text-base flex-1">
                „{r.text}"
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-white/10 flex items-center gap-3">
                <div className="h-11 w-11 rounded-md bg-gold flex items-center justify-center font-display font-bold text-[var(--navy-deep)] text-sm">
                  {r.initial}
                </div>
                <div>
                  <div className="font-semibold text-sm text-white">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
