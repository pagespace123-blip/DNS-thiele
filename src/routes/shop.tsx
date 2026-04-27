import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useMemo } from "react";

const CATEGORIES = [
  "Alle",
  "Zentrale",
  "Melder",
  "Video",
  "Bedienung",
  "Sirenen",
  "Automatisierung",
] as const;

type Category = (typeof CATEGORIES)[number];

interface Product {
  id: string;
  name: string;
  category: Exclude<Category, "Alle">;
  price: number;
  description: string;
  badge?: string;
}

const PRODUCTS: Product[] = [
  { id: "hub2", name: "AJAX Hub 2 Plus", category: "Zentrale", price: 449, description: "Funkzentrale mit LTE, WLAN & Ethernet. Bis zu 200 Geräte.", badge: "Bestseller" },
  { id: "hub", name: "AJAX Hub", category: "Zentrale", price: 219, description: "Einsteiger-Funkzentrale für Wohnungen und kleine Häuser." },
  { id: "rex", name: "AJAX ReX 2", category: "Zentrale", price: 109, description: "Funk-Repeater zur Reichweitenerweiterung." },

  { id: "door", name: "AJAX DoorProtect", category: "Melder", price: 49, description: "Magnetkontakt für Türen und Fenster.", badge: "Beliebt" },
  { id: "fire", name: "AJAX FireProtect", category: "Melder", price: 109, description: "Funk-Rauchmelder mit Temperatursensor." },
  { id: "motion", name: "AJAX MotionProtect", category: "Melder", price: 79, description: "PIR-Bewegungsmelder mit Haustier-Immunität." },
  { id: "leak", name: "AJAX LeaksProtect", category: "Melder", price: 39, description: "Wassermelder gegen Leckagen." },
  { id: "glass", name: "AJAX GlassProtect", category: "Melder", price: 69, description: "Glasbruchmelder für Fensterflächen." },

  { id: "cam-bullet", name: "AJAX BulletCam 8MP", category: "Video", price: 329, description: "Outdoor IP-Kamera mit IR & KI-Erkennung.", badge: "Neu" },
  { id: "cam-dome", name: "AJAX DomeCam Mini", category: "Video", price: 269, description: "Diskrete Dome-Kamera für Innen & Außen." },
  { id: "nvr", name: "AJAX NVR 8-Kanal", category: "Video", price: 399, description: "Netzwerk-Videorekorder mit AI-Suche." },

  { id: "keypad", name: "AJAX KeyPad Plus", category: "Bedienung", price: 169, description: "Funk-Bedienteil mit Touch & RFID." },
  { id: "button", name: "AJAX Button", category: "Bedienung", price: 29, description: "Funk-Panikknopf für Notfälle." },
  { id: "spacecontrol", name: "AJAX SpaceControl", category: "Bedienung", price: 35, description: "Funk-Fernbedienung mit 4 Tasten." },

  { id: "siren-out", name: "AJAX StreetSiren DoubleDeck", category: "Sirenen", price: 199, description: "Außensirene mit LED-Blitz, 113 dB." },
  { id: "siren-in", name: "AJAX HomeSiren", category: "Sirenen", price: 79, description: "Innensirene 105 dB." },

  { id: "socket", name: "AJAX Socket", category: "Automatisierung", price: 59, description: "Funk-Steckdose mit Energiemessung." },
  { id: "relay", name: "AJAX WallSwitch", category: "Automatisierung", price: 79, description: "Funk-Relais zum Schalten von Geräten." },
  { id: "wallswitch", name: "AJAX Relay", category: "Automatisierung", price: 49, description: "Potentialfreies Funkrelais für Tore und Rolltore." },
];

const PRICE_RANGES = [
  { id: "all", label: "Alle Preise", min: 0, max: Infinity },
  { id: "lt50", label: "Unter 50 €", min: 0, max: 50 },
  { id: "50-150", label: "50 € – 150 €", min: 50, max: 150 },
  { id: "150-300", label: "150 € – 300 €", min: 150, max: 300 },
  { id: "gt300", label: "Über 300 €", min: 300, max: Infinity },
] as const;

type PriceRangeId = (typeof PRICE_RANGES)[number]["id"];

const shopSearchSchema = z.object({
  cat: fallback(z.enum(CATEGORIES), "Alle").default("Alle"),
  price: fallback(
    z.enum(PRICE_RANGES.map((r) => r.id) as [PriceRangeId, ...PriceRangeId[]]),
    "all",
  ).default("all"),
});

