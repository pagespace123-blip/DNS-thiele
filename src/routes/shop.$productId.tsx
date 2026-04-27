import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { getProduct, PRODUCTS, type Product } from "@/lib/products";

export const Route = createFileRoute("/shop/$productId")({
  loader: ({ params }): { product: Product } => {
    const product = getProduct(params.productId);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    const title = p
      ? `${p.name} — AJAX bei DNS-Thiele`
      : "Produkt — AJAX Shop";
    const description = p?.description ?? "AJAX Sicherheitsprodukt.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  notFoundComponent: () => (
    <main className="min-h-screen pt-32 pb-24 flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold mb-3">Produkt nicht gefunden</h1>
        <p className="text-muted-foreground mb-6">
          Dieses Produkt existiert nicht oder wurde umbenannt.
        </p>
        <Link to="/shop" className="text-electric hover:underline">
          ← Zurück zum Shop
        </Link>
      </div>
    </main>
  ),
  errorComponent: ({ error }) => (
    <main className="min-h-screen pt-32 pb-24 flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-display text-3xl font-bold mb-3">Fehler</h1>
        <p className="text-muted-foreground mb-6">{error.message}</p>
        <Link to="/shop" className="text-electric hover:underline">
          ← Zurück zum Shop
        </Link>
      </div>
    </main>
  ),
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { product } = Route.useLoaderData();
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id,
  ).slice(0, 3);

  return (
    <main className="relative min-h-screen pt-32 pb-24">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-[0.35]" />
      <div className="pointer-events-none absolute -top-40 left-1/3 h-[420px] w-[420px] rounded-full blur-3xl bg-[var(--electric)]/15" />

      <div className="relative mx-auto max-w-6xl px-6">
        <nav className="text-sm text-muted-foreground mb-8 flex items-center gap-2">
          <Link to="/" className="hover:text-electric">Start</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-electric">Shop</Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-10 mb-16">
          {/* Visual */}
          <div className="glass-strong rounded-3xl p-10 flex items-center justify-center min-h-[420px] relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="relative h-40 w-40 rounded-3xl bg-[var(--gradient-electric)] shadow-[var(--shadow-glow)] flex items-center justify-center font-display font-bold text-white text-3xl">
              AJAX
            </div>
            {product.badge && (
              <span className="absolute top-6 right-6 text-[10px] uppercase tracking-[0.2em] px-3 py-1.5 rounded-full bg-[var(--electric)]/15 text-electric ring-1 ring-[var(--electric)]/30">
                {product.badge}
              </span>
            )}
          </div>

          {/* Info */}
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-electric mb-3">
              {product.category}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight mb-5">
              {product.name}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {product.longDescription}
            </p>

            <div className="flex items-baseline gap-3 mb-8">
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                ab
              </span>
              <span className="font-display text-4xl font-bold text-gradient">
                {product.price.toLocaleString("de-DE")} €
              </span>
              <span className="text-sm text-muted-foreground">inkl. MwSt.</span>
            </div>

            <ul className="space-y-2.5 mb-8">
              {product.features.map((f: string) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="text-electric mt-0.5 flex-shrink-0"
                  >
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-foreground/90">{f}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <a
                href="#anfrage"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--gradient-electric)] px-6 py-3 text-sm font-medium text-white shadow-[var(--shadow-glow)] hover:scale-[1.03] transition-transform"
              >
                Jetzt anfragen
              </a>
              <a
                href="tel:05605929315"
                className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-medium hover:border-[var(--electric)]/40 transition-colors"
              >
                05605 929315
              </a>
            </div>
          </div>
        </div>

        {/* Specs */}
        <section className="mb-16">
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6">
            Technische Daten
          </h2>
          <div className="glass rounded-2xl overflow-hidden">
            <dl className="divide-y divide-white/5">
              {product.specs.map((s: { label: string; value: string }) => (
                <div
                  key={s.label}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-5"
                >
                  <dt className="text-sm text-muted-foreground">{s.label}</dt>
                  <dd className="sm:col-span-2 text-sm text-foreground">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Request form */}
        <section id="anfrage" className="mb-16 scroll-mt-32">
          <div className="glass-strong rounded-3xl p-8 sm:p-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-2">
              Anfrage zu „{product.name}"
            </h2>
            <p className="text-muted-foreground mb-8">
              Wir melden uns innerhalb von 24 Stunden mit einem unverbindlichen
              Angebot inkl. Installation.
            </p>
            <ProductRequestForm productName={product.name} />
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6">
              Passende Produkte
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((p) => (
                <Link
                  key={p.id}
                  to="/shop/$productId"
                  params={{ productId: p.id }}
                  className="glass rounded-2xl p-6 hover:border-[var(--electric)]/40 hover:-translate-y-1 transition-all duration-500 block"
                >
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3">
                    {p.category}
                  </p>
                  <h3 className="font-display text-lg font-semibold mb-2">
                    {p.name}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {p.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="font-display text-lg font-bold">
                      {p.price.toLocaleString("de-DE")} €
                    </span>
                    <span className="text-xs text-electric">Details →</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function ProductRequestForm({ productName }: { productName: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setError(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      product: productName,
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
        body: JSON.stringify({
          ...payload,
          message: `Produktanfrage: ${productName}\n\n${payload.message}`,
        }),
      });
      if (!res.ok) throw new Error("Senden fehlgeschlagen");
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Unbekannter Fehler");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-2xl bg-[var(--electric)]/10 ring-1 ring-[var(--electric)]/30 p-6 text-center">
        <p className="font-display text-xl font-semibold mb-2">Vielen Dank!</p>
        <p className="text-muted-foreground">
          Ihre Anfrage ist bei uns eingegangen. Wir melden uns kurzfristig.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-4">
      <div className="sm:col-span-1">
        <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
          Name *
        </label>
        <input
          name="name"
          required
          maxLength={100}
          className="w-full rounded-xl glass px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--electric)]/50"
        />
      </div>
      <div className="sm:col-span-1">
        <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
          E-Mail *
        </label>
        <input
          name="email"
          type="email"
          required
          maxLength={255}
          className="w-full rounded-xl glass px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--electric)]/50"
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
          className="w-full rounded-xl glass px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--electric)]/50"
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
          defaultValue={`Hallo, ich interessiere mich für ${productName} und bitte um ein Angebot inkl. Installation.`}
          className="w-full rounded-xl glass px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--electric)]/50 resize-none"
        />
      </div>

      {error && (
        <div className="sm:col-span-2 text-sm text-destructive">{error}</div>
      )}

      <div className="sm:col-span-2 flex items-center justify-between flex-wrap gap-4 pt-2">
        <p className="text-xs text-muted-foreground">
          Mit dem Absenden akzeptieren Sie unsere{" "}
          <Link to="/datenschutz" className="text-electric hover:underline">
            Datenschutzerklärung
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--gradient-electric)] px-6 py-3 text-sm font-medium text-white shadow-[var(--shadow-glow)] hover:scale-[1.03] transition-transform disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "sending" ? "Wird gesendet…" : "Anfrage senden"}
        </button>
      </div>
    </form>
  );
}
