import { booking } from "@/data/content";

/** Próximos días de atención (sin domingos), empezando mañana. */
export function nextDays(count: number): Date[] {
  const out: Date[] = [];
  const d = new Date();
  while (out.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) out.push(new Date(d));
  }
  return out;
}

/** Horarios de ese día según la agenda (los sábados solo en la mañana). */
export const hoursFor = (d: Date): readonly string[] =>
  d.getDay() === 6 ? booking.hours.saturday : booking.hours.weekday;

/** Horarios ocupados según la fecha: la agenda parece real y no cambia al recargar. */
export const isTaken = (d: Date, i: number) => (d.getDate() * 7 + i * 3) % 5 === 0;
