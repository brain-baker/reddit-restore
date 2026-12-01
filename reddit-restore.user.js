// ==UserScript==
// @name         Reddit Restore
// @namespace    reddit-restore
// @version      2.1
// @description  Restores deleted Reddit posts, comments, usernames, avatars and media from public archives. Tree-accurate, duplicate-free, minimal UI.
// @author       brainbaker
// @license      MIT
// @homepageURL  https://github.com/brain-baker/reddit-restore
// @supportURL   https://github.com/brain-baker/reddit-restore/issues
// @icon        data:image/png;base64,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
// @match        https://www.reddit.com/r/*/comments/*
// @match        https://old.reddit.com/r/*/comments/*
// @match        https://new.reddit.com/r/*/comments/*
// @match        https://sh.reddit.com/r/*/comments/*
// @match        https://www.reddit.com/comments/*
// @match        https://old.reddit.com/comments/*
// @match        https://new.reddit.com/comments/*
// @match        https://sh.reddit.com/comments/*
// @connect      arctic-shift.photon-reddit.com
// @connect      api.pullpush.io
// @connect      api.redgifs.com
// @connect      www.reddit.com
// @connect      old.reddit.com
// @connect      new.reddit.com
// @connect      sh.reddit.com
// @grant        GM_xmlhttpRequest
// @grant        GM.xmlHttpRequest
// @run-at       document-end
// @noframes
// ==/UserScript==
(function RedditRestoreV3() {
  'use strict';

  if (window.__REDDIT_RESTORE_BOOTED__) return;
  window.__REDDIT_RESTORE_BOOTED__ = true;

  const VERSION = '2.1';

  /* ────────────────────────────── device ────────────────────────────── */

  const DEVICE = (() => {
    const cores = navigator.hardwareConcurrency || 4;
    const mem = navigator.deviceMemory || 4;
    const conn = navigator.connection || {};
    const saveData = !!conn.saveData;
    const mobile = (window.matchMedia && matchMedia('(max-width: 820px)').matches) ||
      /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent || '');
    const lite = saveData || cores <= 2 || mem <= 2 || (mobile && (cores <= 4 || mem <= 4));
    return { cores, mem, saveData, mobile, lite };
  })();

  const CFG = {
    arctic: 'https://arctic-shift.photon-reddit.com',
    pullpush: 'https://api.pullpush.io',
    redgifs: 'https://api.redgifs.com',

    batchSize: 100,
    idsBatch: 100,
    treeLimit: DEVICE.lite ? 1500 : (DEVICE.mobile ? 4000 : 9999),
    liveLimit: 500,
    maxInject: DEVICE.lite ? 80 : 400,
    waveCap: DEVICE.lite ? 320 : 1600,
    mediaLimit: DEVICE.lite ? 4 : 10,

    cacheTTL: 6 * 60 * 60 * 1000,
    liveTTL: 5 * 60 * 1000,
    archiveTTL: 30 * 60 * 1000,
    probeTTL: 10 * 60 * 1000,
    verifyRetry: 2 * 60 * 1000,
    orphanRetry: 5 * 60 * 1000,
    scanRetry: 90 * 1000,

    debounce: DEVICE.lite ? 800 : 420,
    requestTimeout: 25000,
    treeTimeout: 45000,
    retries: 2,
    concurrency: DEVICE.lite ? 2 : 4,
    // Reddit itself stops inline nesting with "continue this thread" around
    // depth 9-10. Archived chains can be deeper; past this depth comments are
    // attached flat so 32 px per level can never squeeze content to 0 px.
    maxNestDepth: 12,
    idleBudgetMs: DEVICE.lite ? 6 : 10,

    scanMinHidden: 1,
    indent: 16
  };

  // Bump this when the slim comment record gains a field that must be present
  // for the current UI (3.4 adds the archived profile image).  Old cache
  // records are ignored and replaced in place; they are never deleted here.
  const ARCHIVE_SCHEMA = 2;

  /* ─────────────────────────────── text ─────────────────────────────── */
  /* Every user-visible string lives here. Keep them short. */

  const TXT = {
    post: 'restored post',
    media: 'restored media',
    restored: 'restored',
    score: 'archived score',
    unknown: '[deleted]',
    unavailable: 'media unavailable',
    redgifs: 'redgifs',
    open: 'open',
    links: 'links',
    video: 'video',
    image: 'image',
    embed: 'embed',
    link: 'link',
    idle: 'idle',
    checking: '…',
    none: 'nothing found',
    partial: 'partial',
    original: 'original',
    starting: '…',
    error: 'error',
    offline: 'offline',
    hint: (n) => n + ' ' + TXT.restored + ' · click: ' + TXT.original + ' · shift: rescan'
  };

  /* ───────────────────────────── patterns ───────────────────────────── */

  const REMOVED_RE = /^(?:\[(?:deleted|removed)\]|\[(?:deleted|removed) by (?:the )?(?:user|moderator|reddit|op)\]|comment (?:deleted|removed)(?: by (?:the )?(?:user|moderator|reddit|op))?|this comment (?:has been|was) (?:removed|deleted)[^.]*|it'?s? (?:removed|deleted)|removed by (?:a )?moderator|deleted by user|sorry, this post (?:was|has been) (?:removed|deleted)[^.]*|this post (?:has been|was) (?:removed|deleted)[^.]*|this post is awaiting moderator approval|content no longer available|that comment is missing)\.?$/i;
  const IMAGE_RE = /\.(?:png|jpe?g|gif|webp|avif)(?:[?#].*)?$/i;
  const VIDEO_RE = /\.(?:mp4|webm|mov)(?:[?#].*)?$/i;
  const USER_HREF_RE = /\/u(?:ser)?\/\[deleted\]\/?/i;

  /* ─────────────────────────────── state ─────────────────────────────── */

  function emptyStats() {
    return { postText: 0, postMedia: 0, authors: 0, commentAuthors: 0, commentBodies: 0, injected: 0, failures: [] };
  }

  const S = {
    postId: null,
    view: 'restored',
    running: false,
    dirty: false,
    passes: 0,
    started: false,
    gen: 0,

    index: new Map(),          // commentId -> live element
    injected: new Map(),       // commentId -> ghost element
    injectedParents: new Map(),// ghost element -> parent element (or null)
    lineParents: new Map(),    // ghost/live parent -> direct replies container
    lineWasHidden: new Set(),  // native parents whose own line we unhid
    stripEnds: new Map(),      // replies container -> measured strip/line end
    stripQueue: new Set(),     // containers waiting for a batched measurement
    stripFlush: 0,             // pending flush timer
    stripIO: null,             // IntersectionObserver for offscreen remeasure
    stripPulse: 0,             // 1s scroll-offset poll for suspended renderers
    stripScrollY: -1,          // last swept scroll offset
    stripScrollH: 0,           // last swept viewport height
    dedupeAt: 0,               // last full duplicate sweep
    doneBodies: new Set(),
    bodyOwner: new Map(),
    doneAuthors: new Set(),
    gaveUp: new Set(),
    injectAttempted: new Set(),
    verifyPending: new Map(),
    pendingParent: new Map(),
    attempts: new Map(),
    moreLoading: new Map(),    // reply container -> { exp, until } while a row expands

    archive: null,
    archivePromise: null,
    post: null,
    live: null,

    stats: emptyStats(),
    net: { calls: 0, fails: 0, bytes: 0, byHost: {} },

    splices: { authors: [], titles: [] },
    observer: null,
    collapseObserver: null,
    timer: null,
    deepTimer: null,
    navHooked: false,
    navTimers: [],
    postDetached: false,
    awaitingPostId: null,
    awaitTries: 0,
    pendingForce: false,
    galleryBound: false,
    collapseBound: false,

    sanitizeCache: new Map(),
    bodyCache: new Map(),
    stateCache: new WeakMap(),
    probeCache: new Map(),

    styleReady: false,
    indexFullAt: 0,
    doneCheckedAt: 0,
    threadScanned: false,
    deepScheduled: false,
    deepAttempted: false,
    scanNext: 0,
    scanRetries: 0,
    scanTimer: null,
    lastError: null,
    lastFailureAt: 0,
    injectDebug: null,
    fallbacks: 0,
    declared: 0,
    injectedWaves: 0,
    hadInjections: false
  };

  /* ─────────────────────────────── utils ─────────────────────────────── */

  function log() {
    if (window.__RR_DEBUG__) console.debug('[RedditRestore]', ...arguments);
  }

  function warn() {
    try { console.warn('[RedditRestore]', ...arguments); } catch (_e) { }
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  function normId(id) {
    return String(id || '').replace(/^t[0-9]_/, '').trim().toLowerCase();
  }

  function normWS(t) {
    return String(t == null ? '' : t).replace(/\s+/g, ' ').trim();
  }

  function textOf(el) {
    return el ? normWS(el.textContent) : '';
  }

  function stripTags(html) {
    return String(html || '').replace(/<[^>]*>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
  }

  function isEl(n) {
    return !!n && n.nodeType === 1;
  }

  function isPlaceholderText(text) {
    const t = normWS(text).replace(/[\u2022\u00b7\s]+$/g, '');
    if (!t || t.length > 220) return false;
    return REMOVED_RE.test(t);
  }

  function isDeletedAuthor(text) {
    return /^\s*(?:u\/)?\[?(?:deleted|removed)\]?\s*$/i.test(String(text || ''));
  }

  function currentPostId() {
    const m = location.pathname.match(/\/comments\/([a-z0-9]+)(?:\/|$)/i);
    return m ? m[1].toLowerCase() : null;
  }

  let oldDocCache = null;

  function isOldRedditDoc() {
    if (oldDocCache !== null) return oldDocCache;
    if (location.hostname === 'old.reddit.com') {
      oldDocCache = true;
      return true;
    }
    const hit = !!document.querySelector('.commentarea .nestedlisting, #siteTable .thing.link, body.listing-page.comments-page');
    if (hit) oldDocCache = true;
    // Only memoize a negative once the document has parsed: an early miss is
    // not conclusive (the comment area may still be streaming in).
    else if (document.readyState !== 'loading') oldDocCache = false;
    return hit;
  }

  function idle(fn, timeout) {
    if (typeof requestIdleCallback === 'function') return requestIdleCallback(fn, { timeout: timeout || 1200 });
    return setTimeout(fn, 16);
  }

  function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  function soon(fn, delay) {
    return setTimeout(() => {
      try { fn(); } catch (e) { log('soon failed', e); }
    }, delay == null ? 40 : delay);
  }

  function hostOf(url) {
    try { return new URL(url, location.href).host; } catch (_e) { return '?'; }
  }

  function escapeRe(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /* ────────────────────────── transport health ────────────────────────── */

  const Health = {
    map: new Map(),
    usable(host) {
      const h = this.map.get(host);
      return !h || !h.until || h.until <= Date.now();
    },
    good(host) {
      this.map.delete(host);
    },
    fail(host) {
      const h = this.map.get(host) || { fails: 0, until: 0 };
      h.fails++;
      if (h.fails >= 2) {
        h.until = Date.now() + Math.min(180000, 12000 * Math.pow(2, Math.min(4, h.fails - 2)));
      }
      this.map.set(host, h);
    }
  };

  /* ───────────────────────────── transport ───────────────────────────── */

  const Net = {
    cache: new Map(),
    failCache: new Map(),
    inflight: new Map(),
    active: 0,
    waiters: [],

    async acquire() {
      if (this.active < CFG.concurrency) { this.active++; return; }
      await new Promise((r) => this.waiters.push(r));
      this.active++;
    },

    release() {
      this.active = Math.max(0, this.active - 1);
      const w = this.waiters.shift();
      if (w) w();
    },

    raw(opts) {
      return new Promise((resolve, reject) => {
        const gm = (typeof GM !== 'undefined' && GM && (GM.xmlHttpRequest || GM_xmlhttpRequest)) ||
          (typeof GM_xmlhttpRequest !== 'undefined' ? GM_xmlhttpRequest : null);
        const timeout = opts.timeout || CFG.requestTimeout;
        let settled = false;
        let handle = null;
        const finish = (err, res) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          if (err) reject(err); else resolve(res);
        };
        const timer = setTimeout(() => {
          try { if (handle && typeof handle.abort === 'function') handle.abort(); } catch (_e) { }
          finish(new Error('timeout'));
        }, timeout);

        try {
          if (gm) {
            const onload = (r) => finish(null, {
              status: r && r.status || 0,
              text: r && typeof r.responseText === 'string' ? r.responseText : ''
            });
            try {
              handle = gm({
                method: opts.method || 'GET',
                url: opts.url,
                headers: opts.headers || {},
                timeout,
                onload,
                onerror: () => finish(new Error('network error')),
                ontimeout: () => finish(new Error('timeout')),
                onabort: () => finish(new Error('abort'))
              });
            } catch (e) {
              finish(e);
            }
            if (handle && typeof handle.then === 'function') {
              handle.then((r) => onload(r), (e) => finish(e || new Error('network error')));
            }
          } else if (typeof fetch === 'function') {
            const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
            handle = { abort: () => { try { ctrl && ctrl.abort(); } catch (_e) { } } };
            fetch(opts.url, {
              method: opts.method || 'GET',
              headers: opts.headers || {},
              credentials: 'omit',
              signal: ctrl ? ctrl.signal : undefined
            }).then(async (r) => {
              const text = await r.text();
              finish(null, { status: r.status, text });
            }).catch((e) => finish(e || new Error('fetch failed')));
          } else {
            finish(new Error('no transport'));
          }
        } catch (e) {
          finish(e);
        }
      });
    },

    async request(url, opts = {}) {
      if (navigator.onLine === false) throw new Error('offline');
      const host = hostOf(url);
      if (!opts.force && !Health.usable(host)) throw new Error('host cooling down: ' + host);

      const retries = opts.retries == null ? CFG.retries : opts.retries;
      let lastErr = null;

      for (let attempt = 0; attempt <= retries; attempt++) {
        if (attempt > 0) await sleep(450 * Math.pow(2, attempt - 1) + Math.random() * 250);
        if (navigator.onLine === false) throw new Error('offline');

        let res = null;
        await this.acquire();
        try {
          S.net.calls++;
          S.net.byHost[host] = (S.net.byHost[host] || 0) + 1;
          res = await this.raw({
            url,
            method: opts.method || 'GET',
            headers: Object.assign({ Accept: 'application/json' }, opts.headers || {}),
            timeout: opts.timeout || CFG.requestTimeout
          });
          S.net.bytes += (res.text || '').length;
        } catch (e) {
          lastErr = e;
          S.net.fails++;
        } finally {
          this.release();
        }

        if (res && res.status >= 200 && res.status < 300) {
          Health.good(host);
          return res.text;
        }

        if (res && res.status === 429) {
          Health.fail(host);
          lastErr = new Error('HTTP 429');
          continue;
        }
        if (res && res.status >= 500) {
          Health.fail(host);
          lastErr = new Error('HTTP ' + res.status);
          continue;
        }
        if (res && (res.status === 408 || res.status === 422 || res.status === 425)) {
          // transient upstream hiccups (arctic-shift occasionally 422s under load)
          lastErr = new Error('HTTP ' + res.status);
          continue;
        }
        if (res) {
          lastErr = new Error('HTTP ' + res.status);
          throw lastErr;
        }
      }

      if (!Health.usable(host)) Health.fail(host);
      throw lastErr || new Error('request failed');
    },

    clear() {
      this.cache.clear();
      this.failCache.clear();
    },

    async json(url, opts = {}) {
      const ttl = opts.ttl == null ? 10 * 60 * 1000 : opts.ttl;
      const now = Date.now();
      const cached = this.cache.get(url);
      if (cached && now - cached.t < ttl) return cached.data;

      const failed = this.failCache.get(url);
      if (failed && now - failed.t < (opts.failTTL == null ? 45000 : opts.failTTL)) throw new Error(failed.error);

      if (this.inflight.has(url)) return this.inflight.get(url);

      const p = (async () => {
        const text = await this.request(url, opts);
        let data;
        try { data = JSON.parse(text); }
        catch (_e) { throw new Error('invalid JSON'); }

        if (data && typeof data === 'object' && !Array.isArray(data)) {
          if (data.error) throw new Error(String(data.error));
          if ('data' in data && data.data == null) throw new Error('empty archive response');
          if (data.success === false) throw new Error(String(data.message || 'request failed'));
        }
        if (!data) throw new Error('empty response');

        this.cache.set(url, { t: Date.now(), data });
        if (this.cache.size > 160) this.cache.delete(this.cache.keys().next().value);
        return data;
      })();

      this.inflight.set(url, p);
      try {
        return await p;
      } catch (e) {
        this.failCache.set(url, { t: Date.now(), error: String(e && e.message || e) });
        if (this.failCache.size > 100) this.failCache.delete(this.failCache.keys().next().value);
        throw e;
      } finally {
        this.inflight.delete(url);
      }
    }
  };

  /* ─────────────────────────────── store ─────────────────────────────── */

  const Store = {
    prefix: 'rr3:',
    mem: new Map(),

    read(kind, id) {
      const key = this.prefix + kind + ':' + id;
      if (this.mem.has(key)) {
        const item = this.mem.get(key);
        if (Date.now() - item.t < CFG.cacheTTL) return item.v;
        this.mem.delete(key);
      }
      try {
        const raw = localStorage.getItem(key);
        if (!raw) return null;
        const item = JSON.parse(raw);
        if (!item || Date.now() - item.t > CFG.cacheTTL) { localStorage.removeItem(key); return null; }
        this.mem.set(key, item);
        return item.v;
      } catch (_e) {
        return null;
      }
    },

    write(kind, id, value) {
      const key = this.prefix + kind + ':' + id;
      const item = { t: Date.now(), v: value };
      this.mem.set(key, item);
      let raw;
      try { raw = JSON.stringify(item); } catch (_e) { return; }
      if (raw.length > 1800000) return;
      try {
        localStorage.setItem(key, raw);
      } catch (_e) {
        try { this.cleanup(8); localStorage.setItem(key, raw); } catch (_e2) { }
      }
    },

    remove(kind, id) {
      const key = this.prefix + kind + ':' + id;
      this.mem.delete(key);
      try { localStorage.removeItem(key); } catch (_e) { }
    },

    cleanup(keep) {
      try {
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.indexOf(this.prefix) === 0) keys.push(k);
        }
        keys.slice(0, Math.max(0, keys.length - (keep || 12))).forEach((k) => localStorage.removeItem(k));
      } catch (_e) { }
    }
  };

  /* ─────────────────────────────── style ─────────────────────────────── */

  function ensureStyle() {
    const prev = document.getElementById('rr3-style');
    if (prev) {
      // Same version: keep it.  An older injected sheet (for example after a
      // userscript hot-update, or a saved DOM snapshot) must be replaced or
      // its old rules keep winning over the new ones.
      if (prev.getAttribute('data-ru-v') === VERSION) { S.styleReady = true; return; }
      prev.remove();
    }
    const st = document.createElement('style');
    st.id = 'rr3-style';
    st.setAttribute('data-ru-v', VERSION);
    st.textContent = `
#ru-enhanced-status{position:fixed!important;right:12px!important;bottom:calc(12px + env(safe-area-inset-bottom,0px))!important;z-index:2147483646!important;min-width:34px!important;height:34px!important;padding:0 9px!important;border-radius:17px!important;border:1px solid rgba(128,128,128,.45)!important;background:#fff!important;color:#1a1a1b!important;font:700 15px/32px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif!important;box-shadow:0 2px 8px rgba(0,0,0,.18)!important;cursor:pointer!important;text-align:center!important;appearance:none!important;-webkit-appearance:none!important;box-sizing:border-box!important;opacity:.94}
#ru-enhanced-status:hover{opacity:1}
@media (prefers-color-scheme:dark){#ru-enhanced-status{background:#1a1a1b!important;color:#d7dadc!important;border-color:rgba(255,255,255,.22)!important;box-shadow:0 2px 8px rgba(0,0,0,.5)!important}}
html.ru-orig [data-ru-restored]{display:none!important}
html:not(.ru-orig) [data-ru-placeholder]{display:none!important}
.ru-restored-block{display:block!important;clear:both!important;max-width:100%!important;min-width:0!important;border-inline-start:3px solid #ff453a!important;margin:8px 0!important;padding:4px 8px 4px 10px!important;background:rgba(255,69,58,.08);border-radius:0 8px 8px 0;box-sizing:border-box;white-space:normal!important;word-break:break-word!important;overflow-wrap:break-word!important;line-height:1.45!important;font-size:14px!important;content-visibility:auto;contain-intrinsic-size:auto 120px}
.ru-restored-block .ru-meta{font-size:11px!important;line-height:1.5;opacity:.6;margin-bottom:3px;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.ru-restored-block p{margin:.4em 0!important;white-space:normal!important;word-break:break-word!important;overflow-wrap:break-word!important}
.ru-restored-block a{word-break:break-word;overflow-wrap:anywhere}
.ru-restored-block pre{max-width:100%!important;overflow-x:auto!important;white-space:pre!important;background:rgba(128,128,128,.14);padding:6px;border-radius:4px}
.ru-restored-block blockquote{margin:.4em 0!important;padding-left:8px;border-left:3px solid rgba(140,140,140,.4)}
.ru-restored-block table{display:block!important;width:100%!important;overflow-x:auto!important;border-collapse:collapse}
.ru-restored-block img,.ru-restored-block video{max-width:min(360px,100%)!important;max-height:300px!important;height:auto!important;object-fit:contain!important;border-radius:8px;display:block!important;margin:6px 0!important}
.ru-restored-block .ru-media-grid{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))!important;gap:10px!important;margin:8px 0!important}
.ru-restored-block figure{margin:0!important;padding:0!important;max-width:100%!important}
.ru-restored-block figcaption{font-size:10px;opacity:.6;margin-top:2px}
.ru-media-status{font-size:12px;opacity:.75;padding:4px 0}
.ru-redgifs-link{font-size:12px}
.ru-comment-media{margin-top:6px!important}
.ru-author-link{color:#24a0ed!important;text-decoration:none!important;font-weight:600}
.ru-author-link:hover{text-decoration:underline!important}
.ru-inj{--ru-line:var(--color-tone-4,#d3d6da);display:block!important;position:relative!important;margin:6px 0!important;padding:0!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;contain:layout style}
@media (prefers-color-scheme:dark){.ru-inj{--ru-line:var(--color-tone-4,#3a3a3c)}}
.ru-inj.ru-cv{content-visibility:auto;contain-intrinsic-size:auto 160px}
.ru-inj-head{display:flex!important;align-items:center;flex-wrap:wrap;gap:6px;min-height:36px!important;font-size:12px;line-height:1.5;margin-bottom:3px;padding-inline-start:8px!important;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif!important;cursor:pointer!important}
.ru-inj-avatar{position:absolute!important;top:4px!important;inset-inline-start:0!important;z-index:1!important;width:var(--ru-col,24px)!important;height:var(--ru-col,24px)!important;border-radius:50%!important;background-color:rgba(128,128,128,.18)!important;background-image:url("data:image/png;base64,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")!important;background-size:cover!important;background-position:center!important;background-repeat:no-repeat!important;display:block!important;pointer-events:none!important}
.ru-inj-toggle{order:9!important;margin-inline-start:auto!important;background:none!important;border:none!important;color:inherit!important;opacity:.45;cursor:pointer!important;font-weight:700!important;padding:0 3px!important;font-size:12px!important;line-height:1!important}
.ru-inj-toggle:hover{opacity:1}
.ru-inj-head:hover{background:rgba(128,128,128,.06);border-radius:6px}
.ru-inj-toggle:focus-visible,.ru-author-link:focus-visible,.ru-inj-id:focus-visible{outline:2px solid #24a0ed;outline-offset:2px;border-radius:3px}
.ru-inj-line:hover{filter:brightness(1.35)}
.ru-inj-id{opacity:.45;font-size:11px!important;text-decoration:none}
.ru-inj-score{opacity:.7;font-variant-numeric:tabular-nums}
.ru-inj-badge{color:#e07a3f;font-size:12px;line-height:1;opacity:.9}
.ru-inj-body{max-width:100%!important;overflow-wrap:break-word!important;box-sizing:border-box!important;border-inline-start:3px solid #ff453a!important;background:rgba(255,69,58,.07)!important;border-radius:0 8px 8px 0!important;padding:4px 8px 4px 10px!important;margin-top:2px!important}
.ru-inj .md{font-size:14px!important;line-height:20px!important;white-space:normal!important}
.ru-inj .md p{margin:.35em 0!important}
.ru-inj .md a{overflow-wrap:anywhere}
.ru-inj .md img,.ru-inj .md video{max-width:min(360px,100%)!important;max-height:300px!important;height:auto!important;object-fit:contain!important;border-radius:8px;display:block!important;margin:6px 0!important}
.ru-inj.ru-hidden-by-parent{display:none!important}
.ru-inj.ru-collapsed>.ru-inj-body,.ru-inj.ru-collapsed>.ru-inj-replies{display:none!important}
.thing.comment.ru-inj.ru-collapsed>.entry>.ru-inj-inner{display:none!important}
.thing.comment.ru-inj.ru-collapsed>.entry .ru-inj-body{display:none!important}
.ru-inj-top{display:block!important;margin:0!important;padding:0!important;padding-inline:16px!important}
@media (min-width:768px){.ru-inj-top{padding-inline:0!important}}
.ru-inj:not(.thing){position:relative!important;display:grid!important;grid-template-columns:var(--ru-col,24px) minmax(0,1fr)!important;align-items:start!important}
.ru-inj:not(.thing)>.ru-inj-head,.ru-inj:not(.thing)>.ru-inj-body{grid-column:2;min-width:0}
.ru-inj:not(.thing)>.ru-inj-replies{grid-column:1/-1;display:grid!important;grid-template-columns:var(--ru-col,24px) minmax(0,1fr)!important;align-items:start!important;margin:0!important;padding:0!important}
.ru-inj-replies>.ru-inj{grid-column:2!important}
.ru-inj:not(.thing)>.ru-inj-line{position:absolute!important;top:calc(var(--ru-col,24px) + 4px);bottom:0;inset-inline-start:0;width:var(--ru-col,24px);cursor:pointer;pointer-events:auto!important}
.ru-inj:not(.thing)>.ru-inj-line::before{content:"";position:absolute;top:0;bottom:0;inset-inline-start:var(--ru-line-x,11.5px);width:var(--ru-bar-w,1px);background:var(--ru-line,#d3d6da)}
.ru-inj:not(.thing)[data-ru-child]::after{content:""!important;position:absolute!important;top:0;box-sizing:border-box;height:1rem;width:var(--ru-curve-w,24.5px);inset-inline-start:var(--ru-curve-x,-16.5px);border-inline-start:1px solid var(--ru-line,#d3d6da);border-bottom:1px solid var(--ru-line,#d3d6da);border-end-start-radius:var(--ru-curve-r,12px);pointer-events:none!important}
.ru-inj[data-ru-tree="own"]{margin-inline-start:var(--ru-indent,16px)!important}
.ru-inj[data-ru-tree="own"]::before{content:""!important;position:absolute!important;inset-block:-6px 0!important;inset-inline-start:calc(-1 * var(--ru-indent,16px) + 7px)!important;width:1px!important;background:var(--ru-line,#d3d6da)!important;pointer-events:none!important}
.ru-inj[data-ru-tree="own"][data-ru-depth]:not([data-ru-depth="0"])::after{content:""!important;position:absolute!important;inset-inline-start:calc(-1 * var(--ru-indent,16px) + 7px)!important;top:-1px!important;width:11px!important;height:13px!important;border-inline-start:1px solid var(--ru-line,#d3d6da)!important;border-bottom:1px solid var(--ru-line,#d3d6da)!important;border-end-start-radius:10px!important;pointer-events:none!important}
.thing.comment.ru-inj{padding:0!important;margin:6px 0 6px 15px!important}
.thing.ru-inj::before,.thing.ru-inj::after{display:none!important}
.thing.comment.ru-inj>.entry>.tagline{margin-bottom:2px!important}
/* Old Reddit's tagline is #888 with #369 links.  The shared new-UI author and
   toggle styles must not leak into an old-UI ghost. */
.thing.comment.ru-inj>.entry>.tagline .ru-author-link{color:#369!important;font-weight:400!important}
.thing.comment.ru-inj>.entry>.tagline .ru-inj-toggle{color:#369!important;opacity:1!important;font-weight:400!important;font-size:10px!important;padding:0!important}
.thing.comment.ru-inj>.entry>.tagline .ru-inj-badge{font-size:10px;margin:0 4px}
.ru-gallery{position:relative!important;display:block!important;margin:8px 0!important;max-width:100%!important}
.ru-gal-stage{position:relative!important;display:block!important;touch-action:pan-y;outline:none!important}
.ru-gal-slide[hidden]{display:none!important}
.ru-gal-slide>figure{margin:0!important}
.ru-restored-block .ru-gallery img,.ru-inj .ru-gallery img{max-width:100%!important;max-height:min(70vh,520px)!important;width:auto!important;height:auto!important;object-fit:contain!important;display:block!important;margin:0 auto!important;border-radius:8px}
.ru-gal-nav{position:absolute!important;top:50%!important;transform:translateY(-50%)!important;width:38px!important;height:38px!important;min-width:38px!important;border-radius:50%!important;border:1px solid rgba(255,255,255,.28)!important;background:rgba(0,0,0,.55)!important;color:#fff!important;cursor:pointer!important;z-index:3!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif!important}
.ru-gal-nav svg{display:block!important;width:18px!important;height:18px!important;fill:none!important;stroke:currentColor!important;stroke-width:2.2!important;stroke-linecap:round!important;stroke-linejoin:round!important;pointer-events:none!important}
.ru-gal-nav:hover{background:rgba(0,0,0,.78)!important}
.ru-gal-nav:focus-visible{outline:2px solid #24a0ed;outline-offset:2px}
.ru-gal-prev{left:8px!important}
.ru-gal-next{right:8px!important}
.ru-gal-foot{display:flex!important;align-items:center!important;gap:8px!important;margin-top:5px!important}
.ru-gal-count{font-size:11px!important;opacity:.65;font-variant-numeric:tabular-nums}
.ru-gal-dots{display:flex!important;gap:5px!important;align-items:center}
.ru-gal-dot{width:7px!important;height:7px!important;min-width:7px!important;border-radius:50%!important;border:none!important;padding:0!important;margin:0!important;background:rgba(140,140,140,.5)!important;cursor:pointer!important}
.ru-gal-dot.is-on{background:currentColor!important;opacity:.9}
@media (max-width:600px){
  .ru-restored-block{font-size:13px!important;margin:6px 0!important;padding:2px 0 2px 8px!important}
  .ru-inj{margin:5px 0!important}
}

/* ── v3.3 corrections ──────────────────────────────────────────────────── */
/* A nested ghost's paint box starts on the parent's thread bar, not at the
   avatar.  The extra inline padding gives the connector room inside the same
   box, so content-visibility's paint containment can no longer clip it. */
.ru-inj:not(.thing)[data-ru-child]{margin-inline-start:calc(-1 * var(--ru-curve-w,16.5px))!important;margin-block-end:0!important;width:calc(100% + var(--ru-curve-w,16.5px))!important;max-width:calc(100% + var(--ru-curve-w,16.5px))!important;padding-inline-start:var(--ru-curve-w,16.5px)!important;padding-block-end:6px!important;box-sizing:border-box!important;pointer-events:none!important;z-index:1!important}
.ru-inj:not(.thing)[data-ru-child]>.ru-inj-avatar,
.ru-inj:not(.thing)[data-ru-child]>.ru-inj-line{inset-inline-start:var(--ru-curve-w,16.5px)!important}
/* A nested ghost carries 6px of bottom padding for sibling spacing.  Its own
   threadline must stop at the replies box, not at the padding edge, otherwise
   the last reply's strip cannot cover that extra 6px and a stub remains. */
.ru-inj:not(.thing)[data-ru-child].ru-has-kids>.ru-inj-line{bottom:6px!important}
.ru-inj:not(.thing)[data-ru-child]>.ru-inj-head,
.ru-inj:not(.thing)[data-ru-child]>.ru-inj-body,
.ru-inj:not(.thing)[data-ru-child]>.ru-inj-line,
.ru-inj:not(.thing)[data-ru-child]>.ru-inj-replies{pointer-events:auto!important}
.ru-inj:not(.thing)[data-ru-child]::after{inset-inline-start:0!important}
/* Reddit keeps its own threadline hidden until it knows the comment has a
   native reply.  When we restore the first reply under a live comment, we
   show that line. */
/* No z-index: the line must sit in the normal positioned paint layer so the
   last reply's opaque strip (a later sibling) can cover it.  The native
   threadline-strip is transparent, so leaving it above the line is harmless. */
.ssr-thread-line.ru-line-shown{display:block!important}

/* Native Reddit stops a parent's threadline at the *last* direct reply's
   elbow: that reply owns an opaque 32px .branchline strip in the parent
   gutter, spanning its own full height, while earlier replies have none.
   So the line stays visible alongside every reply except the last one, then
   ends at the last elbow.  A comment that used to be last (before we restored
   another reply) keeps a stale strip; .ru-branch-off makes it transparent
   again until that comment really is last. */
.ru-branch-off{background:transparent!important}

/* Fallback until the measured strip end is applied: a restored last reply
   paints an opaque strip from its top, so no line tail is visible during the
   first injection frame.  Once the parent strip/line are physically shortened
   to this reply's elbow, ru-strip-ended removes the mask. */
.ru-inj:not(.thing)[data-ru-child].ru-last-thread-child:not(.ru-strip-ended)::before{
  content:""!important;position:absolute!important;z-index:0!important;
  top:0!important;bottom:0!important;pointer-events:none!important;
  inset-inline-start:0!important;width:var(--ru-curve-w,12.5px)!important;
  background:var(--color-neutral-background,Canvas)!important;
}
/* Fallback for a native last reply that has no .branchline of its own (for
   example, one we appended ourselves or an old Reddit build). */
shreddit-comment.ru-branch-mask{position:relative!important}
shreddit-comment.ru-branch-mask::before{
  content:""!important;position:absolute!important;z-index:3!important;
  top:0!important;bottom:0!important;pointer-events:none!important;
  inset-inline-start:calc(-1 * (var(--ru-root-col,24px) / 2 + 0.5px))!important;
  width:calc(var(--ru-root-col,24px) / 2 + 0.5px)!important;
  background:var(--color-neutral-background,Canvas)!important;
}
/* Note: the "more replies" row is a real child of the comment grid and owns the
   same elbow as a comment, so it is deliberately never masked in the gutter. */
.ru-inj.ru-cv{content-visibility:auto!important;contain-intrinsic-size:auto 160px!important}

/* Restored comments use the archived Reddit avatar when the archive has one,
   otherwise a deterministic Reddit default snoo.  The img is the avatar; the
   span only supplies the native circular box and a neutral load background. */
.ru-inj-avatar{background-image:none!important;overflow:hidden!important}
.ru-inj-avatar .ru-inj-avatar-img{display:block!important;width:100%!important;height:100%!important;object-fit:cover!important;border-radius:50%!important}

/* Native tagline pieces: author • 24d ago, then the archived score. */
.ru-inj-dot{opacity:.4;font-size:12px;line-height:1}
.ru-inj-time{color:inherit!important;opacity:.62;text-decoration:none!important;font-size:12px!important;white-space:nowrap}
.ru-inj-time:hover{text-decoration:underline!important;opacity:.92}
.ru-inj-votes{position:relative!important;display:inline-flex!important;align-items:center;gap:3px;opacity:.75;font-variant-numeric:tabular-nums;white-space:nowrap;cursor:help!important}
.ru-inj-votes .ru-inj-score{opacity:1}
.ru-inj-karma-ico{display:block!important;width:10px!important;height:10px!important;fill:currentColor!important;opacity:.62}
.ru-inj-votes::after{content:attr(data-ru-karma);position:absolute!important;left:50%!important;top:calc(100% + 6px)!important;bottom:auto!important;transform:translateX(-50%)!important;z-index:20!important;padding:3px 6px!important;border-radius:5px!important;background:#1a1a1b!important;color:#fff!important;font:600 11px/1.3 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif!important;white-space:nowrap!important;pointer-events:none!important;opacity:0;box-shadow:0 2px 8px rgba(0,0,0,.32)!important}
.ru-inj-votes:hover::after,.ru-inj-votes:focus-within::after{opacity:1}
.ru-inj-id{display:none!important}

/* These rules must come after the grid rules above: both selectors use
   !important, so source order decides.  Before this block a collapsed ghost
   replies grid (and ru-hidden-by-parent) stayed display:grid. */
.ru-inj.ru-hidden-by-parent,
.ru-inj.ru-collapsed>.ru-inj-replies,
.ru-inj.ru-collapsed>.ru-inj-body{display:none!important}

/* Every restored comment owns a transparent click strip from its elbow to its
   own bottom, exactly like Reddit's native .threadline-strip.  A leaf hides
   only the visible bar, never the strip: a click below its elbow belongs to
   the leaf, not to an ancestor.  ru-has-kids is set when insertChildNode()
   actually adds a ghost to the replies grid; avoiding :has() keeps style
   recalculation cheap on 4.5k-node threads. */
.ru-inj:not(.thing):not(.ru-has-kids)>.ru-inj-line::before{display:none!important}
.ru-inj.ru-collapsed>.ru-inj-line{display:none!important}

/* A restored gallery keeps one fixed media stage while slides load.  The
   stage owns the box, so swapping to a not-yet-loaded image can never shrink
   or jump the comment. */
.ru-gal-stage{display:block!important;position:relative!important;width:100%!important;aspect-ratio:16/9;max-height:min(70vh,520px);min-height:180px;background:rgba(128,128,128,.10);border-radius:8px;overflow:hidden;touch-action:pan-y}
.ru-gal-slide{position:absolute!important;inset:0!important;display:block!important}
.ru-gal-slide[hidden]{display:none!important}
.ru-gal-slide>figure{position:absolute!important;inset:0!important;margin:0!important;padding:0!important;display:flex!important;align-items:center!important;justify-content:center!important;max-width:100%!important;min-width:0!important}
.ru-gal-slide figure>a{display:flex!important;align-items:center!important;justify-content:center!important;width:100%!important;height:100%!important;min-height:0!important}
/* Higher specificity than the generic .ru-restored-block/.ru-inj gallery img
   rule above: otherwise its max-height:min(70vh,520px) wins and a portrait
   slide overflows the fixed stage and gets clipped by overflow:hidden. */
.ru-restored-block .ru-gallery .ru-gal-slide img,
.ru-inj .ru-gallery .ru-gal-slide img,
.ru-restored-block .ru-gallery .ru-gal-slide video,
.ru-inj .ru-gallery .ru-gal-slide video{max-width:100%!important;max-height:100%!important;width:auto!important;height:auto!important;object-fit:contain!important;margin:0!important;border-radius:0!important;display:block!important}
.ru-gal-slide figcaption{position:absolute!important;left:0!important;right:0!important;bottom:0!important;padding:4px 8px!important;background:linear-gradient(transparent,rgba(0,0,0,.55))!important;color:#fff!important;font-size:10px!important;line-height:1.4!important;pointer-events:none!important}
`;
    (document.head || document.documentElement).appendChild(st);
    S.styleReady = true;
  }

  /* ─────────────────────────────── status ─────────────────────────────── */

  function setStatus(sign, title) {
    let el = document.getElementById('ru-enhanced-status');
    if (!el) {
      el = document.createElement('button');
      el.id = 'ru-enhanced-status';
      el.type = 'button';
      el.addEventListener('click', (ev) => {
        if (ev.shiftKey) hardRescan();
        else toggleView();
      });
      (document.body || document.documentElement).appendChild(el);
    }
    el.textContent = sign;
    el.title = title || '';
    el.setAttribute('aria-label', title || 'Reddit Restore');
  }

  function totalRestored() {
    const s = S.stats;
    return s.postText + s.postMedia + s.authors + s.commentAuthors + s.commentBodies + s.injected;
  }

  /* ────────────────────────────── sanitizer ────────────────────────────── */

  const ALLOWED_TAGS = new Set(('a p br hr em strong i b u s del ins sup sub blockquote pre code ul ol li ' +
    'h1 h2 h3 h4 h5 h6 table thead tbody tfoot tr th td img video audio source figure figcaption ' +
    'details summary span div small mark abbr time dl dt dd').split(' '));
  const DROP_TAGS = new Set(('script style link meta base form input button textarea select option ' +
    'object embed applet iframe frame frameset svg math template noscript').split(' '));
  const URL_ATTRS = new Set(['href', 'src', 'poster', 'data-src']);
  const SAFE_SCHEMES = /^(?:https?:|mailto:|\/|\.\/|\.\.\/|#|\?)/i;

  const SAN = { tpl: null };

  function validURL(v) {
    const s = String(v || '').trim();
    if (!s) return '';
    if (/^(?:javascript|vbscript|data):/i.test(s)) return '';
    if (s.startsWith('//')) return 'https:' + s;
    if (SAFE_SCHEMES.test(s)) return s;
    return '';
  }

  function sanitizeAttrs(el, tag) {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();
      if (name.startsWith('on') || name === 'style' || name === 'srcdoc' ||
        name === 'formaction' || name === 'xlink:href' || name === 'id' ||
        name === 'class' || name === 'is' || name === 'srcset') {
        el.removeAttribute(attr.name);
        continue;
      }
      if (URL_ATTRS.has(name)) {
        const ok = validURL(attr.value);
        if (!ok) el.removeAttribute(attr.name);
        else el.setAttribute(name, ok);
      }
    }
    if (tag === 'a' && el.getAttribute('href')) {
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer nofollow');
    }
    if (tag === 'img') {
      el.setAttribute('loading', 'lazy');
      el.setAttribute('referrerpolicy', 'no-referrer');
    }
    if (tag === 'video' || tag === 'audio') {
      el.setAttribute('controls', '');
      el.setAttribute('preload', 'metadata');
    }
  }

  function scrubNode(el, depth) {
    if (!el || !el.tagName) return;
    if (depth > 80) { el.remove(); return; }
    const tag = el.tagName.toLowerCase();
    if (DROP_TAGS.has(tag)) { el.remove(); return; }
    if (!ALLOWED_TAGS.has(tag)) {
      const parent = el.parentNode;
      if (!parent) { el.remove(); return; }
      const moved = [];
      while (el.firstChild) { const n = el.firstChild; moved.push(n); parent.insertBefore(n, el); }
      el.remove();
      for (const n of moved) if (n.nodeType === 1) scrubNode(n, depth + 1);
      return;
    }
    sanitizeAttrs(el, tag);
    if (tag === 'img' && !el.getAttribute('src')) { el.remove(); return; }
    for (let c = el.firstChild; c;) {
      const next = c.nextSibling;
      if (c.nodeType === 8) c.remove();
      else if (c.nodeType === 1) scrubNode(c, depth + 1);
      c = next;
    }
  }

  function scrub(root) {
    for (let c = root.firstChild; c;) {
      const next = c.nextSibling;
      if (c.nodeType === 8) c.remove();
      else if (c.nodeType === 1) scrubNode(c, 0);
      c = next;
    }
  }

  function sanitizeHTML(src) {
    const key = String(src || '');
    if (!key) return '';
    const hit = S.sanitizeCache.get(key);
    if (hit != null) return hit;
    let out;
    try {
      if (!SAN.tpl) SAN.tpl = document.createElement('template');
      SAN.tpl.innerHTML = key;
      const wrap = document.createElement('div');
      wrap.append(SAN.tpl.content);
      scrub(wrap);
      out = wrap.innerHTML;
    } catch (_e) {
      out = esc(stripTags(key));
    }
    if (S.sanitizeCache.size > 300) S.sanitizeCache.clear();
    S.sanitizeCache.set(key, out);
    return out;
  }

  /* ─────────────────────────────── markdown ───────────────────────────── */

  function markdownLite(md) {
    let s = esc(String(md || ''));
    s = s.replace(/```([\s\S]*?)```/g, (_m, code) => '<pre><code>' + code + '</code></pre>');
    s = s.replace(/`([^`\n]+)`/g, '<code>$1</code>');
    s = s.replace(/!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g, (_m, alt, url) => '<img src="' + url + '" alt="' + alt + '" loading="lazy" referrerpolicy="no-referrer">');
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_m, txt, url) => '<a href="' + url + '" target="_blank" rel="noopener noreferrer nofollow">' + txt + '</a>');
    s = s.replace(/(^|[\s(])(https?:\/\/[^\s<>()"']+)/g, (_m, pre, url) => pre + '<a href="' + url + '" target="_blank" rel="noopener noreferrer nofollow">' + url + '</a>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
    s = s.replace(/^&gt;\s?(.*)$/gm, '<blockquote>$1</blockquote>');
    const blocks = s.split(/\n{2,}/).map((p) => '<p>' + p.replace(/\n/g, '<br>') + '</p>');
    return blocks.join('');
  }

  function maybeUnescapeHTML(html) {
    const s = String(html || '');
    if (/^\s*&lt;/.test(s)) {
      return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
    }
    return s;
  }

  /* ──────────────────────────────── media ─────────────────────────────── */

  function unescapeAmp(u) {
    return String(u || '').replace(/&amp;/g, '&');
  }

  function normalizeMediaURL(u) {
    let s = unescapeAmp(String(u || '').trim());
    if (!s) return '';
    s = s.replace(/^http:\/\//i, 'https://');
    try {
      const url = new URL(s);
      url.hash = '';
      ['utm_source', 'utm_medium', 'utm_name', 'utm_content', 'utm_term', 'context', 'share_id'].forEach((p) => url.searchParams.delete(p));
      return url.toString();
    } catch (_e) {
      return s.split('#')[0];
    }
  }

  function mediaTypeFromURL(rawURL) {
    const url = unescapeAmp(rawURL);
    if (IMAGE_RE.test(url)) return 'image';
    if (VIDEO_RE.test(url)) return 'video';
    if (/\/preview\.redd\.it\//i.test(url) || /\/i\.redd\.it\//i.test(url) || /format=(?:pjpg|jpg|png|webp)/i.test(url)) return 'image';
    if (/\/v\.redd\.it\//i.test(url)) return 'video-link';
    if (/giphy\.com\/gifs\//i.test(url) || /giphy\.com\/media\//i.test(url)) return 'image';
    return '';
  }

  function resolveGiphyGifURL(url) {
    const s = String(url || '');
    // Already a direct asset (media.giphy.com/media/<id>/giphy.gif): leave it.
    if (/^https?:\/\/media\d*\.giphy\.com\//i.test(s) && /\.(gif|webp|mp4)(\?|#|$)/i.test(s)) return s;
    let m = s.match(/giphy\.com\/gifs\/(?:[a-zA-Z0-9_-]+-)?([a-zA-Z0-9]{10,20})/i);
    // giphy.com/media/<id> is a page, just like /gifs/<slug>-<id>. Without
    // this branch the page URL went straight into <img src>, which 404s.
    if (!m) m = s.match(/giphy\.com\/media\/([A-Za-z0-9._-]+)/i);
    return m ? `https://media.giphy.com/media/${m[1]}/giphy.gif` : s;
  }

  function mediaElementHTML(url, label, existing) {
    let u = unescapeAmp(url);
    if (/giphy\.com\/(?:gifs|media)\//i.test(u)) u = resolveGiphyGifURL(u);
    const type = mediaTypeFromURL(u);
    if (!type) return '';
    const key = normalizeMediaURL(u);
    if (existing && existing.has(key)) return '';
    if (existing) existing.add(key);
    const safe = esc(u);
    const alt = esc(label || TXT.image);
    if (type === 'image') return `<a href="${safe}" target="_blank" rel="noopener noreferrer"><img src="${safe}" alt="${alt}" loading="lazy" referrerpolicy="no-referrer"></a>`;
    if (type === 'video') return `<video controls loop playsinline preload="metadata" src="${safe}"></video>`;
    if (type === 'video-link') return `<a href="${safe}" target="_blank" rel="noopener noreferrer">${TXT.video}</a>`;
    return '';
  }

  function addLinkMediaPreviews(root) {
    const existing = new Set();
    root.querySelectorAll('img[src], video[src], source[src]').forEach((el) => {
      existing.add(normalizeMediaURL(el.getAttribute('src')));
    });
    const urls = [];
    root.querySelectorAll('a[href]').forEach((a) => urls.push(a.getAttribute('href')));
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent) continue;
      const tag = parent.tagName.toLowerCase();
      if (tag === 'a' || tag === 'script' || tag === 'style' || tag === 'img' ||
        tag === 'video' || tag === 'source' || tag === 'iframe' || tag === 'code' || tag === 'pre') continue;
      const matches = String(node.nodeValue || '').match(/https?:\/\/[^\s<>"']+/gi);
      if (matches) matches.forEach((m) => urls.push(m.replace(/[),.;]+$/, '')));
    }
    let html = '';
    let count = 0;
    for (const u of urls) {
      if (count >= CFG.mediaLimit) break;
      const one = mediaElementHTML(u, '', existing);
      if (one) { html += one; count++; }
    }
    if (!html) return;
    const box = document.createElement('div');
    box.className = 'ru-comment-media';
    box.innerHTML = html;
    root.appendChild(box);
  }

  function renderBody(html) {
    const src = String(html || '');
    if (!src) return '';
    const hit = S.bodyCache.get(src);
    if (hit != null) return hit;
    let out = '';
    try {
      if (!SAN.tpl) SAN.tpl = document.createElement('template');
      SAN.tpl.innerHTML = src.replace(
        /src=(['"])(?:giphy%7C|giphy\|)([A-Za-z0-9_-]+)\1/gi,
        'src=$1https://media.giphy.com/media/$2/giphy.gif$1'
      );
      const wrap = document.createElement('div');
      wrap.append(SAN.tpl.content);
      scrub(wrap);
      addLinkMediaPreviews(wrap);
      out = wrap.innerHTML;
    } catch (_e) {
      out = esc(stripTags(src));
    }
    if (S.bodyCache.size > 400) S.bodyCache.clear();
    S.bodyCache.set(src, out);
    return out;
  }

  function bodyHTMLFrom(obj, field) {
    if (!obj) return '';
    const rawHTML = obj[field + '_html'];
    if (rawHTML && typeof rawHTML === 'string') {
      const text = stripTags(rawHTML);
      if (!text || !isPlaceholderText(text)) return renderBody(maybeUnescapeHTML(rawHTML));
    }
    const md = obj[field];
    if (!md || isPlaceholderText(normWS(md))) return '';
    return renderBody(markdownLite(md));
  }

  /* ─────────────────────────────── gallery ────────────────────────────── */

  function galleryHTML(slides) {
    const n = slides.length;
    const dots = n <= 8
      ? '<span class="ru-gal-dots">' + slides.map((_, i) => `<button type="button" class="ru-gal-dot${i === 0 ? ' is-on' : ''}" data-ru-gal-dot="${i}" aria-label="${i + 1}"></button>`).join('') + '</span>'
      : '';
    const body = slides.map((html, i) =>
      `<div class="ru-gal-slide" data-ru-gal-slide="${i}"${i ? ' hidden' : ''}>${html}</div>`).join('');
    // The arrows live inside the fixed 16:9 stage, not inside the gallery
    // wrapper: the wrapper also contains the count/dots footer, so top:50%
    // on it put the arrows below the image's true centre.  Inline SVGs also
    // avoid the glyph side-bearings that made ‹/› look off-centre.
    const prev = `<button type="button" class="ru-gal-nav ru-gal-prev" aria-label="previous media">` +
      `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7"/></svg></button>`;
    const next = `<button type="button" class="ru-gal-nav ru-gal-next" aria-label="next media">` +
      `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>`;
    return `<div class="ru-gallery" data-ru-gallery data-ru-gal-n="${n}" data-ru-gal-i="0" role="group" aria-roledescription="media gallery" tabindex="0">` +
      `<div class="ru-gal-stage">${body}${prev}${next}</div>` +
      `<div class="ru-gal-foot"><span class="ru-gal-count" aria-live="polite">1 / ${n}</span>${dots}</div>` +
      `</div>`;
  }

  function setGalleryIndex(g, index) {
    const n = parseInt(g.getAttribute('data-ru-gal-n'), 10) || 0;
    if (n < 2) return;
    let i = index;
    if (i < 0) i = n - 1;
    if (i >= n) i = 0;
    g.setAttribute('data-ru-gal-i', String(i));
    g.querySelectorAll('[data-ru-gal-slide]').forEach((slide) => {
      const on = parseInt(slide.getAttribute('data-ru-gal-slide'), 10) === i;
      slide.hidden = !on;
      if (!on) slide.querySelectorAll('video').forEach((v) => { try { v.pause(); } catch (_e) { } });
    });
    g.querySelectorAll('[data-ru-gal-dot]').forEach((d) => {
      d.classList.toggle('is-on', parseInt(d.getAttribute('data-ru-gal-dot'), 10) === i);
    });
    const count = g.querySelector('.ru-gal-count');
    if (count) count.textContent = (i + 1) + ' / ' + n;
  }

  function galleryStep(g, dir) {
    setGalleryIndex(g, (parseInt(g.getAttribute('data-ru-gal-i'), 10) || 0) + dir);
  }

  function bindGallery() {
    if (S.galleryBound) return;
    S.galleryBound = true;
    document.addEventListener('click', (ev) => {
      const t = ev.target;
      if (!isEl(t) || !t.closest) return;
      const nav = t.closest('.ru-gal-nav, [data-ru-gal-dot]');
      if (!nav) return;
      const g = nav.closest('[data-ru-gallery]');
      if (!g) return;
      ev.preventDefault();
      ev.stopPropagation();
      if (nav.hasAttribute('data-ru-gal-dot')) setGalleryIndex(g, parseInt(nav.getAttribute('data-ru-gal-dot'), 10));
      else galleryStep(g, nav.classList.contains('ru-gal-next') ? 1 : -1);
    }, true);
    document.addEventListener('keydown', (ev) => {
      if (ev.key !== 'ArrowLeft' && ev.key !== 'ArrowRight') return;
      const t = ev.target;
      if (!isEl(t) || !t.closest) return;
      const g = t.closest('[data-ru-gallery]');
      if (!g) return;
      ev.preventDefault();
      galleryStep(g, ev.key === 'ArrowRight' ? 1 : -1);
    });
    let gx = 0, gy = 0, live = null;
    document.addEventListener('pointerdown', (ev) => {
      const t = ev.target;
      if (!isEl(t) || !t.closest) return;
      const stage = t.closest('.ru-gal-stage');
      live = stage ? stage.closest('[data-ru-gallery]') : null;
      if (live) { gx = ev.clientX; gy = ev.clientY; }
    }, true);
    document.addEventListener('pointerup', (ev) => {
      if (!live) return;
      const dx = ev.clientX - gx;
      const dy = ev.clientY - gy;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.4) galleryStep(live, dx < 0 ? 1 : -1);
      live = null;
    }, true);
    // A cancelled pointer (scroll, OS gesture) left `live` set, so the next
    // unrelated pointerup elsewhere could still swipe the old gallery.
    document.addEventListener('pointercancel', () => { live = null; }, true);
  }

  /* ─────────────────────────── media for posts ────────────────────────── */

  function oembedURL(p) {
    const html = (p && p.secure_media && p.secure_media.oembed && p.secure_media.oembed.html) ||
      (p && p.media && p.media.oembed && p.media.oembed.html) || '';
    const m = String(html).match(/<iframe[^>]+src=["']([^"']+)["']/i);
    return m ? unescapeAmp(m[1]) : '';
  }

  function redgifsSlug(url) {
    const m = String(unescapeAmp(url) || '').match(/(?:www\.|v3\.)?redgifs\.com\/(?:watch|ifr)\/([a-z0-9-]+)/i);
    return m ? m[1] : '';
  }

  function redgifsWatchURL(idOrURL) {
    const slug = redgifsSlug(idOrURL) || String(idOrURL || '');
    return slug ? 'https://www.redgifs.com/watch/' + slug : '';
  }

  function mediaCandidates(p) {
    const out = [];
    const add = (url, label, type, original, poster) => {
      url = unescapeAmp(url || '');
      if (!/^https?:\/\//i.test(url)) return;
      const key = normalizeMediaURL(url);
      if (!key || out.some((x) => x.key === key)) return;
      out.push({ url, label, type, original: unescapeAmp(original || url), poster: unescapeAmp(poster || ''), key });
    };
    const sourceURL = unescapeAmp(p && p.url || '');
    const oe = (p && p.secure_media && p.secure_media.oembed) || (p && p.media && p.media.oembed) || {};
    const oeURL = oembedURL(p);
    const rg = redgifsSlug(sourceURL) ? sourceURL : (redgifsSlug(oeURL) ? oeURL : '');
    if (rg) { add(rg, TXT.redgifs, 'redgifs', rg, oe.thumbnail_url || ''); return out; }

    const rv = (p && p.secure_media && p.secure_media.reddit_video) || (p && p.media && p.media.reddit_video) || null;
    if (rv) {
      add(rv.fallback_url || '', TXT.video, 'video', '', rv.scrubber_media_url || '');
      if (rv.hls_url) add(rv.hls_url, 'HLS', 'link');
      if (rv.dash_url) add(rv.dash_url, 'DASH', 'link');
    }
    const md = (p && p.media_metadata) || {};
    const galleryItems = p && p.gallery_data && Array.isArray(p.gallery_data.items) ? p.gallery_data.items : null;
    const isGalleryPost = !!((p && p.is_gallery) || (galleryItems && galleryItems.length));
    const gallery = galleryItems || Object.keys(md).map((id) => ({ media_id: id }));
    gallery.slice(0, CFG.mediaLimit).forEach((it) => {
      const m = md[it.media_id] || {};
      const url = (m.s && (m.s.u || m.s.gif)) || (m.p && m.p[m.p.length - 1] && m.p[m.p.length - 1].u) || '';
      add(url, it.caption || TXT.image, 'image', '', '');
    });
    // A gallery's `url` is https://www.reddit.com/gallery/<id>, not media.
    // Adding it after the real slides created a final "reddit.com" link slide.
    if (!isGalleryPost && oeURL) add(oeURL, oe.provider_name || TXT.embed, 'embed', sourceURL || oeURL, oe.thumbnail_url || '');
    const isSelf = !sourceURL || (p && (p.is_self || /^self\./i.test(p.domain || '')));
    if (!isGalleryPost && !isSelf && sourceURL) add(sourceURL, p.domain || TXT.link, IMAGE_RE.test(sourceURL) ? 'image' : VIDEO_RE.test(sourceURL) ? 'video' : 'link');
    const preview = p && p.preview && p.preview.images && p.preview.images[0];
    if (!isGalleryPost && preview && !out.some((x) => ['image', 'video', 'embed', 'redgifs'].includes(x.type))) {
      const src = (preview.source && preview.source.url) ||
        (preview.resolutions && preview.resolutions[preview.resolutions.length - 1] && preview.resolutions[preview.resolutions.length - 1].url) || '';
      add(src, TXT.image, 'image');
    }
    return out;
  }

  function mediaHTML(p, existing) {
    const cands = mediaCandidates(p);
    if (!cands.length) return '';
    const seen = existing || new Set();
    const embeds = [];
    const used = [];
    for (const x of cands) {
      if (embeds.length >= CFG.mediaLimit) break;
      const key = normalizeMediaURL(x.url);
      if (seen.has(key)) continue;
      seen.add(key);
      used.push(x);
      const u = esc(x.url);
      const cap = esc(x.label || TXT.media);
      if (x.type === 'redgifs') {
        const slug = redgifsSlug(x.url);
        const open = esc(x.original || redgifsWatchURL(slug) || x.url);
        const poster = x.poster ? `<img src="${esc(x.poster)}" loading="lazy" referrerpolicy="no-referrer">` : '';
        embeds.push(`<figure><div class="ru-redgifs" data-ru-rg="${esc(slug)}" data-ru-rg-url="${open}">${poster}<div class="ru-media-status">${TXT.redgifs}…</div><a class="ru-redgifs-link" href="${open}" target="_blank" rel="noopener noreferrer">${TXT.redgifs}</a></div><figcaption>${cap}</figcaption></figure>`);
        continue;
      }
      if (x.type === 'embed') {
        embeds.push(`<figure><a href="${u}" target="_blank" rel="noopener noreferrer">${TXT.open}</a><figcaption>${cap}</figcaption></figure>`);
        continue;
      }
      if (x.type === 'link') {
        embeds.push(`<figure><a href="${u}" target="_blank" rel="noopener noreferrer">${cap}</a></figure>`);
        continue;
      }
      if (x.type === 'video' || VIDEO_RE.test(x.url)) {
        embeds.push(`<figure><video controls loop playsinline preload="metadata" ${x.poster ? `poster="${esc(x.poster)}"` : ''} src="${u}"></video><figcaption>${cap}</figcaption></figure>`);
        continue;
      }
      embeds.push(`<figure><a href="${u}" target="_blank" rel="noopener noreferrer"><img loading="lazy" referrerpolicy="no-referrer" src="${u}" alt="${cap}"></a><figcaption>${cap}</figcaption></figure>`);
    }
    // Only list links for media this pass actually restored. Building the list
    // from every candidate put a "links" block on the page even when every
    // asset was already rendered (existing match) and no embed was added.
    const links = used.slice(0, CFG.mediaLimit + 4)
      .map((x) => `<li><a href="${esc(x.original || x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.label || TXT.link)}</a></li>`).join('');
    if (!embeds.length) return '';
    const media = embeds.length > 1
      ? galleryHTML(embeds)
      : embeds.length === 1 ? `<div class="ru-media-grid">${embeds[0]}</div>` : '';
    return media + (links ? `<details class="ru-links"><summary>${TXT.links}</summary><ul>${links}</ul></details>` : '');
  }

  async function resolveRedgifs(root) {
    if (DEVICE.lite || !root || !root.querySelectorAll) return;
    // resolveRedgifs() is scheduled through whenNear(), so two passes could
    // both collect the same boxes before the first run executes and insert two
    // videos. Claim the boxes synchronously.
    const boxes = [...root.querySelectorAll('[data-ru-rg]')]
      .filter((b) => !b.hasAttribute('data-ru-rg-done') && !b.hasAttribute('data-ru-rg-pending'));
    if (!boxes.length) return;
    for (const box of boxes) box.setAttribute('data-ru-rg-pending', '1');

    const run = async () => {
      let token = '';
      try {
        const j = await Net.json(CFG.redgifs + '/v2/auth/temporary', { retries: 0, ttl: 30 * 60 * 1000, timeout: 12000 });
        token = (j && j.token) || '';
      } catch (_e) { }
      for (const box of boxes) {
        const id = box.getAttribute('data-ru-rg');
        if (!id || !box.isConnected) continue;
        if (box.hasAttribute('data-ru-rg-done') || box.querySelector('.ru-redgifs-video')) {
          box.removeAttribute('data-ru-rg-pending');
          continue;
        }
        const fallback = box.getAttribute('data-ru-rg-url') || redgifsWatchURL(id);
        try {
          const j = await Net.json(CFG.redgifs + '/v2/gifs/' + encodeURIComponent(id), {
            retries: 0, ttl: 30 * 60 * 1000, timeout: 12000,
            headers: token ? { Authorization: 'Bearer ' + token } : {}
          });
          const urls = (j && j.gif && j.gif.urls) || {};
          const src = urls.hd || urls.sd;
          if (!src) throw new Error('no url');
          const wrap = document.createElement('div');
          wrap.className = 'ru-redgifs-video';
          const video = document.createElement('video');
          video.controls = true; video.muted = true; video.loop = true; video.playsInline = true; video.preload = 'metadata';
          video.src = src;
          if (urls.poster || urls.thumbnail) video.poster = urls.poster || urls.thumbnail;
          video.addEventListener('error', () => {
            wrap.innerHTML = `<div class="ru-media-status">${TXT.unavailable} <a href="${esc(fallback)}" target="_blank" rel="noopener noreferrer">${TXT.open}</a></div>`;
          }, { once: true });
          wrap.appendChild(video);
          if (!box.querySelector('.ru-redgifs-video')) {
            const old = box.querySelector('.ru-media-status');
            if (old) old.remove();
            box.insertBefore(wrap, box.firstChild);
          }
          box.setAttribute('data-ru-rg-done', '1');
        } catch (_e) {
          const st = box.querySelector('.ru-media-status');
          if (st) st.textContent = TXT.unavailable;
        } finally {
          box.removeAttribute('data-ru-rg-pending');
        }
      }
    };

    whenNear(root, run);
  }

  function unavailableMediaBox(url) {
    return `<div class="ru-media-status">${TXT.unavailable}${url ? ` <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${TXT.open}</a>` : ''}</div>`;
  }

  function attachMediaFailureHandlers(root) {
    if (!root || !root.querySelectorAll) return;
    const owned = (el, extra) => !!el.closest('.ru-inj-avatar, .ru-redgifs, ' + extra);
    root.querySelectorAll('img:not([data-ru-fallback])').forEach((img) => {
      // Avatars and Redgifs posters have their own fallbacks. Replacing the
      // enclosing <figure> for those removed the Redgifs box before
      // resolveRedgifs could insert the video, and destroyed avatar layout.
      if (owned(img, '[data-ru-kind="title"]')) return;
      img.setAttribute('data-ru-fallback', '1');
      img.addEventListener('error', () => {
        const url = (img.closest('a') && img.closest('a').href) || img.src || '';
        const fig = img.closest('figure');
        if (fig) fig.innerHTML = unavailableMediaBox(url);
        else if (img.parentNode) img.parentNode.insertAdjacentHTML('beforeend', unavailableMediaBox(url));
      }, { once: true });
    });
    root.querySelectorAll('video:not([data-ru-fallback])').forEach((video) => {
      if (owned(video, '')) return;
      video.setAttribute('data-ru-fallback', '1');
      video.addEventListener('error', () => {
        const url = video.currentSrc || video.src || '';
        const fig = video.closest('figure');
        if (fig) fig.innerHTML = unavailableMediaBox(url);
      }, { once: true });
    });
  }

  /* ────────────────────────── viewport deferral ───────────────────────── */

  const IO = { obs: null, q: new Map() };

  function whenNear(el, fn) {
    if (!el) return;
    if (!el.isConnected) { idle(fn, 1200); return; }
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * 1.5 && r.bottom > -innerHeight * 0.5) { idle(fn, 1200); return; }
    if (typeof IntersectionObserver !== 'function') { idle(fn, 2000); return; }
    if (!IO.obs) {
      IO.obs = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const f = IO.q.get(e.target);
          if (f) { IO.q.delete(e.target); IO.obs.unobserve(e.target); idle(f, 800); }
        }
      }, { rootMargin: '600px' });
    }
    IO.q.set(el, fn);
    IO.obs.observe(el);
  }

  /* ────────────────────────────── archive ─────────────────────────────── */

  function slimComment(c) {
    const id = normId(c.id || c.name);
    if (!id) return null;
    let bodyHtml = typeof c.body_html === 'string' ? c.body_html : '';
    if (bodyHtml.length > 120000) bodyHtml = '';
    return {
      id,
      parent_id: normId(c.parent_id || ''),
      author: c.author || '',
      body: typeof c.body === 'string' ? c.body.slice(0, 200000) : '',
      body_html: bodyHtml,
      created_utc: Number(c.created_utc || c.created || 0) || 0,
      permalink: c.permalink || '',
      score: typeof c.score === 'number' ? c.score : null,
      distinguished: c.distinguished || null,
      profile_img: typeof c.profile_img === 'string' ? c.profile_img.slice(0, 1000) : ''
    };
  }

  function flattenTree(data) {
    const out = [];
    const moreIds = [];
    // A "more" node can omit ids entirely (children: []) while count still
    // says how many comments are missing.  Only tracking the listed ids made
    // such a response look complete, closing the deep scan on a partial tree.
    let moreUnknown = false;
    const seen = new Set();
    const walk = (arr) => {
      if (!Array.isArray(arr)) return;
      for (const item of arr) {
        if (!item || typeof item !== 'object') continue;
        if (item.kind === 'more') {
          const kids = (item.data && item.data.children) || [];
          kids.forEach((k) => { const n = normId(k); if (n) moreIds.push(n); });
          const count = Number(item.data && item.data.count || 0);
          if (count > kids.length) moreUnknown = true;
          continue;
        }
        const d = item.data || item;
        if (d && d.id) {
          const id = normId(d.id);
          if (id && !seen.has(id)) {
            seen.add(id);
            // Store a slim copy, not the raw archive object: each raw node
            // still references its whole `replies` subtree, which keeps the
            // entire 11 MB parse alive and triggers major GC pauses.
            const slim = slimComment(d);
            if (slim) out.push(slim);
          }
          if (d.replies && d.replies.data && Array.isArray(d.replies.data.children)) walk(d.replies.data.children);
          else if (Array.isArray(d.replies)) walk(d.replies);
        } else if (d && Array.isArray(d.children)) {
          walk(d.children);
        }
      }
    };
    walk(data);
    return { list: out, moreIds, moreUnknown };
  }

  function hydrateArchive(list, meta) {
    const map = new Map();
    const children = new Map();
    for (const raw of list) {
      const c = slimComment(raw);
      if (!c) continue;
      map.set(c.id, c);
      const p = c.parent_id;
      if (p) {
        if (!children.has(p)) children.set(p, []);
        children.get(p).push(c);
      }
    }
    return Object.assign({ map, children, complete: true, source: 'cache', at: Date.now(), threadLoaded: false, pid: null }, meta || {});
  }

  async function fetchCommentsByIds(ids) {
    const result = new Map();
    const gen = S.gen;
    const pid = S.postId;
    const uniq = [...new Set(ids.map(normId).filter(Boolean))];
    let hardErrors = 0;

    const chunks = [];
    for (let i = 0; i < uniq.length; i += CFG.idsBatch) chunks.push(uniq.slice(i, i + CFG.idsBatch));

    const fetchChunk = async (chunk) => {
      let got = [];
      try {
        const j = await Net.json(`${CFG.arctic}/api/comments/ids?ids=${encodeURIComponent(chunk.join(','))}&md2html=true`,
          { ttl: 10 * 60 * 1000 });
        got = (j && j.data) || [];
      } catch (e) {
        hardErrors++;
        log('arctic ids failed', e && e.message);
      }

      const found = new Set(got.map((c) => normId(c.id || c.name)).filter(Boolean));
      const missing = chunk.filter((id) => !found.has(id));
      if (missing.length && Health.usable(hostOf(CFG.pullpush))) {
        for (let k = 0; k < missing.length; k += 50) {
          const part = missing.slice(k, k + 50);
          try {
            const j = await Net.json(`${CFG.pullpush}/reddit/search/comment/?ids=${encodeURIComponent(part.join(','))}&size=${part.length}`,
              { ttl: 10 * 60 * 1000, retries: 1 });
            got = got.concat((j && j.data) || []);
          } catch (e) {
            hardErrors++;
            log('pullpush ids failed', e && e.message);
          }
        }
      }
      got.forEach((c) => {
        const s = slimComment(c);
        if (s) result.set(s.id, s);
      });
    };

    // bounded parallelism — the Net layer's own semaphore keeps the wire quiet
    const width = Math.max(1, Math.min(CFG.concurrency, chunks.length));
    let next = 0;
    await Promise.all(Array.from({ length: width }, async () => {
      while (next < chunks.length) {
        const i = next++;
        await fetchChunk(chunks[i]);
      }
    }));

    if (!result.size && hardErrors && gen === S.gen && S.postId === pid) S.lookupFailed = true;
    return result;
  }

  async function fetchPost(id) {
    if (S.post && S.post.id === id) return S.post;
    S.postLookupFailed = false;
    const gen = S.gen;

    const cached = Store.read('post', id);
    if (cached && cached.id) { S.post = cached; return cached; }

    const urls = [
      `${CFG.arctic}/api/posts/ids?ids=${encodeURIComponent(id)}&md2html=true`,
      `${CFG.pullpush}/reddit/search/submission/?ids=${encodeURIComponent(id)}&size=1`
    ];
    for (const url of urls) {
      try {
        const j = await Net.json(url, { retries: 1, ttl: 30 * 60 * 1000 });
        const item = (j && j.data && j.data[0]) || null;
        if (!item) continue;
        const slim = {
          id: normId(item.id || id),
          author: item.author || '',
          title: item.title || '',
          selftext: typeof item.selftext === 'string' ? item.selftext.slice(0, 80000) : '',
          selftext_html: typeof item.selftext_html === 'string' ? item.selftext_html : '',
          subreddit: item.subreddit || '',
          permalink: item.permalink || '',
          created_utc: item.created_utc || 0,
          num_comments: Number(item.num_comments || 0) || 0,
          url: item.url || '',
          domain: item.domain || '',
          is_self: !!item.is_self,
          over_18: !!item.over_18,
          removed_by_category: item.removed_by_category || null,
          media: item.media || null,
          secure_media: item.secure_media || null,
          preview: item.preview || null,
          gallery_data: item.gallery_data || null,
          media_metadata: item.media_metadata || null,
          is_gallery: !!item.is_gallery,
          is_video: !!item.is_video,
          post_hint: item.post_hint || '',
          thumbnail: item.thumbnail || ''
        };
        if (S.postId === id) S.post = slim;
        Store.write('post', id, slim);
        return slim;
      } catch (e) {
        log('post source failed', url, e && e.message);
      }
    }

    // Do not stamp a failure for a post the user already left; pass() would
    // read it as this post's failure on the next run.
    if (gen !== S.gen || S.postId !== id) return null;
    S.post = null;
    S.postLookupFailed = true;
    return null;
  }

  async function fetchArchiveThread(pid, opts = {}) {
    const force = !!opts.force;
    const now = Date.now();
    // A partial archive must not short-circuit forever. Keep serving it until
    // retryAt, then try the network again; force (shift-click/rescan) bypasses
    // both gates. A failed fetch leaves an empty, not-threadLoaded archive, so
    // its cooldown is honored too instead of retrying on every pass.
    if (!force && S.archive && S.archive.pid === pid) {
      if (S.archive.threadLoaded && (S.archive.complete !== false || now < (S.archive.retryAt || 0))) {
        return S.archive;
      }
      if (!S.archive.threadLoaded && now < (S.archive.retryAt || 0)) return S.archive;
    }
    if (S.archivePromise && S.archivePromise.pid === pid) return S.archivePromise.promise;
    const gen = S.gen;

    const promise = (async () => {
      let fallback = S.archive && S.archive.pid === pid ? S.archive : null;
      const cached = Store.read('archive', pid);
      if (cached && cached.schema === ARCHIVE_SCHEMA && Array.isArray(cached.list) && cached.list.length) {
        const hydrated = hydrateArchive(cached.list, {
          source: 'cache', complete: cached.complete !== false, threadLoaded: true, pid
        });
        // Keep per-id comments that were already fetched for placeholders;
        // replacing S.archive with the cache used to drop them.
        if (fallback && fallback.map) {
          for (const [id, c] of fallback.map) if (!hydrated.map.has(id)) hydrated.map.set(id, c);
        }
        S.archive = hydrated;
        fallback = hydrated;
        if (!force && hydrated.complete !== false) return hydrated;
      }

      let list = null;
      let moreIds = [];
      let moreUnknown = false;
      let source = '';
      // URLs whose responses produced this archive. An incomplete result must
      // not stay in Net.json's cache: the bounded scan retry would otherwise
      // rebuild the same partial archive for archiveTTL (30 min) without ever
      // asking the network again.
      const attempted = [];

      try {
        const treeUrl = `${CFG.arctic}/api/comments/tree?link_id=t3_${encodeURIComponent(pid)}&limit=${CFG.treeLimit}&start_breadth=9999&start_depth=9999&md2html=true`;
        attempted.push(treeUrl);
        const j = await Net.json(treeUrl,
          { retries: 2, timeout: CFG.treeTimeout, ttl: CFG.archiveTTL });
        const flat = flattenTree(j && j.data);
        if (flat.list.length) {
          list = flat.list;
          moreIds = flat.moreIds;
          moreUnknown = flat.moreUnknown;
          source = 'tree';
        }
      } catch (e) {
        log('tree failed', e && e.message);
      }

      if (!list) {
        try {
          const pages = [];
          let before = null;
          const pageCap = DEVICE.lite ? 6 : 15;
          for (let page = 0; page < pageCap; page++) {
            const beforeParam = before ? `&before=${before}` : '';
            const searchUrl = `${CFG.arctic}/api/comments/search?link_id=t3_${encodeURIComponent(pid)}&limit=100&sort=desc&md2html=true${beforeParam}`;
            attempted.push(searchUrl);
            const j = await Net.json(searchUrl,
              { retries: 2, timeout: 30000, ttl: CFG.archiveTTL });
            const arr = (j && j.data) || [];
            if (!arr.length) break;
            pages.push(...arr);
            const oldest = arr.reduce((m, c) => {
              const t = Number(c.created_utc || 0);
              return t && (!m || t < m) ? t : m;
            }, 0);
            if (!oldest || arr.length < 100 || pages.length > 2400) break;
            before = oldest;
          }
          if (pages.length) { list = pages; source = 'search'; }
        } catch (e) {
          log('paged search failed', e && e.message);
        }
      }

      if (!list) {
        try {
          const ppUrl = `${CFG.pullpush}/reddit/search/comment/?link_id=t3_${encodeURIComponent(pid)}&size=100&sort=desc`;
          attempted.push(ppUrl);
          const j = await Net.json(ppUrl,
            { retries: 1, ttl: CFG.archiveTTL });
          const arr = (j && j.data) || [];
          if (arr.length) { list = arr; source = 'pullpush'; }
        } catch (e) {
          log('pullpush thread failed', e && e.message);
        }
      }

      if (!list) list = [];

      let unresolvedMore = moreIds;
      if (moreIds.length) {
        try {
          const extra = await fetchCommentsByIds(moreIds.slice(0, 6000));
          const have = new Set(list.map((c) => normId(c.id || c.name)));
          extra.forEach((c) => {
            if (!have.has(c.id)) {
              have.add(c.id);
              list.push(c);
            }
          });
          unresolvedMore = moreIds.filter((id) => !have.has(id));
        } catch (e) {
          log('more-id resolve failed', e && e.message);
        }
      }

      if (gen !== S.gen || S.postId !== pid) return S.archive && S.archive.pid === pid ? S.archive : null;

      // If every source failed, keep the cached/previous partial archive
      // instead of replacing it with an empty one and dropping its comments.
      if (!list.length && fallback) {
        fallback.retryAt = Date.now() + CFG.scanRetry;
        S.archive = fallback;
        // A total failure must not be replayed from Net.json's cache either.
        for (const u of attempted) Net.cache.delete(u);
        return fallback;
      }

      const fresh = hydrateArchive(list, {
        source: source || 'none',
        complete: source === 'tree' && !moreUnknown && unresolvedMore.length === 0,
        at: Date.now(),
        threadLoaded: list.length > 0,
        pid,
        retryAt: source === 'tree' && !moreUnknown && unresolvedMore.length === 0 ? 0 : Date.now() + CFG.scanRetry
      });

      // Keep partial/empty responses out of the JSON cache so the scheduled
      // retry reaches the network and can actually improve the archive.
      if (!fresh.complete || !fresh.threadLoaded) {
        for (const u of attempted) Net.cache.delete(u);
      }

      if (fallback && fallback.map) {
        for (const [id, c] of fallback.map) if (!fresh.map.has(id)) fresh.map.set(id, c);
      }
      S.archive = fresh;

      if (list.length) {
        let approx = 0;
        let truncated = false;
        const stored = [];
        for (const raw of list) {
          const s = slimComment(raw);
          if (!s) continue;
          approx += (s.body_html || s.body || '').length + (s.profile_img || '').length + 120;
          if (approx > 1500000) { truncated = true; break; }
          stored.push({
            id: s.id, parent_id: s.parent_id, author: s.author, body: s.body, body_html: s.body_html,
            created_utc: s.created_utc, permalink: s.permalink, score: s.score, profile_img: s.profile_img
          });
        }
        // The in-memory archive is complete, but a truncated localStorage copy
        // must not claim to be complete: on reload it would be served as the
        // whole thread and every comment past the byte cap would stay missing.
        Store.write('archive', pid, {
          list: stored,
          complete: fresh.complete && !truncated,
          schema: ARCHIVE_SCHEMA
        });
      }
      return S.archive;
    })();

    S.archivePromise = { pid, promise };
    try {
      return await promise;
    } finally {
      if (S.archivePromise && S.archivePromise.promise === promise) S.archivePromise = null;
    }
  }

  async function mergeArchiveComments(comments) {
    const arch = S.archive && S.archive.map
      ? S.archive
      : { map: new Map(), children: new Map(), complete: false, source: 'byid', at: Date.now(), threadLoaded: false, pid: S.postId };
    arch.pid = arch.pid || S.postId;
    comments.forEach((c) => {
      if (!c || !c.id) return;
      const prev = arch.map.get(c.id);
      if (prev) {
        // Per-id lookups often know the real author/body even when the thread
        // tree snapshot only kept a [deleted]/[removed] stub.
        if ((!prev.author || isDeletedAuthor(prev.author)) && c.author && !isDeletedAuthor(c.author)) {
          prev.author = c.author;
          if (c.author_fullname) prev.author_fullname = c.author_fullname;
        }
        if ((!prev.body || isPlaceholderText(normWS(prev.body))) && c.body && !isPlaceholderText(normWS(c.body))) {
          prev.body = c.body;
          if (c.body_html) prev.body_html = c.body_html;
        }
        if (!prev.created_utc && c.created_utc) prev.created_utc = c.created_utc;
        if (!prev.parent_id && c.parent_id) prev.parent_id = c.parent_id;
        return;
      }
      arch.map.set(c.id, c);
      const p = c.parent_id;
      if (p) {
        if (!arch.children.has(p)) arch.children.set(p, []);
        arch.children.get(p).push(c);
      }
    });
    S.archive = arch;
    return arch;
  }

  /* ─────────────────────────── live listing ──────────────────────────── */

  function liveThreadURL() {
    const pid = currentPostId();
    if (!pid) return null;
    return `${location.origin}/comments/${pid}.json?limit=${CFG.liveLimit}&raw_json=1`;
  }

  function parseLiveJSON(j) {
    const ids = new Set();
    const deleted = new Set();
    const moreIds = new Set();
    let incomplete = false;
    let moreCount = 0;

    const walk = (node) => {
      if (!node) return;
      if (Array.isArray(node)) { node.forEach(walk); return; }
      if (node.kind === 'more') {
        // These ids are comments the JSON limit did not include. They are not
        // "live in the DOM", so adding them to ids made injectMissing filter
        // deleted comments out as if they were already rendered.
        const kids = (node.data && node.data.children) || [];
        kids.forEach((k) => { const n = normId(k); if (n) moreIds.add(n); });
        const count = Number(node.data && node.data.count || 0);
        moreCount += count;
        if (count > kids.length) incomplete = true;
        return;
      }
      const d = node.data;
      if (d && d.id && d.parent_id) {
        const nid = normId(d.id);
        ids.add(nid);
        // Only a deleted *body* means "there is content to restore here".
        // An author-only deletion is restored in place (never re-injected),
        // otherwise expanding "more replies" would duplicate the comment.
        if (isPlaceholderText(normWS(d.body))) deleted.add(nid);
        if (d.replies) walk(d.replies);
      } else if (d && Array.isArray(d.children)) {
        d.children.forEach(walk);
      }
    };

    if (Array.isArray(j)) walk(j[1] && j[1].data && j[1].data.children);
    else if (j && j.data && j.data.children) walk(j.data.children);

    return { ids, deleted, moreIds, incomplete, moreCount, ok: true };
  }

  async function ensureLive() {
    const now = Date.now();
    if (S.live && now - S.live.at < CFG.liveTTL) return S.live;
    const gen = S.gen;
    const pid = S.postId;
    const url = liveThreadURL();
    if (!url) return null;

    let live;
    try {
      const text = await Net.request(url, { retries: 0, timeout: 15000 });
      let j;
      try { j = JSON.parse(text); }
      catch (_e) { throw new Error('live JSON unavailable'); }
      if (!Array.isArray(j) || !j[1]) throw new Error('unexpected live JSON');
      const parsed = parseLiveJSON(j);
      live = {
        ids: parsed.ids, deleted: parsed.deleted, moreIds: parsed.moreIds,
        incomplete: parsed.incomplete, moreCount: parsed.moreCount, ok: true, at: Date.now()
      };
    } catch (e) {
      log('live thread unavailable:', e && e.message);
      live = {
        ids: new Set(), deleted: new Set(), moreIds: new Set(),
        incomplete: true, moreCount: 0, ok: false, at: Date.now()
      };
    }

    if (gen === S.gen && S.postId === pid) S.live = live;
    return live;
  }

  function collectIdsDeep(node, out) {
    out = out || new Set();
    if (!node) return out;
    if (Array.isArray(node)) { node.forEach((n) => collectIdsDeep(n, out)); return out; }
    if (typeof node !== 'object') return out;
    if (node.id && (node.parent_id || node.name || node.body !== undefined)) {
      const id = normId(node.id);
      if (id) out.add(id);
    }
    if (node.data) collectIdsDeep(node.data, out);
    if (node.things) collectIdsDeep(node.things, out);
    if (Array.isArray(node.children)) collectIdsDeep(node.children, out);
    return out;
  }

  // A thing with a placeholder body is a deleted/removed stub: Reddit still
  // returns the id, but there is no visible content. probeExists must answer
  // "no content" for these, otherwise it blocks the very restoration it is
  // meant to guard.
  function collectProbeStubs(node, out) {
    if (!node) return out;
    if (Array.isArray(node)) { node.forEach((n) => collectProbeStubs(n, out)); return out; }
    if (typeof node !== 'object') return out;
    if (node.id && node.body !== undefined) {
      const id = normId(node.id);
      if (id && isPlaceholderText(normWS(node.body))) out.add(id);
    }
    if (node.data) collectProbeStubs(node.data, out);
    if (node.things) collectProbeStubs(node.things, out);
    if (Array.isArray(node.children)) collectProbeStubs(node.children, out);
    return out;
  }

  async function probeExists(ids) {
    const now = Date.now();
    const res = new Map();
    const todo = [];
    for (const id of [...new Set(ids.map(normId).filter(Boolean))]) {
      const hit = S.probeCache.get(id);
      if (hit && now - hit.t < CFG.probeTTL) res.set(id, hit.exists);
      else todo.push(id);
    }
    if (!todo.length) { res.complete = true; return res; }

    const pid = currentPostId();
    let answeredAny = false;
    let failed = false;

    const takeAnswer = (things, chunk) => {
      const found = collectIdsDeep(things);
      const stubs = collectProbeStubs(things);
      chunk.forEach((id) => {
        const exists = found.has(id) && !stubs.has(id);
        res.set(id, exists);
        S.probeCache.set(id, { exists, t: Date.now() });
      });
    };

    for (let i = 0; i < todo.length; i += 100) {
      const chunk = todo.slice(i, i + 100);
      let answered = false;

      if (pid) {
        try {
          const text = await Net.request(`${location.origin}/api/morechildren.json?api_type=json&link_id=t3_${pid}&children=${encodeURIComponent(chunk.join(','))}&raw_json=1`,
            { retries: 0, timeout: 15000 });
          const j = JSON.parse(text);
          const errs = j && j.json && j.json.errors;
          const things = j && j.json && j.json.data && j.json.data.things;
          if ((!errs || !errs.length) && Array.isArray(things)) {
            takeAnswer(things, chunk);
            answered = true;
          }
        } catch (_e) { }
      }

      if (!answered) {
        try {
          const qs = chunk.map((id) => encodeURIComponent('t1_' + id)).join(',');
          const text = await Net.request(`${location.origin}/api/info.json?id=${qs}&raw_json=1`, { retries: 0, timeout: 15000 });
          const j = JSON.parse(text);
          // Reddit wraps /api/info results in a Listing: j.data.children.
          // The old Array.isArray(j.data) check never matched.
          const things = j && j.data && (Array.isArray(j.data) ? j.data : j.data.children);
          if (Array.isArray(things)) {
            takeAnswer(things, chunk);
            answered = true;
          }
        } catch (_e) {
          failed = true;
        }
      }

      if (answered) answeredAny = true;
      else break;
    }

    if (!res.size) return null;
    const asked = [...new Set(ids.map(normId).filter(Boolean))];
    res.complete = answeredAny && !failed && asked.every((id) => res.has(id));
    return res;
  }

  /* ─────────────────────────────── selectors ──────────────────────────── */

  // A deleted comment on old Reddit loses id/data-fullname/data-type; it is
  // still a .thing.comment, and data-permalink keeps the t1 id.  Selecting only
  // [id^="thing_t1_"] skipped exactly the comments this script exists to fix.
  const SEL_OLD_COMMENT = '.thing.comment, .comment.thing';
  const SEL_NEW_COMMENT = 'shreddit-comment, .Comment[data-testid="comment"]';
  const SEL_COMMENT_ANY = SEL_OLD_COMMENT + ', ' + SEL_NEW_COMMENT;

  function commentId(el) {
    if (!isEl(el)) return '';
    if (el.classList && el.classList.contains('comment') && el.id && /^thing_t1_/.test(el.id)) {
      const m = el.id.match(/^thing_t1_([a-z0-9]+)$/i);
      if (m) return m[1].toLowerCase();
    }
    const thingid = el.getAttribute && el.getAttribute('thingid');
    if (thingid) {
      const m = thingid.match(/^t1_([a-z0-9]+)$/i);
      if (m) return m[1].toLowerCase();
    }
    const full = el.getAttribute && el.getAttribute('data-fullname');
    if (full) {
      const m = full.match(/^t1_([a-z0-9]+)$/i);
      if (m) return m[1].toLowerCase();
    }
    // Old Reddit strips id/data-fullname from deleted comments.  The permalink
    // is the only surviving id source: /r/<sub>/comments/<pid>/<slug>/<cid>/.
    // Never do this for a post node (its last segment is the title slug).
    if (el.classList && el.classList.contains('comment')) {
      const permalink = el.getAttribute && el.getAttribute('data-permalink');
      if (permalink) {
        const pm = String(permalink).split(/[?#]/)[0]
          .match(/\/comments\/[a-z0-9]+\/(?:[^/]+\/)?([a-z0-9]+)\/?$/i);
        if (pm) return pm[1].toLowerCase();
      }
    }
    const m = (el.id || '').match(/^(?:thing_t1_|t1_)?([a-z0-9]+)$/i);
    if (m && /^thing_t1_|^t1_/.test(el.id || '')) return m[1].toLowerCase();
    return '';
  }

  function isInjected(el) {
    return !!(el && el.hasAttribute && el.hasAttribute('data-ru-injected'));
  }

  function closestCommentRoot(node) {
    if (!isEl(node)) return null;
    if (node.matches(SEL_COMMENT_ANY)) return node;
    return node.closest ? node.closest(SEL_COMMENT_ANY) : null;
  }

  function rootsIn(node) {
    const out = [];
    if (!node) return out;
    if (isEl(node) && node.matches && node.matches(SEL_COMMENT_ANY)) out.push(node);
    if (node.querySelectorAll) {
      const found = node.querySelectorAll(SEL_COMMENT_ANY);
      for (let i = 0; i < found.length; i++) out.push(found[i]);
    }
    return out;
  }

  function refreshIndex(node) {
    const roots = node ? rootsIn(node) : rootsIn(document.documentElement);
    for (const el of roots) {
      if (isInjected(el)) continue;
      const id = commentId(el);
      if (!id) continue;
      if (S.index.get(id) !== el) S.index.set(id, el);
    }
    const now = Date.now();
    if (S.index.size > 40 && now - (S.prunedAt || 0) > 2500) {
      S.prunedAt = now;
      for (const [id, el] of S.index) if (!el.isConnected) S.index.delete(id);
    }
  }

  function oldEntry(el) {
    return el.querySelector(':scope > .entry') || el.querySelector('.entry');
  }

  function isOldNode(el) {
    return !!(el && el.classList && el.classList.contains('comment') &&
      (el.classList.contains('thing') || /^thing_t1_/.test(el.id || '')));
  }

  function scopedQuery(root, sel) {
    const out = [];
    if (!isEl(root) || !root.querySelectorAll) return out;
    let nodes;
    try { nodes = root.querySelectorAll(sel); } catch (_e) { return out; }
    for (const n of nodes) {
      const owner = closestCommentRoot(n);
      if (owner === root || (!owner && root.contains(n))) out.push(n);
    }
    return out;
  }

  function commentBodyHost(el) {
    if (isOldNode(el)) {
      const entry = oldEntry(el);
      if (!entry) return null;
      return entry.querySelector(':scope > .usertext-body') ||
        entry.querySelector(':scope > .usertext .usertext-body') || null;
    }
    if (el.matches && el.matches('shreddit-comment')) {
      const slots = scopedQuery(el, '[slot="comment"]');
      if (slots.length) return slots[0];
      const rt = scopedQuery(el, '[id$="-comment-rtjson-content"]');
      if (rt.length) return rt[0];
      const md = scopedQuery(el, '.md');
      if (md.length) return md[0];
      return null;
    }
    const slot = scopedQuery(el, '[slot="comment"]');
    if (slot.length) return slot[0];
    return el.querySelector('.md') || null;
  }

  function wrapOldDeletedAuthor(tag) {
    if (!tag) return null;
    const walker = document.createTreeWalker(tag, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const value = node.nodeValue || '';
      if (!/\[deleted\]/i.test(value)) continue;
      const frag = document.createDocumentFragment();
      value.split(/(\[deleted\])/i).forEach((part) => {
        if (!part) return;
        if (/^\[deleted\]$/i.test(part)) {
          const span = document.createElement('span');
          span.className = 'author';
          span.textContent = part;
          span.setAttribute('data-ru-wrapped', '1');
          frag.appendChild(span);
        } else {
          frag.appendChild(document.createTextNode(part));
        }
      });
      node.parentNode.replaceChild(frag, node);
      return tag.querySelector('.author[data-ru-wrapped]');
    }
    return null;
  }

  function commentAuthorEl(el) {
    if (isOldNode(el)) {
      const entry = oldEntry(el);
      if (!entry) return null;
      const author = entry.querySelector('.tagline .author');
      if (author) return author;
      // Old Reddit sometimes renders a deleted author as a bare text node
      // ("[deleted]") with no element at all; wrap it so it can be swapped.
      return wrapOldDeletedAuthor(entry.querySelector(':scope > .tagline, .tagline'));
    }
    const cands = scopedQuery(el, '[slot="authorName"], shreddit-comment-author, a[href^="/user/"], a[href^="/u/"]')
      .filter((n) => !n.closest('[data-ru-restored]') && !n.classList.contains('ru-author-link'));
    if (cands.length) return cands[0];
    // Reddit renders a deleted author as a plain span (no link, no slot), so
    // the author name has to be found by text inside the comment header
    // (summary on live pages, .tagline in the fixture).
    const header = el.querySelector(':scope > details > summary, :scope > summary, summary') ||
      el.querySelector('.tagline') || el;
    const span = [...header.querySelectorAll('span')].find((n) =>
      !n.closest('[data-ru-restored]') && !n.closest('.ru-inj') &&
      !n.closest('[slot="comment"], .md, .usertext-body') &&
      String(n.className || '').indexOf('truncate') !== -1 &&
      isDeletedAuthor(textOf(n)));
    if (span) return span;
    return null;
  }

  function commentAuthorDeleted(el) {
    if (isOldNode(el)) {
      const a = commentAuthorEl(el);
      const t = a ? textOf(a) : '';
      if (isDeletedAuthor(t)) return true;
      return !!(a && USER_HREF_RE.test(a.getAttribute('href') || ''));
    }
    const attrAuthor = el.getAttribute && el.getAttribute('author');
    if (attrAuthor && isDeletedAuthor(attrAuthor)) return true;
    const a = commentAuthorEl(el);
    if (!a) return false;
    if (isDeletedAuthor(textOf(a))) return true;
    return USER_HREF_RE.test(a.getAttribute('href') || '');
  }

  function commentBodyDeleted(el) {
    const host = commentBodyHost(el);
    if (host) {
      const t = textOf(host);
      if (t) return isPlaceholderText(t);
      if (host.querySelector('img, video, audio, shreddit-player, gallery-carousel, iframe')) return false;
      return true;
    }
    if (isOldNode(el)) {
      const entry = oldEntry(el);
      if (entry) {
        const clone = entry.cloneNode(true);
        clone.querySelectorAll('.child, .tagline, .flat-list, .buttons').forEach((n) => n.remove());
        const rest = textOf(clone);
        if (!rest || isPlaceholderText(rest)) return true;
      }
      return false;
    }
    return isPlaceholderText(textOf(el).slice(0, 220));
  }

  function collectPlaceholders() {
    const out = [];
    const now = Date.now();
    for (const [id, el] of S.index) {
      if (!el.isConnected) { S.index.delete(id); continue; }
      if (S.doneBodies.has(id) && S.doneAuthors.has(id)) continue;
      const wait = S.attempts && S.attempts.get(id);
      if (wait && wait > now) continue;

      let st = S.stateCache.get(el);
      if (!st) {
        st = { body: commentBodyDeleted(el), author: commentAuthorDeleted(el) };
        S.stateCache.set(el, st);
      }
      const bodyDeleted = !S.doneBodies.has(id) && st.body;
      const authorDeleted = !S.doneAuthors.has(id) && st.author;
      if (bodyDeleted || authorDeleted) out.push({ id, el, bodyDeleted, authorDeleted });
    }
    return out;
  }

  function invalidateStateCache(node) {
    const el = isEl(node) ? node : (node && node.parentElement);
    const root = el && el.closest ? el.closest(SEL_COMMENT_ANY) : null;
    if (root) S.stateCache.delete(root);
  }

  /* ───────────────────────────── authors ─────────────────────────────── */

  function rememberAuthor(el, id, newText, newHref, origText, origHref) {
    if (el.hasAttribute('data-ru-author-swapped')) return;
    el.setAttribute('data-ru-author-swapped', '1');
    S.splices.authors.push({
      id,
      el,
      origText: origText != null ? origText : el.textContent,
      origHref: origHref != null ? origHref : (el.getAttribute('href') || ''),
      origClass: el.className || '',
      origAuthorAttr: el.hasAttribute && el.hasAttribute('author') ? el.getAttribute('author') : null,
      newAuthorAttr: null,
      newText,
      newHref
    });
  }

  function applyAuthor(el, author, id) {
    if (!el || !author || isDeletedAuthor(author)) return 0;
    const href = '/user/' + encodeURIComponent(author) + '/';
    const hadPrefix = /^\s*u\//i.test(el.textContent || '');
    const display = hadPrefix ? 'u/' + author : author;
    if (el.tagName === 'A') {
      rememberAuthor(el, id, display, href);
      el.textContent = display;
      el.setAttribute('href', href);
      el.classList.add('ru-author-link');
      return 1;
    }
    if (isDeletedAuthor(textOf(el))) {
      // Never replace a custom element (<shreddit-post-author>,
      // <shreddit-comment-author>) with a plain anchor: Reddit's Lit
      // component and its shadow styles disappear with it. Keep the element
      // and update its light DOM plus the author attribute Reddit reads.
      if (/^[a-z]+-[a-z-]+$/.test(String(el.tagName || '').toLowerCase())) {
        rememberAuthor(el, id, display, '', '[deleted]', '');
        const rec = S.splices.authors[S.splices.authors.length - 1];
        if (rec && rec.el === el) rec.newAuthorAttr = author;
        el.textContent = display;
        if (el.hasAttribute('author')) el.setAttribute('author', author);
        el.setAttribute('data-ru-author-name', author);
        el.classList.add('ru-author-link');
        return 1;
      }
      // Replace the inert "[deleted]" span with a real, clickable username so
      // it looks and behaves like an untouched Reddit author link. All original
      // attributes (slot, dir, aria-*) are preserved: Reddit's own layout and
      // accessibility tree keep working.
      const link = document.createElement('a');
      for (const attr of [...el.attributes]) {
        try { link.setAttribute(attr.name, attr.value); } catch (_e) { }
      }
      link.className = (el.className || '') + ' ru-author-link';
      link.setAttribute('href', href);
      link.textContent = display;
      el.replaceWith(link);
      rememberAuthor(link, id, display, href, '[deleted]', '');
      return 1;
    }
    return 0;
  }

  function restorePostAuthor(root, author) {
    if (!author || isDeletedAuthor(author)) return 0;
    let n = 0;
    const sel = 'a[href^="/user/"], a[href^="/u/"], [slot="authorName"], shreddit-post-author, .tagline .author, .tagline a.author, a.author';
    let nodes = [];
    try { nodes = [...root.querySelectorAll(sel)]; } catch (_e) { }
    for (const el of nodes) {
      if (el.closest('[data-ru-restored]') || el.closest('.ru-inj')) continue;
      if (el.hasAttribute('data-ru-author-swapped')) continue;
      const href = el.getAttribute('href') || '';
      if (isDeletedAuthor(textOf(el)) || USER_HREF_RE.test(href)) {
        n += applyAuthor(el, author, 'post');
      }
    }
    if (!n && isOldRedditDoc()) n += restoreOldPostAuthorText(root, author);
    if (root.tagName === 'SHREDDIT-POST') {
      const attrAuthor = root.getAttribute('author');
      if (isDeletedAuthor(attrAuthor)) {
        S.splices.authors.push({
          id: 'post', el: root, attr: 'author', origText: attrAuthor, origHref: '',
          origClass: root.className || '', origAuthorAttr: attrAuthor, newAuthorAttr: author,
          newText: author, newHref: ''
        });
        root.setAttribute('author', author);
        if (!n) n++;
      }
    }
    return n;
  }

  function restoreOldPostAuthorText(root, author) {
    const tagline = root.querySelector(':scope > .entry > .tagline, .tagline');
    if (!tagline || !/\[deleted\]/i.test(tagline.textContent || '')) return 0;
    const walker = document.createTreeWalker(tagline, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      if (!/\[deleted\]/i.test(node.nodeValue || '')) continue;
      const parts = node.nodeValue.split(/\[deleted\]/i);
      const frag = document.createDocumentFragment();
      parts.forEach((part, i) => {
        if (part) frag.appendChild(document.createTextNode(part));
        if (i > 0) {
          const link = document.createElement('a');
          link.className = 'author ru-author-link';
          link.href = '/user/' + encodeURIComponent(author) + '/';
          link.textContent = author;
          link.setAttribute('data-ru-restored', '1');
          link.setAttribute('data-ru-kind', 'author');
          const ph = document.createElement('span');
          ph.setAttribute('data-ru-placeholder', '1');
          ph.textContent = '[deleted]';
          frag.appendChild(link);
          frag.appendChild(ph);
        }
      });
      node.parentNode.replaceChild(frag, node);
      return 1;
    }
    return 0;
  }

  /* ───────────────────────────── post state ──────────────────────────── */

  function postNode(strict) {
    const pid = currentPostId();
    const cands = [...document.querySelectorAll('shreddit-post, .thing.link:not(.comment), [data-testid="post-container"]')];
    if (pid) {
      const match = cands.find((el) => {
        const id = (el.id || '') + ' ' + (el.getAttribute('data-fullname') || '') + ' ' +
          (el.getAttribute('permalink') || '') + ' ' + (el.getAttribute('data-permalink') || '');
        // currentPostId() is lowercased; DOM ids/permalinks can be mixed case.
        return id.toLowerCase().indexOf(pid) !== -1;
      });
      if (match) return match;
      // Strict callers (a pass right after SPA navigation) must not write the
      // new post's archive into the old post's still-mounted node.
      if (strict) return null;
    }
    return cands[0] || document.querySelector('article[aria-label]') || null;
  }

  const POST_TITLE_ATTRS = ['post-title', 'title'];

  function postTitleAttrs(root) {
    const out = [];
    if (!root || !root.getAttribute) return out;
    for (const name of POST_TITLE_ATTRS) {
      const v = root.getAttribute(name);
      if (v != null) out.push(name);
    }
    return out;
  }

  function postTitleEls(root) {
    const list = [];
    if (!root || !root.querySelector) return list;
    const push = (el) => { if (el && !list.includes(el)) list.push(el); };
    push(root.querySelector('[slot="title"]'));
    push(root.querySelector('a.title'));
    push(root.querySelector('h1'));
    push(root.querySelector('[data-testid="post-title"]'));
    return list;
  }

  function postBodyHost(root) {
    const sel = '.thing.link .entry > .usertext .usertext-body, .thing.link .expando .usertext-body, [slot="text-body"], [data-testid="post-content"], .entry > .usertext-body';
    try { return root.querySelector(sel); } catch (_e) { return null; }
  }

  function hasVisibleMedia(root) {
    if (!root) return false;
    const sel = (isOldNode(root) || (root.matches && root.matches('.thing.link')))
      ? '.expando img[src], .expando video, .expando iframe, .expando object, .expando embed'
      : '[slot="media"] img, [slot="media"] video, [slot="media"] iframe, ' +
        '[slot="post-media-container"] img, [slot="post-media-container"] video, [slot="post-media-container"] iframe, ' +
        'shreddit-media-lightbox-listener img, shreddit-media-lightbox-listener video, ' +
        'shreddit-player, gallery-carousel, [data-testid*="media"] img, [data-testid*="media"] video, ' +
        '.media-container img, .media-container video';
    try {
      if (root.querySelector(sel)) return true;
      const players = root.querySelectorAll('shreddit-player, shreddit-async-loader, gallery-carousel, shreddit-media-lightbox-listener');
      for (const p of players) {
        if (p.shadowRoot && p.shadowRoot.querySelector('video, img')) return true;
      }
      return false;
    } catch (_e) {
      return false;
    }
  }

  function hasMediaShell(root) {
    if (!root || !root.querySelector) return false;
    try {
      return !!root.querySelector('[slot="media"], [slot="post-media-container"], shreddit-media-lightbox-listener, shreddit-player, gallery-carousel, shreddit-async-loader, [data-testid*="media"], .expando, .media-preview');
    } catch (_e) {
      return false;
    }
  }

  function visiblePostText(root) {
    const parts = [];
    try {
      postTitleEls(root).forEach((el) => parts.push(textOf(el)));
      const host = postBodyHost(root);
      if (host) parts.push(textOf(host));
    } catch (_e) { }
    return normWS(parts.join(' ')).toLowerCase();
  }

  function archivedBodyAlreadyVisible(root, p) {
    const archived = normWS(p && p.selftext || '').toLowerCase();
    if (!archived) return true;
    const page = visiblePostText(root);
    if (!page) return false;
    const probe = archived.slice(0, Math.min(80, archived.length));
    return probe.length > 8 && page.indexOf(probe) !== -1;
  }

  function hasVisiblePostBody(root) {
    const host = postBodyHost(root);
    if (!host) return false;
    const t = normWS(textOf(host));
    return !!t && !isPlaceholderText(t);
  }

  function postState() {
    const root = postNode();
    if (!root) return { root: null, any: false, author: false, title: false, body: false, media: false, mediaWanted: false, removed: false };

    let author = false;
    const authorSel = '[slot="authorName"], shreddit-post-author, .tagline .author, .tagline a.author, a.author, a[href^="/user/"], a[href^="/u/"]';
    let authEls = [];
    try {
      authEls = [...root.querySelectorAll(authorSel)].filter((el) => !el.closest('[data-ru-restored]') && !el.closest('.ru-inj'));
    } catch (_e) { }
    author = authEls.some((el) => isDeletedAuthor(textOf(el)) || USER_HREF_RE.test(el.getAttribute('href') || ''));
    if (!author && root.tagName === 'SHREDDIT-POST') {
      const a = root.getAttribute('author');
      if (a && isDeletedAuthor(a)) author = true;
    }
    // Old Reddit renders a deleted post author as a bare <span>[deleted]</span>
    // (no .author class, no user link), so the selector list above finds
    // nothing.  Without this the post is considered healthy and its archived
    // author, body and gallery are never fetched.
    if (!author && isOldRedditDoc()) {
      const tagline = root.querySelector(':scope > .entry > .tagline, .entry > .tagline, .tagline');
      if (tagline && /(?:^| )by +[[](?:deleted|removed)]/i.test(normWS(textOf(tagline)))) author = true;
    }

    const mediaMissing = !hasVisibleMedia(root);
    const mediaShell = hasMediaShell(root);
    let removed = false;
    try {
      if (root.classList && root.classList.contains('removed')) removed = true;
      if (/removed_by_reddit|\/removed\//i.test(root.getAttribute('data-url') || '')) removed = true;
      const rb = root.getAttribute('removed-by');
      if (rb && rb !== 'null' && rb !== 'false') removed = true;
      const notice = root.querySelector('shreddit-post-notice, faceplate-alert, [slot="post-notice"]');
      if (notice && /removed|deleted/i.test(textOf(notice))) removed = true;
    } catch (_e) { }

    const host = postBodyHost(root);
    let bodyDeleted = false;
    if (host) {
      const t = textOf(host);
      bodyDeleted = isPlaceholderText(t) || (!t && !!host.closest('[data-ru-placeholder]'));
    }
    if (!bodyDeleted) {
      // The body host can exist but be empty while the deleted notice lives in
      // a sibling post-notice. Only the old else-branch checked the notice.
      const notice = root.querySelector('shreddit-post-notice, faceplate-alert, [slot="post-notice"], .entry .error, .thing.link .entry > .usertext');
      if (notice && isPlaceholderText(textOf(notice))) bodyDeleted = true;
    }

    // New Reddit also carries the title in the post-title attribute. A
    // deleted title is often visible only through that attribute (the slotted
    // h1 may be empty or render from the attribute), so checking just the
    // slotted elements missed it.
    const titleEls = postTitleEls(root);
    const titleTexts = postTitleAttrs(root).map((a) => root.getAttribute(a) || '')
      .concat(titleEls.map(textOf));
    const titleHasText = titleTexts.some((t) => normWS(t) && !isPlaceholderText(t));
    const titleHasPlaceholder = titleTexts.some((t) => isPlaceholderText(t));
    // An empty title element is broken even when the attribute still holds the
    // real title: Lit renders the slotted h1 once and does not react to our
    // attribute write. Only act on it when the post also shows deletion
    // evidence, so a healthy post with an empty unrelated h1 is untouched.
    const titleEmptyEl = titleEls.some((el) => !normWS(textOf(el)));
    const deletionEvidence = removed || bodyDeleted || author;
    const title = titleHasPlaceholder ||
      (titleEmptyEl && deletionEvidence) ||
      (!titleHasText && deletionEvidence);

    return {
      root,
      any: author || title || bodyDeleted || removed || (mediaMissing && mediaShell),
      author,
      title,
      body: bodyDeleted,
      media: mediaMissing,
      // Only build a media block when the post itself shows deletion evidence.
      // "Media shell exists but no visible media yet" also matches a healthy
      // post whose lazy media has not painted on the first passes; treating that
      // as wanted produced a restored block next to Reddit's own media.
      mediaWanted: mediaMissing && (author || title || bodyDeleted || removed),
      removed
    };
  }

  /* ─────────────────────────── restore post ──────────────────────────── */

  function makeBlock(kind, html, slot) {
    const d = document.createElement('div');
    d.className = 'ru-restored-block';
    d.setAttribute('data-ru-restored', '1');
    d.setAttribute('data-ru-kind', kind);
    if (slot) d.setAttribute('slot', slot);
    d.innerHTML = `<div class="ru-meta">↺ ${kind === 'media' ? TXT.media : TXT.post}</div><div class="md">${html}</div>`;
    return d;
  }

  // URLs that the current DOM already shows (or already holds from a restored
  // block). Restored nodes may have zero geometry until layout runs, so
  // requiring size made restorePost add a second copy of the same image on the
  // very next pass. data-src/srcset are promoted too: native lazy images have
  // no src attribute yet but do represent the same archived asset.
  function renderedMediaURLs(root) {
    const out = new Set();
    if (!root || !root.querySelectorAll) return out;
    const add = (v) => {
      const k = normalizeMediaURL(v || '');
      if (k) out.add(k);
    };
    root.querySelectorAll('img, video, source').forEach((el) => {
      const restored = !!el.closest('[data-ru-restored], .ru-inj');
      const lazy = el.hasAttribute('data-src') || el.hasAttribute('data-original-src') ||
        el.hasAttribute('srcset') || el.hasAttribute('data-srcset');
      const src = el.getAttribute('src') || el.getAttribute('data-src') || el.getAttribute('data-original-src') || '';
      const ss0 = el.getAttribute('srcset') || el.getAttribute('data-srcset') || '';
      if (!src && !ss0) return;
      // A lazy native image with a data-src is a real asset even before layout
      // gives it a size; geometry-filtering it made the media block re-add it.
      if (!restored && !lazy) {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
      }
      // src can be a tiny inline placeholder while the real asset waits in
      // data-src; add both so the media block recognizes either.
      add(el.getAttribute('data-src'));
      add(el.getAttribute('data-original-src'));
      add(src);
      const ss = el.getAttribute('srcset') || el.getAttribute('data-srcset') || '';
      if (ss) {
        ss.split(',').forEach((part) => {
          const u = String(part || '').trim().split(/\s+/)[0];
          if (u) add(u);
        });
      }
      const poster = el.getAttribute('poster');
      if (poster) add(poster);
    });
    return out;
  }

  function restorePost(p, state) {
    const root = state && state.root ? state.root : postNode();
    const stats = { postText: 0, postMedia: 0, authors: 0 };
    if (!root || !p) return stats;
    // Original view is a promise to show Reddit's own DOM. Any scheduled pass
    // used to re-swap title/author text while the pill still said "original".
    if (document.documentElement.classList.contains('ru-orig')) return stats;
    const old = isOldRedditDoc();

    if (state.author) {
      const n = restorePostAuthor(root, p.author);
      if (n) { stats.authors += n; S.doneAuthors.add('post'); }
    }

    if (state.title && p.title && !isPlaceholderText(p.title)) {
      let titled = false;
      // Restore the attribute Reddit's title element actually renders from.
      for (const attr of postTitleAttrs(root)) {
        const cur = root.getAttribute(attr) || '';
        if (!isPlaceholderText(cur) && normWS(cur)) continue;
        S.splices.titles.push({ id: 'post:' + attr, el: root, attr, orig: cur, next: p.title });
        root.setAttribute(attr, p.title);
        titled = true;
      }
      // Only the first matching element is the visible title. The old loop
      // rewrote every match, which duplicated titles when Reddit rendered an
      // h1 and a slotted title simultaneously.
      for (const el of postTitleEls(root)) {
        const cur = textOf(el);
        // An empty title element is exactly as broken as a "[removed]" one:
        // the attribute may be filled in but Lit does not re-render light DOM.
        if (!isPlaceholderText(cur) && normWS(cur)) continue;
        if (el.hasAttribute('data-ru-title-swapped')) continue;
        el.setAttribute('data-ru-title-swapped', '1');
        S.splices.titles.push({ id: 'post', el, orig: el.textContent, next: p.title });
        el.textContent = p.title;
        el.setAttribute('data-ru-title-restored', '1');
        el.setAttribute('data-ru-kind', 'title');
        titled = true;
        break;
      }
      if (titled) stats.postText++;
    }

    const bodyHTML = bodyHTMLFrom(p, 'selftext');
    const alreadyRestoredBody = !!root.querySelector('[data-ru-kind="selftext"]');
    const visibleBody = hasVisiblePostBody(root);
    const alreadyOnPage = archivedBodyAlreadyVisible(root, p);

    if (bodyHTML && !alreadyRestoredBody && !visibleBody && !alreadyOnPage) {
      const block = makeBlock('selftext', bodyHTML, old ? '' : 'text-body');
      let inserted = false;
      if (old && root.matches('.thing.link')) {
        const entry = oldEntry(root) || root;
        const anchor = entry.querySelector(':scope > .usertext, :scope > .expando, :scope > .flat-list.buttons');
        if (anchor) { anchor.insertAdjacentElement('beforebegin', block); inserted = true; }
        else { entry.appendChild(block); inserted = true; }
      } else {
        const slot = root.querySelector('[slot="text-body"]');
        if (slot && slot.parentElement === root) { slot.insertAdjacentElement('afterend', block); inserted = true; }
        else { root.appendChild(block); inserted = true; }
      }
      if (inserted) {
        markPostPlaceholder(root);
        stats.postText++;
        attachMediaFailureHandlers(block);
        resolveRedgifs(block);
      }
    }

    if (state.mediaWanted && !hasVisibleMedia(root) && !root.querySelector('[data-ru-kind="media"]')) {
      const existing = renderedMediaURLs(root);
      const mh = mediaHTML(p, existing);
      if (mh) {
        const block = makeBlock('media', mh, old ? '' : 'text-body');
        const bodyBlock = root.querySelector('[data-ru-kind="selftext"]');
        if (bodyBlock) bodyBlock.insertAdjacentElement('afterend', block);
        else if (old) (oldEntry(root) || root).appendChild(block);
        else root.appendChild(block);
        stats.postMedia++;
        attachMediaFailureHandlers(block);
        resolveRedgifs(block);
      }
    }

    return stats;
  }

  function markPostPlaceholder(root) {
    const host = postBodyHost(root);
    if (host && isPlaceholderText(textOf(host))) host.setAttribute('data-ru-placeholder', '1');
    try {
      root.querySelectorAll('shreddit-post-notice, faceplate-alert, [slot="post-notice"]').forEach((el) => {
        if (isPlaceholderText(textOf(el))) el.setAttribute('data-ru-placeholder', '1');
      });
    } catch (_e) { }
  }

  /* ────────────────────────── restore comments ───────────────────────── */

  function commentPermalink(c, id) {
    if (c && c.permalink) return 'https://www.reddit.com' + c.permalink;
    const pid = currentPostId();
    return pid ? `https://www.reddit.com/comments/${pid}/_/${id}/` : `https://www.reddit.com/comment/${id}/`;
  }

  // Reddit's tagline is "author • 24d ago"; the archive only has a Unix
  // timestamp, so reproduce the same narrow relative wording.
  function timeAgoText(ts) {
    const stamp = Number(ts) || 0;
    if (!stamp) return '';
    const sec = Math.max(0, Math.floor(Date.now() / 1000 - stamp));
    if (sec < 45) return 'just now';
    const min = Math.floor(sec / 60);
    if (min < 60) return min + 'm ago';
    const hr = Math.floor(min / 60);
    if (hr < 24) return hr + 'h ago';
    const day = Math.floor(hr / 24);
    if (day < 30) return day + 'd ago';
    const mo = Math.floor(day / 30);
    if (mo < 12) return mo + 'mo ago';
    return Math.floor(day / 365) + 'y ago';
  }

  function exactTimeText(ts) {
    const stamp = Number(ts) || 0;
    if (!stamp) return '';
    try { return new Date(stamp * 1000).toLocaleString(); } catch (_e) { return ''; }
  }

  function compactScore(n) {
    const v = Number(n);
    if (!Number.isFinite(v)) return '';
    const abs = Math.abs(v);
    if (abs >= 1000000) return (v / 1000000).toFixed(1).replace(/\.0$/, '') + 'm';
    if (abs >= 1000) return (v / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    return String(v);
  }

  function avatarHash(author) {
    const s = String(author || '');
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function defaultAvatarURL(author) {
    // Reddit ships eight default snoo illustrations; pick one deterministically
    // per author so the same deleted comment keeps the same colour/theme.
    return 'https://www.redditstatic.com/avatars/defaults/v2/avatar_default_' +
      (avatarHash(author) % 8) + '.png';
  }

  function archivedAvatarURL(c) {
    let raw = unescapeAmp(c && c.profile_img || '').trim();
    if (!raw) return '';
    if (raw.indexOf('//') === 0) raw = 'https:' + raw;
    raw = raw.replace(/^http:\/\//i, 'https://');
    return /^https:\/\//i.test(raw) && raw.length <= 1000 ? raw : '';
  }

  function ghostAvatarHTML(c) {
    const src = archivedAvatarURL(c) || defaultAvatarURL(c && c.author);
    const fallback = defaultAvatarURL(c && c.author);
    return `<span class="ru-inj-avatar" aria-hidden="true">` +
      `<img class="ru-inj-avatar-img" src="${esc(src)}" alt="" loading="lazy" decoding="async"` +
      ` referrerpolicy="no-referrer" data-ru-avatar-src="${esc(src)}" data-ru-avatar-fallback="${esc(fallback)}">` +
      `</span>`;
  }

  function attachAvatarFallbacks(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('img.ru-inj-avatar-img:not([data-ru-avatar-bound])').forEach((img) => {
      img.setAttribute('data-ru-avatar-bound', '1');
      const applyFallback = () => {
        const fallback = img.getAttribute('data-ru-avatar-fallback') || '';
        const current = img.getAttribute('src') || '';
        if (fallback && current !== fallback) img.src = fallback;
        else img.style.display = 'none';
      };
      // An already-cached 404 can finish before the listener is attached.
      if (img.complete && img.naturalWidth === 0) { applyFallback(); return; }
      img.addEventListener('error', applyFallback, { once: true });
    });
  }

  function ghostTimeHTML(c, link) {
    const stamp = Number(c && c.created_utc) || 0;
    const ago = timeAgoText(stamp);
    if (!ago) return '';
    const title = exactTimeText(stamp);
    return `<span class="ru-inj-dot" aria-hidden="true">•</span>` +
      `<a class="ru-inj-time" href="${esc(link)}" target="_blank" rel="noopener noreferrer"` +
      (title ? ` title="${esc(title)}"` : '') + `>${esc(ago)}</a>`;
  }

  // Old Reddit writes full units and puts the score before the timestamp.
  function timeAgoOldText(ts) {
    const stamp = Number(ts) || 0;
    if (!stamp) return '';
    const sec = Math.max(0, Math.floor(Date.now() / 1000 - stamp));
    if (sec < 45) return 'just now';
    const min = Math.floor(sec / 60);
    if (min < 60) return min + (min === 1 ? ' minute ago' : ' minutes ago');
    const hr = Math.floor(min / 60);
    if (hr < 24) return hr + (hr === 1 ? ' hour ago' : ' hours ago');
    const day = Math.floor(hr / 24);
    if (day < 30) return day + (day === 1 ? ' day ago' : ' days ago');
    const mo = Math.floor(day / 30);
    if (mo < 12) return mo + (mo === 1 ? ' month ago' : ' months ago');
    const yr = Math.floor(day / 365);
    return yr + (yr === 1 ? ' year ago' : ' years ago');
  }

  function ghostOldTimeHTML(c) {
    const stamp = Number(c && c.created_utc) || 0;
    if (!stamp) return '';
    const ago = timeAgoOldText(stamp);
    const title = exactTimeText(stamp);
    let iso = '';
    try { iso = new Date(stamp * 1000).toISOString(); } catch (_e) { }
    return `<time class="live-timestamp"` + (iso ? ` datetime="${iso}"` : '') +
      (title ? ` title="${esc(title)}"` : '') + `>${esc(ago)}</time>`;
  }

  function ghostOldScoreHTML(c) {
    if (!c || c.score == null || !Number.isFinite(Number(c.score))) return '';
    const v = Number(c.score);
    const exact = v.toLocaleString('en-US');
    const label = exact + (Math.abs(v) === 1 ? ' point' : ' points');
    return `<span class="score unvoted" title="${esc(label)}">${esc(label)}</span>`;
  }

  function ghostScoreHTML(c) {
    if (!c || c.score == null || !Number.isFinite(Number(c.score))) return '';
    const v = Number(c.score);
    // One Reddit-style upvote icon instead of an up/down pair.  The compact
    // score stays visible; hovering the group exposes the exact archived karma.
    const exact = v.toLocaleString('en-US');
    const label = TXT.score + ': ' + exact;
    const arrow = `<svg class="ru-inj-karma-ico" viewBox="0 0 20 20" aria-hidden="true">` +
      `<path d="M10 2.8 3.4 9.4h3.9v7.8h5.4V9.4h3.9L10 2.8z"/></svg>`;
    return `<span class="ru-inj-votes" title="${esc(label)}" aria-label="${esc(label)}" data-ru-karma="${esc(exact)}">` +
      arrow + `<span class="ru-inj-score">${esc(compactScore(v))}</span></span>`;
  }

  function insertCommentBody(el, c, id, old) {
    if (S.doneBodies.has(id)) return 0;
    if (scopedQuery(el, `[data-ru-comment="${id}"]`).length) { S.doneBodies.add(id); return 0; }

    const body = bodyHTMLFrom(c, 'body');
    if (!body) return 0;

    const block = document.createElement('div');
    block.className = 'ru-restored-block';
    block.setAttribute('data-ru-restored', '1');
    block.setAttribute('data-ru-comment', id);
    // The native tagline above already shows the author (and, when the author
    // was deleted, restoreComment() has just replaced it in place).  Repeating
    // the name here produced "username twice"; keep only a tiny restore mark.
    block.innerHTML = `<div class="ru-meta">↺ ${TXT.restored}</div><div class="md">${body}</div>`;

    if (old) {
      const entry = oldEntry(el) || el;
      // Deleted old-Reddit comments wrap the placeholder in
      // <div class="usertext grayed"><div class="usertext-body">; a direct
      // child query misses it, leaving the native "[removed]" text visible
      // above the restored body.  commentBodyHost() knows both shapes.
      const host = commentBodyHost(el) || entry.querySelector(':scope > .usertext-body');
      if (host) {
        host.setAttribute('data-ru-placeholder', '1');
        // Put the restored body after the whole form, not inside .grayed:
        // that class dims every descendant on old Reddit.
        const anchor = host.closest('.usertext') || host;
        anchor.insertAdjacentElement('afterend', block);
      } else {
        const tagline = entry.querySelector(':scope > .tagline');
        if (tagline) tagline.insertAdjacentElement('afterend', block);
        else entry.insertBefore(block, entry.firstChild);
      }
    } else {
      const host = commentBodyHost(el);
      if (el.tagName === 'SHREDDIT-COMMENT') block.setAttribute('slot', 'comment');
      if (host) {
        host.setAttribute('data-ru-placeholder', '1');
        host.insertAdjacentElement('afterend', block);
      } else {
        el.appendChild(block);
      }
    }

    S.doneBodies.add(id);
    S.bodyOwner.set(id, el);
    S.stateCache.delete(el);
    attachMediaFailureHandlers(block);
    resolveRedgifs(block);
    return 1;
  }

  function restoreComment(el, c, want) {
    const id = normId(c && c.id);
    if (!id || !el || !el.isConnected) return { authors: 0, bodies: 0 };
    let authors = 0, bodies = 0;

    if (want && want.author && !S.doneAuthors.has(id) && commentAuthorDeleted(el) && c.author && !isDeletedAuthor(c.author)) {
      const a = commentAuthorEl(el);
      if (a) authors += applyAuthor(a, c.author, id);
      if (el.getAttribute && isDeletedAuthor(el.getAttribute('author'))) {
        // Record the attribute too: Reddit reads `author` on shreddit-comment
        // for menu/link behaviour, and without a splice the original view kept
        // showing the restored name even though the visible text reverted.
        S.splices.authors.push({
          id, el, attr: 'author', origText: el.getAttribute('author'), origHref: '',
          origClass: el.className || '', origAuthorAttr: el.getAttribute('author'),
          newAuthorAttr: c.author, newText: c.author, newHref: ''
        });
        el.setAttribute('author', c.author);
        if (!a) authors++;
      }
      if (authors) {
        S.doneAuthors.add(id);
        S.stateCache.delete(el);
        // keep screen-reader labels in sync with the restored author
        const al = el.getAttribute && el.getAttribute('arialabel');
        if (al && /\[deleted\]/i.test(al)) el.setAttribute('arialabel', al.replace(/\[deleted\]/gi, c.author));
      }
    }

    if (want && want.body && !S.doneBodies.has(id) && commentBodyDeleted(el)) {
      bodies += insertCommentBody(el, c, id, isOldNode(el));
    }

    // Do not add to S.stats here: restorePlaceholders() returns these counts
    // and pass() accumulates them into commentAuthors. The old direct write
    // counted every restored comment author twice in the status pill.
    return { authors, bodies };
  }

  /* ─────────────────────────── tree containers ────────────────────────── */

  let replyMetrics = null;

  // Reddit nests comments in a CSS grid whose first track holds the thread
  // line (24/32px, 1px bar) and draws a small curved elbow on every child of a
  // children container.  Copy those real metrics so restored subtrees line up
  // with the native indentation, lines and connectors pixel-for-pixel.
  function measureReplyTree() {
    if (replyMetrics && replyMetrics.gen === S.gen) return replyMetrics;
    const m = { gen: S.gen, col: 0, barW: 0, barBg: '' };
    try {
      let real = document.querySelector('#comment-children');
      for (let hop = 0; real && hop < 4 && !m.col; hop++) {
        const first = (getComputedStyle(real).gridTemplateColumns || '').split(/\s+/)[0];
        const n = parseFloat(first);
        if (n >= 12 && n <= 80) m.col = Math.round(n);
        else real = real.parentElement;
      }
    } catch (_e) { }
    try {
      const line = document.querySelector('.ssr-thread-line');
      if (line) {
        const ps = getComputedStyle(line, '::before');
        const w = parseFloat(ps.width);
        if (w > 0 && w <= 6) m.barW = w;
        if (ps.backgroundColor && ps.backgroundColor !== 'rgba(0, 0, 0, 0)') m.barBg = ps.backgroundColor;
      }
    } catch (_e) { }
    if (m.col) {
      try { document.documentElement.style.setProperty('--ru-root-col', m.col + 'px'); } catch (_e) { }
    }
    replyMetrics = m;
    return m;
  }

  // One ghost = one mini comment grid: [line column | content column], with a
  // replies grid inside spanning both columns (children land in column 2).
  function refreshTreeMetrics() {
    const prev = replyMetrics;
    replyMetrics = null;
    const m = measureReplyTree();
    const colChanged = !prev || prev.col !== m.col;
    for (const n of S.injected.values()) {
      if (!n.isConnected || n.classList.contains('thing')) continue;
      if (colChanged) {
        applyTreeMetrics(n);
      } else {
        if (m.barW) n.style.setProperty('--ru-bar-w', m.barW + 'px');
        if (m.barBg) n.style.setProperty('--ru-line', m.barBg);
      }
    }
  }

  function watchTheme() {
    const refresh = () => {
      try { refreshTreeMetrics(); } catch (_e) { }
    };
    try {
      new MutationObserver(() => { soon(refresh, 80); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] });
    } catch (_e) { }
    try {
      const mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
      if (mq && typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', () => { soon(refresh, 80); });
      }
    } catch (_e) { }
    // Reddit switches its thread column from 24px to 32px at a breakpoint.
    // Refresh the copied metrics when the viewport crosses it, otherwise a
    // restored avatar/elbow keeps the old width while live comments resize.
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resizeTimer = null;
        refresh();
        queueAllStripEnds(true);
      }, 140);
    });
    try {
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => queueAllStripEnds(true)).catch(() => { });
      }
    } catch (_e) { }
  }

  function applyTreeMetrics(el) {
    const m = measureReplyTree();
    const col = m.col || 24;
    el.style.setProperty('--ru-col', col + 'px');
    el.style.setProperty('--ru-line-x', (col / 2 - 0.5) + 'px');
    el.style.setProperty('--ru-curve-x', (-(col / 2 + 0.5)) + 'px');
    // Desktop Reddit draws the child connector with
    //   inset-inline-start: -(col/2 + 0.5)
    //   width: col/2 + 0.5
    // so it starts on the parent's thread bar and ends exactly at the child's
    // avatar left edge (12.5px at 24, 16.5px at 32).  Only the "more replies"
    // row gets the extra 8px; comments do not.  The old +8.5 here made the
    // elbow overlap the avatar and look disconnected from the child line.
    el.style.setProperty('--ru-curve-w', (col / 2 + 0.5) + 'px');
    if (m.barW) el.style.setProperty('--ru-bar-w', m.barW + 'px');
    if (m.barBg) el.style.setProperty('--ru-line', m.barBg);
  }

  function oldChildContainer(el) {
    let child = null;
    for (const kid of el.children) {
      if (kid.classList && kid.classList.contains('child')) { child = kid; break; }
    }
    if (!child) {
      child = document.createElement('div');
      child.className = 'child';
      const entry = oldEntry(el);
      if (entry && entry.nextSibling) el.insertBefore(child, entry.nextSibling);
      else el.appendChild(child);
    }
    let sitetable = null;
    for (const kid of child.children) {
      if (kid.classList && kid.classList.contains('sitetable')) { sitetable = kid; break; }
    }
    if (!sitetable) {
      sitetable = document.createElement('div');
      sitetable.className = 'sitetable listing';
      child.appendChild(sitetable);
    }
    return sitetable;
  }

  function childContainerOf(el) {
    if (!el) return null;
    if (isOldNode(el) || (el.matches && el.matches('.thing.comment'))) return oldChildContainer(el);

    if (el.classList && el.classList.contains('ru-inj')) {
      let replies = el.__ruChildren;
      if (!replies || replies.parentElement !== el) {
        replies = null;
        for (const kid of el.children) {
          if (kid.classList && kid.classList.contains('ru-inj-replies')) { replies = kid; break; }
        }
        if (!replies) {
          replies = document.createElement('div');
          replies.className = 'ru-inj-replies';
          el.appendChild(replies);
        }
        el.__ruChildren = replies;
      }
      return replies;
    }

    let slot = null;
    for (const kid of el.children) {
      if (kid.id === 'comment-children' || kid.getAttribute('slot') === 'children') { slot = kid; break; }
    }
    if (slot) return slot;

    const scoped = scopedQuery(el, '#comment-children, [slot="children"]');
    if (scoped.length) return scoped[0];

    slot = document.createElement('div');
    slot.id = 'comment-children';
    slot.className = 'contents';
    let actions = null;
    for (const kid of el.children) {
      if (kid.getAttribute('slot') === 'post-comment-actions' ||
        kid.tagName === 'SHREDDIT-COMMENT-ACTION-ROW' ||
        (kid.classList && kid.classList.contains('comment-actions'))) { actions = kid; break; }
    }
    if (actions) el.insertBefore(slot, actions);
    else el.appendChild(slot);
    return slot;
  }

  const TRAILING_SELECTOR = '.morechildren, .more-replies, .more-comments-partial, .more-comments-link, .fold-more, [data-more-replies-link], shreddit-comment[data-more], button.more-comments, .comment-more, [slot="more-comments"], shreddit-comment-more-comments';
  // Only rows that load *more replies inline*.  "Continue this thread" is a
  // navigation to a different page and must never be hidden.
  const MORE_REPLIES_SELECTOR = 'shreddit-comment-more-comments, shreddit-comment[data-more], .morechildren, .more-replies, .more-comments-partial, .more-comments-link, [data-more-replies-link], button.more-comments, [slot="more-comments"]';
  const TREE_SELECTOR = 'shreddit-comment-tree, #comment-tree, [data-testid="comment-tree"]';

  // New Reddit renders the inline loader as
  // <faceplate-partial><div><button>N more replies</button></div></faceplate-partial>
  // inside #comment-children; there is no shreddit-comment-more-comments
  // element at all.  Query both shapes, then decide by text so an unrelated
  // partial (avatar, media) is not mistaken for a row.
  const MORE_ROW_QUERY = MORE_REPLIES_SELECTOR + ', faceplate-partial';

  function isInlineMoreRow(node) {
    if (!isEl(node)) return false;
    if (isContinueThreadLink(node)) return false;
    if (node.matches && node.matches(MORE_REPLIES_SELECTOR)) return true;
    if (node.tagName === 'FACEPLATE-PARTIAL' || node.tagName === 'BUTTON') {
      const t = textOf(node);
      if (/continue this thread/i.test(t)) return false;
      return /more repl|more comment|load more/i.test(t);
    }
    return false;
  }

  function isTrailingAffordance(node) {
    if (!isEl(node)) return false;
    if (node.matches && node.matches(TRAILING_SELECTOR)) return true;
    if (node.tagName === 'FACEPLATE-PARTIAL' && /more repl|more comment/i.test(node.textContent || '')) return true;
    return (node.tagName === 'BUTTON' || node.tagName === 'A') && /more repl|view more|load more|continue this thread|more comment/i.test(node.textContent || '');
  }

  // A genuine "continue this thread" link navigates to a separate page.  Text
  // alone is not enough: an inline loader can read "Continue this thread ·
  // 2 more replies" and would then be skipped, reopening the duplicate hole.
  function isContinueThreadLink(node) {
    if (!isEl(node) || node.tagName !== 'A' || !node.hasAttribute('href')) return false;
    if (node.hasAttribute('data-more') || node.hasAttribute('data-more-replies-link')) return false;
    if (node.matches && node.matches('.more-comments-partial, shreddit-comment-more-comments, [slot="more-comments"], button.more-comments')) return false;
    return /continue this thread/i.test(textOf(node));
  }

  // The reply container a row or comment belongs to.
  function isReplyContainer(node) {
    if (!isEl(node)) return false;
    if (node.id === 'comment-children') return true;
    if (node.getAttribute && node.getAttribute('slot') === 'children') return true;
    return !!(node.classList && node.classList.contains('ru-inj-replies'));
  }

  // A wrapper element (for example Reddit's actions row) that holds this
  // container's own "more replies" row rather than a nested comment's row.
  // A row wrapped one level deeper (for example in Reddit's actions element)
  // still belongs to this container.  Only a non-comment wrapper can hold its
  // parent's row, so comments are skipped: scanning a whole comment subtree
  // for a row on every pass would cost O(n²) on a large thread.
  function mayOwnMoreRow(node) {
    if (!isEl(node)) return false;
    if (node.tagName === 'SHREDDIT-COMMENT') return false;
    if (node.matches && node.matches('.thing.comment')) return false;
    if (node.hasAttribute && (node.hasAttribute('data-ru-injected') || node.hasAttribute('data-ru-comment'))) return false;
    return true;
  }

  function ownsMoreRow(node, container) {
    if (!isEl(node) || node === container || !node.querySelectorAll) return false;
    let rows = [];
    try { rows = [...node.querySelectorAll(MORE_ROW_QUERY)]; } catch (_e) { return false; }
    for (const row of rows) {
      if (!isInlineMoreRow(row)) continue;
      let el = row.parentElement;
      let own = null;
      let guard = 0;
      while (el && el !== container && guard++ < 40) {
        if (isReplyContainer(el)) { own = el; break; }
        el = el.parentElement;
      }
      if (!own) return true;
    }
    return false;
  }

  // The reply container a "more replies" row loads into.
  function rowReplyContainer(row) {
    let el = row && row.parentElement;
    let guard = 0;
    while (el && guard++ < 64) {
      if (isReplyContainer(el)) return el;
      el = el.parentElement;
    }
    return null;
  }

  // The comment element a row or a reply container belongs to.  A row inside
  // the comment (for example Reddit's actions element) belongs to that comment
  // even when it is not inside the comment's reply container.
  function owningComment(node) {
    let el = node;
    let guard = 0;
    while (el && guard++ < 64) {
      if (!isEl(el)) return null;
      if (el.matches && (el.matches('shreddit-comment') || el.matches('.thing.comment'))) return el;
      if (el.hasAttribute && (el.hasAttribute('data-ru-injected') || el.hasAttribute('data-ru-comment'))) return el;
      if (el === document.body) return null;
      el = el.parentElement;
    }
    return null;
  }

  // Precompute the comment each real (non-navigation) more row belongs to.
  // Attributing a row to its comment rather than to every DOM ancestor avoids
  // two failures: a row whose text mentions "continue this thread" is skipped,
  // and a wrapper shared by sibling comments cannot make every branch wait.
  function collectMoreBranch() {
    const ctx = { owners: new Set(), topLevel: false, tree: document.querySelector(TREE_SELECTOR) };
    if (isOldRedditDoc()) return ctx;
    let rows = [];
    try { rows = [...document.querySelectorAll(MORE_ROW_QUERY)]; } catch (_e) { return ctx; }
    for (const row of rows) {
      if (!row || !row.isConnected) continue;
      if (!isInlineMoreRow(row)) continue;
      const owner = owningComment(row);
      if (owner) ctx.owners.add(owner);
      else ctx.topLevel = true;
    }
    return ctx;
  }

  // A "more replies" row under a parent hides that parent's whole branch, not
  // only its direct children: a missing reply under a loaded child (c2 > c4)
  // is still behind the row rendered under c1.  Walk up through the comment
  // ancestors so a partial archive waits for the expansion that will load it.
  function hasMoreRowInBranch(container, includeTopLevel, ctx) {
    const c = ctx || collectMoreBranch();
    let el = container;
    let guard = 0;
    while (el && guard++ < 48) {
      if (c.owners.has(el)) return true;
      if (el === c.tree || (el.matches && el.matches(TREE_SELECTOR)) || el === document.body) {
        // A row at the listing root belongs to the listing, not to this
        // reply's branch.  Only a top-level candidate has to wait for it.
        return !!includeTopLevel && c.topLevel;
      }
      el = el.parentElement;
    }
    return false;
  }

  // After a click Reddit removes the row and renders the branch in separate
  // mutations.  Keep injection closed for that window so an archived comment
  // cannot appear as a ghost just before Reddit inserts the real one.  A quiet
  // period after the last mutation extends the window, up to a hard cap.
  function branchLoading(container) {
    if (!S.moreLoading.size) return false;
    const now = Date.now();
    let el = container;
    let guard = 0;
    while (el && guard++ < 40) {
      const st = S.moreLoading.get(el);
      if (st) {
        if (st.exp > now) return true;
        S.moreLoading.delete(el);
      }
      el = el.parentElement;
    }
    return false;
  }

  function touchMoreLoading(node) {
    if (!S.moreLoading.size || !isEl(node)) return;
    const now = Date.now();
    let el = node;
    let guard = 0;
    while (el && guard++ < 48) {
      const st = S.moreLoading.get(el);
      if (st) {
        st.exp = Math.min(st.until, Math.max(st.exp, now + 500));
        return;
      }
      el = el.parentElement;
    }
  }

  function gridColumnForContainer(container) {
    if (!container) return '';
    if (container.classList && container.classList.contains('ru-inj-replies')) return '2';
    try {
      let holder = container;
      let guard = 0;
      while (holder && guard++ < 8 && getComputedStyle(holder).display === 'contents') {
        holder = holder.parentElement;
      }
      const cs = holder ? getComputedStyle(holder) : null;
      if (cs && cs.display === 'grid' && cs.gridTemplateColumns.split(' ').filter(Boolean).length >= 2) return '2';
    } catch (_e) { }
    return '';
  }

  function applyGridColumn(container, node) {
    if (!container || !node || !node.style || node.style.gridColumnStart) return;
    const gc = gridColumnForContainer(container);
    if (gc) node.style.gridColumnStart = gc;
  }

  function applyGridColumnToChildren(container, root) {
    if (!root) return;
    const nodes = root.nodeType === 11 ? root.children : [root];
    // Most callers already positioned the node; asking the layout engine again
    // here would force one synchronous recalc per inserted node.
    if (![...nodes].some((el) => el && el.style && !el.style.gridColumnStart)) return;
    const gc = gridColumnForContainer(container);
    if (!gc) return;
    for (const el of nodes) {
      if (el && el.style && !el.style.gridColumnStart) el.style.gridColumnStart = gc;
    }
  }

  function revealLazyChildren(container) {
    if (!container || !container.classList || !container.classList.contains('hidden')) return;
    let owner = null;
    try { owner = container.closest('shreddit-comment'); } catch (_e) { }
    if (!owner) return;
    // Note: no check for a closed <details> here. That element already hides
    // the whole branch while collapsed; opening the container now means the
    // restored replies are visible as soon as the user expands the comment.
    try {
      container.classList.remove('hidden');
      container.removeAttribute('hidden');
      container.setAttribute('data-ru-revealed', '1');
      // The container was display:none while the ghosts were created, so their
      // grid-column probe came back empty and they auto-placed into the 32 px
      // gutter. The grid only becomes measurable now: put them in column 2.
      const gc = gridColumnForContainer(container);
      if (gc) {
        for (const child of container.children) {
          if (child.hasAttribute && child.hasAttribute('data-ru-injected') && !child.style.gridColumnStart) {
            child.style.gridColumnStart = gc;
          }
        }
      }
      // Reddit renders an extra fold-more row only while this container is
      // hidden; once it is open, that row duplicates the in-container loader.
      const fold = container.nextElementSibling;
      if (fold && fold.classList && fold.classList.contains('fold-more') && !fold.hasAttribute('data-ru-fold-hidden')) {
        fold.style.setProperty('display', 'none', 'important');
        fold.setAttribute('data-ru-fold-hidden', '1');
      }
    } catch (_e) { }
  }

  /* ───────────────────── restored threadline connectors ────────────────── */
  // Reddit only reveals a comment's own threadline when it knows the comment
  // has a reply.  A restored ghost is invisible to that logic, so a live
  // parent gets its native .ssr-thread-line unhidden.  Native Reddit already
  // has the right stop mechanism: only the *last* direct reply owns an opaque
  // full-height .branchline strip in the parent gutter, so the line is visible
  // beside earlier replies and ends at the last reply's elbow.  We copy that
  // pattern: stale strips on formerly-last native replies are made transparent,
  // ghosts paint the same strip from their own top, and a native reply with no
  // strip gets a CSS fallback.  No per-parent measurement is involved (the old
  // approach forced a layout of the entire 50k-node thread and added ~2.4 s of
  // long tasks).

  function isDirectReplyChild(kid) {
    if (!isEl(kid)) return false;
    if (kid.hasAttribute && kid.hasAttribute('data-ru-injected')) return true;
    if (kid.tagName !== 'SHREDDIT-COMMENT') return false;
    // "More replies" affordances are shreddit-comment elements too. Treating
    // one as the last real reply shortened threadlines to the loader and left
    // the mask on the real last ghost.
    return !isTrailingAffordance(kid);
  }

  function directReplyChildren(container) {
    const out = [];
    if (!container) return out;
    for (const kid of container.children) {
      if (isDirectReplyChild(kid)) out.push(kid);
    }
    return out;
  }

  function nativeBranchlineOf(node) {
    if (!node || node.tagName !== 'SHREDDIT-COMMENT') return null;
    for (const kid of node.children) {
      if (kid.classList && kid.classList.contains('branchline')) return kid;
    }
    return null;
  }

  /* ── physical threadline ends ─────────────────────────────────────────────
     Reddit's native .threadline-strip and .ssr-thread-line span the whole
     subtree.  Native Reddit only lets the child strip cover the parent strip
     below the child's elbow because the child has its own strip.  Restored
     children need the same mechanism, but the parent strip must also be
     physically shortened: a mask or a click redirect leaves the parent strip
     rect extending below the elbow, which is not what native Reddit does.

     For every parent with direct replies we measure once:
       offset = owner.bottom - lastChild.top
     and set that as the inline `bottom` of BOTH the native click strip and
     the visible line (or the ghost's .ru-inj-line).  The last child then owns
     everything below its elbow through its own strip. */

  function stripOwnerOf(container) {
    if (!container || !container.classList) return null;
    if (container.classList.contains('ru-inj-replies')) {
      const owner = container.parentElement;
      return owner && owner.classList && owner.classList.contains('ru-inj') ? owner : null;
    }
    const owner = container.closest ? container.closest('shreddit-comment') : null;
    return owner && !isOldNode(owner) ? owner : null;
  }

  function lastStripChild(container) {
    let last = null;
    if (!container) return null;
    for (const kid of container.children) {
      // A "more replies" row owns an elbow like any other child.  Stopping the
      // parent line at the last real reply left the row's elbow detached.  A
      // row wrapped in an actions element is represented by that wrapper.
      if (isDirectReplyChild(kid) || (isEl(kid) && isTrailingAffordance(kid)) ||
        (mayOwnMoreRow(kid) && ownsMoreRow(kid, container))) last = kid;
    }
    return last;
  }

  // A parent's own line/strip is inside its <details>; a nested reply owns its
  // own copy. The old unscoped fallback could grab the descendant's node and
  // write the parent's measured bottom onto it, visibly breaking threadlines.
  function ownedDescendant(owner, selector) {
    if (!owner || !owner.querySelectorAll) return null;
    for (const el of owner.querySelectorAll(selector)) {
      if (el.closest && el.closest('shreddit-comment') === owner) return el;
    }
    return null;
  }

  function stripLineOf(owner) {
    if (!owner || !owner.querySelector) return null;
    if (owner.classList.contains('ru-inj')) return owner.querySelector(':scope > .ru-inj-line');
    return ownedDescendant(owner, '.ssr-thread-line');
  }

  function stripElementOf(owner) {
    if (!owner || !owner.querySelector || owner.classList.contains('ru-inj')) return null;
    return ownedDescendant(owner, '.threadline-strip');
  }

  function observeStripTarget(el, container) {
    if (!el || !el.nodeType || !S.stripIO || !el.closest) return;
    if (!S.stripIOMap) S.stripIOMap = new WeakMap();
    let set = S.stripIOMap.get(el);
    if (!set) {
      set = new Set();
      S.stripIOMap.set(el, set);
    }
    if (set.has(container)) return;
    set.add(container);
    try { S.stripIO.observe(el); } catch (_e) { }
  }

  /* Height changes are not always visible to the intersection observer (a
     restored body can grow while its elbow stays on screen).  A resize
     observer on the shortened owner catches every layout change below it:
     the offset is recomputed whenever the owner's border-box height moves.
     The size snapshot suppresses the initial delivery, so this costs nothing
     until something actually changes. */
  function bindStripResizeObserver() {
    if (S.stripRO || isOldRedditDoc() || typeof ResizeObserver !== 'function') return;
    S.stripROMap = new WeakMap();
    S.stripROSize = new WeakMap();
    S.stripRO = new ResizeObserver((entries) => {
      let queued = false;
      for (const entry of entries) {
        const set = S.stripROMap.get(entry.target);
        if (!set || !set.size) continue;
        const box = entry.borderBoxSize && entry.borderBoxSize[0];
        const h = box ? box.blockSize : entry.contentRect.height;
        const prev = S.stripROSize.get(entry.target);
        if (prev != null && Math.abs(prev - h) < 0.5) continue;
        S.stripROSize.set(entry.target, h);
        for (const container of set) {
          if (container && container.isConnected) {
            queueStripEnd(container, true);
            queued = true;
          }
        }
      }
      if (queued) scheduleStripFlush();
    });
  }

  function observeStripResize(owner, container, height) {
    if (!S.stripRO || !owner || !owner.nodeType) return;
    let set = S.stripROMap.get(owner);
    if (!set) {
      set = new Set();
      S.stripROMap.set(owner, set);
    }
    if (height != null) S.stripROSize.set(owner, height);
    if (set.has(container)) return;
    set.add(container);
    try { S.stripRO.observe(owner); } catch (_e) { }
  }

  function unobserveStripResize(owner, container) {
    if (!S.stripRO || !owner) return;
    const set = S.stripROMap && S.stripROMap.get(owner);
    if (!set) return;
    set.delete(container);
    if (!set.size) {
      try { S.stripRO.unobserve(owner); } catch (_e) { }
      S.stripROMap.delete(owner);
      S.stripROSize.delete(owner);
    }
  }

  function bindStripEndObserver() {
    if (S.stripIO || isOldRedditDoc() || typeof IntersectionObserver !== 'function') return;
    S.stripIOMap = new WeakMap();
    S.stripIO = new IntersectionObserver((entries) => {
      let queued = false;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const set = S.stripIOMap.get(entry.target);
        if (!set) continue;
        for (const container of set) {
          if (container && container.isConnected) {
            // Sticky: once measured, later passes may reapply the cached
            // offset without a layout read; the resize observer keeps it
            // accurate.  Containers that were never near stay unmeasured,
            // so a 4.5k thread never pays for 4.5k strip measurements.
            container.__ruNear = true;
            queueStripEnd(container, true);
            queued = true;
          }
        }
      }
      if (queued) scheduleStripFlush();
    }, { rootMargin: '240px 0px', threshold: 0 });
  }

  function reapplyStripEnd(container, cached) {
    if (!cached || !cached.owner || !cached.owner.isConnected) return false;
    // Offscreen containers keep their last measured value without touching
    // style; the intersection observer re-queues when they come back.
    if (S.stripIO && container.__ruNear !== true) return true;
    const line = stripLineOf(cached.owner);
    if (!line || line !== cached.line || !line.isConnected) {
      queueStripEnd(container, true);
      return false;
    }
    const px = cached.offset + 'px';
    if (line.style.getPropertyValue('bottom') !== px) line.style.setProperty('bottom', px, 'important');
    if (cached.strip) {
      if (!cached.strip.isConnected) {
        queueStripEnd(container, true);
        return false;
      }
      if (cached.strip.style.getPropertyValue('bottom') !== px) {
        cached.strip.style.setProperty('bottom', px, 'important');
      }
    }
    if (cached.last) cached.last.classList.add('ru-strip-ended');
    return true;
  }

  function queueStripEnd(container, force, knownLast) {
    if (!container || isOldRedditDoc()) return;
    const owner = stripOwnerOf(container);
    const last = knownLast || lastStripChild(container);
    if (!owner || !last) {
      resetStripEnd(container);
      return;
    }
    observeStripTarget(owner, container);
    observeStripTarget(last, container);
    // Nothing visible can depend on a strip that is far outside the viewport.
    // Defer it until the intersection observer reports the owner (or the last
    // reply) near the viewport; otherwise a 4.5k thread would measure and
    // write every parent strip during injection.
    if (S.stripIO && container.__ruNear !== true) return;
    const cached = S.stripEnds.get(container);
    if (!force && cached && cached.owner === owner && cached.last === last) {
      reapplyStripEnd(container, cached);
      return;
    }
    S.stripQueue.add(container);
    scheduleStripFlush();
  }

  function scheduleStripFlush() {
    if (S.stripFlush) return;
    S.stripFlush = soon(flushStripEnds, 40);
  }

  function applyStripEnd(r) {
    const px = r.offset + 'px';
    r.line.style.setProperty('bottom', px, 'important');
    r.line.setAttribute('data-ru-strip-bottom', String(r.offset));
    if (r.strip) {
      r.strip.style.setProperty('bottom', px, 'important');
      r.strip.setAttribute('data-ru-strip-bottom', String(r.offset));
    }
    r.last.classList.add('ru-strip-ended');
    r.last.classList.remove('ru-branch-mask');
    const prev = S.stripEnds.get(r.container);
    if (prev && prev.owner && prev.owner !== r.owner) unobserveStripResize(prev.owner, r.container);
    if (prev && prev.last && prev.last !== r.last) prev.last.classList.remove('ru-strip-ended');
    S.stripEnds.set(r.container, {
      owner: r.owner, last: r.last, offset: r.offset, line: r.line, strip: r.strip
    });
    observeStripResize(r.owner, r.container, r.ownerH);
  }

  function resetStripEnd(container) {
    const cached = S.stripEnds.get(container);
    if (!cached) return;
    if (cached.owner) unobserveStripResize(cached.owner, container);
    if (cached.line) {
      cached.line.style.removeProperty('bottom');
      cached.line.removeAttribute('data-ru-strip-bottom');
    }
    if (cached.strip) {
      cached.strip.style.removeProperty('bottom');
      cached.strip.removeAttribute('data-ru-strip-bottom');
    }
    if (cached.last) cached.last.classList.remove('ru-strip-ended');
    S.stripEnds.delete(container);
  }

  function flushStripEnds() {
    S.stripFlush = 0;
    if (isOldRedditDoc()) { S.stripQueue.clear(); return; }
    const batch = [];
    while (S.stripQueue.size && batch.length < 160) {
      const c = S.stripQueue.values().next().value;
      S.stripQueue.delete(c);
      batch.push(c);
    }
    const reads = [];
    for (const container of batch) {
      if (!container || !container.isConnected) {
        resetStripEnd(container);
        continue;
      }
      if (S.stripIO && container.__ruNear !== true) continue;
      const owner = stripOwnerOf(container);
      const last = lastStripChild(container);
      if (!owner || !last || !owner.isConnected || !last.isConnected) {
        resetStripEnd(container);
        continue;
      }
      const line = stripLineOf(owner);
      if (!line || !line.isConnected) {
        resetStripEnd(container);
        continue;
      }
      const strip = stripElementOf(owner);
      const orect = owner.getBoundingClientRect();
      const lrect = last.getBoundingClientRect();
      if (orect.height <= 0 || lrect.height <= 0) continue;
      reads.push({
        container, owner, last, line, strip,
        ownerH: orect.height,
        offset: Math.max(0, orect.bottom - lrect.top)
      });
    }
    for (const r of reads) applyStripEnd(r);
    if (S.stripQueue.size) scheduleStripFlush();
  }

  function queueStripEndsForNode(node) {
    if (!node || !node.closest || isOldRedditDoc()) return;
    let comment = node.closest('shreddit-comment, .ru-inj');
    const seen = new Set();
    while (comment) {
      const parent = comment.parentElement;
      if (parent && parent.classList &&
        (parent.classList.contains('ru-inj-replies') || parent.id === 'comment-children')) {
        if (!seen.has(parent)) {
          seen.add(parent);
          queueStripEnd(parent, true);
        }
      }
      const own = replyContainerOf(comment);
      if (own && !seen.has(own)) {
        seen.add(own);
        queueStripEnd(own, true);
      }
      comment = parent && parent.closest ? parent.closest('shreddit-comment, .ru-inj') : null;
    }
  }

  function queueAllStripEnds(force) {
    if (isOldRedditDoc()) return;
    for (const container of S.lineParents.values()) {
      if (container && container.isConnected) queueStripEnd(container, !!force);
    }
  }

  function replyContainerOf(comment) {
    if (!comment || !comment.querySelector) return null;
    if (comment.classList && comment.classList.contains('ru-inj')) {
      return comment.querySelector(':scope > .ru-inj-replies');
    }
    // scopedQuery rejects a nested reply's container, which the previous
    // unscoped fallback accepted.
    const found = scopedQuery(comment, '#comment-children, [slot="children"]');
    return found.length ? found[0] : null;
  }

  /* Some embedded browsers never run the rendering lifecycle for a tab that
     looks visible, so IntersectionObserver never fires.  Sample the actual
     viewport instead: walk up from the elements under a few points in the
     thread and mark the comment containers they belong to as near.  This is
     O(points x depth), independent of thread size, and it also supplies the
     scroll trigger on browsers where IO works. */
  function sweepVisibleStrips() {
    if (isOldRedditDoc() || !S.lineParents.size) return;
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    if (vh <= 0) return;
    S.stripScrollY = window.scrollY || 0;
    S.stripScrollH = vh;
    const first = document.querySelector('shreddit-comment, .ru-inj');
    const fr = first ? first.getBoundingClientRect() : null;
    const xs = [];
    if (fr) {
      xs.push(fr.left + 8, fr.left + Math.min(160, Math.max(24, fr.width / 2)));
    }
    xs.push(Math.min(window.innerWidth - 2, Math.max(2, (window.innerWidth || 1200) / 2)));
    const seen = new Set();
    const note = (container) => {
      if (!container || !container.isConnected || seen.has(container)) return;
      seen.add(container);
      container.__ruNear = true;
      queueStripEnd(container, true);
    };
    const step = Math.max(120, Math.floor(vh / 6));
    const ys = [];
    for (let y = 4; y < vh - 4; y += step) ys.push(y);
    ys.push(vh - 4);
    for (const y of ys) {
      for (const x of xs) {
        let el = null;
        try { el = document.elementFromPoint(x, y); } catch (_e) { el = null; }
        let node = el;
        let guard = 0;
        while (node && node !== document.body && guard++ < 48) {
          if (node.tagName === 'SHREDDIT-COMMENT' ||
            (node.classList && node.classList.contains('ru-inj'))) {
            note(replyContainerOf(node));
            const parent = node.parentElement;
            if (parent && parent.classList &&
              (parent.classList.contains('ru-inj-replies') || parent.id === 'comment-children')) {
              note(parent);
            }
          }
          node = node.parentElement;
        }
      }
    }
  }

  function markLastThreadChild(container, force) {
    if (!container || !container.children || isOldRedditDoc()) return;
    let visualLast = null;
    for (const kid of container.children) {
      if (!isEl(kid)) continue;
      // A native "more replies" row draws an elbow of its own and is visually
      // the last child.  Marking the last *comment* as the line end masked the
      // parent gutter above the row, detaching the row's connector.  The line
      // must end at whatever child really comes last, including a row wrapped
      // inside an actions element.
      if (isDirectReplyChild(kid) || isTrailingAffordance(kid) ||
        (mayOwnMoreRow(kid) && ownsMoreRow(kid, container))) visualLast = kid;
    }
    for (const kid of container.children) {
      if (!kid.classList) continue;
      if (isTrailingAffordance(kid)) {
        kid.classList.remove('ru-strip-ended', 'ru-branch-mask', 'ru-branch-off');
        kid.classList.toggle('ru-last-thread-child', kid === visualLast);
        continue;
      }
      const isLast = kid === visualLast;
      kid.classList.toggle('ru-last-thread-child', isLast);
      if (!isLast) kid.classList.remove('ru-strip-ended');
      if (kid.tagName !== 'SHREDDIT-COMMENT') {
        kid.classList.remove('ru-branch-mask');
        continue;
      }
      // Only the visual last child hides the parent line.  A native comment
      // that used to be last keeps a full-height opaque .branchline until a
      // restored reply or a "more replies" row follows it; turn that stale
      // strip off so the line stays visible beside the earlier replies.
      const branch = nativeBranchlineOf(kid);
      if (branch) {
        branch.classList.toggle('ru-branch-off', !isLast);
        kid.classList.remove('ru-branch-mask');
      } else {
        kid.classList.toggle('ru-branch-mask', isLast);
      }
    }
    if (visualLast) queueStripEnd(container, force, visualLast);
    else resetStripEnd(container);
  }

  function markThreadParent(container) {
    if (!container || !container.closest) return;
    let owner = null;
    if (container.classList && container.classList.contains('ru-inj-replies')) {
      owner = container.parentElement;
      if (!owner || !owner.classList || !owner.classList.contains('ru-inj')) owner = null;
    } else {
      owner = container.closest('shreddit-comment');
      if (owner && isOldNode(owner)) owner = null;
    }
    if (!owner) return;

    S.lineParents.set(owner, container);
    if (owner.classList.contains('ru-inj')) {
      owner.classList.add('ru-has-kids');
      return;
    }
    owner.classList.add('ru-has-restored-kids');
    const line = stripLineOf(owner);
    if (!line) return;
    if (line.classList.contains('hidden')) S.lineWasHidden.add(owner);
    line.classList.remove('hidden');
    line.classList.add('ru-line-shown');
  }

  // A native "more replies"/"continue this thread" row draws an elbow, but
  // Reddit hides a parent's threadline when it has no rendered comment child.
  // Reveal the line and end it at the row so the connector stays attached.
  function syncMoreRowThreads() {
    if (isOldRedditDoc()) return;
    // Original view must look exactly like Reddit: never force a line there.
    if (document.documentElement.classList.contains('ru-orig')) return;
    let rows = [];
    try { rows = [...document.querySelectorAll(MORE_ROW_QUERY)]; } catch (_e) { return; }
    const seen = new Set();
    for (const row of rows) {
      if (!row || !row.isConnected) continue;
      // "Continue this thread" navigates away and Reddit keeps its own line;
      // only an inline loader row needs its parent line revealed.
      if (!isInlineMoreRow(row)) continue;
      const container = rowReplyContainer(row);
      if (!container || seen.has(container)) continue;
      // A row at the tree root has no parent comment line to connect to.
      if (!stripOwnerOf(container)) continue;
      seen.add(container);
      markThreadParent(container);
      markLastThreadChild(container, false);
    }
  }

  function syncLastThreadChildren() {
    if (!S.lineParents.size || isOldRedditDoc()) return;
    const seen = new Set();
    for (const [owner, container] of [...S.lineParents]) {
      if (!owner || !owner.isConnected || !container || !container.isConnected) {
        // A re-rendered comment gets a new element; the stale entry would
        // otherwise keep a detached subtree alive for the rest of the session.
        S.lineParents.delete(owner);
        continue;
      }
      let hasVisualChild = false;
      for (const kid of container.children) {
        if (isDirectReplyChild(kid) || (isEl(kid) && isTrailingAffordance(kid)) ||
          (mayOwnMoreRow(kid) && ownsMoreRow(kid, container))) {
          hasVisualChild = true;
          break;
        }
      }
      if (!hasVisualChild) {
        if (owner.classList.contains('ru-inj')) owner.classList.remove('ru-has-kids');
        else clearNativeThreadLine(owner);
        continue;
      }
      if (seen.has(container)) continue;
      seen.add(container);
      if (!owner.classList.contains('ru-inj')) {
        // Reddit can re-render a live comment and put the line back into its
        // original hidden state while our restored replies remain.  Re-assert
        // the shown state without forcing a layout read.
        owner.classList.add('ru-has-restored-kids');
        const line = stripLineOf(owner);
        if (line && line.classList.contains('hidden')) {
          S.lineWasHidden.add(owner);
          line.classList.remove('hidden');
          line.classList.add('ru-line-shown');
        }
      }
      markLastThreadChild(container, false);
    }
  }

  function clearNativeThreadLine(owner) {
    if (!owner || !owner.querySelector) return;
    const container = S.lineParents.get(owner);
    if (container) {
      for (const kid of container.children) {
        if (!kid.classList) continue;
        kid.classList.remove('ru-last-thread-child', 'ru-branch-mask', 'ru-strip-ended');
        if (kid.tagName === 'SHREDDIT-COMMENT') {
          const branch = nativeBranchlineOf(kid);
          if (branch) branch.classList.remove('ru-branch-off');
        }
      }
      resetStripEnd(container);
    }
    const line = stripLineOf(owner);
    if (line) {
      line.classList.remove('ru-line-shown');
      if (S.lineWasHidden.has(owner)) line.classList.add('hidden');
    }
    owner.classList.remove('ru-has-restored-kids');
    S.lineWasHidden.delete(owner);
    S.lineParents.delete(owner);
  }

  function insertChildNode(container, node) {
    if (!container) return false;
    revealLazyChildren(container);
    applyGridColumnToChildren(container, node);
    // Restored comments go directly under the parent's own comments and above
    // any "more replies"-style loader, so the thread reads naturally.
    let lastReal = null;
    let firstAffordance = null;
    for (const kid of container.children) {
      if (isTrailingAffordance(kid)) {
        if (!firstAffordance) firstAffordance = kid;
      } else {
        lastReal = kid;
      }
    }
    try {
      if (lastReal) {
        if (lastReal.nextSibling) container.insertBefore(node, lastReal.nextSibling);
        else container.appendChild(node);
      } else if (firstAffordance && firstAffordance.parentNode === container) {
        container.insertBefore(node, firstAffordance);
      } else {
        container.appendChild(node);
      }
      if (container.classList && container.classList.contains('ru-inj-replies')) {
        const owner = container.parentElement;
        if (owner && owner.classList && owner.classList.contains('ru-inj')) owner.classList.add('ru-has-kids');
      }
      markThreadParent(container);
      markLastThreadChild(container, true);
      return true;
    } catch (_e) {
      return false;
    }
  }

  function topLevelContainer() {
    if (isOldRedditDoc()) {
      return document.querySelector('.commentarea > .sitetable.nestedlisting') ||
        document.querySelector('.commentarea .sitetable.nestedlisting') ||
        document.querySelector('.commentarea');
    }
    const tree = document.querySelector('shreddit-comment-tree') ||
      document.querySelector('#comment-tree') ||
      document.querySelector('[data-testid="comment-tree"]');
    if (tree) return tree;
    const first = document.querySelector('shreddit-comment');
    return first ? first.parentElement : null;
  }

  // Restored top-level comments live inside a synthetic block wrapper so their
  // element/body/line columns match native comments (which sit inside section
  // wrappers at the same level).  Created lazily on first use.
  function topLevelHost(container) {
    if (!container || isOldRedditDoc()) return container;
    let wrap = container.__ruTopHost;
    if (!wrap || wrap.parentElement !== container) {
      wrap = null;
      for (const kid of container.children) {
        if (kid.classList && kid.classList.contains('ru-inj-top')) { wrap = kid; break; }
      }
      if (!wrap) {
        wrap = document.createElement('div');
        wrap.className = 'ru-inj-top';
        let anchor = null;
        for (let i = 0; i < container.children.length; i++) {
          if (isTrailingAffordance(container.children[i])) { anchor = container.children[i]; break; }
        }
        if (anchor) container.insertBefore(wrap, anchor);
        else container.appendChild(wrap);
      }
      container.__ruTopHost = wrap;
    }
    return wrap;
  }

  /* ─────────────────────────────── ghosts ────────────────────────────── */

  function ghostHTML(c, id, old) {
    const body = bodyHTMLFrom(c, 'body');
    if (!body) return '';
    const author = c.author && !isDeletedAuthor(c.author) ? c.author : '';
    const authorHTML = author
      ? `<a class="ru-author-link" href="/user/${encodeURIComponent(author)}/" target="_self">${esc(author)}</a>`
      : `<span class="ru-author">${TXT.unknown}</span>`;
    const permalink = commentPermalink(c, id);
    const time = ghostTimeHTML(c, permalink);
    const score = ghostScoreHTML(c);
    const badge = `<span class="ru-inj-badge" title="${TXT.restored}">↺</span>`;

    if (old) {
      const toggle = `<button type="button" class="ru-inj-toggle" aria-label="collapse" aria-expanded="true">[–]</button>`;
      const oldAuthor = author
        ? `<a class="author ru-author-link" href="/user/${encodeURIComponent(author)}/" target="_self">${esc(author)}</a>`
        : `<span class="ru-author">${TXT.unknown}</span>`;
      const parts = [toggle + ' ' + oldAuthor, ghostOldScoreHTML(c), ghostOldTimeHTML(c), badge].filter(Boolean);
      return `<p class="tagline">${parts.join(' ')}</p>` +
        `<div class="ru-inj-inner"><div class="ru-inj-body"><div class="md">${body}</div></div></div>`;
    }
    return `<div class="ru-inj-head">${authorHTML}${time}${score}${badge}</div>` +
      ghostAvatarHTML(c) +
      `<div class="ru-inj-body"><div class="md">${body}</div></div><div class="ru-inj-replies"></div>`;
  }

  function makeInjectedNode(c, id, old) {
    const inner = ghostHTML(c, id, old);
    if (!inner) return null;

    if (old) {
      const el = document.createElement('div');
      el.className = 'thing comment noncollapsed ru-inj';
      el.id = 'thing_t1_' + id;
      el.setAttribute('data-fullname', 't1_' + id);
      el.setAttribute('data-ru-injected', id);
      el.setAttribute('data-ru-restored', '1');
      el.setAttribute('data-ru-post', S.postId || '');
      el.setAttribute('data-ru-depth', String(c.__depth || 0));
      const entry = document.createElement('div');
      entry.className = 'entry unvoted';
      entry.innerHTML = inner;
      el.appendChild(entry);
      return el;
    }

    const el = document.createElement('div');
    el.className = 'ru-inj';
    el.setAttribute('data-ru-injected', id);
    el.setAttribute('data-ru-restored', '1');
    el.setAttribute('data-ru-post', S.postId || '');
    el.setAttribute('data-ru-depth', String(c.__depth || 0));
    el.innerHTML = inner;
    el.__ruChildren = el.lastElementChild || null;
    const line = document.createElement('div');
    line.className = 'ru-inj-line';
    line.setAttribute('aria-hidden', 'true');
    el.insertBefore(line, el.firstChild);
    // mirror Reddit's own threadline-strip: clicking the line toggles the comment
    line.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      toggleGhost(el, el.querySelector('.ru-inj-toggle'));
    });
    applyTreeMetrics(el);
    return el;
  }

  function toggleGhost(el, btn) {
    const collapsed = el.classList.toggle('ru-collapsed');
    if (btn) {
      btn.textContent = collapsed ? '[+]' : '[–]';
      btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    }
    syncGhostVisibility();
    // The ghost's height changed, so every shortened ancestor strip must be
    // re-measured: offset = ancestor.bottom - lastChild.top.
    el.__ruNear = true;
    queueStripEndsForNode(el);
    sweepVisibleStrips();
  }

  function isCollapsedComment(el) {
    if (!el || !isEl(el)) return false;
    if (el.tagName === 'SHREDDIT-COMMENT') {
      // Attribute values matter: Lit serializes boolean props as
      // collapsed="false" in some Reddit builds. hasAttribute() alone made an
      // expanded comment look collapsed and hid every restored reply under it.
      const cv = el.getAttribute('collapsed');
      if (cv === '' || cv === 'true' || cv === '1' || el.collapsed === true) return true;
      const d = el.querySelector(':scope > details');
      if (d && !d.open) return true;
    }
    if (isOldNode(el)) {
      return el.classList.contains('collapsed') || el.getAttribute('data-ru-collapsed') === 'true';
    }
    return el.classList.contains('ru-collapsed') || el.classList.contains('is-collapsed');
  }

  function isAncestorCollapsed(el, memo) {
    const chain = [];
    let p = el && el.parentElement;
    let guard = 0;
    let result = false;
    while (p && guard++ < 200) {
      if (memo && memo.has(p)) { result = memo.get(p); break; }
      chain.push(p);
      if (p.matches && (p.matches(SEL_COMMENT_ANY) || (p.classList && p.classList.contains('ru-inj')))) {
        if (isCollapsedComment(p)) { result = true; break; }
      }
      p = p.parentElement;
    }
    if (memo) for (const n of chain) memo.set(n, result);
    return result;
  }

  function syncGhostVisibility(scope) {
    if (!S.injected.size) return;
    let list;
    if (scope && scope.querySelectorAll) {
      list = [...scope.querySelectorAll('.ru-inj')];
      const owner = closestCommentRoot(scope);
      if (owner && owner.classList && owner.classList.contains('ru-inj') && !list.includes(owner)) list.unshift(owner);
    } else {
      list = [...S.injected.values()];
    }
    const memo = new Map();
    for (const node of list) {
      if (!node.isConnected) continue;
      const hidden = isAncestorCollapsed(node, memo);
      if (hidden !== node.classList.contains('ru-hidden-by-parent')) {
        node.classList.toggle('ru-hidden-by-parent', hidden);
      }
    }
  }

  function bindCollapseWatchers() {
    if (S.collapseBound) return;
    S.collapseBound = true;
    bindStripEndObserver();
    bindStripResizeObserver();

    if (S.collapseObserver) S.collapseObserver.disconnect();
    S.collapseObserver = new MutationObserver((mutations) => {
      if (!S.injected.size) return;
      S.collapseRoots = S.collapseRoots || new Set();
      for (const m of mutations) {
        const root = closestCommentRoot(m.target) || (isEl(m.target) ? m.target : null);
        S.collapseRoots.add(root || null);
      }
      if (S.collapseRaf) return;
      S.collapseRaf = soon(() => {
        S.collapseRaf = 0;
        const roots = S.collapseRoots || new Set();
        S.collapseRoots = null;
        if (!roots.size || roots.has(null)) {
          syncGhostVisibility();
          queueAllStripEnds(true);
          return;
        }
        for (const r of roots) {
          if (!r.isConnected) continue;
          syncGhostVisibility(r);
          queueStripEndsForNode(r);
        }
      });
    });

    try {
      S.collapseObserver.observe(document.body || document.documentElement, {
        subtree: true, attributes: true, attributeFilter: ['collapsed', 'open']
      });
      if (isOldRedditDoc()) {
        S.collapseObserver.observe(document.body || document.documentElement, {
          subtree: true, attributes: true, attributeFilter: ['class']
        });
      }
    } catch (_e) { }

    // Media that finishes loading changes the height of every ancestor, so
    // the measured strip end must be refreshed.  Capture because load does
    // not bubble.
    document.addEventListener('load', (ev) => {
      const t = ev.target;
      if (!t || !t.tagName) return;
      if (t.tagName !== 'IMG' && t.tagName !== 'VIDEO' && t.tagName !== 'IFRAME') return;
      queueStripEndsForNode(t);
    }, true);
    document.addEventListener('transitionend', (ev) => {
      if (ev.target && ev.target.closest) queueStripEndsForNode(ev.target);
    }, true);

    let sweepTimer = 0;
    const sweepSoon = () => {
      if (sweepTimer) return;
      sweepTimer = soon(() => {
        sweepTimer = 0;
        sweepVisibleStrips();
      }, 120);
    };
    window.addEventListener('scroll', sweepSoon, { passive: true, capture: true });
    window.addEventListener('resize', sweepSoon, { passive: true });
    // A tab whose rendering lifecycle is suspended never dispatches scroll
    // events (the embedded browser can report "visible" and still pause them).
    // Poll the scroll offset once a second -- reading scrollY does not force
    // layout -- and run the viewport sweep only when it actually moved.
    if (!S.stripPulse) {
      S.stripPulse = setInterval(() => {
        if (!S.lineParents.size) return;
        const y = window.scrollY || 0;
        const h = window.innerHeight || 0;
        if (y === S.stripScrollY && h === S.stripScrollH) return;
        sweepVisibleStrips();
      }, 250);
    }

    document.addEventListener('click', (ev) => {
      const btn = ev.target && ev.target.closest ? ev.target.closest('.ru-inj-toggle') : null;
      if (!btn) return;
      const host = btn.closest('.ru-inj');
      if (!host) return;
      ev.preventDefault();
      ev.stopPropagation();
      toggleGhost(host, btn);
    }, true);

    // Match new Reddit: the whole comment header/body-start area folds the
    // thread.  Links and the toggle keep their normal action; a text selection
    // is not treated as a collapse click.
    document.addEventListener('click', (ev) => {
      const t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest('.ru-inj-toggle') || t.closest('a, button, input, textarea, select, video, audio')) return;
      const head = t.closest('.ru-inj-head');
      if (!head) return;
      try {
        if (String(window.getSelection() || '').length) return;
      } catch (_e) { }
      const host = head.closest('.ru-inj');
      if (!host) return;
      ev.preventDefault();
      ev.stopPropagation();
      toggleGhost(host, host.querySelector('.ru-inj-toggle'));
    }, true);

    document.addEventListener('click', (ev) => {
      if (!S.injected.size) return;
      const t = ev.target;
      if (t && t.closest && t.closest('.ru-inj')) return;
      const root = t && t.closest ? t.closest(SEL_COMMENT_ANY) : null;
      if (!root) return;
      setTimeout(() => { if (root.isConnected) syncGhostVisibility(root); }, 60);
    }, true);
  }

  /* ─────────────────────── measured tree geometry ─────────────────────── */

  const MEASURE = { q: new Map(), raf: 0 };

  function isRealCommentEl(el) {
    if (!isEl(el) || !el.matches) return false;
    if (el.classList && el.classList.contains('ru-inj')) return false;
    return el.matches('shreddit-comment, .thing.comment, .Comment[data-testid="comment"]');
  }

  function firstRealSibling(node) {
    const parent = node.parentElement;
    if (!parent) return null;
    // nearest real sibling first (keeps the scan tiny on loaded pages)
    let s = node.previousElementSibling;
    while (s) {
      if (isRealCommentEl(s)) return s;
      s = s.previousElementSibling;
    }
    s = node.nextElementSibling;
    while (s) {
      if (isRealCommentEl(s)) return s;
      s = s.nextElementSibling;
    }
    return null;
  }

  function queueMeasure(node, parentEl) {
    if (!node) return;
    MEASURE.q.set(node, parentEl || null);
    if (MEASURE.raf) return;
    MEASURE.raf = soon(() => {
      MEASURE.raf = 0;
      const batch = [...MEASURE.q];
      MEASURE.q.clear();
      for (const [n, p] of batch) measureGhost(n, p, 0);
    }, 40);
  }

  function measureGhost(node, parentEl, step) {
    if (!node.isConnected) return;
    if (node.matches && node.matches('.thing.comment')) return;
    if (isAncestorCollapsed(node)) return;

    // Ghosts in our own containers (.ru-inj-top / .ru-inj-replies) have no
    // native comments to align against — skip the sibling scans entirely
    // (otherwise a 4000-comment thread is an O(n²) sibling sweep).
    const holder = node.parentElement;
    const ownBox = !holder || (holder.classList &&
      (holder.classList.contains('ru-inj-top') || holder.classList.contains('ru-inj-replies')));

    const rect = node.getBoundingClientRect();
    if (rect.width < 2 && rect.height < 2) {
      if (step < 2) { soon(() => measureGhost(node, parentEl, step + 1), 60); return; }
      fallbackPlacement(node, parentEl);
      return;
    }

    if (step === 0 && !ownBox) {
      const sib = firstRealSibling(node);
      if (sib) {
        const sr = sib.getBoundingClientRect();
        if (Math.abs(sr.left - rect.left) > 2) {
          try {
            const cs = getComputedStyle(sib);
            if (cs.gridColumnStart && cs.gridColumnStart !== 'auto') {
              node.style.gridColumn = cs.gridColumnStart + ' / ' + (cs.gridColumnEnd === 'auto' ? 'auto' : cs.gridColumnEnd);
              soon(() => measureGhost(node, parentEl, 1), 60);
              return;
            }
          } catch (_e) { }
        }
      }
    }

    const sib = ownBox ? null : firstRealSibling(node);
    if (sib) {
      const sr = sib.getBoundingClientRect();
      const delta = sr.left - rect.left;
      if (Math.abs(delta) > 2) {
        if (step < 3) {
          const cur = parseFloat(node.style.marginInlineStart) || 0;
          node.style.marginInlineStart = Math.round(cur + delta) + 'px';
          soon(() => measureGhost(node, parentEl, step + 1), 60);
          return;
        }
        fallbackPlacement(node, parentEl);
        return;
      }
    }

    if (rect.width < 8) {
      if (step < 2) { soon(() => measureGhost(node, parentEl, step + 1), 60); return; }
      fallbackPlacement(node, parentEl);
      return;
    }

    node.classList.add('ru-cv');
  }

  function fallbackPlacement(node, parentEl) {
    if (!node.isConnected) return;
    if (node.matches && node.matches('.thing.comment')) {
      node.classList.add('ru-cv');
      return;
    }
    node.removeAttribute('data-ru-child');
    if (parentEl && parentEl.isConnected && parentEl.parentElement) {
      try { parentEl.insertAdjacentElement('afterend', node); } catch (_e) { }
      node.style.gridColumn = '';
      node.style.marginInlineStart = '';
      node.setAttribute('data-ru-tree', 'own');
      node.style.setProperty('--ru-indent', CFG.indent + 'px');
      S.fallbacks++;
    } else {
      node.setAttribute('data-ru-tree', 'flat');
    }
    node.classList.add('ru-cv');
    log('fallback placement', node.getAttribute('data-ru-injected'));
  }

  /* ─────────────────────── depth / verification ──────────────────────── */

  function archiveDepth(c, byId, maxDepth) {
    let d = 0;
    let cur = c;
    const seen = new Set();
    while (cur && cur.parent_id) {
      const p = normId(cur.parent_id);
      if (!p || p === S.postId) break;
      if (seen.has(p)) return { depth: d, cyclic: true };
      seen.add(p);
      const parent = byId.get(p);
      if (!parent) return { depth: d + 1, missingParent: true };
      cur = parent;
      d++;
      if (d > (maxDepth || 60)) return { depth: d, cyclic: true };
    }
    return { depth: d };
  }

  /* ─────────────────────────── injection ─────────────────────────────── */

  async function injectMissing(pid) {
    const dbg = { candidates: 0, injectable: 0, injected: 0, reason: '' };
    S.injectDebug = dbg;
    const gen = S.gen;
    const stale = () => gen !== S.gen || S.postId !== pid || currentPostId() !== pid;

    const arch = S.archive;
    if (!arch || !arch.map || !arch.map.size) { dbg.reason = 'no archive'; return 0; }
    if (arch.pid && arch.pid !== pid) { dbg.reason = 'other post'; return 0; }

    refreshIndex(document);
    S.indexFullAt = Date.now();

    const container = topLevelContainer();
    if (!container) { dbg.reason = 'no container'; return 0; }

    const now = Date.now();
    const known = new Set([...S.index.keys(), ...S.injected.keys()]);
    const candidates = [];
    for (const c of arch.map.values()) {
      if (!c.id || !c.body || isPlaceholderText(normWS(c.body))) continue;
      if (known.has(c.id) || S.injectAttempted.has(c.id) || S.gaveUp.has(c.id)) continue;
      // Orphaned comments wait for a missing parent before being retried.
      const orphanWait = S.pendingParent.get(c.id);
      if (orphanWait && orphanWait > now) continue;
      if (orphanWait) S.pendingParent.delete(c.id);
      const wait = S.verifyPending.get(c.id) || S.attempts.get(c.id);
      if (wait && wait > now) continue;
      candidates.push(c);
    }
    dbg.candidates = candidates.length;
    if (!candidates.length) { dbg.reason = 'nothing missing'; return 0; }

    const live = await ensureLive();
    if (stale()) return 0;
    let pool = candidates;
    if (live && live.ok) {
      dbg.liveOk = true;
      // An id in the live listing means "still on reddit" only when it is not a
      // deleted/removed stub. Stubs are exactly the comments we are restoring,
      // so they must never be filtered out as "still live".
      pool = pool.filter((c) => !live.ids.has(c.id) || live.deleted.has(c.id));
    }
    if (!pool.length) { dbg.reason = 'still live'; return 0; }

    let injectable = pool;
    if (live && live.ok && !live.incomplete) {
      dbg.verified = 'live';
    } else {
      const probe = await probeExists(pool.map((c) => c.id));
      if (stale()) return 0;
      if (probe && probe.size) {
        // Only a confirmed live node is skipped.  An undefined answer (the
        // captcha-walled probe often answers nothing) must not block a comment
        // that is only hidden behind "show more replies": the row stays native
        // and the row/loading gate below keeps it closed until it expands.
        injectable = pool.filter((c) => probe.get(c.id) !== true);
        dbg.verified = 'probe';
      } else {
        // Reddit's info/morechildren endpoints are captcha-walled for anonymous
        // users. Never let that stop restoration: inject optimistically and let
        // reconcileInjected() remove a ghost when the real node shows up. The
        // exception is the unverified "more" set above.
        //
        // But when nothing at all says content is missing (declared count equals
        // the rendered count and there is no "more" affordance), optimistic
        // injection of the whole archive was a duplicate storm: every live
        // comment became a ghost until Reddit re-rendered it. Require a gap.
        let gap = 1;
        try { gap = hiddenHint(); } catch (_e) { gap = 1; }
        if (gap < 1 && isOldRedditDoc()) {
          // Deleted comments now count as rendered (they are restored in
          // place), so declared == rendered can hide comments Reddit dropped
          // entirely.  The archive's real bodies are the better gap signal.
          let withBody = 0;
          try {
            for (const c of arch.map.values()) {
              if (c.body && !isPlaceholderText(normWS(c.body))) withBody++;
            }
          } catch (_e) { }
          if (withBody > S.index.size) gap = 1;
        }
        if (gap < 1) {
          dbg.verified = 'optimistic';
          dbg.reason = 'no visible gap';
          return 0;
        }
        // Do not drop live.moreIds here.  Those are comments hidden behind
        // "show more replies"; the per-target row check below refuses to
        // inject them until that row is expanded, so keeping them in the
        // candidate list is safe and lets a later pass fill any that are
        // still missing once Reddit has rendered the branch.
        dbg.verified = 'optimistic';
      }
    }

    dbg.injectable = injectable.length;
    if (!injectable.length) { dbg.reason = 'still live'; return 0; }

    const depthCache = new Map();
    const depthOf = (c) => {
      if (depthCache.has(c.id)) return depthCache.get(c.id);
      const info = archiveDepth(c, arch.map);
      depthCache.set(c.id, info);
      return info;
    };
    injectable.sort((a, b) => {
      const da = depthOf(a).depth;
      const db = depthOf(b).depth;
      if (da !== db) return da - db;
      return (a.created_utc || 0) - (b.created_utc || 0);
    });

    const old = isOldRedditDoc();
    const moreCtx = old ? null : collectMoreBranch();
    // Drop loading windows that expired or whose container Reddit replaced:
    // they can never match a live element again, and a long session should not
    // accumulate one entry per click.
    if (S.moreLoading.size) {
      const now = Date.now();
      for (const [el, st] of S.moreLoading) {
        if (!el.isConnected || st.until <= now) S.moreLoading.delete(el);
      }
    }
    const cap = Math.min(CFG.maxInject * (1 + S.injectedWaves), CFG.waveCap);
    const gridColCache = new Map();
    const gridColumnFor = (target) => {
      // Our own reply container is always the two-column grid: no layout read.
      if (target.classList && target.classList.contains('ru-inj-replies')) return '2';
      const sig = target.tagName + '|' + (target.id || '') + '|' + String(target.className || '');
      if (gridColCache.has(sig)) return gridColCache.get(sig);
      let gc = '';
      try {
        // The restored node is appended to `target`, so `target` is the grid
        // that positions it (or a display:contents wrapper of that grid).
        let holder = target;
        let guard = 0;
        while (holder && guard++ < 8 && getComputedStyle(holder).display === 'contents') {
          holder = holder.parentElement;
        }
        const cs = holder ? getComputedStyle(holder) : null;
        if (cs && cs.display === 'grid' && cs.gridTemplateColumns.split(' ').filter(Boolean).length >= 2) {
          gc = '2';
        }
      } catch (_e) { }
      // Only cache hits: a container probed while still hidden must be
      // re-probed after revealLazyChildren() opens it.
      if (gc) gridColCache.set(sig, gc);
      return gc;
    };

    let injected = 0;
    let capped = 0;
    let orphan = 0;
    let pending = new Map();
    let pendingCount = 0;

    // Insert in small chunks with a yield between them: one 400-comment wave
    // must never live in a single long task. CSS alone positions the nodes, so
    // there is no per-node measurement pass (and no fallback relocations).
    const flushPending = () => {
      if (!pendingCount) return;
      for (const [target, nodes] of pending) {
        const keep = [];
        for (const n of nodes) {
          const id = n.getAttribute('data-ru-injected');
          if (S.index.has(id)) {
            S.injected.delete(id);
            S.injectAttempted.delete(id);
            injected = Math.max(0, injected - 1);
            continue;
          }
          keep.push(n);
        }
        if (!keep.length) continue;
        const frag = document.createDocumentFragment();
        for (const n of keep) frag.appendChild(n);
        if (!insertChildNode(target, frag)) {
          for (const n of keep) {
            const id = n.getAttribute('data-ru-injected');
            S.injected.delete(id);
            S.injectAttempted.delete(id);
            injected = Math.max(0, injected - 1);
          }
        }
      }
      pending = new Map();
      pendingCount = 0;
    };

    const chunkSize = DEVICE.lite ? 12 : 24;
    const dropPending = () => {
      for (const nodes of pending.values()) {
        for (const n of nodes) {
          const id = n.getAttribute('data-ru-injected');
          S.injected.delete(id);
          S.injectAttempted.delete(id);
        }
      }
      pending = new Map();
      pendingCount = 0;
    };

    for (const c of injectable) {
      if (stale()) { dropPending(); return injected; }
      if (injected >= cap) { capped++; continue; }
      const id = c.id;
      if (S.injected.has(id) || S.index.has(id)) continue;

      const info = depthOf(c);
      if (info.cyclic) { S.gaveUp.add(id); continue; }

      let parentEl = null;
      const parentId = normId(c.parent_id);
      if (parentId && parentId !== pid) {
        parentEl = S.injected.get(parentId) || S.index.get(parentId) || null;
        if (!parentEl) {
          // A partial archive can omit the direct parent while keeping a
          // grandparent. Attach to the nearest available archived ancestor
          // instead of giving this comment up forever.
          let probe = arch.map.get(parentId);
          let hop = 0;
          while (probe && hop++ < 64) {
            const pp = normId(probe.parent_id);
            if (!pp || pp === pid) break;
            const hit = S.injected.get(pp) || S.index.get(pp);
            if (hit) { parentEl = hit; break; }
            probe = arch.map.get(pp);
          }
        }
        if (!parentEl) {
          // Keep it retryable; the parent may only arrive via a later by-id
          // fetch or native "load more". Permanent gaveUp here lost replies.
          S.pendingParent.set(id, Date.now() + CFG.orphanRetry);
          orphan++;
          continue;
        }
      }

      // Cap the visual nesting: beyond CFG.maxNestDepth, attach the comment to
      // the depth-cap ancestor so the chain stops indenting instead of
      // collapsing to 0 px wide. Reddit stops inline nesting too ("continue
      // this thread"), so normal threads never reach this branch.
      const archiveParent = parentEl;
      let attach = parentEl;
      let visualDepth = parentEl ? (info.depth || 1) : 0;
      if (parentEl) {
        const pDepth = Number(parentEl.getAttribute && parentEl.getAttribute('data-ru-depth')) || 0;
        if (pDepth >= CFG.maxNestDepth) {
          let anc = parentEl;
          let guard = 0;
          while (anc && guard++ < 64 && (Number(anc.getAttribute && anc.getAttribute('data-ru-depth')) || 0) >= CFG.maxNestDepth) {
            anc = anc.__rrParent || null;
          }
          if (anc && anc !== parentEl) {
            attach = anc;
            visualDepth = Math.min(CFG.maxNestDepth, (Number(anc.getAttribute('data-ru-depth')) || 0) + 1);
          } else {
            visualDepth = CFG.maxNestDepth;
          }
        } else {
          visualDepth = info.depth || (pDepth + 1) || 1;
        }
      }

      const target = attach ? childContainerOf(attach) : topLevelHost(container);
      if (!target) { orphan++; continue; }

      // Comments behind "show more replies" are hidden by Reddit, not deleted.
      // Never inject them: that made non-deleted comments appear and then dupe
      // when Reddit rendered the real branch.  Wait for the user to expand the
      // row, then scan what Reddit actually rendered and restore only the
      // deleted placeholders (plus anything still missing once the row is gone).
      // Gate on the archived parent, not only the depth-capped visual target,
      // and keep it closed for a moment after a click while Reddit renders.
      const gate = archiveParent ? (replyContainerOf(archiveParent) || target) : target;
      if (!old && (branchLoading(gate) || hasMoreRowInBranch(gate, !archiveParent, moreCtx))) {
        dbg.waitingMore = (dbg.waitingMore || 0) + 1;
        continue;
      }

      c.__depth = visualDepth;
      const node = makeInjectedNode(c, id, old);
      if (!node) {
        // The body sanitized to nothing (for example only a stripped iframe).
        // Retry later instead of dropping the id for the rest of the post.
        S.attempts.set(id, Date.now() + 60000);
        continue;
      }
      node.__rrParent = attach;
      if (!old) {
        if (attach) node.setAttribute('data-ru-child', '1');
        const gc = gridColumnFor(target);
        if (gc) node.style.gridColumn = gc;
        // skip off-screen restored subtrees from the very first paint
        node.classList.add('ru-cv');
      }

      if (!pending.has(target)) pending.set(target, []);
      pending.get(target).push(node);
      pendingCount++;
      S.injected.set(id, node);
      S.injectAttempted.add(id);
      injected++;

      if (pendingCount >= chunkSize) {
        flushPending();
        await sleep(0);
        if (stale()) { dropPending(); return injected; }
      }
    }
    if (stale()) { dropPending(); return injected; }
    flushPending();
    syncLastThreadChildren();

    if (injected) {
      // Only restored subtrees, never the whole native thread: a native
      // Reddit image failing used to be replaced with our "unavailable" box
      // and avatars got error handlers they should not have.
      container.querySelectorAll('[data-ru-injected]').forEach((n) => attachMediaFailureHandlers(n));
      attachAvatarFallbacks(container);
      idle(() => resolveRedgifs(container), 2500);
      syncGhostVisibility();
      sweepVisibleStrips();
    }

    dbg.injected = injected;
    dbg.orphan = orphan;
    dbg.capped = capped;
    if (injected > 0) {
      // A subtree moving between passes can leave two connected copies of the
      // same id until the next reconcile.  Sweep once right after a wave so a
      // duplicate never survives an idle page.
      const deduped = dedupeInjected();
      if (deduped) syncLastThreadChildren();
    }
    if (orphan) log('orphan comments pending:', orphan);

    if (capped > 0 && S.injectedWaves < 5) {
      S.injectedWaves++;
      S.threadScanned = false;
      // The normal scheduleDeep() gate requires hiddenHint >= scanMinHidden;
      // after a wave that is only 1. Force the continuation or the remaining
      // capped comments never get a second wave.
      scheduleDeep(true);
    }
    return injected;
  }

  function dedupeInjected() {
    if (!S.injected.size) return 0;
    const groups = new Map();
    document.querySelectorAll('[data-ru-injected]').forEach((node) => {
      const id = node.getAttribute('data-ru-injected');
      if (!id) return;
      const list = groups.get(id);
      if (list) list.push(node);
      else groups.set(id, [node]);
    });
    let removed = 0;
    const subtreeIds = (node) => {
      const out = new Map();
      if (!node || !node.querySelectorAll) return out;
      out.set(node.getAttribute('data-ru-injected'), node);
      node.querySelectorAll('[data-ru-injected]').forEach((d) => {
        out.set(d.getAttribute('data-ru-injected'), d);
      });
      return out;
    };
    for (const [id, nodes] of groups) {
      if (nodes.length < 2) {
        const tracked = S.injected.get(id);
        if (!tracked || !nodes.includes(tracked)) {
          S.injected.set(id, nodes.find((n) => n.isConnected) || nodes[0]);
          S.injectAttempted.add(id);
        }
        continue;
      }
      const connected = nodes.filter((n) => n.isConnected);
      if (!connected.length) continue;
      let tracked = S.injected.get(id);
      // Prefer the tracked copy when it is connected, unless another connected
      // duplicate contains it: removing the ancestor would delete the tracked
      // copy, so the ancestor must win and descendants get remapped below.
      let survivor = (tracked && tracked.isConnected && connected.includes(tracked)) ? tracked : null;
      if (survivor) {
        const outer = connected.find((n) => n !== survivor && n.contains(survivor));
        if (outer) survivor = outer;
      }
      if (!survivor) {
        // Otherwise keep the copy that owns the most restored descendants so
        // removing a duplicate does not also delete a whole restored subtree.
        survivor = connected.slice().sort((a, b) =>
          (subtreeIds(b).size - subtreeIds(a).size))[0];
      }
      S.injected.set(id, survivor);
      S.injectAttempted.add(id);
      for (const node of connected) {
        if (node === survivor) continue;
        // Never remove a copy that contains the survivor itself.
        if (node.contains(survivor)) continue;
        // Tracked ghosts that lived only in the duplicate subtree either move
        // to the survivor's matching id, or are dropped so a later pass can
        // re-inject them in the right place.
        const survivorIds = subtreeIds(survivor);
        node.querySelectorAll('[data-ru-injected]').forEach((d) => {
          const did = d.getAttribute('data-ru-injected');
          if (!did || S.injected.get(did) !== d) return;
          const alt = survivorIds.get(did);
          if (alt) S.injected.set(did, alt);
          else {
            S.injected.delete(did);
            S.injectAttempted.delete(did);
          }
        });
        const holder = node.parentElement;
        if (holder) markThreadParent(holder);
        node.remove();
        if (holder && holder.isConnected) markLastThreadChild(holder, true);
        removed++;
      }
    }
    return removed;
  }

  function reconcileInjected() {
    if (!S.injected.size) return 0;
    // Safety net: if a reply container was still display:none when its ghost
    // was created, the ghost can end up auto-placed in the 32 px gutter.
    // Re-run the column probe now that layout is available.
    for (const node of S.injected.values()) {
      if (!node.isConnected || !node.hasAttribute('data-ru-child') || node.style.gridColumnStart) continue;
      applyGridColumn(node.parentElement, node);
    }
    let removed = 0;
    if (S.injected.size && Date.now() - S.dedupeAt > 1200) {
      S.dedupeAt = Date.now();
      removed = dedupeInjected();
    }
    for (const [id, node] of [...S.injected]) {
      const real = S.index.get(id);
      if ((real && real !== node && real.isConnected) || !node.isConnected) {
        const holder = node.parentElement;
        if (holder) markThreadParent(holder);
        // Always drop our copy, even when Reddit detached the subtree for a
        // moment.  A detached node that is only removed from the map can be
        // re-attached by Reddit later, producing a duplicate ghost.
        node.remove();
        if (holder && holder.isConnected) markLastThreadChild(holder, true);
        if (holder && holder.classList && holder.classList.contains('ru-inj-replies') &&
          !holder.querySelector(':scope > .ru-inj')) {
          const owner = holder.parentElement;
          if (owner && owner.classList) owner.classList.remove('ru-has-kids');
        }
        S.injected.delete(id);
        S.injectAttempted.delete(id);
        removed++;
      }
    }
    if (removed) syncLastThreadChildren();
    if (removed && S.hadInjections) { S.threadScanned = false; S.scanNext = 0; }
    return removed;
  }

  /* ─────────────────────────── self-healing ──────────────────────────── */

  function auditSplices() {
    const originalView = document.documentElement.classList.contains('ru-orig');

    if (!originalView) {
      for (let i = S.splices.authors.length - 1; i >= 0; i--) {
        const s = S.splices.authors[i];
        if (s.attr) {
          // attribute-only splice (shreddit-post/shreddit-comment author)
          if (!s.el || !s.el.isConnected) { S.splices.authors.splice(i, 1); continue; }
          if (s.el.getAttribute(s.attr) !== s.newText) s.el.setAttribute(s.attr, s.newText);
          continue;
        }
        let el = s.el;
        if (!el || !el.isConnected) {
          const owner = s.id === 'post' ? postNode() : S.index.get(s.id);
          if (!owner) { S.splices.authors.splice(i, 1); continue; }
          let cand = null;
          if (s.id === 'post') {
            cand = [...owner.querySelectorAll('a[href^="/user/"], [slot="authorName"], shreddit-post-author, .tagline .author')]
              .find((x) => isDeletedAuthor(textOf(x)) || USER_HREF_RE.test(x.getAttribute('href') || '')) || null;
          } else {
            cand = commentAuthorEl(owner);
          }
          if (!cand) continue;
          el = cand;
          s.el = el;
        }
        if (!el.hasAttribute('data-ru-author-swapped') || normWS(el.textContent) !== normWS(s.newText)) {
          el.textContent = s.newText;
          if (s.newHref) el.setAttribute('href', s.newHref);
          el.classList.add('ru-author-link');
          el.setAttribute('data-ru-author-swapped', '1');
        }
      }

      for (let i = S.splices.titles.length - 1; i >= 0; i--) {
        const s = S.splices.titles[i];
        if (s.attr) {
          let owner = s.el;
          if (!owner || !owner.isConnected) owner = postNode();
          if (!owner) { S.splices.titles.splice(i, 1); continue; }
          s.el = owner;
          if (owner.getAttribute(s.attr) !== s.next) owner.setAttribute(s.attr, s.next);
          continue;
        }
        let el = s.el;
        if (!el || !el.isConnected) {
          const root = postNode();
          if (!root) { S.splices.titles.splice(i, 1); continue; }
          el = postTitleEls(root).find((x) => isPlaceholderText(textOf(x)) || !normWS(textOf(x)) || x.hasAttribute('data-ru-title-swapped')) || null;
          if (!el) continue;
          s.el = el;
        }
        if (normWS(el.textContent) !== normWS(s.next)) {
          el.textContent = s.next;
          el.setAttribute('data-ru-title-swapped', '1');
          el.setAttribute('data-ru-title-restored', '1');
        }
      }
    }

    for (const id of [...S.doneBodies]) {
      const owner = S.bodyOwner.get(id);
      const indexed = S.index.get(id);
      let present = false;
      for (const el of [owner, indexed]) {
        if (!el || !el.isConnected) continue;
        try { present = !!el.querySelector(`[data-ru-comment="${id}"]`); } catch (_e) { present = true; }
        if (present) { S.bodyOwner.set(id, el); break; }
      }
      // The block may still sit on an older duplicate root while S.index now
      // points at a new one. Forgetting doneBodies in that case appended a
      // second restored body; look for the block anywhere before resetting.
      if (!present) {
        try {
          const block = document.querySelector(`[data-ru-comment="${id}"]`);
          if (block) {
            present = true;
            S.bodyOwner.set(id, closestCommentRoot(block) || block.parentElement);
          }
        } catch (_e) { present = true; }
      }
      if (!present) { S.doneBodies.delete(id); S.bodyOwner.delete(id); }
    }

    for (const [id, node] of [...S.injected]) {
      if (!node.isConnected) {
        const holder = node.parentElement;
        if (holder) markThreadParent(holder);
        node.remove();
        S.injected.delete(id);
        S.injectAttempted.delete(id);
        if (S.hadInjections) { S.threadScanned = false; S.scanNext = 0; }
      }
    }
    if (S.lineParents.size) syncLastThreadChildren();
  }

  /* ────────────────────────── deep-scan gating ───────────────────────── */

  function parseCountText(t) {
    const m = String(t || '').match(/([\d.,]+)\s*(k|m)?\s+comments?\b/i);
    if (!m) return 0;
    let v = parseFloat(m[1].replace(/,/g, ''));
    if (!isFinite(v)) return 0;
    if (/^k$/i.test(m[2] || '')) v *= 1000;
    if (/^m$/i.test(m[2] || '')) v *= 1000000;
    return Math.round(v);
  }

  function declaredCommentCount() {
    if (S.declared) return S.declared;
    let n = 0;
    const root = postNode();
    if (root && root.getAttribute) {
      for (const attr of ['comment-count', 'comment_count', 'data-comment-count', 'data-comments-count', 'num_comments', 'num-comments']) {
        const v = root.getAttribute(attr);
        const num = v && parseInt(String(v).replace(/[^\d]/g, ''), 10);
        if (num > 0) { n = num; break; }
      }
    }
    if (!n) {
      const sels = '[slot="comment-count"], #comment-count, .comment-count, [data-testid="comment-count"], shreddit-comment-count, .panestack-title .title';
      for (const el of document.querySelectorAll(sels)) {
        const num = parseCountText(textOf(el));
        if (num) { n = num; break; }
      }
    }
    if (!n) {
      for (const el of document.querySelectorAll('a[href*="#comments"], a[href$="/comments/"]')) {
        const num = parseCountText(textOf(el));
        if (num) { n = num; break; }
      }
    }
    if (!n && S.post && S.post.num_comments) n = S.post.num_comments;
    S.declared = n || 0;
    return S.declared;
  }

  function moreAffordance() {
    try {
      return !!document.querySelector(
        'shreddit-comment[data-more], shreddit-comment-more-comments, ' +
        '.morechildren, .more-replies, button.more-comments, [slot="more-comments"]'
      );
    } catch (_e) {
      return false;
    }
  }

  function hiddenHint() {
    const declared = declaredCommentCount();
    const rendered = S.index.size;
    let hint = declared > 0 && rendered > 0 ? Math.max(0, declared - rendered) : 0;
    if (moreAffordance()) hint = Math.max(hint, CFG.scanMinHidden);
    if (S.hadInjections) hint = Math.max(hint, 1);
    return hint;
  }

  function deepScanWanted(force) {
    if (force) return true;
    if (S.threadScanned) return false;
    if (Date.now() < (S.scanNext || 0)) return false;
    // The archive is the only way to learn whether comments are missing from
    // Reddit's DOM, so scan each post once even when the rendered/declared
    // counts happen to agree. Later passes fall back to the hidden hint.
    if (!S.deepAttempted) return true;
    return hiddenHint() >= CFG.scanMinHidden;
  }

  function scheduleDeep(force) {
    if (S.deepScheduled) return;
    if (!force && (S.threadScanned || !deepScanWanted(false))) return;
    S.deepScheduled = true;
    clearTimeout(S.deepTimer);
    const fire = () => {
      // A pass in flight would swallow the deep flag (pass() would only set
      // S.dirty), so wait for it to finish instead of losing the scan.
      if (S.running) { S.deepTimer = setTimeout(fire, 1500); return; }
      S.deepScheduled = false;
      // `force` here only bypasses the scan gates; it must not force a fresh
      // archive download on every capped injection wave.
      if (force || !document.hidden) pass({ deep: true }).catch((e) => warn('deep pass failed', e));
    };
    S.deepTimer = setTimeout(fire, DEVICE.lite ? 2200 : 1100);
  }

  // A partial tree/search response leaves threadScanned=false with a cooldown.
  // No DOM mutation may follow that cooldown, which used to mean the retry
  // never happened. Wake the scan after the cooldown a bounded number of times.
  function scheduleScanRetry() {
    if (S.scanTimer || S.scanRetries >= 4) return;
    S.scanTimer = setTimeout(fireScanRetry, Math.max(10000, CFG.scanRetry));
  }

  function fireScanRetry() {
    S.scanTimer = null;
    if (S.running) { S.scanTimer = setTimeout(fireScanRetry, 3000); return; }
    if (document.hidden) {
      // Waiting for the tab must not consume a retry; wake again later.
      S.scanTimer = setTimeout(fireScanRetry, 60000);
      return;
    }
    S.scanRetries++;
    pass({ deep: true }).catch((e) => warn('scan retry failed', e));
  }

  /* ────────────────────────── restore placeholders ───────────────────── */

  async function restorePlaceholders(list) {
    const stats = { authors: 0, bodies: 0 };
    if (!list.length) return stats;
    const gen = S.gen;
    const pid = S.postId;
    const stale = () => gen !== S.gen || S.postId !== pid;

    const need = list.filter((x) => {
      if (!S.archive || !S.archive.map) return true;
      const c = S.archive.map.get(x.id);
      if (!c) return true;
      // The thread tree can carry [deleted]/[removed] stubs while the per-id
      // endpoint still has the real author/body — fetch the better record.
      if (x.authorDeleted && (!c.author || isDeletedAuthor(c.author))) return true;
      if (x.bodyDeleted && (!c.body || isPlaceholderText(normWS(c.body)))) return true;
      return false;
    });
    if (need.length) {
      const found = await fetchCommentsByIds(need.map((x) => x.id));
      // A navigation during the request used to merge post A's comments into
      // a fresh archive labelled with post B's id.
      if (stale()) return stats;
      if (found.size) await mergeArchiveComments([...found.values()]);
      if (stale()) return stats;
    }

    let budget = Date.now();
    for (const item of list) {
      if (stale()) return stats;
      const c = S.archive && S.archive.map ? S.archive.map.get(item.id) : null;
      if (!c || !item.el.isConnected) {
        // Only back off when an archive actually exists and lacks the record.
        // Backing off while no archive has been fetched yet delayed every
        // placeholder for a minute after a failed by-id lookup, even though
        // the thread archive arrived moments later.
        if (!item.el.isConnected) continue;
        if (S.archive && S.archive.map && S.archive.map.size) {
          S.attempts.set(item.id, Date.now() + 60000);
        }
        continue;
      }
      const r = restoreComment(item.el, c, { author: item.authorDeleted, body: item.bodyDeleted });
      stats.authors += r.authors;
      stats.bodies += r.bodies;
      if (r.authors || r.bodies) S.attempts.delete(item.id);
      if (Date.now() - budget > CFG.idleBudgetMs) {
        await sleep(0);
        if (stale()) return stats;
        budget = Date.now();
      }
    }
    return stats;
  }

  /* ─────────────────────────────── pipeline ───────────────────────────── */

  function accumulate(stats) {
    S.stats.postText += stats.postText;
    S.stats.postMedia += stats.postMedia;
    S.stats.authors += stats.authors;
    S.stats.commentAuthors += stats.commentAuthors;
    S.stats.commentBodies += stats.commentBodies;
    S.stats.injected += stats.injected;
    for (const f of stats.failures) {
      if (!S.stats.failures.includes(f)) S.stats.failures.push(f);
    }
    if (stats.failures.length && !S.lastFailureAt) S.lastFailureAt = Date.now();
  }

  function summaryStatus(stats) {
    const total = totalRestored();
    if (stats.failures.length) {
      return ['!', TXT.partial + ': ' + [...new Set(stats.failures)].join(', ') + ' · ' + total + ' ' + TXT.restored];
    }
    if (total) return ['✓', TXT.hint(total)];
    return ['·', TXT.none];
  }

  // Shift-click / rescan: throw away every cache that could answer with the
  // old answer, then run a forced deep pass. If a pass is already running, its
  // generation becomes stale; the finally block below restarts a forced pass
  // once it lets go of S.running (a plain pass() call here would be dropped).
  function hardRescan() {
    const pid = S.postId || currentPostId();
    S.gen++;
    Net.clear();
    try { Health.map.clear(); } catch (_e) { }
    if (pid) {
      try {
        Store.remove('post', pid);
        Store.remove('archive', pid);
      } catch (_e) { }
    }
    S.post = null;
    S.archive = null;
    S.archivePromise = null;
    S.live = null;
    S.threadScanned = false;
    S.deepScheduled = false;
    S.deepAttempted = false;
    clearTimeout(S.deepTimer);
    S.deepTimer = null;
    S.scanNext = 0;
    S.indexFullAt = 0;
    S.verifyPending.clear();
    S.injectedWaves = 0;
    S.scanRetries = 0;
    clearTimeout(S.scanTimer);
    S.scanTimer = null;
    if (S.running) {
      S.pendingForce = true;
      return Promise.resolve();
    }
    return pass({ force: true, deep: true });
  }

  async function pass(opts = {}) {
    const pid = currentPostId();
    if (!pid) return;
    if (S.running) { S.dirty = true; return; }
    if (pid !== S.postId || S.postDetached) {
      resetForPost(pid);
      S.postDetached = false;
      // Also cover a navigation that bypassed the history hooks.
      if (!S.awaitingPostId && !postNode(true)) {
        S.awaitingPostId = pid;
        S.awaitTries = 0;
      }
    }

    // While original view is active, do not rewrite Reddit's DOM or fetch
    // archives. Doing so made titles/authors flip back under the "original"
    // pill and kept appending title splices on every pass.
    if (document.documentElement.classList.contains('ru-orig')) {
      setStatus('O', TXT.original);
      return;
    }

    // Right after an SPA navigation Reddit may not have swapped the post DOM
    // yet. Restoring now would write post B's archive into post A's nodes.
    // Wait for postNode(true) to see B; the mutation observer and the 500 ms /
    // 1800 ms / 3500 ms nav retries keep trying.
    if (S.awaitingPostId === pid) {
      if (postNode(true)) {
        S.awaitingPostId = null;
        S.awaitTries = 0;
      } else {
        S.awaitTries++;
        if (S.awaitTries > 8) {
          // Odd layout with no pid markers: fall back rather than never restore.
          S.awaitingPostId = null;
          S.awaitTries = 0;
        } else {
          setStatus('…', TXT.checking);
          schedule('await-dom', 700);
          return;
        }
      }
    }

    S.running = true;
    S.passes++;
    const stats = emptyStats();
    const gen = S.gen;
    // Every await below can span a client-side navigation. The generation
    // token is the only safe way to keep a pass for post A from writing into
    // post B (old post data, old title splices, old comment bodies).
    const halted = () => gen !== S.gen || currentPostId() !== pid ||
      document.documentElement.classList.contains('ru-orig');

    try {
      ensureStyle();
      const now = Date.now();
      if (!S.index.size || opts.force || opts.deep || S.injected.size || now - S.indexFullAt > 4000) {
        refreshIndex(document);
        S.indexFullAt = now;
      }
      auditSplices();
      reconcileInjected();

      S.postLookupFailed = false;
      S.lookupFailed = false;

      const pst = postState();
      const placeholders = collectPlaceholders();
      const canReach = !document.hidden || !!opts.force;
      const wantDeep = canReach && deepScanWanted(opts.force || opts.deep);
      if (wantDeep) S.deepAttempted = true;

      if (!pst.any && !placeholders.length && !wantDeep) {
        if (!totalRestored()) setStatus('·', TXT.idle + ' · shift: rescan');
        return;
      }

      setStatus('…', TXT.checking);

      if (pst.any) {
        try {
          const post = await fetchPost(pid);
          if (halted()) return;
          if (post) {
            const r = restorePost(post, pst);
            stats.postText += r.postText;
            stats.postMedia += r.postMedia;
            stats.authors += r.authors;
          } else if (S.postLookupFailed) {
            stats.failures.push('post');
          }
        } catch (e) {
          if (halted()) return;
          S.lastError = e;
          stats.failures.push('post');
        }
      }

      if (placeholders.length) {
        try {
          const r = await restorePlaceholders(placeholders);
          if (halted()) return;
          stats.commentAuthors += r.authors;
          stats.commentBodies += r.bodies;
          if (!r.authors && !r.bodies && S.lookupFailed) stats.failures.push('comments');
        } catch (e) {
          if (halted()) return;
          S.lastError = e;
          stats.failures.push('comments');
        }
      }

      if (wantDeep) {
        try {
          const arch = await fetchArchiveThread(pid, { force: !!opts.force });
          if (halted()) return;
          if (!arch || (arch.pid && arch.pid !== pid)) {
            stats.failures.push('archive');
            S.scanNext = Date.now() + CFG.scanRetry;
            scheduleScanRetry();
          } else {
            const still = collectPlaceholders();
            if (still.length) {
              const r = await restorePlaceholders(still);
              if (halted()) return;
              stats.commentAuthors += r.authors;
              stats.commentBodies += r.bodies;
            }
            const n = await injectMissing(pid);
            if (halted()) return;
            if (n) { stats.injected += n; S.hadInjections = true; }
            // A partial tree/search/pullpush response must not permanently
            // close the deep scan. Keep it open for a later retry, and keep it
            // open while injectMissing has another capped wave queued.
            if (!arch.threadLoaded) stats.failures.push('archive');
            S.threadScanned = arch.complete !== false && arch.threadLoaded !== false && !S.deepScheduled;
            if (!S.threadScanned) {
              S.scanNext = Date.now() + CFG.scanRetry;
              scheduleScanRetry();
            }
          }
        } catch (e) {
          if (halted()) return;
          S.lastError = e;
          stats.failures.push('archive');
          S.scanNext = Date.now() + CFG.scanRetry;
          scheduleScanRetry();
        }
      } else if (!S.threadScanned) {
        scheduleDeep();
      }

      if (halted()) return;
      syncMoreRowThreads();
      accumulate(stats);
      const [sign, title] = summaryStatus(stats);
      if (document.documentElement.classList.contains('ru-orig')) setStatus('O', TXT.original);
      else setStatus(sign, title);
    } catch (e) {
      if (halted()) return;
      S.lastError = e;
      warn(e);
      setStatus('×', TXT.error);
    } finally {
      S.running = false;
      if (S.pendingForce) {
        S.pendingForce = false;
        pass({ force: true, deep: true }).catch((e) => warn('forced pass failed', e));
      } else if (S.dirty) {
        S.dirty = false;
        schedule('dirty');
      }
    }
  }

  function resetForPost(pid) {
    // Revert every recorded splice before dropping the records. If Reddit
    // reuses the post/comment nodes across an SPA navigation, leaving the
    // restored text behind with no splice record made the original view
    // impossible to recover and let old titles leak into the next post.
    for (const swap of S.splices.authors) {
      const el = swap.el;
      if (!el || !el.isConnected) continue;
      // Only undo our own value. Reddit may have already reused this node for
      // the next post with fresh text; reverting that would write the previous
      // post's author over it.
      if (swap.attr) {
        if (el.getAttribute(swap.attr) === swap.newText) el.setAttribute(swap.attr, swap.origText);
        continue;
      }
      if (swap.newText != null && normWS(el.textContent) !== normWS(swap.newText)) {
        // Reddit already replaced our text; just drop our markers.
        el.removeAttribute('data-ru-author-swapped');
        el.removeAttribute('data-ru-author-name');
        continue;
      }
      el.textContent = swap.origText;
      if (swap.origHref) el.setAttribute('href', swap.origHref);
      else el.removeAttribute('href');
      if (swap.origClass != null) el.className = swap.origClass;
      if (swap.origAuthorAttr != null) el.setAttribute('author', swap.origAuthorAttr);
      el.removeAttribute('data-ru-author-swapped');
      el.removeAttribute('data-ru-author-name');
      if (!swap.origClass || String(swap.origClass).indexOf('ru-author-link') === -1) {
        el.classList.remove('ru-author-link');
      }
    }
    for (const swap of S.splices.titles) {
      const el = swap.el;
      if (!el || !el.isConnected) continue;
      if (swap.attr) {
        if (el.getAttribute(swap.attr) === swap.next) el.setAttribute(swap.attr, swap.orig);
      } else if (normWS(el.textContent) === normWS(swap.next)) {
        el.textContent = swap.orig;
      }
      el.removeAttribute('data-ru-title-swapped');
      el.removeAttribute('data-ru-title-restored');
      if (el.getAttribute('data-ru-kind') === 'title') el.removeAttribute('data-ru-kind');
    }

    // Remove all restored DOM, not only nodes tagged with another post id.
    // Post body/media blocks and empty top wrappers had no data-ru-post, so a
    // reused post node could keep a stale restored body and suppress the new
    // one.
    document.querySelectorAll('.ru-restored-block, [data-ru-injected], .ru-inj, .ru-inj-top, [data-ru-restored]').forEach((n) => {
      if (n && n.parentNode) n.remove();
    });
    document.querySelectorAll('[data-ru-placeholder]').forEach((n) => n.removeAttribute('data-ru-placeholder'));

    S.postId = pid;
    S.gen++;
    oldDocCache = null;
    S.view = 'restored';
    document.documentElement.classList.remove('ru-orig');
    S.postLookupFailed = false;
    S.lookupFailed = false;
    S.index.clear();
    S.injected.clear();
    S.injectedParents.clear();
    for (const owner of [...S.lineParents.keys()]) {
      if (owner && owner.classList && !owner.classList.contains('ru-inj')) clearNativeThreadLine(owner);
    }
    // The tracked owners above cover the common case; this sweep also clears
    // strips on a native reply whose container stopped being tracked while the
    // SPA kept its DOM around.
    for (const n of document.querySelectorAll('.ru-branch-off, .ru-branch-mask, .ru-last-thread-child')) {
      n.classList.remove('ru-branch-off', 'ru-branch-mask', 'ru-last-thread-child');
    }
    for (const container of [...S.stripEnds.keys()]) resetStripEnd(container);
    S.stripQueue.clear();
    S.stripScrollY = -1;
    S.stripScrollH = 0;
    if (S.stripRO) {
      try { S.stripRO.disconnect(); } catch (_e) { }
      S.stripRO = null;
      S.stripROMap = null;
      S.stripROSize = null;
    }
    bindStripResizeObserver();
    // The intersection observer retained every comment element from every
    // visited post (strong refs). Recreate it per post so detached threads can
    // be collected and stale observations cannot fire on the new DOM.
    if (S.stripIO) {
      try { S.stripIO.disconnect(); } catch (_e) { }
      S.stripIO = null;
      S.stripIOMap = null;
      bindStripEndObserver();
    }
    S.lineParents.clear();
    S.lineWasHidden.clear();
    S.moreLoading.clear();
    S.doneBodies.clear();
    S.doneAuthors.clear();
    S.bodyOwner.clear();
    S.gaveUp.clear();
    S.injectAttempted.clear();
    S.verifyPending.clear();
    S.pendingParent.clear();
    S.attempts = new Map();

    S.archive = null;
    S.archivePromise = null;
    S.post = null;
    S.live = null;
    S.stats = emptyStats();
    S.splices = { authors: [], titles: [] };

    S.indexFullAt = 0;
    S.doneCheckedAt = 0;
    S.threadScanned = false;
    S.deepScheduled = false;
    S.deepAttempted = false;
    S.scanNext = 0;
    S.declared = 0;
    S.lastError = null;
    S.lastFailureAt = 0;
    S.injectDebug = null;
    S.fallbacks = 0;
    S.injectedWaves = 0;
    S.hadInjections = false;
    S.stateCache = new WeakMap();
    S.probeCache = new Map();

    clearTimeout(S.timer);
    S.timer = null;
    clearTimeout(S.deepTimer);
    S.deepTimer = null;
    clearTimeout(S.verifyTimer);
    S.verifyTimer = null;
    clearTimeout(S.scanTimer);
    S.scanTimer = null;
    S.scanRetries = 0;
    for (const t of S.navTimers) clearTimeout(t);
    S.navTimers = [];
  }

  /* ──────────────────────────────── view ─────────────────────────────── */

  function toggleView() {
    setView(!document.documentElement.classList.contains('ru-orig'));
  }

  function applyViewThreadlines(showOriginal) {
    if (isOldRedditDoc()) return;
    if (showOriginal) {
      for (const [owner, container] of [...S.lineParents]) {
        if (owner && owner.classList && !owner.classList.contains('ru-inj')) {
          const line = stripLineOf(owner);
          if (line) {
            line.classList.remove('ru-line-shown');
            if (S.lineWasHidden.has(owner)) line.classList.add('hidden');
          }
          owner.classList.remove('ru-has-restored-kids');
        }
        if (container && container.children) {
          for (const kid of container.children) {
            if (!kid.classList) continue;
            kid.classList.remove('ru-last-thread-child', 'ru-strip-ended', 'ru-branch-mask');
            if (kid.tagName === 'SHREDDIT-COMMENT') {
              const branch = nativeBranchlineOf(kid);
              if (branch) branch.classList.remove('ru-branch-off');
            }
          }
          resetStripEnd(container);
        }
      }
      // Containers whose owner stopped being tracked still carry our classes.
      for (const n of document.querySelectorAll('.ru-last-thread-child, .ru-strip-ended, .ru-branch-mask, .ru-branch-off')) {
        n.classList.remove('ru-last-thread-child', 'ru-strip-ended', 'ru-branch-mask', 'ru-branch-off');
      }
      return;
    }
    // Back to restored: re-assert every parent line and its physical end.
    for (const [owner, container] of [...S.lineParents]) {
      if (owner && owner.isConnected && container && container.isConnected) {
        markThreadParent(container);
        markLastThreadChild(container, true);
      }
    }
    syncLastThreadChildren();
  }

  function setView(showOriginal) {
    S.view = showOriginal ? 'original' : 'restored';
    document.documentElement.classList.toggle('ru-orig', !!showOriginal);

    for (const swap of S.splices.authors) {
      const el = swap.el;
      if (!el || !el.isConnected) continue;
      if (swap.attr) {
        el.setAttribute(swap.attr, showOriginal ? swap.origText : swap.newText);
        continue;
      }
      if (showOriginal) {
        el.textContent = swap.origText;
        if (swap.origHref) el.setAttribute('href', swap.origHref);
        else el.removeAttribute('href');
        if (swap.origClass != null) el.className = swap.origClass;
        if (swap.origAuthorAttr != null) el.setAttribute('author', swap.origAuthorAttr);
      } else {
        el.textContent = swap.newText;
        if (swap.newHref) el.setAttribute('href', swap.newHref);
        el.classList.add('ru-author-link');
        if (swap.newAuthorAttr != null) el.setAttribute('author', swap.newAuthorAttr);
      }
    }

    for (const swap of S.splices.titles) {
      if (!swap.el || !swap.el.isConnected) continue;
      if (swap.attr) swap.el.setAttribute(swap.attr, showOriginal ? swap.orig : swap.next);
      else swap.el.textContent = showOriginal ? swap.orig : swap.next;
    }

    for (const fold of document.querySelectorAll('[data-ru-fold-hidden]')) {
      if (showOriginal) fold.style.removeProperty('display');
      else fold.style.setProperty('display', 'none', 'important');
    }

    applyViewThreadlines(!!showOriginal);

    setStatus(showOriginal ? 'O' : '✓',
      showOriginal ? TXT.original : TXT.hint(totalRestored()));
    // Toggling back to restored should fill anything that was skipped while
    // original view was active.
    if (!showOriginal) schedule('view-restored', 180);
  }

  /* ─────────────────────────── scheduling / IO ────────────────────────── */

  function schedule(reason, delay) {
    if (S.timer) clearTimeout(S.timer);
    S.timer = setTimeout(() => {
      S.timer = null;
      pass({}).catch((e) => warn('pass failed', e));
    }, delay == null ? CFG.debounce : delay);
    log('scheduled', reason);
  }

  function startObserver() {
    if (S.observer) S.observer.disconnect();
    S.observer = new MutationObserver((mutations) => {
      let hit = false;
      let removed = false;

      for (const m of mutations) {
        if (m.type !== 'childList') continue;
        if (m.target && m.target !== document.body) invalidateStateCache(m.target);

        // Keep a clicked row's branch closed until Reddit's own mutations
        // settle.  Ignore our own inserted nodes, otherwise restoring one
        // archive comment would re-block its siblings.
        if (S.moreLoading.size) {
          let foreign = false;
          for (const n of m.addedNodes) {
            if (!isEl(n)) continue;
            if (n.hasAttribute && (n.hasAttribute('data-ru-injected') || n.hasAttribute('data-ru-comment') ||
              n.hasAttribute('data-ru-restored'))) continue;
            foreign = true;
            touchMoreLoading(n);
          }
          for (const n of m.removedNodes) {
            if (!isEl(n)) continue;
            if (n.hasAttribute && n.hasAttribute('data-ru-injected')) continue;
            if (n.classList && n.classList.contains('ru-inj')) continue;
            foreign = true;
          }
          if (foreign) touchMoreLoading(m.target);
        }

        if ((S.injected.size || S.doneBodies.size) && m.removedNodes && m.removedNodes.length) {
          for (const n of m.removedNodes) {
            if (!isEl(n)) continue;
            if ((n.matches && n.matches('.ru-inj,[data-ru-comment],[data-ru-injected]')) ||
              (n.querySelector && n.querySelector('.ru-inj,[data-ru-comment],[data-ru-injected]'))) {
              removed = true;
              break;
            }
          }
        }

        for (const n of m.addedNodes) {
          if (!isEl(n)) continue;
          if (n.hasAttribute && (n.hasAttribute('data-ru-injected') || n.hasAttribute('data-ru-comment'))) continue;
          if ((n.matches && n.matches(SEL_COMMENT_ANY)) || (n.querySelector && n.querySelector(SEL_COMMENT_ANY))) {
            refreshIndex(n);
            hit = true;
          }
        }
      }

      if (removed) schedule('repair', 600);
      if (hit) schedule('comments-added');
    });

    try {
      S.observer.observe(document.body || document.documentElement, { childList: true, subtree: true });
    } catch (_e) { }
  }

  function hookNavigation() {
    if (S.navHooked) return;
    S.navHooked = true;

    const onChange = () => {
      const pid = currentPostId();
      if (!pid) {
        // Reddit writes intermediate history entries without a post id while
        // opening/navigating. resetForPost(null) used to delete every ghost on
        // those writes. Only mark a real departure; the next pass for a post
        // will do a full reset because postDetached is set.
        if (!/\/comments\//i.test(location.pathname)) S.postDetached = true;
        return;
      }
      if (pid !== S.postId || S.postDetached) {
        resetForPost(pid);
        S.postDetached = false;
        S.awaitingPostId = pid;
        S.awaitTries = 0;
        // Keep both retries reachable for a client-side navigation that
        // renders slowly, and clear them on the next reset so they cannot fire
        // into a different post.
        for (const t of S.navTimers) clearTimeout(t);
        S.navTimers = [
          setTimeout(() => pass({}).catch(() => { }), 500),
          setTimeout(() => pass({}).catch(() => { }), 1800),
          setTimeout(() => pass({}).catch(() => { }), 3500)
        ];
      }
    };

    window.addEventListener('popstate', onChange);
    for (const fn of ['pushState', 'replaceState']) {
      const orig = history[fn];
      if (typeof orig !== 'function') continue;
      history[fn] = function () {
        const r = orig.apply(this, arguments);
        try { onChange(); } catch (_e) { }
        return r;
      };
    }
    if (window.navigation && typeof window.navigation.addEventListener === 'function') {
      try { window.navigation.addEventListener('navigatesuccess', onChange); } catch (_e) { }
    }
  }

  // When a partial archive leaves a "more replies" row visible, Reddit owns
  // the load.  Scan again after the click so the freshly rendered comments are
  // indexed and any deleted ones among them are restored in place.
  function bindMoreWatchers() {
    document.addEventListener('click', (ev) => {
      if (isOldRedditDoc()) return;
      const hit = ev.target && ev.target.closest ? ev.target.closest(MORE_ROW_QUERY) : null;
      // The live loader's button has no class; its parent faceplate-partial is
      // the row.  isInlineMoreRow rejects "continue this thread" and unrelated
      // partials, so a media/avatar click is ignored.
      const t = hit && isInlineMoreRow(hit) ? hit : null;
      if (!t) return;
      if (isContinueThreadLink(t)) return;
      // Keep injection closed while Reddit removes this row and renders the
      // branch, so an archived comment cannot appear as a ghost in between.
      const loadContainer = rowReplyContainer(t);
      if (loadContainer) {
        const now = Date.now();
        S.moreLoading.set(loadContainer, { exp: now + 1500, until: now + 8000 });
      }
      // A quick pass restores any deleted placeholders Reddit rendered.  A
      // deep pass is also needed: after the row disappears, comments that are
      // still absent are the ones only the archive has.  Delay it so Reddit's
      // branch has actually rendered; injecting during its loading state is
      // what produced the duplicate ghosts this replaces.
      schedule('more-clicked', 700);
      const deep = setTimeout(() => {
        S.navTimers = S.navTimers.filter((x) => x !== deep);
        scheduleDeep(true);
      }, 900);
      const late = setTimeout(() => {
        S.navTimers = S.navTimers.filter((x) => x !== late);
        scheduleDeep(true);
      }, 3200);
      S.navTimers.push(deep, late);
    }, true);
  }

  /* ───────────────────────────────── boot ─────────────────────────────── */

  function boot() {
    if (S.started) return;
    S.started = true;
    if (!/\/comments\/[a-z0-9]+/i.test(location.pathname)) return;

    ensureStyle();
    watchTheme();
    setStatus('·', TXT.starting);
    bindCollapseWatchers();
    bindMoreWatchers();
    bindGallery();
    hookNavigation();
    startObserver();
    refreshIndex(document);

    schedule('boot', 260);
    setTimeout(() => pass({}).catch(() => { }), 1200);

    window.addEventListener('visibilitychange', () => {
      if (!document.hidden) schedule('visible', 140);
    });
    window.addEventListener('online', () => schedule('online', 300));
    window.addEventListener('offline', () => setStatus('!', TXT.offline));
  }

  /* ─────────────────────────────── exports ───────────────────────────── */

  window.__REDDIT_RESTORE__ = {
    version: VERSION,
    get state() {
      return {
        postId: S.postId,
        running: S.running,
        passes: S.passes,
        view: S.view,
        indexed: S.index.size,
        injected: S.injected.size,
        fallbacks: S.fallbacks,
        archiveSize: S.archive && S.archive.map ? S.archive.map.size : 0,
        archiveSource: S.archive ? S.archive.source : null,
        archivePid: S.archive ? S.archive.pid : null,
        liveOk: S.live ? S.live.ok : null,
        hiddenHint: (() => { try { return hiddenHint(); } catch (_e) { return -1; } })(),
        threadScanned: S.threadScanned,
        net: JSON.parse(JSON.stringify(S.net)),
        stats: JSON.parse(JSON.stringify(S.stats)),
        failures: S.stats.failures.slice(),
        lastError: S.lastError ? String(S.lastError.message || S.lastError) : null,
        device: DEVICE,
        injectDebug: S.injectDebug ? JSON.parse(JSON.stringify(S.injectDebug)) : null
      };
    },
    rescan() {
      return hardRescan();
    },
    pass,
    setView,
    toggleView,
    _internals: {
      sanitizeHTML, bodyHTMLFrom, normalizeMediaURL, mediaCandidates, mediaHTML, parseLiveJSON,
      CFG, S, childContainerOf, injectMissing, collectPlaceholders, refreshIndex,
      declaredCommentCount, hiddenHint, probeExists, ensureLive, pass, resetForPost, measureReplyTree,
      markLastThreadChild, lastStripChild, sweepVisibleStrips
    }
  };

  boot();
})();
