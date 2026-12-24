// ===== עברית – אתגרי קריאה: הבנת הנקרא והסקת מסקנות =====
const params = new URLSearchParams(location.search);
const KID = getKid(params.get("kid")) || getKid("yael");
document.body.style.setProperty("--accent", KID.color);
document.title = "עברית - " + KID.name;
const app = document.getElementById("app");
const STORE_KEY = "progress_" + KID.id + "_hebrew";
const POINTS = { mc: 1, tf: 1, order: 1, open: 2 };

function load() { try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; } }
function store(p) { localStorage.setItem(STORE_KEY, JSON.stringify(p)); }
function h(html) { app.innerHTML = html; window.scrollTo(0, 0); }
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const today = () => new Date().toISOString().slice(0, 10);
const maxPts = C => C.qs.reduce((s, q) => s + POINTS[q.t], 0);

function confetti() {
  const em = ["🎉", "⭐", "🌟", "📚", "💖", "✨"];
  for (let i = 0; i < 30; i++) {
    const d = document.createElement("div");
    d.className = "confetti"; d.textContent = em[i % em.length];
    d.style.left = Math.random() * 100 + "vw"; d.style.animationDelay = Math.random() * .6 + "s";
    d.style.fontSize = 1.2 + Math.random() * 1.6 + "rem";
    document.body.appendChild(d); setTimeout(() => d.remove(), 3000);
  }
}

// ---------- הקראה בעברית ----------
let heVoice = null;
function pickHeVoice() { if ("speechSynthesis" in window) heVoice = speechSynthesis.getVoices().find(v => /^he|^iw/i.test(v.lang)) || null; }
if ("speechSynthesis" in window) { pickHeVoice(); speechSynthesis.onvoiceschanged = pickHeVoice; }
let reading = false;
function readAloud(text, btn) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  if (reading) { reading = false; if (btn) btn.textContent = "🔊 להקשיב לטקסט"; return; }
  const parts = text.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF•]/gu, "").split(/\n+/).filter(s => s.trim());
  reading = true; if (btn) btn.textContent = "⏹ לעצור";
  let i = 0;
  const next = () => {
    if (!reading || i >= parts.length) { reading = false; if (btn) btn.textContent = "🔊 להקשיב לטקסט"; return; }
    const u = new SpeechSynthesisUtterance(parts[i++]);
    u.lang = "he-IL"; u.rate = .9; if (heVoice) u.voice = heVoice;
    u.onend = next; u.onerror = () => { reading = false; if (btn) btn.textContent = "🔊 להקשיב לטקסט"; };
    speechSynthesis.speak(u);
  };
  next();
}
window.addEventListener("hashchange", () => { reading = false; if ("speechSynthesis" in window) speechSynthesis.cancel(); stopDictate(); });

// ---------- הכתבה קולית לתשובה פתוחה ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let dict = null;
function stopDictate() { if (dict) { const d = dict; dict = null; try { d.stop(); } catch {} } }
function dictate(ta, btn) {
  if (dict) { stopDictate(); btn.classList.remove("on"); btn.textContent = "🎤 להגיד בקול"; return; }
  const r = new SR(); dict = r;
  r.lang = "he-IL"; r.continuous = true; r.interimResults = true;
  const base = ta.value.trim();
  let fin = "";
  r.onresult = e => {
    let inter = "";
    for (let k = e.resultIndex; k < e.results.length; k++) {
      if (e.results[k].isFinal) fin += " " + e.results[k][0].transcript; else inter += e.results[k][0].transcript;
    }
    ta.value = (base + " " + fin + " " + inter).replace(/\s+/g, " ").trim();
  };
  r.onerror = e => { if (e.error === "not-allowed" || e.error === "service-not-allowed") alert("צריך לאשר גישה למיקרופון בדפדפן. אפשר גם לכתוב 🙂"); };
  r.onend = () => { if (dict === r) { try { r.start(); } catch { dict = null; } } else { btn.classList.remove("on"); btn.textContent = "🎤 להגיד בקול"; } };
  try { r.start(); } catch { dict = null; return; }
  btn.classList.add("on"); btn.textContent = "⏹ סיימתי לדבר";
}

