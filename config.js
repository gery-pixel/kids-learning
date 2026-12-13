// ===== הגדרות האתר =====
// כדי לפתוח מקצוע חדש לילד: מוסיפים את המזהה שלו לרשימת subjects של הילד.
// מקצוע שמופיע ב-SUBJECTS אבל לא ברשימה של הילד - יוצג אצלו כ"נעול / בקרוב".

const SUBJECTS = {
  english: { name: "אנגלית",   icon: "🔤", path: "subjects/english/index.html", ready: true },
  math:    { name: "חשבון",    icon: "➕", path: "", ready: false },
  hebrew:  { name: "עברית",    icon: "📖", path: "", ready: false },
  science: { name: "מדעים",    icon: "🔬", path: "", ready: false },
};

const KIDS = [
  { id: "yuval", name: "יובל", emoji: "🦁", color: "#4f8cff", subjects: [] },
  { id: "matan", name: "מתן",  emoji: "🚀", color: "#22b07d", subjects: [] },
  { id: "yael",  name: "יעל",  emoji: "🦋", color: "#ff6fa8", subjects: ["english"] },
];

function getKid(id) {
  return KIDS.find(k => k.id === id);
}
