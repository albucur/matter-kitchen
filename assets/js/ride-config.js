/* Matter Kitchen · CASS ASKS tuning, all in one place. */
window.MK_RIDE_CONFIG = {
  fuel: 100, hintCost: 25, hintCap: 0.5,        // one hint per question costs 25 fuel and caps that question at 0.5
  tolDefault: 0.03,                              // ±3 % on numeric answers unless the item says otherwise
  splashMs: 2500,
  standing: 'Give units with every answer. A number without units is not an answer.',
  tiers: [
    { tier: 1, name: 'Kitchen Bench', setting: 'Colony kitchen, everyday chemistry', level: 'Recognition and application', draw: 5, pass: 4, tempC: 100, atm: 1, splash: '100 °C · 1 atm' },
    { tier: 2, name: 'Foundry', setting: 'Furnaces, ore and glass', level: 'Combine two principles or iterate one', draw: 4, pass: 3, tempC: 1500, atm: 1, splash: '1,500 °C' },
    { tier: 3, name: 'Refinery', setting: 'Pressure vessels, catalysts, quotas', level: 'Creativity plus limits and hidden assumptions', draw: 3, pass: 2, tempC: 450, atm: 200, splash: '450 °C · 200 atm', certifies: true },
    { tier: 4, name: 'Kiln / Reactor', setting: 'Extreme heat, plasma and the edge of the nucleus', level: 'The examiner argues back', draw: 3, pass: 2, tempC: 3000, atm: 1, splash: '3,000 °C and up', cloaked: true }
  ],
  credit: { clean: 1, partial: 0.5, wrong: 0 }
};
