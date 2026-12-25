/** The three-way match as arithmetic: shared by the server-rendered example and the page script. */
export type MatchValues = readonly [ordered: number, price: number, received: number, billed: number, billedPrice: number];
export type ReasonKey = 'r_ok' | 'r_qty' | 'r_price' | 'r_over' | 'r_under' | 'r_cheaper';
export interface MatchResult { hold: boolean; asked: number; supported: number; reasons: { key: ReasonKey; n: number }[] }

export function matchInvoice([ordered, price, received, billed, billedPrice]: MatchValues): MatchResult {
  const asked = billed * billedPrice;
  const supported = Math.min(ordered, received, billed) * Math.min(price, billedPrice);
  const reasons: MatchResult['reasons'] = [];
  if (billed > received) reasons.push({ key: 'r_qty', n: billed - received });
  if (Math.min(billed, received) > ordered) reasons.push({ key: 'r_over', n: received - ordered });
  if (billedPrice > price) reasons.push({ key: 'r_price', n: billedPrice - price });
  if (billedPrice < price) reasons.push({ key: 'r_cheaper', n: price - billedPrice });
  if (billed < received && billed <= ordered) reasons.push({ key: 'r_under', n: received - billed });
  if (!reasons.length) reasons.push({ key: 'r_ok', n: 0 });
  return { hold: asked - supported > 0.004, asked, supported, reasons };
}

export const money = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** Quantities stay whole, prices keep two decimals. */
export const reasonText = (template: string, key: ReasonKey, n: number) =>
  template.replace('{n}', key === 'r_price' || key === 'r_cheaper' ? money(n) : n.toLocaleString('en-US', { maximumFractionDigits: 2 }));
