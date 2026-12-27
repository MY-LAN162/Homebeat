// Lấy số đo huyết áp từ máy đo / đồng hồ (qua Health Connect trên Android) vào nhật ký của bố mẹ.
// Hàm thuần: không gọi thư viện điện thoại, dễ kiểm thử. Phần đọc dữ liệu ở services/health.
import type { BpReading } from './types';

/** Một lần đo huyết áp đọc từ Health Connect. */
export interface DeviceBp {
  time: string;
  sys: number;
  dia: number;
  /** App đã ghi số đo (vd "com.omronhealthcare.omronconnect"). */
  origin?: string;
  maker?: string;
  model?: string;
}

/** Một lần đo nhịp tim (để ghép vào số huyết áp đo cùng lúc). */
export interface DeviceHr {
  time: string;
  bpm: number;
}

/** Chỉ lấy số đo trong bấy nhiêu ngày gần đây. */
export const DEVICE_LOOKBACK_DAYS = 7;
/** Nhịp tim ghi cách lần đo huyết áp không quá bấy nhiêu phút thì coi là cùng lần đo. */
const PULSE_MATCH_MIN = 3;
/** Bố mẹ tự nhập trong An Tâm cùng số, cách không quá bấy nhiêu phút: coi là cùng một lần đo, không lấy thêm. */
const SAME_MIN = 10;

/** Tên dễ hiểu của app đã ghi số đo. */
const ORIGIN_NAMES: Record<string, string> = {
  'com.omronhealthcare.omronconnect': 'Omron',
  'jp.co.omron.healthcare.omron_connect': 'Omron',
  'com.sec.android.app.shealth': 'Samsung Health',
  'com.mi.health': 'Mi Fitness',
  'com.xiaomi.wearable': 'Mi Fitness',
  'com.huawei.health': 'Huawei Health',
  'com.withings.wiscale2': 'Withings',
  'com.google.android.apps.fitness': 'Google Fit',
  'com.microlife.connect': 'Microlife',
  'com.beurer.connect.healthmanager': 'Beurer',
};

/** Tên máy / app hiện cho con xem, vd "Omron HEM-7156T" hoặc "Samsung Health". Tối đa 40 ký tự. */
export function deviceLabel(r: Pick<DeviceBp, 'origin' | 'maker' | 'model'>): string | undefined {
  const dev = [r.maker, r.model].filter((x) => x && x.trim()).join(' ').trim();
  const label = dev || (r.origin ? ORIGIN_NAMES[r.origin] : undefined);
  return label ? label.slice(0, 40) : undefined;
}

const inRange = (v: number, lo: number, hi: number) => Number.isFinite(v) && v >= lo && v <= hi;

/**
 * Số đo mới cần thêm vào nhật ký: bỏ số ngoài khoảng hợp lý, bỏ số đã có (cùng giờ, hoặc bố mẹ đã tự nhập
 * cùng số gần cùng lúc), ghép nhịp tim đo cùng lúc. Sắp theo giờ.
 */
export function newDeviceReadings(existing: BpReading[], memberId: string, bps: DeviceBp[], hrs: DeviceHr[], now: Date, ownPackage?: string): BpReading[] {
  const since = now.getTime() - DEVICE_LOOKBACK_DAYS * 86_400_000;
  const mine = existing.filter((r) => r.memberId === memberId);
  const out: BpReading[] = [];
  for (const b of bps) {
    if (ownPackage && b.origin === ownPackage) continue; // số do chính An Tâm ghi (nếu có)
    const t = Date.parse(b.time);
    if (!Number.isFinite(t) || t < since || t > now.getTime() + 5 * 60_000) continue;
    const sys = Math.round(b.sys);
    const dia = Math.round(b.dia);
    if (!inRange(sys, 40, 300) || !inRange(dia, 20, 200) || dia >= sys) continue;
    const at = new Date(t).toISOString();
    const dup = [...mine, ...out].some(
      (r) => r.at === at || (r.sys === sys && r.dia === dia && Math.abs(Date.parse(r.at) - t) <= SAME_MIN * 60_000),
    );
    if (dup) continue;
    // Nhịp tim đo gần nhất trong vòng vài phút.
    let pulse: number | undefined;
    let best = PULSE_MATCH_MIN * 60_000 + 1;
    for (const h of hrs) {
      const d = Math.abs(Date.parse(h.time) - t);
      const bpm = Math.round(h.bpm);
      if (d < best && inRange(bpm, 20, 250)) {
        best = d;
        pulse = bpm;
      }
    }
    const dev = deviceLabel(b);
    out.push({ memberId, at, sys, dia, ...(pulse != null ? { pulse } : {}), src: 'device', ...(dev ? { dev } : {}) });
  }
  return out.sort((a, b) => a.at.localeCompare(b.at));
}

/** Chỉ báo cho các con số đo mới trong 2 giờ gần đây (số cũ mới lấy về thì không báo dồn). */
export const DEVICE_ALERT_HOURS = 2;

/** Số đo mới nhất đủ mới để báo các con (nếu cao). */
export function latestAlertable(readings: BpReading[], now: Date): BpReading | undefined {
  const last = readings[readings.length - 1];
  if (!last) return undefined;
  return now.getTime() - Date.parse(last.at) <= DEVICE_ALERT_HOURS * 3_600_000 ? last : undefined;
}

/** "đo bằng máy Omron" / "đo bằng máy" / "" (tự nhập). */
export function bpSourceText(r: Pick<BpReading, 'src' | 'dev'>): string {
  if (r.src !== 'device') return '';
  return r.dev ? `đo bằng máy ${r.dev}` : 'đo bằng máy';
}
