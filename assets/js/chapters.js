/* Matter Kitchen · the Batch table (one place). Nine Batches and the Finale, THE GRAND BATCH.
   status: 'open' | 'soon'. built:false keeps Bench File links inert until that Batch ships.
   (Internal key "lessons" lists the Bench Files; the word never appears on screen.) */
(function () {
  var C = [
    { n: 1, roman: 'I', title: 'What Is Stuff?', status: 'open', built: true, icon: 'drop', zone: ['water'],
      material: 'Clean water and salt', jars: ['CLEAN WATER', 'SALT'],
      banner: 'assets/art/batch1/banner.webp', opener: 'assets/art/batch1/opener.webp', closer: 'assets/art/batch1/closer.webp',
      arc: 'The rain tank split overnight. There is one copper pot, one fire, the sea and six hours of daylight.',
      people: 'Lavoisier · Marie-Anne Paulze Lavoisier · Priestley · Proust · Dalton · Avogadro · Cannizzaro',
      lessons: [
        { f: 1, code: 'I.1', title: 'The Sealed Scale', toy: 'SEALED SCALE', field: 'The Leaky Ledger', thumb: 'assets/art/batch1/thumb-i1.webp' },
        { f: 2, code: 'I.2', title: 'Seawater Is a Crowd', toy: 'STILL & PAN', field: 'Sundown Ration', thumb: 'assets/art/batch1/thumb-i2.webp' },
        { f: 3, code: 'I.3', title: 'Fixed Ratios', toy: 'RATIO FORGE', field: 'Glaze Lab', thumb: 'assets/art/batch1/thumb-i3.webp' },
        { f: 4, code: 'I.4', title: 'Counting by Weighing', toy: 'MOLE COUNTER', field: 'Cargo Manifest', thumb: 'assets/art/batch1/thumb-i4.webp' },
        { f: 5, code: 'I.5', title: 'Air Has Weight', stretch: true, toy: 'BALLOON BENCH', field: 'Signal Balloon', thumb: 'assets/art/batch1/thumb-i5.webp' }
      ] },
    { n: 2, roman: 'II', title: 'The Outer Shell', status: 'open', built: true, icon: 'spectrum', zone: ['shelter'], material: 'The Element Map', jars: ['ELEMENT MAP'],
      banner: 'assets/art/batch2/banner.webp', opener: 'assets/art/batch2/opener.webp', closer: 'assets/art/batch2/closer.webp',
      arc: 'The survey crew brings back rocks nobody can name. A shelter needs the right ones.',
      people: 'Bunsen · Kirchhoff · Janssen · Lockyer · Ramsay · Mendeleev · Moseley · Aston · Soddy',
      lessons: [
        { f: 1, code: 'II.1', title: 'Same Name, Different Weight', toy: 'ISOTOPE SORTER', field: 'Two Coppers', thumb: 'assets/art/batch2/thumb-ii1.webp' },
        { f: 2, code: 'II.2', title: 'Fingerprints of Light', toy: 'SPECTRUM BENCH', field: 'Rock Without a Name', thumb: 'assets/art/batch2/thumb-ii2.webp' },
        { f: 3, code: 'II.3', title: 'The Gaps That Spoke', toy: 'CARD TABLE', field: 'Predict the Missing One', thumb: 'assets/art/batch2/thumb-ii3.webp' },
        { f: 4, code: 'II.4', title: 'Shell Stacker', toy: 'SHELL STACKER', field: 'Ion Forecast', thumb: 'assets/art/batch2/thumb-ii4.webp' },
        { f: 5, code: 'II.5', title: 'Size and Greed', stretch: true, toy: 'TREND PULLER', field: 'Mystery Jumps', thumb: 'assets/art/batch2/thumb-ii5.webp' }
      ] },
    { n: 3, roman: 'III', title: 'Sticking Together', status: 'open', built: true, icon: 'bond', zone: ['shelter', 'water'], material: 'Glass', jars: ['GLASS'],
      banner: 'assets/art/batch3/banner.webp', opener: 'assets/art/batch3/opener.webp', closer: 'assets/art/batch3/closer.webp',
      arc: 'Jars break, the water store needs vessels, and the beach is all sand.',
      people: 'G. N. Lewis · Pauling · the Braggs · Pliny',
      lessons: [
        { f: 1, code: 'III.1', title: 'The Tug-of-War', toy: 'BOND TUG', field: 'Rank the Pulls', thumb: 'assets/art/batch3/thumb-iii1.webp' },
        { f: 2, code: 'III.2', title: 'Why Salt Cracks', toy: 'LATTICE BENCH', field: 'Label the Jars', thumb: 'assets/art/batch3/thumb-iii2.webp' },
        { f: 3, code: 'III.3', title: 'Why Metal Bends', toy: 'METAL PRESS', field: 'Pick the Stock', thumb: 'assets/art/batch3/thumb-iii3.webp' },
        { f: 4, code: 'III.4', title: 'Sand Into Glass', toy: 'FLUX FURNACE', field: 'Furnace Order', thumb: 'assets/art/batch3/thumb-iii4.webp' },
        { f: 5, code: 'III.5', title: 'The Bond Ledger', stretch: true, toy: 'BOND LEDGER', field: 'Fuel Audit', thumb: 'assets/art/batch3/thumb-iii5.webp' }
      ] },
    { n: 4, roman: 'IV', title: 'Shape Is Everything', status: 'open', built: true, icon: 'soap', zone: ['health'], material: 'Soap', jars: ['SOAP'],
      banner: 'assets/art/batch4/banner.webp', opener: 'assets/art/batch4/opener.webp', closer: 'assets/art/batch4/closer.webp',
      arc: 'Sickness is moving through the colony, water alone will not lift grease, and the steps are iced.',
      people: 'Gillespie · Nyholm · Agnes Pockels',
      lessons: [
        { f: 1, code: 'IV.1', title: 'Electron Pairs Push', toy: 'PAIR PUSHER', field: 'Shape Call', thumb: 'assets/art/batch4/thumb-iv1.webp' },
        { f: 2, code: 'IV.2', title: 'The Weird Water Molecule', toy: 'HEATING CURVE', field: 'Thaw Budget', thumb: 'assets/art/batch4/thumb-iv2.webp' },
        { f: 3, code: 'IV.3', title: 'Like Dissolves Like', toy: 'DISSOLVE TANK', field: 'Ward Saline', thumb: 'assets/art/batch4/thumb-iv3.webp' },
        { f: 4, code: 'IV.4', title: 'The Crowd Changes the Rules', toy: 'FREEZE STEPS', field: 'Steps at Minus Six', thumb: 'assets/art/batch4/thumb-iv4.webp' },
        { f: 5, code: 'IV.5', title: 'Two-Faced Molecules', stretch: true, toy: 'SOAP BENCH', field: 'Scrub Trial', thumb: 'assets/art/batch4/thumb-iv5.webp' }
      ] },
    { n: 5, roman: 'V', title: 'Downhill', status: 'open', built: true, icon: 'anvil', zone: ['shelter'], material: 'Iron and steel', jars: ['IRON & STEEL'],
      banner: 'assets/art/batch5/banner.webp', opener: 'assets/art/batch5/opener.webp', closer: 'assets/art/batch5/closer.webp',
      arc: 'The shelter needs nails and beams. The cliff has red ore and the forest has char.',
      people: 'Richter · Lavoisier · Laplace · Hess · Boltzmann · Gibbs · Darby · Ellingham',
      lessons: [
        { f: 1, code: 'V.1', title: 'Who Runs Out First', toy: 'LIMITING LINE', field: 'Nail Order', thumb: 'assets/art/batch5/thumb-v1.webp' },
        { f: 2, code: 'V.2', title: 'Keeping Score of Heat', toy: 'CALORIMETER', field: 'Fuel Trial', thumb: 'assets/art/batch5/thumb-v2.webp' },
        { f: 3, code: 'V.3', title: 'Every Road, Same Height', toy: 'HESS LADDER', field: 'Missing Rung', thumb: 'assets/art/batch5/thumb-v3.webp' },
        { f: 4, code: 'V.4', title: 'The Messy Side', toy: 'SHUFFLE BOX', field: 'Will It Go', thumb: 'assets/art/batch5/thumb-v4.webp' },
        { f: 5, code: 'V.5', title: 'Stealing Oxygen', stretch: true, toy: 'FURNACE', field: 'Smelt Plan', thumb: 'assets/art/batch5/thumb-v5.webp' }
      ] },
    { n: 6, roman: 'VI', title: 'Speed Limits', status: 'open', built: true, icon: 'wheat', zone: ['food'], material: 'Ammonia and fertiliser', jars: ['FERTILISER'],
      banner: 'assets/art/batch6/banner.webp', opener: 'assets/art/batch6/opener.webp', closer: 'assets/art/batch6/closer.webp',
      arc: 'The soil is spent and the seed store will not last. The air above the field is four fifths nitrogen.',
      people: 'Le Chatelier · Crookes · Haber · Bosch · Mittasch · Le Rossignol · Arrhenius',
      lessons: [
        { f: 1, code: 'VI.1', title: 'Collisions', toy: 'COLLISION CHAMBER', field: 'Find the Order', thumb: 'assets/art/batch6/thumb-vi1.webp' },
        { f: 2, code: 'VI.2', title: 'The Hill', toy: 'HILL AND HEAT', field: 'Cold Store', thumb: 'assets/art/batch6/thumb-vi2.webp' },
        { f: 3, code: 'VI.3', title: 'A Shortcut Over the Hill', toy: 'CATALYST RACK', field: 'Pick the Catalyst', thumb: 'assets/art/batch6/thumb-vi3.webp' },
        { f: 4, code: 'VI.4', title: 'The Count Pushes Back', toy: 'EQUILIBRIUM TANK', field: 'Balance the Tank', thumb: 'assets/art/batch6/thumb-vi4.webp' },
        { f: 5, code: 'VI.5', title: 'Bread From Air', stretch: true, toy: 'PLANT BOARD', field: 'Run the Plant', thumb: 'assets/art/batch6/thumb-vi5.webp' }
      ] },
    { n: 7, roman: 'VII', title: 'Acids and Bases', status: 'open', built: true, icon: 'flask', zone: ['health', 'food'], material: 'Skin-safe soap and kitchen ferments', jars: ['MILD SOAP', 'FERMENTS'],
      banner: 'assets/art/batch7/banner.webp', opener: 'assets/art/batch7/opener.webp', closer: 'assets/art/batch7/closer.webp',
      arc: 'The soap stings, food spoils, and the infirmary needs steady conditions.',
      people: 'Lavoisier · Davy · Arrhenius · Brønsted · Lowry · Lewis · Sørensen · Beckman · Joseph · Pasteur · Buchner',
      lessons: [
        { f: 1, code: 'VII.1', title: 'What Makes It Sour?', toy: 'PROTON PASS', field: 'Donor and Taker', thumb: 'assets/art/batch7/thumb-vii1.webp' },
        { f: 2, code: 'VII.2', title: 'A Ladder of Tens', toy: 'DILUTION LADDER', field: 'Mild Enough', thumb: 'assets/art/batch7/thumb-vii2.webp' },
        { f: 3, code: 'VII.3', title: 'Strong Is Not Concentrated', toy: 'LAMP JARS', field: 'Four Jars', thumb: 'assets/art/batch7/thumb-vii3.webp' },
        { f: 4, code: 'VII.4', title: 'The Shock Absorber', toy: 'BUFFER BATH', field: 'Infirmary Buffer', thumb: 'assets/art/batch7/thumb-vii4.webp' },
        { f: 5, code: 'VII.5', title: 'The Turning Point', stretch: true, toy: 'TITRATION STAND', field: 'Unknown Sour', thumb: 'assets/art/batch7/thumb-vii5.webp' }
      ] },
    { n: 8, roman: 'VIII', title: 'Electron Traffic', status: 'open', built: true, icon: 'battery', zone: ['power'], material: 'Batteries and hull protection', jars: ['BATTERY', 'HULL GUARD'],
      banner: 'assets/art/batch8/banner.webp', opener: 'assets/art/batch8/opener.webp', closer: 'assets/art/batch8/closer.webp',
      arc: 'The radio is dead and the iron fittings on the boat are rotting.',
      people: 'Galvani · Volta · Davy · Faraday · Whewell · Hall · Héroult · Julia Hall',
      lessons: [
        { f: 1, code: 'VIII.1', title: 'Follow the Electron', toy: 'ELECTRON TRACKER', field: 'Balance the Traffic', thumb: 'assets/art/batch8/thumb-viii1.webp' },
        { f: 2, code: 'VIII.2', title: 'Who Wants Them More?', toy: 'METAL LADDER', field: 'Ladder Detective', thumb: 'assets/art/batch8/thumb-viii2.webp' },
        { f: 3, code: 'VIII.3', title: 'The Pile', toy: 'CELL BUILDER', field: 'Wake the Radio', thumb: 'assets/art/batch8/thumb-viii3.webp' },
        { f: 4, code: 'VIII.4', title: 'Running It Backwards', toy: 'PLATING BATH', field: 'Plating Run', thumb: 'assets/art/batch8/thumb-viii4.webp' },
        { f: 5, code: 'VIII.5', title: 'The Sacrificial Shield', stretch: true, toy: 'HULL BENCH', field: 'Refit Plan', thumb: 'assets/art/batch8/thumb-viii5.webp' }
      ] },
    { n: 9, roman: 'IX', title: 'Long Chains and Molecules That Heal', status: 'open', built: true, icon: 'chain', zone: ['food', 'shelter', 'health'], material: 'Fibres and medicine', jars: ['FIBRES', 'MEDICINE'],
      banner: 'assets/art/batch9/banner.webp', opener: 'assets/art/batch9/opener.webp', closer: 'assets/art/batch9/closer.webp',
      arc: 'Nets and ropes are failing, and an infection is spreading.',
      people: 'Wöhler · Staudinger · Carothers · Kwolek · Fleming · Florey · Chain · Heatley · Hodgkin · Elion · Hitchings',
      lessons: [
        { f: 1, code: 'IX.1', title: "Carbon's Four Arms", toy: 'ISOMER BUILDER', field: 'All the Wirings', thumb: 'assets/art/batch9/thumb-ix1.webp' },
        { f: 2, code: 'IX.2', title: 'Handles', toy: 'HANDLE SNAP', field: 'Guess the Handle', thumb: 'assets/art/batch9/thumb-ix2.webp' },
        { f: 3, code: 'IX.3', title: 'Giant Chains', toy: 'CHAIN LOOM', field: 'Rope Spec', thumb: 'assets/art/batch9/thumb-ix3.webp' },
        { f: 4, code: 'IX.4', title: 'Lock and Key', toy: 'EXTRACTION FUNNEL & DOCKING BAY', field: 'Purify and Fit', thumb: 'assets/art/batch9/thumb-ix4.webp' },
        { f: 5, code: 'IX.5', title: 'Seeing, Then Designing', stretch: true, toy: 'DIFFRACTION BENCH', field: 'One Change at a Time', thumb: 'assets/art/batch9/thumb-ix5.webp' }
      ] },
    { n: 10, roman: 'F', title: 'The Grand Batch', finale: true, status: 'open', built: true, icon: 'hospital', zone: ['water', 'food', 'shelter', 'power', 'health'], material: 'Field hospital', jars: ['FIELD HOSPITAL'],
      banner: 'assets/art/finale/banner.webp', opener: 'assets/art/finale/opener.webp', closer: 'assets/art/finale/closer.webp',
      arc: 'A storm, casualties on the way, and only rock, air and seawater. Opens when all nine Batches are sealed.',
      people: 'Semmelweis · Meitner · Frisch · Molina · Rowland',
      lessons: [
        { f: 1, code: 'F.1', title: 'The Blank Run', toy: 'DOMINO BOARD', field: 'Order of Collapse', thumb: 'assets/art/finale/thumb-f1.webp' },
        { f: 2, code: 'F.2', title: 'The Final Acid Test', toy: 'HOSPITAL PLANNER', field: 'Emergency Ledger', thumb: 'assets/art/finale/thumb-f2.webp' },
        { f: 3, code: 'F.3', title: 'Still on the Bench', stretch: true, toy: 'OPEN FRONTIER BENCH', field: 'First Experiment Card', thumb: 'assets/art/finale/thumb-f3.webp' }
      ] }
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
