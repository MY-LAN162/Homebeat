// Hỗ trợ khách hàng: số gọi / Zalo hỗ trợ, góp ý, câu hỏi thường gặp.
// SUPPORT_PHONE / SUPPORT_ZALO để trống thì app ẩn nút gọi / Zalo (chờ Lan cho số).

/** Số điện thoại tổng đài hỗ trợ, vd '0901234567'. Trống = chưa có. */
export const SUPPORT_PHONE = '';
/** Số điện thoại đăng ký Zalo hỗ trợ (mở zalo.me/<số>). Trống = chưa có. */
export const SUPPORT_ZALO = '';

export const FEEDBACK_MAX = 1000;

export interface Feedback {
  text: string;
  role: 'child' | 'parent';
  at: string;
  app?: string;
  os?: string;
}

/** Góp ý hợp lệ: có chữ, không quá dài. */
export function feedbackValid(text: string): boolean {
  const t = text.trim();
  return t.length >= 3 && t.length <= FEEDBACK_MAX;
}

export function zaloLink(phone: string): string | undefined {
  const p = phone.replace(/\D/g, '');
  return p.length >= 9 ? `https://zalo.me/${p}` : undefined;
}

export interface Faq {
  q: string;
  a: string;
  /** Ai cần đọc: cả hai, chỉ con, chỉ bố mẹ. */
  who: 'all' | 'child' | 'parent';
}

export const FAQ: Faq[] = [
  { who: 'all', q: 'Không có mạng thì có nhắc thuốc không?', a: 'Có. Chuông nhắc thuốc nằm sẵn trên máy bố mẹ, không cần mạng. Cần mạng để gửi tình hình và cảnh báo cho các con.' },
  { who: 'all', q: 'Bấm SOS thì chuyện gì xảy ra?', a: 'Giữ nút 3 giây, có thời gian hủy nếu bấm nhầm. Sau đó máy gọi người đầu tiên trong danh sách, soạn tin nhắn kèm vị trí và báo lên máy các con. Màn hình luôn có nút gọi 115.' },
  { who: 'parent', q: 'Chữ nhỏ quá, khó đọc?', a: 'Ở trang chủ bấm “Đổi cỡ chữ”, có 4 cỡ. Các màn hình chính có nút “Đọc to” để máy đọc cho nghe.' },
  { who: 'parent', q: 'Có người gọi điện xưng là con, nhờ đọc mã số?', a: 'Đừng đọc mã số cho ai qua điện thoại. Máy của bố mẹ không tạo mã và không duyệt máy mới. Nếu lo, hãy gọi lại cho con theo số đã lưu sẵn.' },
  { who: 'all', q: 'Quên bấm “Đã uống” thì sao?', a: 'Máy nhắc lại 2 lần. Vẫn chưa bấm thì các con nhận tin báo để gọi hỏi thăm. Bấm muộn vẫn được ghi lại.' },
  { who: 'child', q: 'Máy bố mẹ không gửi tin lên?', a: 'Kiểm tra máy bố mẹ còn mạng, còn pin, chưa tắt thông báo của An Tâm và đã mở app ít nhất một lần sau khi khởi động lại máy. Máy bố mẹ mất tín hiệu lâu thì An Tâm báo cho các con.' },
  { who: 'child', q: 'Đổi điện thoại có mất dữ liệu không?', a: 'Không, nếu đã liên kết email trong Cài đặt. Máy mới chọn “Lấy lại gia đình đã có” rồi đăng nhập email đó. Chưa liên kết thì nhờ người nhà tạo mã cho máy mới.' },
  { who: 'child', q: 'Thêm anh chị em vào gia đình thế nào?', a: 'Vào Gia đình › “Mời anh chị em cùng theo dõi bố mẹ”, tạo mã rồi gửi qua Zalo. Máy của họ cài An Tâm, chọn “Người nhà mời tôi cùng theo dõi”, nhập mã, rồi bạn bấm Đồng ý.' },
  { who: 'all', q: 'Ai xem được thông tin sức khỏe?', a: 'Chỉ các máy trong gia đình đã được bấm Đồng ý. Dữ liệu trên điện thoại được mã hóa. Gia đình tự xóa được toàn bộ dữ liệu bất cứ lúc nào.' },
  { who: 'all', q: 'An Tâm có thay bác sĩ không?', a: 'Không. An Tâm giúp nhắc, ghi lại và báo tin cho người nhà. Mọi thay đổi thuốc vẫn theo chỉ định của bác sĩ, dược sĩ.' },
];

export function faqFor(role: 'child' | 'parent'): Faq[] {
  return FAQ.filter((f) => f.who === 'all' || f.who === role);
}
