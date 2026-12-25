// Điều khoản sử dụng (bản nháp, cần luật sư xem lại trước khi phát hành).
// Dùng chung cho màn hình trong app và file TERMS.md (scripts/privacy-md.mjs).
// Chỉ import kiểu từ privacy.ts để script tạo TERMS.md chạy được bằng node (không cần công cụ dịch TypeScript).
import type { PrivacySection } from "./privacy";

export const TERMS_UPDATED = "25/12/2026";

/** `OPERATOR`, `CONTACT` lấy từ privacy.ts (truyền vào để hai văn bản luôn giống nhau). */
export function termsSections({
  OPERATOR,
  CONTACT,
}: {
  OPERATOR: string;
  CONTACT: string;
}): PrivacySection[] {
  return [
    {
      title: "1. An Tâm là gì",
      items: [
        `An Tâm là ứng dụng giúp gia đình nhắc bố mẹ uống thuốc, ghi lại sức khỏe hằng ngày và báo cho người nhà khi có chuyện. Đơn vị cung cấp: ${OPERATOR}.`,
        "Dùng An Tâm nghĩa là bạn đồng ý với các điều khoản này và Chính sách quyền riêng tư.",
      ],
    },
    {
      title: "2. An Tâm không phải thiết bị y tế, không thay cấp cứu",
      items: [
        "An Tâm không chẩn đoán, không điều trị, không đưa ra lời khuyên y tế. Liều thuốc, giờ uống theo đơn của bác sĩ; app chỉ nhắc theo những gì người dùng nhập.",
        "Cảnh báo dị ứng, đọc đơn thuốc tự động, chuyển lời bác sĩ thành chữ chỉ là gợi ý và có thể sai. Luôn kiểm tra lại với đơn giấy, bác sĩ hoặc dược sĩ.",
        "Khi cấp cứu, gọi 115. Nút SOS giúp báo cho người nhà, không thay cho dịch vụ cấp cứu.",
      ],
    },
    {
      title: "3. Thông báo có thể đến trễ hoặc không đến",
      items: [
        "Nhắc thuốc, cảnh báo và SOS phụ thuộc vào điện thoại, mạng, pin, cài đặt thông báo và dịch vụ của Google / Apple / Expo. Có lúc thông báo đến trễ hoặc không đến (máy tắt, mất mạng, chế độ tiết kiệm pin, app bị tắt hẳn).",
        "Người dùng không nên chỉ dựa vào An Tâm để biết tình trạng của người thân, nhất là khi người thân có bệnh nặng.",
        "Trong phạm vi pháp luật cho phép, đơn vị cung cấp không chịu trách nhiệm về thiệt hại do thông báo đến trễ, không đến, hoặc do thông tin người dùng nhập sai.",
      ],
    },
    {
      title: "4. Tài khoản, gia đình và người được chăm sóc",
      items: [
        'Người cài cho bố mẹ phải giải thích cho bố mẹ và được bố mẹ đồng ý. Thông tin sức khỏe chỉ được chia sẻ với cả nhà sau khi chính bố mẹ bấm "Đồng ý" trên máy của mình.',
        "Mã kết nối và mã mời là của riêng gia đình: không đọc hoặc gửi mã cho người lạ, kể cả người gọi điện xưng là người nhà.",
        "Không dùng An Tâm để theo dõi người khác khi họ không biết hoặc không đồng ý.",
      ],
    },
    {
      title: "5. Gói cước, dùng thử, hủy và hoàn tiền",
      items: [
        "Dùng thử miễn phí 30 ngày, không cần thẻ. Hết dùng thử, nút SOS và chuông nhắc thuốc trên máy bố mẹ vẫn dùng được miễn phí.",
        "Gói trả phí được thanh toán và gia hạn qua Google Play hoặc App Store. Hủy lúc nào cũng được trong mục Gói đăng ký của Google Play / App Store; gói vẫn dùng được tới hết kỳ đã trả.",
        "Hoàn tiền theo chính sách của Google Play / App Store. Nếu app lỗi khiến bạn không dùng được, liên hệ chúng tôi để được hỗ trợ.",
        "Mã giới thiệu: giảm 10% cho gia đình được giới thiệu và 5% cho người giới thiệu trong 2 tháng đầu trả phí. Hai mức không cộng dồn. Không mua bán, trao đổi mã giới thiệu.",
      ],
    },
    {
      title: "6. Nội dung do máy tự tạo",
      items: [
        "Chữ đọc từ ảnh đơn thuốc và chữ chuyển từ lời nói do bộ đọc chữ / nhận giọng nói có sẵn trên điện thoại tạo ra, có thể sai. App luôn hiện để người dùng kiểm tra lại trước khi lưu.",
      ],
    },
    {
      title: "7. Ngừng dùng và xóa dữ liệu",
      items: [
        "Bạn có thể rời gia đình, xóa dữ liệu trên máy, hoặc (máy quản lý) xóa toàn bộ dữ liệu gia đình trên máy chủ bất cứ lúc nào trong Cài đặt.",
        'Đã gỡ app mà muốn xóa dữ liệu: gửi yêu cầu theo hướng dẫn trên trang "Xóa dữ liệu" của An Tâm, hoặc liên hệ bên dưới.',
      ],
    },
    {
      title: "8. Thay đổi điều khoản, giải quyết khiếu nại",
      items: [
        "Khi điều khoản thay đổi, app sẽ hỏi bạn đồng ý lại.",
        `Thắc mắc, khiếu nại: ${CONTACT}. Chúng tôi trả lời trong 7 ngày làm việc. Tranh chấp được giải quyết theo pháp luật Việt Nam.`,
      ],
    },
  ];
}
