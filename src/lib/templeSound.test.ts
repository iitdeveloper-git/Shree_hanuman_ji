import assert from "node:assert/strict";
import { test } from "node:test";
import { openingBells } from "./templeSound.ts";

test("bells: audible, never clip, start and end in silence", () => {
  const s = openingBells();
  const peak = s.reduce((p, v) => Math.max(p, Math.abs(v)), 0);
  assert.ok(peak > 0.1 && peak < 1, `peak ${peak}`);
  assert.ok(Math.abs(s[0]) < 0.001 && Math.abs(s[s.length - 1]) < 0.001);
});
