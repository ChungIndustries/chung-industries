import { bindings, defineConfig } from "cf/config";

/**
 * Cloudflare Workers configuration for the CPM registry website.
 *
 * A TanStack Start app: server-rendered React on the Worker, with registry data
 * fetched in server functions over a service binding to the `cpm-registry`
 * Worker. The site therefore needs neither public DNS nor CORS on the registry,
 * and the registry's API contract stays untouched. Built by Vite via
 * `@cloudflare/vite-plugin`, which writes the Worker and this configuration to
 * `.cloudflare/output`; `cf deploy --prebuilt` uploads that build.
 */
export default defineConfig({
  worker: {
    name: "cpm-web",
    entrypoint: "@tanstack/react-start/server-entry",
    compatibilityDate: "2026-07-01",
    compatibilityFlags: ["nodejs_compat"],
    // Custom domains auto-create their DNS record and certificate on deploy; the
    // chungindustries.com zone lives in the same Cloudflare account.
    domains: ["cpm.chungindustries.com"],
    observability: { enabled: true },
    env: {
      REGISTRY: bindings.worker({ worker: "cpm-registry" }),
    },
  },
});
