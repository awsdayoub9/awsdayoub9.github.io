/** Client side of the guides: the simulator, the quiz and the role filter of the hub. Loaded on guide pages only. */
import { covers } from '../data/guides/range';

const saved = {
  get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* private mode: nothing to remember */ } },
};
const all = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) => [...root.querySelectorAll<T>(sel)];
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k) => String(v[k] ?? m));

function simulator(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('.stage')!;
  const coach = root.querySelector<HTMLElement>('.coach')!;
  const part = (name: string) => root.querySelector<HTMLElement>(`.coach [data-${name}], .notes [data-${name}]`)!;
  const act = (name: string) => root.querySelector<HTMLButtonElement>(`[data-act="${name}"]`);
  const total = Number(root.dataset.n);
  const msg = JSON.parse(root.dataset.msg!) as Record<string, string>;
  const steps = all(document, '.gsteps > li').map((li) => ({
    who: li.querySelector('.gsteps__who')!.textContent!,
    do: li.querySelector('h3')!.innerHTML,
    why: li.querySelector('.gsteps__why')!.innerHTML,
    then: li.querySelector('.gsteps__then > span:last-child')!.innerHTML,
  }));
  const ranged = all(stage, '[data-on]');
  const current = all(stage, '[data-cur]');
  const targets = all(stage, '[data-step]');
  let state = 0;
  let practice = false;
  let hinted = false;
  let misses = 0;
  let hints = 0;

  /** The element to click now, i.e. the visible target of the next step. */
  const target = () => targets.find((el) => Number(el.dataset.step) === state + 1 && el.offsetParent !== null);

  function draw(forward: boolean) {
    for (const el of ranged) {
      const show = covers(el.dataset.on!, state);
      el.classList.toggle('is-new', forward && show && el.hidden && !el.matches('.scr, .m-dlg'));
      el.hidden = !show;
    }
    for (const el of current) el.classList.toggle('is-cur', covers(el.dataset.cur!, state));
    const live = target();
    for (const el of targets) {
      el.classList.toggle('is-target', el === live && (!practice || hinted));
      el.tabIndex = el === live ? 0 : -1;
    }

    const done = state >= total;
    const step = steps[Math.min(state, total - 1)];
    part('count').textContent = fill(msg.step_of, { n: Math.min(state + 1, total), total });
    part('who').textContent = step.who;
    part('track').style.setProperty('--p', String(state / total));
    part('did').hidden = state === 0;
    if (state > 0) part('did').innerHTML = steps[state - 1].then;
    const blind = practice && !hinted && !done;
    part('do').innerHTML = done ? (practice ? fill(msg.finished_practice, { misses, hints }) : msg.finished) : blind ? msg.goal : step.do;
    part('why').innerHTML = blind ? step.then : step.why;
    part('why').hidden = done;
    part('miss').hidden = true;
    root.classList.toggle('is-done', done);
    root.classList.toggle('is-practice', practice);
    act('back')!.disabled = state === 0;
    act('back')!.hidden = done;
    act('next')!.hidden = done || practice;
    act('hint')!.hidden = done || !practice || hinted;
    act('practice')!.hidden = !done;
    act('restart')!.hidden = state === 0 || (!done && !practice);
    const onward = act('onward');
    if (onward) onward.hidden = !done;
    if (done) saved.set(`guide:${root.dataset.sim}`, 'done');
  }

  /** Keeps the next click in view, together with the card that can be dragged there. The coach covers the top edge. */
  function follow() {
    const el = target();
    const card = all(stage, `[data-drag="${state + 1}"]`).find((c) => c.offsetParent !== null);
    const boxes = [el ?? stage, ...(el && card ? [card] : [])].map((x) => x.getBoundingClientRect());
    const from = Math.min(...boxes.map((r) => r.top));
    const to = Math.max(...boxes.map((r) => r.bottom));
    const top = coach.getBoundingClientRect().bottom + 8;
    const bottom = innerHeight - (document.querySelector<HTMLElement>('.sticky-cta')?.offsetHeight ?? 0) - 12;
    if (from < top) scrollBy({ top: from - top - 24 });
    else if (el && to > bottom) scrollBy({ top: Math.min(to - bottom + 24, from - top - 24) });
  }

  function go(next: number) {
    const forward = next > state;
    state = Math.max(0, Math.min(total, next));
    hinted = false;
    draw(forward);
    target()?.focus({ preventScroll: true });
    follow();
  }

  function miss() {
    misses++;
    part('miss').textContent = practice ? msg.miss_practice : msg.miss;
    part('miss').hidden = false;
    if (!practice) follow();
  }

  function start(blind: boolean) {
    practice = blind;
    misses = hints = 0;
    go(0);
  }

  stage.addEventListener('click', (e) => {
    if (state >= total) return;
    const el = (e.target as Element).closest<HTMLElement>('[data-step]');
    if (el && el === target()) go(state + 1);
    else if (!(e.target as Element).closest('[data-drag]')) miss();
  });

  coach.addEventListener('click', (e) => {
    const button = (e.target as Element).closest<HTMLElement>('[data-act], [data-lang]');
    if (!button) return;
    if (button.dataset.lang) { speak(button.dataset.lang); saved.set('guide-screen', button.dataset.lang); return; }
    switch (button.dataset.act) {
      case 'back': return go(state - 1);
      case 'next': return go(state + 1);
      case 'hint': hints++; hinted = true; return draw(false);
      case 'practice': return start(true);
      case 'restart': return start(false);
    }
  });

  /** Cards that can be dragged onto the target (CRM). A plain click on the target does the same. */
  for (const card of all(stage, '[data-drag]')) {
    card.addEventListener('pointerdown', (down) => {
      if (Number(card.dataset.drag) !== state + 1) return;
      down.preventDefault();
      card.setPointerCapture(down.pointerId);
      const move = (e: PointerEvent) => { card.style.transform = `translate(${e.clientX - down.clientX}px, ${e.clientY - down.clientY}px) rotate(2deg)`; card.classList.add('is-dragged'); };
      const up = (e: PointerEvent) => {
        card.removeEventListener('pointermove', move);
        card.classList.remove('is-dragged');
        card.style.transform = '';
        const zone = target()?.getBoundingClientRect();
        if (zone && e.clientX > zone.left && e.clientX < zone.right && e.clientY > zone.top && e.clientY < zone.bottom) go(state + 1);
        else if (Math.hypot(e.clientX - down.clientX, e.clientY - down.clientY) > 12) miss();
      };
      card.addEventListener('pointermove', move);
      card.addEventListener('pointerup', up, { once: true });
      card.addEventListener('pointercancel', up, { once: true });
    });
  }

  let spoken = document.documentElement.lang;
  function speak(lang: string) {
    if (lang !== spoken) for (const el of all(stage, '[data-t]')) [el.textContent, el.dataset.t] = [el.dataset.t!, el.textContent!];
    spoken = lang;
    stage.lang = lang;
    stage.dir = lang === 'ar' ? 'rtl' : 'ltr';
    root.classList.toggle('sim--alt', lang !== document.documentElement.lang);
    for (const b of all(coach, '[data-lang]')) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
  }

  const remembered = saved.get('guide-screen');
  if (remembered === 'en' || remembered === 'ar') speak(remembered);
  draw(false);

  for (const b of all<HTMLButtonElement>(document, '[data-goto]')) {
    b.hidden = false;
    b.addEventListener('click', () => {
      practice = false;
      root.scrollIntoView({ block: 'start' });
      state = Number(b.dataset.goto);
      hinted = false;
      draw(false);
      target()?.focus({ preventScroll: true });
    });
  }
}

