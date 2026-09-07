import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    assetsInlineLimit: 4096,
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        notFound: resolve(__dirname, "404.html"),
      },
    },
  },
});
