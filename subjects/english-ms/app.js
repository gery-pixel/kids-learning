// ===== אנגלית לחטיבת הביניים - תוכנית יומית: אוצר מילים + הבנת הנקרא =====
const params = new URLSearchParams(location.search);
const KID = getKid(params.get("kid")) || getKid("matan");
document.body.style.setProperty("--accent", KID.color);
document.title = "אנגלית - " + KID.name;
const app = document.getElementById("app");
const STORE_KEY = "progress_" + KID.id + "_english_ms";

// ---------- שמירת התקדמות ----------
function load() { try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; } }
function store(p) { localStorage.setItem(STORE_KEY, JSON.stringify(p)); }
function markDone(key) { const p = load(); p[key] = p[key] || { done: true }; store(p); reportTask(KID, "אנגלית", key, taskLabel(key), null, null); }
function saveResult(key, correct, total) {
  const p = load();
  const r = typeof p[key] === "object" && p[key].total ? p[key] : { best: 0, total, times: 0 };
  r.best = Math.max(r.best, correct); r.total = total; r.times++; r.last = correct;
  p[key] = r; store(p);
  reportTask(KID, "אנגלית", key, taskLabel(key), correct, total);
}
// שם קריא למשימה – לדיווח להורים
function taskLabel(key) {
  const [a, id] = key.split(/-(.+)/);
  if (a === "learn") return `לימוד מילים – יום ${id}`;
  if (a === "practice") return `תרגול מילים – יום ${id}`;
  if (a === "review") return `חזרה שבועית – שבוע ${id}`;
  if (a === "dict") return `הכתבה: ${(dictOf(id) || {}).title || id}`;
  if (a === "text") return `הבנת הנקרא: ${(TEXTS[id] || {}).title || id}`;
  return key;
}
const isDone = (p, key) => !!p[key];

// ---------- עזרים ----------
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function h(html) { app.innerHTML = html; window.scrollTo(0, 0); }
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

let voice = null;
function chooseVoice() {
  voice = pickUSFemaleVoice();
}
if ("speechSynthesis" in window) { chooseVoice(); speechSynthesis.onvoiceschanged = chooseVoice; }
function say(text, rate = 0.85) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US"; u.rate = rate; if (voice) u.voice = voice;
  speechSynthesis.speak(u);
}
app.addEventListener("click", e => {
  const el = e.target.closest("[data-say]"); if (el) say(el.dataset.say);
  // מילה מסומנת בקטע: לחיצה פותחת/סוגרת את הפירוש בעברית
  const w = e.target.closest(".vw, .gw");
  app.querySelectorAll(".vw.open, .gw.open").forEach(x => x !== w && x.classList.remove("open"));
  if (w && w.classList.toggle("open") && !w.dataset.say) say(w.textContent);   // מקריא את המילה באנגלית לצד התרגום
});

// ---------- מבנה התוכנית ----------
const dayOf = n => DAYS.find(d => d.day === +n);
const dayOfText = id => DAYS.find(d => d.texts.includes(id));
const WEEKS = [...new Set(DAYS.map(d => d.week))];

function dayTasks(d) {
  const t = [
    { key: `learn-${d.day}`, icon: "📘", zone: "vocab", title: "לומדים 8 מילים חדשות", desc: "קוראים, שומעים ומבינים כל מילה", href: `#/learn/${d.day}` },
    { key: `practice-${d.day}`, icon: "✏️", zone: "vocab", title: "תרגול המילים", desc: "16 שאלות: פירוש המילה + השלמת משפט", href: `#/practice/${d.day}` },
    ...d.texts.map((id, i) => ({ key: `text-${id}`, icon: "📖", zone: "reading",
      title: `הבנת הנקרא${d.texts.length > 1 ? ` – קטע ${i + 1}` : ""}: <span class="en">${TEXTS[id].title}</span>`,
      desc: "קוראים את הקטע ועונים על 6 שאלות", href: `#/text/${id}` })),
  ];
  if (d.review) t.push({ key: `review-${d.review}`, icon: "🔁", zone: "vocab", title: `חזרה שבועית – כל המילים של שבוע ${d.review}`, desc: "20 שאלות על 40 המילים של השבוע", href: `#/review/${d.review}` });
  return t;
}
const allTasks = () => DAYS.flatMap(d => dayTasks(d).map(t => ({ ...t, day: d.day })));
const dayDone = (p, d) => dayTasks(d).every(t => isDone(p, t.key));
const todayDay = p => DAYS.find(d => !dayDone(p, d));

