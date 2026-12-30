#!/usr/bin/env node
/* Dumps Batch VIII keys, model outputs and Acid Test VIII items across N seeds for SymPy verification (tests/verify_ch8.py). */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const SEEDS = +(process.argv[2] || 200);
const ctx = { window: {}, console, Math, Number, String, Array, Object, Boolean, isFinite, parseFloat, parseInt, JSON };
ctx.globalThis = ctx;
for (const f of ['chapters/ch8/ch8-data.js', 'chapters/ch8/ch8-keys.js', 'chapters/ch8/ride-data.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
}
function rng(seed) {
  let s = (seed >>> 0) || 1;
  const next = () => { s = (Math.imul(1664525, s) + 1013904223) >>> 0; return s / 4294967296; };
  return {
    next,
    pick: a => a[Math.floor(next() * a.length)],
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1))
  };
}
const M = ctx.window.MK_CH8_MODEL;
const model = {
  ZnCu: M.cellSolve('zn', 'cu', 1, true),
  ZnCu5: M.cellSolve('zn', 'cu', 5, true),
  ZnCuOpen: M.cellSolve('zn', 'cu', 1, false),
  ZnAg3: M.cellSolve('zn', 'ag', 3, true),
  FeCu: M.displaces('fe', 'cu'),
  CuFe: M.displaces('cu', 'fe'),
  farCu30: M.faraday(2.0, 30, 63.546, 2),
  hull1S: M.hullSolve('painted', true, 1),
  hull2S: M.hullSolve('painted', true, 2),
  hull1C: M.hullSolve('painted', false, 1),
  hull3B: M.hullSolve('bare', false, 3)
};
const items = ctx.window.MK_RIDE.items.map(it => {
  const out = { id: it.id, tier: it.tier, fmt: it.fmt || 'tools', tol: it.tol || 0.01 };
  if (it.gen && it.ans) {
    out.samples = [];
    for (let sd = 1; sd <= SEEDS; sd++) {
      const v = it.gen(rng(sd * 997 + it.id.charCodeAt(0) * 31 + it.id.charCodeAt(1)));
      out.samples.push({ seed: sd, v, ans: it.ans(v) });
    }
  }
  return out;
});
process.stdout.write(JSON.stringify({ keys: ctx.window.MK_CH8_KEYS, model, items }));
