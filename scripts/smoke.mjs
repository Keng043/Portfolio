import assert from "node:assert/strict";
import { PROJECT_DETAILS } from "../src/data/projectDetails.ts";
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
  for (const path of ["/", "/robots.txt", "/sitemap.xml", "/opengraph-image", "/twitter-image"]) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    if (path.endsWith("-image")) assert.match(response.headers.get("content-type") ?? "", /^image\//, path);
    await response.arrayBuffer();
  }
  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  for (const project of PROJECT_DETAILS) {
    const path = "/projects/" + project.slug;
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.ok(html.includes("<h1") && html.includes(project.title), path);
    assert.ok(html.includes('rel="canonical"'), path + " canonical");
    assert.ok(sitemap.includes(path + "</loc>"), path + " sitemap");
    for (const image of project.images ?? []) {
      const asset = await fetch(new URL(image.src, base));
      assert.equal(asset.status, 200, image.src);
      await asset.arrayBuffer();
    }
  }
  assert.equal((await fetch(base + "/projects/not-a-project")).status, 404);
  const start = performance.now();
  await (await fetch(base)).arrayBuffer();
  console.log("Warm local homepage response: " + Math.round(performance.now() - start) + " ms");
  const invalid = await fetch(base + "/api/visitor", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sessionId: "invalid" }),
  });
  assert.equal(invalid.status, 400);
  assert.equal((await fetch(base + "/api/visitor")).status, 503);
  console.log("Production smoke checks passed.");
} finally {
  server.kill();
}
