/* Matter Kitchen · Professor Mode and Demo Mode, banner offset and return links.
   Passcodes exist ONLY as SHA-256 hex hashes (compared in the browser with crypto.subtle). They are written into
   this file by tools/set_passcodes.sh from the environment values MK_ADMIN_PASSWORD and MK_DEMO_PASSCODE.
   An empty hash means that mode cannot be unlocked on this build. Never put a plaintext passcode anywhere. */
(function () {
  var HASH = {
    prof: '04efaf080f5a3e74e1c29d1ca6a48569382cbbcd324e8d59d2b83ef21c039f00' /*MK_HASH_PROF*/,
    demo: '04efaf080f5a3e74e1c29d1ca6a48569382cbbcd324e8d59d2b83ef21c039f00' /*MK_HASH_DEMO*/
  };
  var SHOW_DEMO_BUTTON = true;   // one constant hides the hub DEMO MODE button
  var MODE_KEY = 'mk.mode', LOCK_KEY = 'mk.lock', RET_PREFIX = 'mk.ret.';
  var ss = window.sessionStorage;

  function root() { return document.documentElement.getAttribute('data-root') || ''; }
  function mode() { try { var m = ss.getItem(MODE_KEY); return m === 'prof' || m === 'demo' ? m : ''; } catch (e) { return ''; } }
  function setMode(m) { try { if (m) ss.setItem(MODE_KEY, m); else ss.removeItem(MODE_KEY); } catch (e) {} paintBanner(); fire(); }
  function isProf() { return mode() === 'prof'; }
  function isDemo() { return mode() === 'demo'; }
  function readOnly() { return !!mode(); }
  function unlockAll() { return !!mode(); }
  function fire() { try { window.dispatchEvent(new CustomEvent('mk:mode', { detail: mode() })); } catch (e) {} }

  function sha256hex(text) {
    if (!(window.crypto && crypto.subtle)) return Promise.reject(new Error('This browser cannot check passcodes here (needs https or localhost).'));
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text))).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
    });
  }
  function lockState() { try { return JSON.parse(ss.getItem(LOCK_KEY)) || { n: 0, until: 0 }; } catch (e) { return { n: 0, until: 0 }; } }
  function setLock(s) { try { ss.setItem(LOCK_KEY, JSON.stringify(s)); } catch (e) {} }
  // Resolves true/false; rejects with a message when locked out or not configured.
  function tryPass(kind, text) {
    var L = lockState(), now = Date.now();
    if (L.until > now) return Promise.reject(new Error('Locked. Try again in ' + Math.ceil((L.until - now) / 1000) + ' s.'));
    if (!HASH[kind]) return Promise.reject(new Error('No passcode is set for this mode on this build yet.'));
    return sha256hex(text).then(function (h) {
      if (h === HASH[kind]) { setLock({ n: 0, until: 0 }); setMode(kind); return true; }
      L.n++; L.until = Date.now() + Math.min(30, Math.pow(2, L.n)) * 1000; setLock(L); // 2 / 4 / 8 / 16 / 30 s
      return false;
    });
  }

  /* ---------- passcode dialog ---------- */
  function dialog(kind) {
    var old = document.getElementById('mk-pass'); if (old) old.remove();
    var d = document.createElement('div');
    d.id = 'mk-pass'; d.className = 'mk-modal'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div class="mk-modal-card mk-pass-card"><div class="mk-modal-head"><h2>' + (kind === 'prof' ? 'PROFESSOR MODE' : 'DEMO MODE') + '</h2>' +
      '<button class="mk-x" type="button" aria-label="Close">' + ico('close') + '</button></div>' +
      '<p class="mk-small">Read-only review: everything opens, nothing is saved.</p>' +
      '<form><label class="mk-sr" for="mk-pass-in">Passcode</label><input id="mk-pass-in" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Passcode">' +
      '<button class="mk-btn mk-btn-hot" type="submit">UNLOCK</button></form><p class="mk-pass-msg" aria-live="polite"></p></div>';
    document.body.appendChild(d);
    var input = d.querySelector('input'), msg = d.querySelector('.mk-pass-msg');
    function close() { d.remove(); }
    d.querySelector('.mk-x').onclick = close;
    d.addEventListener('click', function (e) { if (e.target === d) close(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    d.querySelector('form').onsubmit = function (e) {
      e.preventDefault(); var v = input.value; input.value = '';
      tryPass(kind, v).then(function (ok) {
        if (ok) { close(); location.reload(); }
        else msg.textContent = 'Wrong passcode. Wait ' + Math.ceil((lockState().until - Date.now()) / 1000) + ' s before the next try.';
      }, function (err) { msg.textContent = err.message; });
    };
    setTimeout(function () { input.focus(); }, 30);
    return d;
  }
  function ico(n) { return window.MKIcons ? MKIcons.svg(n, 20) : ''; }

  /* ---------- banner + --banner-h ---------- */
  var banner = null, ro = null;
  function paintBanner() {
    if (!document.body) return;
    if (!banner) {
      banner = document.createElement('div'); banner.className = 'mk-banner'; banner.hidden = true; banner.setAttribute('role', 'status');
      document.body.insertBefore(banner, document.body.firstChild);
      if (window.ResizeObserver) { ro = new ResizeObserver(setBannerH); ro.observe(banner); }
    }
    var m = mode();
    if (!m) { banner.hidden = true; document.documentElement.classList.remove('mk-mode-prof', 'mk-mode-demo'); setBannerH(); return; }
    document.documentElement.classList.toggle('mk-mode-prof', m === 'prof');
    document.documentElement.classList.toggle('mk-mode-demo', m === 'demo');
    banner.innerHTML = '<strong>' + (m === 'prof' ? 'PROFESSOR MODE' : 'DEMO MODE') + '</strong><span>Read-only · everything open · progress is not saved</span>' +
      (m === 'prof' ? '<a class="mk-btn mk-btn-sm" href="' + root() + 'admin/index.html">CONSOLE</a>' : '') +
      '<button class="mk-btn mk-btn-sm" type="button" data-exit>EXIT</button>';
    banner.querySelector('[data-exit]').onclick = function () { setMode(''); location.reload(); };
    banner.hidden = false; setBannerH();
  }
  function setBannerH() {
    var h = banner && !banner.hidden ? Math.ceil(banner.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty('--banner-h', h + 'px');
  }

  /* ---------- long-press build label (3 s) ---------- */
  function bindBuildLabel(el) {
    var t = null;
    function start(e) { if (e.button > 0) return; el.classList.add('mk-pressing'); t = setTimeout(function () { el.classList.remove('mk-pressing'); if (isProf()) { setMode(''); location.reload(); } else dialog('prof'); }, 3000); }
    function stop() { el.classList.remove('mk-pressing'); clearTimeout(t); }
    el.addEventListener('pointerdown', start); ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { el.addEventListener(ev, stop); });
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }

  /* ---------- magic link ?demo=<passcode> ---------- */
  function magicLink() {
    var u = new URL(location.href), code = u.searchParams.get('demo');
    if (code === null) return Promise.resolve(false);
    u.searchParams.delete('demo');
    history.replaceState(history.state, '', u.pathname + (u.search ? u.search : '') + u.hash); // strip it at once
    return tryPass('demo', code).then(function (ok) { if (ok) location.reload(); return ok; }, function () { return false; });
  }

  /* ---------- return links ---------- */
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'F'];
  function returnLink(fallback) {
    var from = new URL(location.href).searchParams.get('from') || '';
    var r = root(), m;
    if (from === 'toys') return { href: r + 'toys.html', label: 'All Bench Runs & Batch Tests', from: from };
    if (from === 'checkrides') return { href: r + 'checkrides.html', label: 'All Acid Tests', from: from };
    if (from === 'deck') return { href: r + 'deck/index.html', label: 'RECIPE CODE', from: from };
    if (from === 'archive') return { href: r + 'archive/index.html', label: 'STOREROOM', from: from };
    if (from === 'hub') return { href: r + 'index.html', label: 'THE KITCHEN', from: from };
    if ((m = /^ch(\d+)f(\d+)$/.exec(from))) return { href: r + 'chapters/ch' + m[1] + '/f' + m[2] + '/index.html' + retHash(from), label: 'Back to ' + ROMAN[+m[1]] + '.' + m[2], from: from };
    if ((m = /^ch(\d+)$/.exec(from))) return { href: r + 'chapters/ch' + m[1] + '/index.html', label: 'Back to Batch ' + ROMAN[+m[1]], from: from };
    if ((m = /^ch(\d+)ride$/.exec(from))) return { href: r + 'chapters/ch' + m[1] + '/ride.html', label: 'Back to CASS ASKS', from: from };
    return fallback || { href: r + 'index.html', label: 'THE KITCHEN', from: '' };
  }
  function retHash(key) { var s = getReturn(key); return s && s.tab ? '#' + s.tab : ''; }
  // Lessons save {tab, stage, y} before leaving; the target page restores it on arrival.
  function saveReturn(key, state) { try { ss.setItem(RET_PREFIX + key, JSON.stringify(state || {})); } catch (e) {} }
  function getReturn(key) { try { return JSON.parse(ss.getItem(RET_PREFIX + key)); } catch (e) { return null; } }
  function takeReturn(key) { var s = getReturn(key); try { ss.removeItem(RET_PREFIX + key); } catch (e) {} return s; }
  function withFrom(href, from) { if (!from) return href; var i = href.indexOf('#'), h = i >= 0 ? href.slice(i) : '', b = i >= 0 ? href.slice(0, i) : href; return b + (b.indexOf('?') >= 0 ? '&' : '?') + 'from=' + encodeURIComponent(from) + h; }
  // Fill every [data-return] link with the right target and label.
  function mountReturns(fallback) {
    var rl = returnLink(fallback);
    document.querySelectorAll('[data-return]').forEach(function (a) {
      a.setAttribute('href', rl.href); var l = a.querySelector('.mk-ret-label') || a; if (l === a) a.innerHTML = ico('back') + '<span class="mk-ret-label"></span>', l = a.querySelector('.mk-ret-label'); l.textContent = rl.label;
    });
    return rl;
  }

  function init() {
    paintBanner();
    document.querySelectorAll('.mk-build').forEach(function (el) { el.textContent = 'build ' + (window.MK_BUILD || 'v1.7'); bindBuildLabel(el); });
    document.querySelectorAll('[data-demo-btn]').forEach(function (b) {
      if (!SHOW_DEMO_BUTTON) { b.hidden = true; return; }
      b.addEventListener('click', function () { if (isDemo()) { setMode(''); location.reload(); } else dialog('demo'); });
      if (isDemo()) b.textContent = 'EXIT DEMO';
    });
    magicLink();
  }
  window.MKAdmin = {
    mode: mode, isProf: isProf, isDemo: isDemo, readOnly: readOnly, unlockAll: unlockAll, root: root,
    returnLink: returnLink, mountReturns: mountReturns, withFrom: withFrom, saveReturn: saveReturn, getReturn: getReturn, takeReturn: takeReturn,
    openDialog: dialog, setMode: setMode, sha256hex: sha256hex, configured: function (k) { return !!HASH[k]; }, SHOW_DEMO_BUTTON: SHOW_DEMO_BUTTON
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
