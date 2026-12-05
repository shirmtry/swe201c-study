import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

const webRoot = resolve(__dirname);

/**
 * Offline web/Android build.
 *
 * The whole question bank is bundled, so the output is a static site with no
 * network access. `outDir` can be pointed at `../public` (Vercel static output)
 * or `../mobile/www` (copy source for the APK) with the WEB_OUT_DIR variable.
 */
const outDir = process.env.WEB_OUT_DIR ? resolve(webRoot, process.env.WEB_OUT_DIR) : resolve(webRoot, "../public");

export default defineConfig({
  root: webRoot,
  base: "./",
  plugins: [react()],
  build: {
    outDir,
    emptyOutDir: true,
    target: "es2019",
    sourcemap: false,
    rollupOptions: {
      input: resolve(webRoot, "index.html"),
    },
  },
  server: {
    host: "127.0.0.1",
    port: 5274,
    strictPort: true,
  },
});
