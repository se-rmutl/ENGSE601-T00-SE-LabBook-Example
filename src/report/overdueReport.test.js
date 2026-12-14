// unit test ของรายการค้างคืน (FR-05.02) ข้อมูลสมมุติ
const { overdueDays, overdueList } = require('./overdueReport');

const now = new Date('2026-12-18T10:00:00+07:00');
const hours = (h) => new Date(now.getTime() + h * 60 * 60 * 1000);
const loan = (id, dueInHours) => ({ id, dueAt: hours(dueInHours), returnedAt: null });

test('FR-05.02 นับจำนวนวันที่เกินกำหนด', () => {
  expect(overdueDays(loan('L1', -72), now)).toBe(3);
});

test('FR-05.02 เกินกำหนด 5 ชั่วโมง นับเป็น 1 วัน', () => {
  expect(overdueDays(loan('L1', -5), now)).toBe(1);
});

test('FR-05.02 แสดงเฉพาะชิ้นที่ค้างคืน เรียงจากค้างนานที่สุด', () => {
  const list = overdueList([loan('L1', -24), loan('L2', 48), loan('L3', -72)], now);
  expect(list.map((l) => l.id)).toEqual(['L3', 'L1']);
});

test('FR-05.02 ครบกำหนดพอดียังไม่นับว่าค้าง', () => {
  expect(overdueList([loan('L1', 0)], now)).toEqual([]);
});
