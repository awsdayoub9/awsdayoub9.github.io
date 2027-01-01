/** The live progress claim: sliders, the building, the certificate, the history and the Excel file. */
import { lines } from '../data/tools/contract';
import type { ProgressClaimCopy } from '../data/tools/progress-claim';
import { claim, lastMonth, planned, type Claim, type Rates } from './claim';
import { mountStage } from './stage/mount';
import { whole } from './subscription';
import { money } from './three-way-match';
import { col, S, save, workbook, type Cell } from './xlsx';

const root = document.querySelector<HTMLElement>('[data-claim]');
if (root) {
  const { x, parts } = JSON.parse(root.dataset.claim!) as { x: ProgressClaimCopy; parts: string[] };
  const one = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const items = [...root.querySelectorAll<HTMLElement>('[data-item]')];
  const ranges = items.map((i) => i.querySelector<HTMLInputElement>('[data-range]')!);
  const fields = items.map((i) => i.querySelector<HTMLInputElement>('[data-value]')!);
  const { stage } = mountStage(one('[data-stage]'));
  const number = (s: string) => Math.max(0, Number(s.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[^\d.]/g, '')) || 0);

  let month = 3;
  let no = 3;
  let before = planned(2);
  let issued = false;
  let history: { no: number; net: number }[] = [1, 2].map((m) => ({ no: m, net: claim(lines.map((l) => l.price), planned(m), planned(m - 1), { advance: 10, retention: 10, vat: 15 }).net }));
  const values = () => fields.map((f) => number(f.value));
  const now = () => ranges.map((r) => Number(r.value));
  const rates = (): Rates => Object.fromEntries(['advance', 'retention', 'vat'].map((k) => [k, Math.min(100, Math.max(0, one<HTMLInputElement>(`[data-rate="${k}"]`).valueAsNumber || 0))])) as unknown as Rates;

  function update(jump = false) {
    const p = now();
    const rate = rates();
    const c = claim(values(), p, before, rate);
    items.forEach((el, i) => {
      el.style.setProperty('--now', `${p[i]}%`);
      el.style.setProperty('--was', `${before[i]}%`);
      el.querySelector('output')!.textContent = `${p[i]}%`;
      ranges[i]!.setAttribute('aria-description', x.was.replace('{n}', String(before[i])));
      stage?.set(lines[i]!.part, p[i]! / 100, jump);
    });
    const all = p.every((v) => v === 100);
    stage?.complete(all);
    for (const dd of root!.querySelectorAll<HTMLElement>('[data-row]')) dd.textContent = money(c[dd.dataset.row as keyof Claim]);
    one('[data-label="recovery"]').textContent = x.rows.recovery.replace('{n}', String(rate.advance));
    one('[data-label="vat"]').textContent = x.rows.vat.replace('{n}', String(rate.vat));
    one('[data-label="retention"]').textContent = x.rows.retention.replace('{n}', String(rate.retention));
    for (const dd of root!.querySelectorAll<HTMLElement>('[data-fact]')) dd.textContent = whole(c[dd.dataset.fact as keyof Claim]);
    one('[data-title]').textContent = x.paper.replace('{n}', String(no));
    one('[data-month]').textContent = x.example.replace('{n}', String(month));
    one('[data-done]').textContent = `${x.done}: ${Math.round(c.done)}%`;
    const stamp = one('[data-stamp]');
    stamp.textContent = issued ? (all ? x.stampFinal : x.stampIssued) : x.stampDraft;
    one('[data-paper]').classList.toggle('is-issued', issued);
    const nothing = c.work <= 0;
    one<HTMLButtonElement>('[data-issue]').disabled = issued || nothing;
    const pass = one<HTMLButtonElement>('[data-pass]');
    pass.textContent = all && issued ? x.restart : x.month;
    pass.disabled = month >= lastMonth && !(all && issued);
    pass.classList.toggle('btn--primary', issued);
    pass.classList.toggle('btn--outline', !issued);
    const end = one('[data-end]');
    end.hidden = !(all && issued);
    if (!end.hidden) end.textContent = x.finished.replace('{n}', whole(c.held));
    return c;
  }
  function drawHistory(fresh = false) {
    const box = one('[data-history]');
    const list = box.querySelector('ol')!;
    box.hidden = false;
    const most = Math.max(...history.map((h) => h.net), 1);
    list.replaceChildren(...history.map((h, i) => {
      const li = document.createElement('li');
      li.style.setProperty('--h', String(Math.max(0.03, h.net / most)));
      if (fresh && i === history.length - 1) li.className = 'is-new';
      li.innerHTML = '<i aria-hidden="true"></i><span aria-hidden="true"></span><b class="sr-only"></b>';
      li.querySelector('span')!.textContent = String(h.no);
      li.querySelector('b')!.textContent = x.entry.replace('{i}', String(h.no)).replace('{n}', whole(h.net));
      li.title = li.querySelector('b')!.textContent!;
      return li;
    }));
  }

  /** Opens the next claim: what was issued becomes "earlier". */
  function next() {
    if (!issued) return;
    before = now();
    issued = false;
    no++;
  }
  ranges.forEach((r, i) => r.addEventListener('input', () => {
    next();
    if (Number(r.value) < before[i]!) r.value = String(before[i]);
    update();
  }));
  fields.forEach((f) => {
    f.addEventListener('input', () => update());
    f.addEventListener('focus', () => f.select());
    f.addEventListener('blur', () => { f.value = whole(number(f.value)); });
  });
  for (const r of root.querySelectorAll<HTMLInputElement>('[data-rate]')) r.addEventListener('input', () => update());

  one('[data-issue]').addEventListener('click', () => {
    const c = update();
    issued = true;
    history.push({ no, net: c.net });
    update();
    drawHistory(true);
    one('[data-say]').textContent = x.said.replace('{i}', String(no)).replace('{n}', whole(c.net));
    one('[data-pass]').focus({ preventScroll: true });
  });
  one('[data-pass]').addEventListener('click', () => {
    if (now().every((v) => v === 100) && issued) {
      month = 1; no = 1; before = planned(0); issued = false; history = [];
      planned(1).forEach((v, i) => { ranges[i]!.value = String(v); });
      update(true);
      one('[data-history]').hidden = true;
      return;
    }
    next();
    month = Math.min(lastMonth, month + 1);
    planned(month).forEach((v, i) => { ranges[i]!.value = String(Math.max(v, before[i]!, Number(ranges[i]!.value))); });
    update();
  });

  one('[data-excel]').addEventListener('click', () => {
    const v = values();
    const p = now();
    const rate = rates();
    const c = claim(v, p, before, rate);
    const top = 5;
    const last = top + v.length - 1;
    const total = last + 1;
    const rows: (Cell | null)[][] = [
      [{ v: x.paper.replace('{n}', String(no)), s: S.title }],
      [{ v: new Date().toISOString().slice(0, 10), s: S.muted }],
      [],
      [x.thItem, x.value, x.thNow, x.thTo, x.thPrev, x.thPrevValue, x.thThis].map((t) => ({ v: t, s: S.head })),
      ...v.map((value, i) => {
        const r = top + i;
        return [
          { v: parts[i]!, s: S.input }, { v: value, s: S.inputMoney }, { v: p[i]! / 100, s: S.inputPercent }, { f: `B${r}*C${r}`, v: (value * p[i]!) / 100, s: S.money },
          { v: before[i]! / 100, s: S.inputPercent }, { f: `B${r}*E${r}`, v: (value * before[i]!) / 100, s: S.money }, { f: `D${r}-F${r}`, v: (value * (p[i]! - before[i]!)) / 100, s: S.money },
        ] as Cell[];
      }),
      [{ v: '', s: S.sumText }, { f: `SUM(B${top}:B${last})`, v: c.contract, s: S.sum }, { f: `IF(B${total}=0,0,D${total}/B${total})`, v: c.done / 100, s: S.good }, { f: `SUM(D${top}:D${last})`, v: c.toDate, s: S.sum }, { v: '', s: S.sumText }, { f: `SUM(F${top}:F${last})`, v: c.previous, s: S.sum }, { f: `SUM(G${top}:G${last})`, v: c.work, s: S.sum }],
      [],
    ];
    const start = total + 2;
    const plain = (s: string) => s.replace(/\s*\(\{n\}%\)/, '');
    const line = (text: string, f: string, value: number, pct?: number, strong = false): (Cell | null)[] => [
      { v: text, s: strong ? S.sumText : S.text }, ...[1, 2, 3, 4].map(() => ({ s: strong ? S.sumText : S.text })), pct === undefined ? { s: strong ? S.sumText : S.text } : { v: pct / 100, s: S.inputPercent }, { f, v: value, s: strong ? S.sum : S.money },
    ];
    rows.push(
      line(plain(x.rows.work), `G${total}`, c.work),
      line(plain(x.rows.recovery), `-G${start}*F${start + 1}`, -c.recovery, rate.advance),
      line(plain(x.rows.taxable), `G${start}+G${start + 1}`, c.taxable, undefined, true),
      line(plain(x.rows.vat), `G${start + 2}*F${start + 3}`, c.vat, rate.vat),
      line(plain(x.rows.invoice), `G${start + 2}+G${start + 3}`, c.invoice, undefined, true),
      line(plain(x.rows.retention), `-G${start}*F${start + 5}`, -c.retention, rate.retention),
      line(plain(x.rows.net), `G${start + 4}+G${start + 5}`, c.net, undefined, true),
      [], [{ v: 'awsdayoub9.github.io', s: S.small }],
    );
    const merges = Array.from({ length: 7 }, (_, i) => `A${start + i}:${col(4)}${start + i}`);
    save(workbook([{ name: `${x.sheet} ${no}`, rtl: root!.dataset.locale === 'ar', widths: [30, 18, 13, 18, 13, 18, 18], rows, merges: ['A1:G1', ...merges], heights: { 1: 32, 4: 32 }, landscape: true }]), `${x.file}-${no}.xlsx`);
  });

  one<HTMLFieldSetElement>('.claim__items').disabled = false;
  for (const s of ['[data-acts]', '[data-excel]']) one(s).hidden = false;
  root.classList.add('is-live');
  update(true);
  drawHistory();
}
