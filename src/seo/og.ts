/** Share image of a page: its own picture from `npm run og` when there is one, otherwise the cover of the locale. */
import fs from 'node:fs';
import { site } from '../config/site';
import type { Locale } from '../i18n';

export function shareImage(locale: Locale, path: string): string {
  const own = `og/${path.replace(/\//g, '__')}.${locale}.png`;
  return `${site.url}/${path && fs.existsSync(`public/${own}`) ? own : `og/${locale}.png`}`;
}
