// ===== הכתבות: שומעים מילה באנגלית ואומרים בקול את התרגום בעברית =====
// he: התרגום שמוצג. ok: כל התשובות שמתקבלות (בדיקה סלחנית – בלי ה' הידיעה, ו', ל' וכו').
const DICTS = [
  { id: "gr2", title: "Get Ready 2", groups: [
    { name: "Nouns", he: "שמות עצם", words: [
      { en: "audience", he: "קהל", ok: ["קהל"] },
      { en: "cash", he: "מזומן, כסף מזומן", ok: ["מזומן", "מזומנים", "כסף מזומן", "כסף"] },
      { en: "competition", he: "תחרות", ok: ["תחרות", "תחרויות"] },
      { en: "judge", he: "שופט; לשפוט", ok: ["שופט", "שופטת", "שופטים", "לשפוט", "שפט"] },
      { en: "player", he: "שחקן; נגן", ok: ["שחקן", "שחקנית", "נגן", "נגנית", "שחקנים"] },
      { en: "stage", he: "במה; שלב", ok: ["במה", "בימה", "שלב"] },
      { en: "surprise", he: "הפתעה; להפתיע", ok: ["הפתעה", "להפתיע", "הפתיע", "מפתיע"] },
      { en: "voice", he: "קול", ok: ["קול", "קולות"] },
    ] },
    { name: "Verbs", he: "פעלים", words: [
      { en: "appear", he: "להופיע", ok: ["להופיע", "הופיע", "מופיע", "הופעה", "להיראות", "נראה"] },
      { en: "collect", he: "לאסוף", ok: ["לאסוף", "אוסף", "אסף", "איסוף", "לאגור"] },
      { en: "discover", he: "לגלות", ok: ["לגלות", "גילה", "מגלה", "גילוי"] },
      { en: "entertain", he: "לבדר, לשעשע", ok: ["לבדר", "בידור", "מבדר", "לשעשע", "משעשע", "בידר"] },
      { en: "perform", he: "להופיע, לבצע", ok: ["להופיע", "הופיע", "מופיע", "לבצע", "ביצע", "מבצע", "להציג", "הופעה"] },
      { en: "take part (in)", say: "take part in", he: "להשתתף (ב-)", ok: ["להשתתף", "משתתף", "השתתף", "לקחת חלק", "לוקח חלק", "השתתפות"] },
      { en: "try out", he: "לנסות; להיבחן", ok: ["לנסות", "ניסה", "מנסה", "ניסיון", "להיבחן", "אודישן", "לעשות אודישן", "מבחן"] },
      { en: "wish", he: "משאלה; לאחל; לרצות מאוד", ok: ["משאלה", "לאחל", "איחול", "מאחל", "הלוואי", "לרצות", "רוצה", "חלום"] },
    ] },
    { name: "Adjectives", he: "שמות תואר", words: [
      { en: "personal", he: "אישי", ok: ["אישי", "אישית", "פרטי"] },
      { en: "popular", he: "פופולרי, אהוב", ok: ["פופולרי", "פופולארי", "פופולרית", "אהוב", "אהובה", "מקובל", "נפוץ"] },
      { en: "public", he: "ציבורי; הציבור", ok: ["ציבורי", "ציבורית", "ציבור", "פומבי", "פומבית", "פתוח לכולם"] },
      { en: "well-known", say: "well known", he: "מפורסם, ידוע", ok: ["מפורסם", "מפורסמת", "ידוע", "ידועה", "מוכר", "מוכרת"] },
    ] },
    { name: "Other", he: "אחר", words: [
      { en: "like", he: "כמו", ok: ["כמו", "דומה", "לאהוב", "אוהב"] },
      { en: "the same", he: "אותו דבר, זהה", ok: ["אותו דבר", "אותו", "אותה", "זהה", "אותו הדבר", "שווה", "אותם"] },
      { en: "(your) own", say: "your own", he: "שלך, משלך", ok: ["שלך", "משלך", "שלך עצמך", "שלו", "משלו", "שלי", "משלי", "עצמי", "פרטי"] },
    ] },
  ] },
];
const dictOf = id => DICTS.find(d => d.id === id);
const dictWords = D => D.groups.flatMap(g => g.words);

