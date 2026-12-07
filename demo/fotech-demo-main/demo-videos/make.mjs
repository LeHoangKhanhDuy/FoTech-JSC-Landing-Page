// Dựng video giới thiệu cho từng mẫu website.
//   node make.mjs            tất cả mẫu
//   node make.mjs spa        một mẫu
// Có ELEVENLABS_API_KEY (trong file .env) thì video có giọng đọc, không có thì ra bản nháp không tiếng.
import { execFileSync, spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import ffmpeg from "ffmpeg-static";
import { chromium } from "playwright-core";

process.chdir(import.meta.dirname);
if (existsSync(".env")) process.loadEnvFile(".env");
const { ELEVENLABS_API_KEY: KEY, ELEVENLABS_MODEL: MODEL = "eleven_v3", ELEVENLABS_VOICE_ID } = process.env;
const CHROME = process.env.CHROME_PATH ?? "/usr/bin/google-chrome";
for (const dir of ["out", "voice", "tmp"]) mkdirSync(dir, { recursive: true });

const all = JSON.parse(readFileSync("scripts.json", "utf8"));
const wanted = process.argv.slice(2);
const items = wanted.length ? all.filter((i) => wanted.includes(i.slug)) : all;
if (!items.length) throw new Error(`Không có mẫu "${wanted}". Chọn trong: ${all.map((i) => i.slug).join(", ")}`);

async function eleven(path, init = {}) {
  const res = await fetch(`https://api.elevenlabs.io/v1/${path}`, { ...init, headers: { "xi-api-key": KEY, "Content-Type": "application/json" } });
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return res;
}

let voiceId = ELEVENLABS_VOICE_ID;
async function speak({ slug, voice }) {
  if (!voiceId) {
    const { voices } = await (await eleven("voices")).json();
    const pick = voices.find((v) => /\bvi\b|vietnam/i.test(JSON.stringify([v.labels, v.verified_languages]))) ?? voices[0];
    console.log(`Giọng: ${pick.name} (${pick.voice_id}). Đổi bằng ELEVENLABS_VOICE_ID.`);
    voiceId = pick.voice_id;
  }
  // lưu lại theo nội dung, chạy lại không tốn thêm tín dụng
  const hash = createHash("sha1").update(voiceId + MODEL + voice).digest("hex").slice(0, 8);
  const file = `voice/${slug}-${hash}.mp3`;
  if (!existsSync(file)) {
    const res = await eleven(`text-to-speech/${voiceId}?output_format=mp3_44100_128`, { method: "POST", body: JSON.stringify({ text: voice, model_id: MODEL }) });
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  return file;
}

function seconds(file) {
  let log = "";
  try { execFileSync(ffmpeg, ["-i", file], { stdio: "pipe" }); } catch (e) { log = String(e.stderr); }
  const m = log.match(/Duration: (\d+):(\d+):([\d.]+)/);
  if (!m) throw new Error(`Không đọc được độ dài ${file}`);
  return m[1] * 3600 + m[2] * 60 + Number(m[3]);
}

const card = (body) => `<!doctype html><html lang="vi"><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;800&display=block" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}body{width:1920px;height:1080px;overflow:hidden;background:#111d3d;color:#fff;font-family:'Be Vietnam Pro',sans-serif;position:relative}
.center{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:36px;padding:0 160px}
h1{font-size:92px;font-weight:800;line-height:1.25}p{font-size:40px;color:#c9d2ee}.url{font-size:104px;font-weight:800;color:#111d3d;background:#ffc53d;padding:24px 64px;border-radius:20px}
.abs{position:absolute}</style>${body}</html>`;

const cards = (item) => ({
  intro: card(`<div class="center"><p>Mẫu website từ FoTech</p><h1>${item.title}</h1></div>`),
  desktop: card(`<div class="abs" style="left:160px;top:48px;font-size:38px;font-weight:600">${item.title}</div><div class="abs" style="right:160px;top:48px;font-size:38px;color:#ffc53d;font-weight:600">fotech.solutions</div><div class="abs" style="left:152px;top:122px;width:1616px;height:916px;background:#fff;border-radius:12px"></div>`),
  mobile: card(`<div class="abs" style="left:160px;top:330px;width:900px"><h1 style="font-size:72px">Đẹp cả trên<br>điện thoại</h1>${item.points.map((t) => `<p style="margin-top:36px;border-left:8px solid #ffc53d;padding-left:28px">${t}</p>`).join("")}</div><div class="abs" style="left:1236px;top:102px;width:418px;height:876px;background:#000;border-radius:52px;border:2px solid #3a4a7a"></div>`),
  outro: card(`<div class="center"><h1>Muốn website như thế này?</h1><div class="url">fotech.solutions</div><p>Truy cập để làm ngay</p></div>${item.credit ? `<p class="abs" style="left:0;right:0;bottom:30px;text-align:center;font-size:22px">${item.credit}</p>` : ""}`),
});

async function capture(browser, item, port) {
  const cwd = `../${item.project}`;
  console.log(`[${item.slug}] build ${item.project}`);
  execFileSync("npm", ["run", "build"], { cwd, stdio: "pipe" });
  const server = spawn("node_modules/.bin/next", ["start", "-p", String(port)], { cwd, stdio: "ignore" });
  try {
    for (let i = 0; ; i++) {
      try { await fetch(`http://localhost:${port}`); break; } catch (e) { if (i > 60) throw e; await new Promise((r) => setTimeout(r, 500)); }
    }
    for (const [name, width, height] of [["page-desktop", 1440, 810], ["page-mobile", 390, 844]]) {
      const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: name === "page-desktop" ? 1600 / 1440 : 1, reducedMotion: "reduce" });
      await page.goto(`http://localhost:${port}`, { waitUntil: "networkidle" });
      // thanh dính đáy / đầu trang sẽ nằm lơ lửng giữa ảnh chụp cả trang
      await page.evaluate(() => {
        for (const el of document.querySelectorAll("body *")) {
          const s = getComputedStyle(el);
          if (s.position === "fixed" && el.getBoundingClientRect().top > innerHeight / 2) el.style.display = "none";
          if (s.position === "sticky") el.style.position = "relative";
        }
      });
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < total; y += height) { await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y); await page.waitForTimeout(150); }
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(600);
      await page.screenshot({ path: `tmp/${item.slug}-${name}.png`, fullPage: true });
      await page.close();
    }
  } finally {
    server.kill();
  }
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  for (const [name, html] of Object.entries(cards(item))) {
    await page.setContent(html, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `tmp/${item.slug}-${name}.png` });
  }
  await page.close();
}

