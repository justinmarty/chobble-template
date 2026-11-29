/**
 * Cloudflare Worker API handler for guide report scoring and /other/ provider
 * requests backed by Cloudflare D1 (whitelist-guide-db).
 */
const MAX_BODY_BYTES = 2048;
const SLUG_PATTERN = /^[a-z0-9-]{1,64}$/;

const ROUTE_SQL = {
  "/api/guide-report":
    "INSERT INTO guide_reports (slug) VALUES (?1) ON CONFLICT(slug) DO UPDATE SET report_count = report_count + 1, last_reported_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')",
  "/api/provider-request":
    "INSERT INTO provider_requests (provider_input, normalized_input) VALUES (?1, ?2) ON CONFLICT(normalized_input) DO UPDATE SET request_count = request_count + 1, provider_input = excluded.provider_input, last_requested_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')",
};

const jsonResponse = (status, body, extraHeaders) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...extraHeaders,
    },
  });

const isSameOriginRequest = (request, originUrl) => {
  const secFetchSite = request.headers.get("sec-fetch-site");
  if (secFetchSite && secFetchSite !== "same-origin") return false;
  const originHeader = request.headers.get("origin");
  if (originHeader && originHeader !== originUrl.origin) return false;
  return true;
};

const hasJsonBodyHeaders = (request) => {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().startsWith("application/json")) return false;
  const length = Number(request.headers.get("content-length") || 0);
  return !Number.isNaN(length) && length <= MAX_BODY_BYTES;
};

const parseJsonBody = async (request) => {
  if (!hasJsonBodyHeaders(request)) return null;
  const raw = await request.text();
  if (!raw || raw.length > MAX_BODY_BYTES) return null;
  const parsed = await Promise.allSettled([(async () => JSON.parse(raw))()]);
  if (parsed[0].status !== "fulfilled") return null;
  const value = parsed[0].value;
  return value && typeof value === "object" && !Array.isArray(value)
    ? value
    : null;
};

const sanitizeProviderName = (raw) => {
  if (typeof raw !== "string") return "";
  return [...raw]
    .map((ch) => (ch.charCodeAt(0) < 32 || ch.charCodeAt(0) === 127 ? " " : ch))
    .join("")
    .replace(/\s+/g, " ")
    .trim();
};

const runUpsert = async (db, sql, params) => {
  const settled = await Promise.allSettled([
    db
      .prepare(sql)
      .bind(...params)
      .run(),
  ]);
  return settled[0].status === "fulfilled";
};

const handleGuideReport = async (env, body) => {
  const slug =
    typeof body.slug === "string" ? body.slug.trim().toLowerCase() : "";
  if (!SLUG_PATTERN.test(slug)) {
    return jsonResponse(400, { ok: false, error: "Invalid guide slug" });
  }
  const saved = await runUpsert(env.DB, ROUTE_SQL["/api/guide-report"], [slug]);
  return saved
    ? jsonResponse(202, { ok: true })
    : jsonResponse(500, { ok: false, error: "Database error" });
};

const handleProviderRequest = async (env, body) => {
  const website = typeof body.website === "string" ? body.website.trim() : "";
  if (website.length > 0) return jsonResponse(202, { ok: true });
  const clean = sanitizeProviderName(body.provider);
  if (clean.length < 2 || clean.length > 120) {
    return jsonResponse(400, { ok: false, error: "Invalid provider name" });
  }
  const saved = await runUpsert(env.DB, ROUTE_SQL["/api/provider-request"], [
    clean,
    clean.toLowerCase(),
  ]);
  return saved
    ? jsonResponse(202, { ok: true })
    : jsonResponse(500, { ok: false, error: "Database error" });
};

const handleRequest = async (request, env) => {
  const url = new URL(request.url);
  if (!Object.hasOwn(ROUTE_SQL, url.pathname)) {
    return jsonResponse(404, { ok: false, error: "Not found" });
  }
  if (request.method !== "POST") {
    return jsonResponse(
      405,
      { ok: false, error: "Method not allowed" },
      { Allow: "POST" },
    );
  }
  if (!isSameOriginRequest(request, url)) {
    return jsonResponse(403, { ok: false, error: "Forbidden" });
  }
  const body = await parseJsonBody(request);
  if (!body) {
    return jsonResponse(400, { ok: false, error: "Invalid JSON payload" });
  }
  return url.pathname === "/api/guide-report"
    ? handleGuideReport(env, body)
    : handleProviderRequest(env, body);
};

export default { fetch: handleRequest };
