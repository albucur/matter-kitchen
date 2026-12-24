/* II.2 BENCH RUN · SPECTRUM BENCH. Light a sample, spread its light, slide reference line sets over the spectrum
   until every line is matched, then read the photon energy of one line. */
(function () {
  var K = MK_CH2_KEYS.spectrum, U = MKCH, root = document.getElementById('toy-root');
  var L = MK_CH2_LINES, COL = MK_SPEC_COLOUR;
  var SAMPLES = {
    salt: { label: 'Sea salt', lines: L.Na, flame: 'yellow' },
    lilac: { label: 'Lilac flame grain', lines: L.K, flame: 'lilac' },
    red: { label: 'Crimson flame grain', lines: L.Li, flame: 'crimson' },
    tube: { label: 'Hydrogen tube', lines: L.H, flame: 'pink-violet' },
    sun: { label: 'Sun lamp gas', lines: L.He, flame: 'pale yellow' }
  };
  var REFS = ['Na', 'K', 'Li', 'H', 'He', 'Ca', 'Sr'];
  var RNAME = { Na: 'Sodium', K: 'Potassium', Li: 'Lithium', H: 'Hydrogen', He: 'Helium', Ca: 'Calcium', Sr: 'Strontium' };
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Light the <b>sea salt</b>. Slide one reference set until its lines sit on the sample’s lines, then name the element.', sample: 'salt', refs: ['Na'], steps: ['Sample: Sea salt', 'Reference: sodium'] },
    { id: 'm2', label: 'M2', text: 'The <b>lilac flame grain</b> from crate nine. Match it and name it.', sample: 'lilac', refs: ['K'], steps: ['Sample: Lilac flame grain', 'Reference: potassium'] },
    { id: 'm3', label: 'M3', text: 'Read the <b>sodium yellow line</b> on the scale (within 3 nm), then give its photon energy, E = hc ÷ λ.', sample: 'salt', refs: ['Na'], energy: true, steps: ['Sample: Sea salt', 'Cursor on 589 nm', 'Energy 3.37e-19 J'] },
    { id: 'm4', label: 'M4', bonus: true, text: 'The <b>Sun lamp gas</b> glows with a yellow line near sodium’s. Match it and name it.', sample: 'sun', refs: ['He'], steps: ['Sample: Sun lamp gas', 'Reference: helium'] }
  ];
  var st = { sample: null, lit: false, ref: { Na: 0, K: 0, Li: 0, H: 0, He: 0, Ca: 0, Sr: 0 }, on: {}, cursor: 500 }, wrong = 0, mb, won = false;

  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 640 420" class="mk-svg2" role="img" aria-label="Flame, spectroscope and line spectra"></svg>' +
    '<div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  var sample = U.seg({ label: 'Sample', items: Object.keys(SAMPLES).map(function (k) { return [k, SAMPLES[k].label]; }), value: 'salt', onChange: function (v) { st.sample = v; st.lit = false; paint(); } });
  st.sample = 'salt';
  var lightBtn = U.button('LIGHT THE SAMPLE', 'mk-btn-hot', function () { st.lit = true; paint(); U.say(sayBox, 'n', SAMPLES[st.sample].label + ': the flame is ' + SAMPLES[st.sample].flame + '. Now spread the light and compare the lines.'); });
  ctl.appendChild(sample); ctl.appendChild(lightBtn);
  var refs = U.el('div', 'mk-refs'); ctl.appendChild(refs);
  var refCtl = {};
  REFS.forEach(function (r) {
    var row = U.el('div', 'mk-ref');
    var t = U.toggle({ label: RNAME[r], onChange: function (v) { st.on[r] = v; paint(); } });
    var sl = U.slider({ label: 'Shift ' + RNAME[r] + ' (nm)', min: -60, max: 60, step: 1, value: 0, digits: 0, onInput: function (v) { st.ref[r] = v; paint(); } });
    row.appendChild(t); row.appendChild(sl); refs.appendChild(row); refCtl[r] = { t: t, sl: sl };
  });
  var cursor = U.slider({ label: 'Cursor on the scale', min: 380, max: 780, step: 0.5, value: 500, unit: 'nm', digits: 1, onInput: function (v) { st.cursor = v; paint(); } });
  var eIn = U.entry({ label: 'Photon energy of the line under the cursor', step: 0.001e-19, units: ['J', 'kJ', 'nm'], digits: 3 });
  ctl.appendChild(cursor); ctl.appendChild(eIn);
  var row = U.el('div', 'mk-row');
  row.appendChild(U.button('CHECK THE MATCH', 'mk-btn-hot', function () { judge(false); }));
  row.appendChild(U.button('CHECK THE ENERGY', '', function () { judge(true); }));
  ctl.appendChild(row);
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); });

  var X0 = 40, X1 = 620;
  function X(nm) { return X0 + (nm - 380) / 400 * (X1 - X0); }
  function strip(y, h, lines, shift, outline) {
    var s = '<rect x="' + X0 + '" y="' + y + '" width="' + (X1 - X0) + '" height="' + h + '" rx="4" fill="#020608" stroke="#2B4956" stroke-width="2"/>';
    lines.forEach(function (nm) {
      var w = nm + (shift || 0); if (w < 380 || w > 780) return;
      var c = COL(w), x = X(w);
      if (outline) s += '<path d="M' + (x - 7).toFixed(1) + ' ' + (y - 2) + ' l7 9 l7 -9 Z" fill="#ECF2F0"/><path d="M' + (x - 7).toFixed(1) + ' ' + (y + h + 2) + ' l7 -9 l7 9 Z" fill="#ECF2F0"/>';
      else { s += '<rect x="' + (x - 5).toFixed(1) + '" y="' + (y + 3) + '" width="10" height="' + (h - 6) + '" fill="' + c + '" opacity=".28"/><rect x="' + (x - 1.8).toFixed(1) + '" y="' + (y + 3) + '" width="3.6" height="' + (h - 6) + '" fill="' + c + '"/>'; }
    });
    return s;
  }
  function paint() {
    var S = SAMPLES[st.sample];
    var s = '<text x="20" y="34" font-size="24">SAMPLE: ' + (st.lit ? S.label.toUpperCase() : 'NOT LIT') + '</text>';
    // burner and flame
    var fc = { yellow: '#ffb02e', lilac: '#b58cff', crimson: '#e0304a', 'pink-violet': '#d070e0', 'pale yellow': '#ffe08a' }[S.flame];
    s += '<rect x="84" y="120" width="12" height="50" fill="#c9a85a"/><ellipse cx="90" cy="172" rx="34" ry="7" fill="#c9a85a"/>';
    if (st.lit) {
      s += '<ellipse cx="90" cy="95" rx="50" ry="60" fill="' + fc + '" opacity=".18"/>';
      s += '<path d="M90 122 C70 104 76 78 90 52 C104 78 110 104 90 122 Z" fill="' + fc + '"/><path d="M90 120 C82 108 84 94 90 80 C96 94 98 108 90 120 Z" fill="#fff4c8" opacity=".85"/>';
      // light path through prism to spectrum
      s += '<line x1="120" y1="90" x2="170" y2="100" stroke="' + fc + '" stroke-width="4" opacity=".8"/>';
    }
    s += '<polygon points="190,76 212,118 168,118" fill="#bfe3ea" opacity=".5" stroke="#e8f6f8" stroke-width="2"/>';
    s += '<text x="236" y="106" font-size="22" fill="#99B3B8">prism</text>';
    s += strip(140, 90, st.lit ? S.lines : [], 0, false);
    s += '<text x="20" y="262" font-size="22" fill="#99B3B8">REFERENCE MARKERS (white arrows)</text>';
    var shown = [];
    REFS.forEach(function (r) { if (st.on[r]) shown.push(r); });
    s += strip(272, 60, [], 0, false);
    // draw markers on top of one strip
    shown.forEach(function (r) {
      L[r].forEach(function (nm) {
        var w = nm + st.ref[r]; if (w < 380 || w > 780) return; var x = X(w);
        s += '<path d="M' + (x - 7).toFixed(1) + ' 270 l7 9 l7 -9 Z" fill="#ECF2F0"/><path d="M' + (x - 7).toFixed(1) + ' 334 l7 -9 l7 9 Z" fill="#ECF2F0"/>';
        s += '<line x1="' + x.toFixed(1) + '" y1="275" x2="' + x.toFixed(1) + '" y2="329" stroke="' + COL(w) + '" stroke-width="2" opacity=".9"/>';
      });
    });
    // scale
    s += '<line x1="' + X0 + '" y1="352" x2="' + X1 + '" y2="352" stroke="#99B3B8" stroke-width="2"/>';
    for (var nm = 400; nm <= 750; nm += 50) { s += '<line x1="' + X(nm) + '" y1="352" x2="' + X(nm) + '" y2="360" stroke="#99B3B8" stroke-width="2"/><text x="' + X(nm) + '" y="384" text-anchor="middle" font-size="24">' + nm + '</text>'; }
    s += '<text x="' + X1 + '" y="410" text-anchor="end" font-size="28" fill="#99B3B8">wavelength (nm)</text>';
    var cx = X(st.cursor);
    s += '<line x1="' + cx.toFixed(1) + '" y1="134" x2="' + cx.toFixed(1) + '" y2="352" stroke="#F27430" stroke-width="2" stroke-dasharray="6 5"/>';
    svg.innerHTML = s;
    var near = nearest();
    var lam = st.cursor * 1e-9, E = K && MK_CH2_KEYS.h * MK_CH2_KEYS.c / lam;
    ro.innerHTML = '<div><span>Flame</span><b>' + (st.lit ? S.flame : '—') + '</b></div><div><span>Cursor</span><b>' + st.cursor.toFixed(1) + ' nm</b></div>' +
      '<div><span>Nearest sample line</span><b>' + (st.lit && near != null ? near.toFixed(1) + ' nm' : '—') + '</b></div><div><span>hc ÷ λ at cursor</span><b>' + E.toExponential(3) + ' J</b></div>';
  }
  function nearest() { if (!st.lit) return null; var S = SAMPLES[st.sample], best = null; S.lines.forEach(function (nm) { if (best == null || Math.abs(nm - st.cursor) < Math.abs(best - st.cursor)) best = nm; }); return best; }
  function matched(r) { return st.on[r] && Math.abs(st.ref[r]) <= K.tolNm; }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone(m) { if (m.bonus) MKCH.expert(); if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n && mb.isDone(m.id)) mb.pick(n); } }
  function judge(energy) {
    var m = cur();
    if (!st.lit) { U.say(sayBox, 'v', 'Light the sample first.'); return; }
    if (!m) return;
    if (st.sample !== m.sample) { U.say(sayBox, 'v', 'This order uses the sample: ' + SAMPLES[m.sample].label + '.'); return; }
    if (!energy) {
      if (m.energy) { U.say(sayBox, 'n', 'This order asks for the line’s position and energy. Use CHECK THE ENERGY.'); return; }
      var on = REFS.filter(function (r) { return st.on[r]; });
      if (on.length === 1 && on[0] === m.refs[0] && matched(m.refs[0])) { mb.done(m.id); U.say(sayBox, 'v', 'Every line matched: ' + RNAME[m.refs[0]] + '. The fingerprint belongs to one element only.'); finishIfDone(m); }
      else { wrong++; U.say(sayBox, 'v', on.length !== 1 ? 'Switch on exactly one reference set for this sample.' : !st.on[m.refs[0]] ? 'Those markers do not belong to this pattern. Try another reference.' : 'Close, but the markers are shifted. Slide them until they sit on the lines.'); }
      return;
    }
    if (!m.energy) { U.say(sayBox, 'n', 'This order asks you to match and name the element. Use CHECK THE MATCH.'); return; }
    var lineOk = Math.abs(st.cursor - K.naNm) <= K.tolNm;
    var val = eIn.get(), unit = eIn.unit(), eJ = unit === 'J' ? val : unit === 'kJ' ? val * 1000 : NaN;
    var eOk = isFinite(eJ) && U.within(eJ, K.naE, K.tolE);
    if (lineOk && eOk) { mb.done(m.id); U.say(sayBox, 'v', 'Sodium yellow at 589.3 nm: E = hc ÷ λ = 6.626 × 10⁻³⁴ × 2.998 × 10⁸ ÷ 5.893 × 10⁻⁷ = 3.37 × 10⁻¹⁹ J.'); finishIfDone(m); }
    else { wrong++; U.say(sayBox, 'v', !lineOk ? 'Put the cursor on the middle of the yellow pair, near 589 nm.' : unit === 'nm' ? 'That is a wavelength, not an energy. Choose joules.' : !unit ? 'Choose the unit.' : 'The energy is off. Use E = hc ÷ λ with λ in metres.'); }
  }
  paint(); mb.pick('m1');

  window.MK_TOY_SPECTRUM = {
    state: function () { return { sample: st.sample, lit: st.lit, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    solve: function (id) {
      var m = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(m.id);
      sample.set(m.sample); st.sample = m.sample; st.lit = true;
      REFS.forEach(function (r) { refCtl[r].t.set(false); refCtl[r].sl.set(0); });
      refCtl[m.refs[0]].t.set(true);
      paint();
      if (m.energy) { cursor.set(K.naNm); eIn.set('3.37e-19', 'J'); judge(true); } else judge(false);
    },
    fail: function () { st.lit = true; refCtl.Li.t.set(true); paint(); judge(false); }
  };
  MK_QZ.push({ id: 'spectrum-bench', tab: 'toy', title: 'SPECTRUM BENCH', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) {
    return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_SPECTRUM', call: 'solve' };
  }) });
})();
