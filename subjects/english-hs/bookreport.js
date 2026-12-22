// ===== Book Report: Pollyanna – לומדים את המשפטים של העבודה =====
// הטקסט באנגלית הוא בדיוק הטקסט של העבודה (לא לשנות!). he = תרגום לעברית, key = מילת מפתח לתרגיל השלמה.
const BR = {
  title: "Pollyanna",
  sections: [
    { id: "plot", en: "Plot", he: "העלילה", q: "What is the story about?", qhe: "מה מסופר בסיפור?", lines: [
      { en: "Pollyanna is an 11-year-old girl whose parents died.", he: "פוליאנה היא ילדה בת 11 שההורים שלה מתו.", key: "parents" },
      { en: "She goes to live with her Aunt Polly, who is very strict and not friendly at first.", he: "היא עוברת לגור אצל הדודה שלה, פולי, שהיא מאוד קפדנית ולא ידידותית בהתחלה.", key: "strict" },
      { en: "Pollyanna plays a special game called \"the glad game\" — she always tries to find something good in every bad situation.", he: "פוליאנה משחקת משחק מיוחד שנקרא \"משחק השמחה\" – היא תמיד מנסה למצוא משהו טוב בכל מצב רע.", key: "situation" },
      { en: "Because she is so positive, she slowly makes her aunt and the people in the town happier.", he: "בגלל שהיא כל כך חיובית, היא לאט לאט משמחת את הדודה שלה ואת האנשים בעיירה.", key: "positive" },
    ] },
    { id: "chars", en: "Main Characters", he: "הדמויות הראשיות", q: "Tell me about the characters.", qhe: "ספרי על הדמויות.", lines: [
      { en: "Pollyanna: A happy, kind, and positive 11-year-old girl.", he: "פוליאנה: ילדה בת 11 שמחה, טובת לב וחיובית.", key: "kind", name: "Pollyanna", desc: "A happy, kind, and positive 11-year-old girl." },
      { en: "Aunt Polly: Pollyanna's strict aunt who learns to love her.", he: "הדודה פולי: הדודה הקפדנית של פוליאנה, שלומדת לאהוב אותה.", key: "love", name: "Aunt Polly", desc: "Pollyanna's strict aunt who learns to love her." },
      { en: "Nancy: The nice young worker in the house and Pollyanna's good friend.", he: "ננסי: העובדת הצעירה והנחמדה בבית, והחברה הטובה של פוליאנה.", key: "worker", name: "Nancy", desc: "The nice young worker in the house and Pollyanna's good friend." },
      { en: "Jimmy Bean: A poor boy without parents whom Pollyanna tries to help.", he: "ג'ימי בין: ילד עני בלי הורים, שפוליאנה מנסה לעזור לו.", key: "poor", name: "Jimmy Bean", desc: "A poor boy without parents whom Pollyanna tries to help." },
      { en: "Dr. Chilton: The town doctor who knows Aunt Polly from the past.", he: "ד\"ר צ'ילטון: הרופא של העיירה, שמכיר את הדודה פולי מהעבר.", key: "past", name: "Dr. Chilton", desc: "The town doctor who knows Aunt Polly from the past." },
    ] },
    { id: "end", en: "Ending", he: "הסוף", q: "How does the story end?", qhe: "איך הסיפור נגמר?", lines: [
      { en: "At the end of the story, Pollyanna has a car accident and cannot walk.", he: "בסוף הסיפור, פוליאנה עוברת תאונת דרכים ולא יכולה ללכת.", key: "accident" },
      { en: "She feels very sad, but people from the town come to visit her and tell her how much she helped them.", he: "היא מרגישה מאוד עצובה, אבל אנשים מהעיירה באים לבקר אותה ומספרים לה כמה היא עזרה להם.", key: "visit" },
      { en: "Aunt Polly changes her attitude, shows her love, and sends Pollyanna to a special doctor so she can walk again.", he: "הדודה פולי משנה את היחס שלה, מראה את האהבה שלה, ושולחת את פוליאנה לרופא מיוחד כדי שתוכל ללכת שוב.", key: "attitude" },
    ] },
  ],
};
const BR_CHARS = BR.sections.find(s => s.id === "chars").lines;

