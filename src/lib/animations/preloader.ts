import { EASE, gsap } from "./gsap";
import { qs } from "@/lib/utils/dom";

/**
 * Preloader (~1.2 s): el nombre aparece desde un leve desenfoque, una línea fina se traza debajo
 * y el telón verde sube. `onReveal` arranca la entrada del hero mientras el telón aún se mueve.
 */
export function runPreloader(reduce: boolean, onReveal?: () => void): Promise<void> {
  const loader = qs("[data-loader]");
  const name = qs("[data-loader-name]");
  const rule = qs("[data-loader-rule]");

  const finish = () => {
    loader?.remove();
    document.body.classList.remove("is-loading");
  };

  if (!loader || !name || reduce || window.matchMedia("(pointer: coarse)").matches) {
    finish();
    onReveal?.();
    return Promise.resolve();
  }

  // Espera a las fuentes (con tope) para que SplitText mida bien las líneas del hero.
  const fonts = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 700))]);

  return new Promise((resolve) => {
    const tl = gsap.timeline({ onComplete: () => { finish(); resolve(); } });
    tl.from(name, { opacity: 0, y: 10, filter: "blur(6px)", duration: 0.6, ease: EASE.soft }, 0)
      .to(rule, { scaleX: 1, duration: 0.6, ease: "power2.inOut" }, 0.05)
      .add(() => { tl.pause(); fonts.then(() => tl.resume()); }, 0.6)
      .to(loader.firstElementChild, { opacity: 0, duration: 0.25, ease: "power1.in" }, 0.62)
      .to(loader, { yPercent: -100, duration: 0.6, ease: EASE.lift }, 0.62)
      // La página empieza a animarse con el telón en movimiento: nunca se ve quieta.
      .add(() => onReveal?.(), 0.7);
  });
}
