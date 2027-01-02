/**
 * The living company, box by box: a shop, a warehouse, an accounts office, a road with two trucks, and above them the system that
 * ties them together. The page (../living-company.ts) tells the story; this file only knows how each step looks.
 */
import { createEngine, type Look, type Place, type Put } from './engine';
import { clamp, mix, rgb, settle, type Rgb } from '../stage/gl';
import type { Vec3 } from '../stage/math';
import { LOT, ROOM, START } from '../../data/company';

type Tone = 'base' | 'floor' | 'wall' | 'wall2' | 'wood' | 'carton' | 'rack' | 'metal' | 'dark' | 'accent' | 'brass' | 'paper' | 'skin' | 'cloth' | 'cloth2' | 'leaf' | 'road' | 'mark' | 'glass' | 'lamp' | 'alarm' | 'p1' | 'p2' | 'p3';
interface Palette { c: Record<Tone, Rgb>; look: Look; night: boolean }
const tones = (t: Record<Tone, string>) => Object.fromEntries(Object.entries(t).map(([k, v]) => [k, rgb(v)])) as Record<Tone, Rgb>;
const LIGHT: Palette = {
  c: tones({ base: '#D8D3C6', floor: '#F1EEE6', wall: '#FBF9F4', wall2: '#DDE7E3', wood: '#CFA776', carton: '#D2A568', rack: '#2F7F7A', metal: '#7D8B91', dark: '#333B43', accent: '#12746F', brass: '#C8963C', paper: '#FFFFFF', skin: '#C99873', cloth: '#12746F', cloth2: '#B5622F', leaf: '#6FA287', road: '#8B9096', mark: '#F4F1E8', glass: '#8FC7C4', lamp: '#FFD987', alarm: '#C2451F', p1: '#2F8A84', p2: '#D9A94E', p3: '#C4683A' }),
  look: { ink: [...rgb('#1A1F26'), 0.55], ambient: [0.64, 0.66, 0.7], sun: [0.52, 0.48, 0.4], line: rgb('#CFCBC0'), shade: [...rgb('#3A3F4A'), 0.28], plate: [...rgb('#FFFFFF'), 0.5] },
  night: false,
};
const DARK: Palette = {
  c: tones({ base: '#39424B', floor: '#67727C', wall: '#A3ACB3', wall2: '#6F8389', wood: '#9A7A56', carton: '#C4955A', rack: '#57B3A9', metal: '#7C8B93', dark: '#20262C', accent: '#2FA79C', brass: '#D9B04E', paper: '#F4F1E8', skin: '#C99873', cloth: '#57B3A9', cloth2: '#D98250', leaf: '#4A8A73', road: '#2C333A', mark: '#A6ACB6', glass: '#3F7F86', lamp: '#FFD68C', alarm: '#F0693C', p1: '#57B3A9', p2: '#E5BE66', p3: '#DB8050' }),
  look: { ink: [...rgb('#07090B'), 0.7], ambient: [0.5, 0.54, 0.62], sun: [0.5, 0.49, 0.47], line: rgb('#2F3740'), shade: [...rgb('#000000'), 0.5], plate: [...rgb('#1B2026'), 0.8] },
  night: true,
};

export type Spot = 'shop' | 'store' | 'office' | 'hub';
/** Where the labels point. */
export const SPOTS: Record<Spot, Vec3> = { shop: [5.5, 8.4, 5.1], store: [25.5, 9.8, 6.6], office: [9.3, 19, 11], hub: [14.5, 10.6, 13.2] };
type Arc = Exclude<Spot, 'hub'>;
const HUB: Vec3 = [14.5, 10.6, 11.2];
/** Where each department's line to the system starts. */
const ARCS: Record<Arc, Vec3> = { shop: [8.9, 3.6, 2.6], store: [21, 8, 5.4], office: [19.2, 15.6, 7] };
/** A place on the rack: five across, three high. */
const place = (i: number): Vec3 => [15.5 + (i % 5) * 2.6, 7.6, [0.95, 2.6, 4.25][Math.floor(i / 5)]!];
const TREES = [[1.6, 11.6, 1], [3.6, 15.4, 1.25], [1.4, 18.6, 0.9], [27.2, 13.2, 1.15], [28.6, 17.2, 0.95]] as const;
/** Our truck waits at DOCK; further than AWAY a truck has left the picture. */
const DOCK = 17;
const AWAY = 60;

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const out = (t: number) => 1 - (1 - t) ** 3;
const bend = (a: Vec3, b: Vec3, t: number, up: number): Vec3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t + Math.sin(Math.PI * t) * up];

