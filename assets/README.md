# Assets & content guide

This site is a static rebuild of the Framer portfolio (portfoliotest12.framer.website).
Plain HTML/CSS/vanilla JS, no framework, no build step. Multi-page, clean URLs.

## Structure
```
index.html              home (hero → work → services → trusted → stats → testimonials → faq → playground → contact)
about-me/               /about-me/
all-projects/           /all-projects/  (grid of all 14 projects)
playground/             /playground/    (short projects + photography)
projects/<slug>/        per-project detail pages (14)
css/style.css           design system: tokens, components, animations, responsive
js/data.js              ← SINGLE SOURCE OF TRUTH: projects, services, stats, testimonials, faq, socials
js/app.js               injects header/footer, runs animations, renders pages from data.js
assets/work/            Figma frames (reused as galleries for the non-Framer projects)
assets/framer/          images harvested from the live Framer site (optimised to ≤1600px, JPEG 82%)
```

## Fonts
Inter (400–900) + Fragment Mono — both Google Fonts, exact match to the live site. Nothing to license.

## Projects (14)
6 from Framer: Polarix, Tatkaa, Oeno, Ulte Seedhe Gaane, VedVedanta, Pono Poke.
8 more from the Figma set: Astral, Aereo, Bosco, Typo, USG, Posters, 3D Animation, Logofolio.
- Polarix & Pono Poke: Framer cover + Figma-frame galleries.
- Tatkaa / Oeno / Ulte / VedVedanta: images harvested from the live site.
- VedVedanta: only one image exists on the live site → single-image detail page.
Edit the `projects` array in **js/data.js** to re-order, re-group frames, or change covers.

## ✎ What to fill in (all in js/data.js unless noted)
1. **Project write-ups** — `info` + `credit` for every project marked `placeholder:true`
   (all except Polarix). Placeholder pages show a ⚠︎ note until you replace them.
2. **Services 02–04** — real `body` copy (Strategy/01 is already real).
3. **Client logos** — `clients` array is placeholder ("Your Client" ×5). Add real brands only;
   don't ship unverified "Trusted by …" claims.
4. **Testimonials** — `testimonials` array is placeholder; replace with real, attributable quotes.
5. **FAQ 2–6** — real answers (Q1 is already real).
6. **Contact** — real `email` + `socials` URLs in js/data.js. (Home contact block also has the
   email hard-coded in index.html — update both, or wire it to data if you prefer.)

## Re-optimising / adding images
macOS, no extra tools:
`sips -Z 1600 "in.jpg" --out "out.jpg"`                       # cap long edge
`sips -s format jpeg -s formatOptions 82 "in.png" --out "out.jpg"`   # PNG → JPEG

## Run locally
`cd website-test && python3 -m http.server 8777` → open http://localhost:8777/
(Clean URLs need serving from the site root; a GitHub Pages *project* subpath would need path tweaks.)
