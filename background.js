// background.js - J.S.T.S.Q Background Service Worker
// Bypasses page Content Security Policy (CSP), proxies Gemini/Nvidia API calls,
// and keeps AFK / background quiz tabs unthrottled during fullscreen games.

/* ======== UTILITIES ======== */
const LOG_LEVELS = { DEBUG: 0, INFO: 1, WARN: 2, ERROR: 3 };
let currentLogLevel = LOG_LEVELS.INFO;
const logPrefix = '[JSTSQ BG]';

function createLogger(context = '') {
  const prefix = context ? `${logPrefix} ${context}` : logPrefix;
  return {
    debug: (...args) => { if (currentLogLevel <= LOG_LEVELS.DEBUG) console.debug(prefix, ...args); },
    info: (...args) => { if (currentLogLevel <= LOG_LEVELS.INFO) console.info(prefix, ...args); },
    warn: (...args) => { if (currentLogLevel <= LOG_LEVELS.WARN) console.warn(prefix, ...args); },
    error: (...args) => { if (currentLogLevel <= LOG_LEVELS.ERROR) console.error(prefix, ...args); }
  };
}

const logger = createLogger();

async function withRetry(fn, options = {}) {
  const {
    maxAttempts = 3,
    baseDelay = 1000,
    maxDelay = 10000,
    jitter = 0.2,
    isRetryable = (err) => err?.message?.includes('429') || err?.message?.includes('503') || err?.message?.includes('500') || err?.message?.includes('network'),
    onRetry = () => {}
  } = options;

  let lastError;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (!isRetryable(err) || attempt === maxAttempts - 1) break;
      const delay = Math.min(baseDelay * 2 ** attempt + Math.random() * baseDelay * jitter, maxDelay);
      onRetry({ attempt: attempt + 1, maxAttempts, delay, error: err.message });
      await new Promise(r => setTimeout(r, delay));
    }
  }
  throw lastError;
}

const AFK_ALARM_NAME = 'jstsq-afk-keepalive';
const SELF_UPDATE_ALARM_NAME = 'jstsq-self-update-check';
const activeAfkPorts = new Map();

function hasOtherAfkPortForTab(tabId, excludePort)
{
  if (tabId == null) return false;
  for (const [p, entry] of activeAfkPorts.entries())
  {
    if (p !== excludePort && entry.tabId === tabId) return true;
  }
  return false;
}

function storageSet(obj)
{
  return new Promise((resolve) => {
    try
    {
      if (!chrome?.storage?.local?.set)
      {
        resolve();
        return;
      }
      chrome.storage.local.set(obj, () => {
        void chrome.runtime?.lastError;
        resolve();
      });
    }
    catch
    {
      resolve();
    }
  });
}

function setTabAutoDiscardable(tabId, autoDiscardable)
{
  if (tabId == null) return;
  try
  {
    const p = chrome.tabs?.update?.(tabId, { autoDiscardable }, () => { void chrome.runtime?.lastError; });
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch { }
}

function setTabAfkProtection(tabId, enabled)
{
  if (tabId == null) return;
  setTabAutoDiscardable(tabId, !enabled);
  try
  {
    chrome.action?.setBadgeText?.({ tabId, text: enabled ? 'AFK' : '' });
    if (enabled)
    {
      chrome.action?.setBadgeBackgroundColor?.({ tabId, color: '#C4453D' });
    }
  } catch { }
}

function syncAfkAlarm()
{
  try
  {
    if (!chrome.alarms) return;
    if (activeAfkPorts.size > 0)
    {
      chrome.alarms.create(AFK_ALARM_NAME, { periodInMinutes: 0.5 });
    }
    else
    {
      chrome.alarms.clear(AFK_ALARM_NAME);
    }
  } catch { }
}

async function checkForDiskExtensionUpdate()
{
  try
  {
    if (activeAfkPorts.size > 0) return;
    if (typeof chrome === 'undefined' || !chrome.runtime?.getURL || !chrome.runtime?.getManifest) return;
    const runningVersion = String(chrome.runtime.getManifest()?.version || '').trim();
    if (!runningVersion) return;

    const resp = await fetch(chrome.runtime.getURL('manifest.json'), { cache: 'no-store' });
    if (!resp.ok) return;
    const diskManifest = await resp.json();
    const diskVersion = String(diskManifest?.version || '').trim();
    if (!diskVersion || diskVersion === runningVersion) return;

    const lastReloadAt = await new Promise((resolve) => {
      try
      {
        if (!chrome.storage?.local?.get) { resolve(0); return; }
        chrome.storage.local.get(['jstsq_last_auto_reload_at'], (data) => {
          void chrome.runtime?.lastError;
          resolve(Number(data?.jstsq_last_auto_reload_at) || 0);
        });
      }
      catch { resolve(0); }
    });
    if (lastReloadAt && (Date.now() - lastReloadAt) < 60000) return;

    await storageSet({ jstsq_last_auto_reload_at: Date.now() });
    logger.info(`Extension files updated on disk (${runningVersion} -> ${diskVersion}), reloading...`);
    chrome.runtime?.reload?.();
  }
  catch { }
}

function ensureSelfUpdateAlarm()
{
  try
  {
    chrome.alarms?.create?.(SELF_UPDATE_ALARM_NAME, { periodInMinutes: 5 });
  } catch { }
}

if (typeof chrome !== 'undefined' && chrome.alarms?.onAlarm)
{
  chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm?.name === SELF_UPDATE_ALARM_NAME)
    {
      checkForDiskExtensionUpdate();
      return;
    }
    if (alarm?.name !== AFK_ALARM_NAME) return;
    if (activeAfkPorts.size === 0)
    {
      syncAfkAlarm();
      return;
    }
    const ts = Date.now();
    for (const { port, tabId } of activeAfkPorts.values())
    {
      try { port.postMessage({ type: 'AFK_TICK', ts }); } catch { }
      if (tabId != null)
      {
        setTabAutoDiscardable(tabId, false);
      }
    }
  });
}

if (typeof chrome !== 'undefined' && chrome.runtime?.onConnect)
{
  chrome.runtime.onConnect.addListener((port) => {
    if (port?.name !== 'jstsq-afk') return;
    const tabId = port.sender?.tab?.id ?? null;
    const entry = {
      port,
      tabId,
      timers: new Map(),
      tickId: null,
      explicitStop: false
    };
    activeAfkPorts.set(port, entry);
    setTabAfkProtection(tabId, true);
    syncAfkAlarm();

    entry.tickId = setInterval(() => {
      try { port.postMessage({ type: 'AFK_TICK', ts: Date.now() }); } catch { }
    }, 350);

    port.onMessage.addListener((msg) => {
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'AFK_SET_TIMER')
      {
        const id = msg.id;
        if (id == null) return;
        const prev = entry.timers.get(id);
        if (prev != null) clearTimeout(prev);
        const delayMs = Math.min(60000, Math.max(0, Number(msg.delayMs) || 0));
        const tid = setTimeout(() => {
          entry.timers.delete(id);
          try { port.postMessage({ type: 'AFK_TIMER_FIRE', id }); } catch { }
        }, delayMs);
        entry.timers.set(id, tid);
      }
      else if (msg.type === 'AFK_CLEAR_TIMER')
      {
        const id = msg.id;
        const tid = entry.timers.get(id);
        if (tid != null)
        {
          clearTimeout(tid);
          entry.timers.delete(id);
        }
      }
      else if (msg.type === 'AFK_PING')
      {
        try { port.postMessage({ type: 'AFK_PONG', ts: Date.now() }); } catch { }
      }
      else if (msg.type === 'AFK_STOP')
      {
        entry.explicitStop = true;
        if (entry.tickId) { clearInterval(entry.tickId); entry.tickId = null; }
        for (const tid of entry.timers.values()) clearTimeout(tid);
        entry.timers.clear();
        if (!hasOtherAfkPortForTab(tabId, port)) setTabAfkProtection(tabId, false);
        try { port.disconnect(); } catch { }
      }
    });

    port.onDisconnect.addListener(() => {
      if (entry.tickId) { clearInterval(entry.tickId); entry.tickId = null; }
      for (const tid of entry.timers.values()) clearTimeout(tid);
      entry.timers.clear();
      activeAfkPorts.delete(port);
      if (tabId != null && !hasOtherAfkPortForTab(tabId, port))
      {
        setTabAfkProtection(tabId, false);
      }
      syncAfkAlarm();
    });
  });
}

chrome.runtime.onMessage.addListener
(
  (request, sender, sendResponse) =>
  {
    if (request.type === 'AFK_SET_TAB_PROTECT')
    {
      setTabAfkProtection(sender?.tab?.id ?? null, !!request.enabled);
      if (sendResponse) sendResponse({ success: true });
      return false;
    }
    if (request.type === 'SOLVE_ALL_IN_ONE')
    {
      handleSolveAllInOne(request)
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ success: false, error: err.message }));
      return true; // Keep channel open for async response
    }
    if (request.type === 'SOLVE_BATCH')
    {
      handleBatchSolve(request)
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ success: false, error: err.message }));
      return true;
    }
    if (request.type === 'SOLVE_GEMINI')
    {
      handleGeminiSolve(request)
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ success: false, error: err.message }));
      return true;
    }
    if (request.type === 'SOLVE_VERIFIED')
    {
      handleVerifiedSolve(request)
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ success: false, error: err.message }));
      return true;
    }
    if (request.type === 'SOLVE_CUSTOM_QUIZ')
    {
      handleCustomQuizSolve(request)
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ success: false, error: err.message }));
      return true;
    }
    if (request.type === 'SOLVE_VERIFIED_BATCH')
    {
      handleVerifiedBatchSolve(request)
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ success: false, error: err.message }));
      return true;
    }
    if (request.type === 'TEST_KEY')
    {
      testGeminiKey(request.key)
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ success: false, error: err.message }));
      return true;
    }
    if (request.type === 'SOLVE_NVIDIA')
    {
      handleNvidiaSolve(request)
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ success: false, error: err.message }));
      return true;
    }
    if (request.type === 'TEST_NVIDIA_KEY')
    {
      testNvidiaKeyHandler(request)
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ success: false, error: err.message }));
      return true;
    }
    if (request.type && request.type.startsWith('AUDIO_'))
    {
      handleAudioMessage(request)
        .then(res => sendResponse(res))
        .catch(err => sendResponse({ success: false, error: err.message }));
      return true;
    }
  }
);

function buildContextHeader(context, label = 'Quiz Topic / Context:')
{
  if (!context || !String(context).trim()) return '';
  return `${label}\n${context}\n\n`;
}

