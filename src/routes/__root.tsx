import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "DNS-Thiele Sicherheitstechnik & Einbruchschutz | Kaufungen" },
      {
        name: "description",
        content:
          "AJAX-Alarmsysteme, Videoüberwachung & Einbruchschutz in Kaufungen. 24/7 erreichbar. Persönliche Beratung von Bastian Thiele.",
      },
      { name: "author", content: "DNS-Thiele" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "DNS-Thiele Sicherheitstechnik & Einbruchschutz | Kaufungen" },
      { name: "twitter:title", content: "DNS-Thiele Sicherheitstechnik & Einbruchschutz | Kaufungen" },
      { name: "description", content: "Premium security solutions for home and business, featuring AJAX smart systems and 24/7 expert support." },
      { property: "og:description", content: "Premium security solutions for home and business, featuring AJAX smart systems and 24/7 expert support." },
      { name: "twitter:description", content: "Premium security solutions for home and business, featuring AJAX smart systems and 24/7 expert support." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/9dd64bad-7c68-4b08-affe-b9fc9a499f94/id-preview-baed6326--38f080d2-88f6-479b-8442-c733edaa35b6.lovable.app-1776684376806.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/9dd64bad-7c68-4b08-affe-b9fc9a499f94/id-preview-baed6326--38f080d2-88f6-479b-8442-c733edaa35b6.lovable.app-1776684376806.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
