# Sōma — a quiet place to breathe

Sōma is a responsive meditation and listening site built with React, React Router and Vite. Its eight clean URLs are handled by React Router, and each page is a JSX component. Page-specific JavaScript behavior loads only when its route is visited.

Soundscapes, tones, art and particles are generated in the browser. The music page embeds YouTube videos and thumbnails; Google Fonts are requested from Google Fonts. There is no shared analytics or visitor database. Guided practice and audio playback time are stored in localStorage on the current device only.

The music player stays mounted while you browse other Sōma pages, remembers the selected track and playback position on this device, and offers supported lock-screen media controls. Similar tracks are queued automatically, with softer tracks grouped together. You can explicitly save a 3.3 MB, locally licensed ambient fallback for playback if the connection drops while Sōma is open; YouTube catalogue tracks still require a network connection. Background playback can still be limited by browser, device, and operating-system power policies.

## Pages

| Page | URL | What it holds |
|---|---|---|
| Home | `/` | An introduction and entry points into practice |
| Breathing | `/breathing` | Guided breathing patterns, a live orb and pranayama |
| Yoga | `/yoga` | Surya Namaskar: twelve steps with Sanskrit names, breathing cues, chakra focus and mantras |
| Frequencies | `/frequencies` | A guided sequence through Solfeggio-inspired, planetary and ambient tones |
| Nature sounds | `/nature` | Eight browser-generated nature and ambient soundscapes; multiple layers can play together |
| Chakras | `/chakras` | Seven chakra-inspired contemplative centres, yantra art, associated tones and a timer |
| Music | `/music` | All 108 catalogue tracks, collection filters, a persistent player across in-site navigation, playback restore and a related-track Up next queue |
| Journey | `/journey` | Guided practice and audio playback time, a 30-day practice heatmap and recent sessions, stored locally |

## Stack and structure

- **React 19** renders the shared application shell and route-specific page content.
- **React Router 7** handles clean client-side routes.
- **Vite 7** builds optimized, route-split production bundles and serves the development site.
- `src/components/` contains the shared shell and reusable UI; `src/pages/` contains editable JSX page components.
- `src/data/pages.json` holds page metadata and route-specific behavior; `src/data/music.json` is the complete, editable catalogue.
- Focused browser behavior modules remain in `assets/js/` and are loaded only for the page that uses them.
- `styles.css` holds the shared visual system; `assets/` contains supporting images, audio and browser modules.
- `vite.config.mjs` copies required assets into `dist/` and creates the GitHub Pages fallback.
- `.github/workflows/deploy.yml` builds and deploys the Vite output to GitHub Pages.

## Run locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`).

## Checks and production build

```bash
npm run check
npm test
npm run build
npm run preview
```

`npm run check` validates React routes, page components, audio behavior modules and music-catalogue integrity. `npm test` runs the focused Journey, frequency-sequence and nature-sound tests. The production site is written to `dist/`.

## Editing content

Edit a page in `src/pages/` and shared UI in `src/components/`. The music catalogue is `src/data/music.json`; add a track to `isha`, `devotional` or `shelf` with a YouTube video ID or supported link, title and author. Counts are derived from the catalogue.

## Deploying

Pushing to `main` runs the workflow and deploys the production output to GitHub Pages. Configure **Settings → Pages → Build and deployment → Source: GitHub Actions** once for a new repository. The workflow builds with the repository base path `/soma/`.

> Sound and frequency practices here are educational and contemplative, not medical treatment. Skip forceful breathwork during pregnancy or with cardiovascular conditions.

Journey totals are private to the browser and device where they were recorded. Audio playback is counted while the browser reports it active, including background playback. The browser or operating system may pause audio to save power. These totals do not represent all visitors, measure health outcomes, or prove that a practice was beneficial.

## Credits

Ambient track: “Spiritual Ambient” by [MusicLFiles](https://commons.wikimedia.org/wiki/Category:Files_by_MusicLFiles), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Source: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Spiritual_Ambient_by_MusicLFiles.ogg). Changes: looped and volume-adjusted for background listening.

The CC BY licence requires this attribution to stay visible wherever the track is used. It appears in the shared footer and must not be removed without also removing the audio file.
