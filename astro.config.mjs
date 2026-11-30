import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// GitHub Pages serves this repo from a sub-path, so every internal link
// goes through import.meta.env.BASE_URL (see src/lib/url.ts).
export default defineConfig({
  site: "https://raymanwaytt.github.io",
  base: "/analytical_eng_portfolio/",
  trailingSlash: "always",
  integrations: [mdx(), sitemap()],
  build: { format: "directory" },
  vite: {
    // Point Vite at an empty folder so it never reads local .env files.
    envDir: "./config/env",
  },
});
