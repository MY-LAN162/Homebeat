// Phần thuần (không gọi máy chủ) của đồng bộ: tính cần ghi gì lên máy chủ, và gộp dữ liệu máy chủ vào máy.
// Tách riêng để kiểm thử được, và để Cloud Functions dùng chung cách đặt mã tài liệu.
import { HEALTH_KEYS } from './health';
import type { AlertSettings, AppData, Member } from './types';

/** Danh sách lưu trên máy chủ, mỗi danh sách là một collection con của families/{familyId}. */
export const COLLECTIONS = [
  'members',
  'caregivers',
  'medications',
  'appointments',
  'doseLogs',
  'checkins',
  'bpReadings',
  'sosEvents',
  'messages',
] as const;
export type CollectionName = (typeof COLLECTIONS)[number];

/**
 * Sự kiện từ máy bố mẹ (uống thuốc, điểm danh, huyết áp, SOS): gộp kiểu hợp nhất,
 * để sự kiện chưa kịp gửi (mất mạng) không bị mất khi máy nhận bản từ máy chủ.
 */
export const EVENT_COLLECTIONS: readonly CollectionName[] = ['doseLogs', 'checkins', 'bpReadings', 'sosEvents', 'messages'];

/** Cài đặt gia đình: danh sách người, thuốc, lịch khám... Bản trên máy chủ là bản đúng. */
export const CONFIG_COLLECTIONS: readonly CollectionName[] = ['members', 'caregivers', 'medications', 'appointments'];

/** Sự kiện cũ hơn số ngày này không tải về (giữ máy nhẹ). */
export const EVENT_DAYS = 30;
/** Sự kiện cũ hơn số ngày này được bỏ khỏi máy (máy chủ vẫn giữ), để máy không nặng dần. */
export const KEEP_DAYS = 120;

type Item<C extends CollectionName> = AppData[C][number];

/** Mã tài liệu trên máy chủ. Cố định theo nội dung để gửi lại nhiều lần không bị nhân đôi. */
export function docId<C extends CollectionName>(coll: C, item: Item<C>): string {
  switch (coll) {
    case 'doseLogs': {
      const l = item as AppData['doseLogs'][number];
      return safeId(`${l.memberId}_${l.date}_${l.time}_${l.medId}`);
    }
    case 'checkins':
    case 'bpReadings': {
      const e = item as { memberId: string; at: string };
      return safeId(`${e.memberId}_${e.at}`);
    }
    default:
      return safeId((item as { id: string }).id);
  }
}

/** Firestore không cho dấu "/" trong mã tài liệu. */
function safeId(s: string): string {
  return s.replace(/\//g, '-');
}

/** Trường chỉ thuộc về máy (không gửi lên danh sách người). */
const MEMBER_LOCAL_FIELDS: (keyof Member)[] = ['lastSeenAt', 'battery', 'notifOff'];

/** Bỏ trường `undefined` (Firestore không nhận) và trường chỉ có trên máy. */
export function toDoc<C extends CollectionName>(coll: C, item: Item<C>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(item as object)) {
    if (v === undefined) continue;
    if (coll === 'members' && (MEMBER_LOCAL_FIELDS as string[]).includes(k)) continue;
    // Hồ sơ sức khỏe (dữ liệu nhạy cảm) chỉ gửi lên khi chính bố/mẹ đã đồng ý trên máy của mình.
    if (coll === 'members' && !(item as Member).consentAt && (HEALTH_KEYS as string[]).includes(k)) continue;
    // Lời bác sĩ chỉ gửi lên máy chủ khi người dùng bấm chia sẻ.
    if (coll === 'appointments' && k === 'transcript' && !(item as { shareTranscript?: boolean }).shareTranscript) continue;
    out[k] = v;
  }
  return out;
}

export type SyncWrite =
  /** Tài liệu mới (máy chủ chưa có): ghi cả tài liệu. */
  | { op: 'set'; coll: CollectionName; id: string; data: Record<string, unknown> }
  /**
   * Tài liệu đã có: chỉ ghi những trường đổi (`data`) và gỡ trường bị bỏ (`removed`).
   * Hai máy sửa hai trường khác nhau không đè nhau; máy bố mẹ ghi số viên còn lại không đè giờ uống con vừa sửa;
   * tài liệu đã bị máy khác xóa thì không bị tạo lại.
   */
  | { op: 'update'; coll: CollectionName; id: string; data: Record<string, unknown>; removed: string[] }
  | { op: 'delete'; coll: CollectionName; id: string }
  /** Cài đặt gia đình: chỉ các mục đổi, và các mục bị bỏ (vd tắt nhắc đo huyết áp). */
  | { op: 'settings'; data: Partial<AlertSettings>; removed: string[] };

