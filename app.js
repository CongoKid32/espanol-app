{
const ALL = { es: window.COURSE, sv: window.COURSE_SV };
const LKEY = "langapp-course";
let cur = "es";
try { cur = localStorage.getItem(LKEY) || (JSON.parse(localStorage.getItem(ALL.es.T.key) || "{}").lang === "sv" ? "sv" : "es"); } catch (e) {}
if (window.claude?.hot?.data?.cur) cur = window.claude.hot.data.cur;
if (!ALL[cur]) cur = "es";
let C = ALL[cur], T = C.T, PH = C.PHOTOS || {};
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const day = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const dayNum = s => { const [y, m, d] = s.split("-").map(Number); return Math.round(new Date(y, m - 1, d).getTime() / 864e5); };
const unitOf = id => C.UNITS.find(u => u.id === id);
const SKILLS = [
  { id: "vocab", name: "Vocabulary", sub: "Flashcards, recall, match", col: "#b0102b" },
  { id: "grammar", name: "Grammar", sub: "Verbs inside sentences", col: "#1f4fa3" },
  { id: "listening", name: "Listening", sub: "Hear, type, speak back", col: "#2e9e4f" },
  { id: "reading", name: "Reading", sub: "Stories and real texts", col: "#f2a81d" },
  { id: "writing", name: "Writing", sub: "Marked by Claude", col: "#7a3fb0" },
  { id: "real", name: "Real life", sub: "", col: "#d8232a" }
];
const skillNames = () => SKILLS.forEach(s => { s.es = T.skills[s.id]; if (s.id === "real") s.sub = T.realSub; });
skillNames();
const ICON = {
  vocab: '<svg viewBox="0 0 32 32"><rect x="4" y="7" width="18" height="22" rx="3" fill="currentColor" opacity=".35"/><rect x="9" y="3" width="19" height="22" rx="3" fill="currentColor"/><path d="M14 11h9M14 15h9M14 19h5" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
  grammar: '<svg viewBox="0 0 32 32"><rect x="3" y="5" width="8" height="22" rx="2" fill="currentColor" opacity=".4"/><rect x="12" y="5" width="8" height="22" rx="2" fill="currentColor"/><rect x="21" y="5" width="8" height="22" rx="2" fill="currentColor" opacity=".4"/><path d="M16 10v12" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>',
  listening: '<svg viewBox="0 0 32 32"><path d="M6 18a10 10 0 0 1 20 0v6a3 3 0 0 1-3 3h-2V18h5M6 18v6a3 3 0 0 0 3 3h2V18H6" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>',
  reading: '<svg viewBox="0 0 32 32"><path d="M16 8C12 5 7 5 3 6v19c4-1 9-1 13 2 4-3 9-3 13-2V6c-4-1-9-1-13 2z" fill="currentColor" opacity=".35"/><path d="M16 8v19" stroke="currentColor" stroke-width="3"/></svg>',
  writing: '<svg viewBox="0 0 32 32"><path d="M6 26l2-7L21 6l5 5-13 13z" fill="currentColor"/><path d="M5 29h22" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".4"/></svg>',
  real: '<svg viewBox="0 0 32 32"><path d="M4 7h16v11H11l-5 4v-4H4z" fill="currentColor"/><path d="M12 21h9l5 4v-4h2V11h-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" opacity=".5"/></svg>',
  speaker: '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  turtle: '<svg viewBox="0 0 24 24"><ellipse cx="11" cy="13" rx="7" ry="5" fill="currentColor"/><circle cx="19.5" cy="12" r="2.4" fill="currentColor"/><path d="M6 17l-1 3M15 17l1 3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  flame: '<svg viewBox="0 0 24 24"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="#f28c1d"/><path d="M12 13c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" fill="#ffc400"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 2l3 7 7 .6-5.4 4.7 1.7 7.2L12 17.8 5.7 21.5l1.7-7.2L2 9.6 9 9z" fill="#ffc400"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="12" rx="3" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="12" cy="16" r="2" fill="var(--bg)"/></svg>',
  unlock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="12" rx="3" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 7.6-1.7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="12" cy="16" r="2" fill="var(--bg)"/></svg>',
  lang: '<svg viewBox="0 0 26 26"><circle cx="13" cy="13" r="10" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M3 13h20M13 3c-3.5 3.5-3.5 16.5 0 20M13 3c3.5 3.5 3.5 16.5 0 20" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  home: '<svg viewBox="0 0 26 26"><path d="M13 3 24 13 13 23 2 13Z" fill="currentColor" opacity=".25"/><rect x="5" y="10.5" width="16" height="5" rx="1" fill="currentColor"/></svg>',
  practise: '<svg viewBox="0 0 26 26"><rect x="3" y="3" width="9" height="9" rx="2.5" fill="currentColor"/><rect x="14" y="3" width="9" height="9" rx="2.5" fill="currentColor" opacity=".45"/><rect x="3" y="14" width="9" height="9" rx="2.5" fill="currentColor" opacity=".45"/><rect x="14" y="14" width="9" height="9" rx="2.5" fill="currentColor"/></svg>',
  progress: '<svg viewBox="0 0 26 26"><rect x="3" y="14" width="5" height="9" rx="1.5" fill="currentColor" opacity=".45"/><rect x="10.5" y="8" width="5" height="15" rx="1.5" fill="currentColor" opacity=".7"/><rect x="18" y="3" width="5" height="20" rx="1.5" fill="currentColor"/></svg>',
  levels: '<svg viewBox="0 0 26 26"><path d="M13 2c-4.4 0-8 3.4-8 7.7C5 15.5 13 24 13 24s8-8.5 8-14.3C21 5.4 17.4 2 13 2z" fill="currentColor"/><circle cx="13" cy="10" r="3" fill="var(--bg)"/></svg>'
};

/* ---------- capabilities ---------- */
const caps = {};
const cap = n => caps[n] ??= (window.claude?.use ? window.claude.use(n).catch(() => null) : Promise.resolve(null));

/* ---------- state ---------- */
const fresh = () => ({ v: 1, xp: 0, streak: { n: 0, last: "" }, daily: { d: "", xp: 0 }, goal: 50, srs: {}, done: {}, tests: {}, rate: 1, updated: 0 });
let S = fresh();
function loadState() { S = fresh(); try { const raw = localStorage.getItem(T.key); if (raw) S = Object.assign(fresh(), JSON.parse(raw)); } catch (e) {} }
loadState();
if (window.claude?.hot?.data?.S && window.claude.hot.data.cur === cur) S = Object.assign(fresh(), window.claude.hot.data.S);
window.claude?.hot?.snapshot?.(() => ({ S, cur }));
let dbDoc = null, saveT = null, saving = false, cloud = "local", dbH = null;
function save() {
  S.updated = Date.now();
  try { localStorage.setItem(T.key, JSON.stringify(S)); } catch (e) {}
  clearTimeout(saveT); saveT = setTimeout(pushCloud, 1500);
}
async function pushCloud() {
  if (!dbDoc || saving) return;
  saving = true;
  try { await dbDoc.set({ state: JSON.stringify(S) }); cloud = "synced"; } catch (e) { cloud = "local"; }
  saving = false;
}
/* Each language keeps its own progress: on this device and, inside Claude, in your account */
async function connectCloud() {
  dbDoc = null; cloud = "local";
  const want = cur;
  try {
    if (!dbH) { const db = await cap("db"), user = await cap("user"); if (!db || !user) return; const id = await user.id(); if (!id) return; dbH = { db, id }; }
    const doc = dbH.db.collection("data/users/" + dbH.id).doc(T.doc);
    const snap = await doc.get();
    if (want !== cur) return;
    dbDoc = doc;
    if (snap.exists) {
      const remote = JSON.parse(snap.data().state || "{}");
      if ((remote.updated || 0) > (S.updated || 0)) { S = Object.assign(fresh(), remote); try { localStorage.setItem(T.key, JSON.stringify(S)); } catch (e) {} render(); }
    }
    cloud = "synced"; if (S.updated) pushCloud();
  } catch (e) { dbDoc = null; }
}
connectCloud();
function switchCourse(id) {
  if (!ALL[id] || id === cur) return;
  if (saveT) { clearTimeout(saveT); saveT = null; pushCloud(); }
  cur = id; C = ALL[id]; T = C.T; PH = C.PHOTOS || {};
  try { localStorage.setItem(LKEY, id); } catch (e) {}
  skillNames(); loadState(); findVoice(); loadPack(id); connectCloud();
}

/* ---------- spaced repetition (Leitner boxes with expanding intervals, like Babbel's 1-4-7-14-60 days) ---------- */
const IV = [0, 1, 3, 7, 14, 30, 60];
const srs = id => S.srs[id];
function grade(id, q) { /* q: 0 again, 1 hard, 2 good, 3 easy */
  const it = S.srs[id] || { b: 0, due: day(), r: 0, w: 0 };
  if (q === 0) { it.b = Math.max(0, it.b - 2); it.w++; }
  else { it.b = Math.min(IV.length - 1, it.b + (q === 1 ? 0 : q === 2 ? 1 : 2)); it.r++; }
  const d = new Date(); d.setDate(d.getDate() + (q === 0 ? 0 : Math.max(1, IV[it.b])));
  it.due = day(d); S.srs[id] = it;
}
const isDue = id => { const it = S.srs[id]; return it && dayNum(it.due) <= dayNum(day()); };
const known = id => (S.srs[id]?.b || 0) >= 2;
function dueItems() { return Object.keys(S.srs).filter(isDue); }

function addXP(n) {
  const t = day();
  if (S.daily.d !== t) S.daily = { d: t, xp: 0 };
  S.daily.xp += n; S.xp += n;
  if (S.streak.last !== t) {
    S.streak.n = S.streak.last && dayNum(t) - dayNum(S.streak.last) === 1 ? S.streak.n + 1 : 1;
    S.streak.last = t;
  }
  save(); top();
}

/* ---------- text comparison ---------- */
const strip = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "");
const norm = s => String(s).toLowerCase().replace(/[¿?¡!.,;:«»"“”()…–]/g, " ").replace(/\s+/g, " ").trim();
function lev(a, b) { const m = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = m[0]; m[0] = i; for (let j = 1; j <= b.length; j++) { const t = m[j]; m[j] = Math.min(m[j] + 1, m[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return m[b.length]; }
function check(input, answers) {
  const x = norm(input); if (!x) return { ok: false, close: false };
  for (const a of answers) { if (x === norm(a)) return { ok: true }; }
  for (const a of answers) { if (strip(x) === strip(norm(a))) return { ok: true, accent: a }; }
  for (const a of answers) { const na = strip(norm(a)); if (na.length > 4 && lev(strip(x), na) <= Math.max(1, Math.floor(na.length / 12))) return { ok: false, close: a }; }
  return { ok: false };
}

/* ---------- speech ----------
   Recorded clips play through one shared <audio> element, started straight from the tap (iPhone needs that).
   Text that has no clip (Claude's replies) uses the Claude voice, else the phone's own voice for the language. */
const AUDS = { es: window.AUDIO || {}, sv: window.AUDIO_SV || {} };
const player = new Audio(); player.preload = "auto";
let ttsCap = null; cap("tts").then(t => ttsCap = t);
let voiceEs = null, seq = [], seqSlow = false;
function findVoice() { try { const vs = speechSynthesis.getVoices(), V = T.voice; voiceEs = vs.find(v => v.lang === V || v.lang === V.replace("-", "_")) || vs.find(v => v.lang?.startsWith(V.slice(0, 2))) || null; } catch (e) {} }
try { findVoice(); speechSynthesis.onvoiceschanged = findVoice; } catch (e) {}
/* A language can keep its clips in one pack file (Swedish does): it loads once, then each clip plays from memory */
const PACKS = {};
function loadPack(lang) {
  const P = { sv: window.AUDIO_SV_PACK }[lang]; if (!P || PACKS[lang]) return;
  const pk = PACKS[lang] = { idx: P.idx, buf: null, urls: {} };
  fetch(P.file).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).then(b => { pk.buf = b; }).catch(() => { delete PACKS[lang]; });
}
function clipUrl(id) {
  const pk = PACKS[cur];
  if (!pk || !pk.idx[id]) return (cur === "sv" ? null : "audio/" + id + ".mp3");
  if (!pk.buf) return null;
  if (!pk.urls[id]) { const [o, n] = pk.idx[id]; pk.urls[id] = URL.createObjectURL(new Blob([pk.buf.slice(o, o + n)], { type: "audio/mpeg" })); }
  return pk.urls[id];
}
loadPack(cur);
const clip = t => { const A = AUDS[cur] || {}; t = String(t).trim(); return A[t] || A[t.charAt(0).toLowerCase() + t.slice(1)] || A[t.charAt(0).toUpperCase() + t.slice(1)]; };
function synth(text, rate) {
  if (ttsCap) { ttsCap.speak(text, { language: T.voice, rate: Math.max(0.7, Math.min(1.5, rate)) }).catch(() => phoneVoice(text, rate)); return; }
  phoneVoice(text, rate);
}
function phoneVoice(text, rate) {
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = T.voice; if (voiceEs) u.voice = voiceEs; u.rate = rate * 0.95; speechSynthesis.speak(u); }
  catch (e) { toast(`No ${T.lang} voice is available on this device.`); }
}
function playNext() {
  const t = seq.shift(); if (t == null) return;
  const id = clip(t), url = id && clipUrl(id), rate = (seqSlow ? 0.75 : 1) * (S.rate || 1);
  if (!url) { if (id && cur === "sv") loadPack(cur); synth(t, rate); return; }
  player.src = url; player.playbackRate = rate; player.defaultPlaybackRate = rate;
  try { player.preservesPitch = true; } catch (e) {}
  const p = player.play(); if (p && p.catch) p.catch(() => { seq = []; synth(t, rate); });
}
player.onended = () => playNext();
function say(text, slow) { try { speechSynthesis.cancel(); } catch (e) {} seq = String(text).split("\n").filter(Boolean); seqSlow = !!slow; playNext(); }
function sayLines(lines) { say(lines.map(l => l[1]).join("\n")); }
const sayBtns = (text, sm) => `<button class="say${sm ? " sm" : ""}" data-say="${esc(text)}" aria-label="Play audio">${ICON.speaker}</button>` + (sm ? "" : ` <button class="say slow" data-say="${esc(text)}" data-slow="1" aria-label="Play slowly">${ICON.turtle}</button>`);
document.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) { e.preventDefault(); say(b.dataset.say, !!b.dataset.slow); } });

