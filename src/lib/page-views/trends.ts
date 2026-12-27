const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * The windows the dashboard offers. Past a quarter a point is seven days, which
 * takes the weekday rhythm out of the line and leaves the trend.
 */
export const RANGES = {
  "30d": { label: "30 天", days: 30, bucketDays: 1 },
  "90d": { label: "90 天", days: 90, bucketDays: 1 },
  "1y": { label: "1 年", days: 364, bucketDays: 7 },
  all: { label: "全部", days: Infinity, bucketDays: 7 },
} as const;

export type Range = keyof typeof RANGES;

/**
 * The homepage, posts, and the newsletter's archive and Issues. The two pages a
 * subscriber is sent to by a link in an email are plumbing, not reading.
 */
const WRITING = `path = '/' OR path LIKE '/blog/_%' OR (
  path LIKE '/newsletter/%' AND path NOT IN ('/newsletter/confirm/', '/newsletter/unsubscribe/')
)`;

export interface Bucket {
  /** First and last UTC day covered, `YYYY-MM-DD`; the same day in a daily range. */
  from: string;
  to: string;
}

export interface PageTrend {
  path: string;
  views: number;
  /** Views in the window just before this one; null when it is not all archived. */
  previousViews: number | null;
  /** Views per bucket, in step with `Trends.buckets`. */
  series: number[];
}

export interface Trends {
  buckets: Bucket[];
  /** Most viewed first. */
  pages: PageTrend[];
}

const toDay = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/** Views per page over `range`, or null while the archive is still empty. */
export async function loadTrends(db: D1Database, range: Range): Promise<Trends | null> {
  const archive = await db
    .prepare("SELECT MIN(day) AS first, MAX(day) AS last FROM page_views")
    .first<{ first: string | null; last: string | null }>();
  if (!archive?.first || !archive.last) return null;

  const { days, bucketDays } = RANGES[range];
  const first = Date.parse(archive.first);
  // The day after the last one archived. Buckets are counted back from here, so
  // the newest is always a full one and the line never ends in a false drop.
  const end = Date.parse(archive.last) + DAY_MS;
  const archivedDays = (end - first) / DAY_MS;

  // Never reaches past the archive: a day before it is unknown, not zero.
  const bucketCount = Math.ceil(Math.min(days, archivedDays) / bucketDays);
  const start = end - bucketCount * bucketDays * DAY_MS;
  const comparable = archivedDays >= days * 2;
  const previousStart = comparable ? start - days * DAY_MS : start;

  const { results } = await db
    .prepare(
      // Bucket -1 is the whole of the previous window.
      `SELECT path, SUM(views) AS views,
         CASE WHEN day < ?1 THEN -1
           ELSE CAST((julianday(day) - julianday(?1)) / ?2 AS INTEGER)
         END AS bucket
       FROM page_views
       WHERE day >= ?3 AND (${WRITING})
       GROUP BY path, bucket`,
    )
    .bind(toDay(start), bucketDays, toDay(previousStart))
    .all<{ path: string; views: number; bucket: number }>();

  const pages = new Map<string, PageTrend>();
  for (const { path, views, bucket } of results) {
    let page = pages.get(path);
    if (!page) {
      page = {
        path,
        views: 0,
        previousViews: comparable ? 0 : null,
        series: Array<number>(bucketCount).fill(0),
      };
      pages.set(path, page);
    }
    if (bucket === -1) {
      page.previousViews = views;
    } else {
      page.series[bucket] = views;
      page.views += views;
    }
  }

  return {
    buckets: Array.from({ length: bucketCount }, (_, i) => {
      const from = start + i * bucketDays * DAY_MS;
      return { from: toDay(from), to: toDay(from + (bucketDays - 1) * DAY_MS) };
    }),
    pages: [...pages.values()].sort((a, b) => b.views - a.views),
  };
}
