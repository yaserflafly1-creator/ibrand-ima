/**
 * أرقام حملة سناب شات — اي براند
 * الصق هذا الكود في: Extensions > Apps Script داخل جدول Google Sheets جديد
 * ثم Deploy > New deployment > Web app
 *   Execute as: Me
 *   Who has access: Anyone
 * وانسخ رابط Web app وأرسله.
 */
const SHEET_NAME = 'أرقام سناب';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    let phone = String(p.phone || '').replace(/\D/g, '');
    if (phone.indexOf('966') === 0) phone = phone.slice(3);
    if (phone.indexOf('0') === 0) phone = phone.slice(1);
    if (!/^5\d{8}$/.test(phone)) return out_({ ok: false, error: 'phone' });
    if (String(p.hp || '')) return out_({ ok: true }); // حماية من السبام

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) {
      sh = ss.insertSheet(SHEET_NAME);
      sh.appendRow(['التاريخ', 'الجوال', 'الفرع', 'المدينة', 'المصدر', 'الحملة', 'الصفحة']);
      sh.setFrozenRows(1);
      sh.setRightToLeft(true);
    }
    const full = '0' + phone;
    const last = sh.getLastRow();
    if (last > 1) {
      const found = sh.getRange(2, 2, last - 1, 1).getDisplayValues().some(r => r[0] === full);
      if (found) return out_({ ok: true, dup: true });
    }
    sh.appendRow([
      Utilities.formatDate(new Date(), 'Asia/Riyadh', 'yyyy-MM-dd HH:mm'),
      "'" + full,
      String(p.branch || '').slice(0, 80),
      String(p.city || '').slice(0, 40),
      String(p.src || '').slice(0, 40),
      String(p.camp || '').slice(0, 60),
      String(p.page || '').slice(0, 200)
    ]);
    return out_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return out_({ ok: true, msg: 'iBrand snap leads' }); }

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
