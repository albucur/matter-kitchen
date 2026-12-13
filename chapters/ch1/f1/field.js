/* I.1 BATCH TEST · The Leaky Ledger. Place stoppers on the steps that were sealed, then find the missing gas. No multiple choice. */
(function () {
  var K = MK_CH1_KEYS.ledger, U = MKCH, root = document.getElementById('field-root');
  var STEPS = ['Rust a nail in the flask', 'Dissolve salt in the water', 'Mix baking soda with vinegar', 'Cool the flask and re-weigh'];
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">The colony bakery bench. A smudged ledger tracks four steps on one flask. The final total is <b>14.0 g light</b>. Tap a step to put the stopper on it if you think it was sealed. Leave the leaky one open. Then account for the missing gas.</p>' +
    '<ol class="mk-ledger">' + STEPS.map(function (s, i) { return '<li><button type="button" class="mk-stop" aria-pressed="false" data-i="' + i + '"><span class="mk-stop-ico" aria-hidden="true"></span><span>Step ' + (i + 1) + ': ' + s + '</span></button></li>'; }).join('') + '</ol>' +
    '<p class="mk-small">Equation you may need: \\(\\ce{NaHCO3 + CH3COOH -> CH3COONa + H2O + CO2}\\)</p><div class="mk-field-inputs"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var stops = root.querySelectorAll('.mk-stop'); stops.forEach(function (b) { b.onclick = function () { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); }; });
  var gas = U.entry({ label: 'Mass of gas that escaped', step: 0.1, units: ['g', 'mL', 'mol'], digits: 1 });
  var soda = U.entry({ label: 'Baking soda that reacted', step: 0.1, units: ['g', 'mL', 'mol'], digits: 1 });
  var inp = root.querySelector('.mk-field-inputs'); inp.appendChild(gas); inp.appendChild(soda);
  var sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result');
  root.querySelector('.mk-field-go').appendChild(U.button('PLAY THE RUN BACK', 'mk-btn-hot', check));
  function check() {
    var open = [].filter.call(stops, function (b) { return b.getAttribute('aria-pressed') !== 'true'; }).map(function (b) { return +b.getAttribute('data-i') + 1; });
    var stepOk = open.length === 1 && open[0] === K.leakStep;
    var gOk = gas.unit() === 'g' && U.within(gas.get(), K.co2, K.tol), sOk = soda.unit() === 'g' && U.within(soda.get(), K.soda, K.tol);
    if (!stepOk) { U.say(sayBox, 'v', open.length === 0 ? 'Every step sealed and still 14 g gone? Then the ledger lies. Find the step that ran open.' : 'The replay shows the mass leaving at a different step. Which step makes a gas?'); return; }
    var stars = U.field(gOk && sOk ? 3 : (gOk || sOk) ? 2 : 1);
    U.say(sayBox, 'v', (gOk && sOk ? 'Leak found and fully accounted for.' : gOk || sOk ? 'Right step. One mass is off, or its unit is.' : 'Right step. Now put a number on the gas.') + ' 14.0 g of \\(\\ce{CO2}\\) is 14.0 ÷ 44.01 = 0.318 mol, so 0.318 × 84.01 = 26.7 g of baking soda reacted.');
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>'; if (window.MKMath) MKMath.render(out);
  }
  window.MK_FIELD_LEDGER = { solve: function () { stops.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i + 1 !== K.leakStep)); }); gas.set('14.0', 'g'); soda.set('26.7', 'g'); check(); }, check: check };
  MK_QZ.push({ id: 'leaky-ledger', tab: 'field', title: 'THE LEAKY LEDGER', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Stoppers on steps 1, 2 and 4; step 3 open', 'Gas: 14.0 g', 'Baking soda: 26.7 g'], hook: 'MK_FIELD_LEDGER', call: 'solve' }] });
})();
