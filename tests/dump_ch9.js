/* Dump Batch IX keys and deck cards to JSON for SymPy verification. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.resolve(__dirname, '..');
const ctx = { window: {} };
vm.createContext(ctx);
for (const rel of ['chapters/ch9/ch9-data.js', 'chapters/ch9/ch9-keys.js', 'chapters/ch9/ride-data.js', 'assets/js/deck-data.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), ctx, { filename: rel });
}
console.log(JSON.stringify({
  keys: ctx.window.MK_CH9_KEYS,
  ride: ctx.window.MK_RIDE_DATA,
  cards: ctx.window.MK_DECK_CARDS.filter(c => c.ch === 9)
}));
