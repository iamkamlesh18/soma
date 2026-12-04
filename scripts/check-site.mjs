import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const routes = {
  "/": "HomePage.jsx",
  "/breathing": "BreathingPage.jsx",
  "/yoga": "YogaPage.jsx",
  "/frequencies": "FrequenciesPage.jsx",
  "/nature": "NaturePage.jsx",
  "/chakras": "ChakrasPage.jsx",
  "/music": "MusicPage.jsx",
  "/journey": "JourneyPage.jsx",
};
const metadata = JSON.parse(
  readFileSync(path.join(root, "src/data/pages.json"), "utf8"),
);
const music = JSON.parse(
  readFileSync(path.join(root, "src/data/music.json"), "utf8"),
);
const app = readFileSync(path.join(root, "src/App.jsx"), "utf8");
const musicPage = readFileSync(
  path.join(root, "src/pages/MusicPage.jsx"),
  "utf8",
);
const musicScript = readFileSync(path.join(root, "assets/js/music.js"), "utf8");
let failures = 0;

function assert(condition, message) {
  if (!condition) {
    console.error(`FAIL ${message}`);
    failures += 1;
  } else {
    console.log(`ok   ${message}`);
  }
}

for (const [route, component] of Object.entries(routes)) {
  const modulePath = path.join(root, "src/pages", component);
  const routeMetadata = metadata[route];
  assert(existsSync(modulePath), `${route} has a React page component`);
  assert(!!routeMetadata, `${route} has route metadata`);
  assert(
    app.includes(`path: "${route}"`),
    `${route} is registered in React Router`,
  );
  if (!existsSync(modulePath) || !routeMetadata) continue;

  const source = readFileSync(modulePath, "utf8");
  assert(
    /export default function \w+Page\(\)/.test(source),
    `${route} exports a page component`,
  );
  assert(
    !source.includes("dangerouslySetInnerHTML"),
    `${route} is rendered from React elements`,
  );
  for (const script of routeMetadata.scripts) {
    assert(
      existsSync(path.join(root, script)),
      `${route} behavior module exists: ${script}`,
    );
  }
}

const routeKeys = Object.keys(metadata).sort();
assert(
  JSON.stringify(routeKeys) === JSON.stringify(Object.keys(routes).sort()),
  "metadata and React Router expose the same routes",
);
assert(
  app.includes("() => isMusicPage || hasSavedMusicPlayback()") &&
    app.includes("localStorage.getItem(MUSIC_PLAYBACK_KEY)"),
  "saved music restores after a reload on any route",
);
assert(
  !musicPage.includes('id="ytOfflineSave"') &&
    !musicPage.includes('id="ytOfflinePlay"') &&
    !musicPage.includes('id="ytOfflineAudio"'),
  "music has no unrequested offline fallback controls",
);
assert(
  !musicScript.includes("soma-offline-audio-v1") &&
    !musicScript.includes("cacheOfflineAudio"),
  "music does not cache a local audio fallback",
);
const totalTracks = Object.values(music).reduce(
  (total, collection) => total + collection.length,
  0,
);
const videoIds = Object.values(music).flatMap((collection) =>
  collection.map((track) => track.id || track.url),
);
assert(
  totalTracks === 108,
  `the complete music source contains ${totalTracks} tracks`,
);
assert(
  videoIds.every((id) => typeof id === "string" && id.trim()),
  "every music track has an ID or URL",
);
assert(
  new Set(videoIds).size === videoIds.length,
  "the music source has no duplicate IDs or URLs",
);

const pageFiles = readdirSync(root).filter((file) => file.endsWith(".html"));
assert(
  JSON.stringify(pageFiles) === JSON.stringify(["index.html"]),
  "the app has one HTML entry and clean React routes",
);

const pageSource = readdirSync(path.join(root, "src/pages"))
  .filter((file) => file.endsWith(".jsx"))
  .map((file) => readFileSync(path.join(root, "src/pages", file), "utf8"))
  .join("\n");
assert(
  !/href=\{?"[^"]+\.html(?:["?#]|$)/i.test(pageSource),
  "page components do not link to .html routes",
);

if (failures) process.exitCode = 1;
else
  console.log(
    `\nReact site checks passed. Music collections contain ${totalTracks} tracks.`,
  );
