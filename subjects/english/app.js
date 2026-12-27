// ===== אפליקציית אנגלית =====
const params = new URLSearchParams(location.search);
const KID = getKid(params.get("kid")) || KIDS[0];
document.body.style.setProperty("--accent", KID.color);
document.title = "אנגלית - " + KID.name;

const app = document.getElementById("app");
const STORE_KEY = "progress_" + KID.id + "_english";

const ACTIVITIES = [
  { id: "cards",  name: "כרטיסיות",       icon: "🃏", desc: "מכירים את המילים החדשות" },
  { id: "listen", name: "שומעים ובוחרים", icon: "👂", desc: "שומעים מילה ובוחרים תמונה" },
  { id: "read",   name: "קוראים ובוחרים", icon: "👀", desc: "רואים תמונה ובוחרים מילה" },
  { id: "translate", name: "מה התרגום?",  icon: "🔁", desc: "קוראים מילה ובוחרים תרגום בעברית" },
  { id: "speak",  name: "אומרים בקול",    icon: "🎤", desc: "אומרים את המילה והאתר מקשיב" },
  { id: "spell",  name: "מאייתים",        icon: "✏️", desc: "בונים מילה מאותיות (לא חובה למבחן)", bonus: true },
  { id: "dict",   name: "הכתבה",          icon: "📝", desc: "שומעים, רואים בעברית – וכותבים באנגלית", dictOnly: true },
];
const MAIN_ACTS = ACTIVITIES.filter(a => !a.bonus && !a.dictOnly);
const DICT_ACT = ACTIVITIES.find(a => a.id === "dict");
// המשימות של נושא: בנושאים החדשים יש גם הכתבה
function actsFor(t) { return t && t.dict ? [...MAIN_ACTS, DICT_ACT] : MAIN_ACTS; }
function isArchived(t) { return ARCHIVE_TOPICS.includes(t); }

// ---------- עזרים ----------
function loadProgress() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; }
}
function saveStars(key, stars) {
  const p = loadProgress();
  if (!p[key] || p[key] < stars) { p[key] = stars; localStorage.setItem(STORE_KEY, JSON.stringify(p)); }
}
// שמירת תוצאה של משימה: התוצאה הכי טובה, מתוך כמה, וכמה פעמים תרגלה
function saveResult(key, correct, total) {
  const p = loadProgress();
  const r = p["r:" + key] || { best: 0, total, times: 0 };
  r.best = Math.max(r.best, correct); r.total = total; r.times++; r.last = correct;
  p["r:" + key] = r;
  localStorage.setItem(STORE_KEY, JSON.stringify(p));
  reportTask(KID, "אנגלית", key, taskLabel(key), correct, total);
}
// שם קריא למשימה – לדיווח להורים
function taskLabel(key) {
  const [a, b] = key.split(":");
  if (a === "exam") return "הכנה למבחן: " + ((typeof EXAM_ACTS !== "undefined" && (EXAM_ACTS.find(x => x.id === b) || {}).name) || b);
  const t = ALL_TOPICS.find(x => x.id === a), act = ACTIVITIES.find(x => x.id === b);
  return (t ? t.name : a) + " – " + (act ? act.name : b);
}
function isDone(p, key) { return !!(p["r:" + key] || p[key]); }
// תגית עדינה: מה עשתה ואיך הצליחה
function doneBadge(p, key, kind) {
  if (!isDone(p, key)) return "";
  const r = p["r:" + key];
  let txt = "✅ " + G(KID, "עשית", "עשית") + "!";
  if (kind === "cards") txt = "✅ " + G(KID, "עברת", "עברת") + " על כל המילים";
  else if (kind === "aboutme") txt = "✅ הכרטיס שלך מוכן";
  else if (r) txt = `✅ ${G(KID, "הצלחת", "הצלחת")} ב-${r.best} מתוך ${r.total}`;
  const times = r && r.times > 1 ? `<div class="times">${G(KID, "תרגלת", "תרגלת")} ${r.times} פעמים 💪</div>` : "";
  return `<div class="done-badge">${txt}</div>${times}`;
}
function progressBar(done, total, label) {
  const pct = Math.round(done / total * 100);
  return `<div class="pbar"><div style="width:${pct}%"></div></div>
    <div class="ptext">${done ? `✅ ${done} מתוך ${total} ${label}` : `${total} ${label} מחכות לך`}</div>`;
}
function starsText(n, max = 3) { return "⭐".repeat(n) + "☆".repeat(max - n); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pickOthers(list, correct, n) { return shuffle(list.filter(w => w !== correct)).slice(0, n); }

let voice = null;
function chooseVoice() {
  voice = pickUSFemaleVoice();
}
if ("speechSynthesis" in window) { chooseVoice(); speechSynthesis.onvoiceschanged = chooseVoice; }
function say(text) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US"; u.rate = 0.8; if (voice) u.voice = voice;
  speechSynthesis.speak(u);
}

const SCORED = ["translate", "listen", "read", "speak"]; // איות = בונוס, לא חובה למבחן

