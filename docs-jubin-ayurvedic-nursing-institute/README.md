# Jubin Institute of Ayurved Nursing — project docs

Website for **Jubin Institute of Ayurved Nursing**, Sri Ganganagar (Rajasthan).
Built by Growthentic as a **pitch demo** to win the client; lead capture, email and the
final domain are set up later.

- Public URL: `https://growthentic.in/jubin-ayurvedic-nursing-institute` (growthentic.in proxies
  it from `https://jubin-ayurvedic-nursing-institute.vercel.app`; see [05-deploy.md](05-deploy.md))
- Site code: [`../website-jubin-ayurvedic-nursing-institute/`](../website-jubin-ayurvedic-nursing-institute/)
- Status (2026-12-22): demo built, enquiry form in **demo mode** (nothing is sent yet).

## Rule for content

**The site shows only what the client's PDF says** (`source/ayurved-site-information.pdf`,
kept on the local machine only: it is git-ignored because the repo is public. Its contents
are summarised in [01-institute-info.md](01-institute-info.md)).
The client asked for this. The PDF also says (in Hindi): *show only current, verified
approvals and courses for which valid documents exist.* Do not add facts from the web
(rankings, facilities, hostel, hospital, AISHE code, etc.) unless the client confirms them.

## Files

| File | What it holds |
|---|---|
| [01-institute-info.md](01-institute-info.md) | All facts from the PDF, plus open questions for the client |
| [02-site-plan.md](02-site-plan.md) | Page sections and where each fact appears |
| [03-design.md](03-design.md) | Colours, fonts, images and photo credits |
| [04-lead-form.md](04-lead-form.md) | Enquiry drawer, and how to connect Google Sheets + email later |
| [05-deploy.md](05-deploy.md) | Deploy to Vercel and serve under growthentic.in |
| `source/` | Client PDF, original logo and building image, early web research |

## Folder layout

```
jubin-ayurved/
├─ academy-reference/                       ← original template — delete when done
├─ docs-jubin-ayurvedic-nursing-institute/  ← this folder
│  └─ source/                               ← client files (keep)
└─ website-jubin-ayurvedic-nursing-institute/  ← deploy this folder
   ├─ index.html
   ├─ css/  style.css, bootstrap.min.css
   ├─ js/   main.js
   ├─ img/  logo, hero, gallery, og-image
   ├─ vercel.json, robots.txt, sitemap.xml
```

## Clean-up later

Once the site is approved, delete `academy-reference/`. Everything needed from it has
been moved or copied: the client PDF, logo, building image and research notes are in
`source/`, and Bootstrap CSS is in the website folder.