// השאלות שעונים עליהן בקול: 3 השאלות של הבוק ריפורט + תרגול קצר על כל דמות בנפרד
function brSayQs() {
  return BR.sections.map(s => ({ id: s.id, main: true, q: s.q, qhe: s.qhe, lines: s.lines, target: s.lines.map(l => l.en).join(" "), ideas: BR_IDEAS[s.id], icon: { plot: "📘", chars: "👥", end: "🏁" }[s.id], tag: { plot: "העיקר", chars: "בקצרה", end: "הסוף" }[s.id] }));
}
const brKey = a => "br:" + a;

// ---------- דף הבית של הבוק ריפורט ----------
const brSayBest = (p, id) => { const r = p[brKey("say:" + id)]; return r && r.times ? r.best / r.total : null; };
function brCard(p) {
  const main = BR.sections.map(s => s.id), n = main.filter(id => (brSayBest(p, id) || 0) >= .7).length;
  return `<a class="panel brcard" href="#/br">
    <div class="bricon">📚</div>
    <div class="brinfo"><div class="brt">Book Report: <span class="en">${BR.title}</span></div>
      <div class="sdesc">מתרגלים להגיד בקול את התשובות לשאלות של העבודה</div>
      <div class="pbar"><div style="width:${Math.round(n / main.length * 100)}%"></div></div><div class="ptext">${n} מתוך ${main.length} שאלות ${G(KID, "את כבר עונה", "אתה כבר עונה")} טוב</div>
      <div class="brtrophy">🏆 הציון בבוק ריפורט: 98 – כל הכבוד!</div></div>
  </a>`;
}
function brSayCard(p, q) {
  const b = brSayBest(p, q.id), r = p[brKey("say:" + q.id)];
  return `<a class="step ${b !== null && b >= .7 ? "done" : "todo"} sayq" href="#/br/say/${q.id}">
    <div class="icon">${q.icon}</div>
    <div class="info"><div class="stitle en">${q.q}</div><div class="sdesc">${q.qhe} · <b>${q.tag}</b></div></div>
    <div class="sright">${b === null ? `<div class="now">🎤 לענות</div>` : `<div class="done-badge">${b >= .7 ? "✅" : "🌱"} ${r.best}/${r.total} רעיונות</div>${r.times > 1 ? `<div class="times">${G(KID, "ענית", "ענית")} ${r.times} פעמים</div>` : ""}`}</div>
  </a>`;
}
function showBR() {
  const p = load(), qs = brSayQs();
  h(`<div class="hero"><div class="stage">Book Report</div><h1>📚 <span class="en">${BR.title}</span></h1>
      <p>3 שאלות, ועונים עליהן <b>בקול</b>. ${G(KID, "בחרי", "בחר")} שאלה – אפשר בכל סדר.</p></div>
    <div class="panel instr">
      <b>📘 העיקר – על מה הסיפור:</b> זה החלק הכי חשוב, ${G(KID, "ספרי", "ספר")} אותו הכי מפורט.<br>
      <b>👥 הדמויות:</b> בקצרה – משפט אחד על כל דמות.<br>
      <b>🏁 הסוף:</b> מה קרה בסוף הסיפור.
    </div>
    <div class="steps">${qs.map(q => brSayCard(p, q)).join("")}</div>`);
}
function brSave(act, right, total) {
  const p = load(), k = brKey(act);
  const r = p[k] || { best: 0, times: 0 };
  r.times++; if (total) { r.best = Math.max(r.best, right); r.total = total; r.last = right; }
  p[k] = r; store(p);
  const sq = brSayQs().find(q => "say:" + q.id === act);
  reportTask(KID, "אנגלית", k, `בוק ריפורט – עונה בקול: ${sq ? sq.q : act}`, total ? right : null, total || null);
}
// ---------- עונים בקול על 3 השאלות (כמו בבוק ריפורט) ----------
// היא מדברת, האתר מקליט (כדי שתוכל לשמוע את עצמה) ומזהה את הדיבור,
// ואז בודק אילו רעיונות מהתשובה היא אמרה ומה כדאי להוסיף.
// ideas: כל רעיון = קבוצות מילים; מספיקה מילה אחת מכל קבוצה (min = כמה קבוצות צריך).
const BR_IDEAS = {
  plot: [
    { g: [["11", "eleven"], ["parents", "parent"], ["died", "dead", "die"]], min: 2, he: "פוליאנה בת 11 וההורים שלה מתו", en: "Pollyanna is an 11-year-old girl whose parents died." },
    { g: [["aunt", "polly"], ["live", "lives", "living", "goes", "go"]], he: "היא עוברת לגור אצל הדודה פולי", en: "She goes to live with her Aunt Polly." },
    { g: [["strict", "friendly", "unfriendly"]], he: "הדודה קפדנית ולא ידידותית בהתחלה", en: "Aunt Polly is very strict and not friendly at first." },
    { g: [["glad"], ["game"]], min: 1, he: "המשחק המיוחד – the glad game", en: "Pollyanna plays a special game called \"the glad game\"." },
    { g: [["good"], ["bad", "situation"]], he: "במשחק היא מוצאת משהו טוב בכל מצב רע", en: "She always tries to find something good in every bad situation." },
    { g: [["positive"], ["happier", "happy"], ["town", "people"]], min: 2, he: "בזכותה הדודה ואנשי העיירה נעשים שמחים יותר", en: "She slowly makes her aunt and the people in the town happier." },
  ],
  chars: [
    { g: [["pollyanna"], ["happy", "kind", "positive"]], he: "פוליאנה – שמחה, טובת לב וחיובית", en: "Pollyanna: A happy, kind, and positive 11-year-old girl." },
    { g: [["aunt", "polly"], ["strict", "love", "loves"]], he: "הדודה פולי – קפדנית, ולומדת לאהוב את פוליאנה", en: "Aunt Polly: Pollyanna's strict aunt who learns to love her." },
    { g: [["nancy"], ["worker", "works", "work", "friend"]], he: "ננסי – העובדת בבית והחברה של פוליאנה", en: "Nancy: The nice young worker in the house and Pollyanna's good friend." },
    { g: [["jimmy", "bean"], ["poor", "parents", "help"]], he: "ג'ימי בין – ילד עני בלי הורים שפוליאנה עוזרת לו", en: "Jimmy Bean: A poor boy without parents whom Pollyanna tries to help." },
    { g: [["chilton", "doctor", "dr"], ["past", "knows", "know", "town"]], he: "ד\"ר צ'ילטון – הרופא של העיירה שמכיר את הדודה מהעבר", en: "Dr. Chilton: The town doctor who knows Aunt Polly from the past." },
  ],
  end: [
    { g: [["accident", "car"]], he: "פוליאנה עוברת תאונת דרכים", en: "Pollyanna has a car accident." },
    { g: [["walk", "walking"]], he: "היא לא יכולה ללכת", en: "She cannot walk." },
    { g: [["sad", "unhappy"]], he: "היא מרגישה עצובה", en: "She feels very sad." },
    { g: [["visit", "visits", "visited", "come", "comes"], ["helped", "help", "helps"]], min: 1, he: "אנשים מהעיירה באים לבקר ומספרים כמה היא עזרה להם", en: "People from the town come to visit her and tell her how much she helped them." },
    { g: [["attitude", "changes", "change", "love", "loves"]], he: "הדודה פולי משנה את היחס שלה ומראה אהבה", en: "Aunt Polly changes her attitude and shows her love." },
    { g: [["doctor"], ["special", "again", "walk"]], he: "הדודה שולחת אותה לרופא מיוחד כדי שתלך שוב", en: "She sends Pollyanna to a special doctor so she can walk again." },
  ],
};
// מילים שהמיקרופון נוטה לשמוע אחרת
function brFixHeard(t) {
  return " " + norm(t).replace(/-/g, " ") + " ";
}
function brHeardWords(t) {
  return brFixHeard(t)
    .replace(/\b(poll?y ?ann?a|pollyana|polyana|polly and a|holly anna)\b/g, "pollyanna")
    .replace(/\b(ant|aren't|aunty|auntie)\b/g, "aunt")
    .replace(/\b(shelton|chiltern|chilten|chelton)\b/g, "chilton")
    .replace(/\bcan ?not\b|\bcan't\b/g, "cannot")
    .split(" ").filter(Boolean);
}
function brCheckIdeas(ideas, text) {
  const words = new Set(brHeardWords(text));
  return (typeof ideas === "string" ? BR_IDEAS[ideas] : ideas).map(idea => {
    // מספיקה גם צורה עם סיומת (walks, helped, visiting...)
    const has = w => words.has(w) || ["s", "es", "d", "ed", "ing"].some(x => words.has(w + x));
    const hits = idea.g.filter(grp => grp.some(has)).length;
    return { ...idea, ok: hits >= (idea.min || idea.g.length) };
  });
}

const BR_SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let brLive = null;   // הקלטה פעילה
function brStopAll() {
  if (!brLive) return;
  const L = brLive; brLive = null; L.user = true;
  try { L.rec && L.rec.stop(); } catch {}
  try { L.mr && L.mr.state !== "inactive" && L.mr.stop(); } catch {}
  if (L.stream) L.stream.getTracks().forEach(t => t.stop());
}
window.addEventListener("hashchange", brStopAll);

// ---------- בדיקת דקדוק ועובדות מהסיפור (טעויות נפוצות) ----------
// עובד על מה שהמיקרופון שמע. [ביטוי, מה עדיף להגיד (פונקציה או טקסט), הסבר בעברית]
const BR_3SG = { go: "goes", play: "plays", try: "tries", feel: "feels", have: "has", make: "makes", live: "lives", want: "wants",
  help: "helps", learn: "learns", come: "comes", send: "sends", show: "shows", change: "changes", know: "knows", work: "works",
  find: "finds", love: "loves", look: "looks", tell: "tells", think: "thinks", become: "becomes", visit: "visits", walk: "walks", say: "says" };
const BR_BASE = Object.fromEntries(Object.entries(BR_3SG).map(([a, b]) => [b, a]));
const BR_SUBJ = "she|he|pollyanna|polly|nancy|jimmy|bean|chilton|doctor|it";
const BR_GRAMMAR = [
  [new RegExp(`\\b(${BR_SUBJ}) (${Object.keys(BR_3SG).join("|")})\\b`, "g"), (m, a, v) => v === "help" ? `${a} helped` : `${a} ${BR_3SG[v]}`,
    "בזמן הווה, אחרי she / he / שם של דמות, מוסיפים s לפועל"],
  [/\b(can|cannot|could|couldn't) (walks|goes|plays|helps|finds)\b/g, (m, a, v) => `${a} ${BR_BASE[v]}`, "אחרי can / cannot הפועל בא בלי s"],
  [/\b(she|he|it) don't\b/g, (m, a) => `${a} doesn't`, "עם she / he אומרים doesn't, לא don't"],
  [/\bpeople (comes|tells|visits|is|was|says)\b/g, (m, v) => `people ${{ comes: "come", tells: "tell", visits: "visit", is: "are", was: "were", says: "say" }[v]}`, "people זה רבים – בלי s בפועל"],
  [/\bparents (is|was)\b/g, (m, v) => `parents ${v === "is" ? "are" : "were"}`, "parents זה רבים – are / were"],
  [/\ba (11|eleven)\b/g, (m, n) => `an ${n}`, "לפני eleven (שמתחיל בצליל של תנועה) אומרים an"],
  [/\b(11|eleven) years old girl\b/g, () => "11-year-old girl", "כשהגיל בא לפני שם עצם, מחברים במקפים ובלי s"],
];
const BR_FACTS = [
  [/\baunt polly is (very )?(nice|friendly|kind|warm) at first\b/, "בהתחלה הדודה פולי קפדנית ולא ידידותית – היא משתנה רק בסוף."],
  [/\bjimmy( bean)? (is|was) (a )?rich\b/, "ג'ימי בין הוא ילד עני (poor), בלי הורים."],
  [/\bnancy (is|was) (her|pollyanna's|pollyanna) (sister|aunt|mother|mom|cousin)\b/, "ננסי היא העובדת בבית (the worker in the house) והחברה של פוליאנה."],
  [/\b(pollyanna|she) (dies|died|is dead) at the end\b/, "פוליאנה לא מתה בסוף – היא נפצעת בתאונה, ובסוף הולכת לרופא מיוחד כדי ללכת שוב."],
  [/\b(dr|doctor) chilton (is|was) (her|pollyanna's) (father|dad|uncle)\b/, "ד\"ר צ'ילטון הוא הרופא של העיירה שמכיר את הדודה פולי מהעבר."],
  [/\b(nobody|no one) (comes|came|visits|visited)\b/, "בסוף הרבה אנשים מהעיירה באים לבקר את פוליאנה."],
  [/\b(she|pollyanna) (lives|goes to live) with her (grandmother|grandma|parents|mother|father)\b/, "פוליאנה עוברת לגור אצל הדודה שלה, Aunt Polly."],
];
function brGrammar(text) {
  const t = brHeardWords(text).join(" "), out = [];
  BR_GRAMMAR.forEach(([re, fix, he]) => {
    t.replace(re, (...a) => { const said = a[0]; const better = typeof fix === "function" ? fix(...a) : fix; if (said !== better && !out.some(o => o.said === said)) out.push({ said, better, he }); return said; });
  });
  return out;
}
const brFacts = text => { const t = brHeardWords(text).join(" "); return BR_FACTS.filter(([re]) => re.test(t)).map(([, he]) => he); };

function brAnswer(qid) {
  const items = brSayQs().map(q => ({ ...q, heard: "", audio: null, res: null, best: 0, hint: false }));
  let i = Math.max(0, items.findIndex(x => x.id === qid)), typeMode = false;
  const draw = () => {
    const it = items[i];
    const hintWords = [...new Set(it.lines.map(l => l.name || l.key).concat(it.lines.filter(l => l.name).map(l => l.key)))];
    const res = it.res;
    const good = res ? res.ideas.filter(x => x.ok) : [], miss = res ? res.ideas.filter(x => !x.ok) : [];
    const P = res ? good.length / res.ideas.length : 0;
    h(`<div class="qtabs">${items.map((x, k) => `<button class="qtab ${k === i ? "on" : ""} ${x.main ? "" : "small"}" data-k="${k}">${x.icon + " " + { plot: "על מה הסיפור", chars: "הדמויות", end: "הסוף" }[x.id]}</button>`).join("")}</div>
      <div class="panel brq">
        <div class="bigq en">${it.q} <button class="sp" id="sayQ">🔊</button></div>
        <div class="muted center">${it.qhe}</div>
        ${!res ? `
          <div class="secinstr center">${G(KID, "עני", "ענה")} בקול, באנגלית, מהזיכרון – בדיוק כמו בבוק ריפורט. ${G(KID, "לחצי", "לחץ")} על הכפתור, ${G(KID, "דברי", "דבר")}, ובסוף ${G(KID, "לחצי", "לחץ")} "סיימתי".</div>
          ${it.hint ? `<div class="hint en">💡 ${hintWords.join(" · ")}</div>` : ""}
          ${BR_SR && !typeMode ? `
            <div class="center"><button class="bigmic" id="micBtn">🎤<span>להתחיל לדבר</span></button></div>
            <div class="center live en" id="live"></div>
            <div class="center" id="micMsg"></div>` : `
            ${BR_SR ? "" : `<div class="ratehint">הדפדפן הזה לא יודע לזהות דיבור. ${G(KID, "פתחי", "פתח")} את האתר ב-Chrome או ב-Safari כדי לענות בקול. בינתיים אפשר לכתוב:</div>`}
            <textarea id="typed" class="en" dir="ltr" rows="5" placeholder="Answer in English...">${esc(it.heard)}</textarea>
            <div class="row"><button class="btn" id="checkTyped">✔ בדיקה</button></div>`}
          <div class="row"><button class="btn secondary" id="hintBtn" ${it.hint ? "disabled" : ""}>💡 רמז: מילים חשובות</button>
            ${BR_SR ? `<button class="linkbtn" id="modeBtn">${typeMode ? "🎤 חזרה לדיבור" : "⌨️ אין מיקרופון? לכתוב במקום"}</button>` : ""}</div>`
        : `
          <div class="fbox ${P >= .7 ? "good" : "grow"}">
            <div class="ftitle">${P === 1 ? "🏆 תשובה מצוינת! אמרת את כל הרעיונות" : P >= .7 ? "✅ תשובה טובה מאוד!" : P >= .4 ? "👍 התחלה טובה – חלק מהתשובה כבר אצלך" : "🌱 התחלנו! עוד קצת תרגול וזה יישב"}
              <span class="pctag">${good.length}/${res.ideas.length} רעיונות</span></div>
            ${good.length ? `<div class="fsec"><b>💚 מה אמרת טוב:</b><ul>${good.map(x => `<li>${x.he}</li>`).join("")}</ul></div>` : ""}
            ${miss.length ? `<div class="fsec"><b>🌱 מה כדאי להוסיף:</b><ul>${miss.map(x => `<li>${x.he}<div class="en sayit">"${esc(x.en)}" <button class="sp" data-s="${esc(x.en)}">🔊</button></div></li>`).join("")}</ul></div>` : ""}
            ${res.facts.length ? `<div class="fsec"><b>📖 לבדוק מול הסיפור:</b><ul>${res.facts.map(f => `<li>${f}</li>`).join("")}</ul></div>` : ""}
            <div class="fsec"><b>✏️ דקדוק:</b> ${res.gram.length ? `<ul>${res.gram.map(g => `<li><span class="en wsaid">${esc(g.said)}</span> ← עדיף: <span class="en wbetter">${esc(g.better)}</span><div class="muted">${g.he}</div></li>`).join("")}</ul>`
              : `✨ לא מצאתי טעויות דקדוק נפוצות – יפה!`}</div>
            ${res.tips.length ? `<div class="fsec"><b>💡 טיפ:</b><ul>${res.tips.map(t => `<li>${t}</li>`).join("")}</ul></div>` : ""}
          </div>
          ${it.audio ? `<div class="center"><b>🎧 ההקלטה שלך:</b><br><audio controls src="${it.audio}"></audio></div>` : ""}
          <details class="heard"><summary>מה המיקרופון שמע?</summary><div class="en">${esc(it.heard) || "—"}</div>
            <div class="muted">לפעמים המיקרופון לא שומע מילה נכון – זה לא אומר שטעית 🙂</div></details>
          <details class="heard"><summary>📄 התשובה המלאה מהעבודה</summary><div class="en">${esc(it.target)} <button class="sp" data-s="${esc(it.target)}">🔊</button></div></details>
          <div class="row"><button class="btn secondary" id="retry">🔁 לענות שוב</button></div>`}
      </div>
      <div class="navrow"><a class="btn secondary" href="#/br">📋 כל השאלות</a>
        <button class="btn" id="next">${i === items.length - 1 ? "📚 סיום" : "לשאלה הבאה ⬅"}</button></div>`);
    app.querySelectorAll(".qtab").forEach(b => b.onclick = () => { brStopAll(); i = +b.dataset.k; history.replaceState(null, "", "#/br/say/" + items[i].id); draw(); });

    document.getElementById("sayQ").onclick = () => say(it.q, 0.85);
    app.querySelectorAll("[data-s]").forEach(b => b.onclick = () => say(b.dataset.s, 0.85));
    const hb = document.getElementById("hintBtn"); if (hb) hb.onclick = () => { it.hint = true; draw(); };
    const mo = document.getElementById("modeBtn"); if (mo) mo.onclick = () => { brStopAll(); typeMode = !typeMode; draw(); };
    const rt = document.getElementById("retry"); if (rt) rt.onclick = () => { it.res = null; it.heard = ""; it.audio = null; it.hint = false; draw(); };
    const evaluate = () => {
      const ideas = brCheckIdeas(it.ideas, it.heard);
      const n = brHeardWords(it.heard).length, tips = [];
      if (n < 12) tips.push(`התשובה קצרה. ${G(KID, "נסי", "נסה")} להגיד כמה משפטים מלאים – כל רעיון במשפט משלו.`);
      if (it.id === "chars" && ideas.filter(x => x.ok).length < 5) tips.push(`בשאלה על הדמויות כדאי לעבור על כל 5 הדמויות לפי הסדר: Pollyanna, Aunt Polly, Nancy, Jimmy Bean, Dr. Chilton – ועל כל אחת משפט אחד.`);
      if (it.id === "plot" && !ideas[0].ok) tips.push(`פתיחה טובה: "Pollyanna is an 11-year-old girl whose parents died."`);
      if (it.id === "end" && !ideas[0].ok) tips.push(`פתיחה טובה: "At the end of the story, Pollyanna has a car accident..."`);
      it.res = { ideas, tips, gram: brGrammar(it.heard), facts: brFacts(it.heard) };
      it.best = Math.max(it.best, ideas.filter(x => x.ok).length / ideas.length);
      brSave("say:" + it.id, ideas.filter(x => x.ok).length, ideas.length);
      draw();
    };
    const ct = document.getElementById("checkTyped");
    if (ct) ct.onclick = () => { const v = document.getElementById("typed").value.trim(); if (!v) return; it.heard = v; it.audio = null; evaluate(); };

    const mb = document.getElementById("micBtn");
    if (mb) mb.onclick = async () => {
      const msg = document.getElementById("micMsg"), live = document.getElementById("live");
      if (brLive) {   // סיימתי
        const L = brLive; L.user = true;
        mb.disabled = true; mb.innerHTML = "⏳<span>בודק...</span>";
        try { L.rec && L.rec.stop(); } catch {}
        try { L.mr && L.mr.state !== "inactive" && L.mr.stop(); } catch {}
        setTimeout(() => L.finish(), 900);
        return;
      }
      if ("speechSynthesis" in window) speechSynthesis.cancel();
      const L = brLive = { text: "", chunks: [], user: false, done: false };
      L.finish = () => {
        if (L.done) return; L.done = true;
        if (L.stream) L.stream.getTracks().forEach(t => t.stop());
        if (brLive === L) brLive = null;
        if (L.chunks.length) it.audio = URL.createObjectURL(new Blob(L.chunks, { type: L.mr.mimeType || "audio/webm" }));
        it.heard = L.text.trim();
        if (!it.heard) { draw(); const m = document.getElementById("micMsg"); if (m) m.innerHTML = `<div class="ratehint">לא שמעתי תשובה 🙂 ${G(KID, "נסי", "נסה")} שוב – ${G(KID, "דברי", "דבר")} קרוב לטלפון ובקול ברור.</div>`; return; }
        evaluate();
      };
      // הקלטה – כדי לשמוע את עצמה (אם המכשיר מאפשר)
      try {
        if (navigator.mediaDevices && window.MediaRecorder) {
          L.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          L.mr = new MediaRecorder(L.stream);
          L.mr.ondataavailable = e => e.data && e.data.size && L.chunks.push(e.data);
          L.mr.start();
        }
      } catch (e) { L.stream = null; L.mr = null; }
      const startRec = () => {
        const r = new BR_SR(); L.rec = r;
        r.lang = "en-US"; r.continuous = true; r.interimResults = true;
        let interim = "";
        r.onresult = e => {
          interim = "";
          for (let k = e.resultIndex; k < e.results.length; k++) {
            if (e.results[k].isFinal) L.text += " " + e.results[k][0].transcript;
            else interim += e.results[k][0].transcript;
          }
          live.textContent = (L.text + " " + interim).trim();
        };
        r.onerror = e => {
          if (e.error === "audio-capture" && L.mr) {   // מכשירים שלא מאפשרים הקלטה וזיהוי ביחד – ממשיכים בלי הקלטה
            try { L.mr.stop(); } catch {} L.stream.getTracks().forEach(t => t.stop()); L.mr = null; L.chunks = [];
            return;
          }
          if (e.error === "not-allowed" || e.error === "service-not-allowed") {
            L.user = true; L.done = true; brStopAll();
            msg.innerHTML = `<div class="ratehint">הדפדפן חסם את המיקרופון. צריך לאשר גישה למיקרופון (באייפון: הגדרות ← Safari ← מיקרופון, וגם הגדרות ← Siri ← הכתבה פועלת). בינתיים אפשר ללחוץ "לכתוב במקום".</div>`;
            mb.innerHTML = "🎤<span>להתחיל לדבר</span>"; mb.classList.remove("on");
          }
        };
        r.onend = () => {
          if (L.done) return;
          if (!L.user) { try { startRec(); } catch { L.finish(); } return; }   // הדפדפן עצר לבד – ממשיכים להקשיב
          L.finish();
        };
        r.start();
      };
      try { startRec(); } catch { L.finish(); return; }
      mb.classList.add("on"); mb.innerHTML = "⏹<span>סיימתי</span>";
      msg.innerHTML = `<span class="muted">🔴 מקשיב... ${G(KID, "דברי", "דבר")} באנגלית</span>`;
    };
    document.getElementById("next").onclick = () => {
      brStopAll();
      if (i < items.length - 1) { i++; history.replaceState(null, "", "#/br/say/" + items[i].id); draw(); return; }
      location.hash = "#/br";
    };
  };
  draw();
}

function routeBR(act) {
  const sub = location.hash.replace(/^#\/?/, "").split("/")[2];
  if (act === "say") return brAnswer(sub);
  return showBR();   // כל כתובת אחרת (גם של תרגולים ישנים) – לרשימת השאלות
}
