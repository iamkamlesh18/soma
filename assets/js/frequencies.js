/* =========================================================
   SŌMA — guided frequency sequence
   ========================================================= */
(() => {
  'use strict';

  const { $, $$ } = window.Soma;
  const grid = $('#freqGrid');
  if (!grid) return;

  const cards = $$('.freq');
  const sequenceCards = Array.from(grid.querySelectorAll('.freq'));
  const chips = $$('.freq-toolbar [data-filter]');
  const durationButtons = $$('.freq-session__choice[data-session-duration]');
  const modeButtons = $$('.freq-session__choice[data-output-mode]');
  const playButton = $('#freqPlaySequence');
  const stopButton = $('#freqStopAll');
  const sessionStatus = $('#freqSessionStatus');
  const masterSlider = $('#freqMasterVolume');
  const masterValue = $('#freqMasterValue');
  let ctx = null;
  let master = null;
  let currentVoice = null;
  let session = [];
  let sessionIndex = -1;
  let selectedDuration = 10;
  let activeDuration = 10;
  let outputMode = 'headphones';
  let masterLevel = 35;
  let sessionActive = false;
  let ticker = null;
  let mediaSignature = '';
  const routeController = new AbortController();

  function toneKey(card) {
    return card.dataset.toneKey || `${card.dataset.hz}-${card.dataset.name}`;
  }

  function ensureContext() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    ctx.addEventListener('statechange', updateTracking);
    master = ctx.createGain();
    master.gain.value = 1;
    master.connect(ctx.destination);
    return ctx;
  }

  function pitchAttenuation(hz) {
    if (hz <= 300) return 1;
    const progress = Math.min(1, (hz - 300) / (963 - 300));
    return Math.max(0.1, 1 - progress * 0.9);
  }

  function outputGain(card) {
    const profileLevel = outputMode === 'headphones' ? 0.16 : 0.22;
    return profileLevel * masterLevel / 100 * pitchAttenuation(Number(card.dataset.hz));
  }

  function setTracked(voice, playing) {
    if (voice.tracked === playing) return;
    voice.tracked = playing;
    window.SomaJourney?.trackAudio(`frequency-${voice.key}`, playing);
  }

  function updateTracking() {
    if (currentVoice) setTracked(currentVoice, ctx?.state === 'running' && !currentVoice.stopping);
    updateMediaSession();
    render();
  }

  function updateMediaSession() {
    const mediaSession = window.navigator?.mediaSession;
    if (!mediaSession || window.SomaMusic?.hasTrack()) return;
    const state = currentVoice
      ? ctx?.state === 'running' ? 'playing' : 'paused'
      : 'none';
    const card = currentVoice?.card;
    const title = card ? `${card.dataset.name} · ${card.dataset.hz} Hz` : 'Frequency sequence';
    const signature = `${title}:${state}`;
    if (signature === mediaSignature) return;
    mediaSignature = signature;
    if (typeof window.MediaMetadata === 'function') {
      mediaSession.metadata = new window.MediaMetadata({
        title,
        artist: 'Sōma',
        album: 'Guided frequency sequence'
      });
    }
    mediaSession.playbackState = state;
  }

  function updateTicker() {
    if (currentVoice && ticker === null) ticker = window.setInterval(render, 300);
    if (!currentVoice && ticker !== null) {
      window.clearInterval(ticker);
      ticker = null;
    }
  }

  function render() {
    cards.forEach((card) => {
      const active = currentVoice?.key === toneKey(card);
      const status = card.querySelector('.freq__status');
      const remaining = active && ctx ? Math.max(0, Math.ceil(currentVoice.endAt - ctx.currentTime)) : 0;
      card.classList.toggle('is-playing', active);
      if (status) {
        status.textContent = active
          ? ctx?.state === 'running'
            ? `Tone ${sessionIndex + 1} of ${session.length} · ${remaining}s left`
            : 'Waiting for browser audio'
          : 'Included in the listening sequence';
      }
    });

    if (playButton) {
      playButton.querySelector('span').textContent = sessionActive ? 'Restart sequence' : 'Play sequence';
    }
    if (stopButton) stopButton.disabled = !sessionActive && !currentVoice;
    durationButtons.forEach((button) => {
      button.disabled = sessionActive;
      button.setAttribute('aria-pressed', String(Number(button.dataset.sessionDuration) === selectedDuration));
    });
    modeButtons.forEach((button) => {
      button.disabled = sessionActive;
      const selected = button.dataset.outputMode === outputMode;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    chips.forEach((button) => { button.disabled = sessionActive; });
    if (masterSlider) masterSlider.value = String(masterLevel);
    if (masterValue) masterValue.textContent = `${masterLevel}%`;

    if (sessionActive && currentVoice && sessionStatus) {
      const remaining = Math.max(0, Math.ceil(currentVoice.endAt - (ctx?.currentTime || 0)));
      sessionStatus.textContent = `Tone ${sessionIndex + 1} of ${session.length}: ${currentVoice.card.dataset.name} · ${remaining}s remaining`;
    }
    updateMediaSession();
    updateTicker();
  }

  function disconnectVoice(voice) {
    try { voice.oscillator.disconnect(); } catch (e) { /* node may already be disconnected */ }
    try { voice.gain.disconnect(); } catch (e) { /* node may already be disconnected */ }
  }

  function finishVoice(voice) {
    const isCurrent = currentVoice === voice;
    disconnectVoice(voice);
    if (!isCurrent) return;
    currentVoice = null;
    setTracked(voice, false);
    if (sessionActive) {
      sessionIndex += 1;
      if (sessionIndex < session.length) {
        playCurrentTone();
        return;
      }
      sessionActive = false;
      if (sessionStatus) sessionStatus.textContent = `Sequence complete · ${session.length} tones played.`;
    }
    render();
  }

  function stopCurrentVoice() {
    const voice = currentVoice;
    if (!voice || voice.stopping) return;
    currentVoice = null;
    voice.stopping = true;
    setTracked(voice, false);
    const now = ctx.currentTime;
    voice.gain.gain.cancelScheduledValues(now);
    voice.gain.gain.setTargetAtTime(0.0001, now, 0.04);
    try { voice.oscillator.stop(now + 0.2); } catch (e) { /* oscillator may already be ending */ }
  }

  function stopSequence(message = 'Sequence stopped.') {
    const wasActive = sessionActive || !!currentVoice;
    sessionActive = false;
    session = [];
    sessionIndex = -1;
    stopCurrentVoice();
    if (wasActive && sessionStatus) sessionStatus.textContent = message;
    render();
  }

  function resumeContext() {
    if (!ctx || ctx.state === 'running') return;
    ctx.resume().catch(() => {
      sessionActive = false;
      stopCurrentVoice();
      if (sessionStatus) sessionStatus.textContent = 'Audio could not resume. Press Play sequence to try again.';
      render();
    });
  }

  function playCurrentTone() {
    const card = session[sessionIndex];
    if (!card) return;
    const audio = ensureContext();
    if (!audio) {
      sessionActive = false;
      if (sessionStatus) sessionStatus.textContent = 'Audio is not supported in this browser.';
      render();
      return;
    }
    if (audio.state !== 'running') resumeContext();

    const now = audio.currentTime;
    const endAt = now + activeDuration;
    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.setTargetAtTime(outputGain(card), now, 0.12);
    gain.connect(master);

    const oscillator = audio.createOscillator();
    oscillator.type = 'sine';
    oscillator.frequency.value = Number(card.dataset.hz);
    oscillator.connect(gain);

    const voice = {
      key: toneKey(card),
      card,
      oscillator,
      gain,
      endAt,
      tracked: false,
      stopping: false
    };
    currentVoice = voice;
    oscillator.onended = () => finishVoice(voice);
    oscillator.start(now);
    gain.gain.setTargetAtTime(0.0001, Math.max(now + 0.1, endAt - 0.22), 0.07);
    oscillator.stop(endAt);
    if (sessionStatus) {
      sessionStatus.textContent = `Tone ${sessionIndex + 1} of ${session.length}: ${card.dataset.name} · ${activeDuration}s`;
    }
    setTracked(voice, audio.state === 'running');
    render();
  }

  function startSequence() {
    const selectedCards = sequenceCards.filter((card) => card.style.display !== 'none');
    if (!selectedCards.length) {
      if (sessionStatus) sessionStatus.textContent = 'No tones are available in this filter.';
      return;
    }
    if (sessionActive || currentVoice) stopSequence('Restarting sequence.');
    session = selectedCards;
    sessionIndex = 0;
    activeDuration = selectedDuration;
    sessionActive = true;
    playCurrentTone();
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((item) => item.classList.remove('is-active'));
      chip.classList.add('is-active');
      const filter = chip.dataset.filter;
      sequenceCards.forEach((card) => {
        const hz = parseFloat(card.dataset.hz);
        const isSol = !!card.querySelector('.tag');
        let show = true;
        if (filter === 'solfeggio') show = isSol;
        else if (filter === 'other') show = !isSol;
        else if (filter === 'high') show = hz >= 500;
        else if (filter === 'low') show = hz < 300;
        card.style.display = show ? '' : 'none';
      });
    });
  });

  durationButtons.forEach((button) => {
    button.addEventListener('click', () => {
      selectedDuration = Number(button.dataset.sessionDuration);
      render();
      if (sessionStatus) sessionStatus.textContent = `Ready · ${selectedDuration} seconds per tone. Higher pitches play more softly.`;
    });
  });

  modeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      outputMode = button.dataset.outputMode;
      render();
    });
  });

  if (masterSlider) {
    masterSlider.addEventListener('input', () => {
      masterLevel = Number(masterSlider.value);
      if (currentVoice && ctx) {
        currentVoice.gain.gain.setTargetAtTime(outputGain(currentVoice.card), ctx.currentTime, 0.08);
      }
      render();
    });
  }

  if (playButton) playButton.addEventListener('click', startSequence);
  if (stopButton) stopButton.addEventListener('click', () => stopSequence());
  const unregisterStopper = window.SomaAudio?.registerStopper(stopSequence);
  const unregisterPageStopper = window.SomaAudio?.registerPageStopper(stopSequence);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && ctx?.state !== 'running' && currentVoice) resumeContext();
  }, { signal: routeController.signal });
  window.addEventListener('pagehide', () => {
    if (ticker !== null) window.clearInterval(ticker);
  }, { signal: routeController.signal });
  window.addEventListener('soma:navigate', () => {
    routeController.abort();
    unregisterStopper?.();
    unregisterPageStopper?.();
  }, { once: true });

  render();
})();
