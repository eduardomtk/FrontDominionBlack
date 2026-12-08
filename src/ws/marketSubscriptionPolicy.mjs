// A trade pin and the chart's focus are separate owners of a market feed.
export function canCloseOrphanMarketPair(key, focusKey, managerKey, pinCount, exists) {
  return Boolean(key && exists && pinCount === 0 && key !== focusKey && key !== managerKey);
}
