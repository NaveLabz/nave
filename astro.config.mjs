import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://navelabz.com.br",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "auto" },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (p) => !p.includes("/creditos/") && !p.includes("/404"),
      changefreq: "monthly",
      lastmod: new Date(),
      serialize: (i) => ({ ...i, priority: i.url === "https://navelabz.com.br/" ? 1 : 0.8 }),
    }),
  ],
});