/* ---------- photos and city theme pieces ---------- */
const photo = (k, cls, alt) => PH[k] ? `<div class="photo ${cls || ""}"><img src="${PH[k].src}" alt="${esc(alt || PH[k].t)}" loading="lazy" onerror="this.parentNode.style.display='none'"><span class="cap">${esc(PH[k].t)}</span></div>` : "";
const plaque = (t, sub) => `<span class="plaque">${sub ? `<small>${esc(sub)}</small>` : ""}${esc(t)}</span>`;
function wordTiles(words, id) {
  const g = w => (T.gender.find(([re]) => re.test(w.es)) || [0, T.other[0]])[1];
  return `<div class="wwrap azul" id="${id}"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px"><span class="plaque" style="font-size:20px">${esc(T.words)}</span><span style="flex:1"></span>
   <button class="btn ghost" style="min-height:40px;padding:6px 12px;font-size:14px" data-quiz="${id}">Hide English</button></div>
   <div class="legend" style="background:#fdfcf8;border-radius:8px;padding:6px 10px">${[...T.gender, [0, ...T.other]].map(([, c, l]) => `<span style="--g:${c}">${esc(l)}</span>`).join("")}</div>
   <div class="wgrid">${words.map(w => `<button class="wt" style="--g:${g(w)}" data-wt="${esc(w.es)}">${known(w.id) ? '<span class="k">⭐</span>' : ""}<span class="e" aria-hidden="true">${(C.EMO || {})[w.es] || "🔤"}</span><b>${esc(w.es)}</b><i>${esc(w.en)}</i></button>`).join("")}</div>
   <p class="note" style="background:#fdfcf8;border-radius:8px;padding:6px 10px;margin:10px 0 0;color:#3b3533">Tap a tile to hear it. With English hidden, say the meaning, then tap to check. ⭐ = you know it.</p></div>`;
}
document.addEventListener("click", e => {
  const t = e.target.closest("[data-wt]"); if (t) { say(t.dataset.wt); t.classList.toggle("on"); return; }
  const q = e.target.closest("[data-quiz]"); if (q) { const g = document.querySelector("#" + q.dataset.quiz + " .wgrid"); g.classList.toggle("quiz"); g.querySelectorAll(".wt.on").forEach(x => x.classList.remove("on")); q.textContent = g.classList.contains("quiz") ? "Show English" : "Hide English"; }
});

/* ---------- Claude ---------- */
async function askClaude(prompt, tier = "default") {
  const s = await cap("sample"); if (!s) throw { code: "none" };
  const r = await s(prompt, { modelTier: tier });
  const m = r.text.match(/\{[\s\S]*\}/); if (!m) throw { code: "parse" };
  return JSON.parse(m[0]);
}

