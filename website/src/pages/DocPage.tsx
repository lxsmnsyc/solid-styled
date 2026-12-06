import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import { css } from 'solid-styled';
import content from 'virtual:site-content';
import DocsNav from '../components/DocsNav';
import Icon from '../components/Icon';
import { REPO_URL } from '../site';

interface DocPageProps {
  index: number;
}

/**
 * Sidebar tile, prose tile and a bare table of contents. Below 48rem the
 * sidebar moves into a drawer the header's menu button opens.
 */
export default function DocPage(props: DocPageProps): JSX.Element {
  const doc = content.docs[props.index];
  const previous = props.index > 0 ? content.docs.at(props.index - 1) : undefined;
  const next = content.docs.at(props.index + 1);

  css`
    .docs {
      display: grid;
      grid-template-columns: var(--sidebar-width) minmax(0, 1fr) var(--toc-width);
      gap: var(--gap);
      max-width: var(--page-width);
      margin: 0 auto;
      padding: 8px 20px 48px;
    }
    .sidebar,
    .toc {
      position: sticky;
      top: var(--header-height);
      align-self: start;
      max-height: calc(100vh - var(--header-height) - 16px);
      overflow-y: auto;
      font-size: 14px;
    }
    .sidebar {
      padding: 20px 12px;
      border-radius: var(--radius-lg);
      background: var(--bg-elevated);
    }
    .toc {
      padding: 20px 8px;
    }
    article {
      min-width: 0;
      padding: 40px 48px 48px;
      border-radius: var(--radius-lg);
      background: var(--bg-elevated);
    }
    h1 {
      margin: 16px 0 24px;
      font-size: clamp(2.75rem, 6vw, 5.5rem);
      line-height: 0.95;
      letter-spacing: -0.05em;
    }
    .toc p {
      margin: 0 0 6px 12px;
      color: var(--muted);
      font: 600 12px/18px var(--font-sans);
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .toc ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .toc a {
      display: block;
      padding: 6px 12px;
      border-radius: var(--radius-full);
      color: var(--muted);
      text-decoration: none;
      transition: background-color var(--duration-fast);
    }
    .toc a:hover {
      background: var(--surface-strong);
    }
    .toc a[aria-current='true'] {
      background: var(--surface-strong);
      color: var(--text);
      font-weight: 600;
    }
    .toc .depth-3 a {
      padding-left: 24px;
    }
    .foot {
      display: grid;
      gap: var(--gap);
      margin-top: 64px;
    }
    .edit {
      justify-self: start;
      color: var(--muted);
      font-size: 14px;
    }
    .edit:hover {
      color: var(--text);
    }
    .pager {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--gap);
    }
    .pager a {
      display: flex;
      flex-direction: column;
      gap: 3px;
      padding: 18px 22px;
      border-radius: var(--radius-md);
      background: var(--surface);
      color: var(--text);
      font-size: 20px;
      font-weight: 600;
      text-decoration: none;
      transition:
        background-color var(--duration-fast),
        color var(--duration-fast),
        transform var(--duration-fast) var(--ease);
    }
    .pager a:hover {
      background: var(--accent-fill);
      color: var(--on-accent);
    }
    .pager a:active {
      transform: scale(0.98);
    }
    .pager small {
      font-size: 12px;
      font-weight: 500;
    }
    .pager [rel='next'] {
      grid-column: 2;
      text-align: end;
    }

    /* The drawer: the sidebar as a tile sliding in from the left. */
    dialog {
      position: fixed;
      inset: 8px auto 8px 8px;
      width: min(320px, calc(100vw - 48px));
      max-height: none;
      height: auto;
      margin: 0;
      padding: 12px 12px 20px;
      border: 0;
      border-radius: var(--radius-lg);
      background: var(--bg-elevated);
      color: var(--text);
      font-size: 15px;
      overflow-y: auto;
      transition:
        opacity var(--duration) var(--ease-out),
        transform var(--duration) var(--ease-out),
        overlay var(--duration) allow-discrete,
        display var(--duration) allow-discrete;
    }
    dialog:not([open]) {
      opacity: 0;
      transform: translateX(-24px);
      transition-duration: var(--duration-fast);
      transition-timing-function: var(--ease-in);
    }
    @starting-style {
      dialog[open] {
        opacity: 0;
        transform: translateX(-24px);
      }
    }
    dialog::backdrop {
      background: var(--scrim);
      transition:
        opacity var(--duration) var(--ease-out),
        overlay var(--duration) allow-discrete,
        display var(--duration) allow-discrete;
    }
    dialog:not([open])::backdrop {
      opacity: 0;
    }
    @starting-style {
      dialog[open]::backdrop {
        opacity: 0;
      }
    }
    .drawer-head {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 8px;
    }
    .close {
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: transparent;
      color: inherit;
      cursor: pointer;
      transition:
        background-color var(--duration-fast),
        transform var(--duration-fast) var(--ease);
    }
    .close:hover {
      background: var(--surface-strong);
    }
    .close:active {
      transform: scale(0.9);
    }

    /* The guide body is HTML from markdown, so its elements are reached
       through :global under the scoped .prose. */
    .prose {
      font-size: 16px;
      line-height: 1.6;
    }
    .prose > :global(:first-child) {
      margin-top: 0;
    }
    .prose :global(:is(p, ul, ol)) {
      max-width: var(--prose-width);
      margin: 0 0 16px;
    }
    .prose > :global(p:first-child) {
      font-size: 20px;
      line-height: 1.45;
    }
    .prose :global(:is(ul, ol)) {
      padding-left: 22px;
    }
    .prose :global(li + li) {
      margin-top: 6px;
    }
    .prose :global(h2) {
      margin: 48px 0 12px;
      font-size: 26px;
      line-height: 1.1;
      letter-spacing: -0.03em;
    }
    .prose :global(h3) {
      margin: 32px 0 8px;
      font-size: 20px;
      font-weight: 600;
      letter-spacing: -0.03em;
    }
    .prose :global(.anchor) {
      color: inherit;
      text-decoration: none;
    }
    .prose :global(.anchor)::after {
      content: '#';
      margin-left: 0.4em;
      color: var(--muted);
      opacity: 0;
      transition: opacity var(--duration-fast);
    }
    .prose :global(.anchor:is(:hover, :focus-visible))::after {
      opacity: 1;
    }
    .prose :global(a:not(.anchor)) {
      color: var(--text);
    }
    .prose :global(a:not(.anchor):hover) {
      text-decoration-color: var(--text);
    }
    .prose :global(code) {
      overflow-wrap: anywhere;
    }
    .prose :global([data-code]) {
      position: relative;
      margin: 24px 0;
      border-radius: var(--radius-md);
      background: var(--surface);
    }
    .prose :global([data-code] pre) {
      padding-right: 56px;
    }
    .prose :global(blockquote) {
      max-width: var(--prose-width);
      margin: 24px 0;
      padding: 18px 22px;
      border-radius: var(--radius-md);
      background: var(--info-tint);
    }
    .prose :global(blockquote > :last-child) {
      margin-bottom: 0;
    }
    .prose :global(.table) {
      margin: 24px 0;
      overflow-x: auto;
    }
    .prose :global(table) {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      font-size: 14px;
      font-variant-numeric: tabular-nums;
    }
    .prose :global(:is(th, td)) {
      padding: 10px 14px;
      text-align: start;
      vertical-align: top;
    }
    .prose :global(thead th) {
      color: var(--muted);
      font-weight: 500;
    }
    .prose :global(tbody tr:nth-child(odd) td) {
      background: var(--surface);
    }
    .prose :global(tbody tr:nth-child(odd) td:first-child) {
      border-radius: 10px 0 0 10px;
    }
    .prose :global(tbody tr:nth-child(odd) td:last-child) {
      border-radius: 0 10px 10px 0;
    }
    /* Names and types stay whole. Long values such as default globs wrap, so
       every column stays in view. */
    .prose :global(:is(th, td):is(:first-child, :nth-child(2))) {
      width: 1%;
      white-space: nowrap;
    }

    @media (max-width: 70rem) {
      .docs {
        grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
      }
      .toc {
        display: none;
      }
    }
    @media (max-width: 48rem) {
      .docs {
        grid-template-columns: minmax(0, 1fr);
        padding: 8px 12px 32px;
      }
      .sidebar {
        display: none;
      }
      article {
        padding: 28px 20px 32px;
      }
      .pager {
        grid-template-columns: minmax(0, 1fr);
      }
      .pager [rel='next'] {
        grid-column: 1;
      }
    }
  `;

  return (
    <div class="docs">
      <aside class="sidebar">
        <DocsNav current={doc.slug} label="Guides" />
      </aside>
      <article>
        <h1>{doc.title}</h1>
        <div class="prose" data-prose innerHTML={doc.html} />
        <div class="foot">
          <a class="edit" href={`${REPO_URL}/blob/main/docs/${doc.slug}.md`}>
            Edit this page on GitHub
          </a>
          <nav class="pager" aria-label="Previous and next guide">
            {previous ? (
              <a href={`/docs/${previous.slug}/`} rel="prev">
                <small>Previous</small>
                {previous.title}
              </a>
            ) : null}
            {next ? (
              <a href={`/docs/${next.slug}/`} rel="next">
                <small>Next</small>
                {next.title}
              </a>
            ) : null}
          </nav>
        </div>
      </article>
      <nav class="toc" aria-labelledby="toc-title" data-toc>
        <p id="toc-title">On this page</p>
        <ul>
          <For each={doc.toc}>
            {(entry) => (
              <li class={`depth-${entry.depth}`}>
                <a href={`#${entry.id}`}>{entry.text}</a>
              </li>
            )}
          </For>
        </ul>
      </nav>
      <dialog id="docs-drawer" aria-label="Guides" data-drawer>
        <div class="drawer-head">
          <button
            type="button"
            class="close"
            data-drawer-close
            aria-label="Close guides"
            title="Close guides"
          >
            <Icon name="x" />
          </button>
        </div>
        <DocsNav current={doc.slug} label="Guides in drawer" />
      </dialog>
    </div>
  );
}
