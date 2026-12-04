/* =========================================================
   SŌMA — one audio engine for the whole site

   · Ambient track  : assets/audio/spiritual-ambient.ogg (CC BY 4.0)
   · Frequency tones: managed by frequencies.js, independently of this dock
   · Dock           : floating mini-player on every page
   · Persistence    : ambient playback state is remembered between page
                      loads and can resume after the next user gesture.

   Browsers forbid audio without a gesture, so playback is armed on
   the first click / key / scroll and the dock always shows a pause.
   ========================================================= */
(() => {
  'use strict';

  const STORE = 'soma.audio.v1';
  const TRACK = {
    id: 'ambient',
    title: 'Spiritual Ambient',
    sub: 'MusicLFiles · CC BY 4.0',
    src: `${window.SOMA_ASSET_BASE || '/'}assets/audio/spiritual-ambient.ogg`,
    volume: 45
  };

  /* ---------- persisted state ---------- */
  const defaults = () => ({ kind: null, hz: null, name: null, paused: false, vol: 45, armed: false });

  function readState() {
    try {
      const raw = localStorage.getItem(STORE);
      if (!raw) return defaults();
      const s = JSON.parse(raw);
      return Object.assign(defaults(), s);
    } catch (e) {
      return defaults();
    }
  }

  const state = readState();
  const stopHandlers = new Set();
  const pageStopHandlers = new Set();

  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* private mode */ }
  }

  /* ---------- audio graph ---------- */
  let ctx = null;
  let masterGain = null;
  let ambientEl = null;
  let tone = null;               // { osc, osc2, gain }

  function ensureCtx() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    masterGain = ctx.createGain();
    masterGain.gain.value = state.vol / 100;
    masterGain.connect(ctx.destination);
    return ctx;
  }

  function resumeCtx() {
    if (ctx && ctx.state === 'suspended') ctx.resume();
  }

  function getAmbient() {
    if (ambientEl) return ambientEl;
    ambientEl = new Audio(TRACK.src);
    ambientEl.loop = true;
    ambientEl.preload = 'none';
    ambientEl.volume = state.vol / 100;
    ambientEl.addEventListener('error', () => {
      setSub('Audio file could not load');
    });
    return ambientEl;
  }

  /* ---------- dock UI ---------- */
  const dock = document.getElementById('dock');
  const dockTitle = document.getElementById('dockTitle');
  const dockSub = document.getElementById('dockSub');
  const dockArt = document.getElementById('dockArt');
  const dockToggle = document.getElementById('dockToggle');
  const dockMute = document.getElementById('dockMute');
  const dockVol = document.getElementById('dockVol');
  const dockClose = document.getElementById('dockClose');

  const promptEl = document.getElementById('ambientPrompt');
  const promptStart = document.getElementById('ambientStart');
  const promptNo = document.getElementById('ambientNo');

  const hasDock = !!dock;

  function setSub(text) {
    if (dockSub && text) dockSub.textContent = text;
  }

  function playing() {
    if (state.kind === 'ambient') return !!ambientEl && !ambientEl.paused && !ambientEl.ended;
    if (state.kind === 'tone') return !!tone;
    return false;
  }

  function render() {
    if (!hasDock) return;
    const active = state.kind === null ? false : true;

    dock.hidden = !active;
    document.body.classList.toggle('has-dock', active);
    if (!active) return;

    if (state.kind === 'ambient') {
      dockTitle.textContent = TRACK.title;
      dockSub.textContent = playing() ? TRACK.sub : 'Paused · ' + TRACK.sub;
      dockArt.style.setProperty('--dc', 'rgba(121,242,220,.35)');
      dockArt.classList.remove('is-tone');
    } else {
      dockTitle.textContent = `${state.hz} Hz`;
      dockSub.textContent = (state.name || 'Frequency') + (playing() ? '' : ' · paused');
      dockArt.style.setProperty('--dc', 'rgba(139,123,247,.45)');
      dockArt.classList.add('is-tone');
    }

    dock.classList.toggle('is-paused', !playing());
    dockToggle.innerHTML = `<svg viewBox="0 0 24 24" class="ico"><use href="#${playing() ? 'i-pause' : 'i-play'}"></use></svg>`;
    dockToggle.setAttribute('aria-label', playing() ? 'Pause' : 'Play');

    const muted = state.vol === 0;
    dockMute.innerHTML = `<svg viewBox="0 0 24 24" class="ico"><use href="#${muted ? 'i-mute' : 'i-volume'}"></use></svg>`;
    dockMute.setAttribute('aria-label', muted ? 'Unmute' : 'Mute');
    dockVol.value = String(state.vol);

  }

  /* ---------- helpers ---------- */
  function setVolume(v) {
    state.vol = Math.max(0, Math.min(100, Number(v) || 0));
    if (ambientEl) ambientEl.volume = state.vol / 100;
    if (masterGain && ctx) masterGain.gain.setTargetAtTime(state.vol / 100, ctx.currentTime, 0.08);
    save();
    render();
  }

  function arming() {
    if (!state.armed) {
      state.armed = true;
      save();
    }
  }

  /* ---------- ambient ---------- */
  function startAmbient({ announce } = {}) {
    arming();
    stopTone();
    state.kind = 'ambient';
    state.hz = null;
    state.name = TRACK.title;
    state.paused = false;
    save();

    const el = getAmbient();
    el.volume = state.vol / 100;
    const p = el.play();
    const notePlayback = () => {
      if (!el.paused) window.SomaJourney?.trackAudio('ambient', true);
    };
    if (p && p.then) p.then(notePlayback).catch(() => {
      window.SomaJourney?.trackAudio('ambient', false);
      setSub('Press play to start');
    });
    else notePlayback();
    hidePrompt();
    render();
    if (announce) dock?.classList.add('is-flash');
  }

  function pauseAmbient() {
    if (ambientEl) ambientEl.pause();
    window.SomaJourney?.trackAudio('ambient', false);
    state.paused = true;
    save();
    render();
  }

  function resumeAmbient() {
    const el = getAmbient();
    el.volume = state.vol / 100;
    const p = el.play();
    const notePlayback = () => {
      if (!el.paused) window.SomaJourney?.trackAudio('ambient', true);
    };
    if (p && p.then) p.then(notePlayback).catch(() => {
      window.SomaJourney?.trackAudio('ambient', false);
      setSub('Ready · press play');
    });
    else notePlayback();
    state.paused = false;
    save();
    render();
  }

  /* ---------- tones ---------- */
  function startTone(hz, name) {
    const c = ensureCtx();
    if (!c) return;
    resumeCtx();
    stopAmbient();
    stopTone(true);

    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.85, c.currentTime + 1.1);
    g.connect(masterGain);

    const osc = c.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = hz;
    osc.connect(g);
    osc.start();

    const osc2 = c.createOscillator();
    const g2 = c.createGain();
    g2.gain.value = 0.12;
    osc2.type = 'triangle';
    osc2.frequency.value = hz * 2;
    osc2.connect(g2);
    g2.connect(g);
    osc2.start();

    // devices without Web Audio reach fallback: silent, but reflected in UI
    tone = { osc, osc2, gain: g };
    window.SomaJourney?.trackAudio('shared-tone', true);
    state.kind = 'tone';
    state.hz = hz;
    state.name = name;
    state.paused = false;
    arming();
    save();
    render();
  }

  function stopTone(keepState) {
    if (tone && ctx) {
      const t = ctx.currentTime;
      try {
        tone.gain.gain.cancelScheduledValues(t);
        tone.gain.gain.setTargetAtTime(0.0001, t, 0.12);
        tone.osc.stop(t + 1.2);
        tone.osc2.stop(t + 1.2);
      } catch (e) { /* already stopped */ }
    }
    tone = null;
    window.SomaJourney?.trackAudio('shared-tone', false);
    if (!keepState) {
      state.kind = null;
      state.hz = null;
      state.name = null;
      state.paused = false;
      save();
      render();
    }
  }

  function resumeTone() {
    if (state.hz == null) return;
    startTone(state.hz, state.name);
  }

  function stopAmbient() {
    if (ambientEl && !ambientEl.paused) ambientEl.pause();
    window.SomaJourney?.trackAudio('ambient', false);
  }

  function registerStopper(handler) {
    if (typeof handler !== 'function') return () => {};
    stopHandlers.add(handler);
    return () => stopHandlers.delete(handler);
  }

  function registerPageStopper(handler) {
    if (typeof handler !== 'function') return () => {};
    pageStopHandlers.add(handler);
    return () => pageStopHandlers.delete(handler);
  }

  function stopPageAudio() {
    [...pageStopHandlers].forEach((handler) => handler());
  }

  function stopAll() {
    stopTone();
    stopAmbient();
    [...stopHandlers].forEach((handler) => handler());
    state.kind = null;
    state.hz = null;
    state.name = null;
    state.paused = false;
    save();
    render();
  }

  /* ---------- public control ---------- */
  function toggle() {
    if (!state.kind) { showPrompt(); return; }
    if (state.kind === 'ambient') {
      if (playing()) pauseAmbient();
      else resumeAmbient();
    } else if (playing()) {
      stopTone();
    } else {
      resumeTone();
    }
  }

  /* ---------- prompt (first-visit nudge) ---------- */
  function hidePrompt() {
    if (promptEl) promptEl.hidden = true;
    sessionStorage.setItem('soma.prompt.done', '1');
  }

  function showPrompt() {
    if (!promptEl || sessionStorage.getItem('soma.prompt.done')) return;
    promptEl.hidden = false;
  }

  if (promptStart) {
    promptStart.addEventListener('click', () => startAmbient({ announce: true }));
  }
  if (promptNo) promptNo.addEventListener('click', hidePrompt);

  /* ---------- wire dock ---------- */
  if (hasDock) {
    dockToggle.addEventListener('click', toggle);
    dockClose.addEventListener('click', stopAll);
    dockMute.addEventListener('click', () => {
      if (state.vol === 0) {
        setVolume(state.lastVol || 45);
      } else {
        state.lastVol = state.vol;
        setVolume(0);
      }
    });
    dockVol.addEventListener('input', () => setVolume(dockVol.value));
  }

  /* ---------- first-gesture auto-start ----------
     Browsers block sound until the visitor interacts. On a returned
     visit (or after they pressed play before) we start the ambient
     bed on the very first click / key / scroll AND show the pause. */
  function armGesture() {
    const evs = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'];
    const once = () => {
      evs.forEach((ev) => window.removeEventListener(ev, once));
      if (state.kind === 'ambient' && state.paused) {
        resumeAmbient();
      } else if (state.kind === 'tone' && state.paused) {
        resumeTone();
      }
    };
    evs.forEach((ev) => window.addEventListener(ev, once, { passive: true, once: true }));
  }

  /* ---------- restore on load ---------- */
  function restore() {
    if (state.kind === 'tone') {
      state.kind = null;
      state.hz = null;
      state.name = null;
      state.paused = false;
      save();
    }
    if (state.kind) {
      // We were playing when the visitor navigated away: browsers block audio
      // until a gesture, so show the dock as paused and resume on first touch.
      const wasPlaying = !state.paused;
      state.paused = true;
      if (state.kind === 'tone') stopTone(true);
      render();
      if (wasPlaying) armGesture();
      return;
    }
    render();
    // first visit: offer the ambient track gently
    setTimeout(showPrompt, 4200);
  }

  /* keep every page in sync if two tabs are open */
  window.addEventListener('storage', (e) => {
    if (e.key !== STORE) return;
    const next = readState();
    Object.assign(state, next);
    render();
  });

  restore();

  /* Shared controls let page-specific audio engines join Stop all. */
  window.SomaAudio = {
    startTone, stopTone, startAmbient, pauseAmbient, setVolume, toggle, stopAll,
    registerStopper, registerPageStopper, stopPageAudio, TRACK
  };
})();
