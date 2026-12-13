# Matter Kitchen · Chapter I CASS ASKS Checkride Plan

Version: M1 Phase 1 plan for approval · Dec 13, 2026 (ET) · PLAN ONLY: the full item bank (stems, generators, distractors, snark) is written after Alex approves this plan.

> **GATE:** Per the brief, the per-tier question plan is approved before full checkride items are written. Every anchor value below is re-computed by tools/math/ch1_check.py (127 checks, 0 failures).

## 1. Tier ladder and run rules

| Tier | Setting | Level | Pool | Draw / pass | Splash |
|---|---|---|---|---|---|
| 1 · Kitchen Bench | Colony kitchen and salt pans, everyday chemistry | Recognition and application by his own hand; formula never handed over | 8 | Draw 5, pass 4 | 100 °C, 1 atm |
| 2 · Foundry | Furnaces, ore, kilns and the rusting yard | Combine two principles or iterate one | 8 | Draw 4, pass 3 | 1,500 °C |
| 3 · Refinery | Pressure vessels, gas holders, quotas; passing stamps CLEAN WATER AND SALT as BATCH CERTIFIED | Creativity plus limits and hidden assumptions | 8 | Draw 3, pass 2 | 450 °C, 200 atm |
| 4 · Kiln / Reactor (CLOAKED) | Extreme heat and the edge of the nucleus | Cass argues back; cross-stack synthesis | 6 | Draw 3, pass 2 | 3,000 °C and up |

- Total pool: 30 items (8 / 8 / 8 / 6); pools are 1.6 to 2 times the run size so a retry is a fresh draw.
- Sequential unlock. Tier 4 shows as a dashed "?" tile labelled CLOAKED until a perfect tier-3 run.
- Fuel 100; one hint per question costs 25 and caps credit at 0.5. Units required on every answer (standing order in every stem). Whole-number answers use word units ("atoms", "balloons"). Tolerance ±3 % unless an item states otherwise.
- Seeded randomness (gen(R)) within the ranges below; 200-seed sanity per item; every distractor checked outside tolerance by the answer-key gate.
- Chapter tags: Chapter I is the first chapter, so there is no earlier chemistry chapter to combine. Harder tiers combine lessons within Chapter I (tagged "Ch I: I.2 + I.4") and lean on the physics stack (tagged "Ch I + BtS IV" or "Ch I + BtS VIII"). From Chapter II on, most tier-2 to tier-4 items draw on an earlier chapter.

## 2. Item plan by tier

### 2.1 Tier 1 · Kitchen Bench (8 items)

| id | fmt | Tags | What Avram does (anchor values; seeded ranges) | Type | heavy |
|---|---|---|---|---|---|
| k1 | tools | I.4 | Moles in a pot of water: 90.0 g → 5.00 mol (mass 36 to 180 g) | numeric | — |
| k2 | commit | I.1 | Commit: ice melts in a sealed jar, does the scale move? Then: 1.20 g magnesium burns open → 1.99 g (0.6 to 3.0 g) | numeric | — |
| k3 | tools | I.2 | Density of a seawater sample: 512.5 g in 500 mL → 1.025 g/mL (volume 100 to 1,000 mL) | numeric | — |
| k4 | tools | I.4 | Salt for the brine: 0.250 mol NaCl → 14.6 g (0.100 to 0.800 mol) | numeric | — |
| k5 | bug | I.1 | Find the bug: Mo's ledger says the sealed rust flask got heavier; tap the line and pick why (sealed means no air enters) | conceptual | — |
| k6 | tools | I.5 | Boyle: 3.0 L at 1.0 atm squeezed to 1.5 atm → 2.0 L (pressures 1.2 to 4.0 atm) | numeric | — |
| k7 | plan | I.2 | Plan the run: order the steps of a seawater still (fill, heat, cool the condenser, collect, dry the pan); two decoys (filter the salt out, cool the brine to crystallise) | conceptual | — |
| k8 | tools | I.3 | Oxygen paired with 3.0 g of hydrogen in water → 23.8 g (1.0 to 6.0 g) | numeric | — |

### 2.2 Tier 2 · Foundry (8 items)

