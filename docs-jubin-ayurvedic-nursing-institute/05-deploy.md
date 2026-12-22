# 05 — Deploy

Public URL: **`https://growthentic.in/jubin-ayurvedic-nursing-institute`** (no trailing slash, see Step 2)

## Current setup (2026-12-22)

- **Live:** https://jubin-ayurvedic-nursing-institute.vercel.app
- Vercel project `jubin-ayurvedic-nursing-institute` (account prashant-1012), connected to
  GitHub repo `prashant-1012/jubin-ayurvedic-nursing-institute`.
- **Auto-deploy:** every push to `main` deploys to production. Pushes to other branches
  get a preview URL.
- Project settings: Root Directory `website-jubin-ayurvedic-nursing-institute`, Framework
  "Other", no build command.
- Manual deploy from this PC: run `npx vercel --prod` from the **repo root**, not the
  website folder. The local link (`.vercel/`, git-ignored) lives at the root.

The site is plain static files (no build step). Deploy the folder
`website-jubin-ayurvedic-nursing-institute/`.

## Works under a sub-path

All asset paths are relative (`css/…`, `img/…`). A small script at the top of `<head>` sets
a `<base href>` to the current folder, so the page works at:

- `https://<project>.vercel.app/` (root)
- `https://growthentic.in/jubin-ayurvedic-nursing-institute/`
- `https://growthentic.in/jubin-ayurvedic-nursing-institute` (no trailing slash)

There is no redirect, so it can't loop with hosts that strip trailing slashes. With the
no-slash URL, Chrome's preload scanner makes a few harmless early requests to `/css/…`
before the base tag applies. On growthentic.in these get a 404 and are ignored. The page
itself loads correctly (checked in headless Chrome).

## Step 1 — Deploy the site as its own Vercel project

Either way works:

- **Vercel CLI:** in the website folder run `npx vercel` (first time) then `npx vercel --prod`.
- **Git:** push the folder to a GitHub repo, import it in Vercel. Framework preset: *Other*,
  no build command, output directory: `.` (the root).

You get a URL like `https://jubin-ayurvedic-nursing-institute.vercel.app`. That's a good
link to share with the client for a quick preview.

## Step 2 — Serve it under growthentic.in

**How growthentic.in is hosted (checked 2026-12-22):** it's a **Next.js 16 app on Vercel**
(repo `prashant-1012/growthentic`, local `d:/My Projects/growthentic`). **Hostinger only
holds the domain and DNS** (nameservers `*.dns-parking.com`, A record → Vercel
`216.198.79.1`). So nothing gets uploaded to Hostinger: no `public_html` folder, no FTP.

growthentic's `next.config.ts` proxies the path to this project with external rewrites:

```ts
const clientSites = [
  { slug: "jubin-ayurvedic-nursing-institute",
    origin: "https://jubin-ayurvedic-nursing-institute.vercel.app" },
];
// inside nextConfig:
async rewrites() {
  return clientSites.flatMap(({ slug, origin }) => [
    { source: `/${slug}`, destination: `${origin}/` },
    { source: `/${slug}/:path*`, destination: `${origin}/:path*` },
  ]);
},
```

To add another client demo later, add one entry to `clientSites`.

What this means:
- **One deploy updates both URLs.** A push to this repo's `main` redeploys the Vercel
  project, and growthentic.in shows the new version straight away. growthentic only needs
  a redeploy when the rewrite itself changes.
- **Caching: growthentic.in's edge caches the proxied files for as long as this site's
  `Cache-Control` allows.** On 2026-12-22, css/js were set to 30 days, so after the hero
  release growthentic.in served the new page with the old CSS/JS (vercel.app was fine).
  Fixed in `vercel.json`: css/js `max-age=0, must-revalidate`, images `max-age=86400` (1 day).
  `index.html` also loads `css/style.css?v=3` and `js/main.js?v=3`. If growthentic.in ever
  shows stale files, bump `?v=`. A swapped photo with the same file name can be up to a
  day stale on growthentic.in, so use a new file name for urgent swaps.
- **No trailing slash.** Next.js 308-redirects `/jubin-ayurvedic-nursing-institute/` to
  `/jubin-ayurvedic-nursing-institute`. The `<base>` script makes relative paths work there.
  The canonical, `og:url`, JSON-LD `url` and `sitemap.xml` all use the no-slash URL. Use the
  no-slash URL in links and ads too.

## Step 3 — After it's live

- [ ] Open on phone and desktop; click every Apply button; submit a test enquiry.
- [ ] Check `https://growthentic.in/jubin-ayurvedic-nursing-institute/img/og-image.jpg` loads
      (used for WhatsApp/Facebook link previews).
- [ ] Add `Sitemap: https://growthentic.in/jubin-ayurvedic-nursing-institute/sitemap.xml`
      to growthentic.in's root `robots.txt`.
- [ ] When the lead form is connected (see 04), test again and check the sheet + email.

## Later: the client's own domain

If the client buys a domain (e.g. on Hostinger), add it to the standalone Vercel project
(**Settings → Domains**). Then in Hostinger DNS add:

| Type | Name | Value |
|---|---|---|
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |

Vercel shows the exact records to use. Then update the canonical, `og:url`, `og:image`,
JSON-LD URLs, `robots.txt` and `sitemap.xml` in the site to the new domain.
