// HeaterPak pure logic — no DOM, unit-testable in Node.
const HeaterPakLogic = (() => {
  function rs(n) { return "Rs " + Number(n).toLocaleString("en-US"); }
  function num(v) { return Math.max(0, Number(v) || 0); }
  function round2(n) { return Math.round(n * 100) / 100; }

  // Tonight checker: four yes/no factors in, sample risk score + verdict out.
  // Weights are a UX design sample (labelled in the UI), NOT medical/official.
  // Imran's sample night: sleeping 40 + sealed 25 + burning 20 + low
  // pressure 15 = 100/100. Sleeping while a heater burns is always
  // DO NOT SLEEP, whatever the total — no score makes it safe.
  const FACTORS = [
    { id: "sleeping", label: "Sleeping with heater on", points: 40 },
    { id: "sealed", label: "Windows / door sealed", points: 25 },
    { id: "burning", label: "Gas heater burning", points: 20 },
    { id: "lowPressure", label: "Low pressure / load-shedding risk", points: 15 }
  ];

  function riskCheck(input) {
    const state = input || {};
    const factors = FACTORS.map(f => ({
      id: f.id, label: f.label, points: f.points, hit: !!state[f.id]
    }));
    const score = Math.min(100,
      factors.reduce((sum, f) => sum + (f.hit ? f.points : 0), 0));
    const sleepingBurning = !!state.sleeping && !!state.burning;
    const verdict = sleepingBurning || score >= 70 ? "DO NOT SLEEP"
      : score >= 40 ? "HIGH RISK — CHANGE THE PLAN"
      : score > 0 ? "CAUTION — VENTILATE, HEATER OFF TO SLEEP"
      : "SAFER PLAN — HEATER OFF, BLANKET ON";
    return { score, factors, verdict, sleepingBurning };
  }

  // Electricity cost: watts x hours = watt-hours; /1000 = units (kWh).
  // Energy charge only — excludes fixed charge, taxes and adjustments.
  function costCalc(input) {
    const watts = num(input.watts), hours = num(input.hours);
    const nights = num(input.nights), rate = num(input.rate);
    const unitsPerNight = round2(watts * hours / 1000);
    const unitsPerMonth = round2(unitsPerNight * nights);
    const costExact = round2(unitsPerMonth * rate);
    return { watts, hours, nights, rate, unitsPerNight, unitsPerMonth,
             costExact, costRounded: Math.round(costExact) };
  }

  // Sample comparison: 100W electric blanket vs 1,500W electric room heater,
  // 8h x 30 nights at the sample Rs 13.01/unit energy charge.
  function compareCosts(rate) {
    const blanket = costCalc({ watts: 100, hours: 8, nights: 30, rate: rate });
    const heater = costCalc({ watts: 1500, hours: 8, nights: 30, rate: rate });
    return { blanket, heater,
             diffRounded: heater.costRounded - blanket.costRounded };
  }

  function scoreQuiz(quiz, answers) {
    let score = 0; const detail = quiz.map((item, i) => {
      const ok = answers[i] === item.a; if (ok) score++;
      return { ok, why: item.why };
    });
    return { score, total: quiz.length, detail };
  }
  function progress(done, totalItems) {
    return { done, total: totalItems, pct: totalItems ? Math.round(done / totalItems * 100) : 0 };
  }
  return { rs, riskCheck, costCalc, compareCosts, scoreQuiz, progress, FACTORS };
})();
if (typeof module !== "undefined") module.exports = HeaterPakLogic;
