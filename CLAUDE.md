# solid-styled

pnpm monorepo. Node `^20.19.0 || >=22.12.0`. `main` holds 1.x for Solid 2. The `0.x` branch holds the Solid 1 line and only gets fixes. Read `ARCHITECTURE.md` for the code map.

## Packages

- `packages/solid-styled`: the compiler (`compiler/`, published as `solid-styled/compiler`) and the runtime (`src/`, published as `solid-styled`). All tests live in `packages/solid-styled/test/`.
- `packages/unplugin` (`unplugin-solid-styled`): the bundler plugins. The Vite entry moves itself ahead of the Solid JSX plugin.
- `examples/demo`: a Vite app with the Playwright tests.
- `benchmarks`: compile time benchmarks. Run `pnpm build` first.
- `website`: the docs and landing page, built with solid-styled itself. Pages render on the server with `StyleRegistry` and are prerendered to `website/dist/client`. `website/plugins/site.ts` loads `docs/*.md` and compiles the landing page samples at build time.
- `docs/`: the user docs, as markdown. The website renders them, so a docs change is a website change.
- `docs/roadmaps/`: parallel roadmaps. Each has its own `CLAUDE.md` for agents working on a node.

## Build and test

Other packages import the built `dist` of `solid-styled`. Build it after every change to it, before testing `unplugin`, the demo or the website.

```bash
pnpm build                 # every package, the website included
pnpm test                  # vitest, solid-styled only
pnpm test:e2e              # Playwright, examples/demo
pnpm typecheck
pnpm lint && pnpm format:check
```

- Run vitest from `packages/solid-styled`. Filter with a path: `npx vitest run test/scoping`.
- `FC_RUNS` and `FC_SEED` run the property and oracle tests longer or replay a failure.
- `pnpm --filter website dev` serves the site. `pnpm --filter website build && pnpm --filter website preview` checks the prerendered output.

## Lint and format

- oxlint and oxfmt (single quotes). Run them on the files you changed and fix only what you added.
- For-of loops instead of callback Array methods. Function declarations whose names start with a verb.

## Website

- The site follows the Banig design system (`~/Documents/GitHub/banig`: `README.md`, `tokens.json`, `components/bundle.css`). Tokens sit between `tokens:start` and `tokens:end` in `website/src/components/GlobalStyles.tsx`, with the accent from `node ~/Documents/GitHub/banig/scripts/accent.mjs '#c04ab8'`. A raw hex value in a component style is a bug. The exceptions are the logo gradients in `Mark.tsx` and the `theme-color` meta tags in `Document.tsx`.
- Shared primitives (`.button`, `.pills`, `.pill`, `.seg-thumb`, `.chip`, `.code-copy`) are global rules in `GlobalStyles.tsx`. Icons are Lucide, in `website/src/icons.ts`.
- The header follows Banig's SiteHeader and matches the other Banig sites (seroval): wordmark with version chip, search trigger in the slot, one pill group with Docs, GitHub and a one-button theme toggle. Below 48rem a menu button opens the drawer (`Drawer.tsx`) on every page.
- Search: `website/plugins/site.ts` writes `search.json` (one entry per guide section). `src/search.ts` loads on first open of the dialog (`Search.tsx`) from the trigger, Cmd or Ctrl K, or `/`.
- The hero S is `website/src/islands/Playground.tsx` driving `Ribbons.tsx`. The landing page shows `Ribbons.tsx` and its compiler output, so keep it short.
- The site deploys to Cloudflare Pages at `https://solid-styled.pages.dev`. The Pages project builds with `pnpm --filter "website..." run build` and serves `website/dist/client`. `SITE_URL` overrides the domain for a preview.
- The old Vercel project only redirects to Cloudflare Pages (`website/vercel.json`).
- `pnpm --filter website og` renders `website/scripts/og.html` to `website/public/og.png` with Chrome.
- Every component style on the site is written with solid-styled. The landing page shows the compiler output of its own islands, so keep those files readable.

## Branches and releases

- Branch from `main` and target `main`. Pull requests open as drafts. CI skips drafts and runs once they are marked ready.
- Add a changeset (`pnpm cs:add`) for any change users of the packages see: `patch` for fixes, `minor` for new features. Skip it for tests, docs, CI, benchmarks and the website.
- The repository is public, so GitHub Actions may run.
