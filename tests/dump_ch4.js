// Loads the shipped Batch IV data with a stub window and prints JSON: Acid Test items x seeds, keys, data, cards, records.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const ctx = { console: console, Math: Math, JSON: JSON }; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['assets/js/ride-config.js', 'assets/js/ride.js', 'chapters/ch4/ride-data.js', 'chapters/ch4/ch4-keys.js', 'chapters/ch4/ch4-data.js', 'assets/js/deck-data.js', 'archive/records.js'])
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
const SEEDS = +(process.argv[2] || 200);
const items = ctx.MK_RIDE.items.map(it => {
  const out = { id: it.id, tier: it.tier, fmt: it.fmt, heavy: !!it.heavy, unit: it.unit == null ? null : it.unit, units: it.units || null, tol: it.tol == null ? null : it.tol,
    cards: it.cards || null, hasAns: typeof it.ans === 'function', bugLine: it.bugLine, nLines: it.lines ? it.lines.length : null,
    why: it.why ? it.why.map(w => !!w.ok) : null, steps: it.steps ? it.steps.length : null, decoys: it.decoys ? it.decoys.length : null,
    predict: it.predict ? { n: it.predict.opts.length, ans: it.predict.ans } : null, stances: it.stances ? it.stances.map(s => [s.k, s.score]) : null,
    text: [it.text, it.ask, it.sol, it.insight, it.hint].filter(Boolean).join(' '), runs: [] };
  if (out.hasAns) for (let s = 1; s <= SEEDS; s++) { const R = ctx.MKRide.rng(s * 7919 + 13); const v = it.gen ? it.gen(R) : {}; out.runs.push({ v: v, a: it.ans(v) }); }
  return out;
});
process.stdout.write(JSON.stringify({ ch: ctx.MK_RIDE.ch, items: items, keys: ctx.MK_CH4_KEYS, VSEPR: ctx.MK_CH4_VSEPR, HEAT: ctx.MK_CH4_HEAT,
  MM: ctx.MK_CH4_MM, DISSOLVE: ctx.MK_CH4_DISSOLVE, FREEZE: ctx.MK_CH4_FREEZE, SALTS: ctx.MK_CH4_SALTS, SOAP: ctx.MK_CH4_SOAP,
  cards: ctx.MK_DECK_CARDS, records: ctx.MK_RECORDS, tolDefault: ctx.MK_RIDE_CONFIG.tolDefault }));
