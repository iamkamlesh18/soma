import React from "react";
import music from "../data/music.json";

const sourceSections = [
  {
    id: "isha",
    title: "Sounds of Isha",
    sub: "Chants, stotrams and instrumental music from the Isha channel.",
    items: music.isha,
  },
  {
    id: "devotional",
    title: "Devotional & bhajans",
    sub: "Marathi devotional, kirtan, film songs and shlokas from other artists.",
    items: music.devotional,
  },
  { id: "shelf", title: "Meditation shelf", items: music.shelf },
];

const sections = sourceSections.map((section) => ({
  ...section,
  items: section.items.map((track) => ({
    ...track,
    videoId: youtubeId(track),
  })),
}));
const tracks = sections.flatMap((section) => section.items);
const totalTracks = tracks.length;
const upNext = [
  "lacf-Wa4o_A",
  "Z1DP7MKH9Rc",
  "_Sbm7DSPddk",
  "DjD4WXMt4No",
  "ijpTQkFCjW8",
];

function youtubeId(track) {
  const source = track.id || track.url;
  const label = track.title || "Untitled";
  if (typeof source !== "string" || !source.trim()) {
    throw new Error(`Music track "${label}" needs a YouTube video ID or URL.`);
  }
  if (/^[A-Za-z0-9_-]{11}$/.test(source.trim())) return source.trim();

  let url;
  try {
    url = new URL(source.trim());
  } catch {
    throw new Error(`Invalid YouTube video ID or URL for "${label}".`);
  }
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  const id =
    host === "youtu.be"
      ? url.pathname.split("/").filter(Boolean)[0]
      : ["youtube.com", "m.youtube.com", "music.youtube.com"].includes(host)
        ? url.searchParams.get("v") ||
          url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1]
        : "";
  if (!id || !/^[A-Za-z0-9_-]{11}$/.test(id)) {
    throw new Error(`Unsupported YouTube video URL for "${label}".`);
  }
  return id;
}

if (new Set(tracks.map((track) => track.videoId)).size !== tracks.length) {
  throw new Error("Music catalogue contains duplicate YouTube video IDs.");
}

export const pageData = {
  route: "/music",
  title: "Music — Sōma",
  description: `Every Sounds of Isha chant, devotional, bhajan and meditation track on one page (${totalTracks} tracks) — a YouTube-style layout with a player that keeps playing while you browse.`,
  page: "music",
  scripts: ["assets/js/music.js"],
  hasFooter: false,
  upNext,
  chakras: [],
};

function MusicHeader() {
  return (
    <header className="ytbar">
      <a className="ytbar__brand" href="./music">
        <span className="ytbar__mark">
          <svg viewBox="0 0 48 48">
            <use href="#logo-mark" />
          </svg>
        </span>
        <span className="ytbar__word">
          Sōma<em>Music</em>
        </span>
      </a>
      <a className="ytbar__site" href="./" title="Back to the Sōma site">
        <svg viewBox="0 0 24 24">
          <use href="#i-arrow" />
        </svg>
        <span>Site</span>
      </a>
    </header>
  );
}

function MusicPlayer() {
  return (
    <section className="ytplayer" id="ytPlayer" aria-label="Music player">
      <div className="ytplayer__stage" id="ytStage">
        <div className="ytplayer__target" id="vplayerTarget" />
        <audio
          className="yt-offline-audio"
          id="ytOfflineAudio"
          controls
          loop
          preload="none"
          hidden
        />
        <div className="ytidle" id="ytIdle">
          <span className="ytidle__art">
            <svg viewBox="0 0 48 48">
              <use href="#logo-mark" />
            </svg>
          </span>
          <span className="ytidle__txt">
            <b>Choose a track</b>
            <small>Pick any card below to start listening.</small>
          </span>
        </div>
        <p className="ytplayer__error" id="vplayerError" role="alert" hidden />
      </div>
      <div className="yt-offline-tools">
        <button id="ytResumeButton" type="button" hidden>
          Resume song
        </button>
        <button id="ytOfflineSave" type="button">
          Save offline fallback · 3.3 MB
        </button>
        <button id="ytOfflinePlay" type="button">
          Play offline soundscape
        </button>
        <span id="ytOfflineStatus" role="status" aria-live="polite" />
      </div>
      <div className="yt-mini-bar">
        <span id="ytMiniTitle">Sōma Music</span>
        <a href="./music">Open library</a>
        <button id="ytPersistentResume" type="button" hidden>
          Resume
        </button>
        <button id="ytPersistentOffline" type="button" hidden>
          Offline
        </button>
        <button id="ytPersistentStop" type="button">
          Stop
        </button>
      </div>
    </section>
  );
}

