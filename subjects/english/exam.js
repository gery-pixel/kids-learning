// ===== הכנה למבחן - יחידה 1 =====
// לפי דף ההנחיות: יודעים פירוש מילים (בלי לכתוב), מילה יוצאת דופן, משפט לתמונה,
// הבנת הנקרא, השלמת משפטים ממאגר מילים, משפטי היכרות, פרטים על עצמי.

const EXAM_ACTS = [
  { id: "picture", name: "משפט ותמונה",        icon: "🖼️", desc: "בוחרים את המשפט שמתאים לתמונה" },
  { id: "odd",     name: "מילה יוצאת דופן",   icon: "🔍", desc: "מוצאים את המילה שלא שייכת לקבוצה" },
  { id: "fill",    name: "משלימים משפטים",     icon: "🧩", desc: "בוחרים מילה מהמאגר להשלמת המשפט" },
  { id: "reading", name: "קוראים ועונים",      icon: "📖", desc: "קוראים טקסט קצר ועונים על שאלות" },
  { id: "aboutme", name: "הכרטיס שלי",         icon: "🪪", desc: "...My name is... I live in" },
  { id: "intro",   name: "משפטי היכרות",       icon: "👋", desc: "?What's your name ועוד" },
];

// 3. מילה יוצאת דופן
const ODD = [
  { words: ["book", "notebook", "pencil", "lunch"], odd: "lunch", why: "כל השאר הם דברים שיש בילקוט" },
  { words: ["brother", "sister", "family", "chair"], odd: "chair", why: "כל השאר קשורים למשפחה" },
  { words: ["math", "art", "music", "house"], odd: "house", why: "כל השאר הם מקצועות בבית הספר" },
  { words: ["talk", "write", "see", "paper"], odd: "paper", why: "כל השאר הם פעולות (מה עושים)" },
  { words: ["happy", "nice", "new", "fly"], odd: "fly", why: "כל השאר מתארים איך משהו (תארים)" },
  { words: ["teacher", "pupil", "friend", "computer"], odd: "computer", why: "כל השאר הם אנשים" },
  { words: ["school", "house", "town", "happy"], odd: "happy", why: "כל השאר הם מקומות" },
  { words: ["computer", "board", "chair", "learn"], odd: "learn", why: "כל השאר הם חפצים בכיתה" },
  { words: ["English", "math", "sports", "brother"], odd: "brother", why: "כל השאר הם מקצועות" },
  { words: ["want", "need", "meet", "notebook"], odd: "notebook", why: "כל השאר הם פעולות" },
  { words: ["day", "week", "bird", "lesson"], odd: "bird", why: "כל השאר קשורים לזמן" },
  { words: ["eraser", "pencil", "paper", "town"], odd: "town", why: "כל השאר משמשים לכתיבה" },
];

// 4. משפט שמתאים לתמונה
const PICTURES = [
  { pic: "🐦🕊️", ok: "The bird can fly.", no: ["The bird can write.", "The bird is a teacher."], he: "הציפור יכולה לעוף." },
  { pic: "🧑‍🏫✍️", ok: "The teacher can write.", no: ["The teacher can fly.", "The teacher is a bird."], he: "המורה יכולה לכתוב." },
  { pic: "👧📓✏️", ok: "I write in my notebook.", no: ["I see a bird.", "I have lunch."], he: "אני כותבת במחברת שלי." },
  { pic: "😃👭", ok: "I am happy with my friend.", no: ["I am in a math lesson.", "I need a pencil."], he: "אני שמחה עם החברה שלי." },
  { pic: "🧒💻", ok: "The pupil has a new computer.", no: ["The pupil has a new book.", "The teacher has a bird."], he: "לתלמיד יש מחשב חדש." },
  { pic: "🎵🎶", ok: "We have music today.", no: ["We have math today.", "We have sports today."], he: "יש לנו מוזיקה היום." },
  { pic: "⚽🏃‍♀️", ok: "My favorite lesson is sports.", no: ["My favorite lesson is art.", "My favorite lesson is English."], he: "השיעור האהוב עליי הוא ספורט." },
  { pic: TOPICS.flatMap(t => t.words).find(w => w.en === "phone number").pic, ok: "This is my phone number.", no: ["This is my house.", "This is my school."], he: "זה מספר הטלפון שלי." },
  { pic: "👦👧", ok: "This is my brother and my sister.", no: ["This is my teacher.", "This is my computer."], he: "זה אח שלי ואחות שלי." },
  { pic: "📕🧽✏️", ok: "I have a book, an eraser and a pencil.", no: ["I have a book, a chair and a computer.", "I have a bird and a house."], he: "יש לי ספר, מחק ועיפרון." },
  { pic: "🥪🍎", ok: "It is lunch time.", no: ["It is English time.", "It is homework time."], he: "זה זמן ארוחת צהריים." },
  { pic: "🏫🧒👧", ok: "The pupils are at school.", no: ["The pupils are in the house.", "The pupils can fly."], he: "התלמידים בבית הספר." },
];

