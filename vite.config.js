import { defineConfig, loadEnv } from "vite";
import { readFileSync } from "node:fs";

export default defineConfig(({ mode }) => {
  const raw =
    process.env.SITE_URL || loadEnv(mode, process.cwd(), "").SITE_URL || "";
  let site = "";
  if (raw) {
    const url = new URL(raw);
    if (
      url.protocol !== "https:" ||
      url.pathname !== "/" ||
      url.search ||
      url.hash ||
      url.username ||
      url.password
    )
      throw Error("SITE_URL deve ser uma origem HTTPS, sem caminho.");
    site = url.origin + "/";
  }
  const productionHeaders = JSON.parse(
    readFileSync(new URL("./vercel.json", import.meta.url), "utf8"),
  ).headers[0].headers;
  const previewHeaders = Object.fromEntries(
    productionHeaders
      .filter((h) => h.key !== "Strict-Transport-Security")
      .map((h) => [h.key, h.value]),
  );
  return {
    base: "./",
    publicDir: false,
    preview: { headers: previewHeaders },
    plugins: [
      {
        name: "esg-release-metadata",
        transformIndexHtml() {
          if (!site) return [];
          const image = new URL("social-card.jpg", site).href;
          return [
            {
              tag: "link",
              attrs: { rel: "canonical", href: site },
              injectTo: "head",
            },
            {
              tag: "meta",
              attrs: { property: "og:url", content: site },
              injectTo: "head",
            },
            {
              tag: "meta",
              attrs: { property: "og:image", content: image },
              injectTo: "head",
            },
            {
              tag: "meta",
              attrs: { name: "twitter:image", content: image },
              injectTo: "head",
            },
            {
              tag: "meta",
              attrs: {
                name: "twitter:image:alt",
                content: "ESG. — Eduardo Souza Guimarães",
              },
              injectTo: "head",
            },
          ];
        },
        generateBundle() {
          this.emitFile({
            type: "asset",
            fileName: "google2d733d237606fb65.html",
            source: readFileSync(
              new URL("./public/google2d733d237606fb65.html", import.meta.url),
            ),
          });
          this.emitFile({
            type: "asset",
            fileName: "social-card.jpg",
            source: readFileSync(
              new URL("./public/social-card.jpg", import.meta.url),
            ),
          });
          this.emitFile({
            type: "asset",
            fileName: "robots.txt",
            source:
              "User-agent: *\nAllow: /\n" +
              (site ? "Sitemap: " + site + "sitemap.xml\n" : ""),
          });
          if (site)
            this.emitFile({
              type: "asset",
              fileName: "sitemap.xml",
              source:
                '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
                site +
                "</loc></url></urlset>\n",
            });
        },
      },
    ],
  };
});
