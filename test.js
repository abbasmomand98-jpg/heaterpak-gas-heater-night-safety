// HeaterPak unit tests — node test.js
const D = require("./data.js");
const L = require("./logic.js");
let n = 0;
function eq(actual, expected, msg) {
  n++;
  if (actual !== expected) { console.error("FAIL:", msg, "got", actual, "want", expected); process.exit(1); }
}
function ok(cond, msg) { n++; if (!cond) { console.error("FAIL:", msg); process.exit(1); } }

// Canonical checker math: 40 + 25 + 20 + 15 = 100
eq(40 + 25 + 20 + 15, 100, "weights sum to 100");
eq(D.canonical.riskScore, 100, "canonical risk 100");
eq(D.factors.length, 4, "4 factors");
eq(D.factors.reduce((s, f) => s + f.points, 0), 100, "factor points sum 100");
const imran = L.riskCheck({ sleeping: true, sealed: true, burning: true, lowPressure: true });
eq(imran.score, 100, "Imran sample night scores 100");
eq(imran.verdict, "DO NOT SLEEP", "Imran verdict");
eq(imran.sleepingBurning, true, "sleeping+burning flagged");
imran.factors.forEach(f => eq(f.hit, true, "factor hit " + f.id));

// Sleeping + burning is always DO NOT SLEEP, even at 60
const lowFlame = L.riskCheck({ sleeping: true, sealed: false, burning: true, lowPressure: false });
eq(lowFlame.score, 60, "sleeping+burning scores 60");
eq(lowFlame.verdict, "DO NOT SLEEP", "no score makes it safe");
// Other combinations
eq(L.riskCheck({}).score, 0, "empty scores 0");
eq(L.riskCheck({}).verdict, "SAFER PLAN — HEATER OFF, BLANKET ON", "empty verdict");
eq(L.riskCheck(null).score, 0, "null safe");
eq(L.riskCheck({ sealed: true, burning: true, lowPressure: true }).score, 60, "awake sealed burning 60");
eq(L.riskCheck({ sealed: true, burning: true, lowPressure: true }).verdict,
   "HIGH RISK — CHANGE THE PLAN", "awake high risk verdict");
eq(L.riskCheck({ burning: true }).verdict, "CAUTION — VENTILATE, HEATER OFF TO SLEEP", "caution verdict");
eq(L.riskCheck({ sleeping: true, sealed: true, lowPressure: true }).score, 80, "no burning still 80");
eq(L.riskCheck({ sleeping: true, sealed: true, lowPressure: true }).verdict, "DO NOT SLEEP", "80 verdict");

// Canonical cost math (sample, energy-only at Rs 13.01/unit)
eq(D.canonical.rate, 13.01, "sample rate 13.01");
const blanket = L.costCalc({ watts: 100, hours: 8, nights: 30, rate: 13.01 });
eq(blanket.unitsPerNight, 0.8, "blanket 0.8 units/night");
eq(blanket.unitsPerMonth, 24, "blanket 24 units/month");
eq(blanket.costExact, 312.24, "blanket Rs 312.24 exact");
eq(blanket.costRounded, 312, "blanket Rs 312/month");
eq(24 * 13.01, 312.24, "24 x 13.01 arithmetic");
const heater = L.costCalc({ watts: 1500, hours: 8, nights: 30, rate: 13.01 });
eq(heater.unitsPerNight, 12, "heater 12 units/night");
eq(heater.unitsPerMonth, 360, "heater 360 units/month");
eq(heater.costExact, 4683.60, "heater Rs 4,683.60 exact");
eq(heater.costRounded, 4684, "heater Rs 4,684/month");
eq(360 * 13.01, 4683.6, "360 x 13.01 arithmetic");
const cmp = L.compareCosts(13.01);
eq(cmp.diffRounded, 4372, "difference Rs 4,372/month");
eq(4684 - 312, 4372, "rounded difference arithmetic");
eq(cmp.blanket.costRounded, D.canonical.blanketCost, "canonical blanket cost");
eq(cmp.heater.costRounded, D.canonical.heaterCost, "canonical heater cost");
eq(cmp.diffRounded, D.canonical.costDiff, "canonical diff");
eq(D.canonical.blanketUnitsNight, 0.8, "canonical blanket units/night");
eq(D.canonical.heaterUnitsMonth, 360, "canonical heater units/month");
// Calculator edges
eq(L.costCalc({ watts: 0, hours: 8, nights: 30, rate: 13.01 }).costRounded, 0, "zero watts");
eq(L.costCalc({ watts: "x", hours: -1, nights: null, rate: undefined }).unitsPerMonth, 0, "junk input safe");
eq(L.costCalc({ watts: 1000, hours: 1, nights: 1, rate: 10 }).unitsPerNight, 1, "1kW 1h = 1 unit");
eq(L.costCalc({ watts: 1000, hours: 1, nights: 1, rate: 10 }).costExact, 10, "1 unit at Rs 10");

