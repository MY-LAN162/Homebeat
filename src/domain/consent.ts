// Lời xin bố mẹ đồng ý chia sẻ (hiện chữ to và đọc to trên máy bố mẹ).
export function parentConsentText(call: string, kids: string): { title: string; items: string[]; note: string } {
  return {
    title: `${call} có đồng ý chia sẻ với các ${kids} không?`,
    items: [
      `${call} đã uống thuốc chưa`,
      `${call} bấm "ổn" mỗi ngày, ${call.toLowerCase()} thấy khỏe hay mệt`,
      `Số huyết áp ${call.toLowerCase()} đo`,
      `Vị trí của ${call.toLowerCase()}, chỉ khi ${call.toLowerCase()} bấm SOS`,
      `Bệnh nền, dị ứng thuốc các ${kids} ghi cho ${call.toLowerCase()}, để đưa người cấp cứu xem`,
    ],
    note: `Chỉ người trong nhà xem được. Không ai bán hay quảng cáo bằng thông tin này. ${call} đổi ý lúc nào cũng được.`,
  };
}
