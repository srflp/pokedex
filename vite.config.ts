import { defineConfig } from "vite";
import solid from "@solidjs/vite-plugin";
import { patchCssModules } from "vite-css-modules";

export default defineConfig(({ command }) => ({
  plugins: [
    // Writes a .d.ts next to each CSS module, so typos in class names fail the type check.
    // Skipped in builds, as it stops the Solid plugin from inlining class names into templates.
    command === "serve" &&
      patchCssModules({ exportMode: "default", generateSourceTypes: true, declarationMap: true }),
    solid(),
  ],
  server: {
    port: 3000,
    watch: { ignored: ["**/playwright-report/**", "**/test-results/**"] },
  },
  preview: { port: 3000 },
}));
