import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import { seoPagesPlugin } from "./plugins/seoPagesPlugin";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), svgr(), seoPagesPlugin()],
  cacheDir: ".vite",
  build: {
    outDir: "dist",
  },
});
