/**
 * Behaviour of the articles: the document cycle (tabs, the missing document), the three-way match, the subscription
 * cost and the tick lists.
 * Everything it touches is readable without it.
 */
import { subscription, whole } from './subscription';
import { matchInvoice, money, reasonText, type MatchValues } from './three-way-match';

const all = <T extends Element>(root: ParentNode, sel: string) => [...root.querySelectorAll<T>(sel)];
const rtl = document.documentElement.dir === 'rtl';

/* ---------- a row of links to blocks of the page becomes tabs ---------- */
function tabs(bar: HTMLElement, onShow?: (panel: HTMLElement) => void) {
  const links = all<HTMLAnchorElement>(bar, 'a');
  const panelOf = (a: HTMLAnchorElement) => document.getElementById(a.hash.slice(1))!;
  const show = (a: HTMLAnchorElement, focus = false) => {
    for (const l of links) {
      const on = l === a;
      l.setAttribute('aria-selected', String(on));
      l.tabIndex = on ? 0 : -1;
      panelOf(l).hidden = !on;
    }
    if (focus) a.focus();
    onShow?.(panelOf(a));
  };
  bar.hidden = false;
  bar.setAttribute('role', 'tablist');
  if (bar.dataset.label) bar.setAttribute('aria-label', bar.dataset.label);
  links.forEach((a, i) => {
    const panel = panelOf(a);
    a.id ||= `${panel.id}-tab`;
    a.setAttribute('role', 'tab');
    a.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', a.id);
    a.addEventListener('click', (e) => { e.preventDefault(); show(a); });
    a.addEventListener('keydown', (e) => {
      const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
      const to = step ? links[(i + step + links.length) % links.length] : e.key === 'Home' ? links[0] : e.key === 'End' ? links.at(-1) : e.key === ' ' ? a : undefined;
      if (to) { e.preventDefault(); show(to, true); }
    });
  });
  show(links[0]);
  return { show, links, panelOf };
}

/* ---------- document cycle ---------- */
const cycle = document.querySelector<HTMLElement>('[data-cycle]');
if (cycle) {
  const cycles = tabs(cycle.querySelector<HTMLElement>('[data-tabs="cycles"]')!);
  const chains = all<HTMLElement>(cycle, '[data-tabs="documents"]').map((bar) => tabs(bar));
  for (const chain of chains) {
    chain.links.forEach((link, i) => {
      const sheet = chain.panelOf(link);
      const without = sheet.querySelector<HTMLElement>('[data-without]')!;
      const remove = sheet.querySelector<HTMLButtonElement>('[data-remove]')!;
      without.hidden = true;
      remove.hidden = false;
      remove.addEventListener('click', () => {
        const gone = sheet.classList.toggle('is-missing');
        remove.textContent = (gone ? remove.dataset.on : remove.dataset.off)!;
        without.hidden = !gone;
        link.classList.toggle('is-missing', gone);
      });
      const steps = sheet.querySelector<HTMLElement>('[data-steps]')!;
      steps.hidden = false;
      all<HTMLButtonElement>(steps, 'button').forEach((b) => b.addEventListener('click', () => chain.show(chain.links[i + Number(b.dataset.step)], true)));
    });
  }
  cycle.classList.add('is-ready');
  /** A link such as #goods-receipt, from this page or another one, opens that document. */
  const openHash = () => {
    const id = location.hash.slice(1);
    const track = id && document.getElementById(id)?.closest('.cycle__track');
    if (!track) return;
    cycles.show(cycles.links.find((l) => cycles.panelOf(l) === track)!);
    for (const chain of chains) { const l = chain.links.find((a) => a.hash === `#${id}`); if (l) chain.show(l); }
    cycle.scrollIntoView();
  };
  addEventListener('hashchange', openHash);
  openHash();
}

