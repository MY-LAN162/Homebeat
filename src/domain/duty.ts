// Chia phiên trực giữa anh chị em: mỗi tuần một người nhận cảnh báo "cần chú ý" trước.
// SOS, đau ngực, khó thở (mức khẩn cấp) luôn báo cho cả nhà, không theo phiên trực.
// Hàm thuần, không gọi máy chủ.
import { levelOf } from './levels';
import type { PushMessage } from './pushRules';
import type { AlertSettings, AppData, Caregiver } from './types';
import { dateKey } from './time';
import { toZone } from './tz';

export interface DutyPlan {
  /** Thứ tự trực theo tên (tên người dùng máy của con, như khi ký tên lời nhắn). */
  order: string[];
  /** Thứ Hai của tuần người đầu tiên trực ("YYYY-MM-DD"). */
  start: string;
  /** Đổi người trực của riêng một tuần: { "thứ Hai của tuần": tên }. */
  swaps?: Record<string, string>;
}

/** Loại cảnh báo chỉ gửi người trực (người khác vẫn thấy trong app). */
export const DUTY_KINDS: readonly string[] = ['late-dose', 'no-checkin', 'skipped-dose', 'unwell', 'bp-high'];

/** Cảnh báo này có đi theo phiên trực không. Mức khẩn cấp thì không bao giờ. */
export function isDutyPush(msg: PushMessage): boolean {
  const level = msg.level ?? levelOf(msg.data.kind as string);
  return level !== 'urgent' && DUTY_KINDS.includes(msg.data.kind as string);
}

/** Thứ Hai của tuần chứa ngày `day` ("YYYY-MM-DD"). */
export function mondayOf(day: string): string {
  const d = new Date(`${day}T12:00:00Z`);
  const back = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - back);
  return d.toISOString().slice(0, 10);
}

/** Cộng `n` tuần vào một ngày thứ Hai. */
export function addWeeks(monday: string, n: number): string {
  const d = new Date(`${monday}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n * 7);
  return d.toISOString().slice(0, 10);
}

function weeksBetween(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / (7 * 86_400_000));
}

/** Thứ Hai của tuần hiện tại, theo giờ nơi bố mẹ sống. */
export function thisMonday(now: Date, settings: Pick<AlertSettings, 'timeZone'>): string {
  return mondayOf(dateKey(toZone(now, settings.timeZone)));
}

/** Người trực của tuần bắt đầu bằng `monday`. Chưa chia phiên (dưới 2 người) thì không có ai. */
export function dutyForWeek(plan: DutyPlan | undefined, monday: string): string | undefined {
  if (!plan || plan.order.length < 2) return undefined;
  const swap = plan.swaps?.[monday];
  if (swap && plan.order.includes(swap)) return swap;
  const n = plan.order.length;
  const i = (((weeksBetween(plan.start, monday)) % n) + n) % n;
  return plan.order[i];
}

/** Người trực tuần này. */
export function onDutyName(data: Pick<AppData, 'settings'>, now: Date): string | undefined {
  return dutyForWeek(data.settings.duty, thisMonday(now, data.settings));
}

/** Lịch trực các tuần tới (kể cả tuần này). */
export function dutyWeeks(plan: DutyPlan | undefined, now: Date, settings: Pick<AlertSettings, 'timeZone'>, count = 4): { monday: string; name: string }[] {
  const first = thisMonday(now, settings);
  const out: { monday: string; name: string }[] = [];
  for (let k = 0; k < count; k++) {
    const monday = addWeeks(first, k);
    const name = dutyForWeek(plan, monday);
    if (name) out.push({ monday, name });
  }
  return out;
}

/** Người có thể trực: các con / cháu nhận cảnh báo (không gồm người chỉ gọi khi SOS). */
export function dutyCandidates(caregivers: Caregiver[]): string[] {
  return [...caregivers]
    .sort((a, b) => a.order - b.order)
    .filter((c) => !c.sosOnly)
    .map((c) => c.name.trim())
    .filter((n, i, all) => n && all.indexOf(n) === i);
}

/**
 * Đổi lượt: `name` trực tuần `monday` thay người đang trực, và người đó trực bù vào tuần gần nhất
 * tới lượt `name` (để không ai phải trực hai tuần liền). Chọn lại đúng người theo lịch thì bỏ phần đổi.
 */
export function withSwap(plan: DutyPlan, monday: string, name: string): DutyPlan {
  const swaps = { ...(plan.swaps ?? {}) };
  const was = dutyForWeek({ ...plan, swaps }, monday);
  if (!was || was === name) return plan;
  // Tuần sau đó tới lượt `name` thì đổi lại cho người kia.
  for (let k = 1; k <= plan.order.length * 2; k++) {
    const w = addWeeks(monday, k);
    if (dutyForWeek({ ...plan, swaps }, w) === name) {
      swaps[w] = was;
      break;
    }
  }
  swaps[monday] = name;
  // Phần đổi trùng với lịch gốc thì bỏ cho gọn.
  for (const [w, n] of Object.entries(swaps)) if (dutyForWeek({ order: plan.order, start: plan.start }, w) === n) delete swaps[w];
  // Chỉ giữ phần đổi của tuần này trở đi.
  for (const k of Object.keys(swaps)) if (k < addWeeks(monday, -1)) delete swaps[k];
  return Object.keys(swaps).length ? { ...plan, swaps } : { order: plan.order, start: plan.start };
}

/** Máy nào nhận cảnh báo: người trực (nếu máy người đó đã có mã nhận thông báo), không thì tất cả. */
export function pickTokens(devices: { pushToken?: string; name?: string }[], onDuty?: string): string[] {
  const all = devices.filter((d) => d.pushToken);
  const mine = onDuty ? all.filter((d) => d.name?.trim() === onDuty) : [];
  return (mine.length ? mine : all).map((d) => d.pushToken!);
}

/** "Thứ Hai 28/12": tuần bắt đầu ngày nào. */
export function weekLabel(monday: string): string {
  const [, m, d] = monday.split('-');
  return `${Number(d)}/${Number(m)}`;
}