// צלילי הצלחה / טעות קצרים (בלי קבצים)
let actx = null;
function beep(ok) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = ok ? [523, 659, 784] : [392, 330];
    notes.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = "triangle"; o.frequency.value = f;
      const t0 = actx.currentTime + i * 0.1;
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(ok ? 0.25 : 0.08, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18);
      o.connect(g).connect(actx.destination); o.start(t0); o.stop(t0 + 0.2);
    });
  } catch {}
}
function confetti() {
  const em = ["🎉", "⭐", "🌟", "🎈", "💖", "✨"];
  for (let i = 0; i < 30; i++) {
    const d = document.createElement("div");
    d.className = "confetti"; d.textContent = em[i % em.length];
    d.style.left = Math.random() * 100 + "vw";
    d.style.animationDelay = Math.random() * 0.6 + "s";
    d.style.fontSize = 1.2 + Math.random() * 1.6 + "rem";
    document.body.appendChild(d); setTimeout(() => d.remove(), 3000);
  }
}
const PRAISE = ["כל הכבוד! 🎉", "מעולה! ⭐", "יופי! 👏", "מצוין! 🌟", G(KID, "את אלופה! 🚀", "אתה אלוף! 🚀"), "וואו, נכון! 💖"];
const praise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];

function h(html) { app.innerHTML = html; }
let SCREEN = 0; // עולה בכל מעבר מסך, כדי שטיימרים ישנים לא יפעלו על מסך חדש

// שורת ניווט: הקודם / הבא
function navRow(q, showNext, last, nextLabel) {
  return `<div class="row nav">
    <button class="btn secondary" id="prevQ" ${q === 0 ? "disabled" : ""}>➡ הקודם</button>
    <button class="btn" id="nextQ" ${showNext ? "" : "hidden"}>${nextLabel || (last ? "סיום 🎉" : "הבא ⬅")}</button>
  </div>`;
}
function topicById(id) { return ALL_TOPICS.find(t => t.id === id); }

// ---------- ניווט ----------
document.getElementById("backBtn").onclick = () => {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (parts.length === 0) location.href = "../../kid.html?id=" + KID.id;
  else if (parts.length === 2 && parts[0] === "topic" && isArchived(topicById(parts[1]))) location.hash = "#/archive";
  else if (parts.length === 1 && parts[0] === "exam") location.hash = "#/archive";
  else { parts.pop(); if (parts.length === 1 && parts[0] === "topic") parts.pop(); location.hash = "#/" + parts.join("/"); }
};
window.addEventListener("hashchange", route);
// כל אלמנט עם data-say מקריא את המילה בלחיצה
app.addEventListener("click", e => { const el = e.target.closest("[data-say]"); if (el) say(el.dataset.say); });