function nextTaskAfter(key) {
  const p = load();
  const list = allTasks();
  const i = list.findIndex(t => t.key === key);
  const cur = list[i];
  const sameDay = list.find(t => t.day === cur.day && !isDone(p, t.key));
  if (sameDay) return { href: sameDay.href, label: "המשימה הבאה ⬅", sub: stripTags(sameDay.title) };
  const nd = dayOf(cur.day + 1);
  if (nd) return { href: `#/day/${nd.day}`, label: `🎉 ${G(KID, "סיימת", "סיימת")} את יום ${cur.day}! ליום הבא ⬅`, sub: `יום ${nd.day}: ${nd.he}` };
  return { href: "#/", label: "🏆 סיימת את כל התוכנית!", sub: "חזרה לדף הראשי" };
}
const stripTags = s => s.replace(/<[^>]+>/g, "");

// תגית תוצאה עדינה
function resultBadge(p, key) {
  const r = p[key];
  if (!r) return "";
  if (!r.total) return `<div class="done-badge">✅ ${G(KID, "עשית", "עשית")}</div>`;
  return `<div class="done-badge">✅ ${r.best} מתוך ${r.total} נכונות</div>` + (r.times > 1 ? `<div class="times">${G(KID, "תרגלת", "תרגלת")} ${r.times} פעמים</div>` : "");
}
function progressBar(done, total, label) {
  return `<div class="pbar"><div style="width:${Math.round(done / total * 100)}%"></div></div><div class="ptext">${done} מתוך ${total} ${label}</div>`;
}
function taskRow(t, num, state, p) {
  return `<a class="step ${state} zone-${t.zone}" href="${t.href}">
    <div class="num">${state === "done" ? "✓" : num}</div>
    <div class="icon">${t.icon}</div>
    <div class="info"><div class="stitle">${t.title}</div><div class="sdesc">${t.desc}</div></div>
    <div class="sright">${state === "current" ? '<div class="now">👉 עכשיו</div>' : ""}${resultBadge(p, t.key)}</div>
  </a>`;
}
function taskList(tasks, p) {
  let found = false;
  return `<div class="steps">${tasks.map((t, i) => {
    const st = isDone(p, t.key) ? "done" : found ? "todo" : (found = true, "current");
    return taskRow(t, i + 1, st, p);
  }).join("")}</div>`;
}

