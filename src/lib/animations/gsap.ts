/**
 * Punto único de registro de GSAP y sus plugins.
 * Todos los módulos importan desde aquí para no registrar dos veces.
 */
import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MorphSVGPlugin);
// Movimiento lento y sin rebote en todo el sitio.
gsap.defaults({ ease: "power2.out", duration: 1.2 });
gsap.config({ nullTargetWarn: false });

/** Curvas compartidas: entrada suave y "respiración" (sube y baja sin aristas). */
export const EASE = { soft: "power2.out", breath: "sine.inOut", lift: "power3.inOut" } as const;

export { DrawSVGPlugin, gsap, MorphSVGPlugin, ScrollTrigger, SplitText };
