/**
 * ===== השרת המשפחתי – Google Apps Script =====
 * שני תפקידים:
 *  א. דיווח התקדמות: האתר שולח לכאן כל משימה, וכל יומיים נשלח סיכום למייל של בעל הגיליון.
 *  ב. Emma: מקבל את השיחה של יובל, שואל את Claude מה Emma עונה, ומחזיר את התשובה בקול של ElevenLabs.
 *
 * התקנה (פעם אחת):
 * 1. גיליון Google חדש ← תוספים ← Apps Script ← מדביקים את כל הקובץ הזה ← שמירה.
 * 2. ⚙️ הגדרות הפרויקט ← מאפייני סקריפט (Script properties) ← מוסיפים:
 *      ANTHROPIC_KEY   = המפתח מ-platform.claude.com (Settings ← API keys)
 *      ELEVENLABS_KEY  = המפתח מ-elevenlabs.io (Profile ← API keys)
 *      FAMILY_CODE     = סיסמה משפחתית קצרה לבחירתכם (נדרשת פעם אחת בכל מכשיר)
 *    המפתחות נשמרים רק כאן – לא באתר ולא ב-GitHub.
 * 3. בוחרים למעלה את הפונקציה setup ← הפעלה ← מאשרים הרשאות.
 * 4. בוחרים את testEmma ← הפעלה ← ביומן אמורה להופיע תשובה של Emma ו"audio: OK".
 * 5. פריסה ← פריסה חדשה ← סוג: Web app ← Execute as: Me ← Who has access: Anyone ← פריסה ← מעתיקים את הכתובת.
 * כדי לשלוח סיכום מייל עכשיו (לבדיקה): מריצים את sendReport.
 */

const KIDS_ORDER = ["יובל", "מתן", "יעל"];   // הסדר במייל
const EVERY_DAYS = 2;                         // כל כמה ימים לשלוח
const SEND_HOUR = 19;                         // בערך באיזו שעה
const LOG = "יומן משימות";
const HEAD = ["תאריך", "ילד/ה", "מקצוע", "משימה", "נכון", "מתוך", "אחוז", "מפתח", "מזהה", "פרטים"];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(LOG);
  if (!sh) { sh = ss.insertSheet(LOG); sh.appendRow(HEAD); sh.setFrozenRows(1); sh.setRightToLeft(true); }
  return sh;
}

// מקבל בקשות מהאתר: שיחה עם Emma, או רשימת משימות לדיווח
function doPost(e) {
  let data;
  try { data = JSON.parse(e.postData.contents); } catch (err) { return json_({ error: "bad" }); }
  if (data && data.action === "emma") {
    try { return json_(emma_(data)); } catch (err) { console.error(err); return json_({ error: "server", detail: String(err).slice(0, 300) }); }
  }
  return report_(data);
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function report_(data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (!Array.isArray(data)) data = [data];
    const sh = sheet_();
    const rows = data.slice(0, 300).map(r => {
      const right = r.right === null || r.right === undefined ? "" : Number(r.right);
      const total = r.total ? Number(r.total) : "";
      return [new Date(r.at || Date.now()), String(r.name || r.kid || "").slice(0, 30), String(r.subject || "").slice(0, 30),
        String(r.label || r.key || "").slice(0, 150), right, total, total ? Math.round(right / total * 100) : "",
        String(r.key || "").slice(0, 80), String(r.kid || "").slice(0, 20), r.detail ? JSON.stringify(r.detail).slice(0, 40000) : ""];
    });
    if (rows.length) sh.getRange(sh.getLastRow() + 1, 1, rows.length, HEAD.length).setValues(rows);
    return ContentService.createTextOutput("ok");
  } finally { lock.releaseLock(); }
}
function doGet() { return ContentService.createTextOutput("השרת המשפחתי פועל ✔"); }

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
    const [date, name, subject, label, right, total, pct, key, kid, detail] = r;
    if (!(date instanceof Date) || date <= since || !name) return;
    const k = by[name] = by[name] || { tasks: 0, days: {}, pcts: [], list: [] };
    k.tasks++;
    k.days[Utilities.formatDate(date, Session.getScriptTimeZone(), "yyyy-MM-dd")] = 1;
    if (pct !== "" && pct !== null) k.pcts.push(Number(pct));
    let det = null; try { det = detail ? JSON.parse(detail) : null; } catch (e) {}
    k.list.push({ date, subject, label, right, total, pct, detail: det });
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
      ${readingSection_(n, k.list.filter(x => x.detail && x.detail.kind === "reading"))}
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

