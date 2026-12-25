import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import type { GuideKey } from '../../../data/guides/types';
import OdooBasics from './OdooBasics.astro';
import OdooCrm from './OdooCrm.astro';
import OdooInventory from './OdooInventory.astro';
import OdooInvoicing from './OdooInvoicing.astro';
import OdooPos from './OdooPos.astro';
import OdooPurchase from './OdooPurchase.astro';
import OdooSales from './OdooSales.astro';
import OdooTimeOff from './OdooTimeOff.astro';

/** The simulated screens of each guide. */
export const scenes: Record<GuideKey, AstroComponentFactory> = {
  'odoo-basics': OdooBasics,
  'odoo-crm': OdooCrm,
  'odoo-sales': OdooSales,
  'odoo-purchase': OdooPurchase,
  'odoo-inventory': OdooInventory,
  'odoo-invoicing': OdooInvoicing,
  'odoo-pos': OdooPos,
  'odoo-time-off': OdooTimeOff,
};
