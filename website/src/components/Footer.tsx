import type { JSX } from '@solidjs/web';
import { css } from 'solid-styled';
import { LICENSE_URL, NPM_URL, REPO_URL } from '../site';

/** Plain text on the page ground, after the last tile. */
export default function Footer(): JSX.Element {
  css`
    footer {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 16px;
      max-width: var(--page-width);
      margin: 0 auto;
      padding: 24px 28px 48px;
      color: var(--muted);
      font-weight: 600;
    }
    p {
      margin: 0;
    }
    ul {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 20px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    a {
      color: var(--muted);
      text-decoration: none;
      transition: color var(--duration-fast);
    }
    a:hover {
      color: var(--text);
    }
  `;

  return (
    <footer>
      <p>
        MIT © <a href="https://github.com/lxsmnsyc">lxsmnsyc</a>
      </p>
      <ul aria-label="Project links">
        <li>
          <a href={REPO_URL}>GitHub</a>
        </li>
        <li>
          <a href={NPM_URL}>npm</a>
        </li>
        <li>
          <a href={`${REPO_URL}/blob/main/packages/solid-styled/CHANGELOG.md`}>Changelog</a>
        </li>
        <li>
          <a href={LICENSE_URL}>License</a>
        </li>
      </ul>
    </footer>
  );
}
