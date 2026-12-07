import { execFileSync } from "node:child_process";
import { mkdir, readdir } from "node:fs/promises";
import { posix } from "node:path";

const catalog = "demo/fotech-demo-main";
for (const demo of await readdir(catalog, { withFileTypes: true })) {
  if (!demo.isDirectory() || demo.name === "demo-videos") continue;
  const destination = posix.join("public/demos", demo.name);
  await mkdir(destination, { recursive: true });
  execFileSync("tar", ["-xzf", posix.join(catalog, demo.name, "site.tar.gz"), "-C", destination], { stdio: "inherit" });
}
