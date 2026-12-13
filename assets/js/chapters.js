/* Matter Kitchen · chapter table (one place). status: 'open' | 'building' | 'soon'.
   built:false keeps lesson links inert until the chapter's pages ship. */
(function () {
  var C = [
    { n: 1, roman: 'I', title: 'What Is Stuff?', status: 'open', built: true, icon: 'drop', zone: ['water'],
      material: 'Clean water and salt', jars: ['CLEAN WATER', 'SALT'],
      people: 'Lavoisier · Marie-Anne Paulze Lavoisier · Priestley · Proust · Dalton · Avogadro · Cannizzaro',
      lessons: [
        { f: 1, code: 'I.1', title: 'The Sealed Scale', toy: 'SEALED SCALE', field: 'The Leaky Ledger' },
        { f: 2, code: 'I.2', title: 'Seawater Is a Crowd', toy: 'STILL & PAN', field: 'Sundown Ration' },
        { f: 3, code: 'I.3', title: 'Fixed Ratios', toy: 'RATIO FORGE', field: 'Glaze Lab' },
        { f: 4, code: 'I.4', title: 'Counting by Weighing', toy: 'MOLE COUNTER', field: 'Cargo Manifest' },
        { f: 5, code: 'I.5', title: 'Air Has Weight', stretch: true, toy: 'BALLOON BENCH', field: 'Signal Balloon' }
      ] },
    { n: 2, roman: 'II', title: 'The Outer Shell', status: 'soon', icon: 'spectrum', zone: ['shelter'], material: 'The Element Map', jars: ['ELEMENT MAP'],
      people: 'Bunsen · Kirchhoff · Mendeleev · Moseley', lessons: ['Fingerprints of Light', "Mendeleev's Gaps", "Moseley's Numbers", 'Shell Stacker', 'Size and Greed'] },
    { n: 3, roman: 'III', title: 'Sticking Together', status: 'soon', icon: 'bond', zone: ['shelter', 'water'], material: 'Glass', jars: ['GLASS'],
      people: 'G. N. Lewis · Pauling', lessons: ['The Tug-of-War', 'Why Salt Cracks', 'Why Metal Bends', 'Sand Into Glass', 'The Bond Ledger'] },
    { n: 4, roman: 'IV', title: 'Shape Is Everything', status: 'soon', icon: 'soap', zone: ['health'], material: 'Soap', jars: ['SOAP'],
      people: 'Gillespie · Nyholm · Agnes Pockels', lessons: ['Electron Pairs Push', 'The Weird Water Molecule', 'Like Dissolves Like', 'Two-Faced Molecules', 'The Lye Problem'] },
    { n: 5, roman: 'V', title: 'Downhill', status: 'soon', icon: 'anvil', zone: ['shelter'], material: 'Iron and steel', jars: ['IRON & STEEL'],
      people: 'Gibbs · Clausius · Darby', lessons: ['Which Way Is Downhill?', 'The Messy Side', "Gibbs' Ledger", 'Stealing Oxygen', 'Carbon Just Right'] },
    { n: 6, roman: 'VI', title: 'Speed Limits', status: 'soon', icon: 'wheat', zone: ['food'], material: 'Ammonia and fertiliser', jars: ['FERTILISER'],
      people: 'Haber · Bosch', lessons: ['Collisions', 'The Hill', 'Shortcut Over the Hill', 'Count Equilibrium Pushes Back', 'Bread From Air'] },
    { n: 7, roman: 'VII', title: 'Electron Traffic', status: 'soon', icon: 'battery', zone: ['power'], material: 'Batteries', jars: ['BATTERY'],
      people: 'Galvani · Volta · Davy · Faraday', lessons: ['Baron Rust', 'Who Wants Electrons More?', 'The Pile', 'Running It Backwards', 'The Sacrificial Shield'] },
    { n: 8, roman: 'VIII', title: 'Long Chains', status: 'soon', icon: 'chain', zone: ['food', 'shelter'], material: 'Polymers and fibres', jars: ['FIBRES'],
      people: 'Wöhler · Kekulé · Staudinger · Carothers', lessons: ["Carbon's Four Arms", 'Rings and Handles', 'No Life Force Required', 'Giant Molecules', 'Stronger Than Steel'] },
    { n: 9, roman: 'IX', title: 'Molecules That Heal', status: 'soon', icon: 'cross', zone: ['health'], material: 'Medicine', jars: ['MEDICINE'],
      people: 'Stone · Fleming · Florey · Chain · Heatley · Hodgkin', lessons: ['Willow Bark', 'Lock and Key', 'Seeing With X-rays', 'Designing on Purpose', 'The Arms Race'] },
    { n: 10, roman: 'F', title: 'Finale · The All-Up', status: 'soon', icon: 'hospital', zone: ['water', 'food', 'shelter', 'power', 'health'], material: 'Field hospital', jars: [],
      people: 'Every earlier figure · Lise Meitner (STOREROOM)', lessons: ['KILL ONE RULE', 'ALL-UP SYNTHESIS', 'UNFINISHED BLUEPRINTS'] }
  ];
  var ZONES = [
    { id: 'water', label: 'WATER' }, { id: 'food', label: 'FOOD' }, { id: 'shelter', label: 'SHELTER' },
    { id: 'power', label: 'POWER' }, { id: 'health', label: 'HEALTH' }
  ];
  function get(n) { for (var i = 0; i < C.length; i++) if (C[i].n === n) return C[i]; return null; }
  function roman(n) { var c = get(n); return c ? c.roman : String(n); }
  window.MK_CHAPTERS = C;
  window.MK_ZONES = ZONES;
  window.MKCh = { list: C, zones: ZONES, get: get, roman: roman };
})();
