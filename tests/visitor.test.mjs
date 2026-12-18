import test from "node:test";
import assert from "node:assert/strict";
import { isVisitorId, parseVisitorStats } from "../src/lib/visitor-data.ts";
import { createVisitorLimiter, readLimitedVisitorJson } from "../src/lib/visitor-server.ts";

test("visitor IDs and statistics are validated", () => {
  assert.equal(isVisitorId("123e4567-e89b-42d3-a456-426614174000"), true);
  assert.equal(isVisitorId("not-a-uuid"), false);
  assert.deepEqual(parseVisitorStats([{ online_visitors: "2", total_visits: 12 }]), { online: 2, visits: 12 });
  assert.equal(parseVisitorStats({ online_visitors: -1, total_visits: 3 }), null);
  assert.equal(parseVisitorStats(null), null);
});

test("request limit resets after its window and bounds stored keys", () => {
  const consume = createVisitorLimiter(2);
  assert.equal(consume("a", 2, 0), true);
  assert.equal(consume("a", 2, 1), true);
  assert.equal(consume("a", 2, 2), false);
  assert.equal(consume("b", 1, 2), true);
  assert.equal(consume("c", 1, 2), false);
  assert.equal(consume("c", 1, 60_001), true);
});

test("visitor request bodies have a size limit", async () => {
  const request = (body) => new Request("http://localhost/api/visitor", { method: "POST", body });
  assert.deepEqual(await readLimitedVisitorJson(request('{"sessionId":"example"}')), { sessionId: "example" });
  await assert.rejects(readLimitedVisitorJson(request("x".repeat(1025))), /too_large/);
  await assert.rejects(readLimitedVisitorJson(request("{")), SyntaxError);
});