/* ---------- shell ---------- */
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 2600); }
function top() {
  $("#streak").innerHTML = ICON.flame + "<span></span>"; $("#streak span").textContent = S.streak.n;
  $("#xp").innerHTML = ICON.star + "<span></span>"; $("#xp span").textContent = S.xp;
}
const TABS = [["home", "Metro"], ["practise", "Practise"], ["progress", "Progress"], ["levels", "Levels"], ["lang", "Language"]];
const LANGS = [
  { id: "es", name: "Español", en: "Spanish", flag: "🇪🇸", where: "Around Spain: Madrid to the Canaries", ready: true },
  { id: "sv", name: "Svenska", en: "Swedish", flag: "🇸🇪", where: "Across Sweden: Stockholm to Lapland", ready: true }
];
const LOGO = {
  es: '<svg class="rombo" viewBox="0 0 30 22" aria-hidden="true"><path d="M15 1 29 11 15 21 1 11Z" fill="#b0102b"/><rect x="5" y="8.5" width="20" height="5" fill="#1f4fa3"/></svg>',
  sv: '<svg class="rombo" viewBox="0 0 30 22" aria-hidden="true"><rect x="1" y="2" width="28" height="18" rx="3" fill="#006aa7"/><rect x="9" y="2" width="5" height="18" fill="#fecc00"/><rect x="1" y="8.5" width="28" height="5" fill="#fecc00"/></svg>'
};
/* The icon used when you tap Add to Home Screen, and the bar colour, follow the current language */
const ICONSET = { es: ["icon-180.png", "manifest.webmanifest", "#b0102b"], sv: ["icon-180-sv.png", "manifest-sv.webmanifest", "#006aa7"] };
function setIcons(id) {
  const [icon, man, col] = ICONSET[id] || ICONSET.es;
  document.querySelector('link[rel="apple-touch-icon"]')?.setAttribute("href", icon);
  document.querySelector('link[rel="manifest"]')?.setAttribute("href", man);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", col);
}
function route() { const h = location.hash.slice(1); return TABS.some(t => t[0] === h) ? h : "home"; }
function render() {
  top();
  const r = route();
  const L = LANGS.find(x => x.id === cur) || LANGS[0];
  document.documentElement.dataset.course = L.id; document.documentElement.lang = L.id; setIcons(L.id);
  $(".logo").innerHTML = LOGO[L.id] + `<span class="lt">Rufus Languages<small>${esc(T.logo)}</small></span>`;
  $("#tabs").innerHTML = TABS.map(([id, l]) => `<a class="tab" href="#${id}" ${r === id ? 'aria-current="page"' : ""}>${id === "lang" ? `<span class="fl">${L.flag}</span>` : ICON[id]}${id === "home" ? T.homeTab || l : l}</a>`).join("");
  $("#view").innerHTML = ({ home: viewHome, practise: viewPractise, progress: viewProgress, levels: viewLevels, lang: viewLang })[r]();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", render);

/* ---------- unit progress ---------- */
const ACTS = ["vocab", "grammar", "listening", "reading", "real", "writing"];
const unitDone = u => ACTS.filter(a => S.done[u + ":" + a]).length;
const passed = sk => !!S.tests[sk]?.passed;
const allPassed = () => SKILLS.every(s => passed(s.id));

function skyline() {
  return `<svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <circle cx="320" cy="58" r="30" fill="#fff" opacity=".55"/>
  <g fill="var(--bld)" opacity=".55"><rect x="0" y="110" width="60" height="80"/><rect x="58" y="96" width="38" height="94"/><rect x="250" y="102" width="44" height="88"/><rect x="340" y="92" width="60" height="98"/></g>
  <g fill="var(--bld2)">
   <rect x="96" y="92" width="58" height="98"/><path d="M96 92a29 29 0 0 1 58 0z"/><rect x="122" y="48" width="6" height="18"/><path d="M118 52l7-10 7 10 6-3-13 6-13-6z" fill="var(--yel)"/>
   <path d="M98 116h54M98 136h54" stroke="var(--bld)" stroke-width="3"/>
  </g>
  <g transform="translate(176 118)">
   <rect width="120" height="72" fill="var(--bld2)"/><rect x="-6" y="-8" width="132" height="10" fill="var(--bld)"/>
   <g fill="var(--sky)"><path d="M10 72V38a9 9 0 0 1 18 0v34z"/><path d="M38 72V30a12 12 0 0 1 24 0v42z" transform="translate(10 0)"/><path d="M92 72V38a9 9 0 0 1 18 0v34z"/></g>
   <path d="M44 -8l16-14 16 14z" fill="var(--bld2)"/>
  </g>
  <g transform="translate(268 40)">
   <rect x="0" y="34" width="4" height="60" fill="var(--bld2)"/><rect x="88" y="34" width="4" height="60" fill="var(--bld2)"/>
   <rect x="-4" y="0" width="100" height="36" rx="4" fill="#d8232a"/>
   <text x="46" y="26" text-anchor="middle" font-family="Archivo,sans-serif" font-stretch="75%" font-weight="900" font-size="22" fill="#fff">TÍO PEPE</text>
  </g>
  <rect x="0" y="182" width="400" height="8" fill="var(--red)"/>
  </svg>`;
}

function viewHome() {
  const g = Math.min(1, (S.daily.d === day() ? S.daily.xp : 0) / S.goal), R = 22, L = 2 * Math.PI * R;
  const due = dueItems().length;
  const st = C.UNITS.map(u => {
    const d = unitDone(u.id);
    return `<button class="stn ${d === 6 ? "done" : ""}" style="--c:${u.line}" data-unit="${u.id}">
      <span class="dot">${d === 6 ? "✓" : u.n}</span>
      <span><b>${esc(u.name)}</b><small>${esc(u.en)} · ${esc(u.focus)}</small><span class="bar"><i style="width:${d / 6 * 100}%"></i></span></span>
      ${PH[u.id] ? `<span class="thumb"><img src="${PH[u.id].src}" alt="${esc(PH[u.id].t)}" loading="lazy"></span>` : `<span class="go" aria-hidden="true">›</span>`}</button>`;
  }).join("");
  const tested = SKILLS.filter(s => passed(s.id)).length;
  return `${PH.hero ? `<div class="photo heroP"><img src="${PH.hero.src}" alt="${esc(T.heroAlt)}"><span class="cap">${esc(PH.hero.t)}</span>${plaque(T.plaque[0], T.plaque[1])}</div>` : `<div class="sky">${skyline()}</div>`}
  <div class="flag" role="img" aria-label="${esc(T.flagLabel)}"></div>
  <div class="hero"><h1>${esc(T.welcome)}</h1><p class="sub">${esc(T.welcomeSub)}</p></div>
  <div class="ring"><svg viewBox="0 0 58 58"><circle cx="29" cy="29" r="${R}" fill="none" stroke="var(--card2)" stroke-width="8"/><circle cx="29" cy="29" r="${R}" fill="none" stroke="var(--red2)" stroke-width="8" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - g)}" transform="rotate(-90 29 29)"/></svg>
   <div style="flex:1"><b>${S.daily.d === day() ? S.daily.xp : 0} / ${S.goal} XP today</b><small>${due ? due + " words and verb forms due for review" : "Nothing due for review. Learn something new!"}</small></div>
   ${due ? `<button class="btn blue" data-act="review">Review</button>` : ""}</div>
  <section class="sec"><h2>${esc(T.line)}</h2><div class="line" style="--c1:${C.UNITS[0].line};--c4:${C.UNITS[3].line}">${st}</div></section>
  <section class="sec"><div class="unlock ${cur === "sv" ? "hamn" : "trenc"}"><div class="uin">
   <h2 style="display:flex;align-items:center;gap:10px"><span class="lk">${allPassed() ? ICON.unlock : ICON.lock}</span>Unlock ${esc(T.next)}</h2>
   <p>Pass the final test in all six skills to unlock Level 2. You need 70% overall and at least half marks on the answers you type or say.</p>
   <div class="row" style="background:none;padding:0"><div style="flex:1"><b>${tested} of 6 skill tests passed</b><div class="bar" style="--c:var(--yel)"><i style="width:${tested / 6 * 100}%"></i></div></div><a class="btn ghost" href="#practise">Tests</a></div>
   ${T.preview ? `<button class="btn wide" data-act="bcn" style="margin-top:14px;background:#1d6fb8;box-shadow:0 4px 0 #0d3f6e">${ICON.unlock.replace("<svg", '<svg width="22" height="22" style="color:#fff"')} Sneak preview: open Barcelona</button>
   <p class="note" style="margin:8px 0 0">One-time preview for you. Level 2 stays locked for real progress until the tests are passed.</p>` : ""}</div></div>
  </section>`;
}

function viewPractise() {
  return `<section class="sec"><h1 style="margin-top:8px">Practise</h1><p class="sub note">Every skill has free practice and a final test for Level 1.</p>
  <div class="grid">${SKILLS.map(s => `<button class="skill" data-skill="${s.id}" style="color:${s.col}">${PH[s.id] ? `<span class="sp"><img src="${PH[s.id].src}" alt="${esc(PH[s.id].t)}" loading="lazy"></span>` : ""}<span class="ic">${ICON[s.id]}</span><span class="st"><b style="color:var(--ink)">${s.name}</b><small>${s.es} · ${s.sub}</small></span>${passed(s.id) ? '<span class="badge pass">Passed</span>' : S.tests[s.id] ? `<span class="badge">Best ${S.tests[s.id].best}%</span>` : ""}</button>`).join("")}</div>
  <h2 style="margin:22px 0 10px">Grammar tips</h2>
  <div class="list">${C.TIPS.map((t, i) => `<button class="row" data-tip="${i}"><div><b>${esc(t.title)}</b><small>${esc(unitOf(t.unit).name)}</small></div><span class="go">›</span></button>`).join("")}</div></section>`;
}

function viewProgress() {
  const words = C.WORDS.length, kn = C.WORDS.filter(w => known(w.id)).length, seen = C.WORDS.filter(w => srs(w.id)).length;
  const vs = Object.keys(C.VERBS);
  const heat = vs.map(v => `<span>${v}</span>` + C.VERBS[v].f.map((f, p) => { if (f === "—") return `<i style="background:none"></i>`; const it = srs("c:" + v + ":" + p); const b = it ? it.b : -1; return `<i title="${esc(f)}" style="background:${b < 0 ? "var(--card2)" : `color-mix(in srgb,var(--blue) ${25 + b * 12}%,var(--bg))`}"></i>`; }).join("")).join("");
  return `<section class="sec"><h1 style="margin-top:8px">Your progress</h1>
  <div class="stats" style="margin-top:14px"><div class="stat"><b>${S.xp}</b><small>total XP</small></div><div class="stat"><b>${S.streak.n}</b><small>day streak</small></div><div class="stat"><b>${kn}</b><small>of ${words} words known</small></div></div>
  <h2 style="margin:22px 0 6px">Verb forms</h2><p class="note">Each square is one verb form. Darker means it is sticking. Practise grammar to fill the grid.</p>
  <div class="heat" style="grid-template-columns:5.5em repeat(${C.PERSONS.length},minmax(0,1fr))"><span></span>${T.heat.map(p => `<em>${esc(p)}</em>`).join("")}${heat}</div>
  <h2 style="margin:22px 0 6px">Words</h2>
  <div class="bar" style="height:14px;--c:var(--ok)"><i style="width:${kn / words * 100}%"></i></div><p class="note">${seen} seen, ${kn} known (reviewed correctly over several days).</p>
  <h2 style="margin:22px 0 10px">Skill tests</h2>
  <div class="list">${SKILLS.map(s => { const t = S.tests[s.id]; return `<div class="row"><div><b>${s.name}</b><small>${t ? `Best ${t.best}% · ${t.tries} ${t.tries === 1 ? "try" : "tries"}` : "Not taken yet"}</small></div><span class="go" style="color:${t?.passed ? "var(--ok)" : "var(--mute)"}">${t?.passed ? "Passed" : "Not yet"}</span></div>`; }).join("")}</div>
  <h2 style="margin:22px 0 10px">Settings</h2>
  <label for="goal"><b>Daily goal</b></label>
  <div class="seg" id="goal">${[30, 50, 100].map(g => `<button data-goal="${g}" aria-pressed="${S.goal === g}">${g} XP</button>`).join("")}</div>
  <label for="rate"><b>Speech speed</b></label>
  <div class="seg" id="rate">${[[0.8, "Slower"], [1, "Normal"], [1.15, "Faster"]].map(([r, l]) => `<button data-rate="${r}" aria-pressed="${S.rate === r}">${l}</button>`).join("")}</div>
  <p class="note">${cloud === "synced" ? "Progress is saved to your Claude account, so it follows you between devices." : "Progress is saved on this device. Use backup below to move it."}</p>
  <details><summary>Backup and restore</summary><p class="note">Copy this code somewhere safe. Paste it back here to restore.</p>
   <p class="note">This code holds your ${esc(LANGS.find(l => l.id === cur).name)} progress.</p><textarea class="inp" id="bk" style="min-height:90px;font-size:13px">${esc(JSON.stringify(S))}</textarea>
   <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn ghost" data-act="copybk">Copy</button><button class="btn ghost" data-act="restore">Restore from pasted code</button><button class="btn ghost" data-act="reset">Start over</button></div></details>
  </section>`;
}

function viewLevels() {
  const lv = (l, id, open, pv) => `<div class="lv ${id} ${open || pv ? "" : "lock"}" ${pv ? 'data-act="bcn" role="button" tabindex="0" style="cursor:pointer"' : ""}><span class="n">${open || pv ? l.n : ICON.lock.replace("<svg", '<svg width="20" height="20"')}</span><div><b>${esc(l.city)}</b> <small class="note">${l.cefr}${pv ? " · preview open" : ""}</small><br><small class="note">${esc(l.theme)}</small></div></div>`;
  const L = LANGS.find(l => l.id === cur), others = LANGS.filter(l => l.id !== cur && C.LEVELS[l.id]);
  const mine = C.LEVELS[cur].map(l => { const open = l.n === 1 || (l.n === 2 && allPassed()); return lv(l, cur, open, T.preview && l.n === 2 && !open); }).join("");
  return `<section class="sec"><h1 style="margin-top:8px">Levels</h1><p class="note">Each level is a new city with its own theme. Pass all six skill tests to move on.</p>
  <h2 style="margin:18px 0 10px">${esc(L.name)}: ${esc(L.where)}</h2>${mine}
  ${others.map(o => `<h2 style="margin:22px 0 10px">${esc(o.name)}: ${esc(o.where)}</h2><p class="note">Switch in the Language tab. Each language keeps its own progress.</p>${C.LEVELS[o.id].map(l => lv(l, o.id, l.n === 1, false)).join("")}`).join("")}
  ${photo("sign")}
  <details class="credits"><summary>Photo and voice credits</summary><p class="note">Photos from Wikimedia Commons, used under their free licences:</p>${Object.values(PH).map(p => `<p><b>${esc(p.t)}</b>: ${esc(p.by)}, ${esc(p.lic)}. <a href="${esc(p.url)}">Source</a></p>`).join("")}<p class="note">${esc(T.voiceCredit)} Stories, dialogues and menus were written for this app.</p></details></section>`;
}

/* ---------- Barcelona preview (Level 2) ---------- */
function bcnPreview() {
  const B = window.BCN, P = B.photos;
  const img = (p, cls) => `<div class="photo ${cls}"><img src="${p.src}" alt="${esc(p.t)}"><span class="cap">${esc(p.t)}</span></div>`;
  open("Nivel 2 · Barcelona", `<div class="bcn">
   <div class="photo headP" style="height:260px"><img src="${P.hero.src}" alt="Sagrada Família"><span class="cap">${esc(P.hero.t)}</span><span class="bplq"><small>Nivell 2 · Nivel 2 · A1.2</small>Barcelona</span></div>
   <div class="trencband" style="margin:0 -16px"></div>
   <p style="margin:14px 0 4px"><b>Daily life by the sea.</b> Reflexive verbs, telling the time, shopping at the market, the weather and making plans.</p>
   <p class="note">Barcelona speaks Spanish and Catalan. You'll spot Catalan on signs: <i>carrer</i> (street), <i>platja</i> (beach), <i>bon dia</i> (good morning).</p>
   <div class="list" style="margin-top:12px">${B.units.map(u => `<div class="bst" style="--c:${u.line}">
     ${img(P[u.id], "bph")}
     <div class="bbody"><span class="bnum">${u.n}</span><h3>${esc(u.name)}</h3><p class="note" style="margin:2px 0 8px"><b>${esc(u.en)}</b> · ${esc(u.focus)}</p>
     <div class="pgrid">${u.words.map(([es, en, e]) => `<button class="pan" data-say="${esc(es)}"><span class="e">${e}</span><b>${esc(es)}</b><i>${esc(en)}</i></button>`).join("")}</div></div></div>`).join("")}</div>
   <div class="tip" style="margin-top:16px;display:flex;gap:12px;align-items:center"><span class="lk" style="color:var(--mute)">${ICON.lock}</span><div><b>Lessons, stories and tests for Barcelona are being written.</b><br><span class="note">Pass the six Madrid tests to unlock them for real.</span></div></div>
   <details class="credits"><summary>Photo credits</summary>${Object.values(P).map(p => `<p><b>${esc(p.t)}</b>: ${esc(p.by)}, ${esc(p.lic)}. <a href="${esc(p.url)}">Source</a></p>`).join("")}</details></div>`);
}

/* ---------- language switch ---------- */
function viewLang() {
  return `<section class="sec"><h1 style="margin-top:8px">Language</h1><p class="note">Choose the language you're learning. Each one has its own country theme, levels and progress.</p>
  <div class="list" style="margin-top:14px">${LANGS.map(l => `<button class="lrow ${l.id}" data-lang="${l.id}" aria-pressed="${cur === l.id}">
    <span class="lf">${l.flag}</span><span style="flex:1;text-align:left"><b>${esc(l.name)}</b><small>${esc(l.en)} · ${esc(l.where)}</small>${l.ready ? "" : `<small><b>Preview</b>: lessons being written</small>`}</span>
    <span class="tick">${cur === l.id ? "✓" : ""}</span></button>`).join("")}
   <div class="lrow add"><span class="lf">＋</span><span style="flex:1"><b>Add another language</b><small>Ask Claude in your project chat, for example "add French". It will appear here with its own theme.</small></span></div></div></section>`;
}

/* ---------- overlay ---------- */
const ov = $("#ov");
let onClose = null;
function open(title, html, progress) {
  ov.innerHTML = `<div class="ovtop"><button class="x" data-act="close" aria-label="Close">×</button>${progress != null ? `<div class="prog"><i style="width:${progress}%"></i></div>` : `<h3 style="flex:1">${esc(title)}</h3>`}</div><div class="body">${html}</div>`;
  ov.classList.add("on"); document.body.style.overflow = "hidden"; ov.scrollTop = 0;
}
function close() { ov.classList.remove("on"); ov.innerHTML = ""; document.body.style.overflow = ""; try { speechSynthesis.cancel(); } catch (e) {} const f = onClose; onClose = null; f && f(); render(); }

/* ---------- unit and skill menus ---------- */
function unitMenu(uid) {
  const u = unitOf(uid);
  const lab = { vocab: "Learn the words", grammar: "Verbs in sentences", listening: "Listen and repeat", reading: "Read the story", real: "Real-life conversation", writing: "Write and get marked" };
  open(u.name, `${PH[uid] ? `<div class="photo headP"><img src="${PH[uid].src}" alt="${esc(PH[uid].t)}"><span class="cap">${esc(PH[uid].t)}</span>${plaque(u.name, T.station + " " + u.n)}</div><div class="flag" style="margin:0 -16px 12px"></div>` : `<h2>${esc(u.name)}</h2>`}<p class="note"><b>${esc(u.en)}</b> · ${esc(u.focus)}</p>
   <div class="list" style="margin-top:14px">${ACTS.map(a => { const s = SKILLS.find(x => x.id === a); return `<button class="row" data-run="${a}" data-u="${uid}" style="color:${s.col}">${ICON[a].replace("<svg", '<svg width="30" height="30"')}<div style="color:var(--ink)"><b>${lab[a]}</b><small>${s.name}</small></div><span class="go">${S.done[uid + ":" + a] ? "✓" : "›"}</span></button>`; }).join("")}</div>
   ${wordTiles(C.WORDS.filter(w => w.unit === uid), "wt-" + uid)}`);
}
function skillMenu(sk) {
  const s = SKILLS.find(x => x.id === sk);
  const units = C.UNITS.map(u => `<button class="row" data-run="${sk}" data-u="${u.id}"><div><b>${esc(u.name)}</b><small>${esc(u.en)}</small></div><span class="go">${S.done[u.id + ":" + sk] ? "✓" : "›"}</span></button>`).join("");
  const extra = {
    vocab: `<button class="row" data-act="wall"><div><b>Word wall</b><small>Every word as a tile: tap, hear, hide the English</small></div><span class="go">›</span></button><button class="row" data-act="flash"><div><b>Flashcards</b><small>Flip, then rate how well you knew it</small></div><span class="go">›</span></button><button class="row" data-act="match"><div><b>Quick match</b><small>Tap the pairs against the clock</small></div><span class="go">›</span></button><button class="row" data-act="review"><div><b>Review due words</b><small>${dueItems().length} due today</small></div><span class="go">›</span></button>`,
    grammar: `<button class="row" data-act="tables"><div><b>Verb tables</b><small>All ${Object.keys(C.VERBS).length} verbs, tap to hear</small></div><span class="go">›</span></button>`,
    listening: `<button class="row" data-act="dlg"><div><b>Listen to conversations</b><small>Four dialogues with questions</small></div><span class="go">›</span></button><button class="row" data-act="shadow"><div><b>Speak it back</b><small>Hear a line, then say it</small></div><span class="go">›</span></button>`,
    real: `<button class="row" data-act="chat"><div><b>${esc(T.chat.btn)}</b><small>Claude plays a local and corrects you</small></div><span class="go">›</span></button>`,
    reading: "", writing: ""
  }[sk];
  open(s.name, `${PH[sk] ? `<div class="photo headP"><img src="${PH[sk].src}" alt="${esc(PH[sk].t)}"><span class="cap">${esc(PH[sk].t)}</span>${plaque(s.es, s.name)}</div><div class="flag" style="margin:0 -16px 12px"></div>` : `<h2 style="color:${s.col}">${s.name}</h2>`}<p class="note">${s.sub}</p>
   <div class="list" style="margin:14px 0">${extra}</div><h3 style="margin:16px 0 10px">By station</h3><div class="list">${units}</div>
   <div class="tip" style="margin-top:18px;border:3px solid ${s.col}"><h3>Level 1 final test</h3><p class="note">${testDesc()[sk]}</p>${S.tests[sk] ? `<p><b>Best: ${S.tests[sk].best}%</b>${S.tests[sk].passed ? " · Passed" : ""}</p>` : ""}<button class="btn wide" data-test="${sk}">${passed(sk) ? "Retake test" : "Take the test"}</button></div>`);
}
const testDesc = () => ({
  vocab: `16 questions from all four stations. 12 need you to type the ${T.lang}. Pass: 70% overall and 50% on typed answers.`,
  grammar: "15 questions: put verbs in the right form inside sentences, choose the right word, and build sentences. Pass: 70%.",
  listening: "14 questions: write what you hear, fill the gaps and understand meaning. Pass: 70% overall and 50% on typed answers.",
  reading: `A new text you haven't seen, then 10 questions, four answered in ${T.lang}. Pass: 70%.`,
  writing: "Two short pieces, marked by Claude for grammar and content out of 10 each. Pass: 70%.",
  real: `10 moments from real ${T.city} situations. Most need you to type or say your reply. Pass: 70% overall and 50% on typed replies.`
});

const COMMON = { es: { y: "and", de: "of / from", del: "of the", en: "in / on / at", el: "the", la: "the", los: "the", las: "the", un: "a", una: "a", es: "is", son: "are", soy: "I am", eres: "you are", mi: "my", mis: "my", su: "his / her", sus: "his / her", con: "with", a: "to / at", al: "to the", que: "that / than", pero: "but", no: "no / not", muy: "very", mucho: "a lot", mucha: "a lot of", yo: "I", "tú": "you", me: "me / myself", te: "you", se: "himself / herself", le: "to him / to her", nos: "us", por: "for / by / through", para: "for / to", hay: "there is / there are", "está": "is (location / state)", tiene: "has", va: "goes", vamos: "we go", "qué": "what", "cómo": "how", "dónde": "where", "también": "also", "después": "afterwards", hasta: "until / as far as", ahora: "now", tan: "so", un: "a" },
  sv: { och: "and", i: "in", "på": "on / at", "är": "is / am / are", jag: "I", du: "you", han: "he", hon: "she", vi: "we", de: "they", det: "it / that", den: "it", en: "a / one", ett: "a / one", med: "with", till: "to", "från": "from", inte: "not", men: "but", att: "to / that", som: "who / that / as", "för": "for", om: "about / if", har: "has / have", min: "my", mitt: "my", mina: "my", din: "your", hans: "his", hennes: "her", hos: "at (someone's place)", "också": "also", nu: "now", mycket: "a lot / very", vad: "what", var: "where / was", hur: "how", "när": "when", sedan: "then / afterwards", varje: "every", lite: "a little", vill: "want / wants", kan: "can", ska: "will / shall", blir: "becomes / will be", "gör": "do / does", "går": "walk / go", "säger": "says", kronor: "crowns (money)", dag: "day", kafé: "café", choklad: "chocolate", minuter: "minutes", gröna: "green", linjen: "the line", stationen: "the station", hunden: "the dog", fram: "forward (rakt fram = straight on)", gamla: "old (Gamla stan = the Old Town)", stan: "the town", mmm: "mmm!", "mår": "feel(s) (hur mår du? = how are you?)", "gå": "walk / go (on foot)", gillar: "like(s)", tycker: "think(s) (tycker om = like)", finns: "there is / are (det finns)",
    stockholm: "Stockholm", "göteborg": "Gothenburg", london: "London", liverpool: "Liverpool", elsa: "Elsa (a name)", elsas: "Elsa's", tom: "Tom (a name)", max: "Max (a name)", daniel: "Daniel (a name)", sara: "Sara (a name)", sixten: "Sixten (the dog's name)", kanelen: "the cinnamon (the café's name)",
    stortorget: "Stortorget, the main square in Gamla stan", "götgatan": "Götgatan, a street on Södermalm", "södermalm": "Södermalm, an island in south Stockholm", swish: "Swish, the Swedish phone payment app", "t-centralen": "T-Centralen, the central underground station", vasamuseet: "the Vasa Museum", slussen: "Slussen, a station by the water", "djurgården": "Djurgården, an island of parks and museums", skansen: "Skansen, an open-air museum and zoo", drottninggatan: "Drottninggatan (Queen Street)", tunnelbana: "underground", "östermalm": "Östermalm, a district in Stockholm", "östermalms": "Östermalm's" } };
/* ---------- question generators ---------- */
const byU = (arr, uid, f = x => x.unit ?? x[0]) => uid ? arr.filter(x => f(x) === uid) : arr;
function qWordType(w) { return { t: "type", head: `Write this in ${T.lang}`, q: w.en, answers: [w.es, ...w.alt, w.es.replace(T.art, "")], item: w.id, prod: true, say: w.es }; }
function qWordMC(w, pool) { const o = shuffle([w, ...pick(pool.filter(x => x.id !== w.id), 3)]); return { t: "mc", head: "What does this mean?", q: w.es, opts: o.map(x => x.en), a: o.indexOf(w), item: w.id, say: w.es }; }
function qWordListen(w) { return { t: "type", head: "Type the word you hear", audio: w.es, answers: [w.es, ...w.alt], item: w.id, prod: true }; }
function qConj(c) { const [v, p, s, en] = c, f = C.VERBS[v].f[p], F = s.startsWith("___") ? f[0].toUpperCase() + f.slice(1) : f; return { t: "type", head: `${T.conj} ${v} (${C.PERSONS[p]})`, q: s, en, answers: [F, f.replace(/^(me|te|se|nos|os) /, "")], item: "c:" + v + ":" + p, prod: true, full: s.replace("___", F) }; }
function qGram(g) { const [, s, o, a, why] = g, sh = shuffle(o.map((x, i) => [x, i])); return { t: "mc", head: "Choose the right word", q: s, opts: sh.map(x => x[0]), a: sh.findIndex(x => x[1] === a), why, full: s.replace("___", o[a]) }; }
function qBuild(b) { const [, en, tiles, extra] = b; return { t: "build", head: "Build the sentence", q: en, tiles, extra, prod: true, full: tiles.join(" ") }; }
function qDict(l) { return { t: "type", head: "Write what you hear", audio: l[1], answers: [l[1]], prod: true, en: l[2], dict: true }; }
function qGap(l) { const words = l[1].split(" "); const idx = words.map((w, i) => [w, i]).filter(([w]) => norm(w).length > 3); const [w, i] = idx[Math.floor(Math.random() * idx.length)] || [words[0], 0]; const shown = words.map((x, j) => j === i ? "___" : x).join(" "); return { t: "type", head: "Listen and fill the gap", audio: l[1], q: shown, answers: [norm(w)], prod: true, full: l[1] }; }
function qMeaning(l, pool) { const o = shuffle([l, ...pick(pool.filter(x => x !== l), 2)]); return { t: "mc", head: "What did you hear?", audio: l[1], opts: o.map(x => x[2]), a: o.indexOf(l) }; }

function vocabQs(uid, n) {
  const pool = byU(C.WORDS, uid), all = C.WORDS;
  const fresh = pool.filter(w => !srs(w.id)), due = pool.filter(w => isDue(w.id));
  const base = shuffle([...due, ...fresh, ...pool]).filter((w, i, a) => a.indexOf(w) === i).slice(0, n);
  return base.map((w, i) => !srs(w.id) && i % 3 !== 2 ? qWordMC(w, all) : i % 3 === 0 ? qWordListen(w) : i % 3 === 1 ? qWordType(w) : qWordMC(w, all));
}
function grammarQs(uid, n) {
  const cj = shuffle(byU(C.CONJ, uid, c => C.VERBS[c[0]].unit)).slice(0, Math.ceil(n * .55)).map(qConj);
  const gm = shuffle(byU(C.GRAM, uid)).slice(0, Math.ceil(n * .25)).map(qGram);
  const bd = shuffle(byU(C.BUILD, uid)).slice(0, Math.max(2, n - cj.length - gm.length)).map(qBuild);
  return shuffle([...cj, ...gm, ...bd]).slice(0, n);
}
function listenQs(uid, n) {
  const pool = byU(C.LISTEN, uid), all = C.LISTEN;
  return shuffle(pool).slice(0, n).map((l, i) => [qDict, qGap, x => qMeaning(x, all)][i % 3](l));
}

/* ---------- question runner ---------- */
function runQs(qs, { title, test, onDone }) {
  let i = 0, right = 0, prodN = 0, prodR = 0, tries = 0;
  const answers = [];
  const show = () => {
    if (i >= qs.length) return finish();
    const q = qs[i]; tries = 0;
    let body = `<p class="q-head">${esc(q.head)}</p>`;
    if (q.audio) body += `<div style="display:flex;gap:10px;margin:8px 0 14px">${sayBtns(q.audio)}</div>`;
    if (q.q) body += `<p class="q">${esc(q.q).replace("___", '<span class="gap">&nbsp;</span>')}</p>`;
    if (q.en && !q.dict) body += `<p class="en">${esc(q.en)}</p>`;
    if (q.say && q.t === "mc") body += `<div style="margin:6px 0">${sayBtns(q.say, 1)}</div>`;
    if (q.t === "mc" || q.t === "tf") body += `<div class="opts">${(q.t === "tf" ? ["True", "False"] : q.opts).map((o, k) => `<button class="opt" data-o="${k}">${esc(o)}</button>`).join("")}</div>`;
    if (q.t === "type") body += `<input class="inp" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" lang="${cur}" placeholder="Type in ${T.lang}">
      <div class="accents">${T.chips.map(c => `<button class="chip" data-ch="${c}">${c}</button>`).join("")}</div>
      <p class="note">On iPhone you can answer by voice: tap the microphone on a ${T.lang} keyboard.</p>`;
    if (q.t === "build") { q._tiles = shuffle([...q.tiles, ...q.extra]); body += `<div class="slot tiles" id="slot"></div><div class="tiles" id="bank">${q._tiles.map((t, k) => `<button class="tile" data-t="${k}">${esc(t)}</button>`).join("")}</div>`; }
    body += `<div id="fbw"><button class="btn wide" id="chk" style="margin-top:14px" ${q.t === "type" ? "" : "disabled"}>Check</button></div>`;
    open(title, body, i / qs.length * 100);
    if (q.audio) say(q.audio);
    let sel = null, built = [];
    ov.querySelectorAll(".opt").forEach(b => b.onclick = () => { ov.querySelectorAll(".opt").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); sel = +b.dataset.o; $("#chk").disabled = false; });
    ov.querySelectorAll("[data-ch]").forEach(b => b.onclick = () => { const a = $("#ans"); a.value += b.dataset.ch; a.focus(); });
    const slot = $("#slot");
    if (slot) {
      const draw = () => { slot.innerHTML = built.map((k, j) => `<button class="tile" data-b="${j}">${esc(q._tiles[k])}</button>`).join(""); ov.querySelectorAll("#bank .tile").forEach(t => t.classList.toggle("used", built.includes(+t.dataset.t))); $("#chk").disabled = !built.length; };
      ov.querySelector("#bank").onclick = e => { const t = e.target.closest("[data-t]"); if (t && !built.includes(+t.dataset.t)) { built.push(+t.dataset.t); draw(); } };
      slot.onclick = e => { const t = e.target.closest("[data-b]"); if (t) { built.splice(+t.dataset.b, 1); draw(); } };
    }
    const inp = $("#ans"); if (inp) { inp.focus({ preventScroll: true }); inp.onkeydown = e => { if (e.key === "Enter") $("#chk")?.click(); }; }
    $("#chk").onclick = () => {
      let ok = false, note = "", correct = "", retry = false;
      if (q.t === "mc") { ok = sel === q.a; correct = q.opts[q.a]; ov.querySelectorAll(".opt").forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add("right"); else if (k === sel) b.classList.add("wrong"); }); }
      if (q.t === "tf") { ok = (sel === 0) === q.a; correct = q.a ? "True" : "False"; }
      if (q.t === "type") {
        const r = q.keys ? { ok: q.keys.every(g => g.some(kw => (strip(norm(inp.value)) + " ").includes(strip(norm(kw))))) } : check(inp.value, q.answers); ok = r.ok; correct = q.full || q.answers[0];
        if (r.accent) note = `Watch the accents: <b>${esc(r.accent)}</b>`;
        if (!ok && !test && tries === 0) { retry = true; note = r.close ? "So close! Check your spelling and try once more." : `Not quite. Hint: it starts with <b>${esc(q.answers[0].slice(0, 2))}…</b> Try again.`; }
      }
      if (q.t === "build") { const s = built.map(k => q._tiles[k]).join(" "); ok = norm(s) === norm(q.tiles.join(" ")); correct = q.tiles.join(" "); }
      if (retry) { tries++; $("#fbw").insertAdjacentHTML("afterbegin", `<p class="note" style="color:var(--bad);font-weight:800" id="rt">${note}</p>`); setTimeout(() => $("#rt")?.remove(), 4000); inp.select(); return; }
      if (q.prod) { prodN++; if (ok) prodR++; }
      if (ok) right++;
      if (q.item) grade(q.item, ok ? (tries ? 1 : 2) : 0);
      answers.push({ q: q.q || q.audio, ok, correct });
      const say2 = q.full || (q.t === "type" ? q.answers[0] : q.say) || q.audio;
      $("#fbw").innerHTML = `<div class="fb ${ok ? "good" : "bad"} pop"><h3>${ok ? pick(T.praise, 1)[0] : "Not this time"}</h3>
        ${!ok ? `<p>Answer: <b>${esc(correct)}</b></p>` : ""}${note ? `<p>${note}</p>` : ""}${q.why && !ok ? `<p>${esc(q.why)}</p>` : ""}${q.dict && q.en ? `<p class="note">${esc(q.en)}</p>` : ""}
        <div style="display:flex;gap:10px;align-items:center">${say2 ? sayBtns(say2, 1) : ""}<button class="btn wide ${ok ? "ok" : ""}" id="nx">Continue</button></div></div>`;
      $("#nx").onclick = () => { i++; show(); }; $("#nx").focus();
    };
  };
  const finish = () => {
    const pct = Math.round(right / qs.length * 100), ppct = prodN ? Math.round(prodR / prodN * 100) : 100;
    const pass = pct >= 70 && ppct >= 50;
    const xp = test ? (pass ? 50 : 15) : 10 + right * 2;
    addXP(xp);
    onDone && onDone({ pct, ppct, pass });
    open(title, `<div class="result"><p class="q-head">${test ? "Test result" : "Practice complete"}</p><div class="big pop">${pct}%</div>
      <p><b>${right} of ${qs.length} correct</b>${prodN ? ` · typed answers ${ppct}%` : ""}</p>
      ${test ? `<h2 style="margin:14px 0;color:${pass ? "var(--ok)" : "var(--bad)"}">${pass ? esc(T.pass) : "Not yet. You need 70% overall and 50% on typed answers."}</h2>` : ""}
      <p class="note">+${xp} XP</p></div>
      ${answers.some(a => !a.ok) ? `<div class="tip"><h3>Go over these</h3>${answers.filter(a => !a.ok).map(a => `<p>${esc(a.q || "")}<br><b>${esc(a.correct)}</b></p>`).join("")}</div>` : ""}
      <button class="btn wide" data-act="close">Done</button>`, 100);
  };
  show();
}

