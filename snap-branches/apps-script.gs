/**
 * أرقام المسجلين من صفحة حملة سناب شات — اي براند
 * 1) جدول Google Sheets جديد  2) Extensions > Apps Script  3) الصق الكود واحفظ
 * 4) Deploy > New deployment > Web app  (Execute as: Me / Who has access: Anyone)
 * 5) انسخ رابط Web app وأرسله. للتصدير: File > Download > Microsoft Excel (.xlsx)
 */
const SHEET_NAME = 'المسجلين من سناب';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    const id = String(p.id || '').replace(/\D/g, '');
    let phone = String(p.phone || '').replace(/\D/g, '');
    if (phone.indexOf('966') === 0) phone = phone.slice(3);
    if (phone.indexOf('0') === 0) phone = phone.slice(1);
    if (!id && !phone) return out_({ ok: false });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) {
      sh = ss.insertSheet(SHEET_NAME);
      sh.appendRow(['التاريخ', 'الجوال', 'الاسم', 'رقم العميل في سلة', 'المصدر', 'الحملة', 'الصفحة']);
      sh.setFrozenRows(1);
      sh.setRightToLeft(true);
    }
    const last = sh.getLastRow();
    if (last > 1 && id) {
      const ids = sh.getRange(2, 4, last - 1, 1).getDisplayValues();
      if (ids.some(r => r[0] === id)) return out_({ ok: true, dup: true });
    }
    sh.appendRow([
      Utilities.formatDate(new Date(), 'Asia/Riyadh', 'yyyy-MM-dd HH:mm'),
      phone ? "'0" + phone : '',
      String(p.name || '').slice(0, 80),
      id,
      String(p.src || '').slice(0, 40),
      String(p.camp || '').slice(0, 60),
      String(p.page || '').slice(0, 200)
    ]);
    return out_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return out_({ ok: true, msg: 'iBrand snap signups' }); }

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
