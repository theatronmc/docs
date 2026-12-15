import { spawnSync } from "node:child_process";

const probe = spawnSync("vale", ["--version"], { encoding: "utf8" });

if (probe.error !== undefined) {
  if (process.env["CI"] !== undefined) {
    console.error("vale is not installed, and CI requires it.");
    process.exit(1);
  }
  console.warn(
    "vale is not installed; skipping the prose check. Install it with `brew install vale`. CI still runs it.",
  );
  process.exit(0);
}

const result = spawnSync("vale", ["--no-wrap", "src/content/docs"], { stdio: "inherit" });
process.exit(result.status ?? 1);
