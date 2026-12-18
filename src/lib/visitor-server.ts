import { createHmac, randomBytes } from "node:crypto";

const WINDOW_MS = 60_000;

export function createVisitorLimiter(maxKeys = 20_000) {
  const entries = new Map<string, { count: number; resetAt: number }>();
  return (key: string, limit: number, now = Date.now()) => {
    const existing = entries.get(key);
    if (existing && existing.resetAt > now) {
      if (existing.count >= limit) return false;
      existing.count++;
      return true;
    }
    if (!existing && entries.size >= maxKeys) {
      for (const [entryKey, entry] of entries) {
        if (entry.resetAt <= now) entries.delete(entryKey);
      }
      if (entries.size >= maxKeys) return false;
    }
    entries.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  };
}

const consume = createVisitorLimiter();
const addressSalt = randomBytes(32);

export function allowVisitorRequest(request: Request, method: "GET" | "POST", sessionId?: string) {
  if (!consume(`global:${method}`, 600)) return false;
  // Enable only behind a proxy that overwrites this header.
  if (process.env.VISITOR_TRUST_PROXY === "true") {
    const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    if (!address) return false;
    const key = createHmac("sha256", addressSalt).update(address).digest("hex");
    if (!consume(`address:${method}:${key}`, method === "GET" ? 60 : 20)) return false;
  }
  return !sessionId || consume(`session:${sessionId}`, 10);
}

export async function readLimitedVisitorJson(request: Request): Promise<unknown> {
  const maxBytes = 1024;
  const length = request.headers.get("content-length");
  if (length && Number(length) > maxBytes) throw new Error("too_large");
  if (!request.body) throw new Error("invalid");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      throw new Error("too_large");
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  return JSON.parse(new TextDecoder().decode(bytes)) as unknown;
}