| id | fmt | Tags | What Avram does (anchor values; seeded ranges) | Type | heavy |
|---|---|---|---|---|---|
| f1 | tools | I.1 + I.4 | Carbon dioxide from 36.0 g of charcoal burned → 131.9 g (12 to 60 g) | numeric | — |
| f2 | tools | I.5 | Charles: 2.00 L at 27 °C heated to 327 °C at constant pressure → 4.00 L (kelvin trap hidden) | numeric | — |
| f3 | plan | I.3 + I.4 | Plan the run: find a compound's formula from combustion masses (weigh, convert to moles, divide by smallest, round to whole numbers); decoys: divide masses directly, average the masses | conceptual | — |
| f4 | tools | I.1 + I.4 | Rust yard: 11.17 g iron rusts fully to Fe₂O₃ → 15.97 g (5 to 25 g) | numeric | 1 |
| f5 | commit | I.5 + I.4 | Commit: equal balloons of helium and carbon dioxide at the same T and P, which holds more particles? (equal) Then: mass ratio CO₂ : He → 11.0 (word unit "times") | numeric | — |
| f6 | tools | I.4 | Molecules in 1.00 g of water → 3.34 × 10²² (0.10 to 10.0 g) | numeric | 1 |
| f7 | bug | I.5 | Find the bug: Mo heats 4.0 L from 20 °C to 40 °C and writes 8.0 L (used Celsius). Fix: 4.27 L | numeric | — |
| f8 | mc | I.1 | Why does a burnt log weigh less than the log? Five options: correct (gases leave into the air) plus the four traps: close-but-no-cigar (water steams off), true-but-irrelevant (ash is mostly minerals), special case passed off as the law (only wet wood loses mass), goofy (heat weighs something). Follow-up: which assumption makes your answer true? | conceptual | — |

### 2.3 Tier 3 · Refinery (8 items, certifies the material)

| id | fmt | Tags | What Avram does (anchor values; seeded ranges) | Type | heavy |
|---|---|---|---|---|---|
| r1 | tools | I.3 + I.4 | Limiting reagent: 10.0 g hydrogen and 64.0 g oxygen make how much water? → 72.06 g (oxygen limits; never shown as a procedure) | numeric | 1 |
| r2 | tools | I.5 + BtS IV | Signal balloon: 20.0 m³ envelope, outside 10 °C, inside 90 °C, 1 atm; maximum payload → 5.49 kg (air molar mass given) | numeric | 1 |
| r3 | commit | I.5 | Commit: a sealed puck-shaped gas canister moves from a 20 °C locker to a −5 °C rink; predict the pressure direction and why, then watch the sim; hidden assumption: rigid container | conceptual | — |
| r4 | plan | I.4 + I.5 | Plan the run: weigh a gas to find its molar mass (evacuate and weigh the flask, fill, weigh, read T and P, compute n from PV = nRT, divide); decoys: weigh at different temperatures, skip evacuation | conceptual | — |
| r5 | commit | I.1 + I.4 | Commit: sealed vs open grate, which balance reading drops? Then: CO₂ escaping from 81.07 g of wood modelled as cellulose → 132.0 g | numeric | — |
| r6 | bug | I.3 | Find the bug: Mo calls the black glaze Cu₂O from 10.0 g Cu + 2.52 g O. Fix the formula (CuO), then: oxygen for 15.0 g copper as the red oxide → 1.89 g | numeric | — |
| r7 | tools | I.4 + I.5 | Mystery gas: 1.00 L at 25 °C and 1 atm weighs 1.31 g; molar mass → 32.1 g/mol (oxygen) | numeric | 1 |
| r8 | tools | I.2 + BtS IV | Distil 10.0 L of seawater starting at 15 °C → 26.1 MJ; then name the hidden assumption (no steam lost, all heat reaches the water) | numeric | — |

### 2.4 Tier 4 · Kiln / Reactor (CLOAKED, 6 items)