/* ======== PERSISTENT OFFSCREEN OST AUDIO CONTROLLER ======== */
const OFFSCREEN_DOCUMENT_PATH = 'offscreen.html';
const OST_TRACKS = {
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

let creatingOffscreen = null;

async function hasOffscreenDocument()
{
  const offscreenUrl = chrome.runtime.getURL(OFFSCREEN_DOCUMENT_PATH);
  if (typeof chrome.runtime.getContexts === 'function')
  {
    const contexts = await chrome.runtime.getContexts({
      contextTypes: ['OFFSCREEN_DOCUMENT'],
      documentUrls: [offscreenUrl]
    });
    return contexts.length > 0;
  }
  if (typeof clients !== 'undefined' && typeof clients.matchAll === 'function')
  {
    const matched = await clients.matchAll();
    return matched.some(c => c.url === offscreenUrl);
  }
  return false;
}

async function ensureOffscreenDocument()
{
  if (await hasOffscreenDocument()) return true;
  if (creatingOffscreen)
  {
    await creatingOffscreen;
    return true;
  }
  if (!chrome.offscreen?.createDocument)
  {
    throw new Error('chrome.offscreen API unavailable');
  }
  creatingOffscreen = chrome.offscreen.createDocument({
    url: OFFSCREEN_DOCUMENT_PATH,
    reasons: ['AUDIO_PLAYBACK'],
    justification: 'Play persistent local theme OST music across page reloads and tab navigation.'
  });
  try
  {
    await creatingOffscreen;
    return true;
  }
  finally
  {
    creatingOffscreen = null;
  }
}

function supportsOffscreenAudio()
{
  return Boolean(typeof chrome !== 'undefined' && chrome.offscreen?.createDocument);
}

function supportsDirectBgAudio()
{
  return !supportsOffscreenAudio() && typeof Audio !== 'undefined';
}

/* Direct HTML5 Audio engine used in Firefox/Safari background event pages (no chrome.offscreen) */
let bgAudio = null;
let bgAudioThemeId = 'postal';
let bgAudioTargetVol = 0.35;
let bgFadeTimer = null;
let bgFadeSeq = 0;

function ensureBgAudioElement()
{
  if (!bgAudio && typeof Audio !== 'undefined')
  {
    bgAudio = new Audio();
    bgAudio.loop = true;
    bgAudio.preload = 'auto';
  }
  return bgAudio;
}

function clampBgVol(v)
{
  const n = Number(v);
  if (!Number.isFinite(n)) return bgAudioTargetVol;
  return Math.max(0, Math.min(1, n));
}

function clearBgFade()
{
  if (bgFadeTimer !== null)
  {
    clearInterval(bgFadeTimer);
    bgFadeTimer = null;
  }
}

function fadeBgVolume(toVol, durationMs)
{
  clearBgFade();
  const el = ensureBgAudioElement();
  if (!el) return Promise.resolve(false);
  const seq = ++bgFadeSeq;
  const fromVol = el.volume;
  const dest = clampBgVol(toVol);
  if (durationMs <= 0 || Math.abs(dest - fromVol) < 0.005)
  {
    el.volume = dest;
    return Promise.resolve(true);
  }
  const steps = Math.max(1, Math.round(durationMs / 20));
  const stepMs = durationMs / steps;
  let step = 0;
  return new Promise((resolve) => {
    bgFadeTimer = setInterval(() => {
      if (seq !== bgFadeSeq)
      {
        clearBgFade();
        resolve(false);
        return;
      }
      step++;
      const ratio = Math.min(1, step / steps);
      el.volume = clampBgVol(fromVol + (dest - fromVol) * ratio);
      if (step >= steps)
      {
        clearBgFade();
        el.volume = dest;
        resolve(true);
      }
    }, stepMs);
  });
}

function getBgAudioState()
{
  const track = OST_TRACKS[bgAudioThemeId] || OST_TRACKS.postal;
  return {
    playing: Boolean(bgAudio && !bgAudio.paused && !bgAudio.ended && bgAudio.src),
    themeId: bgAudioThemeId,
    volume: bgAudioTargetVol,
    title: track.title,
    artist: track.artist
  };
}

async function bgAudioPlay(themeId, volume)
{
  const el = ensureBgAudioElement();
  if (!el) throw new Error('Audio API unavailable in background context');
  const nextId = OST_TRACKS[themeId] ? themeId : bgAudioThemeId;
  if (volume !== undefined && volume !== null)
  {
    bgAudioTargetVol = clampBgVol(volume);
  }
  const track = OST_TRACKS[nextId] || OST_TRACKS.postal;
  const nextUrl = chrome.runtime.getURL(track.file);
  const isSameTrack = bgAudioThemeId === nextId && el.src === nextUrl && !el.paused;
  if (isSameTrack)
  {
    await fadeBgVolume(bgAudioTargetVol, 140);
    return getBgAudioState();
  }
  bgAudioThemeId = nextId;
  if (!el.paused && el.src)
  {
    const ok = await fadeBgVolume(0, 180);
    if (!ok) return getBgAudioState();
    el.pause();
  }
  if (el.src !== nextUrl)
  {
    el.src = nextUrl;
    el.currentTime = 0;
  }
  el.volume = 0;
  await el.play();
  await fadeBgVolume(bgAudioTargetVol, 220);
  return getBgAudioState();
}

async function bgAudioPause()
{
  if (bgAudio && !bgAudio.paused && bgAudio.src)
  {
    const ok = await fadeBgVolume(0, 150);
    if (ok) bgAudio.pause();
  }
  return getBgAudioState();
}

function bgAudioStop()
{
  clearBgFade();
  bgFadeSeq++;
  if (bgAudio)
  {
    bgAudio.pause();
    try { bgAudio.currentTime = 0; } catch { }
  }
  return getBgAudioState();
}

function bgAudioSetTheme(themeId)
{
  if (OST_TRACKS[themeId]) bgAudioThemeId = themeId;
  return getBgAudioState();
}

function bgAudioSetVolume(volume)
{
  clearBgFade();
  bgFadeSeq++;
  bgAudioTargetVol = clampBgVol(volume);
  if (bgAudio) bgAudio.volume = bgAudioTargetVol;
  return getBgAudioState();
}

async function stopAllAudio()
{
  if (supportsOffscreenAudio())
  {
    await closeOffscreenDocument();
  }
  else
  {
    bgAudioStop();
  }
}

async function hasOpenBrowserWindow()
{
  try
  {
    if (chrome.windows?.getAll)
    {
      const wins = await new Promise((resolve) => {
        try
        {
          chrome.windows.getAll({}, (res) => {
            if (chrome.runtime?.lastError) { resolve(null); return; }
            resolve(Array.isArray(res) ? res : []);
          });
        }
        catch { resolve(null); }
      });
      if (Array.isArray(wins))
      {
        return wins.some(w => w && w.type !== 'devtools');
      }
    }
    if (chrome.tabs?.query)
    {
      const tabs = await new Promise((resolve) => {
        try
        {
          chrome.tabs.query({}, (res) => {
            if (chrome.runtime?.lastError) { resolve(null); return; }
            resolve(Array.isArray(res) ? res : []);
          });
        }
        catch { resolve(null); }
      });
      if (Array.isArray(tabs))
      {
        return tabs.length > 0;
      }
    }
  }
  catch { }
  return true;
}

async function closeOffscreenDocument()
{
  try
  {
    if (!(await hasOffscreenDocument())) return;
    try
    {
      await chrome.runtime.sendMessage({ type: 'OFFSCREEN_AUDIO_STOP', target: 'offscreen' });
    } catch { }
    if (chrome.offscreen?.closeDocument)
    {
      await chrome.offscreen.closeDocument();
    }
  }
  catch { }
}

async function sendToOffscreen(payload)
{
  let lastErr = null;
  for (let attempt = 0; attempt < 3; attempt++)
  {
    try
    {
      return await chrome.runtime.sendMessage({ ...payload, target: 'offscreen' });
    }
    catch (err)
    {
      lastErr = err;
      const msg = String(err?.message || err || '');
      if (attempt < 2 && /receiving end does not exist|could not establish connection/i.test(msg))
      {
        await new Promise(r => setTimeout(r, 90));
        continue;
      }
      throw err;
    }
  }
  throw lastErr;
}

async function getStoredAudioPrefs()
{
  return await new Promise((resolve) => {
    chrome.storage.local.get(['jstsq_theme', 'jstsq_music_enabled', 'jstsq_music_user_paused', 'jstsq_music_volume'], (data) => {
      const themeId = OST_TRACKS[data?.jstsq_theme] ? data.jstsq_theme : 'postal';
      const volRaw = Number(data?.jstsq_music_volume);
      const volume = Number.isFinite(volRaw) ? Math.max(0, Math.min(1, volRaw)) : 0.35;
      const userPaused = data?.jstsq_music_user_paused === true;
      const enabled = data?.jstsq_music_enabled !== undefined ? data.jstsq_music_enabled === true : !userPaused;
      resolve({ themeId, volume, enabled, userPaused });
    });
  });
}

function buildFallbackAudioState(prefs, playing = false)
{
  const track = OST_TRACKS[prefs.themeId] || OST_TRACKS.postal;
  return {
    playing,
    themeId: prefs.themeId,
    volume: prefs.volume,
    title: track.title,
    artist: track.artist
  };
}

async function handleAudioMessage(request)
{
  const prefs = await getStoredAudioPrefs();

  if (request.type === 'AUDIO_HEARTBEAT')
  {
    const alive = await hasOpenBrowserWindow();
    if (!alive)
    {
      await stopAllAudio();
      return { success: true, alive: false };
    }
    return { success: true, alive: true };
  }

  /* Direct HTML5 Audio path for Firefox / Safari event pages (no chrome.offscreen API) */
  if (!supportsOffscreenAudio())
  {
    if (!supportsDirectBgAudio())
    {
      return { success: true, state: buildFallbackAudioState(prefs, false) };
    }
    if (request.type === 'AUDIO_GET_STATE')
    {
      if (!getBgAudioState().playing && bgAudioThemeId !== prefs.themeId)
      {
        bgAudioSetTheme(prefs.themeId);
      }
      bgAudioTargetVol = prefs.volume;
      return { success: true, state: getBgAudioState() };
    }
    if (request.type === 'AUDIO_PLAY')
    {
      const themeId = OST_TRACKS[request.themeId] ? request.themeId : prefs.themeId;
      const volume = (request.volume !== undefined && request.volume !== null)
        ? Math.max(0, Math.min(1, Number(request.volume) || 0))
        : prefs.volume;
      await storageSet({
        jstsq_theme: themeId,
        jstsq_music_enabled: true,
        jstsq_music_user_paused: false,
        jstsq_music_volume: volume
      });
      try
      {
        const state = await bgAudioPlay(themeId, volume);
        return { success: true, state };
      }
      catch (err)
      {
        return { success: false, error: err?.message || 'Playback failed', state: getBgAudioState() };
      }
    }
    if (request.type === 'AUDIO_AUTOSTART')
    {
      if (!(await hasOpenBrowserWindow()))
      {
        bgAudioStop();
        return { success: true, state: buildFallbackAudioState(prefs, false) };
      }
      if (prefs.userPaused)
      {
        return await handleAudioMessage({ type: 'AUDIO_GET_STATE' });
      }
      const cur = getBgAudioState();
      if (cur.playing && cur.themeId === prefs.themeId)
      {
        return { success: true, state: cur };
      }
      const playRes = await handleAudioMessage({
        type: 'AUDIO_PLAY',
        themeId: prefs.themeId,
        volume: prefs.volume
      });
      if (!playRes?.success)
      {
        await storageSet({ jstsq_music_enabled: false });
      }
      return playRes;
    }
    if (request.type === 'AUDIO_PAUSE' || request.type === 'AUDIO_STOP')
    {
      await storageSet({
        jstsq_music_enabled: false,
        jstsq_music_user_paused: true
      });
      if (request.type === 'AUDIO_STOP')
      {
        return { success: true, state: bgAudioStop() };
      }
      return { success: true, state: await bgAudioPause() };
    }
    if (request.type === 'AUDIO_TOGGLE')
    {
      if (getBgAudioState().playing)
      {
        return await handleAudioMessage({ type: 'AUDIO_PAUSE' });
      }
      return await handleAudioMessage({
        type: 'AUDIO_PLAY',
        themeId: request.themeId || prefs.themeId,
        volume: request.volume ?? prefs.volume
      });
    }
    if (request.type === 'AUDIO_SET_THEME')
    {
      const themeId = OST_TRACKS[request.themeId] ? request.themeId : prefs.themeId;
      await storageSet({ jstsq_theme: themeId });
      const shouldPlay = prefs.enabled || getBgAudioState().playing;
      if (shouldPlay)
      {
        try
        {
          const state = await bgAudioPlay(themeId, prefs.volume);
          return { success: true, state };
        }
        catch (err)
        {
          return { success: false, error: err?.message || 'Playback failed', state: bgAudioSetTheme(themeId) };
        }
      }
      return { success: true, state: bgAudioSetTheme(themeId) };
    }
    if (request.type === 'AUDIO_SET_VOLUME')
    {
      const volume = Math.max(0, Math.min(1, Number(request.volume) || 0));
      await storageSet({ jstsq_music_volume: volume });
      return { success: true, state: bgAudioSetVolume(volume) };
    }
    return { success: false, error: 'Unknown audio message' };
  }

  /* Chromium Offscreen Document path */
  if (request.type === 'AUDIO_GET_STATE')
  {
    if (await hasOffscreenDocument())
    {
      try
      {
        const res = await sendToOffscreen({ type: 'OFFSCREEN_AUDIO_GET_STATE' });
        if (res?.success && res?.state)
        {
          if (!res.state.playing && res.state.themeId !== prefs.themeId)
          {
            try
            {
              const synced = await sendToOffscreen({ type: 'OFFSCREEN_AUDIO_SET_THEME', themeId: prefs.themeId });
              if (synced?.success) return synced;
            } catch { }
          }
          return res;
        }
      } catch { }
    }
    return { success: true, state: buildFallbackAudioState(prefs, false) };
  }

  if (request.type === 'AUDIO_PLAY')
  {
    const themeId = OST_TRACKS[request.themeId] ? request.themeId : prefs.themeId;
    const volume = (request.volume !== undefined && request.volume !== null)
      ? Math.max(0, Math.min(1, Number(request.volume) || 0))
      : prefs.volume;
    await storageSet({
      jstsq_theme: themeId,
      jstsq_music_enabled: true,
      jstsq_music_user_paused: false,
      jstsq_music_volume: volume
    });
    await ensureOffscreenDocument();
    return await sendToOffscreen({ type: 'OFFSCREEN_AUDIO_PLAY', themeId, volume });
  }

  if (request.type === 'AUDIO_AUTOSTART')
  {
    if (!(await hasOpenBrowserWindow()))
    {
      await closeOffscreenDocument();
      return { success: true, state: buildFallbackAudioState(prefs, false) };
    }
    if (prefs.userPaused)
    {
      return await handleAudioMessage({ type: 'AUDIO_GET_STATE' });
    }
    if (await hasOffscreenDocument())
    {
      try
      {
        const cur = await sendToOffscreen({ type: 'OFFSCREEN_AUDIO_GET_STATE' });
        if (cur?.success && cur?.state?.playing && cur.state.themeId === prefs.themeId)
        {
          return cur;
        }
      } catch { }
    }
    const playRes = await handleAudioMessage({
      type: 'AUDIO_PLAY',
      themeId: prefs.themeId,
      volume: prefs.volume
    });
    if (!playRes?.success)
    {
      await storageSet({ jstsq_music_enabled: false });
    }
    return playRes;
  }

  if (request.type === 'AUDIO_PAUSE' || request.type === 'AUDIO_STOP')
  {
    await storageSet({
      jstsq_music_enabled: false,
      jstsq_music_user_paused: true
    });
    if (request.type === 'AUDIO_STOP')
    {
      await closeOffscreenDocument();
      return { success: true, state: buildFallbackAudioState(prefs, false) };
    }
    if (await hasOffscreenDocument())
    {
      return await sendToOffscreen({ type: 'OFFSCREEN_AUDIO_PAUSE' });
    }
    return { success: true, state: buildFallbackAudioState(prefs, false) };
  }

  if (request.type === 'AUDIO_TOGGLE')
  {
    let isPlaying = false;
    if (await hasOffscreenDocument())
    {
      try
      {
        const cur = await sendToOffscreen({ type: 'OFFSCREEN_AUDIO_GET_STATE' });
        isPlaying = !!cur?.state?.playing;
      } catch { }
    }
    if (isPlaying)
    {
      return await handleAudioMessage({ type: 'AUDIO_PAUSE' });
    }
    return await handleAudioMessage({
      type: 'AUDIO_PLAY',
      themeId: request.themeId || prefs.themeId,
      volume: request.volume ?? prefs.volume
    });
  }

  if (request.type === 'AUDIO_SET_THEME')
  {
    const themeId = OST_TRACKS[request.themeId] ? request.themeId : prefs.themeId;
    await storageSet({ jstsq_theme: themeId });
    let shouldPlay = prefs.enabled;
    if (await hasOffscreenDocument())
    {
      try
      {
        const cur = await sendToOffscreen({ type: 'OFFSCREEN_AUDIO_GET_STATE' });
        if (cur?.state?.playing) shouldPlay = true;
      } catch { }
    }
    if (shouldPlay)
    {
      await ensureOffscreenDocument();
      return await sendToOffscreen({
        type: 'OFFSCREEN_AUDIO_PLAY',
        themeId,
        volume: prefs.volume
      });
    }
    if (await hasOffscreenDocument())
    {
      try
      {
        const synced = await sendToOffscreen({ type: 'OFFSCREEN_AUDIO_SET_THEME', themeId });
        if (synced?.success) return synced;
      } catch { }
    }
    return { success: true, state: buildFallbackAudioState({ ...prefs, themeId }, false) };
  }

  if (request.type === 'AUDIO_SET_VOLUME')
  {
    const volume = Math.max(0, Math.min(1, Number(request.volume) || 0));
    await storageSet({ jstsq_music_volume: volume });
    if (await hasOffscreenDocument())
    {
      return await sendToOffscreen({ type: 'OFFSCREEN_AUDIO_SET_VOLUME', volume });
    }
    return { success: true, state: buildFallbackAudioState({ ...prefs, volume }, false) };
  }

  return { success: false, error: 'Unknown audio message' };
}

async function autoStartExtensionAudio(resetPauseFlag = false)
{
  try
  {
    if (!(await hasOpenBrowserWindow()))
    {
      await stopAllAudio();
      return;
    }
    if (resetPauseFlag)
    {
      await storageSet({
        jstsq_music_user_paused: false,
        jstsq_music_enabled: true
      });
    }
    await handleAudioMessage({ type: 'AUDIO_AUTOSTART' });
  }
  catch (err)
  {
    logger.warn('Auto-start audio skipped:', err?.message || err);
  }
}

if (typeof chrome !== 'undefined')
{
  chrome.runtime?.onInstalled?.addListener(() => {
    ensureSelfUpdateAlarm();
    autoStartExtensionAudio(true);
  });
  chrome.runtime?.onStartup?.addListener(() => {
    ensureSelfUpdateAlarm();
    autoStartExtensionAudio(true);
    setTimeout(() => checkForDiskExtensionUpdate(), 5000);
  });
  chrome.windows?.onRemoved?.addListener(async () => {
    if (!(await hasOpenBrowserWindow()))
    {
      await stopAllAudio();
    }
  });
  chrome.tabs?.onRemoved?.addListener(async () => {
    if (!(await hasOpenBrowserWindow()))
    {
      await stopAllAudio();
    }
  });
  chrome.windows?.onCreated?.addListener(() => {
    ensureSelfUpdateAlarm();
    autoStartExtensionAudio(false);
  });
  ensureSelfUpdateAlarm();
  setTimeout(() => {
    autoStartExtensionAudio(false);
  }, 150);
  setTimeout(() => {
    checkForDiskExtensionUpdate();
  }, 5000);
}

/* ======== NVIDIA NIM MODELS (Fast, Reliable, Low Hallucination) ======== */
const NVIDIA_API_BASE = 'https://integrate.api.nvidia.com/v1';

// Model options - fast-first live 2026 NVIDIA NIM model IDs
const NVIDIA_MODELS = {
  nemotron35Lightning: 'nvidia/nemotron-3.5-lightning-30b-a3b',
  llama33_70b: 'meta/llama-3.3-70b-instruct',
  nemotron3Ultra: 'nvidia/nemotron-3-ultra-550b-a55b',
  llama31_70b: 'meta/llama-3.1-70b-instruct'
};

const NVIDIA_MODEL_LIST = [
  NVIDIA_MODELS.nemotron35Lightning,
  NVIDIA_MODELS.llama33_70b,
  NVIDIA_MODELS.nemotron3Ultra,
  NVIDIA_MODELS.llama31_70b
];

const NVIDIA_VISION_MODELS = [
  'meta/llama-3.2-11b-vision-instruct',
  'meta/llama-3.2-90b-vision-instruct'
];

// Default model - fastest low-latency NIM instruct model
const NVIDIA_DEFAULT_MODEL = NVIDIA_MODELS.nemotron35Lightning;

// Current active model
let currentNvidiaModel = NVIDIA_DEFAULT_MODEL;
const bannedNvidiaModels = new Set();
let cachedNvidiaCatalog = null;

function getCurrentNvidiaModel() { return currentNvidiaModel; }

async function getNvidiaCandidateModels(cleanKey, { allowCatalogFetch = false } = {})
{
  const list = [];
  const addIfAllowed = (id) => {
    if (id && !bannedNvidiaModels.has(id) && !list.includes(id)) list.push(id);
  };

  addIfAllowed(getCurrentNvidiaModel());
  for (const m of NVIDIA_MODEL_LIST) addIfAllowed(m);

  if (allowCatalogFetch && cachedNvidiaCatalog === null && cleanKey)
  {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try
    {
      const resp = await fetch(`${NVIDIA_API_BASE}/models`, {
        headers: { 'Authorization': `Bearer ${cleanKey}` },
        signal: controller.signal
      });
      if (resp.ok)
      {
        const json = await resp.json();
        const rawIds = (json?.data || []).map(m => m?.id).filter(Boolean);
        cachedNvidiaCatalog = rawIds.filter(id =>
          /(?:nemotron|llama-3\.[13]-70b-instruct)/i.test(id) &&
          !/(embed|rerank|guard|safety|reward|audio|speech|asr|tts|video|diffusion|ocr|parse|retriever|translate)/i.test(id)
        );
      }
      else
      {
        cachedNvidiaCatalog = [];
      }
    }
    catch
    {
      cachedNvidiaCatalog = [];
    }
    finally
    {
      clearTimeout(timer);
    }
  }

  for (const m of (cachedNvidiaCatalog || [])) addIfAllowed(m);
  return list.length ? list : [NVIDIA_DEFAULT_MODEL];
}

function isNvidiaKey(raw)
{
  if (!raw) return false;
  const key = String(raw).trim();
  return key.startsWith('nvapi-');
}

function sanitizeNvidiaKey(raw)
{
  if (!raw) return '';
  return String(raw).trim().replace(/^["'`]|["'`]$/g, '').trim();
}

function buildNvidiaMessages(model, prompt, systemPrompt = '')
{
  const messages = [];
  const cleanSys = String(systemPrompt || '').trim();
  if (cleanSys)
  {
    messages.push({ role: 'system', content: cleanSys });
  }
  messages.push({ role: 'user', content: prompt });
  return messages;
}

async function fetchNvidiaChatCompletions(apiKey, messages, options = {})
{
  const {
    model = getCurrentNvidiaModel(),
    temperature = 0.0,
    maxTokens = 2048,
    topP = 1.0,
    stream = false,
    enableThinking = false,
    timeoutMs = 15000
  } = options;

  const isNemotron = /nemotron/i.test(model || '');
  const sendBody = async (includeThinkingKwargs) => {
    const body = {
      model,
      messages,
      temperature,
      max_tokens: maxTokens,
      top_p: topP,
      stream
    };
    if (includeThinkingKwargs && isNemotron)
    {
      body.chat_template_kwargs = { enable_thinking: !!enableThinking };
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try
    {
      return await fetch(`${NVIDIA_API_BASE}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify(body),
        signal: controller.signal
      });
    }
    finally
    {
      clearTimeout(timer);
    }
  };

  const resp = await sendBody(true);
  if (!resp.ok && resp.status === 400 && isNemotron)
  {
    const errText = await resp.clone().text().catch(() => '');
    if (/chat_template_kwargs|enable_thinking|extra_forbidden|extra inputs are not permitted/i.test(errText))
    {
      return await sendBody(false);
    }
  }
  return resp;
}

function extractNvidiaResponseText(data)
{
  // OpenAI-compatible response format (strip any <think>...</think> blocks)
  const raw = data?.choices?.[0]?.message?.content || '';
  return String(raw).replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
}

async function testNvidiaKey(rawKey)
{
  const cleanKey = sanitizeNvidiaKey(rawKey);
  if (!cleanKey) return { success: false, error: 'No API key provided' };
  if (!isNvidiaKey(cleanKey)) return { success: false, error: 'Invalid Nvidia API key format (should start with nvapi-)' };

  let lastError = null;
  const runCandidates = async (candidates) => {
    for (const model of candidates)
    {
      try
      {
        const response = await fetchNvidiaChatCompletions(
          cleanKey,
          buildNvidiaMessages(model, 'Ping'),
          { model, maxTokens: 16, enableThinking: false, timeoutMs: 12000 }
        );

        if (!response.ok)
        {
          let msg = `HTTP ${response.status}`;
          try
          {
            const errData = await response.json();
            if (errData?.error?.message) msg += ` (${errData.error.message})`;
          } catch { }

          if (response.status === 401 || response.status === 403)
          {
            return { fatal: true, result: { success: false, error: msg } };
          }
          if (response.status === 404 || response.status === 410 || response.status === 503)
          {
            bannedNvidiaModels.add(model);
            if (currentNvidiaModel === model) currentNvidiaModel = NVIDIA_DEFAULT_MODEL;
            lastError = msg;
            continue;
          }
          return { fatal: true, result: { success: false, error: msg } };
        }

        currentNvidiaModel = model;
        return { fatal: false, result: { success: true, model } };
      }
      catch (e)
      {
        lastError = e?.name === 'AbortError' ? `Timeout on ${model}` : (e.message || 'Could not connect to Nvidia API');
      }
    }
    return null;
  };

  const primary = await runCandidates(await getNvidiaCandidateModels(cleanKey, { allowCatalogFetch: false }));
  if (primary) return primary.result;

  const discovered = await runCandidates(await getNvidiaCandidateModels(cleanKey, { allowCatalogFetch: true }));
  if (discovered) return discovered.result;

  return { success: false, error: lastError || 'Could not connect to Nvidia API' };
}

async function callNvidiaSolve(apiKey, prompt, options = {})
{
  const cleanKey = sanitizeNvidiaKey(apiKey);
  if (!cleanKey) return { success: false, error: 'No API key provided' };

  const { maxTokens = 2048, temperature = 0.0, systemPrompt = '', enableThinking = false } = options;

  let lastError = null;
  const tryCandidates = async (candidates) => {
    for (const model of candidates)
    {
      const messages = buildNvidiaMessages(model, prompt, systemPrompt);
      for (let attempt = 0; attempt < 2; attempt++)
      {
        try
        {
          const response = await fetchNvidiaChatCompletions(
            cleanKey,
            messages,
            { model, maxTokens, temperature, enableThinking, timeoutMs: 15000 }
          );

          if (!response.ok)
          {
            let msg = `HTTP ${response.status}`;
            try
            {
              const errData = await response.json();
              if (errData?.error?.message) msg += ` (${errData.error.message})`;
            } catch { }

            if (response.status === 401 || response.status === 403)
            {
              return { fatal: true, result: { success: false, error: msg, fatal: true } };
            }

            if (response.status === 404 || response.status === 410 || response.status === 503)
            {
              bannedNvidiaModels.add(model);
              if (currentNvidiaModel === model) currentNvidiaModel = NVIDIA_DEFAULT_MODEL;
              lastError = msg;
              break;
            }

            if (response.status === 429)
            {
              lastError = msg;
              await new Promise(r => setTimeout(r, attempt === 0 ? 500 : 1200));
              continue;
            }

            lastError = msg;
            break;
          }

          const data = await response.json();
          const text = extractNvidiaResponseText(data);
          if (text)
          {
            currentNvidiaModel = model;
            return { fatal: false, result: { success: true, text, model } };
          }
          lastError = `Empty output from ${model}`;
          break;
        }
        catch (e)
        {
          lastError = e?.name === 'AbortError' ? `Request timeout on ${model}` : (e.message || 'Nvidia request failed');
          break;
        }
      }
    }
    return null;
  };

  const primary = await tryCandidates(await getNvidiaCandidateModels(cleanKey, { allowCatalogFetch: false }));
  if (primary) return primary.result;

  const discovered = await tryCandidates(await getNvidiaCandidateModels(cleanKey, { allowCatalogFetch: true }));
  if (discovered) return discovered.result;

  return { success: false, error: lastError || 'Nvidia API call failed' };
}

async function callNvidiaVisionSolve(apiKey, prompt, images = [], options = {})
{
  const cleanKey = sanitizeNvidiaKey(apiKey);
  if (!cleanKey) return { success: false, error: 'No API key provided' };

  const { maxTokens = 650, temperature = 0.0, timeoutMs = 15000 } = options;
  const contentParts = [{ type: 'text', text: String(prompt || '') }];
  for (const img of (images || []).slice(0, 3))
  {
    if (!img?.data) continue;
    const mime = img.mimeType || 'image/jpeg';
    contentParts.push({ type: 'image_url', image_url: { url: `data:${mime};base64,${img.data}` } });
  }

  let lastError = null;
  for (const model of NVIDIA_VISION_MODELS)
  {
    if (bannedNvidiaModels.has(model)) continue;
    try
    {
      const response = await fetchNvidiaChatCompletions(
        cleanKey,
        [{ role: 'user', content: contentParts }],
        { model, maxTokens, temperature, enableThinking: false, timeoutMs }
      );
      if (!response.ok)
      {
        let msg = `HTTP ${response.status}`;
        try
        {
          const errData = await response.json();
          if (errData?.error?.message) msg += ` (${errData.error.message})`;
        } catch { }
        if (response.status === 401 || response.status === 403) return { success: false, error: msg, fatal: true };
        if (response.status === 404 || response.status === 410 || response.status === 503) bannedNvidiaModels.add(model);
        lastError = msg;
        continue;
      }
      const data = await response.json();
      const text = extractNvidiaResponseText(data);
      if (text) return { success: true, text, model };
      lastError = `Empty output from ${model}`;
    }
    catch (e)
    {
      lastError = e?.name === 'AbortError' ? `Request timeout on ${model}` : (e.message || 'Nvidia vision request failed');
    }
  }
  return { success: false, error: lastError || 'Nvidia vision models failed' };
}

async function handleNvidiaSolve({ key, question, choices, isOpen, isMultiSelect, isLongAnswer, context, images })
{
  const cleanKey = sanitizeNvidiaKey(key);
  if (!cleanKey) return { success: false, error: 'No Nvidia API key provided' };

  const isOpenQuestion = isOpen || !choices || choices.length === 0;
  const isExpOpen = isOpenQuestion && isExplanationOpenQuestion({ question, isLongAnswer });

  // Note: Nvidia Nemotron doesn't support vision/images via this API yet
  // Images would need to be described in text or use a different approach

  let prompt = '';
  let systemPrompt = '';

  const contextHeader = buildContextHeader(context, 'Quiz Topic / Context:');

  if (isOpenQuestion) {
    if (isExpOpen) {
      systemPrompt = STUDENT_STYLE_RULES;
      prompt = `You are a knowledgeable student helping a friend understand a quiz question.\n${contextHeader}Write a clear, factually accurate answer to the open question below.\n\nQuestion:\n${question || ''}\n\nAnswer:`;
    } else {
      prompt = `You are an authoritative expert exam and quiz solver. Be technically precise and 100% accurate.\n${contextHeader}Answer this open question directly and concisely.\nRULES:\n1. Provide ONLY the direct, concise answer (e.g. the specific term, name, number, or short phrase matching the question and subject context).\n2. Match the language of the question (e.g. if the question is in English, reply in English; if in Russian, reply in Russian).\n3. Do not include any explanations, full sentences, quotes, or conversational filler.\n\nQuestion:\n${question || ''}\n\nAnswer:`;
    }
  } else {
    const cleanChoices = (choices || []).map((c, i) => {
      const raw = typeof c === 'string' ? c : (c?.text || '');
      const stripped = raw.replace(/^[A-Z0-9][).\s:-]+/i, '').trim();
      return String.fromCharCode(65 + i) + ') ' + stripped;
    });

    const isMulti = isMultiSelect || /(?:select all|choose all|which of the following are|which \d+|choose \d+|select \d+|выберите все|выберите несколько|отметьте все)/i.test(question || '');

    prompt = `You are an authoritative expert exam and quiz solver. Be technically precise and 100% accurate.\n${contextHeader}Analyze the question and all choices carefully.\nCRITICAL REASONING RULES:\n1. Academic & Domain Alignment: Follow standard textbook definitions and authoritative subject-matter rules.\n2. Category/Umbrella vs Canonical: When multiple options are valid examples, carefully select either the canonical textbook answer or the overarching umbrella category.\n3. For MULTI-SELECT / CHECKBOX questions: If the question has multiple correct answers, return ALL correct uppercase letters separated by commas (e.g. "A, B, C" or "A, C").\n4. For single-choice questions: Return ONLY the single uppercase letter of the correct choice (supports options A through H). Absolutely no other words, punctuation, or explanations.\n\nQuestion:\n${question || 'Select the best option'}${isMulti ? ' (MULTI-SELECT: Choose ALL correct options)' : ''}\n\nChoices:\n${cleanChoices.join('\n')}\n\nAnswer:`;
  }

  // SPEED: Reduced tokens, temperature always 0
  const isPureMCQ = !isOpenQuestion && !isExpOpen;
  const maxTokens = isExpOpen ? 512 : (isOpenQuestion ? 128 : (isPureMCQ ? 16 : 32));
  const temperature = 0.0;

  return callNvidiaSolve(cleanKey, prompt, { maxTokens, temperature, systemPrompt });
}

async function testNvidiaKeyHandler({ key })
{
  return testNvidiaKey(key);
}

function sanitizeKey(raw)
{
  if (!raw) return '';
  return String(raw)
    .trim()
    .replace(/^bearer\s+/i, '')
    .replace(/^key=/i, '')
    .replace(/^["'`]|["'`]$/g, '')
    .trim();
}

let cachedWorkingModel = null;
const bannedModels = new Set();
const geminiKeyEndpointMode = new Map();

// Speed-optimized model preferences (fastest first, best for quiz solving)
// Prioritize: fast flash models with strong instruction following, low hallucination
const FAST_MODELS = [
  'gemini-2.5-flash',      // Best balance: newest, fast, excellent instruction following
  'gemini-2.5-flash-lite', // Fastest, good for simple MCQ
  'gemini-2.0-flash',      // Proven, very fast, reliable for MCQ
  'gemini-2.0-flash-lite'  // Fast, decent quality
];

// Verified models (2-3 pass) - fast reasoning models first, Pro as fallback
const VERIFIED_MODELS = [
  'gemini-2.5-flash',      // Fast + strong reasoning
  'gemini-2.5-flash-lite', // Fast second model for cross-model verification
  'gemini-2.0-flash',      // Reliable fallback
  'gemini-2.5-pro'         // Deep reasoning fallback
];

function buildGenerationConfig(model, baseMaxTokens, includeThinking = true, opts = {})
{
  const is25 = /gemini-2\.5/i.test(model || '');
  const isPro = /-pro\b/i.test(model || '');
  const hasExplicitBudget = typeof opts.thinkingBudget === 'number' && Number.isFinite(opts.thinkingBudget);
  const explicitBudget = hasExplicitBudget ? Math.max(0, Math.round(opts.thinkingBudget)) : 0;
  const keepThinking = !!opts.keepThinking || (hasExplicitBudget && explicitBudget > 0);
  const temp = typeof opts.temperature === 'number' ? opts.temperature : 0.0;

  // SPEED: Disable thinking for flash models unless explicitly requested
  const isFlash = /flash(-lite)?\b/i.test(model || '');
  let maxTokens = (includeThinking && is25 && (isPro || keepThinking) && !isFlash)
    ? Math.max(baseMaxTokens, 8192)
    : baseMaxTokens;

  const cfg = { maxOutputTokens: maxTokens, temperature: temp };

  // thinkingConfig is only supported on Gemini 2.5 models (causes HTTP 400 on 2.0/1.5)
  if (includeThinking && is25)
  {
    if (hasExplicitBudget)
    {
      cfg.thinkingConfig = { thinkingBudget: explicitBudget };
      cfg.maxOutputTokens = Math.max(baseMaxTokens, baseMaxTokens + explicitBudget);
    }
    else if (isFlash && !keepThinking)
    {
      cfg.thinkingConfig = { thinkingBudget: 0 };
    }
    else if (!isPro && keepThinking)
    {
      cfg.thinkingConfig = { thinkingBudget: 2048 };
    }
  }
  return cfg;
}

function arrayBufferToBase64(buffer)
{
  const bytes = new Uint8Array(buffer);
  const chunkSize = 8192;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize)
  {
    const chunk = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
    binary += String.fromCharCode.apply(null, chunk);
  }
  return btoa(binary);
}

async function resolveImagesToParts(images)
{
  if (!Array.isArray(images) || images.length === 0) return [];
  const parts = [];
  for (const img of images.slice(0, 6))
  {
    if (!img) continue;
    const label = String(img.label || img.alt || 'Question Figure').trim();
    const altNote = img.alt ? ` (alt: "${img.alt}")` : '';

    if (img.data)
    {
      parts.push({ text: `[Image: ${label}${altNote}]` });
      parts.push({ inline_data: { mime_type: img.mimeType || 'image/jpeg', data: img.data } });
      continue;
    }

    if (img.url && /^https?:\/\//i.test(img.url))
    {
      try
      {
        const resp = await fetch(img.url, { credentials: 'include' });
        if (resp.ok)
        {
          const contentType = resp.headers.get('content-type') || img.mimeType || 'image/jpeg';
          const mimeType = contentType.split(';')[0].trim();
          if (mimeType.startsWith('image/') && !mimeType.includes('svg'))
          {
            const buf = await resp.arrayBuffer();
            if (buf.byteLength > 0 && buf.byteLength <= 6 * 1024 * 1024)
            {
              parts.push({ text: `[Image: ${label}${altNote}]` });
              parts.push({ inline_data: { mime_type: mimeType, data: arrayBufferToBase64(buf) } });
              continue;
            }
          }
        }
      }
      catch (e)
      {
        console.warn('[AQC-47 BG] Image fetch failed:', img.url, e);
      }
    }

    if (img.alt)
    {
      parts.push({ text: `[Image unavailable visually: ${label}${altNote}]` });
    }
  }
  return parts;
}

function extractResponseText(data)
{
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const nonThought = parts
    .filter(p => !p.thought && typeof p.text === 'string')
    .map(p => p.text)
    .join('')
    .trim();
  if (nonThought) return nonThought;
  return parts
    .filter(p => typeof p.text === 'string')
    .map(p => p.text)
    .join('')
    .trim();
}

async function fetchGenerateContent(url, promptOrParts, model, baseMaxTokens, opts = {})
{
  const parts = Array.isArray(promptOrParts)
    ? promptOrParts
    : [{ text: String(promptOrParts ?? '') }];

  const headers = { 'Content-Type': 'application/json' };
  if (opts.apiKey) headers['x-goog-api-key'] = opts.apiKey;
  const timeoutMs = Math.max(3000, Number(opts.timeoutMs) || 15000);

  const sendReq = async (includeThinking) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try
    {
      return await fetch
      (
        url,
        {
          method: 'POST',
          headers,
          signal: controller.signal,
          body: JSON.stringify
          (
            {
              contents: [{ role: 'user', parts }],
              generationConfig: buildGenerationConfig(model, baseMaxTokens, includeThinking, opts)
            }
          )
        }
      );
    }
    finally
    {
      clearTimeout(timer);
    }
  };

  const resp = await sendReq(true);
  if (!resp.ok && resp.status === 400)
  {
    const errText = await resp.clone().text().catch(() => '');
    if (/thinking|thinkingConfig|thinkingBudget/i.test(errText))
    {
      return await sendReq(false);
    }
  }
  return resp;
}

function isAuthOrKeyError(status, msg)
{
  return status === 401 || status === 403 || /API[_\s-]?KEY|API key not valid/i.test(msg || '');
}

async function fetchGeminiModelContent(cleanKey, promptOrParts, model, baseMaxTokens, opts = {})
{
  const cachedMode = geminiKeyEndpointMode.get(cleanKey);
  const mode = cachedMode || (cleanKey.startsWith('AQ.') ? 'vertex' : 'gl');
  const buildUrl = (m) => m === 'vertex'
    ? `https://aiplatform.googleapis.com/v1/publishers/google/models/${model}:generateContent`
    : `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  const reqOpts = { ...opts, apiKey: cleanKey };
  const resp = await fetchGenerateContent(buildUrl(mode), promptOrParts, model, baseMaxTokens, reqOpts);

  if (!resp.ok && !cachedMode)
  {
    const errText = await resp.clone().text().catch(() => '');
    const altMode = mode === 'gl' ? 'vertex' : 'gl';
    if (cleanKey.startsWith('AQ.') || resp.status === 400 || isAuthOrKeyError(resp.status, errText))
    {
      const altResp = await fetchGenerateContent(buildUrl(altMode), promptOrParts, model, baseMaxTokens, reqOpts);
      const altErr = !altResp.ok ? await altResp.clone().text().catch(() => '') : '';
      if (altResp.ok || !isAuthOrKeyError(altResp.status, altErr))
      {
        geminiKeyEndpointMode.set(cleanKey, altMode);
        return altResp;
      }
    }
  }

  if (resp.ok) geminiKeyEndpointMode.set(cleanKey, mode);
  return resp;
}

function isTrueDailyQuotaError(msg)
{
  return /\b(per\s*day|PerDay|daily|GenerateRequestsPerDay|limit:\s*0\b)/i.test(msg || '');
}

function parseRetryDelayMs(msg, defaultMs = 4000)
{
  const m = String(msg || '').match(/retry\s*(?:in|after)?\s*(\d+(?:\.\d+)?)\s*s/i);
  if (m)
  {
    const ms = Math.round(parseFloat(m[1]) * 1000) + 250;
    return Math.min(12000, Math.max(1500, ms));
  }
  return defaultMs;
}

async function getCandidateModels(cleanKey)
{
  // SPEED: Use pre-defined fast model order, skip API call when possible
  if (cachedWorkingModel && !bannedModels.has(cachedWorkingModel))
  {
    const out = [cachedWorkingModel];
    for (const m of FAST_MODELS)
    {
      if (!bannedModels.has(m) && !out.includes(m)) out.push(m);
    }
    return out;
  }

  // Skip generativelanguage ListModels probe for AQ. / Vertex Express keys
  if (!cleanKey.startsWith('AQ.') && geminiKeyEndpointMode.get(cleanKey) !== 'vertex')
  {
    try
    {
      const resp = await fetch('https://generativelanguage.googleapis.com/v1beta/models', {
        headers: { 'x-goog-api-key': cleanKey }
      });
      if (resp.ok)
      {
        const data = await resp.json();
        const available = (data.models || [])
          .filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
          .map(m => (m.name || '').replace(/^models\//, ''))
          .filter(m => m && !/(embedding|imagen|veo|tts|audio|robotics|computer-use|aqa|vision|native-audio|dialog|exp-image)/i.test(m) && !bannedModels.has(m));

        console.log('[AQC-47] API reports available safe models:', available);

        const ordered = [];
        for (const p of FAST_MODELS)
        {
          const match = available.find(m => m === p || m.startsWith(p));
          if (match && !ordered.includes(match)) ordered.push(match);
        }
        for (const m of available) { if (!ordered.includes(m) && m.includes('flash')) ordered.push(m); }
        for (const m of available) { if (!ordered.includes(m) && m.includes('gemini')) ordered.push(m); }
        if (ordered.length > 0)
        {
          cachedWorkingModel = ordered[0];
          return ordered;
        }
      }
    }
    catch (e)
    {
      console.warn('[AQC-47] Could not query ListModels:', e);
    }
  }

  return FAST_MODELS.filter(m => !bannedModels.has(m));
}

let cachedVerifiedModel = null;
let cachedVerifiedModelPool = null;
const modelCooldownUntil = new Map();

function orderModelsByCooldown(list, preferModel = null)
{
  const now = Date.now();
  const ready = [];
  const cooled = [];
  for (const m of list)
  {
    if (!m || bannedModels.has(m)) continue;
    const until = modelCooldownUntil.get(m) || 0;
    if (until > now) cooled.push({ m, until });
    else ready.push(m);
  }
  if (preferModel && ready.includes(preferModel))
  {
    ready.splice(ready.indexOf(preferModel), 1);
    ready.unshift(preferModel);
  }
  cooled.sort((a, b) => a.until - b.until);
  return [...ready, ...cooled.map(x => x.m)];
}

async function getVerifiedCandidateModels(cleanKey)
{
  // SPEED: Reuse cached full model pool, placing non-cooled-down models first
  if (Array.isArray(cachedVerifiedModelPool) && cachedVerifiedModelPool.length > 0)
  {
    const orderedPool = orderModelsByCooldown(cachedVerifiedModelPool, cachedVerifiedModel);
    if (orderedPool.length > 0) return orderedPool;
  }
  if (cachedVerifiedModel && !bannedModels.has(cachedVerifiedModel))
  {
    const fallback = orderModelsByCooldown([cachedVerifiedModel, ...VERIFIED_MODELS], cachedVerifiedModel);
    if (fallback.length > 0) return fallback;
  }

  if (!cleanKey.startsWith('AQ.') && geminiKeyEndpointMode.get(cleanKey) !== 'vertex')
  {
    try
    {
      const resp = await fetch('https://generativelanguage.googleapis.com/v1beta/models', {
        headers: { 'x-goog-api-key': cleanKey }
      });
      if (resp.ok)
      {
        const data = await resp.json();
        const available = (data.models || [])
          .filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
          .map(m => (m.name || '').replace(/^models\//, ''))
          .filter(m => m && !/(embedding|imagen|veo|tts|audio|robotics|computer-use|aqa|vision|native-audio|dialog|exp-image)/i.test(m) && !bannedModels.has(m));

        const ordered = [];
        for (const p of VERIFIED_MODELS)
        {
          const match = available.find(m => m === p || m.startsWith(p));
          if (match && !ordered.includes(match)) ordered.push(match);
        }
        for (const m of available) { if (!ordered.includes(m) && m.includes('flash')) ordered.push(m); }
        for (const m of available) { if (!ordered.includes(m) && m.includes('gemini')) ordered.push(m); }
        if (ordered.length > 0)
        {
          cachedVerifiedModelPool = ordered;
          cachedVerifiedModel = ordered[0];
          return orderModelsByCooldown(ordered, cachedVerifiedModel);
        }
      }
    }
    catch (e)
    {
      console.warn('[AQC-47 BG] Could not query verified models:', e);
    }
  }

  return orderModelsByCooldown(VERIFIED_MODELS, cachedVerifiedModel);
}

async function runGeminiPartsCall(cleanKey, parts, models, maxTokens, opts = {})
{
  let lastError = null;
  for (let round = 0; round < 2; round++)
  {
    let hitTempRateLimit = false;
    let candidates = (models || []).filter(m => m && !bannedModels.has(m));
    if (round === 0)
    {
      const now = Date.now();
      const ready = candidates.filter(m => (modelCooldownUntil.get(m) || 0) <= now);
      if (ready.length > 0)
      {
        candidates = ready;
      }
      else if (candidates.length > 1)
      {
        candidates.sort((a, b) => (modelCooldownUntil.get(a) || 0) - (modelCooldownUntil.get(b) || 0));
      }
    }
    for (const model of candidates)
    {
      if (bannedModels.has(model)) continue;
      try
      {
        const resp = await fetchGeminiModelContent(cleanKey, parts, model, maxTokens, opts);

        if (!resp.ok)
        {
          let msg = `HTTP ${resp.status}`;
          try
          {
            const errData = await resp.json();
            if (errData?.error?.message) msg += ` (${errData.error.message})`;
          } catch { }

          if (isAuthOrKeyError(resp.status, msg))
          {
            return { success: false, error: msg, fatal: true };
          }

          if (resp.status === 404 || msg.includes('404') || msg.includes('no longer available') || msg.includes('not found'))
          {
            bannedModels.add(model);
            if (cachedWorkingModel === model) cachedWorkingModel = null;
            if (cachedVerifiedModel === model) cachedVerifiedModel = null;
            continue;
          }

          if (resp.status === 429)
          {
            if (isTrueDailyQuotaError(msg))
            {
              bannedModels.add(model);
              if (cachedWorkingModel === model) cachedWorkingModel = null;
              if (cachedVerifiedModel === model) cachedVerifiedModel = null;
              continue;
            }
            const cooldownMs = Math.min(65000, Math.max(10000, parseRetryDelayMs(msg, 30000)));
            modelCooldownUntil.set(model, Date.now() + cooldownMs);
            hitTempRateLimit = true;
            lastError = msg;
            continue;
          }

          const isOverloaded = resp.status === 503 || resp.status === 500 || /high demand|overloaded|unavailable|try again later/i.test(msg);
          if (isOverloaded)
          {
            hitTempRateLimit = true;
            lastError = msg;
            continue;
          }

          throw new Error(msg);
        }

        const data = await resp.json();
        const text = extractResponseText(data);
        if (text)
        {
          cachedVerifiedModel = model;
          return { success: true, text, model };
        }
      }
      catch (e)
      {
        lastError = e.message;
        if (isTrueDailyQuotaError(e.message))
        {
          bannedModels.add(model);
          if (cachedVerifiedModel === model) cachedVerifiedModel = null;
        }
        console.warn(`[AQC-47 BG] Verified call failed on ${model}:`, e);
      }
    }

    if (hitTempRateLimit && round === 0)
    {
      const wasOverload = /503|500|high demand|overloaded|unavailable/i.test(lastError || '');
      const waitMs = wasOverload ? 1500 : Math.min(10000, parseRetryDelayMs(lastError, 2500));
      console.warn(`[AQC-47 BG] Models busy/rate-limited, waiting ${waitMs}ms before retry...`);
      await new Promise(r => setTimeout(r, waitMs));
      continue;
    }
    break;
  }
  return { success: false, error: lastError || 'All verified models failed' };
}

async function testGeminiKey(rawKey)
{
  const cleanKey = sanitizeKey(rawKey);
  if (!cleanKey) return { success: false, error: 'No API key entered' };

  cachedWorkingModel = null;
  const models = await getCandidateModels(cleanKey);
  let lastError = null;

  for (const model of models)
  {
    try
    {
      const resp = await fetchGeminiModelContent(cleanKey, 'Ping', model, 16);

      if (!resp.ok)
      {
        let msg = `HTTP ${resp.status}`;
        try
        {
          const errData = await resp.json();
          if (errData?.error?.message) msg += ` (${errData.error.message})`;
        }
        catch (e)
        {
          const t = await resp.text();
          if (t) msg += ` (${t.slice(0, 100)})`;
        }
        if (isAuthOrKeyError(resp.status, msg)) return { success: false, error: msg };
        throw new Error(msg);
      }

      const data = await resp.json();
      if (data?.candidates?.[0])
      {
        cachedWorkingModel = model;
        return { success: true, model };
      }
    }
    catch (e)
    {
      lastError = e.message;
    }
  }

  return { success: false, error: lastError || 'Could not connect to Gemini API' };
}

const STUDENT_STYLE_RULES =
  'TONE & WRITING STYLE (MANDATORY):\n' +
  '- Write like one friendly student casually explaining the topic to another student in a study group.\n' +
  '- Use informal, natural, everyday language and normal contractions (like "it\'s", "don\'t", "that\'s", "basically").\n' +
  '- Keep it 100% factually accurate and directly answer the prompt in 2-4 clear, natural sentences (or a solid short paragraph if asked to explain/compare).\n' +
  '- NEVER sound like an AI or textbook: do NOT use phrases like "In conclusion", "Moreover", "Furthermore", "Additionally", "It is important to note", "Crucial", "Delve", "Comprehensive", "Multifaceted", "Tapestry", "Leverage", "Underscore", "Plays a pivotal role", "In summary", "Essentially", "Let\'s break this down", "Sure!", or "Great question!".\n' +
  '- NEVER use em-dashes, markdown bolding (**), or bullet lists. Just write smooth, plain sentences.\n' +
  '- Jump straight into the answer naturally (no intro filler) and match the exact language of the question.';

const STUDENT_REASON_HINT =
  'Write REASON in 1 short casual sentence like a classmate quickly explaining why, with no stiff AI phrasing and no em-dashes.';

function isExplanationOpenQuestion(q)
{
  const text = String(q?.question || '');
  if (/\((?:Expected unit shown|Numerical answer required|Mathematical expression)/i.test(text))
  {
    return false;
  }
  if (q?.isLongAnswer) return true;
  return /\b(explain|describe|why|how does|how do|how is|how are|how can|how would|discuss|compare|contrast|elaborate|summarize|in your own words|give an example|what is the difference|what are the main|what do you think|write a|short essay|paragraph|justify|argue|evaluate|analyze|outline|reflect|define and|pros and cons|advantages|disadvantages)\b|(?:объясни|опиши|почему|как работает|как устроен|сравни|расскажи|приведи пример|в чем разница|напиши|проанализируй|обоснуй|своими словами|плюсы и минусы)/i.test(text);
}

/* -- 1-REQUEST MASTER SOLVER (Solves ALL questions in a single 1.5s call!) -- */
async function handleSolveAllInOne({ key, questions, context, provider = 'gemini' })
{
  const isNvidia = provider === 'nvidia';
  const cleanKey = isNvidia ? sanitizeNvidiaKey(key) : sanitizeKey(key);
  if (!cleanKey) return { success: false, error: 'No API key provided' };
  if (!questions || !questions.length) return { success: true, letters: [], answers: [] };

  let hasOpenExplanation = false;
  let allOpenExplanation = true;

  const qBlocks = questions.map
  (
    (q, idx) =>
    {
      const isQOpen = q.isOpen || !q.choices || !q.choices.length;
      if (isQOpen)
      {
        const isExp = isExplanationOpenQuestion(q);
        if (isExp)
        {
          hasOpenExplanation = true;
          return `[Question ${idx + 1} (OPEN EXPLANATION / WRITTEN ANSWER)]\n${q.question || 'Explain the topic'}\n(Answer in 2-4 natural student-to-student sentences)`;
        }
        allOpenExplanation = false;
        return `[Question ${idx + 1} (OPEN QUESTION / SHORT ANSWER)]\n${q.question || 'Answer the question'}\n(Provide the concise direct answer text/term)`;
      }
      allOpenExplanation = false;
      const choicesText = (q.choices || []).map
      (
        (ch, ci) =>
        {
          const letter = String.fromCharCode(65 + ci);
          return `${letter}) ${ch}`;
        }
      ).join('\n');
      const qType = q.isMultiSelect ? 'MULTI-SELECT / CHECKBOX (SELECT ALL THAT APPLY)' : 'MULTIPLE CHOICE';
      return `[Question ${idx + 1} (${qType})]\n${q.question || 'Select best option'}\n${choicesText}`;
    }
  ).join('\n\n');

  const contextHeader = buildContextHeader(context, 'QUIZ TOPIC / CONTEXT:');
  const openStyleSection = hasOpenExplanation ? `\n${STUDENT_STYLE_RULES}\n` : '';

  // SPEED: Detect if all questions are MCQ (no open-ended)
  const allMCQ = questions.every(q => !q.isOpen && q.choices && q.choices.length > 0);
  const isPureMCQ = allMCQ && !hasOpenExplanation;

  // SPEED: Ultra-short prompt for pure MCQ (still includes course reference context when available)
  const prompt = isPureMCQ
    ? `${contextHeader}Answer ${questions.length} multiple choice questions. Output ONLY numbered lines: "1. A", "2. B", etc.\n\n${qBlocks}\n\nAnswers:`
    : `You are helping answer quiz questions accurately.\n` +
      contextHeader +
      `Solve all ${questions.length} questions below.\n` +
      `CRITICAL RULES:\n` +
      `- Factually accurate domain answers matching the quiz context.\n` +
      `- For OPEN EXPLANATION / WRITTEN ANSWER: Output the question number followed by a casual, friendly student-to-student explanation on that single line (2-4 natural sentences, no line breaks inside an answer).\n` +
      `- For OPEN QUESTION / SHORT ANSWER: Output the question number and ONLY the direct concise answer value/term.\n` +
      `- For SINGLE CHOICE questions: Output the question number and ONLY the uppercase letter (e.g. "1. C").\n` +
      `- For MULTI-SELECT / CHECKBOX questions: Output ALL correct uppercase letters separated by commas (e.g. "4. A, B, C").\n` +
      openStyleSection +
      `\nOUTPUT FORMAT EXAMPLE:\n` +
      `1. C\n` +
      `2. Paris\n` +
      `3. Elastic scaling basically lets cloud servers add or drop capacity automatically when traffic spikes, so you're not stuck paying for idle machines all night.\n` +
      `4. A, B, C\n\n` +
      `Output ONLY the numbered lines (one per question). Match each question's language.\n\n` +
      `Questions:\n\n${qBlocks}\n\n` +
      `Answers:`;

  if (isNvidia) {
    // Use Nvidia Nemotron Ultra with Llama fallback and parse answers into expected structure
    const maxTokens = hasOpenExplanation
      ? Math.min(2048, Math.max(512, questions.length * 120))
      : Math.min(512, Math.max(64, questions.length * 16));
    const nvRes = await callNvidiaSolve(cleanKey, prompt, { maxTokens, temperature: 0.0 });
    if (!nvRes?.success) return nvRes || { success: false, error: 'Nvidia solve failed' };
    const parsed = parseAllInOneAnswers(nvRes.text, questions);
    return { success: true, letters: parsed.letters, answers: parsed.answers, rawText: nvRes.text, model: nvRes.model };
  }

  // Use Gemini
  const models = await getCandidateModels(cleanKey);
  
  // SPEED: Drastically reduced token limits
  const maxTokens = hasOpenExplanation
    ? Math.min(2048, Math.max(512, questions.length * 120))
    : isPureMCQ
      ? Math.min(256, Math.max(64, questions.length * 16))  // Pure MCQ: tiny token budget
      : Math.min(512, Math.max(128, questions.length * 32));
      
  const callOpts = allOpenExplanation ? { temperature: 0.35, keepThinking: false } : { temperature: 0.0, keepThinking: false };
  let lastError = null;

  for (const model of models)
  {
    if (bannedModels.has(model)) continue;
    try
    {
      const resp = await fetchGeminiModelContent(cleanKey, prompt, model, maxTokens, callOpts);

      if (!resp.ok)
      {
        let msg = `HTTP ${resp.status}`;
        try
        {
          const errData = await resp.json();
          if (errData?.error?.message) msg += ` (${errData.error.message})`;
        } catch { }

        if (isAuthOrKeyError(resp.status, msg))
        {
          return { success: false, error: msg };
        }

        if (resp.status === 404 || msg.includes('404') || msg.includes('no longer available') || msg.includes('not found'))
        {
          console.warn(`[AQC-47 BG] Model ${model} is dead/404. Banning for session.`);
          bannedModels.add(model);
          if (cachedWorkingModel === model) cachedWorkingModel = null;
          continue; // Try next model immediately!
        }

        if (resp.status === 429)
        {
          if (isTrueDailyQuotaError(msg))
          {
            console.warn(`[AQC-47 BG] Model ${model} daily quota exhausted. Banning for session.`);
            bannedModels.add(model);
            if (cachedWorkingModel === model) cachedWorkingModel = null;
            continue; // Try next model immediately!
          }

          console.warn(`[AQC-47 BG] Rate limited on ${model}, retrying after cooldown...`);
          await new Promise(r => setTimeout(r, parseRetryDelayMs(msg, 1500)));
          const retryResp = await fetchGeminiModelContent(cleanKey, prompt, model, maxTokens, callOpts);

          if (retryResp.ok)
          {
            const data = await retryResp.json();
            const rawText = extractResponseText(data);
            if (rawText)
            {
              cachedWorkingModel = model;
              const parsed = parseAllInOneAnswers(rawText, questions);
              return { success: true, letters: parsed.letters, answers: parsed.answers, rawText, model };
            }
          }
        }

        throw new Error(msg);
      }

      const data = await resp.json();
      const rawText = extractResponseText(data);
      if (rawText)
      {
        cachedWorkingModel = model;
        const parsed = parseAllInOneAnswers(rawText, questions);
        return { success: true, letters: parsed.letters, answers: parsed.answers, rawText, model };
      }
    }
    catch (e)
    {
      lastError = e.message;
      if (isTrueDailyQuotaError(e.message))
      {
        bannedModels.add(model);
        if (cachedWorkingModel === model) cachedWorkingModel = null;
      }
      console.warn(`[AQC-47 BG] 1-request model ${model} failed:`, e);
    }
  }

  return { success: false, error: lastError || 'All models failed 1-request solve' };
}

function parseAnswerValueForQuestion(rest, questionObj)
{
  const cleaned = String(rest || '')
    .trim()
    .replace(/^(?:Answer|Ans)\s*:\s*/i, '')
    .replace(/^[*_~`"']+|[*_~`"']+$/g, '')
    .trim();
  if (!cleaned) return { answer: null, letter: null };

  const isQOpen = questionObj?.isOpen || (!questionObj?.choices?.length);
  if (isQOpen)
  {
    return { answer: { type: 'text', text: cleaned }, letter: null };
  }

  // Check for multiple uppercase letters like "A, B, C" or "A, C" or "A B C" or "A and B"
  const letterMatches = cleaned.match(/\b([A-H])\b/gi);
  const isLetterList = /^[A-H](?:[\s,;&/]+(?:and\s+)?[A-H])*$/i.test(cleaned);
  if (isLetterList && letterMatches && letterMatches.length > 0)
  {
    const uniqueLetters = Array.from(new Set(letterMatches.map(l => l.toUpperCase())));
    return {
      letter: uniqueLetters.join(', '),
      answer: { type: 'choice', letters: uniqueLetters, letter: uniqueLetters[0] }
    };
  }

  const lMatch = cleaned.match(/^([A-H])(?:\b|[).:\s-]|$)/i);
  if (lMatch)
  {
    const l = lMatch[1].toUpperCase();
    return { letter: l, answer: { type: 'choice', letters: [l], letter: l } };
  }

  // Fallback: match against choice text when Gemini outputs the option text instead of letter
  const choices = questionObj?.choices || [];
  const lowerClean = cleaned.toLowerCase();
  for (let ci = 0; ci < choices.length; ci++)
  {
    const cText = String(typeof choices[ci] === 'string' ? choices[ci] : (choices[ci]?.text || '')).trim().toLowerCase();
    if (cText && (cText === lowerClean || (lowerClean.length >= 3 && cText.includes(lowerClean)) || (cText.length >= 3 && lowerClean.includes(cText))))
    {
      const l = String.fromCharCode(65 + ci);
      return { letter: l, answer: { type: 'choice', letters: [l], letter: l } };
    }
  }

  return { answer: { type: 'text', text: cleaned }, letter: null };
}

function parseAllInOneAnswers(rawText, questionsOrCount)
{
  if (!rawText) return { letters: [], answers: [] };
  const count = typeof questionsOrCount === 'number' ? questionsOrCount : (questionsOrCount?.length || 0);
  const questions = Array.isArray(questionsOrCount) ? questionsOrCount : [];

  const answers = new Array(count).fill(null);
  const letters = new Array(count).fill(null);

  const normalizedRaw = String(rawText)
    .replace(/```[a-z]*\s*/gi, '')
    .replace(/```/g, '')
    .replace(/^\s*Answers?\s*:\s*$/gim, '')
    .trim();

  const lines = normalizedRaw.split('\n');
  let lastOpenIdx = -1;
  for (const line of lines)
  {
    const m = line.match(/^\s*(?:Q|Question|\[)?\s*(\d+)[\.\:\)\s\]\-]+(.+)/i);
    if (m)
    {
      const qNum = parseInt(m[1], 10);
      const rest = m[2].trim().replace(/^[*_~`]+|[*_~`]+$/g, '').trim();
      if (qNum >= 1 && qNum <= count && !answers[qNum - 1])
      {
        const parsedVal = parseAnswerValueForQuestion(rest, questions[qNum - 1]);
        answers[qNum - 1] = parsedVal.answer;
        letters[qNum - 1] = parsedVal.letter;
        const isQOpen = questions[qNum - 1]?.isOpen || !questions[qNum - 1]?.choices?.length;
        lastOpenIdx = isQOpen ? (qNum - 1) : -1;
        continue;
      }
    }
    const trimmed = line.trim();
    if (trimmed && lastOpenIdx >= 0 && answers[lastOpenIdx]?.type === 'text')
    {
      answers[lastOpenIdx].text = (answers[lastOpenIdx].text + ' ' + trimmed.replace(/^[*_~`]+|[*_~`]+$/g, '').trim()).trim();
    }
    else if (trimmed)
    {
      lastOpenIdx = -1;
    }
  }

  // Single-question fallback when Gemini omits the "1. " prefix (e.g. "B", "A, B, C", or "Paris")
  const nonEmptyLines = lines.map(l => l.trim()).filter(Boolean);
  if (count === 1 && !answers[0] && nonEmptyLines.length > 0)
  {
    const parsedVal = parseAnswerValueForQuestion(nonEmptyLines[0], questions[0]);
    if (parsedVal.answer)
    {
      answers[0] = parsedVal.answer;
      letters[0] = parsedVal.letter;
    }
  }

  // Unnumbered multi-line fallback when line count matches question count
  if (count > 1 && answers.some(a => !a) && nonEmptyLines.length === count)
  {
    for (let i = 0; i < count; i++)
    {
      if (!answers[i])
      {
        const parsedVal = parseAnswerValueForQuestion(nonEmptyLines[i], questions[i]);
        if (parsedVal.answer)
        {
          answers[i] = parsedVal.answer;
          letters[i] = parsedVal.letter;
        }
      }
    }
  }

  // Fallback for single-choice quizzes ONLY when all unanswered questions are single-choice
  const unansweredAreSingleChoice = questions.length === count && questions.every((q, idx) => {
    if (answers[idx]) return true;
    const isQOpen = q?.isOpen || !q?.choices?.length;
    return !isQOpen && !q?.isMultiSelect;
  });
  const tokens = normalizedRaw.replace(/[^A-Ha-h\s,]/g, ' ').split(/[\s,]+/).filter(t => /^[A-Ha-h]$/.test(t));
  if (unansweredAreSingleChoice && tokens.length === count) {
    for (let i = 0; i < count; i++) {
      if (!answers[i] && tokens[i]) {
        const l = tokens[i].toUpperCase();
        letters[i] = l;
        answers[i] = { type: 'choice', letters: [l], letter: l };
      }
    }
  }

  return { letters, answers };
}

function parseVerifiedResponse(rawText, { isOpen, isMultiSelect, choices })
{
  const normalized = String(rawText || '')
    .replace(/```[a-z]*\s*/gi, '')
    .replace(/```/g, '')
    .trim();

  const reasonHeaderMatch = normalized.match(/^REASON\s*:\s*/im);
  const finalHeaderMatch = normalized.match(/^FINAL[_\s]*ANSWER\s*:\s*/im);

  let reason = '';
  if (reasonHeaderMatch)
  {
    const rStart = reasonHeaderMatch.index + reasonHeaderMatch[0].length;
    const rEnd = (finalHeaderMatch && finalHeaderMatch.index > reasonHeaderMatch.index)
      ? finalHeaderMatch.index
      : normalized.length;
    reason = normalized.slice(rStart, rEnd).trim().replace(/\s+/g, ' ').replace(/\u2014/g, ' - ');
  }

  let ansRaw = '';
  if (finalHeaderMatch)
  {
    const aStart = finalHeaderMatch.index + finalHeaderMatch[0].length;
    const aEnd = (reasonHeaderMatch && reasonHeaderMatch.index > finalHeaderMatch.index)
      ? reasonHeaderMatch.index
      : normalized.length;
    ansRaw = normalized.slice(aStart, aEnd).trim();
  }
  if (!ansRaw)
  {
    const lines = normalized.split('\n').map(l => l.trim()).filter(l => l && !/^REASON\s*:/i.test(l));
    ansRaw = lines.length ? lines[lines.length - 1] : '';
  }

  ansRaw = ansRaw
    .replace(/^(?:Answer|Ans|Option|Choice)\s*:\s*/i, '')
    .replace(/^[*_~`"']+|[*_~`"']+$/g, '')
    .replace(/\u2014/g, ' - ')
    .trim();

  if (isOpen || !choices || choices.length === 0)
  {
    const canonical = ansRaw.toLowerCase().replace(/\s+/g, ' ').trim();
    return {
      isOpen: true,
      canonical,
      answerText: ansRaw,
      letters: [],
      letter: null,
      reason
    };
  }

  const maxLetters = choices.length;
  const validSet = new Set();
  for (let i = 0; i < Math.min(maxLetters, 12); i++) validSet.add(String.fromCharCode(65 + i));

  let extracted = [];
  if (isMultiSelect)
  {
    const letterListMatch = /^[A-L](?:[\s,;&/]+(?:and\s+)?[A-L])*$/i.test(ansRaw)
      ? ansRaw.match(/\b([A-L])\b/gi)
      : ansRaw.match(/\b([A-L])\b/gi);
    if (letterListMatch)
    {
      extracted = letterListMatch.map(l => l.toUpperCase()).filter(l => validSet.has(l));
    }
  }
  else
  {
    const leadMatch = ansRaw.match(/^([A-L])(?:\b|[).:\s-]|$)/i) || ansRaw.match(/\b([A-L])\b/i);
    if (leadMatch && validSet.has(leadMatch[1].toUpperCase()))
    {
      extracted = [leadMatch[1].toUpperCase()];
    }
  }

  // Fallback: match against choice text if model wrote text instead of letter(s)
  if (extracted.length === 0 && ansRaw)
  {
    const cleanAns = ansRaw.toLowerCase().replace(/\s+/g, ' ').trim();
    for (let ci = 0; ci < choices.length; ci++)
    {
      const cText = String(typeof choices[ci] === 'string' ? choices[ci] : (choices[ci]?.text || '')).trim().toLowerCase().replace(/\s+/g, ' ');
      if (cText && (cText === cleanAns || (cleanAns.length >= 3 && (cText.includes(cleanAns) || cleanAns.includes(cText)))))
      {
        extracted.push(String.fromCharCode(65 + ci));
        if (!isMultiSelect) break;
      }
    }
  }

  const uniqueSorted = Array.from(new Set(extracted)).sort();
  return {
    isOpen: false,
    canonical: uniqueSorted.join(','),
    answerText: null,
    letters: uniqueSorted,
    letter: uniqueSorted[0] || null,
    reason
  };
}

/* -- 2-3 PASS VERIFIED SOLVER (VISION + CROSS-MODEL VERIFICATION + EXPLANATION) -- */
const SPECIFICITY_RULE =
  'SPECIFICITY & QUIZ-INTENT RULE: Compare every option against the core signature mechanism, primary risk, or exact taxonomy asked (including negations like NOT/EXCEPT/FALSE). ' +
  'Prefer the option that uniquely captures the main textbook/course takeaway for that specific feature over generic filler distractors (such as vague "Performance impacts" or "Increased complexity") that could apply to almost anything. ' +
  'In live or course quizzes (e.g. Mentimeter, Kahoot, university tests), instructors sometimes use strong or colloquial phrasing for a real mechanism (for example, saying "entire database can be dropped" to mean unintended cascading deletes wiping out connected records) - judge by the intended core concept rather than pedantically rejecting the primary risk over literal terminology wording. ' +
  'STRICT SCOPE RULE: Stay strictly within the exact framework, protocol, or layer named in the question - NEVER conflate distinct layers or tools (e.g. do NOT apply Spring Boot auto-configuration rules to a plain Spring MVC question, or Hibernate-only behavior to pure JPA). Eliminate any option that is only true in a different framework/layer before choosing the best remaining standard course/textbook answer.';

async function runVerifiedPassCall({ provider, cleanKey, imageParts, prompt, models, maxTokens, keepThinking, thinkingBudget, temperature, timeoutMs = 18000 })
{
  if (provider === 'nvidia')
  {
    return await callNvidiaSolve(cleanKey, prompt, { maxTokens, temperature });
  }
  const hasBudget = typeof thinkingBudget === 'number' && Number.isFinite(thinkingBudget);
  return await runGeminiPartsCall(
    cleanKey,
    [...imageParts, { text: prompt }],
    models,
    maxTokens,
    {
      keepThinking: !!keepThinking || (hasBudget && thinkingBudget > 0),
      thinkingBudget: hasBudget ? thinkingBudget : undefined,
      temperature,
      timeoutMs
    }
  );
}

async function handleVerifiedSolve({ key, question, choices, isOpen, isMultiSelect, isLongAnswer, context, images, provider = 'gemini', detailedExplanation = true, singlePass = false })
{
  const isNvidia = provider === 'nvidia';
  const cleanKey = isNvidia ? sanitizeNvidiaKey(key) : sanitizeKey(key);
  if (!cleanKey) return { success: false, error: 'No API key provided' };

  const hasImages = Array.isArray(images) && images.length > 0;
  if (isNvidia && hasImages)
  {
    return { success: false, error: 'Nvidia Nemotron does not support image questions yet. Switch to Google Gemini for vision questions.' };
  }

  const isOpenQuestion = !!isOpen || !choices || choices.length === 0;
  const isExpOpen = isOpenQuestion && isExplanationOpenQuestion({ question, isLongAnswer });
  const models = isNvidia ? [getCurrentNvidiaModel()] : await getVerifiedCandidateModels(cleanKey);
  const pass2Models = models.length > 1 ? [...models.slice(1), models[0]] : models;
  const imageParts = isNvidia ? [] : await resolveImagesToParts(images || []);

  const contextHeader = buildContextHeader(context, 'Course / Quiz Context:');
  let formattedChoices = '';
  if (!isOpenQuestion)
  {
    formattedChoices = (choices || []).map((c, i) => {
      const raw = typeof c === 'string' ? c : (c?.text || '');
      const stripped = raw.replace(/^[A-L0-9][).\s:-]+/i, '').trim();
      return `${String.fromCharCode(65 + i)}) ${stripped}`;
    }).join('\n');
  }

  const questionBlock = isOpenQuestion
    ? `${contextHeader}Question Type: ${isExpOpen ? 'OPEN EXPLANATION / WRITTEN ANSWER' : 'OPEN / SHORT ANSWER'}\nQuestion:\n${question || ''}\n`
    : `${contextHeader}Question Type: ${isMultiSelect ? 'MULTI-SELECT / CHECKBOX (select ALL correct options)' : 'SINGLE-CHOICE'}\nQuestion:\n${question || 'Select the best option'}\n\nChoices:\n${formattedChoices}\n`;

  const reasonHint = detailedExplanation
    ? '1-2 clean final factual sentences explaining why the correct answer wins and distractors fail - finish any counting/checking mentally first, no stream-of-consciousness hesitation like "Wait..." or "Let\'s use X" (plain hyphens only, no em-dash)'
    : `${STUDENT_REASON_HINT} (finish counting/checking mentally first; no stream-of-consciousness hesitation)`;

  const answerFormatSpec = isExpOpen
    ? `REASON: <${reasonHint}>\nFINAL_ANSWER: <your casual student-to-student written answer in 2-4 natural sentences matching your REASON>`
    : (isOpenQuestion
      ? `REASON: <${reasonHint}>\nFINAL_ANSWER: <exact concise answer matching your REASON and expected units/format>`
      : (isMultiSelect
        ? `REASON: <${reasonHint}>\nFINAL_ANSWER: <comma-separated uppercase letters of ALL correct choices strictly matching your REASON, e.g. A, C>`
        : `REASON: <${reasonHint}>\nFINAL_ANSWER: <single uppercase letter ONLY strictly matching your REASON, e.g. B>`));

  const verifiedMaxTok = isExpOpen ? 1024 : (isOpenQuestion ? 640 : 420);
  const expToneBlock = isExpOpen ? `\n${STUDENT_STYLE_RULES}\n` : '';

  // PASS 1 + PASS 2 staggered across rotated models (or 1 thinking pass for bulk Vision quota savings)
  const p1Prompt =
    (isExpOpen
      ? `You are a sharp, helpful student who understands the material thoroughly and is explaining it to a classmate.\nAccuracy comes first, while writing FINAL_ANSWER in a natural student-to-student voice.\n`
      : `You are an authoritative university exam solver. Accuracy is paramount.\n`) +
    `${SPECIFICITY_RULE}\n` +
    `${expToneBlock}\n${questionBlock}\n` +
    `Briefly analyze the question, then end with these EXACT last lines:\n` +
    `${answerFormatSpec}`;

  if (singlePass)
  {
    const r1 = await runVerifiedPassCall({
      provider,
      cleanKey,
      imageParts,
      prompt: p1Prompt,
      models,
      maxTokens: verifiedMaxTok,
      thinkingBudget: 1024,
      temperature: isExpOpen ? 0.35 : 0.0
    });
    if (!r1.success) return { success: false, error: r1.error || 'AI solve failed' };
    const p1 = parseVerifiedResponse(r1.text, { isOpen: isOpenQuestion, isMultiSelect, choices });
    const p1Display = p1.isOpen ? p1.answerText : (p1.letters.join(', ') || p1.canonical || 'none');
    return {
      success: Boolean(p1.canonical),
      isOpen: isOpenQuestion,
      isMultiSelect: !!isMultiSelect,
      answerText: p1.answerText || null,
      letters: p1.letters || [],
      letter: p1.letter || null,
      agreement: '1/1',
      verified: true,
      reason: p1.reason || 'Verified with thinking pass.',
      provider,
      model: r1.model,
      passes: [p1Display]
    };
  }

  const p2Prompt =
    `You are an independent quiz-intent and distractor reviewer solving this question from scratch.\n` +
    `${SPECIFICITY_RULE}\n` +
    (isOpenQuestion
      ? (isExpOpen
        ? `Verify every concept, fact, and any attached image(s), then write your own accurate casual student-to-student answer.\n${STUDENT_STYLE_RULES}\n`
        : `Re-derive or verify the exact answer independently, double-checking formulas, calculations, definitions, units, and any attached image(s).\n`)
      : `Evaluate EVERY option (A through ${String.fromCharCode(64 + choices.length)}) by asking: (1) Which option describes the unique, signature consequence or exact category specifically taught for this topic (even if informally or dramatically worded by a quiz author)? (2) Which options are generic catch-all distractors that could apply to almost any feature? Double-check negations ("NOT"/"EXCEPT"/"FALSE") and any attached image(s).\n`) +
    `\n${questionBlock}\n` +
    `End with these EXACT last lines:\n` +
    `${answerFormatSpec}`;

  const [r1, r2] = await Promise.all([
    runVerifiedPassCall({
      provider,
      cleanKey,
      imageParts,
      prompt: p1Prompt,
      models,
      maxTokens: verifiedMaxTok,
      thinkingBudget: 1024,
      temperature: isExpOpen ? 0.35 : 0.0
    }),
    new Promise(r => setTimeout(r, 150)).then(() => runVerifiedPassCall({
      provider,
      cleanKey,
      imageParts,
      prompt: p2Prompt,
      models: pass2Models,
      maxTokens: verifiedMaxTok,
      thinkingBudget: 1024,
      temperature: isExpOpen ? 0.45 : 0.2
    }))
  ]);
  if (!r1.success && !r2.success) return { success: false, error: r1.error || r2.error || 'Pass 1 failed' };
  const bothPassed = Boolean(r1.success && r2.success);
  const p1 = r1.success
    ? parseVerifiedResponse(r1.text, { isOpen: isOpenQuestion, isMultiSelect, choices })
    : parseVerifiedResponse(r2.text, { isOpen: isOpenQuestion, isMultiSelect, choices });
  const p2 = r2.success
    ? parseVerifiedResponse(r2.text, { isOpen: isOpenQuestion, isMultiSelect, choices })
    : p1;

  const p1Display = p1.isOpen ? p1.answerText : (p1.letters.join(', ') || p1.canonical || 'none');
  const p2Display = p2.isOpen ? p2.answerText : (p2.letters.join(', ') || p2.canonical || 'none');
  const theyAgree = Boolean(bothPassed && p1.canonical && p2.canonical && p1.canonical === p2.canonical);

  // SPEED: Early exit if Pass 1 & 2 genuinely both ran and agreed
  const earlyExit = !isExpOpen && !isOpenQuestion && theyAgree;
  if (earlyExit) {
    return {
      success: true,
      isOpen: isOpenQuestion,
      isMultiSelect: !!isMultiSelect,
      answerText: p1.answerText || null,
      letters: p1.letters || [],
      letter: p1.letter || null,
      agreement: '2/2',
      verified: true,
      reason: p1.reason || p2.reason || 'Verified by 2 independent AI passes.',
      provider,
      model: r1.model,
      passes: [p1Display, p2Display, 'SKIPPED (consensus)']
    };
  }

  // PASS 3: Adversarial Exam Auditor / Tie-Breaker
  const p3Prompt =
    `You are the Final Exam Auditor.\n` +
    `${SPECIFICITY_RULE}\n` +
    `${questionBlock}\n` +
    `Solver 1 concluded: ${p1Display}${p1.reason ? ` (${p1.reason})` : ''}\n` +
    `Solver 2 concluded: ${p2Display}${p2.reason ? ` (${p2.reason})` : ''}\n\n` +
    (isExpOpen
      ? `Check both answers for factual accuracy, missing points, or misread parts of the question/images. Fix anything missing and write the cleanest, most natural FINAL_ANSWER as one student casually explaining to another.\n${STUDENT_STYLE_RULES}\n`
      : (theyAgree
        ? `Both solvers agree on "${p1Display}". Try to DISPROVE "${p1Display}": check for misread negations ("NOT"/"EXCEPT"), tricky wording, missing checkbox options, or overlooked image details. Confirm it ONLY if it withstands strict scrutiny; otherwise output the corrected answer.\n`
        : `Solver 1 and Solver 2 DISAGREE or one pass was incomplete. Rigorously compare all options against the exact wording and any attached image(s), identify who made an error, and state the single proven correct answer.\n`)) +
    `\nEnd with these EXACT last lines:\n` +
    `${answerFormatSpec}`;

  const r3 = await runVerifiedPassCall({
    provider,
    cleanKey,
    imageParts,
    prompt: p3Prompt,
    models,
    maxTokens: verifiedMaxTok,
    thinkingBudget: 1536,
    temperature: isExpOpen ? 0.35 : 0.0
  });
  const p3 = r3.success
    ? parseVerifiedResponse(r3.text, { isOpen: isOpenQuestion, isMultiSelect, choices })
    : p1;

  const actualPasses = [r1.success ? p1 : null, r2.success ? p2 : null, r3.success ? p3 : null];
  const validPasses = actualPasses.filter(p => p && p.canonical);
  let chosen = (r3.success && p3.canonical) ? p3 : (p1.canonical ? p1 : p2);
  let agreement = '1/1';
  let verified = false;

  if (isExpOpen)
  {
    const totalVotes = validPasses.length || 1;
    agreement = `${totalVotes}/${totalVotes}`;
    verified = totalVotes >= 2;
  }
  else
  {
    const counts = new Map();
    for (const p of validPasses) counts.set(p.canonical, (counts.get(p.canonical) || 0) + 1);
    let bestCount = 0;
    for (const p of [r3.success ? p3 : null, r1.success ? p1 : null, r2.success ? p2 : null])
    {
      if (!p?.canonical) continue;
      const c = counts.get(p.canonical) || 0;
      if (c > bestCount)
      {
        bestCount = c;
        chosen = p;
      }
    }
    const totalVotes = validPasses.length || 1;
    const agreeCount = chosen?.canonical ? (counts.get(chosen.canonical) || 1) : 1;
    agreement = `${agreeCount}/${totalVotes}`;
    verified = agreeCount >= 2;
  }

  return {
    success: Boolean(chosen && chosen.canonical),
    isOpen: isOpenQuestion,
    isMultiSelect: !!isMultiSelect,
    answerText: chosen?.answerText || null,
    letters: chosen?.letters || [],
    letter: chosen?.letter || null,
    agreement,
    verified,
    reason: p3.reason || chosen?.reason || p1.reason || '',
    provider,
    model: r3.model || r1.model,
    passes: [p1Display, p2Display, p3.isOpen ? p3.answerText : p3.letters.join(', ')]
  };
}

function parseCustomQuizResponse(rawText, { isOpen, isMultiSelect, choices })
{
  const normalized = String(rawText || '')
    .replace(/```[a-z]*\s*/gi, '')
    .replace(/```/g, '')
    .trim();

  const confMatch = normalized.match(/^CONFIDENCE\s*:\s*(HIGH|MEDIUM|LOW)\b/im);
  const confidence = confMatch ? confMatch[1].toUpperCase() : 'MEDIUM';

  const strippedForBase = normalized.replace(/^CONFIDENCE\s*:.*$/gim, '').trim();
  const base = parseVerifiedResponse(strippedForBase, { isOpen, isMultiSelect, choices });
  return { ...base, confidence };
}

async function handleCustomQuizSolve({ key, fallbackGeminiKey, question, choices, isOpen, isMultiSelect, context, images, provider = 'gemini', speedMode = 'fast' })
{
  const startedAt = Date.now();
  const cleanGeminiFallback = sanitizeKey(fallbackGeminiKey);
  const validImages = Array.isArray(images) ? images.filter(img => img && (img.data || img.url)) : [];
  const hasImages = validImages.length > 0;
  const typedChoices = Array.isArray(choices) ? choices.map(c => String(c || '').trim()).filter(Boolean) : [];
  const cleanQuestion = String(question || '').trim();

  let activeProvider = provider === 'nvidia' ? 'nvidia' : 'gemini';
  let activeKey = activeProvider === 'nvidia' ? sanitizeNvidiaKey(key) : sanitizeKey(key);
  let visionFallback = false;

  if (hasImages && activeProvider === 'nvidia' && cleanGeminiFallback)
  {
    activeProvider = 'gemini';
    activeKey = cleanGeminiFallback;
    visionFallback = true;
  }

  if (!activeKey)
  {
    return { success: false, error: `No ${activeProvider === 'nvidia' ? 'Nvidia' : 'Gemini'} API key provided` };
  }

  const isNvidia = activeProvider === 'nvidia';
  const imageOnlyMode = hasImages && !cleanQuestion && typedChoices.length === 0;
  const isOpenQuestion = imageOnlyMode || !!isOpen || typedChoices.length === 0;

  const models = isNvidia
    ? []
    : (cachedWorkingModel && !bannedModels.has(cachedWorkingModel)
      ? [cachedWorkingModel, ...FAST_MODELS.filter(m => !bannedModels.has(m) && m !== cachedWorkingModel)]
      : FAST_MODELS.filter(m => !bannedModels.has(m)));
  const imageParts = isNvidia ? [] : await resolveImagesToParts(validImages);
  const contextHeader = buildContextHeader(context, 'Course / Quiz Context:');

  let formattedChoices = '';
  if (!isOpenQuestion)
  {
    formattedChoices = typedChoices.map((raw, i) => {
      const stripped = raw.replace(/^[A-L0-9][).\s:-]+/i, '').trim();
      return `${String.fromCharCode(65 + i)}) ${stripped}`;
    }).join('\n');
  }

  const questionBlock = imageOnlyMode
    ? `${contextHeader}Task: Read the quiz question and any answer choices shown in the attached screenshot(s).\n`
    : (isOpenQuestion
      ? `${contextHeader}Question Type: OPEN / SHORT ANSWER\nQuestion:\n${cleanQuestion || 'Solve the question shown in the attached image(s).'}\n`
      : `${contextHeader}Question Type: ${isMultiSelect ? 'MULTI-SELECT / CHECKBOX (select ALL correct options)' : 'SINGLE-CHOICE'}\nQuestion:\n${cleanQuestion || 'Select the best option shown in the attached image(s).'}\n\nChoices:\n${formattedChoices}\n`);

  const answerSpec = imageOnlyMode
    ? `REASON: <clear 2-3 final factual sentences explaining why the answer is right and why key distractors are wrong - no stream-of-consciousness hesitation (plain hyphens only, no em-dash)>\nFINAL_ANSWER: <exact correct answer option(s) or short answer read from the image strictly matching your REASON>\nCONFIDENCE: <HIGH, MEDIUM, or LOW>`
    : (isOpenQuestion
      ? `REASON: <clear 2-3 final factual sentences - no stream-of-consciousness hesitation (plain hyphens only, no em-dash)>\nFINAL_ANSWER: <exact concise answer strictly matching your REASON>\nCONFIDENCE: <HIGH, MEDIUM, or LOW>`
      : (isMultiSelect
        ? `REASON: <clear 2-3 final factual sentences explaining why those choices are right and why wrong options fail - no stream-of-consciousness hesitation (plain hyphens only, no em-dash)>\nFINAL_ANSWER: <comma-separated uppercase letters of ALL correct choices strictly matching your REASON, e.g. A, C>\nCONFIDENCE: <HIGH, MEDIUM, or LOW>`
        : `REASON: <clear 2-3 final factual sentences explaining why this choice is right and why key distractors fail - no stream-of-consciousness hesitation (plain hyphens only, no em-dash)>\nFINAL_ANSWER: <single uppercase letter ONLY strictly matching your REASON, e.g. B>\nCONFIDENCE: <HIGH, MEDIUM, or LOW>`));

  const maxTokens = isOpenQuestion ? 650 : 450;

  const runSinglePass = async (prompt, temperature = 0.0, passOpts = {}) => {
    const modelList = Array.isArray(passOpts.modelList) && passOpts.modelList.length > 0 ? passOpts.modelList : models;
    const thinkingBudget = typeof passOpts.thinkingBudget === 'number' ? passOpts.thinkingBudget : 512;
    if (isNvidia)
    {
      if (hasImages) return await callNvidiaVisionSolve(activeKey, prompt, validImages, { maxTokens, temperature, timeoutMs: 15000 });
      return await callNvidiaSolve(activeKey, prompt, { maxTokens, temperature, enableThinking: false });
    }
    return await runGeminiPartsCall(
      activeKey,
      [...imageParts, { text: prompt }],
      modelList,
      maxTokens,
      { keepThinking: thinkingBudget > 0, thinkingBudget, temperature, timeoutMs: 15000 }
    );
  };

  if (speedMode === 'verify')
  {
    const pass2Models = models.length > 1 ? [...models.slice(1), models[0]] : models;
    const p1Prompt =
      `You are an authoritative university exam solver. Accuracy comes first.\n` +
      `Carefully read every word, negation ("NOT", "EXCEPT", "FALSE"), and inspect any attached image(s).\n` +
      `${SPECIFICITY_RULE}\n\n` +
      `${questionBlock}\nEnd with these EXACT last lines:\n${answerSpec}`;
    const p2Prompt =
      `You are an independent quiz-intent and distractor reviewer verifying this question from scratch.\n` +
      `Identify the feature's signature primary takeaway vs generic catch-all distractors, account for informal instructor phrasing, and double-check negations and any attached image(s).\n` +
      `${SPECIFICITY_RULE}\n\n` +
      `${questionBlock}\nEnd with these EXACT last lines:\n${answerSpec}`;

    const [r1, r2] = await Promise.all([
      runSinglePass(p1Prompt, 0.0, { modelList: models, thinkingBudget: 1024 }),
      new Promise(r => setTimeout(r, 150)).then(() => runSinglePass(p2Prompt, 0.2, { modelList: pass2Models, thinkingBudget: 512 }))
    ]);
    if (!r1.success && !r2.success)
    {
      return { success: false, error: r1.error || r2.error || 'Verification failed', elapsedMs: Date.now() - startedAt };
    }

    const bothOk = r1.success && r2.success;
    const p1 = r1.success ? parseCustomQuizResponse(r1.text, { isOpen: isOpenQuestion, isMultiSelect, choices: typedChoices }) : null;
    const p2 = r2.success ? parseCustomQuizResponse(r2.text, { isOpen: isOpenQuestion, isMultiSelect, choices: typedChoices }) : null;

    if (!bothOk)
    {
      const okRes = r1.success ? r1 : r2;
      const failRes = r1.success ? r2 : r1;
      const chosen = r1.success ? p1 : p2;
      const disp = chosen?.isOpen ? chosen.answerText : (chosen?.letters?.join(', ') || chosen?.canonical || 'none');
      const skipReason = String(failRes?.error || 'busy').slice(0, 60);
      return {
        success: Boolean(chosen && chosen.canonical),
        isOpen: isOpenQuestion,
        isMultiSelect: !!isMultiSelect,
        answerText: chosen?.answerText || null,
        letters: chosen?.letters || [],
        letter: chosen?.letter || null,
        agreement: '1/1',
        verified: chosen?.confidence !== 'LOW',
        reason: chosen?.reason || 'Answered by 1 pass (second pass was temporarily unavailable).',
        provider: activeProvider,
        visionFallback,
        model: okRes.model,
        elapsedMs: Date.now() - startedAt,
        passes: [`${okRes.model || 'Pass'}: ${disp}`, `Other pass skipped (${skipReason})`]
      };
    }

    const p1Display = p1.isOpen ? p1.answerText : (p1.letters.join(', ') || p1.canonical || 'none');
    const p2Display = p2.isOpen ? p2.answerText : (p2.letters.join(', ') || p2.canonical || 'none');
    const theyAgree = Boolean(p1.canonical && p2.canonical && p1.canonical === p2.canonical);
    const chosen = p1.canonical ? p1 : p2;

    return {
      success: Boolean(chosen && chosen.canonical),
      isOpen: isOpenQuestion,
      isMultiSelect: !!isMultiSelect,
      answerText: chosen?.answerText || null,
      letters: chosen?.letters || [],
      letter: chosen?.letter || null,
      agreement: theyAgree ? '2/2' : '1/2',
      verified: theyAgree,
      reason: p1.reason || p2.reason || (theyAgree ? 'Confirmed by 2 independent passes.' : 'Passes differed; check both suggestions.'),
      provider: activeProvider,
      visionFallback,
      model: r1.model || r2.model,
      elapsedMs: Date.now() - startedAt,
      passes: [`${r1.model || 'P1'}: ${p1Display}`, `${r2.model || 'P2'}: ${p2Display}`]
    };
  }

  // FAST MODE (default): 1 single direct call with focused 512-token reasoning budget
  const fastPrompt =
    `You are a fast, highly accurate exam solver.\n` +
    `Read every word carefully (watch for "NOT", "EXCEPT", "FALSE") and inspect any attached image(s).\n` +
    `${SPECIFICITY_RULE}\n\n` +
    `${questionBlock}\nEnd with these EXACT last lines:\n${answerSpec}`;

  const res = await runSinglePass(fastPrompt, 0.0, { modelList: models, thinkingBudget: 512 });
  if (!res.success)
  {
    return { success: false, error: res.error || 'AI solve failed', elapsedMs: Date.now() - startedAt };
  }

  const parsed = parseCustomQuizResponse(res.text, { isOpen: isOpenQuestion, isMultiSelect, choices: typedChoices });
  const conf = parsed.confidence || 'MEDIUM';
  return {
    success: Boolean(parsed.canonical),
    isOpen: isOpenQuestion,
    isMultiSelect: !!isMultiSelect,
    answerText: parsed.answerText || null,
    letters: parsed.letters || [],
    letter: parsed.letter || null,
    agreement: conf === 'HIGH' ? 'FAST / HIGH' : (conf === 'MEDIUM' ? 'FAST / MED' : 'CHECK'),
    verified: conf !== 'LOW',
    reason: parsed.reason || 'Answered directly in fast single-pass mode.',
    provider: activeProvider,
    visionFallback,
    model: res.model,
    elapsedMs: Date.now() - startedAt,
    passes: [`Fast 1-pass (${conf})`]
  };
}

function parseVerifiedBatchResponse(rawText, questions)
{
  const count = Array.isArray(questions) ? questions.length : 0;
  const results = new Array(count).fill(null);
  const hasReasonLine = new Array(count).fill(false);
  if (!rawText || count === 0) return results;

  const normalized = String(rawText)
    .replace(/```[a-z]*\s*/gi, '')
    .replace(/```/g, '')
    .trim();

  for (const line of normalized.split('\n'))
  {
    const trimmed = line.trim();
    if (!trimmed) continue;

    // Strip leading list markers (*, -, •, >) and markdown bold/underline around the question number prefix
    const cleanedLine = trimmed
      .replace(/^[\s>*•\-]+/, '')
      .replace(/^(?:\*\*|__)+\s*/, '')
      .replace(/^((?:Q|Question|\[)?\s*\d+\s*(?:[\.\:\)\]]|\s+-)?)\s*(?:\*\*|__)+/i, '$1 ')
      .trim();

    const m = cleanedLine.match(/^(?:Q|Question|\[)?\s*(\d+)\s*(?:[\.\:\)\]]|\s+-)\s*(.+)$/i);
    if (!m) continue;
    const qNum = parseInt(m[1], 10);
    if (qNum < 1 || qNum > count) continue;

    let body = m[2].trim();
    let reason = '';
    let hasExplicitPair = false;
    const raMatch = body.match(/^(?:REASON\s*:\s*)?(.+?)\s*\|\s*(?:FINAL[_\s]*)?ANSWER\s*:\s*(.+)$/i);
    if (raMatch)
    {
      reason = raMatch[1].trim();
      body = raMatch[2].trim();
      hasExplicitPair = true;
    }
    else
    {
      const rMatch = body.match(/^(.*?)\s*\|\s*REASON\s*:\s*(.+)$/i);
      if (rMatch)
      {
        body = rMatch[1].trim();
        reason = rMatch[2].trim();
        hasExplicitPair = true;
      }
    }

    // Never overwrite a verified reasoned line with a weaker line,
    // and never overwrite an existing line unless this line has an explicit separator
    if (results[qNum - 1] && (hasReasonLine[qNum - 1] || !hasExplicitPair)) continue;

    body = body.replace(/^\*\*|\*\*$/g, '').trim();

    const q = questions[qNum - 1];
    const parsed = parseVerifiedResponse(
      `${reason ? `REASON: ${reason}\n` : ''}FINAL_ANSWER: ${body}`,
      {
        isOpen: !!q?.isOpen || !q?.choices?.length,
        isMultiSelect: !!q?.isMultiSelect,
        choices: q?.choices || []
      }
    );
    if (!parsed.reason && reason) parsed.reason = reason;
    if (parsed.canonical)
    {
      results[qNum - 1] = parsed;
      if (hasExplicitPair) hasReasonLine[qNum - 1] = true;
    }
    else if (!results[qNum - 1])
    {
      results[qNum - 1] = parsed;
    }
  }

  return results;
}

/* -- 3-PASS BATCH VERIFICATION SOLVER (SOLVES ALL QUIZ QUESTIONS IN 3 API CALLS TOTAL) -- */
async function handleVerifiedBatchSolve({ key, questions, context, provider = 'gemini' })
{
  const isNvidia = provider === 'nvidia';
  const cleanKey = isNvidia ? sanitizeNvidiaKey(key) : sanitizeKey(key);
  if (!cleanKey) return { success: false, error: 'No API key provided' };
  if (!Array.isArray(questions) || questions.length === 0) return { success: true, results: [] };

  const models = isNvidia ? [getCurrentNvidiaModel()] : await getVerifiedCandidateModels(cleanKey);
  const pass2Models = models.length > 1 ? [...models.slice(1), models[0]] : models;
  const contextHeader = buildContextHeader(context, 'Course / Quiz Context:');
  const maxTokens = Math.min(8192, Math.max(4096, questions.length * 600));
  const buildBatchBlock = (q, localIdx) => {
    const isQOpen = !!q.isOpen || !q.choices || !q.choices.length;
    if (isQOpen)
    {
      if (isExplanationOpenQuestion(q))
      {
        return `[Question ${localIdx + 1} (OPEN EXPLANATION - STUDENT STYLE)]\n${q.question || 'Explain the topic'}`;
      }
      return `[Question ${localIdx + 1} (OPEN / SHORT ANSWER)]\n${q.question || 'Answer concisely'}`;
    }
    const choicesText = (q.choices || []).map((c, ci) => {
      const raw = typeof c === 'string' ? c : (c?.text || '');
      const stripped = raw.replace(/^[A-L0-9][).\s:-]+/i, '').trim();
      return `${String.fromCharCode(65 + ci)}) ${stripped}`;
    }).join('\n');
    const qType = q.isMultiSelect ? 'MULTI-SELECT / CHECKBOX (select ALL correct options)' : 'SINGLE-CHOICE';
    return `[Question ${localIdx + 1} (${qType})]\n${q.question || 'Select the best option'}\n${choicesText}`;
  };

  const buildBatchFormatRules = (count, includeExpStyle) =>
    `Output EXACTLY ${count} lines, one per question in this format:\n` +
    `<number>. REASON: <1 clean final factual sentence - finish counting/verifying before writing, zero stream-of-consciousness like "Wait..." or "Let's use X"> | ANSWER: <answer>\n` +
    `Format rules:\n` +
    `- You MUST output ALL ${count} lines (numbered 1 through ${count}) without skipping, truncating, or omitting any question.\n` +
    `- Always write the clean factual REASON first, then write "| ANSWER: <answer>" that strictly matches your REASON.\n` +
    `- SINGLE-CHOICE: <answer> is one uppercase letter (e.g. "1. REASON: Paris is the capital of France. | ANSWER: B").\n` +
    `- MULTI-SELECT: <answer> is comma-separated uppercase letters (e.g. "2. REASON: Both A and C are required. | ANSWER: A, C").\n` +
    `- OPEN / SHORT ANSWER: <answer> is the concise exact text/number matching expected units.\n` +
    (includeExpStyle
      ? `- OPEN EXPLANATION - STUDENT STYLE: write <answer> on that single line in 2-4 casual student-to-student sentences with contractions, zero robotic AI words ("Moreover", "Furthermore", "In conclusion", "Crucial", "Delve"), zero markdown/bullets, and zero em-dashes.\n`
      : '') +
    `- ${SPECIFICITY_RULE}\n` +
    `- ${STUDENT_REASON_HINT}\n` +
    `- Pay strict attention to negations ("NOT", "EXCEPT", "FALSE"). Output ONLY the ${count} lines.\n`;

  const hasExpOpen = questions.some(q => (!!q.isOpen || !q.choices || !q.choices.length) && isExplanationOpenQuestion(q));
  const qBlocks = questions.map((q, idx) => buildBatchBlock(q, idx)).join('\n\n');
  const formatRules = buildBatchFormatRules(questions.length, hasExpOpen);

  // PASS 1 + PASS 2 staggered across rotated models for independent cross-model verification
  const p1Prompt =
    `You are helping solve a quiz accurately. For any OPEN EXPLANATION items, sound like a helpful student talking casually to a friend.\n` +
    `${contextHeader}${formatRules}\nQuestions:\n\n${qBlocks}\n\nVerified List:`;

  const p2Prompt =
    `You are an independent reviewer checking all ${questions.length} questions from scratch by identifying each feature's signature primary takeaway vs generic filler distractors, checking informal quiz-author wording, negations, and exact taxonomy.\n` +
    `${contextHeader}${formatRules}\nQuestions:\n\n${qBlocks}\n\nIndependent Verification List:`;

  const p1Budget = Math.min(4096, Math.max(512, questions.length * 110));
  const p2Budget = Math.min(2048, Math.max(384, questions.length * 64));
  const batchTimeoutMs = Math.min(45000, Math.max(18000, 15000 + questions.length * 600));

  const [r1, r2] = await Promise.all([
    runVerifiedPassCall({ provider, cleanKey, imageParts: [], prompt: p1Prompt, models, maxTokens, thinkingBudget: p1Budget, temperature: hasExpOpen ? 0.2 : 0.0, timeoutMs: batchTimeoutMs }),
    new Promise(r => setTimeout(r, 150)).then(() => runVerifiedPassCall({ provider, cleanKey, imageParts: [], prompt: p2Prompt, models: pass2Models, maxTokens, thinkingBudget: p2Budget, temperature: hasExpOpen ? 0.35 : 0.2, timeoutMs: batchTimeoutMs }))
  ]);
  if (!r1.success && !r2.success) return { success: false, error: r1.error || r2.error || 'Batch verification Pass 1 failed' };
  const p1List = r1.success ? parseVerifiedBatchResponse(r1.text, questions) : [];
  const p2List = r2.success ? parseVerifiedBatchResponse(r2.text, questions) : [];

  // Identify ONLY questions where Pass 1 and Pass 2 disagreed or missed an answer
  const auditIndices = [];
  for (let i = 0; i < questions.length; i++)
  {
    const q = questions[i];
    const a1 = r1.success ? p1List[i] : null;
    const a2 = r2.success ? p2List[i] : null;
    if (!a1?.canonical || !a2?.canonical)
    {
      auditIndices.push(i);
      continue;
    }
    const isQOpen = !!q?.isOpen || !q?.choices?.length;
    if (isQOpen && isExplanationOpenQuestion(q)) continue;
    if (a1.canonical !== a2.canonical) auditIndices.push(i);
  }

  // SPEED: Early exit if Pass 1 & 2 agreed on every question
  if (auditIndices.length === 0)
  {
    const fastResults = questions.map((q, i) => {
      const isQOpen = !!q.isOpen || !q.choices || !q.choices.length;
      const chosen = p1List[i];
      return {
        success: Boolean(chosen && chosen.canonical),
        isOpen: isQOpen,
        isMultiSelect: !!q.isMultiSelect,
        answerText: chosen?.answerText || null,
        letters: chosen?.letters || [],
        letter: chosen?.letter || null,
        agreement: '2/2',
        verified: true,
        reason: chosen?.reason || p2List[i]?.reason || 'Verified by 2 independent passes.'
      };
    });
    return { success: true, results: fastResults, model: r1.model || r2.model };
  }

  // PASS 3: Run Adversarial Exam Auditor ONLY on disagreed / missing questions
  const auditQuestions = auditIndices.map(idx => questions[idx]);
  const auditHasExpOpen = auditQuestions.some(q => (!!q.isOpen || !q.choices || !q.choices.length) && isExplanationOpenQuestion(q));
  const auditQBlocks = auditQuestions.map((q, k) => buildBatchBlock(q, k)).join('\n\n');
  const auditFormatRules = buildBatchFormatRules(auditQuestions.length, auditHasExpOpen);
  const auditSummaryLines = auditIndices.map((origIdx, k) => {
    const a1 = r1.success ? p1List[origIdx] : null;
    const a2 = r2.success ? p2List[origIdx] : null;
    const d1 = a1?.canonical ? (a1.isOpen ? a1.answerText : a1.letters.join(', ')) : 'missing';
    const d2 = a2?.canonical ? (a2.isOpen ? a2.answerText : a2.letters.join(', ')) : 'missing';
    return `Q${k + 1} [DISAGREE/CHECK]: S1="${d1}" | S2="${d2}"`;
  }).join('\n');

  const p3Prompt =
    `You are the Final Exam Auditor. Review ONLY these ${auditQuestions.length} flagged question(s) below.\n` +
    `Rigorously resolve every disagreement or missing answer by proving the exact right option against distractors and informal instructor phrasing.\n` +
    (auditHasExpOpen ? `For OPEN EXPLANATION items, keep the student-to-student casual wording clean.\n` : '') +
    `${contextHeader}${auditFormatRules}\nQuestions:\n\n${auditQBlocks}\n\nPrior Solvers:\n${auditSummaryLines}\n\nFinal Audited List:`;

  const auditMaxTokens = Math.min(4096, Math.max(1024, auditQuestions.length * 280));
  const p3Budget = Math.min(2048, Math.max(512, auditQuestions.length * 160));
  const r3 = await runVerifiedPassCall({
    provider,
    cleanKey,
    imageParts: [],
    prompt: p3Prompt,
    models,
    maxTokens: auditMaxTokens,
    thinkingBudget: p3Budget,
    temperature: auditHasExpOpen ? 0.2 : 0.0,
    timeoutMs: batchTimeoutMs
  });
  const p3SubList = r3.success ? parseVerifiedBatchResponse(r3.text, auditQuestions) : [];
  const p3ByOrigIdx = new Map();
  for (let k = 0; k < auditIndices.length; k++)
  {
    if (p3SubList[k]) p3ByOrigIdx.set(auditIndices[k], p3SubList[k]);
  }

  const results = questions.map((q, i) => {
    const isQOpen = !!q.isOpen || !q.choices || !q.choices.length;
    const isExpQ = isQOpen && isExplanationOpenQuestion(q);
    const p1 = r1.success ? p1List[i] : null;
    const p2 = r2.success ? p2List[i] : null;
    const p3 = p3ByOrigIdx.get(i) || null;
    const validPasses = [p1, p2, p3].filter(p => p && p.canonical);
    if (validPasses.length === 0) return { success: false, error: 'Unparsed response' };

    let chosen = p3?.canonical ? p3 : (p1?.canonical ? p1 : p2);
    let agreement = '1/1';
    let verified = false;

    if (isExpQ)
    {
      const totalVotes = validPasses.length || 1;
      agreement = `${totalVotes}/${totalVotes}`;
      verified = totalVotes >= 2;
    }
    else
    {
      const counts = new Map();
      for (const p of validPasses) counts.set(p.canonical, (counts.get(p.canonical) || 0) + 1);
      let bestCount = 0;
      for (const p of [p3, p1, p2])
      {
        if (!p?.canonical) continue;
        const c = counts.get(p.canonical) || 0;
        if (c > bestCount)
        {
          bestCount = c;
          chosen = p;
        }
      }
      const totalVotes = validPasses.length || 1;
      const agreeCount = chosen?.canonical ? (counts.get(chosen.canonical) || 1) : 1;
      agreement = `${agreeCount}/${totalVotes}`;
      verified = agreeCount >= 2;
    }

    return {
      success: Boolean(chosen && chosen.canonical),
      isOpen: isQOpen,
      isMultiSelect: !!q.isMultiSelect,
      answerText: chosen?.answerText || null,
      letters: chosen?.letters || [],
      letter: chosen?.letter || null,
      agreement,
      verified,
      reason: p3?.reason || chosen?.reason || p1?.reason || ''
    };
  });

  return { success: true, results, model: r3.model || r1.model };
}

/* -- SINGLE QUESTION SOLVER -- */
async function handleGeminiSolve({ key, question, choices, isOpen, isMultiSelect, isLongAnswer, context, images })
{
  const cleanKey = sanitizeKey(key);
  if (!cleanKey) return { success: false, error: 'No API key provided' };

  const isOpenQuestion = isOpen || !choices || choices.length === 0;
  const isExpOpen = isOpenQuestion && isExplanationOpenQuestion({ question, isLongAnswer });
  const imageParts = await resolveImagesToParts(images || []);

  let prompt = '';
  const contextHeader = buildContextHeader(context, 'Quiz Topic / Context:');
  if (isOpenQuestion)
  {
    if (isExpOpen)
    {
      prompt =
        'You are a knowledgeable student helping a friend understand a quiz question.\n' +
        contextHeader +
        'Write a clear, factually accurate answer to the open question below.\n' +
        STUDENT_STYLE_RULES + '\n\n' +
        'Question:\n' + (question || '') + '\n\n' +
        'Answer:';
    }
    else
    {
      prompt =
        'You are an authoritative expert exam and quiz solver. Be technically precise and 100% accurate.\n' +
        contextHeader +
        'Answer this open question directly and concisely.\n' +
        'RULES:\n' +
        '1. Provide ONLY the direct, concise answer (e.g. the specific term, name, number, or short phrase matching the question and subject context).\n' +
        '2. Match the language of the question (e.g. if the question is in English, reply in English; if in Russian, reply in Russian).\n' +
        '3. Do not include any explanations, full sentences, quotes, or conversational filler.\n\n' +
        'Question:\n' + (question || '') + '\n\n' +
        'Answer:';
    }
  }
  else
  {
    // Clean choice texts (strip leading A), B), 1. etc)
    const cleanChoices = (choices || []).map
    (
      (c, i) =>
      {
        const raw = typeof c === 'string' ? c : (c?.text || '');
        const stripped = raw.replace(/^[A-Z0-9][).\s:-]+/i, '').trim();
        return String.fromCharCode(65 + i) + ') ' + stripped;
      }
    );

    const isMulti = isMultiSelect || /(?:select all|choose all|which of the following are|which \d+|choose \d+|select \d+|выберите все|выберите несколько|отметьте все)/i.test(question || '');

    prompt =
      'You are an authoritative expert exam and quiz solver. Be technically precise and 100% accurate.\n' +
      contextHeader +
      'Analyze the question and all choices carefully.\n' +
      'CRITICAL REASONING RULES:\n' +
      '1. Academic & Domain Alignment: Follow standard textbook definitions and authoritative subject-matter rules.\n' +
      '2. Category/Umbrella vs Canonical: When multiple options are valid examples, carefully select either the canonical textbook answer or the overarching umbrella category.\n' +
      '3. For MULTI-SELECT / CHECKBOX questions: If the question has multiple correct answers, return ALL correct uppercase letters separated by commas (e.g. "A, B, C" or "A, C").\n' +
      '4. For single-choice questions: Return ONLY the single uppercase letter of the correct choice (supports options A through H). Absolutely no other words, punctuation, or explanations.\n\n' +
      'Question:\n' + (question || 'Select the best option') + (isMulti ? ' (MULTI-SELECT: Choose ALL correct options)' : '') + '\n\n' +
      'Choices:\n' + cleanChoices.join('\n') + '\n\n' +
      'Answer:';
  }

  const models = await getCandidateModels(cleanKey);
  let lastError = null;

  // SPEED: Reduced tokens, no thinking for flash, temp 0
  const isPureMCQ = !isOpenQuestion && !isExpOpen && imageParts.length === 0;
  const singleMaxTokens = isExpOpen ? 512 : (isOpenQuestion ? 128 : (isPureMCQ ? 16 : 32));
  const singleOpts = { temperature: 0.0, keepThinking: false };
  const promptOrParts = imageParts.length > 0 ? [...imageParts, { text: prompt }] : prompt;
  for (const model of models)
  {
    if (bannedModels.has(model)) continue;
    try
    {
      const resp = await fetchGeminiModelContent(cleanKey, promptOrParts, model, singleMaxTokens, singleOpts);

    if (!resp.ok)
    {
        let msg = `HTTP ${resp.status}`;
        try
        {
          const errData = await resp.json();
          if (errData?.error?.message) msg += ` (${errData.error.message})`;
        }
        catch
        {
          const t = await resp.text();
          if (t) msg += ` (${t.slice(0, 100)})`;
        }

        if (isAuthOrKeyError(resp.status, msg))
        {
          return { success: false, error: msg };
        }

        if (resp.status === 404 || msg.includes('404') || msg.includes('no longer available') || msg.includes('not found'))
        {
          console.warn(`[AQC-47 BG] Model ${model} is dead/404. Banning for session.`);
          bannedModels.add(model);
          if (cachedWorkingModel === model) cachedWorkingModel = null;
          continue;
        }

        if (resp.status === 429)
        {
          if (isTrueDailyQuotaError(msg))
          {
            console.warn(`[AQC-47 BG] Model ${model} daily quota exhausted. Banning for session.`);
            bannedModels.add(model);
            if (cachedWorkingModel === model) cachedWorkingModel = null;
            continue;
          }

          console.warn(`[AQC-47 BG] Rate limited on ${model}, retrying after cooldown...`);
          await new Promise(r => setTimeout(r, parseRetryDelayMs(msg, 1500)));
          const retryResp = await fetchGeminiModelContent(cleanKey, promptOrParts, model, singleMaxTokens, singleOpts);
          if (retryResp.ok)
          {
            const data = await retryResp.json();
            const text = extractResponseText(data);
            if (text)
            {
              cachedWorkingModel = model;
              return { success: true, text, model };
            }
          }
        }

        throw new Error(msg);
      }

      const data = await resp.json();
      const text = extractResponseText(data);
      if (text)
      {
        cachedWorkingModel = model;
        return { success: true, text, model };
      }
    }
    catch (e)
    {
      lastError = e.message;
      if (isTrueDailyQuotaError(e.message))
      {
        bannedModels.add(model);
        if (cachedWorkingModel === model) cachedWorkingModel = null;
      }
      console.warn(`[AQC-47 BG] Model ${model} failed:`, e);
    }
  }

  return { success: false, error: lastError || 'All models failed' };
}

