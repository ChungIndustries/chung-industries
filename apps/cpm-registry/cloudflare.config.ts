import { bindings, defineConfig } from "cf/config";

import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

/**
 * Cloudflare Workers configuration for the CPM registry.
 *
 * The registry runs as a single Worker. Package metadata lives in D1 (the `DB`
 * binding) and tarball bytes live in R2 (the `BUCKET` binding); both are reached
 * via bindings, so there is no inter-service egress.
 */
export default defineConfig({
  worker: {
    name: "cpm-registry",
    entrypoint,
    compatibilityDate: "2026-12-16",
    // The registry's canonical URL (hardcoded in the cpm client and the OpenAPI
    // servers list). Custom domains auto-create their DNS record and certificate
    // on deploy; the chungindustries.com zone lives in the same Cloudflare account.
    domains: ["registry.cpm.chungindustries.com"],
    observability: { enabled: true },
    env: {
      // The db:migrate scripts repeat this id: `cf d1 migrations` takes no names.
      DB: bindings.d1({ name: "cpm-registry", id: "73f092b2-4b77-4ae8-a039-ce354bb6f36d" }),
      BUCKET: bindings.r2({ name: "cpm-registry-tarballs" }),
      BETTER_AUTH_SECRET: bindings.secret(),
      BETTER_AUTH_URL: bindings.secret(),
      GITHUB_CLIENT_ID: bindings.secret(),
      GITHUB_CLIENT_SECRET: bindings.secret(),
    },
  },
});
