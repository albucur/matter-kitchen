/* IV.5 BENCH RUN · SOAP BENCH. Tune tail length, head charge and water hardness to clean a plate. Stated rule-based
   cleaning score (0 to 100): score = 100 × tail × head × water.
   tail = 1.0 for 12–18 carbons, 0.6 for 8–11, 0.4 for 4–7; head = 1.0 charged, 0.5 uncharged;
   water = 1.0 soft, 0.7 hard, 0.3 very hard, and 1.0 if the water is softened. Clean means 70 or more. */
(function () {
  var U = MKCH, S = MK_CH4_SOAP, root = document.getElementById('toy-root');
  function tailF(n) { return n >= S.tailGood[0] && n <= S.tailGood[1] ? S.tailF[0] : n >= S.tailMid[0] && n <= S.tailMid[1] ? S.tailF[1] : S.tailF[2]; }
  function score(t) { var w = t.soft ? S.softened : S.water[t.water]; return Math.round(100 * tailF(t.tail) * (t.head === 'charged' ? S.headCharged : S.headNeutral) * w); }
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Design a soap that <b>cleans in soft water</b>: choose tail length and head.', steps: ['Tail 12 to 18 carbons', 'Charged head', 'Soft water', 'WASH'] },
    { id: 'm2', label: 'M2', text: 'Try a <b>short tail</b> (4 to 7 carbons) in soft water and see the score fall. Then explain.', steps: ['Tail 4 to 7', 'WASH', 'Short tails grip grease poorly'] },
    { id: 'm3', label: 'M3', text: 'Wash with your good soap in <b>hard water</b>. Watch the score and the scum.', steps: ['Good soap', 'Hard water, not softened', 'WASH'] },
    { id: 'm4', label: 'M4', text: '<b>Soften</b> the hard water, then wash with the good soap.', steps: ['Good soap', 'Hard water', 'SOFTEN THE WATER on', 'WASH'] },
    { id: 'm5', label: 'M5', bonus: true, text: 'BONUS: wash in <b>very hard water</b> without softening, and enter the score.', steps: ['Good soap', 'Very hard water', 'Score 30'] }
  ];
  var st = { tail: 16, head: 'charged', water: 'soft', soft: false }, wrong = 0, mb, won = false, last = null;
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 380" class="mk-svg2" role="img" aria-label="Soap bench: a micelle wrapping a grease drop above a plate"></svg>' +
    '<div class="mk-legend"><span><i style="background:#E5A93B"></i>charged head</span><span><i style="background:#99B3B8"></i>tail</span><span><i style="background:#8a6a2a"></i>grease</span></div>' +
    '<div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  var tail = U.slider({ label: 'Tail length (carbon atoms)', min: 4, max: 18, step: 1, value: 16, digits: 0, onInput: function (v) { st.tail = v; paint(); } });
  var head = U.seg({ label: 'Head', items: [['charged', 'Charged (–COO⁻)'], ['neutral', 'Uncharged']], value: 'charged', onChange: function (v) { st.head = v; paint(); } });
  var water = U.seg({ label: 'Water', items: [['soft', 'Soft'], ['hard', 'Hard'], ['veryhard', 'Very hard']], value: 'soft', onChange: function (v) { st.water = v; paint(); } });
  var soften = U.toggle({ label: 'SOFTEN THE WATER (washing soda)', on: false, onChange: function (v) { st.soft = v; paint(); } });
  ctl.appendChild(tail); ctl.appendChild(head); ctl.appendChild(water); ctl.appendChild(soften);
  ctl.appendChild(U.button('WASH', 'mk-btn-hot', function () { judge(); }));
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); });
  function paint() {
    var sc = score(st), s = '', cx = 300, cy = 170;
    s += '<rect x="60" y="320" width="480" height="26" rx="8" fill="#9fc4cc" fill-opacity=".35" stroke="#9fc4cc" stroke-width="2"/>';
    if (sc < S.clean) s += '<ellipse cx="300" cy="318" rx="90" ry="9" fill="#8a6a2a"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="52" fill="#8a6a2a"/>';
    var n = 14;
    for (var i = 0; i < n; i++) {
      var a = i * 2 * Math.PI / n, x1 = cx + 56 * Math.cos(a), y1 = cy + 56 * Math.sin(a), L = 26 + st.tail * 3.2, x2 = cx + (56 + L) * Math.cos(a), y2 = cy + (56 + L) * Math.sin(a);
      s += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#c9d3d6" stroke-width="4" stroke-linecap="round"/>';
      s += '<circle cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="11" fill="' + (st.head === 'charged' ? '#E5A93B' : '#6c7479') + '"/>';
    }
    if (!st.soft && st.water !== 'soft') { for (var j = 0; j < (st.water === 'hard' ? 5 : 9); j++) s += '<circle cx="' + (80 + j * 55) + '" cy="' + (290 - (j % 2) * 14) + '" r="10" fill="#b9b3a6" opacity=".9"/>'; }
    s += '<text x="20" y="36" font-size="26" font-weight="600" fill="#E2C275">cleaning score ' + sc + ' of 100</text>';
    svg.innerHTML = s;
    ro.innerHTML = '<div><span>Tail</span><b>' + st.tail + ' carbons</b></div><div><span>Head</span><b>' + (st.head === 'charged' ? 'charged' : 'uncharged') + '</b></div>' +
      '<div><span>Water</span><b>' + st.water.replace('veryhard', 'very hard') + (st.soft ? ', softened' : '') + '</b></div><div><span>Score</span><b>' + sc + (sc >= S.clean ? ' · clean' : ' · not clean') + '</b></div>';
  }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone() { if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n) mb.pick(n); } }
  function clear(m, msg) { mb.done(m.id); if (m.bonus) MKCH.expert(); U.say(sayBox, 'v', msg); finishIfDone(); }
  function good() { return st.tail >= 12 && st.tail <= 18 && st.head === 'charged'; }
  function judge() {
    var m = cur(); if (!m) return;
    if (mb.isDone(m.id)) { U.say(sayBox, 'n', 'Already cleared.'); return; }
    var sc = score(st); last = sc;
    if (m.id === 'm1') {
      if (st.water !== 'soft' || !good() || sc < S.clean) { wrong++; U.say(sayBox, 'v', 'Score ' + sc + '. In soft water use a tail of 12 to 18 carbons and a charged head.'); return; }
      clear(m, 'Score ' + sc + ': the tails grip the grease and the charged heads face the water. Clean.');
    } else if (m.id === 'm2') {
      if (!(st.tail >= 4 && st.tail <= 7) || st.water !== 'soft') { wrong++; U.say(sayBox, 'v', 'This order asks for a short tail, 4 to 7 carbons, in soft water.'); return; }
      clear(m, 'Score ' + sc + ': a short tail does not grip the grease well, so little is wrapped. Failure shows why tail length matters.');
    } else if (m.id === 'm3') {
      if (!good() || st.water !== 'hard' || st.soft) { wrong++; U.say(sayBox, 'v', 'Use the good soap in hard water, with softening off.'); return; }
      clear(m, 'Score ' + sc + ': calcium ions lock some soap away as grey scum, so less soap is left to clean.');
    } else if (m.id === 'm4') {
      if (!good() || st.water === 'soft' || !st.soft || sc < S.clean) { wrong++; U.say(sayBox, 'v', 'Use the good soap in hard water and switch SOFTEN THE WATER on.'); return; }
      clear(m, 'Score ' + sc + ': washing soda takes the calcium out as solid carbonate, and the soap is free to work.');
    } else {
      if (!good() || st.water !== 'veryhard' || st.soft) { wrong++; U.say(sayBox, 'v', 'Use the good soap in very hard water, softening off.'); return; }
      clear(m, 'Score ' + sc + ': very hard water drops out most of the soap as scum.');
    }
  }
  mb.pick('m1'); paint();
  function setUp(t, h, w, sf) { st.tail = t; tail.set(t); st.head = h; head.set(h); st.water = w; water.set(w); if (soften.get() !== sf) soften.set(sf); st.soft = sf; paint(); }
  window.MK_TOY_SOAP = {
    state: function () { return { tail: st.tail, head: st.head, water: st.water, soft: st.soft, score: score(st), active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    score: score,
    solve: function (id) {
      var m = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(m.id);
      if (m.id === 'm1') setUp(16, 'charged', 'soft', false);
      if (m.id === 'm2') setUp(6, 'charged', 'soft', false);
      if (m.id === 'm3') setUp(16, 'charged', 'hard', false);
      if (m.id === 'm4') setUp(16, 'charged', 'hard', true);
      if (m.id === 'm5') setUp(16, 'charged', 'veryhard', false);
      judge();
    },
    fail: function () { var m = cur() || MISSIONS[0]; mb.pick(m.id); if (m.id === 'm2') setUp(16, 'charged', 'soft', false); else setUp(5, 'neutral', 'veryhard', false); judge(); }
  };
  MK_QZ.push({ id: 'soap-bench', tab: 'toy', title: 'SOAP BENCH', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_SOAP', call: 'solve' }; }) });
})();
