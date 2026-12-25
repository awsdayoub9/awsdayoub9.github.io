/** Shape of an interactive guide. Copy is bilingual in one place so the two editions cannot drift apart. */
import type { Locale } from '../../i18n';
import type terms from './terms.json';

export type TermKey = keyof typeof terms;
export type L = Record<Locale, string>;
export type GuideKey =
  | 'odoo-basics' | 'odoo-crm' | 'odoo-sales' | 'odoo-purchase'
  | 'odoo-inventory' | 'odoo-invoicing' | 'odoo-pos' | 'odoo-time-off';
/** Whose job a step is in a real company (labels in src/i18n/doc.<locale>.json → guides.roles). */
export type Role = 'everyone' | 'sales' | 'buyer' | 'store' | 'accounts' | 'cashier' | 'employee' | 'manager' | 'hr';

export interface Step {
  who: Role;
  /** The instruction; doubles as the step heading. `[[term]]` is replaced by the official Odoo label. */
  do: L;
  /** Why the step exists. */
  why: L;
  /** What Odoo does in response. */
  then: L;
}
export interface QuizItem { q: L; options: L[]; /** index of the right option */ answer: number; why: L }
/** One document in the cycle; `guide` links to the guide that covers it, none = covered on this page. */
export interface FlowNode { label: L; guide?: GuideKey }

export interface Guide {
  key: GuideKey;
  app: TermKey;
  /** Roles that should read this guide (role picker on the hub). */
  roles: Role[];
  /** Where the one shared story (a school buying ten chairs) stands in this guide. */
  story: L;
  flow: FlowNode[];
  /** Page headings of the simulator and of the written steps; worded per guide because search reads them. */
  heads: { try: L; steps: L };
  steps: Step[];
  quiz: QuizItem[];
}