// Data integrity
eq(D.today, "2026-12-18", "today pinned");
eq(D.persona.name, "Imran Sheikh", "persona name");
eq(D.persona.age, 36, "persona age");
eq(D.persona.city, "Rawalpindi", "persona city");
eq(D.traps.length, 8, "8 traps");
eq(D.quiz.length, 8, "8 quiz");
eq(D.checklist.length, 6, "6 checks");
eq(D.helplines.length, 2, "2 helplines");
ok(D.helplines.some(h => h.includes("1122")), "Rescue 1122");
ok(D.helplines.some(h => h.includes("1199")), "gas helpline 1199");
ok(D.facts.some(f => f.includes("Murree") && f.includes("13 Dec 2026")), "Murree fact dated");
ok(D.facts.some(f => f.includes("Neelum") && f.includes("15 Dec 2026")), "Neelum fact dated");
ok(D.facts.some(f => f.includes("colourless and odourless")), "CO odourless fact");
ok(D.facts.some(f => f.includes("OGRA") && f.includes("go to bed")), "OGRA bed advice");
ok(D.facts.some(f => f.includes("NDMA") && f.includes("2 Dec 2026")), "NDMA advisory dated");
ok(D.facts.some(f => f.includes("13.01") && f.includes("energy only")), "sample rate labelled");
ok(D.signs.some(s => s.includes("Headache")), "headache sign");
ok(D.emergency.some(s => s.includes("1122")), "emergency 1122 step");
ok(D.emergency.some(s => s.includes("1199") && s.includes("No matches")), "gas smell step");
ok(D.traps.some(t => t.title.includes("angeethi")), "angeethi trap");
ok(D.traps.some(t => t.title.includes("Hotel")), "hotel trap");

// Quiz scoring
eq(L.scoreQuiz(D.quiz, D.quiz.map(q => q.a)).score, 8, "quiz all right");
eq(L.scoreQuiz(D.quiz, D.quiz.map(q => !q.a)).score, 0, "quiz all wrong");
eq(L.scoreQuiz(D.quiz, D.quiz.map(() => null)).score, 0, "quiz unanswered");
for (let i = 0; i < 8; i++) {
  const ans = D.quiz.map(q => q.a); ans[i] = !ans[i];
  eq(L.scoreQuiz(D.quiz, ans).score, 7, "quiz one wrong " + i);
}

// Rupee formatting
eq(L.rs(312), "Rs 312", "rs 312");
eq(L.rs(4684), "Rs 4,684", "rs 4684");
eq(L.rs(4372), "Rs 4,372", "rs 4372");
eq(L.rs(0), "Rs 0", "rs 0");

// Progress
for (let done = 0; done <= 6; done++) {
  const p = L.progress(done, 6);
  eq(p.done, done, "progress done"); eq(p.pct, Math.round(done / 6 * 100), "progress pct");
}
eq(L.progress(0, 0).pct, 0, "progress empty");

console.log(n + " unit assertions passed");
