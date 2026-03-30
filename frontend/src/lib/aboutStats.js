export function normalizeUsername(value) {
  return String(value || "").trim().toLowerCase();
}

function normalizeText(value) {
  return String(value || "").trim().toLowerCase();
}

export function buildUsernameMap(members) {
  return Object.fromEntries(
    members.map((member) => [normalizeUsername(member.username), member.key])
  );
}

export function aggregateCommitCountsByUsername(events, members) {
  const usernameToKey = buildUsernameMap(members);
  const counts = Object.fromEntries(members.map((member) => [member.key, 0]));

  events.forEach((eventItem) => {
    const username = normalizeUsername(
      eventItem?.author?.username || eventItem?.author_username
    );
    const key = usernameToKey[username];
    if (!key) {
      return;
    }

    const commitCount = Number(eventItem?.push_data?.commit_count || 0);
    const commitTitle = String(eventItem?.push_data?.commit_title || "").trim();
    const isMergeTitle = /^merge\b/i.test(commitTitle);
    const normalizedCommitCount = Number.isFinite(commitCount) ? commitCount : 0;
    counts[key] += Math.max(normalizedCommitCount - (isMergeTitle ? 1 : 0), 0);
  });

  return counts;
}

function isMergeCommit(commit) {
  const title = normalizeText(commit?.title || commit?.message);
  const parentCount = Array.isArray(commit?.parent_ids) ? commit.parent_ids.length : 0;
  return parentCount > 1 || /^merge\b/.test(title);
}

function buildAuthorMap(members) {
  const pairs = [];

  members.forEach((member) => {
    pairs.push([normalizeText(member.name), member.key]);
    pairs.push([normalizeText(member.username), member.key]);

    const aliases = Array.isArray(member.aliases) ? member.aliases : [];
    aliases.forEach((alias) => {
      pairs.push([normalizeText(alias), member.key]);
    });
  });

  return Object.fromEntries(pairs.filter(([value]) => value.length > 0));
}

export function aggregateCommitCountsFromMain(commits, members) {
  const authorToKey = buildAuthorMap(members);
  const counts = Object.fromEntries(members.map((member) => [member.key, 0]));
  const seenCommitIds = new Set();

  commits.forEach((commit) => {
    const commitId = String(commit?.id || "").trim();
    if (!commitId || seenCommitIds.has(commitId) || isMergeCommit(commit)) {
      return;
    }
    seenCommitIds.add(commitId);

    const authorName = normalizeText(commit?.author_name);
    const authorKey = authorToKey[authorName];
    if (!authorKey) {
      return;
    }

    counts[authorKey] += 1;
  });

  return counts;
}

export function aggregateIssueCountsByUsername(issues, members) {
  const usernameToKey = buildUsernameMap(members);
  const counts = Object.fromEntries(members.map((member) => [member.key, 0]));

  issues.forEach((issue) => {
    const username = normalizeUsername(issue?.author?.username);
    const key = usernameToKey[username];
    if (!key) {
      return;
    }
    counts[key] += 1;
  });

  return counts;
}

export function sumCounts(counts) {
  return Object.values(counts).reduce((sum, value) => sum + Number(value || 0), 0);
}

export function countUnitTestsInSource(sourceText) {
  return countJavaScriptUnitTestsInSource(sourceText);
}

export function aggregateUnitTestCountsByMember(memberSources, members) {
  const counts = Object.fromEntries(members.map((member) => [member.key, 0]));

  members.forEach((member) => {
    counts[member.key] = countUnitTestsInSource(memberSources[member.key] || "");
  });

  return counts;
}

export function buildGitLabRawFileUrl(projectPath, filePath, ref = "main") {
  return `https://gitlab.com/api/v4/projects/${projectPath}/repository/files/${encodeURIComponent(filePath)}/raw?ref=${encodeURIComponent(ref)}`;
}

export function buildGitLabBlameUrl(projectPath, filePath, ref = "main") {
  return `https://gitlab.com/api/v4/projects/${projectPath}/repository/files/${encodeURIComponent(filePath)}/blame?ref=${encodeURIComponent(ref)}`;
}

export function isRepositoryUnitTestFile(filePath) {
  return (
    /^backend\/tests\/test[^/]+\.py$/i.test(filePath) ||
    /^tests\/[^/]+\.(mjs|js|jsx|ts|tsx)$/i.test(filePath)
  );
}

function initialJavaScriptScannerState() {
  return {
    inBlockComment: false,
    inSingleQuote: false,
    inDoubleQuote: false,
    inTemplateString: false
  };
}

