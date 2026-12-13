/* Matter Kitchen · CASS ASKS engine. One engine, six formats (fmt): tools · commit · bug · plan · mc · argue.
   Page data: window.MK_RIDE = { ch:1, title:'…', items:[ … ] } with the item schema from the brief:
   {id, tier, fmt, tags, heavy, heavyNote, gen(R)→vars, text, ask, unit, units[], tol, ans(vars)→number, cards[], cardsAlt[[…]],
    toolsExtra[], opts[{t, trap:0..4, why}], follow{q, opts[{t, ok}]}, predict{q, opts[], ans}, sim{name|bars}, lines[], bugLine,
    why[{t, ok}], steps[], decoys[], claim, stances[{k, t, score}], push{k: text}, sol, insight, wrong, hint, snark}
   heavy / heavyNote live in data only and are NEVER shown to the student.
   Test hook: window.MK_RIDE_TEST (start, current, solve, fail, skipSplash). */
(function () {
  var CFG = window.MK_RIDE_CONFIG;
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'F'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- seeded RNG: gen(R) ---------- */
  function rng(seed) {
    var a = seed >>> 0;
    function R() { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    R.int = function (lo, hi) { return lo + Math.floor(R() * (hi - lo + 1)); };
    R.range = function (lo, hi, step) { step = step || 1; var n = Math.round((hi - lo) / step); return +(lo + step * R.int(0, n)).toFixed(10); };
    R.pick = function (arr) { return arr[Math.floor(R() * arr.length)]; };
    R.shuffle = function (arr) { var a2 = arr.slice(); for (var i = a2.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), t = a2[i]; a2[i] = a2[j]; a2[j] = t; } return a2; };
    return R;
  }
  function fmtNum(v) { if (typeof v !== 'number') return v; if (Math.abs(v) >= 1e5 || (Math.abs(v) < 1e-3 && v !== 0)) { var e = v.toExponential(2).split('e'); return e[0] + ' × 10^' + (+e[1]); } return (+v.toPrecision(4)).toLocaleString('en-US', { maximumFractionDigits: 4 }); }
  function fill(s, v) { return String(s == null ? '' : s).replace(/\{(\w+)\}/g, function (m, k) { return v && k in v ? fmtNum(v[k]) : m; }); }
  function parseNum(s) {
    s = String(s || '').trim().replace(/,/g, '').replace(/\s*[x×·]\s*10\s*\^\s*/i, 'e').replace(/\s+/g, '').replace(/−/g, '-');
    if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return NaN; return parseFloat(s);
  }
  function within(x, want, tol) { if (!isFinite(x)) return false; if (want === 0) return Math.abs(x) < 1e-9; return Math.abs(x - want) / Math.abs(want) <= tol + 1e-12; }

  /* ---------- state ---------- */
  var S = { data: null, tier: 0, queue: [], i: 0, fuel: 100, results: [], seed: 0, root: null, cur: null };
  function tierCfg(t) { return CFG.tiers[t - 1]; }
  function pool(t) { return (S.data.items || []).filter(function (it) { return it.tier === t; }); }

  /* ---------- tier board ---------- */
  function board() {
    var ch = S.data.ch, html = '<div class="mk-ride-board">';
    CFG.tiers.forEach(function (tc) {
      var open = MK.tierOpen(ch, tc.tier), r = MK.ride(ch)['t' + tc.tier] || {}, n = pool(tc.tier).length;
      var cloaked = tc.cloaked && !open;
      html += '<button type="button" class="mk-tier' + (cloaked ? ' mk-cloaked' : '') + (open ? '' : ' mk-locked') + '" data-tier="' + tc.tier + '"' + (open && n ? '' : ' aria-disabled="true"') + '>' +
        (cloaked ? '<span class="mk-tier-q" aria-hidden="true">?</span><b>CLOAKED</b><span class="mk-small">A perfect Refinery run reveals it.</span>' :
          '<span class="mk-tier-n">TIER ' + tc.tier + '</span><b>' + esc(tc.name) + '</b><span class="mk-small">' + esc(tc.splash) + ' · draws ' + tc.draw + ', pass ' + tc.pass + '</span>' +
          (r.passed ? '<span class="mk-stamp">' + (r.perfect ? 'PERFECT' : 'PASSED') + '</span>' : '') + (open ? '' : '<span class="mk-small">' + MKIcons.svg('lock', 16) + ' Pass tier ' + (tc.tier - 1) + ' first</span>') + (n ? '' : '<span class="mk-small">Items arrive with the chapter.</span>')) +
        '</button>';
    });
    html += '</div>';
    if (MK.certified(ch)) html += '<p class="mk-cert">BATCH CERTIFIED · ' + esc(MKCh.get(ch).material) + '</p>';
    S.root.innerHTML = '<div class="mk-ride-intro"><img src="' + MKAdmin.root() + 'assets/art/cast/cass-examiner.jpg" alt="Cass in her examiner look" width="120" height="120"><div><h2>CASS ASKS · Chapter ' + ROMAN[ch] + '</h2><p>No scratch pad. ' + esc(CFG.standing) + '</p></div></div>' + html;
    S.root.querySelectorAll('.mk-tier').forEach(function (b) { b.onclick = function () { if (b.getAttribute('aria-disabled') === 'true') return; start(+b.getAttribute('data-tier')); }; });
  }

  function start(t, seed) {
    var tc = tierCfg(t); S.tier = t; S.seed = seed != null ? seed : (+new URL(location.href).searchParams.get('seed') || (Date.now() % 2147483647));
    var R = rng(S.seed); S.queue = R.shuffle(pool(t)).slice(0, tc.draw); S.i = 0; S.fuel = CFG.fuel; S.results = [];
    return MKSplash.play(tc).then(function () { ask(); });
  }

  /* ---------- one question ---------- */
  function ask() {
    if (S.i >= S.queue.length) return finish();
    var it = S.queue[S.i], R = rng(S.seed + 7919 * (S.i + 1)), v = it.gen ? it.gen(R) : {};
    S.cur = { item: it, vars: v, hinted: false, done: false, answer: typeof it.ans === 'function' ? it.ans(v) : null };
    var tc = tierCfg(S.tier);
    S.root.innerHTML = '<div class="mk-ride-run"><aside class="mk-ride-side"><b>TIER ' + S.tier + ' · ' + esc(tc.name) + '</b><span>Question ' + (S.i + 1) + ' of ' + S.queue.length + '</span>' +
      '<div class="mk-fuel" aria-label="Fuel ' + S.fuel + '"><i style="width:' + S.fuel + '%"></i></div><span class="mk-small">FUEL ' + S.fuel + '</span>' +
      '<button type="button" class="mk-btn mk-btn-sm" data-hint' + (it.hint && S.fuel >= CFG.hintCost ? '' : ' disabled') + '>HINT (−' + CFG.hintCost + ')</button></aside>' +
      '<section class="mk-q" data-fmt="' + it.fmt + '"><p class="mk-q-standing">' + esc(CFG.standing) + '</p><div class="mk-q-text">' + fill(it.text, v) + '</div>' + (it.ask ? '<p class="mk-q-ask"><b>' + fill(it.ask, v) + '</b></p>' : '') +
      '<div class="mk-q-body"></div><p class="mk-q-hint" hidden></p><div class="mk-q-fb" aria-live="polite"></div></section></div>';
    var body = S.root.querySelector('.mk-q-body');
    FMT[it.fmt].render(body, it, v);
    S.root.querySelector('[data-hint]').onclick = function () { if (S.cur.hinted || S.fuel < CFG.hintCost) return; S.cur.hinted = true; S.fuel -= CFG.hintCost; var h = S.root.querySelector('.mk-q-hint'); h.innerHTML = '<b>HINT</b> ' + fill(it.hint, v); h.hidden = false; this.disabled = true; render(); };
    render();
  }
  function render() { if (window.MKMath) MKMath.render(S.root); var f = S.root.querySelector('.mk-fuel i'); if (f) f.style.width = S.fuel + '%'; }

  function grade(credit, detail) {
    if (S.cur.done) return; S.cur.done = true;
    if (S.cur.hinted) credit = Math.min(credit, CFG.hintCap);
    var it = S.cur.item, v = S.cur.vars, fb = S.root.querySelector('.mk-q-fb');
    S.results.push({ id: it.id, credit: credit });
    var q = S.root.querySelector('.mk-q');
    if (credit < 1) { q.classList.remove('mk-turb'); void q.offsetWidth; q.classList.add('mk-turb'); }
    var head = credit === 1 ? '<p class="mk-ok"><b>CLEAN.</b> ' + esc(fill(it.snark && it.snark.ok || 'Logged.', v)) + '</p>' :
      credit > 0 ? '<p class="mk-part"><b>HALF CREDIT.</b> ' + (detail ? esc(detail) : '') + '</p>' :
        '<p class="mk-bad"><b>NOT YET.</b> ' + (detail ? esc(detail) : '') + '</p>';
    fb.innerHTML = head + (credit < 1 && it.wrong ? '<p>' + fill(it.wrong, v) + '</p>' : '') + (it.sol ? '<div class="mk-sol"><b>SOLUTION</b> ' + fill(it.sol, v) + '</div>' : '') + (it.insight ? '<p class="mk-small"><b>WHY IT MATTERS</b> ' + fill(it.insight, v) + '</p>' : '') +
      '<button type="button" class="mk-btn mk-btn-hot" data-next>' + (S.i + 1 < S.queue.length ? 'NEXT QUESTION' : 'SEE THE VERDICT') + '</button>';
    S.root.querySelectorAll('.mk-q-body button, .mk-q-body input, .mk-q-body select').forEach(function (el) { el.disabled = true; });
    fb.querySelector('[data-next]').onclick = function () { S.i++; ask(); };
    render(); fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function finish() {
    var tc = tierCfg(S.tier), score = S.results.reduce(function (a, r) { return a + r.credit; }, 0);
    var passed = score >= tc.pass, perfect = S.results.length === tc.draw && S.results.every(function (r) { return r.credit === 1; });
    MK.setRide(S.data.ch, S.tier, { score: score, passed: passed, perfect: perfect });
    var cert = passed && tc.certifies;
    S.root.innerHTML = '<div class="mk-verdict' + (passed ? ' mk-pass' : '') + '"><img src="' + MKAdmin.root() + 'assets/art/cast/cass-examiner.jpg" alt="Cass" width="96" height="96"><h2>' + (passed ? 'PASSED' : 'NOT THIS TIME') + '</h2>' +
      '<p>Score ' + score + ' / ' + tc.draw + ' (pass mark ' + tc.pass + ').' + (perfect ? ' Perfect run.' : '') + '</p>' + (cert ? '<p class="mk-cert">BATCH CERTIFIED</p>' : '') +
      (perfect && S.tier === 3 ? '<p class="mk-small">Something just decloaked on the board.</p>' : '') + (MK.readOnly() ? '<p class="mk-small">Read-only mode: this run was not saved.</p>' : '') +
      '<div class="mk-row"><button type="button" class="mk-btn mk-btn-hot" data-again>' + (passed ? 'BACK TO THE BOARD' : 'TRY A FRESH DRAW') + '</button></div></div>';
    S.root.querySelector('[data-again]').onclick = function () { if (passed) board(); else start(S.tier); };
  }

  /* ---------- shared widgets ---------- */
  function numericHTML(it) {
    var units = it.units || [it.unit];
    return '<div class="mk-num"><label><span class="mk-sr">Your answer</span><input type="text" inputmode="decimal" autocomplete="off" class="mk-num-in" placeholder="number"></label>' +
      '<label><span class="mk-sr">Unit</span><select class="mk-unit"><option value="">unit…</option>' + units.map(function (u) { return '<option>' + esc(u) + '</option>'; }).join('') + '</select></label></div>';
  }
  function readNumeric(scope, it) {
    var x = parseNum(scope.querySelector('.mk-num-in').value), u = scope.querySelector('.mk-unit').value;
    if (!u) return { err: 'Pick a unit. A number without units is not an answer.' };
    if (!isFinite(x)) return { err: 'Type a number (for example 18.0 or 6.02 × 10^23).' };
    return { ok: within(x, S.cur.answer, it.tol != null ? it.tol : CFG.tolDefault) && u === it.unit, unitOk: u === it.unit, x: x };
  }
  function checkBtn(label) { return '<button type="button" class="mk-btn mk-btn-hot" data-check>' + (label || 'LOCK IT IN') + '</button>'; }
  function warn(scope, msg) { var fb = S.root.querySelector('.mk-q-fb'); fb.innerHTML = '<p class="mk-bad">' + esc(msg) + '</p>'; }
  function choiceList(opts, name) { return '<div class="mk-choices" role="radiogroup">' + opts.map(function (o, i) { return '<button type="button" class="mk-choice" role="radio" aria-checked="false" data-i="' + i + '">' + o + '</button>'; }).join('') + '</div>'; }
  function bindChoices(scope, sel, onPick) { var list = scope.querySelectorAll(sel + ' .mk-choice'); list.forEach(function (b) { b.onclick = function () { list.forEach(function (x) { x.setAttribute('aria-checked', String(x === b)); }); if (onPick) onPick(+b.getAttribute('data-i')); }; }); }
  function picked(scope, sel) { var b = scope.querySelector(sel + ' .mk-choice[aria-checked="true"]'); return b ? +b.getAttribute('data-i') : -1; }

  /* ---------- formats ---------- */
  var FMT = {};
  FMT.tools = {
    render: function (body, it, v) {
      var deck = (window.MK_DECK_CARDS || []).filter(function (c) { return c.ch <= S.data.ch && MK.subDone(c.ch, 'f' + c.sub); });
      var ids = {}; deck.forEach(function (c) { ids[c.id] = c.title; });
      (it.cards || []).forEach(function (id) { if (!ids[id]) { var c = window.MKDeck && MKDeck.byId(id); ids[id] = c ? c.title : id; } });
      (it.toolsExtra || []).forEach(function (t) { if (!ids[t]) { var c = window.MKDeck && MKDeck.byId(t); ids[t] = c ? c.title : t; } });
      var keys = rng(S.seed + 31).shuffle(Object.keys(ids)); S.cur.cardKeys = keys;
      body.innerHTML = '<p class="mk-step"><b>1 · PICK YOUR TOOLS</b> from your RECIPE CODE.</p><div class="mk-pick">' + keys.map(function (k) { return '<button type="button" class="mk-chip" aria-pressed="false" data-k="' + esc(k) + '">' + esc(ids[k]) + '</button>'; }).join('') + '</div>' +
        '<p class="mk-step"><b>2 · COMPUTE</b></p>' + numericHTML(it) + checkBtn();
      body.querySelectorAll('.mk-chip').forEach(function (b) { b.onclick = function () { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); }; });
      body.querySelector('[data-check]').onclick = function () {
        var sel = [].slice.call(body.querySelectorAll('.mk-chip[aria-pressed="true"]')).map(function (b) { return b.getAttribute('data-k'); }).sort();
        var sets = [(it.cards || []).slice().sort()].concat((it.cardsAlt || []).map(function (a) { return a.slice().sort(); }));
        var cardsOk = sets.some(function (s) { return s.join('|') === sel.join('|'); });
        var n = readNumeric(body, it); if (n.err) return warn(body, n.err);
        grade(cardsOk && n.ok ? 1 : n.ok ? 0.5 : 0, !n.ok ? (n.unitOk ? 'The number is off.' : 'Wrong unit.') : 'Right number, wrong tools.');
      };
    },
    solve: function (body, it, ok) { if (ok) body.querySelectorAll('.mk-chip').forEach(function (b) { if ((it.cards || []).indexOf(b.getAttribute('data-k')) >= 0) b.click(); }); setNum(body, it, ok); body.querySelector('[data-check]').click(); }
  };
  FMT.commit = {
    render: function (body, it, v) {
      var p = it.predict;
      body.innerHTML = '<p class="mk-step"><b>COMMIT:</b> ' + fill(p.q, v) + '</p>' + choiceList(p.opts.map(function (o) { return fill(o, v); })) + '<button type="button" class="mk-btn" data-lock>LOCK PREDICTION</button><div class="mk-sim" hidden><canvas width="520" height="180"></canvas></div><div class="mk-commit-num" hidden>' + (S.cur.answer != null ? '<p class="mk-step"><b>NOW THE NUMBER</b></p>' + numericHTML(it) : '') + checkBtn() + '</div>';
      bindChoices(body, '.mk-choices');
      body.querySelector('[data-lock]').onclick = function () {
        var k = picked(body, '.mk-choices'); if (k < 0) return warn(body, 'Commit to a prediction first.');
        S.cur.pred = k; this.disabled = true; body.querySelectorAll('.mk-choice').forEach(function (b) { b.disabled = true; });
        var box = body.querySelector('.mk-sim'); box.hidden = false; runSim(box.querySelector('canvas'), it, v, function () { body.querySelector('.mk-commit-num').hidden = false; render(); });
      };
      body.querySelector('[data-check]').onclick = function () {
        var predOk = S.cur.pred === p.ans;
        if (S.cur.answer == null) return grade(predOk ? 1 : 0, predOk ? '' : 'The run disagreed with your prediction.');
        var n = readNumeric(body, it); if (n.err) return warn(body, n.err);
        grade(predOk && n.ok ? 1 : (predOk || n.ok) ? 0.5 : 0, !predOk ? 'Prediction missed.' : 'The number is off.');
      };
    },
    solve: function (body, it, ok) { var p = it.predict, want = ok ? p.ans : (p.ans + 1) % p.opts.length; body.querySelectorAll('.mk-choice')[want].click(); body.querySelector('[data-lock]').click(); if (window.MK_SIM_SKIP) MK_SIM_SKIP(); if (S.cur.answer != null) setNum(body, it, ok); body.querySelector('[data-check]').click(); }
  };
  FMT.bug = {
    render: function (body, it, v) {
      body.innerHTML = '<p class="mk-step"><b>FIND THE BUG</b> in Mo\u2019s worked solution. Tap the faulty line.</p><ol class="mk-lines">' + it.lines.map(function (l, i) { return '<li><button type="button" class="mk-line" aria-pressed="false" data-i="' + i + '">' + fill(l, v) + '</button></li>'; }).join('') + '</ol>' +
        '<p class="mk-step"><b>WHY IS IT WRONG?</b></p>' + choiceList(it.why.map(function (w) { return fill(w.t, v); })) + (S.cur.answer != null ? '<p class="mk-step"><b>THE FIX</b></p>' + numericHTML(it) : '') + checkBtn();
      var ls = body.querySelectorAll('.mk-line'); ls.forEach(function (b) { b.onclick = function () { ls.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }; });
      bindChoices(body, '.mk-choices');
      body.querySelector('[data-check]').onclick = function () {
        var line = body.querySelector('.mk-line[aria-pressed="true"]'), w = picked(body, '.mk-choices');
        if (!line || w < 0) return warn(body, 'Tap a line and pick a reason.');
        var lineOk = +line.getAttribute('data-i') === it.bugLine, whyOk = !!it.why[w].ok, numOk = true;
        if (S.cur.answer != null) { var n = readNumeric(body, it); if (n.err) return warn(body, n.err); numOk = n.ok; }
        grade(lineOk && whyOk && numOk ? 1 : lineOk ? 0.5 : 0, !lineOk ? 'That line is fine. The bug is elsewhere.' : !whyOk ? 'Right line, wrong reason.' : 'Right bug, but the fix is off.');
      };
    },
    solve: function (body, it, ok) { body.querySelectorAll('.mk-line')[ok ? it.bugLine : (it.bugLine + 1) % it.lines.length].click(); var wi = it.why.findIndex(function (w) { return w.ok; }); body.querySelectorAll('.mk-choice')[ok ? wi : (wi + 1) % it.why.length].click(); if (S.cur.answer != null) setNum(body, it, ok); body.querySelector('[data-check]').click(); }
  };
  FMT.plan = {
    render: function (body, it, v) {
      var all = it.steps.map(function (s, i) { return { t: s, k: 's' + i }; }).concat((it.decoys || []).map(function (s, i) { return { t: s, k: 'd' + i }; }));
      S.cur.planPool = rng(S.seed + 97).shuffle(all); S.cur.plan = [];
      body.innerHTML = '<p class="mk-step"><b>PLAN THE RUN.</b> Tap steps into your plan, drag the grip to reorder, leave the decoys out.</p><div class="mk-plan-wrap"><div><h4>STEPS</h4><div class="mk-plan-pool"></div></div><div><h4>YOUR PLAN</h4><ol class="mk-plan"></ol></div></div>' + checkBtn('RUN THE PLAN');
      var poolEl = body.querySelector('.mk-plan-pool'), planEl = body.querySelector('.mk-plan');
      function paint() {
        poolEl.innerHTML = S.cur.planPool.filter(function (s) { return S.cur.plan.indexOf(s) < 0; }).map(function (s) { return '<button type="button" class="mk-chip" data-k="' + s.k + '">' + fill(s.t, v) + '</button>'; }).join('') || '<p class="mk-small">All steps placed.</p>';
        planEl.innerHTML = S.cur.plan.map(function (s, i) { return '<li class="mk-plan-item" data-i="' + i + '"><span class="mk-grip" aria-label="Drag to reorder" role="button" tabindex="0">⋮⋮</span><span class="mk-plan-t">' + fill(s.t, v) + '</span><button type="button" class="mk-x mk-x-sm" aria-label="Remove step">×</button></li>'; }).join('');
        poolEl.querySelectorAll('.mk-chip').forEach(function (b) { b.onclick = function () { var s = S.cur.planPool.filter(function (x) { return x.k === b.getAttribute('data-k'); })[0]; S.cur.plan.push(s); paint(); }; });
        planEl.querySelectorAll('.mk-plan-item').forEach(function (li) {
          var i = +li.getAttribute('data-i');
          li.querySelector('.mk-x').onclick = function () { S.cur.plan.splice(i, 1); paint(); };
          var grip = li.querySelector('.mk-grip'); grip.addEventListener('pointerdown', function (e) { dragStart(e, li, i); });
          grip.addEventListener('keydown', function (e) { if (e.key === 'ArrowUp' && i > 0) { move(i, i - 1); } if (e.key === 'ArrowDown' && i < S.cur.plan.length - 1) { move(i, i + 2); } });
        });
        render();
      }
      function move(from, to) { // to = insertion index in the list before removal
        var it2 = S.cur.plan.splice(from, 1)[0]; if (to > from) to--; S.cur.plan.splice(to, 0, it2); paint();
      }
      function dragStart(e, li, from) {
        e.preventDefault(); var items = [].slice.call(planEl.children), y0 = e.clientY; li.classList.add('mk-dragging'); li.setPointerCapture && li.setPointerCapture(e.pointerId);
        function mv(ev) { li.style.transform = 'translateY(' + (ev.clientY - y0) + 'px)'; }
        function up(ev) {
          li.removeEventListener('pointermove', mv); li.removeEventListener('pointerup', up); li.removeEventListener('pointercancel', up);
          li.classList.remove('mk-dragging'); li.style.transform = '';
          var to = items.length; for (var k = 0; k < items.length; k++) { var r = items[k].getBoundingClientRect(); if (ev.clientY < r.top + r.height / 2) { to = k; break; } }
          if (to !== from && to !== from + 1) move(from, to); else paint();
        }
        li.addEventListener('pointermove', mv); li.addEventListener('pointerup', up); li.addEventListener('pointercancel', up);
      }
      S.cur.planMove = move; paint();
      body.querySelector('[data-check]').onclick = function () {
        if (!S.cur.plan.length) return warn(body, 'Put some steps in your plan.');
        var keys = S.cur.plan.map(function (s) { return s.k; }), want = it.steps.map(function (s, i) { return 's' + i; });
        var noDecoy = keys.every(function (k) { return k[0] === 's'; }), sameSet = noDecoy && keys.length === want.length;
        grade(sameSet && keys.join() === want.join() ? 1 : sameSet ? 0.5 : 0, !noDecoy ? 'A decoy got into the plan.' : !sameSet ? 'A step is missing.' : 'Right steps, wrong order.');
      };
    },
    solve: function (body, it, ok) { S.cur.plan = it.steps.map(function (s, i) { return S.cur.planPool.filter(function (x) { return x.k === 's' + i; })[0]; }); if (!ok) S.cur.plan.reverse(); S.cur.planMove(0, 0); body.querySelector('[data-check]').click(); }
  };
  FMT.mc = {
    render: function (body, it, v) {
      var order = rng(S.seed + 13).shuffle(it.opts.map(function (o, i) { return i; })); S.cur.mcOrder = order;
      body.innerHTML = choiceList(order.map(function (i) { return fill(it.opts[i].t, v); })) + (it.follow ? '<div class="mk-follow" hidden><p class="mk-step"><b>' + fill(it.follow.q, v) + '</b></p><div class="mk-follow-c">' + choiceList(it.follow.opts.map(function (o) { return fill(o.t, v); })) + '</div></div>' : '') + checkBtn();
      bindChoices(body, '.mk-choices', function () { var f = body.querySelector('.mk-follow'); if (f) f.hidden = false; });
      if (it.follow) bindChoices(body, '.mk-follow-c');
      body.querySelector('[data-check]').onclick = function () {
        var buttons = body.querySelectorAll(':scope > .mk-choices .mk-choice'), k = -1; buttons.forEach(function (b, i) { if (b.getAttribute('aria-checked') === 'true') k = i; });
        if (k < 0) return warn(body, 'Pick an answer.');
        var opt = it.opts[order[k]], ok = opt.trap === 0, fOk = true;
        if (it.follow) { var f = picked(body, '.mk-follow-c'); if (f < 0) return warn(body, 'Answer the follow-up too.'); fOk = !!it.follow.opts[f].ok; }
        grade(ok && fOk ? 1 : ok ? 0.5 : 0, ok ? 'Right claim, wrong assumption.' : fill(opt.why || ['', 'Close, but no cigar.', 'True, but it does not answer the question.', 'That is a special case passed off as the law.', 'No.'][opt.trap], v));
      };
    },
    solve: function (body, it, ok) { var k = S.cur.mcOrder.findIndex(function (i) { return (it.opts[i].trap === 0) === ok; }); body.querySelectorAll(':scope > .mk-choices .mk-choice')[k].click(); if (it.follow) { var f = it.follow.opts.findIndex(function (o) { return o.ok; }); body.querySelectorAll('.mk-follow-c .mk-choice')[f].click(); } body.querySelector('[data-check]').click(); }
  };
  FMT.argue = {
    render: function (body, it, v) {
      body.innerHTML = '<blockquote class="mk-claim"><b>CASS:</b> ' + fill(it.claim, v) + '</blockquote><p class="mk-step"><b>YOUR STANCE</b></p>' + choiceList(it.stances.map(function (s) { return '<b>' + esc(s.k.toUpperCase()) + '</b> ' + fill(s.t, v); })) +
        '<button type="button" class="mk-btn" data-say>SAY IT</button><div class="mk-push" hidden></div>';
      bindChoices(body, '.mk-choices');
      body.querySelector('[data-say]').onclick = function () {
        var k = picked(body, '.mk-choices'); if (k < 0) return warn(body, 'Pick a stance.');
        S.cur.stance = k; this.disabled = true; var s = it.stances[k], push = (it.push && (it.push[s.k] || it.push.any)) || 'Are you sure?';
        var box = body.querySelector('.mk-push'); box.hidden = false;
        box.innerHTML = '<blockquote class="mk-claim"><b>CASS PUSHES BACK:</b> ' + fill(push, v) + '</blockquote><div class="mk-row"><button type="button" class="mk-btn mk-btn-hot" data-hold>HOLD MY GROUND</button><button type="button" class="mk-btn" data-switch>SWITCH STANCE</button></div>';
        render();
        box.querySelector('[data-hold]').onclick = function () { var sc = it.stances[S.cur.stance].score; grade(sc, sc ? 'Defensible, but not the strongest stance.' : 'That stance does not survive the push.'); };
        box.querySelector('[data-switch]').onclick = function () { body.querySelectorAll('.mk-choice').forEach(function (b) { b.disabled = false; }); box.innerHTML = '<p class="mk-step">Pick your new stance, then lock it.</p><button type="button" class="mk-btn mk-btn-hot" data-final>LOCK FINAL STANCE</button>'; box.querySelector('[data-final]').onclick = function () { var k2 = picked(body, '.mk-choices'); var sc = it.stances[k2].score; grade(sc, sc ? 'Defensible, but not the strongest stance.' : 'That stance does not survive.'); }; };
      };
    },
    solve: function (body, it, ok) { var best = 0; it.stances.forEach(function (s, i) { if (s.score > it.stances[best].score) best = i; }); var worst = it.stances.findIndex(function (s) { return !s.score; }); body.querySelectorAll('.mk-choice')[ok ? best : Math.max(0, worst)].click(); body.querySelector('[data-say]').click(); body.querySelector('[data-hold]').click(); }
  };
  function setNum(body, it, ok) { var inp = body.querySelector('.mk-num-in'); if (!inp) return; inp.value = String(ok ? S.cur.answer : S.cur.answer * 1.5 + 1); body.querySelector('.mk-unit').value = it.unit; }

  /* ---------- mini sims for Commit, Then See ---------- */
  var SIMS = {
    bars: function (cv, it, v, done) { // it.sim.bars: [[label, value or 'var'], …]
      var g = cv.getContext('2d'), bars = (it.sim.bars || []).map(function (b) { return [fill(b[0], v), typeof b[1] === 'string' ? +v[b[1]] : b[1]]; });
      var max = Math.max.apply(null, bars.map(function (b) { return b[1]; }).concat([1e-9])), t0 = performance.now(), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, stop = false;
      window.MK_SIM_SKIP = function () { stop = true; };
      function fr(now) {
        var p = reduce || stop ? 1 : Math.min(1, (now - t0) / 1400); g.clearRect(0, 0, cv.width, cv.height); g.font = '14px system-ui';
        bars.forEach(function (b, i) { var y = 20 + i * 44, w = (cv.width - 180) * (b[1] / max) * p; g.fillStyle = i % 2 ? '#1f5fd1' : '#b8652e'; g.fillRect(150, y, w, 26); g.fillStyle = '#2b3440'; g.fillText(b[0], 6, y + 18); if (p === 1) g.fillText(fmtNum(b[1]), 156 + w, y + 18); });
        if (p < 1) requestAnimationFrame(fr); else done();
      }
      requestAnimationFrame(fr);
    }
  };
  function runSim(cv, it, v, done) { var name = it.sim && it.sim.name || 'bars'; (SIMS[name] || SIMS.bars)(cv, it, v, done); }

  function mount(root, data) {
    S.root = root; S.data = data || window.MK_RIDE; if (!S.data) { root.innerHTML = '<p>No checkride data.</p>'; return; }
    if (MKAdmin.readOnly()) root.classList.add('mk-ro');
    board();
  }
  window.MKRide = { mount: mount, start: start, board: board, rng: rng, parseNum: parseNum, within: within, fill: fill, sims: SIMS, FORMATS: Object.keys(FMT) };
  window.MK_RIDE_TEST = {
    start: function (tier, seed) { return start(tier, seed == null ? 1 : seed); },
    skipSplash: function () { if (window.MK_SPLASH_SKIP) MK_SPLASH_SKIP(); },
    current: function () { return S.cur ? { id: S.cur.item.id, fmt: S.cur.item.fmt, vars: S.cur.vars, answer: S.cur.answer, unit: S.cur.item.unit } : null; },
    solve: function () { var b = S.root.querySelector('.mk-q-body'); FMT[S.cur.item.fmt].solve(b, S.cur.item, true); },
    fail: function () { var b = S.root.querySelector('.mk-q-body'); FMT[S.cur.item.fmt].solve(b, S.cur.item, false); },
    next: function () { var n = S.root.querySelector('[data-next]'); if (n) n.click(); },
    state: function () { return { tier: S.tier, i: S.i, fuel: S.fuel, results: S.results.slice(), seed: S.seed }; }
  };
})();
