import { bpSourceText, deviceLabel, latestAlertable, newDeviceReadings, type DeviceBp } from '../deviceBp';
import type { BpReading } from '../types';

const NOW = new Date('2026-12-27T03:00:00Z');
const bp = (time: string, sys: number, dia: number, extra: Partial<DeviceBp> = {}): DeviceBp => ({ time, sys, dia, origin: 'com.omronhealthcare.omronconnect', ...extra });

test('lấy số đo mới, ghép nhịp tim đo cùng lúc, ghi tên máy', () => {
  const out = newDeviceReadings([], 'bo', [bp('2026-12-27T01:00:00Z', 132.4, 84.6, { maker: 'Omron', model: 'HEM-7156T' })], [{ time: '2026-12-27T01:01:00Z', bpm: 71.6 }, { time: '2026-12-27T01:30:00Z', bpm: 90 }], NOW);
  expect(out).toEqual([{ memberId: 'bo', at: '2026-12-27T01:00:00.000Z', sys: 132, dia: 85, pulse: 72, src: 'device', dev: 'Omron HEM-7156T' }]);
});

test('không có nhịp tim gần lúc đo thì để trống; tên máy lấy theo app nếu máy không ghi', () => {
  const [r] = newDeviceReadings([], 'bo', [bp('2026-12-27T01:00:00Z', 120, 80)], [{ time: '2026-12-27T01:10:00Z', bpm: 70 }], NOW);
  expect(r.pulse).toBeUndefined();
  expect(r.dev).toBe('Omron');
  expect(deviceLabel({ origin: 'com.la.app' })).toBeUndefined();
});

test('bỏ số đã có, số bố mẹ tự nhập cùng lần đo, số sai, số quá cũ, số do chính app ghi', () => {
  const have: BpReading[] = [
    { memberId: 'bo', at: '2026-12-27T01:00:00.000Z', sys: 130, dia: 80, pulse: 70, src: 'device' },
    { memberId: 'bo', at: '2026-12-27T02:05:00.000Z', sys: 140, dia: 90, pulse: 75 },
  ];
  const out = newDeviceReadings(have, 'bo', [
    bp('2026-12-27T01:00:00Z', 130, 80), // đã có
    bp('2026-12-27T02:00:00Z', 140, 90), // bố tự nhập 5 phút sau, cùng số
    bp('2026-12-27T02:10:00Z', 30, 20), // số sai
    bp('2026-12-27T02:20:00Z', 90, 120), // số dưới lớn hơn số trên
    bp('2026-12-10T02:00:00Z', 125, 82), // quá 7 ngày
    bp('2026-12-27T02:30:00Z', 125, 82, { origin: 'co.keendigital.homebeat' }),
    bp('2026-12-27T02:40:00Z', 150, 95),
    bp('2026-12-27T02:40:00Z', 150, 95), // trùng trong cùng lần đọc
  ], [], NOW, 'co.keendigital.homebeat');
  expect(out.map((r) => [r.at, r.sys])).toEqual([['2026-12-27T02:40:00.000Z', 150]]);
});

test('số của bố không tính trùng với số của mẹ', () => {
  const have: BpReading[] = [{ memberId: 'me', at: '2026-12-27T01:00:00.000Z', sys: 130, dia: 80 }];
  expect(newDeviceReadings(have, 'bo', [bp('2026-12-27T01:00:00Z', 130, 80)], [], NOW)).toHaveLength(1);
});

test('chỉ báo các con số đo trong 2 giờ gần đây', () => {
  const r = (at: string): BpReading => ({ memberId: 'bo', at, sys: 160, dia: 100 });
  expect(latestAlertable([r('2026-12-27T00:30:00.000Z'), r('2026-12-27T02:00:00.000Z')], NOW)?.at).toBe('2026-12-27T02:00:00.000Z');
  expect(latestAlertable([r('2026-12-26T20:00:00.000Z')], NOW)).toBeUndefined();
  expect(latestAlertable([], NOW)).toBeUndefined();
});

test('chữ hiện nguồn số đo', () => {
  expect(bpSourceText({ src: 'device', dev: 'Omron' })).toBe('đo bằng máy Omron');
  expect(bpSourceText({ src: 'device' })).toBe('đo bằng máy');
  expect(bpSourceText({})).toBe('');
});
