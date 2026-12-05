window.FF_STANDALONE = true;
/* Android platform layer for FluencyForge.
   Provides the same `claude.use(name)` interface the app expects, backed by:
   - Gemini API (your own key, stored only on this phone) for AI
   - Android speech recognition and text-to-speech (Capacitor plugins)
   - On-device storage (Capacitor Preferences) for progress and history */
(function () {
  const cap = window.capacitorExports;
  const reg = n => { try { return cap && cap.registerPlugin(n); } catch (e) { return null; } };
  const SR = reg('SpeechRecognition'), TTS = reg('TextToSpeech'), PREF = reg('Preferences');
  const HTTP = (cap && cap.CapacitorHttp) || reg('CapacitorHttp');
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  /* ---------- Gemini ---------- */
  const MODELS = ['gemini-flash-latest', 'gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-flash-lite-latest', 'gemini-3.5-flash-lite'];
  const getKey = () => (lsGet('ff-gkey') || '').trim();
  async function gemini(prompt, opts) {
    const key = getKey(); if (!key) throw {code: 'no_key'};
    const input = Array.isArray(prompt) ? prompt.map(m => m.content).join('\n\n') : String(prompt);
    const saved = lsGet('ff-gmodel');
    const list = [...new Set([saved, ...MODELS].filter(Boolean))];
    let lastErr = {code: 'unavailable'};
    for (const m of list) {
      let res; const ctl = new AbortController(), tmr = setTimeout(() => ctl.abort(), (opts && opts.timeout) || 70000);
      try {
        res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent', {
          method: 'POST', headers: {'Content-Type': 'application/json', 'x-goog-api-key': key},
          signal: ctl.signal, body: JSON.stringify(opts && opts.search ? {contents: [{role: 'user', parts: [{text: input}]}], tools: [{google_search: {}}], generationConfig: {temperature: 0.3}} : {contents: [{role: 'user', parts: [{text: input}]}], generationConfig: {responseMimeType: 'application/json', temperature: 0.9}})
        });
      } catch (e) { clearTimeout(tmr); if (ctl.signal.aborted) throw {code: 'timeout'}; throw {code: 'offline', message: 'No internet connection'}; }
      clearTimeout(tmr);
      if (res.status === 404) { lastErr = {code: 'no_model'}; continue; }
      if (res.status === 429) throw {code: 'rate_limited'};
      if (res.status === 400 || res.status === 401 || res.status === 403) {
        const t = await res.text();
        if (/API.?key|PERMISSION|permission|invalid/i.test(t)) throw {code: 'bad_key'};
        lastErr = {code: 'unavailable', message: t.slice(0, 200)}; continue;
      }
      if (!res.ok) { lastErr = {code: 'unavailable'}; continue; }
      const data = await res.json();
      const text = ((data.candidates || [])[0] || {}).content?.parts?.map(p => p.text || '').join('') || '';
      if (!text) { lastErr = {code: 'unavailable'}; continue; }
      if (saved !== m) lsSet('ff-gmodel', m);
      return {text, truncated: false};
    }
    throw lastErr;
  }
  const sample = Object.assign((input) => gemini(input), {limits: async () => ({images: false})});

  /* ---------- text to speech ---------- */
  const tts = TTS ? {
    speak: async (text, o) => { await TTS.speak({text: String(text).slice(0, 3000), lang: 'en-GB', rate: (o && o.rate) || 1, pitch: (o && o.pitch) || 1, volume: 1, category: 'playback', queueStrategy: 0}); },
    stop: () => TTS.stop().catch(() => {})
  } : null;

  /* ---------- speech recognition (continuous, with auto-restart) ---------- */
  let dict = null;
  if (SR) {
    const h = {partial: [], final: [], state: []};
    const emit = (k, v) => h[k].forEach(f => { try { f(v); } catch (e) {} });
    let want = false, last = '', errs = 0, ready = false;
    const opts = {language: 'en-US', partialResults: true, popup: false, maxResults: 1};
    async function setup() {
      if (ready) return; ready = true;
      await SR.addListener('partialResults', d => { const t = (d.matches || [])[0] || ''; if (t) { last = t; errs = 0; emit('partial', {text: t}); } });
      await SR.addListener('listeningState', d => {
        if (d.status !== 'stopped') return;
        if (last) { emit('final', {text: last}); last = ''; }
        if (want) setTimeout(go, 200); else emit('state', {state: 'idle', reason: 'stopped'});
      });
    }
    async function go() {
      if (!want) return;
      try { await SR.start(opts); }
      catch (e) {
        errs++;
        if (errs < 4 && want) setTimeout(go, 400);
        else { want = false; emit('state', {state: 'idle', reason: 'error'}); }
      }
    }
    dict = {
      onPartial: f => h.partial.push(f), onFinal: f => h.final.push(f), onState: f => h.state.push(f),
      start: async () => {
        const av = await SR.available().catch(() => ({available: false}));
        if (!av.available) throw {code: 'unavailable', message: 'Speech recognition is not available. Install or update the Google app.'};
        let p = await SR.checkPermissions().catch(() => ({}));
        if (p.speechRecognition !== 'granted') p = await SR.requestPermissions().catch(() => ({}));
        if (p.speechRecognition !== 'granted') throw {code: 'not_granted'};
        await setup();
        want = true; last = ''; errs = 0;
        emit('state', {state: 'listening'});
        go();
      },
      stop: async () => { want = false; try { await SR.stop(); } catch (e) {} if (last) { emit('final', {text: last}); last = ''; } emit('state', {state: 'idle', reason: 'viewer_stopped'}); }
    };
  }

  /* ---------- on-device document store (same shape as the claude db) ---------- */
  const pget = async k => { if (PREF) { const r = await PREF.get({key: k}); return r.value; } return lsGet('db:' + k); };
  const pset = async (k, v) => { if (PREF) return PREF.set({key: k, value: v}); lsSet('db:' + k, v); };
  const pkeys = async () => { if (PREF) return (await PREF.keys()).keys; const out = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('db:')) out.push(k.slice(3)); } } catch (e) {} return out; };
  const docRef = path => ({
    id: path.split('/').pop(), path,
    get: async () => { const v = await pget(path); const d = v ? JSON.parse(v) : undefined; return {id: path.split('/').pop(), exists: !!v, data: () => d, metadata: {fromCache: false, hasPendingWrites: false}}; },
    set: async data => pset(path, JSON.stringify(data)),
    collection: c => collRef(path + '/' + c)
  });
  const collRef = path => ({
    path, doc: id => docRef(path + '/' + id),
    get: async () => {
      const depth = path.split('/').length + 1;
      const ks = (await pkeys()).filter(k => k.startsWith(path + '/') && k.split('/').length === depth);
      const docs = await Promise.all(ks.map(async k => { const v = await pget(k); const d = v ? JSON.parse(v) : {}; return {id: k.split('/').pop(), exists: true, data: () => d}; }));
      return {docs, size: docs.length, empty: !docs.length};
    }
  });
  const db = {doc: docRef, collection: collRef};

  window.FFPlat = {
    name: 'android',
    getKey, setKey: k => lsSet('ff-gkey', String(k || '').trim()),
    model: () => lsGet('ff-gmodel') || MODELS[0],
    /* download a web page or RSS feed natively (no browser CORS limits) */
    getText: async url => {
      if (HTTP && HTTP.request) { const r = await HTTP.request({url, method: 'GET', responseType: 'text', headers: {'User-Agent': 'Mozilla/5.0 (Android) FluencyForge', 'Accept': 'application/rss+xml, application/xml, text/xml, */*'}, connectTimeout: 15000, readTimeout: 15000}); if (r.status >= 200 && r.status < 300) return typeof r.data === 'string' ? r.data : JSON.stringify(r.data); throw {code: 'http', status: r.status}; }
      const r = await fetch(url); if (!r.ok) throw {code: 'http', status: r.status}; return r.text();
    },
    /* Gemini with Google Search (fallback when feeds fail) */
    search: async prompt => { const r = await gemini(prompt, {search: true}); const t = r.text; const a = t.search(/[\[{]/), b = Math.max(t.lastIndexOf('}'), t.lastIndexOf(']')); return JSON.parse(t.slice(a, b + 1)); },
    test: async () => { const r = await gemini('Reply with ONLY this JSON: {"ok":true}'); return JSON.parse(r.text.slice(r.text.indexOf('{'), r.text.lastIndexOf('}') + 1)).ok === true; }
  };
  window.claude = {
    use: async name => {
      if (name === 'sample') return getKey() ? sample : null;
      if (name === 'tts') return tts;
      if (name === 'dictation') return dict;
      if (name === 'db') return db;
      if (name === 'user') return {id: async () => 'me'};
      return null;
    }
  };
})();
