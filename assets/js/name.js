/* Matter Kitchen · the player's name. MK.name() (default "Avi") and MK.setName(). Stored in the UI prefs, so it works
   in every mode and never enters a save code. Write {NAME} or {NAME_UC} anywhere in visible text, alt text or labels:
   this file fills it in and keeps it live when the name changes. Load after store.js. */
(function () {
  var DEFAULT = 'Avi', MAX = 16, ATTRS = ['alt', 'title', 'aria-label', 'placeholder'], RX = /\{NAME(_UC)?\}/;
  var nodes = new Set(), memory = typeof WeakMap === 'function' ? new WeakMap() : null;
  function clean(s) { return String(s == null ? '' : s).replace(/[<>&"{}\\\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX).trim(); }
  function name() { var v = window.MK && MK.ui ? clean(MK.ui().playerName) : ''; return v || DEFAULT; }
  function fill(s) { var n = name(); return String(s).replace(/\{NAME(_UC)?\}/g, function (m, uc) { return uc ? n.toUpperCase() : n; }); }
  // One record per (node, slot): slot '' is the text itself, otherwise an attribute name.
  function sync(node, slot) {
    var cur = slot ? node.getAttribute(slot) : node.nodeValue;
    if (cur == null) return;
    var rec = memory.get(node) || {}, r = rec[slot];
    if (RX.test(cur)) r = rec[slot] = { tpl: cur, out: '' };
    else if (!r || r.out !== cur) { delete rec[slot]; return; }  // the app wrote new text: forget the old template
    var out = fill(r.tpl);
    r.out = out; memory.set(node, rec); nodes.add(node);
    if (out !== cur) { if (slot) node.setAttribute(slot, out); else node.nodeValue = out; }
  }
  function walk(root) {
    if (root.nodeType === 3) { sync(root, ''); return; }
    if (root.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA)$/.test(root.nodeName)) return;
    ATTRS.forEach(function (a) { if (root.hasAttribute(a)) sync(root, a); });
    for (var c = root.firstChild; c; c = c.nextSibling) walk(c);
  }
  function refresh() {
    nodes.forEach(function (node) {
      if (!node.isConnected) { nodes.delete(node); return; }
      Object.keys(memory.get(node) || {}).forEach(function (slot) { sync(node, slot); });
    });
  }
  var titleTpl = '';
  function syncTitle() { if (RX.test(document.title)) titleTpl = document.title; if (titleTpl) document.title = fill(titleTpl); }
  function setName(v) {
    var c = clean(v);
    MK.setUI('playerName', c && c !== DEFAULT ? c : '');
    refresh(); syncTitle();
    try { window.dispatchEvent(new CustomEvent('mk:name', { detail: name() })); } catch (e) {}
    return name();
  }
  function start() {
    syncTitle(); walk(document.documentElement);
    new MutationObserver(function (list) {
      list.forEach(function (m) {
        if (m.type === 'childList') m.addedNodes.forEach(walk);
        else if (m.type === 'characterData') sync(m.target, '');
        else sync(m.target, m.attributeName);
      });
    }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  window.MK = window.MK || {};
  MK.name = name; MK.setName = setName; MK.fill = fill; MK.DEFAULT_NAME = DEFAULT; MK.NAME_MAX = MAX;
  if (memory && window.MutationObserver) start();
})();
