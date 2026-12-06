import type { JSX } from '@solidjs/web';
import { For, createSignal, onSettled } from 'solid-js';
import { css } from 'solid-styled';
import Ribbons from './Ribbons';

interface Control {
  name: string;
  unit: string;
  min: number;
  max: number;
  get(): number;
  set(value: number): void;
}

const HUE = 300;
const MAX_LEAN = 22;

/** Finds the scope id solid-styled put on an element, such as `c-1a2b3c-0`. */
function findScope(element: Element): string | undefined {
  for (const attribute of element.getAttributeNames()) {
    if (attribute.startsWith('s:')) {
      return attribute.slice(2);
    }
  }
  return undefined;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function prefersReducedMotion(): boolean {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * The hero demo. Hovering leans the S, dragging tilts it and pulls the
 * ribbons apart, and the sliders set the same values. Each value is an
 * interpolation in `Ribbons`, so every change is one write to the element's
 * `style` attribute. The counters watch the DOM: the sheet in `<head>` is
 * never written again.
 */
export default function Playground(): JSX.Element {
  const [hue, setHue] = createSignal(HUE);
  const [tilt, setTilt] = createSignal(0);
  const [gap, setGap] = createSignal(0);
  const [leanX, setLeanX] = createSignal(0);
  const [leanY, setLeanY] = createSignal(0);
  const [dragging, setDragging] = createSignal(false);
  const [inline, setInline] = createSignal('');
  const [writes, setWrites] = createSignal(0);
  const [rewrites, setRewrites] = createSignal(0);
  let stage: HTMLDivElement | undefined;
  let drag: { x: number; y: number; tilt: number; gap: number } | undefined;

  const controls: Control[] = [
    {
      name: 'Hue',
      unit: '',
      min: 0,
      max: 360,
      get: hue,
      set: (value) => {
        setHue(value);
      },
    },
    {
      name: 'Tilt',
      unit: 'deg',
      min: -30,
      max: 30,
      get: tilt,
      set: (value) => {
        setTilt(value);
      },
    },
    {
      name: 'Gap',
      unit: 'px',
      min: 0,
      max: 40,
      get: gap,
      set: (value) => {
        setGap(value);
      },
    },
  ];

  function lean(event: PointerEvent): void {
    if (!stage || prefersReducedMotion()) {
      return;
    }
    const box = stage.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 2 - 1;
    const y = ((event.clientY - box.top) / box.height) * 2 - 1;
    setLeanX(Math.round(clamp(x, -1, 1) * MAX_LEAN));
    setLeanY(Math.round(clamp(-y, -1, 1) * MAX_LEAN));
  }

  function onPointerDown(event: PointerEvent): void {
    if (event.button !== 0) {
      return;
    }
    stage?.setPointerCapture(event.pointerId);
    drag = { x: event.clientX, y: event.clientY, tilt: tilt(), gap: gap() };
    setDragging(true);
  }

  function onPointerMove(event: PointerEvent): void {
    // Sideways tilts the S, downward pulls the ribbons apart.
    if (drag) {
      setTilt(Math.round(clamp(drag.tilt + (event.clientX - drag.x) * 0.2, -30, 30)));
      setGap(Math.round(clamp(drag.gap + (event.clientY - drag.y) * 0.2, 0, 40)));
    }
    lean(event);
  }

  function onPointerUp(): void {
    drag = undefined;
    setDragging(false);
  }

  function onPointerLeave(): void {
    if (!drag) {
      setLeanX(0);
      setLeanY(0);
    }
  }

  function reset(): void {
    setHue(HUE);
    setTilt(0);
    setGap(0);
    setLeanX(0);
    setLeanY(0);
  }

  onSettled(() => {
    const target = stage?.firstElementChild;
    if (!target) {
      return undefined;
    }
    setInline(target.getAttribute('style') ?? '');

    // Every value change is one write to the element's style attribute.
    const styleObserver = new MutationObserver(() => {
      setWrites((count) => count + 1);
      setInline(target.getAttribute('style') ?? '');
    });
    styleObserver.observe(target, { attributes: true, attributeFilter: ['style'] });

    // The sheet itself: any change to its text would count as a rewrite.
    const scope = findScope(target);
    const sheetObserver = new MutationObserver(() => {
      setRewrites((count) => count + 1);
    });
    for (const sheet of document.head.querySelectorAll('style')) {
      if (scope && sheet.getAttribute('s:id')?.startsWith(scope)) {
        sheetObserver.observe(sheet, { childList: true, characterData: true, subtree: true });
      }
    }

    return () => {
      styleObserver.disconnect();
      sheetObserver.disconnect();
    };
  });

  css`
    .playground {
      display: grid;
      gap: 16px;
      min-width: 0;
    }
    .stage {
      display: grid;
      place-items: center;
      aspect-ratio: 1;
      width: min(100%, 22rem);
      justify-self: center;
      padding: 12%;
      cursor: grab;
      /* A vertical swipe still scrolls the page on touch; the Gap slider
         covers that axis there. */
      touch-action: pan-y;
      user-select: none;
    }
    .stage[data-dragging] {
      cursor: grabbing;
    }
    .stage > :global(*) {
      width: 100%;
    }
    .hint {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      justify-self: center;
      margin: -8px 0 0;
      color: var(--on-ink-muted);
      font: 400 12px var(--font-mono);
    }
    .panel {
      display: grid;
      gap: 4px;
      padding: 8px;
      border-radius: var(--radius-md);
      background: color-mix(in srgb, var(--on-ink) 10%, transparent);
    }
    .controls {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4px 16px;
      padding: 8px 12px 4px;
    }
    label {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 2px;
      color: var(--on-ink-muted);
      font: 400 12px/18px var(--font-mono);
    }
    output {
      color: var(--on-ink);
      font-variant-numeric: tabular-nums;
    }
    input {
      grid-column: 1 / -1;
      width: 100%;
      height: 28px;
      margin: 0;
      background: none;
      cursor: pointer;
      appearance: none;
    }
    input::-webkit-slider-runnable-track {
      height: 4px;
      border-radius: var(--radius-full);
      background: color-mix(in srgb, var(--on-ink) 28%, transparent);
    }
    input::-moz-range-track {
      height: 4px;
      border-radius: var(--radius-full);
      background: color-mix(in srgb, var(--on-ink) 28%, transparent);
    }
    input::-webkit-slider-thumb {
      appearance: none;
      width: 18px;
      height: 18px;
      margin-top: -7px;
      border: 0;
      border-radius: 50%;
      background: var(--accent-fill);
      transition: transform var(--duration-fast) var(--ease);
    }
    input::-moz-range-thumb {
      width: 18px;
      height: 18px;
      border: 0;
      border-radius: 50%;
      background: var(--accent-fill);
    }
    input:active::-webkit-slider-thumb {
      transform: scale(1.25);
    }
    input:focus-visible {
      outline: 3px solid var(--on-ink);
      outline-offset: 2px;
      border-radius: var(--radius-full);
    }
    .inspector {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto auto auto;
      align-items: center;
      gap: 16px;
      padding: 10px 6px 6px 12px;
      font: 400 12px/18px var(--font-mono);
    }
    code {
      min-width: 0;
      padding: 0;
      overflow: hidden;
      background: none;
      font-size: 12px;
      color: var(--on-ink-muted);
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .count {
      display: grid;
      color: var(--on-ink-muted);
      font-size: 11px;
      text-align: end;
    }
    .count b {
      color: var(--on-ink);
      font-size: 18px;
      line-height: 1.2;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }
    .count[data-zero] b {
      color: var(--accent-fill);
    }
    .reset {
      display: grid;
      place-items: center;
      width: 36px;
      height: 36px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: transparent;
      color: var(--on-ink);
      cursor: pointer;
      transition:
        background-color var(--duration-fast),
        transform var(--duration-fast) var(--ease);
    }
    .reset:hover {
      background: color-mix(in srgb, var(--on-ink) 14%, transparent);
    }
    .reset:active {
      transform: scale(0.9) rotate(-45deg);
    }
    .reset:focus-visible {
      outline-color: var(--on-ink);
    }
    @media (pointer: coarse) {
      .reset {
        width: 44px;
        height: 44px;
      }
    }
    @media (max-width: 30rem) {
      .controls {
        grid-template-columns: minmax(0, 1fr);
      }
      .inspector {
        grid-template-columns: repeat(2, auto) 1fr;
      }
      code {
        grid-column: 1 / -1;
      }
    }
  `;

  return (
    <div class="playground">
      <div
        class="stage"
        data-dragging={dragging() ? '' : undefined}
        ref={(element) => {
          stage = element;
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerLeave}
      >
        <Ribbons
          hue={String(hue())}
          tilt={String(tilt())}
          gap={String(gap())}
          leanX={String(leanX())}
          leanY={String(leanY())}
        />
      </div>
      <p class="hint" aria-hidden="true">
        <svg class="icon" viewBox="0 0 24 24">
          <path d="M12 2v20" />
          <path d="m15 19-3 3-3-3" />
          <path d="m19 9 3 3-3 3" />
          <path d="M2 12h20" />
          <path d="m5 9-3 3 3 3" />
          <path d="m9 5 3-3 3 3" />
        </svg>
        Drag the S
      </p>
      <div class="panel">
        <div class="controls">
          <For each={controls}>
            {(control) => (
              <label>
                {control.name}
                <output aria-live="off">
                  {control.get()}
                  {control.unit}
                </output>
                <input
                  type="range"
                  min={control.min}
                  max={control.max}
                  value={control.get()}
                  onInput={(event) => {
                    control.set(event.currentTarget.valueAsNumber);
                  }}
                />
              </label>
            )}
          </For>
        </div>
        <div class="inspector">
          <code title={inline()}>{inline() ? `style="${inline()}"` : 'style="…"'}</code>
          <span class="count">
            style writes
            <b>{writes()}</b>
          </span>
          <span class="count" data-zero={rewrites() === 0 ? '' : undefined}>
            sheet rewrites
            <b>{rewrites()}</b>
          </span>
          <button
            type="button"
            class="reset"
            aria-label="Reset the S"
            title="Reset the S"
            onClick={reset}
          >
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