export const Route = createFileRoute("/shop")({
  validateSearch: zodValidator(shopSearchSchema),
  head: () => ({
    meta: [
      { title: "AJAX Shop — DNS-Thiele Sicherheitstechnik" },
      { name: "description", content: "AJAX Sicherheits­produkte: Hub-Zentralen, Melder, Kameras, Sirenen. Beratung & Installation durch DNS-Thiele Kaufungen." },
      { property: "og:title", content: "AJAX Shop — DNS-Thiele Sicherheitstechnik" },
      { property: "og:description", content: "Alle AJAX Produkte mit Preisen — gefiltert nach Kategorie und Preis." },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const { cat, price } = Route.useSearch();
  const navigate = Route.useNavigate();

  const filtered = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === price)!;
    return PRODUCTS.filter(
      (p) =>
        (cat === "Alle" || p.category === cat) &&
        p.price >= range.min &&
        p.price < range.max,
    );
  }, [cat, price]);

  return (
    <main className="relative min-h-screen pt-32 pb-24">
      {/* Background ornaments */}
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-[0.35]" />
      <div className="pointer-events-none absolute -top-40 left-1/3 h-[420px] w-[420px] rounded-full blur-3xl bg-[var(--electric)]/15" />

      <div className="relative mx-auto max-w-7xl px-6">
        <Link to="/" className="text-sm text-electric hover:underline">
          ← Zurück zur Startseite
        </Link>

        <header className="mt-6 mb-12 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.25em] text-electric mb-4">
            Autorisierter AJAX Partner
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gradient">
            AJAX Shop
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Alle Komponenten für Ihr Sicherheitssystem. Preise inkl. MwSt.,
            zzgl. Installation. Persönliche Beratung inklusive — sprechen Sie
            uns an.
          </p>
        </header>

        {/* Filters */}
        <div className="glass rounded-2xl p-5 mb-10 flex flex-col gap-5">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">
              Kategorie
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => navigate({ search: (p: { cat: Category; price: PriceRangeId }) => ({ ...p, cat: c }) })}
                  className={`px-4 py-2 rounded-xl text-sm transition-all ${
                    cat === c
                      ? "bg-[var(--gradient-electric)] text-white shadow-[var(--shadow-glow)]"
                      : "glass hover:border-[var(--electric)]/40 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">
              Preis
            </div>
            <div className="flex flex-wrap gap-2">
              {PRICE_RANGES.map((r) => (
                <button
                  key={r.id}
                  onClick={() =>
                    navigate({ search: (p: { cat: Category; price: PriceRangeId }) => ({ ...p, price: r.id }) })
                  }
                  className={`px-4 py-2 rounded-xl text-sm transition-all ${
                    price === r.id
                      ? "bg-[var(--gradient-electric)] text-white shadow-[var(--shadow-glow)]"
                      : "glass hover:border-[var(--electric)]/40 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-6 text-sm text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "Produkt" : "Produkte"} gefunden
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="glass rounded-2xl p-12 text-center">
            <p className="text-muted-foreground">
              Keine Produkte gefunden. Filter zurücksetzen?
            </p>
            <Link
              to="/shop"
              search={{ cat: "Alle", price: "all" }}
              className="mt-4 inline-flex items-center gap-2 text-electric hover:underline"
            >
              Alle Produkte anzeigen →
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((p) => (
              <Link
                key={p.id}
                to="/shop/$productId"
                params={{ productId: p.id }}
                className="group glass rounded-2xl p-6 flex flex-col hover:border-[var(--electric)]/40 hover:-translate-y-1 transition-all duration-500"
              >
                <div className="flex items-start justify-between mb-5">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    {p.category}
                  </span>
                  {p.badge && (
                    <span className="text-[10px] uppercase tracking-[0.15em] px-2 py-1 rounded-md bg-[var(--electric)]/10 text-electric ring-1 ring-[var(--electric)]/30">
                      {p.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-xl font-semibold mb-2 leading-snug">
                  {p.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {p.description}
                </p>

                <div className="mt-6 pt-5 border-t border-white/5 flex items-end justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      ab
                    </div>
                    <div className="font-display text-2xl font-bold">
                      {p.price.toLocaleString("de-DE")} €
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-electric group-hover:gap-2 transition-all">
                    Details
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 glass-strong rounded-3xl p-10 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3">
            Unsicher, was Sie brauchen?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Jedes Objekt ist anders. Wir planen Ihr System individuell —
            kostenlos und unverbindlich.
          </p>
          <a
            href="tel:05605929315"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--gradient-electric)] px-6 py-3 text-sm font-medium text-white shadow-[var(--shadow-glow)] hover:scale-[1.03] transition-transform"
          >
            <span className="h-2 w-2 rounded-full bg-white pulse-dot" />
            05605 929315 — Beratung anfragen
          </a>
        </div>
      </div>
    </main>
  );
}
