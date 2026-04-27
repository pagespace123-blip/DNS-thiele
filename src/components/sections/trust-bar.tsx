const TRUST = [
  "Autorisierter AJAX Partner",
  "24/7 Notfall-Service",
  "Kaufungen & Region",
  "Persönliche Beratung",
  "Festpreis-Garantie",
];

export function TrustBar() {
  return (
    <section className="relative bg-[color-mix(in_oklab,var(--navy-deep)_80%,black)] border-y border-white/5">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm">
          {TRUST.map((t, i) => (
            <div key={t} className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              <span className="font-medium text-foreground/80">{t}</span>
              {i < TRUST.length - 1 && (
                <span className="hidden sm:inline text-white/15">|</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
