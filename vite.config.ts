import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import { seoPagesPlugin } from "./plugins/seoPagesPlugin";

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), svgr(), seoPagesPlugin()],
  cacheDir: ".vite",
  build: {
    // 서버용 빌드는 본문을 미리 그리는 데만 쓰고 지운다 (scripts/prerender.mjs)
    outDir: isSsrBuild ? "dist-ssr" : "dist",
    copyPublicDir: !isSsrBuild,
  },
}));
