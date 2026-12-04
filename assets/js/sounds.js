/* =========================================================
   SŌMA — ambient soundscapes
   Live synthesis (no audio files): rain, ocean, forest, bowl.
   ========================================================= */
(() => {
  'use strict';

  const { $, $$ } = window.Soma;

  function initSounds() {
    const cards = $$('.sound-card');
    const statusDot = $('#audioDot');
    const statusEl = $('#audioStatus');
    const stopAll = $('#audioStop');
    if (!cards.length) return;

    const LABELS = {
      rain: 'Soft Rain',
      ocean: 'Ocean Breath',
      forest: 'Deep Forest',
      'singing-bowl': 'Singing Bowl',
      wind: 'Mountain Wind',
      stream: 'Forest Stream',
      night: 'Night Crickets',
      fire: 'Hearthside'
    };

    let ctx = null;
    let master = null;
    let noiseBuf = null;
    const layers = {};

    function ensureCtx() {
      if (ctx) return ctx;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      ctx.addEventListener('statechange', updateStatus);
      master = ctx.createGain();
      master.gain.value = 0;
      const shelf = ctx.createBiquadFilter();
      shelf.type = 'highshelf';
      shelf.frequency.value = 5200;
      shelf.gain.value = -6;
      master.connect(shelf);
      shelf.connect(ctx.destination);
      return ctx;
    }

    function getNoise() {
      if (noiseBuf) return noiseBuf;
      const len = Math.floor(ctx.sampleRate * 3);
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        d[i] = last * 3.2;
      }
      return noiseBuf;
    }

    function noiseSource() {
      const src = ctx.createBufferSource();
      src.buffer = getNoise();
      src.loop = true;
      return src;
    }

    function lfo(freq, depth, target) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = freq;
      g.gain.value = depth;
      o.connect(g).connect(target);
      o.start();
      return o;
    }

    const builders = {
      rain() {
        const out = ctx.createGain();
        out.gain.value = 0;
        out.connect(master);

        const n = noiseSource();
        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass'; hp.frequency.value = 900;
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass'; lp.frequency.value = 7200; lp.Q.value = 0.5;
        n.connect(hp).connect(lp).connect(out);

        const drop = ctx.createGain();
        drop.gain.value = 0;
        drop.connect(master);
        const dn = noiseSource();
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = 6;
        dn.connect(bp).connect(drop);

        n.start(); dn.start();
        out.gain.setTargetAtTime(0.28, ctx.currentTime, 1.2);
        return {
          gain: out,
          stop() { try { n.stop(); dn.stop(); } catch (e) {} }
        };
      },

      ocean() {
        const out = ctx.createGain();
        out.gain.value = 0;
        out.connect(master);

        const n = noiseSource();
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass'; lp.frequency.value = 520; lp.Q.value = 0.7;
        const swell = ctx.createGain();
        swell.gain.value = 0.5;
        n.connect(lp).connect(swell).connect(out);

        const l1 = lfo(0.08, 0.32, swell.gain);
        const l2 = lfo(0.045, 0.18, swell.gain);

        const body = ctx.createGain();
        body.gain.value = 0.22;
        body.connect(out);
        const sub = ctx.createOscillator();
        sub.type = 'sine'; sub.frequency.value = 58;
        sub.connect(body);

        n.start(); sub.start();
        out.gain.setTargetAtTime(0.42, ctx.currentTime, 1.6);
        return {
          gain: out,
          stop() { try { n.stop(); sub.stop(); l1.stop(); l2.stop(); } catch (e) {} }
        };
      },

      forest() {
        const out = ctx.createGain();
        out.gain.value = 0;
        out.connect(master);

        const n = noiseSource();
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass'; bp.frequency.value = 1400; bp.Q.value = 0.9;
        const g = ctx.createGain();
        g.gain.value = 0.16;
        n.connect(bp).connect(g).connect(out);
        const l = lfo(0.06, 0.09, g.gain);

        let birdTimer = null;
        const chirp = () => {
          if (!ctx) return;
          const o = ctx.createOscillator();
          const cg = ctx.createGain();
          o.type = 'sine';
          const base = 1800 + Math.random() * 1400;
          const t = ctx.currentTime;
          o.frequency.setValueAtTime(base, t);
          o.frequency.exponentialRampToValueAtTime(base * 1.6, t + 0.08);
          o.frequency.exponentialRampToValueAtTime(base * 1.1, t + 0.18);
          cg.gain.setValueAtTime(0, t);
          cg.gain.linearRampToValueAtTime(0.035, t + 0.02);
          cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
          o.connect(cg).connect(out);
          o.start(t); o.stop(t + 0.34);
          birdTimer = setTimeout(chirp, 1600 + Math.random() * 5200);
        };
        n.start();
        birdTimer = setTimeout(chirp, 1200);
        out.gain.setTargetAtTime(0.34, ctx.currentTime, 1.4);
        return {
          gain: out,
          stop() { clearTimeout(birdTimer); try { n.stop(); l.stop(); } catch (e) {} }
        };
      },

      'singing-bowl'() {
        const out = ctx.createGain();
        out.gain.value = 0;
        out.connect(master);

        const freqs = [110, 165, 220.5, 329.6, 440];
        const gains = [0.16, 0.1, 0.075, 0.04, 0.022];
        const oscs = [];
        freqs.forEach((f, i) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = i % 2 ? 'triangle' : 'sine';
          o.frequency.value = f;
          o.detune.value = (Math.random() - 0.5) * 8;
          g.gain.value = 0;
          g.gain.setTargetAtTime(gains[i], ctx.currentTime + i * 0.35, 2.2);
          o.connect(g).connect(out);
          o.start();
          oscs.push(o, lfo(0.12 + i * 0.03, 0.6 + i * 0.2, o.detune));
        });

        let bellTimer = null;
        const strike = () => {
          if (!ctx) return;
          const t = ctx.currentTime;
          [[523.25, 0.05, 7], [1046.5, 0.015, 4]].forEach(([f, vol, dur]) => {
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = 'sine';
            o.frequency.value = f;
            g.gain.setValueAtTime(0, t);
            g.gain.linearRampToValueAtTime(vol, t + 0.01);
            g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            o.connect(g).connect(out);
            o.start(t); o.stop(t + dur);
          });
          bellTimer = setTimeout(strike, 15000 + Math.random() * 6000);
        };
        bellTimer = setTimeout(strike, 800);

        out.gain.setTargetAtTime(0.38, ctx.currentTime, 1.8);
        return {
          gain: out,
          stop() { clearTimeout(bellTimer); oscs.forEach((o) => { try { o.stop(); } catch (e) {} }); }
        };
      },

      wind() {
        const out = ctx.createGain();
        out.gain.value = 0;
        out.connect(master);
        const n = noiseSource();
        const low = ctx.createBiquadFilter();
        low.type = 'lowpass'; low.frequency.value = 480; low.Q.value = 0.6;
        const gust = ctx.createGain();
        gust.gain.value = 0.24;
        n.connect(low).connect(gust).connect(out);
        const slow = lfo(0.055, 0.17, gust.gain);
        const quick = lfo(0.11, 0.05, gust.gain);
        n.start();
        out.gain.setTargetAtTime(0.32, ctx.currentTime, 1.8);
        return {
          gain: out,
          stop() { try { n.stop(); slow.stop(); quick.stop(); } catch (e) {} }
        };
      },

      stream() {
        const out = ctx.createGain();
        out.gain.value = 0;
        out.connect(master);
        const n = noiseSource();
        const band = ctx.createBiquadFilter();
        band.type = 'bandpass'; band.frequency.value = 650; band.Q.value = 0.45;
        const ripple = ctx.createGain();
        ripple.gain.value = 0.12;
        n.connect(band).connect(ripple).connect(out);
        const sway = lfo(0.08, 0.06, ripple.gain);
        let timer = null;
        let active = true;
        const bubble = () => {
          if (!active) return;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const t = ctx.currentTime;
          const f = 180 + Math.random() * 420;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, t);
          osc.frequency.exponentialRampToValueAtTime(f * 1.35, t + 0.08);
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(0.018, t + 0.025);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
          osc.connect(gain).connect(out);
          osc.start(t); osc.stop(t + 0.24);
          timer = setTimeout(bubble, 250 + Math.random() * 850);
        };
        n.start();
        timer = setTimeout(bubble, 300);
        out.gain.setTargetAtTime(0.38, ctx.currentTime, 1.5);
        return {
          gain: out,
          stop() { active = false; clearTimeout(timer); try { n.stop(); sway.stop(); } catch (e) {} }
        };
      },

      night() {
        const out = ctx.createGain();
        out.gain.value = 0;
        out.connect(master);
        const n = noiseSource();
        const low = ctx.createBiquadFilter();
        low.type = 'lowpass'; low.frequency.value = 1050; low.Q.value = 0.5;
        n.connect(low).connect(out);
        let active = true;
        let timer = null;
        const chirp = () => {
          if (!active) return;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const t = ctx.currentTime;
          const f = 2100 + Math.random() * 900;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, t);
          osc.frequency.linearRampToValueAtTime(f * 1.08, t + 0.16);
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(0.016, t + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
          osc.connect(gain).connect(out);
          osc.start(t); osc.stop(t + 0.44);
          timer = setTimeout(chirp, 1800 + Math.random() * 4600);
        };
        n.start();
        timer = setTimeout(chirp, 900);
        out.gain.setTargetAtTime(0.12, ctx.currentTime, 2);
        return {
          gain: out,
          stop() { active = false; clearTimeout(timer); try { n.stop(); } catch (e) {} }
        };
      },

      fire() {
        const out = ctx.createGain();
        out.gain.value = 0;
        out.connect(master);
        const bed = noiseSource();
        const low = ctx.createBiquadFilter();
        low.type = 'lowpass'; low.frequency.value = 420; low.Q.value = 0.7;
        bed.connect(low).connect(out);
        let active = true;
        let timer = null;
        const crackle = () => {
          if (!active) return;
          const source = noiseSource();
          const band = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          const t = ctx.currentTime;
          source.loop = false;
          band.type = 'bandpass'; band.frequency.value = 900 + Math.random() * 3000; band.Q.value = 4;
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(0.07 + Math.random() * 0.06, t + 0.008);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06 + Math.random() * 0.08);
          source.connect(band).connect(gain).connect(out);
          source.start(t); source.stop(t + 0.16);
          timer = setTimeout(crackle, 160 + Math.random() * 1100);
        };
        bed.start();
        timer = setTimeout(crackle, 450);
        out.gain.setTargetAtTime(0.3, ctx.currentTime, 1.6);
        return {
          gain: out,
          stop() {
            active = false;
            clearTimeout(timer);
            try { bed.stop(); } catch (e) {}
          }
        };
      }
    };

    function updateStatus() {
      const on = Object.keys(layers);
      const playing = on.length > 0 && ctx?.state === 'running';
      window.SomaJourney?.trackAudio('soundscapes', playing);
      if (window.navigator?.mediaSession && !window.SomaMusic?.hasTrack()) {
        if (typeof window.MediaMetadata === 'function') {
          window.navigator.mediaSession.metadata = new window.MediaMetadata({
            title: on.length ? on.map((key) => LABELS[key]).join(' + ') : 'Nature sounds',
            artist: 'Sōma',
            album: 'Sound garden'
          });
        }
        window.navigator.mediaSession.playbackState = playing ? 'playing' : on.length ? 'paused' : 'none';
      }
      if (master && ctx) {
        master.gain.setTargetAtTime(on.length ? 0.78 / Math.sqrt(on.length) : 0, ctx.currentTime, 0.18);
      }
      if (on.length) {
        statusDot.classList.toggle('is-live', playing);
        statusEl.textContent = playing
          ? 'Playing — ' + on.map((k) => LABELS[k]).join(' + ')
          : 'Audio paused by the browser — tap a sound to resume.';
      } else {
        statusDot.classList.remove('is-live');
        statusEl.textContent = 'Choose a soundscape to begin.';
        stopAll.disabled = true;
      }
      if (on.length) stopAll.disabled = false;
      cards.forEach((c) => {
        const isOn = !!layers[c.dataset.sound];
        c.classList.toggle('is-on', isOn);
        $('.toggle', c).setAttribute('aria-pressed', String(isOn));
      });
    }

    function stopLayer(key) {
      const layer = layers[key];
      if (!layer) return;
      layer.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.35);
      setTimeout(() => {
        layer.node.stop();
        layer.gain.disconnect();
      }, 1100);
      delete layers[key];
      updateStatus();
    }

    function stopAllSounds() {
      Object.keys(layers).forEach(stopLayer);
    }

    function stopEverything() {
      if (window.SomaAudio?.stopAll) window.SomaAudio.stopAll();
      else stopAllSounds();
    }

    function toggleSound(card) {
      const key = card.dataset.sound;
      const C = ensureCtx();
      if (!C) { statusEl.textContent = 'Your browser does not support audio'; return; }
      if (C.state !== 'running') {
        C.resume().catch(() => {
          statusEl.textContent = 'Tap again to resume audio.';
        });
      }
      if (layers[key]) stopLayer(key);
      else {
        const built = builders[key]();
        layers[key] = { gain: built.gain, node: built };
        updateStatus();
      }
    }

    cards.forEach((card) => {
      $('.toggle', card).addEventListener('click', (e) => { e.stopPropagation(); toggleSound(card); });
      card.addEventListener('click', (e) => {
        if (e.target.closest('.toggle')) return;
        toggleSound(card);
      });
    });

    stopAll.addEventListener('click', stopEverything);
    const unregisterStopper = window.SomaAudio?.registerStopper(stopAllSounds);
    const unregisterPageStopper = window.SomaAudio?.registerPageStopper(stopAllSounds);
    const routeController = new AbortController();

    document.addEventListener('visibilitychange', () => {
      if (document.hidden || !ctx || !Object.keys(layers).length || ctx.state === 'running') return;
      ctx.resume().catch(() => {
        statusEl.textContent = 'Tap a sound to resume playback.';
      });
    }, { signal: routeController.signal });
    window.addEventListener('soma:navigate', () => {
      routeController.abort();
      unregisterStopper?.();
      unregisterPageStopper?.();
    }, { once: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initSounds);
  else initSounds();
})();