function MusicLibraryHeader() {
  return (
    <section className="yt-library-head yt-section__head" id="home">
      <div className="yt-library-head__copy">
        <p className="yt-library-head__eyebrow">SŌMA MUSIC LIBRARY</p>
        <div className="yt-library-head__title">
          <h2>The complete music library</h2>
          <span className="yt-library-total" id="ytLibraryCount">
            {totalTracks} tracks
          </span>
        </div>
        <p>
          Browse every chant, devotional and meditation track in one place.
          Choose a collection below or explore the full shelf.
        </p>
      </div>
      <div
        className="yt-chips"
        role="group"
        aria-label="Browse music collections"
      >
        <button
          className="yt-chip is-active"
          type="button"
          data-filter="all"
          aria-pressed="true"
        >
          All tracks <span className="yt-chip__count">{totalTracks}</span>
        </button>
        {sections.map((section) => (
          <button
            key={section.id}
            className="yt-chip"
            type="button"
            data-filter={section.id}
            aria-pressed="false"
          >
            {section.title}{" "}
            <span className="yt-chip__count">{section.items.length}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function TrackCard({ track, collection }) {
  const author = track.author || "Sounds of Isha";
  return (
    <article
      className="vcard"
      data-song={track.videoId}
      data-title={track.title}
      data-author={author}
      data-category={collection}
      data-tag={track.tag || ""}
      data-note={track.note || ""}
      data-hours={track.hours || ""}
    >
      <button
        className="vcard__thumb"
        type="button"
        data-video={track.videoId}
        aria-label={`Play ${track.title}`}
      >
        <img
          src={`https://i.ytimg.com/vi/${track.videoId}/mqdefault.jpg`}
          alt=""
          loading="lazy"
          decoding="async"
          width="320"
          height="180"
        />
        <span className="vcard__played" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="vcard__play" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <use href="#i-play" />
          </svg>
        </span>
      </button>
      <div className="vcard__meta">
        <div className="vcard__txt">
          <h3>{track.title}</h3>
          <p className="vcard__by">{author}</p>
          {track.note && <p className="vcard__note">{track.note}</p>}
        </div>
        <button
          className="vcard__more"
          type="button"
          data-queue={track.videoId}
          aria-label={`Add ${track.title} to queue`}
          title="Add to queue"
        >
          <svg viewBox="0 0 24 24">
            <use href="#i-plus" />
          </svg>
        </button>
      </div>
    </article>
  );
}

function MusicCollection({ collection }) {
  return (
    <section className="yt-section" id={collection.id}>
      <div className="yt-section__head">
        <h2>
          {collection.title} <span>{collection.items.length}</span>
        </h2>
        {collection.sub && <p>{collection.sub}</p>}
      </div>
      <div className="yt-grid">
        {collection.items.map((track) => (
          <TrackCard
            key={track.id || track.url}
            track={track}
            collection={collection.id}
          />
        ))}
      </div>
    </section>
  );
}

function UpNextQueue() {
  return (
    <aside className="ytrail-right" id="ytQueue" aria-label="Queue">
      <div className="ytq__head">
        <h2>
          Up next{" "}
          <span className="ytq__count" id="ytQueueCount">
            0
          </span>
        </h2>
        <button className="ytq__clear" id="ytQueueClear" type="button">
          Clear
        </button>
      </div>
      <ol className="ytq" id="ytQueueList" />
      <p className="ytq__empty" id="ytQueueEmpty">
        Similar tracks are queued automatically. Use + to add your own.
      </p>
      <div
        className="ytq__controls"
        role="group"
        aria-label="Playback controls"
      >
        <button
          className="ytbtn ytbtn--solid"
          id="vpPrev"
          type="button"
          aria-label="Previous track"
          title="Previous track"
        >
          <svg viewBox="0 0 24 24">
            <use href="#i-prev" />
          </svg>
          <span>Previous</span>
        </button>
        <button
          className="ytbtn ytbtn--solid"
          id="vpNext"
          type="button"
          aria-label="Next track"
          title="Next track"
        >
          <svg viewBox="0 0 24 24">
            <use href="#i-next" />
          </svg>
          <span>Next</span>
        </button>
        <button
          className="ytbtn"
          id="vpStop"
          type="button"
          aria-label="Stop playback"
          title="Stop playback"
        >
          <svg viewBox="0 0 24 24">
            <use href="#i-stop" />
          </svg>
          <span>Stop</span>
        </button>
      </div>
    </aside>
  );
}

export default function MusicPage() {
  return (
    <main>
      <a id="musicTop" />
      <MusicHeader />
      <div className="yt-shell" id="ytShell">
        <div className="ytmain">
          <MusicPlayer />
          <MusicLibraryHeader />
          <div id="ytSections">
            {sections.map((collection) => (
              <MusicCollection key={collection.id} collection={collection} />
            ))}
          </div>
          <div className="yt-end" id="ytEnd">
            <p>That is the whole shelf.</p>
            <a className="ytbtn" href="#musicTop">
              Back to top
            </a>
          </div>
        </div>
        <UpNextQueue />
      </div>
    </main>
  );
}
