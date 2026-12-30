/* Matter Kitchen · save model. One localStorage key 'mk.v1'; UI prefs 'mk.ui.v1'; LITE/DEEP in 'mk.scmode'.
   Per chapter: { subs:{f1:{done:1,at:<unix s>}}, toy:{f1:3}, ft:{f1:2}, ex:{f1:1}, ride:{t1:{passed,best,perfect,runs}} }.
   Writes are refused while Professor or Demo Mode is on (read-only review). */
(function () {
  var MK_BUILD = 'v2.0';
  var KEY = 'mk.v1', UI = 'mk.ui.v1', SC = 'mk.scmode';
  var OVERCLOCK = 'OVERCLOCK';            // expert-mission label (missions marked BONUS)
  var REQ = { 1: ['f1', 'f2', 'f3', 'f4', 'f5'], 2: ['f1', 'f2', 'f3', 'f4', 'f5'], 3: ['f1', 'f2', 'f3', 'f4', 'f5'], 4: ['f1', 'f2', 'f3', 'f4', 'f5'], 5: ['f1', 'f2', 'f3', 'f4', 'f5'], 6: ['f1', 'f2', 'f3', 'f4', 'f5'], 7: ['f1', 'f2', 'f3', 'f4', 'f5'], 8: ['f1', 'f2', 'f3', 'f4', 'f5'], 9: ['f1', 'f2', 'f3', 'f4', 'f5'], 10: ['f1', 'f2', 'f3'] }; // lessons each chapter needs; add a chapter when it is built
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
      r.runs++; r.best = Math.max(r.best, res.score || 0);
      if (res.passed) r.passed = 1; if (res.perfect) r.perfect = 1;
      c.ride[k] = r;
    });
  }
  function tierOpen(n, tier) {
    if (window.MKAdmin && MKAdmin.unlockAll && MKAdmin.unlockAll()) return true;
    if (tier === 1) return true; var r = ride(n)['t' + (tier - 1)];
    if (tier === 4) return !!(r && r.perfect);
    return !!(r && r.passed);
  }
  function chapterDone(n) { var req = REQ[n]; if (!req) return false; var c = ch(n); return req.every(function (f) { return c.subs[f] && c.subs[f].done; }); }
  function certified(n) { var r = ride(n).t3; return !!(r && r.passed); }
  function lessonStars(n, f) { // done lesson: toy best (min 1); the Batch Test is needed for the third star
    var c = ch(n); if (!(c.subs[f] && c.subs[f].done)) return 0;
    var t = Math.max(1, c.toy[f] || 0); return c.ft[f] ? t : Math.min(t, 2);
  }

  function ui() { return readJSON(UI, {}); }
  function setUI(k, v) { var u = ui(); u[k] = v; writeJSON(UI, u); } // UI prefs are allowed in every mode
  function scMode() { var m = localStorage.getItem(SC); return m === 'deep' ? 'deep' : 'lite'; }
  function setScMode(m) { try { localStorage.setItem(SC, m === 'deep' ? 'deep' : 'lite'); } catch (e) {} fire('scmode', m); }

  function on(fn) { listeners.push(fn); }
  function fire(type, detail) {
    listeners.forEach(function (fn) { try { fn(type, detail); } catch (e) { console.warn(e); } });
    try { window.dispatchEvent(new CustomEvent('mk:' + type, { detail: detail })); } catch (e) {}
  }
  function replace(s) { if (readOnly()) return false; return writeJSON(KEY, s) && (fire('restore', s), true); }

  window.MK_BUILD = MK_BUILD;
  window.MK = {
    BUILD: MK_BUILD, KEY: KEY, UI_KEY: UI, SC_KEY: SC, REQ: REQ, OVERCLOCK: OVERCLOCK,
    load: load, save: save, replace: replace, ch: ch, subDone: subDone, realSubDone: realSubDone, markDone: markDone,
    best: best, stars: stars, setExpert: setExpert, ride: ride, setRide: setRide, tierOpen: tierOpen,
    chapterDone: chapterDone, certified: certified, lessonStars: lessonStars,
    ui: ui, setUI: setUI, scMode: scMode, setScMode: setScMode, on: on, fire: fire, readOnly: readOnly
  };
})();
