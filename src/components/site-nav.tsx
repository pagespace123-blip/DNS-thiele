import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/#leistungen", label: "Leistungen" },
  { href: "/#ajax", label: "AJAX" },
  { href: "/#prozess", label: "Prozess" },
  { href: "/#stimmen", label: "Stimmen" },
  { href: "/#kontakt", label: "Kontakt" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top utility bar */}
      <div className="hidden md:block bg-[color-mix(in_oklab,var(--navy-deep)_85%,black)] border-b border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-2 flex items-center justify-between text-xs">
          <div className="flex items-center gap-6 text-muted-foreground">
            <span className="flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
                <path d="M12 22s8-7.5 8-13a8 8 0 10-16 0c0 5.5 8 13 8 13z" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              Rieckswiesen 4, 34260 Kaufungen
            </span>
            <span className="flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              info@dnsthiele.de
            </span>
          </div>
          <a href="tel:05605929315" className="flex items-center gap-2 font-medium text-foreground">
            <span className="inline-flex h-5 px-2 items-center rounded-sm bg-gold text-[10px] font-bold uppercase tracking-wider text-[var(--navy-deep)]">
              24/7
            </span>
            Erreichbar: <span className="text-gold">05605 929315</span>
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-[var(--navy-deep)]/95 backdrop-blur-md shadow-lg border-b border-white/5"
            : "bg-[var(--navy-deep)]/70 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center justify-between py-4">
            <Link to="/" className="flex items-center gap-3 group">
              <span className="relative flex h-11 w-11 items-center justify-center rounded-md bg-gold text-[var(--navy-deep)]">
                <span className="font-display text-base font-extrabold">D</span>
              </span>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-base font-bold tracking-tight">
                  DNS-Thiele
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  Sicherheitstechnik GmbH
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  className="relative px-4 py-2 text-sm font-medium text-foreground/80 hover:text-gold transition-colors"
                >
                  {n.label}
                </a>
              ))}
              <Link
                to="/shop"
                className="relative px-4 py-2 text-sm font-medium text-foreground/80 hover:text-gold transition-colors"
                activeProps={{ className: "relative px-4 py-2 text-sm font-medium text-gold" }}
              >
                Shop
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="#kontakt"
                className="hidden sm:inline-flex items-center gap-2 btn-gold rounded-full px-5 py-2.5 text-sm"
              >
                Angebot anfordern
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>

              <button
                aria-label="Menü"
                className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10"
                onClick={() => setOpen((o) => !o)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {open ? (
                    <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
                  ) : (
                    <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {open && (
            <div className="lg:hidden pb-5 pt-2 flex flex-col gap-1 border-t border-white/10">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 rounded text-sm font-medium text-foreground/80 hover:text-gold hover:bg-white/5"
                >
                  {n.label}
                </a>
              ))}
              <Link
                to="/shop"
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded text-sm font-medium text-foreground/80 hover:text-gold hover:bg-white/5"
              >
                Shop
              </Link>
              <a
                href="tel:05605929315"
                className="mt-3 flex items-center justify-center gap-2 rounded-full btn-gold px-5 py-3 text-sm"
              >
                <span className="inline-flex h-5 px-2 items-center rounded-sm bg-[var(--navy-deep)] text-[10px] font-bold uppercase tracking-wider text-gold">
                  24/7
                </span>
                05605 929315
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
