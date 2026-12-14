// unit test ของรายการค้างคืน (FR-05.02) ข้อมูลสมมุติ
const { overdueDays, overdueList } = require('./overdueReport');

const now = new Date('2026-12-18T10:00:00+07:00');
const hours = (h) => new Date(now.getTime() + h * 60 * 60 * 1000);
const loan = (id, dueInHours) => ({ id, dueAt: hours(dueInHours), returnedAt: null });

test('FR-05.02 นับจำนวนวันที่เกินกำหนด', () => {
  expect(overdueDays(loan('L1', -72), now)).toBe(3);
});

test('FR-05.02 รายการมีทุกชิ้นที่ส่งเข้ามา', () => {
  const list = overdueList([loan('L1', -72), loan('L2', -24)], now);
  expect(list.map((l) => l.id)).toHaveLength(2);
});
