import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    // Apart from cpm-web's 5173, which BETTER_AUTH_URL points at locally.
    port: 8787,
    strictPort: true,
    // The host cpm-web and docs use for requests over their service binding.
    allowedHosts: ["cpm-registry"],
  },
  environments: {
    // The Cloudflare plugin turns source maps on for the Worker by
    // default, and `cf deploy` uploads every one it finds in the build.
    ssr: { build: { sourcemap: false } },
  },
  // A fixed debugger port per Worker: servers that start at the same moment
  // (`pnpm dev` in the root) otherwise race for the default 9229 and one fails.
  plugins: [cloudflare({ inspectorPort: 9230 })],
});
