import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { build } from "vite";

// Render the same component tree used by the browser. Only dist is published.
await build({
  logLevel: "error",
  build: {
    ssr: "src/App.jsx",
    outDir: "node_modules/.cache/portfolio-ssr",
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: "App.mjs" } },
  },
});
const { default: App } = await import("../node_modules/.cache/portfolio-ssr/App.mjs");
const shell = await readFile("dist/index.html", "utf8");
const marker = '<div id="root"></div>';
if (!shell.includes(marker)) throw new Error("Missing portfolio root in HTML template");
const html = renderToString(createElement(App));
await writeFile("dist/index.html", shell.replace(marker, () => `<div id="root">${html}</div>`));
