// Grounding helpers: collect URLs that Tavily actually returned and make sure the final
// answer only cites those. Unretrieved links are removed rather than shown to the user.

const URL_PATTERN = /https?:\/\/[^\s<>"'`)\]]+/g;

export function normalizeUrl(url) {
  try {
    const u = new URL(url.replace(/[.,;:!?]+$/, ""));
    u.hash = "";
    return `${u.protocol}//${u.host.toLowerCase()}${u.pathname.replace(/\/+$/, "")}${u.search}`;
  } catch {
    return url;
  }
}

/** Parses Tavily tool outputs. Returns { attempts, failures, urls: Map<normalized, original> }. */
export function collectSearchEvidence(executions) {
  const urls = new Map();
  let attempts = 0;
  let failures = 0;
  for (const e of executions) {
    if (!/tavily/i.test(e.name)) continue;
    attempts++;
    let parsed = null;
    try { parsed = JSON.parse(e.output); } catch { /* non-JSON output */ }
    const results = Array.isArray(parsed?.results) ? parsed.results : [];
    if (e.status === "error" || parsed?.error || results.length === 0) {
      failures++;
      continue;
    }
    for (const r of results) if (typeof r?.url === "string") urls.set(normalizeUrl(r.url), r.url);
  }
  return { attempts, failures, urls };
}

/** Removes cited URLs that were not retrieved. Returns { text, removed: string[] }. */
export function stripUnretrievedUrls(text, retrieved) {
  const removed = [];
  const cleaned = text.replace(URL_PATTERN, (match) => {
    const trailing = match.match(/[.,;:!?]+$/)?.[0] ?? "";
    const url = trailing ? match.slice(0, -trailing.length) : match;
    if (retrieved.has(normalizeUrl(url))) return match;
    removed.push(url);
    return `[unverified link removed]${trailing}`;
  });
  return { text: cleaned, removed };
}

export function citedRetrievedUrls(text, retrieved) {
  return (text.match(URL_PATTERN) ?? []).filter((u) => retrieved.has(normalizeUrl(u)));
}
