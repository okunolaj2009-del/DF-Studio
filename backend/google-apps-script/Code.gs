/**
 * DF+ Studio reviews backend (Google Apps Script + Google Sheets).
 * New reviews are saved with Approved = "no". Change a row to "yes" in the sheet to show it on the website.
 */
const SHEET_NAME = 'Reviews';
const NOTIFY_EMAIL = ''; // optional: your email address to be told about new reviews

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) { sh = ss.insertSheet(SHEET_NAME); sh.appendRow(['Date', 'Name', 'Rating', 'Comment', 'Approved']); }
  return sh;
}

function doGet() {
  const rows = sheet_().getDataRange().getValues().slice(1)
    .filter(r => String(r[4]).toLowerCase() === 'yes');
  const list = rows.slice(-30).reverse().map(r => ({
    name: String(r[1]).slice(0, 60),
    rating: Number(r[2]),
    comment: String(r[3]).slice(0, 500),
    date: Utilities.formatDate(new Date(r[0]), 'Africa/Lagos', 'd MMM yyyy')
  }));
  const avg = rows.length ? rows.reduce((s, r) => s + Number(r[2]), 0) / rows.length : 0;
  return json_({ ok: true, count: rows.length, average: Math.round(avg * 10) / 10, reviews: list });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const d = JSON.parse(e.postData.contents);
    if (d.website) return json_({ ok: true }); // hidden field filled in = bot
    const name = clean_(d.name, 60), comment = clean_(d.comment, 500), rating = Math.round(Number(d.rating));
    if (!name || comment.length < 5 || !(rating >= 1 && rating <= 5)) return json_({ ok: false, error: 'invalid' });
    sheet_().appendRow([new Date(), name, rating, comment, 'no']);
    if (NOTIFY_EMAIL) MailApp.sendEmail(NOTIFY_EMAIL, 'New DF+ Studio review to approve', rating + '/5 from ' + name + ': ' + comment);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: 'server' });
  } finally {
    lock.releaseLock();
  }
}

function clean_(v, max) {
  let s = String(v || '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s; // stop spreadsheet formula injection
  return s;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
