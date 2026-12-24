/* II.3 CARD TABLE. Lay element cards out by mass, see where the families break, leave the gap, and predict the
   missing element from its four neighbours: x ≈ (above + below + left + right) ÷ 4. */
(function () {
  var K = MK_CH2_KEYS.cards, U = MKCH, root = document.getElementById('toy-root');
  // card data: symbol, name, mass, density g/cm3
  var CARDS = {
    Li: ['Lithium', 6.94, 0.53], Be: ['Beryllium', 9.012, 1.85], B: ['Boron', 10.81, 2.34], C: ['Carbon', 12.011, 2.27], N: ['Nitrogen', 14.007, 0.0013], O: ['Oxygen', 15.999, 0.0014], F: ['Fluorine', 18.998, 0.0017], Ne: ['Neon', 20.180, 0.0009],
    Na: ['Sodium', 22.990, 0.97], Mg: ['Magnesium', 24.305, 1.74], Al: ['Aluminium', 26.982, 2.70], Si: ['Silicon', 28.085, 2.33], P: ['Phosphorus', 30.974, 1.82], S: ['Sulfur', 32.06, 2.07], Cl: ['Chlorine', 35.45, 0.0032], Ar: ['Argon', 39.948, 0.0018],
    K: ['Potassium', 39.098, 0.86], Ca: ['Calcium', 40.078, 1.54], Zn: ['Zinc', 65.38, 7.13], Ga: ['Gallium', 69.723, 5.91], Ge: ['Germanium', 72.630, 5.32], As: ['Arsenic', 74.922, 5.78], Se: ['Selenium', 78.971, 4.81], Br: ['Bromine', 79.904, 3.12],
    In: ['Indium', 114.82, 7.31], Sn: ['Tin', 118.71, 7.29], Sb: ['Antimony', 121.76, 6.68]
  };
  // boards: rows of slots. A slot is a symbol, '' (gap) or null (not part of the board)
  var BOARDS = {
    sort: { rows: [['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'], ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar']], tray: ['Ne', 'F', 'C', 'Li', 'O', 'B', 'Be', 'N', 'Si', 'Ar', 'Mg', 'Cl', 'Na', 'P', 'Al', 'S'] },
    gap: { rows: [['Al', 'Si', 'P', 'S'], ['Zn', 'Ga', '', 'As'], ['In', 'Sn', 'Sb', null]], tray: [] }
  };
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Lay the sixteen cards in mass order, eight per row. Tap a card in the tray, then tap the slot it belongs in.', board: 'sort', steps: ['Fill row 1: Li to Ne', 'Fill row 2: Na to Ar'] },
    { id: 'm2', label: 'M2', text: 'Predict the <b>mass</b> of the missing card under silicon, from its four neighbours.', board: 'gap', ask: 'mass', steps: ['Mass ≈ 72.86'] },
    { id: 'm3', label: 'M3', text: 'Predict its <b>density</b> (g/cm³) the same way.', board: 'gap', ask: 'density', steps: ['Density ≈ 5.32 g/cm³'] },
    { id: 'm4', label: 'M4', bonus: true, text: 'Argon weighs 39.948 and potassium 39.098. Which comes first by <b>proton number</b>? Tap that card.', board: 'gap', ask: 'order', steps: ['Argon comes first (Z = 18)'] }
  ];
  var st = { board: 'sort', placed: {}, sel: null, order: null }, wrong = 0, mb, won = false;

  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><div class="mk-cards" id="board"></div><h3 style="margin:.7rem 0 .3rem">TRAY</h3><div class="mk-tray" id="tray"></div>' +
    '<div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var board = root.querySelector('#board'), tray = root.querySelector('#tray'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  var massIn = U.entry({ label: 'Predicted mass of the gap', step: 0.1, digits: 2 });
  var densIn = U.entry({ label: 'Predicted density of the gap', step: 0.01, unit: 'g/cm³', digits: 2 });
  ctl.appendChild(massIn); ctl.appendChild(densIn);
  var row = U.el('div', 'mk-row');
  row.appendChild(U.button('CHECK THE CARDS', 'mk-btn-hot', function () { judge('cards'); }));
  row.appendChild(U.button('CHECK THE PREDICTION', '', function () { judge('pred'); }));
  ctl.appendChild(row);
  var orderRow = U.el('div', 'mk-picks'); orderRow.innerHTML = '<span class="mk-ctl-lab" style="width:100%">By proton number, which comes first?</span>';
  ['Ar', 'K'].forEach(function (s) { var b = U.el('button', 'mk-pick', s === 'Ar' ? 'Argon (39.948)' : 'Potassium (39.098)'); b.type = 'button'; b.setAttribute('data-s', s); b.setAttribute('aria-pressed', 'false'); b.onclick = function () { st.order = s; orderRow.querySelectorAll('.mk-pick').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }; orderRow.appendChild(b); });
  ctl.appendChild(orderRow);
  ctl.appendChild(U.button('CHECK THE ORDER', '', function () { judge('order'); }));
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) {
    var m = MISSIONS.filter(function (x) { return x.id === id; })[0];
    st.board = m.board; paint();
    U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text);
  });

  function card(sym, cls, attrs) {
    var c = CARDS[sym], b = U.el('button', 'mk-ecard ' + (cls || '')); b.type = 'button';
    b.innerHTML = '<b>' + sym + '</b><span>' + c[1].toFixed(c[1] < 10 ? 2 : 2) + '</span>' + (st.board === 'gap' ? '<span>' + c[2] + ' g/cm³</span>' : '');
    b.setAttribute('aria-label', c[0] + ', mass ' + c[1] + (st.board === 'gap' ? ', density ' + c[2] + ' grams per cubic centimetre' : ''));
    if (attrs) Object.keys(attrs).forEach(function (k) { b.setAttribute(k, attrs[k]); });
    return b;
  }
  function paint() {
    var B = BOARDS[st.board]; board.innerHTML = '';
    B.rows.forEach(function (r, ri) {
      var rw = U.el('div', 'crow'); rw.style.gridTemplateColumns = 'repeat(' + r.length + ', minmax(0, 1fr))';
      r.forEach(function (slot, ci) {
        if (slot === null) { rw.appendChild(U.el('span')); return; }
        if (slot === '') { var g = U.el('div', 'mk-ecard gap', '<b>?</b><span>gap</span>'); g.setAttribute('aria-label', 'The gap under silicon'); rw.appendChild(g); return; }
        if (st.board === 'sort') {
          var key = ri + ',' + ci, p = st.placed[key];
          var el;
          if (p) { el = card(p, 'placed', { 'data-slot': key }); }
          else { el = U.el('button', 'mk-ecard gap', '<span>slot ' + (ri * 8 + ci + 1) + '</span>'); el.type = 'button'; el.setAttribute('data-slot', key); el.setAttribute('aria-label', 'Empty slot ' + (ri * 8 + ci + 1)); }
          el.onclick = function () { slotTap(key); };
          rw.appendChild(el);
        } else rw.appendChild(card(slot, '', { 'data-sym': slot }));
      });
      board.appendChild(rw);
    });
    tray.innerHTML = '';
    if (st.board === 'sort') {
      var used = Object.keys(st.placed).map(function (k) { return st.placed[k]; });
      B.tray.filter(function (s) { return used.indexOf(s) < 0; }).forEach(function (s) {
        var el = card(s, '', { 'aria-pressed': String(st.sel === s) }); el.onclick = function () { st.sel = st.sel === s ? null : s; paint(); }; tray.appendChild(el);
      });
      if (!tray.children.length) tray.innerHTML = '<span class="mk-small">Tray empty.</span>';
    } else tray.innerHTML = '<span class="mk-small">The gap sits under silicon (Si), above tin (Sn), right of gallium (Ga) and left of arsenic (As).</span>';
    var placedN = Object.keys(st.placed).length;
    var avgM = (CARDS.Si[1] + CARDS.Sn[1] + CARDS.Ga[1] + CARDS.As[1]) / 4, avgD = (CARDS.Si[2] + CARDS.Sn[2] + CARDS.Ga[2] + CARDS.As[2]) / 4;
    ro.innerHTML = st.board === 'sort' ? '<div><span>Cards placed</span><b>' + placedN + ' of 16</b></div><div><span>In hand</span><b>' + (st.sel || '—') + '</b></div>'
      : '<div><span>Neighbours</span><b>Si · Sn · Ga · As</b></div><div><span>Measured gap card</span><b>Ge 72.63</b></div><div><span>Rule</span><b>mean of 4</b></div>';
  }
  function slotTap(key) {
    if (st.placed[key]) { delete st.placed[key]; st.sel = null; paint(); return; }
    if (!st.sel) { U.say(sayBox, 'n', 'Pick a card from the tray first.'); return; }
    st.placed[key] = st.sel; st.sel = null; paint();
  }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone(m) { if (m.bonus) MKCH.expert(); if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n && mb.isDone(m.id)) mb.pick(n); } }
  function judge(kind) {
    var m = cur(); if (!m) return;
    if (kind === 'cards') {
      if (m.id !== 'm1') { U.say(sayBox, 'n', 'This order asks for a prediction or the order. Pick M1 to lay cards.'); return; }
      var B = BOARDS.sort, bad = 0, empty = 0;
      B.rows.forEach(function (r, ri) { r.forEach(function (s, ci) { var p = st.placed[ri + ',' + ci]; if (!p) empty++; else if (p !== s) bad++; }); });
      if (!empty && !bad) { mb.done('m1'); U.say(sayBox, 'v', 'Lithium under sodium, fluorine over chlorine, neon over argon: the families line up in columns. That is the periodic pattern.'); finishIfDone(m); }
      else { wrong++; U.say(sayBox, 'v', empty ? empty + ' slot' + (empty > 1 ? 's are' : ' is') + ' still empty.' : bad + ' card' + (bad > 1 ? 's are' : ' is') + ' out of mass order. Lightest first, left to right, then the next row.'); }
      return;
    }
    if (kind === 'pred') {
      if (m.ask !== 'mass' && m.ask !== 'density') { U.say(sayBox, 'n', 'This order does not ask for a prediction.'); return; }
      var want = m.ask === 'mass' ? K.ekaSi.mass : K.ekaSi.density, got = m.ask === 'mass' ? massIn.get() : densIn.get();
      if (isFinite(got) && U.within(got, want, K.tol)) { mb.done(m.id); U.say(sayBox, 'v', m.ask === 'mass' ? 'Mean of 28.085, 118.71, 69.723 and 74.922 is 72.86. Germanium, found later, measured 72.63.' : 'Mean of 2.33, 7.29, 5.91 and 5.78 is 5.32 g/cm³. Germanium measured 5.32. The gap spoke.'); finishIfDone(m); }
      else { wrong++; U.say(sayBox, 'v', 'Average all four neighbours: above, below, left and right.'); }
      return;
    }
    if (m.ask !== 'order') { U.say(sayBox, 'n', 'Pick the bonus order M4 first.'); return; }
    if (st.order === 'Ar') { mb.done('m4'); U.say(sayBox, 'v', 'Argon, Z = 18, then potassium, Z = 19. Moseley’s X-rays showed the whole number, and the swap by weight stopped being a puzzle.'); finishIfDone(m); }
    else { wrong++; U.say(sayBox, 'v', st.order ? 'By weight, yes, but proton number decides. Which atom has fewer protons?' : 'Tap argon or potassium first.'); }
  }
  paint(); mb.pick('m1');

  window.MK_TOY_CARDS = {
    state: function () { return { board: st.board, placed: Object.keys(st.placed).length, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    solve: function (id) {
      var m = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(m.id);
      if (m.id === 'm1') { BOARDS.sort.rows.forEach(function (r, ri) { r.forEach(function (s, ci) { st.placed[ri + ',' + ci] = s; }); }); paint(); judge('cards'); }
      else if (m.ask === 'mass') { massIn.set(K.ekaSi.mass.toFixed(2)); judge('pred'); }
      else if (m.ask === 'density') { densIn.set(K.ekaSi.density.toFixed(2)); judge('pred'); }
      else { st.order = 'Ar'; orderRow.querySelector('[data-s="Ar"]').click(); judge('order'); }
    },
    fail: function () { mb.pick('m2'); massIn.set('60'); judge('pred'); }
  };
  MK_QZ.push({ id: 'card-table', tab: 'toy', title: 'CARD TABLE', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) {
    return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_CARDS', call: 'solve' };
  }) });
})();
