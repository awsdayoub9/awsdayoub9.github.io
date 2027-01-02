/**
 * The story of the living company on the home page: what a sale, a purchase and a switched-off system do to the stock, the
 * revenue and the books. The pictures are in company/scene.ts, the figures in src/data/company.ts.
 */
import { createCompany, SPOTS, type Company, type Spot } from './company/scene';
import { figure, LOT, LOW, PRICE, purchase, ROOM, sale, START, type Line } from '../data/company';
import type { Dict } from '../i18n';

const root = document.querySelector<HTMLElement>('[data-company]');
if (root) {
  const x = JSON.parse(root.dataset.company!) as Dict['company'];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const part = <T extends HTMLElement = HTMLElement>(name: string) => root.querySelector<T>(`[data-${name}]`)!;
  const stage = part('stage');
  const canvas = stage.querySelector('canvas')!;
  const say = part('say');
  const pause = part<HTMLButtonElement>('pause');
  const hint = part('hint');
  const steps = [...part('steps').children] as HTMLElement[];
  const tags = new Map([...root.querySelectorAll<HTMLElement>('[data-spot]')].map((el) => [el.dataset.spot as Spot, el]));

  const fill = (s: string, v: Record<string, string | number> = {}) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k] ?? ''));
  const rules = new Intl.PluralRules(document.documentElement.lang);
  const count = (forms: Record<string, string>, n: number) => fill((n === 0 ? forms.zero : forms[rules.select(n)]) ?? forms.other!, { n });
  const tell = (text: string, v?: Record<string, string | number>) => { say.textContent = fill(text, v); };

  let company: Company;
  let orders = 0;
  let book = START;
  let income = 0;
  let on = true;

  // ---------- what the page shows ----------
  function label(spot: Spot, text: string, bad = false) {
    const el = tags.get(spot)!;
    const b = el.querySelector('b')!;
    el.classList.toggle('is-bad', bad);
    if (b.textContent === text) return;
    b.textContent = text;
    el.classList.remove('is-new');
    void el.offsetWidth; // restarts the small jump of a figure that changed
    el.classList.add('is-new');
  }
  function numbers(real = company.count()) {
    label('shop', count(x.orders, orders));
    label('store', real === book ? count(x.items, real) : fill(x.gap, { book, real }), real !== book);
    label('office', fill(x.money, { n: figure(income) }));
    company.alarm(real !== book);
  }
  const chain = (names: string[]) => steps.forEach((el, i) => { el.className = ''; el.textContent = names[i]!; });
  const mark = (i: number, ok = true) => { steps[i]!.className = ok ? 'is-done' : 'is-lost'; };
  function post(lines: Line[]) {
    part('entry').replaceChildren(...lines.map(([side, account, amount]) => {
      const row = document.createElement('tr');
      row.className = `is-${side}`;
      for (const [tag, text] of [['td', x[side]], ['th', x.accounts[account]], ['td', figure(amount)]] as const) row.append(Object.assign(document.createElement(tag), { textContent: text }));
      row.children[1]!.setAttribute('scope', 'row');
      return row;
    }));
  }

  // ---------- a sale ----------
  async function sell() {
    chain(x.sale);
    if (company.count() === 0) {
      await company.customerIn();
      tell(book > 0 ? x.say.lost : x.say.empty, { n: book });
      mark(0, false);
      await company.customerOut();
      return;
    }
    tell(x.say.customer);
    await company.customerIn();
    orders++;
    numbers();
    if (!on) { await sellOnPaper(); return; }
    mark(0);
    tell(x.say.recorded);
    await company.toSystem('shop');
    company.customerOut();
    tell(x.say.shared);
    await Promise.all([issue(), invoice()]);
    tell(x.say.sold);
    if (company.count() > LOW) return;
    await company.play(0.6);
    tell(x.say.low, { n: company.count() });
    await company.toSystem('store');
    await company.play(0.7);
    await buy();
  }
  async function issue() {
    await company.fromSystem('store');
    const loaded = company.load();
    book--;
    numbers();
    await loaded;
    mark(1);
    await company.deliver();
  }
  async function invoice() {
    await company.fromSystem('office');
    mark(2);
    income += PRICE;
    const shown = company.document(0.09);
    await company.play(0.5);
    numbers();
    mark(3);
    post(sale);
    await shown;
  }
  async function sellOnPaper() {
    tell(x.say.paper);
    company.note();
    mark(0);
    company.customerOut();
    await company.play(0.5);
    await company.load();
    numbers();
    mark(1, false);
    tell(x.say.unseen);
    await Promise.all([company.deliver(), company.play(1.2)]);
    mark(2, false);
    mark(3, false);
    tell(x.say.nobill);
  }

  // ---------- a purchase ----------
  async function buy() {
    if (ROOM - company.count() < LOT) { tell(x.say.full); return; }
    chain(x.purchase);
    await company.supplierIn();
    mark(0);
    if (!on) {
      tell(x.say.untold);
      let real = company.count();
      await company.unload(() => numbers(++real));
      numbers();
      for (const i of [1, 2, 3]) mark(i, false);
      await company.supplierOut();
      return;
    }
    tell(x.say.supplier);
    await company.unload(() => { book++; numbers(book); });
    numbers();
    mark(1);
    await company.toSystem('store');
    await Promise.all([company.fromSystem('office'), company.supplierOut()]);
    mark(2);
    await company.document(-0.05);
    mark(3);
    post(purchase);
    tell(x.say.bought);
  }

  // ---------- the switch ----------
  async function toggle(button: HTMLElement) {
    on = !on;
    button.setAttribute('aria-checked', String(on));
    root!.classList.toggle('is-off', !on);
    company.system(on);
    chain(x.sale);
    if (!on) { part('entry').replaceChildren(); tell(x.say.off); await company.play(0.6); return; }
    const gap = company.count() !== book;
    await company.play(0.8);
    book = company.count();
    numbers();
    tell(gap ? x.say.counted : x.say.back);
  }

  // ---------- one thing at a time; of the clicks made meanwhile the last one counts ----------
  let busy = false;
  let next: (() => Promise<void>) | null = null;
  async function go(act: () => Promise<void>) {
    if (busy) { next = act; return; }
    busy = true;
    await act();
    busy = false;
    if (next) { const then = next; next = null; go(then); }
  }

  const started = new Promise<void>((done) => {
    const start = () => {
      company = createCompany(canvas, {
        still,
        after(place) {
          for (const [spot, el] of tags) {
            const { x: left, y: top } = place(SPOTS[spot]);
            const half = el.offsetWidth / 2 + 4;
            el.style.transform = `translate(${Math.min(stage.clientWidth - half, Math.max(half, left)).toFixed(1)}px, ${Math.max(el.offsetHeight + 4, top).toFixed(1)}px) translate(-50%, -100%)`;
          }
        },
        ready() { root!.classList.add('is-live'); done(); },
        lost() {
          canvas.hidden = pause.hidden = hint.hidden = true;
          const picture = new Image();
          picture.className = 'company__poster';
          picture.alt = canvas.getAttribute('aria-label')!;
          const theme = () => { picture.src = `/images/company-${document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'}.webp`; };
          theme();
          new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
          stage.prepend(picture);
          root!.classList.add('is-flat');
        },
      });
      numbers();
    };
    canvas.hidden = false;
    // the text of the page comes first
    if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1500 }); else setTimeout(start, 200);
  });

  let used = false;
  const acts: Record<string, (button: HTMLElement) => Promise<void>> = { sell, buy, system: toggle };
  for (const button of root.querySelectorAll<HTMLButtonElement>('[data-act]')) button.addEventListener('click', async () => {
    used = true;
    say.setAttribute('role', 'status'); // read aloud from now on, not while the page plays by itself
    await started;
    const { top, bottom } = stage.getBoundingClientRect();
    if (top + (bottom - top) * 0.6 < 0) stage.scrollIntoView({ block: 'start' });
    go(() => acts[button.dataset.act!]!(button));
  });
  canvas.addEventListener('pointerdown', () => hint.classList.add('is-seen'), { once: true });
  canvas.addEventListener('keydown', () => hint.classList.add('is-seen'), { once: true });
  pause.hidden = still;
  pause.addEventListener('click', () => {
    const resting = pause.classList.toggle('is-resting');
    pause.setAttribute('aria-label', resting ? x.resume : x.pause);
    company?.rest(resting);
  });

  // the first sale runs by itself, once the company stands
  if (!still) started.then(() => setTimeout(() => { if (!used && !root!.classList.contains('is-flat')) go(sell); }, 700));
}
