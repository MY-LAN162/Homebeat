// Đổi chữ hiển thị thành câu đọc to tự nhiên bằng giọng tiếng Việt của máy:
// "07:30" → "7 giờ 30 sáng", "30/9" → "ngày 30 tháng 9", "140/90" → "140 trên 90", "5mg" → "5 mi-li-gam",
// "BV" → "bệnh viện"... Bỏ biểu tượng cảm xúc và dấu "·" (máy đọc lạc giọng).

function partOfDay(h: number): string {
  if (h < 11) return 'sáng';
  if (h < 13) return 'trưa';
  if (h < 18) return 'chiều';
  return 'tối';
}

/** "07:30" → "7 giờ 30 sáng"; "12:00" → "12 giờ trưa"; "19:15" → "7 giờ 15 tối". */
export function spokenTime(hhmm: string): string {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm.trim());
  if (!m) return hhmm;
  const h = Number(m[1]);
  const min = Number(m[2]);
  const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  const mins = min === 0 ? '' : min === 30 ? ' rưỡi' : ` ${min}`;
  return `${h12} giờ${mins} ${partOfDay(h)}`;
}

const WORDS: [RegExp, string][] = [
  [/\bBVĐK\b/g, 'bệnh viện đa khoa'],
  [/\bBV\b/g, 'bệnh viện'],
  [/\bBS\b/g, 'bác sĩ'],
  [/\bBHYT\b/g, 'bảo hiểm y tế'],
  [/\bSOS\b/g, 'khẩn cấp'],
  [/\bmmHg\b/g, ''],
  [/\bSL\b/g, 'số lượng'],
];

/** Câu để đọc to. Chỉ đổi những kiểu chữ máy đọc sai; phần còn lại giữ nguyên. */
export function toSpeech(text: string): string {
  let s = text;
  // Biểu tượng cảm xúc, ký tự trang trí.
  s = s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '');
  s = s.replace(/\s*[·•|]\s*/g, ', ');
  s = s.replace(/[“”"]/g, '');
  // Nửa viên ("1/2 viên") trước, kẻo bị đọc thành "ngày 1 tháng 2".
  s = s.replace(/\b1\/2(?=\s*viên)/g, 'nửa');
  // Huyết áp (140/90), rồi ngày (30/9).
  s = s.replace(/\b(\d{2,3})\/(\d{2,3})\b/g, (all, a: string, b: string) => (Number(a) > 31 ? `${a} trên ${b}` : all));
  s = s.replace(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?\b/g, (_all, d: string, m: string, y?: string) =>
    Number(m) >= 1 && Number(m) <= 12 && Number(d) >= 1 && Number(d) <= 31 ? `ngày ${Number(d)} tháng ${Number(m)}${y ? ` năm ${y}` : ''}` : _all,
  );
  s = s.replace(/\b(\d{1,2}):(\d{2})\b/g, (t) => spokenTime(t));
  s = s.replace(/(\d)\s*mg\b/gi, '$1 mi-li-gam');
  s = s.replace(/(\d)\s*mcg\b/gi, '$1 mi-crô-gam');
  s = s.replace(/(\d)\s*ml\b/gi, '$1 mi-li-lít');
  s = s.replace(/(\d)\s*%/g, '$1 phần trăm');
  for (const [re, w] of WORDS) s = s.replace(re, w);
  return s.replace(/\s{2,}/g, ' ').replace(/\s+([,.])/g, '$1').trim();
}
