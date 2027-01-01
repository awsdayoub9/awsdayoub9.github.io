/**
 * Writes a small Excel workbook in the browser: text, numbers, formulas, a few fixed styles and choice lists.
 * An .xlsx file is a zip of XML files; they are stored without compression, which every spreadsheet program reads.
 */
export const S = { plain: 0, title: 1, muted: 2, head: 3, text: 4, number: 5, money: 6, percent: 7, sum: 8, sumText: 9, input: 10, inputMoney: 11, inputPercent: 12, small: 13, good: 14, section: 15, score: 16 } as const;
export type Style = (typeof S)[keyof typeof S];
export interface Cell { v?: string | number; f?: string; s?: Style }
export interface SheetSpec {
  name: string; rtl: boolean; widths: number[]; rows: (Cell | null)[][];
  heights?: Record<number, number>; merges?: string[]; freeze?: number; landscape?: boolean;
  lists?: { range: string; values: string[] }[];
}

const esc = (s: string) => s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const col = (i: number): string => (i >= 26 ? col(Math.floor(i / 26) - 1) : '') + String.fromCharCode(65 + (i % 26));

const INK = 'FF1A1F26', MUTED = 'FF5A6371', TEAL = 'FF0E5C58';
const fonts = [`<sz val="11"/><color rgb="${INK}"/>`, `<b/><sz val="18"/><color rgb="${TEAL}"/>`, `<sz val="11"/><color rgb="${MUTED}"/>`, `<b/><sz val="11"/><color rgb="${INK}"/>`, `<sz val="8"/><color rgb="${MUTED}"/>`, `<b/><sz val="13"/><color rgb="${TEAL}"/>`];
const fills = ['FFE3EFED', 'FFFBF6EA', 'FFF6F5F1'];
// [font, fill, border, number format, horizontal, wrap]
const styles: [number, number, number, number, string, number][] = [
  [0, 0, 0, 0, '', 0], [1, 0, 0, 0, '', 0], [2, 0, 0, 0, '', 1], [3, 2, 1, 0, 'center', 1], [0, 0, 1, 0, '', 1], [0, 0, 1, 164, '', 0], [0, 0, 1, 165, '', 0], [0, 0, 1, 166, '', 0],
  [3, 2, 1, 165, '', 0], [3, 2, 1, 0, '', 0], [0, 3, 1, 0, '', 1], [0, 3, 1, 165, '', 0], [0, 3, 1, 166, '', 0], [4, 0, 0, 0, '', 0], [3, 2, 1, 166, '', 0], [5, 0, 0, 0, '', 0], [0, 0, 1, 164, 'center', 0],
];
function stylesXml(rtl: boolean) {
  const order = rtl ? ' readingOrder="2"' : '';
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="3"><numFmt numFmtId="164" formatCode="[$-409]General"/><numFmt numFmtId="165" formatCode="[$-409]#,##0.00"/><numFmt numFmtId="166" formatCode="[$-409]0%"/></numFmts><fonts count="${fonts.length}">${fonts.map((f) => `<font>${f}<name val="Arial"/></font>`).join('')}</fonts><fills count="${fills.length + 2}"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>${fills.map((c) => `<fill><patternFill patternType="solid"><fgColor rgb="${c}"/></patternFill></fill>`).join('')}</fills><borders count="2"><border/><border>${['left', 'right', 'top', 'bottom'].map((s) => `<${s} style="thin"><color rgb="FFB9B5AA"/></${s}>`).join('')}</border></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="${styles.length}">${styles.map(([font, fill, border, fmt, h, wrap]) => `<xf numFmtId="${fmt}" fontId="${font}" fillId="${fill ? fill : 0}" borderId="${border}" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyNumberFormat="1" applyAlignment="1"><alignment vertical="center"${h ? ` horizontal="${h}"` : ''}${wrap ? ' wrapText="1"' : ''}${fmt ? '' : order}/></xf>`).join('')}</cellXfs></styleSheet>`;
}
function sheetXml(s: SheetSpec) {
  const rows = s.rows.map((r, i) => {
    const cells = r.map((c, k) => {
      if (!c) return '';
      const at = `r="${col(k)}${i + 1}" s="${c.s ?? 0}"`;
      if (c.f !== undefined) return typeof c.v === 'string' ? `<c ${at} t="str"><f>${esc(c.f)}</f><v>${esc(c.v)}</v></c>` : `<c ${at}><f>${esc(c.f)}</f>${c.v === undefined ? '' : `<v>${c.v}</v>`}</c>`;
      if (typeof c.v === 'number') return `<c ${at}><v>${c.v}</v></c>`;
      if (c.v) return `<c ${at} t="inlineStr"><is><t xml:space="preserve">${esc(c.v)}</t></is></c>`;
      return `<c ${at}/>`;
    }).join('');
    const h = s.heights?.[i + 1];
    return `<row r="${i + 1}"${h ? ` ht="${h}" customHeight="1"` : ''}>${cells}</row>`;
  }).join('');
  const pane = s.freeze ? `<pane ySplit="${s.freeze}" topLeftCell="A${s.freeze + 1}" activePane="bottomLeft" state="frozen"/>` : '';
  const lists = s.lists?.length ? `<dataValidations count="${s.lists.length}">${s.lists.map((l) => `<dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="${l.range}"><formula1>"${esc(l.values.join(','))}"</formula1></dataValidation>`).join('')}</dataValidations>` : '';
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView showGridLines="0"${s.rtl ? ' rightToLeft="1"' : ''} workbookViewId="0">${pane}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="18"/><cols>${s.widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${rows}</sheetData>${s.merges?.length ? `<mergeCells count="${s.merges.length}">${s.merges.map((m) => `<mergeCell ref="${m}"/>`).join('')}</mergeCells>` : ''}${lists}<printOptions horizontalCentered="1"/><pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="${s.landscape ? 'landscape' : 'portrait'}" fitToWidth="1" fitToHeight="0"/></worksheet>`;
}

