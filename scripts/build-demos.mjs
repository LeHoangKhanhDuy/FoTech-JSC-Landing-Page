import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { cp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const source = resolve("demo/fotech-demo-main");
const npm = process.env.npm_execpath;

async function fingerprint(directory, hash) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const path = join(directory, entry.name);
    hash.update(entry.name);
    if (entry.isDirectory()) await fingerprint(path, hash);
    else hash.update(await readFile(path));
  }
}

for (const template of await readdir(source, { withFileTypes: true })) {
  if (!template.isDirectory() || !template.name.endsWith("-landing")) continue;
  const cwd = join(source, template.name);
  const destination = resolve("public/demos", template.name);
  const stamp = join(cwd, ".next", "gallery-fingerprint");
  const hash = createHash("sha256").update(await readFile(new URL(import.meta.url)));
  for (const name of ["package-lock.json", "package.json", "tsconfig.json", "next.config.ts"]) {
    hash.update(await readFile(join(cwd, name)));
  }
  await fingerprint(join(cwd, "src"), hash);
  await fingerprint(join(cwd, "public"), hash);
  const digest = hash.digest("hex");
  if (existsSync(join(destination, "index.html")) && existsSync(stamp) && await readFile(stamp, "utf8") === digest) continue;
  const env = { ...process.env, NEXT_PUBLIC_DEMO_BASE: `/demos/${template.name}`, NEXT_TELEMETRY_DISABLED: "1" };
  function run(args) {
    const result = spawnSync(process.execPath, args, { cwd, env, stdio: "inherit" });
    if (result.error) throw result.error;
    if (result.status !== 0) process.exit(result.status ?? 1);
  }
  if (!existsSync(join(cwd, "node_modules/next/dist/bin/next"))) {
    run([npm, "ci", "--legacy-peer-deps", "--no-audit", "--no-fund"]);
  }
  run(["node_modules/next/dist/bin/next", "build"]);
  await rm(destination, { recursive: true, force: true });
  await cp(join(cwd, "out"), destination, { recursive: true });
  await writeFile(stamp, digest);
}