/* -- BATCH SOLVER (FALLBACK) -- */
async function handleBatchSolve({ key, items })
{
  const cleanKey = sanitizeKey(key);
  if (!cleanKey) return { success: false, error: 'No API key provided' };
  if (!items || !items.length) return { success: true, answers: {} };

  const qBlocks = items.map
  (
    (it) =>
    {
      const cleanChoices = (it.choices || []).map
      (
        (c, i) =>
        {
          const raw = typeof c === 'string' ? c : (c?.text || '');
          const stripped = raw.replace(/^[A-Z0-9][).\s:-]+/i, '').trim();
          return String.fromCharCode(65 + i) + ') ' + stripped;
        }
      );
      return `[Q${it.id}] ${it.question || 'Select best option'}\n${cleanChoices.join('\n')}`;
    }
  );

  const prompt =
    'You are an authoritative expert exam solver. Be technically precise, 100% accurate, and fast.\n' +
    'CRITICAL REASONING RULES: Follow standard academic and textbook definitions. When multiple choices are valid examples, select the canonical textbook answer or umbrella concept.\n' +
    'For each question, return ONLY its question tag and single correct uppercase letter on a new line (e.g. "Q1: B" or "[Q1] B"). Absolutely no other text or explanations.\n\n' +
    qBlocks.join('\n\n') +
    '\n\nAnswers:';

  const models = await getCandidateModels(cleanKey);
  let lastError = null;

  for (const model of models)
  {
    if (bannedModels.has(model)) continue;
    try
    {
      const resp = await fetchGeminiModelContent(cleanKey, prompt, model, 256);

      if (!resp.ok)
      {
        let msg = `HTTP ${resp.status}`;
        try
        {
          const errData = await resp.json();
          if (errData?.error?.message) msg += ` (${errData.error.message})`;
        } catch (e) { }

        if (isAuthOrKeyError(resp.status, msg)) return { success: false, error: msg };

        if (resp.status === 429)
        {
          console.warn(`[AQC-47 BG] Rate limited on batch ${model}, retrying in 1s...`);
          await new Promise(r => setTimeout(r, 1000));
          const retryResp = await fetchGeminiModelContent(cleanKey, prompt, model, 256);

          if (retryResp.ok)
          {
            const data = await retryResp.json();
            const rawText = extractResponseText(data);
            if (rawText)
            {
              cachedWorkingModel = model;
              const answers = parseBatchAnswers(rawText, items);
              return { success: true, answers, model };
            }
          }
        }

        throw new Error(msg);
      }

      const data = await resp.json();
      const rawText = extractResponseText(data);
      if (rawText)
      {
        cachedWorkingModel = model;
        const answers = parseBatchAnswers(rawText, items);
        return { success: true, answers, model };
      }
    }
    catch (e)
    {
      lastError = e.message;
      console.warn(`[AQC-47 BG] Batch model ${model} failed:`, e);
    }
  }

  return { success: false, error: lastError || 'Batch solve failed' };
}

function parseBatchAnswers(rawText, items)
{
  const answers = {};
  const lines = rawText.split('\n');
  for (const line of lines)
  {
    const m = line.match(/(?:Q|\[Q)?(\d+)\]?[\s:\.\-]+([A-H])\b/i);
    if (m) answers[parseInt(m[1], 10)] = m[2].toUpperCase();
  }
  if (Object.keys(answers).length === 0)
  {
    const letterMatches = rawText.match(/\b([A-H])\b/g);
    if (letterMatches && letterMatches.length === items.length) items.forEach((it, idx) => { answers[it.id] = letterMatches[idx]; });
  }
  return answers;
}