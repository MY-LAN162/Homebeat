// Chụp ảnh màn hình app thật và quay video ngắn từ bản dùng thử, để dùng trên trang web.
// Chạy: npm run test-page (tạo .e2e/artifact/an-tam.html) rồi node scripts/make-media.mjs
// Ra: web/media/*.jpg (ảnh 2x, khung điện thoại 390x844) và web/media/an-tam-demo.mp4 (cần ffmpeg).
// Dữ liệu là dữ liệu mẫu trong app (Bố Hùng, Mẹ Thu, con Hà), không phải người thật.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const OUT = path.resolve('web/media');
const TMP = path.resolve('.e2e/media-tmp');
fs.mkdirSync(OUT, { recursive: true });
fs.rmSync(TMP, { recursive: true, force: true });
fs.mkdirSync(TMP, { recursive: true });

const html = fs.readFileSync('.e2e/artifact/an-tam.html', 'utf8');
const page = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body>${html}</body></html>`;
const server = http.createServer((q, r) => { r.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); r.end(page); });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const URL = `http://127.0.0.1:${server.address().port}/x/artifact/page`;
// Trưa thứ Hai 12:40: thuốc 12:00 đến giờ mà bố chưa uống — đúng cảnh con lo nhất.
const T = new Date('2026-11-02T12:40:00+07:00');

const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });

async function open(ctx) {
  const p = await ctx.newPage();
  await p.clock.install({ time: T });
  await p.goto(URL);
  await p.getByText('Trước khi bắt đầu').waitFor({ timeout: 20000 });
  await p.getByLabel('Tôi đồng ý').click();
  await p.getByText('Đồng ý và tiếp tục').click();
  await p.getByText('Dùng thử với dữ liệu mẫu').click();
  await p.getByText('Bố mẹ hôm nay').first().waitFor();
  return p;
}
// Bấm đúng phần tử đang nằm trên cùng màn hình (các màn hình ẩn của thanh tab vẫn còn trong trang).
async function point(p, q) {
  return p.evaluate((q) => {
    const re = q.re ? new RegExp(q.re) : null;
    const match = (e) => {
      if (q.label) return e.getAttribute('aria-label') === q.label;
      if (e.childElementCount !== 0 || !e.textContent) return false;
      const t = e.textContent.trim();
      return re ? re.test(t) : t === q.s;
    };
    for (const e of [...document.querySelectorAll(q.label ? '[aria-label]' : 'div,span,a,button')].filter(match).reverse()) {
      let r = e.getBoundingClientRect();
      if (r.width && (r.bottom < 0 || r.top > innerHeight - 4)) { e.scrollIntoView({ block: 'center' }); r = e.getBoundingClientRect(); }
      if (!r.width || !r.height || r.bottom < 0 || r.top > innerHeight - 4) continue;
      const x = r.left + r.width / 2, y = r.top + Math.min(r.height / 2, 12);
      const hit = document.elementFromPoint(x, y);
      if (hit && (hit === e || e.contains(hit) || hit.contains(e))) return { x, y };
    }
    return null;
  }, q);
}
async function click(p, q) {
  for (let i = 0; i < 40; i++) {
    const pt = await point(p, q);
    if (pt) { await p.mouse.click(pt.x, pt.y); return; }
    await p.mouse.move(195, 500); await p.mouse.wheel(0, 250); await p.waitForTimeout(250);
  }
  throw new Error('không bấm được ' + JSON.stringify(q));
}
const vis = (p, t) => ({
  click: () => click(p, t instanceof RegExp ? { re: t.source } : { s: t }),
  waitFor: async () => { for (let i = 0; i < 60; i++) { if (await point(p, t instanceof RegExp ? { re: t.source } : { s: t })) return; await p.waitForTimeout(250); } throw new Error('không thấy ' + t); },
});
const back = (p) => click(p, { label: 'Quay lại' });
const tab = (p, t) => p.evaluate((t) => {
  const e = [...document.querySelectorAll('div,span')].filter((x) => x.childElementCount === 0 && x.textContent.trim() === t).find((x) => x.getBoundingClientRect().top > innerHeight - 90);
  e?.click();
}, t);
const toParent = async (p) => {
  await tab(p, 'Gia đình'); await p.waitForTimeout(500);
  await vis(p, /Xem màn hình của bố/).click(); await p.waitForTimeout(800);
  if (await point(p, { s: 'Bỏ qua hướng dẫn' })) await vis(p, 'Bỏ qua hướng dẫn').click();
  await vis(p, 'Con ơi, bố ổn').waitFor();
};

