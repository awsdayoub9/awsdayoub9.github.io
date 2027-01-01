/** The test «do we need an ERP?»: one question at a time beside the map, then the result. */
import { keys, level, limits, most, type ErpTestCopy } from '../data/tools/erp-test';
import { createChaos } from './chaos';

const root = document.querySelector<HTMLElement>('[data-test]');
if (root) {
  const x = JSON.parse(root.dataset.test!) as ErpTestCopy;
  const rtl = root.dataset.locale === 'ar';
  const one = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const cards = [...root.querySelectorAll<HTMLFieldSetElement>('[data-question]')];
  const chosen: (number | null)[] = keys.map(() => null);
  const canvas = one<HTMLCanvasElement>('canvas');
  const map = createChaos(canvas, x, rtl);
  const points = () => keys.map((k, i) => (chosen[i] === null ? 0 : x.questions[k].a[chosen[i]!]![1]));
  let at = 0;

  function caption(joined = false) {
    one('[data-count]').textContent = joined ? x.joined : map.count ? x.count.replace('{n}', String(map.count)) : x.calm;
  }
  function show(i: number, focus = true) {
    at = i;
    const end = i >= keys.length;
    cards.forEach((c, n) => { c.hidden = n !== i; });
    one('[data-result]').hidden = !end;
    one('[data-nav]').hidden = i === 0;
    one('[data-back]').hidden = end;
    one('[data-again]').hidden = !end;
    one('[data-view]').hidden = !end || map.count === 0;
    one('[data-steps]').style.setProperty('--now', String(Math.min(i, keys.length) / keys.length));
    if (!end) map.order(false);
    if (focus) (end ? one('[data-result] h3') : cards[i]!.querySelector<HTMLElement>('legend')!).focus({ preventScroll: true });
  }
  function view(order: boolean) {
    map.order(order);
    caption(order);
    for (const b of root!.querySelectorAll<HTMLButtonElement>('[data-view] button')) b.setAttribute('aria-pressed', String((b.dataset.order === '1') === order));
  }
  function finish() {
    const p = points();
    const r = level(p);
    const text = x.results[r.level];
    const plain = limits.find(([, to]) => r.score <= to)![0];
    const box = one('[data-result]');
    box.dataset.level = r.level;
    box.querySelector('h3')!.textContent = text.title;
    box.querySelector('[data-text]')!.textContent = plain === r.level ? text.text : x.small;
    box.querySelector('[data-points]')!.textContent = x.points.replace('{n}', String(r.score));
    one('[data-meter]').style.setProperty('--at', `${(r.score / most) * 100}%`);
    for (const li of box.querySelectorAll<HTMLElement>('[data-zone]')) li.classList.toggle('is-here', li.dataset.zone === r.level);
    const heavy = keys.filter((_, i) => p[i] === 2);
    const why = box.querySelector<HTMLElement>('[data-why]')!;
    why.hidden = !heavy.length;
    why.querySelector('ul')!.replaceChildren(...heavy.slice(0, 3).map((k) => { const li = document.createElement('li'); li.textContent = x.questions[k].why; return li; }));
    box.querySelector('.test__todo')!.replaceChildren(...text.steps.map((s) => { const li = document.createElement('li'); li.textContent = s; return li; }));
    const wa = box.querySelector<HTMLAnchorElement>('[data-wa]')!;
    const weighs = heavy.length ? x.weighs.replace('{list}', heavy.slice(0, 3).map((k) => x.questions[k].short).join(rtl ? '، ' : ', ')) : '';
    wa.href = wa.href.replace(/text=.*$/, `text=${encodeURIComponent(x.message.replace('{n}', String(r.score)).replace('{r}', text.title).replace('{w}', weighs))}`);
    show(keys.length);
    view(false);
    // the tangle stays a moment before one system takes it
    if (r.level === 'edge' || r.level === 'yes') setTimeout(() => { if (at >= keys.length) view(true); }, 1400);
  }

  cards.forEach((card, i) => {
    card.querySelectorAll<HTMLInputElement>('input').forEach((input, n) => {
      const take = () => {
        chosen[i] = n;
        input.checked = true;
        map.answer(i, points()[i]!);
        caption();
      };
      input.addEventListener('change', take);
      // a click or Enter answers and moves on; the arrow keys only choose
      const go = () => { take(); setTimeout(() => { if (at === i) { if (i + 1 < keys.length) show(i + 1); else finish(); } }, 380); };
      input.addEventListener('click', (e) => { if (e.detail > 0 || (e as PointerEvent).pointerType) go(); });
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
  });
  one('[data-back]').addEventListener('click', () => show(Math.max(0, at - 1)));
  one('[data-again]').addEventListener('click', () => {
    chosen.fill(null);
    for (const i of root!.querySelectorAll<HTMLInputElement>('input')) i.checked = false;
    keys.forEach((_, i) => map.answer(i, 0));
    caption();
    show(0);
  });
  for (const b of root.querySelectorAll<HTMLButtonElement>('[data-view] button')) b.addEventListener('click', () => view(b.dataset.order === '1'));
  root.classList.add('is-live');
  caption();
  show(0, false);
}
