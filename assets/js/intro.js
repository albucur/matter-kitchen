/* Matter Kitchen · intro gate. v1 has no teaser video yet (it arrives in the final milestone), so the gate plays a
   short coded title sequence. Plays on a fresh load, refresh or outside arrival only, never on in-game Back,
   history navigation or a bfcache restore. ?intro=on forces it, ?intro=off skips it; Professor and Demo skip it.
   Seen-state lives in mk.ui.v1. Video and audio are never routed through the Service Worker. */
(function () {
  var LINES = [
    'SYNTHESIZER STATUS: ONLINE.',
    'LOCATION: SALTMARSH LANDING.',
    'INGREDIENTS: ROCK, AIR, SEAWATER, SUNLIGHT, FIRE.',
    'MOOD: OPTIMISTIC.'
  ];
  function freshArrival() {
    var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    var type = nav ? nav.type : 'navigate';
    if (type === 'back_forward') return false;
    if (type === 'reload') return true;
    try { if (document.referrer && new URL(document.referrer).origin === location.origin) return false; } catch (e) {}
    return true;
  }
  function shouldPlay() {
    var q = new URL(location.href).searchParams.get('intro');
    if (q === 'off') return false;
    if (window.MKAdmin && MKAdmin.readOnly()) return false;
    if (q === 'on') return true;
    if (new URL(location.href).searchParams.has('demo')) return false;
    return freshArrival() && !(window.MK && MK.ui().introSeen);
  }
  function open() {
    var old = document.getElementById('mk-intro'); if (old) old.remove();
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var d = document.createElement('div'); d.id = 'mk-intro'; d.className = 'mk-intro' + (reduce ? ' mk-still' : ''); d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'First Light');
    d.innerHTML = '<div class="mk-intro-glow" aria-hidden="true"></div><div class="mk-intro-inner"><p class="mk-intro-kicker">A STRANDED-COLONY CHEMISTRY GAME</p><h1 class="mk-intro-title">MATTER KITCHEN</h1>' +
      '<div class="mk-intro-console" aria-live="polite"></div><div class="mk-row mk-intro-btns"><button class="mk-btn mk-btn-hot" type="button" data-skip>ENTER THE KITCHEN</button></div></div>';
    document.body.appendChild(d);
    var con = d.querySelector('.mk-intro-console'), i = 0, timer = null;
    function close() { clearTimeout(timer); d.remove(); if (window.MK) MK.setUI('introSeen', 1); document.removeEventListener('keydown', key); }
    function key(e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); close(); } }
    function next() { if (i >= LINES.length) return; var p = document.createElement('p'); p.textContent = LINES[i++]; con.appendChild(p); timer = setTimeout(next, reduce ? 0 : 650); }
    next();
    d.querySelector('[data-skip]').onclick = close;
    document.addEventListener('keydown', key);
    setTimeout(function () { var b = d.querySelector('[data-skip]'); if (b) b.focus(); }, 50);
    return d;
  }
  function init() { if (shouldPlay()) open(); }
  window.addEventListener('pageshow', function (e) { if (e.persisted) { var d = document.getElementById('mk-intro'); if (d) d.remove(); } });
  window.MKIntro = { open: open, shouldPlay: shouldPlay };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
