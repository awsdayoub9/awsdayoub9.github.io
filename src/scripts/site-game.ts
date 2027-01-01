/** The purchase-order game: two rounds over the same six orders. The arithmetic lives in src/data/tools/contract.ts. */
import { lines, over, plannedProfit, type Line } from '../data/tools/contract';
import type { SiteGameCopy } from '../data/tools/site-game';
import { mountStage, still } from './stage/mount';
import { whole } from './subscription';

type First = 'approve' | 'hold';
type Second = 'pass' | 'cut' | 'accept';

const root = document.querySelector<HTMLElement>('[data-game]');
if (root) {
  const x = JSON.parse(root.dataset.game!) as SiteGameCopy;
  const panel = root.querySelector<HTMLElement>('[data-panel]')!;
  const say = root.querySelector<HTMLElement>('[data-say]')!;
  const { stage, tag, clearTags } = mountStage(root.querySelector<HTMLElement>('[data-stage]')!);
  const first: First[] = [];
  const second: Second[] = [];
  let run = 0; // a new run cancels what the old one still had planned

  const put = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k] ?? ''));
  const el = (tagName: string, cls = '', text = '') => { const e = document.createElement(tagName); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, still ? 0 : ms));
  const plural = (o: { one: string; two: string; many: string }, n: number, v: Record<string, string | number> = {}) => put(n === 1 ? o.one : n === 2 ? o.two : o.many, { n, ...v });
  const sum = (list: Line[], f: (l: Line) => number) => list.reduce((s, l) => s + f(l), 0);

  /** Swaps the panel's content; the keyboard stays where it was: on the first button, as soon as there is one. */
  let held = false;
  function keep() {
    const now = document.activeElement;
    if (held && (!now || now === document.body || panel.contains(now))) panel.querySelector<HTMLElement>('button, a')?.focus({ preventScroll: true });
  }
  function show(...content: HTMLElement[]) {
    const now = document.activeElement;
    held = panel.contains(now) || (held && (!now || now === document.body));
    panel.replaceChildren(...content);
    keep();
  }
  function button(text: string, primary: boolean, act: () => void) {
    const b = el('button', `btn ${primary ? 'btn--primary' : 'btn--outline'}`, text) as HTMLButtonElement;
    b.type = 'button';
    b.addEventListener('click', act);
    return b;
  }
  function head(round: 1 | 2, at: number) {
    const h = el('div', 'game__head');
    h.append(el('h3', 'game__round', round === 1 ? x.round1 : x.round2));
    const dots = el('span', 'game__dots');
    dots.setAttribute('role', 'img');
    dots.setAttribute('aria-label', `${x.progress}: ${Math.min(at + 1, lines.length)} / ${lines.length}`);
    lines.forEach((_, i) => dots.append(el('i', i < at ? 'is-done' : i === at ? 'is-now' : '')));
    h.append(dots);
    return h;
  }
  function paper(l: Line, i: number) {
    const p = el('div', 'paper game__order');
    p.append(el('p', 'paper__cap', put(x.order, { i: i + 1, n: lines.length })), el('p', 'paper__name', x.goods[l.part]), el('p', 'game__amount', whole(l.order)));
    return p;
  }
  function stamp(p: HTMLElement, text: string, tone: string) { const s = el('span', `stamp game__stamp game__stamp--${tone}`, text); p.append(s); }

  /** Round one: the sheet as it is kept in most site offices. */
  function sheet(l: Line) {
    const box = el('div', 'xl');
    const bar = el('p', 'xl__bar');
    const name = el('span', '', x.file);
    name.dir = 'auto';
    bar.append(el('i', 'xl__icon'), name);
    const t = el('table', 'xl__grid');
    const rows: [string, string][] = [[x.parts[l.part], ''], [x.budget, whole(l.budget)], [x.paid, whole(l.paid)], [x.left, whole(l.budget - l.paid)]];
    rows.forEach(([k, v], i) => {
      const r = el('tr', i === 3 ? 'is-left' : i === 0 ? 'is-title' : '');
      r.append(el('td', 'xl__n', String(i + 1)));
      r.lastElementChild!.setAttribute('aria-hidden', 'true');
      const th = el('th', '', k);
      th.setAttribute('scope', 'row');
      if (i === 0) th.setAttribute('colspan', '2');
      r.append(th);
      if (i) r.append(el('td', '', v));
      t.append(r);
    });
    box.append(bar, t);
    return box;
  }
  /** Round two: paid, committed, this order and what would go over, on one line. */
  function gauge(l: Line, order = l.order, legend = true) {
    const box = el('div', 'gauge');
    const scale = l.budget * 1.14;
    const part = (cls: string, v: number) => { const s = el('i', `gauge__${cls}`); s.style.setProperty('--v', `${(Math.max(0, v) / scale) * 100}%`); return s; };
    const extra = over(l, order);
    const bar = el('div', 'gauge__bar');
    bar.setAttribute('aria-hidden', 'true');
    bar.append(part('paid', l.paid), part('committed', l.committed - l.paid), part('order', order - extra), part('over', extra));
    const limit = el('i', 'gauge__limit');
    limit.style.setProperty('--v', `${(l.budget / scale) * 100}%`);
    bar.append(limit);
    box.append(bar);
    if (legend) {
      const dl = el('dl', 'gauge__legend');
      const row = (cls: string, k: string, v: number) => { const d = el('div', cls && `is-${cls}`); d.append(el('dt', '', k), el('dd', '', whole(v))); dl.append(d); };
      row('', x.budget, l.budget); row('paid', x.paid, l.paid); row('committed', x.committed, l.committed - l.paid);
      row('left', x.available, l.budget - l.committed); row('order', x.amount, order);
      box.append(dl);
    }
    return box;
  }

  /* ---------- round one ---------- */
  function ask(i: number) {
    const me = run;
    const l = lines[i]!;
    const order = paper(l, i);
    const acts = el('div', 'game__acts');
    const decide = async (d: First) => {
      if (me !== run || first[i]) return;
      first[i] = d;
      for (const b of acts.querySelectorAll('button')) b.setAttribute('aria-disabled', 'true');
      stamp(order, d === 'approve' ? x.stampApproved : x.stampHeld, d === 'approve' ? 'ok' : 'hold');
      if (d === 'hold') stage?.hold(l.part, true); else stage?.set(l.part, 1);
      await wait(720);
      if (me !== run) return;
      if (i + 1 < lines.length) { say.textContent = `${put(x.order, { i: i + 2, n: lines.length })}: ${x.goods[lines[i + 1]!.part]}, ${whole(lines[i + 1]!.order)}`; ask(i + 1); } else reveal();
    };
    acts.append(button(x.approve, true, () => decide('approve')), button(x.hold, false, () => decide('hold')));
    show(head(1, i), sheet(l), order, acts);
  }

  const outcome = () => {
    const blind = lines.filter((l, i) => first[i] === 'approve' && over(l));
    const waiting = lines.filter((l, i) => first[i] === 'hold' && !over(l));
    return { blind, waiting, lost: sum(blind, (l) => over(l)) };
  };
  function counter(from: number, to: number) {
    const box = el('div', 'game__profit');
    const n = el('strong', to < from ? 'is-down' : '', whole(still ? to : from));
    box.append(el('span', '', x.profit), n, el('small', '', put(x.planned, { n: whole(plannedProfit) })));
    return { box, run: () => {
      if (still || from === to) { n.textContent = whole(to); return; }
      const t0 = performance.now();
      const tick = (t: number) => { const k = Math.min(1, (t - t0) / 1100); n.textContent = whole(from + (to - from) * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    } };
  }
  async function reveal() {
    const me = run;
    const { blind, waiting, lost } = outcome();
    const list = el('ul', 'game__rows');
    const title = el('h3', 'game__round', x.arriving);
    show(title, list);
    await wait(700);
    for (const [i, l] of lines.entries()) {
      if (me !== run) return;
      const bad = first[i] === 'approve' && over(l);
      const row = el('li', bad ? 'is-over' : first[i] === 'hold' && !over(l) ? 'is-hold' : '');
      const text = first[i] === 'approve' ? (bad ? put(x.rowOver, { n: whole(over(l)) }) : x.rowOk) : over(l) ? x.rowSaved : x.rowHeld;
      const line = el('p', '');
      line.append(el('b', '', x.parts[l.part]), el('span', '', text));
      row.append(line, gauge(l, first[i] === 'approve' ? l.order : 0, false));
      list.append(row);
      if (bad) { stage?.alarm(l.part, true); tag(l.part, put(x.tagOver, { n: whole(over(l)) }), 'over'); }
      await wait(480);
    }
    if (me !== run) return;
    const c = counter(plannedProfit, plannedProfit - lost);
    const story = el('div', 'game__story');
    if (blind.length) story.append(el('p', '', plural(x.lost, blind.length, { sum: whole(lost) })));
    if (waiting.length) story.append(el('p', '', plural(x.stalled, waiting.length)));
    if (!blind.length && !waiting.length) story.append(el('p', '', x.perfect));
    story.append(el('p', 'game__why', put(x.why, { n: whole(sum(lines, (l) => l.committed - l.paid)) })));
    const acts = el('div', 'game__acts');
    acts.append(button(x.again, true, () => { run++; roundTwo(); }));
    panel.append(c.box, story, acts);
    keep();
    c.run();
    say.textContent = story.textContent;
  }

  /* ---------- round two ---------- */
  function roundTwo() {
    second.length = 0;
    clearTags();
    stage?.complete(false);
    for (const l of lines) { stage?.alarm(l.part, false); stage?.hold(l.part, false); stage?.set(l.part, 0, true); }
    keepInView();
    check(0);
  }
  async function check(i: number) {
    const me = run;
    const l = lines[i]!;
    const extra = over(l);
    const order = paper(l, i);
    const acts = el('div', 'game__acts');
    const screen = el('div', 'check');
    screen.append(el('p', 'check__bar', x.screen), el('p', 'check__name', x.parts[l.part]), gauge(l));
    const word = el('p', `check__word ${extra ? 'is-stop' : 'is-pass'}`, extra ? put(x.stops, { n: whole(extra) }) : x.passes);
    const go = async (d: Second, mark: string, tone: string) => {
      if (me !== run || second[i]) return;
      second[i] = d;
      for (const b of acts.querySelectorAll('button')) b.setAttribute('aria-disabled', 'true');
      stamp(order, mark, tone);
      if (d === 'cut') { order.querySelector('.game__amount')!.textContent = whole(l.order - extra); screen.querySelector('.gauge')!.replaceWith(gauge(l, l.order - extra)); }
      stage?.set(l.part, 1);
      if (d === 'accept') tag(l.part, put(x.tagOver, { n: whole(extra) }), 'hold');
      await wait(d === 'pass' ? 1500 : 1000);
      if (me !== run) return;
      if (i + 1 < lines.length) check(i + 1); else finish();
    };
    if (extra) {
      acts.append(button(put(x.cut, { n: whole(l.order - extra) }), true, () => go('cut', x.stampCut, 'ok')), button(x.accept, false, () => go('accept', x.stampAccepted, 'hold')));
    } else if (still) acts.append(button(x.next, true, () => go('pass', x.stampApproved, 'ok')));
    show(head(2, i), screen, order, word, acts);
    say.textContent = `${x.goods[l.part]}: ${word.textContent}`;
    if (!extra && !still) { await wait(900); go('pass', x.stampApproved, 'ok'); }
  }

  function finish() {
    const { blind, waiting, lost } = outcome();
    const known = sum(lines.filter((_, i) => second[i] === 'accept'), (l) => over(l));
    stage?.complete(true);
    const t = el('table', 'figures game__compare');
    const hr = el('tr');
    x.thead.forEach((h) => { const c = el(h ? 'th' : 'td', '', h); if (h) c.setAttribute('scope', 'col'); hr.append(c); });
    const th = el('thead');
    th.append(hr);
    const tb = el('tbody');
    const row = (name: string, a: number, b: number, badA = false) => {
      const r = el('tr');
      const h = el('th', '', name);
      h.setAttribute('scope', 'row');
      r.append(h, el('td', badA ? 'is-over' : '', whole(a)), el('td', '', whole(b)));
      tb.append(r);
    };
    row(x.rows.asked, lines.length, lines.filter((l) => over(l)).length);
    row(x.rows.blind, lost, 0, lost > 0);
    row(x.rows.known, 0, known);
    row(x.rows.waiting, waiting.length, 0, waiting.length > 0);
    row(x.rows.profit, plannedProfit - lost, plannedProfit - known, blind.length > 0);
    t.append(th, tb);
    const acts = el('div', 'game__acts');
    const wa = el('a', 'btn btn--primary', x.cta) as HTMLAnchorElement;
    wa.href = root!.dataset.wa + encodeURIComponent(put(x.message, { blind: whole(lost) }));
    wa.target = '_blank';
    wa.rel = 'noopener';
    acts.append(wa, button(x.restart, false, () => { run++; start(); keepInView(); }));
    const words = el('p', 'game__words', known ? put(x.endKnown, { n: whole(known) }) : x.endClean);
    show(el('h3', 'game__round', x.endTitle), words, t, acts);
    say.textContent = words.textContent;
  }

  function keepInView() {
    const board = root!.querySelector<HTMLElement>('.game__board')!;
    const top = board.getBoundingClientRect().top;
    if (top < 0) board.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  }
  function start() {
    first.length = 0;
    second.length = 0;
    clearTags();
    stage?.complete(false);
    for (const l of lines) { stage?.alarm(l.part, false); stage?.hold(l.part, false); stage?.set(l.part, 0, true); }
    ask(0);
  }
  root.classList.add('is-live');
  start();
}
