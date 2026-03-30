import test from "node:test";
import assert from "node:assert/strict";
import {
  aggregateUnitTestCountsFromBlameFiles,
  countJavaScriptUnitTestsInSource,
  countPythonUnitTestsInSource,
  aggregateIssueCountsByUsername,
  sumCounts
} from "../js/about_stats_logic.mjs";
import { members } from "./test_members.mjs";

test("sanity check: true equals true", () => {
  assert.equal(true, true);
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

test("countJavaScriptUnitTestsInSource ignores test-like text inside template strings", () => {
  const source = [
    "test('real one', () => {});",
    "const sample = `",
    "test('fake two', () => {});",
    "`;",
    "it('real three', () => {});"
  ].join("\n");

  assert.equal(countJavaScriptUnitTestsInSource(source), 2);
});

test("countPythonUnitTestsInSource counts pytest-style functions", () => {
  const source = [
    "def helper():",
    "    pass",
    "",
    "def test_first_case():",
    "    assert True",
    "",
    "def test_second_case(client):",
    "    assert client is not None"
  ].join("\n");

  assert.equal(countPythonUnitTestsInSource(source), 2);
});

test("aggregateUnitTestCountsFromBlameFiles counts JS and Python tests by author", () => {
  const blameFiles = [
    {
      path: "tests/example_tests.mjs",
      blame: [
        {
          commit: { author_name: "Yisu Li" },
          lines: ["test('one', () => {});", "const value = 1;"]
        },
        {
          commit: { author_name: "David Robertson" },
          lines: ["it('two', () => {});"]
        }
      ]
    },
    {
      path: "backend/tests/test_example.py",
      blame: [
        {
          commit: { author_name: "Yisu Li" },
          lines: ["def test_python_case():", "    assert True"]
        }
      ]
    }
  ];

  const counts = aggregateUnitTestCountsFromBlameFiles(blameFiles, [
    { key: "yisu-li", username: "BallmanLI", name: "Yisu Li", aliases: ["Yisu Li"] },
    { key: "david-robertson", username: "davidrob", name: "David Robertson", aliases: ["David Robertson"] }
  ]);

  assert.equal(counts["yisu-li"], 2);
  assert.equal(counts["david-robertson"], 1);
});
