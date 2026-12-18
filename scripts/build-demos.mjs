import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { posix } from "node:path";

// Static Next.js exports embed a different hydration payload in each HTML file.
async function addDemoPolicy(file) {
  const html = await readFile(file, "utf8");
  const hashes = new Set();
  for (const [, attrs, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (!code || /\bsrc\s*=|application\/ld\+json/i.test(attrs)) continue;
    const digest = createHash("sha256").update(code.replace(/\r\n?/g, "\n")).digest("base64");
    hashes.add(`'sha256-${digest}'`);
  }
  const policy = [
    "default-src 'self'",
    ["script-src 'self'", ...hashes].join(" "),
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    "img-src 'self' data: https://placehold.co",
    "frame-src https://www.google.com/maps/",
  ].join("; ");
  const charset = /<meta\s+charset=[^>]+>/i;
  if (!charset.test(html)) throw new Error(`Missing charset in ${file}`);
  await writeFile(file, html.replace(charset, `$&<meta http-equiv="Content-Security-Policy" content="${policy}">`));
}

const catalog = "demo/fotech-demo-main";
for (const demo of await readdir(catalog, { withFileTypes: true })) {
  if (!demo.isDirectory() || demo.name === "demo-videos") continue;
  const destination = posix.join("public/demos", demo.name);
  await mkdir(destination, { recursive: true });
  execFileSync("tar", ["-xzf", posix.join(catalog, demo.name, "site.tar.gz"), "-C", destination], { stdio: "inherit" });
  const files = await readdir(destination, { recursive: true });
  for (const name of files) {
    if (name.endsWith(".html")) await addDemoPolicy(posix.join(destination, name));
  }
}
