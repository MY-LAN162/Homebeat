// Nối máy đo huyết áp / đồng hồ qua Health Connect (Android). App máy đo (Omron, Samsung Health,
// Mi Fitness...) ghi số đo vào Health Connect; An Tâm chỉ ĐỌC huyết áp và nhịp tim, không ghi gì vào đó.
// iPhone (Apple Health) chưa làm: trả "không hỗ trợ".
import { Platform } from 'react-native';
import type { DeviceBp, DeviceHr } from '../domain/deviceBp';
import type { HealthStatus } from './health';

export type { HealthStatus } from './health';

type HC = typeof import('react-native-health-connect');
let hc: HC | undefined;
let inited = false;

/** Nạp thư viện chỉ trên Android (iPhone không có phần gốc của thư viện này). */
function lib(): HC | undefined {
  if (Platform.OS !== 'android') return undefined;
  if (!hc) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      hc = require('react-native-health-connect') as HC;
    } catch {
      return undefined;
    }
  }
  return hc;
}

async function ready(): Promise<HC | undefined> {
  const h = lib();
  if (!h) return undefined;
  if (!inited) inited = await h.initialize().catch(() => false);
  return inited ? h : undefined;
}

const PERMS = [
  { accessType: 'read', recordType: 'BloodPressure' },
  { accessType: 'read', recordType: 'HeartRate' },
] as const;

export async function healthStatus(): Promise<HealthStatus> {
  const h = lib();
  if (!h) return 'unsupported';
  try {
    const s = await h.getSdkStatus();
    // Chưa có hoặc cần cập nhật Health Connect: mở cửa hàng để cài.
    return s === h.SdkAvailabilityStatus.SDK_AVAILABLE ? 'ready' : 'install';
  } catch {
    return 'unsupported';
  }
}

export async function hasHealthAccess(): Promise<boolean> {
  const h = await ready();
  if (!h) return false;
  const got = await h.getGrantedPermissions().catch(() => []);
  return got.some((p) => p.recordType === 'BloodPressure' && p.accessType === 'read');
}

export async function requestHealthAccess(): Promise<boolean> {
  const h = await ready();
  if (!h) return false;
  const got = await h.requestPermission([...PERMS]).catch(() => []);
  return got.some((p) => p.recordType === 'BloodPressure' && p.accessType === 'read');
}

export async function readDeviceData(sinceIso: string): Promise<{ bps: DeviceBp[]; hrs: DeviceHr[] }> {
  const h = await ready();
  if (!h) return { bps: [], hrs: [] };
  const timeRangeFilter = { operator: 'after' as const, startTime: sinceIso };
  const bpRes = await h.readRecords('BloodPressure', { timeRangeFilter, pageSize: 200 }).catch(() => undefined);
  const bps: DeviceBp[] = (bpRes?.records ?? []).map((r) => ({
    time: r.time,
    sys: r.systolic.inMillimetersOfMercury,
    dia: r.diastolic.inMillimetersOfMercury,
    origin: r.metadata?.dataOrigin,
    maker: r.metadata?.device?.manufacturer,
    model: r.metadata?.device?.model,
  }));
  // Nhịp tim chỉ để ghép vào lần đo huyết áp; không có quyền thì bỏ qua.
  const hrs: DeviceHr[] = [];
  if (bps.length) {
    const hrRes = await h.readRecords('HeartRate', { timeRangeFilter, pageSize: 500 }).catch(() => undefined);
    for (const r of hrRes?.records ?? []) for (const s of r.samples) hrs.push({ time: s.time, bpm: s.beatsPerMinute });
  }
  return { bps, hrs };
}

export function openHealthSettings(): void {
  lib()?.openHealthConnectSettings();
}
