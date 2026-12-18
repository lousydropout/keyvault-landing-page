import { test } from "node:test";
import assert from "node:assert/strict";
import { searchYears, universeYears } from "../src/components/search-time.ts";

test("default estimates agree with the mathematics paper", () => {
  const { classical, grover } = searchYears(1, 1e12);
  assert.equal(classical.toPrecision(3), "1.83e+57");
  assert.equal(grover.toPrecision(3), "4.23e+18");
  assert.equal(Math.round(grover / universeYears), 306843040);
});

test("partitioning a million ways saves a factor of a thousand with Grover", () => {
  const one = searchYears(1, 1e12);
  const many = searchYears(1e6, 1e12);
  assert.equal(Math.round(one.classical / many.classical), 1e6);
  assert.equal(Math.round(one.grover / many.grover), 1e3);
});

test("the shared speed control scales both times linearly", () => {
  const fast = searchYears(1e12, 1e18);
  const slow = searchYears(1e12, 1e12);
  assert.ok(fast.grover < universeYears && slow.grover > universeYears);
  for (const key of ["classical", "grover"]) {
    assert.equal(Math.round(slow[key] / fast[key]), 1e6);
  }
});

test("all slider combinations stay on the fixed logarithmic axis", () => {
  for (let m = 0; m <= 12; m++) {
    for (let s = 0; s <= 18; s++) {
      const { classical, grover } = searchYears(10 ** m, 10 ** s);
      assert.ok(1 < grover && grover < classical && classical < 1e70);
    }
  }
});
