// รายการอุปกรณ์ค้างคืนสำหรับรายงาน (FR-05.02 · โมดูล report)
// report ไม่อ่านตาราง loans เอง รับรายการที่ยังไม่คืนจาก service ของโมดูล loan (ADR-01)
'use strict';

const DAY_MS = 24 * 60 * 60 * 1000;

function overdueDays(loan, now) {
  return Math.floor((now - loan.dueAt) / DAY_MS);
}

function overdueList(openLoans, now) {
  return openLoans
    .map((loan) => ({ ...loan, days: overdueDays(loan, now) }))
    .sort((a, b) => a.days - b.days);
}

module.exports = { overdueDays, overdueList };
