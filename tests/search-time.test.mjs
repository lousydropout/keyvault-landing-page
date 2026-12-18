import { test } from "node:test";
import assert from "node:assert/strict";
import {
  searchYears,
  universeYears,
  electricityCost,
  regions,
  searchPresets,
} from "../src/components/search-time.ts";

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

test("hardware scales retain fractional teraflops and count the GPUs once", () => {
  const [base, ps5, dgx] = searchPresets;
  assert.equal(base.stepsPerSecond, 1e12);
  assert.equal(ps5.stepsPerSecond * ps5.machines, 10.3e12);
  assert.equal(dgx.stepsPerSecond * dgx.machines, 536e12);
  assert.equal(dgx.watts * dgx.machines, 10200);
});

test("regional fleets use whole servers that fit in a leap year's electricity sales", () => {
  assert.deepEqual(
    regions.map((r) => r.servers),
    [238257, 2742476, 44369685],
  );
  for (const r of regions) {
    assert.equal(r.machines, r.servers * 8);
    const wattHours = r.salesMWh * 1e6;
    const perServer = 8784 * 10200;
    assert.ok(r.servers * perServer <= wattHours);
    assert.ok((r.servers + 1) * perServer > wattHours);
  }
});

test("watts and cents per kWh become dollars for the fleet and the whole run", () => {
  assert.deepEqual(electricityCost(4, 2, 250, 50), {
    hourly: 0.5,
    annually: 4383,
    total: 8766,
  });
  assert.equal(electricityCost(3, 45, 1000, 0).total, 0);
  assert.equal(
    electricityCost(8, 1, 1275, 12.94).annually.toFixed(2),
    "11570.07",
  );
});

test("more identical machines at one tariff change only the quantum energy budget", () => {
  const cost = (n) => {
    const times = searchYears(n, 1e12);
    return ["classical", "grover"].map(
      (k) => electricityCost(n, times[k], 200, 12.94).total,
    );
  };
  const [c, q] = cost(1);
  const [c2, q2] = cost(100);
  assert.ok(Math.abs(c2 / c - 1) < 1e-12);
  assert.ok(Math.abs(q2 / q - 10) < 1e-12);
});
