/**
 * Renders the share images (1200x630) from scripts/og-template.html with Playwright + system Chrome:
 *  - public/og/<locale>.png, the cover that every page without a picture of its own uses: the mark and the name
 *    beside the living company of the home page;
 *  - public/og/<translationKey with "/" as "__">.<locale>.png, which src/seo/og.ts picks up:
 *    the Odoo guides and their hub show the H1 beside the practice screen, photographed from dist/, so run
 *    `npm run build` first; the articles show the H1 and the topic on a sheet of paper, and a page with an
 *    interactive tool (TOOL_SHOTS) shows the H1 beside that tool, photographed from dist/ as well.
 * Not part of `astro build`; the PNGs are committed.
 * Usage: node scripts/og.mjs [--covers] [--guides] [--articles] [--playwright <path to node_modules/playwright>]
 *        (no part named: all three)
 * Fonts are fetched from Google Fonts at generation time (network needed once).
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { publishedPages } from './lib/content-index.mjs';

const root = process.cwd();
const argIdx = process.argv.indexOf('--playwright');
const candidates = [
  argIdx > -1 ? process.argv[argIdx + 1] : null,
  process.env.PLAYWRIGHT_PATH,
  'playwright',
].filter(Boolean);

const require = createRequire(import.meta.url);
let playwright;
for (const c of candidates) {
  try { playwright = require(c); break; } catch { /* try next */ }
}
if (!playwright) {
  console.error('og: playwright not found. Pass --playwright <path> or set PLAYWRIGHT_PATH.');
  process.exit(1);
}

const template = pathToFileURL(path.join(root, 'scripts', 'og-template.html')).href;
const mark = fs.readFileSync(path.join(root, 'src', 'icons', 'mark.svg'), 'utf8');
/** Few colours and a small file: WhatsApp leaves out the preview of a heavy image. */
const save = async (page, file) => {
  await sharp(await page.screenshot({ type: 'png' })).png({ palette: true, quality: 92, effort: 9 }).toFile(file);
  console.log(`og: wrote ${path.relative(root, file)} (${fs.statSync(file).size} bytes)`);
};
const picture = (file) => `data:image/webp;base64,${fs.readFileSync(path.join(root, file)).toString('base64')}`;
const outDir = path.join(root, 'public', 'og');
fs.mkdirSync(outDir, { recursive: true });

/** Steps done when the picture of a guide is taken: the screen that says most about the app. The hub borrows CRM. */
const STEPS_DONE = {
  'guides/odoo-basics': 3, 'guides/odoo-crm': 3, 'guides/odoo-sales': 6, 'guides/odoo-purchase': 6,
  'guides/odoo-inventory': 3, 'guides/odoo-invoicing': 8, 'guides/odoo-pos': 3, 'guides/odoo-time-off': 5,
};
/** Pages whose picture is their own tool: the part to photograph and what to do on the page before, or a picture drawn earlier. They are drawn with --articles. */
const TOOL_SHOTS = {
  'services/odoo-construction': { picture: 'public/images/building.webp', look: 'bare' },
  'insights/progress-claim': { part: '.claim__paper', wait: '.claim.is-live', look: 'sheet' },
  'insights/erp-cost-saudi-arabia': { part: '.sea', wait: '.quotes.is-live' },
  'insights/how-to-choose-erp': {
    part: '.test__map', wait: '.test.is-live',
    before: async (page) => {
      for (const answer of [2, 2, 1, 2, 2, 2, 2, 2]) {
        await page.locator('.test fieldset:not([hidden]) .test__answer').nth(answer).click();
        await page.waitForTimeout(500);
      }
      await page.waitForTimeout(700);
    },
  },
};
const dist = path.join(root, 'dist');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const route = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  fs.readFile(path.join(dist, route.endsWith('/') ? `${route}index.html` : route), (err, data) => {
    if (err) res.writeHead(404).end();
    else res.writeHead(200, { 'Content-Type': TYPES[path.extname(route) || '.html'] ?? 'application/octet-stream' }).end(data);
  });
});
const named = ['covers', 'guides', 'articles'].filter((part) => process.argv.includes(`--${part}`));
const wanted = (part) => !named.length || named.includes(part);
const pages = publishedPages(root).filter((p) => (wanted('guides') && (p.kind === 'guide' || p.kind === 'guides')) || (wanted('articles') && (p.kind === 'article' || p.key in TOOL_SHOTS)));
const json = (file) => JSON.parse(fs.readFileSync(path.join(root, 'src', 'i18n', file), 'utf8'));

