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
      const shouldHide = !document.body.classList.contains("menu-open") && !nav.contains(document.activeElement) && self.direction === 1 && y > 400;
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


  menu.inert = true;
  const background = [...document.querySelectorAll<HTMLElement>('main, footer')];
  let opened = false;
  const setOpen = (open: boolean, restoreFocus = true) => {
    if (open === opened) return;
    opened = open;
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Cerrar men?" : "Abrir men?");
    menu.setAttribute("aria-hidden", String(!open));
    menu.inert = !open;
    background.forEach((el) => { el.inert = open; });
    document.body.classList.toggle("menu-open", open);
    if (open) {
      gsap.set("[data-nav]", { yPercent: 0 });
      gsap.set(menu, { visibility: "visible" });
      tl.timeScale(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 100 : 1).play();
      lenis?.stop();
      menu.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    } else {
      tl.timeScale(2).reverse();
      lenis?.start();
      if (restoreFocus) burger.focus({ preventScroll: true });
    }
  };
  burger.addEventListener("click", () => setOpen(!opened));
  qsa<HTMLAnchorElement>("a", menu).forEach((a) => a.addEventListener("click", () => setOpen(false, false)));
  document.addEventListener("keydown", (e) => {
    if (!opened) return;
    if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    if (e.key !== "Tab") return;
    const focusable = [burger, ...qsa<HTMLElement>('a[href], button:not(:disabled)', menu)];
    const index = focusable.indexOf(document.activeElement as HTMLElement);
    if (e.shiftKey && index <= 0) { e.preventDefault(); focusable.at(-1)?.focus(); }
    else if (!e.shiftKey && index === focusable.length - 1) { e.preventDefault(); burger.focus(); }
  });
  window.addEventListener("resize", () => {
    if (opened && getComputedStyle(burger).display === "none") setOpen(false);
  }, { passive: true });
}
