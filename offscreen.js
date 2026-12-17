// offscreen.js - Persistent local OST audio player inside Chrome MV3 Offscreen Document
// Survives page reloads, tab navigation, and closed tabs as long as the browser is running.

(function () {
  'use strict';

  const TRACKS = {
    cyberpunk: {
      file: 'audio/cyberpunk_rebel_path.mp3',
      title: 'The Rebel Path (Cello Version)',
      artist: 'Cyberpunk 2077 OST'
    },
    postal: {
      file: 'audio/postal2_map.mp3',
      title: 'Map Muzak',
      artist: 'Postal 2 OST'
    },
    witcher: {
      file: 'audio/witcher3_gaunter_odimm.mp3',
      title: "Gaunter O'Dimm's Song (Extended)",
      artist: 'The Witcher 3: Hearts of Stone OST'
    }
  };

  const audio = new Audio();
  audio.loop = true;
  audio.preload = 'auto';

  let currentThemeId = 'postal';
  let targetVolume = 0.35;
  let fadeTimer = null;
  let fadeSeq = 0;

  function clampVol(v) {
    const n = Number(v);
    if (!Number.isFinite(n)) return targetVolume;
    return Math.max(0, Math.min(1, n));
  }

  function clearFade() {
    if (fadeTimer !== null) {
      clearInterval(fadeTimer);
      fadeTimer = null;
    }
  }

  function fadeVolume(toVol, durationMs) {
    clearFade();
    const seq = ++fadeSeq;
    const fromVol = audio.volume;
    const dest = clampVol(toVol);
    if (durationMs <= 0 || Math.abs(dest - fromVol) < 0.005) {
      audio.volume = dest;
      return Promise.resolve(true);
    }
    const steps = Math.max(1, Math.round(durationMs / 20));
    const stepMs = durationMs / steps;
    let step = 0;
    return new Promise((resolve) => {
      fadeTimer = setInterval(() => {
        if (seq !== fadeSeq) {
          clearFade();
          resolve(false);
          return;
        }
        step++;
        const ratio = Math.min(1, step / steps);
        audio.volume = clampVol(fromVol + (dest - fromVol) * ratio);
        if (step >= steps) {
          clearFade();
          audio.volume = dest;
          resolve(true);
        }
      }, stepMs);
    });
  }

  function getTrack(themeId) {
    return TRACKS[themeId] || TRACKS.postal;
  }

  function getState() {
    const track = getTrack(currentThemeId);
    return {
      playing: !audio.paused && !audio.ended && Boolean(audio.src),
      themeId: currentThemeId,
      volume: targetVolume,
      title: track.title,
      artist: track.artist
    };
  }

  async function handlePlay(themeId, volume) {
    const nextId = TRACKS[themeId] ? themeId : currentThemeId;
    if (volume !== undefined && volume !== null) {
      targetVolume = clampVol(volume);
    }
    const track = getTrack(nextId);
    const nextUrl = chrome.runtime.getURL(track.file);

    // Same track already playing: only adjust volume smoothly without restarting
    const isSameTrack = currentThemeId === nextId && audio.src === nextUrl && !audio.paused;
    if (isSameTrack) {
      await fadeVolume(targetVolume, 140);
      return getState();
    }

    // Update active theme ID immediately before fade-out so state queries never return the stale track
    currentThemeId = nextId;

    // Switching from another playing track: fade out smoothly first
    if (!audio.paused && audio.src) {
      const ok = await fadeVolume(0, 180);
      if (!ok) return getState();
      audio.pause();
    }

    if (audio.src !== nextUrl) {
      audio.src = nextUrl;
      audio.currentTime = 0;
    }
    audio.volume = 0;
    await audio.play();
    await fadeVolume(targetVolume, 220);
    return getState();
  }

  async function handlePause() {
    if (!audio.paused && audio.src) {
      const ok = await fadeVolume(0, 150);
      if (ok) audio.pause();
    }
    return getState();
  }

  function handleStop() {
    clearFade();
    fadeSeq++;
    audio.pause();
    try {
      audio.currentTime = 0;
    } catch { }
    return getState();
  }

  function handleSetTheme(themeId) {
    if (TRACKS[themeId]) {
      currentThemeId = themeId;
    }
    return getState();
  }

  function handleSetVolume(volume) {
    clearFade();
    fadeSeq++;
    targetVolume = clampVol(volume);
    audio.volume = targetVolume;
    return getState();
  }

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (!msg || msg.target !== 'offscreen') return false;

    if (msg.type === 'OFFSCREEN_AUDIO_PLAY') {
      handlePlay(msg.themeId, msg.volume)
        .then((state) => sendResponse({ success: true, state }))
        .catch((err) => sendResponse({ success: false, error: err?.message || 'Playback failed', state: getState() }));
      return true;
    }

    if (msg.type === 'OFFSCREEN_AUDIO_PAUSE') {
      handlePause()
        .then((state) => sendResponse({ success: true, state }))
        .catch((err) => sendResponse({ success: false, error: err?.message || 'Pause failed', state: getState() }));
      return true;
    }

    if (msg.type === 'OFFSCREEN_AUDIO_STOP') {
      sendResponse({ success: true, state: handleStop() });
      return false;
    }

    if (msg.type === 'OFFSCREEN_AUDIO_SET_THEME') {
      sendResponse({ success: true, state: handleSetTheme(msg.themeId) });
      return false;
    }

    if (msg.type === 'OFFSCREEN_AUDIO_SET_VOLUME') {
      sendResponse({ success: true, state: handleSetVolume(msg.volume) });
      return false;
    }

    if (msg.type === 'OFFSCREEN_AUDIO_GET_STATE') {
      sendResponse({ success: true, state: getState() });
      return false;
    }

    return false;
  });

  // Watchdog: if Chrome keeps background process alive with 0 browser windows open, stop playback immediately
  setInterval(() => {
    if (audio.paused || audio.ended || !audio.src) return;
    try {
      chrome.runtime.sendMessage({ type: 'AUDIO_HEARTBEAT' }, (res) => {
        if (chrome.runtime.lastError) return;
        if (res && res.alive === false) {
          handleStop();
        }
      });
    } catch { }
  }, 4000);
})();
