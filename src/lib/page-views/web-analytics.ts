import { z } from "zod";

const ENDPOINT = "https://api.cloudflare.com/client/v4/graphql";

/** The most rows the API returns for one query. */
const ROW_LIMIT = 10_000;

// `bot: 0` leaves out traffic Cloudflare believes is not human.
const QUERY = `
  query PageViews($account: string!, $host: string!, $from: Date!, $to: Date!, $limit: uint64!) {
    viewer {
      accounts(filter: { accountTag: $account }) {
        rumPageloadEventsAdaptiveGroups(
          filter: { requestHost: $host, date_geq: $from, date_leq: $to, bot: 0 }
          limit: $limit
          orderBy: [date_ASC]
        ) {
          count
          sum { visits }
          dimensions { date requestPath }
        }
      }
    }
  }
`;

const responseSchema = z.object({
  errors: z.array(z.object({ message: z.string() })).nullish(),
  data: z
    .object({
      viewer: z.object({
        accounts: z.array(
          z.object({
            rumPageloadEventsAdaptiveGroups: z.array(
              z.object({
                count: z.number(),
                sum: z.object({ visits: z.number() }),
                dimensions: z.object({ date: z.string(), requestPath: z.string() }),
              }),
            ),
          }),
        ),
      }),
    })
    .nullish(),
});

export interface PageViews {
  /** UTC day, `YYYY-MM-DD`. */
  day: string;
  path: string;
  views: number;
  visits: number;
}

export interface WebAnalyticsCredentials {
  accountId: string;
  apiToken: string;
}

/** Page views on `host` for every day from `from` to `to`, both included. */
export async function fetchPageViews(
  { accountId, apiToken }: WebAnalyticsCredentials,
  { host, from, to }: { host: string; from: string; to: string },
): Promise<PageViews[]> {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      query: QUERY,
      variables: { account: accountId, host, from, to, limit: ROW_LIMIT },
    }),
  });
  if (!response.ok) {
    throw new Error(`Web Analytics answered ${response.status}: ${await response.text()}`);
  }

  // GraphQL reports a refused query as a 200 with `errors` in the body.
  const { data, errors } = responseSchema.parse(await response.json());
  if (errors?.length) {
    throw new Error(`Web Analytics refused the query: ${errors.map((e) => e.message).join("; ")}`);
  }
  const account = data?.viewer.accounts[0];
  if (!account)
    throw new Error("Web Analytics returned no account; check the account id and token");

  const groups = account.rumPageloadEventsAdaptiveGroups;
  if (groups.length === ROW_LIMIT) {
    throw new Error(`Web Analytics cut ${from}..${to} off at ${ROW_LIMIT} rows`);
  }

  return groups.map(({ count, sum, dimensions }) => ({
    day: dimensions.date,
    path: dimensions.requestPath,
    views: count,
    visits: sum.visits,
  }));
}
