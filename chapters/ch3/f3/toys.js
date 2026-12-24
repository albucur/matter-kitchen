/* III.3 BENCH RUN · METAL PRESS. Hammer layers of metal ions in a shared electron sea, test conduction,
   then add alloy atoms. Stylised, stated model: slip resistance = base + k × alloy %, conductivity falls with alloy %. */
(function () {
  var U = MKCH, M = MK_CH3_METALS, root = document.getElementById('toy-root');
  function slipStress(mat, pct) { var m = M[mat]; return m.base + m.k * pct; }
  function cond(mat, pct) { var m = M[mat]; return Math.max(5, m.cond - m.ck * pct); }
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: '<b>Hammer</b> pure copper with a force of <b>100</b>. See what the layers do.', steps: ['Material: copper', 'Hammer force 100', 'HAMMER'] },
    { id: 'm2', label: 'M2', text: 'Test <b>solid salt</b> and <b>copper</b> for conduction, then say why copper conducts.', steps: ['TEST SALT', 'TEST COPPER', 'Why: free electrons in the shared sea'] },
    { id: 'm3', label: 'M3', text: 'Make <b>bronze</b> that does not slip at a hammer force of <b>150</b>. Use as little tin as you can.', steps: ['Material: bronze', 'Tin 5%', 'HAMMER at 150'] },
    { id: 'm4', label: 'M4', text: 'Keep copper <b>conducting above 80</b> while it resists a force of <b>120</b>. Choose the alloy and the amount.', steps: ['Material: bronze', 'Tin 4%', 'HAMMER at 120'] },
    { id: 'm5', label: 'M5', bonus: true, text: 'BONUS: a blade must resist a force of <b>250</b>. Find a steel mix that holds.', steps: ['Material: steel', 'Carbon 0.6%', 'HAMMER at 250'] }
  ];
  var st = { mat: 'copper', pct: 0, force: 100, slip: 0 }, wrong = 0, mb, won = false, tested = { salt: false, copper: false }, why = null, lastHit = null;
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 360" class="mk-svg2" role="img" aria-label="Metal press: layers of metal ions in a shared electron sea"></svg>' +
    '<div class="mk-legend"><span><i style="background:#b5673a"></i>metal ions</span><span><i style="background:#E5A93B"></i>shared electrons</span><span><i style="background:#93999f"></i>alloy atoms</span></div><div class="mk-ro2" aria-live="polite"></div></div>' +
    '<div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  var matRow = U.seg({ label: 'Material', items: [['copper', 'Copper'], ['bronze', 'Bronze'], ['brass', 'Brass'], ['steel', 'Steel']], value: 'copper', onChange: function (v) { st.mat = v; st.pct = 0; st.slip = 0; pctSl.set(0); paint(); } });
  ctl.appendChild(matRow);
  var pctSl = U.slider({ label: 'Alloy atoms added', min: 0, max: 12, step: 0.5, value: 0, unit: '%', digits: 1, onInput: function (v) { st.pct = v; st.slip = 0; paint(); } });
  var fSl = U.slider({ label: 'Hammer force', min: 20, max: 300, step: 5, value: 100, unit: '', digits: 0, onInput: function (v) { st.force = v; } });
  ctl.appendChild(pctSl); ctl.appendChild(fSl);
  ctl.appendChild(U.button('HAMMER', 'mk-btn-hot', hammer));
  var row = U.el('div', 'mk-row'); row.appendChild(U.button('TEST SALT', '', function () { tested.salt = true; paint(); U.say(sayBox, 'n', 'Solid salt: the lamp stays dark. Its ions are locked.'); }));
  row.appendChild(U.button('TEST COPPER', '', function () { tested.copper = true; paint(); U.say(sayBox, 'n', 'Copper: the lamp lights. Electrons in the shared sea move through the metal.'); }));
  ctl.appendChild(row);
  var whyRow = U.el('div', 'mk-ctl'); whyRow.innerHTML = '<span class="mk-ctl-lab">Why does copper conduct?</span><div class="b3-picks" role="group" aria-label="Why does copper conduct?"></div>';
  [['sea', 'Free electrons in the shared sea'], ['ions', 'The copper ions move'], ['none', 'Copper has no charged particles']].forEach(function (it) {
    var b = U.el('button', 'mk-pick', it[1]); b.type = 'button'; b.setAttribute('data-why', it[0]); b.onclick = function () { why = it[0]; judgeWhy(); }; whyRow.querySelector('.b3-picks').appendChild(b); });
  ctl.appendChild(whyRow);
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); });

  function paint() {
    matRow.set && null;
    pctSl.querySelector('label').textContent = st.mat === 'steel' ? 'Carbon added' : st.mat === 'brass' ? 'Zinc added' : 'Tin added';
    whyRow.querySelectorAll('.mk-pick').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-why') === why)); });
    var s = '<rect x="60" y="50" width="480" height="270" rx="18" fill="#E5A93B" opacity=".10"/>';
    var cols = 7, rows = 5, cell = 62, x0 = 100, y0 = 80;
    var alloyN = Math.round(st.pct * (st.mat === 'steel' ? 1.5 : 1));
    var spots = [[2, 1], [4, 3], [5, 0], [1, 3], [3, 2], [6, 4], [0, 1], [4, 0], [2, 4], [5, 2], [1, 0], [3, 4]];
    for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) {
      var off = (j % 2 ? cell / 2 : 0) + (j < 2 ? st.slip : 0);
      var x = x0 + i * cell + off, y = y0 + j * 52;
      if (x > 560) continue;
      s += '<circle cx="' + x + '" cy="' + y + '" r="25" fill="' + (st.mat === 'steel' ? '#8b9299' : '#b5673a') + '" stroke="#3a2412" stroke-width="2"/>';
      s += '<circle cx="' + (x - 8) + '" cy="' + (y - 8) + '" r="7" fill="#ffffff" opacity=".35"/>';
    }
    if (st.mat !== 'copper') for (var k = 0; k < Math.min(alloyN, spots.length); k++) {
      var p = spots[k], o2 = (p[1] % 2 ? cell / 2 : 0) + (p[1] < 2 ? st.slip : 0);
      s += '<circle cx="' + (x0 + p[0] * cell + o2 + 31) + '" cy="' + (y0 + p[1] * 52 + 26) + '" r="12" fill="#c9ced3" stroke="#454a4f" stroke-width="2"/>';
    }
    for (var e = 0; e < 14; e++) s += '<circle cx="' + (90 + (e * 71) % 430) + '" cy="' + (62 + (e * 43) % 246) + '" r="5" fill="#E5A93B" opacity=".85"/>';
    s += '<rect x="230" y="8" width="140" height="34" rx="6" fill="#8d949a" stroke="#454b50" stroke-width="2"/>';
    svg.innerHTML = s;
    var ss = slipStress(st.mat, st.mat === 'copper' ? 0 : st.pct);
    ro.innerHTML = '<div><span>Material</span><b>' + M[st.mat].name + '</b></div><div><span>Slip resistance</span><b>' + ss.toFixed(0) + '</b></div>' +
      '<div><span>Hammer force</span><b>' + st.force + '</b></div><div><span>Conductivity</span><b>' + cond(st.mat, st.mat === 'copper' ? 0 : st.pct).toFixed(0) + '</b></div>' +
      '<div><span>Last blow</span><b>' + (lastHit == null ? 'none' : lastHit) + '</b></div>';
  }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone() { if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n) mb.pick(n); } }
  function clear(id, msg) { if (!mb.isDone(id)) { mb.done(id); if (id === 'm5') MKCH.expert(); } U.say(sayBox, 'v', msg); finishIfDone(); }
  function hammer() {
    var m = cur(), pct = st.mat === 'copper' ? 0 : st.pct, ss = slipStress(st.mat, pct), slipped = st.force > ss;
    st.slip = slipped ? 46 : 0; lastHit = slipped ? 'layers slid' : 'held shape'; paint();
    if (!m) return;
    if (m.id === 'm1') {
      if (st.mat === 'copper' && st.force === 100 && slipped) clear('m1', 'The layers slid and the copper changed shape, but the shared sea still holds them. Copper bends instead of cracking.');
      else { wrong++; U.say(sayBox, 'v', 'Use pure copper and a hammer force of exactly 100.'); }
    } else if (m.id === 'm3') {
      if (st.mat !== 'bronze') { wrong++; U.say(sayBox, 'v', 'This order is about bronze: copper with tin.'); return; }
      if (st.force !== 150) { wrong++; U.say(sayBox, 'v', 'Set the hammer force to 150.'); return; }
      if (slipped) { wrong++; U.say(sayBox, 'v', 'The layers slid: slip resistance ' + ss.toFixed(0) + ' is below 150. Add more tin.'); return; }
      if (pct > 5.5) { wrong++; U.say(sayBox, 'v', 'It holds, but that is more tin than needed. Use as little as you can: just above 5%.'); return; }
      clear('m3', 'Tin atoms jam the layers: slip resistance ' + ss.toFixed(0) + ' beats a force of 150. Bronze holds its shape.');
    } else if (m.id === 'm4') {
      if (st.force !== 120) { wrong++; U.say(sayBox, 'v', 'Set the hammer force to 120.'); return; }
      var c = cond(st.mat, pct);
      if (slipped) { wrong++; U.say(sayBox, 'v', 'The layers slid. It needs more resistance to slipping.'); return; }
      if (c <= 80) { wrong++; U.say(sayBox, 'v', 'It holds, but conductivity is ' + c.toFixed(0) + ', not above 80. Fewer alloy atoms, or a different alloy.'); return; }
      clear('m4', 'Held at 120 with conductivity ' + c.toFixed(0) + '. A little tin stiffens copper without costing much conduction.');
    } else if (m.id === 'm5') {
      if (st.mat !== 'steel') { wrong++; U.say(sayBox, 'v', 'A blade needs steel: iron with carbon.'); return; }
      if (st.force !== 250) { wrong++; U.say(sayBox, 'v', 'Set the hammer force to 250.'); return; }
      if (slipped) { wrong++; U.say(sayBox, 'v', 'The layers slid: slip resistance ' + ss.toFixed(0) + '. Add carbon.'); return; }
      clear('m5', 'Steel holds at 250. Carbon atoms jam the sliding layers, which is why a skate blade keeps its edge.');
    } else { U.say(sayBox, 'n', lastHit === 'layers slid' ? 'The layers slid.' : 'The metal held its shape.'); }
  }
  function judgeWhy() {
    if (!tested.salt || !tested.copper) { U.say(sayBox, 'n', 'Test both solid salt and copper first.'); return; }
    if (why === 'sea') clear('m2', 'Right: copper’s shared electrons are free to move, so copper conducts. In solid salt the ions are locked.');
    else { wrong++; U.say(sayBox, 'v', 'The copper ions stay in their places. What moves is the shared sea of electrons.'); }
  }
  paint(); mb.pick('m1');
  window.MK_TOY_METAL = {
    state: function () { return { mat: st.mat, pct: st.pct, force: st.force, slip: st.slip, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    set: function (mat, pct, force) { st.mat = mat; matRow.set(mat); st.mat = mat; pctSl.set(pct); st.pct = pct; fSl.set(force); st.force = force; paint(); },
    solve: function (id) {
      var m = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(m.id);
      var T = window.MK_TOY_METAL;
      if (m.id === 'm1') { T.set('copper', 0, 100); hammer(); }
      else if (m.id === 'm2') { tested.salt = true; tested.copper = true; why = 'sea'; paint(); judgeWhy(); }
      else if (m.id === 'm3') { T.set('bronze', 5, 150); hammer(); }
      else if (m.id === 'm4') { T.set('bronze', 4, 120); hammer(); }
      else if (m.id === 'm5') { T.set('steel', 1, 250); hammer(); }
    },
    fail: function () { window.MK_TOY_METAL.set('copper', 0, 20); mb.pick('m1'); hammer(); }
  };
  MK_QZ.push({ id: 'metal-press', tab: 'toy', title: 'METAL PRESS', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_METAL', call: 'solve' }; }) });
})();
