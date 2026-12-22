// ===== אנגלית לתיכון (4 יח"ל) – שני אנסינים ביום + גרף התקדמות =====
const params = new URLSearchParams(location.search);
const KID = getKid(params.get("kid")) || getKid("yuval");
document.body.style.setProperty("--accent", KID.color);
document.title = "אנגלית - " + KID.name;
const app = document.getElementById("app");
const STORE_KEY = "progress_" + KID.id + "_english_hs";
const POINTS = { mc: 1, copy: 1, two: 2, open: 1 };

// ---------- שמירה ----------
// p[id] = { best, total, times, last, first, firstDate, skills:{s:[נכון,מתוך]} }   p.log = [{id, date, pct}]
function load() { try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; } }
function store(p) { localStorage.setItem(STORE_KEY, JSON.stringify(p)); }
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const pct = (c, t) => Math.round(c / t * 100);
function saveAttempt(id, score, total, skills) {
  const p = load();
  const r = p[id] || { best: 0, times: 0 };
  const first = !r.times;
  r.best = Math.max(r.best, score); r.total = total; r.times++; r.last = score; r.skills = skills; r.date = today();
  if (first) { r.first = score; r.firstDate = today(); }
  p[id] = r;
  (p.log = p.log || []).push({ id, date: today(), pct: pct(score, total) });
  store(p);
  reportTask(KID, "אנגלית", id, "אנסין: " + TEXTS[id].title, score, total);
  return first;
}
const isDone = (p, id) => !!(p[id] && p[id].times);

// ---------- עזרים ----------
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function h(html) { app.innerHTML = html; window.scrollTo(0, 0); }
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const norm = s => String(s).toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' -]/g, " ").replace(/\s+/g, " ").trim();
const fmt = n => Number.isInteger(n) ? n : n.toFixed(1);

let voice = null;
function chooseVoice() {
  voice = pickUSFemaleVoice();
}
if ("speechSynthesis" in window) { chooseVoice(); speechSynthesis.onvoiceschanged = chooseVoice; }
function say(text, rate = 0.9) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US"; u.rate = rate; if (voice) u.voice = voice;
  speechSynthesis.speak(u);
}

// ---------- מבנה התוכנית ----------
const ORDER = DAYS.flatMap(d => d.texts);
const dayOfText = id => DAYS.find(d => d.texts.includes(id));
const dayDone = (p, d) => d.texts.every(id => isDone(p, id));
const todayDay = p => DAYS.find(d => !dayDone(p, d));
const numOf = id => ORDER.indexOf(id) + 1;

function nextAfter(id) {
  const p = load();
  const d = dayOfText(id);
  const same = d.texts.find(x => !isDone(p, x));
  if (same) return { href: `#/u/${same}`, label: "לאנסין השני של היום ⬅", sub: TEXTS[same].title };
  const nd = DAYS.find(x => x.day === d.day + 1);
  if (nd) return { href: "#/", label: `🎉 ${G(KID, "סיימת", "סיימת")} את יום ${d.day}! לראות את הגרף שלי ⬅`, sub: `מחר: יום ${nd.day}` };
  return { href: "#/", label: "🏆 סיימת את כל האנסינים! לגרף שלי ⬅", sub: "" };
}

// ---------- סטטיסטיקה ----------
function stats(p) {
  const done = ORDER.filter(id => isDone(p, id));
  const firsts = done.map(id => pct(p[id].first, p[id].total));
  const avg = firsts.length ? Math.round(firsts.reduce((a, b) => a + b, 0) / firsts.length) : 0;
  const skills = {};
  Object.keys(SKILLS).forEach(s => skills[s] = [0, 0]);
  done.forEach(id => Object.entries(p[id].skills || {}).forEach(([s, [c, t]]) => { skills[s][0] += c; skills[s][1] += t; }));
  // רצף ימים: ימים רצופים עם לפחות אנסין אחד, עד היום או אתמול
  const dates = new Set((p.log || []).map(l => l.date));
  let streak = 0; const d = new Date();
  if (!dates.has(today())) d.setDate(d.getDate() - 1);
  while (true) {
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (!dates.has(k)) break; streak++; d.setDate(d.getDate() - 1);
  }
  const best = firsts.length ? Math.max(...done.map(id => pct(p[id].best, p[id].total))) : 0;
  return { done, firsts, avg, skills, streak, best };
}

