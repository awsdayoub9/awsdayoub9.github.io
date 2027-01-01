/** Puts the live building over the prepared picture, keeps its labels in place, and steps back quietly if WebGL 2 is missing. */
import { createStage, type Stage } from './stage';
import type { Part } from './model';

export interface Mounted { stage: Stage | null; tag(part: Part, text: string | null, tone?: 'over' | 'hold' | 'ok'): void; clearTags(): void }
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function mountStage(box: HTMLElement, options: { crane?: boolean } = {}): Mounted {
  const canvas = box.querySelector('canvas')!;
  const layer = box.querySelector<HTMLElement>('[data-tags]')!;
  const hint = box.querySelector<HTMLElement>('[data-hint]')!;
  const tags = new Map<Part, HTMLElement>();
  canvas.hidden = false;
  const stage = createStage(canvas, {
    still, crane: options.crane,
    onFrame(place) {
      for (const [part, el] of tags) {
        const { x, y } = place(stage!.anchor(part));
        const half = el.offsetWidth / 2 + 6;
        el.style.transform = `translate(${Math.min(box.clientWidth - half, Math.max(half, x)).toFixed(1)}px, ${Math.max(el.offsetHeight + 12, y).toFixed(1)}px) translate(-50%, calc(-100% - 10px))`;
      }
    },
  });
  const poster = () => {
    canvas.hidden = true;
    hint.hidden = true;
    const img = new Image();
    img.className = 'stage__poster';
    img.alt = canvas.getAttribute('aria-label') ?? '';
    img.src = box.dataset.poster!;
    box.prepend(img);
  };
  if (!stage) { poster(); return { stage: null, tag() {}, clearTags() {} }; }
  hint.hidden = false;
  const seen = () => hint.classList.add('is-seen');
  canvas.addEventListener('pointerdown', seen, { once: true });
  canvas.addEventListener('keydown', seen, { once: true });
  canvas.addEventListener('stage-lost', poster, { once: true });
  return {
    stage,
    tag(part, text, tone = 'ok') {
      tags.get(part)?.remove();
      tags.delete(part);
      if (text) {
        const el = document.createElement('span');
        el.className = `stage__tag stage__tag--${tone}`;
        el.innerHTML = '<b></b>';
        el.firstElementChild!.textContent = text;
        layer.append(el);
        tags.set(part, el);
      }
      stage.redraw();
    },
    clearTags() { for (const el of tags.values()) el.remove(); tags.clear(); },
  };
}
