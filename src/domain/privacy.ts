// Chính sách quyền riêng tư (bản nháp, cần luật sư xem lại trước khi phát hành).
// Dùng chung cho màn hình trong app và file PRIVACY.md (scripts/privacy-md.mjs).

/** Đổi nội dung chính sách thì tăng số này: người dùng sẽ được hỏi đồng ý lại. */
export const PRIVACY_VERSION = 5;
export const PRIVACY_UPDATED = '27/12/2026';
/** Đơn vị cung cấp và email liên hệ: ĐIỀN TRƯỚC KHI PHÁT HÀNH (chưa có thông tin chính thức). */
export const OPERATOR = '[Tên công ty, mã số doanh nghiệp, địa chỉ]';
export const CONTACT = '[email liên hệ bảo vệ dữ liệu]';

/** Tóm tắt ngắn trên màn hình xin đồng ý. */
export const PRIVACY_SUMMARY: string[] = [
  'An Tâm lưu thông tin sức khỏe của bố mẹ (thuốc, giờ uống, huyết áp, điểm danh, triệu chứng; bệnh nền, dị ứng, nhóm máu, thẻ BHYT nếu bạn điền) và vị trí khi bấm SOS.',
  'Chỉ các máy trong gia đình mà bạn bấm "Đồng ý" mới xem được. Nhóm làm app không bán, không quảng cáo bằng dữ liệu này.',
  'Dữ liệu lưu trên điện thoại và trên máy chủ Google Firebase (khu vực Singapore) để các máy đồng bộ với nhau.',
  'Bố mẹ tự bấm "Đồng ý" trên máy của mình trước khi máy gửi thông tin cho các con. Không có quảng cáo, không theo dõi hành vi, không bán dữ liệu.',
  'Bạn có thể xóa toàn bộ dữ liệu gia đình bất cứ lúc nào trong Cài đặt.',
];

