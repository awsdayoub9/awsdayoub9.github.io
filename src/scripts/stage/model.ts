/**
 * The sample building, as boxes. Metres; x runs along the front, y to the back, z up.
 * Each box belongs to one part of the bill of quantities and appears inside its own window (a to b) of that part's progress,
 * so a part at 40 % shows the first 40 % of its work in the order a site would do it.
 */
export const PARTS = ['foundations', 'frame', 'walls', 'mep', 'facade', 'finishes'] as const;
export type Part = (typeof PARTS)[number];

export type Tone = 'footing' | 'slab' | 'concrete' | 'block' | 'duct' | 'pipe' | 'glass' | 'metal' | 'finish' | 'leaf' | 'trunk' | 'lamp' | 'paving' | 'crane' | 'load' | 'accent';
/** How a box comes in: it rises, runs along x or y, is lowered by the crane, or opens from its middle. */
export type Entry = 'up' | 'x' | 'y' | 'lower' | 'pop';
export interface Box {
  part: number; x: number; y: number; z: number; w: number; d: number; h: number;
  tone: Tone; a: number; b: number; entry: Entry;
}

export const SIZE = { w: 20, d: 12, floors: 5, floor: 3.4, base: 1.1 };
const { w: W, d: D, floors: F, floor: H, base: G } = SIZE;
export const ROOF = G + F * H;
export const CENTRE = [W / 2, D / 2] as const;

const columnsX = [0, 5, 10, 15, 20];
const columnsY = [0, 6, 12];

