/** Turns guide copy into HTML: `[[confirm]]` becomes the official Odoo label, in bold, from terms.json. */
import type { Locale } from '../../i18n';
import terms from './terms.json';
import type { TermKey } from './types';

const dict = terms as unknown as Record<TermKey, [string, string]>;
const TOKEN = /\[\[(\w+)\]\]/g;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function term(key: TermKey, locale: Locale): string {
  const pair = dict[key];
  if (!pair) throw new Error(`guides: unknown Odoo term "${key}"`);
  return pair[locale === 'ar' ? 1 : 0];
}

/** Arabic pages always show both labels, because many Arabic-speaking teams run Odoo in English. */
export function rich(text: string, locale: Locale): string {
  return esc(text).replace(TOKEN, (_, k: TermKey) => {
    const en = esc(term(k, 'en'));
    const ar = esc(term(k, 'ar'));
    return locale === 'ar'
      ? `<b class="ui">${ar} <bdi lang="en" dir="ltr">(${en})</bdi></b>`
      : `<b class="ui" data-alt="${ar}">${en}</b>`;
  });
}

/** The same copy as plain text (JSON-LD, attributes). */
export function plain(text: string, locale: Locale): string {
  return text.replace(TOKEN, (_, k: TermKey) => (locale === 'ar' ? `${term(k, 'ar')} (${term(k, 'en')})` : term(k, 'en')));
}
