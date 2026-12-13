// ===== אפליקציית אנגלית =====
const params = new URLSearchParams(location.search);
const KID = getKid(params.get("kid")) || KIDS[0];
document.body.style.setProperty("--accent", KID.color);
document.title = "אנגלית - " + KID.name;

const app = document.getElementById("app");
const STORE_KEY = "progress_" + KID.id + "_english";

const ACTIVITIES = [
  { id: "cards",  name: "כרטיסיות",       icon: "🃏", desc: "לומדים מילים חדשות" },
  { id: "listen", name: "שומעים ובוחרים", icon: "👂", desc: "שומעים מילה ובוחרים תמונה" },
  { id: "read",   name: "קוראים ובוחרים", icon: "👀", desc: "רואים תמונה ובוחרים מילה" },
  { id: "spell",  name: "מאייתים",        icon: "✏️", desc: "בונים את המילה מאותיות" },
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

function h(html) { app.innerHTML = html; }
function topicById(id) { return TOPICS.find(t => t.id === id); }

// ---------- ניווט ----------
document.getElementById("backBtn").onclick = () => {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (parts.length === 0) location.href = "../../kid.html?id=" + KID.id;
  else { parts.pop(); if (parts.length === 1 && parts[0] === "topic") parts.pop(); location.hash = "#/" + parts.join("/"); }
};
window.addEventListener("hashchange", route);
route();

function route() {
  speechSynthesis && speechSynthesis.cancel();
  const [page, topicId, act] = location.hash.replace(/^#\/?/, "").split("/");
  window.scrollTo(0, 0);
  if (page === "abc") return showAlphabet();
  if (page === "topic" && topicById(topicId)) {
    const t = topicById(topicId);
    if (act === "cards") return showCards(t);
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
  const total = TOPICS.length * 3 * 3;
  const got = Object.entries(p).filter(([k]) => !k.endsWith(":cards")).reduce((s, [, v]) => s + v, 0);
  h(`
    <div class="hero"><h1><span class="en">Hello!</span> 👋 ${KID.name}</h1><p>אספת ${got} מתוך ${total} כוכבים ⭐</p></div>
    <div class="grid">
      <a class="card" href="#/abc">
        <div class="big">🔤</div><div class="title">ABC</div><div class="sub">האותיות באנגלית</div>
      </a>
      ${TOPICS.map(t => {
        const s = ["listen", "read", "spell"].reduce((a, x) => a + (p[t.id + ":" + x] || 0), 0);
        return `<a class="card" href="#/topic/${t.id}">
          <div class="big">${t.icon}</div>
          <div class="title">${t.name}</div>
          <div class="sub en">${t.en}</div>
          <div class="stars">${s} / 9 ⭐</div>
        </a>`;
      }).join("")}
    </div>`);
}

// ---------- אלפבית ----------
function showAlphabet() {
  h(`
    <div class="hero"><h1 class="en">A B C</h1><p>לוחצים על אות כדי לשמוע אותה</p></div>
    <div class="row" style="margin-bottom:18px"><button class="btn" id="song">🎵 כל האותיות</button></div>
    <div class="letters en">
      ${ALPHABET.map(([L, w, e], i) => `
        <button class="letter" data-i="${i}">
          <div class="L">${L}${L.toLowerCase()}</div><div class="e">${e}</div><div class="w">${w}</div>
        </button>`).join("")}
    </div>`);
  app.querySelectorAll(".letter").forEach(b => b.onclick = () => {
    const [L, w] = ALPHABET[b.dataset.i];
    say(`${L}. ${L} is for ${w}`);
  });
  document.getElementById("song").onclick = () => {
    const btns = app.querySelectorAll(".letter");
    let i = 0;
    const next = () => {
      btns.forEach(x => x.classList.remove("on"));
      if (i >= ALPHABET.length || !location.hash.startsWith("#/abc")) return;
      btns[i].classList.add("on");
      const u = new SpeechSynthesisUtterance(ALPHABET[i][0]);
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
    <div class="hero"><h1>${t.icon} ${t.name}</h1><p class="en">${t.en}</p></div>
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
        <div class="pic">${w.pic}</div>
        <div class="word en">${w.en}</div>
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
         <p>לחצי על הרמקול, ואז בחרי את התמונה הנכונה</p>`
      : `<div class="flash"><div class="pic">${w.pic}</div></div><p>איך אומרים באנגלית?</p>`;
    h(`
      <div class="panel">
        <div class="progress">שאלה ${q + 1} / ${questions.length}</div>
        ${prompt}
        <div class="choices ${mode === "read" ? "en" : ""}">
          ${opts.map((o, k) => `<button class="choice ${mode === "listen" ? "pic" : ""}" data-k="${k}">
            ${mode === "listen" ? o.pic : o.en}</button>`).join("")}
        </div>
        <div class="feedback" id="fb"></div>
      </div>`);
    if (mode === "listen") { say(w.en); document.getElementById("spk").onclick = () => say(w.en); }

    let locked = false, firstTry = true;
    app.querySelectorAll(".choice").forEach(b => b.onclick = () => {
      if (locked) return;
      const o = opts[b.dataset.k];
      const fb = document.getElementById("fb");
      if (o === w) {
        locked = true;
        b.classList.add("right");
        fb.className = "feedback ok"; fb.textContent = ["כל הכבוד! 🎉", "מעולה! ⭐", "Great job! 👏", "Excellent! 🌟"][Math.floor(Math.random() * 4)];
        say(w.en);
        setTimeout(() => { q++; q < questions.length ? draw() : finish(); }, 1300);
      } else {
        if (firstTry) { mistakes++; firstTry = false; }
        b.classList.add("wrong");
        fb.className = "feedback bad"; fb.textContent = "נסי שוב 💪";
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
        fb.className = "feedback bad"; fb.textContent = "לא האות הזאת, נסי שוב 💪";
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
    showDone(t, stars, mistakes === 0 ? "בלי אף טעות!" : `${mistakes} טעויות קטנות`);
  };
  draw();
}

// ---------- מסך סיום ----------
function showDone(t, stars, detail) {
  h(`
    <div class="panel">
      <div style="font-size:5rem">🏆</div>
      <h2 style="font-size:2rem;margin:8px 0">כל הכבוד ${KID.name}!</h2>
      <div style="font-size:3rem">${starsText(stars)}</div>
      <p>${detail}</p>
      <div class="row">
        <button class="btn" id="again">🔁 עוד פעם</button>
        <a class="btn secondary" href="#/topic/${t.id}">חזרה לנושא</a>
      </div>
    </div>`);
  say(stars === 3 ? "Amazing! Great job!" : "Good job!");
  document.getElementById("again").onclick = () => route();
}
