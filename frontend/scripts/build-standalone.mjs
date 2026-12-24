import { build } from "esbuild";
import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const frontend = path.resolve(here, "..");
const outfile = path.resolve(frontend, "..", "client", "standalone.js");

await mkdir(path.dirname(outfile), { recursive: true });
await build({
  entryPoints: [path.join(frontend, "src", "standalone.tsx")],
  bundle: true,
  platform: "browser",
  format: "iife",
  target: "es2020",
  jsx: "automatic",
  minify: true,
  legalComments: "none",
  loader: { ".css": "text", ".png": "dataurl" },
  define: { "process.env.NODE_ENV": '"production"' },
  outfile,
});

// Keep the built file next to the source for local inspection too.
await copyFile(outfile, path.join(frontend, "dist", "standalone.js"));
console.log(`Built ${outfile}`);
