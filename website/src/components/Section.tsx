import type { JSX } from '@solidjs/web';
import { css } from 'solid-styled';

interface SectionProps {
  id: string;
  index: string;
  title: string;
  lead: JSX.Element;
  children: JSX.Element;
}

/**
 * A landing row: a section head on the page ground, then its tiles.
 */
export default function Section(props: SectionProps): JSX.Element {
  css`
    section {
      display: grid;
      gap: var(--gap);
    }
    header {
      display: grid;
      gap: 8px;
      margin: 48px 0 12px 8px;
    }
    .index {
      margin: 0;
      color: var(--muted);
      font: 400 12px/18px var(--font-mono);
    }
    h2 {
      margin: 0;
      font-size: clamp(2rem, 3.8vw, 3.25rem);
      line-height: 1;
      letter-spacing: -0.035em;
    }
    .lead {
      max-width: 46rem;
      margin: 0;
      color: var(--muted);
      font-size: 20px;
      line-height: 1.45;
    }
  `;

  return (
    <section id={props.id} aria-labelledby={`${props.id}-title`}>
      <header>
        <p class="index" aria-hidden="true">
          {props.index}
        </p>
        <h2 id={`${props.id}-title`}>{props.title}</h2>
        <p class="lead">{props.lead}</p>
      </header>
      {props.children}
    </section>
  );
}
