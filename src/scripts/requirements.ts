/** The requirements list: the activity sets the importance of every line, the visitor changes it, and the browser writes the Excel file with the scores. */
import type { RequirementsCopy } from '../data/tools/requirements';
import { S, save, workbook, type Cell } from './xlsx';

const root = document.querySelector<HTMLElement>('[data-needs]');
if (root) {
  const x = JSON.parse(root.dataset.needs!) as RequirementsCopy;
  const rtl = root.dataset.locale === 'ar';
  const one = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const groups = [...root.querySelectorAll<HTMLDetailsElement>('[data-group]')];
  const rows = (g: ParentNode) => [...g.querySelectorAll<HTMLElement>('[data-need]')];
  const value = (r: HTMLElement) => r.querySelector<HTMLInputElement>('input:checked')?.value ?? '-';
  let sector = 0;
  let sectorName = one('[data-sector][aria-pressed="true"]').textContent!;

  function count() {
    const sum = { m: 0, n: 0, '-': 0 } as Record<string, number>;
    for (const g of groups) {
      const of = { m: 0, n: 0, '-': 0 } as Record<string, number>;
      for (const r of rows(g)) { const v = value(r); r.dataset.now = v; of[v]!++; sum[v]!++; }
      g.querySelector('[data-of]')!.textContent = x.group.replace('{m}', String(of.m)).replace('{n}', String(of.n));
      g.classList.toggle('is-empty', !of.m && !of.n);
    }
    const all = sum.m! + sum.n! + sum['-']!;
    one('[data-must]').textContent = String(sum.m);
    one('[data-nice]').textContent = String(sum.n);
    one('[data-bar]').style.setProperty('--m', `${(sum.m! / all) * 100}%`);
    one('[data-bar]').style.setProperty('--n', `${((sum.m! + sum.n!) / all) * 100}%`);
    one('[data-say]').textContent = x.counts.replace('{m}', String(sum.m)).replace('{n}', String(sum.n)).replace('{o}', String(sum['-']));
    const wa = one<HTMLAnchorElement>('[data-wa]');
    wa.href = wa.href.replace(/text=.*$/, `text=${encodeURIComponent(x.message.replace('{s}', sectorName).replace('{m}', String(sum.m)).replace('{n}', String(sum.n)))}`);
  }
  for (const b of root.querySelectorAll<HTMLButtonElement>('[data-sector]')) b.addEventListener('click', () => {
    sector = Number(b.dataset.sector);
    sectorName = b.textContent!;
    for (const o of root!.querySelectorAll('[data-sector]')) o.setAttribute('aria-pressed', String(o === b));
    for (const r of root!.querySelectorAll<HTMLElement>('[data-need]')) if (r.dataset.need) r.querySelector<HTMLInputElement>(`input[value="${r.dataset.need[sector]}"]`)!.checked = true;
    count();
    // what matters to this activity is open, the rest is one tap away
    groups.forEach((g) => { g.open = !g.classList.contains('is-empty') && ['pos', 'projects', 'factory', 'stock'].includes(g.dataset.group!) && rows(g).filter((r) => value(r) === 'm').length > 1; });
  });
  root.addEventListener('change', (e) => { if ((e.target as HTMLElement).matches('[data-need] input')) count(); });

  // ---------- a requirement of their own
  const own = groups.at(-1)!;
  const text = one<HTMLInputElement>('[data-own]');
  let added = 0;
  one('[data-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = text.value.trim();
    if (!v) { text.focus(); return; }
    const row = root.querySelector<HTMLElement>('[data-need]')!.cloneNode(true) as HTMLElement;
    row.dataset.need = '';
    row.querySelector('[data-text]')!.textContent = v;
    const set = row.querySelector('fieldset') ?? row;
    set.querySelector('legend')!.textContent = v;
    added++;
    for (const i of row.querySelectorAll<HTMLInputElement>('input')) { i.name = `need-own-${added}`; i.checked = i.value === 'm'; }
    own.querySelector('[data-rows]')!.append(row);
    own.hidden = false;
    own.open = true;
    text.value = '';
    text.focus();
    count();
  });

  // ---------- Excel: the list with the scores, then the result
  one('[data-excel]').addEventListener('click', () => {
    const s = x.sheet;
    const list = groups.flatMap((g) => rows(g).filter((r) => value(r) !== '-').map((r) => ({ area: g.querySelector('[data-name]')!.textContent!, need: r.querySelector('[data-text]')!.textContent!, must: value(r) === 'm' })));
    const top = 5;
    const last = top + Math.max(list.length, 1) - 1;
    const w = `'${s.list}'!$D$${top}:$D$${last}`;
    const first: (Cell | null)[][] = [
      [{ v: `${s.name}: ${sectorName}`, s: S.title }], [{ v: s.how, s: S.muted }], [],
      [s.no, s.area, s.need, s.weight, s.a, s.b, s.c, s.notes].map((v) => ({ v, s: S.head })),
      ...list.map((r, i) => [{ v: i + 1, s: S.score }, { v: r.area, s: S.text }, { v: r.need, s: S.text }, { v: r.must ? s.must : s.nice, s: S.input }, ...[1, 2, 3].map(() => ({ s: S.input })), { s: S.text }] as Cell[]),
    ];
    const line = (label: string, f?: (v: string) => string, style: number = S.score, start?: number | string): Cell[] => [
      { v: label, s: S.text }, ...['E', 'F', 'G'].map((c) => (f ? { f: f(`'${s.list}'!${c}$${top}:${c}$${last}`), v: start ?? 0, s: style } : { s: style })) as Cell[],
    ];
    const musts = list.filter((r) => r.must).length;
    const second: (Cell | null)[][] = [
      [{ v: s.result, s: S.title }], [],
      ['', s.a, s.b, s.c].map((v) => ({ v, s: S.head })),
      line(s.supplier, undefined, S.input),
      line(s.score, (v) => `IF(COUNT(${v})=0,"",SUMPRODUCT(((${w}="${s.must}")*3+(${w}="${s.nice}"))*${v})/(3*(COUNTIF(${w},"${s.must}")*3+COUNTIF(${w},"${s.nice}"))))`, S.good, ''),
      line(s.missing, (v) => `SUMPRODUCT((${w}="${s.must}")*(${v}=0)*(${v}<>""))`),
      line(s.custom, (v) => `SUMPRODUCT((${w}="${s.must}")*(${v}=1))`),
      line(s.left, (v) => `SUMPRODUCT((${w}="${s.must}")*(${v}=""))`, S.score, musts),
      line(s.first, undefined, S.inputMoney), line(s.three, undefined, S.inputMoney),
      [], [{ v: s.read, s: S.muted }], [], [{ v: 'awsdayoub9.github.io', s: S.small }],
    ];
    save(workbook([
      { name: s.list, rtl, widths: [6, 22, 58, 13, 12, 12, 12, 30], rows: first, merges: ['A1:H1', 'A2:H2'], heights: { 1: 32, 2: 36, 4: 28 }, freeze: 4, landscape: true, lists: [{ range: `D${top}:D${last}`, values: [s.must, s.nice] }, { range: `E${top}:G${last}`, values: ['0', '1', '2', '3'] }] },
      { name: s.result, rtl, widths: [48, 20, 20, 20], rows: second, merges: ['A1:D1', 'A12:D12'], heights: { 1: 32, 12: 40 } },
    ]), `${x.file}.xlsx`);
  });

  for (const el of root.querySelectorAll<HTMLElement>('[data-live]')) el.hidden = false;
  root.classList.add('is-live');
  count();
}
