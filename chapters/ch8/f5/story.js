/* Matter Kitchen · Bench File VIII.5 · The Sacrificial Shield. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = {"crisis": "You cannot keep the sea off the boat’s hull. Can you choose what the salt water eats instead?"};
(function () {
  var A = '../../../assets/art/ch8/';
  function P(i, alt, lines) { return { img: A + 'f5-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Saltmarsh boat hull with orange rust streaks along the steel waterline fittings", [["n", "SALTMARSH SLIPWAY · THE ROTTING HULL."], ["a", "We woke the radio, but the harbour boat’s iron fittings are flaking apart. You cannot dry out the ocean."], ["v", "No — so choose what the ocean eats."]]),
    P(2, "Close-up of a water drop on iron acting as a short-circuited corrosion cell", [["v", "Rust is a short-circuited galvanic cell. Iron loses electrons at the anode (Fe → Fe²⁺ + 2e⁻); dissolved oxygen takes them at the cathode, forming Fe(OH)₂ and then rust."]]),
    P(3, "Painted steel plate with a deep scratch showing concentrated pitting at the bare spot", [["a", "Just paint the steel, right?"], ["v", "Paint slows it down — until a dock bump scratches it. A tiny exposed anode tied to a wide oxygen-fed cathode drills a deep pit right at the scratch."]]),
    P(4, "Zinc anode block bolted tightly to a steel hull, sending electrons into the iron", [["v", "Bolt a zinc block directly to the steel. Zinc sits at −0.76 V, below iron’s −0.44 V. Zinc becomes the anode and feeds electrons into the iron, forcing the whole steel hull to be the cathode."]]),
    P(5, "Ice hockey enforcer and volleyball blocker icons paired with zinc shielding iron", [["a", "Like an ice-hockey enforcer taking the hits so the scorer stays clean — or a volleyball blocker absorbing the spike."], ["v", "That is why marine engineers call it a sacrificial anode."]]),
    P(6, "Faraday consumption meter comparing zinc block lifetime on bare steel versus painted steel", [["v", "Faraday’s law still runs the clock. Bare steel draws heavy current and eats zinc fast; paint plus zinc drops the current so one or two blocks easily outlast a 180-day season."]]),
    P(7, "Hull cross-section showing good electrical bond and coverage zone around zinc blocks", [["f", "Can you just drop a zinc block in the bilge bucket?"], ["v", "No. It needs a tight metal-to-metal bolt and shared seawater path, and enough area for the hull current."]]),
    P(8, "1824 Royal Navy copper hull with zinc protector blocks covered in barnacles and seaweed", [["v", "In 1824 Humphry Davy bolted zinc and iron blocks to Royal Navy copper hulls. The copper stayed spotless — and ships slowed to a crawl because barnacles and weed moved right in!"], ["a", "Without slow copper ions poisoning the weed, the ocean grew a garden on the keel."]]),
    P(9, "Repaired Saltmarsh boat riding clean with radio lamp lit and MATERIAL UNLOCKED stamp", [["n", "MATERIAL UNLOCKED · BATTERIES AND HULL PROTECTION."], ["v", "Every fix has a side effect, and now you know how to calculate both. The radio is lit and the hull is riding clean."]]),
    P(10, "Hull Bench preview showing hull coating toggle, scratch switch and sacrificial zinc blocks", [["v", "Step to the Hull Bench: pick coating and zinc blocks so the hull survives a full 180-day season at minimum cost."], ["a", "Let’s refit the boat."]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: "VIII.5 · THE SACRIFICIAL SHIELD" },
      { tag: "NEW FEATURE", t: "Corrosion is a short-circuited cell; cathodic protection makes the steel the cathode." },
      { tag: "THE NUMBERS", t: "2 Fe + O₂ + 2 H₂O → 2 Fe(OH)₂; Zn (−0.76 V) sacrifices for Fe (−0.44 V)." },
      { tag: "HISTORY", t: "Davy (1824) saved Royal Navy copper hulls — and accidentally invited barnacles." },
      { tag: "MATERIAL", t: "UNLOCKED · Batteries and hull protection (POWER)." },
      { tag: "NEXT", t: "Acid Test VIII · Cass Asks, then Batch IX." }
    ],
    unlock: { title: "BENCH RUN ONLINE", progress: "bench file progress 5 of 5", online: "Hull Bench lets you test bare vs painted hulls, scratches and sacrificial zinc blocks.", offline: "SEALED · finish VIII.5 to open its Bench Run." }
  };
})();
