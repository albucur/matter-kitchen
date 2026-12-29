/* Matter Kitchen · Bench File VI.1 · Collisions. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = {"crisis": "The soil is spent and the seed store will not last. The air above the field is mostly nitrogen, and the sealed flask of nitrogen and hydrogen does nothing at all. Why?"};
(function () {
  var A = '../../../assets/art/ch6/';
  function P(i, alt, lines) { return { img: A + 'f1-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "The silent mixture: a sealed flask of nitrogen and hydrogen over a pale, spent field; nothing is happening", [["n", "SEED STORE REPORT: SOIL SPENT. FERTILISER: NONE."], ["v", "The air over that field is 78% nitrogen, {NAME}. Nitrogen and hydrogen would make ammonia downhill. The flask sits there."], ["f", "So I shake it?"]]),
    P(2, "Molecules in the flask collide billions of times a second, shown as many motion arrows, but no ammonia forms", [["v", "Molecules in there collide billions of times a second."], ["a", "Then why is there no ammonia?"], ["v", "Because a collision is only an attempt."]]),
    P(3, "Two nitrogen molecules meet head-on with the right facing but too little energy and bounce apart", [["v", "Two molecules can meet with the right facing and still be too gentle."], ["a", "So they just bounce."]]),
    P(4, "Two molecules meet with plenty of energy but the wrong facing, so no reaction happens", [["v", "Or they hit hard from the wrong side."], ["a", "Like a puck hitting the net from behind. Loud, and no goal."]]),
    P(5, "A successful collision: enough energy and the right facing, and bonds begin to rearrange toward ammonia", [["v", "A reaction needs enough energy and the right facing, both at once."], ["f", "Two rules. I usually manage one."]]),
    P(6, "Turn up crowding: a dilute box and a crowded box of the same size, the crowded one has more collisions", [["v", "More crowded means more collisions each second, so more successful ones."], ["a", "Concentration up, rate up."]]),
    P(7, "Turn up speed: at higher temperature molecules move faster and hit harder, so more collisions succeed", [["v", "Warmer molecules move faster and hit harder."], ["a", "So more of the hits clear the bar, not just more hits."], ["v", "Like drums: tempo and force are different things."]]),
    P(8, "Count hits against successful hits: of many collisions only a small share have enough energy and the right facing", [["n", "EXAMPLE COUNT: 10,000 HITS. 640 ENERGETIC ENOUGH. 96 ALSO FACING RIGHT."], ["v", "Rate counts only the successful ones."]]),
    P(9, "Powder against lump: a lump has little surface, a powder of the same mass has much more surface exposed", [["a", "Kindling catches before a log does."], ["v", "Same mass, far more surface. More places to collide."]]),
    P(10, "Rate law found by experiment: three runs with concentrations and measured rates, orders come from the data", [["v", "A rate law, rate = k [A]ᵐ [B]ⁿ, gets its orders from experiment, not from the balanced equation."], ["a", "Change one concentration at a time and watch the rate."], ["f", "Science. One knob. I can respect that."]])
  ];
  window.MK_NOTES = {
  "lines": [
    {
      "v": "VI.1 · COLLISIONS"
    },
    {
      "tag": "NEW FEATURE",
      "t": "A reaction needs a collision with enough energy and the right facing."
    },
    {
      "tag": "THE NUMBERS",
      "t": "Rate rises with concentration, surface area and temperature."
    },
    {
      "tag": "KEPT / FIX",
      "t": "rate = k [A]ᵐ [B]ⁿ: the orders come from data."
    },
    {
      "tag": "LEDGER",
      "t": "First-order half-life: t½ = ln 2 ÷ k."
    },
    {
      "tag": "NEXT",
      "t": "VI.2, the hill."
    }
  ],
  "unlock": {
    "title": "BENCH RUN ONLINE",
    "progress": "bench file progress 1 of 5",
    "online": "The Collision Chamber can count hits that work.",
    "offline": "SEALED · finish VI.1 to open its Bench Run."
  }
};
})();
