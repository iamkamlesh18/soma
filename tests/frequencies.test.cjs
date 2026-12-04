/* Offline checks for sequential frequency playback.
   node tests/frequencies.test.cjs */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

class ClassList {
  constructor() {
    this.values = new Set();
  }
  add(value) {
    this.values.add(value);
  }
  remove(value) {
    this.values.delete(value);
  }
  toggle(value, force) {
    const on = force === undefined ? !this.values.has(value) : force;
    if (on) this.values.add(value);
    else this.values.delete(value);
    return on;
  }
  contains(value) {
    return this.values.has(value);
  }
}

class Button {
  constructor(dataset = {}) {
    this.dataset = dataset;
    this.listeners = {};
    this.attributes = {};
    this.disabled = false;
    this.classList = new ClassList();
    this.textContent = "";
    this.value = "";
    this.span = { textContent: "" };
  }
  addEventListener(name, fn) {
    this.listeners[name] = fn;
  }
  setAttribute(name, value) {
    this.attributes[name] = value;
  }
  querySelector(selector) {
    return selector === "span" ? this.span : null;
  }
  click() {
    if (!this.disabled) this.listeners.click?.({ stopPropagation() {} });
  }
}

class Card {
  constructor(hz, name, key, solfeggio = false) {
    this.dataset = { hz: String(hz), name, toneKey: key };
    this.classList = new ClassList();
    this.style = {};
    this.status = { textContent: "" };
    this.listeners = {};
    this.tag = solfeggio ? {} : null;
  }
  querySelector(selector) {
    if (selector === ".freq__status") return this.status;
    if (selector === ".tag") return this.tag;
    return null;
  }
}

class Param {
  constructor() {
    this.events = [];
  }
  setValueAtTime(value, time) {
    this.events.push({ type: "set", value, time });
  }
  setTargetAtTime(value, time, constant) {
    this.events.push({ type: "target", value, time, constant });
  }
  cancelScheduledValues() {}
}

class Node {
  connect(node) {
    this.destination = node;
    return this;
  }
  disconnect() {}
}

class Oscillator extends Node {
  constructor() {
    super();
    this.frequency = new Param();
    this.stopAt = Infinity;
    this.ended = false;
    this.onended = null;
  }
  start() {}
  stop(time) {
    this.stopAt = Math.min(this.stopAt, time);
  }
}

const contexts = [];
class AudioContext {
  constructor() {
    this.currentTime = 0;
    this.state = "running";
    this.destination = {};
    this.oscillators = [];
    this.gains = [];
    this.listeners = {};
    contexts.push(this);
  }
  addEventListener(name, fn) {
    this.listeners[name] = fn;
  }
  createGain() {
    const gain = new Node();
    gain.gain = new Param();
    this.gains.push(gain);
    return gain;
  }
  createOscillator() {
    const oscillator = new Oscillator();
    this.oscillators.push(oscillator);
    return oscillator;
  }
  resume() {
    return Promise.resolve();
  }
  advance(seconds) {
    this.currentTime += seconds;
    [...this.oscillators].forEach((oscillator) => {
      if (!oscillator.ended && oscillator.stopAt <= this.currentTime) {
        oscillator.ended = true;
        oscillator.onended?.();
      }
    });
  }
}

const cards = [
  new Card(174, "Foundation", "174-foundation", true),
  new Card(528, "Miracles (MI)", "528-miracles-mi", true),
  new Card(963, "Divine (SI)", "963-divine-si", true),
];
const chips = ["all", "solfeggio", "other", "high", "low"].map(
  (filter) => new Button({ filter }),
);
const durationButtons = [10, 20, 30].map(
  (duration) => new Button({ sessionDuration: String(duration) }),
);
const modeButtons = ["headphones", "speaker"].map(
  (mode) => new Button({ outputMode: mode }),
);
const playButton = new Button();
const stopButton = new Button();
const masterSlider = {
  value: "35",
  addEventListener(name, fn) {
    this.listeners[name] = fn;
  },
  listeners: {},
};
const masterValue = { textContent: "" };
const sessionStatus = { textContent: "" };
const grid = {
  querySelectorAll: (selector) => (selector === ".freq" ? cards : []),
};
const handlers = [];
const pageHandlers = [];
const activeAudio = new Set();
const documentListeners = {};
const windowListeners = {};
const document = {
  hidden: false,
  addEventListener(name, fn) {
    documentListeners[name] = fn;
  },
};
let timerId = 0;
const window = {
  AudioContext,
  Soma: {
    $: (selector) =>
      ({
        "#freqGrid": grid,
        "#freqPlaySequence": playButton,
        "#freqStopAll": stopButton,
        "#freqSessionStatus": sessionStatus,
        "#freqMasterVolume": masterSlider,
        "#freqMasterValue": masterValue,
      })[selector] || null,
    $$: (selector) =>
      ({
        ".freq": cards,
        ".freq-toolbar [data-filter]": chips,
        ".freq-session__choice[data-session-duration]": durationButtons,
        ".freq-session__choice[data-output-mode]": modeButtons,
      })[selector] || [],
  },
  SomaJourney: {
    trackAudio(source, playing) {
      if (playing) activeAudio.add(source);
      else activeAudio.delete(source);
    },
  },
  SomaAudio: {
    registerStopper(handler) {
      handlers.push(handler);
    },
    registerPageStopper(handler) {
      pageHandlers.push(handler);
    },
    stopAll() {
      handlers.forEach((handler) => handler());
    },
  },
  addEventListener(name, fn) {
    windowListeners[name] = fn;
  },
  setInterval() {
    timerId += 1;
    return timerId;
  },
  clearInterval() {},
};
const context = {
  window,
  document,
  console,
  Math,
  Number,
  String,
  Set,
  Map,
  Array,
  AbortController,
};
context.globalThis = context;
vm.createContext(context);
vm.runInContext(
  fs.readFileSync(
    path.join(__dirname, "..", "assets", "js", "frequencies.js"),
    "utf8",
  ),
  context,
);