// 6. השלמת משפטים ממאגר מילים
const FILL = [
  { s: "I write with a ___.", ok: "pencil", no: ["bird", "lunch"], he: "אני כותבת עם עיפרון." },
  { s: "A ___ can fly.", ok: "bird", no: ["chair", "book"], he: "ציפור יכולה לעוף." },
  { s: "The ___ writes on the board.", ok: "teacher", no: ["eraser", "week"], he: "המורה כותבת על הלוח." },
  { s: "I do my ___ at home.", ok: "homework", no: ["board", "town"], he: "אני עושה את שיעורי הבית בבית." },
  { s: "Seven days are one ___.", ok: "week", no: ["lesson", "paper"], he: "שבעה ימים הם שבוע אחד." },
  { s: "Nice to ___ you!", ok: "meet", no: ["write", "fly"], he: "נעים להכיר אותך!" },
  { s: "Can I have a pencil, ___?", ok: "please", no: ["happy", "new"], he: "אפשר לקבל עיפרון, בבקשה?" },
  { s: "My ___ is 5 School Street.", ok: "address", no: ["phone number", "family"], he: "הכתובת שלי היא רחוב בית הספר 5." },
  { s: "I am in fourth ___.", ok: "grade", no: ["town", "food"], he: "אני בכיתה ד'." },
  { s: "I have a ___ and a sister.", ok: "brother", no: ["computer", "board"], he: "יש לי אח ואחות." },
  { s: "My ___ lesson is music.", ok: "favorite", no: ["need", "fly"], he: "השיעור האהוב עליי הוא מוזיקה." },
  { s: "I ___ English at school.", ok: "learn", no: ["fly", "eraser"], he: "אני לומדת אנגלית בבית הספר." },
  { s: "I have a new book. I am ___!", ok: "happy", no: ["town", "lesson"], he: "יש לי ספר חדש. אני שמחה!" },
  { s: "___ for the pencil!", ok: "Thanks", no: ["Need", "Want"], he: "תודה על העיפרון!" },
];

