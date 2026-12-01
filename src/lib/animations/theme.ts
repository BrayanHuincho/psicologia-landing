import { qs } from "@/lib/utils/dom";

type Theme = "light" | "dark";
export const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("theme", theme); } catch { /* modo privado */ }
  qs('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#181c19" : "#f4efe6");
}

/** Cambio de tema con un fundido lento de toda la página (View Transitions API). */
export function initTheme() {
  const btn = qs<HTMLButtonElement>("[data-theme-toggle]");
  if (!btn) return;

  const sync = () => btn.setAttribute("aria-label", getTheme() === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
  sync();

  btn.addEventListener("click", () => {
    const next: Theme = getTheme() === "dark" ? "light" : "dark";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) { apply(next); sync(); return; }

    const transition = document.startViewTransition(() => { apply(next); sync(); });
    transition.ready.then(() => {
      document.documentElement.animate(
        { opacity: [0, 1] },
        { duration: 700, easing: "cubic-bezier(.45,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  });
}
