// ===== תוכן לימוד באנגלית =====
// כדי להוסיף נושא חדש: מוסיפים אובייקט לרשימת TOPICS עם מילים (en, he, pic).
// ב-ABC יש רק אותיות, בלי מילים לדוגמה.

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// המילים מתוך רשימת אוצר המילים של יעל (vocabulary_list.xlsx)
const TOPICS = [
  {
    id: "things", name: "בילקוט ובכיתה", en: "School Things", icon: "🎒",
    words: [
      { en: "book", he: "ספר", pic: "📕" },
      { en: "notebook", he: "מחברת", pic: "📓" },
      { en: "pencil", he: "עיפרון", pic: "✏️" },
      { en: "eraser", he: "מחק", pic: "<svg viewBox='0 0 100 100' width='1em' height='1em' role='img' aria-label='eraser'><g transform='rotate(-25 50 50)'><rect x='12' y='36' width='76' height='30' rx='6' fill='#64b5f6'/><rect x='12' y='36' width='44' height='30' rx='6' fill='#f48fb1'/><rect x='50' y='36' width='6' height='30' fill='#f48fb1'/><rect x='12' y='36' width='76' height='30' rx='6' fill='none' stroke='#555' stroke-width='2'/></g></svg>" },
      { en: "paper", he: "נייר", pic: "📄" },
      { en: "computer", he: "מחשב", pic: "💻" },
      { en: "board", he: "לוח", pic: "<svg viewBox='0 0 100 100' width='1em' height='1em' role='img' aria-label='board'><rect x='6' y='14' width='88' height='62' rx='5' fill='#9c6b3c'/><rect x='12' y='20' width='76' height='50' rx='2' fill='#2f6b4f'/><text x='50' y='54' font-size='22' font-weight='700' text-anchor='middle' fill='#fff' font-family='Comic Sans MS, Arial, sans-serif'>ABC</text><rect x='18' y='74' width='64' height='6' rx='2' fill='#7a5230'/><rect x='28' y='70' width='12' height='4' rx='1' fill='#fff'/><line x1='28' y1='80' x2='20' y2='96' stroke='#7a5230' stroke-width='5' stroke-linecap='round'/><line x1='72' y1='80' x2='80' y2='96' stroke='#7a5230' stroke-width='5' stroke-linecap='round'/></svg>" },
      { en: "chair", he: "כיסא", pic: "🪑" },
    ],
  },
  {
    id: "school", name: "בית הספר", en: "At School", icon: "🏫",
    words: [
      { en: "school", he: "בית ספר", pic: "🏫" },
      { en: "class", he: "כיתה", pic: "👧👦" },
      { en: "teacher", he: "מורה", pic: "🧑‍🏫" },
      { en: "pupil", he: "תלמיד / תלמידה", pic: "🧒" },
      { en: "lesson", he: "שיעור", pic: "📝" },
      { en: "homework", he: "שיעורי בית", pic: "📚" },
    ],
  },
  {
    id: "subjects", name: "מקצועות וזמנים", en: "My School Day", icon: "🎨",
    words: [
      { en: "English", he: "אנגלית", pic: "🔤" },
      { en: "math", he: "חשבון / מתמטיקה", pic: "➗" },
      { en: "art", he: "אמנות", pic: "🎨" },
      { en: "music", he: "מוזיקה", pic: "🎵" },
      { en: "sports", he: "ספורט", pic: "⚽" },
      { en: "grade", he: "כיתה (כמו כיתה ד')", pic: "🎓" },
      { en: "lunch", he: "ארוחת צהריים", pic: "🥪" },
      { en: "food", he: "אוכל", pic: "🍽️" },
      { en: "day", he: "יום", pic: "☀️" },
      { en: "week", he: "שבוע", pic: "📅" },
    ],
  },
  {
    id: "me", name: "אני והמשפחה", en: "Me and My Family", icon: "👨‍👩‍👧",
    words: [
      { en: "me", he: "אותי / אני", pic: "🙋‍♀️" },
      { en: "family", he: "משפחה", pic: "👨‍👩‍👧‍👦" },
      { en: "brother", he: "אח", pic: "👦" },
      { en: "sister", he: "אחות", pic: "👧" },
      { en: "friend", he: "חבר / חברה", pic: "👭" },
      { en: "house", he: "בית", pic: "🏠" },
      { en: "town", he: "עיר קטנה / עיירה", pic: "🏘️" },
      { en: "address", he: "כתובת", pic: "📮" },
      { en: "phone number", he: "מספר טלפון", pic: "📞" },
      { en: "bird", he: "ציפור", pic: "🐦" },
    ],
  },
  {
    id: "nice", name: "מילים נחמדות", en: "Nice Words", icon: "😊",
    words: [
      { en: "please", he: "בבקשה", pic: "🙏" },
      { en: "thanks", he: "תודה", pic: "💐" },
      { en: "nice", he: "נחמד / נחמדה", pic: "😊" },
      { en: "happy", he: "שמח / שמחה", pic: "😃" },
      { en: "new", he: "חדש", pic: "✨" },
      { en: "favorite", he: "הכי אהוב", pic: "❤️" },
      { en: "meet", he: "לפגוש / להכיר", pic: "👋" },
    ],
  },
  {
    id: "actions", name: "מה עושים?", en: "Action Words", icon: "🏃‍♀️",
    words: [
      { en: "want", he: "רוצה", pic: "🤲" },
      { en: "need", he: "צריך / צריכה", pic: "☝️" },
      { en: "see", he: "לראות", pic: "👀" },
      { en: "talk", he: "לדבר", pic: "🗣️" },
      { en: "write", he: "לכתוב", pic: "✍️" },
      { en: "fly", he: "לעוף", pic: "🕊️" },
      { en: "learn", he: "ללמוד", pic: "🧠" },
    ],
  },
];
