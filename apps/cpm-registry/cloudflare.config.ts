import { bindings, defineConfig } from "cf/config";

import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

/**
 * Cloudflare Workers configuration for the CPM registry.
 *
 * The registry runs as a single Worker. Package metadata lives in D1 (the `DB`
 * binding) and tarball bytes live in R2 (the `BUCKET` binding); both are reached
 * via bindings, so there is no inter-service egress. `nodejs_compat` is enabled
 * for the `node:crypto` / `node:buffer` built-ins used when hashing tarballs.
 */
export default defineConfig({
  worker: {
    name: "cpm-registry",
    entrypoint,
    compatibilityDate: "2026-07-01",
    compatibilityFlags: ["nodejs_compat"],
    // The registry's canonical URL (hardcoded in the cpm client and the OpenAPI
    // servers list). Custom domains auto-create their DNS record and certificate
    // on deploy; the chungindustries.com zone lives in the same Cloudflare account.
    domains: ["registry.cpm.chungindustries.com"],
    observability: { enabled: true },
    env: {
      // The id printed by `cf d1 create`. The db:migrate scripts in package.json
      // repeat it, because `cf d1 migrations` only accepts ids.
      DB: bindings.d1({ name: "cpm-registry", id: "73f092b2-4b77-4ae8-a039-ce354bb6f36d" }),
      BUCKET: bindings.r2({ name: "cpm-registry-tarballs" }),
      // Only the names; values are set outside this file. An undeclared secret
      // never reaches the Worker locally, and a deploy fails if one is missing.
      BETTER_AUTH_SECRET: bindings.secret(),
      BETTER_AUTH_URL: bindings.secret(),
      GITHUB_CLIENT_ID: bindings.secret(),
      GITHUB_CLIENT_SECRET: bindings.secret(),
    },
  },
});
