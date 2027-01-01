/**
 * The map of a company as threads between its departments. Every answer of the test adds threads; order() pulls them all through one system.
 * Plain canvas: threads are curves whose knots fade as the order grows.
 */
export type Node = 'boss' | 'sales' | 'buy' | 'store' | 'books' | 'branch';
export type Medium = 'excel' | 'chat' | 'paper' | 'call';
type Link = readonly [Node, Node, Medium];
/** Per question, in the order of the test: the first half appears with one point, all of them with two. */
const LINKS: readonly (readonly Link[])[] = [
  [['sales', 'books', 'chat'], ['buy', 'books', 'excel'], ['sales', 'store', 'chat'], ['boss', 'books', 'call']],
  [['branch', 'store', 'chat'], ['branch', 'books', 'paper'], ['branch', 'sales', 'excel'], ['branch', 'boss', 'call']],
  [['sales', 'books', 'paper'], ['sales', 'store', 'paper'], ['sales', 'books', 'excel'], ['store', 'books', 'paper']],
  [['store', 'sales', 'call'], ['store', 'buy', 'chat'], ['branch', 'store', 'call'], ['store', 'books', 'excel']],
  [['books', 'boss', 'excel'], ['books', 'store', 'chat'], ['boss', 'books', 'call'], ['books', 'branch', 'excel']],
  [['buy', 'boss', 'chat'], ['sales', 'boss', 'chat'], ['boss', 'buy', 'call'], ['boss', 'sales', 'call']],
  [['books', 'buy', 'call'], ['books', 'sales', 'call'], ['books', 'boss', 'chat'], ['books', 'branch', 'call']],
  [['buy', 'store', 'excel'], ['sales', 'buy', 'excel'], ['store', 'boss', 'paper'], ['branch', 'buy', 'chat']],
];
const PLACE: Record<Node, readonly [number, number]> = { boss: [0.5, 0.11], sales: [0.16, 0.3], buy: [0.84, 0.3], store: [0.84, 0.72], books: [0.16, 0.72], branch: [0.5, 0.89] };

interface Thread { link: Link; q: number; need: number; shown: number; s: number[]; u: number }
export interface ChaosWords { nodes: Record<Node, string>; media: Record<Medium, string>; hub: string }

