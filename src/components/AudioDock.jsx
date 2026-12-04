import React from "react";
import Icon from "./Icon.jsx";

export default function AudioDock() {
  return (
    <>
      <div className="dock" id="dock" hidden aria-live="polite">
        <div className="dock__art" id="dockArt">
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <use href="#logo-mark" />
          </svg>
        </div>
        <div className="dock__body">
          <b id="dockTitle">—</b>
          <span id="dockSub">—</span>
          <div className="dock__eq" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="dock__vol">
          <button
            className="dock__btn dock__btn--mute"
            id="dockMute"
            type="button"
            aria-label="Mute"
            title="Mute"
          >
            <Icon id="i-volume" />
          </button>
          <input
            className="dock__range"
            id="dockVol"
            type="range"
            min="0"
            max="100"
            defaultValue="45"
            aria-label="Volume"
          />
        </div>
        <button
          className="dock__btn dock__btn--main"
          id="dockToggle"
          type="button"
          aria-label="Pause"
          title="Play / Pause"
        >
          <Icon id="i-pause" />
        </button>
        <button
          className="dock__btn dock__btn--close"
          id="dockClose"
          type="button"
          aria-label="Stop and close"
          title="Stop"
        >
          <Icon id="i-close" />
        </button>
      </div>
      <div className="ambient-prompt" id="ambientPrompt" hidden>
        <button className="ambient-prompt__btn" id="ambientStart" type="button">
          <Icon id="i-music" />
          <span>Play ambient music</span>
          <small>Spiritual Ambient · optional</small>
        </button>
        <button
          className="ambient-prompt__no"
          id="ambientNo"
          type="button"
          aria-label="Not now"
        >
          Not now
        </button>
      </div>
    </>
  );
}
