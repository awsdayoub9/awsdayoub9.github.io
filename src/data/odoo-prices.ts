/**
 * Odoo's own list prices as its page showed them in Saudi Arabia in autumn 2026: US dollars, per user and month, billed
 * yearly, before tax. When they change, update them here, in doc.*.json (cost.lead) and in the article's price table.
 */
export const plans = [
  { key: 'standard', first: 13.5, list: 16.9 },
  { key: 'custom', first: 25.5, list: 32 },
] as const;
export const sarPerUsd = 3.75;
