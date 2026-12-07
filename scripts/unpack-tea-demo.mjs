import { mkdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";

const destination = "public/demos/tea-cafe-bar";
await mkdir(destination, { recursive: true });
execFileSync("tar", ["-xzf", "demo/tea-cafe-bar/site.tar.gz", "-C", destination], { stdio: "inherit" });
