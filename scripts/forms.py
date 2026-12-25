"""
Writes the free forms of the articles to public/downloads/<form>-<locale>.xlsx and .pdf from src/data/forms.json.
Not part of `astro build`; the files are committed. Needs openpyxl, Google Chrome, and the network for the fonts.
Usage: python scripts/forms.py [--excel] [form ...]   (--excel leaves the PDFs alone)
"""
import html
import json
import pathlib
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter as letter

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'downloads'
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
FORMS = json.loads((ROOT / 'src' / 'data' / 'forms.json').read_text('utf-8'))
UI = FORMS.pop('_ui')

INK, MUTED, TEAL, SOFT, LINE = '1A1F26', '5A6371', '0E5C58', 'E3EFED', 'B9B5AA'
SIDE = Side(style='thin', color=LINE)
BOX = Border(left=SIDE, right=SIDE, top=SIDE, bottom=SIDE)
UNDER = Border(bottom=SIDE)
# with a left-to-right cell, [$-409] keeps 0-9 on computers set to Arabic digits
FORMATS = {'number': '[$-409]General', 'money': '[$-409]#,##0.00', 'percent': '[$-409]0%'}


# ---------------------------------------------------------------- Excel
class Sheet:
    """One printable A4 sheet, filled from the top down."""

    def __init__(self, ws, lang, title, columns):
        self.ws, self.lang, self.row = ws, lang, 1
        self.n = len(columns)
        ws.title = title[:31]
        ws.sheet_view.rightToLeft = lang == 'ar'
        ws.sheet_view.showGridLines = False
        for i, c in enumerate(columns, 1):
            ws.column_dimensions[letter(i)].width = c['w']
        ws.page_setup.paperSize = 9
        ws.page_setup.orientation = 'landscape' if sum(c['w'] for c in columns) > 120 else 'portrait'
        ws.page_setup.fitToWidth, ws.page_setup.fitToHeight = 1, 1
        ws.sheet_properties.pageSetUpPr.fitToPage = True
        ws.print_options.horizontalCentered = True
        ws.page_margins.left = ws.page_margins.right = 0.5

    def cell(self, col, value=None, *, row=None, bold=False, size=11, color=INK, fill=None, border=None, fmt=None, align=None, wrap=False):
        c = self.ws.cell(row or self.row, col, value)
        c.font = Font(name='Arial', size=size, bold=bold, color=color)
        c.alignment = Alignment(horizontal=align, vertical='center', wrap_text=wrap, readingOrder=2 if self.lang == 'ar' and not fmt else 1)
        if fill: c.fill = PatternFill('solid', fgColor=fill)
        if border: c.border = border
        if fmt: c.number_format = fmt
        return c

    def span(self, a, b, value=None, **kw):
        first = self.cell(a, value, **kw)
        for i in range(a + 1, b + 1): self.cell(i, **{k: v for k, v in kw.items() if k in ('border', 'fill', 'row')})
        if b > a: self.ws.merge_cells(start_row=first.row, end_row=first.row, start_column=a, end_column=b)
        return first

    def title(self, text):
        self.span(1, self.n, UI['company'][self.lang], color=MUTED); self.row += 1
        self.span(1, self.n, text, bold=True, size=18, color=TEAL); self.ws.row_dimensions[self.row].height = 30; self.row += 2

    def line(self, label, height=22, **kw):
        """A label, then a blank line to write on."""
        self.cell(1, label, wrap=True, **kw); self.span(2, self.n, border=UNDER)
        self.ws.row_dimensions[self.row].height = height; self.row += 1

    def head(self, fields):
        for field in fields: self.line(field[self.lang], color=MUTED)
        self.row += 1

    def table(self, columns, rows, link=None):
        """Header plus `rows` blank lines. Returns first and last line."""
        for i, c in enumerate(columns, 1):
            self.cell(i, c[self.lang], bold=True, fill=SOFT, border=BOX, align='center', wrap=True)
        self.ws.row_dimensions[self.row].height = 32
        ids = {c['id']: letter(i) for i, c in enumerate(columns, 1) if 'id' in c}
        first = self.row = self.row + 1
        for r in range(first, first + rows):
            for i, c in enumerate(columns, 1):
                value = None
                if 'formula' in c:
                    f = c['formula']; used = [v for k, v in ids.items() if '{%s}' % k in f]
                    for k, v in ids.items(): f = f.replace('{%s}' % k, f'{v}{r}')
                    value = f'=IF(COUNT({",".join(f"{v}{r}" for v in used)})=0,"",{f})'
                elif link and 'from' in c:
                    sheet, cols, start = link; ref = f"'{sheet}'!{cols[c['from']]}{start + r - first}"
                    value = f'=IF({ref}="","",{ref})'
                self.cell(i, value, row=r, border=BOX, fmt=FORMATS.get(c.get('type')), fill='F6F5F1' if value else None, wrap='type' not in c)
            self.ws.row_dimensions[r].height = 21
        self.row = first + rows
        return first, self.row - 1, ids

    def signs(self, people):
        self.row += 1
        self.line(UI['notes'][self.lang], color=MUTED); self.row += 1
        self.cell(2, UI['sign'][self.lang], size=9, color=MUTED); self.row += 1
        for person in people: self.line(person[self.lang], height=30, bold=True)
        self.row += 1
        self.span(1, self.n, UI['credit'][self.lang], size=8, color=MUTED, align='center')
        self.ws.print_area = f'A1:{letter(self.n)}{self.row}'


