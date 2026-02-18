export function normalizeUsername(value) {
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
    counts[key] += Number.isFinite(commitCount) ? commitCount : 0;
  });

  return counts;
}

function normalizeText(value) {
  return String(value || "").trim().toLowerCase();
}

function isMergeCommit(commit) {
  if (Array.isArray(commit?.parent_ids) && commit.parent_ids.length > 1) {
    return true;
  }

  const title = normalizeText(commit?.title);
  const message = normalizeText(commit?.message);
  return title.startsWith("merge ") || message.startsWith("merge ");
}

export function aggregateCommitCountsByAuthor(commits, members) {
  const counts = Object.fromEntries(members.map((member) => [member.key, 0]));

  const identityToKey = {};
  members.forEach((member) => {
    identityToKey[normalizeText(member.name)] = member.key;
    identityToKey[normalizeText(member.username)] = member.key;
  });

  commits.forEach((commit) => {
    if (isMergeCommit(commit)) {
      return;
    }

    const authorName = normalizeText(commit?.author_name);
    const authorEmail = normalizeText(commit?.author_email);
    const key = identityToKey[authorName] || identityToKey[authorEmail];
    if (!key) {
      return;
    }

    counts[key] += 1;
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
