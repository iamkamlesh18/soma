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
  const errEl = $('#vplayerError');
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
  let current = null;            // { id, title, author }

  const queue = [];              // [{ id, title, author }] — up next
  const queueIds = new Set();
  let activeFilter = 'all';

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
    playerEl.classList.remove('is-playing');
    $$('[data-song].is-playing').forEach((el) => el.classList.remove('is-playing'));
  }

  /* ---------- track lookup ---------- */
  const trackOf = (el) => ({
    id: el.dataset.song,
    title: el.dataset.title || 'Untitled',
    author: el.dataset.author || ''
  });

  function findTrack(id) {
    const el = $(`[data-song="${id}"]`);
    return el ? trackOf(el) : null;
  }

  function upNextOrder() {
    const ids = (window.SOMA_UPNEXT || []).filter((id) => findTrack(id));
    const seen = new Set(ids);
    const rest = catalogCards.map((el) => el.dataset.song);
    return ids.concat(rest.filter((id) => !seen.has(id) && seen.add(id)));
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

  /* =========================================================
     2. Player
     ========================================================= */
  function mount() {
    const holder = document.createElement('div');
    holder.id = 'ytMount';
    holder.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;background:#000;overflow:hidden';
    target.innerHTML = '';
    target.appendChild(holder);
    return holder;
  }

  function buildPlayer(id) {
    // a previous API/iframe may have been destroyed by stopAll — start fresh
    if (yt && (!ready || !document.body.contains(yt.getIframe?.() || null))) {
      try { yt.destroy(); } catch (e) { /* already gone */ }
      yt = null;
      ready = false;
    }

    if (yt && ready) {
      // same instance, new video — this is what prevents double audio
      yt.loadVideoById(id);
      return;
    }

    yt = new window.YT.Player(mount(), {
      videoId: id,
      playerVars: {
        autoplay: 1,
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
            try { yt.setSize(target.clientWidth, target.clientHeight); } catch (e) { /* older builds */ }
          }, 300);
          // player events shouldn't pause anything on tab switch
          const frame = target.querySelector('iframe');
          if (frame) frame.removeAttribute('tabindex');
        },
        onStateChange: (e) => {
          window.SomaJourney?.trackAudio(
            'youtube-music',
            e.data === window.YT.PlayerState.PLAYING
          );
          // roll on to the next track when one ends
          if (e.data === window.YT.PlayerState.ENDED) go(1);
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

    const same = current && current.id === id && ready;
    current = { id, title: title || 'Untitled', author: author || '' };

    playerEl.classList.add('is-playing');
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

    loadApi()
      .then(() => {
        errEl.hidden = true;
        buildPlayer(id);
      })
      .catch(() => {
        showPlayerError('The player could not load this video.');
      });
  }

  /* put the tracks after `id` into Up next (so next/autoplay work) */
  function fillQueue(id, count = 6) {
    const order = upNextOrder();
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
    if (yt) {
      try {
        if (typeof yt.stopVideo === 'function') yt.stopVideo();
        yt.destroy();
      } catch (e) { /* player already torn down */ }
    }
    yt = null;
    ready = false;
    current = null;
    target.innerHTML = '';
    errEl.hidden = true;
    if (idleEl) idleEl.hidden = false;
    playerEl.classList.remove('is-playing');
    markPlaying();
  }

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
    if (e.key === 'ArrowRight' && e.shiftKey && current) { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft' && e.shiftKey && current) { e.preventDefault(); go(-1); }
  }, { signal: routeController.signal });

  /* never pause on visibility change — music keeps playing.
     (Nothing is registered here, deliberately.) */

  const unregisterPageStopper = window.SomaAudio?.registerPageStopper(stopAll);
  window.addEventListener('soma:navigate', () => {
    stopAll();
    routeController.abort();
    unregisterPageStopper?.();
  }, { once: true });

  applyFilters();
  renderQueue();
})();
