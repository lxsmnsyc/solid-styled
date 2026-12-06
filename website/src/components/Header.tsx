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
 * Brand with the version chip, the page links and the theme picker. Below
 * 48rem, docs pages add a menu button that opens the guides drawer.
 */
export default function Header(props: HeaderProps): JSX.Element {
  const isDocs = (): boolean => props.path.startsWith('/docs');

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
      gap: 10px;
      color: var(--text);
      font: 800 26px/1 var(--font-sans);
      letter-spacing: -0.04em;
      text-decoration: none;
    }
    .mark {
      width: 30px;
      height: 30px;
      transition: transform var(--duration) var(--ease);
    }
    .wordmark:hover .mark {
      transform: rotate(-8deg) scale(1.06);
    }
    .version {
      padding: 3px 9px;
      border-radius: var(--radius-full);
      background: var(--surface-strong);
      color: var(--muted);
      font: 400 12px/1.4 var(--font-mono);
      letter-spacing: 0;
    }
    .end {
      display: flex;
      flex: 1;
      justify-content: flex-end;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }
    .theme .pill {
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
    @media (pointer: coarse) {
      .theme .pill {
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
      .version,
      .label {
        display: none;
      }
      .wordmark {
        font-size: 22px;
      }
    }
    @media (max-width: 30rem) {
      .wordmark-text {
        display: none;
      }
    }
  `;

  return (
    <header>
      <div class="inner">
        {isDocs() ? (
          <button
            type="button"
            class="menu"
            data-drawer-open
            aria-label="Open guides"
            title="Open guides"
            aria-controls="docs-drawer"
            aria-expanded="false"
          >
            <Icon name="menu" />
          </button>
        ) : null}
        <a class="wordmark" href="/" aria-label="solid-styled home">
          <Mark id="header-mark" class="mark" use:solid-styled />
          <span class="wordmark-text">solid-styled</span>
          <span class="version">v{content.stats.version}</span>
        </a>
        <div class="end">
          <nav class="pills" aria-label="Main">
            <a class="pill" href="/docs/" aria-current={isDocs() ? 'page' : undefined}>
              Docs
            </a>
            <a class="pill" href={REPO_URL} aria-label="GitHub">
              <Icon name="github" />
              <span class="label">GitHub</span>
            </a>
          </nav>
          <div class="pills theme" role="radiogroup" aria-label="Color theme" data-theme-picker>
            <button
              type="button"
              class="pill"
              role="radio"
              aria-checked="false"
              data-theme-value="light"
              aria-label="Light theme"
              title="Light theme"
            >
              <Icon name="sun" />
            </button>
            <button
              type="button"
              class="pill"
              role="radio"
              aria-checked="true"
              data-theme-value="system"
              aria-label="System theme"
              title="System theme"
            >
              <Icon name="monitor" />
            </button>
            <button
              type="button"
              class="pill"
              role="radio"
              aria-checked="false"
              data-theme-value="dark"
              aria-label="Dark theme"
              title="Dark theme"
            >
              <Icon name="moon" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
