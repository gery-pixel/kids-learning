/**
 * ===== דיווח התקדמות במייל – Google Apps Script =====
 * מדביקים את כל הקובץ הזה בעורך ה-Apps Script של גיליון Google (תוספים ← Apps Script).
 * 1. מריצים פעם אחת את הפונקציה setup (מאשרים הרשאות).
 * 2. פריסה ← פריסה חדשה ← Web app ← Execute as: Me, Who has access: Anyone ← מעתיקים את הכתובת.
 * האתר שולח לכאן כל משימה שהילדים מסיימים, וכל יומיים נשלח סיכום למייל של בעל הגיליון.
 * כדי לשלוח סיכום עכשיו (לבדיקה): מריצים את sendReport.
 */

const KIDS_ORDER = ["יובל", "מתן", "יעל"];   // הסדר במייל
const EVERY_DAYS = 2;                         // כל כמה ימים לשלוח
const SEND_HOUR = 19;                         // בערך באיזו שעה
const LOG = "יומן משימות";
const HEAD = ["תאריך", "ילד/ה", "מקצוע", "משימה", "נכון", "מתוך", "אחוז", "מפתח", "מזהה"];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(LOG);
  if (!sh) { sh = ss.insertSheet(LOG); sh.appendRow(HEAD); sh.setFrozenRows(1); sh.setRightToLeft(true); }
  return sh;
}

// מקבל משימות מהאתר
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    let data = JSON.parse(e.postData.contents);
    if (!Array.isArray(data)) data = [data];
    const sh = sheet_();
    const rows = data.slice(0, 300).map(r => {
      const right = r.right === null || r.right === undefined ? "" : Number(r.right);
      const total = r.total ? Number(r.total) : "";
      return [new Date(r.at || Date.now()), String(r.name || r.kid || "").slice(0, 30), String(r.subject || "").slice(0, 30),
        String(r.label || r.key || "").slice(0, 150), right, total, total ? Math.round(right / total * 100) : "",
        String(r.key || "").slice(0, 80), String(r.kid || "").slice(0, 20)];
    });
    if (rows.length) sh.getRange(sh.getLastRow() + 1, 1, rows.length, HEAD.length).setValues(rows);
    return ContentService.createTextOutput("ok");
  } finally { lock.releaseLock(); }
}
function doGet() { return ContentService.createTextOutput("הדיווח פועל ✔"); }

// הפעלה חד-פעמית: יוצר את הגיליון ואת התזמון של המייל
function setup() {
  sheet_();
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === "sendReport").forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("sendReport").timeBased().everyDays(EVERY_DAYS).atHour(SEND_HOUR).create();
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty("last")) props.setProperty("last", String(Date.now()));
}

// מחשב סיכום לכל ילד מאז המייל הקודם
function summarize_(rows, since) {
  const by = {};
  rows.forEach(r => {
    const [date, name, subject, label, right, total, pct] = r;
    if (!(date instanceof Date) || date <= since || !name) return;
    const k = by[name] = by[name] || { tasks: 0, days: {}, pcts: [], list: [] };
    k.tasks++;
    k.days[Utilities.formatDate(date, Session.getScriptTimeZone(), "yyyy-MM-dd")] = 1;
    if (pct !== "" && pct !== null) k.pcts.push(Number(pct));
    k.list.push({ date, subject, label, right, total, pct });
  });
  return by;
}

function sendReport() {
  const props = PropertiesService.getScriptProperties();
  const since = new Date(Number(props.getProperty("last")) || Date.now() - EVERY_DAYS * 864e5);
  const now = new Date();
  const values = sheet_().getDataRange().getValues().slice(1);
  const by = summarize_(values, since);
  const names = KIDS_ORDER.concat(Object.keys(by).filter(n => KIDS_ORDER.indexOf(n) < 0));
  const tz = Session.getScriptTimeZone();
  const fmt = d => Utilities.formatDate(d, tz, "dd/MM");

  let html = `<div dir="rtl" style="font-family:Arial,sans-serif;font-size:15px;color:#222">
    <h2 style="margin:0 0 4px">📚 סיכום לימודים</h2>
    <div style="color:#777;margin-bottom:14px">${fmt(since)} – ${fmt(now)}</div>`;
  let total = 0;
  names.forEach(n => {
    const k = by[n];
    if (!k) { html += `<div style="border:1px solid #eee;border-radius:12px;padding:10px 14px;margin:10px 0"><b>${n}</b>: לא נעשו משימות בתקופה הזו.</div>`; return; }
    total += k.tasks;
    const avg = k.pcts.length ? Math.round(k.pcts.reduce((a, b) => a + b, 0) / k.pcts.length) : null;
    const best = k.pcts.length ? Math.max.apply(null, k.pcts) : null;
    const rows = k.list.slice(-12).map(x => `<tr><td style="padding:3px 8px;color:#777">${fmt(x.date)}</td><td style="padding:3px 8px">${x.label}</td>
      <td style="padding:3px 8px;direction:ltr;text-align:left">${x.total ? `${x.right}/${x.total}` : "✓"}</td></tr>`).join("");
    html += `<div style="border:1px solid #e5e9f2;border-radius:12px;padding:10px 14px;margin:10px 0">
      <div style="font-size:17px"><b>${n}</b> – ${k.tasks === 1 ? "משימה אחת" : k.tasks + " משימות"} ${Object.keys(k.days).length === 1 ? "ביום אחד" : "ב-" + Object.keys(k.days).length + " ימים"}</div>
      ${avg !== null ? `<div>ממוצע: <b>${avg}%</b> · הכי גבוה: <b>${best}%</b></div>` : ""}
      <table style="border-collapse:collapse;margin-top:6px;font-size:14px">${rows}</table>
      ${k.list.length > 12 ? `<div style="color:#777">ועוד ${k.list.length - 12} משימות – הרשימה המלאה בגיליון.</div>` : ""}
    </div>`;
  });
  html += `<div style="color:#777;margin-top:12px">כל המשימות נשמרות בגיליון: <a href="${SpreadsheetApp.getActiveSpreadsheet().getUrl()}">פתיחת הגיליון</a></div></div>`;

  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    subject: `📚 סיכום לימודים ${fmt(since)}–${fmt(now)}: ${total} משימות`,
    htmlBody: html,
  });
  props.setProperty("last", String(now.getTime()));
}
