// unit test ของ LoanPolicy (ข้อมูลสมมุติ) · รันด้วย npm test
'use strict';
const { check } = require('./loanPolicy');

const DAY = 24 * 60 * 60 * 1000;
const now = new Date('2026-12-15T13:00:00+07:00');
const settings = { maxItems: { STUDENT: 3 }, maxDays: { STUDENT: 7, TEACHER: 30 } };
const student = { role: 'STUDENT' };
const teacher = { role: 'TEACHER' };
const inDays = (n) => new Date(now.getTime() + n * DAY);
const loan = (id, dueInDays) => ({ id, dueAt: inDays(dueInDays), returnedAt: null });

test('ยืมได้เมื่อไม่มีของค้างและอยู่ในเกณฑ์', () => {
  expect(check(student, [loan('L1', 3)], inDays(7), now, settings).ok).toBe(true);
});

test('BRL-04 มีของค้างคืน ยืมเพิ่มไม่ได้ และแสดงทุกรายการที่ค้าง', () => {
  const r = check(teacher, [loan('L1', -2), loan('L2', -1), loan('L3', 5)], inDays(3), now, settings);
  expect(r.code).toBe('LOAN_OVERDUE');
  expect(r.items.map((l) => l.id)).toEqual(['L1', 'L2']);
});

test('BRL-05 นักศึกษายืมชิ้นที่ 4 ไม่ได้', () => {
  const open = [loan('L1', 1), loan('L2', 2), loan('L3', 3)];
  expect(check(student, open, inDays(3), now, settings).code).toBe('LOAN_LIMIT');
});

test('อาจารย์ไม่จำกัดจำนวนชิ้น', () => {
  const open = [loan('L1', 1), loan('L2', 2), loan('L3', 3), loan('L4', 4)];
  expect(check(teacher, open, inDays(30), now, settings).ok).toBe(true);
});

test('ลำดับตามหัวข้อ 5.3: ผิดทั้งค้างคืนและครบ 3 ชิ้น ต้องได้ LOAN_OVERDUE', () => {
  const open = [loan('L1', -1), loan('L2', 2), loan('L3', 3)];
  expect(check(student, open, inDays(3), now, settings).code).toBe('LOAN_OVERDUE');
});

test('BRL-05 วันกำหนดคืนเกิน 7 วันสำหรับนักศึกษา หรือผ่านมาแล้ว', () => {
  expect(check(student, [], inDays(8), now, settings).code).toBe('LOAN_DUE_INVALID');
  expect(check(student, [], inDays(-1), now, settings).code).toBe('LOAN_DUE_INVALID');
  expect(check(student, [], inDays(7), now, settings).ok).toBe(true);
});
