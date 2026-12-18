// HeaterPak DOM smoke test — fake DOM, node dom-smoke.js
const fs = require("fs");
let n = 0;
function ok(cond, msg) { n++; if (!cond) { console.error("FAIL:", msg); process.exit(1); } }
function has(id, s, msg) { ok(els[id].innerHTML.includes(s) || els[id].textContent.includes(s), msg + " (missing: " + s + ")"); }

class El {
  constructor(tag) {
    this.tagName = tag; this.children = []; this.style = {}; this.className = "";
    this._innerHTML = ""; this.textContent = ""; this.value = ""; this.checked = false;
    this.selected = false; this.listeners = {};
  }
  set innerHTML(v) {
    this._innerHTML = v;
    const re = /id="([^"]+)"/g; let m;
    while ((m = re.exec(v))) { if (!els[m[1]]) els[m[1]] = new El("div"); }
  }
  get innerHTML() { return this._innerHTML; }
  appendChild(c) {
    this.children.push(c);
    if (c.selected) this.value = c.value;
    if (!this.value) this.value = c.value;
    return c;
  }
  addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
  dispatch(ev) { (this.listeners[ev] || []).forEach(fn => fn()); }
}

const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const els = {};
let m; const idRe = /id="([^"]+)"/g;
while ((m = idRe.exec(html))) els[m[1]] = new El("div");
ok(Object.keys(els).length >= 20, "index.html exposes ids");
// Seed input values the way a browser would from value= attributes
const valRe = /id="([^"]+)"[^>]*value="([^"]*)"/g;
while ((m = valRe.exec(html))) els[m[1]].value = m[2];

global.document = {
  getElementById: id => { if (!els[id]) els[id] = new El("div"); return els[id]; },
  createElement: tag => new El(tag)
};

global.HeaterPakData = require("./data.js");
global.HeaterPakLogic = require("./logic.js");
require("./app.js");

// Initial checker render: Imran canonical night, risk 100
has("check-result", "Risk 100 / 100", "canonical risk score");
has("check-result", "DO NOT SLEEP", "canonical verdict");
has("check-result", "+40 pts", "sleeping points");
has("check-result", "+15 pts", "low pressure points");
has("check-summary", "100/100", "summary score");
has("check-summary", "Imran Sheikh, 36, Rawalpindi", "summary persona");
ok(els["factor-sleeping"].checked, "sleeping factor ticked");
ok(els["factor-sealed"].checked, "sealed factor ticked");
// Untick sealed + low pressure: sleeping+burning still DO NOT SLEEP at 60
els["factor-sealed"].checked = false; els["factor-lowPressure"].checked = false;
els["check-btn"].dispatch("click");
has("check-result", "Risk 60 / 100", "reduced score");
has("check-result", "DO NOT SLEEP", "still do not sleep");
// Heater off, awake: safer plan
els["factor-sleeping"].checked = false; els["factor-burning"].checked = false;
els["check-btn"].dispatch("click");
has("check-result", "Risk 0 / 100", "zero score");
has("check-result", "SAFER PLAN", "safer verdict");

// Plan: blanket defaults + comparison
has("plan-result", "Rs 312 / month", "blanket monthly cost");
has("plan-result", "0.8 units/night", "blanket units");
has("plan-result", "Rs 312.24", "blanket exact cost");
has("compare-list", "Rs 4,684/month", "heater monthly cost");
has("compare-list", "Rs 4,372/month", "difference shown");
has("compare-list", "360 units/month", "heater units");
has("plan-summary", "pre-heat 30 minutes", "plan summary");
// Switch to room heater watts
els["plan-watts"].value = "1500"; els["plan-btn"].dispatch("click");
has("plan-result", "Rs 4,684 / month", "heater calc in DOM");
has("plan-result", "12 units/night", "heater units in DOM");

// Emergency lists
has("signs-list", "Headache", "headache sign listed");
has("emergency-list", "1122", "1122 step listed");
has("emergency-list", "1199", "1199 step listed");
has("helplines-list", "Rescue: 1122", "rescue helpline");
has("helplines-list", "1199", "gas helpline");

// Spotter: traps, facts, checklist, quiz all-correct
has("flags-list", "Low flame all night", "trap 1");
has("flags-list", "Hotel room heater left on", "trap 8");
has("facts-strip", "Murree", "Murree fact");
has("facts-strip", "Neelum Valley", "Neelum fact");
has("checklist-progress", "0 of 6", "checklist start");
els["check-item-0"].checked = true; els["check-item-0"].dispatch("change");
has("checklist-progress", "1 of 6", "checklist progress");
const D = global.HeaterPakData;
D.quiz.forEach((q, i) => { els["quiz-" + i + (q.a ? "-true" : "-false")].checked = true; });
els["quiz-btn"].dispatch("click");
has("quiz-result", "8 of 8", "quiz perfect score");
has("quiz-result", "Warm room, safe night", "quiz reward line");

// Tabs switch sections
els["tab-plan"].dispatch("click");
ok(els["section-plan"].style.display === "", "plan visible");
ok(els["section-checker"].style.display === "none", "checker hidden");
ok(els["tab-plan"].className.includes("active"), "plan tab active");
els["tab-emergency"].dispatch("click");
ok(els["section-emergency"].style.display === "", "emergency visible");
els["tab-checker"].dispatch("click");
ok(els["section-checker"].style.display === "", "checker visible again");

// Reset restores defaults
els["reset-demo"].dispatch("click");
has("check-result", "Risk 100 / 100", "reset checker");
has("plan-result", "Rs 312 / month", "reset plan");
ok(els["quiz-result"].innerHTML === "", "reset quiz cleared");

// HTML honesty + structure
["SAMPLE DATA", "not affiliated with OGRA", "unofficial",
 "abbasmomand98@gmail.com", "Warm room. Silent gas.",
 "NEVER SLEEP WITH IT BURNING", "IMRAN SHEIKH", "1122", "1199"].forEach(s => ok(html.includes(s), "html contains " + s));
["data.js", "logic.js", "app.js", "style.css"].forEach(f => ok(html.includes(f), "html loads " + f));

console.log(n + " DOM assertions passed");
