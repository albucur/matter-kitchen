/* IV.5 BATCH TEST · Scrub Trial. Tune tail length, head charge and water hardness to clean a plate, then explain one
   failure. Uses the stated Soap Bench model (score = 100 × tail × head × water; clean at 70 or more). */
(function () {
  var U = MKCH, S = MK_CH4_SOAP, root = document.getElementById('field-root');
  function tailF(n) { return n >= 12 && n <= 18 ? 1.0 : n >= 8 && n <= 11 ? 0.6 : 0.4; }
  function score(t, h, w) { return Math.round(100 * tailF(t) * (h === 'charged' ? 1.0 : 0.5) * S.water[w]); }
  var tries = 0;
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">Scrub trial: set a <b>tail length</b>, a <b>head</b> and the <b>water</b> so the plate comes clean (score 70 or more) in <b>soft water</b>. Then choose why a short-tailed, uncharged molecule fails.</p>' +
    '<div class="mk-field-inputs"></div><div class="mk-ro2" aria-live="polite"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var inp = root.querySelector('.mk-field-inputs'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result'), ro = root.querySelector('.mk-ro2');
  var tail = U.slider({ label: 'Tail length (carbon atoms)', min: 4, max: 18, step: 1, value: 6, digits: 0, onInput: paint });
  var head = U.seg({ label: 'Head', items: [['charged', 'Charged'], ['neutral', 'Uncharged']], value: 'neutral', onChange: paint });
  var water = U.seg({ label: 'Water', items: [['soft', 'Soft'], ['hard', 'Hard'], ['veryhard', 'Very hard']], value: 'soft', onChange: paint });
  inp.appendChild(tail); inp.appendChild(head); inp.appendChild(water);
  var sel = U.el('div', 'mk-ctl'); sel.innerHTML = '<label for="why-fail">Why does a short, uncharged molecule fail?</label><div class="mk-ctl-row"><select id="why-fail" aria-label="Why a short uncharged molecule fails"><option value="">choose…</option>' +
    '<option value="a">A short tail grips grease poorly, and an uncharged head is not pulled into water, so no micelle carries the grease away</option><option value="b">Short molecules are too heavy to move</option><option value="c">Uncharged heads burn the grease</option></select></div>';
  inp.appendChild(sel); var why = sel.querySelector('select');
  function paint() { ro.innerHTML = '<div><span>Cleaning score</span><b>' + score(tail.get(), head.get(), water.get()) + ' of 100</b></div>'; }
  root.querySelector('.mk-field-go').appendChild(U.button('CHECK THE SCRUB', 'mk-btn-hot', check));
  function check() {
    tries++;
    var sc = score(tail.get(), head.get(), water.get());
    if (water.get() !== 'soft' || sc < S.clean) { U.say(sayBox, 'v', 'Score ' + sc + ' in ' + water.get().replace('veryhard', 'very hard') + ' water. The trial asks for soft water and a score of 70 or more: a tail of 12 to 18 and a charged head.'); return; }
    var wOk = why.value === 'a';
    var stars = U.field(wOk ? (tries === 1 ? 3 : 2) : 1);
    U.say(sayBox, 'v', 'Score ' + sc + ': clean. ' + (wOk ? 'Right: both ends matter. One hand in the grease, one in the water.' : 'Now explain the failure.'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  paint();
  window.MK_FIELD_SCRUB = { solve: function () { tail.set(16); head.set('charged'); water.set('soft'); why.value = 'a'; paint(); check(); }, check: check,
    fail: function () { tail.set(5); head.set('neutral'); water.set('soft'); check(); } };
  MK_QZ.push({ id: 'scrub-trial', tab: 'field', title: 'SCRUB TRIAL', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Tail 12 to 18', 'Charged head', 'Soft water', 'Score 100', 'Explain the short uncharged failure'], hook: 'MK_FIELD_SCRUB', call: 'solve' }] });
})();
