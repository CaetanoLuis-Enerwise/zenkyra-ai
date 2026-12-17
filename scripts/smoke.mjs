/**
 * Production-server smoke for mock mode (NEXT_PUBLIC_API_URL unset at build time).
 * Prints status and a matched marker for each key route.
 */
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.env.SMOKE_PORT || 3456);
const base = `http://127.0.0.1:${port}`;

const routes = [
  { path: "/", status: 200, marker: "digital workforce" },
  { path: "/privacidade", status: 200, marker: "Política de privacidade" },
  { path: "/overview", status: 200, marker: "Demo data" },
  { path: "/knowledge", status: 200, marker: "Knowledge Hub" },
  { path: "/billing", status: 200, marker: "Billing" },
  { path: "/login", status: 404, marker: "page not found" },
  { path: "/set-password", status: 404, marker: "page not found" },
];

function startServer() {
  const env = { ...process.env };
  delete env.NEXT_PUBLIC_API_URL;
  const child = spawn(path.join(root, "node_modules", ".bin", "next"), ["start", "-H", "127.0.0.1", "-p", String(port)], {
    cwd: root,
    env,
    stdio: ["ignore", "pipe", "pipe"],
  });
  let logs = "";
  child.stdout.on("data", (chunk) => {
    logs += chunk.toString();
  });
  child.stderr.on("data", (chunk) => {
    logs += chunk.toString();
  });
  return { child, logs: () => logs };
}

async function waitUntilReady(child, logs) {
  const deadline = Date.now() + 45_000;
  let lastError = "no response";
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`next start exited ${child.exitCode}\n${logs()}`);
    }
    try {
      const res = await fetch(base, { redirect: "manual", signal: AbortSignal.timeout(2000) });
      if (res.status) return;
      lastError = `status ${res.status}`;
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`next start did not accept connections on ${base} (${lastError})\n${logs()}`);
}

async function check(route) {
  const res = await fetch(`${base}${route.path}`, {
    redirect: "manual",
    signal: AbortSignal.timeout(15000),
  });
  const body = await res.text();
  const ok = res.status === route.status && body.includes(route.marker);
  const flag = ok ? "ok" : "FAIL";
  console.log(`smoke ${flag}  GET ${route.path}  ${res.status} (want ${route.status})  ${route.marker}`);
  if (!ok && !body.includes(route.marker)) {
    console.log(`  body did not include marker; first 180 chars: ${body.slice(0, 180).replace(/\s+/g, " ")}`);
  }
  return ok;
}

const server = startServer();
let failed = false;
try {
  await waitUntilReady(server.child, server.logs);
  for (const route of routes) {
    if (!(await check(route))) failed = true;
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  failed = true;
} finally {
  server.child.kill("SIGTERM");
  await new Promise((r) => setTimeout(r, 200));
  if (server.child.exitCode === null) server.child.kill("SIGKILL");
}

if (failed) process.exit(1);
console.log("smoke ok");
