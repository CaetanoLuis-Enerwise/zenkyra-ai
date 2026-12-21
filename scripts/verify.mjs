/**
 * One verification path: suppressions, types, lint, tests, production build, route smoke.
 * Build and smoke force mock mode by unsetting NEXT_PUBLIC_API_URL.
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const backend = path.join(root, "backend");
const venvBin = path.join(backend, ".venv", "bin");
const python = existsSync(path.join(venvBin, "python")) ? path.join(venvBin, "python") : "python3";
const ruff = existsSync(path.join(venvBin, "ruff")) ? path.join(venvBin, "ruff") : "ruff";

const mockEnv = { ...process.env };
delete mockEnv.NEXT_PUBLIC_API_URL;

function run(title, cmd, args, opts = {}) {
  const started = Date.now();
  console.log(`\n== ${title} ==`);
  const result = spawnSync(cmd, args, {
    cwd: opts.cwd ?? root,
    env: opts.env ?? process.env,
    stdio: "inherit",
  });
  const seconds = ((Date.now() - started) / 1000).toFixed(1);
  if (result.error) {
    console.error(`\nverify: ${title} failed to start (${result.error.message})`);
    process.exit(1);
  }
  if (result.status !== 0) {
    console.error(`\nverify: ${title} failed (${seconds}s, exit ${result.status})`);
    process.exit(result.status ?? 1);
  }
  console.log(`verify: ${title} ok (${seconds}s)`);
}

run("suppressions", process.execPath, ["scripts/check-suppressions.mjs"]);
run("typecheck", process.execPath, ["node_modules/typescript/bin/tsc", "--noEmit"]);
run("lint", process.execPath, ["node_modules/eslint/bin/eslint.js", "."]);
run("ruff", ruff, ["check", "app", "tests"], { cwd: backend });
run("frontend tests", process.execPath, ["node_modules/vitest/vitest.mjs", "run"]);
run("backend tests", python, ["-m", "pytest", "-q"], { cwd: backend });
run("build", process.execPath, ["node_modules/next/dist/bin/next", "build"], { env: mockEnv });
run("smoke", process.execPath, ["scripts/smoke.mjs"], { env: mockEnv });

console.log("\nverify: all checks passed");