const table = Uint32Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (b: Uint8Array) => { let c = 0xffffffff; for (const x of b) c = table[(c ^ x) & 255]! ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function zip(files: [string, string][]): Blob {
  const text = new TextEncoder();
  const parts: Uint8Array[] = [];
  const index: Uint8Array[] = [];
  let at = 0;
  const now = new Date();
  const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  for (const [name, body] of files) {
    const n = text.encode(name);
    const b = text.encode(body);
    const head = (central: boolean) => {
      const h = new DataView(new ArrayBuffer(central ? 46 : 30));
      let o = 0;
      const u2 = (v: number) => { h.setUint16(o, v, true); o += 2; };
      const u4 = (v: number) => { h.setUint32(o, v, true); o += 4; };
      u4(central ? 0x02014b50 : 0x04034b50);
      if (central) u2(20);
      u2(20); u2(0x0800); u2(0); u2(time); u2(date); u4(crc(b)); u4(b.length); u4(b.length); u2(n.length); u2(0);
      if (central) { u2(0); u2(0); u2(0); u4(0); u4(at); }
      return new Uint8Array(h.buffer);
    };
    index.push(head(true), n);
    const local = head(false);
    parts.push(local, n, b);
    at += local.length + n.length + b.length;
  }
  const size = index.reduce((s, p) => s + p.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, size, true); end.setUint32(16, at, true);
  return new Blob([...parts, ...index, new Uint8Array(end.buffer)] as BlobPart[], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}

export function workbook(sheets: SheetSpec[]): Blob {
  const X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  return zip([
    ['[Content_Types].xml', `${X}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`],
    ['_rels/.rels', `${X}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml', `${X}<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${R}"><sheets>${sheets.map((s, i) => `<sheet name="${esc(s.name.slice(0, 31))}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets><calcPr fullCalcOnLoad="1"/></workbook>`],
    ['xl/_rels/workbook.xml.rels', `${X}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="${R}/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length + 1}" Type="${R}/styles" Target="styles.xml"/></Relationships>`],
    ['xl/styles.xml', stylesXml(!!sheets[0]?.rtl)],
    ...sheets.map((s, i) => [`xl/worksheets/sheet${i + 1}.xml`, sheetXml(s)] as [string, string]),
  ]);
}
export function save(blob: Blob, name: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
