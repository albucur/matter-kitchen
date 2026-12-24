/* Matter Kitchen · MEASURES & SYMBOLS. Any element with data-unit="<id>" opens its card. */
(function () {
  window.MK_UNITS = {
    g: { sym: 'g', name: 'gram', text: 'A measure of mass. A thousand grams make one kilogram.' },
    kg: { sym: 'kg', name: 'kilogram', text: 'The base measure of mass: how much stuff there is, wherever you weigh it.' },
    mol: { sym: 'mol', name: 'mole', text: 'A counted amount: exactly 6.02214076 × 10²³ particles. It is how we count by weighing.' },
    gmol: { sym: 'g/mol', name: 'grams per mole', text: 'Molar mass: the mass of one mole of a substance.' },
    L: { sym: 'L', name: 'litre', text: 'A measure of volume: the space inside a cube 10 cm on a side.' },
    degC: { sym: '°C', name: 'degree Celsius', text: 'A temperature step. Water freezes near 0 °C and boils near 100 °C at sea level.' },
    K: { sym: 'K', name: 'kelvin', text: 'Temperature counted from absolute zero. Kelvin = Celsius + 273.15.' },
    kPa: { sym: 'kPa', name: 'kilopascal', text: 'A measure of pressure. Air at sea level presses with about 101 kPa.' }
  };
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-unit]'); if (!el || !window.MKUI) return;
    var u = MK_UNITS[el.getAttribute('data-unit')]; if (!u) return;
    e.preventDefault();
    MKUI.modal({ title: 'Measures & Symbols', narrow: true, html: '<p><strong>' + u.sym + '</strong> · ' + u.name + '</p><p>' + u.text + '</p>' });
  });
})();
