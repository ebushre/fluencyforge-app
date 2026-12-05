{
/* ================= utilities ================= */
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => ymd(new Date());
const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return ymd(new Date(y, m - 1, d + n)); };
const wc = t => (t.trim().match(/[A-Za-z0-9'’-]+/g) || []).length;
const fmt = s => Math.floor(s / 60) + ':' + String(Math.max(0, Math.floor(s % 60))).padStart(2, '0');

/* ================= levels & state ================= */
const LV = [0, 250, 600, 1050, 1600, 2300, 3100, 4000, 5100, 6400];
const LVN = ['Warm-up', 'Steady', 'Clear', 'Confident', 'Fluent', 'Articulate', 'Persuasive', 'Band 7 zone', 'Band 8 zone', 'Viva ready'];
const MIS = [
  {k: 'words', t: 'Word review', d: 'Review 8+ words or finish a word game', go: 'words'},
  {k: 'speak', t: 'Daily speaking task', d: 'Any speaking task also counts', go: 'speak'},
  {k: 'sound', t: 'Sound like English', d: 'Shadow 3 lines or a pronunciation round', go: 'sound'},
  {k: 'iba', t: 'IBA sprint', d: 'Finish one IBA question set', go: 'iba'},
  {k: 'skill', t: 'Skill of the day', d: '', go: 'skill'}
];
const SKILL_ROT = [['grammar', 'Grammar fixes round'], ['listening', 'One listening track'], ['reading', 'One reading passage'], ['writing', 'Write and check one answer'], ['grammar', 'Grammar fixes round'], ['listening', 'One listening track'], ['reading', 'One reading passage']];
const skillToday = () => SKILL_ROT[new Date().getDay()];
const INT = [0, 1, 2, 4, 8, 16];
const DEF = () => ({v: 1, xp: 0, level: 1, streak: 0, streakDay: null, days: {}, srs: {}, newDay: {d: '', n: 0}, stats: {}, log: [], target: '8.0', extra: {}, savedAt: 0, rate: 1, ds: {i: 0, d: '', ai: null}, wk: {start: '', hist: [], cur: null}, name: ''});
let S = DEF();
try { const raw = localStorage.getItem('ff-state'); if (raw) { const o = JSON.parse(raw); S = Object.assign(DEF(), o); if (!('name' in o)) S.name = 'Shreya'; } } catch (e) {}
if (!S.wk || !S.wk.hist) S.wk = {start: '', hist: [], cur: null}; if (!S.wk.start) S.wk.start = today();
const NM = () => S.name || 'the learner';
const tierOf = l => l >= 7 ? 3 : l >= 4 ? 2 : 1;
const T = () => tierOf(S.level);
const day = () => { const d = today(); if (!S.days[d]) S.days[d] = {xp: 0, m: {}}; return S.days[d]; };
function fixStreak() { const y = addDays(today(), -1); if (S.streakDay && S.streakDay !== today() && S.streakDay !== y) S.streak = 0; }
fixStreak();

/* ================= capabilities ================= */
const CAP = {sample: null, tts: null, dict: null, db: null, ref: null};
let saveTimer = null, saving = false, pending = false;
function save() {
  S.savedAt = Date.now();
  const ks = Object.keys(S.days).sort(); while (ks.length > 90) delete S.days[ks.shift()];
  if (S.log.length > 80) S.log = S.log.slice(-80);
  try { localStorage.setItem('ff-state', JSON.stringify(S)); } catch (e) {}
  clearTimeout(saveTimer); saveTimer = setTimeout(pushDb, 1500);
}
async function pushDb() {
  if (!CAP.ref) return; if (saving) { pending = true; return; }
  saving = true;
  try { await CAP.ref.set({s: JSON.parse(JSON.stringify(S)), savedAt: S.savedAt}); } catch (e) { if (e && (e.code === 'revoked' || e.code === 'invalid_argument')) CAP.ref = null; }
  saving = false; if (pending) { pending = false; pushDb(); }
}
async function initCaps() {
  if (!(window.claude && claude.use)) { prepDaily(); return; }
  claude.use('sample').then(s => { CAP.sample = s; if (s && !cur.scr) render(); }).catch(() => {});
  claude.use('tts').then(t => { CAP.tts = t; }).catch(() => {});
  claude.use('dictation').then(d => {
    CAP.dict = d; if (!d) return;
    d.onPartial(({text}) => DICT.t && DICT.t.partial && DICT.t.partial(text));
    d.onFinal(({text}) => DICT.t && DICT.t.final && DICT.t.final(text));
    d.onState(({state}) => { DICT.on = state === 'listening'; if (!DICT.on && DICT.t && DICT.t.idle) DICT.t.idle(); refreshMic(); });
    if (!cur.scr || ['session', 'useword', 'shadow', 'viva', 'pairs'].includes(cur.scr)) render();
  }).catch(() => {});
  try {
    const [db, u] = await Promise.all([claude.use('db'), claude.use('user')]);
    const uid = u && await u.id();
    if (!db || !uid) throw 'nodb';
    const ref = db.doc('data/users/' + uid + '/state');
    const snap = await Promise.race([ref.get(), new Promise((_, r) => setTimeout(() => r('timeout'), 10000))]);
    CAP.ref = ref;
    if (snap.exists) { const d = snap.data(); if (d && d.s && (d.savedAt || 0) > (S.savedAt || 0)) { S = Object.assign(DEF(), JSON.parse(JSON.stringify(d.s))); fixStreak(); try { localStorage.setItem('ff-state', JSON.stringify(S)); } catch (e) {} render(); } }
    else if (S.xp > 0) pushDb();
    await hLoadDb(ref);
  } catch (e) {}
  finally { try { if (!CAP.sample) CAP.sample = await claude.use('sample'); } catch (e) {} prepDaily(); }
}
const DICT = {t: null, on: false};
function startDict(target) {
  if (!CAP.dict) { toast('Tip: tap the mic on your phone keyboard to dictate'); const ta = $('#ans'); if (ta) ta.focus(); return false; }
  if (DICT.on) { CAP.dict.stop().catch(() => {}); return false; }
  DICT.t = target;
  CAP.dict.start().catch(e => { DICT.on = false; refreshMic(); if (e && e.code === 'not_granted') { if (!SA) CAP.dict = null; toast(SA ? 'Microphone not allowed. Allow it in phone Settings → Apps → FluencyForge → Permissions.' : 'Mic not allowed. You can type or use keyboard dictation.'); render(); } else toast((e && e.message) || 'The microphone could not start. Try again.'); });
  return true;
}
function refreshMic() { document.querySelectorAll('.mic').forEach(b => { b.classList.toggle('on', DICT.on); b.textContent = DICT.on ? 'Stop' : 'Talk'; }); }
async function say(text, rate) {
  const r = (rate || 1) * (S.rate || 1);
  if (CAP.tts) { try { await CAP.tts.speak(text, {rate: Math.min(1.5, Math.max(.7, r)), language: 'en'}); return; } catch (e) { if (e && e.code === 'not_granted') CAP.tts = null; else return; } }
  if ('speechSynthesis' in window) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = r * .95; speechSynthesis.speak(u); }
  else toast('Audio is not available in this browser');
}
function stopSay() { try { CAP.tts && CAP.tts.stop(); } catch (e) {} try { speechSynthesis.cancel(); } catch (e) {} }
async function ai(prompt) {
  const s = CAP.sample; if (!s) throw {code: 'none'};
  let v = null;
  try { if (typeof s.json === 'function') v = await s.json(prompt); }
  catch (e) { if (e && (e.code === 'not_granted' || e.code === 'rate_limited')) throw e; v = null; }
  if (v == null) { const r = await s(prompt); const t = r.text || ''; const a = t.search(/[\[{]/), b = Math.max(t.lastIndexOf('}'), t.lastIndexOf(']')); v = JSON.parse(t.slice(a, b + 1)); }
  return v;
}
const SA = !!window.FF_STANDALONE;
const NOAI = SA ? 'AI is off. Add your free Gemini key in Skills → Settings to turn it on.' : 'AI feedback appears when this app is opened from claude.ai while signed in.';
const aiErr = e => e && e.code === 'no_key' ? NOAI : e && e.code === 'bad_key' ? 'Your Gemini key was refused. Check it in Skills → Settings.' : e && e.code === 'rate_limited' ? 'The AI coach is busy. Wait a minute and try again.' : e && e.code === 'not_granted' ? 'AI feedback is turned off for this page.' : 'AI feedback did not load. Try again.';

/* ================= xp, missions, streak ================= */
let toastT;
function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 2600); }
function addXP(n) { n = Math.round(n); if (n <= 0) return; S.xp += n; day().xp += n; save(); header(); }
function mission(k) {
  const d = day(); if (d.m[k]) return;
  d.m[k] = 1; addXP(40);
  const n = Object.keys(d.m).length;
  if (n === 3 && S.streakDay !== today()) { S.streak = S.streakDay === addDays(today(), -1) ? S.streak + 1 : 1; S.streakDay = today(); toast('Streak: ' + S.streak + ' day' + (S.streak > 1 ? 's' : '') + '!'); }
  else toast('Mission complete: +40 XP');
  if (n === 5) { addXP(100); setTimeout(() => toast('All 5 missions done: +100 bonus XP'), 1400); }
  save(); header();
}
function stat(area, ok) { const s = S.stats[area] || (S.stats[area] = {c: 0, t: 0}); s.t++; if (ok) s.c++; }
function header() {
  const l = S.level, base = LV[l - 1], next = LV[l] ?? LV[9] + 1500;
  $('#lvlName').textContent = 'Level ' + l + ' · ' + LVN[l - 1];
  $('#xpFill').style.width = Math.min(100, Math.max(0, (S.xp - base) / (next - base) * 100)) + '%';
  $('#streak').textContent = S.streak + ' day streak';
}
const canLevel = () => S.level < 10 && S.xp >= LV[S.level];

/* ================= mascots (from the original app) ================= */
const barnaby = (sz = 72, on) => `<span class="mascot${on ? ' on' : ''}"><svg width="${sz}" height="${sz}" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="#1E293B" stroke="#334155" stroke-width="2.5"/><path d="M26 105C26 78 94 78 94 105Z" fill="#0F172A"/><path d="M44 82L60 104 76 82Z" fill="#F8FAFC"/><polygon points="50,86 60,91 50,96" fill="#9F1239"/><polygon points="70,86 60,91 70,96" fill="#9F1239"/><path d="M32 34L25 18 44 27Z" fill="#4338CA"/><path d="M88 34L95 18 76 27Z" fill="#4338CA"/><ellipse cx="60" cy="54" rx="33" ry="30" fill="#3730A3"/><circle cx="47" cy="53" r="15" fill="#E0E7FF"/><circle cx="73" cy="53" r="15" fill="#E0E7FF"/><circle cx="47" cy="53" r="6" fill="#0F172A"/><circle cx="73" cy="53" r="6" fill="#0F172A"/><circle cx="49" cy="51" r="2" fill="#fff"/><circle cx="75" cy="51" r="2" fill="#fff"/><circle cx="47" cy="53" r="13.5" fill="none" stroke="#78350F" stroke-width="3.2"/><circle cx="73" cy="53" r="13.5" fill="none" stroke="#78350F" stroke-width="3.2"/><polygon points="56,60 64,60 60,69" fill="#F59E0B"/></svg></span>`;
const zara = (sz = 72) => `<span class="mascot"><svg width="${sz}" height="${sz}" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="#064E3B" stroke="#047857" stroke-width="2.5"/><path d="M24 106C26 78 94 78 96 106Z" fill="#0F172A"/><path d="M46 80L60 103 74 80Z" fill="#fff"/><polygon points="57,83 63,83 61,101 59,101" fill="#059669"/><circle cx="31" cy="34" r="12" fill="#9A3412"/><circle cx="31" cy="34" r="7" fill="#FFF7ED"/><circle cx="89" cy="34" r="12" fill="#9A3412"/><circle cx="89" cy="34" r="7" fill="#FFF7ED"/><ellipse cx="60" cy="54" rx="32" ry="27" fill="#EA580C"/><path d="M30 57Q42 52 50 64 40 74 30 65Z" fill="#FFF7ED"/><path d="M90 57Q78 52 70 64 80 74 90 65Z" fill="#FFF7ED"/><ellipse cx="60" cy="65" rx="12" ry="9" fill="#FFF7ED"/><circle cx="47" cy="53" r="4.8" fill="#1E293B"/><circle cx="73" cy="53" r="4.8" fill="#1E293B"/><ellipse cx="60" cy="62" rx="4" ry="2.8" fill="#1E293B"/><path d="M54 67Q60 72 66 67" stroke="#1E293B" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg></span>`;
const dean = (sz = 72) => `<span class="mascot"><svg width="${sz}" height="${sz}" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" fill="#78350F" stroke="#92400E" stroke-width="2.5"/><path d="M22 106C24 77 96 77 98 106Z" fill="#0F172A"/><path d="M45 79L60 104 75 79Z" fill="#F8FAFC"/><polygon points="56,82 64,82 62,102 58,102" fill="#B45309"/><circle cx="32" cy="32" r="10" fill="#D97706"/><circle cx="32" cy="32" r="5.5" fill="#FEF3C7"/><circle cx="88" cy="32" r="10" fill="#D97706"/><circle cx="88" cy="32" r="5.5" fill="#FEF3C7"/><ellipse cx="60" cy="54" rx="32" ry="29" fill="#F59E0B"/><path d="M55 26L60 35 65 26" stroke="#1E293B" stroke-width="3" fill="none"/><path d="M29 48L39 50M29 56L38 56M91 48L81 50M91 56L82 56" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/><ellipse cx="60" cy="65" rx="16" ry="12" fill="#FFFBEB"/><line x1="40" y1="45" x2="53" y2="48" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/><line x1="80" y1="45" x2="67" y2="48" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/><circle cx="47" cy="53" r="4.5" fill="#0F172A"/><circle cx="73" cy="53" r="4.5" fill="#0F172A"/><polygon points="55,60 65,60 60,65" fill="#9A3412"/><path d="M53 70Q60 73 67 70" stroke="#1E293B" stroke-width="2.3" fill="none" stroke-linecap="round"/></svg></span>`;

/* ================= content helpers ================= */
const W = FF.words.map(a => ({w: a[0], p: a[1], m: a[2], e: a[3], s: a[4].split(', '), a: a[5], tier: a[6]}));
const unlockedWords = () => W.filter(x => x.tier <= T());
const byTier = (arr, i) => arr.filter(x => (Array.isArray(x) ? x[i] : x.tier) <= T());
const tile = (act, ic, title, sub, arg, locked) => `<button class="tile${locked ? ' locked' : ''}" data-act="${act}" data-arg="${esc(arg || '')}"><span class="ic">${ic}</span><div><b>${esc(title)}</b><span>${esc(sub)}</span></div></button>`;
const backBtn = (to = cur.tab) => `<button class="back" data-act="tab" data-arg="${to}">← Back</button>`;
function gapOf(w) { const stem = w.w.length > 5 && /e$/.test(w.w) ? w.w.slice(0, -1) : w.w; const re = new RegExp('\\b' + stem.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&') + '\\w*', 'i'); return re.test(w.e) ? w.e.replace(re, '_____') : null; }

/* vocab question generators */
const G = {
  meaning() { const ws = unlockedWords(); return shuffle(ws).slice(0, 10).map(w => { const d = shuffle(ws.filter(x => x !== w)).slice(0, 3); return {q: 'Which word means: “' + w.m + '”', o: [w.w, ...d.map(x => x.w)], a: 0, x: w.w + ' (' + w.p + '): ' + w.e, word: w.w}; }); },
  syn() { const ws = unlockedWords(); return shuffle(ws).slice(0, 10).map(w => { const d = shuffle(ws.filter(x => x !== w)).slice(0, 3).map(x => pick(x.s)); return {q: 'Closest in meaning to ' + w.w.toUpperCase(), o: [pick(w.s), ...d], a: 0, x: w.w + ' = ' + w.s.join(', ') + '. ' + w.m, word: w.w}; }); },
  ant() { const ws = unlockedWords(); return shuffle(ws).slice(0, 10).map(w => { const d = shuffle(ws.filter(x => x !== w && x.a !== w.a)).slice(0, 3).map(x => x.a); return {q: 'Opposite in meaning to ' + w.w.toUpperCase(), o: [w.a, ...d], a: 0, x: w.w + ' ↔ ' + w.a + '. ' + w.m, word: w.w}; }); },
  gap() { const ws = unlockedWords(); return shuffle(ws.filter(gapOf)).slice(0, 10).map(w => { const d = shuffle(ws.filter(x => x !== w && x.p === w.p)).slice(0, 3); while (d.length < 3) d.push(pick(ws.filter(x => x !== w && !d.includes(x)))); return {q: gapOf(w), o: [w.w, ...d.map(x => x.w)], a: 0, x: '“' + w.e + '” — ' + w.m, word: w.w, sub: 'Fill the gap (the word may change form)'}; }); },
  idiom() { const I = byTier(FF.idioms, 3); return shuffle(I).slice(0, 10).map(i => { const d = shuffle(I.filter(x => x !== i)).slice(0, 3); const words = i[0].split(' '); const re = new RegExp('\\b' + words[0].slice(0, 2) + '\\w*' + words.slice(1).map(p => '\\s+' + p.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')).join(''), 'i'); const gq = i[2].replace(re, '_____'); return (Math.random() < .5 || gq === i[2]) ? {q: 'What does “' + i[0] + '” mean?', o: [i[1], ...d.map(x => x[1])], a: 0, x: i[2]} : {q: gq, o: [i[0], ...d.map(x => x[0])], a: 0, x: i[0] + ': ' + i[1], sub: 'Complete the sentence (the verb may change form)'}; }); },
  analogy() { return shuffle(byTier(FF.analogies, 4)).slice(0, 10).map(a => ({q: a[0] + '  ::  ?', o: a[1], a: a[2], x: a[3], sub: 'Choose the pair with the same relationship'})); },
  mixed() { return shuffle([...G.meaning().slice(0, 3), ...G.syn().slice(0, 2), ...G.ant().slice(0, 2), ...G.gap().slice(0, 3)]); }
};
const ibaItems = (arr, n, filter) => shuffle(byTier(arr, 4).filter(filter || (() => 1))).slice(0, n).map(a => ({q: a[0], o: a[1], a: a[2], x: a[3], keep: /^Find the error|Data sufficiency/.test(a[0]), sub: a[5] || ''}));
const extraItems = k => (S.extra[k] || []).map(x => ({q: x.q, o: x.o, a: x.a, x: x.x, sub: 'AI-generated'}));
const IB = {
  english: () => shuffle([...ibaItems(FF.ibaEng, 8), ...extraItems('english').slice(-4), ...G.syn().slice(0, 2)]).slice(0, 10),
  correction: () => ibaItems(FF.ibaEng, 10, a => !/Find the error|Choose the best/.test(a[0])),
  errors: () => ibaItems(FF.ibaEng, 10, a => /Find the error/.test(a[0])),
  completion: () => [...ibaItems(FF.ibaEng, 4, a => /Choose the best/.test(a[0])), ...G.gap().slice(0, 6)],
  analogy: () => G.analogy(),
  math: () => shuffle([...ibaItems(FF.math, 10, a => !/^Data sufficiency/.test(a[0])), ...extraItems('math').slice(-3)]).slice(0, 10),
  ds: () => ibaItems(FF.math, 10, a => /^Data sufficiency/.test(a[0])),
  analytical: () => shuffle([...ibaItems(FF.analytical, 10), ...extraItems('analytical').slice(-3)]).slice(0, 10),
  mock: () => shuffle([...ibaItems(FF.ibaEng, 10), ...G.syn().slice(0, 3), ...G.analogy().slice(0, 2), ...ibaItems(FF.math, 6), ...ibaItems(FF.analytical, 4)])
};
const grammarItems = () => shuffle(byTier(FF.grammar, 3)).slice(0, 10).map(g => ({q: 'Which sounds natural and correct?', o: [g[1], g[0]], a: 0, x: g[2]}));

/* ================= router ================= */
let cur = {tab: 'today', scr: null};
const TABS = ['today', 'words', 'speak', 'iba', 'skills'];
function go(tab) { stopTimers(); stopSay(); if (DICT.on && CAP.dict) CAP.dict.stop().catch(() => {}); cur = {tab, scr: null}; try { if (location.hash !== '#' + tab) history.replaceState(null, '', '#' + tab); } catch (e) {} render(); scrollTo(0, 0); }
function open(scr, data) { stopTimers(); cur.scr = scr; cur.data = data || {}; render(); scrollTo(0, 0); }
function render() {
  stopTimers();
  document.querySelectorAll('nav.tabs button').forEach(b => { if (b.dataset.tab === cur.tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  const fn = cur.scr ? SCR[cur.scr] : SCR[cur.tab];
  $('#view').innerHTML = fn();
  header();
  if (SCR[cur.scr + 'After']) SCR[cur.scr + 'After']();
}
let ticker = null;
function stopTimers() { clearInterval(ticker); ticker = null; }

/* ================= quiz engine ================= */
let Q = null;
function startQuiz(o) {
  const items = (o.gen ? o.gen() : o.items).filter(Boolean).map(it => {
    if (it.keep) return Object.assign({}, it);
    const idx = shuffle(it.o.map((_, i) => i));
    return Object.assign({}, it, {o: idx.map(i => it.o[i]), a: idx.indexOf(it.a)});
  });
  if (!items.length) { toast('No questions available yet at this level'); return; }
  Q = Object.assign({i: 0, score: 0, combo: 0, best: 0, picked: null, wrong: [], xp: 0, items}, o);
  if (o.mins) Q.end = Date.now() + o.mins * 60000;
  open('quiz');
}
function finishQuiz() {
  if (!Q || Q.done) return; Q.done = true; stopTimers();
  const n = Q.items.length;
  if (Q.mission && (Q.i >= Math.min(8, n) || Q.i >= n - 1)) mission(Q.mission);
  if (Q.wk) wkPart(Q);
  if (Q.levelUp) { if (Q.score >= Math.ceil(n * .7)) { S.level = Math.min(10, S.level + 1); addXP(50); toast('Level up! You are now Level ' + S.level + ': ' + LVN[S.level - 1]); } else toast('Not this time: you need ' + Math.ceil(n * .7) + '/' + n + '. Try again tomorrow or now.'); }
  save(); render();
}
const SCR = {};
SCR.quiz = () => {
  if (!Q) return SCR.today();
  if (Q.done) {
    const n = Q.items.length, pct = Math.round(Q.score / n * 100);
    return `${backBtn()}<div class="card"><h2>${esc(Q.title)}: ${Q.score}/${n}</h2><p class="mut">${pct}% correct · best combo ${Q.best} · +${Q.xp} XP</p>
    <div class="bar"><i style="width:${pct}%"></i></div>
    ${Q.wrong.length ? `<h3 style="margin-top:18px">Review your mistakes</h3>${Q.wrong.map(w => `<div class="fix"><div>${esc(w.q)}</div><div>Answer: <b>${esc(w.o[w.a])}</b></div><div class="mut small">${esc(w.x)}</div></div>`).join('')}` : '<p>Perfect round. Zara is impressed.</p>'}
    <div class="btns">${Q.then ? `<button class="btn" data-act="qthen">${esc(Q.thenLabel || 'Next: dictation')}</button>` : ''}${Q.gen && !Q.levelUp ? '<button class="btn" data-act="qagain">Another round</button>' : ''}<button class="btn ghost" data-act="tab" data-arg="${cur.tab}">Done</button></div></div>`;
  }
  const it = Q.items[Q.i], n = Q.items.length;
  return `${backBtn()}<div class="card">
    <div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><span class="pill">${esc(Q.title)} · ${Q.i + 1}/${n}</span>${Q.end ? '<b id="qt" class="pill sun">--:--</b>' : ''}<span class="combo">${Q.combo >= 2 ? 'Combo ×' + Q.combo : ''}</span></div>
    <div class="bar" style="margin:12px 0"><i style="width:${Q.i / n * 100}%"></i></div>
    ${Q.head || ''}
    ${it.ctx ? `<details ${Q.i === 0 ? 'open' : ''}><summary class="small mut">Passage</summary><div class="ctx">${esc(it.ctx)}</div></details>` : ''}
    ${it.sub ? `<div class="small mut" style="margin-top:8px">${esc(it.sub)}</div>` : ''}
    <div class="qbox">${esc(it.q)}</div>
    ${it.o.map((op, i) => { let c = ''; if (Q.picked != null) { if (i === it.a) c = ' ok'; else if (i === Q.picked) c = ' no'; } return `<button class="opt${c}" data-act="qpick" data-arg="${i}" ${Q.picked != null ? 'aria-disabled="true"' : ''}>${esc(op)}</button>`; }).join('')}
    ${Q.picked != null ? `<div class="explain"><b>${Q.picked === it.a ? 'Correct.' : 'Not quite.'}</b> ${esc(it.x || '')}</div>${it.word ? `<div class="btns"><button class="btn ghost" data-act="sayw" data-arg="${esc(it.word)}">Hear “${esc(it.word)}”</button></div>` : ''}
    <div class="btns"><button class="btn" data-act="qnext">${Q.i + 1 < n ? 'Next' : 'See results'}</button></div>` : ''}
  </div>`;
};
SCR.quizAfter = () => {
  if (Q && Q.end && !Q.done) { const upd = () => { const s = (Q.end - Date.now()) / 1000; const el = $('#qt'); if (el) el.textContent = fmt(s); if (s <= 0) finishQuiz(); }; upd(); ticker = setInterval(upd, 1000); }
};

/* ================= TODAY ================= */
SCR.today = () => {
  const d = day(), done = Object.keys(d.m).length, sk = skillToday();
  const ws = unlockedWords(), h0 = [...today()].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0, wods = []; for (let k = 0; wods.length < Math.min(3, ws.length) && k < 50; k++) { const x = ws[(h0 + k * 7919) % ws.length]; if (!wods.includes(x)) wods.push(x); }
  const last = S.log[S.log.length - 1];
  let focus = ['nonstop', 'Non-stop 60', 'Speak for 60 seconds without stopping. This trains you out of freezing.'];
  if (last) { const mins = Math.max(.25, last.s / 60); if (last.f / mins > 3) focus = ['quick', 'Filler hunt', `Your last answer had about ${Math.round(last.f / mins)} fillers per minute. Use an anchor phrase instead of “um”.`]; else if (last.p >= 3) focus = ['nonstop', 'Non-stop 60', `You had ${last.p} long pauses last time. Push through with a linking phrase.`]; else if (last.wpm && last.wpm < 105) focus = ['quick', 'Quick opinion', `Your pace was ${last.wpm} words per minute. Aim for 120–150.`]; else focus = ['upgrade', 'Upgrade it', 'Your flow is good. Now raise your vocabulary to Band 8.']; }
  const C = 2 * Math.PI * 34;
  return `<div class="card"><div class="hero">${barnaby(84)}<div><h1>Hi${S.name ? ' ' + esc(S.name) : ''}! Today's missions</h1><p class="mut" style="margin:6px 0 0">Complete 3 to keep your streak. All 5 earns a 100 XP bonus.</p></div></div></div>
  ${canLevel() ? `<div class="card" style="border-color:var(--sun);background:var(--sunl)"><h3>Level-up challenge ready</h3><p>You have enough XP for Level ${S.level + 1} (${LVN[S.level]}). Score 7/10 on harder mixed questions to unlock it.</p><button class="btn" data-act="levelup">Take the challenge</button></div>` : ''}
  <div class="card"><div style="display:flex;gap:16px;align-items:center;margin-bottom:6px"><svg class="ring" viewBox="0 0 84 84"><circle cx="42" cy="42" r="34" fill="none" stroke="var(--line)" stroke-width="9"/><circle cx="42" cy="42" r="34" fill="none" stroke="var(--g)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - done / 5)}" transform="rotate(-90 42 42)"/><text x="42" y="48" text-anchor="middle" font-family="Sora" font-weight="800" font-size="18" fill="currentColor">${done}/5</text></svg><div><h2>Missions</h2><div class="mut small">${d.xp} XP earned today · ${S.xp} total</div></div></div>
  ${MIS.map(m => `<div class="mission"><span class="tick${d.m[m.k] ? ' done' : ''}">${d.m[m.k] ? '✓' : ''}</span><div class="t"><b>${esc(m.k === 'skill' ? 'Skill of the day: ' + sk[1] : m.t)}</b><span class="small mut">${esc(m.k === 'speak' ? dsLabel() : m.d || 'Changes every day')}</span></div><button class="btn ${d.m[m.k] ? 'ghost' : 'alt'}" data-act="mis" data-arg="${m.k}">${d.m[m.k] ? 'Again' : 'Start'}</button></div>`).join('')}
  </div>
  ${freshCard()}
  <div class="card"><div class="sec-h" style="margin-top:0"><h3>Your barrier focus</h3><span class="pill red">${esc(focus[1])}</span></div><p>${esc(focus[2])}</p><button class="btn" data-act="drill" data-arg="${focus[0]}">Start ${esc(focus[1])}</button></div>
  ${wkCard()}
  <div class="card"><div class="sec-h" style="margin-top:0"><h3>3 words of the day</h3></div>
  ${wods.map(wod => `<div class="fix"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><div style="font:800 22px Sora,sans-serif">${esc(wod.w)} <span class="mut small">${esc(wod.p)}</span></div><button class="btn ghost" style="min-height:38px" data-act="sayw" data-arg="${esc(wod.w)}">Hear</button></div><p style="margin:6px 0">${esc(wod.m)}</p><p class="mut small" style="margin:4px 0"><i>${esc(wod.e)}</i></p><p class="small" style="margin:4px 0">Similar: ${esc(wod.s.join(', '))} · Opposite: ${esc(wod.a)}</p><button class="btn alt" style="min-height:38px" data-act="useword" data-arg="${esc(wod.w)}">Say a sentence with it</button></div>`).join('')}
  <p class="small mut">These 3 words are also in your weekly test.</p></div>
  ${!CAP.sample ? (SA ? '<div class="card" style="border-color:var(--sun);background:var(--sunl)"><h3>Turn on the AI coach</h3><p>' + NOAI + '</p><button class="btn" data-act="tab2" data-arg="settings">Open Settings</button></div>' : '<p class="small mut">' + NOAI + ' Everything else works offline.</p>') : ''}`;
};

function freshCard() {
  const D = S.daily && S.daily.d === today() ? S.daily : null;
  const st = D ? D.status : 'pending', p = D && D.pack || {};
  const used = D ? D.used : {};
  const row = (k, label, txt) => txt ? `<div class="mission"><span class="tick${used[k] && k !== 'quick' ? ' done' : ''}">${used[k] && k !== 'quick' ? '✓' : ''}</span><div class="t"><b>${esc(label)}</b><span class="small mut">${esc(txt)}</span></div><button class="btn alt" data-act="fresh" data-arg="${k}">Go</button></div>` : '';
  return `<div class="card"><div class="sec-h" style="margin-top:0"><h3>Today's fresh set</h3><span class="pill sun">${esc(D ? D.theme : theme())}</span></div>
  ${st === 'pending' ? '<p class="mut">Preparing brand-new topics and words for today…</p>' : st === 'ok' ? `<p class="small mut">Made for you today and never shown before.${D.words ? ' ' + D.words + ' new words added to your review.' : ''}</p>
  ${row('p2', 'Part 2 cue card', p.p2 && p.p2.t)}${row('p1', 'Part 1 topic', p.p1 && p.p1.topic)}${row('quick', 'Opinion questions (' + (p.quick || []).length + ')', (p.quick || [])[0])}${row('viva', 'Viva question', p.viva && p.viva.q)}${row('taboo', 'Paraphrase word', p.taboo && p.taboo.w)}`
  : `<p class="mut small">${CAP.sample ? 'Could not create today\'s AI set.' : NOAI} You'll get built-in topics you haven't seen yet.</p>${CAP.sample ? '<button class="btn alt" data-act="prepnow">Try again</button>' : ''}`}</div>`;
}

/* ================= WORDS ================= */
SCR.words = () => {
  const due = Object.entries(S.srs).filter(([, v]) => v.due <= today()).length;
  const learned = Object.values(S.srs).filter(v => v.b >= 3).length, seen = Object.keys(S.srs).length;
  const total = W.length, unl = unlockedWords().length;
  return `<div class="card"><div class="hero">${zara(80)}<div><h1>Words with Zara</h1><p class="mut" style="margin:6px 0 0">${seen} seen · ${learned} strong · ${unl}/${total} unlocked at your level</p></div></div>
  <div class="btns"><button class="btn" data-act="review">Review now${due ? ' (' + due + ' due)' : ''}</button><button class="btn alt" data-act="tab2" data-arg="wordlist">Word list</button></div></div>
  <div class="sec-h"><h3>Word games</h3><span class="small mut">10 questions each</span></div>
  <div class="grid">
  ${tile('vq', 'Aa', 'Meaning match', 'Pick the word for the meaning', 'meaning')}
  ${tile('vq', '≈', 'Synonyms', 'IBA-style closest meaning', 'syn')}
  ${tile('vq', '↔', 'Antonyms', 'Opposites, a classic IBA type', 'ant')}
  ${tile('vq', '__', 'Fill the gap', 'Use words in real sentences', 'gap')}
  ${tile('vq', '::', 'Analogies', 'A : B :: C : D', 'analogy')}
  ${tile('vq', 'Id', 'Idioms & phrasal verbs', 'Sound natural in Speaking', 'idiom')}
  ${tile('vq', 'Mx', 'Mixed boss round', 'A bit of everything', 'mixed')}
  ${tile('useword', 'Sp', 'Use it out loud', 'Say a sentence; the coach checks it', '')}
  ${tile('aigen', 'AI', 'Fresh AI questions', 'New vocab questions at your level', 'vocab')}
  </div>`;
};
let R = null;
function buildReview() {
  const t = today();
  if (S.newDay.d !== t) S.newDay = {d: t, n: 0};
  const due = Object.entries(S.srs).filter(([, v]) => v.due <= t).sort((a, b) => a[1].b - b[1].b).slice(0, 15).map(e => e[0]);
  const fresh = unlockedWords().filter(w => !S.srs[w.w]).sort((a, b) => a.tier - b.tier).slice(0, Math.max(0, 6 - S.newDay.n)).map(w => w.w);
  return {queue: [...due.filter(w => Wn.has(w.toLowerCase())), ...fresh], i: 0, show: false, done: 0, re: {}, fresh: new Set(fresh)};
}
SCR.review = () => {
  if (!R || R.i >= R.queue.length) {
    return `${backBtn()}<div class="card flash">${zara(90)}<h2 style="margin-top:12px">${R && R.done ? 'Review done: ' + R.done + ' cards' : 'All caught up'}</h2><p class="mut">New words unlock 6 per day. Words you forget come back sooner.</p><div class="btns" style="justify-content:center"><button class="btn" data-act="vq" data-arg="mixed">Play a word game</button><button class="btn ghost" data-act="tab" data-arg="words">Back</button></div></div>`;
  }
  const w = W.find(x => x.w === R.queue[R.i]); const st = S.srs[w.w];
  return `${backBtn()}<div class="card flash"><span class="pill">${R.i + 1}/${R.queue.length} · ${st ? 'box ' + st.b + ' of 5' : 'new word'}</span>
  <div class="w" style="margin-top:18px">${esc(w.w)}</div><div class="mut">${esc(w.p)}</div>
  <div class="btns" style="justify-content:center"><button class="btn ghost" data-act="sayw" data-arg="${esc(w.w)}">Hear it</button></div>
  ${R.show ? `<div style="text-align:left;margin-top:14px"><p><b>${esc(w.m)}</b></p><p class="mut"><i>${esc(w.e)}</i></p><p class="small">Similar: ${esc(w.s.join(', '))}<br>Opposite: ${esc(w.a)}</p></div>
  <div class="btns" style="justify-content:center"><button class="btn red" data-act="rate" data-arg="0">I forgot</button><button class="btn" data-act="rate" data-arg="1">I knew it</button></div>`
  : `<p class="mut" style="margin-top:16px">Say the meaning out loud first, then check.</p><div class="btns" style="justify-content:center"><button class="btn" data-act="reveal">Show meaning</button></div>`}
  </div>`;
};
SCR.wordlist = () => `${backBtn('words')}<div class="card"><h2>Word list</h2><p class="small mut">Tier 1 unlocks at Level 1, Tier 2 at Level 4, Tier 3 at Level 7.</p><input id="wsearch" placeholder="Search words" aria-label="Search words"></div><div id="wl"></div>`;
SCR.wordlistAfter = () => {
  const draw = () => { const q = ($('#wsearch').value || '').toLowerCase(); $('#wl').innerHTML = [1, 2, 3].map(t => { const ws = W.filter(w => w.tier === t && (!q || w.w.includes(q) || w.m.toLowerCase().includes(q))); if (!ws.length) return ''; const lock = t > T(); return `<div class="card"><h3>Tier ${t}${lock ? ' · locked' : ''}</h3>${ws.map(w => `<div class="fix" style="${lock ? 'opacity:.5' : ''}"><b>${esc(w.w)}</b> <span class="mut small">${esc(w.p)}${S.srs[w.w] ? ' · box ' + S.srs[w.w].b : ''}</span><div class="small">${esc(w.m)}</div>${lock ? '' : `<button class="btn ghost" style="min-height:38px;margin-top:6px" data-act="sayw" data-arg="${esc(w.w)}">Hear</button>`}</div>`).join('')}</div>`; }).join(''); };
  $('#wsearch').addEventListener('input', draw); draw();
};
let UW = null;
SCR.useword = () => {
  const w = W.find(x => x.w === UW.w);
  return `${backBtn()}<div class="card"><span class="pill">Use it out loud</span><h2 style="margin-top:10px">Make your own sentence with “${esc(w.w)}”</h2><p class="mut">${esc(w.m)}</p>
  <p class="small">Tip: connect it to your life: your city, your studies, your thesis, the news.</p>
  <div style="display:flex;gap:12px;align-items:center;margin:12px 0"><button class="mic" data-act="uwmic">Talk</button><textarea id="ans" rows="3" placeholder="Speak or type your sentence">${esc(UW.text)}</textarea></div>
  <div class="btns"><button class="btn" data-act="uwcheck" ${UW.busy ? 'disabled' : ''}>${UW.busy ? 'Checking…' : 'Check my sentence'}</button><button class="btn ghost" data-act="uwnext">Another word</button></div>
  <div id="uwres">${UW.res || ''}</div></div>`;
};
SCR.usewordAfter = () => { const ta = $('#ans'); ta.addEventListener('input', () => UW.text = ta.value); };

/* ================= SPEAK ================= */
SCR.speak = () => `<div class="card"><div class="hero">${barnaby(80)}<div><h1>Speak with Barnaby</h1><p class="mut" style="margin:6px 0 0">Real IELTS parts plus drills that break your spoken barriers: freezing, translating in your head, fillers and long pauses.</p></div></div></div>
  <div class="sec-h"><h3>Daily speaking: start here</h3><span class="small mut">Easy to hard, one a day</span></div>
  <div class="grid">${tile('tab2', 'Day', 'Daily speaking for fluency', dsLabel(), 'daily')}</div>
  <div class="sec-h"><h3>IELTS Speaking</h3><span class="small mut">Target band ${esc(S.target)}</span></div>
  <div class="grid">${tile('ielts', 'P1', 'Part 1: Interview', 'Short answers on familiar topics', 'p1')}${tile('ielts', 'P2', 'Part 2: Long turn', '1 min prep, speak up to 2 min', 'p2')}${tile('ielts', 'P3', 'Part 3: Discussion', 'Abstract questions, longer reasons', 'p3')}</div>
  <div class="sec-h"><h3>Barrier breakers</h3></div>
  <div class="grid">${tile('drill', '60', 'Non-stop 60', 'No freezing: keep talking for 60 s', 'nonstop')}${tile('drill', 'Tb', 'Paraphrase escape', 'Explain a word without the obvious words', 'taboo')}${tile('drill', '+3', 'Linker chain', 'Use 3 linking phrases in one answer', 'linker')}${tile('drill', 'ORE', 'Quick opinion', 'Opinion, Reason, Example in 30 s', 'quick')}${tile('drill', 'Up', 'Upgrade it', 'Turn a plain sentence into Band 8', 'upgrade')}${tile('tab2', 'An', 'Anchor phrases', 'Safety-net phrases for any moment', 'anchors')}</div>
  <div class="sec-h"><h3>Sound like English</h3></div>
  <div class="grid">${tile('tab2', 'Sh', 'Shadowing', 'Hear a line, say it the same way', 'shadow')}${tile('pairs', 'v/w', 'Sound pairs', 'v/w, z/j, s/sh, th and more', '')}${tile('stress', 'ˈ', 'Word stress', 'phoTOgraphy vs PHOtograph', '')}</div>
  <div class="sec-h"><h3>Interview</h3></div>
  <div class="grid">${tile('viva', 'D', 'Viva with Dean', 'IBA MBA panel practice', '')}</div>`;

/* ================= WEEKLY TEST ================= */
const wkLast = () => S.wk.hist.length ? S.wk.hist[S.wk.hist.length - 1].d : '';
const wkDueOn = () => addDays(wkLast() || S.wk.start, 7);
const wkDue = () => today() >= wkDueOn();
function wkWords() {
  const from = addDays(today(), -7), recent = W.filter(w => S.srs[w.w] && (S.srs[w.w].f || '') >= from);
  const ws = unlockedWords();
  const wods = []; for (let k = 0; k < 7; k++) { const d = addDays(today(), -k), h = [...d].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0; for (let j = 0, got = 0; got < 3 && j < 50; j++) { const x = ws[(h + j * 7919) % ws.length]; if (!wods.includes(x)) { wods.push(x); got++; } } }
  const weak = W.filter(w => S.srs[w.w] && S.srs[w.w].b <= 2);
  let pool = [...new Set([...recent, ...weak, ...wods])];
  if (pool.length < 12) pool = [...new Set([...pool, ...W.filter(w => S.srs[w.w]), ...ws])];
  return shuffle(pool).slice(0, 12);
}
function wkWordItems() {
  const ws = unlockedWords();
  return wkWords().map((w, i) => {
    const t = i % 3, others = shuffle(ws.filter(x => x !== w));
    if (t === 2 && gapOf(w)) { const d = others.filter(x => x.p === w.p).slice(0, 3); while (d.length < 3) d.push(others[d.length + 5]); return {q: gapOf(w), o: [w.w, ...d.map(x => x.w)], a: 0, x: '“' + w.e + '” — ' + w.m, word: w.w, sub: 'Fill the gap (the word may change form)'}; }
    if (t === 1) return {q: 'Closest in meaning to ' + w.w.toUpperCase(), o: [pick(w.s), ...others.slice(0, 3).map(x => pick(x.s))], a: 0, x: w.w + ' = ' + w.s.join(', ') + '. ' + w.m, word: w.w};
    return {q: 'Which word means: “' + w.m + '”', o: [w.w, ...others.slice(0, 3).map(x => x.w)], a: 0, x: w.w + ' (' + w.p + '): ' + w.e, word: w.w};
  });
}
const wkSkillItems = () => shuffle([...grammarItems().slice(0, 3), ...G.idiom().slice(0, 2), ...ibaItems(FF.ibaEng, 2), ...ibaItems(FF.math, 2), ...ibaItems(FF.analytical, 1)]);
function wkStart() {
  S.wk.cur = {d: today(), words: null, skills: null, wrong: [], band: null, sw: 0}; save();
  startQuiz({title: 'Weekly test · Part 1 of 3: Words', items: wkWordItems(), area: 'weekly', wk: 'words', thenLabel: 'Next: Part 2', then: () => startQuiz({title: 'Weekly test · Part 2 of 3: Grammar, idioms and IBA', items: wkSkillItems(), area: 'weekly', wk: 'skills', thenLabel: 'Next: Part 3 (speaking)', then: wkSpeak}),
    onWrong: it => { if (it.word) { S.wk.cur.wrong.push(it.word); if (S.srs[it.word]) { S.srs[it.word].b = 1; S.srs[it.word].due = today(); } } }});
}
function wkPart(q) { if (!S.wk.cur) return; S.wk.cur[q.wk] = [q.score, q.items.length]; save(); }
function wkSpeak() {
  const D = dsSync(), top = D.d === today() ? D.i : D.i - 1;
  const done = [...Array(7)].map((_, k) => top - k).filter(i => i >= 0 && dsStep(i));
  const x = done.length ? dsStep(pick(done)) : null;
  const title = x ? 'Talk again: ' + x.t : 'Introduce yourself and talk about your week';
  newSpeak({tag: 'Weekly test · Part 3 of 3: Speaking', title, lines: x ? x.qs : ['Who are you?', 'What did you do this week?', 'What did you learn?'], note: 'No notes and no useful-phrase box this time. Speak for 90 seconds. Try to use 2 or 3 words from this week.', limit: 90, soft: true, min: 60, ask: title, mis: 'speak', wk: true});
}
function wkFinish() {
  const c = S.wk.cur; if (!c) return go('today');
  if (DICT.on && CAP.dict) CAP.dict.stop().catch(() => {});
  const pc = a => a ? Math.round(a[0] / a[1] * 100) : null;
  c.wp = pc(c.words); c.kp = pc(c.skills); c.wrong = [...new Set(c.wrong)];
  S.wk.hist.push(c); S.wk.cur = null; addXP(60); save();
  open('wkres', {i: S.wk.hist.length - 1});
}
function wkCard() {
  if (!wkDue()) return '';
  return `<div class="card" style="border-color:var(--sun);background:var(--sunl)"><h3>Weekly test is ready</h3><p>See what you really learned this week: 12 word questions, 10 grammar/idiom/IBA questions and 90 seconds of speaking. About 15 minutes.</p><button class="btn" data-act="wktest">Start weekly test</button></div>`;
}
function wkHistory() {
  const h = S.wk.hist;
  return `<div class="card"><div class="sec-h" style="margin-top:0"><h3>Weekly tests</h3><button class="btn ${wkDue() ? '' : 'ghost'}" style="min-height:38px" data-act="wktest">${wkDue() ? 'Take this week’s test' : 'Take a test now'}</button></div>
  <p class="small mut">${wkDue() ? 'This week’s test is due.' : 'Next test due on ' + esc(wkDueOn()) + '.'}</p>
  ${h.length ? `<div class="scroll"><table><tr><th>Date</th><th class="n">Words</th><th class="n">Grammar/IBA</th><th class="n">Speaking band</th><th></th></tr>${h.slice(-8).map((r, k) => `<tr><td>${esc(r.d)}</td><td class="n">${r.wp ?? '–'}%</td><td class="n">${r.kp ?? '–'}%</td><td class="n">${r.band ?? '–'}</td><td><button class="btn ghost" style="min-height:34px" data-act="wkres" data-arg="${h.length - Math.min(8, h.length) + k}">View</button></td></tr>`).join('')}</table></div>` : '<p class="mut small">No tests yet.</p>'}</div>`;
}
SCR.wkres = () => {
  const h = S.wk.hist, i = cur.data.i ?? h.length - 1, r = h[i], p = h[i - 1];
  if (!r) return SCR.progress();
  const ch = (a, b) => a == null || b == null ? '' : a > b ? ` <span class="pill">▲ ${Math.round((a - b) * 10) / 10}</span>` : a < b ? ` <span class="pill red">▼ ${Math.round((b - a) * 10) / 10}</span>` : ' <span class="pill sun">same</span>';
  const verdict = r.wp == null ? '' : r.wp >= 80 && (r.kp ?? 0) >= 70 ? 'Great week. The words are sticking. Keep the same routine.' : r.wp >= 60 ? 'Good, but some words are not fixed yet. Review the words below every day this week.' : 'Many words did not stick. Do fewer new words and more reviews this week, and say a sentence with each word.';
  return `${backBtn()}<div class="card"><h2>Weekly test · ${esc(r.d)}</h2><p class="mut">${p ? 'Compared with your test on ' + esc(p.d) + '.' : 'This is your first test. Next week you will see your progress.'}</p>
  <table><tr><td>Part 1: Words</td><td class="n"><b>${r.words ? r.words[0] + '/' + r.words[1] : '–'}</b> (${r.wp ?? '–'}%)${ch(r.wp, p && p.wp)}</td></tr>
  <tr><td>Part 2: Grammar, idioms, IBA</td><td class="n"><b>${r.skills ? r.skills[0] + '/' + r.skills[1] : '–'}</b> (${r.kp ?? '–'}%)${ch(r.kp, p && p.kp)}</td></tr>
  <tr><td>Part 3: Speaking band</td><td class="n"><b>${r.band ?? '–'}</b>${ch(r.band, p && p.band)}</td></tr>
  <tr><td>Words spoken in 90 s</td><td class="n">${r.sw || '–'}${ch(r.sw, p && p.sw)}</td></tr></table>
  ${verdict ? `<div class="explain">${esc(verdict)}</div>` : ''}
  ${r.wrong.length ? `<h3 style="margin-top:14px">Words to fix (${r.wrong.length})</h3><p class="small mut">These went back to box 1, so they come up in your reviews this week.</p>${r.wrong.map(x => { const w = W.find(y => y.w === x); return w ? `<div class="fix"><b>${esc(w.w)}</b> <span class="mut small">${esc(w.p)}</span><div class="small">${esc(w.m)}</div></div>` : ''; }).join('')}` : '<p>No word mistakes. Excellent.</p>'}
  <div class="btns"><button class="btn" data-act="review">Review words now</button><button class="btn ghost" data-act="tab" data-arg="today">Done</button></div></div>`;
};

/* ================= DAILY SPEAKING ================= */
const DSL = FF.daily.flatMap((st, si) => st.s.map(x => ({si, t: x[0], qs: x[1]})));
function dsSync() { if (!S.ds) S.ds = {i: 0, d: '', ai: null}; const D = S.ds; if (D.d && D.d < today()) { D.i++; D.d = ''; save(); } return D; }
function dsStep(i) { if (i < DSL.length) return DSL[i]; const a = S.ds.ai; return a && a.i === i ? a : null; }
const dsSiFor = i => i < DSL.length ? DSL[i].si : 3 + (i - DSL.length) % 3;
function dsLabel() { const D = dsSync(), x = dsStep(D.i); return (D.d === today() ? 'Done today ✓ · ' : '') + 'Day ' + (D.i + 1) + ': ' + (x ? x.t : 'new topic'); }
function dsDone(i, w, min) {
  const D = S.ds; if (i !== D.i || D.d) return;
  if (w < min) { toast('Say at least ' + min + ' words to finish Day ' + (i + 1) + '. Add more and get feedback again.'); return; }
  D.d = today(); addXP(30); save(); toast('Day ' + (i + 1) + ' done! +30 XP. The next task unlocks tomorrow.');
}
async function dsAi(i) {
  if (!CAP.sample) { toast(NOAI); return null; }
  const st = FF.daily[dsSiFor(i)]; toast('Writing your new task…');
  try {
    for (let k = 0; k < 2; k++) {
      const r = await ai(`Write ONE new daily speaking task for ${NM()}, a Bangla-speaking university student in Dhaka who is building everyday spoken-English fluency (later IELTS and the IBA MBA viva). Stage: "${st.n}": ${st.d} Topics should be about real life, people, places, studies, society and Bangladesh. No business, marketing or finance topics. Write in plain words. Random seed ${Math.random().toString(36).slice(2, 8)}.${avoidTxt()}
Never repeat any of these: ${DSL.map(x => x.t).join('; ')}.
Return ONLY JSON: {"t":"short task title","qs":["3 or 4 short, simple guide questions"]}`);
      const t = String(r && r.t || '').trim(), qs = Array.isArray(r && r.qs) ? r.qs.map(String).filter(Boolean).slice(0, 4) : [];
      if (t && qs.length >= 3 && !H.t.has('d:' + tkey(t))) { markTopic('d:' + tkey(t), t); S.ds.ai = {i, si: dsSiFor(i), t, qs}; save(); return S.ds.ai; }
    }
    toast('Could not get a new task. Try again.');
  } catch (e) { toast(aiErr(e)); }
  return null;
}
function dsPrompt(s, m) {
  return `You are Prof. Barnaby, a friendly but honest English speaking coach. The learner is ${NM()}, a Bangla speaker from Dhaka and a university student. She is building everyday spoken fluency first, then IELTS (target ${S.target}) and the IBA MBA viva. This is an everyday fluency task, stage "${s.stage}" of a path that goes from easy to hard.
Focus on fluency, clear ideas and natural, correct everyday English, not rare words. Find phrases that sound like direct translation from Bangla and fix them. Write all feedback in SIMPLE English.
Task: ${s.title} / ${(s.lines || []).join(' / ')}
Transcript (from speech-to-text, so punctuation and some words may be wrong; do NOT judge spelling or punctuation; you cannot judge pronunciation from text):
"""${(s.text + ' ' + (s.partial || '')).trim().slice(0, 4000)}"""
Measured: ${m.w} words, ${m.wpm || 'unknown'} words/min, ${m.f} fillers, ${s.pauses} pauses longer than 2.5 seconds.
Return ONLY JSON:
{"fc":number,"lr":number,"gra":number,"overall":number,"barrier":"one sentence on her biggest speaking problem in this answer","strengths":"1-2 sentences","fixes":[{"said":"exact phrase she said","better":"natural spoken version","why":"short reason"}],"upgrades":[{"plain":"word or phrase she used","better":"a more natural everyday alternative (not a rare word)"}],"next":"one concrete thing to try next time","model":"a natural model answer to the same task, ${Math.max(80, s.min)}-${Math.max(120, s.min + 40)} words, simple natural spoken English at about IELTS band 7, reusing her own ideas where possible"}
Bands are calibrated IELTS estimates 0-9 in steps of 0.5; do not inflate. Give 3-5 fixes and 2-3 upgrades.`;
}
SCR.daily = () => {
  const D = dsSync(), c = D.i, doneT = D.d === today(), x = dsStep(c), nowSi = dsSiFor(c);
  const stat = i => i < c || (i === c && doneT) ? 'done' : i === c ? 'now' : 'lock';
  const row = (i, t) => { const k = stat(i); return `<div class="mission" style="${k === 'lock' ? 'opacity:.5' : ''}"><span class="tick${k === 'done' ? ' done' : ''}">${k === 'done' ? '✓' : k === 'now' ? '▶' : ''}</span><div class="t"><b>Day ${i + 1}: ${esc(t)}</b><span class="small mut">${k === 'now' ? 'Today’s task' : k === 'done' ? 'Done · practise again any time' : 'Unlocks later'}</span></div>${k === 'lock' ? '' : `<button class="btn ${k === 'now' ? 'alt' : 'ghost'}" data-act="ds" data-arg="${i}">${k === 'now' ? 'Start' : 'Again'}</button>`}</div>`; };
  let base = 0;
  const stages = FF.daily.map((st, si) => { const from = base; base += st.s.length; const dn = st.s.filter((_, j) => stat(from + j) === 'done').length;
    return `<details class="card" ${si === nowSi && c < DSL.length ? 'open' : ''}><summary><b>Stage ${si + 1}: ${esc(st.n)}</b> <span class="small mut">· Days ${from + 1}–${base} · ${dn}/${st.s.length} done · speak ${Math.round(st.limit / 60 * 10) / 10} min</span></summary><p class="small mut">${esc(st.d)}</p>${st.s.map((y, j) => row(from + j, y[0])).join('')}</details>`; }).join('');
  return `${backBtn()}<div class="card"><div class="hero">${barnaby(70)}<div><h1>Daily speaking</h1><p class="mut" style="margin:6px 0 0">One task a day, from easy to hard. First you talk about yourself, then everyday life, stories, comparisons, opinions and finally prepared talks for IELTS and the IBA viva.</p></div></div></div>
  <div class="card" style="border-color:var(--g)"><span class="pill">${doneT ? 'Done for today ✓' : 'Today'} · Stage ${nowSi + 1}: ${esc(FF.daily[nowSi].n)}</span>
  <h2 style="margin-top:10px">Day ${c + 1}: ${esc(x ? x.t : 'A brand-new topic')}</h2>${x ? `<ul>${x.qs.map(q => `<li>${esc(q)}</li>`).join('')}</ul>` : `<p class="mut small">${CAP.sample ? 'You finished the built-in path. Barnaby writes a new task for you each day.' : 'You finished the built-in path. ' + NOAI}</p>`}
  <div class="btns">${doneT ? `<button class="btn ghost" data-act="ds" data-arg="${c}">Practise again</button><button class="btn alt" data-act="dsnext">Do the next task now</button>` : `<button class="btn alt" data-act="ds" data-arg="${c}">Start Day ${c + 1}</button>`}</div>
  <p class="small mut">Finish with at least ${FF.daily[nowSi].min} words to complete the day. The next task unlocks tomorrow, or tap “Do the next task now”.</p></div>
  ${stages}
  <div class="card"><b>After Day ${DSL.length}</b><p class="small mut">Barnaby writes a new task every day at the harder stages and never repeats one.</p></div>`;
};

let SP = null;
const FILLERS = ['um', 'uh', 'uhm', 'er', 'erm', 'hmm', 'you know', 'i mean', 'basically', 'actually', 'sort of', 'kind of', 'like i said'];
function fillerCount(t) { const l = ' ' + t.toLowerCase().replace(/[.,!?]/g, m => ' ' + m + ' ') + ' '; let n = 0, found = {}; FILLERS.forEach(f => { const m = l.match(new RegExp('\\s' + f.replace(/ /g, '\\s+') + '(?=\\s)', 'g')); if (m) { n += m.length; found[f] = m.length; } }); const lk = l.match(/[,]\s+like\s/g); if (lk) { n += lk.length; found['like (filler)'] = lk.length; } return {n, found}; }
function newSpeak(cfg) { SP = Object.assign({text: '', partial: '', phase: 'ready', t0: 0, secs: 0, pauses: 0, longest: 0, last: 0, fb: '', busy: false}, cfg); open('session'); }
function spMetrics() { const t = SP.text + ' ' + (SP.partial || ''); const w = wc(t); const secs = SP.phase === 'speaking' || SP.phase === 'done' ? SP.secs : 0; const f = fillerCount(t); return {w, secs, wpm: secs > 10 ? Math.round(w / (secs / 60)) : 0, f: f.n, found: f.found}; }
SCR.session = () => {
  const s = SP, m = spMetrics();
  const timerTxt = s.phase === 'prep' ? fmt(s.prep - s.secs) : s.phase === 'speaking' ? fmt(s.limit && !s.soft ? s.limit - s.secs : s.secs) : s.limit ? fmt(s.limit) : '0:00';
  const phaseTxt = s.phase === 'prep' ? 'Preparation: make notes, not sentences' : s.phase === 'speaking' ? 'Speaking: keep going' : s.phase === 'done' ? (s.limit && s.secs >= s.limit ? 'Time is up' : 'Finished') : 'Ready';
  return `${backBtn()}<div class="card"><span class="pill">${esc(s.tag)}</span><h2 style="margin-top:10px">${esc(s.title)}</h2>
  ${s.lines ? `<ul>${s.lines.map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}${s.note ? `<p class="small mut">${esc(s.note)}</p>` : ''}${s.phrases ? `<div class="explain small"><b>Useful phrases:</b> ${s.phrases.map(esc).join(' · ')}</div>` : ''}
  ${s.ask ? `<button class="btn ghost" data-act="spsay">Hear the question</button>` : ''}
  <div style="display:flex;align-items:center;gap:14px;margin-top:14px;flex-wrap:wrap"><div><div class="timer" id="tmr">${timerTxt}</div><div class="small mut" id="phase">${phaseTxt}</div></div>
  <div class="btns" style="margin:0">${s.phase === 'ready' || s.phase === 'done' ? (s.prep ? `<button class="btn" data-act="spprep">Start ${s.prep >= 60 ? '1-min' : s.prep + '-sec'} prep</button>` : '') + '<button class="btn alt" data-act="spgo">Start speaking</button>' : s.phase === 'prep' ? '<button class="btn" data-act="spgo">Skip prep, speak now</button>' : '<button class="btn ghost" data-act="spstop">Stop timer</button>'}</div></div></div>
  <div class="card"><div style="display:flex;gap:12px;align-items:flex-start"><button class="mic${DICT.on ? ' on' : ''}" data-act="spmic" aria-label="Talk">${DICT.on ? 'Stop' : 'Talk'}</button>
  <textarea id="ans" rows="6" placeholder="${CAP.dict ? 'Tap Talk and speak. Your words appear here.' : 'Use your keyboard mic to speak, or type here.'}">${esc(s.text + (s.partial ? ' ' + s.partial : ''))}</textarea></div>
  <div class="stats"><div class="stat"><b id="mw">${m.w}</b><span>words</span></div><div class="stat"><b id="mwpm">${m.wpm || '–'}</b><span>words/min</span></div><div class="stat"><b id="mf">${m.f}</b><span>fillers</span></div><div class="stat"><b id="mp">${s.pauses}</b><span>long pauses</span></div></div>
  ${s.check ? `<div id="chk" class="small">${s.check(s.text)}</div>` : ''}
  <div class="btns"><button class="btn" data-act="spfb" ${s.busy ? 'disabled' : ''}>${s.busy ? 'Barnaby is listening back…' : CAP.sample ? (s.ds != null ? 'Get feedback' : 'Get band feedback') : 'Finish and review'}</button>${s.model ? '<button class="btn ghost" data-act="spmodel">Show a model answer</button>' : ''}${s.wk ? '<button class="btn alt" data-act="wkdone">See my test results</button>' : s.ds != null ? '<button class="btn ghost" data-act="tab2" data-arg="daily">See my path</button>' : '<button class="btn ghost" data-act="spnew">New prompt</button>'}${s.kind && CAP.sample ? '<button class="btn alt" data-act="spai">Brand-new AI topic</button>' : ''}</div>
  <div id="fb">${s.fb}</div></div>`;
};
function spTick() {
  const s = SP; if (!s || (s.phase !== 'prep' && s.phase !== 'speaking')) return;
  s.secs++;
  if (s.phase === 'prep' && s.secs >= s.prep) { s.phase = 'speaking'; s.secs = 0; toast('Prep over. Start speaking now.'); render(); return; }
  if (s.phase === 'speaking' && s.limit && s.soft && s.secs === s.limit) toast('Target time reached. Finish your point, then tap Get feedback.');
  if (s.phase === 'speaking' && s.limit && !s.soft && s.secs >= s.limit) { s.phase = 'done'; s.secs = s.limit; if (DICT.on && CAP.dict) CAP.dict.stop().catch(() => {}); toast('Time! Now get your feedback.'); render(); return; }
  const el = $('#tmr'); if (el) el.textContent = s.phase === 'prep' ? fmt(s.prep - s.secs) : fmt(s.limit && !s.soft ? s.limit - s.secs : s.secs);
  liveStats();
}
function liveStats() { const m = spMetrics(); const set = (id, v) => { const e = $(id); if (e) e.textContent = v; }; set('#mw', m.w); set('#mwpm', m.wpm || '–'); set('#mf', m.f); set('#mp', SP.pauses); const c = $('#chk'); if (c && SP.check) c.innerHTML = SP.check(SP.text + ' ' + (SP.partial || '')); }
SCR.sessionAfter = () => {
  if (SP.phase === 'prep' || SP.phase === 'speaking') ticker = setInterval(spTick, 1000);
  const ta = $('#ans'); ta.addEventListener('input', () => { SP.text = ta.value; SP.partial = ''; liveStats(); });
};
const spTarget = {
  partial(t) { gap(); SP.partial = t; const ta = $('#ans'); if (ta) ta.value = (SP.text + ' ' + t).trim(); liveStats(); },
  final(t) { gap(); SP.text = (SP.text + ' ' + t).trim(); SP.partial = ''; const ta = $('#ans'); if (ta) ta.value = SP.text; liveStats(); },
  idle() { SP.partial = ''; SP.last = 0; }
};
function gap() { const now = Date.now(); if (SP.last && now - SP.last > 2500) { SP.pauses++; SP.longest = Math.max(SP.longest, (now - SP.last) / 1000); } SP.last = now; }

async function speakFeedback() {
  const s = SP, m = spMetrics();
  if (m.w < 15) { toast('Say a bit more first (at least 15 words).'); return; }
  if (DICT.on && CAP.dict) CAP.dict.stop().catch(() => {});
  if (s.phase === 'speaking') s.phase = 'done';
  const secs = s.secs || Math.round(m.w / 2.2);
  if (!s.logged) { s.logged = S.log.length + 1; S.log.push({d: today(), k: s.tag, w: m.w, s: secs, wpm: secs > 10 ? Math.round(m.w / (secs / 60)) : 0, f: m.f, p: s.pauses, b: null}); addXP(Math.min(60, 10 + m.w / 4)); if (m.w >= (s.limit && s.limit <= 45 ? 15 : 40)) mission(s.mis || 'speak'); else toast('Speak at least 40 words to complete the mission'); }
  if (s.ds != null) dsDone(s.ds, m.w, s.min || 40);
  if (s.wk && S.wk.cur) { S.wk.cur.sw = m.w; S.wk.cur.sf = m.f; S.wk.cur.sp = s.pauses; save(); }
  const metr = `<div class="fb"><b>Your numbers.</b> ${m.w} words${m.wpm ? ', ' + m.wpm + ' words per minute (natural range is about 120–160)' : ''}, ${m.f} filler${m.f === 1 ? '' : 's'}${Object.keys(m.found).length ? ' (' + Object.entries(m.found).map(([k, v]) => esc(k) + ' ×' + v).join(', ') + ')' : ''}, ${s.pauses} long pause${s.pauses === 1 ? '' : 's'}${s.longest ? ' (longest ' + s.longest.toFixed(1) + ' s)' : ''}.</div>`;
  if (!CAP.sample) { s.fb = metr + `<div class="fb"><b>Self-check</b><ul><li>Did you answer the question in your first sentence?</li><li>Did you give a reason and a real example?</li><li>Did you use at least 2 linking phrases (however, as a result, for instance)?</li><li>Did you use 2–3 less common words from your word list?</li><li>When you got stuck, did you use an anchor phrase instead of going silent?</li></ul></div>`; save(); render(); return; }
  s.busy = true; s.fb = metr; render();
  const prompt = s.ds != null ? dsPrompt(s, m) : `You are Prof. Barnaby, a strict but kind IELTS Speaking examiner and fluency coach. The learner is a Bangla speaker from Dhaka, an upper-intermediate university student aiming for IELTS band ${S.target} and the IBA (Dhaka University) MBA viva. She wants honest, demanding feedback in SIMPLE English (no elementary teaching, but plain words).
Task type: ${s.tag}. Prompt: ${s.title}${s.lines ? ' / ' + s.lines.join(' / ') : ''}${s.extra ? '\nDrill rule: ' + s.extra : ''}
Transcript (from speech-to-text, so punctuation and some words may be wrong; do NOT judge spelling or punctuation; you cannot judge pronunciation from text):
"""${(s.text + ' ' + (s.partial || '')).trim().slice(0, 4000)}"""
Measured: ${m.w} words, ${m.wpm || 'unknown'} words/min, ${m.f} fillers, ${s.pauses} pauses longer than 2.5 seconds.
Score using the official IELTS public band descriptors. Be calibrated: do not inflate. Return ONLY JSON:
{"fc":number,"lr":number,"gra":number,"overall":number,"barrier":"one sentence naming her biggest spoken barrier in this answer (e.g. translating from Bangla, short undeveloped answers, fillers, repetition, frozen starts)","strengths":"1-2 sentences","fixes":[{"said":"exact phrase she said","better":"natural Band 8 version","why":"short reason"}],"upgrades":[{"plain":"plain word/phrase she used","better":"higher-level alternative"}],"next":"one concrete thing to do in the next answer"}
Bands are 0-9 in steps of 0.5. Give 3-5 fixes and 2-4 upgrades.`;
  try {
    const r = await ai(prompt);
    if (S.log[s.logged - 1]) S.log[s.logged - 1].b = Number(r.overall) || null; if (s.wk && S.wk.cur) S.wk.cur.band = Number(r.overall) || null; save();
    s.fb = metr + `<div class="fb"><div style="display:flex;gap:8px;flex-wrap:wrap"><span class="pill">Overall ${esc(r.overall)}</span><span class="pill sun">Fluency ${esc(r.fc)}</span><span class="pill sun">Vocabulary ${esc(r.lr)}</span><span class="pill sun">Grammar ${esc(r.gra)}</span></div><p class="small mut">Pronunciation cannot be judged from text; use Shadowing and Sound pairs for it.</p>
    <p><b>Biggest barrier:</b> ${esc(r.barrier)}</p><p><b>Strengths:</b> ${esc(r.strengths)}</p></div>
    ${(r.fixes || []).length ? '<h3>Fix these</h3>' + r.fixes.map(f => `<div class="fix"><s>${esc(f.said)}</s><br><b>${esc(f.better)}</b><div class="small mut">${esc(f.why)}</div></div>`).join('') : ''}
    ${(r.upgrades || []).length ? '<h3 style="margin-top:12px">Word upgrades</h3>' + r.upgrades.map(u => `<div class="fix">${esc(u.plain)} → <b>${esc(u.better)}</b></div>`).join('') : ''}
    <div class="explain"><b>Next answer:</b> ${esc(r.next)}</div>${r.model ? `<div class="explain"><b>How a fluent speaker might say it:</b><p>${esc(r.model)}</p><button class="btn ghost" data-act="spsaymodel">Listen</button></div>` : ''}`;
    if (r.model) s.modelText = String(r.model);
  } catch (e) { s.fb = metr + `<p class="small mut">${esc(aiErr(e))}</p>`; }
  s.busy = false; render();
}
function makeIelts(part, item) {
  if (part === 'p1') { const t = item || fresh('p1'); return {kind: 'p1', tag: 'IELTS Part 1', title: 'Topic: ' + t.topic, lines: t.qs, note: 'Answer each question in 2–3 sentences: answer, reason, small example. About 20–30 seconds each.', limit: 150, ask: t.qs.join(' ... '), gen: () => makeIelts('p1')}; }
  const c = item || fresh(part);
  if (part === 'p2') return {kind: 'p2', tag: 'IELTS Part 2', title: c.t, lines: ['You should say:', ...c.b], prep: 60, limit: 120, ask: c.t, note: 'Aim to speak for the full 2 minutes. If you run out, add a story or a comparison.', gen: () => makeIelts('p2')};
  return {kind: 'p3', tag: 'IELTS Part 3', title: 'Discussion: ' + c.t.replace('Describe', 'Linked to'), lines: c.p3, limit: 180, ask: c.p3.join(' ... '), note: 'Give longer answers: opinion, two reasons, an example, and a contrast (some people think… however…).', gen: () => makeIelts('p3')};
}
function makeDrill(k, item) {
  if (k === 'nonstop') { const q = (item || fresh('quick')).q; return {kind: 'quick', dk: k, tag: 'Non-stop 60', title: q, limit: 60, note: 'Rule: do not stop. If you get stuck, say an anchor phrase (“What I mean is…”, “Another point is…”) and continue. Pauses longer than 2.5 seconds are counted.', extra: 'speak 60 seconds without stopping', ask: q, gen: () => makeDrill('nonstop')}; }
  if (k === 'taboo') { const tt = item || fresh('taboo'), t = [tt.w, tt.banned]; return {kind: 'taboo', dk: k, tag: 'Paraphrase escape', title: 'Explain “' + t[0] + '” without saying it', lines: ['Banned words: ' + t[0] + ', ' + t[1].join(', ')], limit: 45, note: 'This trains the skill you need when you forget a word mid-sentence: describe it. Try “It’s a kind of…”, “It’s something you use when…”, “It’s the opposite of…”.', extra: 'describe the word without using the banned words', check: x => { const used = [t[0], ...t[1]].filter(b => new RegExp('\\b' + b + '\\b', 'i').test(x)); return used.length ? `<span class="pill red">Banned word used: ${esc(used.join(', '))}</span>` : '<span class="pill">No banned words so far</span>'; }, gen: () => makeDrill('taboo')}; }
  if (k === 'linker') { const l = pick(FF.linkers), q = (item || fresh('quick')).q; return {kind: 'quick', dk: k, tag: 'Linker chain', title: q, lines: ['Use all three: ' + l.join(' · ')], limit: 60, ask: q, extra: 'must use the linkers ' + l.join(', '), check: x => l.map(p => { const ok = new RegExp(p.replace('...', '.*').replace(/[()]/g, ''), 'i').test(x); return `<span class="pill${ok ? '' : ' red'}" style="margin:2px">${ok ? '✓ ' : ''}${esc(p)}</span>`; }).join(' '), gen: () => makeDrill('linker')}; }
  if (k === 'quick') { const q = (item || fresh('quick')).q; return {kind: 'quick', dk: k, tag: 'Quick opinion', title: q, lines: ['O: give your opinion in the first sentence', 'R: one clear reason', 'E: one specific example (Dhaka, your studies, the news)'], limit: 30, ask: q, note: 'No “um” at the start. Begin with an anchor: “Personally, I’d say…”', extra: 'Opinion-Reason-Example in 30 seconds', gen: () => makeDrill('quick')}; }
  const u = pick(FF.upgrade); return {tag: 'Upgrade it', title: 'Say this at Band 8 level: “' + u[0] + '”', limit: 30, note: 'Add a precise word, a reason or a detail. Keep it natural: do not stuff in rare words.', model: u[1], extra: 'rewrite the plain sentence at Band 8 level', gen: () => makeDrill('upgrade')};
}

SCR.anchors = () => `${backBtn('speak')}<div class="card"><h2>Anchor phrases</h2><p class="mut">Learn these until they come out automatically. They replace silence and “um”. Tap one to hear it.</p></div>
  ${Object.entries(FF.anchors).map(([k, v]) => `<div class="card"><h3>${esc(k)}</h3>${v.map(p => `<button class="opt" data-act="sayw" data-arg="${esc(p)}">${esc(p)}</button>`).join('')}</div>`).join('')}`;

/* shadowing */
let SH = null;
SCR.shadow = () => {
  if (!SH) { const pool = shuffle(byTier(FF.shadow, 2)); SH = {pool, i: 0, text: '', score: null, good: 0}; }
  const l = SH.pool[SH.i % SH.pool.length];
  return `${backBtn('speak')}<div class="card"><span class="pill">Shadowing · line ${SH.i + 1} · ${SH.good}/3 good</span><h2 style="margin-top:12px">“${esc(l[0])}”</h2><p class="small mut">Focus: ${esc(l[1])}</p>
  <div class="btns"><button class="btn" data-act="shplay" data-arg="1">Play</button><button class="btn alt" data-act="shplay" data-arg="0.8">Play slowly</button></div>
  <p class="small">Listen 2–3 times, then say it at the same speed, with the same rhythm and stress.</p>
  <div style="display:flex;gap:12px;align-items:center;margin-top:10px"><button class="mic${DICT.on ? ' on' : ''}" data-act="shmic">Talk</button><textarea id="ans" rows="2" placeholder="What you said appears here">${esc(SH.text)}</textarea></div>
  <div class="btns"><button class="btn" data-act="shcheck">Check</button><button class="btn ghost" data-act="shnext">Next line</button></div>
  <div id="shres">${SH.score != null ? `<div class="explain">Matched <b>${SH.score}%</b> of the words. ${SH.score >= 85 ? 'Clear and accurate.' : SH.score >= 60 ? 'Close. Listen again for the small words (of, to, the, have).' : 'Listen again slowly and copy the rhythm, not just the words.'}</div>` : ''}</div></div>`;
};
SCR.shadowAfter = () => { const ta = $('#ans'); ta.addEventListener('input', () => SH.text = ta.value); };
const norm = t => t.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean);
function matchPct(target, said) { const a = norm(target), b = norm(said); const bag = {}; b.forEach(w => bag[w] = (bag[w] || 0) + 1); let hit = 0; a.forEach(w => { if (bag[w]) { hit++; bag[w]--; } }); return Math.round(hit / a.length * 100); }

/* sound pairs */
let PR = null;
SCR.pairs = () => {
  const r = PR.rounds[PR.i];
  if (!r) return `${backBtn('speak')}<div class="card flash"><h2>Sound pairs: ${PR.score}/${PR.rounds.length}</h2><p class="mut">Hearing the difference comes before saying it. Practise the ones you missed with the Talk button.</p><div class="btns" style="justify-content:center"><button class="btn" data-act="pairs">Another round</button><button class="btn ghost" data-act="tab" data-arg="speak">Done</button></div></div>`;
  return `${backBtn('speak')}<div class="card"><span class="pill">Sound pairs · ${PR.i + 1}/${PR.rounds.length} · ${esc(r.p[2])}</span><h2 style="margin-top:12px">Which word do you hear?</h2>
  <div class="btns"><button class="btn" data-act="prplay">Play</button></div>
  <div class="grid" style="margin-top:12px">${[0, 1].map(i => `<button class="opt${r.picked != null ? (i === r.ans ? ' ok' : i === r.picked ? ' no' : '') : ''}" data-act="prpick" data-arg="${i}">${esc(r.p[i])}</button>`).join('')}</div>
  ${r.picked != null ? `<div class="explain">${esc(r.p[3])}</div><p>Now say <b>${esc(r.p[r.ans])}</b> clearly:</p><div style="display:flex;gap:12px;align-items:center"><button class="mic${DICT.on ? ' on' : ''}" data-act="prmic">Talk</button><span id="prsaid" class="small">${r.said ? 'Heard as: <b>' + esc(r.said) + '</b> ' + (norm(r.said).includes(r.p[r.ans]) ? '✓' : '✗ try again') : ''}</span></div><div class="btns"><button class="btn" data-act="prnext">Next</button></div>` : ''}
  </div>`;
};
let ST = null;
SCR.stress = () => {
  const r = ST.items[ST.i];
  if (!r) return `${backBtn('speak')}<div class="card flash"><h2>Word stress: ${ST.score}/${ST.items.length}</h2><div class="btns" style="justify-content:center"><button class="btn" data-act="stress">Another round</button><button class="btn ghost" data-act="tab" data-arg="speak">Done</button></div></div>`;
  const syl = r[0].split('·');
  return `${backBtn('speak')}<div class="card"><span class="pill">Word stress · ${ST.i + 1}/${ST.items.length}</span><h2 style="margin-top:12px">Which syllable is stressed?</h2>
  <div class="syl">${syl.map((s, i) => `<button data-act="stpick" data-arg="${i}" style="${ST.picked != null ? (i === r[1] ? 'background:var(--gl);border-color:var(--g);color:var(--g)' : i === ST.picked ? 'background:var(--rl);border-color:var(--r)' : '') : ''}">${esc(ST.picked != null && i === r[1] ? s.toUpperCase() : s)}</button>`).join('')}</div>
  ${ST.picked != null ? `<div class="explain">${esc(syl.map((s, i) => i === r[1] ? s.toUpperCase() : s).join('·'))}. Say it 3 times, making the stressed syllable longer and louder.</div><div class="btns"><button class="btn ghost" data-act="sayw" data-arg="${esc(syl.join(''))}">Hear it</button><button class="btn" data-act="stnext">Next</button></div>` : ''}</div>`;
};

/* viva */
let V = null;
SCR.viva = () => {
  if (!V) { const first = !S.vivaStarted; S.vivaStarted = 1; save(); V = {msgs: [{r: 'dean', t: 'Good morning. Please have a seat. ' + (first ? FF.viva[0] : fresh('viva').q)}], text: '', busy: false}; }
  return `${backBtn(cur.tab)}<div class="card"><div class="hero">${dean(72)}<div><h2>Viva with Dean Chowdhury</h2><p class="mut small" style="margin:4px 0 0">IBA MBA panel practice. Answer in 45–90 seconds. ${CAP.sample ? 'Dean gives a tip after each answer and follows up like a real panel.' : NOAI}</p></div></div></div>
  <div class="card chat">${V.msgs.map(m => m.r === 'tip' ? `<div class="tip"><b>Tip:</b> ${esc(m.t)}${m.b ? `<br><b>Stronger line:</b> ${esc(m.b)}` : ''}</div>` : `<div class="msg ${m.r}">${esc(m.t)}</div>`).join('')}${V.busy ? '<div class="msg dean">…</div>' : ''}</div>
  <div class="card"><div class="btns" style="margin-top:0"><button class="btn ghost" data-act="vsay">Hear Dean</button><button class="btn ghost" data-act="vskip">Different question</button><button class="btn ghost" data-act="vca">Current-affairs question</button></div>
  <div style="display:flex;gap:12px;align-items:flex-start;margin-top:12px"><button class="mic${DICT.on ? ' on' : ''}" data-act="vmic">Talk</button><textarea id="ans" rows="4" placeholder="Your answer">${esc(V.text)}</textarea></div>
  <div class="btns"><button class="btn" data-act="vsend" ${V.busy ? 'disabled' : ''}>Send answer</button><button class="btn ghost" data-act="vreset">Restart interview</button></div></div>`;
};
SCR.vivaAfter = () => { const ta = $('#ans'); ta.addEventListener('input', () => V.text = ta.value); };
function nextVivaQ() { return fresh('viva').q; }
async function vivaSend() {
  const t = V.text.trim(); if (wc(t) < 8) { toast('Give a fuller answer first.'); return; }
  if (DICT.on && CAP.dict) CAP.dict.stop().catch(() => {});
  V.msgs.push({r: 'me', t}); V.text = ''; addXP(Math.min(50, 10 + wc(t) / 4)); mission('speak');
  const f = fillerCount(t); S.log.push({d: today(), k: 'Viva', w: wc(t), s: Math.round(wc(t) / 2.2), wpm: 0, f: f.n, p: 0, b: null}); save();
  if (!CAP.sample) { V.msgs.push({r: 'tip', t: 'Check: did you answer directly in the first sentence, give one specific example from your own life, and end with a link to business or IBA?'}); V.msgs.push({r: 'dean', t: nextVivaQ()}); render(); return; }
  V.busy = true; render();
  const hist = V.msgs.filter(m => m.r !== 'tip').slice(-10).map(m => (m.r === 'dean' ? 'Panel: ' : 'Candidate: ') + m.t).join('\n');
  try {
    const r = await ai(`You are Dean Chowdhury, a senior IBA (University of Dhaka) MBA admission viva panelist: polite, sharp, probing. The candidate is ${S.name === 'Shreya' ? 'Shreya, a Geography & Environment (disaster science) student at Dhaka University' : NM() + ', a university student or graduate in Bangladesh'} aiming for the IBA MBA. Their English is upper-intermediate and they want to sound fluent and confident.
Conversation so far:
${hist}
Give feedback on her LAST answer (content: structure, relevance, specifics; language: one or two key errors or weak phrases) in 2-3 short sentences of simple English, then ask the next panel question: either a probing follow-up on what she said or a new typical IBA viva question (motivation, career, leadership, Bangladesh business/economy, current affairs, situational). Do not state recent facts or statistics you are unsure about.
Return ONLY JSON: {"tip":"...","better":"one stronger sentence she could have said","next":"next question"}`);
    V.msgs.push({r: 'tip', t: r.tip, b: r.better}); V.msgs.push({r: 'dean', t: r.next || nextVivaQ()});
  } catch (e) { V.msgs.push({r: 'tip', t: aiErr(e)}); V.msgs.push({r: 'dean', t: nextVivaQ()}); }
  V.busy = false; render();
}

/* ================= IBA ================= */
SCR.iba = () => `<div class="card"><div class="hero">${dean(80)}<div><h1>IBA MBA prep</h1><p class="mut" style="margin:6px 0 0">The written test covers English, Maths and Analytical Ability, followed by a viva. Questions here are original practice in the same styles.</p></div></div></div>
  <div class="sec-h"><h3>English</h3></div><div class="grid">
  ${tile('iq', 'En', 'English sprint', 'Mixed grammar + vocab, 10 Q', 'english')}${tile('iq', 'SC', 'Sentence correction', 'Agreement, conditionals, parallelism', 'correction')}${tile('iq', 'Er', 'Error spotting', 'Find the wrong part', 'errors')}${tile('iq', '__', 'Sentence completion', 'One and two blanks', 'completion')}${tile('iq', '::', 'Analogies', 'Word relationships', 'analogy')}${tile('tab2', 'Rd', 'Reading comprehension', 'Main idea, inference, tone', 'readlist')}</div>
  <div class="sec-h"><h3>Maths & Analytical</h3></div><div class="grid">
  ${tile('iq', '%', 'Maths sprint', 'Percent, ratio, work, speed, probability', 'math')}${tile('iq', 'DS', 'Data sufficiency', 'Is the information enough?', 'ds')}${tile('iq', '?', 'Analytical ability', 'Series, logic, critical reasoning', 'analytical')}</div>
  <div class="sec-h"><h3>Test day</h3></div><div class="grid">
  ${tile('iq', '30', 'Mock test (30 min)', '25 mixed questions, timed', 'mock')}${tile('viva', 'Vv', 'Viva with Dean', 'Panel interview practice', '')}${tile('tab2', 'CA', 'Current-affairs prompts', 'Topics to prepare opinions on', 'ca')}${tile('aigen', 'AI', 'Fresh AI questions', 'English, Maths or Analytical', 'iba')}</div>`;
SCR.ca = () => `${backBtn('iba')}<div class="card"><h2>Current-affairs prompts</h2><p class="mut">For each one, prepare an ORE answer: Opinion, two Reasons, an Example. Then practise it with Dean or Non-stop 60. Facts change, so check recent news before your viva.</p>${FF.currentAffairs.map(q => `<div class="fix"><div>${esc(q)}</div><div class="btns" style="margin-top:8px"><button class="btn alt" data-act="caspeak" data-arg="${esc(q)}">Practise speaking</button></div></div>`).join('')}</div>`;

let AG = null;
SCR.aigen = () => `${backBtn()}<div class="card"><h2>Fresh AI questions</h2><p class="mut">Claude writes 5 new questions at your level (Tier ${T()}). They are added to your question bank.</p>
  ${CAP.sample ? `<div class="grid">${(AG.kind === 'vocab' ? [['vocab', 'Vocabulary in context']] : [['english', 'IBA English'], ['math', 'IBA Maths'], ['analytical', 'Analytical ability']]).map(([k, t]) => `<button class="tile" data-act="aigo" data-arg="${k}"><span class="ic">+5</span><div><b>${t}</b><span>${(S.extra[k] || []).length} saved</span></div></button>`).join('')}</div>${AG.busy ? '<p>Writing questions…</p>' : ''}` : '<p>' + NOAI + '</p>'}</div>`;
async function aiGen(k) {
  AG.busy = true; render();
  const lvl = ['', 'upper-intermediate (B2)', 'advanced (C1)', 'very advanced (C2, GRE-level)'][T()];
  const what = {vocab: 'vocabulary-in-context questions (synonym in a sentence, sentence completion, or antonym) using words NOT in this list: ' + W.map(w => w.w).join(', '), english: 'IBA MBA English questions (sentence correction, error identification, sentence completion with two blanks, analogies)', math: 'IBA MBA mathematics questions (percent, ratio, interest, work, speed, sets, probability, algebra, geometry) with exactly one correct numeric answer; double-check every calculation', analytical: 'IBA MBA analytical ability questions (number series, logic puzzles, syllogisms, critical reasoning: strengthen/weaken/assumption)'}[k];
  try {
    const r = await ai(`Write 5 original multiple-choice ${what} at ${lvl} difficulty, in the style of the IBA (University of Dhaka) MBA admission test. Each has 4 options and exactly one correct answer. Explanations in simple English, 1-2 sentences. Return ONLY a JSON array: [{"q":"question","o":["A","B","C","D"],"a":0,"x":"explanation"}] where a is the index of the correct option.`);
    const ok = (Array.isArray(r) ? r : r.questions || []).filter(x => x && x.q && Array.isArray(x.o) && x.o.length >= 2 && Number.isInteger(x.a) && x.a >= 0 && x.a < x.o.length).map(x => ({q: String(x.q), o: x.o.map(String), a: x.a, x: String(x.x || '')}));
    if (!ok.length) throw {code: 'bad'};
    S.extra[k] = [...(S.extra[k] || []), ...ok].slice(-60); save(); AG.busy = false;
    startQuiz({title: 'Fresh ' + k, items: ok.map(x => Object.assign({sub: 'AI-generated'}, x)), mission: k === 'vocab' ? 'words' : 'iba', area: k});
  } catch (e) { AG.busy = false; toast(aiErr(e)); render(); }
}

/* ================= SKILLS ================= */
SCR.skills = () => `<div class="card"><h1>Skills</h1><p class="mut">Grammar for speaking, listening, reading and writing. Today’s skill mission: <b>${esc(skillToday()[1])}</b>.</p></div>
  <div class="grid">
  ${tile('gram', 'Gr', 'Grammar fixes', 'Common Bangla-English mistakes', '')}
  ${tile('tab2', 'Li', 'Listening', 'IELTS-style tracks + dictation', 'listenlist')}
  ${tile('tab2', 'Rd', 'Reading', 'True/False/Not Given and more', 'readlist')}
  ${tile('tab2', 'Wr', 'Writing', 'IELTS Task 1 & 2, IBA essay', 'writelist')}
  ${tile('tab2', 'Pr', 'Progress', 'Levels, accuracy, barrier trends', 'progress')}
  ${tile('tab2', 'Se', 'Settings', 'Target band, voice speed, reset', 'settings')}
  </div>`;
SCR.listenlist = () => `${backBtn('skills')}<div class="card"><h2>Listening</h2><p class="mut">Listen without reading. Answer the questions, then type one sentence you hear exactly (IELTS rewards accurate spelling).</p></div>${FF.listening.map(l => tile('listen', l.tier > T() ? 'Lk' : 'Li', l.title, l.tier > T() ? 'Unlocks at Level ' + [1, 1, 4, 7][l.tier] : 'Tier ' + l.tier, l.id, l.tier > T())).join('')}`;
SCR.readlist = () => `${backBtn('skills')}<div class="card"><h2>Reading</h2><p class="mut">Read for the main idea first, then scan for each answer. Watch the difference between False (the text says the opposite) and Not Given (the text does not say).</p></div>${FF.passages.map(p => tile('read', p.tier > T() ? 'Lk' : 'Rd', p.title, p.exam + (p.tier > T() ? ' · unlocks at Level ' + [1, 1, 4, 7][p.tier] : ''), p.id, p.tier > T())).join('')}`;
SCR.writelist = () => `${backBtn('skills')}<div class="card"><h2>Writing</h2><p class="mut">Write in the box, then get band feedback on Task Response, Coherence, Vocabulary and Grammar.</p></div>${FF.writing.map((w, i) => tile('write', w.k.includes('IBA') ? 'IBA' : w.k.includes('1') ? 'T1' : 'T2', w.k, w.t.slice(0, 90) + '…', String(i), w.tier > T())).join('')}`;
let LS = null;
SCR.dictation = () => `${backBtn('skills')}<div class="card"><span class="pill">Dictation</span><h2 style="margin-top:10px">Type exactly what you hear</h2><div class="btns"><button class="btn" data-act="lsplay" data-arg="dict">Play sentence</button><button class="btn alt" data-act="lsplay" data-arg="dictslow">Play slowly</button></div><textarea id="dct" rows="3" style="margin-top:12px" placeholder="Type the sentence"></textarea><div class="btns"><button class="btn" data-act="dctcheck">Check</button></div><div id="dres"></div><details style="margin-top:14px"><summary>Show the full transcript</summary><div class="ctx" style="margin-top:8px">${esc(LS.text)}</div></details></div>`;
let WR = null;
SCR.write = () => {
  const p = FF.writing[WR.i];
  return `${backBtn('skills')}<div class="card"><span class="pill">${esc(p.k)}</span><p style="margin-top:10px"><b>${esc(p.t)}</b></p><p class="small mut">Write at least ${p.min} words. ${p.k.includes('Task 2') || p.k.includes('IBA') ? 'Plan: introduction with a clear position → 2 body paragraphs (point, explanation, example) → conclusion.' : 'Plan: overview of the main trends first, then key details with numbers.'}</p>
  <textarea id="wtxt" rows="14" placeholder="Start writing…">${esc(WR.text)}</textarea><p class="small"><b id="wcount">${wc(WR.text)}</b> words</p>
  <div class="btns"><button class="btn" data-act="wfb" ${WR.busy ? 'disabled' : ''}>${WR.busy ? 'Marking…' : CAP.sample ? 'Get band feedback' : 'Finish'}</button></div><div>${WR.fb || ''}</div></div>`;
};
SCR.writeAfter = () => { const ta = $('#wtxt'); ta.addEventListener('input', () => { WR.text = ta.value; $('#wcount').textContent = wc(ta.value); }); };
async function writeFb() {
  const p = FF.writing[WR.i], n = wc(WR.text);
  if (n < 50) { toast('Write at least 50 words first.'); return; }
  addXP(Math.min(80, 20 + n / 6)); mission('skill');
  if (!CAP.sample) { WR.fb = `<div class="fb"><b>${n} words.</b> ${n < p.min ? 'Under the minimum: IELTS reduces Task Response for short answers.' : 'Length is fine.'}<ul><li>Is your position clear in the introduction and conclusion?</li><li>Does each paragraph have one main idea with an example?</li><li>Did you use a range of linking words without overusing them?</li></ul></div>`; render(); return; }
  WR.busy = true; render();
  try {
    const r = await ai(`You are a strict, calibrated IELTS writing examiner who also knows the IBA (Dhaka University) MBA written test. The writer is a Bangla speaker aiming for band ${S.target}. Task (${p.k}): ${p.t}
Response (${n} words):
"""${WR.text.slice(0, 6000)}"""
Score with the official public band descriptors (for IBA tasks, still use IELTS Task 2 criteria). Return ONLY JSON: {"tr":n,"cc":n,"lr":n,"gra":n,"overall":n,"strengths":"1-2 sentences","fixes":[{"said":"exact phrase","better":"improved version","why":"short reason"}],"next":"the single most important change for the next essay"}. 4-6 fixes. Simple English.`);
    WR.fb = `<div class="fb"><div style="display:flex;gap:8px;flex-wrap:wrap"><span class="pill">Overall ${esc(r.overall)}</span><span class="pill sun">Task ${esc(r.tr)}</span><span class="pill sun">Coherence ${esc(r.cc)}</span><span class="pill sun">Vocabulary ${esc(r.lr)}</span><span class="pill sun">Grammar ${esc(r.gra)}</span></div><p><b>Strengths:</b> ${esc(r.strengths)}</p></div>${(r.fixes || []).map(f => `<div class="fix"><s>${esc(f.said)}</s><br><b>${esc(f.better)}</b><div class="small mut">${esc(f.why)}</div></div>`).join('')}<div class="explain"><b>Next essay:</b> ${esc(r.next)}</div>`;
  } catch (e) { WR.fb = `<p class="small mut">${esc(aiErr(e))}</p>`; }
  WR.busy = false; render();
}
SCR.progress = () => {
  const days = [...Array(7)].map((_, i) => addDays(today(), i - 6)); const mx = Math.max(50, ...days.map(d => (S.days[d] || {}).xp || 0));
  const names = {words: 'Vocabulary', iba: 'IBA (all)', math: 'IBA Maths', analytical: 'Analytical', english: 'IBA English', grammar: 'Grammar fixes', reading: 'Reading', listening: 'Listening', level: 'Level-up challenges'};
  const rows = Object.entries(S.stats).filter(([, v]) => v.t);
  const lg = S.log.slice(-8);
  const boxes = [1, 2, 3, 4, 5].map(b => Object.values(S.srs).filter(v => v.b === b).length);
  return `${backBtn('skills')}<div class="card"><h2>Level ${S.level}: ${esc(LVN[S.level - 1])}</h2><p class="mut">${S.xp} XP · next level at ${LV[S.level] ?? 'max'} XP · content tier ${T()} of 3</p><div class="bar"><i style="width:${S.level * 10}%"></i></div></div>
  ${wkHistory()}
  <div class="card"><h3>XP this week</h3><div class="wk" style="margin-top:12px">${days.map(d => { const x = (S.days[d] || {}).xp || 0; return `<div><span>${x || ''}</span><i style="height:${x / mx * 85}%"></i><span>${'SMTWTFS'[new Date(d + 'T12:00').getDay()]}</span></div>`; }).join('')}</div></div>
  <div class="card"><h3>Speaking barriers (last ${lg.length} answers)</h3>${lg.length ? `<div class="scroll"><table><tr><th>Task</th><th class="n">Words</th><th class="n">WPM</th><th class="n">Fillers</th><th class="n">Pauses</th><th class="n">Band</th></tr>${lg.map(l => `<tr><td>${esc(l.k)}</td><td class="n">${l.w}</td><td class="n">${l.wpm || '–'}</td><td class="n">${l.f}</td><td class="n">${l.p}</td><td class="n">${l.b ?? '–'}</td></tr>`).join('')}</table></div>` : '<p class="mut">No speaking yet. Your numbers appear here after your first answer.</p>'}</div>
  <div class="card"><h3>Accuracy by area</h3>${rows.length ? `<table>${rows.map(([k, v]) => `<tr><td>${esc(names[k] || k)}</td><td class="n">${v.c}/${v.t}</td><td class="n"><b>${Math.round(v.c / v.t * 100)}%</b></td></tr>`).join('')}</table>` : '<p class="mut">Answer some questions to see this.</p>'}</div>
  <div class="card"><h3>Word memory</h3><p class="small mut">Box 1 = new or forgotten, box 5 = long-term memory.</p><table>${boxes.map((n, i) => `<tr><td>Box ${i + 1}</td><td class="n">${n}</td></tr>`).join('')}</table></div>`;
};
SCR.settings = () => `${backBtn('skills')}<div class="card"><h2>Settings</h2>
  <label class="small" for="nm">Your name</label><input id="nm" autocomplete="off" placeholder="Your first name" value="${esc(S.name || '')}">
  <label class="small" for="tgt" style="display:block;margin-top:12px">IELTS target band</label><select id="tgt">${['6.5', '7.0', '7.5', '8.0', '8.5'].map(b => `<option ${S.target === b ? 'selected' : ''}>${b}</option>`).join('')}</select>
  <label class="small" for="rate" style="display:block;margin-top:12px">Voice speed</label><select id="rate">${[[.85, 'Slower'], [1, 'Normal'], [1.15, 'Faster (exam speed+)']].map(([v, t]) => `<option value="${v}" ${S.rate == v ? 'selected' : ''}>${t}</option>`).join('')}</select>
  ${SA ? `<label class="small" for="gkey" style="display:block;margin-top:12px">Gemini API key (free from aistudio.google.com)</label><input id="gkey" type="password" autocomplete="off" placeholder="Paste your key" value="${esc(localStorage.getItem('ff-gkey') || '')}"><div class="btns"><button class="btn alt" data-act="gsave">Save key and turn on AI</button></div><p class="small mut">Status: ${CAP.sample ? 'AI is on' : 'AI is off'}${localStorage.getItem('ff-gmodel') ? ' · model ' + esc(localStorage.getItem('ff-gmodel')) : ''}</p>` : ''}
  <p class="small mut" style="margin-top:14px">${SA ? 'Progress is saved on this phone. Uninstalling the app or clearing its data erases it.' : CAP.ref ? 'Progress is saved to your Claude account and syncs across devices.' : 'Progress is saved on this device.'}</p>
  <div class="btns"><button class="btn red" data-act="reset">${cur.data.confirm ? 'Tap again to erase everything' : 'Reset all progress'}</button></div></div>`;
SCR.settingsAfter = () => { $('#nm').addEventListener('change', e => { S.name = e.target.value.trim().slice(0, 30); save(); toast('Name saved'); }); $('#tgt').addEventListener('change', e => { S.target = e.target.value; save(); toast('Target saved'); }); $('#rate').addEventListener('change', e => { S.rate = Number(e.target.value); save(); }); };


/* ================= no-repeat history & daily fresh content ================= */
const THEMES = ['technology', 'environment and climate', 'work and careers', 'education', 'health and lifestyle', 'cities and urban life', 'transport', 'family', 'food and cooking', 'culture and traditions', 'travel and tourism', 'media and news', 'money and spending', 'sport and fitness', 'art and creativity', 'science and discovery', 'history and heritage', 'law and rules', 'government and public services', 'business and entrepreneurship', 'shopping and consumerism', 'childhood and growing up', 'friendship', 'communication', 'ambition and success', 'nature and wildlife', 'weather and seasons', 'housing and homes', 'fashion and appearance', 'volunteering and community', 'leadership', 'innovation', 'globalisation', 'languages', 'festivals and celebrations', 'ageing and older people', 'happiness and wellbeing', 'the internet and privacy', 'water and rivers', 'agriculture and farming', 'energy', 'banking and finance', 'marketing and advertising', 'books and reading', 'music', 'hobbies and free time', 'personal growth', 'ethics and values', 'space and the future', 'disasters and resilience'];
const dayNum = () => { const [y, m, d] = today().split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
const tkey = t => String(t || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 90);
const H = {t: new Set(), w: new Set(), docs: {}, dirty: new Set(), coll: null, pushing: false};
const Wn = new Set(W.map(x => x.w.toLowerCase()));
function addAiWord(a) { const k = String(a[0]).toLowerCase(); if (Wn.has(k)) return; Wn.add(k); W.push({w: String(a[0]), p: String(a[1]), m: String(a[2]), e: String(a[3]), s: String(a[4]).split(/,\s*/), a: String(a[5]), tier: Number(a[6]) || 1, ai: 1}); }
function hDoc(id) { return H.docs[id] || (H.docs[id] = id[0] === 'y' ? {t: [], w: [], r: []} : {words: []}); }
function hMerge(id, d) {
  if (!d || !/^[ym]\d{4}/.test(id)) return; const cur = hDoc(id);
  if (id[0] === 'y') { for (const k of ['t', 'w']) { const have = new Set(cur[k]); for (const x of d[k] || []) if (!have.has(x)) { cur[k].push(x); have.add(x); } } (cur.t).forEach(x => H.t.add(x)); (cur.w).forEach(x => H.w.add(x)); const rh = new Set(cur.r || []); cur.r = cur.r || []; for (const x of d.r || []) if (!rh.has(x)) cur.r.push(x); }
  else { const have = new Set(cur.words.map(a => a[0])); for (const a of d.words || []) if (Array.isArray(a) && a.length >= 6 && !have.has(a[0])) { cur.words.push(a); have.add(a[0]); } cur.words.forEach(addAiWord); }
}
try { const r = JSON.parse(localStorage.getItem('ff-hist') || '{}'); Object.entries(r).forEach(([id, d]) => hMerge(id, d)); } catch (e) {}
function hSave() {
  const ym = today().slice(0, 7), keep = {}; const months = [0, 1, 2].map(i => { const [y, m] = ym.split('-').map(Number); const dt = new Date(y, m - 1 - i, 1); return 'm' + dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0'); });
  Object.entries(H.docs).forEach(([id, d]) => { if (id[0] === 'y' || months.includes(id)) keep[id] = d; });
  try { localStorage.setItem('ff-hist', JSON.stringify(keep)); } catch (e) {}
  setTimeout(hPush, 1200);
}
async function hPush() {
  if (!H.coll || H.pushing) return; H.pushing = true;
  try { while (H.dirty.size) { const id = [...H.dirty][0]; H.dirty.delete(id); await H.coll.doc(id).set(JSON.parse(JSON.stringify(H.docs[id]))); } } catch (e) {}
  H.pushing = false;
}
function markTopic(key, title) { if (!key || H.t.has(key)) return; H.t.add(key); const id = 'y' + today().slice(0, 4), d = hDoc(id); d.t.push(key); if (title) { d.r = d.r || []; d.r.push(String(title).slice(0, 120)); if (d.r.length > 400) d.r = d.r.slice(-400); } H.dirty.add(id); hSave(); }
function storeAiWord(a) { const id = 'm' + today().slice(0, 7); hDoc(id).words.push(a); H.dirty.add(id); const y = 'y' + today().slice(0, 4); hDoc(y).w.push(a[0].toLowerCase()); H.w.add(a[0].toLowerCase()); H.dirty.add(y); addAiWord(a); hSave(); }
const recentTitles = () => Object.keys(H.docs).filter(k => k[0] === 'y').sort().reverse().flatMap(k => (H.docs[k].r || []).slice().reverse()).slice(0, 120);
async function hLoadDb(stateRef) {
  try {
    H.coll = stateRef.collection('hist');
    const snap = await Promise.race([H.coll.get(), new Promise((_, r) => setTimeout(() => r('timeout'), 10000))]);
    const remote = new Set();
    snap.docs.forEach(d => { remote.add(d.id); hMerge(d.id, d.data()); });
    Object.keys(H.docs).forEach(id => { if (!remote.has(id)) H.dirty.add(id); else { const loc = H.docs[id]; const rd = snap.docs.find(x => x.id === id).data() || {}; if ((loc.t || loc.words || []).length > ((rd.t || rd.words || []).length)) H.dirty.add(id); } });
    hSave(); hPush();
  } catch (e) { H.coll = null; }
}

/* topic kinds: p1, p2, p3, quick, taboo, viva */
const KEY = (k, it) => k === 'p1' ? 'p1:' + tkey(it.topic) : k === 'p2' || k === 'p3' ? k + ':' + tkey(it.t) : k === 'quick' ? 'q:' + tkey(it.q) : k === 'taboo' ? 't:' + tkey(it.w) : 'v:' + tkey(it.q);
const TITLE = (k, it) => it.topic || it.t || it.q || it.w;
const BUILT = {
  p1: () => FF.part1.map(t => ({topic: t[0], qs: t[1], tier: t[2]})),
  p2: () => FF.part2, p3: () => FF.part2,
  quick: () => FF.quick.map(q => ({q, tier: 1})),
  taboo: () => FF.taboo.map(t => ({w: t[0], banned: t[1], tier: t[2]})),
  viva: () => FF.viva.slice(1).map(q => ({q, tier: 1}))
};
const SCHEMA = {
  p1: '{"topic":"short everyday topic name","qs":["four IELTS Part 1 questions on it"]}',
  p2: '{"t":"Describe ... (an IELTS Part 2 cue-card task)","b":["what/who...","when/where...","why/how...","and explain ..."],"p3":["three abstract IELTS Part 3 discussion questions linked to the card"]}',
  quick: '{"q":"one debatable opinion question about society, answerable in 30 seconds"}',
  taboo: '{"w":"an everyday or business word/short phrase to explain","banned":["the 3 most obvious words people would use to explain it"]}',
  viva: '{"q":"one IBA (Dhaka University) MBA admission viva question"}'
};
SCHEMA.p3 = SCHEMA.p2;
function clean(k, o) {
  if (!o || typeof o !== 'object') return null;
  const S_ = v => String(v || '').trim(), A = (v, n) => Array.isArray(v) ? v.map(S_).filter(Boolean).slice(0, n) : [];
  let it = null;
  if (k === 'p1' && S_(o.topic) && A(o.qs, 4).length >= 3) it = {topic: S_(o.topic), qs: A(o.qs, 4)};
  if ((k === 'p2' || k === 'p3') && S_(o.t) && A(o.b, 4).length >= 3 && A(o.p3, 3).length >= 2) it = {t: S_(o.t), b: A(o.b, 4), p3: A(o.p3, 3)};
  if ((k === 'quick' || k === 'viva') && S_(o.q)) it = {q: S_(o.q)};
  if (k === 'taboo' && S_(o.w) && A(o.banned, 3).length >= 2) it = {w: S_(o.w), banned: A(o.banned, 3)};
  return it && !H.t.has(KEY(k, it)) ? it : null;
}
const THEMES1 = ['family', 'friends', 'food and cooking', 'hobbies and free time', 'home and neighbourhood', 'weather and seasons', 'daily routine', 'music', 'films and TV', 'sport and games', 'festivals and celebrations', 'travel and holidays', 'studies and university', 'transport', 'phones and apps', 'childhood', 'animals and pets', 'clothes', 'parks and nature', 'books and stories', 'photos and memories', 'gifts', 'sleep and rest', 'teachers', 'weekends'];
const THEMES2 = ['education', 'health and lifestyle', 'cities and urban life', 'technology', 'environment and climate', 'work and careers', 'travel and tourism', 'media and news', 'culture and traditions', 'languages', 'friendship', 'communication', 'volunteering and community', 'water and rivers', 'sport and fitness', 'art and creativity', 'housing and homes', 'personal growth', 'happiness and wellbeing', 'disasters and resilience', 'history and heritage', 'science and discovery', 'nature and wildlife', 'money and spending'];
const theme = () => { const L = [THEMES1, THEMES2, THEMES][T() - 1]; return L[dayNum() % L.length]; };
const levelGuide = () => ['', 'Keep topics simple and familiar, like real IELTS Part 1 and easy Part 2 topics: everyday life, people, places, objects and personal experiences. Write the questions in plain words. Do NOT use business, marketing, economics, consumer or finance topics.', 'Use common IELTS topics of medium difficulty (education, health, cities, technology, environment, work). Write questions in clear, plain English. Avoid business and marketing topics unless the theme is about them.', 'Use challenging, abstract IELTS Part 3 angles and IBA viva-level issues, in clear English.'][T()];
const avoidTxt = () => { const r = recentTitles(); return r.length ? '\nNever reuse or closely paraphrase any of these earlier topics:\n- ' + r.join('\n- ') : ''; };
function fresh(kind) {
  const D = S.daily;
  if (D && D.d === today() && D.pack) {
    if (kind === 'quick') { const qs = D.pack.quick || [], n = D.used.quick || 0; if (n < qs.length) { D.used.quick = n + 1; save(); return {q: qs[n]}; } }
    else { const pk = D.pack[kind === 'p3' ? 'p2' : kind]; if (pk && !D.used[kind]) { D.used[kind] = 1; save(); return pk; } }
  }
  const pool = BUILT[kind]().filter(it => (it.tier || 1) <= T());
  const unseen = pool.filter(it => !H.t.has(KEY(kind, it)));
  const it = unseen.length ? pick(unseen) : pick(pool);
  markTopic(KEY(kind, it), TITLE(kind, it));
  return it;
}
let prepping = false;
async function prepDaily() {
  const d = today();
  if (prepping) return;
  if (!S.daily || S.daily.d !== d || S.daily.v !== 2) S.daily = {v: 2, d, theme: theme(), pack: null, used: {}, status: 'pending', words: S.daily && S.daily.d === d ? S.daily.words || 0 : 0};
  const needWords = () => Math.max(0, Math.min(6 - (S.daily.words || 0), 6 - unlockedWords().filter(w => !S.srs[w.w]).length));
  if (S.daily.status === 'ok' && !needWords()) return;
  if (!CAP.sample) { S.daily.status = 'offline'; save(); if (cur.tab === 'today' && !cur.scr) render(); return; }
  prepping = true; const hadPack = S.daily.status === 'ok'; if (!hadPack) { S.daily.status = 'pending'; if (cur.tab === 'today' && !cur.scr) render(); }
  let okPack = hadPack;
  if (!hadPack) try {
    const lvl = ['', 'intermediate to upper-intermediate (B1+/B2)', 'upper-intermediate to advanced (B2+/C1)', 'advanced (C1+)'][T()];
    const r = await ai(`You write daily speaking practice for ${NM()}, a Bangla-speaking university student in Dhaka preparing for IELTS (target band ${S.target}) and the IBA (Dhaka University) MBA viva. Her level is ${lvl}. Today's theme: "${S.daily.theme}". ${levelGuide()} Make every item new and specific. Where natural, include a Bangladesh or Dhaka angle (not in every item).${avoidTxt()}
Return ONLY JSON: {"p1":${SCHEMA.p1},"p2":${SCHEMA.p2},"quick":["three different debatable opinion questions"],"viva":"one IBA MBA viva question on the theme or on business/economy","taboo":${SCHEMA.taboo}}`);
    const p = {};
    const p1 = clean('p1', r.p1); if (p1) { p.p1 = p1; markTopic(KEY('p1', p1), p1.topic); }
    const p2 = clean('p2', r.p2); if (p2) { p.p2 = p2; markTopic(KEY('p2', p2), p2.t); markTopic(KEY('p3', p2)); }
    p.quick = (Array.isArray(r.quick) ? r.quick : []).map(q => clean('quick', {q})).filter(Boolean).map(x => x.q).slice(0, 3); p.quick.forEach(q => markTopic(KEY('quick', {q}), q));
    const v = clean('viva', {q: r.viva}); if (v) { p.viva = v; markTopic(KEY('viva', v), v.q); }
    const tb = clean('taboo', r.taboo); if (tb) { p.taboo = tb; markTopic(KEY('taboo', tb), tb.w); }
    S.daily.pack = p; okPack = !!(p.p1 || p.p2);
  } catch (e) {}
  try {
    const need = needWords();
    if (need > 0) {
      const desc = ['', 'B2+/C1 words common in IELTS band 7-8 essays and speaking', 'C1 academic and business words used in IELTS band 8 and IBA verbal questions', 'C2/GRE-level words used in IBA MBA synonym, antonym and analogy questions, plus precise academic words'][T()];
      const known = W.slice(-350).map(x => x.w).join(', ');
      const r = await ai(`List 15 English words for an advanced learner: ${desc}. Prefer words loosely linked to the theme "${S.daily.theme}", but any useful word is fine. Do NOT include any of these words she already knows: ${known}. Avoid very basic words. For each give a simple-English meaning, an original example sentence (Bangladesh context welcome), 3 synonyms and 1 antonym.
Return ONLY a JSON array: [{"w":"word","p":"noun|verb|adj|adv","m":"meaning","e":"example sentence","s":["syn1","syn2","syn3"],"a":"antonym"}]`);
      let added = 0;
      for (const o of (Array.isArray(r) ? r : r.words || [])) {
        if (added >= need) break;
        const w = String(o && o.w || '').trim(); if (!w || !/^[a-zA-Z][a-zA-Z' -]{1,30}$/.test(w)) continue;
        const k = w.toLowerCase(); if (Wn.has(k) || H.w.has(k) || !o.m || !o.e) continue;
        const syn = Array.isArray(o.s) ? o.s.map(String).slice(0, 3).join(', ') : String(o.s || '');
        storeAiWord([w, String(o.p || ''), String(o.m), String(o.e), syn, String(o.a || '—'), T()]); added++;
      }
      S.daily.words = (S.daily.words || 0) + added;
    }
  } catch (e) {}
  S.daily.status = okPack ? 'ok' : 'offline'; prepping = false; save();
  if (cur.tab === 'today' && !cur.scr) render();
}
async function aiOne(kind) {
  if (!CAP.sample) return toast(NOAI);
  toast('Writing a brand-new topic…');
  try {
    let it = null;
    for (let i = 0; i < 2 && !it; i++) {
      const r = await ai(`Write ONE new ${kind === 'p1' ? 'IELTS Speaking Part 1 topic' : kind === 'p2' || kind === 'p3' ? 'IELTS Speaking Part 2 cue card with Part 3 questions' : kind === 'taboo' ? 'word-explaining (circumlocution) drill item' : kind === 'viva' ? 'IBA MBA viva question' : 'opinion question for 30-60 second spoken answers'} for a Bangla-speaking learner in Dhaka (IELTS target ${S.target}, IBA MBA). ${levelGuide()} Make it new and specific; random seed ${Math.random().toString(36).slice(2, 8)}.${avoidTxt()}
Return ONLY JSON: ${SCHEMA[kind]}`);
      it = clean(kind, r);
    }
    if (!it) return toast('Could not get a new topic. Try again.');
    markTopic(KEY(kind, it), TITLE(kind, it));
    return it;
  } catch (e) { toast(aiErr(e)); }
}

/* ================= actions ================= */
const ACT = {
  tab: a => go(a), tab2: a => open(a),
  mis: k => { if (k === 'words') return ACT.review(); if (k === 'speak') { const D = dsSync(); return D.d === today() ? open('daily') : ACT.ds(String(D.i)); } if (k === 'sound') { SH = null; return open('shadow'); } if (k === 'iba') return ACT.iq(pick(['english', 'math', 'analytical'])); const s = skillToday()[0]; if (s === 'grammar') return ACT.gram(); if (s === 'listening') return ACT.listen(pick(byTier(FF.listening, 'tier')).id); if (s === 'reading') return ACT.read(pick(byTier(FF.passages, 'tier')).id); return ACT.write(String(FF.writing.indexOf(pick(byTier(FF.writing, 'tier'))))); },
  levelup: () => { const t = tierOf(S.level + 1); const old = S.level; S.level = S.level + 1; const items = shuffle([...G.syn().slice(0, 3), ...G.gap().slice(0, 2), ...ibaItems(FF.ibaEng, 3, a => a[4] === t || a[4] === t - 1), ...ibaItems(FF.math, 2)]).slice(0, 10); S.level = old; startQuiz({title: 'Level-up challenge', items, levelUp: true, area: 'level'}); },
  vq: k => startQuiz({title: {meaning: 'Meaning match', syn: 'Synonyms', ant: 'Antonyms', gap: 'Fill the gap', analogy: 'Analogies', idiom: 'Idioms', mixed: 'Mixed boss round'}[k], gen: G[k], mission: 'words', area: 'words', onWrong: it => { if (it.word && S.srs[it.word]) { S.srs[it.word].b = 1; S.srs[it.word].due = today(); } }}),
  iq: k => startQuiz({title: {english: 'English sprint', correction: 'Sentence correction', errors: 'Error spotting', completion: 'Sentence completion', analogy: 'Analogies', math: 'Maths sprint', ds: 'Data sufficiency', analytical: 'Analytical', mock: 'Mock test'}[k], gen: IB[k], mission: 'iba', area: ['math', 'ds'].includes(k) ? 'math' : k === 'analytical' ? 'analytical' : 'english', mins: k === 'mock' ? 30 : 0}),
  qpick: i => { if (Q.picked != null) return; const it = Q.items[Q.i]; Q.picked = +i; const ok = Q.picked === it.a; if (ok) { Q.score++; Q.combo++; Q.best = Math.max(Q.best, Q.combo); const x = 10 + (Q.combo >= 3 ? 5 : 0); Q.xp += x; addXP(x); } else { Q.combo = 0; Q.wrong.push(it); Q.onWrong && Q.onWrong(it); } stat(Q.area || 'other', ok); save(); render(); },
  qnext: () => { Q.i++; Q.picked = null; if (Q.i >= Q.items.length) finishQuiz(); else render(); },
  qthen: () => Q.then && Q.then(),
  qagain: () => startQuiz(Object.assign({}, Q, {items: null, done: false})),
  sayw: t => say(t),
  review: () => { R = buildReview(); open('review'); },
  reveal: () => { R.show = true; render(); },
  rate: v => { const w = R.queue[R.i], t = today(); const st = S.srs[w] || {b: 0, due: t, f: t}; if (R.fresh.has(w) && !S.srs[w]) S.newDay.n++; if (+v) { st.b = Math.min(5, st.b + 1); st.due = addDays(t, INT[st.b]); stat('words', true); } else { st.b = 1; st.due = t; if (!R.re[w]) { R.re[w] = 1; R.queue.push(w); } stat('words', false); } S.srs[w] = st; R.done++; R.i++; R.show = false; addXP(5); if (R.done >= 8 || R.i >= R.queue.length) mission('words'); save(); render(); },
  useword: w => { const ws = unlockedWords(); UW = {w: w || pick(Object.keys(S.srs).length ? ws.filter(x => S.srs[x.w]) : ws).w, text: '', res: ''}; open('useword'); },
  uwnext: () => ACT.useword(''),
  uwmic: () => startDict({partial: t => { const ta = $('#ans'); if (ta) ta.value = (UW.text + ' ' + t).trim(); }, final: t => { UW.text = (UW.text + ' ' + t).trim(); const ta = $('#ans'); if (ta) ta.value = UW.text; }}),
  uwcheck: async () => { UW.text = $('#ans').value.trim(); const w = W.find(x => x.w === UW.w); if (wc(UW.text) < 4) return toast('Say a full sentence first.'); const stem = w.w.slice(0, Math.max(4, w.w.length - 2)); if (!UW.text.toLowerCase().includes(stem.toLowerCase())) { UW.res = `<div class="explain">Your sentence doesn't seem to include “${esc(w.w)}”. Try again.</div>`; return render(); } addXP(15); mission('words');
    if (!CAP.sample) { UW.res = `<div class="explain">Compare with: <i>${esc(w.e)}</i></div>`; return render(); }
    UW.busy = true; render();
    try { const r = await ai(`A Bangla-speaking advanced English learner made a sentence with the word "${w.w}" (${w.p}: ${w.m}). Sentence: "${UW.text.slice(0, 500)}". Judge if the word is used correctly and naturally (collocation, grammar, register). Return ONLY JSON {"ok":true|false,"comment":"1-2 sentences, simple English","better":"a more natural version of HER sentence"}`); UW.res = `<div class="explain"><b>${r.ok ? 'Good use.' : 'Not quite natural.'}</b> ${esc(r.comment)}<br><b>Better:</b> ${esc(r.better)}</div>`; }
    catch (e) { UW.res = `<p class="small mut">${esc(aiErr(e))}</p>`; }
    UW.busy = false; render(); },
  ielts: p => newSpeak(Object.assign(makeIelts(p), {mis: 'speak'})),
  drill: k => newSpeak(Object.assign(makeDrill(k), {mis: 'speak'})),
  caspeak: q => newSpeak({tag: 'Current affairs', title: q, limit: 90, note: 'Opinion → two reasons → a Bangladesh example → a short conclusion.', ask: q, mis: 'speak', gen: () => ({tag: 'Current affairs', title: pick(FF.currentAffairs), limit: 90, ask: '', mis: 'speak'})}),
  spsay: () => say(SP.ask || SP.title),
  spsaymodel: () => say(SP.modelText || ''),
  wktest: () => wkStart(),
  wkdone: () => wkFinish(),
  wkres: i => open('wkres', {i: +i}),
  ds: async i => { i = +i; const D = dsSync(); if (i > D.i) return toast('This task unlocks later'); let x = dsStep(i); if (!x) x = await dsAi(i); if (!x) return; const st = FF.daily[x.si]; if (i < DSL.length) markTopic('d:' + tkey(x.t), x.t); newSpeak({tag: 'Daily speaking · Day ' + (i + 1), title: x.t, lines: x.qs, note: st.d + ' Target: about ' + Math.round(st.limit / 60 * 10) / 10 + ' min and ' + st.min + '+ words. Answer the questions in order, like a short talk.', phrases: st.ph, prep: st.prep, limit: st.limit, soft: true, min: st.min, stage: st.n, ask: x.t + '. ' + x.qs.join(' '), mis: 'speak', ds: i}); },
  dsnext: () => { const D = dsSync(); if (D.d !== today()) return; D.i++; D.d = ''; save(); ACT.ds(String(D.i)); },
  spprep: () => { SP.phase = 'prep'; SP.secs = 0; render(); },
  spgo: () => { SP.phase = 'speaking'; SP.secs = 0; render(); },
  spstop: () => { SP.phase = 'done'; render(); },
  spmic: () => { if (!CAP.dict) { if (SP.phase !== 'speaking') ACT.spgo(); toast('Tap the mic on your phone keyboard to dictate'); const ta = $('#ans'); if (ta) ta.focus(); return; } if (SP.phase !== 'speaking' && !DICT.on) { SP.phase = 'speaking'; SP.secs = 0; } const started = startDict(spTarget); SP.last = 0; if (started) { stopTimers(); ticker = setInterval(spTick, 1000); refreshMic(); const p = $('#phase'); if (p) p.textContent = 'Speaking: keep going'; } },
  spfb: () => speakFeedback(),
  spai: async () => { const k = SP.kind, dk = SP.dk, mis = SP.mis; const it = await aiOne(k); if (!it) return; newSpeak(Object.assign(dk ? makeDrill(dk, it) : makeIelts(k, it), {mis})); },
  fresh: k => { if (k === 'p1' || k === 'p2' || k === 'p3') return ACT.ielts(k); if (k === 'viva') return open('viva'); if (k === 'taboo') return ACT.drill('taboo'); return ACT.drill('quick'); },
  prepnow: () => { if (S.daily) S.daily.status = 'pending'; prepDaily(); },
  spmodel: () => { SP.fb = `<div class="explain"><b>Model:</b> ${esc(SP.model)}</div>` + SP.fb; render(); },
  spnew: () => newSpeak(Object.assign(SP.gen ? SP.gen() : {}, {mis: SP.mis, gen: SP.gen})),
  shplay: r => say(SH.pool[SH.i % SH.pool.length][0], +r),
  shmic: () => startDict({partial: t => { const ta = $('#ans'); if (ta) ta.value = t; }, final: t => { SH.text = t; const ta = $('#ans'); if (ta) ta.value = t; }}),
  shcheck: () => { SH.text = $('#ans').value; if (!SH.text.trim()) return toast('Say or type the line first.'); SH.score = matchPct(SH.pool[SH.i % SH.pool.length][0], SH.text); addXP(SH.score >= 60 ? 10 : 3); if (SH.score >= 60) { SH.good++; if (SH.good >= 3) mission('sound'); } render(); },
  shnext: () => { SH.i++; SH.text = ''; SH.score = null; render(); },
  pairs: () => { PR = {i: 0, score: 0, rounds: shuffle(FF.pairs).slice(0, 10).map(p => ({p, ans: Math.random() < .5 ? 0 : 1, picked: null, said: ''}))}; open('pairs'); setTimeout(() => say(PR.rounds[0].p[PR.rounds[0].ans]), 300); },
  prplay: () => { const r = PR.rounds[PR.i]; say(r.p[r.ans], .9); },
  prpick: i => { const r = PR.rounds[PR.i]; if (r.picked != null) return; r.picked = +i; if (r.picked === r.ans) { PR.score++; addXP(5); } render(); },
  prmic: () => { const r = PR.rounds[PR.i]; startDict({partial: t => { r.said = t; }, final: t => { r.said = t; const el = $('#prsaid'); if (el) el.innerHTML = 'Heard as: <b>' + esc(t) + '</b> ' + (norm(t).includes(r.p[r.ans]) ? '✓' : '✗ try again'); }}); },
  prnext: () => { PR.i++; if (PR.i >= PR.rounds.length) { mission('sound'); render(); return; } render(); const r = PR.rounds[PR.i]; setTimeout(() => say(r.p[r.ans], .9), 200); },
  stress: () => { ST = {i: 0, score: 0, picked: null, items: shuffle(byTier(FF.stress, 2)).slice(0, 10)}; open('stress'); },
  stpick: i => { if (ST.picked != null) return; ST.picked = +i; const r = ST.items[ST.i]; if (+i === r[1]) { ST.score++; addXP(5); } say(r[0].split('·').join('')); render(); },
  stnext: () => { ST.i++; ST.picked = null; if (ST.i >= ST.items.length) mission('sound'); render(); },
  viva: () => open('viva'),
  vmic: () => startDict({partial: t => { const ta = $('#ans'); if (ta) ta.value = (V.text + ' ' + t).trim(); }, final: t => { V.text = (V.text + ' ' + t).trim(); const ta = $('#ans'); if (ta) ta.value = V.text; }}),
  vsend: () => { V.text = $('#ans').value; vivaSend(); },
  vsay: () => { const d = [...V.msgs].reverse().find(m => m.r === 'dean'); if (d) say(d.t); },
  vskip: () => { V.msgs.push({r: 'dean', t: nextVivaQ()}); render(); },
  vca: () => { V.msgs.push({r: 'dean', t: pick(FF.currentAffairs).replace(/\s*\(Check.*\)$/, '')}); render(); },
  vreset: () => { V = null; render(); },
  aigen: k => { AG = {kind: k, busy: false}; open('aigen'); },
  aigo: k => { if (!AG.busy) aiGen(k); },
  gram: () => startQuiz({title: 'Grammar fixes', gen: grammarItems, mission: 'skill', area: 'grammar'}),
  read: id => { const p = FF.passages.find(x => x.id === id); if (p.tier > T()) return toast('Unlocks at a higher level'); startQuiz({title: p.title, items: p.q.map(q => ({q: q[0], o: q[1], a: q[2], x: q[3], ctx: p.text, keep: q[1][0] === 'True'})), mission: cur.tab === 'iba' ? 'iba' : 'skill', area: 'reading'}); },
  listen: id => { const l = FF.listening.find(x => x.id === id); if (l.tier > T()) return toast('Unlocks at a higher level'); LS = l; startQuiz({title: l.title, head: '<div class="btns" style="margin:0 0 6px"><button class="btn" data-act="lsplay" data-arg="all">Play track</button><button class="btn alt" data-act="lsplay" data-arg="slow">Play slowly</button><button class="btn ghost" data-act="lsstop">Stop</button></div><p class="small mut">Listen first. Try not to replay more than twice: in the real test you hear it once.</p>', items: l.q.map(q => ({q: q[0], o: q[1], a: q[2], x: 'Check the transcript after the questions.'})), mission: 'skill', area: 'listening', then: () => open('dictation')}); },
  lsplay: k => say(k.startsWith('dict') ? LS.dict : LS.text, k === 'slow' || k === 'dictslow' ? .8 : 1),
  lsstop: () => stopSay(),
  dctcheck: () => { const v = $('#dct').value; const p = matchPct(LS.dict, v); const exact = norm(v).join(' ') === norm(LS.dict).join(' '); $('#dres').innerHTML = `<div class="explain">${exact ? '<b>Perfect.</b>' : `<b>${p}% of words correct.</b> Correct sentence: ${esc(LS.dict)}`}</div>`; addXP(exact ? 15 : 5); },
  write: i => { if (FF.writing[+i].tier > T()) return toast('Unlocks at a higher level'); WR = {i: +i, text: '', fb: '', busy: false}; open('write'); },
  wfb: () => writeFb(),
  gsave: () => { const k = ($('#gkey').value || '').trim(); try { if (k) localStorage.setItem('ff-gkey', k); else localStorage.removeItem('ff-gkey'); localStorage.removeItem('ff-gmodel'); } catch (e) {} toast(k ? 'Key saved. Restarting…' : 'Key removed'); setTimeout(() => location.reload(), 700); },
  reset: () => { if (!cur.data.confirm) { cur.data.confirm = true; render(); return; } S = DEF(); save(); pushDb(); toast('Progress reset'); go('today'); }
};
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act],[data-tab]'); if (!t) return;
  if (t.dataset.tab) return go(t.dataset.tab);
  const f = ACT[t.dataset.act]; if (f) f(t.dataset.arg);
});
const h0 = (location.hash || '').slice(1); if (TABS.includes(h0)) cur.tab = h0;
render();
initCaps();
}
