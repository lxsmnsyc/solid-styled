/**
 * The search dialog's behavior. The entry script loads this module the first
 * time the reader opens search, and this module loads `/search.json`.
 */
import type { SearchEntry } from './content-types';
import { renderIcon } from './icons';
import { getGuideGroup } from './site';

const MAX_RESULTS = 12;
const WORDS = /\s+/;

interface Result {
  entry: SearchEntry;
  score: number;
}

let index: Promise<SearchEntry[]> | undefined;

function isEntry(value: unknown): value is SearchEntry {
  return (
    typeof value === 'object' &&
    value !== null &&
    'href' in value &&
    typeof value.href === 'string' &&
    'page' in value &&
    typeof value.page === 'string' &&
    'heading' in value &&
    typeof value.heading === 'string' &&
    'text' in value &&
    typeof value.text === 'string'
  );
}

async function fetchIndex(): Promise<SearchEntry[]> {
  const response = await fetch('/search.json');
  if (!response.ok) {
    throw new Error(`search.json: ${response.status}`);
  }
  const data: unknown = await response.json();
  const entries: SearchEntry[] = [];
  if (Array.isArray(data)) {
    for (const value of data) {
      if (isEntry(value)) {
        entries.push(value);
      }
    }
  }
  return entries;
}

async function loadIndex(): Promise<SearchEntry[]> {
  // A failed fetch is not cached: the next open tries again.
  index ??= fetchIndex().catch((error: unknown) => {
    index = undefined;
    throw error;
  });
  return index;
}

function readSlug(entry: SearchEntry): string {
  return entry.href.split('/')[2] ?? '';
}

/**
 * Every word of the query must appear in the section. A word in the heading
 * counts most, then the page title, then the text.
 */
function search(entries: SearchEntry[], query: string): Result[] {
  const words = query.toLowerCase().split(WORDS).filter(Boolean);
  const results: Result[] = [];
  for (const entry of entries) {
    const heading = entry.heading.toLowerCase();
    const page = entry.page.toLowerCase();
    const text = entry.text.toLowerCase();
    let score = 0;
    for (const word of words) {
      if (heading.includes(word)) {
        score += 4;
      } else if (page.includes(word)) {
        score += 2;
      } else if (text.includes(word)) {
        score += 1;
      } else {
        score = 0;
        break;
      }
    }
    if (score > 0) {
      results.push({ entry, score });
    }
  }
  results.sort((a, b) => b.score - a.score);
  return results.slice(0, MAX_RESULTS);
}

/** Writes text into an element, with each word of the query in `<mark>`. */
function writeMarked(element: HTMLElement, text: string, query: string): void {
  const words = query.toLowerCase().split(WORDS).filter(Boolean);
  const lower = text.toLowerCase();
  let at = 0;
  while (at < text.length) {
    // The earliest match of any word from here on.
    let start = -1;
    let length = 0;
    for (const word of words) {
      const found = lower.indexOf(word, at);
      if (found !== -1 && (start === -1 || found < start)) {
        start = found;
        length = word.length;
      }
    }
    if (start === -1) {
      element.append(text.slice(at));
      return;
    }
    element.append(text.slice(at, start));
    const mark = document.createElement('mark');
    mark.textContent = text.slice(start, start + length);
    element.append(mark);
    at = start + length;
  }
}

export interface SearchController {
  open(): void;
}

/**
 * Wires the dialog. `placeThumb` is the entry script's thumb placement, so
 * the selected row glides like every other selection on the site.
 */
