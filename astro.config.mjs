import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const base = process.env.ASTRO_BASE || "/";

export default defineConfig({
  site: "https://rezolv.help",
  base,
  output: "static",
  compressHTML: false,
  trailingSlash: "ignore",
  integrations: [sitemap()],
  build: {
    assets: "_astro",
  },
});
