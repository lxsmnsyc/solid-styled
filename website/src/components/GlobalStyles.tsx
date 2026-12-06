import { css } from 'solid-styled';

/**
 * The site's tokens, fonts and base element styles: one `@global` block.
 * Renders nothing; the sheet is the whole point.
 *
 * Tokens come from the Banig design system. The accent was built from the
 * mark's fuchsia with `node scripts/accent.mjs '#c04ab8'` in the Banig repo.
 */
export default function GlobalStyles(): null {
  css`
    @global {
      @font-face {
        font-family: 'Bricolage Grotesque';
        font-style: normal;
        font-weight: 200 800;
        font-display: swap;
        src: url('/fonts/bricolage-grotesque.woff2') format('woff2');
      }

      @font-face {
        font-family: 'Martian Mono';
        font-style: normal;
        font-weight: 100 800;
        font-display: swap;
        src: url('/fonts/martian-mono.woff2') format('woff2');
      }

      /* tokens:start */
      :root {
        --bg: #ebebee;
        --bg-elevated: #ffffff;
        --surface: #f4f4f6;
        --surface-strong: #e2e2e6;
        --text: #121214;
        --muted: #55555c;
        --subtle: #9a9aa2;
        --border-strong: #c4c4cb;
        --ink: #121214;
        --on-ink: #f4f4f6;
        --on-ink-muted: #b4b4bc;
        --accent-fill: #c34dbb;
        --accent-strong: #b43eac;
        --on-accent: #121214;
        --accent-tint: #c34dbb59;
        --focus: #b43eac;
        --danger: #b0262e;
        --on-danger: #ffffff;
        --danger-tint: #fbe3e4;
        --warning: #8a5300;
        --warning-tint: #f8ecd2;
        --info: #1f4fb0;
        --info-tint: #e3eafb;
        --code-bg: #ffffff;
        --scrim: #08080a8c;

        --syn-keyword: #9c1f63;
        --syn-string: #2c6a00;
        --syn-function: #1f4fb0;
        --syn-tag: #6b2fb0;
        --syn-attr: #8a4700;
        --syn-type: #006874;
        --syn-number: #8a4700;
        --syn-comment: #5f5f67;
        --syn-punct: #55555c;

        --gap: 12px;
        --pad: 32px;
        --space-1: 4px;
        --space-2: 8px;
        --space-3: 12px;
        --space-4: 16px;
        --space-6: 24px;
        --space-8: 32px;
        --space-12: 48px;
        --space-16: 64px;
        --header-height: 72px;
        --sidebar-width: 256px;
        --toc-width: 224px;
        --prose-width: 736px;
        --page-width: 1344px;
        --control-height: 48px;
        --icon-button: 40px;
        --radius-sm: 8px;
        --radius-row: 14px;
        --radius-md: 20px;
        --radius-lg: 28px;
        --radius-full: 999px;
        --z-header: 20;
        --z-drawer: 30;
        --z-overlay: 40;
        --z-toast: 50;
        --z-skip: 60;
        color-scheme: light;
      }

      @media (prefers-color-scheme: dark) {
        :root:not([data-theme='light']) {
          --bg: #08080a;
          --bg-elevated: #161619;
          --surface: #1f1f23;
          --surface-strong: #2a2a2f;
          --text: #f2f2f4;
          --muted: #a6a6ae;
          --subtle: #6c6c74;
          --border-strong: #3c3c43;
          --ink: #f2f2f4;
          --on-ink: #121214;
          --on-ink-muted: #4a4a52;
          --accent-fill: #c34dbb;
          --accent-strong: #cd57c5;
          --on-accent: #121214;
          --accent-tint: #c34dbb24;
          --focus: #cd57c5;
          --danger: #ff8a8a;
          --on-danger: #121214;
          --danger-tint: #3a1a1c;
          --warning: #f0b45a;
          --warning-tint: #2e2412;
          --info: #8fb8ff;
          --info-tint: #19233a;
          --code-bg: #161619;
          --scrim: #000000b3;

          --syn-keyword: #ff8cc6;
          --syn-string: #b8f06a;
          --syn-function: #8fb8ff;
          --syn-tag: #d0a8ff;
          --syn-attr: #ffc078;
          --syn-type: #74dde8;
          --syn-number: #ffc078;
          --syn-comment: #8e8e96;
          --syn-punct: #a6a6ae;
          color-scheme: dark;
        }
      }

      :root[data-theme='dark'] {
        --bg: #08080a;
        --bg-elevated: #161619;
        --surface: #1f1f23;
        --surface-strong: #2a2a2f;
        --text: #f2f2f4;
        --muted: #a6a6ae;
        --subtle: #6c6c74;
        --border-strong: #3c3c43;
        --ink: #f2f2f4;
        --on-ink: #121214;
        --on-ink-muted: #4a4a52;
        --accent-fill: #c34dbb;
        --accent-strong: #cd57c5;
        --on-accent: #121214;
        --accent-tint: #c34dbb24;
        --focus: #cd57c5;
        --danger: #ff8a8a;
        --on-danger: #121214;
        --danger-tint: #3a1a1c;
        --warning: #f0b45a;
        --warning-tint: #2e2412;
        --info: #8fb8ff;
        --info-tint: #19233a;
        --code-bg: #161619;
        --scrim: #000000b3;

        --syn-keyword: #ff8cc6;
        --syn-string: #b8f06a;
        --syn-function: #8fb8ff;
        --syn-tag: #d0a8ff;
        --syn-attr: #ffc078;
        --syn-type: #74dde8;
        --syn-number: #ffc078;
        --syn-comment: #8e8e96;
        --syn-punct: #a6a6ae;
        color-scheme: dark;
      }
      /* tokens:end */

      :root {
        --font-sans: 'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif;
        --font-mono: 'Martian Mono', ui-monospace, 'SF Mono', Menlo, monospace;
        --duration-fast: 120ms;
        --duration: 220ms;
        /* Springy ease for press and lift; plain ease-out for things entering. */
        --ease: cubic-bezier(0.2, 0.9, 0.3, 1.2);
        --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
        --ease-in: cubic-bezier(0.4, 0, 1, 1);
      }

      @media (max-width: 48rem) {
        :root {
          --pad: 20px;
        }
      }

      *,
      *::before,
      *::after {
        box-sizing: border-box;
      }

      html {
        background: var(--bg);
        color: var(--text);
        font: 400 16px/1.55 var(--font-sans);
        -webkit-text-size-adjust: 100%;
        text-size-adjust: 100%;
        -webkit-font-smoothing: antialiased;
        scroll-padding-top: calc(var(--header-height) + 16px);
      }

      body {
        margin: 0;
        min-height: 100vh;
        overflow-x: clip;
      }

      ::selection {
        background: var(--accent-fill);
        color: var(--on-accent);
      }

      :focus-visible {
        outline: 3px solid var(--focus);
        outline-offset: 2px;
      }

      h1,
      h2,
      h3,
      h4 {
        font-weight: 800;
        text-wrap: balance;
      }

      p {
        text-wrap: pretty;
      }

      a {
        color: inherit;
        text-decoration-color: var(--accent-strong);
        text-decoration-thickness: 2px;
        text-underline-offset: 0.2em;
      }

      [hidden] {
        display: none !important;
      }

      svg {
        display: block;
      }

      code,
      kbd,
      pre {
        font-family: var(--font-mono);
        font-variant-ligatures: none;
      }

      :not(pre) > code {
        padding: 1px 6px;
        border-radius: 6px;
        background: var(--surface-strong);
        font-size: 0.8em;
      }

      .icon {
        width: 18px;
        height: 18px;
        flex: none;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.8;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      /* Primitives shared by many components: buttons, pill groups and
         chips. Component styles place them; these rules draw them. */
      .button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--space-2);
        min-height: var(--control-height);
        padding: 0 22px;
        border: 0;
        border-radius: var(--radius-full);
        background: transparent;
        box-shadow: inset 0 0 0 2px currentColor;
        color: inherit;
        font: 600 16px var(--font-sans);
        text-decoration: none;
        white-space: nowrap;
        cursor: pointer;
        transition:
          transform var(--duration-fast) var(--ease),
          background-color var(--duration-fast);
      }

      .button:hover {
        transform: translateY(-2px);
      }

      .button:active {
        transform: scale(0.96);
      }

      .button[data-variant='primary'] {
        background: var(--accent-fill);
        box-shadow: none;
        color: var(--on-accent);
      }

      .button[data-variant='quiet'] {
        box-shadow: none;
      }

      .button[data-variant='quiet']:hover {
        transform: none;
        background: var(--surface-strong);
      }

      .button .icon-arrow {
        transition: transform var(--duration) var(--ease);
      }

      .button:hover .icon-arrow {
        transform: translateX(3px);
      }

      .pills {
        position: relative;
        display: inline-flex;
        width: fit-content;
        align-items: center;
        gap: var(--space-1);
        padding: var(--space-1);
        border-radius: var(--radius-full);
        background: var(--bg-elevated);
      }

      .pill {
        position: relative;
        z-index: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 36px;
        padding: 0 15px;
        border: 0;
        border-radius: var(--radius-full);
        background: none;
        color: var(--text);
        font: 500 15px var(--font-sans);
        text-decoration: none;
        white-space: nowrap;
        cursor: pointer;
        transition:
          background-color var(--duration-fast),
          color var(--duration-fast),
          transform var(--duration-fast) var(--ease);
      }

      .pill:hover {
        background: var(--surface-strong);
      }

      .pill:active {
        transform: scale(0.96);
      }

      .pill:is([aria-current='page'], [aria-selected='true'], [aria-checked='true']) {
        background: var(--ink);
        color: var(--on-ink);
      }

      /* With a thumb, the thumb draws the selection and slides to it. */
      .pills:has(> .seg-thumb)
        .pill:is([aria-current='page'], [aria-selected='true'], [aria-checked='true']) {
        background: none;
      }

      .seg-thumb {
        position: absolute;
        top: 0;
        left: 0;
        z-index: 0;
        width: var(--seg-w, 0);
        height: var(--seg-h, 0);
        border-radius: var(--radius-full);
        background: var(--ink);
        transform: translate(var(--seg-x, 0), var(--seg-y, 0));
        pointer-events: none;
      }

      [data-ready] > .seg-thumb {
        transition: transform var(--duration) var(--ease);
      }

      .kbd {
        display: inline-grid;
        place-items: center;
        min-width: 22px;
        height: 22px;
        padding: 0 7px;
        border-radius: var(--radius-full);
        background: var(--surface);
        color: var(--muted);
        font: 400 12px/1 var(--font-mono);
      }

      .kbd .icon {
        width: 14px;
        height: 14px;
      }

      .chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 28px;
        padding: 0 12px;
        border-radius: var(--radius-full);
        background: var(--surface-strong);
        color: var(--text);
        font: 400 12px var(--font-mono);
        font-variant-numeric: tabular-nums;
      }

      @media (pointer: coarse) {
        .pill {
          min-height: 44px;
        }
      }

      /* Code highlighted at build time with both themes. The token colors
         follow color-scheme, which the theme tokens set. */
      pre.shiki {
        margin: 0;
        padding: 20px 24px;
        overflow-x: auto;
        background: none !important;
        font-size: 12.8px;
        line-height: 1.75;
        tab-size: 2;
        scrollbar-width: thin;
      }

      pre.shiki span {
        color: light-dark(var(--shiki-light), var(--shiki-dark));
      }

      /* Copy buttons are added by the client script, so they live here. */
      .has-copy {
        position: relative;
      }

      .code-copy {
        position: absolute;
        top: 8px;
        right: 8px;
        display: grid;
        place-items: center;
        width: 32px;
        height: 32px;
        padding: 0;
        border: 0;
        border-radius: var(--radius-full);
        background: var(--ink);
        color: var(--on-ink);
        cursor: pointer;
        transition:
          transform var(--duration-fast) var(--ease),
          background-color var(--duration-fast),
          color var(--duration-fast);
      }

      .code-copy .icon {
        width: 16px;
        height: 16px;
      }

      .code-copy:hover {
        transform: translateY(-1px);
      }

      .code-copy:active {
        transform: scale(0.9);
      }

      .code-copy[data-state='done'] {
        background: var(--accent-fill);
        color: var(--on-accent);
      }

      .code-copy[data-state='failed'] {
        background: var(--danger);
        color: var(--on-danger);
        animation: shake 240ms;
      }

      @keyframes shake {
        25% {
          translate: -4px 0;
        }
        75% {
          translate: 4px 0;
        }
      }

      /* Swaps two icons in place, such as copy and check. */
      .swap {
        display: grid;
      }

      .swap > * {
        grid-area: 1 / 1;
        transition:
          opacity var(--duration-fast) var(--ease-out),
          transform var(--duration-fast) var(--ease);
      }

      .swap > :is([data-on], [data-fail]) {
        opacity: 0;
        transform: scale(0.6);
      }

      [data-state='done'] .swap > [data-on],
      [data-state='failed'] .swap > [data-fail] {
        opacity: 1;
        transform: none;
      }

      :is([data-state='done'], [data-state='failed']) .swap > [data-off] {
        opacity: 0;
        transform: scale(0.6);
      }

      @media (pointer: coarse) {
        .code-copy::after {
          content: '';
          position: absolute;
          inset: -6px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          scroll-behavior: auto !important;
          transition-property: opacity, background-color, color, box-shadow !important;
        }
        /* Movement ends at once; fades stay. */
        :is(.button, .pill, .code-copy, .card, .pager a):is(:hover, :active) {
          transform: none !important;
        }
      }

      .visually-hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        margin: -1px;
        padding: 0;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
        border: 0;
      }
    }
  `;

  return null;
}
