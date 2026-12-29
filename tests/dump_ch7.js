/* Dump Batch VII Acid Test items (200 seeds each), keys, constants, models, Recipe Cards and Storeroom records as JSON for tests/verify_ch7.py. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..'), SEEDS = +(process.argv[2] || 200);
const ctx = { window: {}, Math, Number, String, Array, Object, Boolean, RegExp, JSON, isFinite, parseFloat, parseInt };
ctx.window = ctx;
['assets/js/ride-config.js', 'assets/js/deck-data.js', 'archive/records.js', 'chapters/ch7/ch7-data.js', 'chapters/ch7/ch7-keys.js', 'chapters/ch7/ride-data.js']
  .forEach(f => vm.runInNewContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }));

function rng(seed) { var s = seed >>> 0; return { pick: a => { s = (1664525 * s + 1013904223) >>> 0; return a[s % a.length]; } }; }
function fill(t, v) { return String(t || '').replace(/\{(\w+)\}/g, (m, k) => (v && k in v) ? v[k] : m); }

const items = ctx.MK_RIDE.items.map(it => {
  const out = { id: it.id, tier: it.tier, fmt: it.fmt, tags: it.tags, unit: it.unit, units: it.units, tol: it.tol, cards: it.cards, cardsAlt: it.cardsAlt, text: it.text };
  if (it.fmt === 'tools') {
    out.runs = [];
    for (let s = 1; s <= SEEDS; s++) {
      const v = it.gen ? it.gen(rng(s)) : {};
      out.runs.push({ v, a: it.ans(v) });
    }
  }
  if (it.fmt === 'bug') { out.bugLine = it.bugLine; out.nLines = it.lines.length; out.why = it.why.map(x => x.ok ? 1 : 0); }
  if (it.fmt === 'plan') { out.steps = it.steps.length; out.decoys = it.decoys.length; }
  if (it.fmt === 'mc') { out.traps = it.opts.map(x => x.trap); out.follow = it.follow.opts.map(x => x.ok ? 1 : 0); }
  if (it.fmt === 'commit') { out.predict = { ans: it.predict.ans, n: it.predict.opts.length }; }
  if (it.fmt === 'argue') { out.stances = it.stances.map(x => [x.k, x.score]); }
  let bad = 0;
  for (let s = 1; s <= SEEDS; s++) {
    const v = it.gen ? it.gen(rng(s)) : {};
    const txt = fill(it.text, v) + ' ' + fill(it.ask, v) + ' ' + fill(it.sol, v);
    if (/\{[a-zA-Z0-9_]+\}/.test(txt)) bad++;
  }
  out.badFills = bad;
  return out;
});

const draws = [1, 2, 3, 4].map(t => {
  const pool = ctx.MK_RIDE.items.filter(i => i.tier === t);
  const need = ctx.MK_RIDE_CONFIG ? (ctx.MK_RIDE_CONFIG.tiers[t - 1].draw || 6) : (t < 4 ? 8 : 6);
  return { tier: t, pool: pool.length, need };
});

// Sample model outputs
const M = ctx.MK_CH7_MODEL;
const models = {
  strongHCl01: M.strongPH('acid', 0.1),
  strongHCl8:  M.strongPH('acid', 1e-8),
  strongNaOH2: M.strongPH('base', 0.01),
  ac01:        M.acidSolve('acetic', 0.1),
  ac10:        M.acidSolve('acetic', 1.0),
  formic001:   M.acidSolve('formic', 0.01),
  bufBlood0:   M.bufferSolve('carbonic', 0.02, 0.40, 0),
  bufBlood1:   M.bufferSolve('carbonic', 0.02, 0.40, 0.01),
  bufAc1:      M.bufferSolve('acetic', 0.20, 0.20, 0.04),
  titHalf:     M.titratePH('acetic', 0.0832, 25.0, 0.100, 10.4),
  titEq:       M.titratePH('acetic', 0.0832, 25.0, 0.100, 20.8),
  titHClEq:    M.titratePH('hcl', 0.0832, 25.0, 0.100, 20.8)
};

process.stdout.write(JSON.stringify({
  KW: ctx.MK_CH7_KW, keys: ctx.MK_CH7_KEYS, items, draws, models,
  cards: ctx.MK_DECK_CARDS.filter(c => c.ch === 7),
  allCardIds: ctx.MK_DECK_CARDS.map(c => c.id),
  records: ctx.MK_RECORDS.list.filter(r => r[0] === 7).map(r => ({ slug: r[4], rec: ctx.MK_RECORDS.recs[r[4]] }))
}));
