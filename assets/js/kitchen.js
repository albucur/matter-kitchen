/* Matter Kitchen · THE KITCHEN (home): Batch list, gauges, five drawers, Batch landing pane, menu. */
(function () {
  var esc = MKUI.esc, $ = function (id) { return document.getElementById(id); };
  var selected = null;
  // Each gauge: share of the Batches feeding it that are done (a floor of 12 % so the colony is never at zero).
  function MKZones() {
    return MKCh.zones.map(function (z) {
      var feeds = MKCh.list.filter(function (c) { return c.zone.indexOf(z.id) >= 0; }), done = feeds.filter(function (c) { return MK.chapterDone(c.n); }).length;
      return { label: z.label, pct: Math.round(12 + 88 * done / Math.max(1, feeds.length)) };
    });
  }

  function batchLabel(c) { return c.finale ? 'FINALE' : 'BATCH ' + c.roman; }
  function fileCode(c, i) { return c.finale ? 'PART ' + (i + 1) : c.roman + '.' + (i + 1); }
  function sealed(c) { return MK.realSubDone && !!MK.REQ[c.n] && MK.REQ[c.n].every(function (f) { return MK.realSubDone(c.n, f); }); }
  // The next unfinished item: the first built Batch with a Bench File (then its Acid Test) still open.
  function nextItem() {
    var list = MKCh.list;
    for (var i = 0; i < list.length; i++) {
      var c = list[i]; if (!c.built) continue;
      for (var k = 0; k < c.lessons.length; k++) if (!MK.realSubDone(c.n, 'f' + c.lessons[k].f)) return { n: c.n, f: c.lessons[k].f };
      if (!MK.certified(c.n)) return { n: c.n, acid: true };
    }
    return null;
  }

  function paintList() {
    var nx = nextItem();
    $('tiles').innerHTML = MKCh.list.map(function (c) {
      var chip = nx && nx.n === c.n ? '<span class="mk-chipx next">NEXT</span>' : sealed(c) ? '<span class="mk-chipx sealed">SEALED</span>' : '<span></span>';
      return '<button type="button" class="mk-tile" data-batch="' + c.n + '" aria-current="' + (selected === c.n) + '"><span class="mk-num">' + (c.finale ? '✦' : c.roman) + '</span>' +
        '<span style="min-width:0"><span class="mk-tname">' + esc(c.finale ? 'Finale · ' + c.title : c.title) + '</span><span class="mk-tsub">' + esc(c.material) + '</span></span>' + chip + '</button>';
    }).join('') + '<button type="button" class="mk-light" id="introBtn"><span class="mk-num">▶</span><span><span class="mk-tname">First Light</span><span class="mk-tsub">How it all began</span></span><span></span></button>';
    $('gauges').innerHTML = MKZones().map(function (z) {
      return '<div class="mk-gauge" role="progressbar" aria-label="' + z.label + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + z.pct + '">' + z.label + '<i><b style="width:' + z.pct + '%"></b></i></div>';
    }).join('');
  }

  function fileCards(c, nx) {
    return c.lessons.map(function (l, i) {
      var built = !!c.built && typeof l === 'object';
      var title = built ? l.title : l;
      var thumb = built && l.thumb ? '<img src="' + l.thumb + '" width="576" height="432" alt="">' : MKIcons.svg(c.icon, 48);
      var state = !built ? 'SOON' : MK.realSubDone(c.n, 'f' + l.f) ? 'SEALED' : '';
      var chip = nx && nx.n === c.n && built && nx.f === l.f ? '<span class="mk-chipx next">NEXT</span>' : state ? '<span>' + state + '</span>' : '';
      var inner = '<span class="thumb">' + thumb + '</span><span class="meta"><span class="code"><span>' + (c.finale ? '' : 'BENCH FILE ') + fileCode(c, i) + '</span>' + chip + '</span>' +
        '<span class="name">' + esc(title) + (built && l.stretch ? ' (stretch)' : '') + '</span></span>';
      return built ? '<a class="mk-file" data-go href="' + MKAdmin.withFrom('chapters/ch' + c.n + '/f' + l.f + '/index.html', 'hub') + '">' + inner + '</a>' : '<div class="mk-file">' + inner + '</div>';
    }).join('');
  }

  function paintPane() {
    var c = MKCh.get(selected), nx = nextItem(), recs = ((window.MK_RECORDS || {}).list || []).filter(function (r) { return r[0] === c.n; });
    var h = '<div class="mk-banner-slot">' + MKIcons.svg(c.icon, 76) + '<div class="mk-banner-text"><span>' + batchLabel(c) + ' · UNLOCKS ' + esc(c.material.toUpperCase()) + '</span><h2>' + esc(c.title) + '</h2></div></div>' +
      '<p class="mk-brieftext">' + esc(c.arc) + '</p>';
    if (c.built) h += '<a class="mk-tileline" data-go href="' + MKAdmin.withFrom('chapters/ch' + c.n + '/index.html', 'hub') + '">' + MKIcons.svg('flask', 28) + '<div><b>OPEN ' + batchLabel(c) + '</b><span>Story, Bench Runs, Batch Tests and Recipe Cards</span></div></a>';
    h += '<h3 class="mk-h">' + (c.finale ? 'Three parts' : 'Bench Files') + '</h3><div class="mk-files">' + fileCards(c, nx) + '</div>';
    if (!c.finale) {
      var acid = '<div><b>ACID TEST ' + c.roman + ' · CASS ASKS</b><span>' + (c.built ? 'Kitchen Bench → Foundry → Refinery → Kiln / Reactor' : 'In preparation') + (MK.certified(c.n) ? ' · BATCH CERTIFIED' : '') + '</span></div>' +
        (nx && nx.n === c.n && nx.acid ? '<span class="mk-chipx next">NEXT</span>' : '');
      h += '<h3 class="mk-h">Acid Test</h3>' + (c.built ? '<a class="mk-tileline cass" data-go href="' + MKAdmin.withFrom('chapters/ch' + c.n + '/ride.html', 'hub') + '">' + acid + '</a>' : '<div class="mk-tileline cass">' + acid + '</div>');
    }
    if (c.n === 1) h += '<h3 class="mk-h">Recipe Code</h3><button type="button" class="mk-tileline" style="width:100%;text-align:left;font-size:18px" data-card>' + MKIcons.svg('deck', 28) + '<div><b>Conservation of mass</b><span>Recipe Card and its measures</span></div></button>';
    h += '<h3 class="mk-h">Storeroom</h3>' + (recs.length ? recs.slice(0, 3).map(function (r) {
      return '<a class="mk-tileline" data-go href="' + MKAdmin.withFrom('archive/record.html?id=' + r[4], 'hub') + '">' + MKIcons.svg('archive', 28) + '<div><b>' + esc(r[2]) + '</b><span>' + esc(r[1]) + '</span></div></a>';
    }).join('') : '<div class="mk-tileline">' + MKIcons.svg('lock', 28) + '<div><b>' + esc(c.people) + '</b><span>Their records arrive with this ' + (c.finale ? 'Finale' : 'Batch') + '</span></div></div>');
    h += '<h3 class="mk-h">Matter Synthesizer</h3><div class="mk-jarrow" id="jars">' + jars() + '</div>';
    $('pane').innerHTML = h;
    $('pane').scrollTop = 0;
    $('title').textContent = 'The Kitchen';
    $('kicker').textContent = batchLabel(c) + ' · ' + c.title;
  }
  function jars() {
    var out = '';
    MKCh.list.forEach(function (c) {
      var done = MK.chapterDone(c.n);
      (c.jars || []).forEach(function (j) { if (done || c.n === selected) out += '<div class="mk-jar' + (done ? ' on' : '') + '">' + esc(j) + (done ? ' · ONLINE' : ' · OFFLINE') + '</div>'; });
    });
    return out;
  }
  function paintSteps() {
    var built = MKCh.list.filter(function (c) { return !c.finale; }), done = built.filter(sealed).length;
    $('steps').innerHTML = built.map(function (c) { return '<span class="mk-dot' + (sealed(c) ? ' done' : c.n === selected ? ' now' : '') + '" aria-hidden="true"></span>'; }).join('') + '<span>' + done + ' of ' + built.length + '</span>';
  }
  function paintPrompt() {
    var nx = nextItem(), t;
    if (!nx) t = 'Pick a Batch and look around the bench';
    else if (nx.acid) t = 'Cass is waiting: sit Acid Test ' + MKCh.roman(nx.n);
    else { var l = MKCh.get(nx.n).lessons.filter(function (x) { return x.f === nx.f; })[0]; t = 'Open Bench File ' + l.code + ': ' + l.title; }
    $('prompt').textContent = t;
  }
  function paint() { paintList(); paintPane(); paintSteps(); paintPrompt(); paintBack(); paintSound(); }
  function paintBack() { var off = !MK.backTrail.size(); $('backTop').disabled = off; $('backBot').disabled = off; }

  function select(n, record) {
    if (n === selected) return;
    if (record && selected != null) MK.backTrail.push({ kind: 'batch', n: selected });
    selected = n; MK.setUI('batch', n); paint();
    var b = document.querySelector('[data-batch="' + n + '"]'); if (b) b.focus({ preventScroll: true });
  }
  function back() {
    var s = MK.backTrail.pop();
    while (s && !(s.kind === 'batch' && MKCh.get(s.n))) s = MK.backTrail.pop();
    if (s) { selected = null; select(s.n, false); } else paintBack();
  }

  /* ---------- drawers and menu ---------- */
  function notebook() {
    var rows = MKCh.list.filter(function (c) { return c.built; }).map(function (c) {
      var done = c.lessons.filter(function (l) { return MK.realSubDone(c.n, 'f' + l.f); }).length;
      var stars = c.lessons.reduce(function (a, l) { return a + MK.lessonStars(c.n, 'f' + l.f); }, 0);
      return '<p><strong>Batch ' + c.roman + ' · ' + esc(c.title) + '</strong><br>Bench Files sealed: ' + done + ' of ' + c.lessons.length + ' · Stars: ' + stars + ' · Acid Test: ' + (MK.certified(c.n) ? 'certified' : 'not yet certified') + '</p>';
    }).join('');
    MKUI.modal({ title: MK.name() + "'s Lab Notebook", narrow: true, html: '<div class="mk-paper">' + rows + '</div>' });
  }
  function apparatus() {
    MKUI.modal({ title: 'Apparatus', narrow: true, html: '<p>Live diagrams of the bench hardware. Each one is mounted here as its Batch opens.</p><p>Until then, the working hardware is inside the Bench Runs.</p><p><a class="mk-key" href="toys.html" data-go>ALL BENCH RUNS</a></p>' });
  }
  function shelf() {
    MKUI.modal({ title: 'Specimen Shelf', narrow: true, html: '<p>Molecules, substances and glassware, one card each. The shelf is empty for now: cards are placed here as they are drawn and checked.</p>' });
  }
  function card() {
    MKUI.modal({ title: 'Recipe Card · Conservation of mass', html: '<div class="mk-two"><div><p>\\[ m_{\\text{before}} = m_{\\text{after}} \\]</p><p>\\[ \\ce{2Cu + O2 -> 2CuO} \\]</p><p>Measures: <button type="button" class="mk-unit" data-unit="g">g</button> <button type="button" class="mk-unit" data-unit="kg">kg</button> <button type="button" class="mk-unit" data-unit="mol">mol</button></p></div>' +
      '<div class="mk-paper"><p><strong>CONSERVATION OF MASS</strong></p><p>In a sealed vessel, the mass before a change equals the mass after. Atoms rearrange; none are made and none are lost.</p></div></div>' });
  }
  function menu() {
    var demo = MKAdmin.isDemo(), prof = MKAdmin.isProf();
    var m = MKUI.modal({ title: 'Bench menu', narrow: true, html:
      '<form class="mk-field" id="nameForm"><label for="nameIn">Your name</label><input id="nameIn" maxlength="' + MK.NAME_MAX + '" autocomplete="off" spellcheck="false"><button type="submit" class="mk-key primary">SAVE NAME</button></form>' +
      '<div class="mk-menu"><button type="button" class="mk-key" data-demo-toggle>' + (demo ? 'EXIT DEMO' : 'DEMO MODE') + '</button><button type="button" class="mk-key" data-prof>' + (prof ? 'EXIT PROFESSOR' : 'PROFESSOR MODE') + '</button>' +
      '<button type="button" class="mk-key" id="saveBtn">SAVE / RESTORE</button><button type="button" class="mk-key" data-light>WATCH FIRST LIGHT</button>' +
      '<a class="mk-key" href="toys.html" data-go>ALL BENCH RUNS</a><a class="mk-key" href="checkrides.html" data-go>ALL ACID TESTS</a></div>' });
    var input = m.body.querySelector('#nameIn'); input.value = MK.name();
    m.body.querySelector('#nameForm').onsubmit = function (e) { e.preventDefault(); input.value = MK.setName(input.value); m.close(); MKUI.toast('Name filed: ' + MK.name()); };
    function mode(kind, on) { m.close(); if (on) { MKAdmin.setMode(''); location.reload(); } else MKAdmin.openDialog(kind); }
    m.body.querySelector('[data-demo-toggle]').onclick = function () { mode('demo', demo); };
    if (!MKAdmin.SHOW_DEMO_BUTTON) m.body.querySelector('[data-demo-toggle]').hidden = true;
    m.body.querySelector('[data-prof]').onclick = function () { mode('prof', prof); };
    m.body.querySelector('#saveBtn').onclick = function () { m.close(); MKSavePanel.open(); };
    m.body.querySelector('[data-light]').onclick = function () { m.close(); MKIntro.open(); };
  }
  function paintSound() { var on = MKUI.sound.on(), b = $('soundBtn'); b.textContent = on ? '🔊' : '🔇'; b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Sound on' : 'Sound off'); }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('button, a'); if (!t) return;
    MKUI.sound.tick();
    if (t.hasAttribute('data-batch')) select(+t.getAttribute('data-batch'), true);
    else if (t.id === 'introBtn') MKIntro.open();
    else if (t.id === 'backTop' || t.id === 'backBot') back();
    else if (t.id === 'menuBtn') menu();
    else if (t.id === 'soundBtn') { MKUI.sound.set(!MKUI.sound.on()); paintSound(); }
    else if (t.id === 'homeBtn') { MK.backTrail.clear(); var nx = nextItem(); selected = null; select(nx ? nx.n : 1, false); }
    else if (t.id === 'nbBtn') notebook();
    else if (t.id === 'appBtn') apparatus();
    else if (t.id === 'shelfBtn') shelf();
    else if (t.hasAttribute('data-card')) card();
    else if (t.id === 'up' || t.id === 'down') $('pane').scrollBy({ top: (t.id === 'up' ? -1 : 1) * $('pane').clientHeight * .7, behavior: 'smooth' });
  });

  function init() {
    var saved = MKCh.get(MK.ui().batch), nx = nextItem();
    selected = saved ? saved.n : nx ? nx.n : 1;
    paint();
    MK.on(function (type) { if (type === 'lessonDone') MKUI.toast('Bench File sealed · filed in your Lab Notebook'); paint(); });
    window.addEventListener('mk:mode', paint);
    window.addEventListener('mk:restore', paint);
    window.addEventListener('mk:name', paint);
    window.addEventListener('pageshow', function (e) { if (e.persisted) paint(); });
  }
  init();
})();
