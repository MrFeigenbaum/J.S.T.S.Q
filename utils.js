// utils.js - J.S.T.S.Q Shared Utilities
// Loaded in content.js, popup.js, background.js via manifest or import

(function () {
  'use strict';

  /* ======== DEBOUNCE ======== */
  function debounce(fn, ms = 300) {
    let timer = null;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), ms);
    };
  }

  function throttle(fn, ms = 100) {
    let last = 0;
    return function (...args) {
      const now = Date.now();
      if (now - last >= ms) {
        last = now;
        return fn.apply(this, args);
      }
    };
  }

  /* ======== RETRY WITH BACKOFF ======== */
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

  /* ======== STRUCTURED LOGGING ======== */
  const LOG_LEVELS = { DEBUG: 0, INFO: 1, WARN: 2, ERROR: 3 };
  let currentLogLevel = LOG_LEVELS.INFO;
  let logPrefix = '[JSTSQ]';

  function createLogger(context = '') {
    const prefix = context ? `${logPrefix} ${context}` : logPrefix;
    return {
      debug: (...args) => { if (currentLogLevel <= LOG_LEVELS.DEBUG) console.debug(prefix, ...args); },
      info: (...args) => { if (currentLogLevel <= LOG_LEVELS.INFO) console.info(prefix, ...args); },
      warn: (...args) => { if (currentLogLevel <= LOG_LEVELS.WARN) console.warn(prefix, ...args); },
      error: (...args) => { if (currentLogLevel <= LOG_LEVELS.ERROR) console.error(prefix, ...args); },
      setLevel: (level) => { if (typeof level === 'string' && LOG_LEVELS[level.toUpperCase()] !== undefined) currentLogLevel = LOG_LEVELS[level.toUpperCase()]; else if (typeof level === 'number') currentLogLevel = level; },
      setPrefix: (prefix) => { logPrefix = prefix; }
    };
  }

  const logger = createLogger();

  /* ======== PLATFORM DETECTION REGISTRY ======== */
  const platformRegistry = new Map();

  function registerPlatform(name, config) {
    if (!name || typeof name !== 'string') throw new Error('Platform name required');
    if (platformRegistry.has(name)) {
      logger.warn(`Platform "${name}" already registered, overwriting`);
    }
    platformRegistry.set(name, {
      hostnamePatterns: config.hostnamePatterns || [],
      domSelectors: config.domSelectors || [],
      detectorFn: config.detectorFn || null,
      extractorFn: config.extractorFn || null,
      priority: config.priority || 0
    });
    // Sort by priority (higher first)
    const sorted = Array.from(platformRegistry.entries()).sort((a, b) => b[1].priority - a[1].priority);
    platformRegistry.clear();
    sorted.forEach(([k, v]) => platformRegistry.set(k, v));
  }

  function detectPlatform() {
    const hostname = location.hostname.toLowerCase();
    for (const [name, config] of platformRegistry) {
      if (config.hostnamePatterns?.some(p => hostname.includes(p))) return name;
      if (config.domSelectors?.some(s => document.querySelector(s))) return name;
    }
    return 'generic';
  }

  function getPlatformConfig(name) {
    return platformRegistry.get(name) || null;
  }

  function getAllPlatforms() {
    return Array.from(platformRegistry.keys());
  }

  /* ======== CONFIDENCE SCORING ======== */
  function scoreAnswer(result) {
    if (!result) return 0;
    let score = 0;
    if (result.verified === true) score += 40;
    else if (result.verified === false) score -= 20;

    const agreement = result.agreement || '';
    if (agreement.includes('3/3') || agreement.includes('2/2')) score += 30;
    else if (agreement.includes('2/3')) score += 15;
    else if (agreement.includes('1/3') || agreement.includes('1/2')) score += 5;

    const model = result.model || '';
    if (model.includes('2.5-pro')) score += 15;
    else if (model.includes('2.5-flash') || model.includes('2.0-flash')) score += 10;
    else if (model.includes('1.5-flash')) score += 5;

    if (result.passes?.length >= 3) score += 10;
    else if (result.passes?.length === 2) score += 5;

    if (result.isOpenQuestion) score -= 10;
    if (result.isMultiSelect) score -= 5;

    return Math.min(100, Math.max(0, score));
  }

  function shouldAutoSelect(result, threshold = 80) {
    return scoreAnswer(result) >= threshold;
  }

  /* ======== SETTINGS MIGRATION ======== */
  const SETTINGS_VERSION = 2;
  const SETTINGS_MIGRATIONS = {
    1: (data) => ({ ...data, mc_afk_mode: data.mc_afk_mode ?? true }),
    2: (data) => ({
      ...data,
      jstsq_autoSelect: data.mc_autosel ?? true,
      jstsq_autoHighlight: data.mc_autohl ?? true,
      jstsq_autoSubmit: data.mc_autosub ?? false,
      jstsq_afkMode: data.mc_afk_mode ?? true,
      jstsq_playerName: data.mc_player_name || '',
      jstsq_delayMin: data.mc_delay_min ?? 50,
      jstsq_delayMax: data.mc_delay_max ?? 50
    })
  };

  async function migrateSettings(storage = chrome.storage.local) {
    return new Promise((resolve) => {
      storage.get(null, (data) => {
        let version = data.jstsq_version || 0;
        let migrated = { ...data };
        while (version < SETTINGS_VERSION) {
          version++;
          const migration = SETTINGS_MIGRATIONS[version];
          if (migration) {
            migrated = migration(migrated);
            logger.info(`Settings migrated to v${version}`);
          }
        }
        migrated.jstsq_version = SETTINGS_VERSION;
        storage.set(migrated, () => resolve(migrated));
      });
    });
  }

  /* ======== ELEMENT VISIBILITY WATCHER ======== */
  function watchElements(selector, callback, options = {}) {
    const { root = document, once = false, threshold = 0.1 } = options;
    const observed = new WeakSet();
    let cleanupFn = null;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const el = entry.target;
          if (!observed.has(el) || !once) {
            observed.add(el);
            callback(el, entry);
            if (once) observer.unobserve(el);
          }
        }
      }
    }, { root, threshold });

    // Observe existing elements
    root.querySelectorAll(selector).forEach(el => {
      if (!observed.has(el)) observer.observe(el);
    });

    // Watch for future elements
    const mutationObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node.nodeType !== 1) continue;
          if (node.matches?.(selector)) {
            if (!observed.has(node)) observer.observe(node);
          }
          node.querySelectorAll?.(selector).forEach(el => {
            if (!observed.has(el)) observer.observe(el);
          });
        }
      }
    });
    mutationObserver.observe(root, { childList: true, subtree: true });

    cleanupFn = () => {
      observer.disconnect();
      mutationObserver.disconnect();
      cleanupFn = null;
    };

    return { cleanup: () => cleanupFn?.(), observer, mutationObserver };
  }

  /* ======== SESSION EXPORT/IMPORT ======== */
  function exportSession(slides, metadata = {}) {
    const data = {
      version: SETTINGS_VERSION,
      timestamp: Date.now(),
      url: location.href,
      title: document.title,
      slides: slides.map(s => ({
        question: s.question,
        choices: s.choices?.map(c => c.text || c) || [],
        correctIndices: s.correctIndices || (s.correctIndex != null ? [s.correctIndex] : []),
        answerText: s.answerText || null,
        platform: s.platform || detectPlatform(),
        verified: s.verified || false,
        verificationReason: s.verificationReason || '',
        agreement: s.agreement || '',
        model: s.model || ''
      })),
      ...metadata
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jstsq-session-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    return data;
  }

  async function importSession(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (!data.slides || !Array.isArray(data.slides)) {
            throw new Error('Invalid session file format');
          }
          resolve(data);
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    });
  }

  /* ======== EXPORT ======== */
  // Attach to window for content script access
  window.JSTSQ_Utils = {
    debounce,
    throttle,
    withRetry,
    logger: createLogger,
    setLogLevel: (level) => { if (typeof level === 'string' && LOG_LEVELS[level.toUpperCase()] !== undefined) currentLogLevel = LOG_LEVELS[level.toUpperCase()]; else if (typeof level === 'number') currentLogLevel = level; },
    setLogPrefix: (prefix) => { logPrefix = prefix; },
    registerPlatform,
    detectPlatform,
    getPlatformConfig,
    getAllPlatforms,
    scoreAnswer,
    shouldAutoSelect,
    migrateSettings,
    watchElements,
    exportSession,
    importSession,
    SETTINGS_VERSION,
    LOG_LEVELS
  };

  // Also support module-style access
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = window.JSTSQ_Utils;
  }
})();