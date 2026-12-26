import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  root: "sontix-website-claude",
  base: "/claude/",
  plugins: [react()],
  build: {
    outDir: "../public/claude",
    emptyOutDir: true,
  },
});
