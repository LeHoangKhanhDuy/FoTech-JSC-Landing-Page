import { readFile } from "node:fs/promises";

const origin = "https://www.fotech.solutions";
const keyLocation = origin + "/indexnow-key.txt";
const key = (await readFile("public/indexnow-key.txt", "utf8")).trim();
const sitemap = await readFile("public/sitemap.xml", "utf8");
const canonicalUrls = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
const args = process.argv.slice(2);
const paths = args.filter((arg) => arg !== "--dry-run");
const urlList = [...new Set((paths.length ? paths : ["/"]).map((path) => new URL(path, origin).href))];

for (const url of urlList) {
  if (!canonicalUrls.has(url) || new URL(url).origin !== origin) {
    throw new Error(`URL không thuộc sitemap của FoTech Solutions: ${url}`);
  }
}

if (args.includes("--dry-run")) {
  console.log("Chạy thử, chưa gửi IndexNow", urlList);
} else {
  const published = await fetch(keyLocation, { signal: AbortSignal.timeout(10_000) });
  if (!published.ok || (await published.text()).trim() !== key) {
    throw new Error("Hãy deploy bản có public/indexnow-key.txt trước khi gửi IndexNow.");
  }
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ host: new URL(origin).host, key, keyLocation, urlList }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`IndexNow trả về HTTP ${response.status}`);
  console.log(`IndexNow đã nhận yêu cầu (HTTP ${response.status})`, urlList);
}