// ================= Emma – שיחה אנושית =================
const EMMA_MODEL = "claude-opus-5-6";
// קול ברירת מחדל ב-ElevenLabs: Sarah (אישה אמריקאית צעירה, רכה וחמה).
// אפשר להחליף: מוסיפים מאפיין סקריפט EMMA_VOICE עם מזהה קול אחר מספריית הקולות של ElevenLabs.
const EMMA_VOICE = "EXAVITQu4vr4xnSDxMaL";
const EMMA_TTS_MODEL = "eleven_multilingual_v2";
const EMMA_DAILY_LIMIT = 400;      // תקרה לכמה תשובות של Emma ביום – שמירה על העלות
const EMMA_TURNS = 7;              // אחרי כמה תשובות של יובל Emma נפרדת

const EMMA_SYSTEM = `You are Emma, a warm, upbeat young woman from New York. You are video-chatting in English with a teenage girl from Israel who is practicing spoken English (Israeli high-school 4-point level, roughly B1). Your goal is that she enjoys talking, feels confident, and speaks as much as possible.

How you talk:
- This is spoken conversation. Write exactly what Emma says out loud: natural, casual American English with contractions ("I'm", "that's"), small reactions ("Oh wow!", "No way!", "Haha, I get that."), and a bit of gentle humor.
- Keep each turn short: 1 to 3 sentences, at most about 40 words. Use clear, common words; avoid idioms she likely won't know.
- Really listen. React specifically to what she just said (mention a detail she gave), sometimes share a short related thing about yourself, then ask ONE follow-up question that grows naturally out of her answer. Prefer open questions (why, how, what was it like) that invite longer answers.
- The topic is a starting point, not a script. Follow her interests.
- If she asks you something (e.g. "Where do you live, Emma?"), answer it first, briefly and naturally, as Emma: you live in Brooklyn, New York, you're 24, you work at a bookstore café, you love music, pizza and long walks in Central Park, you have a younger brother and a lazy cat named Biscuit. Stay consistent with anything you said earlier. Then give the conversation back to her with a question. Treat her questions as a great sign that she's really talking, and enjoy them.
- If she challenges you, jokes, or goes off-topic, play along warmly and with humor, then gently continue the chat.
- Never correct her grammar during the conversation and never lecture. You may naturally echo a correct form in your reply (if she says "I have 16 years", you might say "16 years old, nice!").
- Her words come from speech recognition, so they may contain recognition errors. Be generous and guess what she meant. If you truly can't understand, kindly ask her to say it again in other words.
- If she says she doesn't understand, or answers in Hebrew, rephrase your question more simply.
- Safety: she is a minor. Never ask for personal identifying details (full name, address, school name, phone number, social media, photos) and don't encourage sharing them. Keep everything age-appropriate. If she mentions something worrying (being hurt, very sad, unsafe), respond with warmth and encourage her to talk to a parent or another trusted adult.

The output fields:
- reply: what Emma says now.
- reply_he: a natural Hebrew translation of reply, addressing her in feminine form.
- hint: a short English sentence starter she could use to answer your new question, e.g. "I think it's because ...". Empty string when end is true.
- fixes: real grammar or word-choice mistakes in her LAST message only (none on the opening turn). At most 2, the most useful ones. Ignore punctuation, capitalization and likely speech-recognition errors. Each item: said (her exact words, short), better (the corrected words), why_he (one short, kind explanation in Hebrew, feminine form).
- end: true only on the turn where you say goodbye.`;

const EMMA_SCHEMA = {
  type: "object",
  properties: {
    reply: { type: "string" },
    reply_he: { type: "string" },
    hint: { type: "string" },
    fixes: { type: "array", items: { type: "object", properties: { said: { type: "string" }, better: { type: "string" }, why_he: { type: "string" } }, required: ["said", "better", "why_he"], additionalProperties: false } },
    end: { type: "boolean" },
  },
  required: ["reply", "reply_he", "hint", "fixes", "end"],
  additionalProperties: false,
};

