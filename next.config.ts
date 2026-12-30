import { networkInterfaces } from "node:os";
import { resolve } from "node:path";
import type { NextConfig } from "next";
import { withContentCollections } from "@content-collections/next";
import createMDX from "@next/mdx";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import { pageExtensionsFor } from "./src/lib/editor/dev-routes";

const nextConfig: NextConfig = {
  // Match the previous (Astro) URL scheme: /blog/<slug>/ with a trailing slash.
  trailingSlash: true,
  // Let a phone on the same network open `next dev` by this machine's LAN
  // address. Next blocks dev assets from any host but `localhost`, so without
  // this the page renders but never hydrates. Read from the interfaces rather
  // than written down, because the address changes with the network.
  allowedDevOrigins: Object.values(networkInterfaces())
    .flat()
    .filter((i) => i?.family === "IPv4" && !i.internal)
    .map((i) => i!.address),
  // Auto-memoize components instead of hand-written useMemo/useCallback.
  reactCompiler: true,
  experimental: {
    // Run the compiler as the native Rust port inside Turbopack rather than the
    // Babel plugin in Node — same output, without a Babel pass per file. Needs
    // Turbopack, which is what `next build` and `next dev` use here, and makes
    // `babel-plugin-react-compiler` unnecessary.
    turbopackRustReactCompiler: true,
    // Serve `app/global-not-found.tsx` for unmatched URLs. Needed because every
    // route sits in a group with its own root layout, so a plain `not-found`
    // has no layout to render inside.
    globalNotFound: true,
    // Off to stop an unbounded prefetch loop, not for the inlining itself.
    //
    // `@opennextjs/aws` picks the segment payload only when this is falsy. Next
    // 16.3 turned it on by default and normalizes it to an object, so that
    // check never passes under cache interception: every
    // `Next-Router-Segment-Prefetch` comes back as the whole-page RSC payload
    // with no `x-nextjs-postponed`, the client never counts the prefetch as
    // satisfied, and it asks again — in real visitors' tabs, without a bound.
    // See opennextjs/opennextjs-cloudflare#1334; the fix is #1348.
    //
    // `false` restores what 16.2 did: each segment is prefetched as its own
    // request. More requests than inlining, but a fixed number of them.
    // Preferred over turning off cache interception (which would put the
    // routing work back on every request, against a 10ms CPU limit) and over
    // `prefetch={false}` on 22 links (which no lint rule would keep in place).
    //
    // Drop this once #1348 ships. To check whether it is still needed, send a
    // `Next-Router-Segment-Prefetch` request and see whether the response is
    // byte-identical to the full-page payload.
    //
    // Production only — deliberately not `next dev`. The loop it prevents is in
    // opennext's cache interception, which only exists in the deployed worker,
    // and switching inlining off locally breaks `global-not-found`: the router
    // asks for this URL's segment payload separately, the bypassed 404 page has
    // none to give, the request comes back as 404 HTML, and the router reloads
    // the page — about twelve times a second, for as long as it is open.
    ...(process.env.NODE_ENV === "development" ? {} : { prefetchInlining: false }),
  },
  // Allow .mdx files to be imported as modules, and — in `next dev` only —
  // the `.dev.tsx` / `.dev.ts` routes the post editor is built from.
  pageExtensions: pageExtensionsFor(process.env.NODE_ENV),
  // `wrangler` is `require`d at runtime rather than bundled. The dev-only
  // subscriber dashboard imports `getPlatformProxy` from it to read the
  // deployed D1, and bundling drags in the platform-specific workerd package,
  // whose files Turbopack cannot parse — the dev server 500s on a README.
  //
  // Inert in a production build: nothing outside a `.dev.tsx` file imports
  // wrangler, and those are not routes there.
  serverExternalPackages: ["wrangler"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "opengraph.githubassets.com",
      },
    ],
  },
};

const withMDX = createMDX({
  // Treat .md the same as .mdx so posts can be authored in any markdown editor.
  extension: /\.mdx?$/,
  options: {
    // `.md` would otherwise be parsed as plain markdown, which silently drops
    // JSX — compile every post as MDX so components work regardless of extension.
    format: "mdx",
    remarkPlugins: [
      "remark-frontmatter",
      "remark-gfm",
      // Gives every `Figure` a url hashed from its file. Absolute, because a
      // relative path here is resolved from the post's folder, not this one.
      resolve("src/lib/mdx/remark-import-figures.mjs"),
    ],
    rehypePlugins: [
      "rehype-slug",
      // A link out of the site opens in a new tab; a link to another page of it
      // does not. Following a recommendation should not cost the reader the
      // piece they were in the middle of, but staying on the site is ordinary
      // navigation — and a new tab there would cost the client-side router and
      // the back button for nothing. Same line Medium draws.
      //
      // The default test is "has a protocol", which is exactly that split: a
      // post's own links are written as `/blog/<slug>/` and are left alone.
      ["rehype-external-links", { target: "_blank", rel: ["noopener", "noreferrer"] }],
      // Syntax highlighting, resolved at build time — shiki loads the grammars
      // while the MDX compiles, so a post ships as plain coloured HTML with no
      // highlighter in the bundle.
      //
      // Two themes at once: shiki writes `--shiki-light` / `--shiki-dark` onto
      // each token instead of a fixed colour, and globals.css picks the one
      // matching the active theme. `keepBackground: false` drops shiki's own
      // panel background so the `pre` styling in globals.css still owns the
      // block's frame — only the token colours come from here.
      //
      // Plugins are named as strings, and their options have to stay
      // serializable, because Turbopack can't pass JavaScript into Rust.
      [
        "rehype-pretty-code",
        {
          theme: { light: "github-light", dark: "github-dark" },
          keepBackground: false,
        },
      ],
    ],
  },
});

export default withContentCollections(withMDX(nextConfig));

// Expose the Workers bindings (ASSETS, IMAGES, ...) to `next dev`.
initOpenNextCloudflareForDev();
