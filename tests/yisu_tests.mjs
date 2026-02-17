import test from "node:test";
import assert from "node:assert/strict";
import {
  aggregateIssueCountsByUsername,
  sumCounts
} from "../js/about_stats_logic.mjs";
import { members } from "./test_members.mjs";

test("sanity check: true equals true", () => {
  assert.equal(true, true);
});

test("sanity check: numbers add correctly", () => {
  assert.equal(1 + 1, 2);
});

test("counts issue totals by issue author username", () => {
  const issues = [
    { author: { username: "BallmanLI" } },
    { author: { username: "BallmanLI" } },
    { author: { username: "davidrob" } },
    { author: { username: "outsider" } }
  ];

  const counts = aggregateIssueCountsByUsername(issues, members);
  assert.equal(counts["yisu-li"], 2);
  assert.equal(counts["david-robertson"], 1);
  assert.equal(counts["amanda-le"], 0);
});

test("sumCounts returns total value", () => {
  const total = sumCounts({ a: 3, b: 4, c: 1 });
  assert.equal(total, 8);
});

