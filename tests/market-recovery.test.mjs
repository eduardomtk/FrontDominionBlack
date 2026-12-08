import test from "node:test";
import assert from "node:assert/strict";
import { BACKGROUND_LIMIT_MS, maySuspendFeed, isFreshTick, requiresReload } from "../src/hooks/marketRecoveryPolicy.mjs";

test("five-minute threshold is inclusive", () => {
  assert.equal(requiresReload(BACKGROUND_LIMIT_MS - 1), false);
  assert.equal(requiresReload(BACKGROUND_LIMIT_MS), true);
  assert.equal(requiresReload(NaN), false);
});

test("never suspend with active or pending operations", () => {
  assert.equal(maySuspendFeed(0, false), true);
  assert.equal(maySuspendFeed(1, false), false);
  assert.equal(maySuspendFeed(0, true), false);
  assert.equal(maySuspendFeed(undefined, false), false);
});

test("fresh quote checks timestamp units and rejects replay or invalid prices", () => {
  const now = 1760000000000;
  assert.equal(isFreshTick({ bid: 1.2, time: now / 1000 }, now), true);
  assert.equal(isFreshTick({ bid: 1.2, time: now - 10000 }, now), true);
  assert.equal(isFreshTick({ bid: 1.2, time: now - 10001 }, now), false);
  assert.equal(isFreshTick({ bid: 1.2, time: now + 10001 }, now), false);
  assert.equal(isFreshTick({ bid: null, time: now }, now), false);
  assert.equal(isFreshTick({ bid: 1.2, time: null }, now), false);
});