export function setupSearch(
  dialog: HTMLDialogElement,
  placeThumb: (group: HTMLElement) => void,
): SearchController {
  const input = dialog.querySelector<HTMLInputElement>('[data-search-input]')!;
  const list = dialog.querySelector<HTMLUListElement>('[data-search-results]')!;
  let rows: HTMLLIElement[] = [];
  let entries: SearchEntry[] = [];

  function select(row: HTMLLIElement | undefined, scroll: boolean): void {
    for (const other of rows) {
      other.setAttribute('aria-selected', String(other === row));
    }
    if (row) {
      input.setAttribute('aria-activedescendant', row.id);
      if (scroll) {
        row.scrollIntoView({ block: 'nearest' });
      }
    } else {
      input.removeAttribute('aria-activedescendant');
    }
    placeThumb(list);
  }

  function addGroup(name: string): void {
    const group = document.createElement('li');
    group.className = 'group';
    group.setAttribute('role', 'presentation');
    group.textContent = name;
    list.append(group);
  }

  function addRow(entry: SearchEntry, query: string): void {
    const row = document.createElement('li');
    row.className = 'result';
    row.id = `search-result-${rows.length}`;
    row.setAttribute('role', 'option');
    row.setAttribute('aria-selected', 'false');
    row.dataset.href = entry.href;

    const body = document.createElement('span');
    body.className = 'body';
    const title = document.createElement('span');
    title.className = 'title';
    writeMarked(title, entry.heading || entry.page, query);
    const path = document.createElement('span');
    path.className = 'path';
    // The path is where the row lives: the group, then the guide.
    const group = getGuideGroup(readSlug(entry));
    path.textContent = entry.heading ? `${group} / ${entry.page}` : group;
    body.append(title, path);

    row.innerHTML = renderIcon(entry.heading ? 'hash' : 'file-text');
    row.append(body);
    row.insertAdjacentHTML('beforeend', `<kbd class="kbd">${renderIcon('corner-down-left')}</kbd>`);
    list.append(row);
    rows.push(row);
  }

  function render(): void {
    const query = input.value.trim();
    // Keep the thumb, drop the rows.
    for (const child of Array.from(list.children)) {
      if (!child.classList.contains('seg-thumb')) {
        child.remove();
      }
    }
    rows = [];

    if (query) {
      for (const result of search(entries, query)) {
        addRow(result.entry, query);
      }
      if (rows.length === 0) {
        const empty = document.createElement('li');
        empty.className = 'empty';
        empty.setAttribute('role', 'presentation');
        empty.textContent = `No results for “${query}”`;
        list.append(empty);
      }
    } else {
      // No query: the guides, in their groups.
      let group = '';
      for (const entry of entries) {
        if (entry.heading) {
          continue;
        }
        const name = getGuideGroup(readSlug(entry));
        if (name !== group) {
          group = name;
          addGroup(name);
        }
        addRow(entry, '');
      }
    }

    // The first result is selected; it appears there without sliding.
    list.removeAttribute('data-ready');
    select(rows[0], false);
  }

  function go(row: HTMLLIElement | undefined): void {
    if (row?.dataset.href) {
      dialog.close();
      window.location.assign(row.dataset.href);
    }
  }

  input.addEventListener('input', render);
  input.addEventListener('keydown', (event) => {
    const current = rows.findIndex((row) => row.getAttribute('aria-selected') === 'true');
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (rows.length > 0) {
        const step = event.key === 'ArrowDown' ? 1 : -1;
        select(rows[(current + step + rows.length) % rows.length], true);
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      go(rows[current]);
    }
  });
  list.addEventListener('pointermove', (event) => {
    const row = event.target instanceof Element ? event.target.closest('.result') : null;
    if (row instanceof HTMLLIElement && row.getAttribute('aria-selected') !== 'true') {
      select(row, false);
    }
  });
  list.addEventListener('click', (event) => {
    const row = event.target instanceof Element ? event.target.closest('.result') : null;
    if (row instanceof HTMLLIElement) {
      go(row);
    }
  });
  // A click on the scrim lands on the dialog itself and closes it.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  return {
    open(): void {
      // The entry script may have opened the dialog already, so keys typed
      // while this module loaded stay in the field.
      if (!dialog.open) {
        dialog.showModal();
        input.select();
      }
      loadIndex().then(
        (loaded) => {
          entries = loaded;
          render();
        },
        () => {
          list.textContent = '';
          const failed = document.createElement('li');
          failed.className = 'empty';
          failed.setAttribute('role', 'presentation');
          failed.textContent = 'Search could not load. Close and open it to try again.';
          list.append(failed);
        },
      );
    },
  };
}
