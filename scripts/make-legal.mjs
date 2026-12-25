// Trang pháp lý công khai trên web (Google Play / App Store yêu cầu link chính sách và link xóa dữ liệu):
//   landing/chinh-sach.html  (Chính sách quyền riêng tư)
//   landing/dieu-khoan.html  (Điều khoản sử dụng)
//   landing/xoa-du-lieu.html (Cách xóa dữ liệu, kể cả khi đã gỡ app)
// Nội dung lấy từ src/domain/privacy.ts và terms.ts để web và app luôn giống nhau.
// Chạy: node --experimental-strip-types scripts/make-legal.mjs
import fs from 'node:fs';
const P = await import('../src/domain/privacy.ts');
const { termsSections, TERMS_UPDATED } = await import('../src/domain/terms.ts');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const page = (title, updated, body) => `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · An Tâm</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700;800&display=swap">
<style>
:root{--bg:#F6F1E9;--card:#fff;--ink:#1F2A28;--muted:#5E6663;--line:#E7E0D4;--green:#1F6F5C;--green-dark:#16503F;--amber-soft:#FBE9D9;--amber-dark:#7A3606;color-scheme:light}
@media (prefers-color-scheme:dark){:root{--bg:#141B19;--card:#1D2624;--ink:#EDE8DF;--muted:#A6AEAA;--line:#2E3936;--green:#4FB394;--green-dark:#95D8C1;--amber-soft:#3A2716;--amber-dark:#F2C7A0;color-scheme:dark}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:18px/1.6 'Be Vietnam Pro',system-ui,sans-serif}
.wrap{max-width:760px;margin:0 auto;padding:28px 16px 56px;display:grid;gap:18px}
a{color:var(--green-dark)}h1{font-size:clamp(30px,7vw,42px);line-height:1.15;margin:0}h2{font-size:21px;margin:0 0 8px}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:18px 20px}ul,ol{margin:0;padding-left:22px;display:grid;gap:6px}
.muted{color:var(--muted)}.note{background:var(--amber-soft);color:var(--amber-dark);border-radius:14px;padding:12px 16px;font-size:16px}
nav{display:flex;gap:16px;flex-wrap:wrap;font-weight:600}
</style>
</head>
<body><main class="wrap">
<nav><a href="index.html">An Tâm</a><a href="chinh-sach.html">Quyền riêng tư</a><a href="dieu-khoan.html">Điều khoản</a><a href="xoa-du-lieu.html">Xóa dữ liệu</a></nav>
<h1>${esc(title)}</h1>
<p class="muted">Cập nhật ${esc(updated)}</p>
${body}
</main></body></html>
`;
const sections = (list) =>
  list.map((s) => `<section class="card"><h2>${esc(s.title)}</h2><ul>${s.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></section>`).join('\n');

fs.writeFileSync(
  'landing/chinh-sach.html',
  page('Chính sách quyền riêng tư', P.PRIVACY_UPDATED,
    `<section class="card"><h2>Tóm tắt</h2><ul>${P.PRIVACY_SUMMARY.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></section>\n${sections(P.PRIVACY_SECTIONS)}`),
);
fs.writeFileSync('landing/dieu-khoan.html', page('Điều khoản sử dụng', TERMS_UPDATED, sections(termsSections(P))));
fs.writeFileSync(
  'landing/xoa-du-lieu.html',
  page('Xóa dữ liệu An Tâm', P.PRIVACY_UPDATED, `
<section class="card"><h2>Xóa ngay trong app (nhanh nhất)</h2><ol>
<li><b>Máy của con (máy quản lý gia đình):</b> Gia đình › Cài đặt › <b>Xóa toàn bộ dữ liệu gia đình trên máy chủ</b>. Thuốc, nhật ký, huyết áp, lịch khám, hồ sơ sức khỏe của cả nhà bị xóa vĩnh viễn, không khôi phục được.</li>
<li><b>Máy khác của người nhà:</b> Cài đặt › <b>Rời gia đình</b>. Máy rời khỏi gia đình và xóa dữ liệu trên máy.</li>
<li><b>Máy của bố mẹ:</b> trang chủ › “Con đổi điện thoại?” › <b>không muốn chia sẻ nữa</b>. Máy rời gia đình, không gửi gì nữa.</li>
</ol></section>
<section class="card"><h2>Đã gỡ app, hoặc không mở được app</h2>
<p>Gửi email tới <b>${esc(P.CONTACT)}</b> với tiêu đề “Xóa dữ liệu An Tâm”, ghi số điện thoại hoặc email đã dùng trong app. Chúng tôi xác minh và xóa trong 7 ngày làm việc, rồi trả lời khi đã xóa xong.</p></section>
<section class="card"><h2>Dữ liệu nào bị xóa, dữ liệu nào giữ lại</h2><ul>
<li>Bị xóa: mọi dữ liệu gia đình trên máy chủ (thuốc, nhật ký uống thuốc, điểm danh, huyết áp, SOS, lời nhắn, lịch khám, hồ sơ sức khỏe, danh sách máy, mã kết nối).</li>
<li>Không giữ lại bản sao. Bản sao lưu tự động của Google Firebase (nếu có) tự hết hạn theo chính sách của Google.</li>
<li>Thông tin thanh toán do Google Play / App Store giữ theo chính sách của họ.</li>
</ul></section>
<p class="note">Bản nháp, cần luật sư xem lại trước khi phát hành.</p>`),
);
console.log('Đã tạo landing/chinh-sach.html, dieu-khoan.html, xoa-du-lieu.html');
