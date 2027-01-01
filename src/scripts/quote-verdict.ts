/** What the two quotes say, in one sentence and the questions to ask: shared by the server-rendered example and the page script. */
import type { ErpCostCopy } from '../data/tools/erp-cost';
import type { Locale } from '../i18n';
import type { Cost, Quote } from './erp-cost';
import { whole } from './subscription';

const put = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (m, k: string) => v[k] ?? m);
export function verdict(x: ErpCostCopy, locale: Locale, quotes: readonly Quote[], two: readonly [Cost, Cost], cross: number | null) {
  const sar = (n: number) => (locale === 'ar' ? `${whole(n)} ريال` : `SAR ${whole(n)}`);
  const ready = two.every((c) => c.total > 0) && quotes.every((q) => q.licence !== null && q.implementation !== null);
  const missing = !ready ? [] : ([0, 1] as const).flatMap((i) => {
    const other = two[(1 - i) as 0 | 1];
    const gone = two[i].missing.filter((k) => other.per[k] > 0);
    if (!gone.length) return [];
    return [`${put(x.missing, { x: x.quotes[i]!, list: gone.map((k) => x.items[k]).join(locale === 'ar' ? '، ' : ', ') })} ${put(x.missingValue, { y: x.quotes[1 - i]!, n: sar(gone.reduce((s, k) => s + other.per[k], 0)) })}`];
  });
  const gap = two[0].total - two[1].total;
  const early = two[0].first - two[1].first;
  const best = gap <= 0 ? 0 : 1;
  const main = !ready ? x.waiting
    : Math.abs(gap) < Math.max(...two.map((c) => c.total)) * 0.005 ? x.same
    : early * gap < 0 && cross !== null ? put(x.flip, { x: x.quotes[1 - best]!, n: sar(Math.abs(early)), y: x.quotes[best]!, m: sar(Math.abs(gap)), k: String(Math.ceil(cross)) })
    : put(cross === null ? x.steady : x.steadyMore, { x: x.quotes[best]!, n: sar(Math.abs(gap)) });
  return { ready, main, missing };
}
