/* II.4 BATCH TEST · Ion Forecast. For each element, move electrons off or on until the outer shell is settled.
   Then pair two of your ions into a neutral salt and type its formula. At least three forecasts and the salt must be right. */
(function () {
  var U = MKCH, root = document.getElementById('field-root'), BY = MK_CH2_BY;
  var LIST = ['Mg', 'N', 'Al', 'F', 'Ca'];
  var WANT = { Mg: 2, N: -3, Al: 3, F: -1, Ca: 2 };
  var PAIRS = { 'Mg,F': 'MgF2', 'F,Mg': 'MgF2', 'Al,F': 'AlF3', 'F,Al': 'AlF3', 'Ca,F': 'CaF2', 'F,Ca': 'CaF2', 'Mg,N': 'Mg3N2', 'N,Mg': 'Mg3N2', 'Al,N': 'AlN', 'N,Al': 'AlN', 'Ca,N': 'Ca3N2', 'N,Ca': 'Ca3N2' };
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">Five elements. For each one, move electrons <b>off</b> or <b>on</b> until its outer shell is settled, and read the ion. Then choose <b>two</b> of your ions that pair into a neutral salt and type the formula of that salt (for example MgF2).</p>' +
    '<div id="fc"></div><div class="mk-field-inputs" id="salt"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var fc = root.querySelector('#fc'), salt = root.querySelector('#salt'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result');
  var moved = {}, chosen = [];
  LIST.forEach(function (s) { moved[s] = 0; });
  function charge(s) { return -moved[s]; }
  function outer(s) { var e = BY[s], sh = e.shells.slice(); sh[sh.length - 1] += moved[s]; return { n: sh[sh.length - 1], first: sh.length === 1, total: sh.reduce(function (a, b) { return a + b; }, 0) }; }
  function ionText(s) { var q = charge(s); return q === 0 ? s : s + (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '⁺' : '⁻'); }
  function paint() {
    fc.innerHTML = '';
    LIST.forEach(function (s) {
      var e = BY[s], o = outer(s);
      var row = U.el('div', 'mk-ref'); row.style.gridTemplateColumns = '9rem minmax(0,1fr) auto';
      var settled = o.first ? o.n === 2 : o.n === 8;
      row.innerHTML = '<label>' + e.name + '<br><span class="mk-small">shells ' + e.shells.join(', ') + '</span></label><div><b style="font-size:1.3rem">' + ionText(s) + '</b> · outer shell ' + o.n + (settled && charge(s) !== 0 ? ' · settled' : '') + '</div>';
      var btns = U.el('div', 'mk-row');
      var bm = U.button('− e⁻', 'mk-btn-sm', function () { moved[s]--; paint(); }); bm.setAttribute('aria-label', 'Remove an electron from ' + e.name);
      var bp = U.button('+ e⁻', 'mk-btn-sm', function () { moved[s]++; paint(); }); bp.setAttribute('aria-label', 'Add an electron to ' + e.name);
      var pk = U.button(chosen.indexOf(s) >= 0 ? 'CHOSEN' : 'PAIR', 'mk-btn-sm', function () { var i = chosen.indexOf(s); if (i >= 0) chosen.splice(i, 1); else { chosen.push(s); if (chosen.length > 2) chosen.shift(); } paint(); });
      pk.setAttribute('aria-pressed', String(chosen.indexOf(s) >= 0));
      btns.appendChild(bm); btns.appendChild(bp); btns.appendChild(pk); row.appendChild(btns); fc.appendChild(row);
    });
  }
  var fx = U.el('div', 'mk-ctl'); fx.innerHTML = '<label for="saltf">Formula of the salt from your two chosen ions</label><div class="mk-ctl-row"><input id="saltf" type="text" autocomplete="off" spellcheck="false"></div>';
  salt.appendChild(fx);
  root.querySelector('.mk-field-go').appendChild(U.button('FILE THE FORECAST', 'mk-btn-hot', check));
  function norm(s) { return String(s || '').replace(/[₀-₉]/g, function (c) { return String('₀₁₂₃₄₅₆₇₈₉'.indexOf(c)); }).replace(/\s+/g, ''); }
  function check() {
    var good = LIST.filter(function (s) { return charge(s) === WANT[s]; });
    if (good.length < 3) { U.say(sayBox, 'v', 'Only ' + good.length + ' forecast' + (good.length === 1 ? '' : 's') + ' right so far. Aim for a full outer shell: lose the outer electrons, or gain enough to reach 8.'); return; }
    if (chosen.length !== 2) { U.say(sayBox, 'v', 'Choose two ions with PAIR.'); return; }
    var a = chosen[0], b = chosen[1], qa = charge(a), qb = charge(b);
    if (qa * qb >= 0) { U.say(sayBox, 'v', 'A salt pairs a positive ion with a negative ion.'); return; }
    var want = PAIRS[[a, b].join(',')];
    var fOk = norm(fx.querySelector('input').value).toLowerCase() === want.toLowerCase();
    var stars = U.field(good.length === 5 && fOk ? 3 : fOk || good.length === 5 ? 2 : 1);
    U.say(sayBox, 'v', good.length + ' of 5 ion forecasts right: Mg²⁺, N³⁻, Al³⁺, F⁻, Ca²⁺. ' + (fOk ? 'Salt ' + want + ': the charges balance.' : 'The salt from ' + ionText(a) + ' and ' + ionText(b) + ' is ' + want + ': balance the charges.'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  paint();
  window.MK_FIELD_FORECAST = { solve: function () { LIST.forEach(function (s) { moved[s] = -WANT[s]; }); chosen = ['Mg', 'F']; fx.querySelector('input').value = 'MgF2'; paint(); check(); }, check: check };
  MK_QZ.push({ id: 'ion-forecast', tab: 'field', title: 'ION FORECAST', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Mg²⁺, N³⁻, Al³⁺, F⁻, Ca²⁺', 'Pair Mg and F', 'Salt MgF2'], hook: 'MK_FIELD_FORECAST', call: 'solve' }] });
})();