// 1) Ảnh màn hình (2x cho nét trên màn hình đẹp).
{
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, timezoneId: 'Asia/Ho_Chi_Minh' });
  const p = await open(ctx);
  const shot = async (name) => { await p.waitForTimeout(700); await p.screenshot({ path: path.join(OUT, `${name}.jpg`), type: 'jpeg', quality: 82 }); console.log('ảnh', name); };
  await shot('con-trang-chu');
  await tab(p, 'Gia đình'); await p.waitForTimeout(400);
  await tab(p, 'Trang chủ'); await p.waitForTimeout(400);
  await vis(p, /Bố Hùng ›/).click(); await shot('con-chi-tiet-bo');
  await back(p); await p.waitForTimeout(400);
  await vis(p, '💬 Nhắn bố').click(); await shot('con-nhan-bo');
  await vis(p, 'Bố nhớ uống thuốc nhé').click(); await vis(p, 'Gửi cho bố').click(); await p.waitForTimeout(300);
  await back(p); await p.waitForTimeout(400);
  await toParent(p);
  await shot('bo-trang-chu');
  await vis(p, 'Đã xem').click(); await p.waitForTimeout(400);
  await shot('bo-tra-loi');
  await vis(p, /⏰ Đến giờ uống thuốc/).click(); await shot('bo-uong-thuoc');
  await back(p);
  await p.waitForTimeout(500);
  await vis(p, /Thẻ y tế/).click(); await shot('bo-the-y-te');
  await ctx.close();
}

// 2) Video ~40 giây: con nhắn bố → bố nghe, trả lời → bố uống thuốc → con thấy.
{
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, timezoneId: 'Asia/Ho_Chi_Minh', recordVideo: { dir: TMP, size: { width: 390, height: 844 } } });
  const p = await open(ctx);
  const w = (ms) => p.waitForTimeout(ms);
  await w(2200);
  await vis(p, '💬 Nhắn bố').click(); await w(1500);
  await vis(p, 'Bố nhớ uống thuốc nhé').click(); await w(900);
  await vis(p, 'Gửi cho bố').click(); await w(1800);
  await back(p); await w(800);
  await toParent(p); await w(3000);
  await vis(p, 'Đã xem').click(); await w(1500);
  await vis(p, 'Cảm ơn con ❤').click(); await w(1800);
  await vis(p, /⏰ Đến giờ uống thuốc/).click(); await w(2500);
  await vis(p, 'Bố đã uống').click(); await w(2500);
  await vis(p, 'Xong').click(); await w(1500);
  await p.mouse.move(195, 600); await p.mouse.wheel(0, 400); await w(1500); await p.mouse.wheel(0, -400); await w(1200);
  await vis(p, 'Đổi vai trò (bản thử)').click().catch(() => undefined); await w(800);
  await vis(p, /Tiếp tục với gia đình đã có/).click().catch(() => undefined); await w(3000);
  const video = p.video();
  await ctx.close();
  const webm = await video.path();
  const mp4 = path.join(OUT, 'an-tam-demo.mp4');
  execSync(`ffmpeg -y -loglevel error -i "${webm}" -vf "scale=780:-2:flags=lanczos,fps=30" -c:v libx264 -pix_fmt yuv420p -crf 26 -preset slow -movflags +faststart -an "${mp4}"`);
  execSync(`ffmpeg -y -loglevel error -ss 6 -i "${mp4}" -frames:v 1 -q:v 4 "${path.join(OUT, 'an-tam-demo-poster.jpg')}"`);
  console.log('video', mp4, Math.round(fs.statSync(mp4).size / 1024), 'KB');
}

await b.close();
server.close();
