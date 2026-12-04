/* Offline test of the journey recording/statistics logic.
   node tests/journey.test.cjs */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

/* minimal localStorage + window/document shims */
const store = {};
const localStorage = {
  getItem: (k) => (k in store ? store[k] : null),
  setItem: (k, v) => {
    store[k] = String(v);
  },
  removeItem: (k) => {
    delete store[k];
  },
};

const listeners = {};
const documentListeners = {};
const elements = {};
const document = {
  hidden: false,
  getElementById: (id) => elements[id] || null,
  addEventListener: (n, f) => {
    (documentListeners[n] = documentListeners[n] || []).push(f);
  },
};
const window = {
  addEventListener: (n, f) => {
    (listeners[n] = listeners[n] || []).push(f);
  },
  dispatchEvent: (e) => (listeners[e.type] || []).forEach((f) => f(e)),
  CustomEvent: class {
    constructor(type, opts) {
      this.type = type;
      this.detail = opts && opts.detail;
    }
  },
};

class CustomEvent {
  constructor(type, opts) {
    this.type = type;
    this.detail = (opts && opts.detail) || null;
  }
}

const ctx = {
  window,
  document,
  localStorage,
  console,
  Date,
  Math,
  JSON,
  CustomEvent,
  setInterval,
  clearInterval,
};
ctx.globalThis = ctx;
vm.createContext(ctx);

const src = fs.readFileSync(
  path.join(__dirname, "..", "assets", "js", "journey.js"),
  "utf8",
);
vm.runInContext(src, ctx);

const J = window.SomaJourney;
const assert = (c, m) => {
  if (!c) {
    console.error("FAIL: " + m);
    process.exitCode = 1;
  } else console.log("ok  " + m);
};

let refreshError = null;
try {
  J.refresh();
} catch (error) {
  refreshError = error;
}
assert(
  !refreshError,
  "Journey refresh is safe on routes without Journey markup",
);

elements.journeyPage = { dataset: {} };
for (const id of [
  "jTotal",
  "jTotalSub",
  "jStreak2",
  "jStreakSub",
  "jCount",
  "jAverage",
  "jToday",
  "jWeek",
  "jDays",
  "jAudioTotal",
  "jAudioSub",
  "jHeat",
  "jBreakdown",
  "jRecent",
]) {
  elements[id] = { textContent: "", innerHTML: "", dataset: {} };
}
J.refresh();
assert(
  elements.jTotal.textContent === "0s",
  "Journey refresh renders after its page markup is mounted later",
);

/* ignore sub-5s taps */
J.add(2, "breath", "4–4");
assert(J.stats().count === 0, "sessions under 5s are ignored");

/* record three sessions today */
J.add(120, "breath", "4–7–8");
J.add(300, "breath", "4–4 Equal Breath");
J.add(180, "chakra", "Root Chakra · 3 min");

const s = J.stats();
assert(s.count === 3, "three sessions recorded");
assert(s.total === 600, "total seconds = 600 (got " + s.total + ")");
assert(s.today === 600, "today seconds = 600");
assert(s.streak === 1, "streak = 1 day (got " + s.streak + ")");
assert(s.daysPractised === 1, "one day practised");
assert(s.byLabel["4–4 Equal Breath"] === 300, "per-pattern total is correct");
assert(s.heat.length === 30, "heatmap has 30 days");
assert(s.heat[29].secs === 600, "today is the last heatmap cell");

/* a session two days ago should not break the streak */
const data = JSON.parse(store["soma.journey.v1"]);
data.sessions.push({
  t: Date.now() - 2 * 86400000,
  s: 60,
  k: "breath",
  l: "Box",
});
store["soma.journey.v1"] = JSON.stringify(data);
assert(J.stats().streak === 1, "gap two days ago does not inflate the streak");

/* audio listening is counted once across overlapping sources, including background playback */
const practiceBeforeAudio = J.stats().total;
const realNow = Date.now;
let clock = realNow();
Date.now = () => clock;
J.trackAudio("soundscape-a", true);
clock += 6000;
J.trackAudio("soundscape-b", true);
J.trackAudio("soundscape-a", false);
clock += 6000;
J.trackAudio("soundscape-b", false);
assert(
  J.stats().audioTotal === 12,
  "overlapping audio sources count elapsed time once",
);

J.trackAudio("ambient", true);
clock += 6000;
document.hidden = true;
documentListeners.visibilitychange.forEach((f) => f());
clock += 30000;
document.hidden = false;
documentListeners.visibilitychange.forEach((f) => f());
clock += 5000;
J.trackAudio("ambient", false);
assert(
  J.stats().audioTotal === 53,
  "background playback time is included while audio remains active",
);
assert(
  J.stats().total === practiceBeforeAudio,
  "audio listening remains separate from guided practice totals",
);

J.trackAudio("resume-check", true);
clock += 6000;
listeners.pagehide.forEach((f) => f());
clock += 30000;
listeners.pageshow.forEach((f) => f());
clock += 6000;
J.trackAudio("resume-check", false);
assert(
  J.stats().audioTotal === 65,
  "playback timing resumes after a back-forward-cache page restore",
);
Date.now = realNow;

/* formatting */
assert(J.human(45) === "45s", "human(45) = 45s");
assert(J.human(90) === "1m 30s", "human(90) = 1m 30s");
assert(J.human(3720) === "1h 2m", "human(3720) = 1h 2m");

console.log("\njourney logic " + (process.exitCode ? "FAILED" : "OK"));