def excel(key, form, lang):
    wb = Workbook(); s = Sheet(wb.active, lang, form['name'][lang], form['columns'])
    s.title(form['name'][lang]); s.head(form['head'])
    if 'sides' in form:
        reconcile(s, form)
    else:
        first, last, ids = s.table(form['columns'], form['rows'])
        if 'totals' in form:
            t, amount, label = form['totals'], letter(s.n), s.n - 1
            net = s.row
            for text, value, fmt in ((t['subtotal'][lang], f'=SUM({amount}{first}:{amount}{last})', FORMATS['money']), (None, None, None), (t['total'][lang], f'={amount}{net}+{amount}{net + 1}', FORMATS['money'])):
                if text is None:
                    s.span(1, label - 1, t['vat'][lang], align='right' if lang == 'en' else 'left', color=MUTED); s.cell(label, t['rate'], fmt=FORMATS['percent'], border=BOX, align='center'); s.cell(s.n, f'={amount}{net}*{letter(label)}{s.row}', border=BOX, fmt=FORMATS['money'])
                else:
                    s.span(1, label, text, align='right' if lang == 'en' else 'left', bold=s.row > net); s.cell(s.n, value, border=BOX, fmt=fmt, bold=s.row > net, fill=SOFT if s.row > net else None)
                s.row += 1
        s.signs(form['signs'])
        if 'second' in form:
            two = form['second']; b = Sheet(wb.create_sheet(), lang, two['name'][lang], two['columns'])
            b.title(f"{form['name'][lang]}: {two['name'][lang]}")
            f2, l2, ids2 = b.table(two['columns'], form['rows'], link=(form['name'][lang][:31], ids, first))
            col = ids2[two['total']['column']]; at = list(ids2.values()).index(col)
            index = next(i for i, c in enumerate(two['columns'], 1) if c.get('id') == two['total']['column'])
            b.span(1, index - 1, two['total'][lang], bold=True, align='right' if lang == 'en' else 'left'); b.cell(index, f'=SUM({col}{f2}:{col}{l2})', bold=True, border=BOX, fill=SOFT, fmt=FORMATS['money']); b.row += 1
            b.signs(form['signs'])
    wb.properties.title = form['name'][lang]; wb.properties.creator = 'awsdayoub9.github.io'
    wb.save(OUT / f'{key}-{lang}.xlsx')


