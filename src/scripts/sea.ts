/** The drawing of the two icebergs and of the running total, as SVG text: the server prints the first picture, the page replaces it. Words come from src/data/tools/erp-cost.ts only. */
import type { ErpCostCopy } from '../data/tools/erp-cost';
import { berg, type Scene } from './berg';
import { after, crossing, hidden, months, ticks, type Cost, type Item, type Quote } from './erp-cost';
import { whole } from './subscription';

export interface Ice { tip: number; layers: number[]; ghost: boolean[] }
/** What one iceberg should look like. An item the quote leaves out borrows the other quote's amount and is drawn as a question. */
export function ice(q: Quote, mine: Cost, other: Cost): Ice {
  const ghost = hidden.map((k) => q[k] === null && other.per[k] > 0);
  return { tip: mine.per.licence, layers: hidden.map((k, i) => (ghost[i] ? other.per[k] : mine.per[k])), ghost };
}
export const pairs = (two: readonly Ice[]) => two.map((i) => [i.tip, i.layers.reduce((s, v) => s + v, 0)] as const);

const PERIOD = 96;
const wave = (width: number, lift: number) => {
  let d = `M${-PERIOD} ${lift}`;
  for (let x = -PERIOD; x < width + PERIOD; x += PERIOD) d += `q${PERIOD / 4} -5 ${PERIOD / 2} 0t${PERIOD / 2} 0`;
  return d;
};
/** The moving water. Its level is set on the group around it, so the movement is never restarted. */
export const waves = (width: number) => ({
  back: `<path class="sea__wave sea__wave--back" d="${wave(width, -1)}V12H${-PERIOD}Z"/>`,
  front: `<path class="sea__wave sea__wave--front" d="${wave(width, 3)}V10H${-PERIOD}Z"/>`,
});
export function sea(s: Scene, rtl: boolean, x: ErpCostCopy) {
  const { width: W, height: H, water } = s;
  const start = rtl ? W - 16 : 16;
  const end = rtl ? 16 : W - 16;
  const side = Math.sqrt(s.unit * s.scale);
  const phone = W < 560;
  const ray = (at: number, w: number, lean: number) => `<path class="sea__ray" d="M${at} ${water}l${w} 0l${lean} ${H - water}l${-w * 2.2} 0Z"/>`;
  return {
    back: `<rect class="sea__sky" width="${W}" height="${H}"/><rect class="sea__water" y="${water}" width="${W}" height="${Math.max(H - water, 0)}"/>${ray(W * 0.12, W * 0.06, W * 0.12)}${ray(W * 0.46, W * 0.05, W * 0.06)}${ray(W * 0.84, W * 0.05, W * 0.04)}`,
    level: `translate(0 ${water})`,
    words: `${phone ? '' : `<text class="sea__above" x="${W / 2}" y="28">${x.above}</text>`}<text class="sea__below" x="${phone ? start : W / 2}" y="${H - 14}"${phone ? ' style="text-anchor:start"' : ''}>${x.below}</text>${s.unit ? `<g transform="translate(${end} ${H - 12})"><rect class="sea__unit" x="${rtl ? 0 : -side}" y="${-side}" width="${side}" height="${side}"/><text class="sea__key" x="${(side + 8) * (rtl ? 1 : -1)}" y="-2">${x.key.replace('{n}', whole(s.unit))}</text></g>` : ''}`,
    boat: `translate(${W / 2} ${water + 2})`,
  };
}

