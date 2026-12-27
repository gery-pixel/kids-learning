// ===== תוכן לימוד באנגלית =====
// כדי להוסיף נושא חדש: מוסיפים אובייקט לרשימת TOPICS עם מילים (en, he, pic).
// ב-ABC יש רק אותיות, בלי מילים לדוגמה.

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// ===== המילים הנוכחיות (Practice Pages – Write the words) =====
// t.dict = יש בנושא משימת הכתבה (שומעים + רואים בעברית → כותבים באנגלית)
const TOPICS = [
  {
    id: "u2play", name: "משחקים בפארק", en: "Let's Play", icon: "🏀", dict: true,
    words: [
      { en: "we", he: "אנחנו", pic: "👫" },
      { en: "basketball", he: "כדורסל", pic: "🏀" },
      { en: "game", he: "משחק", pic: "🎲" },
      { en: "come", he: "לבוא", pic: "👋🏃" },
      { en: "okay", he: "בסדר", pic: "👌" },
      { en: "play", he: "לשחק", pic: "🤸‍♀️" },
      { en: "park", he: "גינה, גן שעשועים", pic: "🛝🌳" },
    ],
  },
  {
    id: "u2weather", name: "מזג האוויר", en: "The Weather", icon: "☀️", dict: true,
    words: [
      { en: "sunny", he: "בהיר, שמשי", pic: "☀️" },
      { en: "warm", he: "חם (נעים)", pic: "🌡️" },
      { en: "good for you", he: "בריא, טוב בשבילך", pic: "🥦💪" },
      { en: "Today is ...", he: "היום ...", pic: "📅👉" },
      { en: "What's the weather today?", he: "מה מזג האוויר היום?", pic: "🌦️❓" },
    ],
  },
];

