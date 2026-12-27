import { childMissedAlerts } from '../background';
import { dutyCandidates, dutyForWeek, dutyWeeks, isDutyPush, mondayOf, onDutyName, pickTokens, withSwap, type DutyPlan } from '../duty';
import { checkinPush, sosPush, skipPush } from '../pushRules';
import { emptyData, type AppData, type Member } from '../types';

const PLAN: DutyPlan = { order: ['Hà', 'Minh', 'Lan'], start: '2026-12-28' };
const BO: Member = { id: 'bo', name: 'Hùng', call: 'Bố', self: 'Con' };

test('thứ Hai của tuần', () => {
  expect(mondayOf('2026-12-27')).toBe('2026-12-21'); // Chủ nhật thuộc tuần trước
  expect(mondayOf('2026-12-28')).toBe('2026-12-28');
  expect(mondayOf('2027-01-01')).toBe('2026-12-28');
});

test('lần lượt từng tuần, quay vòng, cả tuần trước ngày bắt đầu', () => {
  expect(dutyForWeek(PLAN, '2026-12-28')).toBe('Hà');
  expect(dutyForWeek(PLAN, '2027-01-04')).toBe('Minh');
  expect(dutyForWeek(PLAN, '2027-01-11')).toBe('Lan');
  expect(dutyForWeek(PLAN, '2027-01-18')).toBe('Hà');
  expect(dutyForWeek(PLAN, '2026-12-21')).toBe('Lan');
  expect(dutyForWeek({ order: ['Hà'], start: '2026-12-28' }, '2026-12-28')).toBeUndefined();
  expect(dutyForWeek(undefined, '2026-12-28')).toBeUndefined();
});

test('đổi lượt: người thay trực tuần này, người kia trực bù; đổi lại thì về như cũ', () => {
  const p = withSwap(PLAN, '2027-01-04', 'Lan'); // tuần của Minh
  expect(dutyForWeek(p, '2027-01-04')).toBe('Lan');
  expect(dutyForWeek(p, '2027-01-11')).toBe('Minh'); // Minh trực bù vào tuần của Lan
  expect(dutyForWeek(p, '2027-01-18')).toBe('Hà');
  expect(withSwap(p, '2027-01-04', 'Minh').swaps).toBeUndefined();
  // Người đã rời khỏi lịch thì không dùng phần đổi.
  expect(dutyForWeek({ ...PLAN, swaps: { '2027-01-04': 'Tuấn' } }, '2027-01-04')).toBe('Minh');
});

test('lịch các tuần tới theo giờ nơi bố mẹ sống', () => {
  const now = new Date('2027-01-03T18:00:00Z'); // 01:00 thứ Hai 4/1 ở Việt Nam
  const w = dutyWeeks(PLAN, now, { timeZone: 'Asia/Ho_Chi_Minh' }, 3);
  expect(w).toEqual([
    { monday: '2027-01-04', name: 'Minh' },
    { monday: '2027-01-11', name: 'Lan' },
    { monday: '2027-01-18', name: 'Hà' },
  ]);
});

test('chỉ cảnh báo "cần chú ý" theo phiên trực; SOS, đau ngực luôn báo cả nhà', () => {
  expect(isDutyPush(sosPush(BO, new Date()))).toBe(false);
  expect(isDutyPush(checkinPush(BO, 'unwell', ['Đau ngực'])!)).toBe(false);
  expect(isDutyPush(checkinPush(BO, 'unwell', [])!)).toBe(true);
  expect(isDutyPush(skipPush(BO, '12:00', 'out', ['A']))).toBe(true);
  expect(isDutyPush({ title: '', body: '', data: { kind: 'parent-reply' } })).toBe(false);
});

test('chọn máy nhận: máy người trực; người trực chưa có máy thì gửi tất cả', () => {
  const devs = [{ pushToken: 'a', name: 'Hà' }, { pushToken: 'b', name: 'Minh' }, { pushToken: 'c' }, { name: 'Lan' }];
  expect(pickTokens(devs, 'Minh')).toEqual(['b']);
  expect(pickTokens(devs, 'Lan')).toEqual(['a', 'b', 'c']);
  expect(pickTokens(devs)).toEqual(['a', 'b', 'c']);
});

test('người có thể trực: bỏ người chỉ gọi khi SOS, bỏ tên trùng', () => {
  expect(
    dutyCandidates([
      { id: '1', name: 'Minh', phone: '1', order: 2 },
      { id: '2', name: 'Hà', phone: '2', order: 1 },
      { id: '3', name: 'Cô Tư hàng xóm', phone: '3', order: 3, sosOnly: true },
      { id: '4', name: 'Hà ', phone: '4', order: 4 },
    ]),
  ).toEqual(['Hà', 'Minh']);
});

test('máy con không trực: báo dự phòng ghi rõ ai đang trực', () => {
  const base: AppData = {
    ...emptyData(),
    role: 'child',
    members: [BO],
    medications: [{ id: 'm1', memberId: 'bo', name: 'Amlodipine', pillsPerDose: 1, times: ['08:00'], createdAt: '2026-12-01T00:00:00Z' }],
    settings: { ...emptyData().settings, timeZone: 'Asia/Ho_Chi_Minh', duty: { order: ['Hà', 'Minh'], start: '2026-12-28' } },
  };
  const now = new Date('2026-12-28T02:30:00Z'); // 9:30 thứ Hai: trễ thuốc 8:00 hơn 1 tiếng, Hà trực
  expect(onDutyName(base, now)).toBe('Hà');
  const minh = childMissedAlerts({ ...base, myName: 'Minh' }, now, []).alerts.find((a) => a.data.kind === 'late-dose');
  expect(minh?.body).toContain('Tuần này Hà trực');
  const ha = childMissedAlerts({ ...base, myName: 'Hà' }, now, []).alerts.find((a) => a.data.kind === 'late-dose');
  expect(ha?.body).not.toContain('trực');
});