/** Trường nào đổi, trường nào bị bỏ (so theo nội dung). */
export function fieldDiff(prev: Record<string, unknown>, next: Record<string, unknown>): { data: Record<string, unknown>; removed: string[] } {
  const data: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(next)) {
    if (v === undefined) continue;
    if (JSON.stringify(prev[k]) !== JSON.stringify(v)) data[k] = v;
  }
  const removed = Object.keys(prev).filter((k) => prev[k] !== undefined && next[k] === undefined);
  return { data, removed };
}

/** Phần dữ liệu có trên máy chủ (không gồm vai trò, người đang dùng máy, mã kết nối...). */
export type SharedData = Pick<AppData, CollectionName | 'settings'>;

/**
 * Những gì cần ghi lên máy chủ để `before` (bản máy chủ đã có) thành `after` (bản trên máy).
 * Chỉ ghi tài liệu có thay đổi.
 * `canDelete`: chỉ xóa trên máy chủ những gì người dùng THẬT SỰ bấm xóa. Dữ liệu chỉ "thiếu" trên máy
 * (vd app tắt giữa chừng lúc đang lưu) thì không xóa, tránh mất dữ liệu của cả gia đình.
 */
export function diffData(
  before: SharedData,
  after: SharedData,
  canDelete: (coll: CollectionName, id: string) => boolean = () => true,
): SyncWrite[] {
  const out: SyncWrite[] = [];
  for (const coll of COLLECTIONS) {
    const prev = new Map<string, Record<string, unknown>>();
    // `?? []`: bản lưu từ phiên bản cũ có thể chưa có danh sách mới (vd messages).
    for (const item of (before[coll] ?? []) as Item<typeof coll>[]) {
      prev.set(docId(coll, item), toDoc(coll, item));
    }
    const seen = new Set<string>();
    for (const item of (after[coll] ?? []) as Item<typeof coll>[]) {
      const id = docId(coll, item);
      seen.add(id);
      const data = toDoc(coll, item);
      const old = prev.get(id);
      if (!old) out.push({ op: 'set', coll, id, data });
      else {
        const d = fieldDiff(old, data);
        if (Object.keys(d.data).length || d.removed.length) out.push({ op: 'update', coll, id, ...d });
      }
    }
    for (const id of prev.keys()) if (!seen.has(id) && canDelete(coll, id)) out.push({ op: 'delete', coll, id });
  }
  const s = fieldDiff((before.settings ?? {}) as unknown as Record<string, unknown>, (after.settings ?? {}) as unknown as Record<string, unknown>);
  if (Object.keys(s.data).length || s.removed.length) out.push({ op: 'settings', data: s.data as Partial<AlertSettings>, removed: s.removed });
  return out;
}

/** Dữ liệu máy chủ gửi về. Chỉ có những phần đã tải xong (chưa tải thì không có khóa). */
export interface RemoteSnapshot {
  members?: AppData['members'];
  caregivers?: AppData['caregivers'];
  medications?: AppData['medications'];
  appointments?: AppData['appointments'];
  doseLogs?: AppData['doseLogs'];
  checkins?: AppData['checkins'];
  bpReadings?: AppData['bpReadings'];
  sosEvents?: AppData['sosEvents'];
  messages?: AppData['messages'];
  settings?: AlertSettings;
  /** Tín hiệu "còn sống" của từng máy bố mẹ, theo memberId. */
  heartbeats?: Record<string, { at: string; battery?: number; notifOff?: boolean }>;
}

/**
 * Gộp dữ liệu máy chủ vào dữ liệu trên máy.
 * - Cài đặt gia đình: lấy bản máy chủ.
 * - Sự kiện: hợp nhất theo mã, bản máy chủ thắng khi trùng mã.
 * - Tín hiệu còn sống: gắn vào từng người (lastSeenAt, battery).
 */
