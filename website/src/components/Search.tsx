import type { JSX } from '@solidjs/web';
import { css } from 'solid-styled';
import Icon from './Icon';

/**
 * The Banig SearchDialog over the docs. The header trigger, Cmd or Ctrl K
 * and `/` open it. `src/search.ts` loads the index on first open and draws
 * the result rows, so their rules reach them through `:global`.
 */
export default function Search(): JSX.Element {
  css`
    dialog {
      position: fixed;
      inset: 64px 0 auto;
      display: flex;
      flex-direction: column;
      width: 640px;
      max-width: calc(100vw - 24px);
      max-height: min(544px, calc(100dvh - 96px));
      margin: 0 auto;
      padding: 0;
      overflow: hidden;
      border: 0;
      border-radius: var(--radius-lg);
      background: var(--bg-elevated);
      color: var(--text);
      transition:
        opacity var(--duration) var(--ease-out),
        transform var(--duration) var(--ease-out),
        overlay var(--duration) allow-discrete,
        display var(--duration) allow-discrete;
    }
    dialog:not([open]) {
      display: none;
      opacity: 0;
      transform: translateY(-8px) scale(0.98);
      transition-duration: var(--duration-fast);
      transition-timing-function: var(--ease-in);
    }
    @starting-style {
      dialog[open] {
        opacity: 0;
        transform: translateY(-8px) scale(0.98);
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
    .input {
      display: flex;
      align-items: center;
      gap: 12px;
      margin: 8px 8px 0;
      padding: 0 12px 0 16px;
      border-radius: var(--radius-full);
      background: var(--surface);
      color: var(--muted);
    }
    .input:focus-within {
      outline: 3px solid var(--focus);
      outline-offset: 2px;
    }
    .input > :global(.icon) {
      width: 22px;
      height: 22px;
    }
    input {
      flex: 1;
      min-width: 0;
      height: 52px;
      border: 0;
      background: none;
      color: var(--text);
      font: 400 16px var(--font-sans);
      outline: none;
    }
    input::placeholder {
      color: var(--muted);
    }
    .input .kbd {
      background: var(--bg-elevated);
    }
    ul {
      position: relative;
      flex: 1;
      margin: 0;
      padding: 8px;
      overflow-y: auto;
      list-style: none;
    }
    ul > :global(.group) {
      padding: 10px 14px 4px;
      color: var(--muted);
      font: 600 12px/18px var(--font-sans);
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    ul > :global(.result) {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: 14px;
      padding: 10px 14px;
      border-radius: var(--radius-row);
      cursor: pointer;
      transition: color var(--duration-fast);
    }
    ul :global(.body) {
      display: grid;
      min-width: 0;
    }
    ul :global(.title) {
      overflow: hidden;
      font-weight: 600;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    ul :global(.path) {
      overflow: hidden;
      color: var(--muted);
      font-size: 14px;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    ul :global(mark) {
      border-radius: 4px;
      background: var(--accent-tint);
      color: inherit;
    }
    ul > :global(.result[aria-selected='true']) {
      color: var(--on-accent);
    }
    ul > :global(.result[aria-selected='true']) :global(.path) {
      color: var(--on-accent);
    }
    ul > :global(.result[aria-selected='true']) :global(mark) {
      background: none;
      text-decoration: underline 2px;
    }
    ul > :global(.result) > :global(.kbd) {
      visibility: hidden;
      background: color-mix(in srgb, var(--on-accent) 12%, transparent);
      color: var(--on-accent);
    }
    ul > :global(.result[aria-selected='true']) > :global(.kbd) {
      visibility: visible;
    }
    /* The selected row is drawn by one thumb that glides to it. */
    ul > :global(.seg-thumb) {
      border-radius: var(--radius-row);
      background: var(--accent-fill);
    }
    ul > :global(.empty) {
      padding: 40px 16px;
      color: var(--muted);
      text-align: center;
    }
    .foot {
      display: flex;
      gap: 16px;
      padding: 10px 20px 14px;
      color: var(--muted);
      font-size: 13px;
    }
    .foot span {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    @media (max-width: 48rem) {
      dialog {
        inset: 12px 0 auto;
      }
      .foot {
        display: none;
      }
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
    <dialog id="search" aria-label="Search docs" data-search>
      <div class="input">
        <Icon name="search" />
        <input
          type="text"
          role="combobox"
          aria-label="Search docs"
          aria-controls="search-results"
          aria-expanded="true"
          aria-autocomplete="list"
          placeholder="Search docs"
          autocomplete="off"
          spellcheck={false}
          data-search-input
        />
        <kbd class="kbd">Esc</kbd>
      </div>
      <ul id="search-results" role="listbox" aria-label="Results" data-search-results />
      <div class="foot" aria-hidden="true">
        <span>
          <kbd class="kbd">
            <Icon name="arrow-up-down" />
          </kbd>
          Move
        </span>
        <span>
          <kbd class="kbd">
            <Icon name="corner-down-left" />
          </kbd>
          Open
        </span>
        <span>
          <kbd class="kbd">Esc</kbd>
          Close
        </span>
      </div>
    </dialog>
  );
}