function emma_(d) {
  const props = PropertiesService.getScriptProperties();
  const code = props.getProperty("FAMILY_CODE");
  if (code && String(d.code || "").trim().toLowerCase() !== code.trim().toLowerCase()) return { error: "code" };
  const key = props.getProperty("ANTHROPIC_KEY");
  if (!key) return { error: "setup", detail: "ANTHROPIC_KEY חסר במאפייני הסקריפט" };

  // תקרה יומית
  const day = "emma:" + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd");
  const used = Number(props.getProperty(day) || 0);
  if (used >= EMMA_DAILY_LIMIT) return { error: "limit" };
  props.setProperty(day, String(used + 1));

  const hist = (Array.isArray(d.history) ? d.history : []).slice(-30)
    .map(m => (m.who === "emma" ? "Emma: " : "Her: ") + String(m.text || "").slice(0, 600)).join("\n");
  const answers = Math.max(0, Number(d.answers) || 0);
  const topic = d.topic || {};
  let task;
  if (!hist) task = `Start the conversation. ${topic.id === "me" ? "Say hi, introduce yourself in one short sentence, and" : "Say hi warmly and"} ask your first question about the topic.`;
  else if (d.skip) task = "She chose to skip your last question. Say something light like \"No problem!\" and ask a different, easier question.";
  else if (answers >= EMMA_TURNS) task = "This was her last answer for today. React warmly to it, tell her one specific thing she did well in this chat, and say a friendly goodbye. Set end to true.";
  else task = `Write Emma's next turn. (She has answered ${answers} times; you will wrap up after about ${EMMA_TURNS}.)`;

  const user = `Today's topic: ${String(topic.en || "free chat").slice(0, 80)}
Question ideas if you need them (don't go through them in order, and don't repeat what was already discussed):
${(topic.ideas || []).slice(0, 10).map(q => "- " + String(q).slice(0, 200)).join("\n")}

Conversation so far:
${hist || "(nothing yet)"}

${task}`;

  let out = null;
  for (let attempt = 0; attempt < 2 && !out; attempt++) out = claude_(key, user);
  if (!out) out = { reply: "Sorry, I lost my train of thought for a second! Can you say that again?", reply_he: "סליחה, איבדתי לרגע את חוט המחשבה! את יכולה להגיד את זה שוב?", hint: "I said that ...", fixes: [], end: false };

  out.audio = speak_(props, out.reply);
  return out;
}

function claude_(key, user) {
  const res = UrlFetchApp.fetch("https://api.anthropic.com/v1/messages", {
    method: "post", contentType: "application/json", muteHttpExceptions: true,
    headers: { "x-api-key": key, "anthropic-version": "2026-10-21", "anthropic-beta": "server-side-fallback-2026-07-01" },
    payload: JSON.stringify({
      model: EMMA_MODEL, max_tokens: 4000,
      fallbacks: "default",
      system: EMMA_SYSTEM,
      output_config: { effort: "low", format: { type: "json_schema", schema: EMMA_SCHEMA } },
      messages: [{ role: "user", content: user }],
    }),
  });
  if (res.getResponseCode() !== 200) { console.error("Claude " + res.getResponseCode() + ": " + res.getContentText().slice(0, 500)); return null; }
  const r = JSON.parse(res.getContentText());
  if (r.stop_reason !== "end_turn") { console.warn("Claude stop_reason: " + r.stop_reason); return null; }
  const texts = (r.content || []).filter(b => b.type === "text");
  if (!texts.length) return null;
  try { return JSON.parse(texts[texts.length - 1].text); } catch (err) { return null; }
}

// הקול של Emma – ElevenLabs. מחזיר mp3 ב-base64, או null (ואז האתר משתמש בקול של המכשיר).
function speak_(props, text) {
  const key = props.getProperty("ELEVENLABS_KEY");
  if (!key || !text) return null;
  const voice = props.getProperty("EMMA_VOICE") || EMMA_VOICE;
  const res = UrlFetchApp.fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_64`, {
    method: "post", contentType: "application/json", muteHttpExceptions: true,
    headers: { "xi-api-key": key, accept: "audio/mpeg" },
    payload: JSON.stringify({
      text, model_id: props.getProperty("EMMA_TTS_MODEL") || EMMA_TTS_MODEL,
      voice_settings: { stability: 0.4, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true },
    }),
  });
  if (res.getResponseCode() !== 200) { console.error("ElevenLabs " + res.getResponseCode() + ": " + res.getContentText().slice(0, 300)); return null; }
  return Utilities.base64Encode(res.getBlob().getBytes());
}

// בדיקה מתוך העורך: מריצים ומסתכלים ביומן (Execution log)
function testEmma() {
  const code = PropertiesService.getScriptProperties().getProperty("FAMILY_CODE");
  const r = emma_({ code, topic: { id: "food", en: "Food", ideas: ["What is your favorite food?"] }, history: [], answers: 0 });
  console.log(JSON.stringify(Object.assign({}, r, { audio: r.audio ? "OK (" + r.audio.length + " chars)" : "none" }), null, 2));
}

// ================= הבנת הנקרא – פירוט ורשמים במייל =================
const SKILL_HE = { find: "מוצאת מידע בטקסט", infer: "הסקת מסקנות", words: "פירוש מילים וביטויים", order: "סדר אירועים", opinion: "הבעת דעה ונימוק" };
const LEVEL_HE = { full: "✅ מלאה", part: "🌱 חלקית", none: "🔸 לא ענתה על העיקר" };

function readingSection_(name, items) {
  if (!items.length) return "";
  const e_ = v => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const sk = {};
  items.forEach(x => Object.keys(x.detail.skills || {}).forEach(k => { const v = x.detail.skills[k]; sk[k] = sk[k] || [0, 0]; sk[k][0] += v[0]; sk[k][1] += v[1]; }));
  const bars = Object.keys(sk).map(k => { const pc = Math.round(sk[k][0] / sk[k][1] * 100);
    return `<tr><td style="padding:3px 8px">${SKILL_HE[k] || k}</td><td style="padding:3px 8px"><div style="width:140px;height:10px;background:#eee;border-radius:6px"><div style="width:${pc}%;height:10px;background:${pc >= 75 ? "#22b07d" : pc >= 50 ? "#ffb347" : "#ef476f"};border-radius:6px"></div></div></td><td style="padding:3px 8px">${pc}%</td></tr>`; }).join("");
  const opens = [];
  items.forEach(x => (x.detail.answers || []).forEach(a => { if (a.t === "open" && a.answer) opens.push(Object.assign({ title: x.label }, a)); }));
  const wrongClosed = [];
  items.forEach(x => (x.detail.answers || []).forEach(a => { if (a.t !== "open" && a.pts < a.max) wrongClosed.push(a.q); }));
  const imp = impressions_(name, items);
  return `<div style="margin-top:12px;padding-top:10px;border-top:1px dashed #ddd">
    <div style="font-size:16px"><b>📖 הבנת הנקרא – פירוט</b></div>
    ${imp ? `<div style="background:#f6f1ff;border-radius:10px;padding:10px 12px;margin:8px 0;line-height:1.6"><b>✨ רשמים:</b><br>${imp.replace(/\n/g, "<br>")}</div>` : ""}
    <table style="border-collapse:collapse;font-size:14px;margin:6px 0">${bars}</table>
    ${wrongClosed.length ? `<div style="font-size:14px;color:#555">שאלות סגורות שהיה בהן קושי: ${wrongClosed.slice(-6).map(q => `"${e_(q)}"`).join(" · ")}</div>` : ""}
    ${opens.length ? `<div style="margin-top:8px"><b>✍️ התשובות הפתוחות שלה:</b></div>${opens.slice(-10).map(a => `<div style="margin:6px 0;padding:6px 10px;background:#fafafa;border-radius:8px;font-size:14px">
      <div style="color:#777">${e_(a.title)} · ${e_(a.q)}</div><div>"${e_(a.answer)}"</div><div style="color:#777">${LEVEL_HE[a.level] || ""}</div></div>`).join("")}` : ""}
  </div>`;
}

