import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
  server: {
    // Apart from cpm-registry (8787) and cpm-web (5173), which run alongside.
    port: 8788,
    strictPort: true,
  },
  environments: {
    // The Cloudflare plugin turns source maps on for the Worker by default, and
    // `cf deploy` uploads every one it finds in the build.
    ssr: { build: { sourcemap: false } },
  },
  // A fixed debugger port per Worker: servers that start at the same moment
  // (`pnpm dev` in the root) otherwise race for the default 9229 and one fails.
  plugins: [cloudflare({ inspectorPort: 9231 })],
});