export interface CompanyOptions {
  still: boolean;
  after(place: Place): void;
  /** The company stands: labels may appear. */
  ready(): void;
  lost(): void;
}

export function createCompany(canvas: HTMLCanvasElement, o: CompanyOptions) {
  let palette = LIGHT;
  let rise = o.still ? 1 : 0;
  let on = 1;
  let onGoal = 1;
  let alarm = 0;
  let alarmGoal = 0;
  /** Short glows after an event: the system, the till, the accountant's desk. */
  let flash = 0;
  let till = 0;
  let desk = 0;
  /** 0 to 1 per place on the rack: a piece grows when it is put down. */
  const rack = Array.from({ length: ROOM }, (_, i) => (i < START ? 1 : 0));
  const cargo = Array.from({ length: LOT }, () => false);
  const s = { truck: DOCK, loaded: 0, supplier: AWAY, buyer: 0, sheet: 0, coins: 3, bars: [0.34, 0.46, 0.4, 0.55, 0.5], notes: 0 };
  const flying: { from: Vec3; to: Vec3; t: number }[] = [];
  const pulses: { arc: Arc; back: boolean; t: number }[] = [];
  const jobs: { t: number; d: number; f: (t: number) => void; done: () => void }[] = [];

  function person(put: Put, x: number, y: number, z: number, cloth: Rgb, clock: number, walks = false) {
    const c = palette.c;
    const bob = walks ? Math.abs(Math.sin(clock * 9)) * 0.1 : 0;
    put(x - 0.26, y - 0.18, z, 0.22, 0.34, 0.75 + bob, c.dark);
    put(x + 0.04, y - 0.18, z, 0.22, 0.34, 0.75 + (walks ? 0.1 - bob : 0), c.dark);
    put(x - 0.34, y - 0.22, z + 0.72 + bob, 0.68, 0.44, 0.85, cloth);
    put(x - 0.22, y - 0.22, z + 1.6 + bob, 0.44, 0.44, 0.46, c.skin);
    put(x - 0.24, y - 0.24, z + 1.98 + bob, 0.48, 0.48, 0.14, c.dark);
  }

  /** `x` is the back of the bed when it drives to the right (dir 1), and the front when it drives to the left. */
  function truck(put: Put, x: number, y: number, dir: 1 | -1, cab: Rgb, load: number, clock: number, moving: boolean) {
    if (x < -18.5 || x > 41) return; // where the picture has faded out
    const c = palette.c;
    const shake = moving ? Math.sin(clock * 30) * 0.03 : 0;
    const part = (bx: number, by: number, z: number, w: number, d: number, h: number, t: Rgb, kind: 0 | 3 = 0) => put(dir === 1 ? x + bx : x + 7.4 - bx - w, y + by, z + shake, w, d, h, t, kind);
    for (const wx of [0.9, 2.1, 5.6]) for (const wy of [-0.06, 1.96]) { part(wx, wy, 0.14, 0.95, 0.36, 0.95, c.dark); part(wx + 0.3, wy - 0.02, 0.45, 0.35, 0.4, 0.35, c.metal); }
    part(0, 0.1, 0.85, 7.1, 2.06, 0.25, c.dark);
    part(0, 0.1, 1.1, 5, 2.06, 0.14, c.wood);
    part(0, 0.1, 1.2, 5, 0.1, 0.6, cab);
    part(0, 2.06, 1.2, 5, 0.1, 0.6, cab);
    part(0, 0.1, 1.2, 0.1, 2.06, 0.6, cab);
    part(4.9, 0.1, 1.2, 0.12, 2.06, 1.5, cab);
    part(5.25, 0.1, 1.1, 1.9, 2.06, 1.25, cab);
    part(5.25, 0.18, 2.35, 1.35, 1.9, 0.95, c.glass);
    part(5.2, 0.1, 3.28, 1.45, 2.06, 0.16, cab);
    part(7.13, 0.3, 1.3, 0.08, 0.4, 0.28, c.lamp, 3);
    part(7.13, 1.56, 1.3, 0.08, 0.4, 0.28, c.lamp, 3);
    for (let i = 0; i < load; i++) part(0.4 + (i % 3) * 1.5, 0.25 + Math.floor(i / 3) * 0.95, 1.24, 1.2, 0.85, 0.95, c.carton);
  }

  function ground(put: Put) {
    const c = palette.c;
    put(-14, -5.4, 0, 58, 5, 0.1, c.road);
    for (let x = -13; x < 43; x += 3) put(x, -2.97, 0.1, 1.5, 0.13, 0.02, c.mark);
    put(-0.5, 0, 0, 31, 20.8, 0.35, c.base);
    put(-0.5, -0.3, 0, 31, 0.3, 0.25, c.mark);
    for (const [x, y, t] of TREES) {
      put(x - 0.15, y - 0.15, 0.35, 0.3, 0.3, 1.3 * t, c.wood);
      put(x - t, y - t, 1.3 * t, 2 * t, 2 * t, 1.2 * t, c.leaf);
      put(x - 0.7 * t, y - 0.7 * t, 2.5 * t, 1.4 * t, 1.4 * t, t, c.leaf);
      put(x - 0.35 * t, y - 0.35 * t, 3.5 * t, 0.7 * t, 0.7 * t, 0.6 * t, c.leaf);
    }
  }

  function shop(put: Put, clock: number) {
    const c = palette.c;
    put(0.6, 0.9, 0.35, 11, 7.8, 0.25, c.floor);
    for (let i = 0; i < 5; i++) put(0.6 + i * 2.2, 0.9, 0.6, 1.1, 7.8, 0.015, c.wall2);
    put(0.6, 8.4, 0.6, 11, 0.3, 4.2, c.wall);
    put(0.6, 0.9, 0.6, 0.3, 7.5, 4.2, c.wall2);
    // roof, awning, sign
    put(0.3, 6.9, 4.8, 11.6, 1.9, 0.18, c.accent);
    for (let i = 0; i < 10; i++) put(0.3 + i * 1.16, 6.1, 4.45, 1.16, 0.85, 0.42, i % 2 ? c.paper : c.accent);
    put(3.2, 6, 5, 5.2, 0.2, 0.95, c.dark);
    put(3.5, 5.96, 5.2, 4.6, 0.06, 0.55, c.lamp, 3, { glow: palette.night ? 1 : 0.35 });
    // shelves, a table of goods, the counter and its till
    for (let l = 0; l < 3; l++) {
      put(1.3, 7.3, 1 + l * 1.15, 9.4, 1.05, 0.12, c.wood);
      for (let i = 0; i < 9; i++) put(1.5 + i * 1.02, 7.45, 1.12 + l * 1.15, 0.62, 0.6, 0.45 + ((i * 7 + l * 3) % 4) * 0.1, [c.p1, c.p2, c.p3, c.paper][(i + l * 2) % 4]!);
    }
    put(2.2, 3.2, 0.6, 3.6, 1.5, 0.85, c.wood);
    for (let i = 0; i < 6; i++) put(2.45 + (i % 3) * 1.1, 3.4 + Math.floor(i / 3) * 0.65, 1.45, 0.8, 0.45, 0.35 + (i % 2) * 0.18, [c.p3, c.p1, c.p2][i % 3]!);
    put(7.3, 3.2, 0.6, 3.3, 1, 1.15, c.accent);
    put(7.2, 3.1, 1.75, 3.5, 1.2, 0.12, c.wood);
    put(8.5, 3.7, 1.87, 0.9, 0.12, 0.72, c.dark);
    put(8.58, 3.66, 1.95, 0.74, 0.05, 0.56, mix(c.p1, c.lamp, till), 3, { glow: 0.5 + 0.5 * Math.max(on, till) });
    person(put, 9.1, 5.1, 0.6, c.cloth, clock);
    // the customer: walks in from 0 to 1, out again with a bag from 1 to 2
    const b = s.buyer;
    if (b > 0.01) {
      const walk = Math.min(1, b);
      const x = 13.2 - 4.3 * walk + Math.max(0, b - 1) * 4.3;
      const y = 1.5 + 0.6 * walk;
      person(put, x, y, 0.6, c.cloth2, clock, b % 1 > 0.02 && b % 1 < 0.98);
      if (b > 1) put(x + 0.35, y - 0.2, 1, 0.4, 0.4, 0.45, c.brass);
    }
  }

  function warehouse(put: Put, clock: number) {
    const c = palette.c;
    put(14, 1.4, 0.35, 15.6, 8.9, 0.5, c.floor);
    put(14, 10, 0.85, 15.6, 0.3, 5.4, c.wall);
    put(14, 1.4, 0.85, 0.3, 8.6, 2.1, c.wall2);
    put(14, 6.6, 2.95, 0.3, 3.4, 3.3, c.wall2);
    for (let i = 0; i < 6; i++) put(14.35 + i * 2.6, 9.86, 5.35, 1.9, 0.16, 0.65, c.glass);
    // loading dock
    put(15, 1.2, 0.35, 5.6, 0.25, 0.5, c.brass);
    for (let i = 0; i < 6; i++) put(15.1 + i * 0.95, 1.16, 0.4, 0.42, 0.06, 0.4, c.dark);
    // the rack and what lies on it
    for (let i = 0; i <= 5; i++) for (const y of [7.2, 9]) put(15.1 + i * 2.6, y, 0.85, 0.16, 0.16, 5, c.rack);
    for (let l = 1; l < 3; l++) {
      for (const y of [7.2, 9]) put(15.1, y, 0.8 + l * 1.65, 13.1, 0.14, 0.14, c.brass);
      put(15.2, 7.3, 0.86 + l * 1.65, 13, 1.75, 0.07, c.metal);
    }
    const warn = mix(c.carton, c.alarm, alarm * (0.55 + 0.25 * Math.sin(clock * 5)));
    rack.forEach((v, i) => {
      if (v <= 0.01) return;
      const [x, y, z] = place(i);
      const g = out(v);
      put(x + 1 - g, y + 0.6 * (1 - g), z, 2 * g, 1.3 * g, 1.25 * g, warn);
      put(x + 0.85, y - 0.03, z, 0.3 * g, 0.04, 1.25 * g, c.paper);
    });
    // forklift with its driver
    const x = 22.6 + Math.sin(clock * 0.5) * 2.4;
    put(x, 4, 1.05, 1.9, 1.3, 0.8, c.brass);
    put(x + 0.1, 4.05, 1.85, 0.16, 0.14, 1.5, c.dark);
    put(x + 1.55, 4.05, 1.85, 0.14, 0.14, 1.5, c.dark);
    put(x, 4, 3.3, 1.75, 1.3, 0.12, c.dark);
    for (const w of [0.15, 1.2]) put(x + w, 3.94, 0.85, 0.55, 1.42, 0.5, c.dark);
    put(x - 0.2, 4.15, 0.9, 0.14, 1, 2.7, c.metal);
    put(x - 1.3, 4.25, 1, 1.15, 0.16, 0.08, c.metal);
    put(x - 1.3, 4.9, 1, 1.15, 0.16, 0.08, c.metal);
    person(put, x + 0.9, 4.65, 1.3, c.cloth2, clock);
    // a pallet in the corner
    put(26.6, 2.3, 0.85, 1.9, 1.7, 0.16, c.wood);
    put(26.8, 2.4, 1.01, 1.5, 1.4, 0.9, c.p1);
  }

  /** A closed ground floor and, on top of it, the open accounts floor. */
  function office(put: Put, clock: number) {
    const c = palette.c;
    put(6.2, 12.6, 0.35, 17.4, 7.6, 4.2, c.wall);
    for (let i = 0; i < 6; i++) put(7 + i * 2.75, 12.5, 1.6, 1.9, 0.16, 1.9, c.glass);
    for (let i = 0; i < 2; i++) put(23.55, 13.5 + i * 3.1, 1.6, 0.14, 2.2, 1.9, c.glass);
    put(5.9, 12.3, 4.55, 18, 8.2, 0.35, c.accent);
    put(6.2, 12.6, 4.9, 17.4, 7.6, 0.08, c.floor);
    put(6.2, 19.9, 4.95, 17.4, 0.3, 4.6, c.wall);
    put(6.2, 12.6, 4.95, 0.3, 7.3, 4.6, c.wall2);
    put(6.2, 12.6, 4.95, 17.4, 0.12, 0.7, c.glass, 2, { a: 0.4 });
    put(23.5, 12.6, 4.95, 0.12, 7.4, 0.7, c.glass, 2, { a: 0.4 });
    // the revenue chart on the wall, a shelf of files
    put(7.4, 19.7, 5.6, 7.4, 0.16, 3.5, c.dark);
    s.bars.forEach((h, i) => put(7.9 + i * 1.35, 19.6, 5.85, 0.9, 0.12, 0.2 + h * 2.7, i === 4 ? c.brass : mix(c.metal, c.p1, on), 3, { glow: 0.35 + 0.65 * on }));
    put(16.2, 19.6, 5.9, 2.4, 0.2, 2.6, c.wood);
    for (let i = 0; i < 9; i++) put(16.4 + (i % 3) * 0.7, 19.35, 6.05 + Math.floor(i / 3) * 0.8, 0.5, 0.3, 0.6, [c.p1, c.p3, c.brass][(i * 2) % 3]!);
    [9, 13.4, 17.8].forEach((x, i) => {
      put(x, 15, 5, 2.9, 1.4, 0.85, c.wood);
      put(x + 0.95, 15.6, 5.85, 1.1, 0.12, 0.75, c.dark);
      put(x + 1.03, 15.56, 5.93, 0.94, 0.05, 0.58, mix(c.metal, i === 2 ? mix(c.p1, c.lamp, desk) : c.p1, Math.max(0.15, on)), 3, { glow: 0.4 + 0.6 * on });
      person(put, x + 1.5, 17.1, 4.8, [c.cloth, c.cloth2, c.accent][i]!, clock);
    });
    for (let i = 0; i < Math.round(s.coins); i++) put(22 + 0.03 * ((i * 7) % 3), 15, 5 + i * 0.17, 0.9, 0.9, 0.14, c.brass);
    // without the system, paper piles up on the first desk
    for (let i = 0; i < s.notes; i++) put(9.3 + ((i * 5) % 4) * 0.5, 15.1, 5.86 + i * 0.05, 0.6, 0.45, 0.04, c.paper, 0, { turn: i * 0.9 });
    // the invoice rises from the third desk
    if (s.sheet > 0.01) {
      const q = out(s.sheet);
      const z = 6.6 + q * 2;
      put(18.2, 15.4, z, 2.1 * q, 0.08, 2.7 * q, c.paper);
      for (let i = 0; i < 4; i++) put(18.45, 15.35, z + 0.45 * q + i * 0.5 * q, (i === 0 ? 0.8 : 1.5) * q, 0.06, 0.14 * q, i === 0 ? c.brass : i === 3 ? c.accent : c.metal);
    }
  }

  /** The system floats over everyone; switched off, it sinks to the ground and its lines fade. */
  function system(put: Put, clock: number) {
    const c = palette.c;
    const z = HUB[2] - (1 - on) * 10.2 + Math.sin(clock * 1.3) * 0.18 * on;
    const r = 1.05 + flash * 0.3;
    put(HUB[0] - r, HUB[1] - r, z - r, r * 2, r * 2, r * 2, mix(mix(c.metal, c.accent, on), c.lamp, flash * 0.55), 3, { turn: clock * 0.5 * on + 0.2, glow: on });
    if (on > 0.05) put(HUB[0] - r * 1.45, HUB[1] - r * 1.45, z - 0.07, r * 2.9, r * 2.9, 0.14, c.brass, 3, { turn: -clock * 0.35, glow: on });
    const w = 0.17 * on;
    for (const from of Object.values(ARCS)) for (let i = 1; i < 15; i++) { const [x, y, h] = bend(from, HUB, i / 15, 1.6); put(x - w / 2, y - w / 2, h - w / 2, w, w, w, c.accent, 3); }
    for (const p of pulses) for (let i = 0; i < 5; i++) {
      const t = clamp(p.t - i * 0.05);
      const [x, y, h] = bend(ARCS[p.arc], HUB, p.back ? 1 - t : t, 1.6);
      const d = 0.62 - i * 0.1;
      put(x - d / 2, y - d / 2, h - d / 2, d, d, d, c.brass, 3, { turn: clock * 3 });
    }
  }

  function scene(raw: Put, clock: number, dt: number): boolean {
    for (const j of [...jobs]) { j.t = Math.min(1, j.t + dt / j.d); j.f(j.t); if (j.t >= 1) { jobs.splice(jobs.indexOf(j), 1); j.done(); } }
    const near = o.still ? 1 : 1 - Math.exp(-dt * 5);
    on += (onGoal - on) * near;
    alarm += (alarmGoal - alarm) * near;
    flash *= 1 - Math.min(1, dt * 2.2);
    till *= 1 - Math.min(1, dt * 1.6);
    desk *= 1 - Math.min(1, dt * 1.2);
    // at first the company rises out of the ground, from left to right
    let put = raw;
    if (rise < 1) {
      rise = Math.min(1, rise + dt / 1.9);
      if (rise >= 1) o.ready();
      else put = (x, y, z, w, d, h, colour, kind, more) => { const g = settle(clamp(rise * 2 - (x + w / 2 + 5) / 42)); raw(x, y, z * g, w, d, h * g, colour, kind, more); };
    }
    ground(put);
    shop(put, clock);
    warehouse(put, clock);
    office(put, clock);
    system(put, clock);
    for (const f of flying) { const [x, y, z] = bend(f.from, f.to, ease(f.t), 3.2); put(x, y, z, 1.4, 1, 1, palette.c.carton, 0, { turn: f.t * Math.PI }); }
    truck(put, s.truck, -2.55, 1, palette.c.accent, s.loaded, clock, Math.abs(s.truck - DOCK) > 0.05);
    truck(put, s.supplier, -5.25, -1, palette.c.brass, cargo.filter(Boolean).length, clock, s.supplier > DOCK + 0.05);
    return rise < 1 || jobs.length > 0 || flash > 0.02 || alarm > 0.02 || Math.abs(onGoal - on) > 0.01;
  }

  const engine = createEngine(canvas, { centre: [15, 7.6], at: 4.4, radius: 15.8, yaw: 0.42, pitch: 0.58, still: o.still, look: () => palette.look, scene, after: o.after, lost });
  function lost() { for (const j of jobs.splice(0)) { j.f(1); j.done(); } o.lost(); }
  const theme = () => { palette = document.documentElement.dataset.theme === 'dark' ? DARK : LIGHT; engine.wake(); };
  theme();
  new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (!engine.live) o.lost();
  if (!engine.live || o.still) o.ready();

  /** Runs `f` from 0 to 1 over `d` seconds of picture time, or at once when nothing moves. */
  const play = (d: number, f: (t: number) => void = () => {}) => new Promise<void>((done) => {
    if (o.still || !engine.live) { f(1); done(); } else jobs.push({ t: 0, d, f, done });
    engine.wake();
  });
  async function pulse(arc: Arc, back: boolean) { const p = { arc, back, t: 0 }; pulses.push(p); await play(0.75, (t) => { p.t = t; }); pulses.splice(pulses.indexOf(p), 1); }
  async function fly(from: Vec3, to: Vec3, d: number) { const f = { from, to, t: 0 }; flying.push(f); await play(d, (t) => { f.t = t; }); flying.splice(flying.indexOf(f), 1); }

  return {
    play,
    rest: engine.rest,
    /** Pieces really on the rack. */
    count: () => rack.filter((v) => v > 0.002).length,
    system(v: boolean) { onGoal = v ? 1 : 0; if (v) s.notes = 0; engine.wake(); },
    alarm(v: boolean) { alarmGoal = v ? 1 : 0; engine.wake(); },

    async customerIn() { await play(0.8, (t) => { s.buyer = t; }); till = 1; },
    customerOut: () => play(0.9, (t) => { s.buyer = t >= 1 ? 0 : 1 + t; }),
    async toSystem(arc: Arc) { await pulse(arc, false); flash = 1; },
    fromSystem: (arc: Arc) => pulse(arc, true),
    note() { s.notes = Math.min(14, s.notes + 2); },

    /** One piece leaves the rack for our truck. */
    async load() {
      const i = rack.lastIndexOf(1);
      if (i < 0) return;
      rack[i] = 0;
      const [x, y, z] = place(i);
      await fly([x + 0.3, y, z], [s.truck + 1.5, -2, 1.3], 1.05);
      s.loaded = 1;
    },
    /** Our truck drives off and comes back empty from the other side. */
    async deliver() {
      await play(1.25, (t) => { s.truck = DOCK + 26 * t * t; });
      s.loaded = 0;
      await play(1.2, (t) => { s.truck = DOCK - 41 * (1 - out(t)); });
    },
    /** A document rises from the accountant's desk; the chart and the coins follow the money. */
    async document(growth: number) {
      desk = 1;
      const bars = [...s.bars];
      const coins = s.coins;
      await play(0.7, (t) => {
        s.sheet = t;
        s.bars = bars.map((h, i) => (i === 4 ? Math.min(1, h + growth * out(t)) : h));
        s.coins = clamp(coins + Math.sign(growth) * 2 * t, 1, 18);
      });
      await play(0.9);
      await play(0.35, (t) => { s.sheet = 1 - t; });
    },
    async supplierIn() { cargo.fill(true); await play(1.5, (t) => { s.supplier = DOCK + 26 * (1 - out(t)); }); },
    /** The supplier's pieces fly to the rack one after the other; `landed` is called as each one arrives. */
    async unload(landed: () => void) {
      for (let n = 0; n < LOT; n++) {
        const i = rack.indexOf(0);
        if (i < 0) break;
        cargo[LOT - 1 - n] = false;
        rack[i] = 0.001; // taken, but not there yet
        fly([19, -4.8, 1.4], place(i), 0.8).then(() => { landed(); return play(0.15, (t) => { rack[i] = Math.max(0.001, t); }); });
        await play(0.2);
      }
      await play(0.9);
    },
    async supplierOut() { await play(1.3, (t) => { s.supplier = DOCK - 41 * t * t; }); s.supplier = AWAY; },
  };
}
export type Company = ReturnType<typeof createCompany>;
