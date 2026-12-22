# 03 — Design

Based on the free **"Academy" template by uiCookies** (free for commercial use). It keeps
the template's layout ideas: numbered section eyebrows, gold hairlines, corner frame on
the hero, gallery grid, count-up stats. It is re-themed for an Ayurveda institute.

## Palette (CSS variables in `css/style.css`)

| Variable | Hex | Use |
|---|---|---|
| `--forest` | `#173D2E` | Headings, dark bands, drawer header |
| `--forest-800` | `#0F2A20` | Footer |
| `--red` | `#B0262C` | Jubin red (from logo/building sign): buttons, links, prices |
| `--gold` | `#B8892E` | Turmeric gold: hairlines, numerals |
| `--gold-light` | `#E0B95C` | Gold on dark backgrounds |
| `--gold-ink` | `#7A5A16` | Gold text on light backgrounds (passes contrast) |
| `--leaf` | `#3F7A4F` | Logo wreath green: check marks |
| `--paper` | `#F4F1E8` | Page background |

## Fonts

Google Fonts: **Fraunces** for headings (serif, italic used for emphasis) and **Libre
Franklin** for body text.

## Images (`website-.../img/`)

All converted to WebP, about 15–250 KB each. Hero slides are kept at their native 1672 px width: ask the client for 2500 px+ originals. Originals of client files are in `source/assets/`.

| File | Source | Notes |
|---|---|---|
| `logo.png` | Client (`source/assets/logo-original.webp`) | Only 65×65 px — **ask for a larger one** |
| `apple-touch-icon.png` | Logo upscaled to 180 px | Replace when a large logo arrives |
| `hero-1-front.webp` (1672×941), `hero-1-front-m.webp` (820×941 phone crop), `og-image.jpg` | Client building image, front view (`source/assets/campus-building-original.png`) | Hero slide 1. Sign reads "Institute of Ayurvedic Nursing" |
| `hero-2-students.webp`, `hero-2-students-m.webp` | Campus image with students (`source/assets/campus-students-original.png`, was `academy-reference/img/JUBIN Ayurvedic Nursing Campus.png`) | Hero slide 2. Looks AI-generated, so the hero shows an "Artistic impression" tag. **Confirm with client** |
| `about-student.webp` | Unsplash — Fotos, photo-1659353888906 | Indian woman in white coat |
| `gallery-nurse.webp` | Unsplash — EqualStock, photo-1741707039536 | Indian nurse in blue scrubs |
| `gallery-shirodhara.webp` | Unsplash — Charanjeet Dhiman, photo-1775133263714 | Shirodhara therapy |
| `gallery-classroom.webp` | Unsplash — CIMT Hooghly, photo-1709290749293 | Indian classroom |
| `gallery-herbs.webp` | Unsplash — Katherine Hanlon, photo-1492552085122 | Mortar and pestle |
| `gallery-ward.webp` | Unsplash — Irshad Pathan, photo-1778151270757 | Hospital ward |
| `gallery-yoga.webp` | Unsplash — Abhayaranya Yoga Ashram, photo-1758797316894 | Indian woman, yoga |

Unsplash licence: free to use, no attribution required. Photo pages are at
`https://unsplash.com/photos/<id>`. These are **placeholders**: replace them with the
client's real photos once received. The page labels them "Images are for illustration only".

To swap a photo: keep the same file name and a similar shape (gallery tile 1 is portrait
4:5, tile 2 is wide, the rest are 4:3), export as WebP at quality ~72.
