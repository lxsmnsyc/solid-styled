/**
 * The only script the pages load. Pages are prerendered and never hydrate;
 * this adds the few behaviors that need JavaScript and mounts the one Solid
 * island, the hero playground, on the pages that have it.
 */
import { renderIcon } from './icons';

const COPY_RESET_MS = 1500;

/**
 * Slides a group's ink thumb to its selected item. The transition is added
 * only after the first placement, so nothing slides on first paint, and a
 * CSS transition reverses from wherever it is.
 */
function placeThumb(group: HTMLElement): void {
  const selected = group.querySelector<HTMLElement>(
    ':scope > [aria-selected="true"], :scope > [aria-checked="true"], :scope > [aria-current="page"]',
  );
  let thumb = group.querySelector<HTMLElement>(':scope > .seg-thumb');
  if (!thumb) {
    thumb = document.createElement('span');
    thumb.className = 'seg-thumb';
    thumb.setAttribute('aria-hidden', 'true');
    group.prepend(thumb);
  }
  if (!selected) {
    thumb.hidden = true;
    return;
  }
  thumb.hidden = false;
  thumb.style.setProperty('--seg-x', `${selected.offsetLeft}px`);
  thumb.style.setProperty('--seg-y', `${selected.offsetTop}px`);
  thumb.style.setProperty('--seg-w', `${selected.offsetWidth}px`);
  thumb.style.setProperty('--seg-h', `${selected.offsetHeight}px`);
  if (!group.hasAttribute('data-ready')) {
    requestAnimationFrame(() => {
      group.setAttribute('data-ready', '');
    });
  }
}

function setupThumbs(): void {
  const groups = document.querySelectorAll<HTMLElement>('[data-seg]');
  for (const group of groups) {
    placeThumb(group);
  }
  // Fonts and resizes move the items; the thumb follows without sliding.
  function replaceAll(): void {
    for (const group of groups) {
      group.removeAttribute('data-ready');
      placeThumb(group);
    }
  }
  window.addEventListener('resize', replaceAll, { passive: true });
  document.fonts.ready.then(replaceAll, () => undefined);
}

/** The theme in effect: the reader's pick, or else the system's. */
function readTheme(): 'light' | 'dark' {
  const pick = document.documentElement.dataset.theme;
  if (pick === 'light' || pick === 'dark') {
    return pick;
  }
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function setupThemeToggle(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!button) {
    return;
  }

  // The label names the theme the button switches to.
  function label(): void {
    const text = readTheme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    button!.setAttribute('aria-label', text);
    button!.title = text;
  }

  button.addEventListener('click', () => {
    // The first click saves the pick; from then on it wins over the system.
    const next = readTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage can be blocked. The pick then lasts for this page only.
    }
    label();
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', label);
  label();
}

const timers = new WeakMap<HTMLElement, number>();

function copyText(button: HTMLButtonElement, text: string): void {
  // The icon turns to a check, or a cross on failure, then returns. A second
  // click restarts the timer.
  function show(state: 'done' | 'failed'): void {
    button.dataset.state = state;
    const label = button.getAttribute('aria-label') ?? '';
    button.dataset.label ??= label;
    button.setAttribute('aria-label', state === 'done' ? 'Copied' : 'Copy failed');
    clearTimeout(timers.get(button));
    timers.set(
      button,
      window.setTimeout(() => {
        delete button.dataset.state;
        button.setAttribute('aria-label', button.dataset.label ?? label);
      }, COPY_RESET_MS),
    );
  }

  // The Clipboard API is missing on insecure origins.
  if (!('clipboard' in navigator)) {
    show('failed');
    return;
  }
  navigator.clipboard.writeText(text).then(
    () => {
      show('done');
    },
    () => {
      show('failed');
    },
  );
}

const SWAP_ICONS = `<span class="swap">${renderIcon('copy', ' data-off')}${renderIcon('check', ' data-on')}${renderIcon('circle-x', ' data-fail')}</span>`;

function setupCopyButtons(): void {
  // Buttons rendered by the page, hidden until they can work.
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy-text]')) {
    button.hidden = false;
    button.addEventListener('click', () => {
      copyText(button, button.getAttribute('data-copy-text') ?? '');
    });
  }

  // Every highlighted block gets its own button.
  for (const host of document.querySelectorAll<HTMLElement>('[data-code]')) {
    const pre = host.querySelector('pre');
    if (!pre) {
      continue;
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'code-copy';
    button.innerHTML = SWAP_ICONS;
    button.setAttribute('aria-label', 'Copy code');
    button.title = 'Copy code';
    button.addEventListener('click', () => {
      copyText(button, pre.textContent);
    });
    // The button sits on the frame around the code, outside any box that
    // scrolls, so it never scrolls away or gets clipped.
    const frame = host.closest<HTMLElement>('[data-copy-frame]') ?? host;
    frame.classList.add('has-copy');
    frame.append(button);
  }
}

/**
 * The ARIA tabs pattern on a `[role="tablist"]`: click or arrow keys select,
 * and `onSelect` shows what the tab stands for.
 */
