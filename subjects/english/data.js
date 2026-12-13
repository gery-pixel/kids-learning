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
      { en: "board", he: "לוח", pic: "<svg viewBox='0 0 100 100' width='1em' height='1em' role='img' aria-label='board' direction='ltr'><rect x='4' y='18' width='92' height='58' rx='2' fill='#fdfdfd' stroke='#a7b0ba' stroke-width='3'/><path d='M14 28 l8 -2 l8 2 v12 l-8 -2 l-8 2 z M22 26 v12' fill='none' stroke='#2f6fd6' stroke-width='1.6' stroke-linejoin='round'/><text x='40' y='37' font-size='11' fill='#c0392b' font-family='Comic Sans MS, Arial, sans-serif'>2×2=4</text><text x='13' y='66' font-size='20' font-weight='700' fill='#d63031' font-family='Comic Sans MS, Arial, sans-serif'>ABC</text><rect x='22' y='77' width='56' height='4' rx='1' fill='#a7b0ba'/><rect x='30' y='74' width='12' height='3' rx='1' fill='#2f6fd6'/><rect x='46' y='74' width='12' height='3' rx='1' fill='#d63031'/></svg>" },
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
      { en: "phone number", he: "מספר טלפון", pic: "<svg viewBox='0 0 100 100' width='1em' height='1em' role='img' aria-label='phone number' direction='ltr'><rect x='26' y='4' width='48' height='92' rx='8' fill='#2d3436'/><rect x='30' y='11' width='40' height='78' rx='3' fill='#ffffff'/><rect x='32' y='14' width='36' height='22' rx='3' fill='#eafaf1'/><text x='50' y='24' font-size='8.5' font-weight='700' text-anchor='middle' fill='#1e8449' font-family='Arial, sans-serif'>052-</text><text x='50' y='33' font-size='8.5' font-weight='700' text-anchor='middle' fill='#1e8449' font-family='Arial, sans-serif'>1234567</text><circle cx='39' cy='56' r='4' fill='#e8eef7'/><text x='39' y='58.3' font-size='6' text-anchor='middle' fill='#33415c' font-family='Arial, sans-serif'>1</text><circle cx='50' cy='56' r='4' fill='#e8eef7'/><text x='50' y='58.3' font-size='6' text-anchor='middle' fill='#33415c' font-family='Arial, sans-serif'>2</text><circle cx='61' cy='56' r='4' fill='#e8eef7'/><text x='61' y='58.3' font-size='6' text-anchor='middle' fill='#33415c' font-family='Arial, sans-serif'>3</text><circle cx='39' cy='65' r='4' fill='#e8eef7'/><text x='39' y='67.3' font-size='6' text-anchor='middle' fill='#33415c' font-family='Arial, sans-serif'>4</text><circle cx='50' cy='65' r='4' fill='#e8eef7'/><text x='50' y='67.3' font-size='6' text-anchor='middle' fill='#33415c' font-family='Arial, sans-serif'>5</text><circle cx='61' cy='65' r='4' fill='#e8eef7'/><text x='61' y='67.3' font-size='6' text-anchor='middle' fill='#33415c' font-family='Arial, sans-serif'>6</text><circle cx='39' cy='74' r='4' fill='#e8eef7'/><text x='39' y='76.3' font-size='6' text-anchor='middle' fill='#33415c' font-family='Arial, sans-serif'>7</text><circle cx='50' cy='74' r='4' fill='#e8eef7'/><text x='50' y='76.3' font-size='6' text-anchor='middle' fill='#33415c' font-family='Arial, sans-serif'>8</text><circle cx='61' cy='74' r='4' fill='#e8eef7'/><text x='61' y='76.3' font-size='6' text-anchor='middle' fill='#33415c' font-family='Arial, sans-serif'>9</text><circle cx='50' cy='83' r='4.5' fill='#27ae60'/><path d='M47.8 81.2 q0.6 -0.8 1.2 0 l0.6 0.9 q0.2 0.4 -0.2 0.8 q0.6 1.2 1.6 1.6 q0.4 -0.4 0.8 -0.2 l0.9 0.6 q0.8 0.6 0 1.2 q-1 0.8 -2.6 -0.2 q-1.8 -1.2 -2.6 -2.9 q-0.6 -1.2 0.3 -1.8z' fill='#fff'/></svg>" },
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
