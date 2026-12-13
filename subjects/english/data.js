// ===== תוכן לימוד באנגלית =====
// כדי להוסיף נושא חדש: מוסיפים אובייקט לרשימת TOPICS עם מילים (en, he, pic).

const ALPHABET = [
  ["A", "apple", "🍎"], ["B", "ball", "⚽"], ["C", "cat", "🐱"], ["D", "dog", "🐶"],
  ["E", "egg", "🥚"], ["F", "fish", "🐟"], ["G", "grapes", "🍇"], ["H", "hat", "🎩"],
  ["I", "ice cream", "🍦"], ["J", "juice", "🧃"], ["K", "kite", "🪁"], ["L", "lion", "🦁"],
  ["M", "moon", "🌙"], ["N", "nose", "👃"], ["O", "orange", "🍊"], ["P", "pig", "🐷"],
  ["Q", "queen", "👸"], ["R", "rainbow", "🌈"], ["S", "sun", "☀️"], ["T", "tree", "🌳"],
  ["U", "umbrella", "☂️"], ["V", "violin", "🎻"], ["W", "watch", "⌚"], ["X", "x-ray", "🩻"],
  ["Y", "yo-yo", "🪀"], ["Z", "zebra", "🦓"],
];

const TOPICS = [
  {
    id: "animals", name: "חיות", en: "Animals", icon: "🐶",
    words: [
      { en: "dog", he: "כלב", pic: "🐶" },
      { en: "cat", he: "חתול", pic: "🐱" },
      { en: "fish", he: "דג", pic: "🐟" },
      { en: "bird", he: "ציפור", pic: "🐦" },
      { en: "cow", he: "פרה", pic: "🐮" },
      { en: "horse", he: "סוס", pic: "🐴" },
      { en: "lion", he: "אריה", pic: "🦁" },
      { en: "monkey", he: "קוף", pic: "🐵" },
      { en: "rabbit", he: "ארנב", pic: "🐰" },
      { en: "elephant", he: "פיל", pic: "🐘" },
    ],
  },
  {
    id: "colors", name: "צבעים", en: "Colors", icon: "🎨",
    words: [
      { en: "red", he: "אדום", pic: "🟥" },
      { en: "blue", he: "כחול", pic: "🟦" },
      { en: "green", he: "ירוק", pic: "🟩" },
      { en: "yellow", he: "צהוב", pic: "🟨" },
      { en: "orange", he: "כתום", pic: "🟧" },
      { en: "purple", he: "סגול", pic: "🟪" },
      { en: "black", he: "שחור", pic: "⬛" },
      { en: "white", he: "לבן", pic: "⬜" },
      { en: "brown", he: "חום", pic: "🟫" },
      { en: "pink", he: "ורוד", pic: "🌸" },
    ],
  },
  {
    id: "numbers", name: "מספרים", en: "Numbers", icon: "🔢",
    words: [
      { en: "one", he: "אחת", pic: "1️⃣" },
      { en: "two", he: "שתיים", pic: "2️⃣" },
      { en: "three", he: "שלוש", pic: "3️⃣" },
      { en: "four", he: "ארבע", pic: "4️⃣" },
      { en: "five", he: "חמש", pic: "5️⃣" },
      { en: "six", he: "שש", pic: "6️⃣" },
      { en: "seven", he: "שבע", pic: "7️⃣" },
      { en: "eight", he: "שמונה", pic: "8️⃣" },
      { en: "nine", he: "תשע", pic: "9️⃣" },
      { en: "ten", he: "עשר", pic: "🔟" },
    ],
  },
  {
    id: "food", name: "אוכל", en: "Food", icon: "🍕",
    words: [
      { en: "apple", he: "תפוח", pic: "🍎" },
      { en: "banana", he: "בננה", pic: "🍌" },
      { en: "bread", he: "לחם", pic: "🍞" },
      { en: "milk", he: "חלב", pic: "🥛" },
      { en: "cheese", he: "גבינה", pic: "🧀" },
      { en: "pizza", he: "פיצה", pic: "🍕" },
      { en: "cake", he: "עוגה", pic: "🍰" },
      { en: "egg", he: "ביצה", pic: "🥚" },
      { en: "water", he: "מים", pic: "💧" },
      { en: "carrot", he: "גזר", pic: "🥕" },
    ],
  },
  {
    id: "family", name: "משפחה", en: "Family", icon: "👨‍👩‍👧",
    words: [
      { en: "mom", he: "אמא", pic: "👩" },
      { en: "dad", he: "אבא", pic: "👨" },
      { en: "baby", he: "תינוק", pic: "👶" },
      { en: "brother", he: "אח", pic: "👦" },
      { en: "sister", he: "אחות", pic: "👧" },
      { en: "grandma", he: "סבתא", pic: "👵" },
      { en: "grandpa", he: "סבא", pic: "👴" },
      { en: "family", he: "משפחה", pic: "👨‍👩‍👧‍👦" },
    ],
  },
  {
    id: "body", name: "גוף", en: "Body", icon: "🖐️",
    words: [
      { en: "eye", he: "עין", pic: "👁️" },
      { en: "ear", he: "אוזן", pic: "👂" },
      { en: "nose", he: "אף", pic: "👃" },
      { en: "mouth", he: "פה", pic: "👄" },
      { en: "hand", he: "יד", pic: "✋" },
      { en: "foot", he: "כף רגל", pic: "🦶" },
      { en: "tooth", he: "שן", pic: "🦷" },
      { en: "hair", he: "שיער", pic: "💇" },
    ],
  },
  {
    id: "home", name: "בבית", en: "At Home", icon: "🏠",
    words: [
      { en: "house", he: "בית", pic: "🏠" },
      { en: "bed", he: "מיטה", pic: "🛏️" },
      { en: "chair", he: "כיסא", pic: "🪑" },
      { en: "door", he: "דלת", pic: "🚪" },
      { en: "book", he: "ספר", pic: "📖" },
      { en: "car", he: "מכונית", pic: "🚗" },
      { en: "ball", he: "כדור", pic: "⚽" },
      { en: "phone", he: "טלפון", pic: "📱" },
    ],
  },
];
