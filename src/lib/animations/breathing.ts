/**
 * Ejercicio de respiración: inhala 4 s, sostén 2 s, exhala 4 s.
 * Sobre la foto de un lago, una línea fina de horizonte sube al inhalar, se queda quieta
 * al sostener y baja al exhalar; la foto se acerca apenas con cada inhalación.
 * Debajo, una sola palabra grande y una barra fina con los segundos de cada fase.
 */
import { EASE, gsap, ScrollTrigger } from "./gsap";
import { qs } from "@/lib/utils/dom";

const PHASES = [
  { word: "Inhala", secs: 4 },
  { word: "Sostén", secs: 2 },
  { word: "Exhala", secs: 4 },
] as const;
const ROUNDS = 8;
const LOW = 78; // posición de la línea (en % del alto de la foto) con los pulmones vacíos
const HIGH = 24; // y con los pulmones llenos
const IDLE_NOTE = "Inhala 4 s, sostén 2 s y exhala 4 s. Ocho vueltas, poco más de un minuto.";

export function initBreathing() {
  const root = qs("[data-breath]");
  if (!root) return;

  const rise = qs("[data-breath-rise]", root);
  const photo = qs("[data-breath-photo]", root);
  const word = qs("[data-breath-word]", root);
  const bar = qs("[data-breath-bar]", root);
  const secs = qs("[data-breath-secs]", root);
  const note = qs("[data-breath-note]", root);
  const toggle = qs<HTMLButtonElement>("[data-breath-toggle]", root);
  const end = qs<HTMLButtonElement>("[data-breath-end]", root);
  if (!rise || !photo || !word || !bar || !secs || !note || !toggle || !end) return;

  gsap.set(rise, { yPercent: LOW });
  gsap.set(photo, { scale: 1, transformOrigin: "50% 60%" });

  let idle: gsap.core.Tween | null = null;
  let session: gsap.core.Timeline | null = null;
  let round = 0;

  // En reposo la línea se mece muy poco, como agua quieta.
  const startIdle = () => {
    idle?.kill();
    idle = gsap.fromTo(rise, { yPercent: LOW }, { yPercent: LOW - 4, duration: 3.5, ease: EASE.breath, repeat: -1, yoyo: true });
  };

  const setWord = (text: string) => {
    if (word.textContent === text) return;
    gsap.timeline()
      .to(word, { opacity: 0, y: -6, filter: "blur(6px)", duration: 0.4, ease: "power1.in" })
      .add(() => { word.textContent = text; })
      .to(word, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "power2.out" });
  };

  const setNote = (text: string) => {
    if (note.textContent === text) return;
    gsap.to(note, { opacity: 0, duration: 0.3, onComplete: () => { note.textContent = text; gsap.to(note, { opacity: 1, duration: 0.6 }); } });
  };

  /** Una fase: palabra nueva, barra de 0 a 100 % y segundos que bajan. */
  const phase = (text: string, duration: number) => {
    const t = { left: duration };
    return gsap.timeline()
      .add(() => setWord(text))
      .fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration, ease: "none", immediateRender: false }, 0)
      .to(t, { left: 0, duration, ease: "none", onUpdate: () => { secs.textContent = `${Math.max(1, Math.ceil(t.left))} s`; } }, 0);
  };

  const buildRound = () => {
    const [inhale, hold, exhale] = PHASES;
    const out = inhale.secs + hold.secs;
    return gsap.timeline()
      .add(() => { round += 1; setNote(`Vuelta ${round} de ${ROUNDS}`); }, 0)
      .add(phase(inhale.word, inhale.secs), 0)
      .to(rise, { yPercent: HIGH, duration: inhale.secs, ease: EASE.breath }, 0)
      .to(photo, { scale: 1.06, duration: inhale.secs, ease: EASE.breath }, 0)
      .add(phase(hold.word, hold.secs), inhale.secs)
      .add(phase(exhale.word, exhale.secs), out)
      .to(rise, { yPercent: LOW, duration: exhale.secs, ease: EASE.breath }, out)
      .to(photo, { scale: 1, duration: exhale.secs, ease: EASE.breath }, out);
  };

  const rest = (text: string, label: string) => {
    session?.kill();
    session = null;
    toggle.textContent = label;
    end.hidden = true;
    setWord(text);
    setNote(IDLE_NOTE);
    secs.textContent = "";
    gsap.to(bar, { scaleX: 0, duration: 0.8, ease: "power1.inOut" });
    gsap.to(photo, { scale: 1, duration: 1.4, ease: EASE.breath });
    gsap.to(rise, { yPercent: LOW, duration: 1.4, ease: EASE.breath, onComplete: startIdle });
  };

  const start = () => {
    round = 0;
    idle?.kill();
    gsap.to(rise, { yPercent: LOW, duration: 0.5, ease: "power1.out" });
    toggle.textContent = "Pausar";
    end.hidden = false;
    session = gsap.timeline({
      delay: 0.5,
      repeat: ROUNDS - 1,
      onComplete: () => rest("Listo", "Repetir"),
    }).add(buildRound());
  };

  const pause = () => {
    if (!session || session.paused()) return;
    session.pause();
    toggle.textContent = "Continuar";
  };

  toggle.addEventListener("click", () => {
    if (!session) start();
    else if (session.paused()) { session.resume(); toggle.textContent = "Pausar"; }
    else pause();
  });
  end.addEventListener("click", () => rest(round > 0 ? "Bien hecho" : "Cuando quieras", "Empezar"));

  // Si sales de la sección, el ejercicio se pausa y te espera.
  ScrollTrigger.create({ trigger: root, start: "top bottom", end: "bottom top", onLeave: pause, onLeaveBack: pause });

  startIdle();
}
