import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://sikshadham.in",
  trailingSlash: "always",
  integrations: [
    sitemap({
      changefreq: "weekly",
      priority: 0.85,
      lastmod: new Date("2026-12-13"),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
