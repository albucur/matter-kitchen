/* Matter Kitchen · Professor CONSOLE: decode a save code and show what Avram has done. Professor Mode only. */
(function () {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function when(t) { if (!t) return '—'; var d = new Date(t * 1000); return d.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }); }
  function table(save) {
    var rows = '';
    MKCh.list.forEach(function (c) {
      var ch = (save.chapters || {})[c.n] || {}, subs = ch.subs || {}, req = MK.REQ[c.n] || [];
      var done = req.filter(function (f) { return subs[f] && subs[f].done; }).length;
      var ride = ch.ride || {}, tiers = [1, 2, 3, 4].map(function (t) { var r = ride['t' + t]; return r ? (r.perfect ? 'P' : r.passed ? '✓' : '·') + (r.runs ? '(' + r.runs + ')' : '') : '–'; }).join(' ');
      var lessons = req.map(function (f) { var s = subs[f]; return f + ':' + (s && s.done ? '✓ bench run ' + ((ch.toy || {})[f] || 0) + '★ batch ' + ((ch.ft || {})[f] || 0) + '★' + ((ch.ex || {})[f] ? ' ' + MK.OVERCLOCK : '') : '—'); }).join('<br>');
      rows += '<tr><th scope="row">' + esc(c.roman) + ' · ' + esc(c.title) + '</th><td>' + (req.length ? done + ' / ' + req.length : 'not built') + '</td><td class="mk-small">' + (lessons || '—') + '</td><td>' + tiers + '</td></tr>';
    });
    return '<table class="mk-table"><thead><tr><th>Batch</th><th>Bench Files</th><th>Detail</th><th>CASS ASKS tiers 1–4</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }
  function init() {
    var root = document.getElementById('console'); if (!root) return;
    if (!MKAdmin.isProf()) { root.innerHTML = '<div class="mk-card"><h2>CONSOLE LOCKED</h2><p>Hold the build label on THE KITCHEN for 3 seconds to enter Professor Mode.</p></div>'; return; }
    root.innerHTML = '<div class="mk-card"><h2>DECODE A SAVE CODE</h2><label class="mk-sr" for="code">Save code</label><textarea id="code" rows="3" placeholder="MK1.…"></textarea>' +
      '<div class="mk-row"><button class="mk-btn mk-btn-hot" id="dec" type="button">DECODE</button><button class="mk-btn" id="mine" type="button">THIS DEVICE</button></div><p id="err" class="mk-pass-msg" aria-live="polite"></p></div><div id="out"></div>';
    var out = root.querySelector('#out'), err = root.querySelector('#err');
    root.querySelector('#dec').onclick = function () {
      err.textContent = '';
      try { var o = MKSave.decode(root.querySelector('#code').value); out.innerHTML = '<div class="mk-card"><h2>SAVE FROM ' + esc(when(o.t)) + '</h2>' + table(o.p) + '</div>'; }
      catch (e) { err.textContent = e.message; out.innerHTML = ''; }
    };
    root.querySelector('#mine').onclick = function () { out.innerHTML = '<div class="mk-card"><h2>THIS DEVICE</h2>' + table(MK.load()) + '</div>'; };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
