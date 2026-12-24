import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { SITE } from "./src/utils/site.mjs";
import { CATEGORIES, categoryUrl } from "./src/utils/categories.mjs";

const PRODUCTS =
  "https://firestore.googleapis.com/v1/projects/shopio-a790f/databases/(default)/documents/products?pageSize=300&mask.fieldPaths=category";

// Makes sitemap.xml, the list of pages for Google, at every build. New products
// are in it after the next build.
const sitemap = () => ({
  name: "sitemap",
  apply: "build",
  async generateBundle() {
    const urls = ["/", "/products", ...CATEGORIES.map((c) => categoryUrl(c.value))];
    urls.push("/about", "/contact", "/privacy", "/terms");
    try {
      let next = "";
      do {
        const response = await fetch(`${PRODUCTS}&pageToken=${next}`, {
          signal: AbortSignal.timeout(10000),
        });
        if (!response.ok) throw new Error(`Firestore answered ${response.status}`);
        const { documents = [], nextPageToken } = await response.json();
        documents.forEach(({ name }) =>
          urls.push(`/productDetails/${name.split("/").pop()}`)
        );
        next = encodeURIComponent(nextPageToken || "");
      } while (next);
    } catch (error) {
      this.warn(`The sitemap has no products this time: ${error.message}`);
    }
    const list = urls.map((url) => `  <url><loc>${SITE}${url}</loc></url>`);
    this.emitFile({
      type: "asset",
      fileName: "sitemap.xml",
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${list.join("\n")}\n</urlset>\n`,
    });
  },
});

export default defineConfig({
  plugins: [react(), tailwindcss(), sitemap()],
  // Only variables starting with this are readable in the browser.
  // Never give a secret key this prefix.
  envPrefix: "REACT_APP_",
  server: { port: 3000 },
  preview: { port: 3000 },
  build: { outDir: "build" },
});
