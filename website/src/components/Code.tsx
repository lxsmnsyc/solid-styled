import type { JSX } from '@solidjs/web';
import { css } from 'solid-styled';

interface CodeProps {
  /** Code highlighted at build time. */
  html: string;
  /** A file name or tool shown in the top band. */
  label?: string;
}

/** A code well. The client adds a copy button to every `[data-code]`. */
export default function Code(props: CodeProps): JSX.Element {
  css`
    figure {
      position: relative;
      display: flex;
      flex-direction: column;
      min-width: 0;
      margin: 0;
      border-radius: var(--radius-md);
      background: var(--surface);
      overflow: hidden;
    }
    figcaption {
      display: flex;
      align-items: center;
      height: 44px;
      padding: 4px 56px 0 24px;
      color: var(--muted);
      font: 400 12px/18px var(--font-mono);
    }
    div {
      flex: 1;
      min-width: 0;
    }
    figcaption + div {
      position: relative;
    }
    /* The copy button sits in the caption band. */
    figcaption + div :global(.code-copy) {
      top: -38px;
    }
    figure:not(:has(figcaption)) div :global(pre) {
      padding-right: 52px;
    }
    div :global(pre) {
      padding-top: 12px;
    }
    figure:not(:has(figcaption)) div :global(pre) {
      padding-top: 20px;
    }
  `;

  return (
    <figure>
      {props.label ? <figcaption>{props.label}</figcaption> : null}
      <div data-code innerHTML={props.html} />
    </figure>
  );
}