function stripJavaScriptStringsAndComments(line, state) {
  let sanitized = "";

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    const nextChar = line[index + 1];

    if (state.inBlockComment) {
      if (char === "*" && nextChar === "/") {
        state.inBlockComment = false;
        sanitized += "  ";
        index += 1;
      } else {
        sanitized += " ";
      }
      continue;
    }

    if (state.inSingleQuote) {
      if (char === "\\") {
        sanitized += "  ";
        index += 1;
      } else {
        if (char === "'") {
          state.inSingleQuote = false;
        }
        sanitized += " ";
      }
      continue;
    }

    if (state.inDoubleQuote) {
      if (char === "\\") {
        sanitized += "  ";
        index += 1;
      } else {
        if (char === "\"") {
          state.inDoubleQuote = false;
        }
        sanitized += " ";
      }
      continue;
    }

    if (state.inTemplateString) {
      if (char === "\\") {
        sanitized += "  ";
        index += 1;
      } else {
        if (char === "`") {
          state.inTemplateString = false;
        }
        sanitized += " ";
      }
      continue;
    }

    if (char === "/" && nextChar === "/") {
      break;
    }

    if (char === "/" && nextChar === "*") {
      state.inBlockComment = true;
      sanitized += "  ";
      index += 1;
      continue;
    }

    if (char === "'") {
      state.inSingleQuote = true;
      sanitized += " ";
      continue;
    }

    if (char === "\"") {
      state.inDoubleQuote = true;
      sanitized += " ";
      continue;
    }

    if (char === "`") {
      state.inTemplateString = true;
      sanitized += " ";
      continue;
    }

    sanitized += char;
  }

  return sanitized;
}

export function countJavaScriptUnitTestsInSource(sourceText) {
  const source = String(sourceText || "");
  const lines = source.split(/\r?\n/);
  const state = initialJavaScriptScannerState();
  let total = 0;

  lines.forEach((line) => {
    const sanitized = stripJavaScriptStringsAndComments(line, state);
    if (/^\s*(test|it)\s*\(/.test(sanitized)) {
      total += 1;
    }
  });

  return total;
}

export function countPythonUnitTestsInSource(sourceText) {
  const source = String(sourceText || "");
  return source
    .split(/\r?\n/)
    .filter((line) => /^\s*def\s+test_[A-Za-z0-9_]*\s*\(/.test(line))
    .length;
}

function flattenBlameLines(blameRanges) {
  const lines = [];

  blameRanges.forEach((range) => {
    const authorName =
      range?.commit?.author_name ||
      range?.commit?.committer_name ||
      "";

    (range?.lines || []).forEach((line) => {
      lines.push({ text: line, authorName });
    });
  });

  return lines;
}

function resolveAuthorKey(authorMap, authorName) {
  return authorMap[normalizeText(authorName)] || null;
}

function countJavaScriptTestsByAuthor(blameRanges, authorMap) {
  const counts = {};
  const state = initialJavaScriptScannerState();

  flattenBlameLines(blameRanges).forEach((line) => {
    const sanitized = stripJavaScriptStringsAndComments(line.text, state);
    if (!/^\s*(test|it)\s*\(/.test(sanitized)) {
      return;
    }

    const authorKey = resolveAuthorKey(authorMap, line.authorName);
    if (!authorKey) {
      return;
    }
    counts[authorKey] = (counts[authorKey] || 0) + 1;
  });

  return counts;
}

function countPythonTestsByAuthor(blameRanges, authorMap) {
  const counts = {};

  flattenBlameLines(blameRanges).forEach((line) => {
    if (!/^\s*def\s+test_[A-Za-z0-9_]*\s*\(/.test(line.text)) {
      return;
    }

    const authorKey = resolveAuthorKey(authorMap, line.authorName);
    if (!authorKey) {
      return;
    }
    counts[authorKey] = (counts[authorKey] || 0) + 1;
  });

  return counts;
}

export function aggregateUnitTestCountsFromBlameFiles(blameFiles, members) {
  const authorMap = buildAuthorMap(members);
  const counts = Object.fromEntries(members.map((member) => [member.key, 0]));

  blameFiles.forEach(({ path, blame }) => {
    const fileCounts = path.endsWith(".py")
      ? countPythonTestsByAuthor(blame, authorMap)
      : countJavaScriptTestsByAuthor(blame, authorMap);

    Object.entries(fileCounts).forEach(([memberKey, value]) => {
      counts[memberKey] += value;
    });
  });

  return counts;
}

export async function fetchRepositoryUnitTestPaths(projectPath, ref = "main") {
  const projectApiBase = `https://gitlab.com/api/v4/projects/${projectPath}`;
  const [rootTests, backendTests] = await Promise.all([
    fetchAllPages(`${projectApiBase}/repository/tree?path=tests&ref=${encodeURIComponent(ref)}`),
    fetchAllPages(`${projectApiBase}/repository/tree?path=backend/tests&ref=${encodeURIComponent(ref)}`)
  ]);

  return [...rootTests, ...backendTests]
    .filter((entry) => entry?.type === "blob" && isRepositoryUnitTestFile(entry.path))
    .map((entry) => entry.path)
    .sort();
}

export async function fetchUnitTestBlameFiles(projectPath, ref = "main") {
  const paths = await fetchRepositoryUnitTestPaths(projectPath, ref);
  const files = await Promise.all(
    paths.map(async (path) => {
      const response = await fetch(buildGitLabBlameUrl(projectPath, path, ref));
      if (!response.ok) {
        return null;
      }
      return {
        path,
        blame: await response.json()
      };
    })
  );

  return files.filter(Boolean);
}

export async function fetchAllPages(url) {
  const allItems = [];
  let page = 1;

  while (true) {
    const response = await fetch(
      `${url}${url.includes("?") ? "&" : "?"}per_page=100&page=${page}`
    );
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