// ---------- ניווט ----------
let lastDay = null;
document.getElementById("backBtn").onclick = () => {
  const [page] = location.hash.replace(/^#\/?/, "").split("/");
  if (!page) location.href = "../../kid.html?id=" + KID.id;
  else if (page === "dict" && location.hash.split("/").length > 3) location.hash = "#/dict/" + location.hash.split("/")[2];
  else if (["learn", "practice", "text", "review"].includes(page) && lastDay) location.hash = "#/day/" + lastDay;
  else location.hash = "#/";
};
window.addEventListener("hashchange", route);

function route() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  const [page, id, sub] = location.hash.replace(/^#\/?/, "").split("/");
  if (page === "dict") return routeDict(id, sub);
  if (page === "day" && dayOf(id)) { lastDay = +id; return showDay(dayOf(id)); }
  if (page === "learn" && dayOf(id)) return showLearn(dayOf(id));
  if (page === "practice" && dayOf(id)) return showPractice(dayOf(id));
  if (page === "review" && WEEKS.includes(+id)) return showReview(+id);
  if (page === "text" && TEXTS[id]) return showText(id);
  if (page === "vocab") return showVocabZone();
  if (page === "reading") return showReadingZone();
  showHome();
}

// ---------- דף ראשי ----------
function weekStats(p, w) {
  const days = DAYS.filter(d => d.week === w);
  const texts = days.flatMap(d => d.texts);
  return {
    days: days.filter(d => dayDone(p, d)).length, nDays: days.length,
    texts: texts.filter(id => isDone(p, "text-" + id)).length, nTexts: texts.length,
    words: days.filter(d => isDone(p, "practice-" + d.day)).length * 8, nWords: days.length * 8,
  };
}
function showHome() {
  const p = load();
  const today = todayDay(p);
  h(`
    <div class="hero"><h1>שלום ${KID.name}! 👋</h1><p>אנגלית · כיתה ${KID.grade} · ${DAYS.length} ימי תרגול, ${Object.keys(TEXTS).length} קטעי קריאה, ${DAYS.length * 8} מילים</p></div>

    ${dictCard(p)}

    ${today ? `
    <div class="panel today">
      <div class="today-head">
        <div><div class="stage">שבוע ${today.week} · יום ${today.day}</div>
        <h2>📅 המשימות להיום: ${today.icon} ${today.he} <span class="en muted">(${today.theme})</span></h2></div>
      </div>
      <p class="how">${G(KID, "עשי", "עשה")} את המשימות לפי הסדר: קודם לומדים את המילים, אחר כך מתרגלים, ובסוף קוראים ועונים על השאלות.</p>
      ${taskList(dayTasks(today), p)}
    </div>` : `<div class="panel today"><h2>🏆 ${G(KID, "סיימת", "סיימת")} את כל התוכנית!</h2><p>אפשר לחזור לכל יום ולתרגל שוב. תוכנית חדשה בקרוב.</p></div>`}

    <h3 class="section">ההתקדמות שלי</h3>
    <div class="weeks">
      ${WEEKS.map(w => { const s = weekStats(p, w); return `
        <div class="weekbox">
          <div class="wtitle">שבוע ${w}</div>
          <div class="wrow"><span>📅 ימים</span>${progressBar(s.days, s.nDays, "ימים")}</div>
          <div class="wrow"><span>📖 קטעי קריאה</span>${progressBar(s.texts, s.nTexts, "קטעים")}</div>
          <div class="wrow"><span>📘 מילים</span>${progressBar(s.words, s.nWords, "מילים")}</div>
        </div>`; }).join("")}
    </div>

    <h3 class="section">שני המתחמים</h3>
    <div class="zones">
      <a class="zone vocab" href="#/vocab"><div class="big">📘</div><div class="title">מתחם אוצר מילים</div><div class="sub">כל המילים לפי ימים, לימוד ותרגול</div></a>
      <a class="zone reading" href="#/reading"><div class="big">📖</div><div class="title">מתחם הבנת הנקרא</div><div class="sub">כל ${Object.keys(TEXTS).length} הקטעים, לפי שבועות</div></a>
    </div>

    <h3 class="section">התוכנית המלאה – לפי ימים</h3>
    ${WEEKS.map(w => `
      <div class="weekhead">שבוע ${w}</div>
      <div class="steps">${DAYS.filter(d => d.week === w).map(d => {
        const tasks = dayTasks(d), n = tasks.filter(t => isDone(p, t.key)).length;
        const st = n === tasks.length ? "done" : today && d.day === today.day ? "current" : "todo";
        return `<a class="step ${st}" href="#/day/${d.day}">
          <div class="num">${st === "done" ? "✓" : d.day}</div><div class="icon">${d.icon}</div>
          <div class="info"><div class="stitle">יום ${d.day}: ${d.he}</div>
            <div class="sdesc">8 מילים · ${d.texts.length === 1 ? "קטע קריאה אחד" : d.texts.length + " קטעי קריאה"}${d.review ? " · חזרה שבועית" : ""}</div></div>
          <div class="sright">${st === "current" ? '<div class="now">👉 היום</div>' : ""}${progressBar(n, tasks.length, "משימות")}</div>
        </a>`; }).join("")}</div>`).join("")}

    <div class="parents"><button id="resetBtn">⚙️ להורים: איפוס ההתקדמות</button></div>`);
  document.getElementById("resetBtn").onclick = () => {
    const ans = prompt(`איפוס כל ההתקדמות של ${KID.name} באנגלית במכשיר הזה.\nכדי לאשר, כתבו כמה זה 7 × 8:`);
    if (ans === null) return;
    if (ans.trim() !== "56") { alert("התשובה לא נכונה, שום דבר לא נמחק."); return; }
    localStorage.removeItem(STORE_KEY); alert("ההתקדמות אופסה ✔️"); route();
  };
}

// ---------- דף יום ----------
function showDay(d) {
  const p = load();
  const nd = dayOf(d.day + 1);
  h(`
    <div class="hero"><div class="stage">שבוע ${d.week} · יום ${d.day} מתוך ${DAYS.length}</div>
      <h1>${d.icon} ${d.he}</h1><p class="en">${d.theme}</p></div>
    <p class="how">${G(KID, "עשי", "עשה")} את המשימות לפי הסדר. כל משימה שמסיימים מסומנת ב-✅ עם התוצאה.</p>
    ${taskList(dayTasks(d), p)}
    ${dayDone(p, d) && nd ? `<a class="btn continue" href="#/day/${nd.day}">🎉 היום הושלם! ליום הבא ⬅<small>יום ${nd.day}: ${nd.he}</small></a>` : ""}`);
}

// ---------- לימוד מילים ----------
function boldWord(ex, w) { return esc(ex).replace(new RegExp(`\\b(${w})\\b`, "i"), "<b>$1</b>"); }
function showLearn(d) {
  lastDay = lastDay || d.day;
  h(`
    <div class="hero"><div class="stage">יום ${d.day} · משימה 1</div><h1>📘 לומדים מילים: ${d.he}</h1></div>
    <div class="panel instr">
      <b>מה עושים?</b> ${G(KID, "קראי", "קרא")} כל מילה, את התרגום ואת המשפט לדוגמה. ${G(KID, "לחצי", "לחץ")} על 🔊 כדי לשמוע איך אומרים.
      כשנראה ${G(KID, "לך", "לך")} שאת המילים ${G(KID, "את מכירה", "אתה מכיר")} – ${G(KID, "לחצי", "לחץ")} על "סיימתי ללמוד" בתחתית.
    </div>
    <div class="wordlist">
      ${d.words.map((w, i) => `
        <div class="wordrow">
          <div class="wnum">${i + 1}</div>
          <div class="wmain">
            <div class="wen en"><button class="sp" data-say="${esc(w.en)}">🔊</button> ${w.en} <span class="pos">${POS[w.pos] || ""}</span></div>
            <div class="whe">${w.he}</div>
            <div class="wex en"><button class="sp small" data-say="${esc(w.ex)}">🔊</button> ${boldWord(w.ex, w.en)}</div>
          </div>
        </div>`).join("")}
    </div>
    <div class="row"><button class="btn" id="doneLearn">✔ סיימתי ללמוד – לתרגול ⬅</button></div>`);
  document.getElementById("doneLearn").onclick = () => {
    markDone(`learn-${d.day}`);
    location.hash = `#/practice/${d.day}`;
  };
}

// ---------- דף שאלות כללי (worksheet) ----------
// cfg: { key, head, instr, sections:[{title, instr, qs:[{q, opts, ok, he, tf, say}]}], open:{q, model}, before }
function showSheet(cfg) {
  const qs = cfg.sections.flatMap(s => s.qs);
  const answers = {};
  let n = 0;
  const qHtml = q => {
    const i = n++;
    return `<div class="q" id="q${i}">
      <div class="qn">${i + 1}</div>
      <div class="qbody">
        ${q.tf ? `<div class="qtag">True or False? – נכון או לא נכון?</div>` : ""}
        <div class="qt en">${q.q}${q.say ? ` <button class="sp small" data-say="${esc(q.say)}">🔊</button>` : ""}</div>
        <div class="opts ${q.he ? "he" : "en"}">${q.opts.map((o, k) => `<button class="opt" data-i="${i}" data-k="${k}">${esc(o)}</button>`).join("")}</div>
        <div class="qfb" id="fb${i}"></div>
      </div></div>`;
  };
  const sheet = `
    <div class="sheet">
      <div id="resultTop"></div>
      ${cfg.sections.map(s => `
        <div class="sec">
          ${s.title ? `<h3>${s.title}</h3>` : ""}
          ${s.instr ? `<div class="secinstr">${s.instr}</div>` : ""}
          ${s.qs.map(qHtml).join("")}
        </div>`).join("")}
      ${cfg.open ? `
        <div class="sec open">
          <h3>שאלה פתוחה</h3>
          <div class="secinstr">${G(KID, "כתבי", "כתוב")} תשובה קצרה באנגלית (משפט אחד או שניים). אחרי הבדיקה תופיע תשובה לדוגמה, ו${G(KID, "תוכלי", "תוכל")} להשוות.</div>
          <div class="qt en">${cfg.open.q}</div>
          <textarea id="openAns" class="en" rows="3" placeholder="Write your answer here..."></textarea>
          <div id="openModel"></div>
        </div>` : ""}
      <div class="checkbar"><div id="missing" class="missing"></div><button class="btn" id="checkBtn">✔ בדיקת התשובות</button></div>
      <div id="resultBottom"></div>
    </div>`;
  h(`${cfg.head}${cfg.instr ? `<div class="panel instr">${cfg.instr}</div>` : ""}${cfg.before ? cfg.before(sheet) : sheet}`);

  app.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    if (b.closest(".sheet").classList.contains("checked")) return;
    const i = +b.dataset.i;
    answers[i] = +b.dataset.k;
    app.querySelectorAll(`.opt[data-i="${i}"]`).forEach(x => x.classList.toggle("sel", x === b));
    document.getElementById("q" + i).classList.remove("missing-q");
    if (!qs[i].he && !qs[i].tf) say(qs[i].opts[answers[i]], 0.95);
  });

  document.getElementById("checkBtn").onclick = () => {
    const miss = qs.map((_, i) => i).filter(i => answers[i] === undefined);
    if (miss.length) {
      miss.forEach(i => document.getElementById("q" + i).classList.add("missing-q"));
      document.getElementById("missing").textContent = `נשארו עוד ${miss.length} שאלות בלי תשובה (מסומנות בצהוב)`;
      document.getElementById("q" + miss[0]).scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    let right = 0;
    qs.forEach((q, i) => {
      const okK = q.opts.indexOf(q.ok);
      const good = answers[i] === okK;
      if (good) right++;
      app.querySelectorAll(`.opt[data-i="${i}"]`).forEach((x, k) => {
        if (k === okK) x.classList.add("right");
        else if (k === answers[i]) x.classList.add("wrong");
      });
      document.getElementById("fb" + i).innerHTML = good ? `<span class="ok">✅ נכון</span>`
        : `<span class="bad">✗ התשובה הנכונה: <b class="${q.he ? "" : "en"}">${esc(q.ok)}</b></span>`;
    });
    app.querySelector(".sheet").classList.add("checked");
    document.getElementById("checkBtn").remove(); document.getElementById("missing").remove();
    if (cfg.open) {
      document.getElementById("openAns").readOnly = true;
      document.getElementById("openModel").innerHTML = `<div class="model"><b>תשובה לדוגמה:</b> <span class="en">${esc(cfg.open.model)}</span>
        <div class="muted">${G(KID, "השווי", "השווה")} ${G(KID, "לתשובה שלך", "לתשובה שלך")}: האם ${G(KID, "כתבת", "כתבת")} את אותם פרטים?</div></div>`;
    }
    saveResult(cfg.key, right, qs.length);
    const pct = right / qs.length;
    const msg = pct === 1 ? "מושלם! 🏆" : pct >= 0.8 ? "מצוין! 💪" : pct >= 0.6 ? "יפה מאוד! 👍" : `כל הכבוד על ההשקעה – כדאי ${G(KID, "לעבור", "לעבור")} שוב על השאלות המסומנות`;
    const nx = nextTaskAfter(cfg.key);
    const box = `<div class="result">
      <div class="score">${right} / ${qs.length}</div>
      <div><b>${msg}</b><br>${G(KID, "ענית", "ענית")} נכון על ${right} מתוך ${qs.length} שאלות.</div>
      <div class="row">
        <a class="btn continue" href="${nx.href}">${nx.label}<small>${nx.sub}</small></a>
      </div>
      <div class="row"><button class="btn secondary again">🔁 לנסות שוב</button></div>
    </div>`;
    document.getElementById("resultTop").innerHTML = box;
    document.getElementById("resultBottom").innerHTML = box;
    app.querySelectorAll(".again").forEach(b => b.onclick = () => route());
    document.getElementById("resultTop").scrollIntoView({ behavior: "smooth" });
  };
}

