import type { NavLink } from "@/types";

export const site = {
  name: "Lucía Ramos",
  fullName: "Lucía Ramos Vega",
  role: "Psicología clínica",
  title: "Lucía Ramos · Psicóloga clínica en Miraflores y online",
  description:
    "Terapia psicológica para adultos y parejas en Miraflores y por videollamada. Ansiedad, depresión, duelo, autoestima y estrés laboral. Primera sesión desde S/ 140.",
  license: "C.Ps.P. 28417",
  phone: "+51 961 482 307",
  whatsapp: "https://wa.me/51961482307",
  email: "consulta@luciaramos.pe",
  address: "Calle Schell 343, of. 502, Miraflores",
  reference: "A dos cuadras del Parque Kennedy",
  hours: [
    { days: "Lunes a viernes", time: "9:00 – 20:00" },
    { days: "Sábados", time: "9:00 – 13:00" },
  ],
  ruc: "10452318764",
  social: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "WhatsApp", href: "https://wa.me/51961482307" },
  ],
} as const;

export const navLinks: NavLink[] = [
  { label: "Cómo te ayudo", href: "#ayuda" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Primera sesión", href: "#primera-sesion" },
  { label: "Respira", href: "#respira" },
  { label: "Tarifas", href: "#tarifas" },
  { label: "Preguntas", href: "#preguntas" },
];