function setupTablist(list: HTMLElement, onSelect: (tab: HTMLButtonElement) => void): void {
  const tabs = [...list.querySelectorAll<HTMLButtonElement>('[role="tab"]')];

  function select(tab: HTMLButtonElement, focus: boolean): void {
    for (const other of tabs) {
      const selected = other === tab;
      other.setAttribute('aria-selected', String(selected));
      other.tabIndex = selected ? 0 : -1;
    }
    onSelect(tab);
    placeThumb(list);
    if (focus) {
      tab.focus();
    }
  }

  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener('click', () => {
      select(tab, false);
    });
    tab.addEventListener('keydown', (event) => {
      let target: number | undefined;
      if (event.key === 'ArrowRight') {
        target = (index + 1) % tabs.length;
      } else if (event.key === 'ArrowLeft') {
        target = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === 'Home') {
        target = 0;
      } else if (event.key === 'End') {
        target = tabs.length - 1;
      }
      if (target !== undefined) {
        event.preventDefault();
        select(tabs[target], true);
      }
    });
  }
}

function setupTabs(): void {
  // Tabs that switch panels.
  for (const root of document.querySelectorAll<HTMLElement>('[data-tabs]')) {
    const list = root.querySelector<HTMLElement>('[role="tablist"]');
    if (!list) {
      continue;
    }
    setupTablist(list, (tab) => {
      for (const other of list.querySelectorAll<HTMLElement>('[role="tab"]')) {
        const panel = document.getElementById(other.getAttribute('aria-controls') ?? '');
        if (panel) {
          panel.hidden = other !== tab;
        }
      }
    });
  }

  // Package manager tabs that switch the install command.
  for (const root of document.querySelectorAll<HTMLElement>('[data-install]')) {
    const list = root.querySelector<HTMLElement>('[role="tablist"]');
    const line = root.querySelector<HTMLElement>('[data-install-line]');
    const copy = root.querySelector<HTMLButtonElement>('[data-copy-text]');
    if (!list || !line || !copy) {
      continue;
    }
    setupTablist(list, (tab) => {
      const command = tab.dataset.command ?? '';
      line.textContent = command;
      copy.setAttribute('data-copy-text', command);
    });
  }
}

function setupTocSpy(): void {
  const toc = document.querySelector<HTMLElement>('[data-toc]');
  if (!toc) {
    return;
  }
  const entries: { heading: HTMLElement; link: HTMLAnchorElement }[] = [];
  for (const link of toc.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
    const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (heading) {
      entries.push({ heading, link });
    }
  }

  function update(): void {
    // The current section is the last heading above a line just under the header.
    let current = entries[0];
    for (const entry of entries) {
      if (entry.heading.getBoundingClientRect().top > 120) {
        break;
      }
      current = entry;
    }
    for (const entry of entries) {
      if (entry === current) {
        entry.link.setAttribute('aria-current', 'true');
      } else {
        entry.link.removeAttribute('aria-current');
      }
    }
  }

  let frame = 0;
  window.addEventListener(
    'scroll',
    () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}

function setupDrawer(): void {
  const drawer = document.querySelector<HTMLDialogElement>('[data-drawer]');
  const opener = document.querySelector<HTMLButtonElement>('[data-drawer-open]');
  if (!drawer || !opener) {
    return;
  }
  opener.addEventListener('click', () => {
    drawer.showModal();
    opener.setAttribute('aria-expanded', 'true');
  });
  drawer.addEventListener('close', () => {
    opener.setAttribute('aria-expanded', 'false');
  });
  // A click on the scrim lands on the dialog itself and closes it.
  drawer.addEventListener('click', (event) => {
    if (event.target === drawer) {
      drawer.close();
    }
  });
  drawer.querySelector('[data-drawer-close]')?.addEventListener('click', () => {
    drawer.close();
  });
}

function setupSearch(): void {
  const dialog = document.querySelector<HTMLDialogElement>('[data-search]');
  const trigger = document.querySelector<HTMLButtonElement>('[data-search-open]');
  if (!dialog || !trigger) {
    return;
  }
  // The shortcut hint matches the platform.
  const hint = trigger.querySelector('.kbd');
  if (hint && !/Mac|iPhone|iPad/.test(navigator.platform)) {
    hint.textContent = 'Ctrl K';
  }

  // The dialog's code loads on first open.
  let controller: Promise<{ open(): void }> | undefined;
  function open(): void {
    // Open at once, so the field takes the keys typed right after.
    if (!dialog!.open) {
      dialog!.showModal();
      dialog!.querySelector<HTMLInputElement>('[data-search-input]')?.select();
    }
    controller ??= import('./search').then(({ setupSearch: setup }) => setup(dialog!, placeThumb));
    controller.then(
      (search) => {
        search.open();
      },
      () => {
        // A failed load is not cached: the next open tries again.
        controller = undefined;
        const list = dialog!.querySelector('[data-search-results]');
        if (list) {
          list.innerHTML =
            '<li class="empty" role="presentation">Search could not load. Try again.</li>';
        }
      },
    );
  }

  trigger.addEventListener('click', open);
  document.addEventListener('keydown', (event) => {
    const target = event.target;
    const typing =
      target instanceof HTMLElement &&
      (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      open();
    } else if (event.key === '/' && !typing) {
      event.preventDefault();
      open();
    }
  });
}

function mountIslands(): void {
  const host = document.querySelector<HTMLElement>('[data-island="playground"]');
  if (!host) {
    return;
  }
  // Solid loads only on pages with an island. A failed load leaves the
  // prerendered playground in place.
  import('./islands/mount').then(
    ({ default: mountPlayground }) => {
      mountPlayground(host);
    },
    () => undefined,
  );
}

setupThemeToggle();
setupCopyButtons();
setupTabs();
setupThumbs();
setupTocSpy();
setupDrawer();
setupSearch();
mountIslands();
