import { defineConfig } from "astro/config";

export default defineConfig({
  server: { port: 4341 },
  image: { layout: "constrained" },
});
