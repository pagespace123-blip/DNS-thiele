import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="relative bg-[color-mix(in_oklab,var(--navy-deep)_70%,black)] border-t border-white/5">
      <div className="h-1 stripe-accent" aria-hidden />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <span className="relative flex h-11 w-11 items-center justify-center rounded-md bg-gold text-[var(--navy-deep)]">
                <span className="font-display text-base font-extrabold">D</span>
              </span>
              <div className="leading-tight">
                <div className="font-display font-bold text-base">DNS-Thiele</div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  Sicherheitstechnik & Einbruchschutz
                </div>
              </div>
            </div>
            <p className="text-sm text-foreground/70 max-w-md leading-relaxed">
              Ihre Sicherheit. Unsere Mission. 24/7.
              <br />
              Autorisierter AJAX Partner in Kaufungen und Region.
            </p>
            <a
              href="tel:05605929315"
              className="mt-6 inline-flex items-center gap-2 btn-gold rounded-full px-5 py-2.5 text-sm"
            >
              05605 929315
            </a>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-gold font-semibold mb-5">
              Navigation
            </div>
            <ul className="space-y-2.5 text-sm">
              {[
                ["/#leistungen", "Leistungen"],
                ["/#ajax", "AJAX Partner"],
                ["/#prozess", "Prozess"],
                ["/#stimmen", "Stimmen"],
                ["/#kontakt", "Kontakt"],
              ].map(([h, l]) => (
                <li key={h}>
                  <a href={h} className="text-foreground/70 hover:text-gold transition-colors">
                    {l}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/shop" className="text-foreground/70 hover:text-gold transition-colors">
                  Shop
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-gold font-semibold mb-5">
              Kontakt
            </div>
            <ul className="space-y-2.5 text-sm">
              <li className="text-foreground/70">Rieckswiesen 4</li>
              <li className="text-foreground/70">34260 Kaufungen</li>
              <li>
                <a href="tel:05605929315" className="text-white hover:text-gold transition-colors">
                  05605 929315
                </a>
              </li>
              <li>
                <a href="mailto:info@dnsthiele.de" className="text-white hover:text-gold transition-colors">
                  info@dnsthiele.de
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div>
            © {new Date().getFullYear()} DNS-Thiele Sicherheitstechnik. Inhaber: Bastian Thiele.
          </div>
          <div className="flex gap-5">
            <Link to="/impressum" className="hover:text-gold transition-colors">Impressum</Link>
            <Link to="/datenschutz" className="hover:text-gold transition-colors">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
