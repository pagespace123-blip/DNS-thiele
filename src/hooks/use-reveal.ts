import { useEffect } from "react";

/**
 * Reveal-on-scroll observer.
 * Add `className="reveal"` (and optional inline style `--delay: 100ms`) to any element.
 */
export function useReveal() {
  useEffect(() => {
    document.documentElement.classList.add("js-reveal");
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const reveal = (el: HTMLElement) => {
      const delay = el.dataset.delay ?? "0";
      window.setTimeout(() => el.classList.add("in"), Number(delay));
    };

    if (!("IntersectionObserver" in window)) {
      els.forEach(reveal);
      return;
    }

    // Reveal anything already in the viewport on mount (above-the-fold hero etc.)
    const vh = window.innerHeight;
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh && rect.bottom > 0) {
        reveal(el);
        el.dataset.revealed = "1";
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            if (!el.dataset.revealed) {
              reveal(el);
              el.dataset.revealed = "1";
            }
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => {
      if (!el.dataset.revealed) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
}
