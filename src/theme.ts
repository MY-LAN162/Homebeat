// Màu và cỡ chữ lấy từ bản thiết kế "Ứng dụng chăm sóc bố mẹ".
export const colors = {
  bg: '#F6F1E9',
  card: '#FFFFFF',
  ink: '#1F2A28',
  muted: '#5E6663',
  line: '#E7E0D4',
  // Viền ô / nút chưa chọn: đủ tương phản 3:1 (WCAG) cho người mắt kém.
  chipLine: '#8C857A',
  soft: '#EFEAE1',
  green: '#1F6F5C',
  greenDark: '#16503F',
  greenSoft: '#DCEBE4',
  // Đủ tương phản 4,5:1 khi làm chữ trên nền app và nền cam nhạt.
  amber: '#9A4409',
  amberDark: '#7A3606',
  amberText: '#5A2C0A',
  amberSoft: '#FBE9D9',
  red: '#B42318',
  redDark: '#8F1B12',
  redSoft: '#FDE4E1',
  blue: '#2B5C9E',
  blueDark: '#1E3F6E',
  blueSoft: '#E1EAF6',
  white: '#FFFFFF',
};

/** Cỡ chữ cho màn hình bố mẹ lớn hơn màn hình của con. */
export const type = {
  parent: { body: 18, title: 28, big: 24, small: 16 },
  child: { body: 15, title: 24, big: 18, small: 13 },
};

export const radius = { sm: 12, md: 18, lg: 22 };
