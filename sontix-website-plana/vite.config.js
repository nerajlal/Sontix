import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  root: "sontix-website-plana",
  base: "/plana/",
  plugins: [react()],
  build: {
    outDir: "../public/plana",
    emptyOutDir: true,
  },
});
