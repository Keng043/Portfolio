import test from "node:test";
import assert from "node:assert/strict";
import { getSiteUrl } from "../src/lib/site-url.ts";

test("site URL uses the default or configured origin", () => {
  const original = process.env.SITE_URL;
  try {
    delete process.env.SITE_URL;
    assert.equal(getSiteUrl().origin, "https://keng-portfolio-theta.vercel.app");
    process.env.SITE_URL = "https://example.com/path";
    assert.equal(getSiteUrl().origin, "https://example.com");
    for (const value of ["invalid", "ftp://example.com", "https://user:pass@example.com"]) {
      process.env.SITE_URL = value;
      assert.throws(() => getSiteUrl(), /SITE_URL/);
    }
  } finally {
    if (original === undefined) delete process.env.SITE_URL;
    else process.env.SITE_URL = original;
  }
});
