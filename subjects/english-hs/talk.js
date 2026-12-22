// ===== שיחה עם Emma – תרגול דיבור באנגלית =====
// Emma שואלת שאלות בקול, יובל עונה בקול, Emma מגיבה בחום וממשיכה.
// במהלך השיחה – רק עידוד. בסוף – סיכום עדין עם טיפים לדקדוק.

const TALK_NAME = "Emma";
const TALK_TOPICS = [
  { id: "me", icon: "👋", en: "Getting to know you", he: "להכיר אותך", qs: [
    { q: "Hi! I'm Emma, from New York. What's your name?", he: "היי! אני אמה, מניו יורק. איך קוראים לך?", s: "My name is ...", r: "Nice to meet you! What a lovely name." },
    { q: "How old are you?", he: "בת כמה את?", s: "I am 16 years old.", r: "That's a great age!" },
    { q: "Where do you live?", he: "איפה את גרה?", s: "I live in ...", r: "Oh, that sounds like a nice place!" },
    { q: "Tell me a little about your family.", he: "ספרי לי קצת על המשפחה שלך.", s: "I have ... brothers and sisters. My ...", react: [[["brother", "brothers"], "Brothers can be fun… and a little annoying sometimes! 😄"], [["sister", "sisters"], "Sisters are the best!"]] },
    { q: "What do you like to do in your free time?", he: "מה את אוהבת לעשות בזמן הפנוי?", s: "In my free time, I like to ...", react: [[["music", "sing", "dance", "dancing", "singing"], "I love music too!"], [["friends"], "Spending time with friends is the best."]] },
    { q: "What is something you are good at?", he: "במה את טובה?", s: "I am good at ...", r: "That's awesome! You should be proud of that." },
  ] },
  { id: "school", icon: "🏫", en: "School", he: "בית הספר", qs: [
    { q: "What grade are you in?", he: "באיזו כיתה את?", s: "I am in tenth grade.", r: "Tenth grade! That's an important year." },
    { q: "What is your favorite subject, and why?", he: "מה המקצוע האהוב עלייך, ולמה?", s: "My favorite subject is ... because ...", react: [[["english"], "English? That makes me so happy! 😊"]] },
    { q: "Which subject is the hardest for you?", he: "איזה מקצוע הכי קשה לך?", s: "The hardest subject for me is ...", r: "Thanks for being honest. Hard things make us stronger!" },
    { q: "What do you usually do during the break?", he: "מה את עושה בדרך כלל בהפסקה?", s: "During the break, I usually ..." },
    { q: "Tell me about a teacher you like.", he: "ספרי לי על מורה שאת אוהבת.", s: "I like my ... teacher because ..." },
    { q: "If you could change one thing in your school, what would it be?", he: "אם היית יכולה לשנות דבר אחד בבית הספר, מה זה היה?", s: "I would change ... because ...", r: "That's a really good idea!" },
  ] },
  { id: "free", icon: "🎵", en: "Free time & hobbies", he: "זמן פנוי ותחביבים", qs: [
    { q: "What kind of music do you like?", he: "איזו מוזיקה את אוהבת?", s: "I like ... music." },
    { q: "Do you have a favorite singer or band?", he: "יש לך זמר או להקה אהובים?", s: "My favorite singer is ...", r: "Great choice!" },
    { q: "What do you like to watch: movies or series?", he: "מה את אוהבת לראות – סרטים או סדרות?", s: "I like to watch ... My favorite is ..." },
    { q: "Do you do any sports?", he: "את עושה ספורט?", s: "Yes, I ... / No, but I like ...", react: [[["no"], "That's okay! Everyone has different hobbies."]] },
    { q: "Which apps do you use the most on your phone?", he: "באילו אפליקציות את משתמשת הכי הרבה?", s: "I use ... the most because ..." },
    { q: "What did you do last weekend?", he: "מה עשית בסוף השבוע האחרון?", s: "Last weekend, I went / I visited / I watched ...", r: "Sounds like a nice weekend!" },
  ] },
  { id: "food", icon: "🍕", en: "Food", he: "אוכל", qs: [
    { q: "What is your favorite food?", he: "מה האוכל האהוב עלייך?", s: "My favorite food is ...", react: [[["pizza", "pasta", "sushi", "hamburger", "burger"], "Yum! I love that too!"], [["shakshuka", "hummus", "falafel", "schnitzel"], "Oh, I tried that in Israel. It's delicious!"]] },
    { q: "Can you cook? What can you make?", he: "את יודעת לבשל? מה את יודעת להכין?", s: "I can make ... / I can't cook, but ..." },
    { q: "What do you usually eat for breakfast?", he: "מה את אוכלת בדרך כלל בארוחת בוקר?", s: "For breakfast, I usually eat ..." },
    { q: "Do you prefer sweet snacks or salty snacks?", he: "את מעדיפה חטיפים מתוקים או מלוחים?", s: "I prefer ... snacks, for example ..." },
    { q: "What Israeli food would you recommend to a tourist?", he: "איזה אוכל ישראלי היית ממליצה לתייר?", s: "I would recommend ... because ...", r: "Great tip! I'll remember that." },
    { q: "Do you like trying new food?", he: "את אוהבת לטעום אוכל חדש?", s: "Yes, I like ... / No, I prefer ..." },
  ] },
  { id: "dreams", icon: "🌍", en: "Travel & dreams", he: "טיולים וחלומות", qs: [
    { q: "Which country would you like to visit, and why?", he: "איזו מדינה היית רוצה לבקר, ולמה?", s: "I would like to visit ... because ..." },
    { q: "What do you want to do after high school?", he: "מה את רוצה לעשות אחרי התיכון?", s: "After high school, I want to ..." },
    { q: "What job would you like to have in the future?", he: "באיזו עבודה היית רוצה לעבוד בעתיד?", s: "In the future, I want to be a ... because ...", r: "I'm sure you'll be great at it!" },
    { q: "If you had one wish, what would it be?", he: "אם הייתה לך משאלה אחת, מה היא הייתה?", s: "If I had one wish, I would ..." },
    { q: "Who is a person you admire?", he: "מי אדם שאת מעריכה?", s: "I admire ... because ...", r: "That's a beautiful answer." },
    { q: "Where do you see yourself in ten years?", he: "איפה את רואה את עצמך בעוד עשר שנים?", s: "In ten years, I see myself ..." },
  ] },
  { id: "book", icon: "📚", en: "Let's talk about Pollyanna", he: "מדברים על פוליאנה", qs: [
    { q: "I heard you read a book in English. What book did you read?", he: "שמעתי שקראת ספר באנגלית. איזה ספר קראת?", s: "I read Pollyanna by Eleanor H. Porter.", react: [[["pollyanna"], "Pollyanna! I love that story."]] },
    { q: "What is the story about?", he: "על מה הסיפור?", s: "Pollyanna is an 11-year-old girl whose parents died. She goes to live with ..." },
    { q: "Who is your favorite character, and why?", he: "מי הדמות האהובה עלייך, ולמה?", s: "My favorite character is ... because ..." },
    { q: "What is the glad game?", he: "מה זה משחק השמחה?", s: "In the glad game, you try to find something good in every bad situation.", r: "Exactly! What a wonderful idea." },
    { q: "Do you think the glad game is a good idea? Why?", he: "את חושבת שמשחק השמחה הוא רעיון טוב? למה?", s: "I think it is a good idea because ..." },
    { q: "Did you like the ending? Why or why not?", he: "אהבת את הסוף? למה כן או למה לא?", s: "I liked the ending because ..." },
  ] },
  { id: "opinions", icon: "💭", en: "What do you think?", he: "מה דעתך?", hard: true, qs: [
    { q: "Do you think teenagers spend too much time on their phones?", he: "את חושבת שבני נוער מבלים יותר מדי זמן בטלפון?", s: "I think ... because ..." },
    { q: "Is it better to live in a city or in a small town? Why?", he: "עדיף לגור בעיר או ביישוב קטן? למה?", s: "I think it is better to live in ... because ..." },
    { q: "Should students wear school uniforms?", he: "האם תלמידים צריכים ללבוש תלבושת אחידה?", s: "In my opinion, students should / shouldn't ... because ..." },
    { q: "What is the best way to learn English?", he: "מה הדרך הכי טובה ללמוד אנגלית?", s: "I think the best way is to ... For example, ...", r: "Great advice! Talking with me is a good way too. 😉" },
    { q: "Do you prefer studying alone or with friends? Why?", he: "את מעדיפה ללמוד לבד או עם חברים? למה?", s: "I prefer studying ... because ..." },
    { q: "What makes a good friend?", he: "מה הופך מישהו לחבר טוב?", s: "A good friend is someone who ...", r: "I totally agree with you." },
  ] },
];