/* ---------- activities ---------- */
function markDone(uid, a) { if (uid) { S.done[uid + ":" + a] = true; save(); } }
function run(a, uid) {
  if (a === "vocab") return runQs(vocabQs(uid, 10), { title: "Vocabulary", onDone: () => markDone(uid, a) });
  if (a === "grammar") { const tip = C.TIPS.filter(t => t.unit === uid); return tipView(tip, () => runQs(grammarQs(uid, 10), { title: "Grammar", onDone: () => markDone(uid, a) })); }
  if (a === "listening") return runQs(listenQs(uid, 8), { title: "Listening", onDone: () => markDone(uid, a) });
  if (a === "reading") return readStory(C.STORIES.find(s => s.unit === uid), uid);
  if (a === "real") return scene(C.SCENES.find(s => s.unit === uid), uid);
  if (a === "writing") return writing(C.WRITING.find(w => w.unit === uid), uid);
}
function table(v) { return `<table>${C.VERBS[v].f.map((f, p) => `<tr><td>${C.PERSONS[p]}</td><td>${f === "—" ? '<span class="note">not used</span>' : esc(f)}</td><td style="width:52px">${f === "—" ? "" : sayBtns(f, 1)}</td></tr>`).join("")}</table>`; }
function tipView(tips, next) {
  open("Grammar", tips.map(t => `<div class="tip"><h3>${esc(t.title)}</h3><p>${t.body}</p>${t.table ? `<p class="note"><b>${t.table}</b>: ${esc(C.VERBS[t.table].en)}</p>${table(t.table)}` : ""}${t.ex.map(e => `<p style="display:flex;gap:10px;align-items:center">${sayBtns(e, 1)}<i>${esc(e)}</i></p>`).join("")}</div>`).join("") + (next ? `<button class="btn wide" id="go">Start practice</button>` : ""));
  if (next) $("#go").onclick = next;
}