export function buildModel(): Box[] {
  const out: Box[] = [];
  const add = (part: number, tone: Tone, x: number, y: number, z: number, w: number, d: number, h: number, a: number, b: number, entry: Entry = 'up') =>
    out.push({ part, tone, x, y, z, w, d, h, a, b: Math.max(b, a + 0.02), entry });
  /** Spreads n items over a window; each overlaps the next, so the work flows instead of ticking. */
  const slot = (from: number, to: number, i: number, n: number, overlap = 2.5): [number, number] => {
    const step = (to - from) / (n + overlap);
    return [from + i * step, from + (i + 1 + overlap) * step];
  };

  // 0 foundations: fifteen pads, tie beams, the raft
  let i = 0;
  for (const y of columnsY) for (const x of columnsX) add(0, 'footing', x - 1.1, y - 1.1, 0, 2.2, 2.2, 0.55, ...slot(0, 0.5, i++, 15));
  columnsY.forEach((y, k) => add(0, 'footing', 0, y - 0.3, 0.1, W, 0.6, 0.5, ...slot(0.45, 0.68, k, 3), 'x'));
  columnsX.forEach((x, k) => add(0, 'footing', x - 0.3, 0, 0.1, 0.6, D, 0.5, ...slot(0.5, 0.74, k, 5), 'y'));
  for (let k = 0; k < 4; k++) add(0, 'slab', -0.9 + k * 5.45, -0.9, 0.6, 5.45, D + 1.8, 0.5, ...slot(0.68, 1, k, 4, 1), 'y');

  // 1 frame: per floor, columns, lift core, slab
  for (let f = 0; f < F; f++) {
    const z = G + f * H;
    const from = f / F;
    const to = (f + 1) / F;
    const mid = from + (to - from) * 0.55;
    let n = 0;
    for (const y of columnsY) for (const x of columnsX) add(1, 'concrete', x - 0.28, y - 0.28, z, 0.56, 0.56, H - 0.4, ...slot(from, mid, n++, 15, 5));
    add(1, 'concrete', 11.6, 7.4, z, 3.2, 3.4, H, from, mid);
    for (let k = 0; k < 4; k++) add(1, 'slab', -0.5 + k * 5.25, -0.5, z + H - 0.4, 5.25, D + 1, 0.4, ...slot(mid, to, k, 4, 1.5), 'lower');
  }

  // 2 blockwork: back and left walls with openings, sills on the glazed sides, partitions inside
  for (let f = 0; f < F; f++) {
    const z = G + f * H;
    const clear = H - 0.4;
    const from = f / F;
    const to = (f + 1) / F;
    const bays: [number, number, number, number, boolean][] = [];
    for (let k = 0; k < 4; k++) bays.push([columnsX[k]! + 0.28, D - 0.15, 4.44, 0, true]);
    for (let k = 0; k < 2; k++) bays.push([-0.15, columnsY[k]! + 0.28, 5.44, 1, true]);
    for (let k = 0; k < 2; k++) bays.push([W - 0.15, columnsY[k]! + 0.28, 5.44, 1, false]);
    for (let k = 0; k < 4; k++) if (f > 0 || k !== 1) bays.push([columnsX[k]! + 0.28, -0.15, 4.44, 0, false]);
    bays.forEach(([x, y, len, along, full], k) => {
      const [a, b] = slot(from, to, k, bays.length, 3);
      const piece = (at: number, l: number, up: number, h: number, s: number, e: number) =>
        along ? add(2, 'block', x, y + at, z + up, 0.3, l, h, a + (b - a) * s, a + (b - a) * e) : add(2, 'block', x + at, y, z + up, l, 0.3, h, a + (b - a) * s, a + (b - a) * e);
      piece(0, len, 0, full ? 1 : 0.55, 0, 0.45);
      if (full) {
        piece(0, 1, 1, 1.45, 0.4, 0.8);
        piece(len - 1, 1, 1, 1.45, 0.4, 0.8);
        piece(0, len, 2.45, clear - 2.45, 0.75, 1);
      }
    });
    add(2, 'block', 5, 6.4, z, 0.2, 5.3, clear, from + 0.06, to, 'up');
    add(2, 'block', 5.2, 6.3, z, 6.2, 0.2, clear, from + 0.08, to, 'up');
  }

  // 3 services: risers, ducts and trays under each slab, plant on the roof
  for (let k = 0; k < 3; k++) add(3, k === 1 ? 'pipe' : 'duct', 10.4 + k * 0.35, 7.5 + k * 0.5, G, 0.28, 0.28, F * H + 0.6, 0, 0.34);
  for (let f = 0; f < F; f++) {
    const z = G + f * H + 2.15;
    const [a, b] = slot(0.16, 0.8, f, F, 1);
    add(3, 'duct', 1, 2.5, z, 18, 0.85, 0.5, a, b, 'x');
    add(3, 'pipe', 1, 4.4, z + 0.25, 18, 0.2, 0.2, a + 0.04, b, 'x');
    add(3, 'pipe', 1, 4.9, z + 0.25, 18, 0.2, 0.2, a + 0.06, b, 'x');
    for (let k = 0; k < 4; k++) add(3, 'duct', 2.2 + k * 5, 0.6, z + 0.05, 0.5, 1.9, 0.36, a + 0.08, b + 0.04, 'y');
  }
  for (let k = 0; k < 2; k++) {
    add(3, 'metal', 2 + k * 4.2, 6.8, ROOF, 3.2, 2.6, 1.5, 0.76 + k * 0.06, 0.92 + k * 0.05, 'lower');
    for (let n = 0; n < 2; n++) add(3, 'duct', 2.3 + k * 4.2 + n * 1.45, 7.4, ROOF + 1.5, 1.1, 1.3, 0.22, 0.88 + k * 0.05, 0.98, 'pop');
  }
  add(3, 'duct', 3, 4.6, ROOF + 0.1, 8.6, 0.7, 0.55, 0.84, 1, 'x');
  add(3, 'metal', 16.4, 8.2, ROOF, 2, 2, 2.1, 0.8, 0.96, 'lower');

  // 4 façade: glazing on the front and right, windows in the block walls, fins
  const panes: [number, number, number, number, number][] = [];
  for (let f = 0; f < F; f++) {
    const z = G + f * H;
    for (let k = 0; k < 8; k++) if (f > 0 || (k !== 2 && k !== 3)) panes.push([0.08 + k * 2.5, -0.6, z + 0.5, 2.34, 0.08]);
    for (let k = 0; k < 4; k++) panes.push([W + 0.52, 0.1 + k * 3, z + 0.5, 0.08, 2.8]);
    for (let k = 0; k < 4; k++) panes.push([columnsX[k]! + 1.28, D + 0.02, z + 1, 2.44, 0.08]);
    for (let k = 0; k < 2; k++) panes.push([-0.06, columnsY[k]! + 1.28, z + 1, 0.08, 3.44]);
  }
  panes.forEach(([x, y, z, w, d], k) => {
    const opening = y > D || x < 0;
    add(4, 'glass', x, y, z, w, d, opening ? 1.45 : H - 0.62, ...slot(0.1, 1, k, panes.length, 6), 'lower');
  });
  for (let k = 0; k <= 8; k++) add(4, 'metal', k * 2.5 - 0.06, -0.95, G + 0.2, 0.12, 0.42, F * H, ...slot(0, 0.5, k, 9, 4));
  for (let k = 1; k <= 4; k++) add(4, 'metal', W + 0.5, k * 3 - 0.06, G + 0.2, 0.42, 0.12, F * H, ...slot(0.1, 0.6, k, 5, 4));

  // 5 finishes: parapet, ceilings with lamps, entrance, paving, planting
  add(5, 'finish', -0.5, -0.5, ROOF, W + 1, 0.3, 0.9, 0.02, 0.2, 'x');
  add(5, 'finish', -0.5, D + 0.2, ROOF, W + 1, 0.3, 0.9, 0.04, 0.22, 'x');
  add(5, 'finish', -0.5, -0.2, ROOF, 0.3, D + 0.4, 0.9, 0.06, 0.24, 'y');
  add(5, 'finish', W + 0.2, -0.2, ROOF, 0.3, D + 0.4, 0.9, 0.08, 0.26, 'y');
  for (let f = 0; f < F; f++) for (let k = 0; k < 4; k++) add(5, 'lamp', 1.3 + k * 5, 0.9, G + f * H + 2.78, 2.4, 1.1, 0.12, ...slot(0.2, 0.72, f * 4 + k, 20, 2), 'pop');
  add(5, 'accent', 4.6, -3.1, G + 2.7, 5.8, 2.7, 0.3, 0.3, 0.46, 'y');
  add(5, 'paving', -2.2, -2.2, 0, W + 4.4, D + 4.4, 0.62, 0.3, 0.44, 'pop');
  for (const x of [4.9, 9.9]) add(5, 'metal', x, -2.9, 0.2, 0.2, 0.2, G + 2.5, 0.26, 0.38);
  add(5, 'paving', 4.3, -3.6, 0, 6.4, 2.7, 0.75, 0.36, 0.5, 'y');
  add(5, 'paving', 4.3, -4.4, 0, 6.4, 0.8, 0.38, 0.4, 0.52, 'y');
  for (let k = 0; k < 6; k++) add(5, 'paving', -3 + k * 4.5, -9, 0, 4.3, 4.2, 0.12, ...slot(0.44, 0.74, k, 6, 2), 'x');
  const trees: [number, number, number][] = [[-2, -6.6, 1], [2.1, -7.6, 0.82], [14.6, -6.8, 1.08], [19.2, -7.4, 0.9], [23.6, -3.6, 1], [24.4, 2.4, 0.84], [23.8, 8.2, 1.05]];
  trees.forEach(([x, y, s], k) => {
    const [a, b] = slot(0.62, 1, k, trees.length, 2);
    add(5, 'trunk', x - 0.14, y - 0.14, 0, 0.28, 0.28, 1.5 * s, a, b);
    add(5, 'leaf', x - 1.1 * s, y - 1.1 * s, 1.3 * s, 2.2 * s, 2.2 * s, 1.2 * s, a + 0.02, b, 'pop');
    add(5, 'leaf', x - 0.8 * s, y - 0.8 * s, 2.5 * s, 1.6 * s, 1.6 * s, 1 * s, a + 0.03, b, 'pop');
    add(5, 'leaf', x - 0.45 * s, y - 0.45 * s, 3.5 * s, 0.9 * s, 0.9 * s, 0.7 * s, a + 0.04, b, 'pop');
  });
  return out;
}

