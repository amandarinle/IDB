import test from "node:test";
import assert from "node:assert/strict";
import {
  aggregateCommitCountsByUsername,
  countUnitTestsInSource
} from "../js/about_stats_logic.mjs";
import { members } from "./test_members.mjs";

// --- Search URL builder ---
function buildSearchUrl(base, query) {
  return `${base}/restaurants?search=${encodeURIComponent(query)}`;
}

// --- Search param builder ---
function buildSearchParams(search, filterCuisine, filterCity, sortBy, sortOrder, page, perPage) {
  const params = new URLSearchParams();
  params.set("page", page);
  params.set("per_page", perPage);
  if (search) params.set("search", search);
  if (filterCuisine) params.set("cuisine", filterCuisine);
  if (filterCity) params.set("city", filterCity);
  if (sortBy) params.set("sort_by", sortBy);
  if (sortOrder) params.set("sort_order", sortOrder);
  return params.toString();
}

// --- Highlight renderer ---
function renderHighlight(segments) {
  return segments.map((seg) => (seg.match ? `<mark>${seg.text}</mark>` : seg.text)).join("");
}

test("buildSearchUrl includes search term", () => {
  const url = buildSearchUrl("http://localhost:5001/api", "mexican");
  assert.ok(url.includes("search=mexican"));
});

test("buildSearchUrl encodes spaces", () => {
  const url = buildSearchUrl("http://localhost:5001/api", "mexican food");
  assert.ok(url.includes("mexican%20food") || url.includes("mexican+food"));
});

test("buildSearchParams includes search", () => {
  const params = buildSearchParams("mexican", "", "", "name", "asc", 1, 9);
  assert.ok(params.includes("search=mexican"));
});

test("buildSearchParams includes cuisine filter", () => {
  const params = buildSearchParams("", "Mexican", "", "name", "asc", 1, 9);
  assert.ok(params.includes("cuisine=Mexican"));
});

test("buildSearchParams includes city filter", () => {
  const params = buildSearchParams("", "", "Austin", "name", "asc", 1, 9);
  assert.ok(params.includes("city=Austin"));
});

test("buildSearchParams includes sort_by", () => {
  const params = buildSearchParams("", "", "", "city", "asc", 1, 9);
  assert.ok(params.includes("sort_by=city"));
});

test("buildSearchParams includes sort_order desc", () => {
  const params = buildSearchParams("", "", "", "name", "desc", 1, 9);
  assert.ok(params.includes("sort_order=desc"));
});

test("buildSearchParams includes pagination", () => {
  const params = buildSearchParams("", "", "", "name", "asc", 2, 9);
  assert.ok(params.includes("page=2"));
  assert.ok(params.includes("per_page=9"));
});

test("renderHighlight wraps matched segments in mark tags", () => {
  const segments = [
    { text: "Austin ", match: false },
    { text: "Mexican", match: true },
    { text: " House", match: false }
  ];
  const result = renderHighlight(segments);
  assert.ok(result.includes("<mark>Mexican</mark>"));
});

test("renderHighlight returns plain text when no matches", () => {
  const segments = [{ text: "No match here", match: false }];
  const result = renderHighlight(segments);
  assert.equal(result, "No match here");
  assert.ok(!result.includes("<mark>"));
});

test("renderHighlight handles multiple matches", () => {
  const segments = [
    { text: "Austin", match: true },
    { text: " ", match: false },
    { text: "Mexican", match: true }
  ];
  const result = renderHighlight(segments);
  assert.ok(result.includes("<mark>Austin</mark>"));
  assert.ok(result.includes("<mark>Mexican</mark>"));
});

test("aggregateCommitCountsByUsername returns object", () => {
  const commits = [{ author_name: "Amanda Le" }];
  const result = aggregateCommitCountsByUsername(commits, members);
  assert.ok(typeof result === "object");
});

test("countUnitTestsInSource counts test() calls", () => {
  const src = `test("one", () => {});\ntest("two", () => {});`;
  const count = countUnitTestsInSource(src);
  assert.equal(count, 2);
});

