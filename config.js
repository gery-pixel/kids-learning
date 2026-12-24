// ===== הגדרות האתר =====
// כדי לפתוח מקצוע חדש לילד: מוסיפים את המזהה שלו לרשימת subjects של הילד.
// gender: "f" / "m" - כדי שהטקסט באתר יפנה לכל ילד בלשון הנכונה. grade - הכיתה.
// מקצוע שמופיע ב-SUBJECTS אבל לא ברשימה של הילד - יוצג אצלו כ"נעול / בקרוב".

const SUBJECTS = {
  english: { name: "אנגלית",   icon: "🔤", ready: true,
             // לכל ילד תוכנית משלו
             paths: { yael: "subjects/english/index.html", matan: "subjects/english-ms/index.html", yuval: "subjects/english-hs/index.html" } },
  math:    { name: "חשבון",    icon: "➕", path: "", ready: false },
  hebrew:  { name: "עברית",    icon: "📖", ready: true, paths: { yael: "subjects/hebrew/index.html" } },
  science: { name: "מדעים",    icon: "🔬", path: "", ready: false },
};

const KIDS = [
  { id: "yuval", name: "יובל", en: "Yuval", gender: "f", grade: "י'", emoji: "🦁", color: "#4f8cff", subjects: ["english"] },
  { id: "matan", name: "מתן",  en: "Matan", gender: "m", grade: "ז'", emoji: "🚀", color: "#22b07d", subjects: ["english"] },
  { id: "yael",  name: "יעל",  en: "Yael", gender: "f", grade: "ד'", emoji: "🦋", color: "#ff6fa8", subjects: ["english", "hebrew"] },
];

function getKid(id) {
  return KIDS.find(k => k.id === id);
}

// פנייה בלשון נקבה / זכר לפי הילד: G(kid, "נסי", "נסה")
function G(kid, f, m) { return kid && kid.gender === "m" ? m : f; }

// הכתובת של מקצוע עבור ילד מסוים
function subjectPath(s, kid) { return (s.paths && s.paths[kid.id]) || s.path; }

// ===== קול ההקראה: אישה, מבטא אמריקאי =====
// הקולות שונים בכל מכשיר, אז בוחרים לפי סדר עדיפות: קול נשי אמריקאי מוכר → כל קול אמריקאי שלא ידוע כגברי.
const US_FEMALE = /samantha|ava|allison|susan|zoe|nicky|joelle|victoria|kathy|karen(?!.*au)|google us english|aria|jenny|zira|michelle|ana\b|emma|sara|libby|female|woman|en-us-x-(sfg|tpc|tpf|iog)|#female/i;
const US_MALE = /\b(alex|fred|aaron|tom|evan|nathan|daniel|david|guy|mark|ryan|christopher|eric|roger|steffan|brian|male)\b|en-us-x-(iol|iom|tpd)|#male/i;
// קולות "טבעיים" (נוירונים / פרימיום) נשמעים הרבה יותר אנושיים – מעדיפים אותם
const isNaturalVoice = v => /enhanced|premium|natural|neural|siri/i.test(v.name + " " + v.voiceURI);
function pickUSFemaleVoice() {
  if (!("speechSynthesis" in window)) return null;
  const all = speechSynthesis.getVoices();
  const us = all.filter(v => /^en[-_]US$/i.test(v.lang));
  const score = v => (US_FEMALE.test(v.name + " " + v.voiceURI) ? 10 : 0) - (US_MALE.test(v.name + " " + v.voiceURI) ? 20 : 0)
    + (isNaturalVoice(v) ? 8 : 0) + (/google us english/i.test(v.name) ? 3 : 0) + (/-network/i.test(v.voiceURI) ? 2 : 0) + (v.localService ? 1 : 0);
  const best = us.slice().sort((a, b) => score(b) - score(a))[0];
  return best || null;   // אין קול אמריקאי? משאירים לדפדפן לבחור לפי en-US
}

// ===== דיווח להורים במייל =====
// כל משימה שילד מסיים נשלחת לגיליון Google של ההורים (דרך Google Apps Script),
// ומשם נשלח סיכום למייל כל יומיים. הקוד של הסקריפט: tools/family-server.gs
// FAMILY_SERVER = כתובת ה-Web App של הסקריפט (ריק = הדיווח ו-Emma החכמה כבויים).
// אותו שרת משמש גם את Emma (שיחה אנושית עם Claude וקול של ElevenLabs).
const FAMILY_SERVER = "";
const REPORT_URL = FAMILY_SERVER;
const REPORT_QUEUE = "report_queue";
// detail (לא חובה): פרטים נוספים לדוח, למשל התשובות הפתוחות באתגרי קריאה
// גם כשעוד אין כתובת לשרת – המשימות נאספות בתור במכשיר, ויישלחו לגיליון ברגע שהוא יחובר.
function reportTask(kid, subject, key, label, right, total, detail) {
  if (!kid) return;
  let q = [];
  try { q = JSON.parse(localStorage.getItem(REPORT_QUEUE)) || []; } catch {}
  q.push({ kid: kid.id, name: kid.name, subject, key, label, right, total, detail: detail || null, at: new Date().toISOString() });
  localStorage.setItem(REPORT_QUEUE, JSON.stringify(q.slice(-300)));
  flushReports();
}
let reportBusy = false;
function flushReports() {
  if (!REPORT_URL || reportBusy) return;
  let q = [];
  try { q = JSON.parse(localStorage.getItem(REPORT_QUEUE)) || []; } catch {}
  if (!q.length) return;
  reportBusy = true;
  // text/plain + no-cors: נשלח בלי בקשת הרשאה מקדימה. אם אין רשת – נשאר בתור ויישלח בפעם הבאה.
  fetch(REPORT_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(q) })
    .then(() => {
      let now = [];
      try { now = JSON.parse(localStorage.getItem(REPORT_QUEUE)) || []; } catch {}
      localStorage.setItem(REPORT_QUEUE, JSON.stringify(now.slice(q.length)));
    })
    .catch(() => {})
    .finally(() => { reportBusy = false; });
}
if (typeof window !== "undefined" && window.addEventListener) window.addEventListener("load", flushReports);
