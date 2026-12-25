import { spokenTime, toSpeech } from '../spoken';

describe('đọc to tự nhiên', () => {
  it('giờ', () => {
    expect(spokenTime('07:30')).toBe('7 giờ rưỡi sáng');
    expect(spokenTime('07:00')).toBe('7 giờ sáng');
    expect(spokenTime('12:00')).toBe('12 giờ trưa');
    expect(spokenTime('19:15')).toBe('7 giờ 15 tối');
    expect(spokenTime('14:05')).toBe('2 giờ 5 chiều');
  });
  it('câu có giờ, thuốc, huyết áp, ngày, chữ viết tắt', () => {
    expect(toSpeech('Lần uống thuốc tới lúc 07:30, Amlodipine 5mg, 1/2 viên.')).toBe('Lần uống thuốc tới lúc 7 giờ rưỡi sáng, Amlodipine 5 mi-li-gam, nửa viên.');
    expect(toSpeech('Huyết áp 140/90 mmHg')).toBe('Huyết áp 140 trên 90');
    expect(toSpeech('30/9 bố đi BV Chợ Rẫy')).toBe('ngày 30 tháng 9 bố đi bệnh viện Chợ Rẫy');
    expect(toSpeech('🩺 Ghi huyết áp · sáng nay')).toBe('Ghi huyết áp, sáng nay');
    expect(toSpeech('Bấm “Bố đã uống”')).toBe('Bấm Bố đã uống');
  });
});
