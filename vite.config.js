import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    assetsInlineLimit: 4096,
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        notFound: resolve(__dirname, "404.html"),
        solutions: resolve(__dirname, "solutions/index.html"),
        performanceMarketing: resolve(__dirname, "performance-marketing/index.html"),
        growthStrategy: resolve(__dirname, "growth-strategy/index.html"),
        creatorGrowth: resolve(__dirname, "creator-growth/index.html"),
        landingPages: resolve(__dirname, "landing-pages/index.html"),
        wellnessYoga: resolve(__dirname, "wellness-yoga-marketing/index.html"),
        educationMission: resolve(__dirname, "education-mission-orgs/index.html"),
        punePartner: resolve(__dirname, "pune-growth-partner/index.html"),
      },
    },
  },
});
