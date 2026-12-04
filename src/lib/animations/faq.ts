import { gsap, ScrollTrigger } from "./gsap";
import { qs, qsa } from "@/lib/utils/dom";

/** Acordeón: abre y cierra con altura animada, uno a la vez. */
export function initFaq() {
  const items = qsa("[data-faq-item]");
  if (!items.length) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const parts = (item: HTMLElement) => ({
    btn: qs<HTMLButtonElement>("[data-faq-btn]", item),
    panel: qs("[data-faq-panel]", item),
  });

  const close = (item: HTMLElement) => {
    const { btn, panel } = parts(item);
    if (!btn || !panel || btn.getAttribute("aria-expanded") !== "true") return;
    btn.setAttribute("aria-expanded", "false");
    if (reduceMotion) {
      panel.hidden = true;
      gsap.set(panel, { clearProps: "height,opacity" });
      ScrollTrigger.refresh();
      return;
    }
    gsap.to(panel, {
      height: 0, opacity: 0, duration: 0.7, ease: "power2.inOut",
      onComplete: () => {
        panel.hidden = true;
        gsap.set(panel, { clearProps: "height,opacity" });
        ScrollTrigger.refresh();
      },
    });
  };

  const open = (item: HTMLElement, animate = true) => {
    const { btn, panel } = parts(item);
    if (!btn || !panel) return;
    btn.setAttribute("aria-expanded", "true");
    panel.hidden = false;
    if (!animate || reduceMotion) {
      gsap.set(panel, { clearProps: "height,opacity" });
      ScrollTrigger.refresh();
      return;
    }
    gsap.fromTo(panel, { height: 0, opacity: 0 }, {
      height: "auto", opacity: 1, duration: 0.9, ease: "power2.inOut",
      onComplete: () => ScrollTrigger.refresh(),
    });
  };

  items.forEach((item) => {
    parts(item).btn?.addEventListener("click", () => {
      const isOpen = parts(item).btn?.getAttribute("aria-expanded") === "true";
      items.forEach((other) => { if (other !== item) close(other); });
      if (isOpen) close(item);
      else open(item);
    });
  });

  // La primera respuesta empieza abierta: la sección nunca se ve vacía.
  open(items[0], false);
}