function render(item, voice) {
  const intro = 3, outro = 5;
  const total = Math.max(22, voice ? seconds(voice) + 1.8 : 0);
  const middle = total - intro - outro;
  const desktop = middle * 0.65, mobile = middle - desktop;
  const input = (name, t) => ["-loop", "1", "-framerate", "30", "-t", t.toFixed(2), "-i", `tmp/${item.slug}-${name}.png`];
  // cuộn êm từ đầu trang xuống cuối trang
  const pan = (w, h, d) => `crop=${w}:${h}:0:'(ih-${h})*(1-cos(PI*min(max((t-0.6)/${(d - 1.2).toFixed(2)},0),1)))/2'`;
  const fade = (d) => `fade=t=in:d=0.35,fade=t=out:st=${(d - 0.35).toFixed(2)}:d=0.35,format=yuv420p,setsar=1`;
  const graph = [
    `[0]${fade(intro)}[a]`,
    `[2]${pan(1600, 900, desktop)}[p]`, `[1][p]overlay=160:130:shortest=1,${fade(desktop)}[b]`,
    `[4]${pan(390, 844, mobile)}[m]`, `[3][m]overlay=1250:118:shortest=1,${fade(mobile)}[c]`,
    `[5]${fade(outro)}[d]`,
    `[a][b][c][d]concat=n=4:v=1:a=0[v]`,
  ];
  if (voice) graph.push(`[6]adelay=600:all=1,apad[s]`);
  const out = `out/${item.slug}${voice ? "" : "-khong-tieng"}.mp4`;
  execFileSync(ffmpeg, [
    "-y", "-loglevel", "error",
    ...input("intro", intro), ...input("desktop", desktop), ...input("page-desktop", desktop),
    ...input("mobile", mobile), ...input("page-mobile", mobile), ...input("outro", outro),
    ...(voice ? ["-i", voice] : []),
    "-filter_complex", graph.join(";"), "-map", "[v]",
    ...(voice ? ["-map", "[s]", "-c:a", "aac", "-b:a", "160k"] : []),
    "-t", total.toFixed(2), "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-movflags", "+faststart", out,
  ], { stdio: "inherit" });
  console.log(`[${item.slug}] ${out} (${seconds(out).toFixed(1)}s)`);
}

// lấy giọng trước: khoá sai thì dừng ngay, khỏi chờ build
const voices = new Map();
if (KEY) for (const item of items) voices.set(item.slug, await speak(item));
else console.log("Chưa có ELEVENLABS_API_KEY: xuất bản nháp không tiếng.");

const browser = await chromium.launch({ executablePath: CHROME });
try {
  for (const [i, item] of items.entries()) {
    await capture(browser, item, 3160 + i);
    render(item, voices.get(item.slug));
  }
} finally {
  await browser.close();
}
