// ===== אפליקציית אנגלית =====
const params = new URLSearchParams(location.search);
const KID = getKid(params.get("kid")) || KIDS[0];
document.body.style.setProperty("--accent", KID.color);
document.title = "אנגלית - " + KID.name;

const app = document.getElementById("app");
const STORE_KEY = "progress_" + KID.id + "_english";

const ACTIVITIES = [
  { id: "cards",  name: "כרטיסיות",       icon: "🃏", desc: "לומדים מילים חדשות" },
  { id: "translate", name: "מה התרגום?",  icon: "🔁", desc: "קוראים מילה ובוחרים תרגום בעברית" },
  { id: "listen", name: "שומעים ובוחרים", icon: "👂", desc: "שומעים מילה ובוחרים תמונה" },
  { id: "read",   name: "קוראים ובוחרים", icon: "👀", desc: "רואים תמונה ובוחרים מילה" },
  { id: "speak",  name: "אומרים בקול",    icon: "🎤", desc: "אומרים את המילה והאתר מקשיב" },
  { id: "spell",  name: "בונוס: מאייתים", icon: "✏️", desc: "בונים מילה מאותיות (לא חובה למבחן)" },
];

// ---------- עזרים ----------
function loadProgress() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; }
}
function saveStars(key, stars) {
  const p = loadProgress();
  if (!p[key] || p[key] < stars) { p[key] = stars; localStorage.setItem(STORE_KEY, JSON.stringify(p)); }
}
function starsText(n, max = 3) { return "⭐".repeat(n) + "☆".repeat(max - n); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pickOthers(list, correct, n) { return shuffle(list.filter(w => w !== correct)).slice(0, n); }

let voice = null;
function chooseVoice() {
  const vs = speechSynthesis.getVoices().filter(v => v.lang.startsWith("en"));
  voice = vs.find(v => /en-US/i.test(v.lang) && /female|samantha|google/i.test(v.name)) || vs[0] || null;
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
function topicById(id) { return TOPICS.find(t => t.id === id); }

// ---------- ניווט ----------
document.getElementById("backBtn").onclick = () => {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (parts.length === 0) location.href = "../../kid.html?id=" + KID.id;
  else { parts.pop(); if (parts.length === 1 && parts[0] === "topic") parts.pop(); location.hash = "#/" + parts.join("/"); }
};
window.addEventListener("hashchange", route);
// כל אלמנט עם data-say מקריא את המילה בלחיצה
app.addEventListener("click", e => { const el = e.target.closest("[data-say]"); if (el) say(el.dataset.say); });

function route() {
  speechSynthesis && speechSynthesis.cancel();
  const [page, topicId, act] = location.hash.replace(/^#\/?/, "").split("/");
  window.scrollTo(0, 0);
  if (page === "abc") return showAlphabet();
  if (page === "exam") return showExam(topicId);
  if (page === "topic" && topicById(topicId)) {
    const t = topicById(topicId);
    if (act === "cards") return showCards(t);
    if (act === "translate") return showQuiz(t, "translate");
    if (act === "speak") return showSpeak(t);
    if (act === "listen") return showQuiz(t, "listen");
    if (act === "read") return showQuiz(t, "read");
    if (act === "spell") return showSpell(t);
    return showTopic(t);
  }
  showMenu();
}

// ---------- תפריט ראשי ----------
function showMenu() {
  const p = loadProgress();
  const total = TOPICS.length * SCORED.length * 3;
  const got = Object.entries(p).filter(([k]) => !k.endsWith(":cards")).reduce((s, [, v]) => s + v, 0);
  h(`
    <div class="hero"><h1>שלום ${KID.name}! 👋</h1><p>אספת ${got} מתוך ${total} כוכבים ⭐</p></div>
    <div class="grid">
      <a class="card exam-card" href="#/exam">
        <div class="big">📝</div><div class="title">הכנה למבחן</div><div class="sub">יחידה 1 - כל סוגי השאלות</div>
      </a>
      <a class="card" href="#/abc">
        <div class="big">🔤</div><div class="title">האותיות</div><div class="sub">כל האותיות באנגלית</div>
      </a>
      ${TOPICS.map(t => {
        const s = SCORED.reduce((a, x) => a + (p[t.id + ":" + x] || 0), 0);
        return `<a class="card" href="#/topic/${t.id}">
          <div class="big">${t.icon}</div>
          <div class="title">${t.name}</div>
          <div class="stars">${s} / ${SCORED.length * 3} ⭐</div>
        </a>`;
      }).join("")}
    </div>`);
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
  h(`
    <div class="hero"><h1>${t.icon} ${t.name}</h1><p>${t.words.length} מילים</p></div>
    <div class="grid">
      ${ACTIVITIES.map(a => `
        <a class="card" href="#/topic/${t.id}/${a.id}">
          <div class="big">${a.icon}</div>
          <div class="title">${a.name}</div>
          <div class="sub">${a.desc}</div>
          ${a.id === "cards" ? (p[t.id + ":cards"] ? '<div class="stars">✅ עברת</div>' : "")
                             : `<div class="stars">${starsText(p[t.id + ":" + a.id] || 0)}</div>`}
        </a>`).join("")}
    </div>`);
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
      else { saveStars(t.id + ":cards", 1); location.hash = "#/topic/" + t.id; }
    };
  };
  draw();
}

// ---------- חידון (שומעים / קוראים) ----------
function showQuiz(t, mode) {
  const questions = shuffle(t.words);
  let q = 0, mistakes = 0;

  const draw = () => {
    const w = questions[q];
    const opts = shuffle([w, ...pickOthers(t.words, w, 3)]);
    const prompt = mode === "listen"
      ? `<button class="speak" id="spk" style="width:110px;height:110px;font-size:3.5rem">🔊</button>
         <p>${G(KID, "לחצי על הרמקול, ואז בחרי", "לחץ על הרמקול, ואז בחר")} את התמונה הנכונה</p>`
      : mode === "translate"
      ? `<div class="flash"><div class="word en say" data-say="${w.en}">${w.en} 🔊</div></div><p>מה התרגום בעברית?</p>`
      : `<div class="flash"><div class="pic">${w.pic}</div></div><p>איך אומרים באנגלית?</p>`;
    h(`
      <div class="panel">
        <div class="progress">שאלה ${q + 1} / ${questions.length}</div>
        ${prompt}
        <div class="choices ${mode === "read" ? "en" : ""}">
          ${opts.map((o, k) => `<button class="choice ${mode === "listen" ? "pic" : ""}" data-k="${k}">
            ${mode === "listen" ? o.pic : mode === "translate" ? o.he : o.en}</button>`).join("")}
        </div>
        <div class="feedback" id="fb"></div>
      </div>`);
    if (mode === "listen") { say(w.en); document.getElementById("spk").onclick = () => say(w.en); }
    if (mode === "translate") say(w.en);

    let locked = false, firstTry = true;
    app.querySelectorAll(".choice").forEach(b => b.onclick = () => {
      if (locked) return;
      const o = opts[b.dataset.k];
      const fb = document.getElementById("fb");
      if (o === w) {
        locked = true;
        b.classList.add("right"); beep(true);
        fb.className = "feedback ok"; fb.textContent = praise() + (mode === "translate" ? `  ${w.en} = ${w.he}` : "");
        say(w.en);
        setTimeout(() => { q++; q < questions.length ? draw() : finish(); }, 1300);
      } else {
        if (firstTry) { mistakes++; firstTry = false; }
        b.classList.remove("wrong"); void b.offsetWidth; b.classList.add("wrong"); beep(false);
        fb.className = "feedback bad"; fb.textContent = G(KID, "כמעט! נסי תשובה אחרת 💪", "כמעט! נסה תשובה אחרת 💪");
        if (mode === "read") say(o.en);
      }
    });
  };

  const finish = () => {
    const ratio = 1 - mistakes / questions.length;
    const stars = ratio >= 0.9 ? 3 : ratio >= 0.6 ? 2 : 1;
    saveStars(t.id + ":" + mode, stars);
    showDone(t, stars, `צדקת בפעם הראשונה ב-${questions.length - mistakes} מתוך ${questions.length}`);
  };
  draw();
}

// ---------- איות ----------
function showSpell(t) {
  const questions = shuffle(t.words.filter(w => /^[a-z]+$/.test(w.en))).slice(0, 6);
  let q = 0, mistakes = 0;

  const draw = () => {
    const w = questions[q];
    const target = w.en.toUpperCase().split("");
    let typed = [];
    const tiles = shuffle(target.map((c, i) => ({ c, i })));
    h(`
      <div class="panel">
        <div class="progress">מילה ${q + 1} / ${questions.length}</div>
        <div class="flash"><div class="pic">${w.pic}</div></div>
        <div>${w.he} <button class="speak" id="spk" style="width:48px;height:48px;font-size:1.4rem">🔊</button></div>
        <div class="slots en">${target.map(() => '<div class="slot"></div>').join("")}</div>
        <div class="tiles en">${tiles.map((x, k) => `<button class="tile" data-k="${k}">${x.c}</button>`).join("")}</div>
        <div class="row"><button class="btn secondary" id="undo">↩ מחק</button></div>
        <div class="feedback" id="fb"></div>
      </div>`);
    say(w.en);
    document.getElementById("spk").onclick = () => say(w.en);
    const slots = app.querySelectorAll(".slot");
    const fb = document.getElementById("fb");
    const btns = app.querySelectorAll(".tile");

    btns.forEach(b => b.onclick = () => {
      const x = tiles[b.dataset.k];
      if (x.c !== target[typed.length]) {
        mistakes++;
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
        fb.className = "feedback ok"; fb.textContent = "כל הכבוד! 🎉";
        setTimeout(() => say(w.en), 400);
        setTimeout(() => { q++; q < questions.length ? draw() : finish(); }, 1600);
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
    showDone(t, stars, mistakes === 0 ? "בלי אף טעות! 🤩" : `אייתת ${questions.length} מילים באנגלית! 💪`);
  };
  draw();
}

// ---------- מסך סיום ----------
function showDone(t, stars, detail, backLabel) {
  const back = typeof t === "string" ? t : "#/topic/" + t.id;
  h(`
    <div class="panel">
      <div style="font-size:5rem">🏆</div>
      <h2 style="font-size:2rem;margin:8px 0">כל הכבוד ${KID.name}!</h2>
      <div style="font-size:3rem">${starsText(stars)}</div>
      <p>${detail}</p>
      <div class="row">
        <button class="btn" id="again">🔁 עוד פעם</button>
        <a class="btn secondary" href="${back}">${backLabel || "חזרה לנושא"}</a>
      </div>
    </div>`);
  confetti();
  document.getElementById("again").onclick = () => route();
}

// ---------- אומרים בקול (זיהוי דיבור) ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const SOUNDS_LIKE = {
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
function matches(heard, target) {
  target = target.toLowerCase();
  const ok = [target, ...(SOUNDS_LIKE[target] || [])];
  const words = heard.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
  const whole = words.join(" ");
  if (ok.some(x => (" " + whole + " ").includes(" " + x + " "))) return true;
  // סלחנות קטנה למילים ארוכות (ילדים לא תמיד מבטאים מושלם)
  return target.length >= 5 && words.some(w => lev(w, target) <= 1);
}

function showSpeak(t) {
  const questions = shuffle(t.words);
  let q = 0, firstTryOk = 0;

  if (!SR) {
    h(`<div class="panel"><div style="font-size:4rem">🎤😕</div>
      <h2>הדפדפן הזה לא יודע להקשיב</h2>
      <p>זיהוי דיבור עובד ב-<b>Chrome</b> (מחשב / אנדרואיד) וב-<b>Safari</b> באייפד / אייפון.</p>
      <a class="btn" href="#/topic/${t.id}">חזרה</a></div>`);
    return;
  }

  const draw = () => {
    const w = questions[q];
    let tries = 0;
    h(`
      <div class="panel">
        <div class="progress">מילה ${q + 1} / ${questions.length}</div>
        <div class="flash">
          <div class="pic say" data-say="${w.en}">${w.pic}</div>
          <div class="word en say" data-say="${w.en}">${w.en} 🔊</div>
          <div class="heb">${w.he}</div>
        </div>
        <p>${G(KID, "לחצי על המיקרופון ותגידי", "לחץ על המיקרופון ותגיד")} את המילה באנגלית</p>
        <button class="mic" id="mic">🎤</button>
        <div class="heard en" id="heard"></div>
        <div class="feedback" id="fb"></div>
        <div class="row"><button class="btn secondary" id="skip">${G(KID, "דלגי", "דלג")} ⬅</button></div>
      </div>`);
    const mic = document.getElementById("mic"), fb = document.getElementById("fb"), heard = document.getElementById("heard");
    let busy = false, done = false;
    const next = () => { q++; q < questions.length ? draw() : finish(); };
    document.getElementById("skip").onclick = () => { done = true; next(); };

    mic.onclick = () => {
      if (busy || done) return;
      speechSynthesis.cancel();
      const r = new SR();
      r.lang = "en-US"; r.maxAlternatives = 5; r.interimResults = false; r.continuous = false;
      busy = true; mic.classList.add("listening"); fb.textContent = ""; heard.textContent = "מקשיב... 👂";
      let got = false;
      r.onresult = e => {
        got = true;
        const alts = Array.from(e.results[0]).map(a => a.transcript);
        heard.textContent = "שמעתי: \"" + alts[0] + "\"";
        tries++;
        if (alts.some(a => matches(a, w.en))) {
          done = true; if (tries === 1) firstTryOk++;
          beep(true); fb.className = "feedback ok"; fb.textContent = praise() + " אמרת נכון!";
          mic.classList.add("ok");
          setTimeout(next, 1700);
        } else {
          beep(false); fb.className = "feedback bad";
          fb.textContent = tries >= 3 ? G(KID, "כמעט! תקשיבי עוד פעם ונמשיך 💪", "כמעט! תקשיב עוד פעם ונמשיך 💪") : G(KID, "כמעט! תקשיבי ונסי שוב 💪", "כמעט! תקשיב ונסה שוב 💪");
          setTimeout(() => say(w.en), 500);
          if (tries >= 3) { done = true; setTimeout(next, 2600); }
        }
      };
      r.onerror = e => {
        heard.textContent = "";
        fb.className = "feedback bad";
        fb.textContent = e.error === "not-allowed" || e.error === "service-not-allowed"
          ? "צריך לאשר גישה למיקרופון 🎤" : e.error === "no-speech" ? G(KID, "לא שמעתי, נסי שוב קצת יותר חזק 🙂", "לא שמעתי, נסה שוב קצת יותר חזק 🙂") : G(KID, "משהו השתבש, נסי שוב", "משהו השתבש, נסה שוב");
      };
      r.onend = () => { busy = false; mic.classList.remove("listening"); if (!got && heard.textContent.startsWith("מקשיב")) heard.textContent = ""; };
      r.start();
    };
  };

  const finish = () => {
    const ratio = firstTryOk / questions.length;
    const stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
    saveStars(t.id + ":speak", stars);
    showDone(t, stars, `אמרת נכון בפעם הראשונה ${firstTryOk} מתוך ${questions.length} מילים`);
  };
  draw();
}

// הפעלה - בסוף הקובץ, אחרי שכל ההגדרות נטענו
route();
