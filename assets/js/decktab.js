/* Matter Kitchen · inserts the RECIPE CODE tab into a lesson page and renumbers the tabs.
   Lesson markup: <nav class="mk-tabs" role="tablist"><button data-tab="story">…</button><button data-tab="toy">…</button>
   <button data-tab="field">…</button><button data-tab="log">…</button></nav> and sections <section data-panel="story">…
   Must load before the page's own tab logic. Fixed order: STORY · BENCH RUN · RECIPE CODE · BATCH TEST · LAB NOTEBOOK. */
(function () {
  var LABELS = { story: 'STORY', toy: 'BENCH RUN', code: 'RECIPE CODE', field: 'BATCH TEST', log: 'LAB NOTEBOOK' };
  var ICONS = { story: 'story', toy: 'toy', code: 'deck', field: 'flask', log: 'notes' };   // same names as the hub buttons use
  var ORDER = ['story', 'toy', 'code', 'field', 'log'];
  function mount(opts) {
    var nav = document.querySelector('.mk-tabs'); if (!nav) return null;
    var ch = opts.ch, sub = opts.sub, from = 'ch' + ch + 'f' + sub;
    if (!nav.querySelector('[data-tab="code"]')) {
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-tab', 'code'); b.setAttribute('role', 'tab');
      var toy = nav.querySelector('[data-tab="toy"]'); if (toy && toy.nextSibling) nav.insertBefore(b, toy.nextSibling); else nav.appendChild(b);
      var sec = document.createElement('section'); sec.setAttribute('data-panel', 'code'); sec.id = 'code'; sec.className = 'mk-tabpanel'; sec.hidden = true;
      sec.innerHTML = '<div class="mk-code-head"><h2>RECIPE CODE</h2><div class="mk-code-tools"></div><a class="mk-btn mk-btn-sm" data-vault>OPEN THE VAULT</a></div><div class="mk-code-grid"></div>';
      var toyPanel = document.querySelector('[data-panel="toy"]'); if (toyPanel) toyPanel.parentNode.insertBefore(sec, toyPanel.nextSibling); else document.querySelector('main').appendChild(sec);
      var vault = sec.querySelector('[data-vault]'); vault.setAttribute('href', MKAdmin.withFrom(MKAdmin.root() + 'deck/index.html?ch=' + ch, from));
      vault.addEventListener('click', function () { MKAdmin.saveReturn(from, { tab: 'code', y: window.scrollY }); });
      MKDeck.toggle(sec.querySelector('.mk-code-tools'), paint);
    }
    // renumber in fixed order
    ORDER.forEach(function (t, i) { var el = nav.querySelector('[data-tab="' + t + '"]'); if (!el) return; el.innerHTML = (window.MKIcons ? MKIcons.svg(ICONS[t], 20) : '') + '<span class="mk-tablab">' + LABELS[t] + '</span>'; el.style.order = i; });
    function paint() {
      var grid = document.querySelector('[data-panel="code"] .mk-code-grid');
      MKDeck.list(grid, function (k) { return k.ch === ch && k.sub === sub; }); if (window.MKMath) MKMath.render(grid);
    }
    paint();
    window.addEventListener('mk:lessonDone', function (e) { if (e.detail && e.detail.ch === ch && e.detail.f === 'f' + sub) paint(); });
    return { paint: paint };
  }
  window.MKDeckTab = { mount: mount, ORDER: ORDER, LABELS: LABELS, ICONS: ICONS };
})();
