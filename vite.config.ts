import { defineConfig } from "vite";
import solid from "@solidjs/vite-plugin";

export default defineConfig({
  plugins: [solid()],
  server: {
    port: 3000,
    watch: { ignored: ["**/playwright-report/**", "**/test-results/**"] },
  },
  preview: { port: 3000 },
});
