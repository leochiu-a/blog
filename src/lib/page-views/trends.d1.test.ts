import { applyD1Migrations, env, reset } from "cloudflare:test";
import { beforeEach, describe, expect, it } from "vitest";
import { loadTrends } from "./trends.ts";

const db = env.NEWSLETTER_DB;

/** `count` days of one view each on `path`, the last of them on 2026-12-26. */
async function seedDaily(path: string, count: number) {
  await db
    .prepare(
      `WITH RECURSIVE n(i) AS (SELECT 0 UNION ALL SELECT i + 1 FROM n WHERE i + 1 < ?1)
       INSERT INTO page_views SELECT date('2026-12-26', '-' || i || ' days'), ?2, 1, 1 FROM n`,
    )
    .bind(count, path)
    .run();
}

beforeEach(async () => {
  await reset();
  await applyD1Migrations(db, env.TEST_MIGRATIONS);
});

describe("page view trends", () => {
  it("has nothing to say about an empty archive", async () => {
    expect(await loadTrends(db, "30d")).toBeNull();
  });

  it("splits a window into days and compares it with the one before", async () => {
    await seedDaily("/blog/a/", 60);

    const trends = await loadTrends(db, "30d");

    expect(trends?.buckets).toHaveLength(30);
    expect(trends?.buckets[0]).toEqual({ from: "2026-11-27", to: "2026-11-27" });
    expect(trends?.buckets.at(-1)).toEqual({ from: "2026-12-26", to: "2026-12-26" });
    expect(trends?.pages).toEqual([
      { path: "/blog/a/", views: 30, previousViews: 30, series: Array(30).fill(1) },
    ]);
  });

  it("does not compare with a window that is only partly archived", async () => {
    await seedDaily("/blog/a/", 59);

    expect((await loadTrends(db, "30d"))?.pages[0].previousViews).toBeNull();
  });

  it("starts where the archive does, and keeps the newest week whole", async () => {
    await seedDaily("/blog/a/", 16);

    const trends = await loadTrends(db, "1y");

    expect(trends?.buckets.at(-1)).toEqual({ from: "2026-12-20", to: "2026-12-26" });
    expect(trends?.pages[0].series).toEqual([2, 7, 7]);
  });

  it("puts every archived view in the all-time range", async () => {
    await seedDaily("/blog/a/", 500);

    const page = (await loadTrends(db, "all"))?.pages[0];

    expect(page?.views).toBe(500);
    expect(page?.previousViews).toBeNull();
  });

  it("ranks pages and fills quiet days with zero", async () => {
    await seedDaily("/blog/quiet/", 1);
    await seedDaily("/blog/busy/", 30);

    const pages = (await loadTrends(db, "30d"))?.pages;

    expect(pages?.map((page) => page.path)).toEqual(["/blog/busy/", "/blog/quiet/"]);
    expect(pages?.[1].series).toEqual([...Array(29).fill(0), 1]);
  });

  it("counts the homepage, posts and the newsletter, and no other page", async () => {
    const counted = ["/", "/blog/a/", "/newsletter/", "/newsletter/rd-1/"];
    const left = ["/about/", "/blog/", "/newsletter/confirm/", "/newsletter/unsubscribe/"];
    for (const path of [...counted, ...left]) await seedDaily(path, 1);

    const pages = (await loadTrends(db, "30d"))?.pages;

    expect(pages?.map((page) => page.path).toSorted()).toEqual(counted);
  });
});
