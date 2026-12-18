import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { setTimeout as delay } from "node:timers/promises";

const port = await new Promise((resolve, reject) => {
  const server = createServer();
  server.on("error", reject);
  server.listen(0, "127.0.0.1", () => {
    const address = server.address();
    server.close(() => resolve(address.port));
  });
});

const env = { ...process.env };
env.NEXT_PUBLIC_SUPABASE_URL = "";
env.SUPABASE_SERVICE_ROLE_KEY = "";
const server = spawn(process.execPath, [
  "node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port),
], { env, stdio: ["ignore", "pipe", "pipe"] });
let output = "";
server.stdout.on("data", (chunk) => { output += chunk; });
server.stderr.on("data", (chunk) => { output += chunk; });
let startError;
server.on("error", (error) => { startError = error; });
const base = `http://127.0.0.1:${port}`;

try {
  let ready = false;
  for (let attempt = 0; attempt < 100; attempt++) {
    if (startError || server.exitCode !== null) break;
    try {
      const response = await fetch(base, { signal: AbortSignal.timeout(1000) });
      if (response.ok) { ready = true; break; }
    } catch {}
    await delay(200);
  }
  assert.ok(ready, `Server did not start: ${startError ?? output}`);
  for (const path of ["/", "/projects/csmju2030", "/robots.txt", "/sitemap.xml", "/opengraph-image", "/twitter-image"]) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    if (path.endsWith("-image")) assert.match(response.headers.get("content-type") ?? "", /^image\//, path);
    await response.arrayBuffer();
  }
  const invalid = await fetch(base + "/api/visitor", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sessionId: "invalid" }),
  });
  assert.equal(invalid.status, 400);
  assert.equal((await fetch(base + "/api/visitor")).status, 503);
  console.log("Production smoke checks passed.");
} finally {
  server.kill();
}