function flashcards(list) {
  list = list || (() => { const d = C.WORDS.filter(w => isDue(w.id)), n = C.WORDS.filter(w => !srs(w.id)); return [...shuffle(d), ...n.slice(0, 12)].slice(0, 15); })();
  if (!list.length) list = pick(C.WORDS, 12);
  let i = 0, flips = 0;
  const show = () => {
    if (i >= list.length) { addXP(5 + flips); return open("Flashcards", `<div class="result"><div class="big pop">${list.length}</div><p><b>cards reviewed</b></p><p class="note">Cards you found hard come back sooner.</p></div><button class="btn wide" data-act="close">Done</button>`, 100); }
    const w = list[i], rev = Math.random() < .5;
    open("Flashcards", `<p class="q-head">Tap the card to flip it · ${i + 1} of ${list.length}</p>
     <div class="card3"><div class="flip" id="fc"><div class="face"><small>${rev ? "English" : T.native}</small><b>${esc(rev ? w.en : w.es)}</b><small>${esc(unitOf(w.unit).name)}</small></div><div class="face back"><small>${rev ? T.native : "English"}</small><b>${esc(rev ? w.es : w.en)}</b></div></div></div>
     <div style="display:flex;justify-content:center;gap:10px;margin-bottom:14px">${sayBtns(w.es)}</div>
     <div class="grades" id="gr" style="visibility:hidden"><button class="btn ghost" data-g="0">Again<small>today</small></button><button class="btn ghost" data-g="1">Hard<small>soon</small></button><button class="btn blue" data-g="2">Good<small>later</small></button><button class="btn ok" data-g="3">Easy<small>much later</small></button></div>`, i / list.length * 100);
    const fc = $("#fc"); fc.onclick = () => { fc.classList.toggle("on"); $("#gr").style.visibility = "visible"; if (fc.classList.contains("on") && rev) say(w.es); };
    if (!rev) say(w.es);
    $("#gr").onclick = e => { const b = e.target.closest("[data-g]"); if (!b) return; grade(w.id, +b.dataset.g); flips++; save(); i++; show(); };
  };
  show();
}
function review() {
  const d = dueItems();
  if (!d.length) return toast("Nothing is due. Try new words instead.");
  const qs = pick(d, 12).map(id => {
    if (id.startsWith("w:")) { const w = C.WORDS.find(x => x.id === id); return w && (Math.random() < .6 ? qWordType(w) : qWordMC(w, C.WORDS)); }
    const [, v, p] = id.split(":"); const c = C.CONJ.find(x => x[0] === v && x[1] === +p); return c && qConj(c);
  }).filter(Boolean);
  runQs(qs, { title: "Review" });
}
function match() {
  const ws = pick(C.WORDS.filter(w => w.es.length < 18), 6); let sel = null, done = 0, miss = 0; const t0 = Date.now();
  const L = shuffle(ws.map(w => ["es", w])), R = shuffle(ws.map(w => ["en", w]));
  open("Quick match", `<p class="q-head">Tap a ${T.lang} word, then its meaning</p><p class="q" id="tm">0.0 s</p><div class="pairs"><div class="opts" style="margin:0">${L.map(([, w]) => `<button class="opt" data-m="${esc(w.id)}" data-s="es">${esc(w.es)}</button>`).join("")}</div><div class="opts" style="margin:0">${R.map(([, w]) => `<button class="opt" data-m="${esc(w.id)}" data-s="en">${esc(w.en)}</button>`).join("")}</div></div>`);
  const tick = setInterval(() => { const el = $("#tm"); if (!el) return clearInterval(tick); el.textContent = ((Date.now() - t0) / 1000).toFixed(1) + " s"; }, 100);
  onClose = () => clearInterval(tick);
  ov.querySelector(".pairs").onclick = e => {
    const b = e.target.closest(".opt"); if (!b || b.disabled) return;
    if (!sel || sel.dataset.s === b.dataset.s) { ov.querySelectorAll(".opt.sel").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); sel = b; if (b.dataset.s === "es") say(b.textContent); return; }
    if (sel.dataset.m === b.dataset.m) { [sel, b].forEach(x => { x.classList.remove("sel"); x.classList.add("right"); x.disabled = true; }); grade(b.dataset.m, 2); done++; }
    else { miss++; b.classList.add("wrong"); setTimeout(() => b.classList.remove("wrong"), 500); }
    sel.classList.remove("sel"); sel = null;
    if (done === ws.length) { clearInterval(tick); const s = ((Date.now() - t0) / 1000).toFixed(1); addXP(10); setTimeout(() => open("Quick match", `<div class="result"><div class="big pop">${s}s</div><p><b>${miss} ${miss === 1 ? "mistake" : "mistakes"}</b></p><p class="note">Beat your time on the next round.</p></div><button class="btn wide" data-act="match">Play again</button><br><br><button class="btn ghost wide" data-act="close">Done</button>`, 100), 400); }
  };
}
function verbTables() { open("Verb tables", Object.keys(C.VERBS).map(v => `<div class="tip"><h3>${v} <small class="note">${esc(C.VERBS[v].en)}${C.VERBS[v].irr ? " · irregular" : ""}</small></h3>${table(v)}</div>`).join("")); }