let failures = 0;
function assert(condition, message) {
  if (!condition) {
    console.error("FAIL: " + message);
    failures++;
  } else console.log("ok  " + message);
}
function closeTo(actual, expected) {
  return Math.abs(actual - expected) < 0.000001;
}

assert(
  durationButtons[0].attributes["aria-pressed"] === "true",
  "10 seconds per tone is the default",
);
modeButtons[1].click();
assert(
  modeButtons[1].attributes["aria-pressed"] === "true",
  "speaker listening profile can be selected",
);
playButton.click();
assert(contexts[0].oscillators.length === 1, "Play starts only the first tone");
assert(
  contexts[0].oscillators[0].type === "sine",
  "sequence uses a soft pure sine tone",
);
assert(
  contexts[0].oscillators[0].frequency.value === 174,
  "first tone follows the collection order",
);
assert(
  contexts[0].oscillators[0].stopAt === 10,
  "first tone is scheduled for 10 seconds",
);
assert(
  cards[0].status.textContent.startsWith("Tone 1 of 3"),
  "first card shows sequence progress",
);
assert(activeAudio.size === 1, "only the current tone is tracked as playing");
assert(
  durationButtons.every((button) => button.disabled),
  "duration settings lock during a sequence",
);
assert(!stopButton.disabled, "Stop sequence enables during playback");

const firstGain = contexts[0].gains[1].gain.events.find(
  (event) => event.type === "target",
).value;
assert(
  closeTo(firstGain, 0.22 * 0.35),
  "speaker profile uses a conservative level for a low pitch",
);
contexts[0].advance(10);
assert(
  contexts[0].oscillators.length === 2,
  "the second tone starts automatically",
);
assert(
  contexts[0].oscillators[1].frequency.value === 528,
  "sequence advances in displayed order",
);
assert(activeAudio.size === 1, "tones play one at a time");

contexts[0].advance(10);
assert(
  contexts[0].oscillators.length === 3,
  "the third tone starts after the second",
);
assert(
  contexts[0].oscillators[2].frequency.value === 963,
  "the final high tone is reached",
);
const highGain = contexts[0].gains[3].gain.events.find(
  (event) => event.type === "target",
).value;
assert(
  closeTo(highGain, 0.22 * 0.35 * 0.1),
  "highest pitch is automatically attenuated",
);
contexts[0].advance(10);
assert(
  sessionStatus.textContent === "Sequence complete · 3 tones played.",
  "sequence reports completion",
);
assert(activeAudio.size === 0, "Journey tracking clears after the sequence");
assert(stopButton.disabled, "Stop sequence disables when playback completes");

chips[3].click();
durationButtons[1].click();
assert(
  durationButtons[1].attributes["aria-pressed"] === "true",
  "duration can be selected for the whole sequence",
);
modeButtons[0].click();
playButton.click();
assert(
  contexts[0].oscillators.length === 4,
  "filtered sequence starts at its first visible tone",
);
assert(
  contexts[0].oscillators[3].frequency.value === 528,
  "filter limits the sequence to visible tones",
);
assert(
  contexts[0].oscillators[3].stopAt === 50,
  "selected duration applies to each tone",
);
const headphoneGain = contexts[0].gains[4].gain.events.find(
  (event) => event.type === "target",
).value;
assert(
  headphoneGain < firstGain,
  "headphone profile is softer than the speaker profile",
);
stopButton.click();
assert(
  sessionStatus.textContent === "Sequence stopped.",
  "Stop ends the guided sequence",
);
assert(activeAudio.size === 0, "Stop clears active audio tracking");
contexts[0].advance(1);
assert(
  contexts[0].oscillators.length === 4,
  "Stop prevents the sequence from advancing",
);

console.log("\nfrequency sequence " + (failures ? "FAILED" : "OK"));
if (failures) process.exitCode = 1;
