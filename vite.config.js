import { defineConfig } from "vite";

const siteUrl = new URL(process.env.SITE_URL || "https://cv.epilef.app/");
siteUrl.pathname = siteUrl.pathname.replace(/\/*$/, "/");
const imageUrl = new URL("img/logo-v2.png", siteUrl).href;

export default defineConfig({
  appType: "mpa",
  build: {
    modulePreload: false,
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
