import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { SiteNav } from "@/components/site-nav";
import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { Services } from "@/components/sections/services";
import { Ajax } from "@/components/sections/ajax";
import { Process } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Contact } from "@/components/sections/contact";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "DNS-Thiele Sicherheitstechnik & Einbruchschutz | AJAX Partner Kaufungen" },
      {
        name: "description",
        content:
          "Premium Sicherheitstechnik in Kaufungen. AJAX-Alarmsysteme, Videoüberwachung, Netzwerktechnik & Einbruchschutz. 24/7 erreichbar. Persönliche Beratung von Bastian Thiele.",
      },
      { property: "og:title", content: "DNS-Thiele — Sicherheit. Die funktioniert." },
      {
        property: "og:description",
        content: "AJAX-Systeme professionell installiert. 24/7 erreichbar in Kaufungen & Region.",
      },
    ],
  }),
});

function Index() {
  useReveal();

  // Subtle pointer-tracking for hover glows on service cards
  useEffect(() => {
    const handler = (e: PointerEvent) => {
      const target = (e.target as HTMLElement)?.closest<HTMLElement>(".group");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      target.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    window.addEventListener("pointermove", handler);
    return () => window.removeEventListener("pointermove", handler);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <SiteNav />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <Ajax />
        <Process />
        <Testimonials />
        <CtaBanner />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
