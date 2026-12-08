import test from "node:test";
import assert from "node:assert/strict";
import { canCloseOrphanMarketPair } from "../src/ws/marketSubscriptionPolicy.mjs";

test("last operation closes: focused market must remain subscribed", () => {
  assert.equal(canCloseOrphanMarketPair("EURUSD|M1", "EURUSD|M1", "EURUSD|M1", 0, true), false);
});
test("either focus owner protects a market during transitions", () => {
  assert.equal(canCloseOrphanMarketPair("EURUSD|M1", "", "EURUSD|M1", 0, true), false);
  assert.equal(canCloseOrphanMarketPair("EURUSD|M1", "EURUSD|M1", "", 0, true), false);
});
test("only an unpinned non-focused pair may close", () => {
  assert.equal(canCloseOrphanMarketPair("EURUSD|M1", "GBPUSD|M1", "GBPUSD|M1", 1, true), false);
  assert.equal(canCloseOrphanMarketPair("EURUSD|M1", "GBPUSD|M1", "GBPUSD|M1", 0, true), true);
  assert.equal(canCloseOrphanMarketPair("EURUSD|M1", "GBPUSD|M1", "GBPUSD|M1", 0, false), false);
});
