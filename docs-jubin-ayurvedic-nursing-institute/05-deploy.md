# 05 — Deploy

Target URL: **`https://growthentic.in/jubin-ayurvedic-nursing-institute/`**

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
before the base tag applies. Use the trailing-slash URL in links and ads to avoid them.

## Step 1 — Deploy the site as its own Vercel project

Either way works:

- **Vercel CLI:** in the website folder run `npx vercel` (first time) then `npx vercel --prod`.
- **Git:** push the folder to a GitHub repo, import it in Vercel. Framework preset: *Other*,
  no build command, output directory: `.` (the root).

You get a URL like `https://jubin-ayurvedic-nursing-institute.vercel.app`. That's a good
link to share with the client for a quick preview.

## Step 2 — Serve it under growthentic.in

Depends on how growthentic.in is hosted.

### A. growthentic.in is on Vercel (recommended): rewrite to the project

In the **growthentic.in** project's `vercel.json`:

```json
{
  "rewrites": [
    { "source": "/jubin-ayurvedic-nursing-institute", "destination": "https://jubin-ayurvedic-nursing-institute.vercel.app/" },
    { "source": "/jubin-ayurvedic-nursing-institute/:path*", "destination": "https://jubin-ayurvedic-nursing-institute.vercel.app/:path*" }
  ]
}
```

If growthentic.in is a **Next.js** app, put the same rules in `next.config.js` under
`async rewrites()`. Redeploy growthentic.in, then open the URL.

### B. Copy the files into the growthentic.in site

Copy the folder contents to `public/jubin-ayurvedic-nursing-institute/` (Next.js / Vite) or
to the same folder on the web root (Hostinger `public_html/`).
- Hostinger / Apache: `…/jubin-ayurvedic-nursing-institute/` serves `index.html` automatically.
- Next.js: add a rewrite
  `{ source: "/jubin-ayurvedic-nursing-institute", destination: "/jubin-ayurvedic-nursing-institute/index.html" }`
  plus the same for the trailing-slash path, because `public/` folders don't serve `index.html` by themselves.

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
