/* Matter Kitchen · RECIPE CODE vault engine: LITE / DEEP CODE, encrypted-until-done cards, FILE IT, tappable
   symbols, draggable math-tool pop-ups (shared with Toys and Batch Tests via the ƒ button), strict badge audit
   (VECTOR only on directional quantities), ?from= return links. Needs store.js, admin.js, math.js, icons.js. */
(function () {
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'F'];
  var SCALAR = /\b(energy|enthalpy|entropy|gibbs|temperature|heat|concentration|molarity|moles?|molar mass|mass|density|pressure|volume|ph|rate|half-life|charge|yield|count|number|speed)\b/i;
  var DIRECTIONAL = /\b(dipole|polarity|polar bond|direction|vector|force|field|momentum|velocity)\b/i;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function cards() { return window.MK_DECK_CARDS || []; }
  function byId(id) { var c = cards(); for (var i = 0; i < c.length; i++) if (c[i].id === id) return c[i]; return null; }
  function unlocked(card) { return MK.subDone(card.ch, 'f' + card.sub); }
  function mode() { return MK.scMode(); }
  function T(src, disp) { return window.MKMath ? MKMath.tex(src, disp) : esc(src); }

  /* ---------- badges + audit ---------- */
  function badges(card) {
    var b = [];
    if (card.kind === 'deprecated') b.push('DEPRECATED');
    if (card.dir === true) b.push('VECTOR');
    if (card.bonus) b.push('BONUS');
    if (card.stack) b.push('STACK LINK');
    if (card.deep && /\\frac\{d|\\int|\\partial|\\mathrm\{d\}/.test(card.deep)) b.push('CALCULUS · DEEP ONLY');
    return b;
  }
  function audit(list) {
    var problems = [];
    (list || cards()).forEach(function (c) {
      var text = [c.title, c.plain].join(' ');
      if (c.dir === true && !DIRECTIONAL.test(text)) problems.push(c.id + ': VECTOR badge on a card that names no direction (' + c.title + ')');
      if (c.dir === true && SCALAR.test(c.title) && !DIRECTIONAL.test(c.title)) problems.push(c.id + ': VECTOR badge on a scalar (' + c.title + ')');
      if (c.dir !== undefined && c.dir !== true && c.dir !== false) problems.push(c.id + ': dir must be true or false');
      if (/\\frac\{d|\\int|\\partial/.test((c.eq || '') + (c.lite || ''))) problems.push(c.id + ': calculus outside DEEP CODE extra');
      if (!c.id || !c.ch || !c.sub || !c.title) problems.push((c.id || '?') + ': missing id/ch/sub/title');
    });
    return problems;
  }

  /* ---------- math tools ---------- */
  function toolsFor(card) {
    if (card.tools) return card.tools.slice();
    var e = (card.eq || '') + ' ' + (card.deep || ''), t = [];
    if (/\\log|\\mathrm\{pH\}|pH/.test(e)) t.push('log');
    if (/\\ln|e\^\{|\\exp/.test(e)) t.push('exp');
    if (/n\s*=\s*\\frac|\\frac\{m\}\{M\}|ratio|:/.test(e)) t.push('ratio');
    if (/\\sqrt/.test(e)) t.push('sqrt');
    if (/\\sin|\\cos/.test(e)) t.push('trig');
    return t;
  }
  var TOOL_META = {
    log: { title: 'log and pH', tex: '\\mathrm{pH} = -\\log_{10}[\\ce{H+}]' },
    exp: { title: 'e and ln', tex: 'y = e^{x} \\quad\\Leftrightarrow\\quad x = \\ln y' },
    ratio: { title: 'Ratios and moles', tex: 'n = \\dfrac{m}{M}' },
    sqrt: { title: 'Square roots', tex: 'y = \\sqrt{x}' },
    pow10: { title: 'Powers of ten', tex: '6.022 \\times 10^{23}' },
    trig: { title: 'sin and cos', tex: '\\sin\\theta = \\tfrac{\\text{rise}}{\\text{length}}' }
  };
  var toolZ = 60;
  function openTool(name, anchor) {
    var meta = TOOL_META[name]; if (!meta) return null;
    var id = 'mk-tool-' + name, old = document.getElementById(id); if (old) { old.style.zIndex = ++toolZ; return old; }
    var w = document.createElement('div'); w.id = id; w.className = 'mk-tool'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', meta.title);
    w.innerHTML = '<div class="mk-tool-head" title="Drag to move"><strong>' + esc(meta.title) + '</strong><button class="mk-x" type="button" aria-label="Close">' + MKIcons.svg('close', 18) + '</button></div>' +
      '<div class="mk-tool-eq">' + T(meta.tex, true) + '</div><canvas width="300" height="150"></canvas>' +
      '<label class="mk-tool-row"><span>x</span><input type="range" min="0" max="1000" value="500" aria-label="Slide the input"></label><div class="mk-tool-read" aria-live="polite"></div>';
    document.body.appendChild(w);
    var r = anchor && anchor.getBoundingClientRect ? anchor.getBoundingClientRect() : { left: 40, bottom: 120 };
    var bh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--banner-h')) || 0;
    w.style.left = Math.max(8, Math.min(window.innerWidth - 330, r.left)) + 'px';
    w.style.top = Math.max(8 + bh, Math.min(window.innerHeight - 290, r.bottom + 8)) + 'px';
    w.style.zIndex = ++toolZ;
    w.querySelector('.mk-x').onclick = function () { w.remove(); };
    drag(w, w.querySelector('.mk-tool-head'));
    var cv = w.querySelector('canvas'), sl = w.querySelector('input'), out = w.querySelector('.mk-tool-read');
    function draw() { DRAW[name](cv.getContext('2d'), cv.width, cv.height, sl.value / 1000, out); }
    sl.addEventListener('input', draw); draw();
    return w;
  }
  function drag(el, handle) {
    var sx, sy, ox, oy, on = false;
    handle.style.touchAction = 'none';
    handle.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; on = true; sx = e.clientX; sy = e.clientY; ox = el.offsetLeft; oy = el.offsetTop; handle.setPointerCapture(e.pointerId); el.style.zIndex = ++toolZ; });
    handle.addEventListener('pointermove', function (e) { if (!on) return; el.style.left = Math.max(0, Math.min(window.innerWidth - 60, ox + e.clientX - sx)) + 'px'; el.style.top = Math.max(0, Math.min(window.innerHeight - 40, oy + e.clientY - sy)) + 'px'; });
    ['pointerup', 'pointercancel'].forEach(function (ev) { handle.addEventListener(ev, function () { on = false; }); });
  }
  function axes(g, W, H) { g.clearRect(0, 0, W, H); g.strokeStyle = 'rgba(43,52,64,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(24, H - 20); g.lineTo(W - 8, H - 20); g.moveTo(24, 8); g.lineTo(24, H - 20); g.stroke(); }
  function curve(g, W, H, f, x0, x1, y0, y1, col) {
    g.strokeStyle = col || '#b8652e'; g.lineWidth = 2.5; g.beginPath();
    for (var i = 0; i <= 120; i++) { var x = x0 + (x1 - x0) * i / 120, y = f(x), px = 24 + (W - 32) * i / 120, py = (H - 20) - (H - 28) * (y - y0) / (y1 - y0); if (i) g.lineTo(px, py); else g.moveTo(px, py); }
    g.stroke();
  }
  function dot(g, W, H, x, y, x0, x1, y0, y1) { var px = 24 + (W - 32) * (x - x0) / (x1 - x0), py = (H - 20) - (H - 28) * (y - y0) / (y1 - y0); g.fillStyle = '#1f5fd1'; g.beginPath(); g.arc(px, py, 6, 0, 7); g.fill(); }
  function fmt(v) { return Math.abs(v) >= 1e4 || (Math.abs(v) < 1e-3 && v !== 0) ? v.toExponential(2).replace('e', ' × 10^') : (+v.toPrecision(4)).toString(); }
  var DRAW = {
    log: function (g, W, H, t, out) { axes(g, W, H); var p = 14 * t, h = Math.pow(10, -p); curve(g, W, H, function (x) { return x; }, 0, 14, 0, 14); dot(g, W, H, p, p, 0, 14, 0, 14); out.innerHTML = '[H⁺] = ' + fmt(h) + ' mol/L → pH = ' + p.toFixed(1) + ' · each step of 1 is ten times the acid'; },
    exp: function (g, W, H, t, out) { axes(g, W, H); var x = -2 + 4 * t; curve(g, W, H, Math.exp, -2, 2, 0, 7.5); curve(g, W, H, function (v) { return v > 0 ? Math.log(v) + 2 : -9; }, -2, 2, 0, 7.5, '#1f5fd1'); dot(g, W, H, x, Math.exp(x), -2, 2, 0, 7.5); out.innerHTML = 'e^' + x.toFixed(2) + ' = ' + fmt(Math.exp(x)) + ' · ln(' + fmt(Math.exp(x)) + ') = ' + x.toFixed(2); },
    ratio: function (g, W, H, t, out) { g.clearRect(0, 0, W, H); var m = Math.round(1 + 99 * t), M = 18.02, n = m / M; g.fillStyle = '#c9a227'; g.fillRect(20, 30, (W - 40) * m / 100, 34); g.fillStyle = '#1f5fd1'; g.fillRect(20, 90, (W - 40) * n / 5.6, 34); g.fillStyle = '#2b3440'; g.font = '13px system-ui'; g.fillText('mass m', 22, 24); g.fillText('moles n', 22, 84); out.innerHTML = 'm = ' + m + ' g of water, M = 18.02 g/mol → n = ' + n.toFixed(2) + ' mol · double the mass, double the moles'; },
    pow10: function (g, W, H, t, out) { g.clearRect(0, 0, W, H); var e = Math.round(30 * t) - 3, m = 6.022; g.fillStyle = '#2b3440'; g.font = '13px system-ui'; for (var k = 0; k <= 9; k++) { var on = k <= Math.max(0, Math.min(9, Math.round(9 * t))); g.fillStyle = on ? '#c9a227' : 'rgba(43,52,64,.15)'; g.fillRect(14 + k * 29, 40, 25, 60); } g.fillStyle = '#2b3440'; g.fillText('each block = ten times the last', 14, 125); out.innerHTML = m + ' × 10^' + e + (e >= 0 ? ' has ' + (e + 1) + ' digits before the decimal point' : ' means the decimal point moves ' + (-e) + ' places left') + ' · add exponents to multiply, subtract to divide'; },
    sqrt: function (g, W, H, t, out) { axes(g, W, H); var x = 100 * t; curve(g, W, H, Math.sqrt, 0, 100, 0, 10); dot(g, W, H, x, Math.sqrt(x), 0, 100, 0, 10); out.innerHTML = '√' + x.toFixed(0) + ' = ' + Math.sqrt(x).toFixed(2) + ' · four times bigger in, twice as big out'; },
    trig: function (g, W, H, t, out) { g.clearRect(0, 0, W, H); var a = t * Math.PI / 2, cx = 70, cy = H - 20, R = 110; g.strokeStyle = 'rgba(43,52,64,.35)'; g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2, 0); g.stroke(); g.strokeStyle = '#b8652e'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + R * Math.cos(a), cy - R * Math.sin(a)); g.stroke(); g.strokeStyle = '#1f5fd1'; g.beginPath(); g.moveTo(cx + R * Math.cos(a), cy); g.lineTo(cx + R * Math.cos(a), cy - R * Math.sin(a)); g.stroke(); g.lineWidth = 1; out.innerHTML = 'θ = ' + (a * 180 / Math.PI).toFixed(0) + '° · sin θ = rise ÷ length = ' + Math.sin(a).toFixed(2) + ' · cos θ = ' + Math.cos(a).toFixed(2); }
  };
  // ƒ button for Toys and Batch Tests: MKDeck.fnButton(container, ['ratio','log'])
  function fnButton(container, list) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'mk-fn'; b.innerHTML = '<span aria-hidden="true">ƒ</span>'; b.setAttribute('aria-label', 'Math tools');
    b.onclick = function () {
      var m = document.getElementById('mk-fn-menu'); if (m) { m.remove(); return; }
      m = document.createElement('div'); m.id = 'mk-fn-menu'; m.className = 'mk-fn-menu';
      m.innerHTML = list.map(function (n) { return '<button type="button" class="mk-btn mk-btn-sm" data-t="' + n + '">' + esc(TOOL_META[n] ? TOOL_META[n].title : n) + '</button>'; }).join('');
      document.body.appendChild(m); var r = b.getBoundingClientRect(); m.style.left = Math.max(8, Math.min(window.innerWidth - 220, r.left)) + 'px'; m.style.top = (r.bottom + window.scrollY + 6) + 'px';
      m.querySelectorAll('[data-t]').forEach(function (x) { x.onclick = function () { openTool(x.getAttribute('data-t'), b); m.remove(); }; });
    };
    if (container) container.appendChild(b);
    return b;
  }

  /* ---------- card rendering ---------- */
  function scramble(s) { var g = '▓▒░█▚▞'; return String(s).replace(/\S/g, function () { return g[Math.floor(Math.random() * g.length)]; }); }
  function cardHTML(card, opts) {
    opts = opts || {}; var m = opts.mode || mode(), open = opts.forceOpen || unlocked(card), code = ROMAN[card.ch] + '.' + card.sub;
    if (!open) return '<article class="mk-rc mk-rc-locked" data-id="' + esc(card.id) + '"><div class="mk-rc-head"><span class="mk-rc-code">' + code + '</span>' + MKIcons.svg('lock', 18) + '</div>' +
      '<h3 class="mk-rc-title" aria-label="Encrypted card">' + scramble(card.title) + '</h3><p class="mk-rc-seal">ENCRYPTED · finish ' + code + ' to decrypt</p></article>';
    var b = badges(card), tools = toolsFor(card);
    var eqSrc = m === 'deep' ? card.eq : (card.lite || (card.same ? card.eq : ''));
    var h = '<article class="mk-rc' + (card.kind === 'deprecated' ? ' mk-rc-dep' : '') + '" data-id="' + esc(card.id) + '">' +
      '<div class="mk-rc-head"><span class="mk-rc-code">' + code + '</span>' + b.map(function (x) { return '<span class="mk-badge mk-badge-' + x.split(' ')[0].toLowerCase() + '">' + esc(x) + '</span>'; }).join('') + '</div>' +
      '<h3 class="mk-rc-title">' + esc(card.title) + '</h3><p class="mk-rc-plain">' + esc(card.plain) + '</p>';
    if (eqSrc) h += '<div class="mk-rc-eq">' + T(eqSrc, true) + '</div>';
    if (card.same) h += '<p class="mk-small mk-rc-same">Same in LITE and DEEP CODE</p>';
    if (card.sym && card.sym.length && (m === 'deep' || card.same || card.lite)) {
      h += '<div class="mk-symrow" role="list" aria-label="Tap a symbol">' + card.sym.map(function (s, i) { return '<button type="button" class="mk-sym" role="listitem" data-sym="' + i + '" aria-label="' + esc(s[1]) + '">' + T(s[0]) + '</button>'; }).join('') + '</div><p class="mk-sym-out mk-small" aria-live="polite"></p>';
      if (m === 'deep') h += '<details class="mk-symkey" open><summary>SYMBOL KEY</summary><table class="mk-table"><tbody>' + card.sym.map(function (s) { return '<tr><td>' + T(s[0]) + '</td><td>' + esc(s[1]) + '</td><td>' + esc(s[2] || '—') + '</td></tr>'; }).join('') + '</tbody></table></details>';
    }
    if (m === 'deep' && card.deep) h += '<div class="mk-rc-deep"><span class="mk-small">DEEP CODE</span>' + T(card.deep, true) + '</div>';
    if (m === 'deep' && card.deepNote) h += '<p class="mk-rc-deepnote">' + card.deepNote + '</p>';
    if (card.example) h += '<p class="mk-rc-ex"><b>WORKED EXAMPLE</b> ' + card.example + '</p>';
    var meta = [];
    if (card.who) meta.push('<b>WHO</b> ' + esc(card.who) + (card.when ? ' · ' + esc(card.when) : ''));
    if (card.limits) meta.push('<b>WHERE IT BREAKS</b> ' + esc(card.limits));
    if (card.stack) meta.push('<b>STACK LINK</b> ' + esc(card.stack));
    if (card.bonus) meta.push('<b>BONUS:</b> ' + esc(card.bonus));
    if (meta.length) h += '<ul class="mk-rc-meta">' + meta.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
    if (tools.length) h += '<div class="mk-rc-tools">' + tools.map(function (t) { return '<button type="button" class="mk-btn mk-btn-sm mk-tool-btn" data-tool="' + t + '">' + MKIcons.svg('fx', 16) + esc(TOOL_META[t].title) + '</button>'; }).join('') + '</div>';
    return h + '</article>';
  }
  function wire(root) {
    root.querySelectorAll('.mk-rc').forEach(function (el) {
      var card = byId(el.getAttribute('data-id')); if (!card) return;
      el.querySelectorAll('.mk-sym').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); var s = card.sym[+b.getAttribute('data-sym')], o = el.querySelector('.mk-sym-out'); el.querySelectorAll('.mk-sym').forEach(function (x) { x.classList.toggle('on', x === b); }); o.innerHTML = T(s[0]) + ' — ' + esc(s[1]) + (s[2] ? ' · unit: ' + esc(s[2]) : ''); }; });
      el.querySelectorAll('.mk-tool-btn').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); openTool(b.getAttribute('data-tool'), b); }; });
    });
  }
  function toggle(host, onChange) {
    var w = document.createElement('div'); w.className = 'mk-seg'; w.setAttribute('role', 'group'); w.setAttribute('aria-label', 'Code depth');
    w.innerHTML = '<button type="button" data-m="lite">LITE</button><button type="button" data-m="deep">DEEP CODE</button>';
    function paint() { var m = mode(); w.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-m') === m)); }); }
    w.querySelectorAll('button').forEach(function (b) { b.onclick = function () { MK.setScMode(b.getAttribute('data-m')); }; });
    window.addEventListener('mk:scmode', function () { paint(); if (onChange) onChange(); });
    paint(); if (host) host.appendChild(w); return w;
  }
  function list(host, filter, opts) {
    var cs = cards().filter(filter || function () { return true; });
    host.innerHTML = cs.length ? cs.map(function (c) { return cardHTML(c, opts); }).join('') : '<p class="mk-empty">No cards filed here yet.</p>';
    wire(host); return cs.length;
  }

  /* ---------- open one card (modal; X, Esc, backdrop or Back closes and returns) ---------- */
  function openCard(id, opts) {
    var card = byId(id); if (!card) return null; opts = opts || {};
    var old = document.getElementById('mk-cardmodal'); if (old) old.remove();
    var d = document.createElement('div'); d.id = 'mk-cardmodal'; d.className = 'mk-modal'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div class="mk-modal-card mk-card-pop"><div class="mk-modal-head"><h2>RECIPE CODE</h2><button class="mk-x" type="button" aria-label="Close">' + MKIcons.svg('close', 20) + '</button></div><div class="mk-modal-body">' + cardHTML(card, opts) + '</div><div class="mk-more" aria-hidden="true">more below ▾</div></div>';
    document.body.appendChild(d); wire(d); if (window.MKMath) MKMath.render(d);
    var body = d.querySelector('.mk-modal-body'), more = d.querySelector('.mk-more');
    function hint() { more.hidden = body.scrollHeight - body.scrollTop - body.clientHeight < 8; }
    body.addEventListener('scroll', hint); setTimeout(hint, 30);
    var pushed = false; if (!opts.noHistory) { history.pushState({ mkCard: id }, '', '#card=' + encodeURIComponent(id)); pushed = true; }
    function close(fromPop) { window.removeEventListener('popstate', pop); document.removeEventListener('keydown', key); d.remove(); if (pushed && !fromPop) history.back(); if (opts.onClose) opts.onClose(); }
    function pop() { close(true); }
    function key(e) { if (e.key === 'Escape') close(); }
    window.addEventListener('popstate', pop); document.addEventListener('keydown', key);
    d.querySelector('.mk-x').onclick = function () { close(); };
    d.addEventListener('click', function (e) { if (e.target === d) close(); });
    return d;
  }

  /* ---------- FILE IT: cards decrypt live when a lesson is done ---------- */
  function fileIt(ids, opts) {
    opts = opts || {}; var cs = ids.map(byId).filter(Boolean); if (!cs.length) return null;
    var d = document.createElement('div'); d.className = 'mk-modal mk-fileit'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    var line = opts.line || (cs[0].filed || 'Decrypted. File it before you lose it.');
    d.innerHTML = '<div class="mk-modal-card"><div class="mk-holo"><img src="' + MKAdmin.root() + 'assets/art/cast/cass.jpg" alt="Cass, as a hologram"><p><b>CASS</b> ' + esc(line) + '</p></div>' +
      '<div class="mk-fileit-cards">' + cs.map(function (c) { return '<div class="mk-fileit-card"><span class="mk-rc-code">' + ROMAN[c.ch] + '.' + c.sub + '</span><b data-final="' + esc(c.title) + '">' + scramble(c.title) + '</b></div>'; }).join('') + '</div>' +
      '<button class="mk-btn mk-btn-hot" type="button" data-file>FILE IT</button></div>';
    document.body.appendChild(d);
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    d.querySelectorAll('[data-final]').forEach(function (b) { var fin = b.getAttribute('data-final'), k = 0, n = reduce ? 1 : 12; var t = setInterval(function () { k++; b.textContent = k >= n ? fin : fin.slice(0, Math.floor(fin.length * k / n)) + scramble(fin.slice(Math.floor(fin.length * k / n))); if (k >= n) clearInterval(t); }, 50); });
    d.querySelector('[data-file]').onclick = function () { d.classList.add('mk-filing'); setTimeout(function () { d.remove(); if (opts.onDone) opts.onDone(); }, reduce ? 0 : 650); };
    return d;
  }

  /* ---------- vault page ---------- */
  function mountVault(root) {
    var head = root.querySelector('.mk-vault-tools'), grid = root.querySelector('.mk-vault-grid'), tabs = root.querySelector('.mk-vault-tabs');
    var chs = MKCh.list.filter(function (c) { return c.n <= 9; }), cur = +(new URL(location.href).searchParams.get('ch') || 1);
    tabs.innerHTML = chs.map(function (c) { var n = cards().filter(function (k) { return k.ch === c.n; }).length; return '<button type="button" role="tab" data-ch="' + c.n + '" aria-selected="' + (c.n === cur) + '"' + (n ? '' : ' class="mk-dim"') + '>' + c.roman + '</button>'; }).join('');
    function paint() { var n = list(grid, function (k) { return k.ch === cur; }); root.querySelector('.mk-vault-count').textContent = n ? n + ' card' + (n > 1 ? 's' : '') + ' · Chapter ' + ROMAN[cur] : 'Chapter ' + ROMAN[cur] + ' · no cards yet'; if (window.MKMath) MKMath.render(grid); }
    tabs.querySelectorAll('[data-ch]').forEach(function (b) { b.onclick = function () { cur = +b.getAttribute('data-ch'); tabs.querySelectorAll('[data-ch]').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); }); paint(); }; });
    toggle(head, paint); paint();
    var m = /#card=([^&]+)/.exec(location.hash); if (m) openCard(decodeURIComponent(m[1]), { noHistory: true });
  }

  var probs = audit();
  if (probs.length) console.error('RECIPE CODE badge audit failed:\n' + probs.join('\n'));
  window.MKDeck = { cards: cards, byId: byId, unlocked: unlocked, badges: badges, audit: audit, toolsFor: toolsFor, openTool: openTool, fnButton: fnButton,
    cardHTML: cardHTML, wire: wire, list: list, toggle: toggle, openCard: openCard, fileIt: fileIt, mountVault: mountVault, TOOLS: Object.keys(TOOL_META) };
})();