function quiz(root: HTMLElement) {
  root.addEventListener('click', (e) => {
    const option = (e.target as Element).closest<HTMLButtonElement>('.quiz__o');
    const item = option?.closest('li');
    if (!option || !item) return;
    const right = option.dataset.i === item.dataset.answer;
    option.classList.add(right ? 'is-right' : 'is-wrong');
    const say = item.querySelector<HTMLElement>('.quiz__say')!;
    say.textContent = right ? root.dataset.right! : root.dataset.wrong!;
    say.hidden = false;
    if (right) {
      item.querySelector<HTMLElement>('.quiz__why')!.hidden = false;
      for (const b of all<HTMLButtonElement>(item, '.quiz__o')) b.disabled = true;
    } else option.disabled = true;
  });
}

function hub(root: HTMLElement) {
  const cards = all(root, '[data-roles]');
  for (const card of cards) {
    const badge = card.querySelector<HTMLElement>('[data-done]');
    if (badge && saved.get(`guide:${card.dataset.guide}`) === 'done') badge.hidden = false;
  }
  const chips = all<HTMLButtonElement>(root, '[data-role]');
  root.querySelector<HTMLElement>('.hub__roles')!.hidden = false;
  for (const chip of chips) chip.addEventListener('click', () => {
    const role = chip.dataset.role!;
    for (const c of chips) c.setAttribute('aria-pressed', String(c === chip));
    for (const card of cards) card.classList.toggle('is-dim', role !== 'all' && !card.dataset.roles!.split(' ').some((r) => r === role || r === 'everyone'));
  });
}

for (const el of all(document, '.sim')) simulator(el);
for (const el of all(document, '.quiz')) quiz(el);
for (const el of all(document, '.hub')) hub(el);