function dialogues(k = 0) {
  const d = C.DIALOGUES[k];
  open("Conversations", `<div class="seg">${C.DIALOGUES.map((x, j) => `<button data-dl="${j}" aria-pressed="${j === k}">${C.UNITS[j].n}</button>`).join("")}</div>
   <h2>${esc(d.title)}</h2><p class="note">Listen first without reading. Then answer. Show the words only if you need them.</p>
   <div style="display:flex;gap:10px;margin:14px 0"><button class="btn blue" id="pl">${ICON.speaker.replace("<svg", '<svg width="22" height="22"')} Play conversation</button></div>
   <details><summary>Show the words</summary><div class="chat">${d.lines.map(([w, t]) => `<div class="msg ${w === "A" ? "them" : "me"}">${esc(t)}</div>`).join("")}</div></details>
   <button class="btn wide" id="qq" style="margin-top:16px">Answer questions</button>`);
  $("#pl").onclick = () => sayLines(d.lines);
  ov.querySelector(".seg").onclick = e => { const b = e.target.closest("[data-dl]"); if (b) dialogues(+b.dataset.dl); };
  $("#qq").onclick = () => runQs(d.qs.map(([q, o, a]) => ({ t: "mc", head: d.title, q, opts: o, a })).map(q => { const sh = shuffle(q.opts.map((x, i) => [x, i])); return { ...q, opts: sh.map(x => x[0]), a: sh.findIndex(x => x[1] === q.a) }; }), { title: "Conversations", onDone: () => markDone(d.unit, "listening") });
}
async function shadow() {
  const d = await cap("dictation");
  const items = pick(C.LISTEN, 6); let i = 0, good = 0;
  const show = () => {
    if (i >= items.length) { addXP(5 + good * 2); return open("Speak it back", `<div class="result"><div class="big pop">${good}/${items.length}</div><p><b>lines said well</b></p></div><button class="btn wide" data-act="close">Done</button>`, 100); }
    const l = items[i];
    open("Speak it back", `<p class="q-head">1. Listen  2. Say it out loud  3. Check</p><div style="display:flex;gap:10px;margin:8px 0 14px">${sayBtns(l[1])}</div>
     <p class="q" id="txt" style="filter:blur(7px)">${esc(l[1])}</p><p class="en">${esc(l[2])}</p>
     <input class="inp" id="ans" lang="${cur}" placeholder="Say it with the keyboard microphone, or type" autocomplete="off">
     ${d ? `<button class="btn blue" id="mic" style="margin-top:10px">Speak</button>` : `<p class="note">Tip: tap the microphone on your iPhone's ${T.lang} keyboard, then speak. What it writes shows how clear you were.</p>`}
     <div id="fbw"><button class="btn wide" id="chk" style="margin-top:14px">Check</button></div>`, i / items.length * 100);
    say(l[1]);
    if (d) $("#mic").onclick = () => { const inp = $("#ans"); inp.value = ""; d.onFinal(({ text }) => { inp.value += (inp.value ? " " : "") + text; }); d.start().catch(() => toast("Microphone not available")); setTimeout(() => d.stop().catch(() => {}), 6000); };
    $("#chk").onclick = () => {
      $("#txt").style.filter = "none";
      const said = $("#ans").value; const target = norm(l[1]).split(" "), got = strip(norm(said)).split(" ");
      const hit = target.filter(w => got.includes(strip(w))).length, p = said ? Math.round(hit / target.length * 100) : null;
      if (p >= 80) good++;
      $("#fbw").innerHTML = `<div class="fb ${p >= 80 ? "good" : p == null ? "" : "bad"} pop"><h3>${p == null ? "Compare with the model" : p >= 80 ? T.clear + " " + p + "% match" : p + "% match. Listen and try again"}</h3><p>${target.map(w => `<span style="color:${got.includes(strip(w)) ? "var(--ok)" : "var(--bad)"};font-weight:800">${esc(w)}</span>`).join(" ")}</p>
       <div style="display:flex;gap:10px">${sayBtns(l[1], 1)}<button class="btn ghost" id="again">Again</button><button class="btn wide ok" id="nx">Next</button></div></div>`;
      $("#again").onclick = show; $("#nx").onclick = () => { i++; show(); };
    };
  };
  show();
}

function readStory(st, uid, test) {
  const words = new Map(Object.entries(st.gloss));
  const wrap = p => esc(p).split(/(\s+)/).map(tok => { const k = norm(tok); return k && /\p{L}/u.test(tok) ? `<span class="w" data-w="${esc(k)}">${tok}</span>` : tok; }).join("");
  open(st.title, `${st.kind ? `<span class="kind">${esc(st.kind)}</span>` : ""}<h2 style="margin-bottom:8px">${esc(st.title)}</h2>
   <div class="gloss" id="gl">Tap any word for its meaning.</div>
   <div style="display:flex;gap:10px;margin-bottom:14px">${sayBtns(st.text.join("\n"))}</div>
   <div class="story">${st.text.map(p => `<p>${wrap(p)}</p>`).join("")}</div>
   <button class="btn wide" id="qq">${test ? "Start the questions" : "Answer questions"}</button>`);
  const gl = $("#gl");
  ov.querySelector(".story").onclick = async e => {
    const w = e.target.closest(".w"); if (!w) return;
    ov.querySelectorAll(".w.on").forEach(x => x.classList.remove("on")); w.classList.add("on");
    const k = w.dataset.w, two = norm((w.textContent + " " + (w.nextSibling?.nextSibling?.textContent || "")));
    const vf = Object.entries(C.VERBS).find(([, x]) => x.f.includes(k));
    const hit = words.get(two) || words.get(k) || COMMON[cur][k] || (vf && `${vf[1].en} (${vf[0]})`) || C.WORDS.find(x => strip(norm(x.es.replace(T.art, ""))) === strip(k))?.en;
    const wt = w.textContent.replace(/[.,!?;:”“"»«)]+$/, "").replace(/^[”“"«(]+/, "");
    gl.textContent = wt + ": " + (hit || "…"); say(wt);
    if (!hit) { gl.textContent = wt + ": asking Claude…"; try { const r = await askClaude(`Give the English meaning of the ${T.lang} word "${k}" as used in this sentence: "${w.parentElement.textContent}". Reply only JSON: {"en":"short meaning"}`, "quick"); gl.textContent = wt + ": " + r.en; words.set(k, r.en); } catch (er) { gl.textContent = wt + ": not in the glossary yet."; } }
  };
  $("#qq").onclick = () => runQs(st.qs.map(([t, q, o, a]) => t === "tf" ? { t: "tf", head: "True or false?", q, a: o } : t === "type" ? { t: "type", head: `Answer in ${T.lang}`, q, answers: o, prod: true } : (() => { const sh = shuffle(o.map((x, i) => [x, i])); return { t: "mc", head: st.title, q, opts: sh.map(x => x[0]), a: sh.findIndex(x => x[1] === a) }; })()), { title: st.title, test, onDone: test ? r => saveTest("reading", r) : () => markDone(uid, "reading") });
}

function scene(sc, uid, test) {
  let k = 0, ok = 0, tries = 0; const log = [];
  const draw = extra => {
    open(sc.title, `<p class="setting">${esc(sc.setting)}</p><div class="chat">${log.join("")}</div><div id="act">${extra || ""}</div>`, k / sc.steps.length * 100);
    ov.scrollTop = ov.scrollHeight;
  };
  const step = () => {
    if (k >= sc.steps.length) { addXP(15 + ok * 3); markDone(uid, "real"); log.push(`<div class="msg them">${esc(T.bye[0])} <small>${esc(T.bye[1])}</small></div>`); return draw(`<div class="result"><div class="big pop">${ok}/${sc.steps.length}</div><p><b>replies right first time</b></p></div><button class="btn wide" data-act="chat">Now chat freely with Claude</button><br><br><button class="btn ghost wide" data-act="close">Done</button>`); }
    const s = sc.steps[k]; tries = 0;
    log.push(`<div class="msg them"><b>${esc(sc.who)}:</b> ${esc(s.npc)} <button class="say sm" data-say="${esc(s.npc)}" aria-label="Play" style="float:right;margin-left:6px">${ICON.speaker}</button><small>${esc(s.en)}</small></div>`);
    say(s.npc);
    if (s.choices) {
      const o = shuffle(s.choices);
      draw(`<div class="opts">${o.map(([t], j) => `<button class="opt" data-c="${j}">${esc(t)}</button>`).join("")}</div>`);
      ov.querySelector("#act .opts").onclick = e => { const b = e.target.closest("[data-c]"); if (!b) return; const [t, good, why] = o[+b.dataset.c];
        if (good) { if (!tries) ok++; log.push(`<div class="msg me">${esc(t)}</div>`); k++; step(); }
        else { tries++; b.classList.add("wrong"); b.disabled = true; toast(why); } };
    } else {
      draw(`<input class="inp" id="ans" lang="${cur}" placeholder="${esc(s.type.hint)}" autocomplete="off"><div class="accents">${T.chips.map(c => `<button class="chip" data-ch="${c}">${c}</button>`).join("")}</div><button class="btn wide" id="send">Reply</button><p class="note" style="margin-top:8px">You can tap the microphone on your keyboard and say it.</p>`);
      ov.querySelectorAll("[data-ch]").forEach(b => b.onclick = () => { $("#ans").value += b.dataset.ch; $("#ans").focus(); });
      const send = () => { const v = $("#ans").value.trim(); if (!v) return; const x = strip(norm(v)) + " ";
        const good = s.type.keys.every(group => group.some(kw => x.includes(strip(norm(kw))) || x.includes(strip(kw))));
        if (good) { if (!tries) ok++; log.push(`<div class="msg me">${esc(v)}</div>`); k++; step(); }
        else { tries++; if (tries >= 2) { log.push(`<div class="msg me">${esc(v)}<span class="fix">Try: ${esc(s.type.model)}</span></div>`); k++; step(); } else toast("Hmm, " + sc.who + " didn't understand. Hint: " + s.type.hint); } };
      $("#send").onclick = send; $("#ans").onkeydown = e => { if (e.key === "Enter") send(); };
    }
  };
  step();
}

async function chat() {
  const s = await cap("sample");
  const hist = [], log = [];
  const P = T.chat, persona = P.persona;
  const draw = (busy) => {
    open("Chat with " + P.name, `<p class="setting">${esc(P.setting)}</p>
     <div class="chat">${log.join("") || ""}</div>
     ${s ? `<input class="inp" id="ans" lang="${cur}" placeholder="${esc(T.chatPh)}" autocomplete="off" ${busy ? "disabled" : ""}><div style="display:flex;gap:8px;margin-top:8px"><button class="btn wide" id="send" ${busy ? "disabled" : ""}>${busy ? `<span class="spin"></span> ${esc(P.name)} is typing` : "Send"}</button></div>`
       : `<div class="tip"><h3>Claude isn't available here</h3><p>Free chat needs Claude, which works when this app is opened inside Claude while signed in. The scripted conversations still work everywhere.</p></div>`}`);
    ov.scrollTop = ov.scrollHeight;
    if (s && !busy) { const send = () => { const v = $("#ans").value.trim(); if (v) turn(v); }; $("#send").onclick = send; $("#ans").onkeydown = e => { if (e.key === "Enter") send(); }; }
  };
  const turn = async v => {
    if (v) { log.push(`<div class="msg me">${esc(v)}</div>`); hist.push({ role: "user", content: v }); }
    draw(true);
    try {
      const input = hist.length ? [{ role: "user", content: persona + "\n\nConversation so far (learner = user, you = assistant). Reply to the learner's last message.\n" + hist.map(h => (h.role === "user" ? "Learner: " : P.name + ": ") + h.content).join("\n") }] : persona + "\n\nStart the conversation with a greeting and a question about the learner's name.";
      const r = await askClaude(input, "quick");
      if (r.fix && log.length) log[log.length - 1] = log[log.length - 1].replace("</div>", `<span class="fix">${esc(r.fix)}</span></div>`);
      log.push(`<div class="msg them">${esc(r.es)} <button class="say sm" data-say="${esc(r.es)}" aria-label="Play" style="float:right;margin-left:6px">${ICON.speaker}</button><small>${esc(r.en)}</small></div>`);
      hist.push({ role: "assistant", content: r.es });
      addXP(3); say(r.es);
    } catch (e) { log.push(`<div class="msg them">${e?.code === "rate_limited" ? P.name + " needs a short break. Try again in a minute." : "Sorry, that didn't go through. Try sending again."}</div>`); }
    draw(false);
  };
  if (s) turn(); else draw(false);
}

async function markWriting(w, text) {
  return askClaude(`You are ${T.teacher}.
Task: "${w.prompt}" Must include: ${w.need.join(", ")}.
Learner's answer: """${text}"""
Mark grammar (0-5: ${T.criteria}) and content (0-5: does it do the task, all parts covered, enough sentences). Do not mark down for missing advanced grammar.
For each error, give a hint that helps them self-correct WITHOUT giving the answer, plus the fix.
Reply ONLY with JSON: {"grammar":n,"content":n,"praise":"one specific thing done well","errors":[{"wrong":"exact text from their answer","hint":"English hint","fix":"corrected ${T.lang}"}],"corrected":"full corrected version","next":"one tip to improve"}`);
}
async function writing(w, uid, test, done) {
  const s = await cap("sample");
  let attempt = 0;
  open("Writing", `<p class="kind">${esc(unitOf(w.unit).name)}</p><h2>${esc(w.title)}</h2><p style="margin-top:8px">${esc(w.prompt)}</p>
   <p class="note">Include: ${w.need.map(esc).join(" · ")}</p>
   <textarea class="inp" id="wr" lang="${cur}" placeholder="${esc(T.writeHere)}"></textarea>
   <div class="accents">${T.chips.map(c => `<button class="chip" data-ch="${c}">${c}</button>`).join("")}</div>
   <div id="wfb"></div>
   <button class="btn wide" id="mk">${s ? "Mark my writing" : "Compare with a model answer"}</button>
   ${s ? "" : `<p class="note" style="margin-top:8px">Marking by Claude works when this app is opened inside Claude while signed in.</p>`}`);
  ov.querySelectorAll("[data-ch]").forEach(b => b.onclick = () => { const t = $("#wr"); t.value += b.dataset.ch; t.focus(); });
  $("#mk").onclick = async () => {
    const text = $("#wr").value.trim(); if (text.split(/\s+/).length < 4) return toast("Write a little more first.");
    if (!s) { $("#wfb").innerHTML = `<div class="tip"><h3>Model answer</h3><p>${esc(w.model)}</p><p class="note">Check: did you use each item in the list? Are your verbs in the right form?</p></div>`; markDone(uid, "writing"); addXP(10); if (test) done && done(null); return; }
    $("#mk").disabled = true; $("#mk").innerHTML = '<span class="spin"></span> Claude is marking…';
    try {
      const r = await markWriting(w, text); attempt++;
      const sc = Math.max(0, Math.min(10, (+r.grammar || 0) + (+r.content || 0)));
      const showFix = attempt > 1 || test;
      $("#wfb").innerHTML = `<div class="tip pop"><div style="display:flex;gap:16px;align-items:baseline"><span class="big" style="font-size:56px">${sc}/10</span><span><b>Grammar ${+r.grammar}/5</b><br><b>Content ${+r.content}/5</b></span></div>
        <p style="color:var(--ok);font-weight:800">${esc(r.praise)}</p>
        ${(r.errors || []).length ? `<h3 style="margin:10px 0 6px">${showFix ? "Corrections" : "Find and fix these"}</h3>${r.errors.map(e => `<p><span style="text-decoration:line-through;color:var(--bad)">${esc(e.wrong)}</span> · ${esc(e.hint)}${showFix ? `<br><b style="color:var(--ok)">${esc(e.fix)}</b>` : ""}</p>`).join("")}` : `<p><b>No mistakes found. ${esc(T.excellent)}</b></p>`}
        ${showFix ? `<h3 style="margin:10px 0 6px">Corrected version</h3><p style="display:flex;gap:10px;align-items:center">${sayBtns(r.corrected || "", 1)}<i>${esc(r.corrected)}</i></p>` : ""}
        <p class="note">${esc(r.next)}</p></div>`;
      addXP(10 + sc * 2); markDone(uid, "writing");
      if (test) { done && done(sc); return; }
      $("#mk").disabled = false; $("#mk").textContent = attempt === 1 && (r.errors || []).length ? "I've fixed them, mark again" : "Mark again";
    } catch (e) { $("#mk").disabled = false; $("#mk").textContent = "Try marking again"; toast(e?.code === "rate_limited" ? "Claude is busy. Wait a moment." : "Marking didn't work this time."); }
  };
}

/* ---------- tests ---------- */
function saveTest(sk, r) {
  const t = S.tests[sk] || { best: 0, tries: 0, passed: false };
  t.tries++; t.best = Math.max(t.best, r.pct); t.passed = t.passed || r.pass; S.tests[sk] = t; save();
  if (allPassed()) toast(T.congrats);
}
function startTest(sk) {
  const T = "Level 1 test", done = r => saveTest(sk, r);
  if (sk === "vocab") { const ws = pick(C.WORDS, 16); return runQs(ws.map((w, i) => i < 8 ? qWordType(w) : i < 12 ? qWordListen(w) : qWordMC(w, C.WORDS)), { title: T, test: 1, onDone: done }); }
  if (sk === "grammar") return runQs(shuffle([...pick(C.CONJ, 8).map(qConj), ...pick(C.GRAM, 4).map(qGram), ...pick(C.BUILD, 3).map(qBuild)]), { title: T, test: 1, onDone: done });
  if (sk === "listening") { const L = pick(C.LISTEN, 14); return runQs(L.map((l, i) => i < 5 ? qDict(l) : i < 10 ? qGap(l) : qMeaning(l, C.LISTEN)), { title: T, test: 1, onDone: done }); }
  if (sk === "reading") return readStory({ ...C.TEST_STORY, kind: "Unseen text" }, null, 1);
  if (sk === "real") {
    const steps = shuffle(C.SCENES.flatMap(s => s.steps.map(st => ({ ...st, sc: s })))).slice(0, 10);
    return runQs(steps.map(st => st.choices ? (() => { const o = shuffle(st.choices); return { t: "mc", head: st.sc.setting, q: st.npc, en: st.en, opts: o.map(c => c[0]), a: o.findIndex(c => c[1]), say: st.npc }; })()
      : { t: "type", head: st.sc.setting, q: st.npc, en: st.en + " (" + st.type.hint + ")", answers: [st.type.model], keys: st.type.keys, prod: true, say: st.npc }), { title: T, test: 1, onDone: done });
  }
  if (sk === "writing") {
    const ps = pick(C.WRITING, 2), scores = [];
    const next = () => {
      if (scores.length === 2) { const pct = Math.round((scores[0] + scores[1]) / 20 * 100), pass = pct >= 70; saveTest("writing", { pct, pass }); addXP(pass ? 50 : 15);
        return open(T, `<div class="result"><div class="big pop">${pct}%</div><h2 style="margin:14px 0;color:${pass ? "var(--ok)" : "var(--bad)"}">${pass ? esc(T.pass) : "Not yet. You need 70%."}</h2></div><button class="btn wide" data-act="close">Done</button>`, 100); }
      writing(ps[scores.length], null, 1, sc => { if (sc == null) { toast("The writing test needs Claude to mark it."); return; } $("#mk").outerHTML = `<button class="btn wide" id="wn">${scores.length ? "See result" : "Next piece"}</button>`; scores.push(sc); $("#wn").onclick = next; });
    };
    return next();
  }
}

/* ---------- global clicks ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-unit],[data-skill],[data-run],[data-act],[data-test],[data-tip],[data-goal],[data-rate],[data-lang]"); if (!b) return;
  if (b.dataset.lang) { const id = b.dataset.lang; if (id !== cur) { switchCourse(id); location.hash = "home"; render(); } return toast(id === "sv" ? "Nu kör vi: svenska! 🇸🇪" : "¡Vamos con el español! 🇪🇸"); }
  if (b.dataset.unit) return unitMenu(b.dataset.unit);
  if (b.dataset.skill) return skillMenu(b.dataset.skill);
  if (b.dataset.run) return run(b.dataset.run, b.dataset.u);
  if (b.dataset.test) return startTest(b.dataset.test);
  if (b.dataset.tip) return tipView([C.TIPS[+b.dataset.tip]]);
  if (b.dataset.goal) { S.goal = +b.dataset.goal; save(); return render(); }
  if (b.dataset.rate) { S.rate = +b.dataset.rate; save(); render(); return say(T.sample); }
  const a = b.dataset.act;
  if (a === "close") return close();
  if (a === "bcn") return cur === "es" && bcnPreview();
  if (a === "review") return review();
  if (a === "flash") return flashcards();
  if (a === "match") return match();
  if (a === "tables") return verbTables();
  if (a === "wall") return open("Word wall", C.UNITS.map(u => `<h3 style="margin:18px 0 0">${esc(u.name)}</h3>` + wordTiles(C.WORDS.filter(w => w.unit === u.id), "ww-" + u.id)).join(""));
  if (a === "dlg") return dialogues(0);
  if (a === "shadow") return shadow();
  if (a === "chat") return chat();
  if (a === "copybk") { navigator.clipboard?.writeText($("#bk").value).then(() => toast("Backup copied"), () => { $("#bk").select(); toast("Select all and copy"); }); }
  if (a === "restore") { try { const x = JSON.parse($("#bk").value); if (!x.srs) throw 0; S = Object.assign(fresh(), x); save(); render(); toast("Progress restored"); } catch (er) { toast("That code didn't work"); } }
  if (a === "reset") { if (b.dataset.sure) { S = fresh(); save(); render(); toast("Started over"); } else { b.dataset.sure = 1; b.textContent = "Tap again to erase everything"; } }
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && ov.classList.contains("on")) close(); });

render();
/* When hosted as a Home Screen app (not inside Claude), cache everything for offline use */
try { if (window.top === window && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
}
