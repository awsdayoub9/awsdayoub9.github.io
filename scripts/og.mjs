/**
 * Renders the share images (1200x630) from scripts/og-template.html with Playwright + system Chrome:
 *  - public/og/<locale>.png, the cover that every page without a picture of its own uses;
 *  - public/og/<translationKey with "/" as "__">.<locale>.png for the Odoo guides and their hub: the H1 beside
 *    the practice screen, photographed from dist/, so run `npm run build` first. src/seo/og.ts picks the file up.
 * Not part of `astro build`; the PNGs are committed.
 * Usage: node scripts/og.mjs [--guides] [--playwright <path to node_modules/playwright>]   (--guides leaves the covers alone)
 * Fonts are fetched from Google Fonts at generation time (network needed once).
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { publishedPages } from './lib/content-index.mjs';

const root = process.cwd();
const argIdx = process.argv.indexOf('--playwright');
const candidates = [
  argIdx > -1 ? process.argv[argIdx + 1] : null,
  process.env.PLAYWRIGHT_PATH,
  'C:/Users/DELLLA~1/AppData/Local/Temp/claude/c--portfolio/8a361d92-4110-4322-9463-b48f525cd232/scratchpad/tools/node_modules/playwright',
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
const outDir = path.join(root, 'public', 'og');
fs.mkdirSync(outDir, { recursive: true });

/** Steps done when the picture of a guide is taken: the screen that says most about the app. The hub borrows CRM. */
const STEPS_DONE = {
  'guides/odoo-basics': 3, 'guides/odoo-crm': 3, 'guides/odoo-sales': 6, 'guides/odoo-purchase': 6,
  'guides/odoo-inventory': 3, 'guides/odoo-invoicing': 8, 'guides/odoo-pos': 3, 'guides/odoo-time-off': 5,
};
const dist = path.join(root, 'dist');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const route = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  fs.readFile(path.join(dist, route.endsWith('/') ? `${route}index.html` : route), (err, data) => {
    if (err) res.writeHead(404).end();
    else res.writeHead(200, { 'Content-Type': TYPES[path.extname(route) || '.html'] ?? 'application/octet-stream' }).end(data);
  });
});
const guides = publishedPages(root).filter((p) => p.kind === 'guide' || p.kind === 'guides');

const browser = await playwright.chromium.launch({ channel: 'chrome', headless: true });
try {
  for (const locale of process.argv.includes('--guides') ? [] : ['en', 'ar']) {
    const copy = JSON.parse(fs.readFileSync(path.join(root, 'src', 'i18n', `${locale}.json`), 'utf8'));
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    await page.goto(template);
    await page.evaluate(({ locale, og, name }) => {
      document.documentElement.lang = locale;
      document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
      document.getElementById('index').textContent = og.cover_index;
      document.getElementById('name').textContent = name;
      document.getElementById('line').textContent = og.positioning_line;
      document.getElementById('eyebrow-text').textContent = og.eyebrow;
      document.getElementById('url').textContent = og.url;
    }, { locale, og: copy.og, name: copy.site.name });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    const file = path.join(outDir, `${locale}.png`);
    await page.screenshot({ path: file, type: 'png' });
    console.log(`og: wrote ${path.relative(root, file)} (${fs.statSync(file).size} bytes)`);
    await page.close();
  }

  if (guides.length && !fs.existsSync(path.join(dist, 'guides'))) throw new Error('og: dist/guides is missing, run `npm run build` first');
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  const origin = `http://127.0.0.1:${server.address().port}`;
  /** Pages of one context share the font cache. */
  const cards = await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  const screens = await browser.newContext({ viewport: { width: 800, height: 900 }, deviceScaleFactor: 2, colorScheme: 'light', reducedMotion: 'reduce' });
  const draw = async (g) => {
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

    const { og, site } = JSON.parse(fs.readFileSync(path.join(root, 'src', 'i18n', `${g.locale}.json`), 'utf8'));
    const doc = JSON.parse(fs.readFileSync(path.join(root, 'src', 'i18n', `doc.${g.locale}.json`), 'utf8'));
    const card = await cards.newPage();
    await card.goto(template);
    await card.evaluate(({ locale, index, name, eyebrow, url, shot }) => {
      document.documentElement.lang = locale;
      document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
      document.body.className = 'guide';
      document.getElementById('index').textContent = index;
      document.getElementById('name').textContent = name;
      document.getElementById('eyebrow-text').textContent = eyebrow;
      document.getElementById('url').textContent = url;
      document.getElementById('shot').src = `data:image/png;base64,${shot}`;
    }, { locale: g.locale, index: doc.guides.breadcrumb, name: g.data.h1, eyebrow: site.name, url: og.url, shot });
    await card.evaluate(() => Promise.all([document.fonts.ready, document.getElementById('shot').decode()]));
    const file = path.join(outDir, `${g.key.replace(/\//g, '__')}.${g.locale}.png`);
    await card.screenshot({ path: file, type: 'png' });
    console.log(`og: wrote ${path.relative(root, file)} (${fs.statSync(file).size} bytes)`);
    await card.close();
  };
  await Promise.all(Array.from({ length: 4 }, async () => { for (let g; (g = guides.shift()); ) await draw(g); }));
} finally {
  server.close();
  await browser.close();
}