def reconcile(s, form):
    """Bank side, book side and the difference between the two."""
    lang, n, amount, ends = s.lang, s.n, letter(s.n), []
    for i, c in enumerate(form['columns'], 1): s.cell(i, c[lang], bold=True, fill=SOFT, border=BOX, align='center')
    s.row += 1
    for side in form['sides']:
        s.span(1, n - 1, side['start'][lang], bold=True, border=BOX); s.cell(n, border=BOX, fmt=FORMATS['money'], bold=True); start = s.row; s.row += 1
        spans = {}
        for part in ('plus', 'minus'):
            s.span(1, n, side[part][lang], color=TEAL, border=BOX); s.row += 1
            a = s.row
            for _ in range(side[part]['rows']):
                for i in range(1, n + 1): s.cell(i, border=BOX, fmt=FORMATS['money'] if i == n else None)
                s.ws.row_dimensions[s.row].height = 19; s.row += 1
            spans[part] = f'{amount}{a}:{amount}{s.row - 1}'
        s.span(1, n - 1, side['end'][lang], bold=True, fill=SOFT, border=BOX)
        s.cell(n, f'={amount}{start}+SUM({spans["plus"]})-SUM({spans["minus"]})', bold=True, fill=SOFT, border=BOX, fmt=FORMATS['money']); ends.append(f'{amount}{s.row}'); s.row += 2
    s.span(1, n - 1, form['check'][lang], bold=True, border=BOX); s.cell(n, f'=ROUND({ends[0]}-{ends[1]},2)', bold=True, border=BOX, fmt=FORMATS['money']); s.row += 1
    s.signs(form['signs'])


# ---------------------------------------------------------------- PDF
CSS = """
@page { size: A4 %(orientation)s; margin: 13mm 13mm 11mm; }
* { box-sizing: border-box; }
body { margin: 0; color: #1A1F26; font: 10pt/1.45 'IBM Plex Sans Arabic', 'IBM Plex Sans', Arial, sans-serif; }
header { display: flex; justify-content: space-between; align-items: end; gap: 10mm; padding-block-end: 4mm; border-block-end: 1.5pt solid #0E5C58; }
h1 { margin: 0; font-size: 20pt; line-height: 1.2; font-weight: 600; color: #0E5C58; }
.co { min-inline-size: 62mm; color: #5A6371; font-size: 9pt; } .co div { padding-block-start: 5mm; border-block-end: .6pt dotted #7E7A70; }
.head { display: grid; grid-template-columns: 1fr 1fr; gap: 0 10mm; margin-block: 4mm 5mm; }
.head div { display: flex; gap: 3mm; align-items: end; min-block-size: 8.5mm; } .head span { flex: none; color: #5A6371; } .head i { flex: 1; border-block-end: .6pt dotted #7E7A70; }
table { inline-size: 100%%; border-collapse: collapse; } th, td { border: .6pt solid #B9B5AA; padding: 1.4mm 2mm; text-align: start; }
th { background: #E3EFED; font-weight: 600; font-size: 9pt; line-height: 1.25; } td { block-size: %(row)smm; } .sum td { border-inline-start: 0; border-block: 0; text-align: end; } .sum td:last-child { border: .6pt solid #B9B5AA; min-inline-size: 26mm; }
.cap td { color: #0E5C58; } .end td { background: #E3EFED; font-weight: 600; } .start td { font-weight: 600; } .gap td { border: 0; block-size: 3mm; padding: 0; }
.notes { display: flex; gap: 3mm; margin-block-start: 5mm; color: #5A6371; } .notes i { flex: 1; border-block-end: .6pt dotted #7E7A70; min-block-size: 7mm; }
.signs { display: flex; gap: 8mm; margin-block-start: 7mm; } .signs div { flex: 1; text-align: center; font-weight: 600; } .signs small { display: block; color: #5A6371; font-weight: 400; } .signs i { display: block; block-size: 13mm; border-block-end: .6pt solid #7E7A70; }
footer { margin-block-start: 5mm; text-align: center; font-size: 7.5pt; color: #5A6371; }
section + section { break-before: page; }
"""