// 5. הבנת הנקרא
const READINGS = [
  {
    title: "Dana",
    text: "Hi! My name is Dana. I am in fourth grade. I live in a small town. My school is near my house. My teacher is nice. My favorite lesson is art. I have a brother and a sister. My brother is Ben. I am happy at school!",
    he: "היי! קוראים לי דנה. אני בכיתה ד'. אני גרה בעיירה קטנה. בית הספר שלי קרוב לבית שלי. המורה שלי נחמדה. השיעור האהוב עליי הוא אמנות. יש לי אח ואחות. האח שלי הוא בן. אני שמחה בבית הספר!",
    qs: [
      { q: "What is her name?", qhe: "איך קוראים לה?", ok: "Dana", no: ["Ben", "Tom"] },
      { q: "What grade is Dana in?", qhe: "באיזו כיתה דנה?", ok: "fourth grade", no: ["first grade", "sixth grade"] },
      { q: "Where does Dana live?", qhe: "איפה דנה גרה?", ok: "in a small town", no: ["at school", "in a big house"] },
      { q: "What is her favorite lesson?", qhe: "מה השיעור האהוב עליה?", ok: "art", no: ["math", "music"] },
      { q: "Who is Ben?", qhe: "מי זה בן?", ok: "her brother", no: ["her teacher", "her friend"] },
      { q: "Is Dana happy at school?", qhe: "האם דנה שמחה בבית הספר?", ok: "Yes", no: ["No"] },
    ],
  },
  {
    title: "Tom",
    text: "This is Tom. Tom is a new pupil in my class. He is my friend. Tom likes music and sports. Today we have English and math. At lunch, Tom and I talk. After school, we do our homework.",
    he: "זה תום. תום הוא תלמיד חדש בכיתה שלי. הוא החבר שלי. תום אוהב מוזיקה וספורט. היום יש לנו אנגלית וחשבון. בארוחת הצהריים, תום ואני מדברים. אחרי בית הספר, אנחנו עושים שיעורי בית.",
    qs: [
      { q: "Who is Tom?", qhe: "מי זה תום?", ok: "a new pupil", no: ["a teacher", "a brother"] },
      { q: "What does Tom like?", qhe: "מה תום אוהב?", ok: "music and sports", no: ["art and math", "birds"] },
      { q: "What lessons do they have today?", qhe: "אילו שיעורים יש להם היום?", ok: "English and math", no: ["art and music", "sports"] },
      { q: "When do they talk?", qhe: "מתי הם מדברים?", ok: "at lunch", no: ["in the math lesson", "at home"] },
      { q: "What do they do after school?", qhe: "מה הם עושים אחרי בית הספר?", ok: "homework", no: ["sports", "lunch"] },
    ],
  },
];

// 7. משפטי היכרות - השאלה והתשובה הנכונה
function introItems() {
  return [
    { q: "What's your name?", qhe: "איך קוראים לך?", ok: "My name is " + (KID.en || "Dana") + ".", no: ["I live in Israel.", "I am in fourth grade."] },
    { q: "Where do you live?", qhe: G(KID, "איפה את גרה?", "איפה אתה גר?"), ok: "I live in Israel.", no: ["My name is Tom.", "I am happy."] },
    { q: "How old are you?", qhe: G(KID, "בת כמה את?", "בן כמה אתה?"), ok: "I am nine years old.", no: ["I live in a house.", "My teacher is nice."] },
    { q: "What grade are you in?", qhe: G(KID, "באיזו כיתה את?", "באיזו כיתה אתה?"), ok: "I am in fourth grade.", no: ["I am nine years old.", "I like music."] },
    { q: "What's your phone number?", qhe: "מה מספר הטלפון שלך?", ok: "My phone number is 052-1234567.", no: ["My address is 5 School Street.", "My name is Dana."] },
    { q: "What's your address?", qhe: "מה הכתובת שלך?", ok: "My address is 5 School Street.", no: ["My phone number is 052-1234567.", "I am in fourth grade."] },
    { q: "Who is your teacher?", qhe: "מי המורה שלך?", ok: "My teacher is Mrs. Cohen.", no: ["My brother is Ben.", "My friend is Tom."] },
    { q: "What's your favorite lesson?", qhe: "מה השיעור האהוב עליך?", ok: "My favorite lesson is English.", no: ["I live in Israel.", "I have a new computer."] },
    { q: "How are you?", qhe: "מה שלומך?", ok: "I am happy, thanks!", no: ["I am a pupil.", "My name is Dana."] },
    { q: "Nice to meet you!", qhe: "נעים להכיר!", ok: "Nice to meet you too!", no: ["Please write.", "See you."] },
  ];
}