function growthLine(s) {
  const n = s.firsts.length;
  if (n === 0) return `כאן יופיע הגרף שלך. כל אנסין ${G(KID, "שתסיימי", "שתסיים")} יוסיף עמודה 📊`;
  if (n < 4) return `התחלה מצוינת! עוד כמה אנסינים ונוכל לראות את המגמה שלך 🌱`;
  const k = Math.min(3, Math.floor(n / 2));
  const a = s.firsts.slice(0, k).reduce((x, y) => x + y, 0) / k;
  const b = s.firsts.slice(-k).reduce((x, y) => x + y, 0) / k;
  if (b - a >= 3) return `📈 ${G(KID, "השתפרת", "השתפרת")}! הממוצע ב-${k} האנסינים האחרונים גבוה ב-${Math.round(b - a)} נקודות מההתחלה.`;
  if (b >= 85) return `🌟 ${G(KID, "את שומרת", "אתה שומר")} על רמה גבוהה מאוד – ממש מרשים!`;
  return `💪 ${G(KID, "את מתמידה", "אתה מתמיד")} – וזה הדבר הכי חשוב. כל אנסין מחזק את ההבנה.`;
}

// גרף עמודות: אחוז בניסיון הראשון בכל אנסין, לפי סדר התוכנית
function chartSVG(p) {
  const W = innerWidth < 600 ? 360 : 640, H = 240, L = 34, R = 8, T = 22, B = 30;
  const n = ORDER.length, slot = (W - L - R) / n, bw = Math.min(34, slot - 6);
  const y = v => T + (H - T - B) * (1 - v / 100);
  const lastDone = ORDER.filter(id => isDone(p, id)).pop();
  let g = "";
  [0, 50, 100].forEach(v => {
    g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="grid${v === 0 ? " base" : ""}"/>`;
    g += `<text x="${L - 6}" y="${y(v) + 4}" class="ax" text-anchor="end">${v}</text>`;
  });
  ORDER.forEach((id, i) => {
    const cx = L + slot * i + slot / 2, x = cx - bw / 2;
    g += `<text x="${cx}" y="${H - 10}" class="ax" text-anchor="middle">${i + 1}</text>`;
    if (!isDone(p, id)) {
      g += `<rect x="${x}" y="${y(100)}" width="${bw}" height="${y(0) - y(100)}" rx="4" class="slot"/>`;
      return;
    }
    const r = p[id], v = pct(r.first, r.total), top = y(v), rr = Math.min(4, (y(0) - top) / 2);
    // עמודה עם פינות מעוגלות למעלה בלבד, צמודה לקו הבסיס
    g += `<path class="bar" d="M${x},${y(0)} V${top + rr} Q${x},${top} ${x + rr},${top} H${x + bw - rr} Q${x + bw},${top} ${x + bw},${top + rr} V${y(0)} Z"/>`;
    if (id === lastDone) g += `<text x="${cx}" y="${top - 6}" class="val" text-anchor="middle">${v}</text>`;
    const tip = `${i + 1}. ${TEXTS[id].title}|ניסיון ראשון: ${v}${r.times > 1 ? ` · הכי טוב: ${pct(r.best, r.total)}` : ""}`;
    g += `<rect class="hit" x="${cx - slot / 2}" y="${T}" width="${slot}" height="${H - T}" data-tip="${esc(tip)}"/>`;
  });
  return `<div class="chartwrap"><svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="ציון בכל אנסין">${g}</svg><div class="tip" id="tip"></div></div>`;
}
function bindChart() {
  const tip = document.getElementById("tip"); if (!tip) return;
  const wrap = tip.parentElement;
  const show = el => {
    const [a, b] = el.dataset.tip.split("|");
    tip.innerHTML = `<b class="en">${a}</b><br>${b}`;
    const wr = wrap.getBoundingClientRect(), r = el.getBoundingClientRect();
    tip.style.display = "block";
    tip.style.left = Math.max(4, Math.min(wr.width - tip.offsetWidth - 4, r.left - wr.left + r.width / 2 - tip.offsetWidth / 2)) + "px";
    tip.style.top = "0px";
  };
  wrap.querySelectorAll(".hit").forEach(el => {
    el.addEventListener("mouseenter", () => show(el));
    el.addEventListener("click", () => show(el));
  });
  wrap.addEventListener("mouseleave", () => tip.style.display = "none");
}

function skillBars(s) {
  const rows = Object.entries(SKILLS).map(([k, v]) => ({ k, v, c: s.skills[k][0], t: s.skills[k][1] })).filter(x => x.t);
  if (!rows.length) return `<p class="muted">אחרי האנסין הראשון יופיע כאן מה ${G(KID, "את", "אתה")} כבר ${G(KID, "יודעת", "יודע")} לעשות הכי טוב.</p>`;
  const withP = rows.map(x => ({ ...x, p: pct(x.c, x.t) }));
  const top = withP.slice().sort((a, b) => b.p - a.p)[0];
  const low = withP.slice().sort((a, b) => a.p - b.p)[0];
  return `<div class="skills">${withP.map(x => `
      <div class="skrow"><span>${x.v.icon} ${x.v.he}</span>
        <div class="skbar"><div style="width:${x.p}%"></div></div><b>${x.p}%</b></div>`).join("")}</div>
    <div class="sknote">⭐ החוזקה שלך: <b>${top.v.he}</b>${low.k !== top.k && low.p < 80 ? ` · 🌱 הדבר הבא לחיזוק: <b>${low.v.he}</b> – ${TIPS[low.k]}` : ""}</div>`;
}
const TIPS = {
  main: "בסוף הקריאה שאלי את עצמך: על מה כל הקטע, במשפט אחד?",
  detail: "חפשי בקטע את המילים מהשאלה – התשובה בדרך כלל ממש לידן.",
  vocab: "קראי את המשפט שלפני ושאחרי – ההקשר מסגיר את המשמעות.",
  ref: "חזרי אחורה במשפט וחפשי שם עצם שמתאים (יחיד/רבים) ל-it / they / them.",
  infer: "התשובה לא כתובה במפורש – חפשי רמזים ושאלי: למה הכותב אומר את זה?",
};

// ---------- ניווט ----------
document.getElementById("backBtn").onclick = () => {
  const [page, id] = location.hash.replace(/^#\/?/, "").split("/");
  if (!page) location.href = "../../kid.html?id=" + KID.id;
  else if (page === "br" && id) location.hash = "#/br";
  else if (page === "talk" && id) location.hash = "#/talk";
  else location.hash = "#/";
};
window.addEventListener("hashchange", route);
function route() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  const [page, id] = location.hash.replace(/^#\/?/, "").split("/");
  if (page === "u" && TEXTS[id]) return showUnseen(id);
  if (page === "tips") return showTips();
  if (page === "br") return routeBR(id);
  if (page === "talk") return id ? showTalk(id) : showTalkMenu();
  showHome();
}

// ---------- דף ראשי ----------
function unseenRow(p, id, state) {
  const r = p[id], T = TEXTS[id];
  return `<a class="step ${state}" href="#/u/${id}">
    <div class="num">${state === "done" ? "✓" : numOf(id)}</div>
    <div class="info"><div class="stitle en">${T.title}</div><div class="sdesc">אנסין ${numOf(id)} · <span class="en">${T.type}</span> · ${T.qs.length} שאלות</div></div>
    <div class="sright">${state === "current" ? '<div class="now">👉 עכשיו</div>' : ""}
      ${r && r.times ? `<div class="done-badge">✅ ${pct(r.best, r.total)}</div>${r.times > 1 ? `<div class="times">${G(KID, "תרגלת", "תרגלת")} ${r.times} פעמים</div>` : ""}` : ""}</div>
  </a>`;
}
// ---------- חגיגות: הישגים מחוץ לאתר (ציון במבחן / עבודה) ----------
const CHEERS = [
  { id: "br98", icon: "🏆", title: "כל הכבוד, יובל!", score: "98",
    text: `קיבלת 98 בבוק ריפורט על <span class="en">Pollyanna</span>&rlm;! התאמנת, דיברת באנגלית בביטחון – וזה השתלם. אנחנו כל כך גאים בך! 💛` },
];
function cheerBanner(p) {
  const c = CHEERS.find(c => !p["cheer:" + c.id]);
  if (!c) return "";
  const conf = ["🎉", "⭐", "🎊", "✨", "💛", "🌟"];
  return `<div class="panel cheer" id="cheer">
    ${Array.from({ length: 18 }, (_, i) => `<span class="conf" style="left:${(i * 37) % 100}%;animation-delay:${(i % 6) * .25}s">${conf[i % conf.length]}</span>`).join("")}
    <div class="big">${c.icon}</div><h2>${c.title}</h2>
    <div class="score">${c.score}</div>
    <p>${c.text}</p>
    <button class="btn" data-cheer="${c.id}">תודה! 🥰</button></div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("[data-cheer]");
  if (!b) return;
  const p = load(); p["cheer:" + b.dataset.cheer] = today(); store(p); route();
});

function showHome() {
  const p = load(), s = stats(p), td = todayDay(p);
  let found = false;
  const st = id => isDone(p, id) ? "done" : found ? "todo" : (found = true, "current");
  h(`
    <div class="hero"><h1>שלום ${KID.name}! 👋</h1><p>אנגלית · כיתה ${KID.grade} · 4 יח"ל · <b>שני אנסינים ביום</b></p></div>
    ${cheerBanner(p)}

    ${td ? `<div class="panel today">
      <div class="stage">יום ${td.day} מתוך ${DAYS.length}</div>
      <h2>📅 המשימות להיום</h2>
      <p class="how">שני קטעים. ${G(KID, "קראי", "קרא")} ${G(KID, "ועני", "וענה")} על השאלות – בדיוק כמו בבגרות. לוקח בערך 20 דקות לקטע.</p>
      <div class="steps">${td.texts.map(id => unseenRow(p, id, isDone(p, id) ? "done" : td.texts.find(x => !isDone(p, x)) === id ? "current" : "todo")).join("")}</div>
    </div>` : `<div class="panel today"><h2>🏆 ${G(KID, "סיימת", "סיימת")} את כל ${ORDER.length} האנסינים!</h2><p>כל הכבוד על ההתמדה. אפשר לחזור לכל קטע ולנסות לשפר. קטעים חדשים בקרוב.</p></div>`}

    ${talkCard(p)}
    ${brCard(p)}

    <h3 class="section">📈 ההתקדמות שלי</h3>
    <div class="stiles">
      <div class="stile"><div class="tv">${s.done.length}<small>/${ORDER.length}</small></div><div class="tl">אנסינים שהושלמו</div></div>
      <div class="stile"><div class="tv">${s.done.length ? s.avg : "–"}</div><div class="tl">ממוצע (ניסיון ראשון)</div></div>
      <div class="stile"><div class="tv">${s.streak}${s.streak ? " 🔥" : ""}</div><div class="tl">ימים ברצף</div></div>
      <div class="stile"><div class="tv">${s.done.length ? s.best : "–"}</div><div class="tl">הציון הכי גבוה</div></div>
    </div>
    <div class="panel chartpanel">
      <div class="chead"><b>הציון בכל אנסין</b> <span class="muted">(ניסיון ראשון, מתוך 100)</span></div>
      ${chartSVG(p)}
      <div class="growth">${growthLine(s)}</div>
    </div>
    <div class="panel skillpanel">
      <div class="chead"><b>מה ${G(KID, "את", "אתה")} כבר ${G(KID, "יודעת", "יודע")} לעשות</b> <span class="muted">(לפי סוג השאלה)</span></div>
      ${skillBars(s)}
    </div>

    <a class="btn secondary tipsbtn" href="#/tips">💡 טיפים לאנסין בבגרות</a>

    <h3 class="section">כל האנסינים – לפי ימים</h3>
    ${DAYS.map(d => `<div class="weekhead">יום ${d.day}${dayDone(p, d) ? " ✅" : ""}</div>
      <div class="steps">${d.texts.map(id => unseenRow(p, id, st(id))).join("")}</div>`).join("")}

    <div class="parents"><button id="resetBtn">⚙️ להורים: איפוס ההתקדמות</button></div>`);
  bindChart();
  document.getElementById("resetBtn").onclick = () => {
    const ans = prompt(`איפוס כל ההתקדמות של ${KID.name} באנגלית במכשיר הזה.\nכדי לאשר, כתבו כמה זה 7 × 8:`);
    if (ans === null) return;
    if (ans.trim() !== "56") { alert("התשובה לא נכונה, שום דבר לא נמחק."); return; }
    localStorage.removeItem(STORE_KEY); alert("ההתקדמות אופסה ✔️"); route();
  };
}

// ---------- טיפים ----------
function showTips() {
  h(`<div class="hero"><h1>💡 טיפים לאנסין</h1><p>מה עושים בבגרות – צעד אחר צעד</p></div>
    <div class="panel instr"><ol class="tipslist">
      <li><b>קודם השאלות, אחר כך הקטע.</b> ${G(KID, "קראי", "קרא")} את השאלות כדי לדעת מה לחפש.</li>
      <li><b>הכותרת והפסקה הראשונה</b> כמעט תמיד מגלות על מה הקטע.</li>
      <li><b>השאלות מסודרות לפי סדר הקטע.</b> התשובה לשאלה 3 תהיה בדרך כלל אחרי התשובה לשאלה 2.</li>
      <li><b>לא צריך להבין כל מילה.</b> ${G(KID, "דלגי", "דלג")} על מילה לא מוכרת ו${G(KID, "נסי", "נסה")} להבין מההקשר.</li>
      <li><b>Copy the word</b> – ${G(KID, "העתיקי", "העתק")} <u>בדיוק</u> מהקטע, בלי להוסיף מילים מיותרות.</li>
      <li><b>Which TWO</b> – ${G(KID, "סמני", "סמן")} בדיוק שתיים. כל אחת צריכה להופיע בפסקה שהשאלה מציינת.</li>
      <li><b>it / they / them</b> – ${G(KID, "חזרי", "חזור")} אחורה במשפט ו${G(KID, "חפשי", "חפש")} שם עצם שמתאים ביחיד/רבים.</li>
      <li><b>שאלה פתוחה</b> – ${G(KID, "עני", "ענה")} באנגלית, במשפט שלם וקצר. מותר להשתמש במילים מהקטע.</li>
      <li><b>אין תשובה בטוחה?</b> ${G(KID, "פסלי", "פסול")} קודם את התשובות שבטוח לא נכונות.</li>
    </ol></div>
    <a class="btn continue" href="#/">חזרה למשימות ⬅</a>`);
}

// ---------- אנסין ----------
function glossed(text, g) {
  const keys = Object.keys(g).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!keys.length) return esc(text);
  return esc(text).replace(new RegExp(`\\b(${keys.join("|")})\\b`, "gi"), m => {
    const k = Object.keys(g).find(x => x.toLowerCase() === m.toLowerCase());
    return `<span class="gw" data-he="${esc(g[k])}">${m}</span>`;
  });
}
function showUnseen(id) {
  const T = TEXTS[id], d = dayOfText(id), idx = d.texts.indexOf(id);
  const qs = T.qs.map(q => q.t === "mc" ? { ...q, ok: q.o[0], opts: shuffle(q.o) } : q);
  const total = qs.reduce((a, q) => a + POINTS[q.t], 0);
  const ans = qs.map(q => q.t === "two" ? [] : null);
  // לא מסמנים במילון מילה שהיא התשובה לשאלת "Copy the word"
  const copyAns = qs.filter(q => q.t === "copy").flatMap(q => q.a.map(norm));
  const gloss = Object.fromEntries(Object.entries(T.g || {}).filter(([k]) => !copyAns.some(a => a.includes(norm(k)))));

  const qHtml = (q, i) => {
    let body = "";
    if (q.t === "mc") body = `<div class="opts en">${q.opts.map((o, k) => `<button class="opt" data-i="${i}" data-k="${k}">${esc(o)}</button>`).join("")}</div>`;
    if (q.t === "two") body = `<div class="qtag">${G(KID, "בחרי", "בחר")} בדיוק 2 תשובות</div><div class="opts en one">${q.o.map((o, k) => `<button class="opt two" data-i="${i}" data-k="${k}">${esc(o)}</button>`).join("")}</div>`;
    if (q.t === "copy") body = `<div class="qtag">${G(KID, "העתיקי", "העתק")} מהקטע</div><input class="copyin en" data-i="${i}" dir="ltr" autocomplete="off" spellcheck="false" placeholder="Copy from the text...">`;
    if (q.t === "open") body = `<div class="qtag">תשובה קצרה באנגלית</div><textarea class="openin en" data-i="${i}" dir="ltr" rows="3" placeholder="Answer in English..."></textarea>`;
    return `<div class="q" id="q${i}"><div class="qn">${i + 1}</div><div class="qbody">
      <div class="qt en">${q.q}</div>${body}<div class="qfb" id="fb${i}"></div></div></div>`;
  };

  h(`
    <div class="hero"><div class="stage">יום ${d.day} · אנסין ${idx + 1} מתוך 2</div><h1>📖 <span class="en">${T.title}</span></h1></div>
    <div class="panel instr"><b>מה עושים?</b> 1. ${G(KID, "קראי", "קרא")} את הקטע. 2. ${G(KID, "עני", "ענה")} על כל ${qs.length} השאלות (באנגלית). 3. ${G(KID, "לחצי", "לחץ")} על "בדיקה".
      <br><small>מילים קשות מסומנות בקו – לחיצה עליהן מראה את הפירוש. בבגרות אין את זה, אז ${G(KID, "נסי", "נסה")} קודם בלי 😉</small></div>
    <div class="readwrap">
      <div class="textbox">
        <div class="ttype en">${T.type}</div>
        <h2 class="en">${T.title}</h2>
        ${T.paras.map((pp, i) => `<p class="en"><span class="pnum">${i + 1}</span>${glossed(pp, gloss)}</p>`).join("")}
        <button class="btn secondary" id="readAloud">🔊 הקראת הקטע</button>
      </div>
      <div class="qside"><div class="sheet">
        <div id="resultTop"></div>
        <div class="sec"><h3>Questions</h3><div class="secinstr">מספרי הפסקאות מופיעים בקטע. ${G(KID, "עני", "ענה")} באנגלית.</div>
          ${qs.map(qHtml).join("")}</div>
        <div class="checkbar"><div id="missing" class="missing"></div><button class="btn" id="checkBtn">✔ בדיקה</button></div>
        <div id="resultBottom"></div>
      </div></div>
    </div>`);

  // פירוש מילה בלחיצה
  app.querySelectorAll(".gw").forEach(el => el.onclick = () => {
    app.querySelectorAll(".gw.open").forEach(x => x !== el && x.classList.remove("open"));
    if (el.classList.toggle("open")) say(el.textContent, 0.85);   // מקריא את המילה באנגלית לצד התרגום
  });
  // הקראה
  let reading = false;
  const ra = document.getElementById("readAloud");
  ra.onclick = () => {
    if (reading) { speechSynthesis.cancel(); reading = false; ra.textContent = "🔊 הקראת הקטע"; return; }
    say(T.paras.join(" "), 0.9); reading = true; ra.textContent = "⏹ עצירה";
  };

  const sheet = app.querySelector(".sheet");
  const clearMiss = i => document.getElementById("q" + i).classList.remove("missing-q");
  app.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    if (sheet.classList.contains("checked")) return;
    const i = +b.dataset.i, k = +b.dataset.k;
    if (qs[i].t === "two") {
      const a = ans[i], at = a.indexOf(k);
      if (at >= 0) a.splice(at, 1); else { a.push(k); if (a.length > 2) a.shift(); }
      app.querySelectorAll(`.opt[data-i="${i}"]`).forEach(x => x.classList.toggle("sel", a.includes(+x.dataset.k)));
    } else {
      ans[i] = k;
      app.querySelectorAll(`.opt[data-i="${i}"]`).forEach(x => x.classList.toggle("sel", x === b));
    }
    clearMiss(i);
  });
  app.querySelectorAll(".copyin, .openin").forEach(el => el.oninput = () => { ans[+el.dataset.i] = el.value; clearMiss(+el.dataset.i); });

  document.getElementById("checkBtn").onclick = () => {
    const miss = qs.map((q, i) => i).filter(i => qs[i].t === "two" ? ans[i].length !== 2 : ans[i] === null || String(ans[i]).trim() === "");
    if (miss.length) {
      miss.forEach(i => document.getElementById("q" + i).classList.add("missing-q"));
      document.getElementById("missing").textContent = `נשארו עוד ${miss.length} שאלות בלי תשובה (מסומנות בצהוב)`;
      document.getElementById("q" + miss[0]).scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    sheet.classList.add("checked");
    document.getElementById("checkBtn").remove(); document.getElementById("missing").remove();
    const got = qs.map(() => 0);
    qs.forEach((q, i) => {
      const fb = document.getElementById("fb" + i);
      if (q.t === "mc") {
        const okK = q.opts.indexOf(q.ok);
        got[i] = ans[i] === okK ? 1 : 0;
        app.querySelectorAll(`.opt[data-i="${i}"]`).forEach((x, k) => { if (k === okK) x.classList.add("right"); else if (k === ans[i]) x.classList.add("wrong"); });
        fb.innerHTML = got[i] ? `<span class="ok">✅ נכון</span>` : `<span class="bad">התשובה הנכונה: <b class="en">${esc(q.ok)}</b></span>`;
      }
      if (q.t === "two") {
        got[i] = ans[i].filter(k => q.ok.includes(k)).length;
        app.querySelectorAll(`.opt[data-i="${i}"]`).forEach(x => { const k = +x.dataset.k; if (q.ok.includes(k)) x.classList.add("right"); else if (ans[i].includes(k)) x.classList.add("wrong"); });
        fb.innerHTML = got[i] === 2 ? `<span class="ok">✅ שתיהן נכונות</span>` : got[i] === 1 ? `<span class="half">👍 אחת משתיים נכונה (נקודה אחת מתוך 2). הנכונות מסומנות בירוק.</span>` : `<span class="bad">התשובות הנכונות מסומנות בירוק.</span>`;
      }
      if (q.t === "copy") {
        const a = norm(ans[i]);
        const good = q.a.some(x => { const nx = norm(x); return a === nx || (a.includes(nx) && a.split(" ").length <= nx.split(" ").length + 3); });
        got[i] = good ? 1 : 0;
        const inp = app.querySelector(`.copyin[data-i="${i}"]`); inp.readOnly = true; inp.classList.add(good ? "right" : "wrong");
        fb.innerHTML = good ? `<span class="ok">✅ נכון</span>` : `<span class="bad">מה שהיה צריך להעתיק: <b class="en">${esc(q.a[0])}</b></span>`;
      }
      if (q.t === "open") {
        app.querySelector(`.openin[data-i="${i}"]`).readOnly = true;
        fb.innerHTML = `<div class="model"><b>תשובה לדוגמה:</b> <span class="en">${esc(q.m)}</span>
          <div class="selfq">${G(KID, "השווי", "השווה")} ${G(KID, "לתשובה שלך", "לתשובה שלך")} – לא צריך אותן מילים, רק אותו רעיון. מה ${G(KID, "כתבת", "כתבת")}?</div>
          <div class="selfbtns" data-i="${i}">
            <button class="opt" data-v="1">✅ אותו רעיון</button>
            <button class="opt" data-v="0.5">🌗 חלק מהרעיון</button>
            <button class="opt" data-v="0">🌱 משהו אחר</button>
          </div></div>`;
      }
    });

    const openIdx = qs.map((q, i) => q.t === "open" ? i : -1).filter(i => i >= 0);
    const rated = {};
    const finish = () => {
      const score = got.reduce((a, b) => a + b, 0);
      const skills = {};
      qs.forEach((q, i) => { skills[q.s] = skills[q.s] || [0, 0]; skills[q.s][0] += got[i]; skills[q.s][1] += POINTS[q.t]; });
      const prev = stats(load());
      const first = saveAttempt(id, score, total, skills);
      const P = pct(score, total);
      const msg = P >= 90 ? "וואו, כמעט מושלם! 🏆" : P >= 75 ? `מצוין! רואים ש${G(KID, "את שולטת", "אתה שולט")} בזה 💪` : P >= 55 ? "יפה מאוד! כל אנסין מחזק אותך 👍" : `כל הכבוד ש${G(KID, "התמודדת", "התמודדת")}! מכל קטע לומדים משהו חדש 🌱`;
      const extra = first && prev.done.length && P > prev.avg ? `<div class="up">📈 זה מעל הממוצע שלך (${prev.avg})!</div>` : !first ? `<div class="up">🔁 ניסיון נוסף – ${G(KID, "הכי טוב שלך", "הכי טוב שלך")} בקטע: ${pct(load()[id].best, total)}</div>` : "";
      const nx = nextAfter(id);
      const box = `<div class="result">
        <div class="score">${P}</div>
        <div><b>${msg}</b><br>${fmt(score)} נקודות מתוך ${total}</div>${extra}
        <div class="row"><a class="btn continue" href="${nx.href}">${nx.label}${nx.sub ? `<small class="en">${nx.sub}</small>` : ""}</a></div>
        <div class="row"><button class="btn secondary again">🔁 לנסות שוב</button></div>
      </div>`;
      document.getElementById("resultTop").innerHTML = box;
      document.getElementById("resultBottom").innerHTML = box;
      app.querySelectorAll(".again").forEach(b => b.onclick = () => route());
      document.getElementById("resultTop").scrollIntoView({ behavior: "smooth" });
    };
    if (!openIdx.length) return finish();
    document.getElementById("resultBottom").innerHTML = `<div class="ratehint">👆 עוד צעד אחד: ${G(KID, "סמני", "סמן")} בשאלה הפתוחה איך ${G(KID, "ענית", "ענית")}, ואז יופיע הציון.</div>`;
    app.querySelectorAll(".selfbtns").forEach(box => box.querySelectorAll("button").forEach(b => b.onclick = () => {
      const i = +box.dataset.i;
      if (rated[i] !== undefined) return;
      rated[i] = got[i] = +b.dataset.v;
      box.querySelectorAll("button").forEach(x => x.classList.toggle("sel", x === b));
      if (openIdx.every(k => rated[k] !== undefined)) finish();
    }));
    document.getElementById("q" + openIdx[0]).scrollIntoView({ behavior: "smooth", block: "center" });
  };
}

route();
