// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: process.env.PAGES_BASE_PATH ?? "/KESHAV-DUBEY-PORTFOLIO",
  vite: { plugins: [tailwindcss()] },
});
