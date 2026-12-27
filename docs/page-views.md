# Page views

Cloudflare Web Analytics counts the visits, but only answers for the last six
months. A cron in `worker.ts` copies each finished day into the `page_views`
table every day at 03:00 UTC, which is what makes longer trends possible.

The first run backfills the last 180 days, and a run after an outage picks up
from the last day it has. Days are UTC. Cloudflare keeps full data for seven
days and a sample of about 10% after that, so backfilled days are estimates.

## Setup

Create an API token in the Cloudflare dashboard with one permission, **Account
Analytics: Read**. Then, before deploying:

```bash
pnpm wrangler d1 migrations apply blog-newsletter --remote
pnpm wrangler secret put WEB_ANALYTICS_ACCOUNT_ID
pnpm wrangler secret put WEB_ANALYTICS_API_TOKEN
```

To run it locally, put both values in `.dev.vars`, apply the migration with
`--local`, build, start `pnpm wrangler dev`, and request
`/cdn-cgi/handler/scheduled`.

## Reading it

Run `pnpm dev` and open `/editor/page-views/` for the trend across the homepage,
posts and newsletter, and for each page. It is a dev-only route that reads the
deployed table through the Wrangler login on this machine. For anything it does
not show, query the table.

Every post, most read first:

```bash
pnpm db:remote "SELECT path, SUM(views) AS views FROM page_views WHERE path LIKE '/blog/_%' GROUP BY path ORDER BY views DESC"
```

One post, month by month:

```bash
pnpm db:remote "SELECT substr(day, 1, 7) AS month, SUM(views) AS views FROM page_views WHERE path = '/blog/<slug>/' GROUP BY month ORDER BY month"
```