export interface Look { scale: number; at: number; water: number; id: string; name: string; total: string; flip: boolean; hot: Item | null; phone: boolean; items: ErpCostCopy['items']; empty: number }
export function iceberg(v: Ice, o: Look): string {
  const all = v.tip + v.layers.reduce((s, n) => s + n, 0);
  const none = all * o.scale < 30;
  const b = none ? berg(o.empty * 0.14, hidden.map(() => o.empty / 8), o.flip) : berg(v.tip * o.scale, v.layers.map((n) => n * o.scale), o.flip);
  const shade = (f: { d: string; dark: number }) => `<path class="berg__facet" d="${f.d}" fill="${f.dark < 0 ? '#fff' : '#042726'}" fill-opacity="${Math.abs(f.dark)}"/>`;
  const fits = (s: string, w: number) => s.length * (o.phone ? 6.2 : 7.1) < w - 10;
  const name = `<text class="berg__name" y="${-b.height - (o.phone ? 24 : 32)}">${o.name}</text><text class="berg__total" y="${-b.height - 9}">${o.total}</text>`;
  if (none) return `<g transform="translate(${o.at} ${o.water})"><path class="berg__none" d="${b.deep}"/><path class="berg__none" d="${b.tip}"/>${name}</g>`;
  const label = hidden.map((k, i) => {
    const l = b.layers[i]!;
    const amount = v.layers[i]!;
    // Clear of the waves at the top of the first layer, and of the jagged line under each.
    const from = i ? 3 : 10;
    const room = l.height - from - 3;
    if (!l.d || room < (v.ghost[i] ? 6 : o.phone ? 11 : 13)) return '';
    const long = v.ghost[i] ? `${o.items[k]} ؟` : `${o.items[k]} ${whole(amount)}`;
    const text = l.height < 14 ? '؟' : fits(long, l.width) ? long : fits(o.items[k], l.width) ? o.items[k] : '';
    return text && `<text class="berg__label${v.ghost[i] ? ' is-ghost' : ''}" y="${l.y + (i ? 0 : 3.5) + 4}">${text}</text>`;
  }).join('');
  const state = (k: Item) => (o.hot === k ? ' is-hot' : o.hot ? ' is-dim' : '');
  return `<g transform="translate(${o.at} ${o.water})"><clipPath id="berg-${o.id}"><path d="${b.deep}"/></clipPath><g clip-path="url(#berg-${o.id})">${hidden.map((k, i) => (b.layers[i]!.d ? `<path class="berg__layer${v.ghost[i] ? ' is-ghost' : ''}${state(k)}" data-item="${k}" style="--l:${i}" d="${b.layers[i]!.d}"/>` : '')).join('')}<g pointer-events="none">${b.facets.map(shade).join('')}</g></g><path class="berg__edge" d="${b.deep}"/>${v.tip * o.scale > 1 ? `<path class="berg__tip${state('licence')}" data-item="licence" d="${b.tip}"/><g pointer-events="none">${b.tipFacets.map(shade).join('')}</g><path class="berg__ridge" d="${b.tip}"/>` : ''}${label}${name}</g>`;
}

export interface Plot { left: number; right: number; top: number; bottom: number; x: (m: number) => number; y: (n: number) => number }
export function plot(two: readonly [Cost, Cost], W: number, H: number): Plot & { marks: number[] } {
  const marks = ticks(Math.max(...two.map((c) => c.total)));
  const left = 58;
  const right = W - (W < 560 ? 76 : 104);
  const top = 30;
  const bottom = H - 30;
  return { left, right, top, bottom, marks, x: (m) => left + ((right - left) * m) / months, y: (n) => bottom - ((bottom - top) * n) / marks.at(-1)! };
}
export function paid(two: readonly [Cost, Cost], W: number, H: number, x: ErpCostCopy): string {
  const p = plot(two, W, H);
  const line = (c: Cost) => `M${p.x(0)} ${p.y(c.once)}L${p.x(months)} ${p.y(c.total)}`;
  const ends = two.map((c) => p.y(c.total));
  const gap = 38;
  if (Math.abs(ends[0]! - ends[1]!) < gap) {
    const mid = (ends[0]! + ends[1]!) / 2;
    const up = two[0].total >= two[1].total ? 0 : 1;
    ends[up] = mid - gap / 2;
    ends[1 - up] = mid + gap / 2;
  }
  const at = crossing(...two);
  const cross = at === null ? '' : (() => {
    const cx = p.x(at);
    const text = Math.min(Math.max(cx, p.left + 78), p.right - 60);
    return `<path class="paid__turn" d="M${cx} ${p.top - 8}V${p.bottom}"/><circle class="paid__point" cx="${cx}" cy="${p.y(after(two[0], at))}" r="6"/><text class="paid__note" x="${text}" y="${p.top - 14}">${x.turning.replace('{n}', String(Math.ceil(at)))}</text>`;
  })();
  return `${p.marks.map((n) => `<path class="paid__grid${n ? '' : ' is-base'}" d="M${p.left} ${p.y(n)}H${p.right}"/><text class="paid__tick" x="${p.left - 8}" y="${p.y(n) + 4}" text-anchor="end">${whole(n)}</text>`).join('')}${[12, 24, 36].map((m) => `<path class="paid__grid" d="M${p.x(m)} ${p.bottom}v5"/><text class="paid__tick" x="${p.x(m - 6)}" y="${p.bottom + 20}" text-anchor="middle">${x.yearN.replace('{n}', String(m / 12))}</text>`).join('')}${cross}${two.map((c, i) => `<path class="paid__line paid__line--${i ? 'b' : 'a'}" d="${line(c)}"/>`).join('')}${two.map((c, i) => `<g transform="translate(${p.right + 10} ${ends[i]! - 2})"><circle class="paid__dot paid__dot--${i ? 'b' : 'a'}" cx="-10" cy="${p.y(c.total) - ends[i]! + 2}" r="4.5"/><text class="paid__end">${x.quotes[i]}</text><text class="paid__sum" y="17">${whole(c.total)}</text></g>`).join('')}`;
}
