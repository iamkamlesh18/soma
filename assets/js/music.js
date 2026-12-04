/* =========================================================
   SŌMA — music page, YouTube-style

   · The player stays in normal document flow, like a standard
     video watch page, so it never covers the catalogue.
   · Selecting another track swaps the video in the SAME iframe,
     so there is never a second audio source.
   · Never pauses on tab switch / minimise / scroll.
     YouTube's own controls do the transport work.
   · Collection filters browse the complete catalogue.
   · Up next (right rail) + any track can be queued with +,
     with previous / next walking the list.
   ========================================================= */
(() => {
  'use strict';

  const { $, $$ } = window.Soma;

  const shell = $('.yt-shell');
  if (!shell) return;

  const routeController = new AbortController();
  const API_SRC = 'https://www.youtube.com/iframe_api';
  /* ---------- elements ---------- */
  const playerEl = $('#ytPlayer');
  const idleEl = $('#ytIdle');
  const target = $('#vplayerTarget');
  const offlineAudio = $('#ytOfflineAudio');
  const offlineSaveButton = $('#ytOfflineSave');
  const offlinePlayButton = $('#ytOfflinePlay');
  const offlineMiniButton = $('#ytPersistentOffline');
  const offlineStatus = $('#ytOfflineStatus');
  const errEl = $('#vplayerError');
  const persistentPlayer = $('#musicPersistent');
  const miniTitle = $('#ytMiniTitle');
  const resumeButton = $('#ytPersistentResume');
  const pageResumeButton = $('#ytResumeButton');
  const pageUpNext = Array.isArray(window.SOMA_UPNEXT)
    ? [...window.SOMA_UPNEXT]
    : [];
  const queueList = $('#ytQueueList');
  const queueEmpty = $('#ytQueueEmpty');
  const filterButtons = $$('.yt-chip[data-filter]');
  const libraryCountEl = $('#ytLibraryCount');
  const endEl = $('#ytEnd');
  const catalogCards = $$('#ytSections [data-song]');
  const fullCatalogCount = new Set(catalogCards.map((el) => el.dataset.song)).size;

  let yt = null;
  let ready = false;
  let apiPromise = null;
  let loadedTrackId = null;
  let current = null;            // { id, title, author }
  let resumePosition = 0;
  let positionReady = true;
  let shouldResume = true;
  let offlineActive = false;
  let offlineSelected = false;
  let storageErrorReported = false;
  let saveTimer = null;
  let offlineObjectUrl = null;
  const OFFLINE_CACHE = 'soma-offline-audio-v1';
  const OFFLINE_SAVED_KEY = 'soma.music.offlineAudio.v1';
  const OFFLINE_AUDIO_URL = new URL(
    `${window.SOMA_ASSET_BASE || '/'}assets/audio/spiritual-ambient.ogg`,
    window.location.origin,
  ).href;
  window.SomaMusic = {
    hasTrack: () =>
      (!!current || offlineSelected) &&
      persistentPlayer?.dataset.playing === 'true'
  };

  const queue = [];              // [{ id, title, author }] — up next
  const queueIds = new Set();
  let activeFilter = 'all';
  const PLAYBACK_STORAGE_KEY = 'soma.music.playback.v1';

  ['https://www.youtube.com', 'https://i.ytimg.com', 'https://googlevideo.com']
    .forEach((url) => {
      if (document.querySelector(`link[rel="preconnect"][href="${url}"]`)) return;
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = url;
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    });

  async function setOfflineAudio(response) {
    const blob = await response.blob();
    if (offlineObjectUrl) URL.revokeObjectURL(offlineObjectUrl);
    offlineObjectUrl = URL.createObjectURL(blob);
    offlineAudio.src = offlineObjectUrl;
    offlineAudio.load();
    if (persistentPlayer) {
      persistentPlayer.dataset.offlineReady = 'true';
      persistentPlayer.dataset.playing = 'true';
      if (offlineMiniButton) offlineMiniButton.hidden = false;
      if (!persistentPlayer.classList.contains('is-active')) {
        persistentPlayer.dataset.youtubeTrack = String(!!current?.id);
        if (miniTitle && !current?.id) {
          miniTitle.textContent = 'Offline soundscape ready';
        }
        if (playerEl) playerEl.classList.add('is-playing');
        if (idleEl) idleEl.hidden = true;
      }
    }
  }

  async function cacheOfflineAudio() {
    if (!('caches' in window)) {
      throw new Error('Offline audio storage is not supported by this browser.');
    }
    const cache = await window.caches.open(OFFLINE_CACHE);
    let response = await cache.match(OFFLINE_AUDIO_URL);
    if (!response) {
      response = await fetch(OFFLINE_AUDIO_URL);
      if (!response.ok) {
        throw new Error('The offline soundscape could not be downloaded.');
      }
      await cache.put(OFFLINE_AUDIO_URL, response.clone());
    }
    await setOfflineAudio(response);
    localStorage.setItem(OFFLINE_SAVED_KEY, 'true');
  }

  offlineSaveButton?.addEventListener('click', async () => {
    offlineSaveButton.disabled = true;
    if (offlineStatus) offlineStatus.textContent = 'Saving the offline soundscape…';
    try {
      await cacheOfflineAudio();
      if (offlineStatus) {
        offlineStatus.textContent = 'Offline soundscape is ready on this device.';
      }
    } catch (error) {
      console.error('Unable to save the Sōma offline soundscape.', error);
      if (offlineStatus) offlineStatus.textContent = error.message;
    } finally {
      offlineSaveButton.disabled = false;
    }
  });

  async function playOfflineFallback() {
    if (!offlineAudio.src) {
      if (offlineStatus) {
        offlineStatus.textContent = 'Save the offline soundscape first, then tap Play.';
      }
      return;
    }
    if (yt && ready) yt.pauseVideo();
    shouldResume = false;
    errEl.hidden = true;
    savePlayback();
    target.hidden = true;
    offlineAudio.hidden = false;
    if (idleEl) idleEl.hidden = true;
    offlineActive = true;
    offlineSelected = true;
    if (persistentPlayer) {
      persistentPlayer.dataset.offlineActive = 'true';
      persistentPlayer.dataset.youtubeTrack = 'false';
      persistentPlayer.dataset.playing = 'true';
    }
    if (miniTitle) miniTitle.textContent = 'Spiritual Ambient · offline';
    playerEl.classList.add('is-playing');
    try {
      await offlineAudio.play();
      if (offlineStatus) offlineStatus.textContent = 'Playing the saved offline soundscape.';
    } catch (error) {
      console.error('Unable to play the saved Sōma offline soundscape.', error);
      if (offlineStatus) offlineStatus.textContent = 'Tap Play on the audio controls to start.';
    }
  }

  offlinePlayButton?.addEventListener('click', playOfflineFallback);
  offlineMiniButton?.addEventListener('click', playOfflineFallback);

  try {
    if (localStorage.getItem(OFFLINE_SAVED_KEY) === 'true' && 'caches' in window) {
      window.caches.open(OFFLINE_CACHE)
        .then((cache) => cache.match(OFFLINE_AUDIO_URL))
        .then((response) => {
          if (response) return setOfflineAudio(response);
          localStorage.removeItem(OFFLINE_SAVED_KEY);
          throw new Error('The saved offline soundscape is missing from this device.');
        })
        .catch((error) => {
          console.error('Unable to load the saved Sōma offline soundscape.', error);
          if (offlineStatus) offlineStatus.textContent = error.message;
        });
    }
  } catch (error) {
    console.error('Unable to check for the saved Sōma offline soundscape.', error);
    if (offlineStatus) offlineStatus.textContent = error.message;
  }

  function resizePlayer() {
    if (!yt || !ready || !target.clientWidth || !target.clientHeight) return;
    yt.setSize(target.clientWidth, target.clientHeight);
  }

  if ('ResizeObserver' in window) {
    new ResizeObserver(resizePlayer).observe(target);
  } else {
    window.addEventListener('resize', resizePlayer);
  }

  function showPlayerError(message) {
    errEl.replaceChildren(document.createTextNode(message));
    if (current?.id) {
      const link = document.createElement('a');
      link.href = `https://www.youtube.com/watch?v=${encodeURIComponent(current.id)}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Open on YouTube';
      errEl.append(document.createTextNode(' '), link);
    }
    errEl.hidden = false;
    if (current?.id) {
      playerEl.classList.add('is-playing');
      if (persistentPlayer) persistentPlayer.dataset.playing = 'true';
      setResumeVisible(true);
      updateMediaSession('paused');
    } else {
      playerEl.classList.remove('is-playing');
      if (persistentPlayer) persistentPlayer.dataset.playing = 'false';
      if (persistentPlayer) persistentPlayer.dataset.offlineActive = 'false';
      if (persistentPlayer) persistentPlayer.dataset.youtubeTrack = 'false';
      setResumeVisible(false);
      updateMediaSession('none');
    }
  }

  /* ---------- track lookup ---------- */
  const trackOf = (el) => ({
    id: el.dataset.song,
    title: el.dataset.title || 'Untitled',
    author: el.dataset.author || '',
    tag: el.dataset.tag || '',
    category: el.dataset.category || '',
    note: el.dataset.note || '',
    hours: el.dataset.hours || ''
  });

  function findTrack(id) {
    const el = $(`[data-song="${id}"]`);
    return el ? trackOf(el) : null;
  }

  function moodOf(track) {
    const text = `${track.title} ${track.tag} ${track.note} ${track.hours || ''}`;
    if (/\b(soft|calm|gentle|sleep|ambient|meditat\w*|instrumental|slow|quiet|still|bansuri|flute|drone|candlelight|rain|focus|relax|vairagya)\b/i.test(text)) {
      return 'soft';
    }
    if (/\b(devotional|bhajan|kirtan|aarti|ram|shiva)\b/i.test(text)) {
      return 'devotional';
    }
    if (/\b(chant|mantra|stotram|shloka|om)\b/i.test(text)) {
      return 'chant';
    }
    return 'general';
  }

  function recommendationScore(candidate, selected) {
    let score = 0;
    const selectedMood = moodOf(selected);
    const candidateMood = moodOf(candidate);
    if (selectedMood !== 'general' && selectedMood === candidateMood) {
      score += selectedMood === 'soft' ? 100 : 55;
    }
    if (selected.tag && candidate.tag.toLowerCase() === selected.tag.toLowerCase()) {
      score += 45;
    }
    if (selected.category === candidate.category) score += 15;
    if (selected.author && candidate.author === selected.author) score += 10;
    return score;
  }

  function upNextOrder(id = current?.id) {
    const selected = id ? findTrack(id) : null;
    if (!selected) {
      const preferred = pageUpNext.filter((trackId) => findTrack(trackId));
      const seen = new Set(preferred);
      return preferred.concat(
        catalogCards
          .map((el) => el.dataset.song)
          .filter((trackId) => !seen.has(trackId)),
      );
    }
    const similar = catalogCards
      .map(trackOf)
      .filter((track) => track.id !== selected.id)
      .sort((a, b) => recommendationScore(b, selected) - recommendationScore(a, selected));
    return [selected.id, ...similar.map((track) => track.id)];
  }

  function reportStorageError(error) {
    if (storageErrorReported) return;
    storageErrorReported = true;
    console.error('Unable to access saved Sōma Music playback.', error);
  }

  function readSavedPlayback() {
    try {
      const raw = localStorage.getItem(PLAYBACK_STORAGE_KEY);
      if (!raw) return null;
      const saved = JSON.parse(raw);
      if (
        !saved ||
        typeof saved.id !== 'string' ||
        !Number.isFinite(Number(saved.position)) ||
        Number(saved.position) < 0
      ) {
        return null;
      }
      return saved;
    } catch (error) {
      reportStorageError(error);
      return null;
    }
  }

  function savePlayback() {
    if (!current) return;
    const playerPosition =
      yt &&
      ready &&
      positionReady &&
      loadedTrackId === current.id &&
      typeof yt.getCurrentTime === 'function'
        ? Number(yt.getCurrentTime())
        : resumePosition;
    if (Number.isFinite(playerPosition) && playerPosition >= 0) {
      resumePosition = playerPosition;
    }
    try {
      localStorage.setItem(
        PLAYBACK_STORAGE_KEY,
        JSON.stringify({
          id: current.id,
          title: current.title,
          author: current.author,
          position: resumePosition,
          playing: shouldResume,
          queue: queue.map((track) => track.id)
        }),
      );
      storageErrorReported = false;
    } catch (error) {
      reportStorageError(error);
    }
  }

  function clearSavedPlayback() {
    try {
      localStorage.removeItem(PLAYBACK_STORAGE_KEY);
      storageErrorReported = false;
    } catch (error) {
      reportStorageError(error);
    }
  }

  function startSavingPlayback() {
    if (saveTimer === null) {
      saveTimer = window.setInterval(savePlayback, 5000);
    }
  }

  function setResumeVisible(visible) {
    if (resumeButton) resumeButton.hidden = !visible;
    if (pageResumeButton) pageResumeButton.hidden = !visible;
  }

  function restorePlayback() {
    const saved = readSavedPlayback();
    const track = saved && catalogCards
      .map(trackOf)
      .find((item) => item.id === saved.id);
    if (!track) return;

    current = track;
    resumePosition = Number(saved.position);
    positionReady = resumePosition === 0;
    shouldResume = saved.playing !== false;
    startSavingPlayback();
    const queuedIds = new Set();
    if (Array.isArray(saved.queue)) {
      saved.queue.forEach((id) => {
        const queuedTrack = findTrack(id);
        if (queuedTrack && queuedTrack.id !== current.id && !queuedIds.has(id)) {
          queue.push(queuedTrack);
          queueIds.add(id);
          queuedIds.add(id);
        }
      });
    }

    if (persistentPlayer) {
      persistentPlayer.dataset.playing = 'true';
      persistentPlayer.dataset.youtubeTrack = 'true';
    }
    playerEl.classList.add('is-playing');
    if (idleEl) idleEl.hidden = true;
    if (miniTitle) miniTitle.textContent = current.title;
    setResumeVisible(!shouldResume);
    markPlaying();
    renderQueue();
    updateMediaSession('paused');

    const restoredId = current.id;
    if (window.navigator.onLine === false) {
      showPlayerError('You are offline. Resume when connected or play the saved offline soundscape.');
      return;
    }
    loadApi()
      .then(() => {
        if (current?.id === restoredId) {
          buildPlayer(restoredId, resumePosition, shouldResume);
        }
      })
      .catch(() => {
        showPlayerError('The saved track could not be resumed.');
      });
  }

  function stepFrom(id, dir) {
    const order = upNextOrder();
    const i = order.indexOf(id);
    if (i === -1) return null;
    return order[(i + dir + order.length) % order.length] || null;
  }

  /* =========================================================
     1. IFrame API
     ========================================================= */
  function loadApi() {
    if (apiPromise) return apiPromise;
    apiPromise = new Promise((resolve, reject) => {
      if (window.YT && window.YT.Player) return resolve();

      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prev === 'function') prev();
        resolve();
      };

      let settled = false;
      if (!document.querySelector(`script[src="${API_SRC}"]`)) {
        const s = document.createElement('script');
        s.src = API_SRC;
        s.async = true;
        s.onerror = () => { if (!settled) { settled = true; reject(new Error('api')); } };
        document.head.appendChild(s);
      }

      setTimeout(() => {
        if (settled) return;
        if (window.YT && window.YT.Player) { settled = true; resolve(); }
        else { settled = true; reject(new Error('timeout')); }
      }, 12000);
    }).catch((err) => {
      apiPromise = null;          // allow a retry on the next play
      throw err;
    });
    return apiPromise;
  }

  let playerApiWarmupStarted = false;
  function warmPlayerApi() {
    if (playerApiWarmupStarted) return;
    playerApiWarmupStarted = true;
    loadApi().catch((error) => {
      console.info('YouTube player preloading failed; playback will retry on selection.', error);
    });
  }
  shell.addEventListener('pointerover', warmPlayerApi, { once: true });
  shell.addEventListener('pointerdown', warmPlayerApi, { once: true });

  /* =========================================================
     2. Player
     ========================================================= */
  function mount() {
    const holder = document.createElement('div');
    holder.id = 'ytMount';
    holder.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;background:#000;overflow:hidden';
    target.innerHTML = '';
    target.hidden = false;
    target.appendChild(holder);
    return holder;
  }

  function buildPlayer(id, startSeconds = 0, autoplay = true) {
    // a previous API/iframe may have been destroyed by stopAll — start fresh
    if (yt && (!ready || !document.body.contains(yt.getIframe?.() || null))) {
      try { yt.destroy(); } catch (e) { /* already gone */ }
      yt = null;
      ready = false;
    }

    if (yt && ready) {
      // same instance, new video — this is what prevents double audio
      loadedTrackId = id;
      const video = { videoId: id, startSeconds };
      if (autoplay) yt.loadVideoById(video);
      else yt.cueVideoById(video);
      return;
    }

    loadedTrackId = id;
    yt = new window.YT.Player(mount(), {
      videoId: id,
      playerVars: {
        autoplay: autoplay ? 1 : 0,
        start: Math.floor(startSeconds),
        rel: 0,
        modestbranding: 1,
        playsinline: 1,
        fs: 1,
        ...(window.location.origin && window.location.origin !== 'null'
          ? { origin: window.location.origin } : {})
      },
      events: {
        onReady: () => {
          ready = true;
          errEl.hidden = true;
          // YouTube sizes itself from the iframe on load — nudge it into place
          setTimeout(() => {
            try {
              yt.setSize(target.clientWidth, target.clientHeight);
              if (startSeconds > 0) yt.seekTo(startSeconds, true);
              positionReady = true;
              savePlayback();
            } catch (e) { /* player may have been stopped during setup */ }
          }, 300);
          if (!autoplay) setResumeVisible(true);
          // player events shouldn't pause anything on tab switch
          const frame = target.querySelector('iframe');
          if (frame) frame.removeAttribute('tabindex');
        },
        onStateChange: (e) => {
          window.SomaJourney?.trackAudio(
            'youtube-music',
            e.data === window.YT.PlayerState.PLAYING
          );
          if (e.data === window.YT.PlayerState.PLAYING) {
            shouldResume = true;
            setResumeVisible(false);
            updateMediaSession('playing');
            savePlayback();
          } else if (e.data === window.YT.PlayerState.PAUSED) {
            shouldResume = false;
            setResumeVisible(true);
            updateMediaSession('paused');
            savePlayback();
          } else if (e.data === window.YT.PlayerState.ENDED) {
            shouldResume = false;
            updateMediaSession('none');
            savePlayback();
          }
          // roll on to the next track when one ends
          if (e.data === window.YT.PlayerState.ENDED) go(1);
        },
        onAutoplayBlocked: () => {
          shouldResume = false;
          setResumeVisible(true);
          updateMediaSession('paused');
          savePlayback();
        },
        onError: (event) => {
          window.SomaJourney?.trackAudio('youtube-music', false);
          showPlayerError(
            event.data === 101 || event.data === 150
              ? 'This video cannot be embedded here.'
              : 'This video could not be played here.'
          );
        }
      }
    });
  }

  function playTrack(id, title, author) {
    if (!id) return;
    errEl.hidden = true;
    if (offlineSelected) {
      if (offlineActive) offlineAudio.pause();
      offlineAudio.hidden = true;
      target.hidden = false;
      offlineActive = false;
      offlineSelected = false;
      if (persistentPlayer) persistentPlayer.dataset.offlineActive = 'false';
    }

    const sameTrack = current?.id === id;
    const same = sameTrack && ready;
    resumePosition = sameTrack ? resumePosition : 0;
    positionReady = sameTrack ? positionReady : true;
    current = { id, title: title || 'Untitled', author: author || '' };
    shouldResume = true;
    startSavingPlayback();

    playerEl.classList.add('is-playing');
    if (persistentPlayer) {
      persistentPlayer.dataset.playing = 'true';
      persistentPlayer.dataset.youtubeTrack = 'true';
    }
    if (miniTitle) miniTitle.textContent = current.title;
    setResumeVisible(false);
    updateMediaSession('none');
    if (idleEl) idleEl.hidden = true;
    if (ready) errEl.hidden = true;   // stale API warning while re-mounting

    markPlaying();

    // Up next: a track you play leaves the queue, anything else stays.
    // If nothing was queued by hand, the following tracks are queued for you.
    if (queueIds.has(id)) {
      queueIds.delete(id);
      const i = queue.findIndex((t) => t.id === id);
      if (i !== -1) queue.splice(i, 1);
    } else if (!queue.length) {
      fillQueue(id);
    }
    renderQueue();

    if (same) {
      yt.playVideo();
      return;
    }
    if (sameTrack) return;

    const startSeconds = resumePosition;
    loadApi()
      .then(() => {
        if (current?.id === id) {
          errEl.hidden = true;
          buildPlayer(id, startSeconds);
        }
      })
      .catch(() => {
        showPlayerError('The player could not load this video.');
      });
  }

  /* put the tracks after `id` into Up next (so next/autoplay work) */
  function fillQueue(id, count = 6) {
    const order = upNextOrder(id);
    const start = order.indexOf(id);
    if (start === -1) return;
    for (let n = 1; n <= count; n++) {
      const t = findTrack(order[(start + n) % order.length]);
      if (t && t.id !== id) addToQueueSilently(t);
    }
  }

  function addToQueueSilently(track) {
    if (!track || !track.id || queueIds.has(track.id)) return;
    queueIds.add(track.id);
    queue.push(track);
  }

  function go(dir) {
    let next;
    if (dir > 0 && queue.length) {
      next = queue[0];
    } else {
      const fromId = current ? current.id : upNextOrder()[0];
      const id = stepFrom(fromId, dir);
      next = id ? findTrack(id) : null;
    }
    if (!next) return;
    if (queue.length) queueIds.delete(next.id);
    playTrack(next.id, next.title, next.author);
  }

  function stopAll() {
    window.SomaJourney?.trackAudio('youtube-music', false);
    offlineAudio?.pause();
    if (offlineAudio) {
      offlineAudio.currentTime = 0;
      offlineAudio.hidden = true;
    }
    offlineActive = false;
    offlineSelected = false;
    if (yt) {
      try {
        if (typeof yt.stopVideo === 'function') yt.stopVideo();
        yt.destroy();
      } catch (e) { /* player already torn down */ }
    }
    yt = null;
    ready = false;
    loadedTrackId = null;
    current = null;
    resumePosition = 0;
    positionReady = true;
    shouldResume = false;
    if (saveTimer !== null) {
      window.clearInterval(saveTimer);
      saveTimer = null;
    }
    target.innerHTML = '';
    target.hidden = false;
    if (persistentPlayer) persistentPlayer.dataset.playing = 'false';
    if (persistentPlayer) persistentPlayer.dataset.youtubeTrack = 'false';
    if (persistentPlayer) persistentPlayer.dataset.offlineActive = 'false';
    if (miniTitle) miniTitle.textContent = 'Sōma Music';
    setResumeVisible(false);
    clearSavedPlayback();
    updateMediaSession('none');
    errEl.hidden = true;
    if (idleEl) idleEl.hidden = false;
    playerEl.classList.remove('is-playing');
    markPlaying();
  }

  function updateMediaSession(playbackState) {
    const session = window.navigator?.mediaSession;
    if (!session) return;
    if (typeof window.MediaMetadata === 'function' && offlineSelected) {
      session.metadata = new window.MediaMetadata({
        title: 'Spiritual Ambient',
        artist: 'MusicLFiles',
        album: 'Sōma Offline Soundscape',
      });
    } else if (current && typeof window.MediaMetadata === 'function') {
      session.metadata = new window.MediaMetadata({
        title: current.title,
        artist: current.author || 'Sōma Music',
        album: 'Sōma Music Library',
        artwork: [{
          src: `https://i.ytimg.com/vi/${current.id}/mqdefault.jpg`,
          sizes: '320x180',
          type: 'image/jpeg',
        }],
      });
    }
    session.playbackState = playbackState;
  }

  function setMediaSessionAction(action, handler) {
    const session = window.navigator?.mediaSession;
    if (typeof session?.setActionHandler !== 'function') return;
    try {
      session.setActionHandler(action, handler);
    } catch (error) {
      if (error.name !== 'NotSupportedError') throw error;
    }
  }

  setMediaSessionAction('play', () =>
    offlineSelected ? offlineAudio.play() : yt?.playVideo(),
  );
  setMediaSessionAction('pause', () =>
    offlineSelected ? offlineAudio.pause() : yt?.pauseVideo(),
  );
  setMediaSessionAction('previoustrack', () => go(-1));
  setMediaSessionAction('nexttrack', () => go(1));
  setMediaSessionAction('stop', stopAll);

  /* highlight every card and queue item that is playing */
  function markPlaying() {
    const id = current && current.id;
    $$('[data-song]').forEach((el) => {
      el.classList.toggle('is-playing', !!id && el.dataset.song === id);
    });
    $$('#ytQueueList li').forEach((li) => {
      li.classList.toggle('is-current', !!id && li.dataset.song === id);
    });
  }

  /* =========================================================
     3. Up next
     ========================================================= */
  function renderQueue() {
    if (!queueList) return;
    queueList.innerHTML = queue.map((t) => `
      <li data-song="${t.id}" data-title="${t.title.replace(/"/g, '')}" data-author="${(t.author || '').replace(/"/g, '')}">
        <img src="https://i.ytimg.com/vi/${t.id}/mqdefault.jpg" alt="" loading="lazy" />
        <span class="ytq__text">
          <b>${t.title}</b>
          <small>${t.author || 'Sounds of Isha'}</small>
        </span>
        <button class="ytq__x" data-unqueue="${t.id}" aria-label="Remove ${t.title.replace(/"/g, '')} from queue" title="Remove">
          <svg viewBox="0 0 24 24"><use href="#i-close"></use></svg>
        </button>
      </li>`).join('');
    if (queueEmpty) queueEmpty.hidden = queue.length > 0;
    const queueCount = $('#ytQueueCount');
    if (queueCount) queueCount.textContent = String(queue.length);
    markPlaying();
    savePlayback();
  }

  function addToQueue(track) {
    addToQueueSilently(track);
    renderQueue();
  }

  function removeFromQueue(id) {
    const i = queue.findIndex((t) => t.id === id);
    if (i === -1) return;
    queue.splice(i, 1);
    queueIds.delete(id);
    renderQueue();
  }

  queueList?.addEventListener('click', (e) => {
    const x = e.target.closest('[data-unqueue]');
    if (x) {
      e.stopPropagation();
      removeFromQueue(x.dataset.unqueue);
      return;
    }
    const li = e.target.closest('li');
    if (!li) return;
    playTrack(li.dataset.song, li.dataset.title, li.dataset.author);
    backToPlayer();
  });

  $('#ytQueueClear')?.addEventListener('click', () => {
    queue.length = 0;
    queueIds.clear();
    renderQueue();
  });

  /* =========================================================
     4. Cards → play, + → queue
     ========================================================= */
  document.addEventListener('click', (e) => {
    if (!shell.contains(e.target)) return;
    const plus = e.target.closest('[data-queue]');
    if (plus) {
      e.preventDefault();
      const t = findTrack(plus.dataset.queue);
      if (t && !queueIds.has(t.id)) {
        addToQueue(t);
        plus.classList.add('is-done');
        setTimeout(() => plus.classList.remove('is-done'), 900);
      }
      return;
    }

    const btn = e.target.closest('[data-video]');
    if (btn) {
      const cardEl = btn.closest('[data-song]');
      const t = cardEl ? trackOf(cardEl) : { id: btn.dataset.video };
      playTrack(t.id, t.title, t.author);
      return;
    }

    // clicking the title area of a card also plays it
    const cardEl = e.target.closest('.vcard__meta');
    if (cardEl) {
      const parent = cardEl.closest('[data-song]');
      if (parent) {
        const t = trackOf(parent);
        playTrack(t.id, t.title, t.author);
      }
    }
  }, { signal: routeController.signal });

  $('#vpStop')?.addEventListener('click', stopAll);
  $('#ytPersistentStop')?.addEventListener('click', stopAll);
  const resumePlayback = () => {
    if (!current) return;
    shouldResume = true;
    setResumeVisible(false);
    errEl.hidden = true;
    if (yt && ready && loadedTrackId === current.id) {
      yt.playVideo();
    } else {
      const { id } = current;
      loadApi()
        .then(() => {
          if (current?.id === id) buildPlayer(id, resumePosition, true);
        })
        .catch(() => showPlayerError('The player could not load this video.'));
    }
    savePlayback();
  };
  resumeButton?.addEventListener('click', resumePlayback);
  pageResumeButton?.addEventListener('click', resumePlayback);
  $('#vpNext')?.addEventListener('click', () => go(1));
  $('#vpPrev')?.addEventListener('click', () => go(-1));

  /* =========================================================
     5. Return to the player from the queue
     ========================================================= */
  function barOffset() {
    const bar = $('.ytbar');
    return ((bar && bar.offsetHeight) || 62) + 12;
  }

  function backToPlayer() {
    const top = playerEl.getBoundingClientRect().top + window.scrollY - barOffset();
    window.scrollTo({ top, behavior: 'smooth' });
  }

  /* =========================================================
     6. Collection filters
     ========================================================= */
  function applyFilters() {
    const matchingIds = new Set();

    catalogCards.forEach((el) => {
      const matches = activeFilter === 'all' || el.dataset.category === activeFilter;
      el.hidden = !matches;
      if (matches) matchingIds.add(el.dataset.song);
    });

    $$('#ytSections .yt-section').forEach((section) => {
      const visibleCount = section.querySelectorAll('[data-song]:not([hidden])').length;
      const count = section.querySelector('.yt-section__head h2 span');
      if (count) count.textContent = String(visibleCount);
      section.hidden = (activeFilter !== 'all' && section.id !== activeFilter) || visibleCount === 0;
    });

    filterButtons.forEach((button) => {
      const selected = button.dataset.filter === activeFilter;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });

    if (libraryCountEl) {
      libraryCountEl.textContent = activeFilter === 'all'
        ? `${fullCatalogCount} tracks`
        : `${matchingIds.size} of ${fullCatalogCount} tracks`;
    }
    if (endEl) endEl.hidden = activeFilter !== 'all';
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      applyFilters();
    });
  });

  /* a section link must open the list at the top, not behind the player */
  document.addEventListener('click', (e) => {
    if (!shell.contains(e.target)) return;
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const targetEl = document.getElementById(id);
    if (!targetEl) return;
    e.preventDefault();
    const gap = playerEl.getBoundingClientRect().height + barOffset() + 16;
    const top = targetEl.getBoundingClientRect().top + window.scrollY - gap;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }, { signal: routeController.signal });

  /* =========================================================
     7. Small polish
     ========================================================= */
  document.addEventListener('keydown', (e) => {
    if (document.body.dataset.page !== 'music') return;
    if (e.key === 'ArrowRight' && e.shiftKey && current) { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft' && e.shiftKey && current) { e.preventDefault(); go(-1); }
  }, { signal: routeController.signal });

  /* never pause on visibility change — music keeps playing.
     (Nothing is registered here, deliberately.) */

  restorePlayback();
  applyFilters();
  if (!current) renderQueue();
  offlineAudio?.addEventListener('play', () => {
    offlineActive = true;
    offlineSelected = true;
    if (persistentPlayer) persistentPlayer.dataset.offlineActive = 'true';
    playerEl.classList.add('is-playing');
    if (persistentPlayer) persistentPlayer.dataset.playing = 'true';
    if (miniTitle) miniTitle.textContent = 'Spiritual Ambient · offline';
    setResumeVisible(false);
    updateMediaSession('playing');
  });
  offlineAudio?.addEventListener('pause', () => {
    offlineActive = false;
    if (persistentPlayer) persistentPlayer.dataset.offlineActive = 'false';
    if (!offlineAudio.ended) updateMediaSession('paused');
  });
  window.addEventListener('pagehide', savePlayback);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) savePlayback();
  });
})();
