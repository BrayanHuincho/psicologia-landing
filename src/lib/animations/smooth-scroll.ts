import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";
import { qsa } from "@/lib/utils/dom";

/** Lenis sincronizado con el ticker de GSAP. Inercia alta: el scroll se siente pausado. */
export function initSmoothScroll(reduce: boolean): Lenis | null {
  let lenis: Lenis | null = null;

  if (!reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis?.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Enlaces internos: desplazamiento suave con compensación del nav fijo.
  qsa<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.getElementById(decodeURIComponent(id.slice(1)));
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: id === "#top" ? 0 : -72, duration: 1.8 });
      else target.scrollIntoView();
    });
  });

  return lenis;
}