/** The tower crane. Everything above the mast turns with the jib (`turns`). */
export const MAST = { x: -5.6, y: 9.4, h: ROOF + 6.5 };
export interface CraneBox { x: number; y: number; z: number; w: number; d: number; h: number; turns: boolean; tone: Tone }
export function buildCrane(): CraneBox[] {
  const out: CraneBox[] = [];
  const { x, y, h } = MAST;
  const r = 0.62;
  const t = 0.13;
  const leg = (dx: number, dy: number) => out.push({ x: x + dx - t / 2, y: y + dy - t / 2, z: 0.5, w: t, d: t, h: h - 0.5, turns: false, tone: 'crane' });
  for (const dx of [-r, r]) for (const dy of [-r, r]) leg(dx, dy);
  out.push({ x: x - 1.5, y: y - 1.5, z: 0, w: 3, d: 3, h: 0.5, turns: false, tone: 'footing' });
  for (let z = 1.7; z < h; z += 1.55) {
    for (const s of [-r, r]) {
      out.push({ x: x - r, y: y + s - 0.045, z, w: 2 * r, d: 0.09, h: 0.09, turns: false, tone: 'crane' });
      out.push({ x: x + s - 0.045, y: y - r, z, w: 0.09, d: 2 * r, h: 0.09, turns: false, tone: 'crane' });
    }
  }
  const jib = 21;
  for (const dy of [-0.5, 0.5]) out.push({ x: x - 7, y: y + dy - 0.06, z: h, w: jib + 7, d: 0.12, h: 0.12, turns: true, tone: 'crane' });
  out.push({ x: x - 0.5, y: y - 0.06, z: h + 1, w: jib - 1.5, d: 0.12, h: 0.12, turns: true, tone: 'crane' });
  for (let k = 0; k < jib; k += 1.5) {
    out.push({ x: x + k, y: y - 0.5, z: h, w: 0.08, d: 1, h: 0.08, turns: true, tone: 'crane' });
    out.push({ x: x + k, y: y - 0.04, z: h, w: 0.08, d: 0.08, h: 1, turns: true, tone: 'crane' });
  }
  out.push({ x: x - 0.7, y: y - 0.7, z: h - 0.3, w: 1.4, d: 1.4, h: 0.4, turns: true, tone: 'metal' });
  out.push({ x: x - 0.12, y: y - 0.12, z: h, w: 0.24, d: 0.24, h: 3.2, turns: true, tone: 'crane' });
  out.push({ x: x - 7, y: y - 0.8, z: h - 1.3, w: 2.2, d: 1.6, h: 1.5, turns: true, tone: 'footing' });
  out.push({ x: x + 0.7, y: y - 1.4, z: h - 1.2, w: 1.1, d: 0.9, h: 1.2, turns: true, tone: 'finish' });
  return out;
}
