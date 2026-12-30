const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

const hits = new Map<string, number[]>();

/** Records a request for `key` and returns whether it is within the limit. */
// shortcut: counts live in this server instance's memory, move to a shared store or the host's
// firewall rate limiting when traffic spans several instances.
export function allowRequest(key: string, now = Date.now()): boolean {
  for (const [k, times] of hits) {
    if (now - times[times.length - 1] >= WINDOW_MS) hits.delete(k);
  }
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) return false;
  hits.set(key, [...recent, now]);
  return true;
}
