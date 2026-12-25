import { weeklySummary } from '../background';
import { quickReplies, parentReplyPush } from '../pushRules';
import { childVisitReminders } from '../reminders';
import { shoppingList } from '../schedule';
import { emptyData, type AppData } from '../types';

const now = new Date(2026, 11, 20, 21, 0); // Chủ nhật 20/12/2026, 21:00
const bo = { id: 'bo', name: 'Hùng', call: 'Bố' as const, self: 'Con' as const };

describe('chức năng tháng 12', () => {
  it('bố mẹ trả lời con: câu có sẵn đúng xưng hô, thông báo cho con', () => {
    expect(quickReplies(bo)).toEqual(['Cảm ơn con ❤', 'Bố khỏe, con yên tâm', 'Gọi cho bố nhé', 'Bố cần mua đồ']);
    expect(parentReplyPush(bo, 'Cảm ơn con ❤')).toMatchObject({ title: 'Bố Hùng nhắn các con', data: { kind: 'parent-reply' } });
  });
  it('danh sách thuốc cần mua: chỉ thuốc sắp hết, ghi số viên cho 30 ngày', () => {
    const t = shoppingList(
      [
        { id: 'a', memberId: 'bo', name: 'Amlodipine 5mg', pillsPerDose: 1, times: ['07:00'], stockPills: 4 },
        { id: 'b', memberId: 'bo', name: 'Metformin 500mg', pillsPerDose: 1, times: ['07:00', '19:00'], stockPills: 100 },
      ],
      [bo],
    );
    expect(t).toContain('Amlodipine 5mg (Bố Hùng): còn 4 ngày, mua khoảng 26 viên');
    expect(t).not.toContain('Metformin');
    expect(shoppingList([], [bo])).toBeUndefined();
  });
  it('máy con nhắc lịch khám của bố: tối hôm trước và 2 tiếng trước', () => {
    const d: AppData = { ...emptyData(), members: [bo], appointments: [{ id: 'k', memberId: 'bo', title: 'Tái khám tim mạch', at: new Date(2026, 11, 22, 8, 0).toISOString(), place: 'BV Chợ Rẫy', companion: 'Hà', questions: ['a', 'b'] }] };
    const r = childVisitReminders(d, now);
    expect(r.map((x) => x.title)).toEqual(['Mai Bố Hùng đi khám lúc 8:00', '2 tiếng nữa Bố Hùng đi khám (8:00)']);
    expect(r[0].body).toContain('Hà đưa đi');
    expect(r[0].body).toContain('2 câu hỏi');
  });
  it('tóm tắt tuần', () => {
    const d: AppData = {
      ...emptyData(),
      members: [bo],
      checkins: [1, 2, 3].map((i) => ({ memberId: 'bo', at: new Date(2026, 11, 20 - i, 7).toISOString(), mood: 'good' as const, symptoms: [] })),
      bpReadings: [{ memberId: 'bo', at: new Date(2026, 11, 19, 8).toISOString(), sys: 130, dia: 80, pulse: 70 }, { memberId: 'bo', at: new Date(2026, 11, 18, 8).toISOString(), sys: 140, dia: 90, pulse: 70 }],
    };
    const w = weeklySummary(d, now)!;
    expect(w.body).toBe('Bố Hùng: báo ổn 3/7 ngày, huyết áp trung bình 135/85 (2 lần đo)');
  });
});
