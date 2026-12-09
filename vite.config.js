import { resolve } from "node:path";
import { defineConfig } from "vite";

const siteUrl = new URL(process.env.SITE_URL || "https://cv.epilef.app/");
siteUrl.pathname = siteUrl.pathname.replace(/\/*$/, "/");
const imageUrl = new URL("img/logo-v2.png", siteUrl).href;
const spanishUrl = new URL("es/", siteUrl);
const englishPage = resolve(import.meta.dirname, "index.html");
const spanishPage = resolve(import.meta.dirname, "es/index.html");
const alternateLinks = [
  ["en", siteUrl.href],
  ["es", spanishUrl.href],
  ["x-default", siteUrl.href],
].map(([hreflang, href]) => ({
  tag: "link",
  attrs: { rel: "alternate", hreflang, href },
}));

export default defineConfig({
  appType: "mpa",
  build: {
    modulePreload: false,
    rolldownOptions: {
      input: [englishPage, spanishPage],
    },
  },
  plugins: [
    {
      name: "resume-metadata",
      transformIndexHtml(_html, { filename }) {
        if (filename !== englishPage && filename !== spanishPage) return;
        const pageUrl =
          filename === spanishPage ? spanishUrl.href : siteUrl.href;

        return [
          { tag: "link", attrs: { rel: "canonical", href: pageUrl } },
          { tag: "meta", attrs: { property: "og:url", content: pageUrl } },
          { tag: "meta", attrs: { property: "og:image", content: imageUrl } },
          { tag: "meta", attrs: { name: "twitter:image", content: imageUrl } },
          ...alternateLinks,
        ].map((tag) => ({ ...tag, injectTo: "head" }));
      },
    },
  ],
});
