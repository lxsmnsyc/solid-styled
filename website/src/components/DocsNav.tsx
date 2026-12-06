import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import { css } from 'solid-styled';
import content from 'virtual:site-content';
import type { DocPage } from '../content-types';

interface DocsNavProps {
  current: string;
  label: string;
}

/** Guides that explain a concept or list facts, rather than walk a task. */
const REFERENCE = new Set(['how-it-works', 'api', 'known-limits']);

interface Group {
  label: string;
  docs: DocPage[];
}

function groupDocs(): Group[] {
  const guides: Group = { label: 'Guides', docs: [] };
  const reference: Group = { label: 'Reference', docs: [] };
  for (const doc of content.docs) {
    (REFERENCE.has(doc.slug) ? reference : guides).docs.push(doc);
  }
  return [guides, reference];
}

/** The guides, grouped. Used in the sidebar tile and in the mobile drawer. */
export default function DocsNav(props: DocsNavProps): JSX.Element {
  css`
    nav {
      display: grid;
      gap: 20px;
    }
    p {
      margin: 0 0 6px 12px;
      color: var(--muted);
      font: 600 12px/18px var(--font-sans);
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    a {
      display: block;
      padding: 6px 12px;
      border-radius: var(--radius-full);
      color: var(--text);
      text-decoration: none;
      transition:
        background-color var(--duration-fast),
        transform var(--duration-fast) var(--ease);
    }
    a:hover {
      background: var(--surface-strong);
    }
    a:active {
      transform: scale(0.98);
    }
    a[aria-current='page'] {
      background: var(--accent-fill);
      color: var(--on-accent);
      font-weight: 600;
    }
    @media (pointer: coarse) {
      a {
        padding: 11px 12px;
      }
    }
  `;

  return (
    <nav aria-label={props.label}>
      <For each={groupDocs()}>
        {(group) => (
          <div>
            <p>{group.label}</p>
            <ul>
              <For each={group.docs}>
                {(doc) => (
                  <li>
                    <a
                      href={`/docs/${doc.slug}/`}
                      aria-current={doc.slug === props.current ? 'page' : undefined}
                    >
                      {doc.title}
                    </a>
                  </li>
                )}
              </For>
            </ul>
          </div>
        )}
      </For>
    </nav>
  );
}
