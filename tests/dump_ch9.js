/* Dump Batch IX keys, Acid Test IX items, and deck cards to JSON for SymPy verification. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.resolve(__dirname, '..');
const ctx = { window: {} };
vm.createContext(ctx);
for (const rel of ['chapters/ch9/ch9-data.js', 'chapters/ch9/ch9-keys.js', 'chapters/ch9/ride-data.js', 'assets/js/deck-data.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), ctx, { filename: rel });
}
const rideItems = ctx.window.MK_RIDE.items.map(it => {
  const o = { id: it.id, tier: it.tier, fmt: it.fmt };
  if (it.fmt === 'commit') { o.ans = it.predict.ans; o.nopts = it.predict.opts.length; }
  else {
    let seed = 42;
    const r = { pick: arr => arr[0] };
    const v = it.gen(r);
    o.sampleAns = it.ans(v);
  }
  return o;
});
console.log(JSON.stringify({
  keys: ctx.window.MK_CH9_KEYS,
  ride: { ch: ctx.window.MK_RIDE.ch, items: rideItems },
  cards: ctx.window.MK_DECK_CARDS.filter(c => c.ch === 9)
}));
