import type { JSX } from '@solidjs/web';
import { css } from 'solid-styled';
import { SITE_URL, TAGLINE } from '../site';
import Drawer from './Drawer';
import Footer from './Footer';
import GlobalStyles from './GlobalStyles';
import Header from './Header';
import Search from './Search';

interface DocumentProps {
  path: string;
  title: string;
  description: string;
  children: JSX.Element;
}

// Runs before first paint, so a stored theme never flashes the other one.
const THEME_SCRIPT =
  "try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}";

export default function Document(props: DocumentProps): JSX.Element {
  css`
    .skip {
      position: absolute;
      top: -64px;
      left: 16px;
      z-index: var(--z-skip);
      padding: 8px 16px;
      border-radius: var(--radius-full);
      background: var(--ink);
      color: var(--on-ink);
      font-weight: 600;
      text-decoration: none;
    }
    .skip:focus {
      top: 12px;
    }
    main {
      display: block;
      min-height: 70vh;
    }
  `;

  const url = `${SITE_URL}${props.path}`;
  // The guide on screen, marked current in the drawer.
  const guide = /^\/docs\/([^/]+)\/?$/.exec(props.path)?.[1] ?? '';

  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{props.title}</title>
        <meta name="description" content={props.description} />
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content="#08080a" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#ebebee" media="(prefers-color-scheme: light)" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="solid-styled" />
        <meta property="og:title" content={props.title} />
        <meta property="og:description" content={props.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${SITE_URL}/og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={`solid-styled: ${TAGLINE}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <link
          rel="preload"
          href="/fonts/bricolage-grotesque.woff2"
          as="font"
          type="font/woff2"
          crossorigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/martian-mono.woff2"
          as="font"
          type="font/woff2"
          crossorigin="anonymous"
        />
        <script innerHTML={THEME_SCRIPT} />
        <script type="module" src="/src/entry-client.ts" />
      </head>
      <body>
        <GlobalStyles />
        <a class="skip" href="#main">
          Skip to content
        </a>
        <Header path={props.path} />
        <main id="main">{props.children}</main>
        <Footer />
        <Drawer current={guide} />
        <Search />
      </body>
    </html>
  );
}
