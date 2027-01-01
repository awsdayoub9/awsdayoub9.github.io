/**
 * The invented contract behind the construction pages: an office building of five floors.
 * `paid` is what a follow-up spreadsheet shows; `committed` is paid plus every confirmed order and subcontract not invoiced yet.
 */
import type { Part } from '../../scripts/stage/model';

export interface Line { part: Part; budget: number; paid: number; committed: number; order: number; price: number }
export const contractValue = 4_400_000;
export const lines: Line[] = [
  { part: 'foundations', budget: 420_000, paid: 180_000, committed: 240_000, order: 160_000, price: 450_000 },
  { part: 'frame', budget: 1_150_000, paid: 610_000, committed: 830_000, order: 390_000, price: 1_230_000 },
  { part: 'walls', budget: 380_000, paid: 200_000, committed: 270_000, order: 95_000, price: 410_000 },
  { part: 'mep', budget: 900_000, paid: 390_000, committed: 560_000, order: 310_000, price: 965_000 },
  { part: 'facade', budget: 520_000, paid: 150_000, committed: 330_000, order: 240_000, price: 560_000 },
  { part: 'finishes', budget: 730_000, paid: 320_000, committed: 610_000, order: 180_000, price: 785_000 },
];
export const totalBudget = lines.reduce((s, l) => s + l.budget, 0);
export const plannedProfit = contractValue - totalBudget;
export const over = (l: Line, order = l.order) => Math.max(0, l.committed + order - l.budget);
