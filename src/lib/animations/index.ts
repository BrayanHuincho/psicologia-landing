import { gsap, ScrollTrigger } from "./gsap";
import { initTheme } from "./theme";
import { runPreloader } from "./preloader";
import { initSmoothScroll } from "./smooth-scroll";
import { initNav } from "./nav";
import { initCounters, initFades, initTitleReveals, playHeroIntro } from "./text";
import { initAbout, initAreas, initPricing, initTimeline } from "./sections";
import { initBreathing } from "./breathing";
import { initTestimonials } from "./testimonials";
import { initFaq } from "./faq";
import { initBooking } from "./booking";

/** Ejecuta cada módulo aislado: si uno falla, el resto de la página sigue funcionando. */
function safe(name: string, fn: () => void) {
  try { fn(); } catch (err) { console.error(`[animations] ${name}`, err); }
}

export async function initApp() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // El preloader presenta el hero: al recargar siempre se empieza arriba.
  if (!location.hash) {
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }

  safe("theme", initTheme);

  // Con movimiento reducido no hay revelados: todo queda visible y quieto.
  // La interacción (respiración, reserva, FAQ) sigue funcionando igual.
  if (reduce) {
    await runPreloader(true);
    safe("nav", () => initNav(null));
    initSmoothScroll(true);
    safe("faq", initFaq);
    safe("breathing", initBreathing);
    safe("booking", initBooking);
    safe("testimonials", initTestimonials);
    return;
  }

  // La entrada del hero arranca mientras el telón del preloader sube.
  await runPreloader(false, () => safe("hero", () => { if (!reduce && !window.matchMedia("(pointer: coarse)").matches) playHeroIntro(); }));

  const lenis = initSmoothScroll(false);
  safe("nav", () => initNav(lenis));

  const mm = gsap.matchMedia();
  safe("titles", initTitleReveals);
  safe("fades", initFades);
  safe("counters", initCounters);
  safe("areas", initAreas);
  safe("about", initAbout);
  safe("timeline", () => initTimeline(mm));
  safe("breathing", initBreathing);
  safe("pricing", initPricing);
  safe("testimonials", initTestimonials);
  safe("faq", initFaq);
  safe("booking", initBooking);

  ScrollTrigger.refresh();
}
