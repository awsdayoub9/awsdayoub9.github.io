/**
 * Generates the favicon set from the site's mark, src/icons/mark.svg:
 *
 *   public/favicon.svg          vector, any size (teal square, paper-coloured mark, brass point)
 *   public/favicon.ico          16 / 32 / 48 px (48 is the size Google Search asks for)
 *   public/icon-192.png         PWA + Android
 *   public/icon-512.png         PWA splash / large, and the logo in the structured data
 *   public/apple-touch-icon.png 180 px
 *
 * Usage: npm run icons. The files are committed, so the build never runs this.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import pngToIco from 'png-to-ico';

const root = process.cwd();
const pub = path.join(root, 'public');
const ACCENT = '#0E5C58';   // --accent (light theme); reads on light and dark backgrounds alike
const PAPER = '#F6F5F1';    // --bg
const BRASS = '#E5BE66';    // the last point, light enough for the teal square

const mark = fs.readFileSync(path.join(root, 'src', 'icons', 'mark.svg'), 'utf8');
const stroke = mark.match(/<path[^>]*\sd="([^"]+)"/)[1];
const [start, end] = [...mark.matchAll(/<circle[^>]*\scx="([\d.]+)"\s+cy="([\d.]+)"/g)];

// The mark a little smaller than the square and a little heavier than on the page, for 16 px.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<rect width="64" height="64" rx="12" fill="${ACCENT}"/>
<g transform="translate(9.2 5.2) scale(.82)">
<path d="${stroke}" fill="none" stroke="${PAPER}" stroke-width="6.6" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="${start[1]}" cy="${start[2]}" r="6" fill="${PAPER}"/>
<circle cx="${end[1]}" cy="${end[2]}" r="7" fill="${BRASS}"/>
</g>
</svg>
`;
fs.writeFileSync(path.join(pub, 'favicon.svg'), svg);
console.log(`icons: favicon.svg ${svg.length} bytes`);

const png = (px) => sharp(Buffer.from(svg), { density: 384 }).resize(px, px).png().toBuffer();
const ico = await pngToIco([await png(16), await png(32), await png(48)]);
fs.writeFileSync(path.join(pub, 'favicon.ico'), ico);
console.log(`icons: favicon.ico ${ico.length} bytes (16/32/48)`);
for (const [name, px] of [['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]]) {
  const buf = await png(px);
  fs.writeFileSync(path.join(pub, name), buf);
  console.log(`icons: ${name} ${buf.length} bytes`);
}
