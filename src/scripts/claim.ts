/** A progress claim as arithmetic: shared by the server-rendered example and the page script. Percentages are 0 to 100. */
export interface Rates { advance: number; retention: number; vat: number }
export function claim(values: number[], now: number[], before: number[], rates: Rates) {
  const at = (p: number[]) => values.reduce((s, v, i) => s + (v * (p[i] ?? 0)) / 100, 0);
  const contract = values.reduce((s, v) => s + v, 0);
  const toDate = at(now);
  const previous = at(before);
  const work = toDate - previous;
  const recovery = (work * rates.advance) / 100;
  // the advance was invoiced with its VAT when it was paid, so only the rest is taxed now
  const taxable = work - recovery;
  const vat = (taxable * rates.vat) / 100;
  const invoice = taxable + vat;
  // the amount held back is taxed with the invoice although it is paid later
  const retention = (work * rates.retention) / 100;
  return {
    contract, toDate, previous, work, recovery, taxable, vat, invoice, retention, net: invoice - retention,
    done: contract ? (toDate / contract) * 100 : 0,
    held: (toDate * rates.retention) / 100,
    advanceLeft: ((contract - toDate) * rates.advance) / 100,
  };
}
export type Claim = ReturnType<typeof claim>;

/** The month in which each part starts and ends in the example. */
const plan: [number, number][] = [[0, 2], [1, 5], [3, 7], [3, 9], [5, 9], [6, 10]];
export const lastMonth = 10;
export const planned = (month: number) => plan.map(([a, b]) => Math.round(Math.min(1, Math.max(0, (month - a) / (b - a))) * 20) * 5);
