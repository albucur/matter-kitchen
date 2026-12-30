/* Matter Kitchen · Finale · The Grand Batch bench library (the Batch V library plus MKBench).
   Load order on a lesson page: store, admin, KaTeX + math, deck-data, deck, decktab, icons, chapters, prof-answers,
   inline MK_LESSON, ch1lib, ch1-keys, story, toys, field, then MKCH.init(). */
(function () {
  var L = window.MK_LESSON || { ch: 1, f: 1 }, CH = L.ch, F = 'f' + L.f, KEY = 'ch' + CH + 'f' + L.f;
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'F'];
  var WHO = { n: 'CONSOLE', a: '{NAME_UC}', v: 'CASS', f: 'MO', g: 'ANTOINE' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function round(x, d) { var p = Math.pow(10, d == null ? 2 : d); return Math.round(x * p) / p; }
  function fmt(x, d) { return Number(x).toLocaleString('en-US', { minimumFractionDigits: d == null ? 2 : d, maximumFractionDigits: d == null ? 2 : d }); }
  function within(x, want, tol) { return isFinite(x) && (want === 0 ? Math.abs(x) <= tol : Math.abs(x - want) <= Math.abs(want) * tol + 1e-9); }
  function num(v) { var s = String(v == null ? '' : v).trim().replace(/,/g, '').replace(/\s*[x×]\s*10\s*\^\s*/i, 'e').replace(/−/g, '-'); return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s) ? parseFloat(s) : NaN; }

  /* ---------- widgets ---------- */
  // Slider with fine ± steppers. o = {label, min, max, step, value, unit, digits, onInput}
  function slider(o) {
    var w = el('div', 'mk-ctl mk-slider'), id = 'c' + Math.random().toString(36).slice(2, 8);
    w.innerHTML = '<label for="' + id + '">' + esc(o.label) + '</label><div class="mk-ctl-row"><button type="button" class="mk-step" aria-label="Less">−</button>' +
      '<input id="' + id + '" type="range" min="' + o.min + '" max="' + o.max + '" step="' + o.step + '" value="' + o.value + '"><button type="button" class="mk-step" aria-label="More">+</button><output class="mk-ctl-val"></output></div>';
    var inp = w.querySelector('input'), out = w.querySelector('output');
    function paint() { out.textContent = fmt(+inp.value, o.digits == null ? 2 : o.digits) + (o.unit ? ' ' + o.unit : ''); }
    function fire() { paint(); if (o.onInput) o.onInput(+inp.value); }
    inp.addEventListener('input', fire); inp.addEventListener('change', fire);
    var b = w.querySelectorAll('.mk-step');
    b[0].onclick = function () { inp.value = Math.max(o.min, round(+inp.value - o.step, 6)); fire(); };
    b[1].onclick = function () { inp.value = Math.min(o.max, round(+inp.value + o.step, 6)); fire(); };
    paint();
    w.get = function () { return +inp.value; };
    w.set = function (v) { inp.value = v; fire(); };
    w.input = inp;
    return w;
  }
  // Numeric entry with ± stepper and optional unit picker. o = {label, step, value, unit | units, digits}
  function entry(o) {
    var w = el('div', 'mk-ctl mk-entry'), id = 'e' + Math.random().toString(36).slice(2, 8);
    w.innerHTML = '<label for="' + id + '">' + esc(o.label) + '</label><div class="mk-ctl-row"><button type="button" class="mk-step" aria-label="Less">−</button>' +
      '<input id="' + id + '" type="text" inputmode="decimal" autocomplete="off" value="' + (o.value == null ? '' : o.value) + '"><button type="button" class="mk-step" aria-label="More">+</button>' +
      (o.units ? '<select aria-label="Unit"><option value="">unit…</option>' + o.units.map(function (u) { return '<option>' + esc(u) + '</option>'; }).join('') + '</select>' : (o.unit ? '<span class="mk-unit-fixed">' + esc(o.unit) + '</span>' : '')) + '</div>';
    var inp = w.querySelector('input'), sel = w.querySelector('select'), st = o.step || 0.01, d = o.digits == null ? 2 : o.digits;
    var b = w.querySelectorAll('.mk-step');
    function bump(k) { var v = num(inp.value); if (!isFinite(v)) v = 0; inp.value = fmt(v + k * st, d).replace(/,/g, ''); inp.dispatchEvent(new Event('input', { bubbles: true })); }
    b[0].onclick = function () { bump(-1); }; b[1].onclick = function () { bump(1); };
    w.get = function () { return num(inp.value); };
    w.unit = function () { return sel ? sel.value : (o.unit || ''); };
    w.set = function (v, u) { inp.value = v; if (sel && u != null) sel.value = u; inp.dispatchEvent(new Event('input', { bubbles: true })); if (sel) sel.dispatchEvent(new Event('change', { bubbles: true })); };
    w.input = inp; w.select = sel;
    return w;
  }
  function toggle(o) { // o = {label, on, onChange, cls}
    var b = el('button', 'mk-toggle' + (o.cls ? ' ' + o.cls : '')); b.type = 'button'; b.setAttribute('aria-pressed', String(!!o.on));
    b.innerHTML = '<span class="mk-toggle-dot" aria-hidden="true"></span><span>' + esc(o.label) + '</span>';
    b.onclick = function () { var v = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(v)); if (o.onChange) o.onChange(v); };
    b.get = function () { return b.getAttribute('aria-pressed') === 'true'; };
    b.set = function (v) { if (b.get() !== !!v) b.click(); };
    return b;
  }
  function button(label, cls, fn) { var b = el('button', 'mk-btn ' + (cls || '')); b.type = 'button'; b.innerHTML = label; if (fn) b.onclick = fn; return b; }
  function seg(o) { // segmented chooser (not a quiz): o = {label, items:[[id,label]], value, onChange}
    var w = el('div', 'mk-ctl'); w.innerHTML = '<span class="mk-ctl-lab">' + esc(o.label) + '</span><div class="mk-chooser" role="group" aria-label="' + esc(o.label) + '"></div>';
    var box = w.querySelector('.mk-chooser'), cur = o.value;
    o.items.forEach(function (it) { var b = el('button', 'mk-chip'); b.type = 'button'; b.setAttribute('data-id', it[0]); b.innerHTML = it[1]; b.onclick = function () { set(it[0]); }; box.appendChild(b); });
    function paint() { box.querySelectorAll('.mk-chip').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-id') === cur)); }); }
    function set(v) { cur = v; paint(); if (o.onChange) o.onChange(v); }
    paint(); w.get = function () { return cur; }; w.set = set; return w;
  }

  /* ---------- mission board ---------- */
  function missions(host, list, onPick) {
    var w = el('div', 'mk-missions'), active = null, done = {};
    w.innerHTML = '<h3>ORDERS</h3><ol class="mk-mlist"></ol>';
    var ol = w.querySelector('ol');
    list.forEach(function (m) {
      var li = el('li', 'mk-mission' + (m.bonus ? ' mk-bonus' : '')); li.setAttribute('data-m', m.id);
      li.innerHTML = '<button type="button" class="mk-mbtn"><span class="mk-mcheck" aria-hidden="true"></span><span><b>' + esc(m.label) + (m.bonus ? ' · ' + esc(MK.OVERCLOCK) + ' · BONUS' : '') + '</b><span class="mk-mtext">' + m.text + '</span></span></button>';
      li.querySelector('button').onclick = function () { pick(m.id); };
      ol.appendChild(li);
    });
    function pick(id) { active = id; ol.querySelectorAll('.mk-mission').forEach(function (li) { li.classList.toggle('on', li.getAttribute('data-m') === id); }); if (onPick) onPick(id); try { window.dispatchEvent(new Event('mk:qz')); } catch (e) {} }
    host.appendChild(w);
    return {
      el: w, pick: pick, active: function () { return active; },
      done: function (id) { done[id] = 1; var li = ol.querySelector('[data-m="' + id + '"]'); if (li) li.classList.add('done'); },
      isDone: function (id) { return !!done[id]; },
      allCore: function () { return list.filter(function (m) { return !m.bonus; }).every(function (m) { return done[m.id]; }); },
      next: function () { for (var i = 0; i < list.length; i++) if (!done[list[i].id] && !list[i].bonus) return list[i].id; return null; }
    };
  }
  function say(host, who, text, kind) { host.innerHTML = '<p class="mk-say mk-say-' + (kind || 'n') + '"><span class="who who-' + who + '">' + (WHO[who] || '') + '</span>' + text + '</p>'; if (window.MKMath) MKMath.render(host); }
  function starRow(n) { return '<span class="mk-stars" aria-label="' + n + ' of 3 stars">' + '★★★'.slice(0, n) + '<span class="mk-dim">' + '★★★'.slice(n) + '</span></span>'; }

  /* ---------- completion ---------- */
  function lessonCards() { return (window.MK_DECK_CARDS || []).filter(function (c) { return c.ch === CH && c.sub === L.f; }).map(function (c) { return c.id; }); }
  function win(stars) {
    stars = Math.max(1, Math.min(3, stars | 0));
    var was = MK.realSubDone(CH, F);
    MK.best(CH, 'toy', F, stars); MK.markDone(CH, F);
    var box = $('#toy-result');
    if (box) { box.hidden = false; box.innerHTML = '<div class="mk-win"><h3>BENCH RUN CLEARED ' + starRow(stars) + '</h3><p>' + (MK.readOnly() ? 'Read-only mode: nothing was saved.' : (was ? 'Best stars updated.' : 'File ' + ROMAN[CH] + '.' + L.f + ' is done. Its RECIPE CODE cards just decrypted.')) + '</p><p class="mk-small">The Batch Test is optional, but you need it for the third star on this Bench File.</p></div>'; }
    paintUnlock();
    if (!was && !MK.readOnly() && window.MKDeck) MKDeck.fileIt(lessonCards());
    try { window.dispatchEvent(new CustomEvent('mk:toywin', { detail: { stars: stars } })); } catch (e) {}
  }
  function field(stars) {
    stars = Math.max(1, Math.min(3, stars | 0)); MK.best(CH, 'ft', F, stars);
    try { window.dispatchEvent(new CustomEvent('mk:fieldwin', { detail: { stars: stars } })); } catch (e) {}
    return stars;
  }
  function expert() { MK.setExpert(CH, F); }

  /* ---------- story: one panel per screen (v1.1) ----------
     Image left, dialogue cards right (stacked in portrait); under the image: prev, dots, next and an "n / N" counter.
     The page is sized to the visible viewport (CSS body.mk-fit) so a panel never needs scrolling. Deep link: #story/5. */
  var story = { i: 0, n: 0, go: function () {} };
  function renderStory() {
    var host = $('#story-root'), S = window.MK_STORY || []; if (!host) return;
    var meta = window.MK_LESSON_META || {}, N = S.length; story.n = N;
    var I = window.MKIcons ? function (n, z) { return MKIcons.svg(n, z); } : function () { return ''; };
    host.innerHTML = '<div class="mk-story"><div class="mk-art-col"><figure class="mk-panel"><img alt="" width="576" height="432" decoding="async"></figure>' +
      '<div class="mk-snav"><button type="button" class="mk-snav-prev" aria-label="Previous panel">' + I('arrowl', 22) + '</button>' +
      '<div class="mk-dots" aria-hidden="true">' + S.map(function () { return '<i></i>'; }).join('') + '</div>' +
      '<button type="button" class="mk-snav-next" aria-label="Next panel">' + I('arrowr', 22) + '</button></div>' +
      '<p class="mk-count" aria-live="polite"></p></div><div class="mk-cap-col"><div class="mk-cap" aria-live="polite"></div></div></div>';
    var fig = $('.mk-panel', host), img = $('img', fig), cap = $('.mk-cap', host), cnt = $('.mk-count', host), dots = host.querySelectorAll('.mk-dots i'),
        prev = $('.mk-snav-prev', host), next = $('.mk-snav-next', host), mk = $('.mk-story', host);
    function show(i) {
      i = Math.max(0, Math.min(N - 1, i | 0)); story.i = i; var p = S[i];
      fig.id = 'panel-' + (i + 1); fig.classList.toggle('mk-hist', !!p.hist);
      img.onerror = function () { img.classList.add('mk-img-missing'); };
      img.classList.remove('mk-img-missing'); img.src = p.img; img.alt = p.alt || '';
      cap.innerHTML = (i === 0 && meta.crisis ? '<div class="mk-crisis"><span class="mk-kind">CRISIS</span><p>' + esc(meta.crisis) + '</p></div>' : '') +
        p.lines.map(function (l) { return '<p class="mk-bub' + (WHO[l[0]] ? '' : ' mk-bub-n') + '">' + (WHO[l[0]] ? '<span class="who who-' + l[0] + '">' + WHO[l[0]] + '</span>' : '') + esc(l[1]) + '</p>'; }).join('');
      cnt.textContent = (i + 1) + ' / ' + N;
      dots.forEach(function (d, k) { d.className = k === i ? 'on' : (k < i ? 'seen' : ''); });
      prev.disabled = i === 0; prev.setAttribute('aria-disabled', String(i === 0));
      var last = i === N - 1;
      next.classList.toggle('mk-go', last);
      next.innerHTML = last ? '<span>BENCH RUN</span>' + I('arrowr', 22) : I('arrowr', 22);
      next.setAttribute('aria-label', last ? 'On to the Bench Run' : 'Next panel');
      [i + 1, i + 2].forEach(function (k) { if (S[k]) { var pre = new Image(); pre.src = S[k].img; } });   // warm the next two (also fills the offline cache path)
      cap.parentNode.scrollTop = 0;
      try { sessionStorage.setItem('mk.story.' + KEY, String(i)); } catch (e) {}
    }
    prev.onclick = function () { show(story.i - 1); };
    next.onclick = function () { if (story.i >= N - 1) { location.hash = 'toy'; window.scrollTo(0, 0); } else show(story.i + 1); };
    // swipe (touch) and arrow keys
    var sx = null, sy = null;
    mk.addEventListener('touchstart', function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; }, { passive: true });
    mk.addEventListener('touchend', function (e) {
      if (sx == null) return; var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > 1.6 * Math.abs(dy)) { if (dx < 0 && story.i < N - 1) show(story.i + 1); else if (dx > 0) show(story.i - 1); }
    }, { passive: true });
    document.addEventListener('keydown', function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey || (location.hash || '#story').indexOf('#story') !== 0) return;
      var tg = e.target && e.target.tagName; if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT') return;
      if (e.key === 'ArrowRight') { if (story.i < N - 1) show(story.i + 1); } else if (e.key === 'ArrowLeft') show(story.i - 1);
    });
    story.go = function (n) { show((n | 0) - 1); };
    var start = 0, m = /^#story\/(\d+)/.exec(location.hash || '');
    if (m) start = +m[1] - 1; else { try { start = +(sessionStorage.getItem('mk.story.' + KEY) || 0); } catch (e) {} }
    if (!(start >= 0 && start < N)) start = 0;
    show(start);
  }
  /* ---------- LAB NOTEBOOK ---------- */
  var TAGS = ['NEW FEATURE', 'HARDWARE', 'THE NUMBERS', 'DEPRECATED', 'ROLLED BACK', 'WONTFIX', 'KEPT / FIX', 'SIDE EFFECT', 'LEDGER', 'NEXT'];
  function renderNotes() {
    var host = $('#log-root'), N = window.MK_NOTES; if (!host || !N) return;
    host.innerHTML = '<div class="mk-notes">' + N.lines.map(function (l) {
      if (l.v) return '<h3 class="mk-ver">' + esc(l.v) + '</h3>';
      return '<p class="mk-note">' + (l.tag ? '<span class="mk-tag mk-tag-' + l.tag.toLowerCase().replace(/[^a-z]+/g, '') + '">' + esc(l.tag) + '</span>' : '') + esc(l.t) + '</p>';
    }).join('') + '</div><div id="unlock-card"></div>';
    paintUnlock();
  }
  function paintUnlock() {
    var host = $('#unlock-card'), N = window.MK_NOTES; if (!host || !N || !N.unlock) return;
    var u = N.unlock, open = u.chapter ? MK.chapterDone(CH) || (window.MKAdmin && MKAdmin.unlockAll()) : MK.subDone(CH, F);
    host.innerHTML = '<div class="mk-unlock' + (open ? ' on' : '') + '"><span class="mk-kind">MATERIAL UNLOCKED' + (u.progress ? ' · ' + esc(u.progress) : '') + '</span><h3>' + esc(u.title) + '</h3><p>' + esc(open ? u.online : u.offline) + '</p></div>';
  }

  /* ---------- tabs ---------- */
  function initTabs() {
    var tabs = document.querySelectorAll('.mk-tabs [data-tab]');
    function show() {
      var t = (location.hash || '#story').slice(1).split('/')[0]; if (!document.querySelector('[data-panel="' + t + '"]')) t = 'story';
      tabs.forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-tab') === t)); });
      document.body.classList.toggle('mk-fit', t === 'story');   // story fits one screen; other tabs scroll normally
      document.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== t; });
      try { window.dispatchEvent(new Event('mk:qz')); } catch (e) {}
    }
    tabs.forEach(function (b) { b.onclick = function () { if (('#' + b.getAttribute('data-tab')) === location.hash) show(); else location.hash = b.getAttribute('data-tab'); window.scrollTo(0, 0); }; });
    window.addEventListener('hashchange', function () { var m = /^#story\/(\d+)/.exec(location.hash || ''); if (m && story.go) story.go(+m[1]); show(); }); show();
  }
  function measureTop() { var h = document.querySelector('.mk-top'); if (h) document.documentElement.style.setProperty('--top-h', h.offsetHeight + 'px'); }
  function init() {
    MKDeckTab.mount({ ch: CH, sub: L.f });
    initTabs();
    renderStory(); renderNotes();
    measureTop(); window.addEventListener('resize', measureTop); window.addEventListener('orientationchange', measureTop);
    MKAdmin.mountReturns({ href: '../index.html', label: 'Batch ' + ROMAN[CH] });
    // remember tab + scroll when leaving for the vault or the STOREROOM; restore on return
    window.addEventListener('pagehide', function () { MKAdmin.saveReturn(KEY, { tab: (location.hash || '#story').slice(1), y: window.scrollY }); });
    var ret = MKAdmin.takeReturn(KEY); if (ret && ret.y) setTimeout(function () { window.scrollTo(0, ret.y); }, 60);
    if (window.MKMath) MKMath.render(document.querySelector('main'));
    window.addEventListener('mk:restore', paintUnlock);
  }
  window.MKCH = { ch: CH, f: L.f, F: F, key: KEY, init: init, win: win, field: field, expert: expert, slider: slider, entry: entry, toggle: toggle, button: button, seg: seg,
    missions: missions, story: story, say: say, starRow: starRow, esc: esc, el: el, fmt: fmt, round: round, within: within, num: num, $: $, paintUnlock: paintUnlock };
})();

