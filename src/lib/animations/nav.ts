import type Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";
import { qs, qsa } from "@/lib/utils/dom";

/** Nav que se oculta al bajar, reaparece al subir, gana fondo tras el hero y marca la sección actual. */
export function initNav(lenis: Lenis | null) {
  const nav = qs("[data-nav]");
  if (!nav) return;

  let hidden = false;
  const syncSolid = () => nav.classList.toggle("is-solid", window.scrollY > 40);
  syncSolid();
  window.addEventListener("scroll", syncSolid, { passive: true });
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      const y = self.scroll();
      const shouldHide = self.direction === 1 && y > 400;
      if (shouldHide !== hidden) {
        hidden = shouldHide;
        gsap.to(nav, { yPercent: hidden ? -100 : 0, duration: 0.7, ease: "power2.out" });
      }
    },
  });

  // Enlace activo según la sección visible.
  const links = qsa<HTMLAnchorElement>("[data-nav-link]");
  links.forEach((link) => {
    const section = qs(link.getAttribute("href") ?? "");
    if (!section) return;
    ScrollTrigger.create({
      trigger: section,
      start: "top 45%",
      end: "bottom 45%",
      onToggle: (self) => link.classList.toggle("is-active", self.isActive),
    });
  });

  initMobileMenu(lenis);
}

function initMobileMenu(lenis: Lenis | null) {
  const burger = qs<HTMLButtonElement>("[data-burger]");
  const menu = qs("[data-mobile-menu]");
  if (!burger || !menu) return;

  const items = [...qsa("a", menu), ...qsa("p", menu)];
  const tl = gsap.timeline({ paused: true })
    .set(menu, { visibility: "visible" })
    .to(menu, { opacity: 1, duration: 0.6, ease: "power2.out" })
    .from(items, { y: 24, opacity: 0, stagger: 0.05, duration: 0.8 }, 0.15);

  const setOpen = (open: boolean) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    menu.setAttribute("aria-hidden", String(!open));
    if (open) { tl.timeScale(1).play(); lenis?.stop(); }
    else { tl.timeScale(1.8).reverse(); lenis?.start(); }
  };

  burger.addEventListener("click", () => setOpen(burger.getAttribute("aria-expanded") !== "true"));
  qsa("a", menu).forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") setOpen(false); });
}
