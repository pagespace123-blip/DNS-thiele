import { Link } from "@tanstack/react-router";

const HIGHLIGHTS = [
  { name: "Hub 2 Plus", desc: "Funkzentrale mit LTE, WLAN & Ethernet.", price: "ab 449 €", id: "hub2", tag: "Bestseller" },
  { name: "DoorProtect", desc: "Funk-Öffnungsmelder für Türen und Fenster.", price: "ab 49 €", id: "door", tag: "Beliebt" },
  { name: "FireProtect", desc: "Rauch- & Temperatursensor mit Sirene.", price: "ab 109 €", id: "fire", tag: "Lebensretter" },
];

export function Ajax() {
  return (
    <section id="ajax" className="relative py-24 sm:py-32 bg-[var(--navy-deep)]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div className="reveal inline-flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-gold" />
              <span className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">
                Autorisierter Partner
              </span>
            </div>
            <h2
              className="reveal text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight"
              data-delay="100"
            >
              Wir sind autorisierter <span className="text-gold">AJAX</span> Partner.
            </h2>
          </div>
          <div className="reveal space-y-5 text-base sm:text-lg text-foreground/75" data-delay="200">
            <p>
              <span className="text-white font-semibold">AJAX Systems</span> ist
              Europas führender Hersteller für funkbasierte Alarmsysteme — preisgekrönt,
              kabellos, smart und kompromisslos zuverlässig.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {["Wireless", "App-gesteuert", "Push-Alarme", "EU-Qualität", "EN 50131"].map((t) => (
                <span
                  key={t}
                  className="text-xs px-3 py-1.5 rounded-full bg-[var(--card)] border border-white/10 text-foreground/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {HIGHLIGHTS.map((p, i) => (
            <Link
              key={p.name}
              to="/shop/$productId"
              params={{ productId: p.id }}
              className="reveal group relative bg-[var(--card)] rounded-md p-7 hover:bg-[color-mix(in_oklab,var(--card)_80%,var(--gold)_6%)] transition-colors border-l-4 border-gold"
              data-delay={`${i * 100}`}
            >
              <div className="absolute top-5 right-5 text-[10px] uppercase tracking-widest px-2 py-1 rounded-sm bg-gold text-[var(--navy-deep)] font-bold">
                {p.tag}
              </div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-3">
                AJAX
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-2">
                {p.name}
              </h3>
              <p className="text-sm text-foreground/70 leading-relaxed mb-5">
                {p.desc}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <span className="font-display text-xl font-bold text-gold">
                  {p.price}
                </span>
                <span className="text-xs text-gold inline-flex items-center gap-1 group-hover:gap-2 transition-all uppercase tracking-wider font-semibold">
                  Details
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 btn-outline rounded-full px-7 py-3 text-sm"
          >
            Alle AJAX-Produkte ansehen
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
