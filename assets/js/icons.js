/* Matter Kitchen · inline SVG icon set (no external files). MKIcons.svg(name, size); any [data-icon] gets filled. */
(function () {
  var P = {
    flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2.2h12.4a1.5 1.5 0 0 0 1.3-2.2L14 9V3"/><path d="M7 15h10"/>',
    scale: '<path d="M12 3v18M7 21h10M4 7h16"/><path d="M4 7l-3 7a3 3 0 0 0 6 0zM20 7l-3 7a3 3 0 0 0 6 0z"/>',
    flame: '<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-9-1 2-2 3-3 3 0-2-1-4-3-6 0 4-4 7-4 12a7 7 0 0 0 7 7z"/>',
    drop: '<path d="M12 2s7 8 7 13a7 7 0 0 1-14 0c0-5 7-13 7-13z"/>',
    salt: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M5 12h14M12 5v14"/>',
    spectrum: '<path d="M3 18l9-12 9 12z"/><path d="M14 11l7-2M14.5 12.5l7 0.5M15 14l6 3"/>',
    bond: '<circle cx="6" cy="12" r="4"/><circle cx="18" cy="12" r="4"/><path d="M10 11h4M10 13h4"/>',
    soap: '<rect x="4" y="9" width="16" height="11" rx="3"/><circle cx="9" cy="5" r="2"/><circle cx="15" cy="4" r="1.5"/>',
    anvil: '<path d="M3 8h13a5 5 0 0 0 5-3v6H16l-2 3h3v3H7v-3h3L8 11H3z"/>',
    wheat: '<path d="M12 22V8"/><path d="M12 8c-3 0-4-3-4-5 3 0 4 3 4 5zM12 8c3 0 4-3 4-5-3 0-4 3-4 5zM12 13c-3 0-4-3-4-5 3 0 4 3 4 5zM12 13c3 0 4-3 4-5-3 0-4 3-4 5z"/>',
    battery: '<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 10v4M7 12h4M9 10v4"/>',
    chain: '<rect x="2" y="9" width="9" height="6" rx="3"/><rect x="13" y="9" width="9" height="6" rx="3"/><path d="M9 12h6"/>',
    cross: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
    hospital: '<path d="M3 21V8l9-5 9 5v13z"/><path d="M10 13h4M12 11v4"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    deck: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/>',
    ride: '<circle cx="12" cy="13" r="8"/><path d="M12 13l4-4M12 5V3M8 21h8"/>',
    toy: '<path d="M7 8h10a4 4 0 0 1 4 4v1a3 3 0 0 1-5.2 2L14.5 14h-5l-1.3 1A3 3 0 0 1 3 13v-1a4 4 0 0 1 4-4z"/><path d="M8 10.5v3M6.5 12h3"/><path d="M15.5 11h.01M17.5 13h.01"/>',
    story: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8 8"/>',
    notes: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 11h6M9 15h4"/>',
    arrowl: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    arrowr: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    home: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',
    book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>',
    save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/>',
    demo: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M10 8l5 2-5 2z M8 20h8"/>',
    play: '<path d="M7 4l13 8-13 8z"/>',
    fx: '<path d="M14 4c-3 0-3 3-4 8s-1 8-4 8M7 10h7"/><path d="M15 13l5 6M20 13l-5 6"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    chevron: '<path d="M9 5l7 7-7 7"/>',
    synth: '<rect x="3" y="10" width="18" height="11" rx="2"/><path d="M7 10V6a5 5 0 0 1 10 0v4"/><circle cx="12" cy="15.5" r="2.5"/>'
  };
  function svg(name, size) {
    var s = size || 24, p = P[name] || P.flask;
    return '<svg class="mk-ico" aria-hidden="true" focusable="false" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>';
  }
  function fill(root) { (root || document).querySelectorAll('[data-icon]').forEach(function (el) { if (!el.querySelector('svg')) el.insertAdjacentHTML('afterbegin', svg(el.getAttribute('data-icon'), +el.getAttribute('data-size') || 0)); }); }
  window.MKIcons = { svg: svg, fill: fill, names: Object.keys(P) };
  document.addEventListener('DOMContentLoaded', function () { fill(); });
})();
