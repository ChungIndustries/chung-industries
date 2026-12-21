import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    port: 8787,
    strictPort: true,
    // The host of requests over service bindings.
    allowedHosts: ["cpm-registry"],
  },
  // Workers started together (`pnpm dev` in the root) race for the default port.
  plugins: [cloudflare({ inspectorPort: 9230 })],
});
