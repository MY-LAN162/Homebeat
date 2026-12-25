// Khi nào máy bố mẹ tự gửi thông báo đẩy cho các con, và nội dung gửi. Không cần máy chủ riêng.
import { displayName } from './address';
import { isBpHigh } from './alerts';
import type { NotifyLevel } from './levels';
import type { AlertSettings, Member, Mood } from './types';

export interface PushMessage {
  title: string;
  body: string;
  data: Record<string, unknown>;
  /** Mức thông báo. Trống thì tính theo data.kind (xem levels.ts). */
  level?: NotifyLevel;
}

// Nội dung thông báo hiện trên màn hình khóa và đi qua dịch vụ của Expo / Google / Apple:
// chỉ ghi việc cần làm, KHÔNG ghi số huyết áp, triệu chứng, tên thuốc, vị trí. Chi tiết xem trong app.

export function sosPush(m: Member, at: Date, _loc?: { lat: number; lng: number }): PushMessage {
  const t = at.toTimeString().slice(0, 5);
  return {
    title: `🆘 ${displayName(m)} bấm SOS`,
    body: `Lúc ${t}. Gọi ngay cho ${m.call.toLowerCase()}. Mở app để xem vị trí.`,
    data: { kind: 'sos', memberId: m.id },
    level: 'urgent',
  };
}

/** Máy bố mẹ: con đã thấy SOS. */
export function sosAckPush(m: Member, by: string): PushMessage {
  return {
    title: `${m.self} ${by} đã thấy SOS của ${m.call.toLowerCase()}`,
    body: `${m.self} đang lo cho ${m.call.toLowerCase()}. ${m.call} để điện thoại bên cạnh nhé.`,
    data: { kind: 'sos-ack', memberId: m.id },
    level: 'warn',
  };
}

/** Máy bố mẹ: lời nhắn của con. */
export function messagePush(m: Member, from: string, text: string): PushMessage {
  return {
    title: `${m.self} ${from} nhắn ${m.call.toLowerCase()}`,
    body: `“${text}”`,
    data: { kind: 'message', memberId: m.id },
    level: 'warn',
  };
}

/** Máy con: bố mẹ trả lời bằng một câu có sẵn. */
export function parentReplyPush(m: Member, text: string): PushMessage {
  return {
    title: `${displayName(m)} nhắn các ${m.self.toLowerCase()}`,
    body: `“${text}”`,
    data: { kind: 'parent-reply', memberId: m.id },
    level: 'warn',
  };
}

/** Câu bố mẹ bấm để trả lời các con (to, ít chữ). */
export function quickReplies(m: Pick<Member, 'call' | 'self'>): string[] {
  const c = m.call.toLowerCase();
  const k = m.self.toLowerCase();
  return [`Cảm ơn ${k} ❤`, `${m.call} khỏe, ${k} yên tâm`, `Gọi cho ${c} nhé`, `${m.call} cần mua đồ`];
}

/** Bố mẹ bấm "Hết thuốc / không uống được": báo con ngay. */
export function skipPush(m: Member, time: string, reason: 'out' | 'unable', medNames: string[]): PushMessage {
  return {
    title: `${displayName(m)} chưa uống được thuốc ${time}`,
    body: reason === 'out' ? `${m.call} báo hết thuốc (${medNames.length} loại). Mở app để xem, cần mua thêm.` : `${m.call} báo không uống được. Nên gọi hỏi thăm.`,
    data: { kind: 'skipped-dose', memberId: m.id },
    level: 'warn',
  };
}

/** Triệu chứng có thể nguy hiểm: báo gấp cho con dù bố mẹ chọn mức nào. */
export const URGENT_SYMPTOMS = ['Đau ngực', 'Khó thở'];

/** Chỉ báo khi "không khỏe" (mức cần chú ý); "hơi mệt" chỉ hiện trong app. Đau ngực / khó thở: báo gấp. */
export function checkinPush(m: Member, mood: Mood, symptoms: string[]): PushMessage | undefined {
  if (symptoms.some((s) => URGENT_SYMPTOMS.includes(s))) {
    return {
      title: `🆘 ${displayName(m)} báo đau ngực hoặc khó thở`,
      body: `Gọi ngay cho ${m.call.toLowerCase()}. Nếu không liên lạc được, gọi người ở gần hoặc 115.`,
      data: { kind: 'unwell', memberId: m.id },
      level: 'urgent',
    };
  }
  if (mood !== 'unwell') return undefined;
  return {
    title: `${displayName(m)} báo "không khỏe"`,
    body: symptoms.length ? `${m.call} có báo triệu chứng, mở app để xem. Nên gọi hỏi thăm.` : 'Nên gọi hỏi thăm.',
    data: { kind: 'unwell', memberId: m.id },
  };
}

export function bpPush(m: Member, sys: number, dia: number, s: Pick<AlertSettings, 'bpSys' | 'bpDia'>): PushMessage | undefined {
  if (!isBpHigh(sys, dia, s)) return undefined;
  return {
    title: `Huyết áp ${displayName(m)} cao`,
    body: `Từ mức cảnh báo trở lên. Mở app xem số đo và gọi hỏi thăm ${m.call.toLowerCase()}.`,
    data: { kind: 'bp-high', memberId: m.id },
  };
}
