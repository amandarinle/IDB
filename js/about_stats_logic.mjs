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
    const isMergeCommit = /^merge\b/i.test(commitTitle);
    const normalizedCommitCount = Number.isFinite(commitCount) ? commitCount : 0;
    const adjustedCommitCount = Math.max(
      normalizedCommitCount - (isMergeCommit ? 1 : 0),
      0
    );
    counts[key] += adjustedCommitCount;
  });

  return counts;
}

function isMergeCommit(commit) {
  const title = normalizeText(commit?.title || commit?.message);
  const parentCount = Array.isArray(commit?.parent_ids)
    ? commit.parent_ids.length
    : 0;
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
    if (!commitId || seenCommitIds.has(commitId)) {
      return;
    }
    seenCommitIds.add(commitId);

    if (isMergeCommit(commit)) {
      return;
    }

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
  const source = String(sourceText || "");
  const lines = source.split(/\r?\n/);
  let total = 0;
  let inBlockComment = false;

  lines.forEach((rawLine) => {
    let line = rawLine;

    if (inBlockComment) {
      const blockEnd = line.indexOf("*/");
      if (blockEnd === -1) {
        return;
      }
      line = line.slice(blockEnd + 2);
      inBlockComment = false;
    }

    while (true) {
      const blockStart = line.indexOf("/*");
      if (blockStart === -1) {
        break;
      }
      const blockEnd = line.indexOf("*/", blockStart + 2);
      if (blockEnd === -1) {
        line = line.slice(0, blockStart);
        inBlockComment = true;
        break;
      }
      line = line.slice(0, blockStart) + line.slice(blockEnd + 2);
    }

    const inlineCommentIndex = line.indexOf("//");
    if (inlineCommentIndex !== -1) {
      line = line.slice(0, inlineCommentIndex);
    }

    const trimmed = line.trim();
    if (!trimmed) {
      return;
    }

    if (/\b(test|it)\s*\(/.test(trimmed)) {
      total += 1;
    }
  });

  return total;
}

export function aggregateUnitTestCountsByMember(memberSources, members) {
  const counts = Object.fromEntries(members.map((member) => [member.key, 0]));

  members.forEach((member) => {
    const text = memberSources[member.key] || "";
    counts[member.key] = countUnitTestsInSource(text);
  });

  return counts;
}
