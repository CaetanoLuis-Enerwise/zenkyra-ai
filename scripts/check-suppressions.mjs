/**
 * Fails if source contains a suppression or a TypeScript `any`.
 * ESLint can be switched off with a disable comment; this scan cannot.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const self = path.join(root, "scripts", "check-suppressions.mjs");
const skipDirs = new Set([
  "node_modules",
  ".next",
  ".git",
  ".venv",
  "coverage",
  "__pycache__",
  ".ruff_cache",
  ".pytest_cache",
  "dist",
  "out",
]);

const commentMarkers = ["eslint-disable", "@ts-ignore", "@ts-expect-error", "@ts-nocheck"];
const pyMarkers = ["# noqa", "# type: ignore", "type: ignore"];
const anyPattern = /(?::\s*any\b|\bas\s+any\b|<[A-Za-z0-9_,\s]*\bany\b|\bany\[\]|\|\s*any\b|\bany\s*\|)/;

function walk(dir, acc) {
  for (const name of readdirSync(dir)) {
    if (skipDirs.has(name)) continue;
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) walk(p, acc);
    else acc.push(p);
  }
  return acc;
}

function stripTs(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/(^|[^:])\/\/.*$/gm, "$1")
    .replace(/`(?:\\[\s\S]|[^\\`])*`/g, " ")
    .replace(/'(?:\\.|[^'\\])*'/g, " ")
    .replace(/"(?:\\.|[^"\\])*"/g, " ");
}

const files = walk(root, []);
const problems = [];

for (const file of files) {
  if (file === self) continue;
  const ext = path.extname(file);
  const rel = path.relative(root, file);
  const text = readFileSync(file, "utf8");
  const lines = text.split(/\r?\n/);

  if ([".ts", ".tsx", ".js", ".jsx", ".mjs"].includes(ext)) {
    const stripped = stripTs(text).split(/\r?\n/);
    lines.forEach((line, i) => {
      for (const marker of commentMarkers) {
        if (line.includes(marker)) problems.push(`${rel}:${i + 1}: ${marker}`);
      }
      if ([".ts", ".tsx"].includes(ext) && anyPattern.test(stripped[i] ?? "")) {
        problems.push(`${rel}:${i + 1}: explicit any`);
      }
    });
  }

  if (ext === ".py") {
    lines.forEach((line, i) => {
      for (const marker of pyMarkers) {
        if (line.includes(marker)) problems.push(`${rel}:${i + 1}: ${marker}`);
      }
    });
  }
}

if (problems.length) {
  console.error("suppression scan failed:");
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}

console.log("suppression scan ok");
