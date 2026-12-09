import { resolve } from "node:path";
import { defineConfig } from "vite";

const siteUrl = new URL(
  process.env.SITE_URL || "https://khanos.github.io/curriculum/",
);
siteUrl.pathname = siteUrl.pathname.replace(/\/*$/, "/");
const imageUrl = new URL("img/logo-v2.png", siteUrl).href;

export default defineConfig({
  base: process.env.PAGES_BASE_PATH || "/",
  build: {
    modulePreload: false,
    rolldownOptions: {
      input: [
        resolve(import.meta.dirname, "index.html"),
        resolve(import.meta.dirname, "404.html"),
      ],
    },
  },
  plugins: [
    {
      name: "resume-metadata",
      transformIndexHtml(_html, { path }) {
        if (path !== "/index.html" && path !== "/") return;

        return [
          { tag: "link", attrs: { rel: "canonical", href: siteUrl.href } },
          { tag: "meta", attrs: { property: "og:url", content: siteUrl.href } },
          { tag: "meta", attrs: { property: "og:image", content: imageUrl } },
          { tag: "meta", attrs: { name: "twitter:image", content: imageUrl } },
        ].map((tag) => ({ ...tag, injectTo: "head" }));
      },
    },
  ],
});