// ---------- תרגול מילים של יום ----------
function wordQs(words, pool) {
  // חלק א: מילה -> פירוש בעברית ; חלק ב: השלמת משפט
  const A = shuffle(words).map(w => ({
    q: `<b>${w.en}</b>`, say: w.en, he: true, ok: w.he,
    opts: shuffle([w.he, ...shuffle(pool.filter(x => x !== w)).slice(0, 3).map(x => x.he)]),
  }));
  const B = shuffle(words).map(w => ({
    q: esc(w.ex).replace(new RegExp(`\\b${w.en}\\b`, "i"), "<span class='blank'>________</span>"),
    ok: w.en, opts: shuffle([w.en, ...shuffle(pool.filter(x => x !== w)).slice(0, 3).map(x => x.en)]),
  }));
  return { A, B };
}
function showPractice(d) {
  const { A, B } = wordQs(d.words, d.words);
  showSheet({
    key: `practice-${d.day}`,
    head: `<div class="hero"><div class="stage">יום ${d.day} · משימה 2</div><h1>✏️ תרגול מילים: ${d.he}</h1></div>`,
    instr: `<b>מה עושים?</b> ${G(KID, "עני", "ענה")} על כל השאלות, ואז ${G(KID, "לחצי", "לחץ")} על "בדיקת התשובות" בתחתית. אפשר לחזור <a href="#/learn/${d.day}">לרשימת המילים</a> בכל רגע.`,
    sections: [
      { title: "חלק א': מה הפירוש?", instr: `${G(KID, "בחרי", "בחר")} את הפירוש הנכון בעברית למילה באנגלית.`, qs: A },
      { title: "חלק ב': השלמת משפטים", instr: `${G(KID, "בחרי", "בחר")} את המילה שמשלימה את המשפט.`, qs: B },
    ],
  });
}

