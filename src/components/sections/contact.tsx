import { useState } from "react";

const ITEMS = [
  {
    label: "Adresse",
    value: "Rieckswiesen 4\n34260 Kaufungen",
    href: "https://www.google.com/maps/search/?api=1&query=Rieckswiesen+4+34260+Kaufungen",
    cta: "Auf Google Maps ansehen",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 22s8-7.5 8-13a8 8 0 10-16 0c0 5.5 8 13 8 13z" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
  },
  {
    label: "Telefon",
    value: "05605 929315",
    href: "tel:05605929315",
    cta: "Jetzt anrufen",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.86 19.86 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.86 19.86 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "E-Mail",
    value: "info@dnsthiele.de",
    href: "mailto:info@dnsthiele.de",
    cta: "E-Mail schreiben",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Erreichbarkeit",
    value: "Rund um die Uhr\n24/7",
    href: "tel:05605929315",
    cta: "Notfall? Anrufen",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      message: String(fd.get("message") ?? "").trim(),
    };
    if (!payload.name || !payload.email || !payload.message) {
      setStatus("error");
      setError("Bitte Name, E-Mail und Nachricht ausfüllen.");
      return;
    }
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Senden fehlgeschlagen");
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Unbekannter Fehler");
    }
  };

  return (
    <section
      id="kontakt"
      className="relative py-24 sm:py-32 bg-[color-mix(in_oklab,var(--navy-deep)_85%,black)]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl mb-14 text-center mx-auto">
          <div className="reveal inline-flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-gold" />
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">
              Kontakt
            </span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <h2
            className="reveal text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            data-delay="100"
          >
            Reden wir über <span className="text-gold">Ihre Sicherheit.</span>
          </h2>
          <p className="reveal mt-5 text-foreground/70" data-delay="200">
            Persönlich. Direkt. Ohne Warteschleife.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 mb-12">
          {/* Form */}
          <div className="lg:col-span-3 reveal">
            <div className="bg-[var(--card)] rounded-md p-7 sm:p-9 border-t-2 border-gold">
              <h3 className="font-display text-xl font-bold text-white mb-2">
                Angebot anfordern
              </h3>
              <p className="text-sm text-foreground/65 mb-7">
                Wir melden uns innerhalb von 24 Stunden mit einem unverbindlichen Angebot.
              </p>
              {status === "sent" ? (
                <div className="rounded-md bg-gold/10 ring-1 ring-gold/30 p-6 text-center">
                  <p className="font-display text-lg font-bold text-white mb-1">Vielen Dank!</p>
                  <p className="text-sm text-foreground/70">
                    Ihre Nachricht ist bei uns. Wir melden uns kurzfristig.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                      Name *
                    </label>
                    <input
                      name="name"
                      required
                      maxLength={100}
                      className="w-full rounded-md bg-[var(--navy-deep)] border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                      E-Mail *
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      maxLength={255}
                      className="w-full rounded-md bg-[var(--navy-deep)] border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                      Telefon
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      maxLength={40}
                      className="w-full rounded-md bg-[var(--navy-deep)] border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                      Nachricht *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      maxLength={2000}
                      className="w-full rounded-md bg-[var(--navy-deep)] border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors resize-none"
                    />
                  </div>
                  {error && (
                    <div className="sm:col-span-2 text-sm text-destructive">{error}</div>
                  )}
                  <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-2">
                    <p className="text-xs text-muted-foreground">
                      Mit dem Absenden akzeptieren Sie die{" "}
                      <a href="/datenschutz" className="text-gold hover:underline">
                        Datenschutzerklärung
                      </a>
                      .
                    </p>
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="btn-gold rounded-full px-7 py-3 text-sm disabled:opacity-60"
                    >
                      {status === "sending" ? "Wird gesendet…" : "Anfrage senden"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Contact items + map */}
          <div className="lg:col-span-2 grid gap-4">
            {ITEMS.map((item, i) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="reveal group flex items-start gap-4 bg-[var(--card)] rounded-md p-5 hover:bg-[color-mix(in_oklab,var(--card)_80%,var(--gold)_8%)] transition-colors border-l-4 border-gold/40 hover:border-gold"
                data-delay={`${i * 80}`}
              >
                <div className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-md bg-[var(--navy-deep)] text-gold ring-1 ring-gold/30">
                  <div className="h-5 w-5">{item.icon}</div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">
                    {item.label}
                  </div>
                  <div className="font-display text-base font-bold text-white whitespace-pre-line leading-snug">
                    {item.value}
                  </div>
                  <div className="mt-2 text-xs text-gold flex items-center gap-1 group-hover:gap-2 transition-all">
                    {item.cta}
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="reveal overflow-hidden rounded-md border border-white/10">
          <iframe
            title="Standort DNS-Thiele Sicherheitstechnik – Rieckswiesen 4, 34260 Kaufungen"
            src="https://www.google.com/maps?q=Rieckswiesen+4,+34260+Kaufungen&output=embed"
            width="100%"
            height="380"
            style={{ border: 0, filter: "grayscale(0.3) contrast(1.05)" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
