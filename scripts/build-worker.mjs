import {
  readdir,
  readFile,
  mkdir,
  writeFile,
  copyFile,
} from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { build } from "esbuild";

const root = resolve("out");
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".map": "application/json",
};
const assets = {};
async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await collect(path);
    else {
      const key = "/" + relative(root, path).replaceAll("\\", "/");
      const extension = entry.name.slice(entry.name.lastIndexOf("."));
      assets[key] = {
        type: types[extension] || "application/octet-stream",
        body: (await readFile(path)).toString("base64"),
      };
    }
  }
}
await collect(root);
await mkdir("dist/server", { recursive: true });
await mkdir("dist/.openai", { recursive: true });
await build({
  entryPoints: ["worker/index.ts"],
  outfile: "dist/server/index.js",
  bundle: true,
  minify: true,
  format: "esm",
  platform: "browser",
  target: "es2022",
  plugins: [
    {
      name: "school-static-assets",
      setup(bundler) {
        bundler.onResolve({ filter: /^virtual:school-assets$/ }, () => ({
          path: "assets",
          namespace: "school",
        }));
        bundler.onLoad({ filter: /.*/, namespace: "school" }, () => ({
          contents: `export default ${JSON.stringify(assets)}`,
          loader: "js",
        }));
      },
    },
  ],
});
await copyFile(".openai/hosting.json", "dist/.openai/hosting.json");
await writeFile(
  "dist/build-info.json",
  JSON.stringify(
    {
      framework: "Next.js",
      staticPages: Object.keys(assets).filter((key) => key.endsWith(".html"))
        .length,
      assets: Object.keys(assets).length,
    },
    null,
    2,
  ),
);
console.log(
  `Built Next.js static pages + admissions Worker (${Object.keys(assets).length} embedded assets).`,
);
