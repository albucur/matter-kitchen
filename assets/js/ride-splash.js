/* Matter Kitchen · CASS ASKS tier splash: about 2.5 s of pure Canvas. A flame and pressure gauge climbs to the tier's
   temperature; the glow shifts red → yellow-white (blackbody, a Build the Suit stack link) and molecules jostle faster
   (speed ∝ √T). SKIP → button, tap anywhere, Space, Enter or Esc skip. prefers-reduced-motion shows one still frame.
   No flashing (nothing above 3 Hz), no video, no libraries. MKSplash.play(tierCfg) → Promise. */
(function () {
  function bb(tK) { // rough blackbody tint for 800 K … 3500 K
    var t = Math.max(0, Math.min(1, (tK - 800) / 2700));
    var r = 255, g = Math.round(60 + 190 * Math.pow(t, 0.8)), b = Math.round(20 + 200 * Math.pow(t, 1.6));
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }
  function play(cfg) {
    return new Promise(function (resolve) {
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      var ms = (window.MK_RIDE_CONFIG && MK_RIDE_CONFIG.splashMs) || 2500;
      var wrap = document.createElement('div'); wrap.className = 'mk-splash'; wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-label', 'Tier ' + cfg.tier + ' · ' + cfg.name);
      wrap.innerHTML = '<canvas aria-hidden="true"></canvas><div class="mk-splash-text"><p class="mk-splash-tier">TIER ' + cfg.tier + '</p><h2>' + cfg.name.toUpperCase() + '</h2><p class="mk-splash-param">' + cfg.splash + '</p></div><button type="button" class="mk-btn mk-splash-skip">SKIP →</button>';
      document.body.appendChild(wrap);
      var cv = wrap.querySelector('canvas'), g = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1), W, H, done = false, raf = 0, t0 = performance.now();
      function size() { W = wrap.clientWidth; H = wrap.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; g.setTransform(dpr, 0, 0, dpr, 0, 0); }
      size(); window.addEventListener('resize', size);
      var mol = []; for (var i = 0; i < 46; i++) mol.push({ x: Math.random(), y: Math.random(), a: Math.random() * 6.283, r: 3 + Math.random() * 4 });
      var target = cfg.tempC + 273;
      function frame(now) {
        var p = reduce ? 1 : Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - p, 3), tK = 300 + (target - 300) * e, col = bb(tK);
        var grd = g.createRadialGradient(W * 0.5, H * 0.95, 10, W * 0.5, H * 0.8, Math.max(W, H) * 0.9);
        grd.addColorStop(0, col); grd.addColorStop(0.35, 'rgba(240,122,26,0.55)'); grd.addColorStop(1, '#141a22');
        g.fillStyle = grd; g.fillRect(0, 0, W, H);
        var sp = 0.0008 * Math.sqrt(tK / 300) * (reduce ? 0 : 16);
        g.fillStyle = 'rgba(255,255,255,0.75)';
        mol.forEach(function (m) { m.x += Math.cos(m.a) * sp; m.y += Math.sin(m.a) * sp; if (m.x < 0 || m.x > 1) m.a = Math.PI - m.a; if (m.y < 0 || m.y > 1) m.a = -m.a; m.x = Math.max(0, Math.min(1, m.x)); m.y = Math.max(0, Math.min(1, m.y)); g.beginPath(); g.arc(m.x * W, m.y * H * 0.7, m.r, 0, 6.283); g.fill(); });
        // gauge
        var cx = W - Math.min(140, W * 0.2), cy = H * 0.72, R = Math.min(90, W * 0.12);
        g.lineWidth = 10; g.strokeStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.arc(cx, cy, R, Math.PI * 0.8, Math.PI * 2.2); g.stroke();
        g.strokeStyle = col; g.beginPath(); g.arc(cx, cy, R, Math.PI * 0.8, Math.PI * (0.8 + 1.4 * e)); g.stroke();
        g.lineWidth = 3; g.strokeStyle = '#fff'; var ang = Math.PI * (0.8 + 1.4 * e); g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(ang) * (R - 16), cy + Math.sin(ang) * (R - 16)); g.stroke();
        g.fillStyle = '#fff'; g.font = '600 15px system-ui, sans-serif'; g.textAlign = 'center'; g.fillText(Math.round(tK - 273).toLocaleString() + ' °C', cx, cy + R * 0.55);
        // flame
        var fh = H * (0.12 + 0.22 * e); g.fillStyle = col; g.beginPath(); g.moveTo(W * 0.14 - 26, H); g.quadraticCurveTo(W * 0.14 - 30, H - fh * 0.6, W * 0.14, H - fh); g.quadraticCurveTo(W * 0.14 + 30, H - fh * 0.6, W * 0.14 + 26, H); g.fill();
        g.fillStyle = 'rgba(31,95,209,0.85)'; g.beginPath(); g.ellipse(W * 0.14, H - 10, 18, fh * 0.18, 0, 0, 6.283); g.fill();
        if (reduce) return; if (p < 1) raf = requestAnimationFrame(frame); else setTimeout(finish, 120);
      }
      function finish() { if (done) return; done = true; cancelAnimationFrame(raf); window.removeEventListener('resize', size); document.removeEventListener('keydown', key); wrap.remove(); resolve(); }
      function key(e) { if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); finish(); } }
      wrap.addEventListener('click', finish); document.addEventListener('keydown', key);
      raf = requestAnimationFrame(frame);
      if (reduce) setTimeout(finish, 1200);
      window.MK_SPLASH_SKIP = finish;
    });
  }
  window.MKSplash = { play: play, blackbody: bb };
})();
