export function Hero() {
  return (
    <section className="relative min-h-[88svh] flex items-center overflow-hidden pt-40 pb-24">
      {/* Layered dark navy background with abstract gradients */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 20% 30%, color-mix(in oklab, var(--navy-soft) 80%, transparent) 0%, transparent 60%), linear-gradient(180deg, var(--navy-deep) 0%, color-mix(in oklab, var(--navy-deep) 90%, black) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 85%)",
        }}
      />
      {/* Diagonal gold stripe accent */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-1 stripe-accent opacity-70"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <div className="reveal inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-gold" />
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">
              Sicherheitstechnik & Einbruchschutz
            </span>
          </div>

          <h1
            className="reveal text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] text-white"
            data-delay="100"
          >
            Professioneller{" "}
            <span className="text-gold">Einbruchschutz</span>
            <br />
            für Ihr Zuhause & Unternehmen.
          </h1>

          <p
            className="reveal mt-7 max-w-xl text-base sm:text-lg text-foreground/75 leading-relaxed"
            data-delay="200"
          >
            DNS-Thiele Sicherheitstechnik schützt Sie, Ihre Familie und
            Ihr Eigentum mit zertifizierten AJAX-Alarmsystemen,
            Videoüberwachung und individueller Beratung —
            persönlich, zuverlässig und 24/7 erreichbar.
          </p>

          <div
            className="reveal mt-9 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            data-delay="300"
          >
            <a
              href="#kontakt"
              className="inline-flex items-center gap-2 btn-gold rounded-full px-7 py-3.5 text-sm sm:text-base"
            >
              Angebot anfordern
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#leistungen"
              className="inline-flex items-center gap-2 btn-outline rounded-full px-7 py-3.5 text-sm sm:text-base"
            >
              Mehr erfahren
            </a>
          </div>

          {/* Inline trust */}
          <div
            className="reveal mt-12 flex flex-wrap items-center gap-6 sm:gap-10"
            data-delay="400"
          >
            {[
              { k: "24/7", v: "Erreichbar" },
              { k: "AJAX", v: "Autorisierter Partner" },
              { k: "100 %", v: "Persönliche Beratung" },
            ].map((s) => (
              <div key={s.k} className="flex items-center gap-3">
                <div className="font-display text-2xl sm:text-3xl font-bold text-gold">
                  {s.k}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground leading-tight">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Side info card */}
        <div className="lg:col-span-5 reveal" data-delay="500">
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-4 rounded-2xl"
              style={{
                background:
                  "linear-gradient(135deg, color-mix(in oklab, var(--gold) 25%, transparent), transparent 70%)",
              }}
            />
            <div className="relative glass-strong rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-gold text-[var(--navy-deep)]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.86 19.86 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.86 19.86 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    Direkter Draht
                  </div>
                  <a href="tel:05605929315" className="font-display text-2xl font-bold text-white hover:text-gold transition-colors">
                    05605 929315
                  </a>
                </div>
              </div>

              <div className="h-px bg-white/10 my-6" />

              <ul className="space-y-3 text-sm">
                {[
                  "Kostenlose Beratung vor Ort",
                  "Zertifizierte AJAX-Alarmtechnik",
                  "Installation & 24/7 Support",
                  "Festpreisgarantie ohne Überraschungen",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-gold mt-0.5 flex-shrink-0">
                      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-foreground/85">{b}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#kontakt"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 btn-gold rounded-full px-5 py-3 text-sm"
              >
                Jetzt unverbindlich anfragen
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