export function mergeRemote<T extends SharedData>(local: T, remote: RemoteSnapshot): T {
  const next = { ...local } as T;
  for (const coll of CONFIG_COLLECTIONS) {
    const r = remote[coll];
    if (r) (next as SharedData)[coll] = r as never;
  }
  // Hồ sơ sức khỏe chưa gửi lên (bố mẹ chưa đồng ý) chỉ có trên máy này: giữ lại khi bản máy chủ không có.
  if (remote.members) {
    const mine = new Map(local.members.map((m) => [m.id, m] as const));
    next.members = remote.members.map((m) => {
      const old = mine.get(m.id);
      // Máy này đã từng gửi hồ sơ (đã có consentAt trên máy): bản máy chủ là đúng (kể cả khi ai đó đã xóa bớt).
      // Chưa từng gửi (chưa đồng ý, hoặc vừa được đồng ý): giữ hồ sơ trên máy để gửi lên.
      if (!old || old.consentAt) return m;
      const keep: Partial<Member> = {};
      for (const k of HEALTH_KEYS) if (old[k] !== undefined && m[k] === undefined) (keep as Record<string, unknown>)[k] = old[k];
      return { ...m, ...keep };
    });
  }
  // Lời bác sĩ chưa chia sẻ chỉ có trên máy này: giữ lại khi bản máy chủ không có.
  if (remote.appointments) {
    const mine = new Map(local.appointments.map((a) => [a.id, a.transcript] as const));
    next.appointments = remote.appointments.map((a) =>
      a.transcript === undefined && mine.get(a.id) ? { ...a, transcript: mine.get(a.id) } : a,
    );
  }
  for (const coll of EVENT_COLLECTIONS) {
    const r = remote[coll] as Item<typeof coll>[] | undefined;
    if (!r) continue;
    const byId = new Map<string, Item<typeof coll>>();
    for (const item of (local[coll] ?? []) as Item<typeof coll>[]) byId.set(docId(coll, item), item);
    for (const item of r) byId.set(docId(coll, item), item);
    const cutoff = new Date(Date.now() - KEEP_DAYS * 86400_000).toISOString();
    const merged = [...byId.values()]
      .filter((e) => !eventTime(e) || eventTime(e) >= cutoff)
      .sort((a, b) => eventTime(a).localeCompare(eventTime(b)));
    (next as SharedData)[coll] = merged as never;
  }
  if (remote.settings) {
    next.settings = { ...local.settings, ...remote.settings };
    // Cài đặt không bắt buộc mà máy chủ không còn (vd con tắt nhắc đo huyết áp) thì bỏ trên máy này luôn.
    for (const k of ['bpRemind', 'timeZone', 'autoSpeak', 'duty'] as const) if (!(k in remote.settings)) delete next.settings[k];
  }
  // Danh sách người lấy từ máy chủ không có lastSeenAt/battery: giữ lại giá trị cũ rồi ghi đè bằng nhịp mới.
  next.members = mergeHeartbeats(next.members, remote.heartbeats ?? {}, local.members);
  return next;
}

/** Gắn nhịp "còn sống" mới nhất (thời điểm, pin) vào từng người; không có nhịp mới thì giữ giá trị cũ. */
export function mergeHeartbeats(
  members: Member[],
  heartbeats: Record<string, { at: string; battery?: number; notifOff?: boolean }>,
  previous: Member[] = members,
): Member[] {
  const oldSeen = new Map(previous.map((m) => [m.id, m] as const));
  return members.map((m) => {
    const hb = heartbeats[m.id];
    const old = oldSeen.get(m.id);
    const lastSeenAt = hb?.at ?? m.lastSeenAt ?? old?.lastSeenAt;
    const battery = hb ? hb.battery : (m.battery ?? old?.battery);
    const out: Member = { ...m };
    if (lastSeenAt !== undefined) out.lastSeenAt = lastSeenAt;
    if (battery !== undefined) out.battery = battery;
    const notifOff = hb ? hb.notifOff : (m.notifOff ?? old?.notifOff);
    if (notifOff !== undefined) out.notifOff = notifOff;
    return out;
  });
}

function eventTime(e: unknown): string {
  return (e as { at?: string }).at ?? '';
}

/** Lấy phần dùng chung từ AppData. */
export function shared(d: AppData): SharedData {
  return {
    members: d.members,
    caregivers: d.caregivers,
    medications: d.medications,
    appointments: d.appointments,
    doseLogs: d.doseLogs,
    checkins: d.checkins,
    bpReadings: d.bpReadings,
    sosEvents: d.sosEvents,
    messages: d.messages ?? [],
    settings: d.settings,
  };
}

/** Phần chưa có trên máy chủ: dùng làm mốc khi chưa đồng bộ lần nào. */
export function emptyShared(settings: AlertSettings): SharedData {
  return {
    members: [],
    caregivers: [],
    medications: [],
    appointments: [],
    doseLogs: [],
    checkins: [],
    bpReadings: [],
    sosEvents: [],
    messages: [],
    settings,
  };
}
