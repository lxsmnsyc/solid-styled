import type { JSX } from '@solidjs/web';
import { css } from 'solid-styled';
import content from 'virtual:site-content';
import { REPO_URL } from '../site';
import Icon from './Icon';
import Mark from './Mark';

interface HeaderProps {
  path: string;
}

/**
 * The Banig SiteHeader: wordmark with the version chip, the search trigger,
 * then one pill group
 * with the links, GitHub and the theme switch. Below 48rem the text links
 * hide and a menu button opens the drawer.
 */
export default function Header(props: HeaderProps): JSX.Element {
  css`
    header {
      position: sticky;
      top: 0;
      z-index: var(--z-header);
      height: var(--header-height);
      background: var(--bg);
    }
    .inner {
      display: flex;
      align-items: center;
      gap: 16px;
      height: 100%;
      max-width: var(--page-width);
      margin: 0 auto;
      padding: 0 20px;
    }
    .wordmark {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text);
      font: 800 26px/1 var(--font-sans);
      letter-spacing: -0.04em;
      text-decoration: none;
      white-space: nowrap;
    }
    .mark {
      width: 28px;
      height: 28px;
    }
    .version {
      padding: 3px 9px;
      border-radius: var(--radius-full);
      background: var(--surface-strong);
      color: var(--muted);
      font: 400 12px/1.4 var(--font-mono);
      letter-spacing: 0;
    }
    .slot {
      display: flex;
      flex: 1;
      justify-content: flex-end;
      min-width: 0;
    }
    .search {
      display: flex;
      flex: 0 1 272px;
      align-items: center;
      gap: 10px;
      min-width: 0;
      height: var(--control-height);
      margin-inline-end: var(--gap);
      padding: 0 10px 0 16px;
      border: 0;
      border-radius: var(--radius-full);
      background: var(--bg-elevated);
      color: var(--muted);
      font: inherit;
      cursor: pointer;
      transition:
        background-color var(--duration-fast),
        transform var(--duration-fast) var(--ease);
    }
    .search:hover {
      background: var(--surface-strong);
    }
    .search:active {
      transform: scale(0.97);
    }
    .search > span {
      flex: 1;
      text-align: left;
    }
    .icon-pill {
      width: 36px;
      padding: 0;
    }
    .menu {
      display: none;
      place-items: center;
      width: var(--icon-button);
      height: var(--icon-button);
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
    .menu:hover {
      background: var(--surface-strong);
    }
    .menu:active {
      transform: scale(0.9);
    }
    /* The switch shows the theme it switches to: a moon in light mode, a
       sun in dark mode. */
    .theme {
      display: grid;
    }
    .theme :global(.icon) {
      grid-area: 1 / 1;
      transition:
        opacity var(--duration-fast) var(--ease-out),
        transform var(--duration-fast) var(--ease);
    }
    .theme :global(.icon-sun) {
      opacity: 0;
      transform: scale(0.6) rotate(-45deg);
    }
    :global(:root[data-theme='dark']) .theme :global(.icon-sun) {
      opacity: 1;
      transform: none;
    }
    :global(:root[data-theme='dark']) .theme :global(.icon-moon) {
      opacity: 0;
      transform: scale(0.6) rotate(45deg);
    }
    @media (prefers-color-scheme: dark) {
      :global(:root:not([data-theme='light'])) .theme :global(.icon-sun) {
        opacity: 1;
        transform: none;
      }
      :global(:root:not([data-theme='light'])) .theme :global(.icon-moon) {
        opacity: 0;
        transform: scale(0.6) rotate(45deg);
      }
    }
    @media (pointer: coarse) {
      .icon-pill {
        width: 44px;
      }
      .menu {
        width: 44px;
        height: 44px;
      }
    }
    @media (max-width: 48rem) {
      .inner {
        gap: 8px;
        padding: 0 12px;
      }
      .menu {
        display: inline-grid;
      }
      .pill:not(.icon-pill),
      .version,
      .search > span,
      .search > .kbd {
        display: none;
      }
      .slot {
        flex: 1 0 auto;
      }
      .search {
        flex: none;
        justify-content: center;
        width: var(--control-height);
        margin-inline-end: 4px;
        padding: 0;
      }
    }
    @media (max-width: 26rem) {
      .inner {
        gap: 4px;
      }
      .wordmark {
        gap: 6px;
        font-size: 20px;
      }
      .mark {
        width: 22px;
        height: 22px;
      }
    }
  `;

  return (
    <header>
      <div class="inner">
        <button
          type="button"
          class="menu"
          data-drawer-open
          aria-label="Open navigation"
          title="Open navigation"
          aria-controls="drawer"
          aria-expanded="false"
        >
          <Icon name="menu" />
        </button>
        <a class="wordmark" href="/">
          <Mark id="header-mark" class="mark" use:solid-styled />
          solid-styled
          <span class="version">v{content.stats.version}</span>
        </a>
        <div class="slot">
          <button
            type="button"
            class="search"
            aria-label="Search docs"
            title="Search docs"
            aria-keyshortcuts="Control+K Meta+K /"
            aria-controls="search"
            data-search-open
          >
            <Icon name="search" />
            <span>Search docs</span>
            <kbd class="kbd">⌘K</kbd>
          </button>
        </div>
        <nav class="pills" aria-label="Main">
          <a
            class="pill"
            href="/docs/"
            aria-current={props.path.startsWith('/docs') ? 'page' : undefined}
          >
            Docs
          </a>
          <a class="pill icon-pill" href={REPO_URL} aria-label="GitHub" title="GitHub">
            <Icon name="github" />
          </a>
          <button
            type="button"
            class="pill icon-pill theme"
            aria-label="Switch theme"
            title="Switch theme"
            data-theme-toggle
          >
            <Icon name="sun" class="icon-sun" />
            <Icon name="moon" class="icon-moon" />
          </button>
        </nav>
      </div>
    </header>
  );
}