// ---------- חזרה שבועית ----------
function showReview(w) {
  const pool = DAYS.filter(d => d.week === w).flatMap(d => d.words);
  const picked = shuffle(pool).slice(0, 20);
  const half = picked.length / 2;
  const A = picked.slice(0, half).map(x => ({
    q: x.he, ok: x.en, opts: shuffle([x.en, ...shuffle(pool.filter(y => y !== x)).slice(0, 3).map(y => y.en)]),
  }));
  const B = wordQs(picked.slice(half), pool).B;
  showSheet({
    key: `review-${w}`,
    head: `<div class="hero"><div class="stage">שבוע ${w} · חזרה</div><h1>🔁 חזרה שבועית – שבוע ${w}</h1><p>20 שאלות מתוך כל 40 המילים של השבוע</p></div>`,
    instr: `<b>מה עושים?</b> ${G(KID, "עני", "ענה")} על כל השאלות ו${G(KID, "לחצי", "לחץ")} על "בדיקת התשובות". כל פעם השאלות מתחלפות, אז כדאי לחזור על החזרה כמה פעמים.`,
    sections: [
      { title: "חלק א': איך אומרים באנגלית?", instr: `${G(KID, "בחרי", "בחר")} את המילה באנגלית שמתאימה לתרגום.`, qs: A },
      { title: "חלק ב': השלמת משפטים", instr: `${G(KID, "בחרי", "בחר")} את המילה שמשלימה את המשפט.`, qs: B },
    ],
  });
}

