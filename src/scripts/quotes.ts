/** Two ERP quotes: the amounts drive the icebergs, the running total, the verdict and the Excel file. */
import type { ErpCostCopy } from '../data/tools/erp-cost';
import type { Locale } from '../i18n';
import { scene, type Scene } from './berg';
import { after, cost, crossing, items, months, scenarios, yearly, years, type Cost, type Item, type Quote } from './erp-cost';
import { verdict } from './quote-verdict';
import { ice, iceberg, paid, pairs, plot, sea, waves, type Ice } from './sea';
import { whole } from './subscription';
import { S, save, workbook, type Cell } from './xlsx';

const root = document.querySelector<HTMLElement>('[data-quotes]');
if (root) {
  const x = JSON.parse(root.dataset.quotes!) as ErpCostCopy;
  const locale = root.dataset.locale as Locale;
  const rtl = locale === 'ar';
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const one = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const box = one('[data-sea]');
  const view = one<SVGSVGElement>('[data-view]');
  const range = one<HTMLInputElement>('[data-users]');
  const fields = [...root.querySelectorAll<HTMLInputElement>('[data-item][data-quote]')];
  const units = [...root.querySelectorAll<HTMLSelectElement>('[data-per]')];
  const number = (s: string) => {
    const t = s.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[^\d.]/g, '');
    return t === '' ? null : Math.min(Number(t) || 0, 1e8);
  };

  let quotes = scenarios[0]!.quotes.map((q) => ({ ...q })) as [Quote, Quote];
  let two: [Cost, Cost] = [cost(quotes[0], 20), cost(quotes[1], 20)];
  let hot: Item | null = null;

  // ---------- the sea: what is shown runs after what it should be
  let goal: [Ice, Ice] = [ice(quotes[0], two[0], two[1]), ice(quotes[1], two[1], two[0])];
  const shown = goal.map((g) => ({ tip: g.tip, layers: [...g.layers] }));
  let target: Scene = scene(box.clientWidth, box.clientHeight, pairs(goal));
  let scale = target.scale;
  let water = target.water;
  const levels = [...root.querySelectorAll('[data-level]')];
  let frame = 0;
  let last = 0;
  function draw() {
    const now = { ...target, scale, water };
    const art = sea(now, rtl, x);
    one('[data-back]').innerHTML = art.back;
    for (const g of levels) g.setAttribute('transform', art.level);
    one('[data-words]').innerHTML = art.words;
    one('[data-boat]').setAttribute('transform', art.boat);
    const at = rtl ? [target.x[1], target.x[0]] : target.x;
    for (const i of [0, 1] as const) {
      const s = shown[i]!;
      const sum = two[i].total;
      one(`[data-berg="${'ab'[i]}"]`).innerHTML = iceberg({ ...s, ghost: goal[i].ghost }, { scale, at: at[i]!, water, id: 'ab'[i]!, name: x.quotes[i]!, total: sum ? x.total.replace('{n}', whole(sum)) : '', flip: i === 1, hot, phone: target.width < 560, items: x.items, empty: Math.min(target.width * 0.2, target.height * 0.42) ** 2 });
    }
  }
  function step(t: number) {
    const k = still.matches ? 1 : 1 - Math.exp(-Math.min(0.05, Math.max(0, t - last) / 1000) * 7);
    last = t;
    let far = 0;
    const go = (from: number, to: number) => { const v = from + (to - from) * k; far = Math.max(far, Math.abs(to - v) / (Math.abs(to) + 500)); return Math.abs(to - v) < 20 ? to : v; };
    shown.forEach((s, i) => { s.tip = go(s.tip, goal[i]!.tip); s.layers = s.layers.map((v, n) => go(v, goal[i]!.layers[n]!)); });
    scale += (target.scale - scale) * k;
    water += (target.water - water) * k;
    if (far < 0.002 && Math.abs(target.scale / scale - 1) < 0.002 && Math.abs(target.water - water) < 0.3) { scale = target.scale; water = target.water; frame = 0; } else frame = requestAnimationFrame(step);
    draw();
  }
  const run = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); } };
  function aim(jump = false) {
    const wide = target.width;
    target = scene(box.clientWidth, box.clientHeight, pairs(goal));
    view.setAttribute('viewBox', `0 0 ${target.width} ${target.height}`);
    if (wide !== target.width) { const w = waves(target.width); levels[0]!.innerHTML = w.back; levels[1]!.innerHTML = w.front; }
    if (jump) { scale = target.scale; water = target.water; shown.forEach((s, i) => { s.tip = goal[i]!.tip; s.layers = [...goal[i]!.layers]; }); draw(); } else run();
  }
  function point(k: Item | null) {
    if (k === hot) return;
    hot = k;
    for (const r of root!.querySelectorAll<HTMLElement>('[data-row]')) r.classList.toggle('is-hot', r.dataset.row === k);
    draw();
  }

  // ---------- the running total
  const graph = one('[data-paid]');
  const lines = graph.querySelector('svg')!;
  const note = one('[data-paid-tip]');
  let size = [0, 0] as [number, number];
  let month: number | null = null;
  function chart() {
    size = [graph.clientWidth, graph.clientWidth < 560 ? 260 : 300];
    lines.setAttribute('viewBox', `0 0 ${size[0]} ${size[1]}`);
    lines.innerHTML = paid(two, ...size, x);
    cursor();
  }
  function cursor() {
    lines.querySelector('.paid__cursor')?.remove();
    note.hidden = month === null || !two[0].total || !two[1].total;
    if (note.hidden) return;
    const p = plot(two, ...size);
    const at = p.x(month!);
    const sums = two.map((c) => after(c, month!));
    lines.insertAdjacentHTML('beforeend', `<g class="paid__cursor"><path d="M${at} ${p.top}V${p.bottom}"/>${sums.map((n, i) => `<circle class="paid__dot paid__dot--${'ab'[i]}" cx="${at}" cy="${p.y(n)}" r="5"/>`).join('')}</g>`);
    note.querySelector('strong')!.textContent = x.month.replace('{n}', String(month));
    note.querySelectorAll('b').forEach((b, i) => { b.textContent = whole(sums[i]!); });
    const w = note.offsetWidth;
    note.style.transform = `translate(${Math.round(at + 14 + w > size[0] ? at - 14 - w : at + 14)}px, ${Math.round(p.top)}px)`;
  }
  lines.addEventListener('pointermove', (e) => {
    const p = plot(two, ...size);
    month = Math.min(months, Math.max(0, Math.round(((e.clientX - lines.getBoundingClientRect().left - p.left) / (p.right - p.left)) * months)));
    cursor();
  });
  for (const end of ['pointerleave', 'blur']) lines.addEventListener(end, () => { month = null; cursor(); });
  lines.addEventListener('keydown', (e) => {
    const by = { ArrowRight: 1, ArrowLeft: -1, Home: -months, End: months }[e.key];
    if (!by) return;
    e.preventDefault();
    month = Math.min(months, Math.max(0, (month ?? (by > 0 ? -1 : months + 1)) + by));
    cursor();
  });

  // ---------- amounts
  function update(jump = false) {
    const users = Number(range.value);
    two = [cost(quotes[0], users), cost(quotes[1], users)];
    goal = [ice(quotes[0], two[0], two[1]), ice(quotes[1], two[1], two[0])];
    one('[data-users-out]').textContent = String(users);
    range.style.setProperty('--now', `${((users - 1) / (Number(range.max) - 1)) * 100}%`);
    const words = verdict(x, locale, quotes, two, crossing(...two));
    one('[data-say]').textContent = words.main;
    const list = one('[data-missing]');
    list.hidden = !words.missing.length;
    list.replaceChildren(...words.missing.map((m) => { const li = document.createElement('li'); li.textContent = m; return li; }));
    const share = two.map((c) => (c.total ? Math.round((1 - c.per.licence / c.total) * 100) : 0));
    two.forEach((c, i) => {
      one(`[data-first="${i}"]`).textContent = whole(c.first);
      one(`[data-three="${i}"]`).textContent = whole(c.total);
      one(`[data-under="${i}"]`).textContent = `${share[i]}%`;
    });
    view.setAttribute('aria-label', x.picture.replace('{a}', whole(two[0].total)).replace('{b}', whole(two[1].total)).replace('{ha}', String(share[0])).replace('{hb}', String(share[1])));
    one<HTMLButtonElement>('[data-excel]').hidden = !words.ready;
    one('[data-chart]').classList.toggle('is-blank', !two[0].total && !two[1].total);
    const wa = one<HTMLAnchorElement>('[data-wa]');
    const text = words.ready ? x.message.replace('{u}', String(users)).replace('{a}', whole(two[0].total)).replace('{b}', whole(two[1].total)) : x.ask;
    wa.href = wa.href.replace(/text=.*$/, `text=${encodeURIComponent(text)}`);
    aim(jump);
    chart();
  }
  const write = () => {
    for (const f of fields) { const v = quotes[Number(f.dataset.quote) as 0 | 1][f.dataset.item as Item]; f.value = v === null ? '' : whole(v); }
    for (const u of units) u.value = quotes[Number(u.dataset.per) as 0 | 1].per;
  };
  for (const b of root.querySelectorAll<HTMLButtonElement>('[data-case]')) b.addEventListener('click', () => {
    const s = scenarios.find((c) => c.key === b.dataset.case)!;
    quotes = s.quotes.map((q) => ({ ...q })) as [Quote, Quote];
    range.value = String(s.users);
    for (const other of root.querySelectorAll('[data-case]')) other.setAttribute('aria-pressed', String(other === b));
    one('[data-story]').textContent = x.story[s.key as keyof typeof x.story];
    write();
    update();
  });
  range.addEventListener('input', () => update());
  for (const f of fields) {
    f.addEventListener('input', () => { quotes[Number(f.dataset.quote) as 0 | 1][f.dataset.item as Item] = number(f.value); update(); });
    f.addEventListener('focus', () => { f.select(); point(f.dataset.item as Item); });
    f.addEventListener('blur', () => { const v = number(f.value); f.value = v === null ? '' : whole(v); point(null); });
  }
  for (const u of units) u.addEventListener('change', () => { quotes[Number(u.dataset.per) as 0 | 1].per = u.value as Quote['per']; update(); });
  for (const r of root.querySelectorAll<HTMLElement>('[data-row]')) {
    r.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') point(r.dataset.row as Item); });
    r.addEventListener('pointerleave', () => point((document.activeElement as HTMLElement | null)?.dataset.item as Item | undefined ?? null));
  }

  // ---------- the name and the amount of the layer under the pointer
  const tip = one('[data-tip]');
  view.addEventListener('pointermove', (e) => {
    const el = (e.target as Element).closest<SVGElement>('[data-item]');
    const quote = (e.target as Element).closest<SVGElement>('[data-berg]')?.dataset.berg;
    tip.hidden = !el || !quote;
    point((el?.dataset.item as Item | undefined) ?? null);
    if (!el || !quote) return;
    const i = quote === 'a' ? 0 : 1;
    const k = el.dataset.item as Item;
    const amount = two[i].per[k];
    const gone = quotes[i][k] === null;
    tip.querySelector('strong')!.textContent = gone ? x.unknown : whole(amount);
    tip.querySelector('span')!.textContent = gone ? x.items[k] : `${x.items[k]}${rtl ? '، ' : ', '}${x.share.replace('{p}', String(Math.round((amount / two[i].total) * 100)))}`;
    const b = box.getBoundingClientRect();
    tip.style.transform = `translate(${Math.round(Math.min(Math.max(e.clientX - b.left - tip.offsetWidth / 2, 8), b.width - tip.offsetWidth - 8))}px, ${Math.round(Math.max(e.clientY - b.top - tip.offsetHeight - 16, 8))}px)`;
  });
  view.addEventListener('pointerleave', () => { tip.hidden = true; point(null); });

  // ---------- Excel
  one('[data-excel]').addEventListener('click', () => {
    const users = Number(range.value);
    const [byUser, byCompany] = x.perNote.split(rtl ? '، أو ' : ', or ');
    const per = (q: Quote) => (q.per === 'user' ? byUser! : byCompany!);
    const first = 6;
    const end = first + items.length - 1;
    const rows: (Cell | null)[][] = [
      [{ v: x.title, s: S.title }], [{ v: new Date().toISOString().slice(0, 10), s: S.muted }],
      [{ v: x.users, s: S.text }, { v: users, s: S.input }], [],
      [x.item, x.thKind, ...x.quotes, ...x.quotes.map((q) => `${q}: ${x.thOver}`)].map((v) => ({ v, s: S.head })),
      ...items.map((k, n) => {
        const r = first + n;
        const kind = k === 'licence' ? (quotes[0].per === quotes[1].per ? per(quotes[0]) : quotes.map((q, i) => `${x.quotes[i]}: ${per(q)}`).join(' / ')) : yearly.includes(k) ? x.yearly : x.once;
        return [
          { v: x.items[k], s: S.text }, { v: kind, s: S.text },
          ...quotes.map((q) => (q[k] === null ? { s: S.inputMoney } : { v: q[k]!, s: S.inputMoney })),
          ...quotes.map((q, i) => ({ f: `${'CD'[i]}${r}${k === 'licence' && q.per === 'user' ? '*$B$3*12' : ''}${yearly.includes(k) ? `*${years}` : ''}`, v: two[i as 0 | 1].per[k], s: S.money })),
        ] as Cell[];
      }),
      [{ v: x.three, s: S.sumText }, ...[1, 2, 3].map(() => ({ s: S.sumText })), ...two.map((c, i) => ({ f: `SUM(${'EF'[i]}${first}:${'EF'[i]}${end})`, v: c.total, s: S.sum }))],
      [{ v: x.first, s: S.text }, ...[1, 2, 3].map(() => ({ s: S.text })), ...two.map((c, i) => { const at = 'EF'[i]; return { f: `${at}${end + 1}-(${items.map((k, n) => (yearly.includes(k) ? `${at}${first + n}` : '')).filter(Boolean).join('+')})*${years - 1}/${years}`, v: c.first, s: S.money }; })],
      [{ v: x.under, s: S.text }, ...[1, 2, 3].map(() => ({ s: S.text })), ...two.map((c, i) => ({ f: `IF(${'EF'[i]}${end + 1}=0,0,1-${'EF'[i]}${first}/${'EF'[i]}${end + 1})`, v: 1 - c.per.licence / c.total, s: S.percent }))],
      [], [{ v: x.fileNote, s: S.muted }], [{ v: 'awsdayoub9.github.io', s: S.small }],
    ];
    const foot = end + 5;
    save(workbook([{ name: x.sheet, rtl, widths: [26, 22, 18, 18, 22, 22], rows, merges: ['A1:F1', `A${foot}:F${foot}`], heights: { 1: 32, 5: 34, [foot]: 36 }, landscape: true }]), `${x.file}.xlsx`);
  });

  one('[data-cases]').hidden = false;
  one<HTMLFieldSetElement>('.quotes__form').disabled = false;
  root.classList.add('is-live');
  write();
  update(true);
  let was = '';
  new ResizeObserver(() => {
    const is = `${box.clientWidth} ${box.clientHeight} ${graph.clientWidth}`;
    if (is !== was) { was = is; aim(true); chart(); }
  }).observe(root);
  // the water rests while nobody looks at it
  new IntersectionObserver(([e]) => box.classList.toggle('is-seen', e!.isIntersecting)).observe(box);
}
