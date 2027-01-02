/**
 * The sample figures of the living company on the home page: one product, one price, Saudi VAT, and the journal entries they give.
 * The page prints the opening entry, the script posts the others; every entry balances.
 */
export const START = 9;
/** The warehouse orders again at this count, and the supplier always brings LOT pieces. */
export const LOW = 6;
export const LOT = 6;
/** Places on the rack. */
export const ROOM = 15;
export const PRICE = 500;
export const COST = 300;
const VAT = 0.15;

export type Account = 'receivable' | 'sales' | 'vat' | 'cost' | 'stock' | 'payable' | 'capital';
export type Line = ['debit' | 'credit', Account, number];
export const opening: Line[] = [['debit', 'stock', START * COST], ['credit', 'capital', START * COST]];
export const sale: Line[] = [
  ['debit', 'receivable', PRICE * (1 + VAT)], ['credit', 'sales', PRICE], ['credit', 'vat', PRICE * VAT],
  ['debit', 'cost', COST], ['credit', 'stock', COST],
];
export const purchase: Line[] = [
  ['debit', 'stock', LOT * COST], ['debit', 'vat', LOT * COST * VAT], ['credit', 'payable', LOT * COST * (1 + VAT)],
];
export const figure = (n: number) => Math.round(n).toLocaleString('en-US');