const browser = await playwright.chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  for (const locale of wanted('covers') ? ['en', 'ar'] : []) {
    const copy = json(`${locale}.json`);
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    await page.goto(template);
    await page.evaluate(({ locale, og, name, mark, shot }) => {
      document.documentElement.lang = locale;
      document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
      document.body.className = 'cover';
      document.getElementById('mark').innerHTML = mark;
      document.getElementById('shot').src = shot;
      document.getElementById('name').textContent = name;
      document.getElementById('line').textContent = og.positioning_line;
      document.getElementById('url').textContent = og.url;
    }, { locale, og: copy.og, name: copy.site.name, mark, shot: picture('public/images/company-light.webp') });
    await page.evaluate(() => Promise.all([document.fonts.ready, document.getElementById('shot').decode()]));
    await page.waitForTimeout(300);
    await save(page, path.join(outDir, `${locale}.png`));
    await page.close();
  }

  if (wanted('guides') && !fs.existsSync(path.join(dist, 'guides'))) throw new Error('og: dist/guides is missing, run `npm run build` first');
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  const origin = `http://127.0.0.1:${server.address().port}`;
  /** Pages of one context share the font cache. */
  const cards = await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  const screens = await browser.newContext({ viewport: { width: 800, height: 900 }, deviceScaleFactor: 2, colorScheme: 'light', reducedMotion: 'reduce' });
  const practiceScreen = async (g) => {
    const shown = g.kind === 'guides' ? 'guides/odoo-crm' : g.key;
    const steps = STEPS_DONE[shown];
    if (steps === undefined) throw new Error(`og: add ${shown} to STEPS_DONE`);
    const screen = await screens.newPage();
    await screen.goto(`${origin}${g.locale === 'ar' ? '/ar' : ''}/${shown}/`);
    await screen.evaluate(() => document.fonts.ready);
    await screen.addStyleTag({ content: '* { animation: none !important; scroll-behavior: auto !important; }' });
    for (let i = 0; i < steps; i++) await screen.click('[data-act="next"]');
    const shot = (await screen.locator('.stage').screenshot({ type: 'png' })).toString('base64');
    await screen.close();
    return `data:image/png;base64,${shot}`;
  };
  const tools = await browser.newContext({ viewport: { width: 640, height: 900 }, deviceScaleFactor: 2, colorScheme: 'light' });
  const toolPicture = async (g, { picture: file, part, wait, before }) => {
    if (file) return picture(file);
    const screen = await tools.newPage();
    await screen.goto(`${origin}${g.locale === 'ar' ? '/ar' : ''}/${g.key}/`);
    await screen.evaluate(() => document.fonts.ready);
    await screen.waitForSelector(wait);
    await screen.locator(part).scrollIntoViewIfNeeded();
    await before?.(screen);
    await screen.waitForTimeout(2500);
    await screen.addStyleTag({ content: '.sticky, .stage__hint, header { display: none !important; }' });
    const shot = (await screen.locator(part).screenshot({ type: 'png' })).toString('base64');
    await screen.close();
    return `data:image/png;base64,${shot}`;
  };
  const draw = async (g) => {
    const { og, site } = json(`${g.locale}.json`);
    const doc = json(`doc.${g.locale}.json`);
    const tool = TOOL_SHOTS[g.key];
    const article = g.kind === 'article' && !tool;
    const shot = tool ? await toolPicture(g, tool) : article ? '' : await practiceScreen(g);
    const card = await cards.newPage();
    await card.goto(template);
    await card.evaluate(({ locale, look, index, name, eyebrow, url, mark, shot }) => {
      document.documentElement.lang = locale;
      document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
      document.body.className = look;
      document.getElementById('mark').innerHTML = mark;
      document.getElementById('index').textContent = index;
      document.getElementById('name').textContent = name;
      document.getElementById('eyebrow-text').textContent = eyebrow;
      document.getElementById('url').textContent = url;
      if (shot) document.getElementById('shot').src = shot;
    }, { locale: g.locale, look: tool ? `guide tool ${tool.look ?? ''}` : article ? 'article' : 'guide', index: g.kind === 'article' ? doc.insights.topics[g.data.topic] : g.kind === 'service' ? g.data.breadcrumb : doc.guides.breadcrumb, name: g.data.h1, eyebrow: site.name, url: og.url, mark, shot });
    await card.evaluate((shot) => Promise.all([document.fonts.ready, shot && document.getElementById('shot').decode()]), shot);
    await save(card, path.join(outDir, `${g.key.replace(/\//g, '__')}.${g.locale}.png`));
    await card.close();
  };
  await Promise.all(Array.from({ length: 4 }, async () => { for (let g; (g = pages.shift()); ) await draw(g); }));
} finally {
  server.close();
  await browser.close();
}
