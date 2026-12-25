// Danh sách thư viện mã nguồn mở có trong app và giấy phép của từng cái (hiện ở màn hình "Giấy phép").
// Chạy: npm run licenses  (cần mạng để tải license-checker-rseidelsohn lần đầu)
import { execSync } from 'node:child_process';
import fs from 'node:fs';
const raw = JSON.parse(execSync('npx --yes license-checker-rseidelsohn --production --json', { maxBuffer: 64 * 1024 * 1024 }).toString());
const list = Object.entries(raw)
  .filter(([k]) => !k.startsWith('homebeat@'))
  .map(([k, v]) => {
    const at = k.lastIndexOf('@');
    return { n: k.slice(0, at), v: k.slice(at + 1), l: String(v.licenses ?? 'UNKNOWN') };
  })
  .sort((a, b) => a.n.localeCompare(b.n));
fs.writeFileSync('src/domain/licenses.json', JSON.stringify(list));
const bad = list.filter((x) => /(^|[^L])GPL|AGPL|SSPL|UNKNOWN|UNLICENSED|NC/.test(x.l) && !/OR/.test(x.l));
console.log(`${list.length} thư viện. Cần xem lại: ${bad.length ? bad.map((x) => `${x.n} (${x.l})`).join(', ') : 'không có'}`);
