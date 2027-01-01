/** Three years of an ERP quote as arithmetic: shared by the server-rendered example and the page script. Amounts in SAR. */
export const items = ['licence', 'implementation', 'custom', 'data', 'training', 'hosting', 'support', 'team'] as const;
export type Item = (typeof items)[number];
/** What the licence price counts, and every other item, in the order of the layers under the water. */
export const hidden = items.slice(1) as readonly Exclude<Item, 'licence'>[];
export const yearly: readonly Item[] = ['licence', 'hosting', 'support'];
export const years = 3;
export const months = years * 12;

/** null = the quote does not mention it; 0 = it says the item is included or not needed. */
export type Quote = Record<Item, number | null> & { per: 'user' | 'company' };
export interface Scenario { key: string; users: number; quotes: [Quote, Quote] }

const quote = (per: Quote['per'], ...v: (number | null)[]): Quote => ({ per, ...Object.fromEntries(items.map((k, i) => [k, v[i] ?? null])) }) as Quote;
/** Invented quotes. The subscription in the second pair is Odoo's published Custom price, USD 32 at 3.75. */
export const scenarios: Scenario[] = [
  { key: 'cheaper', users: 20, quotes: [quote('user', 95, 30000, 12000, null, null, 7200, 32000, 18000), quote('user', 64, 62000, 18000, 9000, 11000, 3600, 16000, 20000)] },
  { key: 'free', users: 20, quotes: [quote('user', 0, 55000, 45000, 9000, 10000, 9600, 36000, 22000), quote('user', 120, 50000, 10000, 9000, 10000, 0, 18000, 18000)] },
  { key: 'own', users: 10, quotes: [quote('user'), quote('user')] },
];

export interface Cost { per: Record<Item, number>; once: number; year: number; first: number; total: number; missing: Item[] }
export function cost(q: Quote, users: number): Cost {
  const per = {} as Record<Item, number>;
  let once = 0;
  let year = 0;
  for (const k of items) {
    const n = (q[k] ?? 0) * (k === 'licence' && q.per === 'user' ? users * 12 : 1);
    if (yearly.includes(k)) year += n; else once += n;
    per[k] = yearly.includes(k) ? n * years : n;
  }
  return { per, once, year, first: once + year, total: once + year * years, missing: items.filter((k) => q[k] === null) };
}
/** Running total after m months: one-off amounts at the start, yearly amounts spread over their months. */
export const after = (c: Cost, m: number) => c.once + (c.year * m) / 12;
/** The month in which the two running totals meet, or null when they do not within the three years. */
export function crossing(a: Cost, b: Cost): number | null {
  const slope = (b.year - a.year) / 12;
  if (Math.abs(slope) < 0.01) return null;
  const m = (a.once - b.once) / slope;
  return m > 0.5 && m < months ? m : null;
}
/** Round steps for an axis that ends just above `top`. */
export function ticks(top: number): number[] {
  const raw = Math.max(top, 1000) / 4;
  const p = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((s) => s * p).find((s) => s >= raw)!;
  return Array.from({ length: Math.ceil(Math.max(top, 1000) / step) + 1 }, (_, i) => i * step);
}