const TALK_NICE = ["That's great!", "Cool!", "Oh, interesting!", "I love that!", "Nice!", "Thanks for sharing!", "That sounds fun!", "Awesome!"];
const TALK_MORE = ["Can you tell me a little more?", "Interesting! Can you say a bit more?", "Nice! Tell me more about it."];
const TALK_END = ["This was so much fun! Your English is getting better and better. See you next time! 👋", "Thank you for talking with me! You did a great job today. Bye for now! 👋"];

// ---------- דקדוק: טעויות נפוצות של דוברי עברית ----------
const T_BASE = ["like", "love", "go", "play", "want", "live", "have", "do", "watch", "work", "study", "eat", "read", "listen", "think", "need", "enjoy", "make", "come", "know", "prefer", "use", "help", "speak", "visit", "learn", "sing", "dance", "draw", "swim", "cook", "run", "write", "feel", "buy", "sleep", "try", "get", "take", "say", "see", "look"];
const t3 = v => ({ have: "has", do: "does", go: "goes", watch: "watches", study: "studies", try: "tries" }[v] || v + "s");
const T_3SG = Object.fromEntries(T_BASE.map(v => [t3(v), v]));
const T_SUBJ = "he|she|it|my mom|my mother|my dad|my father|my brother|my sister|my friend|my teacher|my family|my dog|my cat";
const TALK_GRAMMAR = [
  [new RegExp(`\\bi (${Object.keys(T_3SG).join("|")})\\b`, "g"), (m, v) => `I ${T_3SG[v]}`, "אחרי I הפועל בא בלי s"],
  [new RegExp(`\\b(${T_SUBJ}) (${T_BASE.join("|")})\\b`, "g"), (m, a, v) => `${a} ${t3(v)}`, "בהווה, אחרי he / she / it (או 'my sister') מוסיפים s לפועל"],
  [/\bi (is|are)\b/g, () => "I am", "עם I אומרים am"],
  [/\b(two|three|four|five|six|many|a lot of|lots of) (brother|sister|friend|dog|cat|book|subject|teacher|game|movie|song|year|kid|child)\b/g,
    (m, n, w) => `${n} ${w === "child" ? "children" : w + "s"}`, "ברבים מוסיפים s לשם העצם: two brothers"],
  [/\b(they|we|you|people) (is|was)\b/g, (m, a, v) => `${a} ${v === "is" ? "are" : "were"}`, "ברבים (they / we / you / people) אומרים are / were"],
  [/\bi have (\d+|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen) years\b/g, (m, n) => `I am ${n} years old`, "בעברית 'יש לי 16', אבל באנגלית אומרים I am 16 years old"],
  [/\bi born\b/g, () => "I was born", "נולדתי = I was born"],
  [/\bi am agree\b/g, () => "I agree", "agree הוא פועל – אומרים I agree, בלי am"],
  [/\bi very (like|love|enjoy)\b/g, (m, v) => `I really ${v}`, "'אני מאוד אוהבת' = I really like (או I like it very much)"],
  [/\b(he|she|it) don't\b/g, (m, a) => `${a} doesn't`, "עם he / she / it אומרים doesn't"],
  [/\bi doesn't\b/g, () => "I don't", "עם I אומרים don't"],
  [/\bmore (better|easier|harder|bigger|happier)\b/g, (m, a) => a, "better / easier כבר אומרים 'יותר' – לא צריך more"],
  [/\bthere is (many|a lot of|lots of)\b/g, (m, a) => `there are ${a}`, "על הרבה דברים אומרים there are"],
  [/\bi am (like|love|play|go|watch|live|want|have|think)\b/g, (m, v) => `I ${v}`, "בהווה פשוט לא צריך am: I like, I play"],
  [/\b(didn't|did not|don't|doesn't|can|can't|will|to) (liked|played|watched|wanted|went|saw|ate|visited)\b/g, (m, a, v) => `${a} ${{ liked: "like", played: "play", watched: "watch", wanted: "want", went: "go", saw: "see", ate: "eat", visited: "visit" }[v]}`, "אחרי didn't / can / to הפועל בצורה הבסיסית"],
];
function talkGrammar(text) {
  const t = norm(text), out = [];
  TALK_GRAMMAR.forEach(([re, fix, he]) => t.replace(re, (...a) => {
    const said = a[0], better = fix(...a);
    if (said.toLowerCase() !== better.toLowerCase() && !out.some(o => o.said === said)) out.push({ said, better, he });
    return said;
  }));
  return out;
}
// ביטויים טובים ששווה לחזק
const TALK_GOOD = [[/\bbecause\b/, "because – הסברת למה 👏"], [/\bi think\b|\bin my opinion\b/, "I think / In my opinion – הבעת דעה"], [/\bfor example\b/, "for example – נתת דוגמה"],
  [/\b(but|also|and then)\b/, "but / also – חיברת משפטים"], [/\b(went|visited|watched|played|was|were|saw|ate|did)\b/, "דיברת בזמן עבר"]];

// ---------- דיבור והקשבה ----------
// הקול של Emma: הקלטות מראש בקול אנושי (talkvoice.js). משפט שאין לו הקלטה – בקול של המכשיר.
const talkClean = t => t.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, "").replace(/\s+/g, " ").trim();
const TALK_KEYS = typeof TALK_AUDIO === "object" ? Object.keys(TALK_AUDIO).sort((a, b) => b.length - a.length) : [];
function talkClips(text) {           // מפרק הודעה (תגובה + שאלה) לקטעים מוקלטים
  let s = talkClean(text); const out = [];
  while (s) {
    const k = TALK_KEYS.find(k => s.startsWith(k));
    if (!k) return null;
    out.push(`voice/emma/${TALK_AUDIO[k]}.mp3`); s = s.slice(k.length).trim();
  }
  return out;
}
const talkLiveAudio = {};          // תשובות של Emma החכמה: טקסט → קול (ElevenLabs)
const EMMA_LIVE = () => typeof FAMILY_SERVER === "string" && !!FAMILY_SERVER;
const talkAudio = typeof Audio === "function" ? new Audio() : null;
let talkAudioOk = false, talkPlayId = 0;
// אייפון מאפשר להשמיע רק אחרי נגיעה – "פותחים" את הנגן בנגיעה הראשונה
["touchend", "click"].forEach(ev => document.addEventListener(ev, () => {
  if (talkAudioOk || !talkAudio) return; talkAudioOk = true;
  talkAudio.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
  talkAudio.play().catch(() => {});
}, { capture: true }));
function talkSpeakTTS(text, onEnd) {
  if (!("speechSynthesis" in window)) { onEnd && onEnd(); return; }
  const u = new SpeechSynthesisUtterance(talkClean(text));
  u.lang = "en-US"; u.rate = talkSlow ? 0.75 : (voice && isNaturalVoice(voice) ? 1 : 0.95); u.pitch = 1.05; if (voice) u.voice = voice;
  u.onend = u.onerror = () => onEnd && onEnd();
  speechSynthesis.speak(u);
}
function talkSpeak(text, onStart, onEnd) {
  const id = ++talkPlayId;
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  if (talkAudio) talkAudio.pause();
  const liveClip = talkLiveAudio[talkClean(text)];
  const clips = talkAudio && (liveClip ? [liveClip] : talkClips(text));
  const done = () => { if (id === talkPlayId) onEnd && onEnd(); };
  if (!clips || !clips.length) { onStart && onStart(); talkSpeakTTS(text, done); return; }
  onStart && onStart();
  let i = 0;
  const next = () => {
    if (id !== talkPlayId) return;
    if (i >= clips.length) return done();
    talkAudio.src = clips[i++];
    talkAudio.playbackRate = talkSlow ? 0.8 : 1;
    talkAudio.onended = next;
    talkAudio.onerror = () => { if (id === talkPlayId) talkSpeakTTS(text, done); };
    talkAudio.play().catch(() => { if (id === talkPlayId) { talkAudio.onerror = null; talkSpeakTTS(text, done); } });
  };
  next();
}
function talkHush() { talkPlayId++; if (talkAudio) talkAudio.pause(); if ("speechSynthesis" in window) speechSynthesis.cancel(); }
let talkSlow = false, talkLive = null;
function talkStop() {
  if (!talkLive) return;
  const L = talkLive; talkLive = null; L.user = true; L.done = true;
  try { L.rec && L.rec.stop(); } catch {}
}
window.addEventListener("hashchange", () => { talkStop(); talkHush(); });

// ---------- הקול של Emma ----------
// הקול מגיע מהמכשיר. אם יש רק קול בסיסי (רובוטי) – מראים איך להתקין קול טבעי.
function talkVoiceTip() {
  if (EMMA_LIVE()) return `<div class="muted center">✨ ${TALK_NAME} מקשיבה באמת למה ש${G(KID, "את אומרת", "אתה אומר")} ומדברת בקול אנושי</div>`;
  if (TALK_KEYS.length) return `<div class="muted center">🔈 הקול של ${TALK_NAME} מוקלט מראש בקול אנושי – לא צריך להתקין כלום ✨</div>`;
  const v = voice || pickUSFemaleVoice();
  if (v && isNaturalVoice(v)) return `<div class="muted center">🔈 הקול של ${TALK_NAME}: <span class="en">${esc(v.name)}</span> ✨</div>`;
  const ua = navigator.userAgent;
  const how = /iPhone|iPad|iPod|Macintosh/.test(ua) && "ontouchend" in document || /iPhone|iPad|iPod/.test(ua)
    ? `<b>באייפון / אייפד:</b> הגדרות ← נגישות ← תוכן מושמע ← קולות ← English ← <b>Ava (Premium)</b> או <b>Zoe (Premium)</b> ← להוריד. אחר כך לסגור ולפתוח מחדש את Safari.`
    : /Android/.test(ua)
    ? `<b>באנדרואיד:</b> הגדרות ← חפשו "המרת טקסט לדיבור" ← מנוע Google ← ⚙️ ← התקנת נתוני קול ← English (United States) ← לבחור קול נשי ולהוריד אותו. אחר כך לפתוח מחדש את Chrome.`
    : /Macintosh/.test(ua)
    ? `<b>במק:</b> הגדרות המערכת ← נגישות ← תוכן מושמע ← קול המערכת ← ניהול קולות ← English (US) ← <b>Ava (Premium)</b>. או לפתוח את האתר בדפדפן <b>Edge</b>, שיש בו קולות טבעיים מובנים.`
    : `<b>במחשב:</b> הכי פשוט – לפתוח את האתר בדפדפן <b>Microsoft Edge</b>. יש בו קולות טבעיים מובנים (Aria, Jenny) שנשמעים כמו בן אדם.`;
  return `<div class="panel instr voicetip"><b>🔈 רוצים ש${TALK_NAME} תישמע יותר אנושית?</b><br>
    הקול מגיע מהמכשיר, ובמכשיר הזה יש כרגע קול בסיסי${v ? ` (<span class="en">${esc(v.name)}</span>)` : ""}. אפשר להתקין בחינם קול טבעי:<br>${how}</div>`;
}

// ---------- רשימת הנושאים ----------
function talkCard(p) {
  const n = TALK_TOPICS.filter(t => p["talk:" + t.id]).length;
  return `<a class="panel brcard talkcard" href="#/talk">
    <div class="bricon">👩🏼</div>
    <div class="brinfo"><div class="brt">💬 מדברים עם <span class="en">${TALK_NAME}</span></div>
      <div class="sdesc">חברה מאמריקה ששואלת שאלות – ו${G(KID, "את עונה", "אתה עונה")} בקול באנגלית</div>
      <div class="pbar"><div style="width:${Math.round(n / TALK_TOPICS.length * 100)}%"></div></div><div class="ptext">${n} מתוך ${TALK_TOPICS.length} נושאים</div></div>
  </a>`;
}
function showTalkMenu() {
  const p = load();
  h(`<div class="hero"><div class="talkface big">👩🏼</div><h1>💬 מדברים עם <span class="en">${TALK_NAME}</span></h1>
      <p>${TALK_NAME} היא חברה מניו יורק. היא תשאל אותך שאלות, ו${G(KID, "את תעני", "אתה תענה")} בקול.<br>
      אין תשובות נכונות או לא נכונות – פשוט מדברים 🙂 בסוף תקבלי כמה טיפים קטנים.</p></div>
    <div class="practice">${TALK_TOPICS.map(t => { const r = p["talk:" + t.id]; return `
      <a class="pcard" href="#/talk/${t.id}"><div class="picon">${t.icon}</div><div class="ptitle en">${t.en}</div><div class="sdesc">${t.he}${t.hard ? " · קצת יותר מאתגר" : ""}</div>
        ${r ? `<div class="done-badge">✅ ${G(KID, "דיברת", "דיברת")} ${r.times} ${r.times === 1 ? "פעם" : "פעמים"}</div>` : ""}</a>`; }).join("")}</div>
    ${talkVoiceTip()}
    <div class="panel instr"><b>💡 טיפים לשיחה:</b>
      <ul class="tipslist"><li>לא חייבים משפט מושלם – העיקר לדבר.</li>
      <li>נתקעת? ${G(KID, "לחצי", "לחץ")} על <b>💡 איך מתחילים</b> ותקבלי תחילת משפט.</li>
      <li>לא הבנת את השאלה? <b>🔁 שוב</b>, <b>🐢 לאט</b> או <b>🇮🇱 תרגום</b>.</li>
      <li>${G(KID, "נסי", "נסה")} להוסיף <span class="en">because</span> – זה הופך כל תשובה לטובה יותר.</li></ul></div>`);
}

// ---------- השיחה ----------
function showTalk(tid) {
  const T = TALK_TOPICS.find(t => t.id === tid);
  if (!T) return showTalkMenu();
  const log = [];          // { who: "emma"|"me", text, he? }
  const answers = [];      // מה שהיא אמרה
  let qi = 0, asked = false, moreAsked = false, typeMode = false, answered = 0;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  // Emma החכמה: כל תשובה של Emma נכתבת ע"י Claude לפי מה שנאמר, ומושמעת בקול של ElevenLabs (דרך השרת המשפחתי)
  let LIVE = EMMA_LIVE(), busy = false, ended = false, liveHint = "", liveErr = "", lastOpt = {};
  const fixes = [];
  const lastEmma = () => { const m = [...log].reverse().find(x => x.who === "emma"); return m ? m.text : ""; };

  const draw = () => {
    const q = T.qs[Math.min(qi, T.qs.length - 1)], finished = LIVE ? ended : qi >= T.qs.length;
    h(`<div class="talkhead"><span class="talkface" id="face">👩🏼</span><div><b class="en">${TALK_NAME}</b><div class="muted">${T.icon} <span class="en">${T.en}</span> · ${LIVE ? (answered ? `${answered} תשובות` : "שיחה חופשית") : `שאלה ${Math.min(qi + 1, T.qs.length)} מתוך ${T.qs.length}`}</div></div></div>
      <div class="chat" id="chat">${log.map(m => `<div class="msg ${m.who}"><div class="bubble en">${esc(m.text)}${m.who === "emma" ? ` <button class="sp small" data-s="${esc(m.text)}">🔊</button>` : ""}</div>${m.he && m.showHe ? `<div class="msghe">${m.he}</div>` : ""}</div>`).join("")}${busy ? `<div class="msg emma"><div class="bubble typing"><span></span><span></span><span></span></div></div>` : ""}</div>
      ${finished ? talkSummary() : `
      ${liveErr ? liveErrBox() : ""}
      <div class="talkctl">
        <div class="tools">
          <button class="tool" id="again">🔁 שוב</button><button class="tool ${talkSlow ? "on" : ""}" id="slow">🐢 לאט</button>
          <button class="tool" id="heBtn">🇮🇱 תרגום</button><button class="tool" id="hint">💡 איך מתחילים</button>
        </div>
        <div class="hintbox en" id="hintBox"></div>
        ${SR && !typeMode ? `<div class="center"><button class="bigmic" id="mic">🎤<span>לענות</span></button></div>
          <div class="center live en" id="live"></div><div class="center" id="msg"></div>`
          : `<div class="typerow"><input id="typed" class="copyin en" dir="ltr" placeholder="Type your answer..."><button class="btn" id="send">שליחה</button></div>
            ${SR ? "" : `<div class="muted center">הדפדפן הזה לא יודע לזהות דיבור – ${G(KID, "פתחי", "פתח")} ב-Chrome או Safari כדי לדבר. בינתיים אפשר לכתוב.</div>`}`}
        <div class="row talkrow">${SR ? `<button class="linkbtn" id="mode">${typeMode ? "🎤 חזרה לדיבור" : "⌨️ אין מיקרופון? לכתוב"}</button>` : ""}
          <button class="linkbtn" id="skip">⏭ לדלג על השאלה</button></div>
      </div>`}`);
    const chat = document.getElementById("chat"); chat.scrollTop = chat.scrollHeight;
    const last = chat.lastElementChild; if (last) last.scrollIntoView({ block: "nearest" });
    app.querySelectorAll("[data-s]").forEach(b => b.onclick = () => talkSpeak(b.dataset.s, faceOn, faceOff));
    if (finished) { bindSummary(); return; }
    const cur = () => LIVE ? lastEmma() : q.q;
    document.getElementById("again").onclick = () => cur() && talkSpeak(cur(), faceOn, faceOff);
    document.getElementById("slow").onclick = () => { talkSlow = !talkSlow; document.getElementById("slow").classList.toggle("on", talkSlow); if (cur()) talkSpeak(cur(), faceOn, faceOff); };
    document.getElementById("heBtn").onclick = () => { const m = [...log].reverse().find(x => x.who === "emma" && x.he); if (m) { m.showHe = true; draw(); } };
    document.getElementById("hint").onclick = () => { const s = LIVE ? liveHint : q.s; if (s) document.getElementById("hintBox").innerHTML = `💡 ${esc(s)}`; };
    document.getElementById("skip").onclick = () => { talkStop(); if (LIVE) { if (!busy) emmaTurn({ skip: true }); } else nextQ("No problem! Let's try another one."); };
    bindLiveErr();
    const mo = document.getElementById("mode"); if (mo) mo.onclick = () => { talkStop(); typeMode = !typeMode; draw(); };
    const sendBtn = document.getElementById("send");
    if (sendBtn) {
      const inp = document.getElementById("typed");
      const go = () => { const v = inp.value.trim(); if (v) answer(v); };
      sendBtn.onclick = go; inp.onkeydown = e => { if (e.key === "Enter") go(); }; inp.focus();
    }
    const mic = document.getElementById("mic");
    if (mic) mic.onclick = () => listen(mic);
    if (busy || liveErr) {
      [mic, sendBtn].forEach(b => b && (b.disabled = true));
      const m = document.getElementById("msg"); if (m && busy) m.innerHTML = `<span class="muted">${TALK_NAME} חושבת...</span>`;
    }
    if (!asked && log.length && log[log.length - 1].who === "emma") { asked = true; talkSpeak(log[log.length - 1].text, faceOn, faceOff); }
  };
  const faceOn = () => { const f = document.getElementById("face"); if (f) f.classList.add("talking"); };
  const faceOff = () => { const f = document.getElementById("face"); if (f) f.classList.remove("talking"); };
  const emma = (text, he) => log.push({ who: "emma", text, he });

  function listen(mic) {
    const msg = document.getElementById("msg"), live = document.getElementById("live");
    if (talkLive) {   // סיימתי
      const L = talkLive; L.user = true; mic.disabled = true; mic.innerHTML = "⏳<span>רגע...</span>";
      try { L.rec.stop(); } catch {}
      setTimeout(() => L.finish(), 900);
      return;
    }
    talkHush();
    const L = talkLive = { text: "", user: false, done: false };
    L.finish = () => {
      if (L.finished) return; L.finished = true; L.done = true;
      if (talkLive === L) talkLive = null;
      const t = L.text.trim();
      if (!t) { draw(); const m = document.getElementById("msg"); if (m) m.innerHTML = `<div class="ratehint">לא שמעתי 🙂 ${G(KID, "נסי", "נסה")} שוב – ${G(KID, "לחצי", "לחץ")} על 🎤 ו${G(KID, "דברי", "דבר")} קרוב לטלפון.</div>`; return; }
      answer(t);
    };
    const start = () => {
      const r = new (window.SpeechRecognition || window.webkitSpeechRecognition)(); L.rec = r;
      r.lang = "en-US"; r.continuous = true; r.interimResults = true;
      r.onresult = e => {
        let interim = "";
        for (let k = e.resultIndex; k < e.results.length; k++) {
          if (e.results[k].isFinal) L.text += " " + e.results[k][0].transcript; else interim += e.results[k][0].transcript;
        }
        live.textContent = (L.text + " " + interim).trim();
      };
      r.onerror = e => {
        if (e.error === "not-allowed" || e.error === "service-not-allowed") {
          L.finished = true; L.done = true; talkLive = null;
          msg.innerHTML = `<div class="ratehint">הדפדפן חסם את המיקרופון. צריך לאשר גישה למיקרופון (באייפון: הגדרות ← Safari ← מיקרופון, וגם הגדרות ← Siri ← הכתבה פועלת). בינתיים אפשר ללחוץ "לכתוב".</div>`;
          mic.innerHTML = "🎤<span>לענות</span>"; mic.classList.remove("on");
        }
      };
      r.onend = () => {
        if (L.finished) return;
        if (!L.user) { try { start(); } catch { L.finish(); } return; }   // הדפדפן עצר לבד – ממשיכים להקשיב
        L.finish();
      };
      r.start();
    };
    try { start(); } catch { L.finish(); return; }
    mic.classList.add("on"); mic.innerHTML = "⏹<span>סיימתי</span>";
    msg.innerHTML = `<span class="muted">🔴 מקשיבה... ${G(KID, "דברי", "דבר")} באנגלית, ובסוף ${G(KID, "לחצי", "לחץ")} "סיימתי"</span>`;
  }

  function answer(text) {
    if (LIVE) { log.push({ who: "me", text }); answers.push(text); answered++; return emmaTurn(); }
    const q = T.qs[qi];
    log.push({ who: "me", text });
    const words = norm(text).split(" ").filter(Boolean);
    if (words.length < 4 && !moreAsked && !/name|old|grade|what book/i.test(q.q)) {
      moreAsked = true; answers.push(text);
      emma(`${talkPick(TALK_MORE)} For example: "${q.s}"`, "אפשר להוסיף עוד קצת? למשל: " + q.s);
      asked = false; draw(); return;
    }
    answers.push(text); answered++;
    // תגובה: לפי מילה שאמרה → לפי because / אורך → תגובה כללית
    const set = new Set(words);
    const sp = (q.react || []).find(([ks]) => ks.some(k => set.has(k)));
    let r = sp ? sp[1] : q.r || talkPick(TALK_NICE);
    if (!sp && words.length >= 15) r = "Wow, great answer! You explained it really well.";
    else if (!sp && set.has("because") && !q.r) r = "Good reason! " + talkPick(TALK_NICE);
    nextQ(r);
  }
  function nextQ(reaction) {
    qi++; moreAsked = false;
    if (qi >= T.qs.length) {
      emma(`${reaction} ${talkPick(TALK_END)}`);
      const p = load(); const r = p["talk:" + T.id] || { times: 0 }; r.times++; r.last = today(); r.answers = answered; p["talk:" + T.id] = r; store(p);
      reportTask(KID, "אנגלית", "talk:" + T.id, `שיחה עם ${TALK_NAME}: ${T.en}`, answered, T.qs.length);
      draw(); talkSpeak(log[log.length - 1].text, faceOn, faceOff); return;
    }
    emma(`${reaction} ${T.qs[qi].q}`, T.qs[qi].he);
    asked = false; draw();
  }
  function talkSummary() {
    const all = answers.join(" ");
    const words = norm(all).split(" ").filter(Boolean).length;
    const longest = answers.reduce((a, b) => norm(b).split(" ").length > norm(a).split(" ").length ? b : a, "");
    const seen = new Set();
    const gram = (LIVE && fixes.length ? fixes.filter(f => f && f.said && !seen.has(f.said.toLowerCase()) && seen.add(f.said.toLowerCase()))
      .map(f => ({ said: f.said, better: f.better, he: esc(f.why_he || "") })) : talkGrammar(all)).slice(0, 4);
    const good = TALK_GOOD.filter(([re]) => re.test(norm(all))).map(([, he]) => he);
    return `<div class="fbox good talksum">
      <div class="ftitle">🎉 כל הכבוד! ${G(KID, "דיברת", "דיברת")} באנגלית</div>
      <div>${G(KID, "ענית", "ענית")} על <b>${answered}</b> שאלות ו${G(KID, "אמרת", "אמרת")} בערך <b>${words}</b> מילים באנגלית.</div>
      ${longest ? `<div class="fsec"><b>⭐ התשובה הכי ארוכה שלך:</b><div class="en sayit">"${esc(longest)}"</div></div>` : ""}
      ${good.length ? `<div class="fsec"><b>💚 מה עשית מצוין:</b><ul>${good.map(g => `<li>${g}</li>`).join("")}</ul></div>` : ""}
      <div class="fsec"><b>✏️ טיפים קטנים לפעם הבאה:</b> ${gram.length ? `<ul>${gram.map(g => `<li><span class="en wsaid">${esc(g.said)}</span> ← עדיף: <span class="en wbetter">${esc(g.better)}</span><div class="muted">${g.he}</div></li>`).join("")}</ul>`
        : `✨ לא מצאתי טעויות נפוצות – יפה מאוד!`}</div>
      ${words < 40 ? `<div class="fsec"><b>💡 אתגר לפעם הבאה:</b> ${G(KID, "נסי", "נסה")} להוסיף לכל תשובה עוד משפט, למשל עם <span class="en">because</span> או <span class="en">for example</span>.</div>` : ""}
      <div class="muted">הבדיקה לפי מה שהמיקרופון שמע – לפעמים הוא לא שומע מילה נכון.</div>
    </div>
    <div class="row"><button class="btn secondary" id="again2">🔁 לדבר שוב על הנושא</button> <a class="btn" href="#/talk">💬 נושא אחר</a></div>`;
  }
  function bindSummary() { document.getElementById("again2").onclick = () => route(); }

  // ---------- Emma החכמה ----------
  function emmaTurn(opt = {}) {
    lastOpt = opt; busy = true; liveErr = ""; draw();
    const body = { action: "emma", code: localStorage.getItem("family_code") || "", kid: KID.id,
      topic: { id: T.id, en: T.en, ideas: T.qs.map(x => x.q) },
      history: log.map(m => ({ who: m.who, text: m.text })), answers: answered, skip: !!opt.skip };
    fetch(FAMILY_SERVER, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(body) })
      .then(r => r.json())
      .then(r => {
        if (location.hash.indexOf("talk/" + T.id) < 0) return;   // יצאה מהשיחה בינתיים
        busy = false;
        if (r.error) { liveErr = r.error === "code" || r.error === "limit" ? r.error : "net"; if (r.detail) console.warn(r.detail); draw(); return; }
        if (r.audio) talkLiveAudio[talkClean(r.reply)] = "data:audio/mpeg;base64," + r.audio;
        liveHint = r.hint || ""; (r.fixes || []).forEach(f => fixes.push(f));
        emma(r.reply, r.reply_he); asked = false;
        if (r.end) finishLive(); else draw();
      })
      .catch(() => { if (location.hash.indexOf("talk/" + T.id) < 0) return; busy = false; liveErr = "net"; draw(); });
  }
  function finishLive() {
    ended = true;
    const p = load(); const r = p["talk:" + T.id] || { times: 0 }; r.times++; r.last = today(); r.answers = answered; p["talk:" + T.id] = r; store(p);
    reportTask(KID, "אנגלית", "talk:" + T.id, `שיחה עם ${TALK_NAME}: ${T.en}`, answered, answered);
    draw(); talkSpeak(log[log.length - 1].text, faceOn, faceOff);
  }
  function liveErrBox() {
    if (liveErr === "code") return `<div class="panel instr"><b>🔒 קוד משפחתי</b><br>כדי לדבר עם ${TALK_NAME} צריך להקליד פעם אחת את הקוד המשפחתי (אמא/אבא יודעים אותו).
      <div class="typerow"><input id="fcode" class="copyin" dir="ltr" autocomplete="off"><button class="btn" id="fcodeOk">אישור</button></div></div>`;
    if (liveErr === "limit") return `<div class="panel instr">😴 ${TALK_NAME} צריכה לנוח – הגעתם למספר השיחות של היום. אפשר להמשיך בשיחה הרגילה. <button class="btn secondary" id="offline">לשיחה הרגילה</button></div>`;
    return `<div class="panel instr">😕 לא הצלחתי להתחבר ל-${TALK_NAME}. ${G(KID, "בדקי", "בדוק")} שיש אינטרנט.
      <div class="row"><button class="btn" id="retry">🔁 לנסות שוב</button> <button class="btn secondary" id="offline">לשיחה הרגילה</button></div></div>`;
  }
  function bindLiveErr() {
    const ok = document.getElementById("fcodeOk");
    if (ok) {
      const inp = document.getElementById("fcode");
      ok.onclick = () => { const v = inp.value.trim(); if (!v) return; localStorage.setItem("family_code", v); emmaTurn(lastOpt); };
      inp.onkeydown = e => { if (e.key === "Enter") ok.onclick(); };
    }
    const rt = document.getElementById("retry"); if (rt) rt.onclick = () => emmaTurn(lastOpt);
    const off = document.getElementById("offline");
    if (off) off.onclick = () => {   // ממשיכים עם Emma הרגילה (שאלות קבועות)
      LIVE = false; liveErr = ""; qi = 0; answered = 0; answers.length = 0; log.length = 0; moreAsked = false;
      emma(T.qs[0].q, T.qs[0].he); asked = false; draw();
    };
  }

  if (LIVE) { draw(); emmaTurn(); }
  else { emma(T.qs[0].q, T.qs[0].he); draw(); }
}
const talkPick = a => a[Math.floor(Math.random() * a.length)];
