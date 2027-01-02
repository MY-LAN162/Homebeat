import { FAQ, faqFor, feedbackValid, FEEDBACK_MAX, zaloLink } from '../support';

test('góp ý: cần vài chữ, không quá dài', () => {
  expect(feedbackValid('  ')).toBe(false);
  expect(feedbackValid('ok')).toBe(false);
  expect(feedbackValid('Chữ hơi nhỏ')).toBe(true);
  expect(feedbackValid('a'.repeat(FEEDBACK_MAX + 1))).toBe(false);
});

test('link Zalo từ số điện thoại', () => {
  expect(zaloLink('090 123 4567')).toBe('https://zalo.me/0901234567');
  expect(zaloLink('123')).toBeUndefined();
});

test('câu hỏi thường gặp chia theo máy con / máy bố mẹ', () => {
  const p = faqFor('parent');
  const c = faqFor('child');
  expect(p.some((f) => f.who === 'child')).toBe(false);
  expect(c.some((f) => f.who === 'parent')).toBe(false);
  expect(p.length + c.length).toBeGreaterThan(FAQ.length);
  expect(new Set(FAQ.map((f) => f.q)).size).toBe(FAQ.length);
});
