// LoanPolicy: ตรวจกฎการยืมก่อนบันทึก (เอกสารออกแบบหัวข้อ 7.2 · ADR-04)
// ลำดับการตรวจตามแผนภาพกิจกรรมหัวข้อ 5.3: ค้างคืน (BRL-04) → จำนวนชิ้น → วันกำหนดคืน (BRL-05)
// ค่าจำกัดมาจากตาราง settings ส่งเข้ามาเป็นพารามิเตอร์ จึงทดสอบได้โดยไม่ต้องมีฐานข้อมูล
// โค้ดตัวอย่างของทีมสมมุติ T00 ใช้สาธิต linter และ code review ในรายวิชา ENGSE601 ครั้งที่ 4
'use strict';

const DAY_MS = 24 * 60 * 60 * 1000;
const OK = Object.freeze({ ok: true });

function fail(code, items = []) {
  return { ok: false, code, items };
}

function isOverdue(loan, now) {
  return loan.returnedAt === null && loan.dueAt < now;
}

/**
 * @param {{role: string}} borrower ผู้ยืม
 * @param {Array<{id: string, dueAt: Date, returnedAt: Date|null}>} openLoans รายการที่ยังไม่คืนของผู้ยืม
 * @param {Date} dueAt วันกำหนดคืนที่เจ้าหน้าที่เลือก
 * @param {Date} now เวลาปัจจุบัน
 * @param {{maxItems: Object<string, number>, maxDays: Object<string, number>}} settings ค่าจากตาราง settings
 */
function check(borrower, openLoans, dueAt, now, settings) {
  const overdue = openLoans.filter((loan) => isOverdue(loan, now));
  if (overdue.length > 0) {
    return fail('LOAN_OVERDUE', overdue); // BRL-04 · FR-03.02 แสดงทุกรายการที่ค้าง
  }

  const maxItems = settings.maxItems[borrower.role]; // ไม่มีค่า = ไม่จำกัดจำนวน
  if (maxItems !== undefined && openLoans.length >= maxItems) {
    return fail('LOAN_LIMIT'); // BRL-05 · FR-03.03
  }

  const maxDays = settings.maxDays[borrower.role];
  if (dueAt <= now || dueAt - now > maxDays * DAY_MS) {
    return fail('LOAN_DUE_INVALID'); // BRL-05 · 7 หรือ 30 วันตามบทบาท
  }

  return OK;
}

module.exports = { check, isOverdue };
