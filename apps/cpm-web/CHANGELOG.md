## 0.0.6 (2026-12-21)

### 🩹 Fixes

- Build with Cloudflare Vite plugin 2 and deploy with the `cf` CLI instead of Wrangler. Deploys now include source maps, and the Workers run on compatibility date 2026-12-16. ([c95a772](https://github.com/ChungIndustries/chung-industries/commit/c95a772))

### ❤️ Thank You

- Christian Mattsson

## 0.0.5 (2026-12-21)

### 🚀 Features

- Deprecated versions are badged in the versions list and the package index, and the package page shows the deprecation message for the version being viewed. ([57e51b2](https://github.com/ChungIndustries/chung-industries/commit/57e51b2))

### 🩹 Fixes

- Update dependencies to their latest versions, including hono 5, better-auth 1.7.31 and TanStack Start 1.170. ([d7b7c9c](https://github.com/ChungIndustries/chung-industries/commit/d7b7c9c))
- Label the package search fields with a real label element, so clicking the search icon focuses the field without a script. ([d9d6b8e](https://github.com/ChungIndustries/chung-industries/commit/d9d6b8e))
- Update dependencies with known security vulnerabilities, including better-auth 1.7.7, hono 4.13.11 and TanStack Start 1.169. ([#190](https://github.com/ChungIndustries/chung-industries/pull/190))

### ❤️ Thank You

- Christian Mattsson @chrille0313

## 0.0.4 (2026-09-07)

### 🚀 Features

- The package index now searches through the registry's search endpoint instead of downloading every package and filtering in the browser. Results arrive in pages with a "Show more" button, name matches rank first, and the landing page's "Try:" names come from the same endpoint. ([#85](https://github.com/ChungIndustries/chung-industries/issues/85), [#106](https://github.com/ChungIndustries/chung-industries/issues/106))

### ❤️ Thank You

- Christian Mattsson
- Claude Fable 5.1

## 0.0.3 (2026-09-01)

### 🚀 Features

- Sign in with GitHub from the website: the new account page shows the packages you maintain and lets you mint, copy once, and revoke the publish tokens your machines and CI authenticate with. ([a4f4357](https://github.com/ChungIndustries/chung-industries/commit/a4f4357))

### ❤️ Thank You

- Christian Mattsson
- Claude Fable 5

## 0.0.2 (2026-08-31)

### 🚀 Features

- Package responses now expose publish timestamps: `createdAt` on each version and on the package itself (first publish). The website renders them as a relative "published X ago" in the package index rows and in each package's versions list. ([#123](https://github.com/ChungIndustries/chung-industries/issues/123), [#122](https://github.com/ChungIndustries/chung-industries/issues/122))
- Packages can now declare an optional `description` in their `cpm.json` manifest, stating what the package does. The registry validates and stores it at publish and returns it in package responses, and the website shows it under the package name in search results and on package pages, with search matching against it. ([#123](https://github.com/ChungIndustries/chung-industries/issues/123), [#122](https://github.com/ChungIndustries/chung-industries/issues/122))

### 🩹 Fixes

- Give link previews a proper card: a 1200x630 og-image rendering the hero in the site's own theme (brand tile, headline, search bar, and the CraftOS terminal running the bootstrap-and-install script), wired up through og:image and twitter:card summary_large_image meta tags. ([04489da](https://github.com/ChungIndustries/chung-industries/commit/04489da))

### ❤️ Thank You

- Christian Mattsson
- Claude Fable 5

## 0.0.1 (2026-08-31)

### 🚀 Features

- Initial release of the cpm website at cpm.chungindustries.com: search the registry's packages, browse each package's versions, dependencies, install command, and README, and get started with cpm in one in-game command. ([#106](https://github.com/ChungIndustries/chung-industries/issues/106), [#85](https://github.com/ChungIndustries/chung-industries/issues/85))

### ❤️ Thank You

- Christian Mattsson
- Claude Fable 5