// ---------- בדיקת תשובה פתוחה ----------
// בודקים אילו רעיונות מרכזיים מופיעים בתשובה (לפי מילים ושורשים), אם יש משפט שלם ואם יש נימוק.
const heNorm = s => " " + String(s).replace(/[\u0591-\u05C7]/g, "").replace(/[ךםןףץ]/g, c => ({ ך: "כ", ם: "מ", ן: "נ", ף: "פ", ץ: "צ" })[c])
  .replace(/[^\u05D0-\u05EAa-z0-9]+/gi, " ").toLowerCase().trim() + " ";
const REASON = /(^| )(כי|בגלל|מפני|לכן|כדי|שכן|ככה|מכיוון)( |$)/;
function checkOpen(q, text) {
  const t = heNorm(text), words = t.trim().split(" ").filter(Boolean).length;
  if (words < 3) return { level: "short" };
  if (q.opinion) {
    const reason = REASON.test(t) || q.creative;
    const full = words >= (q.creative ? 6 : 6) && reason;
    return { level: full ? "full" : "part", words, reason };
  }
  // מילת מפתח נספרת רק בתחילת מילה (אפשר עם אותיות שימוש: ו, ה, ב, ל, ש, כ, מ) – כדי ש"חם" לא יימצא בתוך "נחמד"
  const has = k => new RegExp(" (ו|ה|ב|ל|ש|כ|מ|וה|וב|ול|וש|שה|שב|של|כש|מה|לה|בה)?" + heNorm(k).trim()).test(t);
  const got = q.ideas.filter(idea => idea.k.some(has));
  const miss = q.ideas.filter(i => !got.includes(i));
  const level = got.length >= q.need ? "full" : got.length ? "part" : "none";
  return { level, got, miss, words };
}
const LEVEL_PTS = { full: 2, part: 1, none: 0 };

