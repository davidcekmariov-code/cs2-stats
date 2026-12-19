// Google Apps Script для CS2 Stats: зберігає анкети в Google Таблиці
// і віддає їх сторінці «Адмін». Як встановити, описано в README.md.

// Придумайте свій ключ і впишіть його сюди (у вашій копії скрипта, а не на GitHub).
// Без цього ключа сторінка «Адмін» не покаже анкети.
const ADMIN_KEY = 'ЗМІНІТЬ-МЕНЕ';

// ID Google Таблиці (частина адреси між /d/ і /edit). Можна лишити порожнім,
// якщо скрипт створено з самої таблиці через «Розширення → Apps Script».
const SHEET_ID = '';

const SHEET_NAME = 'Анкети';
const HEADERS = ['Дата', 'Ім’я', 'Email', 'Режим', 'Карта', 'Роль', 'Ціль', 'Джерело'];

function getSheet() {
  const book = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function reply(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

// Обрізає довгий текст і не дає вставити в таблицю формулу (=, +, -, @ на початку).
function clean(value) {
  const text = String(value || '').trim().slice(0, 120);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function doPost(e) {
  const p = e.parameter;

  // Запит від сторінки «Адмін»: повертаємо всі анкети, якщо ключ правильний.
  if (p.action === 'list') {
    if (ADMIN_KEY === 'ЗМІНІТЬ-МЕНЕ' || p.key !== ADMIN_KEY) {
      return reply({ ok: false, message: 'Невірний ключ адміністратора.' });
    }
    const rows = getSheet().getDataRange().getValues().slice(1);
    const answers = rows.map(r => ({
      submitted_at: r[0] instanceof Date ? Utilities.formatDate(r[0], 'Europe/Kyiv', 'dd.MM.yyyy HH:mm') : String(r[0]),
      name: r[1], email: r[2], mode: r[3], map: r[4], role: r[5], goal: r[6], source: r[7]
    }));
    return reply({ ok: true, answers: answers });
  }

  // Звичайна анкета: перевіряємо ім'я та email і дописуємо рядок у таблицю.
  const name = String(p.name || '').trim();
  const email = String(p.email || '').trim();
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return reply({ ok: false, message: 'Вкажіть ім’я та правильну email-адресу.' });
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    getSheet().appendRow([new Date(), clean(name), clean(email), clean(p.mode), clean(p.map), clean(p.role), clean(p.goal), clean(p.source)]);
  } finally {
    lock.releaseLock();
  }
  return reply({ ok: true, message: 'Дякуємо! Анкету збережено.' });
}
