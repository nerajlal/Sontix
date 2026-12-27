import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  root: "sontix-website-alt",
  base: "/alt/",
  plugins: [react()],
  build: {
    outDir: "../public/alt",
    emptyOutDir: true,
  },
});
