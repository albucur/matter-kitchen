/* Matter Kitchen · Batch II shared data: elements Z 1 to 20 (shells, radii, first ionisation energies), successive
   ionisation energies, and published visible spectral lines (nm). Values are the rounded ones the Element Map shows. */
(function () {
  var E = [
    // Z, sym, name, mass (map), shells, radius pm (empirical), IE1 kJ/mol, group label, common ion charge
    [1, 'H', 'Hydrogen', 1.008, [1], 53, 1312, 1, 1],
    [2, 'He', 'Helium', 4.0026, [2], 31, 2372, 18, 0],
    [3, 'Li', 'Lithium', 6.94, [2, 1], 167, 520, 1, 1],
    [4, 'Be', 'Beryllium', 9.0122, [2, 2], 112, 900, 2, 2],
    [5, 'B', 'Boron', 10.81, [2, 3], 87, 801, 13, 3],
    [6, 'C', 'Carbon', 12.011, [2, 4], 67, 1087, 14, 0],
    [7, 'N', 'Nitrogen', 14.007, [2, 5], 56, 1402, 15, -3],
    [8, 'O', 'Oxygen', 15.999, [2, 6], 48, 1314, 16, -2],
    [9, 'F', 'Fluorine', 18.998, [2, 7], 42, 1681, 17, -1],
    [10, 'Ne', 'Neon', 20.180, [2, 8], 38, 2081, 18, 0],
    [11, 'Na', 'Sodium', 22.990, [2, 8, 1], 190, 496, 1, 1],
    [12, 'Mg', 'Magnesium', 24.305, [2, 8, 2], 145, 738, 2, 2],
    [13, 'Al', 'Aluminium', 26.982, [2, 8, 3], 118, 578, 13, 3],
    [14, 'Si', 'Silicon', 28.085, [2, 8, 4], 111, 787, 14, 0],
    [15, 'P', 'Phosphorus', 30.974, [2, 8, 5], 98, 1012, 15, -3],
    [16, 'S', 'Sulfur', 32.06, [2, 8, 6], 88, 1000, 16, -2],
    [17, 'Cl', 'Chlorine', 35.45, [2, 8, 7], 79, 1251, 17, -1],
    [18, 'Ar', 'Argon', 39.948, [2, 8, 8], 71, 1521, 18, 0],
    [19, 'K', 'Potassium', 39.098, [2, 8, 8, 1], 243, 419, 1, 1],
    [20, 'Ca', 'Calcium', 40.078, [2, 8, 8, 2], 194, 590, 2, 2]
  ];
  window.MK_CH2_EL = E.map(function (r) { return { Z: r[0], sym: r[1], name: r[2], mass: r[3], shells: r[4], radius: r[5], ie1: r[6], group: r[7], ion: r[8] }; });
  window.MK_CH2_BY = {}; window.MK_CH2_EL.forEach(function (e) { MK_CH2_BY[e.sym] = e; });
  // successive ionisation energies, kJ/mol
  window.MK_CH2_SIE = {
    Na: [496, 4562, 6912, 9543, 13354, 16613, 20117, 25496, 28932, 141362, 159076],
    Mg: [738, 1451, 7733, 10543, 13630, 18020, 21711, 25661, 31653, 35458, 169988],
    Al: [578, 1817, 2745, 11577, 14842, 18379, 23326, 27465, 31853, 38473, 42647],
    Si: [787, 1577, 3232, 4356, 16091, 19805, 23780, 29287, 33878, 38726, 45962],
    K: [419, 3052, 4420, 5877, 7975, 9590, 11343, 14944, 16963, 48610],
    Ca: [590, 1145, 4912, 6491, 8153, 10496, 12270, 14206, 18191, 20385],
    Li: [520, 7298, 11815], Be: [900, 1757, 14849], B: [801, 2427, 3660, 25026], P: [1012, 1907, 2914, 4964, 6274, 21267]
  };
  // published visible lines, nm (approximate air wavelengths, rounded to 0.1 nm)
  window.MK_CH2_LINES = {
    H: [410.2, 434.0, 486.1, 656.3], He: [447.1, 471.3, 501.6, 587.6, 667.8], Li: [610.4, 670.8],
    Na: [589.0, 589.6], K: [404.4, 404.7, 766.5, 769.9], Ca: [422.7, 445.5, 612.2, 616.2, 643.9],
    Cu: [510.6, 515.3, 521.8, 578.2], Sr: [460.7, 606.0, 640.8, 650.4, 687.8],
    Ne: [585.2, 594.5, 607.4, 616.4, 640.2, 650.7, 659.9, 703.2], Hg: [404.7, 435.8, 546.1, 577.0, 579.1]
  };
  window.MK_CH2_FLAME = { Li: ['crimson', '#e0304a'], Na: ['yellow', '#ffb02e'], K: ['lilac', '#b58cff'], Ca: ['orange-red', '#ff6a2a'],
    Cu: ['blue-green', '#3fd0a8'], Sr: ['red', '#e8302a'], Ba: ['green', '#6fdc5a'] };
  // colour of a visible wavelength (Bruton-style approximation), for drawing spectra
  window.MK_SPEC_COLOUR = function (nm) {
    var w = +nm, r = 0, g = 0, b = 0;
    if (w < 380 || w > 780) return '#6b6b6b';
    if (w < 440) { r = -(w - 440) / 60; b = 1; } else if (w < 490) { g = (w - 440) / 50; b = 1; }
    else if (w < 510) { g = 1; b = -(w - 510) / 20; } else if (w < 580) { r = (w - 510) / 70; g = 1; }
    else if (w < 645) { r = 1; g = -(w - 645) / 65; } else { r = 1; }
    var f = w < 420 ? 0.3 + 0.7 * (w - 380) / 40 : w > 700 ? 0.3 + 0.7 * (780 - w) / 80 : 1;
    return '#' + [r, g, b].map(function (c) { return ('0' + Math.round(255 * Math.pow(c * f, 0.8)).toString(16)).slice(-2); }).join('');
  };
})();
