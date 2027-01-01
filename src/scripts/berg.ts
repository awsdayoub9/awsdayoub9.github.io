/**
 * An iceberg whose areas are amounts: the part above the water, and one layer per item below it.
 * Pure geometry, in pixels around the middle of the waterline, so the server and the page draw the same picture.
 */
type Edge = readonly [t: number, left: number, right: number];
const TIP: readonly Edge[] = [[0, 1, 1], [0.2, 0.84, 0.94], [0.42, 0.66, 0.7], [0.6, 0.52, 0.38], [0.84, 0.24, 0.27], [1, 0.1, -0.02]];
const DEEP: readonly Edge[] = [[0, 1, 1], [0.1, 1.17, 1.1], [0.26, 1.3, 1.22], [0.45, 1.14, 1.27], [0.62, 1.02, 0.94], [0.8, 0.64, 0.74], [0.92, 0.44, 0.3], [1, 0.08, 0.06]];
const mean = (p: readonly Edge[]) => p.slice(1).reduce((s, [t, l, r], i) => s + ((t - p[i]![0]) * (l + r + p[i]![1] + p[i]![2])) / 4, 0);
const TIP_MEAN = mean(TIP);
const DEEP_MEAN = mean(DEEP);
const RIDGE = [0.12, -0.16, 0.1, -0.08, 0.2, -0.06, 0.1, 0];
const WAVE = [0, 0.7, -0.5, 0.4, -0.8, 0.5, -0.2, 0.6, 0];
/** Width at the waterline against the square root of the whole area, and the widest half against that width. */
const SLIM = 0.74;
const MAX_HALF = 0.65;

const n = (v: number) => v.toFixed(1);
const path = (p: readonly (readonly [number, number])[]) => `M${p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`;

export interface Layer { d: string; y: number; height: number; width: number }
export interface Berg { base: number; height: number; depth: number; tip: string; deep: string; layers: Layer[]; facets: { d: string; dark: number }[]; tipFacets: { d: string; dark: number }[] }

/** `above` and `below` are areas in square pixels; `flip` mirrors the silhouette so that two icebergs do not look copied. */
export function berg(above: number, below: number[], flip = false): Berg {
  const deepArea = below.reduce((s, v) => s + v, 0);
  const all = above + deepArea;
  const base = Math.max(Math.sqrt(all) * SLIM, 1);
  const height = above / (base * TIP_MEAN);
  const depth = deepArea / (base * DEEP_MEAN);
  const side = flip ? -1 : 1;
  const half = base / 2;
  const at = (e: Edge, y: number) => [[-e[1] * half * side, y * e[0]], [e[2] * half * side, y * e[0]]] as const;
  const outline = (p: readonly Edge[], y: number) => path([...p.map((e) => at(e, y)[0]), ...[...p].reverse().map((e) => at(e, y)[1])]);
  const shade = (p: readonly Edge[], y: number) => p.slice(1).flatMap((e, i) => {
    const o = p[i]!;
    const mid = (k: number, q: Edge) => [(q[2] - q[1]) * half * 0.5 * side + RIDGE[k]! * half * side, y * q[0]] as const;
    const [l0, r0] = at(o, y);
    const [l1, r1] = at(e, y);
    const m0 = mid(i, o);
    const m1 = mid(i + 1, e);
    return [{ d: path([l0, m0, m1, l1]), dark: i % 2 ? 0.05 : -0.16 }, { d: path([m0, r0, r1]), dark: 0.1 }, { d: path([m0, r1, m1]), dark: 0.2 }];
  });

  // where to cut: the depth at which the layers above it have used up their share of the area
  const share = (t: number) => {
    let s = 0;
    for (let i = 1; i < DEEP.length; i++) {
      const [t0, l0, r0] = DEEP[i - 1]!;
      const [t1, l1, r1] = DEEP[i]!;
      const f = Math.min(1, Math.max(0, (t - t0) / (t1 - t0)));
      const w0 = l0 + r0;
      s += ((t1 - t0) * f * (w0 + (w0 + (l1 + r1 - w0) * f))) / 4;
    }
    return s / DEEP_MEAN;
  };
  const wide = (t: number) => {
    const i = Math.max(1, DEEP.findIndex((e) => e[0] >= t));
    const [t0, l0, r0] = DEEP[i - 1]!;
    const [t1, l1, r1] = DEEP[i]!;
    const f = (t - t0) / (t1 - t0);
    return (l0 + r0 + (l1 + r1 - l0 - r0) * f) * half;
  };
  const cut = (area: number) => {
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (share(m) * deepArea < area) lo = m; else hi = m; }
    return (lo + hi) / 2;
  };
  const line = (t: number) => WAVE.map((v, i) => [(-0.75 + (i * 1.5) / 8) * base, t <= 0 ? 0 : t >= 1 ? depth + 4 : t * depth + v * Math.min(5, depth * 0.03)] as const);
  let sum = 0;
  let from = 0;
  const layers = below.map((a, i) => {
    sum += a;
    const to = i === below.length - 1 || deepArea === 0 ? 1 : cut(sum);
    const layer = { d: a > 0 ? path([...line(from), ...[...line(to)].reverse()]) : '', y: ((from + to) / 2) * depth, height: (to - from) * depth, width: Math.min(wide(from), wide(Math.min(to, 0.999))) };
    from = to;
    return layer;
  });
  return { base, height, depth, tip: outline(TIP, -height), deep: outline(DEEP, depth), layers, facets: shade(DEEP, depth), tipFacets: shade(TIP, -height) };
}

export interface Scene { width: number; height: number; water: number; scale: number; x: [number, number]; unit: number }
/** Where the water lies and how many square pixels one riyal takes, so that both icebergs fit whatever their shape. The scale moves in steps, so growth stays visible. */
export function scene(width: number, height: number, pairs: readonly (readonly [above: number, below: number])[]): Scene {
  const phone = width < 560;
  const head = phone ? 58 : 76;
  const foot = phone ? 30 : 26;
  const x: [number, number] = phone ? [width * 0.25, width * 0.75] : [width * 0.26, width * 0.74];
  const room = Math.min(x[0] - 8, (x[1] - x[0]) / 2 - (phone ? 14 : 26));
  let scale = Infinity;
  let up = 0;
  let down = 1;
  for (const [above, below] of pairs) {
    if (above + below <= 0) continue;
    const base = Math.sqrt(above + below) * SLIM;
    // the tallest tip and the deepest foot may belong to different icebergs
    up = Math.max(up, above / (base * TIP_MEAN));
    down = Math.max(down, below / (base * DEEP_MEAN));
    scale = Math.min(scale, (room / (base * MAX_HALF)) ** 2);
  }
  scale = Math.min(scale, ((height - head - foot) / (up + down)) ** 2, ((height * 0.73 - foot) / down) ** 2);
  // nothing to draw yet: an ordinary scale and no key
  const blank = !pairs.some(([a, b]) => a + b > 0);
  if (blank) scale = 0.2;
  scale = 1.16 ** Math.floor(Math.log(scale) / Math.log(1.16));
  const water = Math.max(head + up * Math.sqrt(scale), height * 0.27);
  const unit = blank ? 0 : [1000, 2000, 5000, 10000, 20000, 50000, 100000, 200000, 500000, 1e6, 2e6, 5e6].find((u) => u * scale >= 150) ?? 1e7;
  return { width, height, water, scale, x, unit };
}
