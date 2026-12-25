/** The guides in the order of the shared story: a school buys ten chairs, from first contact to paid invoice. */
import type { Locale } from '../../i18n';
import { getPage, pageLink, type PageEntry } from '../../seo/pages';
import type { Guide, GuideKey } from './types';
import basics from './odoo-basics';
import crm from './odoo-crm';
import inventory from './odoo-inventory';
import invoicing from './odoo-invoicing';
import pos from './odoo-pos';
import purchase from './odoo-purchase';
import sales from './odoo-sales';
import timeOff from './odoo-time-off';

export const guides: Guide[] = [basics, crm, sales, purchase, inventory, invoicing, pos, timeOff];

export function guideByKey(key: string): Guide {
  const guide = guides.find((g) => g.key === key);
  if (!guide) throw new Error(`guides: no data for "${key}" (src/data/guides/index.ts)`);
  return guide;
}

export const guidePath = (key: GuideKey) => `guides/${key}`;

/** Link to a guide in this locale, '' while its page is missing or a draft. */
export const guideHref = (locale: Locale, key: GuideKey): Promise<string> => pageLink(locale, guidePath(key));

export interface GuideCard { guide: Guide; page: PageEntry }

/** Published guides of a locale in story order: hub cards, previous/next links, structured data. */
export async function publishedGuides(locale: Locale): Promise<GuideCard[]> {
  const cards = await Promise.all(guides.map(async (guide) => ({ guide, page: await getPage(locale, guidePath(guide.key)) })));
  return cards.filter((c): c is GuideCard => c.page !== undefined);
}
