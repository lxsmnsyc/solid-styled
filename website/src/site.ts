export const REPO_URL = 'https://github.com/lxsmnsyc/solid-styled';
export const NPM_URL = 'https://www.npmjs.com/package/solid-styled';
export const LICENSE_URL = `${REPO_URL}/blob/main/LICENSE`;
export const TAGLINE =
  'Write plain CSS inside your Solid components. The compiler scopes it, and your signals become CSS variables.';

const PACKAGES = 'solid-styled unplugin-solid-styled';

/** The install command per package manager, first one shown by default. */
export const INSTALL_COMMANDS: { manager: string; command: string }[] = [
  { manager: 'npm', command: `npm i ${PACKAGES}` },
  { manager: 'pnpm', command: `pnpm add ${PACKAGES}` },
  { manager: 'yarn', command: `yarn add ${PACKAGES}` },
  { manager: 'bun', command: `bun add ${PACKAGES}` },
];

/**
 * The absolute origin the site is deployed at, for Open Graph tags. See
 * `SITE_URL` in vite.config.ts.
 */
export const SITE_URL: string = import.meta.env.SITE_URL;

/** Replaced by the server entry with the number of sheets on the page. */
export const SHEET_COUNT_TOKEN = '%%SHEET_COUNT%%';

/** Strips the trailing slash so `/docs/ssr` and `/docs/ssr/` match. */
export function normalizePath(path: string): string {
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}

/** Guides that explain a concept or list facts, rather than walk a task. */
export const REFERENCE_SLUGS: ReadonlySet<string> = new Set([
  'how-it-works',
  'api',
  'known-limits',
]);

/** The group a guide is listed under, in the sidebar and in search. */
export function getGuideGroup(slug: string): 'Guides' | 'Reference' {
  return REFERENCE_SLUGS.has(slug) ? 'Reference' : 'Guides';
}
