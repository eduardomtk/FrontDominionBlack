export const BACKGROUND_LIMIT_MS = 5 * 60 * 1000;
export const MAX_QUOTE_AGE_MS = 10000;

export function maySuspendFeed(activeCount, pending) {
  return activeCount === 0 && !pending;
}

export function requiresReload(elapsedMs) {
  return Number.isFinite(elapsedMs) && elapsedMs >= BACKGROUND_LIMIT_MS;
}

export function isFreshTick(tick, now) {
  if (!tick || tick.bid == null || !Number.isFinite(Number(tick.bid)) || Number(tick.bid) <= 0) return false;
  const raw = Number(tick.time ?? tick.serverTime ?? tick.t);
  const ms = raw < 1e12 ? raw * 1000 : raw;
  return Number.isFinite(ms) && ms > 0 && Number.isFinite(now) && Math.abs(now - ms) <= MAX_QUOTE_AGE_MS;
}