export function createChaos(canvas: HTMLCanvasElement, words: ChaosWords, rtl: boolean) {
  const g = canvas.getContext('2d')!;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const threads: Thread[] = LINKS.flatMap((links, q) => links.map((link, i) => ({ link, q, need: i < 2 ? 1 : 2, shown: 0, s: Array.from({ length: 8 }, rnd), u: rnd() })));
  const answers = LINKS.map(() => 0);
  let goal = 0;
  let order = 0;
  let seen = false;
  let frame = 0;
  let last = 0;
  let time = 0;
  let W = 0, H = 0;
  let ink = { text: '', surface: '', border: '', accent: '', on: '', muted: '', excel: '', chat: '', paper: '', call: '' };
  let font = 'sans-serif';
  function colours() {
    const c = getComputedStyle(canvas);
    const v = (n: string) => c.getPropertyValue(n).trim();
    ink = { text: v('--text'), surface: v('--surface'), border: v('--border'), accent: v('--accent'), on: v('--accent-contrast'), muted: v('--muted'), excel: v('--xl'), chat: v('--brass'), paper: v('--border'), call: v('--rust') };
    font = c.fontFamily;
  }
  const at = (n: Node): [number, number] => { const [x, y] = PLACE[n]; return [(rtl ? 1 - x : x) * W, y * H]; };
  const ease = (t: number) => t * t * (3 - 2 * t);
  const mess = () => 0.45 + 0.055 * answers.reduce((s, v) => s + v, 0) * 0.65;

  function point(t: Thread, u: number, o: number, knot: number): [number, number] {
    const [ax, ay] = at(t.link[0]);
    const [bx, by] = at(t.link[1]);
    const s = t.s;
    const env = Math.sin(Math.PI * u);
    const size = Math.min(W, H);
    const dx = bx - ax, dy = by - ay;
    const len = Math.hypot(dx, dy) || 1;
    const bow = (s[0]! - 0.5) * 0.5 * len * env;
    const loops = s[1]! > 0.45 ? 1 + Math.round(s[2]! * 2) : 0;
    const r = (0.03 + 0.09 * s[3]!) * size * knot * env;
    const turn = Math.PI * 2 * loops * u + s[4]! * 6.28 + time * (0.15 + 0.3 * s[5]!);
    const wobble = Math.sin(u * 9 + s[6]! * 6.28 + time * 0.5) * 0.035 * size * knot * env;
    const cx = ax + dx * u - (dy / len) * (bow + wobble) + Math.cos(turn) * r;
    const cy = ay + dy * u + (dx / len) * (bow + wobble) + Math.sin(turn) * r;
    if (o <= 0) return [cx, cy];
    const hx = W / 2, hy = H / 2;
    const [fx, fy, tx, ty, k] = u < 0.5 ? [ax, ay, hx, hy, u * 2] : [hx, hy, bx, by, u * 2 - 1];
    const l = Math.hypot(tx - fx, ty - fy) || 1;
    const lane = (s[7]! - 0.5) * 12 * Math.sin(Math.PI * k);
    return [cx + (fx + (tx - fx) * k - ((ty - fy) / l) * lane - cx) * o, cy + (fy + (ty - fy) * k + ((tx - fx) / l) * lane - cy) * o];
  }
  function box(x: number, y: number, label: string, o: { fill: string; line: string; text: string; size: number; weight?: number; pad?: number; radius?: number; width?: number }) {
    g.font = `${o.weight ?? 600} ${o.size}px ${font}`;
    const w = (o.width ?? 1.5), pw = g.measureText(label).width + (o.pad ?? 12) * 2, ph = o.size * 1.95;
    x = Math.min(Math.max(x, pw / 2 + 4), W - pw / 2 - 4);
    g.beginPath(); g.roundRect(x - pw / 2, y - ph / 2, pw, ph, o.radius ?? 4);
    g.fillStyle = o.fill; g.fill(); g.lineWidth = w; g.strokeStyle = o.line; g.stroke();
    g.fillStyle = o.text; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, x, y + o.size * 0.06);
  }
  function draw() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    g.clearRect(0, 0, W, H);
    g.direction = rtl ? 'rtl' : 'ltr';
    const small = W < 480;
    const o = ease(order);
    const knot = mess() * (1 - o);
    g.lineCap = g.lineJoin = 'round';
    const tags: [number, number, Medium, number][] = [];
    for (const t of threads) {
      if (t.shown < 0.01) continue;
      const upto = ease(t.shown);
      g.beginPath();
      for (let i = 0; i <= 44; i++) { const [x, y] = point(t, (i / 44) * upto, o, knot); if (i) g.lineTo(x, y); else g.moveTo(x, y); }
      g.lineWidth = small ? 1.4 : 1.8;
      if (o < 1) { g.globalAlpha = (1 - o) * 0.85; g.strokeStyle = ink[t.link[2]]; g.stroke(); }
      if (o > 0) { g.globalAlpha = o * 0.8; g.strokeStyle = ink.accent; g.stroke(); }
      if (t.shown > 0.95) {
        const [x, y] = point(t, t.u, o, knot);
        g.globalAlpha = 1;
        g.save(); g.translate(x, y); g.rotate((1 - o) * Math.sin(time * 1.3 + t.s[0]! * 9) * 0.6);
        g.fillStyle = ink.surface; g.strokeStyle = o > 0.5 ? ink.accent : ink[t.link[2]]; g.lineWidth = 1.3;
        g.beginPath(); g.rect(-4, -5, 8, 10); g.fill(); g.stroke();
        g.beginPath(); g.moveTo(-2, -2); g.lineTo(2, -2); g.moveTo(-2, 1); g.lineTo(2, 1); g.stroke(); g.restore();
        const m = point(t, 0.5, o, knot);
        if (o < 0.6 && !tags.some(([a, b]) => Math.abs(a - m[0]) < 74 && Math.abs(b - m[1]) < 30) && tags.length < (small ? 4 : 9)) tags.push([m[0], m[1], t.link[2], t.s[1]!]);
      }
    }
    g.globalAlpha = Math.max(0, 1 - o * 1.8);
    if (g.globalAlpha > 0) for (const [x, y, m] of tags) box(x, y, words.media[m], { fill: ink.surface, line: ink[m], text: ink.text, size: small ? 11 : 12.5, pad: 7, weight: 400, width: 1 });
    g.globalAlpha = 1;
    if (o > 0.02) {
      const r = (small ? 40 : 54) * (0.6 + 0.4 * o);
      g.globalAlpha = o;
      g.beginPath(); g.arc(W / 2, H / 2, r + 7 + Math.sin(time * 2) * 2, 0, 7); g.fillStyle = ink.accent; g.globalAlpha = o * 0.16; g.fill();
      g.globalAlpha = o; g.beginPath(); g.arc(W / 2, H / 2, r, 0, 7); g.fill();
      g.fillStyle = ink.on; g.font = `600 ${small ? 13 : 16}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(words.hub, W / 2, H / 2 + 1);
      g.globalAlpha = 1;
    }
    for (const n of Object.keys(PLACE) as Node[]) {
      const [x, y] = at(n);
      box(x, y, words.nodes[n], { fill: ink.surface, line: o > 0.5 ? ink.accent : ink.text, text: ink.text, size: small ? 12.5 : 15, pad: small ? 8 : 14 });
    }
  }
  const alive = (t: Thread) => (answers[t.q]! >= t.need ? 1 : 0);
  function step(now: number) {
    const dt = Math.min(0.05, Math.max(0, now - last) / 1000);
    last = now;
    time += dt;
    order += (goal - order) * (1 - Math.exp(-dt * 2.6));
    if (Math.abs(goal - order) < 0.002) order = goal;
    for (const t of threads) {
      t.shown += (alive(t) - t.shown) * (1 - Math.exp(-dt * 3.2));
      // in the tangle a paper waits more than it moves
      const moving = order > 0.5 ? 0.24 : Math.sin(time * 0.9 + t.s[2]! * 12) > 0.2 ? 0.1 : 0.004;
      t.u = (t.u + dt * moving) % 1;
    }
    draw();
    frame = seen ? requestAnimationFrame(step) : 0;
  }
  function wake() {
    if (still.matches) { order = goal; for (const t of threads) t.shown = alive(t); draw(); return; }
    if (seen && !frame) { last = performance.now(); frame = requestAnimationFrame(step); }
  }
  function fit() {
    W = canvas.clientWidth; H = canvas.clientHeight;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * ratio); canvas.height = Math.round(H * ratio);
    draw();
  }
  colours(); fit();
  new ResizeObserver(fit).observe(canvas);
  new IntersectionObserver(([e]) => { seen = e!.isIntersecting; wake(); }).observe(canvas);
  const repaint = () => { colours(); draw(); };
  new MutationObserver(repaint).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', repaint);
  void document.fonts?.ready.then(repaint);
  return {
    answer(q: number, points: number) { answers[q] = points; wake(); },
    order(on: boolean) { goal = on ? 1 : 0; wake(); },
    get count() { return threads.filter(alive).length; },
  };
}
