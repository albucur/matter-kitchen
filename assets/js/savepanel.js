/* Matter Kitchen · SAVE / RESTORE panel (hub). COPY SAVE CODE, RESTORE (best of both, with UNDO), SHARE… */
(function () {
  function open() {
    var old = document.getElementById('mk-savepanel'); if (old) old.remove();
    var code = MKSave.encode(MK.load());
    var d = document.createElement('div'); d.id = 'mk-savepanel'; d.className = 'mk-modal'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div class="mk-modal-card"><div class="mk-modal-head"><h2>SAVE / RESTORE</h2><button class="mk-x" type="button" aria-label="Close">' + MKIcons.svg('close', 20) + '</button></div><div class="mk-modal-body">' +
      '<p class="mk-small">Your save code holds stars and progress only. Paste it on another device to carry on.</p>' +
      '<label class="mk-sr" for="mk-code-out">Your save code</label><textarea id="mk-code-out" rows="3" readonly></textarea>' +
      '<div class="mk-row"><button class="mk-btn mk-btn-hot" type="button" data-copy>COPY SAVE CODE</button>' + (navigator.share ? '<button class="mk-btn" type="button" data-share>SHARE…</button>' : '') + '</div>' +
      '<h3>RESTORE</h3><label class="mk-sr" for="mk-code-in">Paste a save code</label><textarea id="mk-code-in" rows="3" placeholder="MK1.…"></textarea>' +
      '<div class="mk-row"><button class="mk-btn" type="button" data-restore>RESTORE</button><button class="mk-btn" type="button" data-undo hidden>UNDO</button></div>' +
      '<p class="mk-pass-msg" aria-live="polite"></p></div></div>';
    document.body.appendChild(d);
    var out = d.querySelector('#mk-code-out'), msg = d.querySelector('.mk-pass-msg'), undo = d.querySelector('[data-undo]');
    out.value = code;
    function close() { d.remove(); }
    d.querySelector('.mk-x').onclick = close;
    d.addEventListener('click', function (e) { if (e.target === d) close(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    d.querySelector('[data-copy]').onclick = function () {
      var done = function () { msg.textContent = 'Copied.'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, function () { out.select(); document.execCommand('copy'); done(); });
      else { out.select(); document.execCommand('copy'); done(); }
    };
    var sh = d.querySelector('[data-share]'); if (sh) sh.onclick = function () { navigator.share({ title: 'Matter Kitchen save', text: code }).catch(function () {}); };
    d.querySelector('[data-restore]').onclick = function () {
      if (MK.readOnly()) { msg.textContent = 'Read-only mode: restoring is off.'; return; }
      try {
        var o = MKSave.decode(d.querySelector('#mk-code-in').value), before = MK.load();
        MK.setUI('undoSave', before);
        MK.replace(MKSave.merge(before, o.p));
        msg.textContent = 'Restored (kept the best of both).'; undo.hidden = false;
      } catch (e) { msg.textContent = e.message; }
    };
    undo.onclick = function () { var u = MK.ui().undoSave; if (u) { MK.replace(u); msg.textContent = 'Undone.'; undo.hidden = true; } };
    return d;
  }
  window.MKSavePanel = { open: open };
})();
