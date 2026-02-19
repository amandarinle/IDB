import test from "node:test";
import assert from "node:assert/strict";
import {
  aggregateCommitCountsFromMain,
  sumCounts
} from "../js/about_stats_logic.mjs";

const GITLAB_PROJECT_PATH = "amandaxle2024%2Fcs373-spring-2025-53380_10";
const GITLAB_API_BASE = `https://gitlab.com/api/v4/projects/${GITLAB_PROJECT_PATH}`;

const members = [
  { name: "Amanda Le", key: "amanda-le", username: "amandaxle2024", aliases: ["amandarinle", "Amanda Le"] },
  { name: "Yisu Li", key: "yisu-li", username: "BallmanLI", aliases: ["wscsnan", "YisuLI", "Yisu Li"] },
  { name: "Manushri Malkapurapu", key: "manushri-malkapurapu", username: "manushribm", aliases: ["Manushri Malkapurapu"] },
  { name: "David Robertson", key: "david-robertson", username: "davidrob", aliases: ["Mark Robertson", "David Robertson"] }
];

async function fetchAllPages(url) {
  const allItems = [];
  let page = 1;

  while (true) {
    const response = await fetch(`${url}${url.includes("?") ? "&" : "?"}per_page=100&page=${page}`);
    if (!response.ok) {
      throw new Error(`GitLab request failed: ${response.status}`);
    }

    const items = await response.json();
    if (!Array.isArray(items)) {
      break;
    }

    allItems.push(...items);

    const nextPage = response.headers.get("x-next-page");
    if (!nextPage) {
      break;
    }
    page = Number(nextPage);
  }

  return allItems;
}

test("manual check: print per-member commit counts from main", async () => {
  const commits = await fetchAllPages(`${GITLAB_API_BASE}/repository/commits?ref_name=main`);
  const commitCounts = aggregateCommitCountsFromMain(commits, members);

  console.log("\nCommit counts on main (merge commits excluded):");
  console.table(commitCounts);
  console.log("Total:", sumCounts(commitCounts));

  assert.ok(Array.isArray(commits));
  assert.ok(sumCounts(commitCounts) >= 0);
});
