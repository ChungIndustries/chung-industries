## 0.0.5 (2026-12-21)

### 🩹 Fixes

- Build with Cloudflare Vite plugin 2 and deploy with the `cf` CLI instead of Wrangler. Deploys now include source maps, and the Workers run on compatibility date 2026-12-16. ([c95a772](https://github.com/ChungIndustries/chung-industries/commit/c95a772))

### ❤️ Thank You

- Christian Mattsson

## 0.0.4 (2026-12-21)

### 🩹 Fixes

- Update dependencies to their latest versions, including hono 5, better-auth 1.7.31 and TanStack Start 1.170. ([d7b7c9c](https://github.com/ChungIndustries/chung-industries/commit/d7b7c9c))
- Update dependencies with known security vulnerabilities, including better-auth 1.7.7, hono 4.13.11 and TanStack Start 1.169. ([#190](https://github.com/ChungIndustries/chung-industries/pull/190))

### ❤️ Thank You

- Christian Mattsson @chrille0313

## 0.0.3 (2026-08-26)

### 🩹 Fixes

- The API reference renders with Scalar's stock default theme instead of the hono integration's orange-accent custom CSS fallback. ([94a5cf8](https://github.com/ChungIndustries/chung-industries/commit/94a5cf8))

### ❤️ Thank You

- Christian Mattsson

## 0.0.2 (2026-08-26)

### 🩹 Fixes

- The docs site is actually reachable at https://docs.chungindustries.com: the custom domain route was nested under `[observability]` by TOML table rules, so wrangler ignored it and the domain was never registered. ([126996e](https://github.com/ChungIndustries/chung-industries/commit/126996e))

### ❤️ Thank You

- Christian Mattsson

## 0.0.1 (2026-08-26)

### 🩹 Fixes

- Initial release of the ChungIndustries docs site: a Cloudflare Worker serving the Scalar API reference for the CPM Registry at `/cpm-registry`, with the spec proxied from the registry Worker over a service binding. ([a529410](https://github.com/ChungIndustries/chung-industries/commit/a529410))

### ❤️ Thank You

- Christian Mattsson
- Claude Fable 5