/** The page each tool lives on: what the structured data says about it, and where on the page it starts. */
import type { Locale } from '../../i18n';
import { erpCost } from './erp-cost';
import { erpTest } from './erp-test';
import { progressClaim } from './progress-claim';

export interface PageTool { id: string; name: string; description: string }

const TOOLS: Record<string, (locale: Locale) => PageTool> = {
  'insights/progress-claim': (l) => ({ id: 'live-claim', name: progressClaim[l].title, description: progressClaim[l].lead }),
  'insights/erp-cost-saudi-arabia': (l) => ({ id: 'two-quotes', name: erpCost[l].title, description: erpCost[l].lead }),
  'insights/how-to-choose-erp': (l) => ({ id: 'erp-test', name: erpTest[l].title, description: erpTest[l].lead }),
};

export const toolOf = (key: string, locale: Locale): PageTool | undefined => TOOLS[key]?.(locale);
