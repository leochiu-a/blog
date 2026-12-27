import Link from "next/link";
import { XIcon } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { remoteEnv } from "@/lib/newsletter/remote-env";
import { loadTrends, RANGES, type Range, type Trends } from "@/lib/page-views/trends";
import { reachableIssues } from "@/lib/issues";
import { reachablePosts } from "@/lib/posts";
import { cn } from "@/lib/utils";
import { formatBucket, formatCount } from "./format";
import { ViewsChart } from "./ViewsChart";

// `.dev.tsx` — a route only while `next dev` is running, so the deployed app has
// no dashboard to protect. See src/lib/editor/dev-routes.ts.

const DEFAULT_RANGE: Range = "30d";

const titles = new Map([
  ["/", "首頁"],
  ["/newsletter/", "電子報列表"],
  ...reachablePosts.map((post) => [`/blog/${post.slug}/`, post.title] as const),
  ...reachableIssues.map((issue) => [`/newsletter/${issue.slug}/`, issue.title] as const),
]);

// A page since renamed or removed keeps its history, under its old path.
const titleOf = (path: string) => titles.get(path) ?? path;

const sum = (numbers: number[]) => numbers.reduce((total, n) => total + n, 0);

/** The dashboard's own URL; `path` narrows the chart to one page. */
function hrefFor(range: Range, path?: string) {
  const query = new URLSearchParams({ range });
  if (path) query.set("path", path);
  return `/editor/page-views/?${query}`;
}

/** Change against the window before. Says nothing when there is none to compare with. */
function Change({ views, previous }: { views: number; previous: number | null }) {
  if (previous === null) return null;
  if (previous === 0) return views > 0 ? <>新</> : null;
  const percent = Math.round(((views - previous) / previous) * 100);
  if (percent === 0) return <>持平</>;
  return (
    <>
      {percent > 0 ? "↑" : "↓"} {formatCount(Math.abs(percent))}%
    </>
  );
}

