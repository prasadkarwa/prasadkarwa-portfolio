import { defineConfig } from "vite";
import { existsSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const skip = new Set([
  "node_modules",
  "dist",
  "public",
  "src",
  "functions",
  "contact-worker",
  "scripts",
  "prompts",
  ".git",
]);

function htmlInputs() {
  const input = {
    main: resolve(__dirname, "index.html"),
    notFound: resolve(__dirname, "404.html"),
  };
  for (const name of readdirSync(__dirname)) {
    if (skip.has(name)) continue;
    const dir = join(__dirname, name);
    if (!statSync(dir).isDirectory()) continue;
    const index = join(dir, "index.html");
    if (existsSync(index)) input[name] = index;
  }
  return input;
}

export default defineConfig({
  build: {
    assetsInlineLimit: 4096,
    rollupOptions: {
      input: htmlInputs(),
    },
  },
});
