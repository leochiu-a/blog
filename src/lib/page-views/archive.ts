import { SITE_URL } from "../site.ts";
import { fetchPageViews, type PageViews, type WebAnalyticsCredentials } from "./web-analytics.ts";

const DAY_MS = 24 * 60 * 60 * 1000;

/** How far back Cloudflare still answers: six months, rounded down. */
const RETENTION_DAYS = 180;

/** Days asked for per query, so a backfill stays clear of the row limit. */
const DAYS_PER_QUERY = 30;

const toDay = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/**
 * Copies every finished day that is not archived yet into `page_views`, and
 * returns how many rows that was.
 *
 * Starting from the last archived day makes the first run a backfill and lets
 * the run after an outage fill the gap. Everything is written in one statement:
 * a backfill that stopped half way would leave a last day that hides the rest.
 */
export async function archivePageViews(
  db: D1Database,
  credentials: WebAnalyticsCredentials,
  now: number,
): Promise<number> {
  const yesterday = Date.parse(toDay(now)) - DAY_MS;
  const oldest = yesterday - (RETENTION_DAYS - 1) * DAY_MS;

  const last = await db.prepare("SELECT MAX(day) AS day FROM page_views").first<string>("day");
  const start = last === null ? oldest : Math.max(Date.parse(last) + DAY_MS, oldest);

  const rows: PageViews[] = [];
  for (let from = start; from <= yesterday; from += DAYS_PER_QUERY * DAY_MS) {
    const to = Math.min(from + (DAYS_PER_QUERY - 1) * DAY_MS, yesterday);
    rows.push(
      ...(await fetchPageViews(credentials, {
        host: new URL(SITE_URL).hostname,
        from: toDay(from),
        to: toDay(to),
      })),
    );
  }
  if (rows.length === 0) return 0;

  // One JSON parameter rather than a statement per row: D1 caps both the
  // parameters in a statement and the queries in an invocation. Cron delivery is
  // at least once, so a repeated run has to be harmless.
  const { meta } = await db
    .prepare(
      `INSERT INTO page_views (day, path, views, visits)
       SELECT value ->> 'day', value ->> 'path', value ->> 'views', value ->> 'visits'
       FROM json_each(?)
       WHERE true
       ON CONFLICT DO NOTHING`,
    )
    .bind(JSON.stringify(rows))
    .run();
  return meta.changes;
}
