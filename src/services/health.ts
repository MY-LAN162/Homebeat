// Nối máy đo huyết áp / đồng hồ qua Health Connect. Bản web không có (trả "không hỗ trợ");
// bản cài trên điện thoại Android dùng src/services/health.native.ts.
import type { DeviceBp, DeviceHr } from '../domain/deviceBp';

/** 'unsupported': máy không hỗ trợ (web, iPhone). 'install': cần cài / cập nhật Health Connect. 'ready': dùng được. */
export type HealthStatus = 'unsupported' | 'install' | 'ready';

export async function healthStatus(): Promise<HealthStatus> {
  return 'unsupported';
}

/** Xin quyền đọc huyết áp và nhịp tim. true nếu được đọc huyết áp. */
export async function requestHealthAccess(): Promise<boolean> {
  return false;
}

/** Đã có quyền đọc huyết áp chưa. */
export async function hasHealthAccess(): Promise<boolean> {
  return false;
}

/** Đọc huyết áp và nhịp tim từ `sinceIso` tới giờ. */
export async function readDeviceData(_sinceIso: string): Promise<{ bps: DeviceBp[]; hrs: DeviceHr[] }> {
  return { bps: [], hrs: [] };
}

/** Mở cài đặt Health Connect (để cài, xem hoặc gỡ quyền). */
export function openHealthSettings(): void {}
