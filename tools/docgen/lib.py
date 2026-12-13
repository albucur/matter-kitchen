import re
from docx import Document
from docx.shared import Pt, RGBColor, Inches, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.section import WD_SECTION
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

NAVY = RGBColor(0x1F, 0x3A, 0x5F)
COPPER = RGBColor(0xB8, 0x5C, 0x1E)
INK = RGBColor(0x22, 0x22, 0x22)
CODE = RGBColor(0x6A, 0x2C, 0x0E)

class Doc:
    def __init__(self):
        d = Document()
        self.d = d
        sec = d.sections[0]
        sec.page_width, sec.page_height = Inches(8.5), Inches(11)
        for side in ('left_margin', 'right_margin'):
            setattr(sec, side, Inches(0.9))
        sec.top_margin = Inches(0.9); sec.bottom_margin = Inches(0.85)
        st = d.styles
        n = st['Normal']; n.font.name = 'Calibri'; n.font.size = Pt(10.5); n.font.color.rgb = INK
        n.element.rPr.rFonts.set(qn('w:eastAsia'), 'Calibri')
        n.paragraph_format.space_after = Pt(5); n.paragraph_format.line_spacing = 1.12
        for lvl, size, col, before, after in ((1, 18, NAVY, 18, 8), (2, 14, COPPER, 14, 5), (3, 11.5, NAVY, 10, 4)):
            h = st['Heading %d' % lvl]
            h.font.name = 'Calibri'; h.font.size = Pt(size); h.font.bold = True; h.font.color.rgb = col
            rpr = h.element.get_or_add_rPr(); rf = rpr.find(qn('w:rFonts'))
            if rf is None:
                rf = OxmlElement('w:rFonts'); rpr.append(rf)
            for a in ('w:ascii', 'w:hAnsi', 'w:eastAsia', 'w:cs'):
                rf.set(qn(a), 'Calibri')
            for a in ('w:asciiTheme', 'w:hAnsiTheme', 'w:eastAsiaTheme', 'w:cstheme'):
                if rf.get(qn(a)) is not None: del rf.attrib[qn(a)]
            pf = h.paragraph_format
            pf.space_before = Pt(before); pf.space_after = Pt(after)
            pf.keep_with_next = True; pf.keep_together = True
        for s in ('List Bullet', 'List Bullet 2'):
            st[s].font.name = 'Calibri'; st[s].font.size = Pt(10.5)
            st[s].paragraph_format.space_after = Pt(3)
        self._header_footer(sec)

    # ---------- header / footer ----------
    def _field(self, run, instr):
        f1 = OxmlElement('w:fldChar'); f1.set(qn('w:fldCharType'), 'begin')
        it = OxmlElement('w:instrText'); it.set(qn('xml:space'), 'preserve'); it.text = instr
        f2 = OxmlElement('w:fldChar'); f2.set(qn('w:fldCharType'), 'separate')
        t = OxmlElement('w:t'); t.text = '1'
        f3 = OxmlElement('w:fldChar'); f3.set(qn('w:fldCharType'), 'end')
        for e in (f1, it, f2, t, f3): run._r.append(e)

    def _header_footer(self, sec):
        hp = sec.header.paragraphs[0]
        hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        r = hp.add_run('Matter Kitchen  ·  M1 Phase 1  ·  Chapter I Script and Checkride Plan')
        r.font.size = Pt(8.5); r.font.color.rgb = RGBColor(0x66, 0x66, 0x66)
        self._bottom_border(hp)
        self.d.styles['Footer'].font.size = Pt(8.5)
        fp = sec.footer.paragraphs[0]; fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
        def fr(text=None, instr=None):
            rr = fp.add_run(text or '')
            rr.font.size = Pt(8.5); rr.font.color.rgb = RGBColor(0x66, 0x66, 0x66)
            if instr: self._field(rr, instr)
        fr('Draft for approval  ·  Dec 13, 2026 (ET)  ·  Page ')
        fr(instr='PAGE'); fr(' of '); fr(instr='NUMPAGES')

    def _bottom_border(self, p):
        ppr = p._p.get_or_add_pPr(); b = OxmlElement('w:pBdr'); bt = OxmlElement('w:bottom')
        for k, v in (('val', 'single'), ('sz', '4'), ('space', '1'), ('color', 'B85C1E')): bt.set(qn('w:' + k), v)
        b.append(bt); ppr.append(b)

    # ---------- inline markup: **bold** and `code` ----------
    def runs(self, p, text, size=None, color=None, bold=None, italic=None):
        for part in re.split(r'(\*\*.+?\*\*|`.+?`)', text):
            if not part: continue
            if part.startswith('**') and part.endswith('**'):
                r = p.add_run(part[2:-2]); r.bold = True
            elif part.startswith('`') and part.endswith('`'):
                r = p.add_run(part[1:-1]); r.font.name = 'Consolas'
                r._r.get_or_add_rPr().get_or_add_rFonts().set(qn('w:hAnsi'), 'Consolas')
                r.font.color.rgb = CODE
            else:
                r = p.add_run(part)
                if bold: r.bold = True
            if size: r.font.size = Pt(size)
            if color is not None and not (part.startswith('`')): r.font.color.rgb = color
            if italic: r.italic = True
        return p

    def h1(self, t, page_break=False):
        if page_break: self.pagebreak()
        return self.d.add_heading(t, 1)
    def h2(self, t): return self.d.add_heading(t, 2)
    def h3(self, t): return self.d.add_heading(t, 3)
    def p(self, t, **kw):
        p = self.d.add_paragraph(); self.runs(p, t, **kw); return p
    def bullets(self, items, level=1):
        for it in items:
            p = self.d.add_paragraph(style='List Bullet' if level == 1 else 'List Bullet 2')
            self.runs(p, it)
    def pagebreak(self):
        self.d.add_paragraph().add_run().add_break(WD_BREAK.PAGE)

    # ---------- tables ----------
    def _shade(self, cell, hexcol):
        tcPr = cell._tc.get_or_add_tcPr(); sh = OxmlElement('w:shd')
        sh.set(qn('w:val'), 'clear'); sh.set(qn('w:color'), 'auto'); sh.set(qn('w:fill'), hexcol); tcPr.append(sh)
    def _row_props(self, row, header=False):
        trPr = row._tr.get_or_add_trPr()
        cs = OxmlElement('w:cantSplit'); trPr.append(cs)
        if header:
            th = OxmlElement('w:tblHeader'); trPr.append(th)
    def _borders(self, tbl, color='C9B8A6'):
        tblPr = tbl._tbl.tblPr; b = OxmlElement('w:tblBorders')
        for e in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
            x = OxmlElement('w:' + e)
            for k, v in (('val', 'single'), ('sz', '4'), ('space', '0'), ('color', color)): x.set(qn('w:' + k), v)
            b.append(x)
        tblPr.append(b)
    def _cell_margins(self, tbl, top=60, bottom=60, left=90, right=90):
        tblPr = tbl._tbl.tblPr; m = OxmlElement('w:tblCellMar')
        for k, v in (('top', top), ('left', left), ('bottom', bottom), ('right', right)):
            x = OxmlElement('w:' + k); x.set(qn('w:w'), str(v)); x.set(qn('w:type'), 'dxa'); m.append(x)
        tblPr.append(m)

    def _grid(self, t, widths):
        grid = t._tbl.tblGrid
        for gc, w in zip(grid.findall(qn('w:gridCol')), widths):
            gc.set(qn('w:w'), str(int(w * 1440)))
        tblPr = t._tbl.tblPr
        tw = tblPr.find(qn('w:tblW'))
        if tw is None:
            tw = OxmlElement('w:tblW'); tblPr.append(tw)
        tw.set(qn('w:w'), str(int(sum(widths) * 1440))); tw.set(qn('w:type'), 'dxa')
        lay = OxmlElement('w:tblLayout'); lay.set(qn('w:type'), 'fixed'); tblPr.append(lay)

    def table(self, headers, rows, widths, size=9.5, first_bold=False):
        t = self.d.add_table(rows=1, cols=len(headers))
        t.alignment = WD_TABLE_ALIGNMENT.CENTER; t.autofit = False
        self._borders(t); self._cell_margins(t)
        hdr = t.rows[0]; self._row_props(hdr, header=True)
        for i, h in enumerate(headers):
            c = hdr.cells[i]; c.width = Inches(widths[i]); self._shade(c, '1F3A5F')
            pp = c.paragraphs[0]; pp.paragraph_format.space_after = Pt(0); pp.paragraph_format.keep_with_next = True
            r = pp.add_run(h); r.bold = True; r.font.size = Pt(size); r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        self._grid(t, widths)
        for ri, row in enumerate(rows):
            rr = t.add_row(); self._row_props(rr)
            for i, val in enumerate(row):
                c = rr.cells[i]; c.width = Inches(widths[i])
                if ri % 2 == 1: self._shade(c, 'F6EFE7')
                lines = val if isinstance(val, list) else [val]
                for li, line in enumerate(lines):
                    pp = c.paragraphs[0] if li == 0 else c.add_paragraph()
                    pp.paragraph_format.space_after = Pt(2); pp.paragraph_format.line_spacing = 1.05
                    self.runs(pp, line, size=size, bold=(first_bold and i == 0))
        self.d.add_paragraph().paragraph_format.space_after = Pt(2)
        return t

    def callout(self, title, lines, kind='decision'):
        fills = {'decision': ('EAF1F8', '1F3A5F'), 'guard': ('FBEDE4', 'B85C1E'), 'note': ('F2F2F2', '777777')}
        fill, edge = fills[kind]
        t = self.d.add_table(rows=1, cols=1); t.alignment = WD_TABLE_ALIGNMENT.CENTER; t.autofit = False
        self._cell_margins(t, 100, 100, 160, 140)
        tblPr = t._tbl.tblPr; b = OxmlElement('w:tblBorders')
        for e, sz, col in (('left', '24', edge), ('top', '4', edge), ('bottom', '4', edge), ('right', '4', edge)):
            x = OxmlElement('w:' + e)
            for k, v in (('val', 'single'), ('sz', sz), ('space', '0'), ('color', col)): x.set(qn('w:' + k), v)
            b.append(x)
        tblPr.append(b)
        self._grid(t, [6.7])
        row = t.rows[0]; self._row_props(row)
        c = row.cells[0]; c.width = Inches(6.7); self._shade(c, fill)
        p0 = c.paragraphs[0]; p0.paragraph_format.space_after = Pt(3); p0.paragraph_format.keep_with_next = True
        r = p0.add_run(title); r.bold = True; r.font.size = Pt(10.5); r.font.color.rgb = RGBColor.from_string(edge)
        for line in lines:
            pp = c.add_paragraph(); pp.paragraph_format.space_after = Pt(2)
            self.runs(pp, line, size=10)
        self.d.add_paragraph().paragraph_format.space_after = Pt(2)

    def save(self, path): self.d.save(path)