// ---------- מסך ההכנה למבחן ----------
function showExam(act) {
  if (act === "odd") return runMC({
    key: "odd", items: ODD.map(o => ({
      prompt: `<p>איזו מילה <b>לא שייכת</b> לקבוצה?</p>`,
      options: o.words, ok: o.odd, en: true,
      note: `✅ <b class="en">${o.odd}</b> יוצאת דופן - ${o.why}`,
    })),
  });
  if (act === "picture") return runMC({
    key: "picture", items: PICTURES.map(p => ({
      prompt: `<div class="flash"><div class="pic">${p.pic}</div></div><p>איזה משפט מתאים לתמונה?</p>`,
      options: [p.ok, ...p.no], ok: p.ok, en: true, list: true,
      note: `<span class="en say" data-say="${p.ok}">${p.ok} 🔊</span><br>${p.he}`,
    })),
  });
  if (act === "fill") return runMC({
    key: "fill", items: FILL.map(f => ({
      prompt: `<p>איזו מילה משלימה את המשפט?</p>
        <div class="sentence en">${f.s.replace("___", '<span class="blank">____</span>')}</div>`,
      options: [f.ok, ...f.no], ok: f.ok, en: true,
      note: `<span class="en say" data-say="${f.s.replace("___", f.ok)}">${f.s.replace("___", "<b>" + f.ok + "</b>")} 🔊</span><br>${f.he}`,
    })),
  });
  if (act === "intro") return runMC({
    key: "intro", items: introItems().map(x => ({
      prompt: `<div class="sentence en say" data-say="${x.q}">${x.q} 🔊</div><p>מה התשובה המתאימה?</p>`,
      say: x.q, options: [x.ok, ...x.no], ok: x.ok, en: true, list: true,
      note: `<span class="en">${x.q}</span> = ${x.qhe}`,
    })),
  });
  if (act === "reading") return showReadingMenu();
  if (act && act.startsWith("reading-")) return runReading(+act.split("-")[1]);
  if (act === "aboutme") return showAboutMe();

  const p = loadProgress();
  const rows = withStates(EXAM_ACTS.map((a, i) => ({
    num: i + 1, href: `#/exam/${a.id}`, icon: a.icon, title: a.name, desc: a.desc, done: examDone(p, a.id),
    extra: a.id === "reading"
      ? `<div class="done-badge">📖 ${READINGS.filter((r, k) => isDone(p, "exam:reading-" + k)).length} מתוך ${READINGS.length} טקסטים</div>`
      : doneBadge(p, "exam:" + a.id, a.id === "aboutme" ? "aboutme" : ""),
  })));
  h(`
    <div class="hero"><div class="stage">שלב ${EXAM_STEP()} מתוך ${EXAM_STEP()}</div><h1>📝 הכנה למבחן - יחידה 1</h1>
      <p>כל סוגי השאלות שיהיו במבחן. לא צריך לדעת לכתוב את המילים - רק להבין אותן 😊</p></div>
    <div class="steps">${rows.map(stepRow).join("")}</div>`);
}

function examDone(p, id) {
  return id === "reading" ? READINGS.every((r, i) => isDone(p, "exam:reading-" + i)) : isDone(p, "exam:" + id);
}

