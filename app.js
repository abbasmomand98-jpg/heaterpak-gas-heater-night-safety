// HeaterPak demo wiring. "Today" is pinned to 2026-12-18 so the sample
// story (Imran, 100/100 DO NOT SLEEP) stays stable.
(function () {
  var D = HeaterPakData, L = HeaterPakLogic;
  var TODAY = D.today; // "2026-12-18"
  function el(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function row(name, sub, val) {
    return '<div class="row"><div><span class="name">' + esc(name) + '</span>' +
      '<div class="sub">' + esc(sub) + '</div></div><div class="val">' + esc(val) + '</div></div>';
  }

  // Tabs
  var tabs = ["checker", "plan", "emergency", "spotter"];
  tabs.forEach(function (t) {
    el("tab-" + t).addEventListener("click", function () {
      tabs.forEach(function (u) {
        el("section-" + u).style.display = u === t ? "" : "none";
        el("tab-" + u).className = "tab-btn" + (u === t ? " active" : "");
      });
    });
  });

  // Tonight Checker — Imran's sample night starts with all four ticked.
  function renderFactors() {
    el("factor-list").innerHTML = D.factors.map(function (f) {
      return '<div class="check-item"><label><input type="checkbox" id="factor-' + f.id +
        '" checked> ' + esc(f.label) + " (+" + f.points + ") — " + esc(f.sub) + "</label></div>";
    }).join("");
    D.factors.forEach(function (f) {
      el("factor-" + f.id).checked = true;
      el("factor-" + f.id).addEventListener("change", renderCheck);
    });
  }
  function renderCheck() {
    var input = {};
    D.factors.forEach(function (f) { input[f.id] = !!el("factor-" + f.id).checked; });
    var r = L.riskCheck(input);
    var html = '<div class="hero"><p class="eyebrow">TONIGHT RISK · ' + esc(TODAY) +
      ' · SAMPLE SCORING</p><div class="big">Risk ' + r.score + ' / 100</div>' +
      '<p>Verdict: ' + esc(r.verdict) + ". No score makes sleeping with a burning " +
      "gas, coal or wood heater safe.</p></div>";
    html += r.factors.map(function (f) {
      return row(f.label, f.hit ? "true tonight" : "not tonight",
        f.hit ? "+" + f.points + " pts" : "0 pts");
    }).join("");
    el("check-result").innerHTML = html;
    el("check-summary").textContent = "Imran Sheikh, 36, Rawalpindi (sample): sleeping with the heater on +40, windows/door sealed +25, gas heater burning +20, low pressure/load-shedding risk +15 = 100/100 — DO NOT SLEEP. OGRA: never leave a gas heater running when you go to bed.";
  }
  el("check-btn").addEventListener("click", renderCheck);

  // Safe Night Plan — cost calculator + canonical comparison.
  function fmtUnits(n) { return (Math.round(n * 100) / 100).toString(); }
  function renderPlan() {
    var r = L.costCalc({
      watts: el("plan-watts").value, hours: el("plan-hours").value,
      nights: el("plan-nights").value, rate: el("plan-rate").value
    });
    var html = '<div class="hero"><p class="eyebrow">SAMPLE COST · ENERGY CHARGE ONLY</p>' +
      '<div class="big">' + L.rs(r.costRounded) + ' / month</div>' +
      '<p>' + r.watts + "W x " + r.hours + "h = " + fmtUnits(r.unitsPerNight) +
      " units/night; " + r.nights + " nights = " + fmtUnits(r.unitsPerMonth) +
      " units; at Rs " + r.rate + "/unit energy-only = Rs " + r.costExact.toFixed(2) +
      ".</p></div>";
    html += [
      ["Units per night", r.watts + "W for " + r.hours + " hours", fmtUnits(r.unitsPerNight) + " units"],
      ["Units per month", r.nights + " nights (sample)", fmtUnits(r.unitsPerMonth) + " units"],
      ["Energy cost", "Rs " + r.rate + "/unit, energy only", L.rs(r.costRounded) + "/month"]
    ].map(function (x) { return row(x[0], x[1], x[2]); }).join("");
    el("plan-result").innerHTML = html;
    el("plan-summary").textContent = "Safer night plan: pre-heat 30 minutes before bed while awake and ventilated, heater OFF at the valve before sleep, extra blanket. Sample rate Rs 13.01/unit is energy-only — excludes fixed charge, taxes and adjustments; check your own bill.";
  }
  function renderCompare() {
    var c = L.compareCosts(D.canonical.rate);
    el("compare-list").innerHTML = [
      ["Electric blanket 100W (sample)", "0.8 units/night · 24 units/month · Rs 312.24 energy-only", L.rs(c.blanket.costRounded) + "/month"],
      ["Electric room heater 1,500W (sample)", "12 units/night · 360 units/month · Rs 4,683.60 energy-only", L.rs(c.heater.costRounded) + "/month"],
      ["Difference", "blanket vs room heater, energy-only, sample", L.rs(c.diffRounded) + "/month"]
    ].map(function (x) { return row(x[0], x[1], x[2]); }).join("");
  }
  el("plan-btn").addEventListener("click", renderPlan);
  ["plan-watts", "plan-hours", "plan-nights", "plan-rate"].forEach(function (id) {
    el(id).addEventListener("change", renderPlan);
  });

  // Signs & Emergency — static lists from data.
  function renderEmergency() {
    el("signs-list").innerHTML = D.signs.map(function (s) {
      return row(s, "carbon monoxide warning sign", "FRESH AIR");
    }).join("");
    el("emergency-list").innerHTML = D.emergency.map(function (s, i) {
      return row("Step " + (i + 1), s, i === 3 ? "1122" : i === 4 ? "1199" : "NOW");
    }).join("");
    el("helplines-list").innerHTML = D.helplines.map(function (h) {
      return row(h, "save it before tonight", "CALL");
    }).join("");
  }

  // Spotter — quiz, traps, checklist, facts.
  function renderSpotter() {
    el("quiz-list").innerHTML = D.quiz.map(function (q, i) {
      return '<div class="quiz-item"><p>' + (i + 1) + ". " + esc(q.q) + "</p>" +
        '<label><input type="radio" name="quiz-' + i + '" id="quiz-' + i + '-true"> True</label> ' +
        '<label><input type="radio" name="quiz-' + i + '" id="quiz-' + i + '-false"> False</label></div>';
    }).join("");
    el("flags-list").innerHTML = D.traps.map(function (t, i) {
      return row((i + 1) + ". " + t.title, t.fix, "TRAP");
    }).join("");
    el("checklist-list").innerHTML = D.checklist.map(function (c, i) {
      return '<div class="check-item"><label><input type="checkbox" id="check-item-' + i +
        '"> ' + esc(c) + "</label></div>";
    }).join("");
    D.checklist.forEach(function (c, i) {
      el("check-item-" + i).addEventListener("change", renderProgress);
    });
    el("facts-strip").innerHTML = D.facts.map(function (f) {
      return row(f, "checked 18 Dec 2026", "FACT");
    }).join("");
    renderProgress();
  }
  function renderProgress() {
    var done = 0;
    D.checklist.forEach(function (c, i) { if (el("check-item-" + i).checked) done++; });
    var p = L.progress(done, D.checklist.length);
    el("checklist-progress").textContent = p.done + " of " + p.total +
      " safe-night checks done (" + p.pct + "%)";
  }
  function renderQuiz() {
    var answers = D.quiz.map(function (q, i) {
      if (el("quiz-" + i + "-true").checked) return true;
      if (el("quiz-" + i + "-false").checked) return false;
      return null;
    });
    var r = L.scoreQuiz(D.quiz, answers);
    var html = '<div class="hero"><p class="eyebrow">SPOTTER QUIZ</p>' +
      '<div class="big">' + r.score + " of " + r.total + "</div><p>" +
      (r.score === r.total ? "Warm room, safe night — the myths cannot fool you."
        : "Check the traps below, then try again before tonight.") + "</p></div>";
    html += r.detail.map(function (d, i) {
      return row("Q" + (i + 1) + (d.ok ? " — correct" : " — not yet"), d.why, d.ok ? "OK" : "TRAP");
    }).join("");
    el("quiz-result").innerHTML = html;
  }
  el("quiz-btn").addEventListener("click", renderQuiz);

  // Reset restores the canonical sample state.
  el("reset-demo").addEventListener("click", function () {
    renderFactors(); renderCheck();
    el("plan-watts").value = "100"; el("plan-hours").value = "8";
    el("plan-nights").value = "30"; el("plan-rate").value = "13.01";
    renderPlan(); renderCompare(); renderEmergency(); renderSpotter();
    el("quiz-result").innerHTML = "";
  });

  renderFactors(); renderCheck();
  renderPlan(); renderCompare();
  renderEmergency(); renderSpotter();
})();
