export type VisitorStats = { online: number; visits: number };

export function isVisitorId(value: unknown): value is string {
  return typeof value === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export function parseVisitorStats(value: unknown): VisitorStats | null {
  const row = Array.isArray(value) ? value[0] : value;
  if (!row || typeof row !== "object") return null;
  const { online_visitors, total_visits } = row as Record<string, unknown>;
  const count = (input: unknown) => {
    if (typeof input !== "number" && !(typeof input === "string" && /^\d+$/.test(input))) return null;
    const number = Number(input);
    return Number.isSafeInteger(number) && number >= 0 ? number : null;
  };
  const online = count(online_visitors);
  const visits = count(total_visits);
  return online === null || visits === null ? null : { online, visits };
}
