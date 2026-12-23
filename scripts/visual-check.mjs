import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const candidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
].filter(Boolean);
const chrome = candidates.find(existsSync);
assert.ok(chrome, "Set CHROME_PATH to the Chrome or Edge executable.");

const port = await new Promise((resolve, reject) => {
  const server = createServer();
  server.on("error", reject);
  server.listen(0, "127.0.0.1", () => {
    const address = server.address();
    server.close(() => resolve(address.port));
  });
});
const profile = mkdtempSync(join(tmpdir(), "portfolio-browser-"));
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], {
  windowsHide: true, stdio: "ignore",
});
const browser = spawn(chrome, [
  "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank",
], { windowsHide: true, stdio: ["ignore", "pipe", "pipe"] });
let browserOutput = "";
browser.stdout.on("data", (chunk) => { browserOutput += chunk; });
browser.stderr.on("data", (chunk) => { browserOutput += chunk; });
browser.on("error", (error) => { browserOutput += String(error); });
let socket;

async function waitFor(check, description) {
  for (let i = 0; i < 150; i++) {
    try { const result = await check(); if (result) return result; } catch {}
    await delay(200);
  }
  throw new Error(`Timed out waiting for ${description}. ${browserOutput}`);
}

try {
  const base = `http://127.0.0.1:${port}`;
  await waitFor(async () => (await fetch(base)).ok, "the production server");
  const debugPort = await waitFor(() => {
    const file = join(profile, "DevToolsActivePort");
    return existsSync(file) && readFileSync(file, "utf8").split("\n")[0];
  }, "the browser");
  const target = await (await fetch(`http://127.0.0.1:${debugPort}/json/new?about:blank`, { method: "PUT" })).json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let sequence = 0;
  const pending = new Map();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    const item = pending.get(message.id);
    if (!item) return;
    pending.delete(message.id);
    if (message.error) item.reject(new Error(message.error.message));
    else item.resolve(message.result);
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++sequence;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) => {
    const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  };
  await send("Page.enable");
  for (const [name, width, height, mobile] of [["desktop", 1440, 900, false], ["mobile", 390, 844, true]]) {
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile });
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    await send("Page.navigate", { url: base });
    await waitFor(() => evaluate("document.readyState === 'complete' && !!document.querySelector('.menu-toggle')"), name);
    await delay(700);
    const metrics = await evaluate(`({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      menu: getComputedStyle(document.querySelector('.menu-toggle')).display,
      links: getComputedStyle(document.querySelector('.topnav .links')).display,
      network: (() => { const r = document.querySelector('.network-wrap').getBoundingClientRect(); return { top: r.top, bottom: r.bottom }; })(),
      touchAction: getComputedStyle(document.querySelector('.network-wrap')).touchAction,
      reduced: matchMedia('(prefers-reduced-motion: reduce)').matches
    })`);
    assert.ok(metrics.scrollWidth <= metrics.width + 1, `${name}: horizontal overflow ${JSON.stringify(metrics)}`);
    assert.equal(metrics.reduced, true);
    assert.equal(metrics.menu === "none", !mobile);
    if (!mobile) {
      assert.ok(metrics.network.top >= 0 && metrics.network.bottom <= height, `Desktop network is clipped: ${JSON.stringify(metrics.network)}`);
    }
    if (mobile) {
      assert.equal(metrics.touchAction, "auto");
      await evaluate("document.querySelector('.neural-mobile-links summary').click()");
      const linkHeight = await evaluate("document.querySelector('.neural-mobile-links a').getBoundingClientRect().height");
      assert.ok(linkHeight >= 44, `Mobile project link height is ${linkHeight}`);
      assert.equal(metrics.links, "none");
      await evaluate("document.querySelector('.menu-toggle').click()");
      await waitFor(() => evaluate("document.querySelector('.menu-toggle').getAttribute('aria-expanded') === 'true'"), "open menu");
      const size = await evaluate("document.querySelector('.topnav .links a').getBoundingClientRect().height");
      assert.ok(size >= 44, `Mobile link height is ${size}`);
      await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape" });
      await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape" });
      await waitFor(() => evaluate("document.querySelector('.menu-toggle').getAttribute('aria-expanded') === 'false' && document.activeElement === document.querySelector('.menu-toggle')"), "menu focus return");
    }
    if (process.env.VISUAL_OUTPUT_DIR) {
      const image = await send("Page.captureScreenshot", { format: "png" });
      mkdirSync(process.env.VISUAL_OUTPUT_DIR, { recursive: true });
      writeFileSync(join(process.env.VISUAL_OUTPUT_DIR, `${name}.png`), Buffer.from(image.data, "base64"));
    }
    assert.equal(await evaluate("document.querySelectorAll('.neural-node').length"), 5);
    await evaluate("document.querySelector('.neural-node').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))");
    await waitFor(() => evaluate("!!document.querySelector('.neural-detail a')"), "network selection");
    await evaluate("document.querySelector('.neural-close').click()");
    if (!mobile) {
      const before = await evaluate("document.querySelector('.neural-node').getAttribute('transform')");
      const box = await evaluate("(() => { const r = document.querySelector('.neural-stage').getBoundingClientRect(); return { x: r.left + r.width * .12, y: r.top + r.height * .18 }; })()");
      await send("Input.dispatchMouseEvent", { type: "mousePressed", x: box.x, y: box.y, button: "left", clickCount: 1 });
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: box.x + 65, y: box.y + 20, button: "left", buttons: 1 });
      await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: box.x + 65, y: box.y + 20, button: "left", clickCount: 1 });
      const after = await evaluate("document.querySelector('.neural-node').getAttribute('transform')");
      assert.notEqual(after, before, "network drag rotates the 3D projection");
      await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
      await delay(200);
      const floating = await evaluate("document.querySelector('.neural-node').getAttribute('transform')");
      await delay(500);
      assert.notEqual(await evaluate("document.querySelector('.neural-node').getAttribute('transform')"), floating, "network floats automatically");
      await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    }
    const timing = await evaluate("(() => { const n = performance.getEntriesByType('navigation')[0]; return { dom: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd) }; })()");
    await evaluate("document.querySelector('.project-archive summary').click()");
    await waitFor(() => evaluate("document.querySelector('.project-archive').open"), "project archive");
    const cards = await evaluate("({ featured: document.querySelectorAll('.featured-project-card').length, archive: document.querySelectorAll('.project-index-item').length, width: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth })");
    assert.equal(cards.featured, 3);
    assert.equal(cards.archive, 7);
    assert.ok(cards.width <= cards.viewport + 1, name + " archive overflow");
    if (!mobile) {
      await evaluate("document.querySelector('.project-index-item').focus()");
      await send("Input.dispatchKeyEvent", { type: "keyDown", key: "ArrowDown", code: "ArrowDown" });
      await send("Input.dispatchKeyEvent", { type: "keyUp", key: "ArrowDown", code: "ArrowDown" });
      await waitFor(() => evaluate("document.activeElement === document.querySelectorAll('.project-index-item')[1]"), "archive keyboard navigation");
    }
    await send("Page.navigate", { url: base + "/projects/phantom-trace" });
    await waitFor(() => evaluate("location.pathname === '/projects/phantom-trace' && document.readyState === 'complete' && !!document.querySelector('.architecture-flow button')"), "architecture page");
    await delay(500);
    await evaluate("document.querySelectorAll('.architecture-flow button')[1].click()");
    await waitFor(() => evaluate("document.querySelectorAll('.architecture-flow button')[1].getAttribute('aria-pressed') === 'true'"), "architecture selection");
    const architectureWidth = await evaluate("({ width: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth })");
    assert.ok(architectureWidth.width <= architectureWidth.viewport + 1, name + " architecture overflow");
    await send("Page.navigate", { url: base + "/projects/ai-security-agent" });
    await waitFor(() => evaluate("location.pathname === '/projects/ai-security-agent' && document.readyState === 'complete' && !!document.querySelector('.report-preview details')"), "report page");
    await evaluate("document.querySelector('.report-preview summary').click()");
    assert.equal(await evaluate("document.querySelectorAll('.report-preview li').length"), 3);
    const reportWidth = await evaluate("({ width: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth })");
    assert.ok(reportWidth.width <= reportWidth.viewport + 1, name + " report overflow");
    console.log(`${name} viewport checks passed. Local navigation: ${timing.dom} ms DOM, ${timing.load} ms load.`);
  }
} finally {
  socket?.close();
  browser.kill();
  server.kill();
  await delay(500);
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 300 }); } catch {}
}