/* ---------- Batch VI shared bench: one spec drives a Bench Run or a Batch Test, with test hooks ---------- */
(function () {
  var U = MKCH;
  function controls(host, list, st, onChange) {
    var w = {};
    list.forEach(function (c) {
      var k = c.key, x;
      if (c.type === 'slider') x = U.slider({ label: c.label, min: c.min, max: c.max, step: c.step, value: st[k], digits: c.digits, unit: c.unit, onInput: function (v) { st[k] = v; onChange(k); } });
      else if (c.type === 'seg') x = U.seg({ label: c.label, items: c.items, value: st[k], onChange: function (v) { st[k] = v; onChange(k); } });
      else x = U.entry({ label: c.label, step: c.step, unit: c.unit, units: c.units, digits: c.digits });
      w[k] = x; host.appendChild(x);
    });
    return w;
  }
  function apply(w, st, vals) { Object.keys(vals || {}).forEach(function (k) { var v = vals[k]; st[k] = v; if (w[k]) w[k].set(v); }); }
  function near(v, want, tol) { return isFinite(v) && Math.abs(v - want) <= tol; }
  function ro(el, rows) { el.innerHTML = rows.map(function (r) { return '<div><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'; }).join(''); }

  window.MKBench = {
    near: near,
    run: function (o) {
      var root = document.getElementById('toy-root'), st = JSON.parse(JSON.stringify(o.start)), wrong = 0, won = false, mb, w;
      root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 380" class="mk-svg2" role="img" aria-label="' + o.aria + '"></svg>' +
        (o.legend ? '<div class="mk-legend">' + o.legend.map(function (l) { return '<span><i style="background:' + l[0] + '"></i>' + l[1] + '</span>'; }).join('') + '</div>' : '') +
        '<div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
      var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), rbox = root.querySelector('.mk-ro2');
      function paint() { svg.innerHTML = o.draw(st); ro(rbox, o.readout(st)); }
      w = controls(ctl, o.controls, st, paint);
      ctl.appendChild(U.button('CHECK', 'mk-btn-hot', function () { judge(); }));
      function cur() { return o.missions.filter(function (m) { return m.id === mb.active(); })[0]; }
      mb = U.missions(root.querySelector('.mk-toy'), o.missions, function (id) { var m = o.missions.filter(function (x) { return x.id === id; })[0]; U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); if (w.ans) w.ans.input.value = ''; });
      function judge() {
        var m = cur(); if (!m) return;
        var key, need = m.need || {};
        for (key in need) if (typeof need[key] === 'number' ? !near(st[key], need[key], 1e-6) : st[key] !== need[key]) { U.say(sayBox, 'n', m.setup); return; }
        var good = m.want != null ? near(w.ans.get(), m.want, m.tol) : !!m.check(st);
        if (!good) { wrong++; U.say(sayBox, 'v', m.no); return; }
        if (mb.isDone(m.id)) { U.say(sayBox, 'n', 'Already cleared.'); return; }
        mb.done(m.id); if (m.bonus) U.expert();
        U.say(sayBox, 'v', m.yes);
        if (mb.allCore() && !won) { won = true; U.win(wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1); } else { var n = mb.next(); if (n) mb.pick(n); }
      }
      paint(); mb.pick(o.missions[0].id);
      window[o.hook] = {
        state: function () { return Object.assign({}, st, { active: mb.active(), done: o.missions.map(function (m) { return mb.isDone(m.id); }) }); },
        solve: function (id) {
          var m = o.missions.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(m.id);
          apply(w, st, m.need); apply(w, st, m.set); if (m.want != null) w.ans.set(String(+m.want.toPrecision(6))); paint(); judge();
        },
        fail: function () { var m = cur() || o.missions[0]; mb.pick(m.id); apply(w, st, m.need); apply(w, st, m.bad); if (m.want != null) w.ans.set(String(m.want + 10 * m.tol + 1)); paint(); judge(); }
      };
      MK_QZ.push({ id: o.id, tab: 'toy', title: o.title, active: function () { return mb.active(); }, missions: o.missions.map(function (m) { return { id: m.id, label: m.label, steps: m.steps, hook: o.hook, call: 'solve' }; }) });
    },
    test: function (o) {
      var root = document.getElementById('field-root'), st = JSON.parse(JSON.stringify(o.start || {})), tries = 0, w;
      root.innerHTML = '<div class="mk-field"><p class="mk-brief">' + o.brief + '</p><div class="mk-field-inputs"></div><div class="mk-ro2" aria-live="polite"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
      var sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result'), rbox = root.querySelector('.mk-ro2');
      function paint() { if (o.readout) ro(rbox, o.readout(st)); else rbox.hidden = true; }
      w = controls(root.querySelector('.mk-field-inputs'), o.controls, st, paint);
      root.querySelector('.mk-field-go').appendChild(U.button(o.button, 'mk-btn-hot', check));
      function check() {
        tries++;
        var v = {}; o.controls.forEach(function (c) { v[c.key] = c.type === 'entry' ? w[c.key].get() : st[c.key]; });
        var msg = o.check(v);
        if (msg) { out.innerHTML = ''; U.say(sayBox, 'v', msg); return; }
        var stars = U.field(tries === 1 ? 3 : tries < 4 ? 2 : 1);
        U.say(sayBox, 'v', o.yes);
        out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
      }
      paint();
      window[o.hook] = {
        solve: function () { apply(w, st, o.answer); paint(); check(); },
        fail: function () { apply(w, st, o.wrong); paint(); check(); }
      };
      MK_QZ.push({ id: o.id, tab: 'field', title: o.title, missions: [{ id: 'b1', label: 'Batch Test', steps: o.steps, hook: o.hook, call: 'solve' }] });
    }
  };
})();
