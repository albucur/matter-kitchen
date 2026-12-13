/* Matter Kitchen · save code. MK1.<base64url JSON>.<6-hex CRC-32>, payload {v:1, t:<unix s>, p:<save>}.
   No credentials ever go in a save. RESTORE keeps the best of both saves. */
(function () {
  var TABLE = (function () { var t = [], c; for (var n = 0; n < 256; n++) { c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(str) { var b = new TextEncoder().encode(str), c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = TABLE[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function crc6(str) { return ('000000' + (crc32(str) & 0xFFFFFF).toString(16)).slice(-6); }
  function b64url(str) { var b = new TextEncoder().encode(str), s = ''; for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64url(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var bin = atob(s), b = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i); return new TextDecoder().decode(b); }

  function encode(save) {
    var body = b64url(JSON.stringify({ v: 1, t: Math.floor(Date.now() / 1000), p: save || {} }));
    return 'MK1.' + body + '.' + crc6(body);
  }
  function decode(code) {
    code = String(code || '').replace(/\s+/g, '');
    var m = /^MK1\.([A-Za-z0-9_-]+)\.([0-9a-f]{6})$/.exec(code);
    if (!m) throw new Error('That is not a Matter Kitchen save code.');
    if (crc6(m[1]) !== m[2]) throw new Error('Save code damaged (checksum mismatch). Copy it again in one piece.');
    var o = JSON.parse(unb64url(m[1]));
    if (!o || o.v !== 1 || typeof o.p !== 'object') throw new Error('Unknown save version.');
    return o;
  }
  function mergeCh(a, b) {
    a = a || {}; b = b || {}; var out = { subs: {}, toy: {}, ft: {}, ex: {}, ride: {} };
    ['subs', 'toy', 'ft', 'ex', 'ride'].forEach(function (k) {
      var A = a[k] || {}, B = b[k] || {};
      Object.keys(A).concat(Object.keys(B)).forEach(function (id) {
        var x = A[id], y = B[id];
        if (k === 'subs') { var d = (x && x.done) || (y && y.done); if (d) out.subs[id] = { done: 1, at: Math.min((x && x.at) || 9e9, (y && y.at) || 9e9) }; }
        else if (k === 'ride') { x = x || {}; y = y || {}; out.ride[id] = { passed: (x.passed || y.passed) ? 1 : 0, perfect: (x.perfect || y.perfect) ? 1 : 0, best: Math.max(x.best || 0, y.best || 0), runs: (x.runs || 0) + (y.runs || 0) }; }
        else out[k][id] = Math.max(+x || 0, +y || 0);
      });
    });
    return out;
  }
  function merge(a, b) {
    a = a || {}; b = b || {}; var out = { v: 1, chapters: {} }, A = a.chapters || {}, B = b.chapters || {};
    Object.keys(A).concat(Object.keys(B)).forEach(function (n) { out.chapters[n] = mergeCh(A[n], B[n]); });
    return out;
  }
  window.MKSave = { encode: encode, decode: decode, merge: merge, crc32: crc32, crc6: crc6 };
})();
