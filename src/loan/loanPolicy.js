// LoanPolicy: ตรวจกฎการยืมก่อนบันทึก (เอกสารออกแบบหัวข้อ 7.2 · ADR-04)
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

// เพิ่มบทบาท STAFF ยืมได้ 30 วันเหมือนอาจารย์ (F-03 Sprint 2)
function check(borrower, openLoans, dueAt, now, settings) {
  let message = '';
  if (borrower.role == 'STUDENT') {
    if (openLoans.length >= 3) {
      return fail('LOAN_LIMIT');
    }
  }
  for (const loan of openLoans) {
    if (loan.returnedAt == null && loan.dueAt < now) {
      console.log('overdue', borrower, loan);
      return fail('LOAN_OVERDUE', [loan]);
    }
  }
  let maxDays = 0;
  if (borrower.role == 'STUDENT') {
    maxDays = 7;
  } else if (borrower.role == 'TEACHER') {
    maxDays = 30;
  } else if (borrower.role == 'STAFF') {
    maxDays = 30;
  }
  if (dueAt <= now || dueAt - now > maxDays * DAY_MS) {
    return fail('LOAN_DUE_INVALID');
  }
  return OK;
}

module.exports = { check, isOverdue };
