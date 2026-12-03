import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://psicologia-landing-rho.vercel.app",
  server: { port: 4341 },
  image: { layout: "constrained" },
});
