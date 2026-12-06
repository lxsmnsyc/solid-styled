import type { JSX } from '@solidjs/web';
import { css } from 'solid-styled';
import Icon from '../components/Icon';
import Mark from '../components/Mark';

/** One ink tile: what happened and the two ways back. */
export default function NotFound(): JSX.Element {
  css`
    .page {
      padding: 8px 20px 0;
    }
    .tile {
      display: grid;
      gap: 20px;
      justify-items: start;
      max-width: var(--page-width);
      margin: 0 auto;
      padding: 64px 48px;
      border-radius: var(--radius-lg);
      background: var(--ink);
      color: var(--on-ink);
    }
    .tile :focus-visible {
      outline-color: var(--on-ink);
    }
    .mark {
      width: 72px;
      height: 72px;
      rotate: 180deg;
    }
    .code {
      margin: 0;
      color: var(--on-ink-muted);
      font: 400 14px var(--font-mono);
    }
    h1 {
      margin: 0;
      font-size: clamp(3rem, 7vw, 6rem);
      line-height: 0.95;
      letter-spacing: -0.05em;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    @media (max-width: 48rem) {
      .page {
        padding: 8px 12px 0;
      }
      .tile {
        padding: 40px 24px;
      }
    }
  `;

  return (
    <div class="page">
      <div class="tile">
        <Mark id="lost-mark" class="mark" use:solid-styled />
        <p class="code">404</p>
        <h1>No page here</h1>
        <div class="actions">
          <a class="button" data-variant="primary" href="/docs/">
            Read the docs
            <Icon name="arrow-right" class="icon-arrow" />
          </a>
          <a class="button" data-variant="quiet" href="/">
            Home
          </a>
        </div>
      </div>
    </div>
  );
}
