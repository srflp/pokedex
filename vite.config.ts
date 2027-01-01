import { defineConfig } from "vite";
import solid from "@solidjs/vite-plugin";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";

export default defineConfig({
  plugins: [vanillaExtractPlugin(), solid()],
  server: {
    port: 3000,
    watch: { ignored: ["**/playwright-report/**", "**/test-results/**"] },
  },
  preview: { port: 3000 },
});
