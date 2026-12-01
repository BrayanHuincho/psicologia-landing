import type { ImageMetadata } from "astro";

export interface NavLink { label: string; href: string }

export type AreaTone = "sage" | "sand" | "terra";
export interface Area {
  key: string;
  title: string;
  text: string;
  signs: string[];
  tone: AreaTone;
  /** Trazo SVG (viewBox 0 0 48 48) dibujado a mano para cada área. */
  icon: string;
}

export interface Credential { year: string; title: string; place: string }

export interface Stat { value: number; suffix?: string; label: string }

export interface TimelineStep { moment: string; title: string; text: string }

export interface Plan {
  key: string;
  name: string;
  price: number;
  duration: string;
  where: string;
  features: string[];
  featured?: boolean;
}

export interface Testimonial { quote: string; initials: string; detail: string }

export interface Faq { question: string; answer: string }

export interface Photo { src: ImageMetadata; alt: string }
