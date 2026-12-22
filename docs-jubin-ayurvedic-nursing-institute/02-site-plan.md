# 02 — Site plan

One page, `index.html`. Sections in order, with their anchor ids.

| # | Section | id | Content |
|---|---|---|---|
| — | Header | `top` | Logo + "JUBIN / Institute of Ayurved Nursing", menu, call link, **Apply now** |
| — | Hero | — | Full-screen campus slider (2 images, cross-fade every 6 s, slow zoom, dots, "Artistic impression" tag) with a key-facts card on the left: admissions pill, H1 institute name, place + Est. 2025, affiliation, courses / seats / eligibility, 2 chips, tagline "Train in the art of care, rooted in Ayurveda.", Apply now + WhatsApp. Fees and a Director row were tried and dropped (too salesy / the monogram looked odd); fees stay in the course cards, the Director in Leadership. On phones (≤860 px) the images sit on top and the card below. Previous split layout: git tag `hero-v1-split` |
| — | Ribbon | — | 2025 established · 3 courses · 60 seats per course · 10+2 eligibility |
| 01 | Courses | `courses` | 3 cards: duration, eligibility, admission, fee, seats, per-course Apply button |
| 02 | About | `about` | What the institute runs + 4 checklist facts (affiliation, council, admission, eligibility) |
| 03 | At a glance | — | Count-up: 3 courses · 180 seats · 4 yrs B.Sc. · 2025 |
| 04 | What you will learn | `campus` | 6 representative photos, "Images are for illustration only" |
| 05 | Admissions | `admissions` | 4 steps + helpline bar (Apply / WhatsApp) |
| 06 | Leadership & recognition | `leadership` | Director card + university / council / govt cards |
| 07 | Contact | `contact` | Address, phones, admission contacts, emails, Google Map |
| — | Apply band | `apply` | Final call to action |
| — | Footer | — | Address, course links (open drawer), institute links, our institutes |

## Always on screen

- Floating **WhatsApp** (all sizes) and **Call** (desktop) buttons, bottom right.
- On phones (≤560 px): a sticky bottom bar with **Call now | Apply now**.

## Apply now → enquiry drawer

Every element with `data-apply` opens the drawer. Add `data-course="BNYS"` (exact option
text) to pre-select a course. The drawer also opens on page load if the URL has
`#apply-now` or `?apply=1`, which is useful for ad links.

Details in [04-lead-form.md](04-lead-form.md).

## SEO

- Title and meta description name the institute, the three courses and Sri Ganganagar.
- Canonical, Open Graph and Twitter tags point to the growthentic.in URL.
- JSON-LD `CollegeOrUniversity` with address, phone, director, courses, affiliation.
- `robots.txt` and `sitemap.xml` are included. Crawlers only read `robots.txt` at a
  domain's root, so on growthentic.in add the sitemap line to the main site's
  `robots.txt` instead.
