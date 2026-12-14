// รายการอุปกรณ์ค้างคืนสำหรับรายงาน (FR-05.02 · โมดูล report)
// report ไม่อ่านตาราง loans เอง รับรายการที่ยังไม่คืนจาก service ของโมดูล loan (ADR-01)
'use strict';

const { isOverdue } = require('../loan/loanPolicy');

const DAY_MS = 24 * 60 * 60 * 1000;

// เศษวันนับเป็น 1 วัน (เจ้าหน้าที่นับแบบนี้ในสมุดเดิม ตอบในรีวิว PR #8)
function overdueDays(loan, now) {
  return Math.ceil((now - loan.dueAt) / DAY_MS);
}

// เฉพาะชิ้นที่เกินกำหนด เรียงจากค้างนานที่สุด (FR-05.02)
function overdueList(openLoans, now) {
  return openLoans
    .filter((loan) => isOverdue(loan, now))
    .map((loan) => ({ ...loan, days: overdueDays(loan, now) }))
    .sort((a, b) => b.days - a.days);
}

module.exports = { overdueDays, overdueList };