// ---------- הבנת הנקרא ----------
function highlightWords(text, words, gloss = {}, skip = []) {
  // מעבר אחד על הטקסט: מילים מאוצר המילים (גם עם סיומות) ומילים מהמילון הקטן של הקטע.
  // לחיצה על מילה מראה את הפירוש בעברית (ומילת אוצר מילים גם מושמעת).
  // מילה שיש עליה שאלת "the word ... means" לא מסומנת – כדי לא לגלות את התשובה.
  const ok = w => !skip.some(s => s.startsWith(w.toLowerCase()) || w.toLowerCase().startsWith(s));
  const map = {};
  Object.entries(gloss).filter(([k]) => ok(k)).forEach(([k, he]) => map[k.toLowerCase()] = { he });
  words.filter(w => ok(w.en)).forEach(w => map[w.en.toLowerCase()] = { he: w.he, say: w.en });
  const keys = Object.keys(map);
  if (!keys.length) return esc(text);
  const alt = keys.sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  return esc(text).replace(new RegExp(`\\b(${alt})(s|es|d|ed|ing)?\\b`, "gi"), (m, base) => {
    const w = map[base.toLowerCase()];
    return w.say ? `<span class="vw" data-say="${w.say}" data-he="${esc(w.he)}">${m}</span>` : `<span class="gw" data-he="${esc(w.he)}">${m}</span>`;
  });
}
function showText(id) {
  const T = TEXTS[id], d = dayOfText(id);
  if (d) lastDay = lastDay || d.day;
  const idx = d.texts.indexOf(id);
  const fullText = T.paras.join("\n");
  const skipWords = T.qs.map(q => (q.q.match(/the word \"([^\"]+)\"/i) || [])[1]).filter(Boolean).map(w => w.toLowerCase());
  showSheet({
    key: `text-${id}`,
    head: `<div class="hero"><div class="stage">יום ${d.day} · הבנת הנקרא${d.texts.length > 1 ? ` – קטע ${idx + 1} מתוך ${d.texts.length}` : ""}</div>
      <h1>📖 <span class="en">${T.title}</span></h1></div>`,
    instr: `<b>מה עושים?</b> 1. ${G(KID, "קראי", "קרא")} את הקטע עד הסוף. 2. ${G(KID, "עני", "ענה")} על 5 השאלות ועל השאלה הפתוחה. 3. ${G(KID, "לחצי", "לחץ")} על "בדיקת התשובות".
      <br><small>מילים קשות מסומנות בקטע – לחיצה על מילה מראה את הפירוש שלה בעברית. מילים מאוצר המילים (בצהוב) גם מושמעות.</small>`,
    before: sheet => `<div class="readwrap">
      <div class="textbox">
        <div class="ttype en">${T.type}</div>
        <h2 class="en">${T.title}</h2>
        ${T.paras.map((pp, i) => `<p class="en"><span class="pnum">${i + 1}</span>${highlightWords(pp, DAYS.filter(x => x.day <= d.day).flatMap(x => x.words), GLOSS[id] || {}, skipWords)}</p>`).join("")}
        <button class="btn secondary" id="readAloud">🔊 הקראת הקטע</button>
      </div>
      <div class="qside">${sheet}</div>
    </div>`,
    sections: [{ title: "שאלות", instr: `${G(KID, "בחרי", "בחר")} תשובה אחת בכל שאלה. מספרי הפסקאות מופיעים בקטע.`,
      qs: T.qs.map(q => ({ ...q, ok: q.opts[0], opts: q.tf ? ["True", "False"] : shuffle(q.opts) })) }],
    open: T.open,
  });
  let reading = false;
  const ra = document.getElementById("readAloud");
  ra.onclick = () => {
    if (reading) { speechSynthesis.cancel(); reading = false; ra.textContent = "🔊 הקראת הקטע"; return; }
    say(fullText.replace(/•/g, ""), 0.85); reading = true; ra.textContent = "⏹ עצירה";
  };
}

// ---------- מתחם אוצר מילים ----------
function showVocabZone() {
  const p = load();
  h(`
    <div class="hero"><h1>📘 מתחם אוצר מילים</h1><p>${DAYS.length * 8} מילים, 8 בכל יום</p></div>
    ${WEEKS.map(w => `
      <div class="weekhead">שבוע ${w}</div>
      <div class="steps">
        ${DAYS.filter(d => d.week === w).map(d => {
          const st = isDone(p, `practice-${d.day}`) ? "done" : "todo";
          return `<div class="step ${st}">
            <div class="num">${st === "done" ? "✓" : d.day}</div><div class="icon">${d.icon}</div>
            <div class="info"><div class="stitle">יום ${d.day}: ${d.he}</div>
              <div class="sdesc en">${d.words.map(x => x.en).join(", ")}</div></div>
            <div class="sright">
              <a class="btn small secondary" href="#/learn/${d.day}">📘 לימוד</a>
              <a class="btn small" href="#/practice/${d.day}">✏️ תרגול</a>
              ${resultBadge(p, `practice-${d.day}`)}
            </div></div>`; }).join("")}
        <a class="step ${isDone(p, `review-${w}`) ? "done" : "todo"}" href="#/review/${w}">
          <div class="num">🔁</div><div class="info"><div class="stitle">חזרה שבועית – שבוע ${w}</div><div class="sdesc">20 שאלות מכל המילים של השבוע</div></div>
          <div class="sright">${resultBadge(p, `review-${w}`)}</div></a>
      </div>`).join("")}`);
}

// ---------- מתחם הבנת הנקרא ----------
function showReadingZone() {
  const p = load();
  h(`
    <div class="hero"><h1>📖 מתחם הבנת הנקרא</h1><p>${Object.keys(TEXTS).length} קטעים · 7 קטעים בכל שבוע</p></div>
    ${WEEKS.map(w => {
      const ids = DAYS.filter(d => d.week === w).flatMap(d => d.texts);
      const done = ids.filter(id => isDone(p, "text-" + id)).length;
      return `
      <div class="weekhead">שבוע ${w} <span class="muted">· ${G(KID, "קראת", "קראת")} ${done} מתוך ${ids.length} קטעים</span></div>
      <div class="steps">${ids.map((id, i) => {
        const d = dayOfText(id), st = isDone(p, "text-" + id) ? "done" : "todo";
        return `<a class="step ${st}" href="#/text/${id}">
          <div class="num">${st === "done" ? "✓" : i + 1}</div>
          <div class="info"><div class="stitle en">${TEXTS[id].title}</div><div class="sdesc">יום ${d.day} · <span class="en">${TEXTS[id].type}</span></div></div>
          <div class="sright">${resultBadge(p, "text-" + id)}</div></a>`; }).join("")}</div>`; }).join("")}`);
}

route();