// מנוע שאלות אמריקאיות כללי - עם מעבר קדימה ואחורה בין השאלות
// cfg: items[{prompt, options, ok, en, list, note, say, sayOnRight}], saveKey/key, back, backLabel, auto, choiceClass, keepOrder, onDraw
function runMC(cfg) {
  const items = cfg.keepOrder ? cfg.items : shuffle(cfg.items);
  const st = items.map(it => ({ opts: shuffle(it.options), done: false, first: null }));
  const scr = SCREEN;
  let q = 0, token = 0;
  const go = d => { q += d; q < items.length ? draw() : finish(); };
  const draw = () => {
    const my = ++token, it = items[q], s = st[q];
    h(`
      <div class="panel">
        <div class="progress">שאלה ${q + 1} / ${items.length}</div>
        ${it.prompt}
        <div class="choices ${it.list ? "list" : ""} ${it.en ? "en" : ""}">
          ${s.opts.map((o, k) => `<button class="choice ${cfg.choiceClass || ""} ${s.done && o === it.ok ? "right" : ""}" data-k="${k}">${o}</button>`).join("")}
        </div>
        <div class="feedback ${s.done ? "ok" : ""}" id="fb">${s.done ? "✅ " + G(KID, "ענית נכון", "ענית נכון") : ""}</div>
        <div class="note" id="note">${s.done ? it.note || "" : ""}</div>
        ${navRow(q, s.done, q === items.length - 1)}
      </div>`);
    if (cfg.onDraw) cfg.onDraw();
    if (!s.done && it.say) say(it.say);
    const fb = document.getElementById("fb"), nx = document.getElementById("nextQ");
    document.getElementById("prevQ").onclick = () => { if (q > 0) go(-1); };
    nx.onclick = () => go(1);
    app.querySelectorAll(".choice").forEach(b => b.onclick = () => {
      const o = s.opts[b.dataset.k];
      if (s.done) { if (it.en) say(o); return; }
      if (it.en) say(o);
      if (o === it.ok) {
        s.done = true; if (s.first === null) s.first = true;
        b.classList.add("right"); beep(true);
        fb.className = "feedback ok"; fb.textContent = praise();
        document.getElementById("note").innerHTML = it.note || "";
        nx.hidden = false;
        if (it.sayOnRight) say(it.sayOnRight);
        if (cfg.auto) setTimeout(() => { if (my === token && scr === SCREEN) go(1); }, 1500);
      } else {
        if (s.first === null) s.first = false;
        b.classList.remove("wrong"); void b.offsetWidth; b.classList.add("wrong"); beep(false);
        fb.className = "feedback bad"; fb.textContent = G(KID, "כמעט! נסי תשובה אחרת 💪", "כמעט! נסה תשובה אחרת 💪");
      }
    });
  };
  const finish = () => {
    const mistakes = st.filter(s => s.first === false).length;
    const ratio = 1 - mistakes / items.length;
    const stars = ratio >= 0.9 ? 3 : ratio >= 0.6 ? 2 : 1;
    saveStars(cfg.saveKey || "exam:" + cfg.key, stars);
    saveResult(cfg.saveKey || "exam:" + cfg.key, items.length - mistakes, items.length);
    showDone(cfg.back || "#/exam", stars, `צדקת בפעם הראשונה ב-${items.length - mistakes} מתוך ${items.length}`, cfg.backLabel || "חזרה להכנה למבחן");
  };
  draw();
}

// טקסט שכל מילה בו מוקראת בלחיצה
function clickableText(text) {
  return text.split(/(\s+)/).map(w => /\w/.test(w)
    ? `<span class="say" data-say="${w.replace(/[^\w'-]/g, "")}">${w}</span>` : w).join("");
}

function showReadingMenu() {
  const p = loadProgress();
  const rows = withStates(READINGS.map((r, i) => ({
    num: i + 1, href: `#/exam/reading-${i}`, icon: ["👧", "👦"][i] || "📄", title: `טקסט ${i + 1}: <span class="en">${r.title}</span>`,
    desc: `${r.qs.length} שאלות`, done: isDone(p, "exam:reading-" + i), extra: doneBadge(p, "exam:reading-" + i),
  })));
  h(`
    <div class="hero"><h1>📖 קוראים ועונים</h1><p>${G(KID, "קוראים", "קוראים")} את הטקסט ואז עונים על השאלות</p></div>
    <div class="steps">${rows.map(stepRow).join("")}</div>`);
}

function runReading(i) {
  const r = READINGS[i];
  if (!r) return showReadingMenu();
  const textBox = `
    <div class="reading">
      <div class="row" style="margin:0 0 10px"><button class="btn secondary" id="readAll">🔊 הקראת הטקסט</button>
        <button class="btn secondary" id="showHe">🇮🇱 תרגום</button></div>
      <div class="en text">${clickableText(r.text)}</div>
      <div class="he-text" id="heText" hidden>${r.he}</div>
    </div>`;
  // קודם קוראים את הטקסט, אחר כך עונים
  h(`<div class="panel"><h2 class="en">${r.title}</h2>${textBox}
      <p>אפשר ללחוץ על כל מילה כדי לשמוע אותה</p>
      <div class="row"><button class="btn" id="go">קראתי! לשאלות ⬅</button></div></div>`);
  bindReading(r);
  document.getElementById("go").onclick = () => {
    runMC({
      key: "reading-" + i, back: "#/exam/reading", backLabel: "חזרה לטקסטים", onDraw: () => bindReading(r), keepOrder: true,
      items: r.qs.map(x => ({
        prompt: textBox + `<div class="sentence en say" data-say="${x.q}">${x.q} 🔊</div><p>${x.qhe}</p>`,
        options: [x.ok, ...x.no], ok: x.ok, en: true,
      })),
    });
  };
}
function bindReading(r) {
  const ra = document.getElementById("readAll"), sh = document.getElementById("showHe");
  if (ra) ra.onclick = () => say(r.text);
  if (sh) sh.onclick = () => { const x = document.getElementById("heText"); x.hidden = !x.hidden; };
}