def page(form, lang, name, columns, rows, sides=None, totals=None, total=None, head=()):
    e = html.escape; t = lambda x: e(x[lang])
    out = [f'<section><header><h1>{e(name)}</h1><div class="co"><div>{t(UI["company"])}</div></div></header>']
    if head: out.append('<div class="head">' + ''.join(f'<div><span>{t(h)}</span><i></i></div>' for h in head) + '</div>')
    else: out.append('<div style="block-size:5mm"></div>')
    width = sum(c['w'] for c in columns)
    out.append('<table><thead><tr>' + ''.join(f'<th style="inline-size:{c["w"] / width:.1%}">{t(c)}</th>' for c in columns) + '</tr></thead><tbody>')
    n = len(columns); blank = '<tr>' + '<td></td>' * n + '</tr>'
    if sides:
        for side in sides:
            out.append(f'<tr class="start"><td colspan="{n - 1}">{t(side["start"])}</td><td></td></tr>')
            for part in ('plus', 'minus'): out.append(f'<tr class="cap"><td colspan="{n}">{t(side[part])}</td></tr>' + blank * side[part]['rows'])
            out.append(f'<tr class="end"><td colspan="{n - 1}">{t(side["end"])}</td><td></td></tr><tr class="gap"><td colspan="{n}"></td></tr>')
        out.append(f'<tr class="start"><td colspan="{n - 1}">{t(form["check"])}</td><td></td></tr>')
    else: out.append(blank * rows)
    if totals:
        for k in ('subtotal', 'vat', 'total'): out.append(f'<tr class="sum"><td colspan="{n - 1}">{t(totals[k])}</td><td></td></tr>')
    if total:
        at = next(i for i, c in enumerate(columns) if c.get('id') == total['column'])
        out.append(f'<tr class="sum"><td colspan="{at}">{t(total)}</td><td style="border:.6pt solid #B9B5AA"></td>' + '</tr>')
    out.append(f'</tbody></table><div class="notes"><span>{t(UI["notes"])}</span><i></i></div>')
    out.append('<div class="signs">' + ''.join(f'<div>{t(p)}<small>{t(UI["sign"])}</small><i></i></div>' for p in form['signs']) + f'</div><footer>{t(UI["credit"])}</footer></section>')
    return ''.join(out)


def pdf(key, form, lang):
    name = form['name'][lang]
    body = page(form, lang, name, form['columns'], form.get('rows', 0), sides=form.get('sides'), totals=form.get('totals'), head=form['head'])
    if 'second' in form:
        two = form['second']; body += page(form, lang, f"{name}: {two['name'][lang]}", two['columns'], form['rows'], total=two['total'])
    css = CSS % {'orientation': 'portrait', 'row': '6.2' if 'sides' in form else '8.2' if form['rows'] < 16 else '7.4'}
    doc = f'<!doctype html><html lang="{lang}" dir="{"rtl" if lang == "ar" else "ltr"}"><head><meta charset="utf-8"><title>{html.escape(name)}</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600&family=IBM+Plex+Sans:wght@400;600&display=block"><style>{css}</style></head><body>{body}</body></html>'
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        src = pathlib.Path(tmp) / 'form.html'; src.write_text(doc, 'utf-8')
        subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-first-run', f'--user-data-dir={tmp}/profile', '--no-pdf-header-footer', '--virtual-time-budget=8000', f'--print-to-pdf={OUT / f"{key}-{lang}.pdf"}', src.as_uri()], check=True, capture_output=True, timeout=60)


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    only_excel = '--excel' in sys.argv
    keys = [a for a in sys.argv[1:] if a != '--excel'] or list(FORMS)
    jobs = [(k, FORMS[k], lang) for k in keys for lang in ('en', 'ar')]
    for job in jobs: excel(*job)
    if not only_excel:
        with ThreadPoolExecutor(4) as pool: list(pool.map(lambda job: pdf(*job), jobs))
    for f in sorted(OUT.iterdir()): print(f'{f.name}  {f.stat().st_size:,} bytes')
