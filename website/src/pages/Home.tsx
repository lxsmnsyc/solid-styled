import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import { css } from 'solid-styled';
import content from 'virtual:site-content';
import Code from '../components/Code';
import Icon from '../components/Icon';
import Section from '../components/Section';
import Boundary from '../demos/Boundary';
import Forward from '../demos/Forward';
import Tags from '../demos/Tags';
import Playground from '../islands/Playground';
import { INSTALL_COMMANDS, REPO_URL, SHEET_COUNT_TOKEN } from '../site';

function formatKilobytes(bytes: number): string {
  return (bytes / 1024).toFixed(1);
}

/** Package manager tabs, one command, one copy button. */
function Install(): JSX.Element {
  css`
    .install {
      display: grid;
      gap: 4px;
      width: min(100%, 30rem);
      padding: 8px;
      border-radius: var(--radius-md);
      background: color-mix(in srgb, var(--on-ink) 14%, transparent);
    }
    .pills {
      padding: 0;
      background: none;
    }
    .pill {
      min-height: 32px;
      color: var(--on-ink-muted);
      font-size: 14px;
      font-weight: 600;
    }
    .pill:hover {
      background: none;
      color: var(--on-ink);
    }
    .pill[aria-selected='true'],
    .pills > :global(.seg-thumb) {
      background: var(--on-ink);
      color: var(--ink);
    }
    .line {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 44px;
      padding: 0 4px 0 12px;
    }
    code {
      min-width: 0;
      padding: 0;
      overflow-x: auto;
      background: none;
      font-size: 13px;
      white-space: nowrap;
      scrollbar-width: none;
    }
    .copy {
      position: static;
      flex: none;
      background: var(--on-ink);
      color: var(--ink);
    }
    .copy:hover,
    .copy[data-state='done'] {
      background: var(--accent-fill);
      color: var(--on-accent);
    }
  `;

  return (
    <div class="install" data-install>
      <div class="pills" role="tablist" aria-label="Package manager" data-seg>
        <For each={INSTALL_COMMANDS}>
          {(entry, index) => (
            <button
              type="button"
              class="pill"
              role="tab"
              aria-selected={index() === 0 ? 'true' : 'false'}
              tabindex={index() === 0 ? 0 : -1}
              data-command={entry.command}
            >
              {entry.manager}
            </button>
          )}
        </For>
      </div>
      <div class="line">
        <code data-install-line>{INSTALL_COMMANDS[0].command}</code>
        <button
          type="button"
          class="code-copy copy"
          aria-label="Copy install command"
          title="Copy install command"
          data-copy-text={INSTALL_COMMANDS[0].command}
          hidden
        >
          <span class="swap">
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" data-off>
              <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
            </svg>
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" data-on>
              <path d="M20 6 9 17l-5-5" />
            </svg>
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" data-fail>
              <circle cx="12" cy="12" r="10" />
              <path d="m15 9-6 6" />
              <path d="m9 9 6 6" />
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
}

function Hero(): JSX.Element {
  css`
    .hero {
      display: grid;
      grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
      align-items: center;
      gap: 48px;
      padding: 56px 48px;
      border-radius: var(--radius-lg);
      background: var(--ink);
      color: var(--on-ink);
    }
    .hero :focus-visible {
      outline-color: var(--on-ink);
    }
    .copy {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 24px;
      min-width: 0;
      justify-items: start;
    }
    .chip {
      background: color-mix(in srgb, var(--on-ink) 14%, transparent);
      color: var(--on-ink);
    }
    h1 {
      margin: 0;
      font-size: clamp(3.25rem, 7.4vw, 7rem);
      line-height: 0.92;
      letter-spacing: -0.05em;
    }
    em {
      display: inline-block;
      margin-top: 0.08em;
      padding: 0 0.18em 0.06em;
      border-radius: 0.24em;
      background: var(--accent-fill);
      color: var(--on-accent);
      font-style: normal;
    }
    .tagline {
      max-width: 34rem;
      margin: 0;
      color: var(--on-ink-muted);
      font-size: 20px;
      line-height: 1.45;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
    }
    .actions .button[data-variant='quiet']:hover {
      background: color-mix(in srgb, var(--on-ink) 14%, transparent);
    }
    @media (max-width: 70rem) {
      .hero {
        grid-template-columns: minmax(0, 1fr);
        gap: 32px;
        padding: 40px 28px;
      }
    }
    @media (max-width: 48rem) {
      .hero {
        padding: 32px 20px;
      }
    }
  `;

  return (
    <section class="hero" aria-labelledby="hero-title">
      <div class="copy">
        <span class="chip">
          For Solid 2 · {formatKilobytes(content.stats.runtimeGzip)} kB runtime
        </span>
        <h1 id="hero-title">
          Plain CSS, <em>scoped</em> and reactive
        </h1>
        <p class="tagline">
          Write CSS inside your Solid component. The compiler scopes it, and your signals become CSS
          variables.
        </p>
        <div class="actions">
          <a class="button" data-variant="primary" href="/docs/">
            Get started
            <Icon name="arrow-right" class="icon-arrow" />
          </a>
          <a class="button" data-variant="quiet" href={REPO_URL}>
            <Icon name="github" />
            GitHub
          </a>
        </div>
        <Install />
      </div>
      <div data-island="playground">
        <Playground />
      </div>
    </section>
  );
}

function Compiled(): JSX.Element {
  const { css: cssSample, styleJsx } = content.samples;
  const sameSheet = cssSample.sheet === styleJsx.sheet;

  css`
    .tile {
      display: grid;
      gap: 16px;
      padding: var(--pad);
      border-radius: var(--radius-lg);
      background: var(--bg-elevated);
    }
    .pills {
      background: var(--surface);
    }
    .pill {
      font-family: var(--font-mono);
      font-size: 13px;
    }
    .pair {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: var(--gap);
    }
    .sheet {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 16px;
      align-items: center;
      padding-left: 20px;
      border-radius: var(--radius-md);
      background: var(--accent-tint);
    }
    .sheet p {
      margin: 0;
      font: 600 14px/1.4 var(--font-sans);
    }
    .sheet :global(pre) {
      white-space: pre-wrap;
      word-break: break-all;
    }
    @media (max-width: 60rem) {
      .pair,
      .sheet {
        grid-template-columns: minmax(0, 1fr);
      }
      .sheet {
        padding: 16px 0 0;
      }
      .sheet p {
        padding-left: 24px;
      }
    }
  `;

  return (
    <div class="tile" data-tabs>
      <div class="pills" role="tablist" aria-label="Source syntax" data-seg>
        <button
          type="button"
          class="pill"
          role="tab"
          id="tab-css"
          aria-controls="panel-css"
          aria-selected="true"
        >
          css``
        </button>
        <button
          type="button"
          class="pill"
          role="tab"
          id="tab-jsx"
          aria-controls="panel-jsx"
          aria-selected="false"
          tabindex="-1"
        >
          {'<style jsx>'}
        </button>
      </div>
      <div role="tabpanel" id="panel-css" aria-labelledby="tab-css" class="pair">
        <Code label="Button.tsx" html={cssSample.source} />
        <Code label="solid-styled/compiler" html={cssSample.output} />
      </div>
      <div role="tabpanel" id="panel-jsx" aria-labelledby="tab-jsx" class="pair" hidden>
        <Code label="Button.tsx" html={styleJsx.source} />
        <Code label="solid-styled/compiler" html={styleJsx.output} />
      </div>
      <div class="sheet">
        <p>{sameSheet ? 'Both spellings, one sheet' : 'Sheet'}</p>
        <div innerHTML={cssSample.sheetHtml} />
      </div>
    </div>
  );
}

function Reactive(): JSX.Element {
  const { ribbons } = content.samples;

  css`
    .pair {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: var(--gap);
      padding: 8px;
      border-radius: var(--radius-lg);
      background: var(--bg-elevated);
    }
    .pair :global([data-code]) {
      max-height: 34rem;
      overflow: auto;
    }
    @media (max-width: 60rem) {
      .pair {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `;

  return (
    <div class="pair">
      <Code label="src/islands/Ribbons.tsx" html={ribbons.source} />
      <Code label="solid-styled/compiler" html={ribbons.output} />
    </div>
  );
}

function Scoping(): JSX.Element {
  css`
    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--gap);
    }
    article {
      display: flex;
      flex-direction: column;
      gap: 16px;
      min-width: 0;
      padding: 8px;
      border-radius: var(--radius-lg);
      background: var(--bg-elevated);
    }
    .text {
      padding: 20px 20px 0;
    }
    h3 {
      margin: 0 0 6px;
      font-size: 26px;
      font-weight: 600;
      line-height: 1.1;
      letter-spacing: -0.03em;
    }
    h3 code {
      padding: 0;
      background: none;
      font-size: 0.7em;
    }
    p {
      margin: 0;
      color: var(--muted);
    }
    .stage {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px 24px;
      min-height: 7rem;
      margin: 0 12px;
      padding: 20px 24px;
      border-radius: var(--radius-md);
      box-shadow: inset 0 0 0 2px var(--surface-strong);
      font: 400 13px/1.4 var(--font-mono);
    }
    .stage :global(p) {
      margin: 0;
      color: var(--text);
    }
    .code {
      position: relative;
      margin-top: auto;
      overflow: hidden;
      border-radius: var(--radius-md);
      background: var(--surface);
    }
    .code :global(pre) {
      max-height: 22rem;
      overflow: auto;
      padding-right: 52px;
    }
    .number {
      font: 800 clamp(2.5rem, 5vw, 4rem)/1 var(--font-sans);
      letter-spacing: -0.04em;
      font-variant-numeric: tabular-nums;
    }
    .unit {
      color: var(--muted);
      font-size: 14px;
    }
    .global .stage {
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
      gap: 4px;
      margin-top: auto;
      margin-bottom: 12px;
      box-shadow: none;
      background: var(--accent-tint);
    }
    @media (max-width: 52rem) {
      .grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `;

  return (
    <div class="grid">
      <article>
        <div class="text">
          <h3>Scoped by default</h3>
          <p>Children you pass carry the scope. Components you render do not.</p>
        </div>
        <div class="stage">
          <Boundary />
        </div>
        <div class="code" data-code innerHTML={content.sources['Boundary.tsx']} />
      </article>
      <article>
        <div class="text">
          <h3>
            <code>:global(…)</code>
          </h3>
          <p>Opts one selector out, here to reach a child's spans.</p>
        </div>
        <div class="stage">
          <Tags />
        </div>
        <div class="code" data-code innerHTML={content.sources['Tags.tsx']} />
      </article>
      <article>
        <div class="text">
          <h3>
            <code>use:solid-styled</code>
          </h3>
          <p>
            Forwards the scope to a component that spreads props, such as <code>dynamic</code>.
          </p>
        </div>
        <div class="stage">
          <Forward />
        </div>
        <div class="code" data-code innerHTML={content.sources['Forward.tsx']} />
      </article>
      <article class="global">
        <div class="text">
          <h3>
            <code>@global</code>
          </h3>
          <p>
            This site's fonts, tokens and base styles are one{' '}
            <a href={`${REPO_URL}/blob/main/website/src/components/GlobalStyles.tsx`}>
              <code>@global</code> block
            </a>
            .
          </p>
        </div>
        <div class="stage">
          <span class="number">{formatKilobytes(content.stats.globalSheetBytes)}</span>
          <span class="unit">kB after LightningCSS</span>
        </div>
      </article>
    </div>
  );
}

function Platform(): JSX.Element {
  css`
    .grid {
      display: grid;
      grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
      grid-template-rows: auto auto;
      gap: var(--gap);
    }
    article {
      display: flex;
      flex-direction: column;
      gap: 16px;
      min-width: 0;
      padding: var(--pad);
      border-radius: var(--radius-lg);
      background: var(--bg-elevated);
    }
    .ssr {
      grid-row: span 2;
    }
    h3 {
      margin: 0;
      font-size: 26px;
      font-weight: 600;
      line-height: 1.1;
      letter-spacing: -0.03em;
    }
    p {
      margin: 0;
      color: var(--muted);
    }
    .number {
      display: flex;
      align-items: baseline;
      gap: 8px;
      font: 800 clamp(2.5rem, 5vw, 4rem)/1 var(--font-sans);
      letter-spacing: -0.04em;
      font-variant-numeric: tabular-nums;
    }
    .number small {
      color: var(--muted);
      font-size: 14px;
      font-weight: 400;
      letter-spacing: 0;
    }
    strong {
      padding: 0 6px;
      border-radius: var(--radius-sm);
      background: var(--accent-fill);
      color: var(--on-accent);
    }
    @media (max-width: 52rem) {
      .grid {
        grid-template-columns: minmax(0, 1fr);
      }
      .ssr {
        grid-row: auto;
      }
    }
  `;

  return (
    <div class="grid">
      <article class="ssr">
        <h3>Server rendered, no flash</h3>
        <p>
          This page was prerendered with <code>StyleRegistry</code> and carries{' '}
          <strong>{SHEET_COUNT_TOKEN}</strong> sheets in its <code>&lt;head&gt;</code>. The client
          reuses them.
        </p>
        <Code label="docs/ssr.md" html={content.snippets.ssr} />
      </article>
      <article>
        <h3>Near zero runtime</h3>
        <div class="number">
          {formatKilobytes(content.stats.runtimeGzip)}
          <small>kB gzipped</small>
        </div>
        <p>Insert a sheet once, count users, remove it with the last one.</p>
      </article>
      <article>
        <h3>Any bundler</h3>
        <p>
          <code>unplugin-solid-styled</code> runs before the Solid JSX transform.
        </p>
        <Code html={content.snippets.bundlers} />
      </article>
    </div>
  );
}

interface Row {
  label: string;
  values: [string, string, string];
}

// Each cell is a fact a reader can check in the other project's docs.
const COMPARISON: Row[] = [
  {
    label: 'CSS lives in the component file',
    values: ['Yes', 'No, a separate file', 'Yes'],
  },
  {
    label: 'Selectors are plain CSS',
    values: ['Yes', 'Yes', 'Yes, inside a generated class'],
  },
  {
    label: 'A changed value updates',
    values: ['One CSS variable', 'Your own inline style', 'A new generated class'],
  },
  {
    label: 'CSS is built',
    values: ['At compile time', 'At compile time', 'At runtime'],
  },
];

function Comparison(): JSX.Element {
  css`
    .tile {
      padding: var(--pad);
      overflow-x: auto;
      border-radius: var(--radius-lg);
      background: var(--bg-elevated);
    }
    table {
      width: 100%;
      min-width: 40rem;
      border-collapse: separate;
      border-spacing: 0;
      font-size: 15px;
    }
    th,
    td {
      padding: 12px 16px;
      text-align: start;
      vertical-align: top;
    }
    thead th {
      color: var(--muted);
      font-weight: 500;
    }
    thead th:nth-child(2) {
      color: var(--text);
      font-weight: 700;
    }
    tbody th {
      font-weight: 600;
    }
    tbody tr:nth-child(odd) > * {
      background: var(--surface);
    }
    tbody tr:nth-child(odd) > :first-child {
      border-radius: 10px 0 0 10px;
    }
    tbody tr:nth-child(odd) > :last-child {
      border-radius: 0 10px 10px 0;
    }
    td:nth-child(2) {
      color: var(--accent-strong);
      font-weight: 700;
    }
  `;

  return (
    <div class="tile">
      <table>
        <thead>
          <tr>
            <th scope="col">
              <span class="visually-hidden">Feature</span>
            </th>
            <th scope="col">solid-styled</th>
            <th scope="col">CSS Modules</th>
            <th scope="col">solid-styled-components</th>
          </tr>
        </thead>
        <tbody>
          <For each={COMPARISON}>
            {(row) => (
              <tr>
                <th scope="row">{row.label}</th>
                <For each={row.values}>{(value) => <td>{value}</td>}</For>
              </tr>
            )}
          </For>
        </tbody>
      </table>
    </div>
  );
}

export default function Home(): JSX.Element {
  css`
    .page {
      display: grid;
      gap: var(--gap);
      max-width: var(--page-width);
      margin: 0 auto;
      padding: 8px 20px 24px;
    }
    .next {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: 24px;
      margin-top: 48px;
      padding: 48px;
      border-radius: var(--radius-lg);
      background: var(--ink);
      color: var(--on-ink);
    }
    .next :focus-visible {
      outline-color: var(--on-ink);
    }
    h2 {
      margin: 0;
      font-size: clamp(2rem, 3.8vw, 3.25rem);
      line-height: 1;
      letter-spacing: -0.035em;
    }
    .next p {
      margin: 8px 0 0;
      color: var(--on-ink-muted);
    }
    @media (max-width: 48rem) {
      .page {
        padding: 8px 12px 24px;
      }
      .next {
        grid-template-columns: minmax(0, 1fr);
        padding: 32px 20px;
      }
    }
  `;

  return (
    <div class="page">
      <Hero />
      <Section
        id="compile"
        index="01"
        title="Write CSS. Ship scoped CSS."
        lead={
          <>
            Each template becomes a static sheet, and each <code>${'{…}'}</code> a CSS variable.
            Built by the compiler with this page.
          </>
        }
      >
        <Compiled />
      </Section>
      <Section
        id="reactive"
        index="02"
        title="Values change. The sheet stays."
        lead={<>The S above is this component. Five values, one sheet, zero rewrites.</>}
      >
        <Reactive />
      </Section>
      <Section
        id="scoping"
        index="03"
        title="Styles stay where you wrote them."
        lead={<>Every selector requires the component's scope attribute. These demos are live.</>}
      >
        <Scoping />
      </Section>
      <Section
        id="platform"
        index="04"
        title="Compiled ahead. Rendered on the server."
        lead={<>oxc parses, LightningCSS lowers and minifies. The browser gets a string.</>}
      >
        <Platform />
      </Section>
      <Section
        id="compare"
        index="05"
        title="How it compares"
        lead={<>Against the two common ways to style a Solid app.</>}
      >
        <Comparison />
      </Section>
      <div class="next">
        <div>
          <h2>Style your first component</h2>
          <p>Two packages, one plugin line.</p>
        </div>
        <a class="button" data-variant="primary" href="/docs/getting-started/">
          Get started
          <Icon name="arrow-right" class="icon-arrow" />
        </a>
      </div>
    </div>
  );
}