// ---------- ניווט ----------
document.getElementById("backBtn").onclick = () => {
  if (!location.hash || location.hash === "#/") location.href = "../../kid.html?id=" + KID.id;
  else location.hash = "#/";
};
window.addEventListener("hashchange", route);
function route() {
  const [page, id] = location.hash.replace(/^#\/?/, "").split("/");
  const C = CHALLENGES.find(c => c.id === id);
  if (page === "c" && C) return showChallenge(C);
  showHome();
}

// ---------- דף ראשי ----------
function showHome() {
  const p = load();
  const doneN = CHALLENGES.filter(c => p[c.id]).length;
  const cur = CHALLENGES.find(c => !p[c.id]);
  const sk = skillTotals(p);
  h(`<div class="hero"><h1>שלום ${KID.name}! 📖</h1><p>עברית · כיתה ${KID.grade} · <b>אתגרי קריאה</b> – ${G(KID, "קוראת", "קורא")}, ${G(KID, "חושבת", "חושב")} ו${G(KID, "מגלה", "מגלה")}</p></div>
    <div class="panel intro">
      <div class="introrow"><div class="introbig">🕵️‍♀️</div><div>
        <b>${G(KID, "את בלשית", "אתה בלש")} של מילים!</b> בכל אתגר יש סיפור, מידע או שיר, ואחריו 6 שאלות:
        חלק עם תשובות לבחירה, וחלק ${G(KID, "שאת כותבת", "שאתה כותב")} במילים ${G(KID, "שלך", "שלך")} (אפשר גם להגיד בקול 🎤).
        ${G(KID, "התשובה לא כתובה? חפשי רמזים בטקסט", "התשובה לא כתובה? חפש רמזים בטקסט")} – זאת הסקת מסקנות! 🧠</div></div>
      <div class="pbar"><div style="width:${doneN * 10}%"></div></div><div class="ptext center">${doneN} מתוך ${CHALLENGES.length} אתגרים</div>
    </div>
    <div class="steps">${CHALLENGES.map((c, i) => {
      const r = p[c.id], st = r ? "done" : c === cur ? "current" : "todo";
      return `<a class="step ${st}" href="#/c/${c.id}">
        <div class="num">${r ? "✓" : i + 1}</div><div class="icon">${c.icon}</div>
        <div class="info"><div class="stitle">${c.title}</div><div class="sdesc">${c.type} · 6 שאלות</div></div>
        <div class="sright">${st === "current" ? '<div class="now">👉 עכשיו</div>' : ""}${r ? `<div class="stars">${starsFor(r.best, r.total)}</div>` : ""}</div></a>`;
    }).join("")}</div>
    ${doneN ? `<h3 class="section">🌱 החוזקות שלי</h3><div class="panel skills">${Object.entries(SKILLS).filter(([k]) => sk[k] && sk[k][1]).map(([k, s]) => {
      const pc = Math.round(sk[k][0] / sk[k][1] * 100);
      return `<div class="skrow"><span>${s.icon} ${s.he}</span><div class="skbar"><div style="width:${pc}%"></div></div><b>${pc}%</b></div>`; }).join("")}
      <div class="muted center">ככל ${G(KID, "שתתרגלי", "שתתרגל")} יותר – הפסים יגדלו 💪</div></div>` : ""}
    <div class="parents"><button id="resetBtn">⚙️ להורים: איפוס ההתקדמות</button></div>`);
  document.getElementById("resetBtn").onclick = () => {
    const ans = prompt(`איפוס כל ההתקדמות של ${KID.name} בעברית במכשיר הזה.\nכדי לאשר, כתבו כמה זה 7 × 8:`);
    if (ans === null) return;
    if (ans.trim() !== "56") { alert("התשובה לא נכונה, שום דבר לא נמחק."); return; }
    localStorage.removeItem(STORE_KEY); route();
  };
}
function starsFor(best, total) { const f = best / total; return f >= .9 ? "⭐⭐⭐" : f >= .65 ? "⭐⭐" : "⭐"; }
function skillTotals(p) {
  const t = {};
  CHALLENGES.forEach(c => { const r = p[c.id]; if (r && r.skills) Object.entries(r.skills).forEach(([k, [a, b]]) => { t[k] = t[k] || [0, 0]; t[k][0] += a; t[k][1] += b; }); });
  return t;
}

// ---------- אתגר ----------
function textHtml(C) {
  return `<div class="ctext ${C.poem ? "poem" : ""}">${C.text.split("\n").map(l => l.trim() ? `<p>${esc(l)}</p>` : `<p class="gap"></p>`).join("")}</div>`;
}
function showChallenge(C) {
  const answers = [];   // {q, skill, t, pts, max, answer?, level?}
  let qi = -1;          // -1 = קריאת הטקסט

  const readView = () => {
    h(`<div class="hero small"><div class="stage">${C.icon} ${C.type}</div><h1>${C.title}</h1></div>
      <div class="panel textcard">
        <div class="row tools"><button class="btn secondary small" id="listen">🔊 להקשיב לטקסט</button></div>
        ${textHtml(C)}
      </div>
      <p class="center muted">${G(KID, "קראי", "קרא")} בעיון – אפשר לחזור לטקסט בכל שאלה 📜</p>
      <div class="center"><button class="btn big" id="go">${G(KID, "קראתי", "קראתי")}! לשאלות ⬅</button></div>`);
    document.getElementById("listen").onclick = e => readAloud(C.text, e.target);
    document.getElementById("go").onclick = () => { reading = false; if ("speechSynthesis" in window) speechSynthesis.cancel(); qi = 0; askView(); };
  };

  const head = q => `<div class="qhead"><span class="qnum">שאלה ${qi + 1} מתוך ${C.qs.length}</span><span class="qskill">${SKILLS[q.skill].icon} ${SKILLS[q.skill].he}</span></div>
    <div class="pbar"><div style="width:${Math.round(qi / C.qs.length * 100)}%"></div></div>`;
  const peek = `<details class="peek"><summary>📜 להציץ בטקסט</summary>${textHtml(C)}</details>`;

  const askView = () => {
    if (qi >= C.qs.length) return summary();
    const q = C.qs[qi];
    if (q.t === "mc") return mcView(q);
    if (q.t === "tf") return tfView(q);
    if (q.t === "order") return orderView(q);
    return openView(q);
  };
  const record = (q, pts, extra = {}) => answers.push(Object.assign({ q: q.q, skill: q.skill, t: q.t, pts, max: POINTS[q.t] }, extra));
  const nextBtn = () => `<div class="center"><button class="btn" id="next">${qi + 1 < C.qs.length ? "לשאלה הבאה ⬅" : "לסיכום 🎉"}</button></div>`;
  const bindNext = () => { const b = document.getElementById("next"); b.onclick = () => { qi++; askView(); }; b.scrollIntoView({ block: "nearest", behavior: "smooth" }); };
  const PRAISE = ["יופי! 🌟", "נכון! 👏", "מצוין! ✨", "בדיוק! 🎯", "כל הכבוד! 💖"];
  const praise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];

  function mcView(q) {
    const opts = shuffle(q.o);
    h(`${head(q)}<div class="panel qcard"><div class="qtext">${esc(q.q)}</div>
      <div class="choices list">${opts.map(o => `<button class="choice">${esc(o)}</button>`).join("")}</div>
      <div id="fb"></div></div>${peek}`);
    app.querySelectorAll(".choice").forEach(b => b.onclick = () => {
      const ok = b.textContent === q.o[0];
      app.querySelectorAll(".choice").forEach(x => { x.disabled = true; if (x.textContent === q.o[0]) x.classList.add("right"); });
      if (!ok) b.classList.add("wrong");
      record(q, ok ? 1 : 0);
      document.getElementById("fb").innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}">${ok ? praise() : "כמעט! 💛"}</div>
        ${q.why ? `<div class="why">💡 ${esc(q.why)}</div>` : ""}${nextBtn()}`;
      bindNext();
    });
  }
  function tfView(q) {
    h(`${head(q)}<div class="panel qcard"><div class="qlabel">נכון או לא נכון?</div><div class="qtext">"${esc(q.q)}"</div>
      <div class="choices"><button class="choice" data-v="1">✅ נכון</button><button class="choice" data-v="0">❌ לא נכון</button></div>
      <div id="fb"></div></div>${peek}`);
    app.querySelectorAll(".choice").forEach(b => b.onclick = () => {
      const ok = (b.dataset.v === "1") === q.a;
      app.querySelectorAll(".choice").forEach(x => { x.disabled = true; if ((x.dataset.v === "1") === q.a) x.classList.add("right"); });
      if (!ok) b.classList.add("wrong");
      record(q, ok ? 1 : 0);
      document.getElementById("fb").innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}">${ok ? praise() : "כמעט! 💛"}</div>
        ${q.why ? `<div class="why">💡 ${esc(q.why)}</div>` : ""}${nextBtn()}`;
      bindNext();
    });
  }
  function orderView(q) {
    let mix = shuffle(q.items); while (q.items.length > 1 && mix.every((x, i) => x === q.items[i])) mix = shuffle(q.items);
    const picked = [];
    const draw = () => {
      h(`${head(q)}<div class="panel qcard"><div class="qtext">${esc(q.q)}</div>
        <div class="muted center">${G(KID, "לחצי", "לחץ")} על האירועים לפי הסדר – מה קרה קודם?</div>
        <ol class="olist">${picked.map(x => `<li>${esc(x)}</li>`).join("")}${q.items.slice(picked.length).map(() => `<li class="empty">...</li>`).join("")}</ol>
        <div class="choices list">${mix.filter(x => !picked.includes(x)).map(x => `<button class="choice opick">${esc(x)}</button>`).join("")}</div>
        ${picked.length && picked.length < q.items.length ? `<div class="center"><button class="linkbtn" id="undo">↩️ ביטול</button></div>` : ""}
        <div id="fb"></div></div>${peek}`);
      app.querySelectorAll(".opick").forEach(b => b.onclick = () => { picked.push(b.textContent); picked.length === q.items.length ? check() : draw(); });
      const u = document.getElementById("undo"); if (u) u.onclick = () => { picked.pop(); draw(); };
    };
    const check = () => {
      draw();
      const ok = picked.every((x, i) => x === q.items[i]);
      record(q, ok ? 1 : 0);
      app.querySelectorAll(".olist li").forEach((li, i) => li.classList.add(picked[i] === q.items[i] ? "ok" : "bad"));
      document.getElementById("fb").innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}">${ok ? praise() : "כמעט! 💛 זה הסדר הנכון:"}</div>
        ${ok ? "" : `<ol class="olist right">${q.items.map(x => `<li>${esc(x)}</li>`).join("")}</ol>`}${nextBtn()}`;
      bindNext();
    };
    draw();
  }
  function openView(q) {
    let tries = 0, last = null;
    const draw = (val = "") => {
      h(`${head(q)}<div class="panel qcard"><div class="qtext">${esc(q.q)}</div>
        <textarea id="ans" class="openans" rows="4" placeholder="${G(KID, "כתבי", "כתוב")} כאן במילים ${G(KID, "שלך", "שלך")}...">${esc(val)}</textarea>
        <div class="row">${SR ? `<button class="btn secondary" id="mic">🎤 להגיד בקול</button>` : ""}<button class="btn" id="check">✔️ לבדוק</button></div>
        <div id="fb"></div></div>${peek}`);
      const ta = document.getElementById("ans");
      if (SR) document.getElementById("mic").onclick = e => dictate(ta, e.target);
      document.getElementById("check").onclick = () => { stopDictate(); judge(ta.value); };
    };
    const judge = text => {
      const r = checkOpen(q, text), fb = document.getElementById("fb");
      if (r.level === "short") { fb.innerHTML = `<div class="hintbox">✏️ ${G(KID, "נסי", "נסה")} לכתוב משפט שלם – לפחות כמה מילים 🙂</div>`; return; }
      tries++; last = { text, r };
      if (r.level === "full" || tries >= 2) return finish();
      // הזדמנות לשפר
      fb.innerHTML = q.opinion
        ? `<div class="hintbox">🌱 התחלה טובה! ${!r.reason ? `${G(KID, "הוסיפי", "הוסף")} <b>למה</b> – משפט עם "כי..." 😊` : `${G(KID, "נסי", "נסה")} להוסיף עוד קצת פרטים.`}
            <div class="row"><button class="btn secondary" id="improve">✏️ לשפר</button><button class="linkbtn" id="keep">ככה זה טוב, להמשיך</button></div></div>`
        : `<div class="hintbox">${r.level === "part" ? `🌱 בכיוון הנכון! ${G(KID, "חסר", "חסר")} עוד משהו – רמז: ${esc(hintOf(r.miss[0]))}` : `🔍 ${G(KID, "בואי", "בוא")} נחפש שוב בטקסט. רמז: ${esc(hintOf(q.ideas[0]))}`}
            <div class="row"><button class="btn secondary" id="improve">✏️ לשפר את התשובה</button><button class="linkbtn" id="keep">להמשיך בלי לשפר</button></div></div>`;
      document.getElementById("improve").onclick = () => { const ta = document.getElementById("ans"); ta.focus(); fb.innerHTML = ""; };
      document.getElementById("keep").onclick = finish;
    };
    const finish = () => {
      const { text, r } = last;
      const pts = LEVEL_PTS[r.level] || 0;
      record(q, pts, { answer: text.trim(), level: r.level, tries });
      const title = r.level === "full" ? (q.opinion ? "איזו תשובה יפה! 💖" : "מצוין! הבנת בדיוק ✨") : r.level === "part" ? "יפה! 🌱 הנה עוד רעיון:" : "תודה על התשובה 💛 הנה דוגמה:";
      document.getElementById("fb").innerHTML = `<div class="fbox ${r.level === "full" ? "good" : "grow"}"><div class="ftitle">${title}</div>
        ${!q.opinion && r.got && r.got.length ? `<div>✅ ${r.got.map(i => esc(i.n)).join("<br>✅ ")}</div>` : ""}
        <div class="model"><b>${q.opinion ? "ככה מישהו אחר ענה:" : "דוגמה לתשובה טובה:"}</b><div>${esc(q.model).replace(/\n/g, "<br>")}</div></div></div>${nextBtn()}`;
      document.getElementById("check").disabled = true; const m = document.getElementById("mic"); if (m) m.disabled = true;
      document.getElementById("ans").readOnly = true;
      bindNext();
    };
    draw();
  }
  const hintOf = idea => idea.n.replace(/\(.*?\)/g, "").split(/[–\-:]/)[0].trim().split(" ").slice(0, 3).join(" ") + "...";

  function summary() {
    const got = answers.reduce((s, a) => s + a.pts, 0), total = maxPts(C);
    const skills = {};
    answers.forEach(a => { skills[a.skill] = skills[a.skill] || [0, 0]; skills[a.skill][0] += a.pts; skills[a.skill][1] += a.max; });
    const p = load(), prev = p[C.id];
    p[C.id] = { best: Math.max(got, prev ? prev.best : 0), total, times: (prev ? prev.times : 0) + 1, last: got, date: today(), skills };
    store(p);
    reportTask(KID, "עברית", "heb-" + C.id, `אתגר קריאה: ${C.title}`, got, total, {
      kind: "reading", skills,
      answers: answers.map(a => ({ q: a.q, skill: a.skill, t: a.t, pts: a.pts, max: a.max, answer: a.answer, level: a.level })),
    });
    const f = got / total;
    if (f >= .65) confetti();
    const nextC = CHALLENGES[CHALLENGES.indexOf(C) + 1];
    h(`<div class="hero"><div class="bigstars">${starsFor(got, total)}</div>
        <h1>${f >= .9 ? `${G(KID, "בלשית", "בלש")} אלופ${G(KID, "ה", "")}! 🏆` : f >= .65 ? "כל הכבוד! 🌟" : `${G(KID, "התאמצת", "התאמצת")} – וזה מה שחשוב! 💪`}</h1>
        <p>${G(KID, "צברת", "צברת")} <b>${got}</b> נקודות מתוך <b>${total}</b></p></div>
      <div class="panel skills">${Object.entries(skills).map(([k, [a, b]]) => `<div class="skrow"><span>${SKILLS[k].icon} ${SKILLS[k].he}</span><div class="skbar"><div style="width:${Math.round(a / b * 100)}%"></div></div><b>${a}/${b}</b></div>`).join("")}</div>
      <div class="row">${nextC ? `<a class="btn" href="#/c/${nextC.id}">לאתגר הבא: ${nextC.icon} ${nextC.title} ⬅</a>` : ""}
        <a class="btn secondary" href="#/">🏠 לכל האתגרים</a><button class="btn secondary" id="again">🔁 לנסות שוב</button></div>`);
    document.getElementById("again").onclick = () => showChallenge(C);
  }

  readView();
}

route();
