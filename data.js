// HeaterPak canonical data. Facts checked 18 Dec 2026 (OGRA / NDMA guidance,
// Dec 2026 incident reports, NEPRA sample rate — labelled wherever shown).
// Persona and household figures are labelled sample data.
const HeaterPakData = {
  today: "2026-12-18",
  persona: { name: "Imran Sheikh", age: 36, city: "Rawalpindi", household: "wife + two children" },
  canonical: {
    riskScore: 100,
    blanketWatts: 100, heaterWatts: 1500, hours: 8, nights: 30,
    rate: 13.01, // Rs/unit, protected 101-200 units, energy charge only (sample)
    blanketUnitsNight: 0.8, blanketUnitsMonth: 24,
    blanketCostExact: 312.24, blanketCost: 312,
    heaterUnitsNight: 12, heaterUnitsMonth: 360,
    heaterCostExact: 4683.60, heaterCost: 4684,
    costDiff: 4372
  },
  // Tonight checker factors. Weights are a UX design sample, NOT medical or
  // official. Imran's sample night hits all four: 40 + 25 + 20 + 15 = 100.
  factors: [
    { id: "sleeping", label: "Sleeping with heater on", points: 40,
      sub: "OGRA: never leave a gas heater running when you go to bed" },
    { id: "sealed", label: "Windows / door sealed", points: 25,
      sub: "no fresh air in, no fumes out" },
    { id: "burning", label: "Gas heater burning", points: 20,
      sub: "burning without enough oxygen makes carbon monoxide" },
    { id: "lowPressure", label: "Low pressure / load-shedding risk", points: 15,
      sub: "flame dies, knob stays open, gas returns unburned" }
  ],
  signs: [
    "Headache that eases outside",
    "Dizziness",
    "Nausea",
    "Weakness",
    "Unusual sleepiness or confusion",
    "Collapse, seizures — carbon monoxide can kill"
  ],
  emergency: [
    "Heater off — only if it is safe to reach",
    "Open windows and doors",
    "Everyone into fresh air, outside the room",
    "Call Rescue 1122 if anyone is drowsy, confused, breathless, fainted or won't wake",
    "Gas smell? No matches, no light switches — open doors/windows, close the main valve if safe, call the gas helpline 1199 (SNGPL/SSGC)"
  ],
  helplines: [
    "Rescue: 1122",
    "Gas helpline (SNGPL/SSGC): 1199"
  ],
  traps: [
    { title: "Low flame all night", fix: "Low is not safe. OGRA: never leave a gas heater running when you go to bed — turn it off at the valve." },
    { title: "\"We'll smell it\"", fix: "Carbon monoxide is colourless and odourless. There is no smell to warn you." },
    { title: "One small window is enough", fix: "Rooms need real ventilation — fresh air in, fumes out. And still: heater off before sleep." },
    { title: "Coal angeethi is natural / safe", fix: "Coal burning in a closed room makes carbon monoxide too. NDMA: avoid coal in poorly ventilated spaces." },
    { title: "Heater went out, so it's safe", fix: "During load-shedding the flame dies but the knob stays open. When gas returns, it returns unburned. Switch heaters off." },
    { title: "Headache = flu, sleep it off", fix: "Headache, dizziness, nausea and unusual sleepiness can be carbon monoxide. Get into fresh air; call 1122 if it is bad." },
    { title: "Sealing door gaps with towels", fix: "Sealing the room traps fumes inside. Ventilation is the protection, not the problem." },
    { title: "Hotel room heater left on", fix: "Ask staff how the heater works, ventilate the room, and switch it off before you sleep." }
  ],
  quiz: [
    { q: "Carbon monoxide has a strong smell, so you will notice it.", a: false, why: "Trap #2 — carbon monoxide is colourless and odourless." },
    { q: "OGRA advises never leaving a gas heater running when you go to bed.", a: true, why: "Pre-heat while awake and ventilated, then heater OFF at the valve before sleep." },
    { q: "A coal angeethi in a closed room is natural and safe.", a: false, why: "Trap #4 — coal without enough oxygen makes carbon monoxide. NDMA warned on 2 Dec 2026." },
    { q: "If the heater flame dies in load-shedding, switch the heater off.", a: true, why: "Trap #5 — the knob stays open and gas can return unburned." },
    { q: "A headache and unusual sleepiness in a heated closed room can be warning signs.", a: true, why: "Trap #6 — headache, dizziness, nausea, weakness, sleepiness/confusion, easing outside." },
    { q: "Sealing door gaps with towels makes a heated room safer.", a: false, why: "Trap #7 — sealing traps fumes. Keep rooms well ventilated." },
    { q: "If you smell gas, flip the light switch on to look for the leak.", a: false, why: "No matches, no light switches. Open doors/windows, close the main valve if safe, call 1199." },
    { q: "Someone drowsy, confused or won't wake: fresh air and call Rescue 1122.", a: true, why: "Heater off if safe, windows/doors open, everyone into fresh air, call 1122." }
  ],
  checklist: [
    "Pre-heat the room 30 minutes before bed, while awake",
    "Keep the room ventilated while the heater runs — fresh air in, fumes out",
    "Heater OFF at the valve before sleep — every night",
    "Extra blanket instead of a burning heater",
    "Switch heaters/stoves off during gas load-shedding or low pressure",
    "Service the heater; know 1122 (Rescue) and 1199 (gas helpline)"
  ],
  facts: [
    "13 Dec 2026, Murree hotel: one man died and others were hospitalised after suspected gas-heater suffocation (Rescue 1122)",
    "15 Dec 2026, Neelum Valley: two young men died of suspected suffocation after burning coal/heater material in a closed, unventilated room",
    "Carbon monoxide is colourless and odourless; it is made when gas, coal or wood burns without enough oxygen",
    "OGRA: never leave a gas heater running when you go to bed; keep rooms well ventilated; service heaters",
    "OGRA: switch heaters/stoves off during gas load-shedding/low pressure — flame dies, knob stays open, gas returns unburned",
    "NDMA winter advisory, 2 Dec 2026: avoid gas heaters/coal/wood/generators in poorly ventilated or enclosed spaces",
    "Warning signs: headache, dizziness, nausea, weakness, unusual sleepiness/confusion — easing outside",
    "Emergency: heater off if safe, windows/doors open, everyone into fresh air, call Rescue 1122; gas smell — no matches or light switches, call 1199",
    "Sample electricity rate: protected 101-200 units at Rs 13.01/unit energy charge (NEPRA S.R.O. 279(I)/2026) — energy only, excludes fixed charge, taxes and adjustments; check your own bill"
  ]
};
if (typeof module !== "undefined") module.exports = HeaterPakData;