// ---------- בדיקת התשובה בעברית ----------
const heNorm = s => String(s).replace(/[\u0591-\u05C7]/g, "").replace(/[ךםןףץ]/g, c => ({ ך: "כ", ם: "מ", ן: "נ", ף: "פ", ץ: "צ" })[c])
  .replace(/[^\u05D0-\u05EAa-z0-9 ]/gi, " ").replace(/\s+/g, " ").trim();
const heStrip = w => w.length > 3 ? w.replace(/^(ו|ה|ב|ש|מה|וה|שה|כש)(?=..)/, "") : w;
function editDist(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function heMatch(heardList, w) {
  const ans = w.ok.map(heNorm);
  return heardList.some(heard => {
    const t = heNorm(heard); if (!t) return false;
    const toks = t.split(" "), stripped = toks.map(heStrip).join(" ");
    return ans.some(a => {
      if ((" " + t + " ").includes(" " + a + " ") || (" " + stripped + " ").includes(" " + a + " ")) return true;
      if (a.includes(" ")) return false;
      const stem = y => y.length > 3 ? y.replace(/(ות|ים|ית|ה|ת)$/, "") : y;   // רבים / נקבה: משאלות = משאלה
      return toks.some(x => [x, heStrip(x)].some(y => stem(y) === stem(a) ||
        (a.length >= 4 && Math.abs(y.length - a.length) <= 1 && editDist(y, a) <= 1)));
    });
  });
}

// ---------- מסכים ----------
function dictCard(p) {
  return DICTS.map(D => {
    const ws = dictWords(D), known = ws.filter(w => p["dw:" + D.id + ":" + w.en]).length, r = p["dict-" + D.id];
    return `<a class="panel dictcard" href="#/dict/${D.id}">
      <div class="dicon">📝</div>
      <div class="dinfo"><div class="dtitle">הכתבה: <span class="en">${D.title}</span></div>
        <div class="sdesc">${ws.length} מילים · ${G(KID, "שומעת", "שומע")} מילה באנגלית ו${G(KID, "אומרת", "אומר")} בקול את התרגום</div>
        ${progressBar(known, ws.length, "מילים")}${r ? `<div class="ptext">התוצאה הכי טובה: ${r.best}/${r.total}</div>` : ""}</div></a>`;
  }).join("");
}

function showDict(D) {
  const p = load(), ws = dictWords(D);
  const miss = ws.filter(w => !p["dw:" + D.id + ":" + w.en]);
  h(`<div class="hero"><div class="stage">הכתבה</div><h1>📝 <span class="en">${D.title}</span></h1>
      <p>${G(KID, "לחצי", "לחץ")} על מילה כדי לשמוע אותה ולראות את התרגום. כשמוכנים – למבחן בעל-פה!</p></div>
    <div class="row center dictbtns">
      <a class="btn" href="#/dict/${D.id}/all">🎤 לבחון את עצמי (${ws.length} מילים)</a>
      ${miss.length && miss.length < ws.length ? `<a class="btn secondary" href="#/dict/${D.id}/miss">🔁 רק המילים שעוד לא ${G(KID, "ידעת", "ידעת")} (${miss.length})</a>` : ""}
      <a class="btn secondary" href="#/dict/${D.id}/ear">🙈 אתגר: רק לשמוע, בלי לראות</a>
    </div>
    ${D.groups.map(g => `<h3 class="section">${g.he} <span class="en muted">(${g.name})</span></h3>
      <div class="dictlist">${g.words.map(w => `<button class="dw ${p["dw:" + D.id + ":" + w.en] ? "known" : ""}" data-say="${esc(w.say || w.en)}">
        <span class="en">${esc(w.en)}</span><span class="dhe">${esc(w.he)}</span></button>`).join("")}</div>`).join("")}`);
  app.querySelectorAll(".dw").forEach(b => b.addEventListener("click", () => b.classList.toggle("open")));
}

let dictRec = null;
function dictStopRec() { if (dictRec) { const r = dictRec; dictRec = null; r.onend = null; try { r.abort(); } catch {} } }
window.addEventListener("hashchange", dictStopRec);

function dictQuiz(D, mode) {
  const p0 = load(), all = dictWords(D);
  let list = mode === "miss" ? all.filter(w => !p0["dw:" + D.id + ":" + w.en]) : all;
  if (!list.length) list = all;
  list = shuffle(list);
  const ear = mode === "ear";
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let i = 0, right = 0, state = "ask", heard = "", tries = 0;
  const wrong = [];

  const draw = () => {
    if (i >= list.length) return done();
    const w = list[i];
    h(`<div class="hero small"><div class="stage">הכתבה · <span class="en">${D.title}</span> · מילה ${i + 1} מתוך ${list.length}</div></div>
      <div class="pbar"><div style="width:${Math.round(i / list.length * 100)}%"></div></div>
      <div class="panel dictq">
        <button class="dword" data-say="${esc(w.say || w.en)}">${ear && state === "ask" ? "🔊 🔊 🔊" : `<span class="en">${esc(w.en)}</span>`}<small>🔊 ${G(KID, "לחצי", "לחץ")} לשמוע שוב</small></button>
        ${state === "ask" ? `
          <p class="center">מה התרגום בעברית? ${G(KID, "תגידי", "תגיד")} בקול 🎤</p>
          ${SR ? `<div class="center"><button class="bigmic" id="mic">🎤<span>לענות</span></button></div><div class="center live" id="live"></div>`
            : `<p class="center muted">בדפדפן הזה אין זיהוי דיבור. ${G(KID, "תגידי", "תגיד")} את התשובה בקול, ואז ${G(KID, "בדקי", "בדוק")}:</p>`}
          <div class="row center"><button class="linkbtn" id="show">👀 ${SR ? "לא יודע/ת – להראות את התשובה" : "להראות את התשובה"}</button></div>`
        : state === "right" ? `<div class="fbox good center"><div class="ftitle">✅ נכון!</div><div class="dans"><span class="en">${esc(w.en)}</span> = <b>${esc(w.he)}</b></div>${heard ? `<div class="muted">שמעתי: "${esc(heard)}"</div>` : ""}</div>`
        : `<div class="fbox center"><div class="ftitle">${state === "wrong" ? "🤔 עוד לא" : "💡 התשובה"}</div>
            ${heard ? `<div class="muted">שמעתי: "${esc(heard)}"</div>` : ""}
            <div class="dans"><span class="en">${esc(w.en)}</span> = <b>${esc(w.he)}</b></div>
            ${state === "wrong" && tries < 2 && SR ? `<button class="btn secondary" id="again">🎤 לנסות שוב</button>` : ""}
            ${state === "wrong" && SR ? `<div><button class="linkbtn" id="mine">המיקרופון לא הבין אותי – אמרתי נכון</button></div>` : ""}
            ${!SR && state === "shown" ? `<div class="row center"><button class="btn" id="selfOk">✅ ידעתי</button> <button class="btn secondary" id="selfNo">❌ לא ידעתי</button></div>` : ""}</div>`}
        ${state === "right" || (state !== "ask" && (SR || state === "wrong")) ? `<div class="center"><button class="btn" id="next">${i + 1 < list.length ? "למילה הבאה ⬅" : "לסיכום 🎉"}</button></div>` : ""}
      </div>`);
    const $ = id => document.getElementById(id);
    if ($("mic")) $("mic").onclick = () => listen(w);
    if ($("show")) $("show").onclick = () => { dictStopRec(); if (SR) { mark(w, false); } state = "shown"; heard = ""; draw(); };
    if ($("again")) $("again").onclick = () => { state = "ask"; heard = ""; draw(); };
    if ($("mine")) $("mine").onclick = () => { fix(w); state = "right"; heard = ""; draw(); };
    if ($("selfOk")) $("selfOk").onclick = () => { mark(w, true); state = "right"; draw(); };
    if ($("selfNo")) $("selfNo").onclick = () => { mark(w, false); next(); };
    if ($("next")) $("next").onclick = next;
    if (state === "ask" && tries === 0) setTimeout(() => say(w.say || w.en), 250);
  };
  let counted = false;
  function mark(w, ok) {   // רק הניסיון הראשון נספר בציון
    if (counted) return; counted = true;
    if (ok) right++; else wrong.push(w);
    const p = load(); if (ok) p["dw:" + D.id + ":" + w.en] = true; store(p);
  }
  function fix(w) {        // אחרי "המיקרופון לא הבין" – נחשב נכון
    const k = wrong.indexOf(w); if (k >= 0) { wrong.splice(k, 1); right++; }
    const p = load(); p["dw:" + D.id + ":" + w.en] = true; store(p);
  }
  function next() { dictStopRec(); i++; state = "ask"; heard = ""; tries = 0; counted = false; draw(); }
  function listen(w) {
    const mic = document.getElementById("mic"), live = document.getElementById("live");
    if (dictRec) { try { dictRec.stop(); } catch {} return; }
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    const r = new SR(); dictRec = r;
    r.lang = "he-IL"; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
    let alts = [], got = false;
    r.onresult = e => {
      const res = e.results[e.results.length - 1];
      live.textContent = res[0].transcript;
      if (res.isFinal) alts = alts.concat(Array.from(res).map(a => a.transcript));
      else alts = alts.concat([res[0].transcript]).slice(-5);
      if (res.isFinal && heMatch(alts, w)) { got = true; try { r.stop(); } catch {} }
    };
    r.onerror = e => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        dictRec = null; live.innerHTML = `<span class="ratehint">צריך לאשר גישה למיקרופון בדפדפן. בינתיים אפשר ללחוץ "להראות את התשובה".</span>`;
        mic.classList.remove("on"); mic.innerHTML = "🎤<span>לענות</span>";
      }
    };
    r.onend = () => {
      if (dictRec !== r) return; dictRec = null;
      heard = (alts.filter(Boolean).slice(-1)[0] || "").trim();
      if (!heard) { mic.classList.remove("on"); mic.innerHTML = "🎤<span>לענות</span>"; live.innerHTML = `<span class="muted">לא שמעתי 🙂 ${G(KID, "לחצי", "לחץ")} שוב ${G(KID, "ודברי", "ודבר")} קרוב לטלפון</span>`; return; }
      tries++;
      const ok = got || heMatch(alts, w);
      if (ok) { mark(w, true); state = "right"; } else { mark(w, false); state = "wrong"; }
      draw();
    };
    try { r.start(); } catch { dictRec = null; return; }
    mic.classList.add("on"); mic.innerHTML = "⏹<span>סיימתי</span>";
    live.innerHTML = `<span class="muted">🔴 מקשיב... ${G(KID, "תגידי", "תגיד")} את התרגום בעברית</span>`;
  }
  function done() {
    saveResult("dict-" + D.id, right, list.length);
    const pct = right / list.length;
    h(`<div class="hero"><div class="big">${pct >= .9 ? "🏆" : pct >= .7 ? "🌟" : "💪"}</div>
        <h1>${pct >= .9 ? "מעולה!" : pct >= .7 ? "יפה מאוד!" : "התחלה טובה!"}</h1>
        <p>${G(KID, "ידעת", "ידעת")} <b>${right}</b> מתוך <b>${list.length}</b> מילים</p></div>
      ${wrong.length ? `<div class="panel"><h3>מילים לחזור עליהן</h3><div class="dictlist">${wrong.map(w => `<button class="dw open" data-say="${esc(w.say || w.en)}"><span class="en">${esc(w.en)}</span><span class="dhe">${esc(w.he)}</span></button>`).join("")}</div></div>` : `<p class="center">✨ כל המילים נכונות – ${G(KID, "את מוכנה", "אתה מוכן")} להכתבה!</p>`}
      <div class="row center">${wrong.length ? `<a class="btn" href="#/dict/${D.id}/miss" id="redo">🔁 לתרגל רק את הטעויות</a>` : ""}
        <a class="btn secondary" href="#/dict/${D.id}">📝 לרשימת המילים</a></div>`);
    const redo = document.getElementById("redo");
    if (redo) redo.onclick = e => { e.preventDefault(); dictQuiz(D, "miss"); };
  }
  draw();
}

function routeDict(id, mode) {
  const D = dictOf(id) || DICTS[0];
  if (mode === "all" || mode === "miss" || mode === "ear") return dictQuiz(D, mode);
  showDict(D);
}
