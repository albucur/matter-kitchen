/* Matter Kitchen · SHOW ANSWERS + PLUG THEM IN (Professor and Demo modes only).
   Toys and Batch Tests register mission specs on window.MK_QZ:
     MK_QZ.push({ id:'sealed-scale', tab:'toy'|'field', title:'SEALED SCALE',
       active: function(){ return 'm1'; },                       // current mission id (optional)
       missions: [{ id:'m1', label:'M1 · ...', steps:['text', ...],
                    set: [{ sel:'#mass', value:'162' }, ...],   // inputs to fill (fires input + change)
                    hook: 'MK_TOY_SEALED_SCALE', call:'solve' }] // or a test-hook method: window[hook][call](missionId)
     });
   The ribbon button follows the active tab (location.hash) and the active mission. */
(function () {
  window.MK_QZ = window.MK_QZ || [];
  function on() { return !!(window.MKAdmin && MKAdmin.readOnly()); }
  function activeTab() { var h = (location.hash || '#story').slice(1); return h.split('/')[0]; }
  function specsForTab() { var t = activeTab(); return window.MK_QZ.filter(function (q) { return (q.tab || 'toy') === t; }); }
  function currentMission(spec) {
    var id = spec.active ? spec.active() : null, ms = spec.missions || [];
    for (var i = 0; i < ms.length; i++) if (ms[i].id === id) return ms[i];
    return ms[0] || null;
  }
  function plug(m) {
    (m.set || []).forEach(function (s) {
      var el = document.querySelector(s.sel); if (!el) return;
      if (el.type === 'checkbox' || el.type === 'radio') el.checked = !!s.value; else el.value = s.value;
      el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    if (m.hook && window[m.hook] && typeof window[m.hook][m.call || 'solve'] === 'function') window[m.hook][m.call || 'solve'](m.id);
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function open() {
    var specs = specsForTab(), old = document.getElementById('mk-answers'); if (old) old.remove();
    var d = document.createElement('div'); d.id = 'mk-answers'; d.className = 'mk-modal'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    var body = specs.length ? specs.map(function (sp, si) {
      var m = currentMission(sp);
      return '<section class="mk-ans-sec"><h3>' + esc(sp.title || sp.id) + (m ? ' · ' + esc(m.label || m.id) : '') + '</h3>' +
        (m ? '<ol>' + (m.steps || []).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
          '<button class="mk-btn mk-btn-hot" type="button" data-plug="' + si + '">PLUG THEM IN</button>' : '<p>No orders registered.</p>') + '</section>';
    }).join('') : '<p class="mk-small">No Bench Run or Batch Test on this tab.</p>';
    d.innerHTML = '<div class="mk-modal-card"><div class="mk-modal-head"><h2>SHOW ANSWERS</h2><button class="mk-x" type="button" aria-label="Close">' + (window.MKIcons ? MKIcons.svg('close', 20) : 'X') + '</button></div><div class="mk-modal-body">' + body + '</div></div>';
    document.body.appendChild(d);
    function close() { d.remove(); }
    d.querySelector('.mk-x').onclick = close;
    d.addEventListener('click', function (e) { if (e.target === d) close(); });
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', k); } });
    d.querySelectorAll('[data-plug]').forEach(function (b) { b.onclick = function () { var sp = specs[+b.getAttribute('data-plug')]; var m = currentMission(sp); if (m) plug(m); close(); }; });
    if (window.MKMath) MKMath.render(d);
  }
  function mount() {
    if (!on()) return;
    var host = document.querySelector('.mk-ribbon') || document.querySelector('.mk-tabs');
    var b = document.createElement('button'); b.type = 'button'; b.className = 'mk-btn mk-btn-sm mk-show-answers'; b.textContent = 'SHOW ANSWERS';
    b.onclick = open;
    function vis() { b.hidden = specsForTab().length === 0; }
    if (host) host.appendChild(b); else { b.classList.add('mk-float-answers'); document.body.appendChild(b); }
    window.addEventListener('hashchange', vis); window.addEventListener('mk:qz', vis); vis();
  }
  window.MKAnswers = { open: open, plug: plug, current: function () { return specsForTab().map(currentMission); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
