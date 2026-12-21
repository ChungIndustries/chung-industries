# cpm-web

The website for the [cpm registry](../cpm-registry), served at
[cpm.chungindustries.com](https://cpm.chungindustries.com): a landing page for the Chung Package
Manager, a searchable package index, per-package detail pages, and CraftOS-terminal 404/error
pages.

## How it works

A TanStack Start app on the workspace frontend stack (React, TanStack Router/Query, Tailwind,
`@workspace/ui` shadcn components), server-rendered on a Cloudflare Worker via
`@cloudflare/vite-plugin` (the [official hosting setup](https://tanstack.com/start/latest/docs/framework/react/guide/hosting#cloudflare-workers-official-partner)).
Registry data is fetched in server functions (`src/package/server.ts`) over a service binding to
the `cpm-registry` Worker, so the site needs neither public DNS nor CORS on the registry and the
registry's API contract stays untouched. SSR also gives every page real titles and meta tags via
route `head()` options.

- Route loaders await only what gates the route (the package doc, which decides 404s). Everything
  else is warmed without awaiting and read through `useSuspenseQuery` behind a Suspense boundary,
  so page shells stream immediately while the package list or README is still in flight.
- The package index is the registry's `GET /search`: matching and ranking happen there, and the
  site pages through the results (`src/package/queries.ts`). The input responds instantly from
  local state while the URL, and with it the query, follows after a short debounce.
- Package READMEs are extracted from the published bundle artifact (`src/package/bundle.ts` is the
  read-side counterpart of the registry's bundle builder) and rendered with react-markdown, which
  never injects raw HTML from the source, since package content is untrusted.
- `src/cloudflare-workers.d.ts` types the `cloudflare:workers` env import structurally (the full
  `@cloudflare/workers-types` globals clash with the DOM lib); keep it in sync with the bindings
  in `cloudflare.config.ts`.

## Domain structure

Following the workspace convention, each domain lives directly under `src/`:

- `src/package/`: registry packages: schemas, server functions, queries, search, bundle parsing,
  and the index and detail page components
- `src/landing-page/`: the landing page sections (hero, get started, command reference)
- `src/terminal/`: the CraftOS terminal window and its typed-script animation, used by the hero
  and the 404/error pages
- `src/components/`: the app shell and cross-page pieces (header, footer, copyable command blocks,
  the 404 and error boundary pages)
- `src/routes/`: TanStack Router file routes; `src/router.tsx`: the Start router factory

## Developing

Requires the registry Worker for data: `nx dev cpm-registry` in one terminal, `nx dev cpm-web` in
another. The site reaches the registry over the `REGISTRY` service binding: local Workers find each
other through a dev registry folder, and because Wrangler and the Cloudflare Vite plugin default to
different ones, the `dev` and `preview` scripts of every Worker set `CLOUDFLARE_DEV_REGISTRY_PATH`
to the repo's `.cloudflare/dev-registry`. Start the servers through those scripts; otherwise the
binding answers 503 `Worker "cpm-registry" not found`.

`pnpm run build` followed by `pnpm run preview` serves the production build the same way.

Tests cover the pure logic (result paging, bundle parsing, JSend unwrapping): `nx test cpm-web`.

## Configuration and deployment

The Worker is configured in [`cloudflare.config.ts`](cloudflare.config.ts), which Cloudflare Vite
plugin 2 reads instead of a `wrangler.toml`. `vite build` writes the Worker, its assets, and the
resolved configuration to `.cloudflare/output`, and `cf deploy --prebuilt` uploads that folder
(Wrangler cannot deploy it). Check a build without credentials or uploading anything with
`pnpm exec cf deploy --prebuilt --dry-run`.

Deploys are release-gated: a release that includes `cpm-web` runs the `deploy` script through
[`deploy-worker.yml`](../../.github/workflows/deploy-worker.yml), which can also be started by hand.
In CI, `cf deploy` stops instead of overwriting settings that were changed in the Cloudflare
dashboard or through the API since the last deploy; move such changes into `cloudflare.config.ts`.
