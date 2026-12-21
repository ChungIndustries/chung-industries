import { bindings, defineConfig } from "cf/config";

import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

/**
 * Cloudflare Workers configuration for the ChungIndustries docs site.
 *
 * A thin Hono Worker serving Scalar API reference UIs. The CPM Registry spec is
 * proxied same-origin over a service binding to the `cpm-registry` Worker, so
 * the docs render without depending on public DNS or CORS on the registry.
 */
export default defineConfig({
  worker: {
    name: "chungindustries-docs",
    entrypoint,
    compatibilityDate: "2026-07-01",
    // Custom domains auto-create their DNS record and certificate on deploy; the
    // chungindustries.com zone lives in the same Cloudflare account.
    domains: ["docs.chungindustries.com"],
    observability: { enabled: true },
    env: {
      REGISTRY: bindings.worker({ worker: "cpm-registry" }),
    },
  },
});
