import {performance} from "node:perf_hooks";
import {assert, it, vi} from "vitest";
import {now} from "d3-timer";
import {assertInRange} from "./asserts.js";

it("now() returns the same time when called repeatedly", () => {
  const then = now();
  assert(then > 0);
  assert.strictEqual(now(), then);
});

it("now() caches a frame that starts at zero", () => {
  const clock = vi.spyOn(performance, "now").mockReturnValueOnce(0).mockReturnValueOnce(1);
  try {
    assert.strictEqual(now(), 0);
    assert.strictEqual(now(), 0);
  } finally {
    clock.mockRestore();
  }
});

it("now() returns a different time when called after a timeout", () => new Promise(end => {
  const then = now();
  assert(then > 0);
  setTimeout(() => {
    assertInRange(now() - then, 50 - 10, 50 + 10);
    end();
  }, 50);
}));
