// Quay video kể chuyện (web/story/story.html) thành web/media/an-tam-cau-chuyen.mp4 / .webm + ảnh bìa.
// Chạy: node scripts/make-story.mjs   (cần ffmpeg)
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const OUT = path.resolve('web/media');
// --doc: khổ dọc 9:16 (1080x1920) cho Facebook, Zalo, TikTok.
const DOC = process.argv.includes('--doc');
const W = DOC ? 720 : 1280, H = DOC ? 1280 : 720;
const TMP = path.resolve('.e2e/story-tmp');
fs.rmSync(TMP, { recursive: true, force: true });
fs.mkdirSync(TMP, { recursive: true });

const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: W, height: H }, recordVideo: { dir: TMP, size: { width: W, height: H } } });
const p = await ctx.newPage();
await p.goto(pathToFileURL(path.resolve('web/story/story.html')).href + (DOC ? '?doc' : ''));
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(400);
const t0 = Date.now();
await p.evaluate(() => window.__start());
await p.waitForFunction(() => window.__done === true, null, { timeout: 70000, polling: 200 });
const lead = 0.4 + (Date.now() - t0 - 48000) / 1000; // phần đầu video trước khi bắt đầu kể
const video = p.video();
await ctx.close();
await b.close();
const webm = await video.path();
const base = path.join(OUT, DOC ? 'an-tam-cau-chuyen-doc' : 'an-tam-cau-chuyen');
// Cắt phần chờ tải ở đầu, giữ ~48 giây.
const ss = Math.max(0, (fs.statSync(webm).size && 0) + 0.6);
execSync(`ffmpeg -y -loglevel error -ss ${ss} -i "${webm}" -t 47.6 -vf "${DOC ? 'scale=1080:1920:flags=lanczos,' : ''}fps=30" -c:v libx264 -pix_fmt yuv420p -crf 23 -preset slow -movflags +faststart -an "${base}.mp4"`);
// Có nhạc nền (scripts/make-music.py) thì ghép vào.
const music = path.join(OUT, 'an-tam-nhac.wav');
if (fs.existsSync(music)) {
  execSync(`ffmpeg -y -loglevel error -i "${base}.mp4" -i "${music}" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 96k -shortest "${base}.tmp.mp4"`);
  fs.renameSync(`${base}.tmp.mp4`, `${base}.mp4`);
}
execSync(`ffmpeg -y -loglevel error -i "${base}.mp4" -c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 -c:a libopus -b:a 64k "${base}.webm"`);
execSync(`ffmpeg -y -loglevel error -ss 9.8 -i "${base}.mp4" -frames:v 1 -q:v 3 "${base}-poster.jpg"`);
console.log('video', `${base}.mp4`, Math.round(fs.statSync(`${base}.mp4`).size / 1024), 'KB', 'lead', lead.toFixed(2));