export interface PrivacySection {
  title: string;
  items: string[];
}

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    title: '1. Chúng tôi thu thập gì',
    items: [
      'Tên, cách xưng hô, số điện thoại của bố mẹ và người nhận cảnh báo (do con nhập).',
      'Thuốc, giờ uống, việc đã uống / bỏ qua, số viên còn lại.',
      'Điểm danh mỗi ngày, mức khỏe và triệu chứng bố mẹ tự báo; số đo huyết áp, nhịp tim.',
      'Hồ sơ sức khỏe nếu bạn điền: năm sinh, bệnh nền, dị ứng, nhóm máu, số thẻ bảo hiểm y tế, nơi khám quen, địa chỉ nhà. Hồ sơ chỉ lưu trên máy của con cho tới khi chính bố/mẹ bấm "Đồng ý" trên máy của mình.',
      'Ảnh viên thuốc do con chụp (thu nhỏ, lưu cùng thông tin thuốc để máy bố mẹ hiện khi đến giờ uống).',
      'Ảnh đơn thuốc: máy đọc chữ ngay trên điện thoại (Google ML Kit / Apple Vision), ảnh không được gửi lên máy chủ và không được lưu lại; chỉ lưu tên thuốc, giờ uống sau khi bạn kiểm tra.',
      'Số đo từ máy đo huyết áp / đồng hồ, chỉ khi bố mẹ tự bấm "Nối máy đo" trên máy của mình: An Tâm đọc huyết áp và nhịp tim trong Health Connect (Android) của 7 ngày gần nhất, kèm tên máy đo. Không đọc dữ liệu sức khỏe nào khác, không ghi gì vào Health Connect. Gỡ quyền bất cứ lúc nào trong Health Connect.',
      'Góp ý bạn tự gửi trong mục Hỗ trợ: nội dung bạn viết, vai trò máy (con / bố mẹ), phiên bản app, loại hệ điều hành. Nhóm An Tâm đọc để sửa lỗi và làm app tốt hơn. Góp ý không kèm số đo, thuốc hay tên người trong gia đình (trừ khi bạn tự viết vào), bị xóa khi gia đình xóa dữ liệu.',
      'Vị trí của bố mẹ, chỉ khi bố mẹ bấm SOS.',
      'Lời nhắn con gửi bố mẹ (bằng chữ hoặc giọng nói tối đa 30 giây), câu trả lời bố mẹ bấm gửi lại, lúc bố mẹ bấm "Đã xem", và tên người con bấm "Đã thấy" khi bố mẹ bấm SOS. Lời nhắn chỉ người trong gia đình nghe / xem được.',
      'Lịch khám, câu hỏi cho bác sĩ. Lời bác sĩ đã ghi chỉ giữ trên máy ghi, trừ khi bạn bấm chia sẻ với cả nhà.',
      'Mức pin và thời điểm máy bố mẹ còn hoạt động (để báo khi máy mất tín hiệu).',
      'Mã nhận thông báo của máy (để gửi cảnh báo), loại máy (Android / iPhone).',
      'Email, nếu bạn tự liên kết để khôi phục khi đổi máy.',
      'Số lần dùng từng tính năng: chỉ lưu trên máy, chỉ gửi đi khi bạn tự bấm "Gửi".',
    ],
  },
  {
    title: '2. Dùng để làm gì',
    items: [
      'Nhắc bố mẹ uống thuốc; báo cho con khi bố mẹ trễ thuốc, chưa điểm danh, huyết áp cao, báo không khỏe, bấm SOS hoặc máy mất tín hiệu.',
      'Hiển thị tình hình cho các máy trong gia đình; lập bảng tóm tắt để đưa bác sĩ xem khi bạn yêu cầu.',
      'Hồ sơ sức khỏe hiện trên màn hình SOS của máy bố mẹ để người cấp cứu đọc, và dùng để nhắc khi thuốc mới có thể trùng với dị ứng đã ghi. Dị ứng được kèm trong tin nhắn SOS.',
      'Không dùng để quảng cáo, không bán, không đưa cho bên khác vì mục đích thương mại.',
    ],
  },
  {
    title: '3. Lưu ở đâu, ai xem được',
    items: [
      'Trên điện thoại của từng người trong gia đình.',
      'Trên máy chủ Google Firebase (Firestore, khu vực Singapore), dữ liệu được mã hóa khi truyền và khi lưu theo tiêu chuẩn của Google.',
      'Vì máy chủ đặt ở Singapore, dữ liệu được chuyển ra ngoài Việt Nam. Chúng tôi lập hồ sơ đánh giá chuyển dữ liệu ra nước ngoài theo quy định và chỉ chuyển phần cần để các máy trong gia đình đồng bộ.',
      'Chỉ các máy đã được người trong gia đình bấm "Đồng ý" mới đọc được. Luật bảo mật trên máy chủ chặn mọi người khác.',
    ],
  },
  {
    title: '4. Bên thứ ba liên quan',
    items: [
      'Google Firebase: lưu trữ và đồng bộ dữ liệu.',
      'Expo (và Apple / Google): chuyển thông báo đẩy tới máy con; nội dung thông báo (vd "Bố chưa uống thuốc 12:00") đi qua các dịch vụ này.',
      'Ghi lời bác sĩ thành chữ: dùng dịch vụ nhận giọng nói có sẵn của máy (Google trên Android, Apple trên iPhone; trên trình duyệt Chrome là Google). Âm thanh có thể được gửi tới máy chủ của họ để chuyển thành chữ; An Tâm không lưu âm thanh.',
      'Health Connect (Google, trên Android): nơi app máy đo ghi số đo. An Tâm chỉ đọc huyết áp và nhịp tim khi bố mẹ cho phép; số đo đọc được dùng như số bố mẹ tự nhập (gửi các con, báo khi cao, đưa vào bảng 30 ngày), không dùng cho quảng cáo, không bán, không chuyển cho ai ngoài gia đình.',
      'Link vị trí SOS mở bằng Google Maps.',
    ],
  },
  {
    title: '5. Lưu bao lâu',
    items: [
      'Cho đến khi bạn xóa. App chỉ tải về máy dữ liệu 30 ngày gần nhất để máy nhẹ.',
      'Khi máy quản lý gia đình bấm "Xóa toàn bộ dữ liệu gia đình", dữ liệu trên máy chủ bị xóa và không khôi phục được.',
    ],
  },
  {
    title: '6. Quyền của bạn',
    items: [
      'Xem và sửa dữ liệu ngay trong app.',
      'Gỡ một máy khỏi gia đình (máy quản lý), hoặc tự rời khỏi gia đình.',
      'Xóa toàn bộ dữ liệu gia đình trên máy chủ, và xóa dữ liệu trên máy của mình.',
      'Rút lại đồng ý: xóa dữ liệu và gỡ app.',
      'Con là người cài đặt cho bố mẹ: hãy giải thích và hỏi ý kiến bố mẹ trước khi dùng.',
    ],
  },
  {
    title: '7. Liên hệ',
    items: [
      `Đơn vị chịu trách nhiệm xử lý dữ liệu: ${OPERATOR}.`,
      `Thắc mắc, yêu cầu xem / sửa / xóa dữ liệu, rút lại đồng ý: ${CONTACT}. Chúng tôi trả lời trong 7 ngày làm việc.`,
    ],
  },
];
