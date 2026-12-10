# Hady Osama — The Image Index

A bespoke editorial photography archive for Hady Osama, built with React, TypeScript, Vite and Framer Motion. This is a new visual direction rather than a reskin of the earlier portfolio concept.

## Art direction

The site is conceived as **THE IMAGE INDEX**: an editorial photographic archive with eight discipline entry points, six image-led chapters, a dark charcoal / warm paper visual system, restrained signal-red accents, serif display typography, and a keyboard-accessible image viewer with source-backed production credits.

- On-set stills — `@hadygraphy`
- Live events — `@hadygphy`
- Lifestyle / fashion — `@dedography`

See [docs/ART_DIRECTION.md](docs/ART_DIRECTION.md) for the original visual direction. [docs/PHOTOGRAPHY_BENCHMARK.md](docs/PHOTOGRAPHY_BENCHMARK.md) contains the photographer and photography-award research. [docs/PHASE_03_WEB_AWARDS_RESEARCH.md](docs/PHASE_03_WEB_AWARDS_RESEARCH.md) documents awarded photography websites, exact award tiers and digital-experience analysis. [docs/PHASE_03_ART_DIRECTION.md](docs/PHASE_03_ART_DIRECTION.md) contains the curation map, per-discipline art direction and Phase 03 acceptance checklist. [docs/CREATIVE_BRIEFS.md](docs/CREATIVE_BRIEFS.md) contains the project brief and discipline briefs. See [docs/ASSET_HANDOFF.md](docs/ASSET_HANDOFF.md) for the official Instagram export handoff required to complete the historical archive.

## Imported work

- 35 posts currently visible on the three public Instagram profile grids.
- 73 unique Instagram image frames captured as local assets (30.90 MB); 72 dimension-validated stills are eligible for display and one zero-dimension media placeholder is excluded.
- 84 canonical JPEG image assets (Instagram frames + Behance covers), approximately 31.65 MB, plus 37 unique optimized WebP cover derivatives (approximately 4.94 MB). The selected cover derivatives are 65% smaller than their JPEG originals; all source JPEGs are preserved for full-resolution sequences.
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

The production build has passed. Desktop and mobile QA covers 8 discipline cards, 6 chapters, 35 archive rows in List and Grid modes, Events filtering, Behance Commercial/Sport filters, source-backed project credits, viewer keyboard dismissal, mobile navigation and responsive layouts. The remaining work is full archive acquisition, project/credit review with Hady and final approval before production promotion.

## Public sources

- Behance: https://www.behance.net/hadyosama2
- On-set stills: https://www.instagram.com/hadygraphy/
- Live / events: https://www.instagram.com/hadygphy/
- Lifestyle: https://www.instagram.com/dedography/
- Enquiries: https://taplink.cc/hadyosamaph

## Deployment checkpoint (10 December 2026)

The `feat/hady-cinematic-archive` branch preview is deployed on Vercel and is verified separately from production. Every push updates the branch preview. Production remains on `main` at `8b36dc2`; no production promotion has been performed. The preview uses Vercel Authentication, so review access is provided through a temporary share link outside this repository.