function route() {
  SCREEN++;
  speechSynthesis && speechSynthesis.cancel();
  const [page, topicId, act] = location.hash.replace(/^#\/?/, "").split("/");
  window.scrollTo(0, 0);
  if (page === "abc") return showAlphabet();
  if (page === "archive") return showArchive();
  if (page === "exam") return showExam(topicId);
  if (page === "topic" && topicById(topicId)) {
    const t = topicById(topicId);
    if (act === "cards") return showCards(t);
    if (act === "translate") return showQuiz(t, "translate");
    if (act === "speak") return showSpeak(t);
    if (act === "listen") return showQuiz(t, "listen");
    if (act === "read") return showQuiz(t, "read");
    if (act === "spell") return showSpell(t);
    if (act === "dict" && t.dict) return showDict(t);
    return showTopic(t);
  }
  showMenu();
}

// ---------- תפריט ראשי ----------
// ---------- המסלול: שלבים מסודרים ----------
// שלבים 1-6 = נושאי המילים, שלב 7 = הכנה למבחן
const EXAM_STEP = () => ARCHIVE_TOPICS.length + 1;
function topicProgress(p, t) { return actsFor(t).filter(a => isDone(p, t.id + ":" + a.id)).length; }
function examProgress(p) { return EXAM_ACTS.filter(a => examDone(p, a.id)).length; }

// לאן ממשיכים עכשיו: השלב הראשון שעוד לא הושלם, והמשימה הראשונה בו
function nextTarget(p) {
  for (let i = 0; i < TOPICS.length; i++) {
    const t = TOPICS[i];
    const acts = actsFor(t), a = acts.find(x => !isDone(p, t.id + ":" + x.id));
    if (a) return { href: `#/topic/${t.id}/${a.id}`, label: `שלב ${i + 1}: ${t.name} · ${a.name}`, started: i > 0 || a !== acts[0] };
  }
  return null;
}

// שורת שלב ברשימה
function stepRow({ num, href, icon, title, desc, state, extra }) {
  return `<a class="step ${state}" href="${href}">
    <div class="num">${state === "done" ? "✓" : num}</div>
    <div class="icon">${icon}</div>
    <div class="info">
      <div class="stitle">${title}</div>
      ${desc ? `<div class="sdesc">${desc}</div>` : ""}
    </div>
    <div class="sright">${state === "current" ? '<div class="now">👉 עכשיו</div>' : ""}${extra || ""}</div>
  </a>`;
}
// מצב של כל שורה: done / current (הראשון שלא נעשה) / todo
function withStates(rows) {
  let found = false;
  return rows.map(r => {
    const state = r.done ? "done" : found ? "todo" : (found = true, "current");
    return { ...r, state };
  });
}

function showMenu() {
  const p = loadProgress();
  const total = ALL_TOPICS.length * SCORED.length * 3;
  const got = Object.entries(p).filter(([k, v]) => typeof v === "number" && k.includes(":") && !k.startsWith("exam:") && !k.endsWith(":cards") && !k.endsWith(":spell")).reduce((s, [, v]) => s + v, 0);
  const nx = nextTarget(p);
  const rows = withStates([
    ...TOPICS.map((t, i) => {
      const d = topicProgress(p, t);
      const n = actsFor(t).length;
      return { num: i + 1, href: `#/topic/${t.id}`, icon: t.icon, title: `שלב ${i + 1}: ${t.name}`,
        desc: `${t.words.length} מילים${t.dict ? " · כולל הכתבה 📝" : ""}`, done: d === n, extra: progressBar(d, n, "משימות") };
    }),
  ]);
  h(`
    <div class="hero"><h1>שלום ${KID.name}! 👋</h1><p>אספת ${got} כוכבים ⭐</p></div>
    ${nx ? `<a class="btn continue" href="${nx.href}">${nx.started ? "⬅ ממשיכים מאיפה שעצרנו" : "🚀 מתחילים!"}<small>${nx.label}</small></a>`
         : `<div class="panel" style="margin-bottom:18px"><h2>🏆 ${G(KID, "סיימת", "סיימת")} את כל השלבים!</h2><p>אפשר לחזור לכל שלב ולתרגל שוב</p></div>`}
    <h3 class="section">המסלול שלי</h3>
    <div class="steps">${rows.map(stepRow).join("")}</div>
    <h3 class="section">תוספות</h3>
    <div class="steps">
      <a class="step todo" href="#/archive"><div class="num">🗄️</div><div class="info"><div class="stitle">ארכיון – המילים הקודמות</div><div class="sdesc">כל המילים והתרגולים של יחידה 1, כולל ההכנה למבחן</div></div></a>
      <a class="step todo" href="#/abc"><div class="num">🔤</div><div class="info"><div class="stitle">האותיות</div><div class="sdesc">שומעים את כל האותיות באנגלית</div></div></a>
    </div>
    <div class="parents"><button id="resetBtn">⚙️ להורים: איפוס ההתקדמות</button></div>`);
  document.getElementById("resetBtn").onclick = resetProgress;
}

// ---------- ארכיון: המילים הקודמות ----------
function showArchive() {
  const p = loadProgress();
  const rows = [
    ...ARCHIVE_TOPICS.map((t, i) => { const d = topicProgress(p, t);
      return { num: i + 1, href: `#/topic/${t.id}`, icon: t.icon, title: t.name, desc: `${t.words.length} מילים`,
        state: d === MAIN_ACTS.length ? "done" : "todo", extra: progressBar(d, MAIN_ACTS.length, "משימות") }; }),
    { num: EXAM_STEP(), href: "#/exam", icon: "📝", title: "הכנה למבחן", desc: "כל סוגי השאלות של יחידה 1",
      state: examProgress(p) === EXAM_ACTS.length ? "done" : "todo", extra: progressBar(examProgress(p), EXAM_ACTS.length, "משימות") },
  ];
  h(`
    <div class="hero"><h1>🗄️ ארכיון</h1><p>המילים הקודמות (יחידה 1) – אפשר לחזור ולתרגל מתי ${G(KID, "שתרצי", "שתרצה")}. מה ${G(KID, "שעשית", "שעשית")} נשמר ✨</p></div>
    <div class="steps">${rows.map(stepRow).join("")}</div>`);
}

// איפוס כל ההתקדמות באנגלית של הילד/ה, במכשיר הזה (עם "שאלת הורים" כדי שלא יימחק בטעות)
function resetProgress() {
  const ans = prompt(`איפוס כל ההתקדמות של ${KID.name} באנגלית במכשיר הזה.\nכדי לאשר, כתבו כמה זה 7 × 8:`);
  if (ans === null) return;
  if (ans.trim() !== "56") { alert("התשובה לא נכונה, שום דבר לא נמחק."); return; }
  localStorage.removeItem(STORE_KEY);
  localStorage.removeItem("aboutme_" + KID.id);
  alert("ההתקדמות אופסה ✔️ אפשר להתחיל מחדש משלב 1.");
  route();
}

// ---------- אלפבית ----------
function showAlphabet() {
  h(`
    <div class="hero"><h1>🔤 האותיות</h1><p>לוחצים על אות כדי לשמוע אותה</p></div>
    <div class="row" style="margin-bottom:18px"><button class="btn" id="song">🎵 כל האותיות</button></div>
    <div class="letters en">
      ${ALPHABET.map((L, i) => `
        <button class="letter" data-i="${i}">
          <div class="L">${L}${L.toLowerCase()}</div>
        </button>`).join("")}
    </div>`);
  app.querySelectorAll(".letter").forEach(b => b.onclick = () => {
    say(ALPHABET[b.dataset.i]);
  });
  document.getElementById("song").onclick = () => {
    const btns = app.querySelectorAll(".letter");
    let i = 0;
    const next = () => {
      btns.forEach(x => x.classList.remove("on"));
      if (i >= ALPHABET.length || !location.hash.startsWith("#/abc")) return;
      btns[i].classList.add("on");
      const u = new SpeechSynthesisUtterance(ALPHABET[i]);
      u.lang = "en-US"; u.rate = 0.9; if (voice) u.voice = voice;
      u.onend = () => { i++; setTimeout(next, 150); };
      speechSynthesis.speak(u);
    };
    speechSynthesis.cancel(); next();
  };
}

// ---------- מסך נושא ----------
function showTopic(t) {
  const p = loadProgress();
  const arch = isArchived(t), list = arch ? ARCHIVE_TOPICS : TOPICS;
  const ti = list.indexOf(t), acts = actsFor(t);
  const rows = withStates(acts.map((x, i) => ({
    num: i + 1, href: `#/topic/${t.id}/${x.id}`, icon: x.icon, title: x.name, desc: x.desc,
    done: isDone(p, t.id + ":" + x.id),
    extra: doneBadge(p, t.id + ":" + x.id, x.id === "cards" ? "cards" : ""),
  })));
  const complete = rows.every(r => r.done);
  const next = ti < list.length - 1 ? { href: `#/topic/${list[ti + 1].id}`, label: (arch ? "" : `שלב ${ti + 2}: `) + list[ti + 1].name }
             : arch ? { href: "#/exam", label: "הכנה למבחן" } : { href: "#/", label: "חזרה למסלול" };
  const bonus = ACTIVITIES.filter(x => x.bonus);
  h(`
    <div class="hero"><div class="stage">${arch ? "🗄️ ארכיון" : `שלב ${ti + 1} מתוך ${TOPICS.length}`}</div><h1>${t.icon} ${t.name}</h1><p>${t.words.length} מילים · ${acts.length} משימות, ${G(KID, "עושים", "עושים")} לפי הסדר</p></div>
    ${complete ? `<a class="btn continue" href="${next.href}">🎉 ${G(KID, "סיימת", "סיימת")} את השלב! ממשיכים ⬅<small>${next.label}</small></a>` : ""}
    <div class="steps">${rows.map(stepRow).join("")}</div>
    ${bonus.length ? `<h3 class="section">⭐ בונוס</h3><div class="steps">${bonus.map(x => stepRow({
      num: "⭐", href: `#/topic/${t.id}/${x.id}`, icon: x.icon, title: x.name, desc: x.desc,
      state: isDone(p, t.id + ":" + x.id) ? "done" : "todo", extra: doneBadge(p, t.id + ":" + x.id) })).join("")}</div>` : ""}`);
}

// ---------- כרטיסיות ----------
function showCards(t) {
  let i = 0;
  const draw = () => {
    const w = t.words[i];
    h(`
      <div class="panel flash">
        <div class="progress">${i + 1} / ${t.words.length}</div>
        <div class="pic say" data-say="${w.en}">${w.pic}</div>
        <div class="word en say" data-say="${w.en}">${w.en}</div>
        <div class="heb">${w.he}</div>
        <button class="speak" id="spk">🔊</button>
        <div class="row">
          <button class="btn secondary" id="prev" ${i === 0 ? "disabled" : ""}>➡ הקודם</button>
          <button class="btn" id="next">${i === t.words.length - 1 ? "סיימתי! 🎉" : "הבא ⬅"}</button>
        </div>
      </div>`);
    say(w.en);
    document.getElementById("spk").onclick = () => say(w.en);
    document.getElementById("prev").onclick = () => { if (i > 0) { i--; draw(); } };
    document.getElementById("next").onclick = () => {
      if (i < t.words.length - 1) { i++; draw(); }
      else { saveStars(t.id + ":cards", 1); saveResult(t.id + ":cards", t.words.length, t.words.length); location.hash = "#/topic/" + t.id; }
    };
  };
  draw();
}

// ---------- חידון (שומעים / קוראים) ----------
function showQuiz(t, mode) {
  const val = x => mode === "listen" ? x.pic : mode === "translate" ? x.he : x.en;
  const items = t.words.map(w => ({
    prompt: mode === "listen"
      ? `<button class="speak" data-say="${w.en}" style="width:110px;height:110px;font-size:3.5rem">🔊</button>
         <p>${G(KID, "לחצי על הרמקול, ואז בחרי", "לחץ על הרמקול, ואז בחר")} את התמונה הנכונה</p>`
      : mode === "translate"
      ? `<div class="flash"><div class="word en say" data-say="${w.en}">${w.en} 🔊</div></div><p>מה התרגום בעברית?</p>`
      : `<div class="flash"><div class="pic">${w.pic}</div></div><p>איך אומרים באנגלית?</p>`,
    options: [w, ...pickOthers(t.words, w, 3)].map(val),
    ok: val(w),
    en: mode === "read",
    say: mode === "read" ? null : w.en,
    sayOnRight: mode === "read" ? null : w.en,
    note: mode === "translate" ? `<span class="en say" data-say="${w.en}">${w.en}</span> = ${w.he}` : "",
  }));
  runMC({ items, saveKey: t.id + ":" + mode, back: t, backLabel: "חזרה לנושא", auto: true, choiceClass: mode === "listen" ? "pic" : "" });
}

// ---------- איות ----------
function showSpell(t) {
  const questions = shuffle(t.words.filter(w => /^[a-z]+$/.test(w.en))).slice(0, 6);
  const st = questions.map(w => ({ done: false, tiles: shuffle(w.en.toUpperCase().split("").map(c => ({ c }))) }));
  const scr = SCREEN;
  let q = 0, mistakes = 0, token = 0;
  const go = d => { q += d; q < questions.length ? draw() : finish(); };

  const draw = () => {
    const my = ++token, w = questions[q], s = st[q];
    const target = w.en.toUpperCase().split("");
    let typed = [];
    h(`
      <div class="panel">
        <div class="progress">מילה ${q + 1} / ${questions.length}</div>
        <div class="flash"><div class="pic say" data-say="${w.en}">${w.pic}</div></div>
        <div>${w.he} <button class="speak" data-say="${w.en}" style="width:48px;height:48px;font-size:1.4rem">🔊</button></div>
        <div class="slots en">${target.map(c => `<div class="slot">${s.done ? c : ""}</div>`).join("")}</div>
        <div class="tiles en">${s.tiles.map((x, k) => `<button class="tile" data-k="${k}" ${s.done ? "disabled" : ""}>${x.c}</button>`).join("")}</div>
        <div class="row"><button class="btn secondary" id="undo" ${s.done ? "hidden" : ""}>↩ מחק</button></div>
        <div class="feedback ${s.done ? "ok" : ""}" id="fb">${s.done ? "✅ " + w.en : ""}</div>
        ${navRow(q, s.done, q === questions.length - 1)}
      </div>`);
    if (!s.done) say(w.en);
    const slots = app.querySelectorAll(".slot"), fb = document.getElementById("fb"), nx = document.getElementById("nextQ");
    document.getElementById("prevQ").onclick = () => { if (q > 0) go(-1); };
    nx.onclick = () => go(1);

    app.querySelectorAll(".tile").forEach(b => b.onclick = () => {
      if (s.done) return;
      const x = s.tiles[b.dataset.k];
      if (x.c !== target[typed.length]) {
        mistakes++; s.miss = (s.miss || 0) + 1;
        fb.className = "feedback bad"; fb.textContent = G(KID, "אופס, נסי אות אחרת 🙂", "אופס, נסה אות אחרת 🙂");
        b.animate([{ transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "none" }], 250);
        return;
      }
      typed.push(b);
      b.disabled = true;
      slots[typed.length - 1].textContent = x.c;
      say(x.c.toLowerCase());
      fb.textContent = "";
      if (typed.length === target.length) {
        s.done = true; beep(true);
        fb.className = "feedback ok"; fb.textContent = "כל הכבוד! 🎉";
        nx.hidden = false; document.getElementById("undo").hidden = true;
        setTimeout(() => say(w.en), 400);
        setTimeout(() => { if (my === token && scr === SCREEN) go(1); }, 1800);
      }
    });
    document.getElementById("undo").onclick = () => {
      const b = typed.pop(); if (!b) return;
      b.disabled = false; slots[typed.length].textContent = "";
    };
  };

  const finish = () => {
    const stars = mistakes <= 1 ? 3 : mistakes <= 4 ? 2 : 1;
    saveStars(t.id + ":spell", stars);
    saveResult(t.id + ":spell", st.filter(s => !s.miss).length, questions.length);
    showDone(t, stars, mistakes === 0 ? "בלי אף טעות! 🤩" : `אייתת ${questions.length} מילים באנגלית! 💪`);
  };
  draw();
}

// ---------- מסך סיום ----------
// מה השלב הבא אחרי המשימה הנוכחית
function nextFromHash() {
  const [page, x, y] = location.hash.replace(/^#\/?/, "").split("/");
  if (page === "topic") {
    const t = topicById(x), acts = actsFor(t), i = acts.findIndex(a => a.id === y);
    if (i >= 0 && i < acts.length - 1) return { href: `#/topic/${t.id}/${acts[i + 1].id}`, label: `משימה ${i + 2}: ${acts[i + 1].name}` };
    const arch = isArchived(t), list = arch ? ARCHIVE_TOPICS : TOPICS, ti = list.indexOf(t);
    if (ti < list.length - 1) return { href: `#/topic/${list[ti + 1].id}`, label: (arch ? "" : `שלב ${ti + 2}: `) + list[ti + 1].name };
    return arch ? { href: "#/exam", label: "הכנה למבחן" } : { href: "#/", label: "חזרה למסלול" };
  }
  if (page === "exam") {
    let id = x;
    if (x && x.startsWith("reading-")) {
      const r = +x.split("-")[1];
      if (r < READINGS.length - 1) return { href: `#/exam/reading-${r + 1}`, label: `טקסט ${r + 2}: ${READINGS[r + 1].title}` };
      id = "reading";
    }
    const i = EXAM_ACTS.findIndex(a => a.id === id);
    if (i >= 0 && i < EXAM_ACTS.length - 1) return { href: `#/exam/${EXAM_ACTS[i + 1].id}`, label: `משימה ${i + 2}: ${EXAM_ACTS[i + 1].name}` };
    return { href: "#/archive", label: "חזרה לארכיון" };
  }
  return null;
}

function showDone(t, stars, detail, backLabel) {
  const back = typeof t === "string" ? t : "#/topic/" + t.id;
  const nx = nextFromHash();
  h(`
    <div class="panel">
      <div style="font-size:5rem">🏆</div>
      <h2 style="font-size:2rem;margin:8px 0">כל הכבוד ${KID.name}!</h2>
      <div style="font-size:3rem">${starsText(stars)}</div>
      <p>${detail}</p>
      ${nx ? `<a class="btn continue" href="${nx.href}">לשלב הבא ⬅<small>${nx.label}</small></a>` : ""}
      <div class="row">
        <button class="btn secondary" id="again">🔁 עוד פעם</button>
        <a class="btn secondary" href="${back}">${backLabel || "חזרה לנושא"}</a>
      </div>
    </div>`);
  confetti();
  document.getElementById("again").onclick = () => route();
}

// ---------- אומרים בקול (זיהוי דיבור) ----------
// הסבר להורים איך לאשר מיקרופון - לפי סוג המכשיר
function micHelp(err) {
  const ua = navigator.userAgent;
  const inApp = /FBAN|FBAV|Instagram|WhatsApp|Line\/|; wv\)/i.test(ua);
  const ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  let steps;
  if (inApp) steps = `<li>האתר נפתח בתוך אפליקציה (כמו וואטסאפ), ושם אין גישה למיקרופון.</li>
      <li>לוחצים על ⋮ או על סמל השיתוף ובוחרים <b>"פתיחה בדפדפן"</b> (${ios ? "Safari" : "Chrome"}).</li>`;
  else if (ios) steps = `<li>פותחים את <b>הגדרות</b> ← <b>Safari</b> ← <b>מיקרופון</b>, ובוחרים <b>"שאל"</b> או <b>"אפשר"</b>.</li>
      <li>בהגדרות ← <b>Siri</b> (או "Siri וחיפוש"): מוודאים ש<b>הכתבה (Dictation)</b> מופעלת. בלעדיה זיהוי הדיבור לא עובד באייפון ובאייפד.</li>
      <li>חוזרים לאתר, מרעננים את הדף ולוחצים שוב על המיקרופון. כשנשאלים – לוחצים <b>"אפשר"</b>.</li>`;
  else if (android) steps = `<li>ב-Chrome לוחצים על הסמל שמשמאל לכתובת האתר (🔒 או ⚙️) ← <b>הרשאות</b> ← <b>מיקרופון</b> ← <b>אפשר</b>.</li>
      <li>אם זה לא עוזר: <b>הגדרות הטלפון</b> ← <b>אפליקציות</b> ← <b>Chrome</b> ← <b>הרשאות</b> ← <b>מיקרופון</b> ← <b>אפשר</b>.</li>
      <li>מרעננים את הדף ולוחצים שוב על המיקרופון.</li>`;
  else steps = `<li>לוחצים על הסמל שמשמאל לכתובת האתר (🔒 או ⚙️) ← <b>מיקרופון</b> ← <b>אפשר</b>.</li>
      <li>מרעננים את הדף (F5) ולוחצים שוב על המיקרופון. כשהדפדפן שואל – לוחצים <b>"אפשר"</b>.</li>
      <li>במחשב צריך גם מיקרופון מחובר (באוזניות או מובנה).</li>`;
  return `<div class="michelp"><b>🎤 הדפדפן חסם את המיקרופון. ככה מאשרים (בעזרת הורה):</b><ol>${steps}</ol>
    <div class="muted">בינתיים אפשר ללחוץ "הבא" ולהמשיך – המשימה הזאת לא חובה כדי להתקדם.</div></div>`;
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const SOUNDS_LIKE = {
  we: ["wee", "whee", "oui"], okay: ["ok", "o k", "okey"], come: ["comes", "calm"], park: ["parked", "bark"], game: ["games"],
  warm: ["worm", "wom"], sunny: ["sonny", "sunnie"], "today is ...": ["today is", "today"], play: ["plays", "played"],
  see: ["sea", "c", "si"], need: ["knead", "kneed"], write: ["right", "rite"], meet: ["meat"], week: ["weak"],
  new: ["knew", "nu"], me: ["mi", "mee", "mi"], class: ["glass"], thanks: ["thank you", "thank", "thanx"], fly: ["flies"],
  board: ["bored", "bord"], day: ["dei", "dey"], art: ["aren't", "arts"], math: ["maths", "mat"], talk: ["tok", "tuck"],
  please: ["pleas"], town: ["tone", "towne"], pupil: ["pupils", "people"], favorite: ["favourite"], learn: ["lean"],
};
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
// אחידות להשוואה: אותיות קטנות, בלי גרש/פיסוק/שלוש נקודות, "what is" = "what's"
function enNorm(x) {
  return " " + String(x).toLowerCase().replace(/[’‘`]/g, "'").replace(/'/g, "").replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ").trim().replace(/\bwhat is\b/g, "whats").replace(/\bok\b/g, "okay") + " ";
}
function matches(heard, target) {
  const key = target.toLowerCase();
  target = enNorm(target).trim();
  const ok = [target, ...(SOUNDS_LIKE[key] || [])].map(x => enNorm(x).trim());
  const words = enNorm(heard).trim().split(" ").filter(Boolean);
  const whole = words.join(" ");
  if (ok.some(x => (" " + whole + " ").includes(" " + x + " "))) return true;
  // סלחנות קטנה למילים ארוכות (ילדים לא תמיד מבטאים מושלם)
  return target.length >= 5 && words.some(w => lev(w, target) <= 1);
}

function showSpeak(t) {
  const questions = shuffle(t.words);
  const st = questions.map(() => ({ ok: false, first: null, tries: 0 }));
  const scr = SCREEN;
  let q = 0, token = 0;

  if (!SR) {
    h(`<div class="panel"><div style="font-size:4rem">🎤😕</div>
      <h2>הדפדפן הזה לא יודע להקשיב</h2>
      <p>זיהוי דיבור עובד ב-<b>Chrome</b> (מחשב / אנדרואיד) וב-<b>Safari</b> באייפד / אייפון.</p>
      <a class="btn" href="#/topic/${t.id}">חזרה</a></div>`);
    return;
  }
  const go = d => { q += d; q < questions.length ? draw() : finish(); };

  const draw = () => {
    const my = ++token, w = questions[q], s = st[q];
    h(`
      <div class="panel">
        <div class="progress">מילה ${q + 1} / ${questions.length}</div>
        <div class="flash">
          <div class="pic say" data-say="${w.en}">${w.pic}</div>
          <div class="word en say" data-say="${w.en}">${w.en} 🔊</div>
          <div class="heb">${w.he}</div>
        </div>
        <p>${G(KID, "לחצי על המיקרופון ותגידי", "לחץ על המיקרופון ותגיד")} את המילה באנגלית</p>
        <button class="mic ${s.ok ? "ok" : ""}" id="mic">🎤</button>
        <div class="heard en" id="heard"></div>
        <div id="micHelp"></div>
        <div class="feedback ${s.ok ? "ok" : ""}" id="fb">${s.ok ? "✅ אמרת נכון!" : ""}</div>
        ${navRow(q, true, q === questions.length - 1, s.ok || s.tries ? "" : G(KID, "דלגי ⬅", "דלג ⬅"))}
      </div>`);
    const mic = document.getElementById("mic"), fb = document.getElementById("fb"), heard = document.getElementById("heard");
    document.getElementById("prevQ").onclick = () => { if (q > 0) go(-1); };
    document.getElementById("nextQ").onclick = () => go(1);
    let busy = false;

    mic.onclick = () => {
      if (busy) return;
      speechSynthesis.cancel();
      const r = new SR();
      r.lang = "en-US"; r.maxAlternatives = 5; r.interimResults = false; r.continuous = false;
      busy = true; mic.classList.add("listening"); fb.textContent = ""; heard.textContent = "מקשיב... 👂";
      let got = false;
      r.onresult = e => {
        if (my !== token) return;
        got = true;
        const alts = Array.from(e.results[0]).map(a => a.transcript);
        heard.textContent = "שמעתי: \"" + alts[0] + "\"";
        s.tries++;
        if (alts.some(a => matches(a, w.en))) {
          if (s.first === null) s.first = true;
          const wasOk = s.ok; s.ok = true;
          beep(true); fb.className = "feedback ok"; fb.textContent = praise() + " אמרת נכון!";
          mic.classList.add("ok");
          document.getElementById("nextQ").textContent = q === questions.length - 1 ? "סיום 🎉" : "הבא ⬅";
          if (!wasOk) setTimeout(() => { if (my === token && scr === SCREEN) go(1); }, 1700);
        } else {
          if (s.first === null) s.first = false;
          beep(false); fb.className = "feedback bad";
          fb.textContent = G(KID, "כמעט! תקשיבי ונסי שוב 💪", "כמעט! תקשיב ונסה שוב 💪");
          setTimeout(() => say(w.en), 500);
        }
      };
      r.onerror = e => {
        heard.textContent = "";
        fb.className = "feedback bad";
        if (e.error === "not-allowed" || e.error === "service-not-allowed") {
          fb.textContent = "";
          document.getElementById("micHelp").innerHTML = micHelp(e.error);
          return;
        }
        fb.textContent = e.error === "no-speech" ? G(KID, "לא שמעתי, נסי שוב קצת יותר חזק 🙂", "לא שמעתי, נסה שוב קצת יותר חזק 🙂") : G(KID, "משהו השתבש, נסי שוב", "משהו השתבש, נסה שוב");
      };
      r.onend = () => { busy = false; mic.classList.remove("listening"); if (!got && heard.textContent.startsWith("מקשיב")) heard.textContent = ""; };
      r.start();
    };
  };

  const finish = () => {
    const firstTryOk = st.filter(s => s.first === true).length;
    const ratio = firstTryOk / questions.length;
    const stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
    saveStars(t.id + ":speak", stars);
    saveResult(t.id + ":speak", firstTryOk, questions.length);
    showDone(t, stars, `אמרת נכון בפעם הראשונה ${firstTryOk} מתוך ${questions.length} מילים`);
  };
  draw();
}

// הפעלה - בסוף הקובץ, אחרי שכל ההגדרות נטענו
route();

// ---------- הכתבה: שומעים + רואים בעברית → כותבים באנגלית ----------
function showDict(t) {
  const questions = shuffle(t.words);
  const st = questions.map(() => ({ ok: false, first: null, tries: 0, typed: "" }));
  const scr = SCREEN;
  let q = 0, token = 0;
  const go = d => { q += d; q < questions.length ? draw() : finish(); };
  const hintOf = en => en.replace(/\.\.\./g, "…").split("").map((c, i) => /[a-z]/i.test(c) ? (i === 0 ? c : "_") : c).join(" ").replace(/ {3}/g, "   ");

  const draw = () => {
    const my = ++token, w = questions[q], s = st[q];
    h(`
      <div class="panel">
        <div class="progress">מילה ${q + 1} / ${questions.length}</div>
        <div class="flash">
          <div class="pic">${w.pic}</div>
          <div class="heb" style="font-size:1.6rem;font-weight:700">${w.he}</div>
        </div>
        <button class="speak" id="spk" style="width:64px;height:64px;font-size:1.8rem">🔊</button>
        <p>${G(KID, "כתבי", "כתוב")} את זה באנגלית:</p>
        <input id="ans" class="en dictin" dir="ltr" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"
          value="${s.ok ? w.en.replace(/"/g, "&quot;") : ""}" ${s.ok ? "disabled" : ""} placeholder="...">
        <div class="hint en" id="hint" dir="ltr"></div>
        <div class="row"><button class="btn" id="check" ${s.ok ? "hidden" : ""}>✔️ בדיקה</button></div>
        <div class="feedback ${s.ok ? "ok" : ""}" id="fb">${s.ok ? "✅ " + w.en : ""}</div>
        ${navRow(q, true, q === questions.length - 1, s.ok || s.tries ? "" : G(KID, "דלגי ⬅", "דלג ⬅"))}
      </div>`);
    const inp = document.getElementById("ans"), fb = document.getElementById("fb"), hint = document.getElementById("hint");
    const nx = document.getElementById("nextQ");
    document.getElementById("spk").onclick = () => say(w.en);
    document.getElementById("prevQ").onclick = () => { if (q > 0) go(-1); };
    nx.onclick = () => go(1);
    if (!s.ok) { say(w.en); setTimeout(() => { if (my === token) inp.focus(); }, 300); }
    if (!s.ok && s.tries >= 2) hint.innerHTML = `<span dir="rtl">${G(KID, "העתיקי", "העתק")}:</span> <b>${w.en}</b>`;
    else if (!s.ok && s.tries === 1) hint.textContent = hintOf(w.en);

    const check = () => {
      if (s.ok) return;
      const v = inp.value;
      if (!v.trim()) { inp.focus(); return; }
      s.tries++; s.typed = v;
      if (enNorm(v) === enNorm(w.en)) {
        if (s.first === null) s.first = true;
        s.ok = true; beep(true);
        fb.className = "feedback ok"; fb.textContent = praise() + " " + w.en;
        inp.disabled = true; hint.textContent = ""; document.getElementById("check").hidden = true;
        nx.textContent = q === questions.length - 1 ? "סיום 🎉" : "הבא ⬅";
        setTimeout(() => say(w.en), 300);
        setTimeout(() => { if (my === token && scr === SCREEN) go(1); }, 1900);
      } else {
        if (s.first === null) s.first = false;
        beep(false); fb.className = "feedback bad";
        if (s.tries === 1) { fb.textContent = G(KID, "כמעט! הנה רמז – נסי שוב 💪", "כמעט! הנה רמז – נסה שוב 💪"); hint.textContent = hintOf(w.en); }
        else { fb.textContent = G(KID, "לא נורא! תסתכלי איך כותבים ותעתיקי ✍️", "לא נורא! תסתכל איך כותבים ותעתיק ✍️"); hint.innerHTML = `<span dir="rtl">${G(KID, "העתיקי", "העתק")}:</span> <b>${w.en}</b>`; }
        say(w.en); inp.select();
      }
    };
    document.getElementById("check").onclick = check;
    inp.onkeydown = e => { if (e.key === "Enter") check(); };
  };

  const finish = () => {
    const good = st.filter(s => s.first).length, n = questions.length;
    const stars = good >= n - 1 ? 3 : good >= n / 2 ? 2 : 1;
    saveStars(t.id + ":dict", stars);
    saveResult(t.id + ":dict", good, n);
    const miss = questions.filter((w, i) => !st[i].first);
    showDone(t, stars, `${G(KID, "כתבת", "כתבת")} נכון בפעם הראשונה ${good} מתוך ${n}` +
      (miss.length ? `<br><span style="font-size:.95rem">כדאי לתרגל עוד: <span class="en">${miss.map(w => w.en).join(" · ")}</span></span>` : " 🤩"));
  };
  draw();
}
