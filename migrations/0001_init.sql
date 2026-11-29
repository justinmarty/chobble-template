CREATE TABLE IF NOT EXISTS guide_reports (
  slug TEXT PRIMARY KEY,
  report_count INTEGER NOT NULL DEFAULT 1,
  first_reported_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  last_reported_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE TABLE IF NOT EXISTS provider_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  provider_input TEXT NOT NULL,
  normalized_input TEXT NOT NULL UNIQUE,
  request_count INTEGER NOT NULL DEFAULT 1,
  first_requested_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  last_requested_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
