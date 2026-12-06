import type { JSX } from '@solidjs/web';
import { css } from 'solid-styled';
import DocsNav from './DocsNav';
import Icon from './Icon';

interface DrawerProps {
  /** The slug of the guide on screen, or empty off the docs. */
  current: string;
}

/**
 * The mobile drawer: a tile sliding in from the left with the guides. The
 * header's menu button opens it below 48rem, on every page.
 */
export default function Drawer(props: DrawerProps): JSX.Element {
  css`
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
    /* Reduced motion: the dialog fades in place. */
    @media (prefers-reduced-motion: reduce) {
      dialog:not([open]) {
        transform: none;
      }
      @starting-style {
        dialog[open] {
          transform: none;
        }
      }
    }
  `;

  return (
    <dialog id="drawer" aria-label="Navigation" data-drawer>
      <div class="drawer-head">
        <button
          type="button"
          class="close"
          data-drawer-close
          aria-label="Close navigation"
          title="Close navigation"
        >
          <Icon name="x" />
        </button>
      </div>
      <DocsNav current={props.current} label="Guides in drawer" />
    </dialog>
  );
}
