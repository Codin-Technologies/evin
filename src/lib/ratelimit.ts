const store = new Map<string, number[]>();
/** Returns true when the key has exceeded `limit` hits inside `windowMs`. In-memory: per server instance. */
export function limited(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (store.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now); store.set(key, recent);
  return recent.length > limit;
}
export function resetLimit(key: string) { store.delete(key); }
