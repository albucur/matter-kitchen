/* Matter Kitchen · shared shell pieces: the one pop-up standard, the back trail, the filed-note toast, sound.
   MKUI.modal({title, html, narrow}) -> {el, body, close}. MK.backTrail keeps in-page and cross-page steps. */
(function () {
  var stack = [];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function modal(o) {
    var opener = document.activeElement;
    var veil = document.createElement('div'); veil.className = 'mk-veil';
    var id = 'mk-pop-t' + (stack.length + 1);
    veil.innerHTML = '<div class="mk-pop' + (o.narrow ? ' narrow' : '') + '" role="dialog" aria-modal="true" aria-labelledby="' + id + '"><div class="mk-pop-head"><h2 id="' + id + '">' + esc(o.title) +
      '</h2><button type="button" class="mk-key" data-close>✕ CLOSE</button></div><div class="mk-pop-body">' + (o.html || '') + '</div></div>';
    document.body.appendChild(veil);
    var api = { el: veil, body: veil.querySelector('.mk-pop-body'), close: close };
    function close() {
      var i = stack.indexOf(api); if (i < 0) return;
      stack.splice(i, 1); veil.remove();
      if (o.onClose) o.onClose();
      if (opener && opener.isConnected && opener.focus) opener.focus();
    }
    veil.querySelector('[data-close]').onclick = close;
    veil.addEventListener('click', function (e) { if (e.target === veil) close(); });
    stack.push(api);
    if (window.MKMath && window.renderMathInElement) MKMath.render(api.body);
    veil.querySelector('[data-close]').focus();
    return api;
  }
  document.addEventListener('keydown', function (e) {
    var top = stack[stack.length - 1]; if (!top) return;
    if (e.key === 'Escape') { e.preventDefault(); top.close(); return; }
    if (e.key !== 'Tab') return;
    var f = Array.prototype.filter.call(top.el.querySelectorAll('button, a[href], input, select, textarea'), function (x) { return !x.disabled && x.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  var TRAIL = 'mk.trail';
  function read() { try { return JSON.parse(sessionStorage.getItem(TRAIL)) || []; } catch (e) { return []; } }
  function write(a) { try { sessionStorage.setItem(TRAIL, JSON.stringify(a.slice(-40))); } catch (e) {} }
  var backTrail = {
    push: function (step) { var a = read(); a.push(step); write(a); },
    pop: function () { var a = read(), s = a.pop(); write(a); return s || null; },
    size: function () { return read().length; },
    clear: function () { write([]); }
  };

  var toastTimer = null;
  function toast(msg) {
    var host = document.querySelector('.mk-frame') || document.body;
    var t = host.querySelector('.mk-toast');
    if (!t) { t = document.createElement('div'); t.className = 'mk-toast'; t.setAttribute('role', 'status'); host.appendChild(t); }
    t.textContent = msg; clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.remove(); }, 3500);
  }

  var ac = null;
  var sound = {
    on: function () { return !!(window.MK && MK.ui && MK.ui().sound !== 0); },
    set: function (v) { MK.setUI('sound', v ? 1 : 0); },
    tick: function () {
      if (!sound.on()) return;
      try {
        var C = window.AudioContext || window.webkitAudioContext; if (!C) return;
        ac = ac || new C(); if (ac.state === 'suspended') ac.resume();
        var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
        o.frequency.value = 660; g.gain.setValueAtTime(.025, t); g.gain.exponentialRampToValueAtTime(.0001, t + .07);
        o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + .08);
      } catch (e) {}
    }
  };
  window.MKUI = { modal: modal, toast: toast, sound: sound, esc: esc, open: function () { return stack.length; } };
  window.MK = window.MK || {};
  MK.backTrail = backTrail;
})();