// 8. הכרטיס שלי - ממלאים פרטים ובונים משפטים
function showAboutMe() {
  const KEY = "aboutme_" + KID.id;
  const d = JSON.parse(localStorage.getItem(KEY) || "{}");
  const fields = [
    { id: "name", label: "My name is", he: "קוראים לי", ph: KID.en || "Dana" },
    { id: "live", label: "I live in", he: G(KID, "אני גרה ב...", "אני גר ב..."), ph: "Israel" },
    { id: "age", label: "I am ... years old", he: G(KID, "אני בת", "אני בן"), ph: "9", type: "number" },
    { id: "grade", label: "I am in ... grade", he: "אני בכיתה", options: ["first", "second", "third", "fourth", "fifth", "sixth"] },
    { id: "teacher", label: "My teacher is", he: "המורה שלי", ph: "Mrs. Cohen" },
    { id: "fav", label: "My favorite lesson is", he: "השיעור האהוב עליי", options: ["English", "math", "art", "music", "sports"] },
  ];
  h(`
    <div class="panel">
      <h2>🪪 הכרטיס שלי</h2>
      <p>${G(KID, "מלאי", "מלא")} את הפרטים <b>באותיות באנגלית</b>, ואז נשמע את הכרטיס</p>
      <div class="form">
        ${fields.map(f => `
          <label><span class="en">${f.label}</span> <small>(${f.he})</small>
            ${f.options
              ? `<select id="f_${f.id}" class="en">${f.options.map(o => `<option ${d[f.id] === o ? "selected" : ""}>${o}</option>`).join("")}</select>`
              : `<input id="f_${f.id}" class="en" type="${f.type || "text"}" placeholder="${f.ph}" value="${d[f.id] || ""}">`}
          </label>`).join("")}
      </div>
      <div class="row"><button class="btn" id="make">✨ בונים את הכרטיס</button></div>
      <div id="card"></div>
    </div>`);
  document.getElementById("make").onclick = () => {
    const v = {};
    fields.forEach(f => v[f.id] = document.getElementById("f_" + f.id).value.trim());
    if (/[֐-׿]/.test(Object.values(v).join(""))) {
      const fb = document.getElementById("card");
      fb.innerHTML = `<div class="feedback bad">${G(KID, "כתבי", "כתוב")} באותיות באנגלית 🙂 (אפשר לבקש עזרה)</div>`;
      return;
    }
    localStorage.setItem(KEY, JSON.stringify(v));
    const lines = [
      v.name && `My name is ${v.name}.`,
      v.live && `I live in ${v.live}.`,
      v.age && `I am ${v.age} years old.`,
      v.grade && `I am in ${v.grade} grade.`,
      v.teacher && `My teacher is ${v.teacher}.`,
      v.fav && `My favorite lesson is ${v.fav}.`,
    ].filter(Boolean);
    document.getElementById("card").innerHTML = `
      <div class="idcard en">${lines.map(l => `<div class="say" data-say="${l}">${l}</div>`).join("")}</div>
      <div class="row"><button class="btn secondary" id="readCard">🔊 תקריא לי</button></div>
      <p>לוחצים על משפט כדי לשמוע אותו, ומתרגלים להגיד אותו בקול 🎤</p>`;
    document.getElementById("readCard").onclick = () => say(lines.join(" "));
    saveStars("exam:aboutme", 1); saveResult("exam:aboutme", 1, 1); beep(true); confetti();
  };
}
