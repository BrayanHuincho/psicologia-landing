import { gsap, ScrollTrigger, SplitText } from "./gsap";
import { qs, qsa } from "@/lib/utils/dom";

const HOLD = 9; // segundos que se queda cada testimonio

/** Testimonios: uno a la vez, cambiando con un fundido lento línea por línea. */
export function initTestimonials() {
  const root = qs("[data-quotes]");
  if (!root) return;
  const quotes = qsa("[data-quote]", root);
  const index = qs("[data-quote-index]", root);
  const bar = qs("[data-quote-progress]", root);
  if (quotes.length < 2 || !bar) return;

  let current = 0;
  let busy = false;
  let inView = false;
  let hover = false;

  const timer = gsap.fromTo(bar, { scaleX: 0 }, {
    scaleX: 1, duration: HOLD, ease: "none", paused: true,
    onComplete: () => show(current + 1),
  });

  function show(to: number) {
    if (busy) return;
    busy = true;
    const next = (to + quotes.length) % quotes.length;
    const out = quotes[current];
    const inn = quotes[next];
    timer.pause(0);

    gsap.to(out, {
      opacity: 0, y: -10, filter: "blur(6px)", duration: 0.6, ease: "power1.in",
      onComplete: () => {
        out.classList.remove("is-active");
        out.setAttribute("aria-hidden", "true");
        gsap.set(out, { clearProps: "opacity,transform,filter" });

        inn.classList.add("is-active");
        inn.setAttribute("aria-hidden", "false");
        if (index) index.textContent = String(next + 1);
        current = next;

        const text = qs("[data-quote-text]", inn);
        const cap = qs("figcaption", inn);
        const tl = gsap.timeline({ onComplete: () => { busy = false; if (inView && !hover) timer.restart(); } });
        if (text) {
          const split = SplitText.create(text, { type: "lines", linesClass: "split-line" });
          tl.from(split.lines, { opacity: 0, y: 16, filter: "blur(6px)", stagger: 0.14, duration: 1.3, onComplete: () => split.revert() }, 0);
        }
        if (cap) tl.from(cap, { opacity: 0, y: 10, duration: 1 }, 0.4);
      },
    });
  }

  ScrollTrigger.create({
    trigger: root,
    start: "top 80%",
    end: "bottom 20%",
    onToggle: (self) => {
      inView = self.isActive;
      if (inView && !hover && !busy) timer.play();
      else timer.pause();
    },
  });

  const pause = () => { hover = true; timer.pause(); };
  const resume = () => { hover = false; if (inView && !busy) timer.play(); };
  root.addEventListener("mouseenter", pause);
  root.addEventListener("mouseleave", resume);
  root.addEventListener("focusin", pause);
  root.addEventListener("focusout", resume);

  qs("[data-quote-next]", root)?.addEventListener("click", () => show(current + 1));
  qs("[data-quote-prev]", root)?.addEventListener("click", () => show(current - 1));
}
