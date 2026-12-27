import { applyD1Migrations, env, reset } from "cloudflare:test";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { archivePageViews } from "./archive.ts";

const db = env.NEWSLETTER_DB;
const credentials = { accountId: "account", apiToken: "token" };
const NOW = Date.UTC(2026, 11, 27, 3, 0, 0);

interface Range {
  from: string;
  to: string;
}

/** Answers each query with one view of `/blog/a/` on the first day it asks for. */
function stubApi(respond = ({ from }: Range) => Response.json(page([from]))) {
  const ranges: Range[] = [];
  vi.stubGlobal("fetch", async (_url: string, init: RequestInit) => {
    const { variables } = JSON.parse(init.body as string);
    ranges.push({ from: variables.from, to: variables.to });
    return respond(variables);
  });
  return ranges;
}

function page(days: string[]) {
  const groups = days.map((date) => ({
    count: 3,
    sum: { visits: 2 },
    dimensions: { date, requestPath: "/blog/a/" },
  }));
  return { data: { viewer: { accounts: [{ rumPageloadEventsAdaptiveGroups: groups }] } } };
}

const archived = async () =>
  (await db.prepare("SELECT * FROM page_views ORDER BY day").all()).results;

const seed = (day: string) =>
  db.prepare("INSERT INTO page_views VALUES (?, '/blog/a/', 9, 9)").bind(day).run();

beforeEach(async () => {
  await reset();
  await applyD1Migrations(db, env.TEST_MIGRATIONS);
});

afterEach(() => vi.unstubAllGlobals());

describe("archiving page views", () => {
  it("backfills 180 days, without gaps or overlaps, when the table is empty", async () => {
    const ranges = stubApi();

    expect(await archivePageViews(db, credentials, NOW)).toBe(6);

    expect(ranges).toHaveLength(6);
    expect(ranges[0].from).toBe("2026-06-30");
    expect(ranges.at(-1)?.to).toBe("2026-12-26");
    for (let i = 1; i < ranges.length; i++) {
      expect(Date.parse(ranges[i].from) - Date.parse(ranges[i - 1].to)).toBe(86_400_000);
    }
  });

  it("asks only for yesterday once it is caught up", async () => {
    await seed("2026-12-25");
    const ranges = stubApi();

    await archivePageViews(db, credentials, NOW);

    expect(ranges).toEqual([{ from: "2026-12-26", to: "2026-12-26" }]);
    expect((await archived()).at(-1)).toEqual({
      day: "2026-12-26",
      path: "/blog/a/",
      views: 3,
      visits: 2,
    });
  });

  it("fills the days a broken stretch missed", async () => {
    await seed("2026-12-20");
    const ranges = stubApi();

    await archivePageViews(db, credentials, NOW);

    expect(ranges).toEqual([{ from: "2026-12-21", to: "2026-12-26" }]);
  });

  it("does nothing when the same day is run twice", async () => {
    await seed("2026-12-26");
    const ranges = stubApi();

    expect(await archivePageViews(db, credentials, NOW)).toBe(0);
    expect(ranges).toEqual([]);
  });

  it("writes nothing when a backfill fails part way", async () => {
    let calls = 0;
    stubApi(({ from }) =>
      ++calls === 3
        ? Response.json({ data: null, errors: [{ message: "not authorized" }] })
        : Response.json(page([from])),
    );

    await expect(archivePageViews(db, credentials, NOW)).rejects.toThrow("not authorized");
    expect(await archived()).toEqual([]);
  });
});