/** The shape of one page's trend. Each is scaled to its own peak: the count beside it has the size. */
function Sparkline({ series }: { series: number[] }) {
  const peak = Math.max(...series, 1);
  const points = series.map(
    (views, i) => `${(i / Math.max(series.length - 1, 1)) * 96},${23 - (views / peak) * 22}`,
  );
  return (
    <svg viewBox="0 0 96 24" className="h-6 w-24" aria-hidden="true">
      <polyline
        points={points.join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Dashboard({ trends, range, path }: { trends: Trends; range: Range; path?: string }) {
  const { buckets, pages } = trends;
  const shown = path ? pages.filter((page) => page.path === path) : pages;
  const views = sum(shown.map((page) => page.views));
  const comparable = shown.length > 0 && shown.every((page) => page.previousViews !== null);
  const previous = comparable ? sum(shown.map((page) => page.previousViews ?? 0)) : null;
  const points = buckets.map((bucket, i) => ({
    ...bucket,
    views: sum(shown.map((page) => page.series[i]!)),
  }));

  return (
    <>
      <nav aria-label="時間範圍" className="mt-8 flex gap-1">
        {(Object.keys(RANGES) as Range[]).map((key) => (
          <Link
            key={key}
            href={hrefFor(key, path)}
            scroll={false}
            aria-current={key === range ? "true" : undefined}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm transition-colors",
              key === range
                ? "bg-muted font-bold"
                : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
            )}
          >
            {RANGES[key].label}
          </Link>
        ))}
      </nav>

      <section className="mt-4 rounded-lg border border-border p-5">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-sm text-muted-foreground">{path ? titleOf(path) : "所有頁面"}</h2>
          {path && (
            <Link
              href={hrefFor(range)}
              scroll={false}
              className="inline-flex flex-none items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <XIcon className="size-4" aria-hidden="true" />
              看所有頁面
            </Link>
          )}
        </div>
        <p className="mt-1 text-5xl font-extrabold">{formatCount(views)}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          次瀏覽
          {previous !== null && (
            <>
              {" · 較前 "}
              {RANGES[range].label} <Change views={views} previous={previous} />
            </>
          )}
        </p>
        <div className="mt-6">
          <ViewsChart points={points} />
        </div>
        <details className="mt-4 text-sm">
          <summary className="cursor-pointer text-muted-foreground hover:text-foreground">
            以表格顯示
          </summary>
          <table className="mt-3 w-full tabular-nums">
            <thead className="text-left text-xs text-muted-foreground">
              <tr>
                <th className="py-1 font-normal">日期</th>
                <th className="py-1 text-right font-normal">瀏覽</th>
              </tr>
            </thead>
            <tbody>
              {points.toReversed().map((point) => (
                <tr key={point.from} className="border-t border-border">
                  <td className="py-1">{formatBucket(point)}</td>
                  <td className="py-1 text-right">{formatCount(point.views)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </section>

      <table className="mt-10 w-full text-sm">
        <thead className="text-left text-xs text-muted-foreground">
          <tr>
            <th className="pb-2 font-normal">頁面</th>
            <th className="hidden pb-2 pl-6 font-normal sm:table-cell">趨勢</th>
            <th className="pb-2 pl-6 text-right font-normal">瀏覽</th>
            {comparable && <th className="pb-2 pl-6 text-right font-normal">變化</th>}
          </tr>
        </thead>
        <tbody>
          {pages.map((page) => (
            <tr
              key={page.path}
              className={cn(
                "relative border-t border-border transition-colors hover:bg-muted/50",
                page.path === path && "bg-muted/50",
              )}
            >
              <td className="py-3">
                {/* `after` stretches the link over the row, so all of it is the target. */}
                <Link
                  href={hrefFor(range, page.path)}
                  aria-current={page.path === path ? "true" : undefined}
                  className="line-clamp-2 font-bold after:absolute after:inset-0"
                >
                  {titleOf(page.path)}
                </Link>
              </td>
              <td className="hidden py-3 pl-6 text-gold sm:table-cell">
                <Sparkline series={page.series} />
              </td>
              <td className="py-3 pl-6 text-right tabular-nums">{formatCount(page.views)}</td>
              {comparable && (
                <td className="whitespace-nowrap py-3 pl-6 text-right tabular-nums text-muted-foreground">
                  <Change views={page.views} previous={page.previousViews} />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default async function PageViewsDashboard({
  searchParams,
}: {
  searchParams: Promise<{ range?: string; path?: string }>;
}) {
  const query = await searchParams;
  const range = query.range && query.range in RANGES ? (query.range as Range) : DEFAULT_RANGE;

  let trends: Trends | null = null;
  let error: string | null = null;
  try {
    trends = await loadTrends((await remoteEnv()).NEWSLETTER_DB, range);
  } catch (cause) {
    // Reaching the deployed database needs a network and a Wrangler login, and
    // either can be missing on a laptop.
    error = cause instanceof Error ? cause.message : String(cause);
  }

  return (
    <div className="dark min-h-screen font-sans">
      <header className="sticky top-0 z-10 flex items-center gap-4 border-b bg-background/90 px-6 py-3 font-sans text-sm backdrop-blur">
        <NavLink href="/editor" back>
          Editor
        </NavLink>
      </header>

      <main className="mx-auto w-full max-w-4xl px-6 pb-16 pt-10">
        <h1 className="text-3xl font-extrabold tracking-tight">Page views</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Dev-only dashboard · 讀的是線上的存檔
          {trends && `，資料到 ${trends.buckets.at(-1)?.to}（UTC）`}
        </p>

        {error !== null && (
          <div className="mt-10 rounded-lg border border-destructive/50 p-5">
            <p className="font-bold">讀不到線上的瀏覽數</p>
            <p className="mt-2 text-sm text-muted-foreground">
              需要網路，以及這台機器上的 Wrangler 登入（<code>pnpm wrangler login</code>）。
            </p>
            <pre className="mt-3 overflow-x-auto whitespace-pre-wrap text-xs text-muted-foreground">
              {error}
            </pre>
          </div>
        )}

        {error === null && trends === null && (
          <div className="mt-10 rounded-lg border border-border p-5">
            <p className="font-bold">還沒有資料</p>
            <p className="mt-2 text-sm text-muted-foreground">
              每天台灣時間早上 11 點存檔一次，第一次執行會回補 180 天。
            </p>
          </div>
        )}

        {trends !== null && <Dashboard trends={trends} range={range} path={query.path} />}
      </main>
    </div>
  );
}