| id | fmt | Tags | What Avram does | Type | heavy |
|---|---|---|---|---|---|
| c1 | argue | I.1 + BtS VIII | Claim: "Mass is always conserved." Best stance: split (true for every balance in this kitchen; nuclear reactions and E = mc² show it is a very good approximation). Cass pushes back once. | conceptual | — |
| c2 | argue | I.3 + BtS VIII | Claim: "Dalton's atoms cannot be split." Best stance: split (unsplittable by chemistry, split by physics). | conceptual | — |
| c3 | argue | I.5 | Claim: "PV = nRT works for any gas." Best stance: split (fails at high pressure and low temperature). | conceptual | — |
| c4 | tools | I.1 + BtS VIII | Burning 162 g of wood releases 2.8 MJ (given). Mass lost to that energy, Δm = E / c² → 3.1 × 10⁻⁸ g. Then: could Lavoisier's balance see it? | numeric | 1 |
| c5 | argue | I.5 | Claim: "Chemists were fools to ignore Avogadro for 49 years." Best stance: split or concede (his idea lacked evidence and clashed with Dalton's atoms; Cannizzaro supplied the consistency). A goofy stance gets Cass's dry dismissal. | conceptual | — |
| c6 | commit | I.5 + BtS IV | Commit: at the same temperature, who is faster, helium or nitrogen? Then: speed ratio √(28.01 / 4.003) → 2.65 times (square root given as a tool) | numeric | 1 |

## 3. Format mix

| Format | Count | Items |
|---|---|---|
| Pick Your Tools (tools) | 14 | k1, k3, k4, k6, k8, f1, f2, f4, f6, r1, r2, r7, r8, c4 |
| Commit, Then See (commit) | 5 | k2, f5, r3, r5, c6 |
| Find the Bug (bug) | 3 | k5, f7, r6 |
| Plan the Run (plan) | 3 | k7, f3, r4 (requirement: at least 2) |
| Multiple Choice (mc) | 1 | f8 (rare, exactly four trap types) |
| Argue (argue) | 4 | c1, c2, c3, c5 (tier 4 only) |

Total items: 14 + 5 + 3 + 3 + 1 + 4 = 30. Commit items also carry a numeric part, which the calibration matrix counts as numeric.

## 4. Calibration matrix (numeric vs conceptual)

| Tier | Numeric | Conceptual | Numeric share | Target (Build the Suit) |
|---|---|---|---|---|
| 1 · Kitchen Bench | 6 | 2 | 75 % | 75 to 82 % |
| 2 · Foundry | 6 | 2 | 75 % | 75 to 82 % |
| 3 · Refinery | 6 | 2 | 75 % | 75 to 82 % |
| 4 · Kiln / Reactor | 2 | 4 | 33 % (67 % conceptual) | about 67 % conceptual |

## 5. Heavy-Math Quick Index (data flags only; never shown to Avram)

| Item | heavyNote |
|---|---|
| f4 | Two-step mole chain with a 4 : 2 coefficient ratio |
| f6 | Scientific notation with powers of ten (Avogadro constant) |
| r1 | Limiting reagent: two mole conversions and a comparison |
| r2 | Gas-law algebra across two temperatures in kelvin, density difference |
| r7 | Rearranging PV = nRT, then M = m / n |
| c4 | E = mc² with powers of ten |
| c6 | Square root of a mass ratio |

Borderline but unflagged (logged for the decision log): k8 (ratio scaling), f2 and f7 (kelvin conversion, one step), r5 (two-step chain with given molar masses), r8 (two-term energy sum).

## 6. Tier splash spec (pure HTML / Canvas, about 2.5 s)

| Tier | Gauge climbs to | Glow colour at peak | Molecule jostle | Extra |
|---|---|---|---|---|
| 1 · Kitchen Bench | 100 °C, 1 atm | warm orange from dull red | slow | steam wisps off a copper pot |
| 2 · Foundry | 1,500 °C | bright yellow | medium | furnace mouth glow |
| 3 · Refinery | 450 °C, pressure needle swings to 200 atm | orange-red | fast, crowded (high pressure) | second gauge for pressure |
| 4 · Kiln / Reactor | 3,000 °C and up | yellow-white | very fast | faint nucleus outline at the end (stack link to BtS VIII) |

- Glow colour follows blackbody order (red → orange → yellow → white): STACK LINK, Build the Suit.
- SKIP → button, tap anywhere, Space, Enter or Esc skips. prefers-reduced-motion shows one still frame. Flashes below 3 Hz. No video files, no external libraries.

## 7. Open questions on this plan (defaults used)

1. Pool of 30 items split 8 / 8 / 8 / 6 with the draw and pass rules above. Default: approve.
2. Chapter I tier 2 to 4 items combine Chapter I lessons and the physics stack instead of earlier chemistry chapters. Default: approve.
3. Tier 4 includes one E = mc² item (c4) tied to Build the Suit Chapter VIII; no nuclear chemistry beyond that. Default: approve (consistent with the M0 nucleus decision).
4. f8 is the chapter's only multiple-choice item. Default: keep exactly one.
