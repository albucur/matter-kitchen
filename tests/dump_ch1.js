// Loads the shipped Chapter I data with a stub window and prints JSON: ride items x 200 seeds, toy keys, cards, records.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const ctx = { console: console, Math: Math, JSON: JSON }; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['assets/js/ride-config.js', 'assets/js/ride.js', 'chapters/ch1/ride-data.js', 'chapters/ch1/ch1-keys.js', 'assets/js/deck-data.js', 'archive/records.js'])
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
const SEEDS = +(process.argv[2] || 200);
const items = ctx.MK_RIDE.items.map(it => {
  const out = { id: it.id, tier: it.tier, fmt: it.fmt, heavy: !!it.heavy, unit: it.unit || null, units: it.units || null, tol: it.tol == null ? null : it.tol,
    cards: it.cards || null, cardsAlt: it.cardsAlt || null, hasAns: typeof it.ans === 'function', bugLine: it.bugLine, nLines: it.lines ? it.lines.length : null,
    why: it.why ? it.why.map(w => !!w.ok) : null, steps: it.steps ? it.steps.length : null, decoys: it.decoys ? it.decoys.length : null,
    traps: it.opts && it.opts[0] && it.opts[0].trap != null ? it.opts.map(o => o.trap) : null, follow: it.follow ? it.follow.opts.map(o => !!o.ok) : null,
    predict: it.predict ? { n: it.predict.opts.length, ans: it.predict.ans } : null, stances: it.stances ? it.stances.map(s => [s.k, s.score]) : null,
    text: [it.text, it.ask, it.sol, it.insight, it.hint, it.wrong].filter(Boolean).join(' '), runs: [] };
  if (out.hasAns) for (let s = 1; s <= SEEDS; s++) { const R = ctx.MKRide.rng(s * 7919 + 13); const v = it.gen ? it.gen(R) : {}; out.runs.push({ v: v, a: it.ans(v) }); }
  return out;
});
const draws = [];
for (const tc of ctx.MK_RIDE_CONFIG.tiers) { let okCount = 0; const seen = {}; for (let seed = 1; seed <= SEEDS; seed++) { const R = ctx.MKRide.rng(seed); const pool = ctx.MK_RIDE.items.filter(i => i.tier === tc.tier); const q = R.shuffle(pool).slice(0, tc.draw); if (q.length === tc.draw && new Set(q.map(i => i.id)).size === tc.draw) okCount++; q.forEach(i => seen[i.id] = 1); } draws.push({ tier: tc.tier, ok: okCount, covered: Object.keys(seen).length }); }
const fills = ctx.MK_RIDE.items.map(it => { let bad = 0; const src = [it.text, it.ask, it.sol, it.insight, it.wrong].concat(it.lines || []).filter(Boolean).join(' '); for (let s = 1; s <= SEEDS; s++) { const v = it.gen ? it.gen(ctx.MKRide.rng(s)) : {}; const out = ctx.MKRide.fill(src, v); const m = out.match(/(^|[\s(×\/=])\{[a-zA-Z]\w*\}/g); if (m) bad++; for (const k in v) if (typeof v[k] !== 'number' || !isFinite(v[k])) bad++; } return { id: it.id, bad: bad }; });
process.stdout.write(JSON.stringify({ draws: draws, fills: fills, items: items, keys: ctx.MK_CH1_KEYS, cards: ctx.MK_DECK_CARDS, records: ctx.MK_RECORDS, tolDefault: ctx.MK_RIDE_CONFIG.tolDefault, tiers: ctx.MK_RIDE_CONFIG.tiers }));
