export function CtaBanner() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden bg-[color-mix(in_oklab,var(--navy-deep)_85%,black)]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-2xl bg-[var(--navy)] border border-white/10">
          {/* Diagonal gold stripe */}
          <div aria-hidden className="absolute top-0 left-0 right-0 h-1 stripe-accent" />

          <div className="relative px-6 sm:px-12 py-12 sm:py-16 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="reveal inline-flex items-center gap-3 mb-5">
                <span className="inline-flex h-6 px-2.5 items-center rounded-sm bg-gold text-[10px] font-bold uppercase tracking-wider text-[var(--navy-deep)]">
                  24/7 Notfall
                </span>
              </div>
              <h2
                className="reveal text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight"
                data-delay="100"
              >
                Kein Einbruch kündigt sich an. <span className="text-gold">Wir schon.</span>
              </h2>
              <p className="reveal mt-5 text-foreground/75 max-w-lg" data-delay="200">
                Kostenlose Erstberatung — kein Risiko, kein Kleingedrucktes.
                Sprechen Sie direkt mit Bastian Thiele.
              </p>
            </div>

            <div className="flex flex-col gap-4 md:items-end">
              <a
                href="tel:05605929315"
                className="reveal inline-flex items-center gap-4 btn-gold rounded-full px-8 py-4"
                data-delay="200"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.86 19.86 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.86 19.86 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-left">
                  <span className="block text-[10px] uppercase tracking-[0.25em] opacity-80">
                    Jetzt anrufen
                  </span>
                  <span className="block font-display text-2xl sm:text-3xl font-extrabold">
                    05605 929315
                  </span>
                </span>
              </a>
              <a
                href="mailto:info@dnsthiele.de"
                className="reveal text-sm text-foreground/70 hover:text-gold transition-colors"
                data-delay="300"
              >
                oder info@dnsthiele.de
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
