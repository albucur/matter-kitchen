/* I.4 BATCH TEST · The Cargo Manifest. Find Mo's faulty line, then balance 50.0 kg of iron and carbon by atom count. No multiple choice. */
(function () {
  var K = MK_CH1_KEYS.cargo, U = MKCH, root = document.getElementById('field-root');
  var LINES = ['Cargo cap: 50.0 kg on the supply drone.', 'Order: equal numbers of iron atoms and carbon atoms, for steel testing.', 'Plan: 25.0 kg of iron + 25.0 kg of carbon gives equal atoms.', 'Iron ~55.85 g/mol, carbon ~12.01 g/mol (from the ledger).'];
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">Mo drafted the drone manifest. One line is wrong. Tap it. Then fix the load: slide the iron until the atom counts match, and tell Mo how far off the plan was.</p><ol class="mk-manifest">' + LINES.map(function (l, i) { return '<li><button type="button" class="mk-line" aria-pressed="false" data-i="' + i + '"><span class="mk-small">MO-LARR · LINE ' + (i + 1) + '</span> ' + l + '</button></li>'; }).join('') + '</ol><div class="mk-field-inputs"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var pickI = -1, lines = root.querySelectorAll('.mk-line');
  lines.forEach(function (b) { b.onclick = function () { pickI = +b.getAttribute('data-i'); lines.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }; });
  var fe = U.slider({ label: 'Iron in the load', min: 0, max: 50, step: 0.05, value: 25, unit: 'kg', digits: 2, onInput: show });
  var meter = U.el('p', 'mk-meter');
  var ratio = U.entry({ label: 'In Mo\u2019s plan, carbon atoms per iron atom', step: 0.01, digits: 2 });
  var inp = root.querySelector('.mk-field-inputs'); inp.appendChild(fe); inp.appendChild(meter); inp.appendChild(ratio);
  function show() { meter.innerHTML = 'Carbon: <b>' + U.fmt(K.cap - fe.get()) + ' kg</b> (the rest of the cap)'; }
  show();
  var sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result');
  root.querySelector('.mk-field-go').appendChild(U.button('SEND THE MANIFEST', 'mk-btn-hot', check));
  function check() {
    if (pickI !== 2) { U.say(sayBox, 'v', pickI < 0 ? 'Tap the line that is wrong first.' : 'That line checks out. Find the one that confuses equal mass with equal count.'); return; }
    var f = fe.get(), c = K.cap - f, nFe = f / 55.845, nC = c / 12.011, bal = Math.abs(nFe - nC) / Math.max(nFe, nC) <= 0.003;
    var rOk = U.within(ratio.get(), K.moRatio, K.tol);
    if (!bal) { U.say(sayBox, 'v', 'The drone counts ' + U.fmt(nFe * 1000, 0) + ' mol of iron against ' + U.fmt(nC * 1000, 0) + ' mol of carbon. Not equal yet.'); return; }
    var stars = U.field(rOk ? 3 : 2);
    U.say(sayBox, 'v', 'Balanced: 41.15 kg of iron and 8.85 kg of carbon, 737 mol of each. ' + (rOk ? 'And yes: 25 kg of carbon is 4.65 times as many atoms as 25 kg of iron.' : 'Mo\u2019s ratio is off: divide each 25 kg by its g/mol and compare.'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  window.MK_FIELD_CARGO = { solve: function () { lines[2].click(); fe.set(41.15); ratio.set('4.65'); check(); }, check: check };
  MK_QZ.push({ id: 'cargo', tab: 'field', title: 'THE CARGO MANIFEST', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Tap line 3 (equal mass is not equal count)', 'Iron: 41.15 kg (carbon 8.85 kg)', 'Mo\u2019s ratio: 4.65'], hook: 'MK_FIELD_CARGO', call: 'solve' }] });
})();
