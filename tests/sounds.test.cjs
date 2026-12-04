/* Offline checks for layered nature sound generators.
   node tests/sounds.test.cjs */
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
}

class Button {
  constructor() {
    this.listeners = {};
    this.attributes = {};
    this.disabled = false;
  }
  addEventListener(name, fn) {
    this.listeners[name] = fn;
  }
  setAttribute(name, value) {
    this.attributes[name] = value;
  }
  click() {
    this.listeners.click?.({ stopPropagation() {} });
  }
}

class Card {
  constructor(sound) {
    this.dataset = { sound };
    this.classList = new ClassList();
    this.toggle = new Button();
    this.listeners = {};
  }
  querySelector(selector) {
    return selector === ".toggle" ? this.toggle : null;
  }
  addEventListener(name, fn) {
    this.listeners[name] = fn;
  }
}

class Param {
  setValueAtTime(value) {
    this.value = value;
  }
  setTargetAtTime(value) {
    this.value = value;
  }
  linearRampToValueAtTime(value) {
    this.value = value;
  }
  exponentialRampToValueAtTime(value) {
    this.value = value;
  }
}

class Node {
  constructor() {
    this.gain = new Param();
    this.frequency = new Param();
    this.detune = new Param();
    this.Q = new Param();
  }
  connect() {
    return this;
  }
  disconnect() {}
  start() {}
  stop() {}
}

const contexts = [];
class AudioContext {
  constructor() {
    this.currentTime = 0;
    this.sampleRate = 8000;
    this.state = "running";
    this.destination = {};
    contexts.push(this);
  }
  addEventListener() {}
  createGain() {
    return new Node();
  }
  createBiquadFilter() {
    return new Node();
  }
  createBufferSource() {
    return new Node();
  }
  createOscillator() {
    return new Node();
  }
  createBuffer(_channels, length) {
    return { getChannelData: () => new Float32Array(length) };
  }
  resume() {
    return Promise.resolve();
  }
}

const keys = [
  "rain",
  "ocean",
  "forest",
  "singing-bowl",
  "wind",
  "stream",
  "night",
  "fire",
];
const labels = [
  "Soft Rain",
  "Ocean Breath",
  "Deep Forest",
  "Singing Bowl",
  "Mountain Wind",
  "Forest Stream",
  "Night Crickets",
  "Hearthside",
];
const cards = keys.map((key) => new Card(key));
const statusDot = { classList: new ClassList() };
const status = { textContent: "" };
const stopAll = new Button();
const stopHandlers = [];
const timers = new Map();
let nextTimer = 0;
let audioActive = false;
const document = {
  readyState: "complete",
  hidden: false,
  addEventListener() {},
};
const window = {
  AudioContext,
  Soma: {
    $: (selector, root) =>
      root
        ? root.querySelector(selector)
        : selector === "#audioDot"
          ? statusDot
          : selector === "#audioStatus"
            ? status
            : selector === "#audioStop"
              ? stopAll
              : null,
    $$: (selector) => (selector === ".sound-card" ? cards : []),
  },
  SomaJourney: {
    trackAudio(_source, playing) {
      audioActive = playing;
    },
  },
  SomaAudio: {
    registerStopper(handler) {
      stopHandlers.push(handler);
    },
    registerPageStopper(handler) {
      stopHandlers.push(handler);
    },
    stopAll() {
      stopHandlers.forEach((handler) => handler());
    },
  },
  addEventListener() {},
};
const fakeSetTimeout = (fn) => {
  const id = ++nextTimer;
  timers.set(id, fn);
  return id;
};
const fakeClearTimeout = (id) => timers.delete(id);
const ctx = {
  window,
  document,
  console,
  Math,
  Float32Array,
  AbortController,
  setTimeout: fakeSetTimeout,
  clearTimeout: fakeClearTimeout,
};
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(
  fs.readFileSync(
    path.join(__dirname, "..", "assets", "js", "sounds.js"),
    "utf8",
  ),
  ctx,
);

let failures = 0;
function assert(condition, message) {
  if (!condition) {
    console.error("FAIL: " + message);
    failures++;
  } else console.log("ok  " + message);
}

cards.forEach((card) => card.toggle.click());
assert(contexts.length === 1, "soundscapes share one audio context");
assert(
  cards.every((card) => card.toggle.attributes["aria-pressed"] === "true"),
  "all eight sound generators start",
);
assert(
  labels.every((label) => status.textContent.includes(label)),
  "status lists every active layer",
);
assert(audioActive, "layered sound is tracked as active playback");
assert(!stopAll.disabled, "Stop all enables when layers are active");

cards[1].toggle.click();
assert(
  cards[1].toggle.attributes["aria-pressed"] === "false",
  "one layer can stop without stopping others",
);
assert(
  cards.filter((card) => card.toggle.attributes["aria-pressed"] === "true")
    .length === 7,
  "seven other layers continue",
);

stopAll.click();
assert(
  cards.every((card) => card.toggle.attributes["aria-pressed"] === "false"),
  "global Stop all clears every sound layer",
);
assert(
  stopAll.disabled && !audioActive,
  "global stop clears playback state and tracking",
);
timers.forEach((fn) => fn());

console.log("\nnature soundscapes " + (failures ? "FAILED" : "OK"));
if (failures) process.exitCode = 1;
