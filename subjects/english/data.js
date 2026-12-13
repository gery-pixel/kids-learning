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
      { en: "eraser", he: "מחק", pic: "🧽" },
      { en: "paper", he: "נייר", pic: "📄" },
      { en: "computer", he: "מחשב", pic: "💻" },
      { en: "board", he: "לוח", pic: "🖼️" },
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
      { en: "grade", he: "ציון / שכבה (למשל כיתה ד')", pic: "💯" },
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