// ===== ארכיון: המילים הקודמות (יחידה 1, מתוך vocabulary_list.xlsx) – לא נמחקו, נשמרו עם ההתקדמות =====
const ARCHIVE_TOPICS = [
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
      { en: "please", he: "בבקשה", pic: "<svg viewBox='0 0 100 100' width='1em' height='1em' role='img' aria-label='please' direction='ltr'><line x1='26' y1='80' x2='25' y2='94' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='34' y1='80' x2='35' y2='94' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='23' y1='64' x2='18' y2='78' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><line x1='37' y1='64' x2='42' y2='78' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><path d='M23 60 h14 l4 22 h-22 z' fill='#a29bfe'/><circle cx='30' cy='51' r='9' fill='#f5c9a0'/><path d='M21 50 a9 9 0 0 1 18 0 q-9 -5 -18 0z' fill='#6d4c41'/><circle cx='21' cy='53' r='3' fill='#6d4c41'/><circle cx='39' cy='53' r='3' fill='#6d4c41'/><circle cx='26.7' cy='51' r='1.3' fill='#2d3436'/><circle cx='33.3' cy='51' r='1.3' fill='#2d3436'/><path d='M26.5 55 q3.5 3 7 0' fill='none' stroke='#2d3436' stroke-width='1.3' stroke-linecap='round'/><circle cx='24' cy='54.5' r='1.6' fill='#f8a5c2' opacity='.8'/><circle cx='36' cy='54.5' r='1.6' fill='#f8a5c2' opacity='.8'/><text x='30' y='72' font-size='13' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>🙏</text><line x1='70' y1='80' x2='69' y2='94' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='78' y1='80' x2='79' y2='94' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='67' y1='64' x2='77' y2='72' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><line x1='81' y1='64' x2='88' y2='70' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><rect x='66' y='60' width='16' height='22' rx='4' fill='#74b9ff'/><circle cx='74' cy='51' r='9' fill='#f5c9a0'/><path d='M65 50 a9 9 0 0 1 18 0 q-9 -5 -18 0z' fill='#2d3436'/><circle cx='70.7' cy='51' r='1.3' fill='#2d3436'/><circle cx='77.3' cy='51' r='1.3' fill='#2d3436'/><path d='M70.5 55 q3.5 3 7 0' fill='none' stroke='#2d3436' stroke-width='1.3' stroke-linecap='round'/><circle cx='68' cy='54.5' r='1.6' fill='#f8a5c2' opacity='.8'/><circle cx='80' cy='54.5' r='1.6' fill='#f8a5c2' opacity='.8'/><text x='89' y='72' font-size='13' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>✏️</text><rect x='6' y='4' width='46' height='26' rx='7' fill='#fff' stroke='#636e72' stroke-width='1.5'/><path d='M23 29.2 L20 37 L30 29.2 z' fill='#fff' stroke='#636e72' stroke-width='1.5' stroke-linejoin='round'/><rect x='23' y='27.5' width='7.5' height='3' fill='#fff'/><text x='20' y='24' font-size='15' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>✏️</text><text x='40' y='25' font-size='19' font-weight='700' text-anchor='middle' fill='#e17055' font-family='Arial, sans-serif'>?</text></svg>" },
      { en: "thanks", he: "תודה", pic: "<svg viewBox='0 0 100 100' width='1em' height='1em' role='img' aria-label='thanks' direction='ltr'><line x1='28' y1='80' x2='27' y2='94' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='36' y1='80' x2='37' y2='94' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='25' y1='64' x2='35' y2='72' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><line x1='39' y1='64' x2='46' y2='70' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><path d='M25 60 h14 l4 22 h-22 z' fill='#fd79a8'/><circle cx='32' cy='51' r='9' fill='#f5c9a0'/><path d='M23 50 a9 9 0 0 1 18 0 q-9 -5 -18 0z' fill='#6d4c41'/><circle cx='23' cy='53' r='3' fill='#6d4c41'/><circle cx='41' cy='53' r='3' fill='#6d4c41'/><path d='M27 52 q2 -3 4 0 M33 52 q2 -3 4 0' fill='none' stroke='#2d3436' stroke-width='1.4' stroke-linecap='round'/><path d='M27.5 54.5 q4.5 6 9 0 z' fill='#c0392b'/><circle cx='26' cy='54.5' r='1.6' fill='#f8a5c2' opacity='.8'/><circle cx='38' cy='54.5' r='1.6' fill='#f8a5c2' opacity='.8'/><text x='48' y='74' font-size='15' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>🎁</text><line x1='74' y1='80' x2='73' y2='94' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='82' y1='80' x2='83' y2='94' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='71' y1='64' x2='66' y2='78' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><line x1='85' y1='64' x2='90' y2='78' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><rect x='70' y='60' width='16' height='22' rx='4' fill='#55efc4'/><circle cx='78' cy='51' r='9' fill='#f5c9a0'/><path d='M69 50 a9 9 0 0 1 18 0 q-9 -5 -18 0z' fill='#2d3436'/><circle cx='74.7' cy='51' r='1.3' fill='#2d3436'/><circle cx='81.3' cy='51' r='1.3' fill='#2d3436'/><path d='M74.5 55 q3.5 3 7 0' fill='none' stroke='#2d3436' stroke-width='1.3' stroke-linecap='round'/><circle cx='72' cy='54.5' r='1.6' fill='#f8a5c2' opacity='.8'/><circle cx='84' cy='54.5' r='1.6' fill='#f8a5c2' opacity='.8'/><rect x='10' y='4' width='34' height='26' rx='7' fill='#fff' stroke='#636e72' stroke-width='1.5'/><path d='M25 29.2 L22 37 L32 29.2 z' fill='#fff' stroke='#636e72' stroke-width='1.5' stroke-linejoin='round'/><rect x='25' y='27.5' width='7.5' height='3' fill='#fff'/><text x='27' y='24' font-size='17' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>❤️</text></svg>" },
      { en: "nice", he: "נחמד / נחמדה", pic: "<svg viewBox='0 0 100 100' width='1em' height='1em' role='img' aria-label='nice' direction='ltr'><line x1='24' y1='78' x2='23' y2='92' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='32' y1='78' x2='33' y2='92' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='21' y1='62' x2='16' y2='76' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><line x1='35' y1='62' x2='45' y2='64' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><path d='M21 58 h14 l4 22 h-22 z' fill='#ffeaa7'/><circle cx='28' cy='49' r='9' fill='#f5c9a0'/><path d='M19 48 a9 9 0 0 1 18 0 q-9 -5 -18 0z' fill='#6d4c41'/><circle cx='19' cy='51' r='3' fill='#6d4c41'/><circle cx='37' cy='51' r='3' fill='#6d4c41'/><circle cx='24.7' cy='49' r='1.3' fill='#2d3436'/><circle cx='31.3' cy='49' r='1.3' fill='#2d3436'/><path d='M24.5 53 q3.5 3 7 0' fill='none' stroke='#2d3436' stroke-width='1.3' stroke-linecap='round'/><circle cx='22' cy='52.5' r='1.6' fill='#f8a5c2' opacity='.8'/><circle cx='34' cy='52.5' r='1.6' fill='#f8a5c2' opacity='.8'/><text x='47' y='66' font-size='14' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>🌷</text><line x1='70' y1='78' x2='69' y2='92' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='78' y1='78' x2='79' y2='92' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='67' y1='62' x2='57' y2='64' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><line x1='81' y1='62' x2='86' y2='76' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><rect x='66' y='58' width='16' height='22' rx='4' fill='#81ecec'/><circle cx='74' cy='49' r='9' fill='#f5c9a0'/><path d='M65 48 a9 9 0 0 1 18 0 q-9 -5 -18 0z' fill='#2d3436'/><path d='M69 50 q2 -3 4 0 M75 50 q2 -3 4 0' fill='none' stroke='#2d3436' stroke-width='1.4' stroke-linecap='round'/><path d='M70.5 53 q3.5 3 7 0' fill='none' stroke='#2d3436' stroke-width='1.3' stroke-linecap='round'/><circle cx='68' cy='52.5' r='1.6' fill='#f8a5c2' opacity='.8'/><circle cx='80' cy='52.5' r='1.6' fill='#f8a5c2' opacity='.8'/><text x='50' y='26' font-size='16' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>💕</text><text x='16' y='20' font-size='11' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>✨</text><text x='86' y='20' font-size='11' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>✨</text></svg>" },
      { en: "happy", he: "שמח / שמחה", pic: "<svg viewBox='0 0 100 100' width='1em' height='1em' role='img' aria-label='happy' direction='ltr'><line x1='46' y1='70' x2='45' y2='84' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='54' y1='70' x2='55' y2='84' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='43' y1='54' x2='35' y2='40' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><line x1='57' y1='54' x2='65' y2='40' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><path d='M43 50 h14 l4 22 h-22 z' fill='#ff7675'/><circle cx='50' cy='41' r='9' fill='#f5c9a0'/><path d='M41 40 a9 9 0 0 1 18 0 q-9 -5 -18 0z' fill='#6d4c41'/><circle cx='41' cy='43' r='3' fill='#6d4c41'/><circle cx='59' cy='43' r='3' fill='#6d4c41'/><path d='M45 42 q2 -3 4 0 M51 42 q2 -3 4 0' fill='none' stroke='#2d3436' stroke-width='1.4' stroke-linecap='round'/><path d='M45.5 44.5 q4.5 6 9 0 z' fill='#c0392b'/><circle cx='44' cy='44.5' r='1.6' fill='#f8a5c2' opacity='.8'/><circle cx='56' cy='44.5' r='1.6' fill='#f8a5c2' opacity='.8'/><text x='16' y='30' font-size='15' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>🎉</text><text x='86' y='34' font-size='15' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>🎈</text><text x='20' y='70' font-size='11' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>⭐</text><text x='82' y='74' font-size='12' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>✨</text><path d='M30 96 q20 -5 40 0' fill='none' stroke='#b2bec3' stroke-width='2' stroke-linecap='round'/></svg>" },
      { en: "new", he: "חדש", pic: "<svg viewBox='0 0 100 100' width='1em' height='1em' role='img' aria-label='new' direction='ltr'><g transform='rotate(-35 8 62)'><rect x='8' y='62' width='16' height='10' rx='1.5' fill='#b2bec3' stroke='#636e72' stroke-width='1'/><path d='M24 62 l10 5 l-10 5 z' fill='#f3d6a4' stroke='#636e72' stroke-width='1'/><path d='M30.5 65.3 l3.5 1.7 l-3.5 1.7 z' fill='#2d3436'/><path d='M16.0 62 l-2 4 l3 2 l-2 4' fill='none' stroke='#2d3436' stroke-width='1.2'/></g><text x='28' y='86' font-size='12' text-anchor='middle' fill='#636e72' font-family='Arial, sans-serif'>✗</text><path d='M38 52 h14 m-5 -5 l5 5 l-5 5' fill='none' stroke='#0984e3' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'/><g transform='rotate(-35 60 76)'><rect x='60' y='76' width='34' height='10' rx='1.5' fill='#fdcb6e' stroke='#636e72' stroke-width='1'/><path d='M94 76 l10 5 l-10 5 z' fill='#f3d6a4' stroke='#636e72' stroke-width='1'/><path d='M100.5 79.3 l3.5 1.7 l-3.5 1.7 z' fill='#2d3436'/><rect x='54' y='76' width='7' height='10' rx='2' fill='#fd79a8' stroke='#636e72' stroke-width='1'/><rect x='63' y='78' width='28' height='2' rx='1' fill='#fff' opacity='.7'/></g><text x='66' y='26' font-size='14' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>✨</text><text x='93' y='52' font-size='11' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>✨</text><text x='86' y='18' font-size='9' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>⭐</text></svg>" },
      { en: "favorite", he: "הכי אהוב", pic: "<svg viewBox='0 0 100 100' width='1em' height='1em' role='img' aria-label='favorite' direction='ltr'><text x='16' y='80' font-size='17' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>⚽</text><text x='84' y='80' font-size='17' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>📕</text><rect x='34' y='70' width='32' height='24' rx='3' fill='#fdcb6e'/><text x='50' y='88' font-size='14' font-weight='700' text-anchor='middle' fill='#fff' font-family='Arial, sans-serif'>1</text><text x='50' y='66' font-size='26' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>🧸</text><text x='50' y='24' font-size='18' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>❤️</text><text x='50' y='40' font-size='12' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>👑</text><text x='30' y='30' font-size='10' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>✨</text><text x='70' y='30' font-size='10' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>✨</text></svg>" },
      { en: "meet", he: "לפגוש / להכיר", pic: "<svg viewBox='0 0 100 100' width='1em' height='1em' role='img' aria-label='meet' direction='ltr'><line x1='22' y1='80' x2='21' y2='94' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='30' y1='80' x2='31' y2='94' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='19' y1='64' x2='14' y2='78' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><line x1='33' y1='64' x2='41' y2='50' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><path d='M19 60 h14 l4 22 h-22 z' fill='#fab1a0'/><circle cx='26' cy='51' r='9' fill='#f5c9a0'/><path d='M17 50 a9 9 0 0 1 18 0 q-9 -5 -18 0z' fill='#6d4c41'/><circle cx='17' cy='53' r='3' fill='#6d4c41'/><circle cx='35' cy='53' r='3' fill='#6d4c41'/><circle cx='22.7' cy='51' r='1.3' fill='#2d3436'/><circle cx='29.3' cy='51' r='1.3' fill='#2d3436'/><path d='M22.5 55 q3.5 3 7 0' fill='none' stroke='#2d3436' stroke-width='1.3' stroke-linecap='round'/><circle cx='20' cy='54.5' r='1.6' fill='#f8a5c2' opacity='.8'/><circle cx='32' cy='54.5' r='1.6' fill='#f8a5c2' opacity='.8'/><line x1='70' y1='80' x2='69' y2='94' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='78' y1='80' x2='79' y2='94' stroke='#34495e' stroke-width='4' stroke-linecap='round'/><line x1='67' y1='64' x2='59' y2='50' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><line x1='81' y1='64' x2='86' y2='78' stroke='#f5c9a0' stroke-width='4' stroke-linecap='round'/><rect x='66' y='60' width='16' height='22' rx='4' fill='#74b9ff'/><circle cx='74' cy='51' r='9' fill='#f5c9a0'/><path d='M65 50 a9 9 0 0 1 18 0 q-9 -5 -18 0z' fill='#2d3436'/><circle cx='70.7' cy='51' r='1.3' fill='#2d3436'/><circle cx='77.3' cy='51' r='1.3' fill='#2d3436'/><path d='M70.5 55 q3.5 3 7 0' fill='none' stroke='#2d3436' stroke-width='1.3' stroke-linecap='round'/><circle cx='68' cy='54.5' r='1.6' fill='#f8a5c2' opacity='.8'/><circle cx='80' cy='54.5' r='1.6' fill='#f8a5c2' opacity='.8'/><rect x='3' y='4' width='30' height='20' rx='7' fill='#fff' stroke='#636e72' stroke-width='1.5'/><path d='M17 23.2 L26 31 L24 23.2 z' fill='#fff' stroke='#636e72' stroke-width='1.5' stroke-linejoin='round'/><rect x='17' y='21.5' width='7.5' height='3' fill='#fff'/><text x='18' y='19' font-size='12' font-weight='700' text-anchor='middle' fill='#0984e3' font-family='Arial, sans-serif'>Hi!</text><rect x='67' y='4' width='30' height='20' rx='7' fill='#fff' stroke='#636e72' stroke-width='1.5'/><path d='M77 23.2 L74 31 L84 23.2 z' fill='#fff' stroke='#636e72' stroke-width='1.5' stroke-linejoin='round'/><rect x='77' y='21.5' width='7.5' height='3' fill='#fff'/><text x='82' y='19' font-size='12' font-weight='700' text-anchor='middle' fill='#e84393' font-family='Arial, sans-serif'>Hi!</text><text x='50' y='60' font-size='13' text-anchor='middle' font-family='Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'>🤝</text></svg>" },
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

const ALL_TOPICS = [...TOPICS, ...ARCHIVE_TOPICS];
