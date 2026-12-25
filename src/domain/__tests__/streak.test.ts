import { doseStreak } from '../schedule';
import type { DoseLog, Medication } from '../types';

const med: Medication = { id: 'a', memberId: 'bo', name: 'A', pillsPerDose: 1, times: ['07:00'], createdAt: '2026-12-01T00:00:00.000Z' };
const log = (d: string): DoseLog => ({ memberId: 'bo', medId: 'a', date: d, time: '07:00', status: 'taken', at: `${d}T00:10:00.000Z` });
const now = new Date(2026, 11, 25, 9, 0);

describe('chuỗi ngày uống thuốc đủ', () => {
  it('đếm ngày liền, hôm nay đã uống thì tính', () => {
    const logs = ['2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25'].map(log);
    expect(doseStreak([med], logs, 'bo', now)).toBe(4);
  });
  it('bỏ một ngày thì đứt chuỗi', () => {
    const logs = ['2026-12-21', '2026-12-23', '2026-12-24'].map(log);
    expect(doseStreak([med], logs, 'bo', now)).toBe(2);
  });
  it('chưa có thuốc: 0', () => {
    expect(doseStreak([], [], 'bo', now)).toBe(0);
  });
});
