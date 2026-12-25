import { lunarText, toLunar, yearName } from '../lunar';

const d = (y: number, m: number, day: number) => new Date(y, m - 1, day, 12);

describe('âm lịch', () => {
  it('Tết Nguyên đán các năm', () => {
    expect(toLunar(d(2024, 2, 10))).toEqual({ day: 1, month: 1, year: 2024, leap: false });
    expect(toLunar(d(2025, 1, 29))).toEqual({ day: 1, month: 1, year: 2025, leap: false });
    expect(toLunar(d(2026, 2, 17))).toEqual({ day: 1, month: 1, year: 2026, leap: false });
    expect(toLunar(d(2027, 2, 6))).toEqual({ day: 1, month: 1, year: 2027, leap: false });
  });
  it('ngày cuối năm âm thuộc năm cũ', () => {
    expect(toLunar(d(2026, 2, 16))).toMatchObject({ month: 12, year: 2025 });
  });
  it('tháng nhuận 2025 (tháng 6 nhuận)', () => {
    // 25/7/2025 là mùng 1 tháng 6 nhuận năm Ất Tỵ.
    expect(toLunar(d(2025, 7, 25))).toEqual({ day: 1, month: 6, year: 2025, leap: true });
  });
  it('tên năm và câu hiển thị', () => {
    expect(yearName(2026)).toBe('Bính Ngọ');
    expect(yearName(2025)).toBe('Ất Tỵ');
    expect(lunarText(d(2026, 2, 17))).toBe('Mùng 1 tháng Giêng âm lịch');
    expect(lunarText(d(2026, 3, 3))).toBe('Rằm tháng Giêng âm lịch');
  });
});
