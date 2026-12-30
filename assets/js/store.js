/* Matter Kitchen · save model. One localStorage key 'mk.v1'; UI prefs 'mk.ui.v1'; LITE/DEEP in 'mk.scmode'.
   Per chapter: { subs:{f1:{done:1,at:<unix s>}}, toy:{f1:3}, ft:{f1:2}, ex:{f1:1}, ride:{t1:{passed,best,perfect,runs}} }.
   Writes are refused while Professor or Demo Mode is on (read-only review). */
(function () {
  var MK_BUILD = 'v1.9';
  var KEY = 'mk.v1', UI = 'mk.ui.v1', SC = 'mk.scmode';
  var OVERCLOCK = 'OVERCLOCK';            // expert-mission label (missions marked BONUS)
  var REQ = { 1: ['f1', 'f2', 'f3', 'f4', 'f5'], 2: ['f1', 'f2', 'f3', 'f4', 'f5'], 3: ['f1', 'f2', 'f3', 'f4', 'f5'], 4: ['f1', 'f2', 'f3', 'f4', 'f5'], 5: ['f1', 'f2', 'f3', 'f4', 'f5'], 6: ['f1', 'f2', 'f3', 'f4', 'f5'], 7: ['f1', 'f2', 'f3', 'f4', 'f5'], 8: ['f1', 'f2', 'f3', 'f4', 'f5'], 9: ['f1', 'f2', 'f3', 'f4', 'f5'] }; // lessons each chapter needs; add a chapter when it is built
  var listeners = [];

  function readJSON(k, dflt) { try { var v = JSON.parse(localStorage.getItem(k)); return v && typeof v === 'object' ? v : dflt; } catch (e) { return dflt; } }
  function writeJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function readOnly() { return !!(window.MKAdmin && window.MKAdmin.readOnly && window.MKAdmin.readOnly()); }

  function load() { var s = readJSON(KEY, {}); if (!s.chapters) s.chapters = {}; return s; }
  function save(s) { if (readOnly()) return false; s.v = 1; s.t = Math.floor(Date.now() / 1000); var ok = writeJSON(KEY, s); fire('save', s); return ok; }
  function blank() { return { subs: {}, toy: {}, ft: {}, ex: {}, ride: {} }; }
  function ch(n, s) { s = s || load(); var c = s.chapters[n]; if (!c) c = blank(); ['subs', 'toy', 'ft', 'ex', 'ride'].forEach(function (k) { if (!c[k]) c[k] = {}; }); return c; }
  function mutate(n, fn) { var s = load(); var c = ch(n, s); fn(c); s.chapters[n] = c; return save(s); }

  function subDone(n, f) { if (window.MKAdmin && MKAdmin.unlockAll && MKAdmin.unlockAll()) return true; var c = ch(n); return !!(c.subs[f] && c.subs[f].done); }
  function realSubDone(n, f) { var c = ch(n); return !!(c.subs[f] && c.subs[f].done); }
  function markDone(n, f) { var was = realSubDone(n, f); var ok = mutate(n, function (c) { c.subs[f] = { done: 1, at: Math.floor(Date.now() / 1000) }; }); if (ok && !was) fire('lessonDone', { ch: n, f: f }); return ok; }
  function best(n, kind, f, stars) { return mutate(n, function (c) { c[kind][f] = Math.max(c[kind][f] || 0, stars | 0); }); }
  function stars(n, kind, f) { return ch(n)[kind][f] || 0; }
  function setExpert(n, f) { return mutate(n, function (c) { c.ex[f] = 1; }); }
  function ride(n) { return ch(n).ride; }
  function setRide(n, tier, res) {
    return mutate(n, function (c) {
      var k = 't' + tier, r = c.ride[k] || { passed: 0, best: 0, perfect: 0, runs: 0 };