# HeaterPak — Gas Heater Night Safety Checker (UX Concept)

Warm room. Silent gas.

HeaterPak is a gas heater night safety checker for Pakistan. December cold, sealed windows, heater on low all night — that is how carbon monoxide kills. HeaterPak checks tonight's setup before anyone sleeps, gives a safer night plan with honest sample costs, lists the warning signs and emergency steps, and spots the 8 winter myths.

**Live demo:** https://abbasmomand98-jpg.github.io/heaterpak-gas-heater-night-safety/
**Code:** https://github.com/abbasmomand98-jpg/heaterpak-gas-heater-night-safety
Behance case study: publishing today

## The sample story

Imran Sheikh, 36, Rawalpindi — wife and two children, bedroom windows sealed against the cold, gas heater left on low all night (sample household).

| Imran's night | HeaterPak |
|---|---|
| Sleeping with heater on (+40), windows/door sealed (+25), gas heater burning (+20), low pressure/load-shedding risk (+15) | **Risk 100/100 — DO NOT SLEEP** |
| Safer plan: pre-heat 30 min before bed while awake and ventilated, heater OFF at the valve before sleep, extra blanket | Warm room, safe night |
| Electric blanket 100W × 8h (sample) | 0.8 units/night · 24 units/month · **Rs 312/month** energy-only |
| Electric room heater 1,500W × 8h (sample) | 12 units/night · 360 units/month · **Rs 4,684/month** energy-only |

The blanket-vs-heater difference is Rs 4,372/month (sample, energy-only).

## Honesty note

The person and household figures are sample data (an illustrative proto-persona, not an interviewed participant), and the risk score is a UX design sample — **not medical or official advice. No score makes sleeping with a burning gas, coal or wood heater safe.** HeaterPak is an unofficial UX concept, not affiliated with OGRA, NDMA, Rescue 1122, SNGPL or SSGC.

Grounded facts used (checked 18 Dec 2026): 13 Dec 2026, a Murree hotel — one man died and others were hospitalised after suspected gas-heater suffocation (Rescue 1122; reports differ on the exact hospitalised count, so no exact number is given). 15 Dec 2026, Neelum Valley — two young men died of suspected suffocation after burning coal/heater material in a closed, unventilated room. Carbon monoxide is colourless and odourless, made when gas, coal or wood burns without enough oxygen; it can cause collapse, seizures and death. Warning signs: headache, dizziness, nausea, weakness, unusual sleepiness/confusion, easing outside. OGRA advises: never leave a gas heater running when you go to bed; keep rooms well ventilated (fresh air in, fumes out); service heaters; switch heaters/stoves off during gas load-shedding/low pressure (flame dies, knob stays open, gas returns unburned). NDMA winter advisory, 2 Dec 2026: avoid gas heaters/coal/wood/generators in poorly ventilated or enclosed spaces. Emergency: heater off if safe, windows/doors open, everyone into fresh air, call Rescue 1122 if anyone is drowsy, confused, breathless, fainted or won't wake; if you smell gas — no matches, no light switches, open doors/windows, close the main valve if safe, gas helpline 1199 (SNGPL/SSGC). Sample electricity rate for the cost comparison only: protected 101–200 units at Rs 13.01/unit energy charge (NEPRA S.R.O. 279(I)/2026, Dec 2026 context) — energy only, excludes fixed charge, taxes and adjustments; check your own bill.

## How it works

Pure HTML/CSS/JS, no frameworks, no build step. Open `index.html` and it runs.

- `data.js` — all canonical data in one place: the persona, checker factors, warning signs, emergency steps, helplines, the 8 traps, quiz, checklist and grounded facts. Every number on the page comes from here.
- `logic.js` — pure functions with no DOM access: `riskCheck(...)` (four factors → sample risk score + verdict, with sleeping-while-burning always DO NOT SLEEP), `costCalc(...)` and `compareCosts(...)` (watts × hours → units → energy-only cost), `scoreQuiz(...)`, `progress(...)`, and `rs(n)` rupee formatting. Because it is pure, Node can test it directly.
- `app.js` — page wiring only: tab switching, rendering checker/plan/emergency/spotter sections from the data, and handling clicks. "Today" is pinned to 2026-12-18 so the sample story stays stable.
- `index.html` / `style.css` — semantic sections per tab, ember `#C2410C` on warm ivory `#FFF7ED`, safe teal `#0F766E`, danger red `#DC2626`, dark `#1C1917`.
- `test.js` — unit tests for the logic and canonical math. Run `node test.js`.
- `dom-smoke.js` — a fake-DOM smoke test that loads the real `app.js`, simulates clicks, and checks the rendered figures. Run `node dom-smoke.js`.

## What you can learn from this project

- **Separate data, logic, and wiring.** Factors, traps and facts live in `data.js`, scoring and costs in `logic.js`, DOM in `app.js`. Update a helpline once and every tab agrees.
- **A hard rule can override a score.** The weighted score explains itself (40/25/20/15), but sleeping while a heater burns is always DO NOT SLEEP — the safety rule sits above the arithmetic, exactly as it should.
- **Design for the season.** The checker exists because it is mid-December: cold nights, sealed rooms, gas load-shedding. Local timing is a feature.
- **Honesty as UI.** "SAMPLE DATA", "energy-only", "not medical or official" and "no score makes it safe" are part of the interface, not fine print. Never fake a statistic — and never soften a safety rule for a nicer number.
- **One canonical story.** Imran's 100/100 night and the Rs 312 vs Rs 4,684 comparison anchor every screen, so the numbers never drift between pages.
- **A fake DOM can smoke-test real wiring.** `dom-smoke.js` builds just enough DOM to run `app.js` and click through it — no dependencies.

## Fork it

Fork this repo and adapt the pattern to your own local problem: swap `data.js` for your region's winter risks — coal stoves, generators indoors, kerosene heaters; keep the checker → plan → emergency → spotter structure; write your own canonical story with real, dated, labelled figures; and keep the honesty notes and the hard safety rule. If your town's pain is a warm room and silent gas — the pattern travels.

Available for new projects: abbasmomand98@gmail.com
