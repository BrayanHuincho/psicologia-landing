/**
 * Reserva por pasos: motivo → modalidad → día y hora → datos → confirmación.
 * Cada paso valida antes de avanzar; el cambio de paso es un fundido con desenfoque
 * y la tarjeta ajusta su alto con suavidad para que nada salte.
 */
import { gsap, ScrollTrigger } from "./gsap";
import { qs, qsa } from "@/lib/utils/dom";
import { hoursFor, isTaken, nextDays } from "@/lib/utils/agenda";

const SHORT = new Intl.DateTimeFormat("es-PE", { weekday: "short" });
const LONG = new Intl.DateTimeFormat("es-PE", { weekday: "long", day: "numeric", month: "long" });
const MONTH = new Intl.DateTimeFormat("es-PE", { month: "long" });
const TOTAL = 4;

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function initBooking() {
  const form = qs<HTMLFormElement>("[data-booking]");
  if (!form) return;

  const steps = qsa("[data-step]", form);
  const box = qs("[data-booking-box]", form);
  const prev = qs<HTMLButtonElement>("[data-prev]", form);
  const next = qs<HTMLButtonElement>("[data-next]", form);
  const error = qs("[data-booking-error]", form);
  const actions = qs("[data-booking-actions]", form);
  const num = qs("[data-booking-num]", form);
  const stepName = qs("[data-booking-name]", form);
  const fill = qs("[data-booking-fill]", form);
  const indicators = qsa("[data-booking-indicator]", form);
  const daysBox = qs("[data-days]", form);
  const hoursBox = qs("[data-hours]", form);
  if (!box || !prev || !next || !error || !actions || !daysBox || !hoursBox) return;

  const values: Record<string, string> = {};
  let current = 0;
  let busy = false;

  // ---------- Días y horas (se generan en el navegador para estar siempre al día) ----------
  const days = nextDays(12);
  const monthLabel = qs("[data-month-label]", form);
  if (monthLabel) monthLabel.textContent = `Próximos días de ${MONTH.format(days[0])}${MONTH.format(days[0]) !== MONTH.format(days[days.length - 1]) ? ` y ${MONTH.format(days[days.length - 1])}` : ""}. Domingos cerrado.`;

  daysBox.append(...days.map((d, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    b.dataset.value = LONG.format(d);
    b.dataset.index = String(i);
    b.setAttribute("aria-label", cap(LONG.format(d)));
    b.innerHTML = `<small>${SHORT.format(d).replace(".", "")}</small><b>${d.getDate()}</b>`;
    return b;
  }));

  const emptyHours = hoursBox.innerHTML;
  const renderHours = (d: Date) => {
    const list = hoursFor(d);
    hoursBox.replaceChildren(...list.map((h, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-pressed", "false");
      b.dataset.value = h;
      b.textContent = h;
      if (isTaken(d, i)) {
        b.disabled = true;
        b.setAttribute("aria-label", `${h}, ocupado`);
      }
      return b;
    }));
    delete values.hora;
    gsap.from(hoursBox.children, { opacity: 0, y: 8, stagger: 0.05, duration: 0.7 });
  };

  // ---------- Selección única por grupo ----------
  const select = (group: HTMLElement, btn: HTMLButtonElement) => {
    qsa("button", group).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    const key = group.dataset.group ?? "";
    values[key] = btn.dataset.value ?? btn.textContent?.trim() ?? "";
    if (key === "modalidad") values.precio = btn.dataset.price ?? "";
    if (key === "dia") renderHours(days[Number(btn.dataset.index)]);
    error.textContent = "";
  };

  qsa("[data-group]", form).forEach((group) => {
    group.addEventListener("click", (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("button");
      if (!btn || btn.disabled || !group.contains(btn)) return;
      select(group, btn);
    });
  });

  // Los botones de la sección de tarifas dejan elegida la modalidad.
  document.addEventListener("booking:preset", (e) => {
    const mode = (e as CustomEvent<{ modalidad?: string }>).detail?.modalidad;
    const group = qs('[data-group="modalidad"]', form);
    const btn = group && mode ? qs<HTMLButtonElement>(`[data-value="${mode}"]`, group) : null;
    if (group && btn) select(group, btn);
  });

  // ---------- Validación ----------
  const fieldOk = (input: HTMLInputElement | HTMLTextAreaElement) =>
    input.checkValidity() && (input.name !== "nombre" || input.value.trim().length >= 3);

  const validate = (): string | null => {
    if (current === 0 && !values.motivo) return "Elige un motivo para continuar. Si no lo tienes claro, marca «Aún no lo sé».";
    if (current === 1 && !values.modalidad) return "Elige si prefieres la sesión presencial u online.";
    if (current === 2 && !values.dia) return "Elige un día.";
    if (current === 2 && !values.hora) return "Ahora elige una hora libre.";
    if (current === 3) {
      let firstBad: HTMLInputElement | null = null;
      for (const input of qsa<HTMLInputElement>('input:not([type="checkbox"])', steps[3])) {
        const bad = !fieldOk(input);
        input.closest(".field")?.classList.toggle("is-error", bad);
        if (bad && !firstBad) firstBad = input;
      }
      const consent = qs<HTMLInputElement>('input[name="acepto"]', steps[3]);
      consent?.closest(".check")?.classList.toggle("is-error", !consent.checked);
      if (firstBad) { firstBad.focus(); return "Revisa los campos marcados."; }
      if (consent && !consent.checked) return "Necesito tu autorización para usar tus datos solo para coordinar la cita.";
    }
    return null;
  };

  // El error de cada campo desaparece en cuanto se corrige.
  qsa<HTMLInputElement>("input", form).forEach((input) => {
    const evt = input.type === "checkbox" ? "change" : "input";
    input.addEventListener(evt, () => {
      const wrap = input.closest(".field, .check");
      if (!wrap?.classList.contains("is-error")) return;
      const ok = input.type === "checkbox" ? input.checked : fieldOk(input);
      if (ok) wrap.classList.remove("is-error");
      if (!qs(".is-error", form)) error.textContent = "";
    });
  });

  // ---------- Cambio de paso ----------
  const updateHead = (to: number) => {
    const done = to >= TOTAL;
    if (num) num.textContent = String(Math.min(to + 1, TOTAL));
    if (stepName) stepName.textContent = done ? "Solicitud enviada" : steps[to].dataset.stepName ?? "";
    if (fill) gsap.to(fill, { scaleX: done ? 1 : (to + 1) / TOTAL, duration: 1, ease: "power2.inOut" });
    indicators.forEach((li, i) => {
      li.classList.toggle("is-active", i === to);
      li.classList.toggle("is-done", i < to);
    });
    prev.style.visibility = to > 0 && !done ? "visible" : "hidden";
    next.textContent = to === TOTAL - 1 ? "Enviar solicitud" : "Continuar";
  };

  const go = (to: number, after?: () => void) => {
    if (busy || to === current) return;
    busy = true;
    const dir = to > current ? 1 : -1;
    const from = steps[current];
    const target = steps[to];
    const h0 = box.offsetHeight;

    gsap.timeline({
      onComplete: () => {
        gsap.set(box, { clearProps: "height,overflow" });
        ScrollTrigger.refresh();
        after?.();
      },
    })
      .to(from, { opacity: 0, y: -12 * dir, filter: "blur(4px)", duration: 0.45, ease: "power1.in" })
      .add(() => {
        from.classList.remove("is-active");
        gsap.set(from, { clearProps: "opacity,transform,filter" });
        target.classList.add("is-active");
        current = to;
        updateHead(to);
        const h1 = box.offsetHeight;
        gsap.fromTo(box, { height: h0, overflow: "hidden" }, { height: h1, duration: 0.75, ease: "power2.inOut" });
        // El siguiente clic se acepta en cuanto el paso nuevo empieza a verse.
        gsap.delayedCall(0.35, () => { busy = false; });
      })
      .fromTo(target.children,
        { opacity: 0, y: 14 * dir, filter: "blur(4px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", stagger: 0.07, duration: 0.9, ease: "power2.out", immediateRender: false },
        "+=0.05");
  };

  // ---------- Confirmación ----------
  const tick = qsa<SVGGeometryElement>(".tick circle, .tick path", form);
  gsap.set(tick, { drawSVG: "0%" });

  const finish = () => {
    const data = new FormData(form);
    const first = String(data.get("nombre") ?? "").trim().split(/\s+/)[0];
    const doneName = qs("[data-done-name]", form);
    if (doneName) doneName.textContent = first;

    const rows: [string, string][] = [
      ["Motivo", values.motivo],
      ["Modalidad", `${values.modalidad} · S/ ${values.precio}`],
      ["Fecha", `${cap(values.dia)}, ${values.hora}`],
      ["Te escribo al", String(data.get("tel") ?? "")],
    ];
    const summary = qs("[data-done-summary]", form);
    summary?.replaceChildren(...rows.flatMap(([k, v]) => {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = k;
      dd.textContent = v;
      return [dt, dd];
    }));

    error.textContent = "";
    gsap.to(actions, { opacity: 0, duration: 0.4, onComplete: () => { actions.hidden = true; } });
    go(TOTAL, () => {
      gsap.timeline()
        .to(tick[0], { drawSVG: "100%", duration: 1.2, ease: "power2.inOut" })
        .to(tick[1], { drawSVG: "100%", duration: 0.7, ease: "power2.out" }, "-=0.2");
    });
  };

  const reset = () => {
    form.reset();
    Object.keys(values).forEach((k) => delete values[k]);
    qsa("[aria-pressed]", form).forEach((b) => b.setAttribute("aria-pressed", "false"));
    qsa(".is-error", form).forEach((el) => el.classList.remove("is-error"));
    hoursBox.innerHTML = emptyHours;
    gsap.set(tick, { drawSVG: "0%" });
    actions.hidden = false;
    gsap.to(actions, { opacity: 1, duration: 0.6 });
    go(0);
  };

  // ---------- Eventos ----------
  form.addEventListener("submit", (e) => e.preventDefault());
  next.addEventListener("click", () => {
    const msg = validate();
    if (msg) {
      error.textContent = msg;
      // Aviso suave: el mensaje aparece, sin sacudidas.
      gsap.fromTo(error, { opacity: 0, y: -4 }, { opacity: 1, y: 0, duration: 0.6 });
      return;
    }
    error.textContent = "";
    if (current === TOTAL - 1) finish();
    else go(current + 1);
  });
  prev.addEventListener("click", () => { error.textContent = ""; go(current - 1); });
  qs("[data-booking-reset]", form)?.addEventListener("click", reset);
}
