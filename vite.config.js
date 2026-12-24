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
  "schema",
  "private",
  ".git",
]);

function collectHtml(dir, keyPrefix, input) {
  for (const name of readdirSync(dir)) {
    if (skip.has(name) || name.startsWith(".")) continue;
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    const index = join(full, "index.html");
    const key = keyPrefix ? `${keyPrefix}-${name}` : name;
    if (existsSync(index)) input[key] = index;
    collectHtml(full, key, input);
  }
}

function htmlInputs() {
  const input = {
    main: resolve(__dirname, "index.html"),
    notFound: resolve(__dirname, "404.html"),
  };
  collectHtml(__dirname, "", input);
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