/* ---------- three-way match ---------- */
const match = document.querySelector<HTMLElement>('[data-match]');
if (match) {
  const texts = JSON.parse(match.dataset.texts!) as Record<string, string>;
  const inputs = all<HTMLInputElement>(match, 'input');
  const cases = match.querySelector<HTMLElement>('[data-cases]')!;
  const buttons = all<HTMLButtonElement>(cases, 'button');
  const el = (name: string) => match.querySelector<HTMLElement>(`[data-${name}]`)!;
  const draw = () => {
    const values = inputs.map((i) => Math.max(0, Number(i.value) || 0)) as unknown as MatchValues;
    const r = matchInvoice(values);
    el('result').dataset.verdict = r.hold ? 'hold' : 'pay';
    el('stamp').textContent = r.hold ? texts.hold : texts.pay;
    el('reasons').replaceChildren(...r.reasons.map((q) => Object.assign(document.createElement('li'), { textContent: reasonText(texts[q.key], q.key, q.n) })));
    el('asked').textContent = money(r.asked);
    el('supported').textContent = money(r.supported);
    el('difference').textContent = money(r.asked - r.supported);
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.values === values.join(' ')));
  };
  cases.hidden = false;
  for (const b of buttons) b.addEventListener('click', () => { b.dataset.values!.split(' ').forEach((v, i) => { inputs[i].value = v; }); draw(); });
  for (const i of inputs) i.addEventListener('input', draw);
  draw();
}

/* ---------- subscription cost ---------- */
const cost = document.querySelector<HTMLElement>('[data-cost]');
if (cost) {
  const { usd, sar, rate } = JSON.parse(cost.dataset.cost!) as { usd: string; sar: string; rate: number };
  const inputs = all<HTMLInputElement>(cost, 'input');
  const cases = cost.querySelector<HTMLElement>('[data-cases]')!;
  const buttons = all<HTMLButtonElement>(cases, 'button');
  const draw = () => {
    const [users, first, list] = inputs.map((i) => Math.max(0, Number(i.value) || 0));
    const r = subscription(users, first, list);
    for (const k of ['year', 'after', 'three'] as const) {
      cost.querySelector(`[data-usd="${k}"]`)!.textContent = usd.replace('{n}', whole(r[k]));
      cost.querySelector(`[data-sar="${k}"]`)!.textContent = sar.replace('{n}', whole(r[k] * rate));
    }
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.values === `${first} ${list}`));
  };
  cases.hidden = false;
  cost.querySelector('fieldset')!.disabled = false;
  for (const b of buttons) b.addEventListener('click', () => { [inputs[1].value, inputs[2].value] = b.dataset.values!.split(' '); draw(); });
  for (const i of inputs) i.addEventListener('input', draw);
  draw();
}

/* ---------- tick lists: Markdown task lists that remember their ticks in this browser ---------- */
const boxes = all<HTMLInputElement>(document, '.doc-body li > input[type="checkbox"]');
const bar = document.querySelector<HTMLElement>('[data-checklist]');
if (boxes.length && bar) {
  const key = `checklist:${location.pathname.replace(/^\/ar\//, '/')}`;
  let ticked = new Set<number>();
  try { ticked = new Set(JSON.parse(localStorage.getItem(key) ?? '[]')); } catch { /* storage switched off: the list works, it just forgets */ }
  const count = bar.querySelector<HTMLElement>('[data-count]')!;
  const draw = () => { count.textContent = bar.dataset.progress!.replace('{done}', String(ticked.size)).replace('{total}', String(boxes.length)); };
  const save = () => { try { if (ticked.size) localStorage.setItem(key, JSON.stringify([...ticked])); else localStorage.removeItem(key); } catch { /* same */ } draw(); };
  boxes.forEach((box, i) => {
    const li = box.parentElement!;
    const label = document.createElement('label');
    const text = document.createElement('span');
    text.append(...[...li.childNodes].filter((n) => n !== box));
    label.append(box, text);
    li.append(label);
    box.disabled = false;
    box.checked = ticked.has(i);
    box.addEventListener('change', () => { if (box.checked) ticked.add(i); else ticked.delete(i); save(); });
  });
  bar.querySelector('button')!.addEventListener('click', () => { ticked.clear(); boxes.forEach((b) => { b.checked = false; }); save(); });
  boxes[0].closest('ul')!.before(bar);
  bar.hidden = false;
  draw();
}
