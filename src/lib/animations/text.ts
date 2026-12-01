import { EASE, gsap, ScrollTrigger, SplitText } from "./gsap";
import { qs, qsa } from "@/lib/utils/dom";

/**
 * Texto que "respira": cada línea aparece desde un leve desenfoque, subiendo unos pocos píxeles,
 * con curva lenta y sin rebote. Nada de máscaras duras.
 */
const breatheIn = { opacity: 0, y: 22, filter: "blur(8px)" };

/**
 * Entrada del hero, disparada por el telón del preloader.
 * Capas en orden: título que respira, panel que sube, retrato, foto del consultorio y pie de foto.
 */
export function playHeroIntro() {
  const title = qs("[data-hero-title]");
  const visual = qs("[data-hero-visual]");
  const panel = qs("[data-hero-panel]");
  const portrait = qs("[data-hero-portrait]");
  const room = qs("[data-hero-room]");
  const roomImg = qs("[data-hero-room-img]");
  const caption = qs("[data-hero-caption]");
  const tl = gsap.timeline();

  if (title) {
    const split = SplitText.create(title, { type: "lines", linesClass: "split-line" });
    tl.from(split.lines, { ...breatheIn, stagger: 0.18, duration: 1.6, ease: EASE.soft }, 0.05);
  }
  tl.from(qsa("[data-hero-fade]"), { opacity: 0, y: 16, stagger: 0.12, duration: 1.4 }, 0.45);

  // Panel de datos: aparece entero, luego cada columna y su ícono se dibuja.
  const facts = qs("[data-hero-facts]");
  if (facts) {
    const items = qsa("[data-hero-fact]", facts);
    const icons = qsa<SVGPathElement>("[data-hero-fact] path", facts);
    tl.from(facts, { opacity: 0, y: 14, duration: 1.2 }, 0.8)
      .from(items, { opacity: 0, y: 8, stagger: 0.14, duration: 1 }, 0.95)
      .fromTo(icons, { drawSVG: "0%" }, { drawSVG: "100%", stagger: 0.08, duration: 1.4, ease: EASE.breath }, 1);
  }

  if (panel) {
    tl.fromTo(panel,
      { clipPath: "inset(100% 0% 0% 0% round 32px)" },
      { clipPath: "inset(0% 0% 0% 0% round 32px)", duration: 1.5, ease: EASE.lift }, 0.1);
  }
  if (portrait) tl.from(portrait, { y: 60, opacity: 0, filter: "blur(8px)", duration: 1.8, ease: EASE.soft }, 0.45);
  if (room) {
    tl.fromTo(room,
      { clipPath: "inset(0% 0% 100% 0% round 22px)", y: 24 },
      { clipPath: "inset(0% 0% 0% 0% round 22px)", y: 0, duration: 1.4, ease: EASE.lift }, 0.85);
    if (roomImg) tl.from(roomImg, { scale: 1.18, duration: 2, ease: EASE.soft }, 0.85);
  }
  if (caption) tl.from(caption, { opacity: 0, y: 8, duration: 1.2 }, 1.3);

  // Parallax muy leve: cada capa se mueve a su propio ritmo al bajar.
  if (visual) {
    const st = { trigger: visual, start: "top top", end: "bottom top", scrub: true };
    if (portrait) gsap.to(portrait, { yPercent: -5, ease: "none", scrollTrigger: st });
    // yPercent para no chocar con el `y` de la entrada.
    if (room) gsap.to(room, { yPercent: -16, ease: "none", scrollTrigger: st });
  }
  return tl;
}

/** Títulos de sección: las líneas respiran al entrar en pantalla. */
export function initTitleReveals() {
  qsa("[data-split]").forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          ...breatheIn,
          stagger: 0.16,
          duration: 1.5,
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        }),
    });
  });
}

/** Elementos sueltos (pills, párrafos, listas) que aparecen con un fundido lento. */
export function initFades() {
  ScrollTrigger.batch("[data-fade]", {
    start: "top 90%",
    once: true,
    onEnter: (els) => gsap.from(els, { opacity: 0, y: 18, stagger: 0.1, duration: 1.3 }),
  });
}

/** Números que cuentan desde 0 cuando aparecen. */
export function initCounters() {
  qsa("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix ?? "";
    const obj = { v: 0 };
    el.textContent = `0${suffix}`;
    gsap.to(obj, {
      v: target,
      duration: 2.4,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString("es-PE") + suffix; },
    });
  });
}
