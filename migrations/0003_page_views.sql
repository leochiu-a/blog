-- Page views per page per day, copied out of Cloudflare Web Analytics.
--
-- Cloudflare only answers for the last six months, so this table is the record
-- of anything older. A day is written once, after it has ended.

CREATE TABLE page_views (
  -- The UTC day as `YYYY-MM-DD`, the form Cloudflare reports it in and the one
  -- SQLite's date functions read.
  day TEXT NOT NULL,
  path TEXT NOT NULL,
  views INTEGER NOT NULL,
  -- Views that arrived from another site, by Cloudflare's definition.
  visits INTEGER NOT NULL,
  PRIMARY KEY (day, path)
) WITHOUT ROWID;
