import { defineConfig } from "astro/config";

const site = process.env.ASTRO_SITE || "https://tah4s.github.io";
const base = process.env.ASTRO_BASE || "/";

export default defineConfig({
  output: "static",
  site,
  base,
  devToolbar: {
    enabled: false
  },
  i18n: {
    defaultLocale: "tr",
    locales: ["tr", "en"],
    routing: {
      prefixDefaultLocale: false
    }
  }
});
