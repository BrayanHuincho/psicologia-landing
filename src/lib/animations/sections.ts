import { EASE, gsap, ScrollTrigger } from "./gsap";
import { qs, qsa } from "@/lib/utils/dom";
import { MQ } from "@/lib/utils/dom";

/** Motivos de consulta: las tarjetas llegan en ola y cada ícono se dibuja a mano. */
export function initAreas() {
  const cards = qsa("[data-area]");
  if (!cards.length) return;
  gsap.set(qsa("[data-area-icon]"), { drawSVG: "0%" });

  ScrollTrigger.batch(cards, {
    start: "top 88%",
    once: true,
    onEnter: (els) => {
      gsap.from(els, { opacity: 0, y: 30, stagger: 0.12, duration: 1.4 });
      els.forEach((el, i) => {
        const icon = el.querySelector("[data-area-icon]");
        if (icon) gsap.to(icon, { drawSVG: "100%", duration: 1.8, ease: EASE.breath, delay: 0.3 + i * 0.12 });
      });
    },
  });
}

/** Sobre mí: el retrato se abre como un arco y luego la foto de la sala sube a su esquina. */
export function initAbout() {
  const photo = qs("[data-about-photo]");
  const img = qs("[data-about-img]");
  const room = qs("[data-about-room]");
  if (photo) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: photo, start: "top 85%", once: true } });
    tl.fromTo(photo,
      { clipPath: "inset(28% 0% 0% 0% round 999px 999px 32px 32px)" },
      { clipPath: "inset(0% 0% 0% 0% round 999px 999px 32px 32px)", duration: 1.7, ease: EASE.lift }, 0);
    if (img) tl.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 2.2 }, 0);
    if (room) tl.from(room, { opacity: 0, y: 30, duration: 1.3 }, 0.7);
  }

  const creds = qsa("[data-cred]");
  if (creds.length) {
    gsap.from(creds, { opacity: 0, x: -12, stagger: 0.1, duration: 1.2, scrollTrigger: { trigger: creds[0], start: "top 90%", once: true } });
  }
}

/** Primera sesión: la línea del recorrido crece con el scroll y enciende cada paso. */
export function initTimeline(mm: gsap.MatchMedia) {
  const root = qs("[data-timeline]");
  const line = qs("[data-timeline-line]");
  const steps = qsa("[data-timeline-step]");
  if (!root || !line || !steps.length) return;

  gsap.set(line, { scaleY: 0 });
  gsap.to(line, {
    scaleY: 1,
    ease: "none",
    scrollTrigger: { trigger: root, start: "top 65%", end: "bottom 65%", scrub: 0.8 },
  });

  steps.forEach((step) => {
    ScrollTrigger.create({
      trigger: step,
      start: "top 65%",
      onEnter: () => step.classList.add("is-on"),
      onLeaveBack: () => step.classList.remove("is-on"),
    });
    gsap.from(step, { opacity: 0, y: 26, duration: 1.4, scrollTrigger: { trigger: step, start: "top 90%", once: true } });
  });

  // En escritorio la foto acompaña con un desplazamiento muy leve.
  mm.add(MQ.desktop, () => {
    const photo = qs("[data-reveal-photo] img");
    if (photo) gsap.fromTo(photo, { yPercent: -6, scale: 1.12 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } });
  });
}

/** Tarifas: las tarjetas suben juntas, la destacada un poco después. */
export function initPricing() {
  const plans = qsa("[data-plan]");
  if (!plans.length) return;
  gsap.from(plans, { opacity: 0, y: 34, stagger: 0.14, duration: 1.4, scrollTrigger: { trigger: plans[0], start: "top 86%", once: true } });

  // El botón de cada plan deja preseleccionada la modalidad en la reserva.
  qsa<HTMLAnchorElement>("[data-plan-cta]").forEach((a) => {
    a.addEventListener("click", () => {
      const key = a.dataset.planCta;
      const mode = key === "online" ? "Online" : key === "presencial" ? "Presencial" : null;
      if (key === "pareja") {
        qs<HTMLButtonElement>('[data-group="motivo"] [data-value="Terapia de pareja"]')?.click();
      }
      if (mode) document.dispatchEvent(new CustomEvent("booking:preset", { detail: { modalidad: mode } }));
    });
  });
}
