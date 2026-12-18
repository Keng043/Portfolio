import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";

test("visitor SQL counts sessions once and expires online status", async () => {
  const db = new PGlite();
  try {
    await db.exec("create role anon; create role authenticated; create role service_role;");
    const migration = await readFile(new URL("../supabase/portfolio_visitors.sql", import.meta.url), "utf8");
    await db.exec(migration);
    await db.exec(migration);
    const first = "123e4567-e89b-42d3-a456-426614174000";
    const second = "123e4567-e89b-42d3-a456-426614174001";
    await db.exec("set role service_role");
    await db.query("select public.portfolio_touch_visitor($1)", [first]);
    await db.query("select public.portfolio_touch_visitor($1)", [first]);
    await db.query("select public.portfolio_touch_visitor($1)", [second]);
    const stats = async () => (await db.query("select * from public.portfolio_visitor_stats()")).rows[0];
    assert.equal(Number((await stats()).total_visits), 2);
    assert.equal(Number((await stats()).online_visitors), 2);
    await db.exec("reset role");
    await db.query("update public.portfolio_visitor_sessions set last_seen = now() - interval '2 minutes' where session_id = $1", [first]);
    await db.exec("set role service_role");
    assert.equal(Number((await stats()).online_visitors), 1);
    await db.query("select public.portfolio_touch_visitor($1)", [first]);
    assert.equal(Number((await stats()).online_visitors), 2);
    assert.equal(Number((await stats()).total_visits), 2);
    await db.exec("reset role; set role anon");
    await assert.rejects(db.query("select * from public.portfolio_visitor_stats()"));
    await assert.rejects(db.query("select * from public.portfolio_visitor_sessions"));
  } finally {
    await db.close();
  }
});