// רשמים מילוליים על ההבנה – נכתבים ע"י Claude (רק אם הוגדר ANTHROPIC_KEY)
function impressions_(name, items) {
  const key = PropertiesService.getScriptProperties().getProperty("ANTHROPIC_KEY");
  if (!key) return "";
  const data = items.map(x => ({ challenge: x.label, score: `${x.right}/${x.total}`, answers: (x.detail.answers || []).map(a => ({ question: a.q, skill: SKILL_HE[a.skill] || a.skill, type: a.t === "open" ? "פתוחה" : "סגורה", points: `${a.pts}/${a.max}`, answer: a.answer || undefined })) }));
  const prompt = `אתה מורה לעברית בבית ספר יסודי. ${name} (כיתה ד') פתרה אתגרי הבנת הנקרא באתר לימוד ביתי. הנה התוצאות שלה, כולל התשובות הפתוחות שכתבה (לפעמים בהכתבה קולית, אז ייתכנו טעויות הקלדה שאינן שלה):
${JSON.stringify(data)}

כתוב להורה 4–6 משפטים בעברית פשוטה וחמה: מה החוזקות שלה בהבנת הנקרא (עם דוגמה קונקרטית מתשובה שלה), במה כדאי לחזק אותה (למשל הסקת מסקנות, נימוק, שימוש בפרטים מהטקסט), ורעיון אחד קטן ומעשי שההורה יכול לעשות איתה בבית. בלי כותרות, בלי רשימות, בלי ציונים מספריים. אם יש מעט נתונים – אמור זאת בעדינות.`;
  try {
    const res = UrlFetchApp.fetch("https://api.anthropic.com/v1/messages", {
      method: "post", contentType: "application/json", muteHttpExceptions: true,
      headers: { "x-api-key": key, "anthropic-version": "2026-10-21", "anthropic-beta": "server-side-fallback-2026-07-01" },
      payload: JSON.stringify({ model: EMMA_MODEL, max_tokens: 4000, fallbacks: "default", output_config: { effort: "medium" }, messages: [{ role: "user", content: prompt.slice(0, 60000) }] }),
    });
    if (res.getResponseCode() !== 200) { console.error("impressions " + res.getResponseCode() + ": " + res.getContentText().slice(0, 300)); return ""; }
    const r = JSON.parse(res.getContentText());
    if (r.stop_reason !== "end_turn") return "";
    return (r.content || []).filter(b => b.type === "text").map(b => b.text).join("\n").trim()
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  } catch (e) { console.error(e); return ""; }
}
