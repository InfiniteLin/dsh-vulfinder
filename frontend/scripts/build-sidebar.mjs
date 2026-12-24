import { build } from "esbuild";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const result = await build({
  absWorkingDir: root,
  entryPoints: ["src/sidebar.tsx"],
  bundle: true,
  write: false,
  format: "cjs",
  platform: "browser",
  target: "es2022",
  minify: true,
  jsx: "transform",
  tsconfigRaw: { compilerOptions: { jsx: "react" } },
  external: ["react", "react-dom"],
  define: { "process.env.NODE_ENV": '"production"' },
  loader: { ".css": "text", ".png": "dataurl" },
});
const output = `/* Vulfinder sidebar. Source: frontend/src. AGPL-3.0-only. */\nwindow.__ModuleLoader__.load({id:'dsh-vulfinder',factory:(require)=>{var module={exports:{}};var exports=module.exports;${result.outputFiles[0].text}\nreturn module.exports;}});\n`;
await mkdir(path.join(root, "dist/sidebar"), { recursive: true });
await writeFile(path.join(root, "dist/sidebar/index.js"), output);
console.log(
  "Built dist/sidebar/index.js (host React, CSS included). Existing client/index.js is unchanged.",
);
