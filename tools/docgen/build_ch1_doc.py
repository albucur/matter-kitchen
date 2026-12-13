#!/usr/bin/env python3
"""Build the Windows-friendly Word review doc for Chapter I (script + checkride plan) from the Markdown sources."""
import re, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from lib import Doc, NAVY, COPPER
from docx.shared import Pt, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = sys.argv[1] if len(sys.argv) > 1 else '/workspace/matter-kitchen-ch1-script-and-plan.docx'
TW = 6.7
BT = chr(96)

def inline(t):
    # LaTeX \( ... \) -> monospace code span without delimiters; bare \ce{...} -> code span
    t = re.sub(r'\\\((.+?)\\\)', lambda m: BT + m.group(1).strip() + BT, t)
    out = []; parts = t.split(BT)
    for k, seg in enumerate(parts):
        if k % 2 == 0:
            seg = re.sub(r'(\\ce\{[^{}]*\})', lambda m: BT + m.group(1) + BT, seg)
            out.append(seg)
        else:
            out.append(BT + seg + BT)
    return ''.join(out)

def widths_for(header, rows):
    n = len(header); lens = []
    for i in range(n):
        vals = [header[i]] + [r[i] if i < len(r) else '' for r in rows]
        avg = sum(min(len(v), 400) for v in vals) / len(vals)
        lens.append(max(avg, 6))
    minw = []
    for i in range(n):
        vals = [header[i]] + [r[i] if i < len(r) else '' for r in rows]
        longest = max((len(wd) for v in vals for wd in re.split(r'[\s/]+', v) if wd), default=4)
        minw.append(min(1.6, longest * 0.075 + 0.2))
    w = [max(minw[i], TW * l / sum(lens)) for i, l in enumerate(lens)]
    fixed = sum(minw)
    # scale only the flexible part so minimums hold
    over = sum(w) - TW
    if over > 0:
        flex = [w[i] - minw[i] for i in range(n)]
        fs = sum(flex) or 1
        w = [w[i] - over * flex[i] / fs for i in range(n)]
    return w

def split_row(line):
    return [inline(c.strip()) for c in line.strip().strip('|').split('|')]

def render(D, path, part_title, first=False):
    lines = open(path, encoding='utf-8').read().split('\n')
    D.h1(part_title, page_break=not first)
    i = 0; para = []
    def flush():
        nonlocal para
        if para: D.p(inline(' '.join(para))); para = []
    while i < len(lines):
        ln = lines[i]
        if ln.startswith('# '):
            flush(); i += 1; continue
        if ln.startswith('### '):
            flush(); D.h3(ln[4:].strip()); i += 1; continue
        if ln.startswith('## '):
            flush(); D.h2(ln[3:].strip()); i += 1; continue
        if ln.startswith('> '):
            flush(); body = ln[2:].strip()
            m = re.match(r'\*\*(.+?):\*\*\s*(.*)', body)
            title, text = (m.group(1), m.group(2)) if m else ('NOTE', body)
            D.callout(title, [inline(text)], kind='guard' if title in ('GATE', 'NON-NEGOTIABLE') else 'decision')
            i += 1; continue
        if ln.startswith('|'):
            flush(); block = []
            while i < len(lines) and lines[i].startswith('|'):
                block.append(lines[i]); i += 1
            header = split_row(block[0]); rows = [split_row(b) for b in block[2:]]
            rows = [r + [''] * (len(header) - len(r)) for r in rows]
            D.table(header, rows, widths_for(header, rows), size=8.5 if len(header) >= 5 else 9, first_bold=True)
            continue
        if ln.startswith('- '):
            flush(); D.bullets([inline(ln[2:])]); i += 1; continue
        if re.match(r'^\s{2,}[a-z]\.\s', ln):
            flush(); D.bullets([inline(ln.strip())], level=2); i += 1; continue
        if re.match(r'^\d+\.\s', ln):
            flush(); D.p(inline(ln)); i += 1; continue
        if not ln.strip():
            flush(); i += 1; continue
        para.append(ln.strip()); i += 1
    flush()

D = Doc()
p = D.d.add_paragraph(); r = p.add_run('Matter Kitchen'); r.font.size = Pt(26); r.bold = True; r.font.color.rgb = NAVY
p = D.d.add_paragraph(); r = p.add_run('Milestone 1, Phase 1: Forge Kitchen Style Swatch, Chapter I Script and CASS ASKS Checkride Plan'); r.font.size = Pt(13); r.bold = True; r.font.color.rgb = COPPER
D.p('Draft for approval · Sunday, Dec 13, 2026 (ET) · Nothing is published; no art beyond the style swatch; no app code.')
D.h1('At a Glance')
D.table(['Item', 'State'], [
 ['Forge Kitchen style swatch', 'Generated once, inspected, kept (bright coastal workshop, copper and brass against a cobalt-blue flame, sea daylight, glowing molecules, no people, no text). Shown below. Waiting on approval.'],
 ['Avram canonical references', 'Both Build the Suit canonicals copied into refs/ and verified as valid PNGs (arena drums 960×720; bunk stretch 432×235).'],
 ['Chapter I script', 'Five lessons (I.1 to I.5, I.5 is the STRETCH), 54 story panels with image prompts, 5 toys, 5 Batch Tests, 18 RECIPE CODE cards (zero VECTOR badges), BATCH NOTES, 8 STOREROOM records, examiner lines, 12 open questions.'],
 ['Avram tie-ins', 'Ice hockey is the principal tie-in in every lesson (owner update, Dec 13); volleyball and drums secondary; video games stay in.'],
 ['Chapter I checkride plan', '30 items (8 / 8 / 8 / 6) across Kitchen Bench, Foundry, Refinery and the cloaked Kiln / Reactor; all six formats; calibration 75 / 75 / 75 % numeric and 67 % conceptual on tier 4; 7 heavy-math flags.'],
 ['Math check', 'Every number in the script and plan re-computed in Python (equation balancing by SymPy nullspace, molar masses, stoichiometry, energy, gas laws): 127 checks, 0 failures.'],
 ['Next gate', 'Approve the swatch, the script and the plan (or answer the open questions by number). Then cast model sheets, then Chapter I art.'],
], [1.8, 4.9], size=9.5, first_bold=True)
sw = os.path.join(ROOT, 'refs', 'style-swatch-forge-kitchen.png')
if os.path.exists(sw):
    D.h2('Forge Kitchen style swatch')
    pic = D.d.add_paragraph(); pic.alignment = WD_ALIGN_PARAGRAPH.CENTER
    pic.add_run().add_picture(sw, width=Inches(4.6))
    D.p('The swatch sets palette, light and rendering only. Cast model sheets come next, after approval; Avram is always drawn from his canonical references, never from words.')
D.callout('DECISIONS NEEDED (reply by number; defaults apply)', [
 '1. Approve the Forge Kitchen swatch as the art direction. Default: yes.',
 '2. Approve the Chapter I script with its section 9 defaults (12 items). Default: yes.',
 '3. Approve the Chapter I checkride plan with its section 7 defaults (4 items). Default: yes.',
 '4. After approval, generate the cast model sheets before any panel. Default: yes.'], kind='decision')
render(D, os.path.join(ROOT, 'docs/plans/ch1-script.md'), 'Part A · Chapter I Script: What Is Stuff?')
render(D, os.path.join(ROOT, 'docs/plans/ch1-checkride-plan.md'), 'Part B · Chapter I CASS ASKS Checkride Plan')
D.save(OUT)
print('saved', OUT)
