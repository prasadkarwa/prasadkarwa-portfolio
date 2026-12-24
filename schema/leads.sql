CREATE TABLE IF NOT EXISTS lead_submissions (
  id TEXT PRIMARY KEY,
  page_slug TEXT NOT NULL,
  created_at TEXT NOT NULL,
  name TEXT NOT NULL,
  company TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  wants_marketing TEXT NOT NULL,
  download_token TEXT NOT NULL UNIQUE,
  user_agent TEXT,
  ip TEXT
);

CREATE INDEX IF NOT EXISTS idx_leads_page_created
  ON lead_submissions (page_slug, created_at DESC);
