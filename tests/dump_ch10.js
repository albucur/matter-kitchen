/* Dump Finale (Batch 10) keys and Final Acid Test items to JSON for SymPy verification. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.resolve(__dirname, '..');
const ctx = { window: {} };
vm.createContext(ctx);
for (const rel of ['chapters/ch10/ch10-data.js', 'chapters/ch10/ch10-keys.js', 'chapters/ch10/ride-data.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), ctx, { filename: rel });
}
const rideItems = ctx.window.MK_RIDE.items.map(it => {
  const o = { id: it.id, tier: it.tier, fmt: it.fmt };
  if (it.fmt === 'commit') { o.ans = it.predict.ans; o.nopts = it.predict.opts.length; }
  else {
    const r = { pick: arr => arr[0] };
    const v = it.gen(r);
    o.sampleAns = it.ans(v);
  }
  return o;
});
const M = ctx.window.MK_CH10_MODEL;
const ST = ctx.window.MK_CH10_STATIONS;
const tot = M.planTotals(ST.map(s => s.id));
console.log(JSON.stringify({
  keys: ctx.window.MK_CH10_KEYS,
  modelTotals: tot,
  orderGood: M.orderValid(['saline', 'glass', 'soap', 'steel', 'buffer', 'power', 'medicine']),
  orderBad: M.orderValid(['buffer', 'saline', 'glass', 'soap', 'steel', 'power', 'medicine']),
  saline3L: M.salineGrams(3),
  bank4: M.cellBankVoltage(4),
  wash2: M.twoWashRecoveryPct(4),
  ruleCount: Object.keys(ctx.window.MK_CH10_RULES).length,
  openCount: Object.keys(ctx.window.MK_CH10_OPEN).length,
  ride: { ch: ctx.window.MK_RIDE.ch, items: rideItems }
}));
