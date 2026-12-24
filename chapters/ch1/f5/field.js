/* I.5 BATCH TEST · The Signal Balloon. Size a hot-air envelope to lift a 3.0 kg beacon. No multiple choice. */
(function () {
  var K = MK_CH1_KEYS.signal, U = MKCH, root = document.getElementById('field-root');
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">The colony needs a beacon over the ridge. Beacon, basket and envelope fabric weigh <b>3.0 kg</b>. Outside air is <b>15 °C</b>, density <b>1.225 kg/m³</b>. Hot air is lighter because the same pressure holds fewer molecules per cubic metre when they move faster. Fabric is precious: the smallest envelope that flies wins.</p><div class="mk-field-inputs"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var inp = root.querySelector('.mk-field-inputs');
  var vol = U.slider({ label: 'Envelope volume', min: 5, max: 20, step: 0.25, value: 8, unit: 'm³', digits: 2 });
  var burn = U.slider({ label: 'Burner: air inside', min: 15, max: 100, step: 5, value: 60, unit: '°C', digits: 0 });
  inp.appendChild(vol); inp.appendChild(burn);
  var sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result'), tries = 0;
  root.querySelector('.mk-field-go').appendChild(U.button('SEND IT UP', 'mk-btn-hot', check));
  function lift(V, Tc) { var rhoIn = K.rhoOut * 288.15 / (Tc + 273.15); return V * (K.rhoOut - rhoIn); }
  function check() {
    tries++;
    var L = lift(vol.get(), burn.get());
    if (L < K.load - 1e-9) { U.say(sayBox, 'v', 'It lifts ' + U.fmt(L) + ' kg and the beacon weighs 3.0 kg. It sits on the ridge, glowing sadly.'); return; }
    var stars = U.field(vol.get() <= K.vMax3 && tries === 1 ? 3 : vol.get() <= 14 ? 2 : 1);
    U.say(sayBox, 'v', 'Airborne with ' + U.fmt(L - K.load) + ' kg to spare. At 100 °C the inside air is 1.225 × 288.15 ÷ 373.15 = 0.946 kg/m³, so each cubic metre lifts 0.279 kg: you need at least 10.75 m³.' + (tries > 1 ? ' Three stars go to a first-try lift at 12 m³ or less.' : ''));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  window.MK_FIELD_SIGNAL = { solve: function () { vol.set(11); burn.set(100); check(); }, check: check, lift: lift };
  MK_QZ.push({ id: 'signal', tab: 'field', title: 'THE SIGNAL BALLOON', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Burner: 100 °C', 'Envelope: 11.00 m³ (minimum 10.75)', 'SEND IT UP'], hook: 'MK_FIELD_SIGNAL', call: 'solve' }] });
})();
