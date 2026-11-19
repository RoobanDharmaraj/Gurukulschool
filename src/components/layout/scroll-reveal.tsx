"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const revealSelector = [
  "[data-animate]",
  ".section-heading",
  ".story-copy",
  ".values-grid > article",
  ".programme-tabs",
  ".programme-panel",
  ".belong-inner",
  ".gallery-item",
  ".visit-image",
  ".visit-copy",
  ".admissions-copy",
  ".admission-form-shell",
  ".faq-list > details",
  ".detail-intro > div",
  ".info-band article",
  ".stage-row",
  ".admission-step",
  ".contact-info",
].join(",");

// Progressive enhancement: content stays visible without JavaScript or observer support.
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(`#main :is(${revealSelector})`),
    );
    let observer: IntersectionObserver | undefined;

    function reset() {
      observer?.disconnect();
      elements.forEach((element) => {
        delete element.dataset.reveal;
        element.style.removeProperty("--reveal-delay");
      });
    }

    function start() {
      reset();
      if (preference.matches) return;
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            (entry.target as HTMLElement).dataset.reveal = "visible";
            observer?.unobserve(entry.target);
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
      );
      elements.forEach((element) => {
        const bounds = element.getBoundingClientRect();
        // Keep initial content and direct anchor destinations visible immediately.
        if (bounds.top < window.innerHeight - 32 && bounds.bottom > 0) return;
        const siblings = Array.from(element.parentElement?.children || []);
        const delay = Math.max(0, siblings.indexOf(element) % 4) * 65;
        element.style.setProperty("--reveal-delay", `${delay}ms`);
        element.dataset.reveal = "pending";
        observer?.observe(element);
      });
    }

    start();
    preference.addEventListener("change", start);
    return () => {
      reset();
      preference.removeEventListener("change", start);
    };
  }, [pathname]);

  return null;
}
