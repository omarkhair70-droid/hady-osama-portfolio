# Hady Osama — The Image Index

A bespoke editorial photography archive for Hady Osama, built with React, TypeScript, Vite and Framer Motion. This is a new visual direction rather than a reskin of the earlier portfolio concept.

## Art direction

The site is conceived as **THE IMAGE INDEX**: an editorial photographic portfolio with eight discipline entry points, six image-led chapters, a dark charcoal / warm paper visual system, restrained signal-red accents, serif display typography, a clear five-part navigation, direct enquiry routes, and an accessible image viewer.

- On-set stills — `@hadygraphy`
- Live events — `@hadygphy`
- Lifestyle / fashion — `@dedography`

See [docs/ART_DIRECTION.md](docs/ART_DIRECTION.md) for the original visual direction. [docs/PHOTOGRAPHY_BENCHMARK.md](docs/PHOTOGRAPHY_BENCHMARK.md) contains the photographer and photography-award research. [docs/PHASE_03_WEB_AWARDS_RESEARCH.md](docs/PHASE_03_WEB_AWARDS_RESEARCH.md) documents awarded photographer websites. [docs/PHASE_03_ART_DIRECTION.md](docs/PHASE_03_ART_DIRECTION.md) contains image curation and discipline art direction. [docs/PHASE_04_WHOLE_SITE_EXPERIENCE.md](docs/PHASE_04_WHOLE_SITE_EXPERIENCE.md) documents the whole-site award research, UX audit, navigation, About, Contact, SEO, accessibility, performance and implementation results. [docs/CREATIVE_BRIEFS.md](docs/CREATIVE_BRIEFS.md) contains the project and discipline briefs. See [docs/ASSET_HANDOFF.md](docs/ASSET_HANDOFF.md) for the official Instagram export handoff required to complete the historical archive.

## V07 — Reference-led experience

The whole-site direction now translates three inspected photographer experiences into original Hady-specific interactions:
- Sofia Shcherbak: signature image ribbon, corner registration marks, split monogram and Change Animation (Ribbon / Mosaic).
- Kenichi Aikawa: a Journey project mode with large naturally proportioned frames, previous / next project controls and Wide / Alternating layouts.
- Madeleine Dalla: an overlapping Project Wall built from Hady's existing Behance covers, with project selection, navigation and a complete index.

The implementation uses only Hady's existing photography and project covers. It does not copy third-party photographs, source code or branding, and it adds no sound without project-specific assets and permission. See [docs/PHASE_07_REFERENCE_LED_EXPERIENCE.md](docs/PHASE_07_REFERENCE_LED_EXPERIENCE.md).

## V08 — Full-site reference reconstruction

V08 extends the three reference systems across the whole portfolio:
- Sofia Shcherbak: three signature image arrangements (Ribbon, Mosaic, Stack), selected-frame state, and numbered Journey navigation.
- Kenichi Aikawa: Stage / Visual / Index discipline explorer, category navigation, Journey layout switching, frame jumps and Change View.
- Madeleine Dalla: animated Project Wall, full-screen Projects Index / Close overlay, editorial Project Detail views with previous / next navigation and direct original-source links, and site-wide Light / Dark mode. The detail views use only the cover data currently available; full galleries and metadata are not fabricated.
- Story discovery, chapters, archive entries and project cards now use scroll and hover choreography with reduced-motion support.

The implementation uses Hady's existing photographs and project covers, not third-party images, code or branding. Behance pages returned HTTP 403 during the attempted direct inspection, so only the existing twelve covers and source links are available; full Behance galleries are not fabricated. See [docs/PHASE_08_FULL_SITE_RECONSTRUCTION.md](docs/PHASE_08_FULL_SITE_RECONSTRUCTION.md).

## Imported work

- 35 posts currently visible on the three public Instagram profile grids.
- 73 unique Instagram image frames captured as local assets (30.90 MB); 72 dimension-validated stills are eligible for display and one zero-dimension media placeholder is excluded.
- 84 canonical JPEG image assets (Instagram frames + Behance covers), approximately 31.65 MB, plus 37 unique optimized WebP cover derivatives (approximately 4.94 MB). The selected cover derivatives are 65% smaller than their JPEG originals; all source JPEGs are preserved for full-resolution sequences.
- Dedicated 1200 × 630 social preview card, canonical URL, Open Graph/Twitter metadata, Person structured data, robots.txt and sitemap.xml.
- 26 grouped stories across on-set stills, live music, events, portraits, fashion and lifestyle.
- 8 discipline entry points: On Set & BTS, Live Music, Events & Performance, Portraits & People, Fashion & Beauty, Lifestyle, Commercial & Brand, and Sport & Movement.
- 6 distinct narrative chapters (On Set, Live Music, Events, Portraits, Fashion and Lifestyle), a 35-post archive with List/Grid views and discipline filters, and a separately filterable responsive Behance project grid.
- 12 first-page Behance project entries: 11 original public cover images and one clearly labelled related Instagram frame for Party MR1, whose Behance cover could not be retrieved in this session.

The site uses local image assets rather than hotlinked Instagram CDN URLs. Food & Drink and Weddings remain pending until Hady supplies enough original work to support dedicated galleries. External award winners are research references only; their awards and photographs are not presented as Hady's.

## Important archive limits

This is not yet a complete historical account export. Instagram's logged-out public profile view exposed 12 posts on `hadygraphy`, 12 on `hadygphy`, and 11 on `dedography`. The public “Show more posts” action opened a login gate and did not reveal older posts. A complete archive needs Hady's official Instagram data export or direct delivery of the original files.

Behance's first public page exposed 12 projects. The pagination page and individual project pages were not reliably accessible from the current environment, so the import contains project links and public cover images rather than full-resolution galleries. Additional Behance pages and project images remain to be collected.

## Build and QA

```bash
npm install
npm run dev
npm run build
```

The V05/V06 baseline build and archive checks passed, including the full-size contain-fit regression check for portrait and landscape images. V08 TypeScript and Vite build passes (2,655 modules transformed). Focused desktop QA verified Ribbon/Mosaic/Stack, category Stage navigation, Journey controls, Project Wall selection, Projects Index open/select/close, Project Detail open/next/close and Light/Dark switching. Responsive QA at 400px reviewed the signature hero, Stage, category dock, mobile Stack, two-column Projects Index and stacked Project Detail; DevTools showed no visible runtime errors. Full keyboard/focus review, all filters and destinations, all viewer modes and complete archive/project-detail acquisition remain before production approval.

## Public sources

- Taplink profile, public bio and booking/contact details: https://taplink.cc/hadyosamaph
- Public phone action: +20 112 812 5025
- Behance: https://www.behance.net/hadyosama2
- On-set stills: https://www.instagram.com/hadygraphy/
- Live / events: https://www.instagram.com/hadygphy/
- Lifestyle: https://www.instagram.com/dedography/
- TikTok: https://www.tiktok.com/@hadyosama98
- LinkedIn: https://www.linkedin.com/in/hady-osama-179738345/
- Facebook: https://www.facebook.com/share/1AVQafjHXR/

## Deployment checkpoint (10 December 2026)

The `feat/hady-cinematic-archive` branch preview is deployed on Vercel and is verified separately from production. Every push updates the branch preview. Production remains on `main` at `8b36dc2`; no production promotion has been performed. The preview uses Vercel Authentication, so review access is provided through a temporary share link outside this repository.

