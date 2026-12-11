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

## V09 — Asset, performance and QA workflow

V09 adds a repeatable quality gate around the whole-site creative work:
- Asset audit: all 110 unique local image paths referenced by stories, covers and Behance entries return HTTP 200 on the Vercel Preview. All 73 story media records have alt text; 72 dimension-valid stills are displayed and one zero-dimension Reel placeholder remains excluded.
- Source metadata: story captions are consolidated across all grouped posts, production credits are extracted and de-duplicated, and missing source dates remain explicitly undated.
- Performance: Framer Motion uses `LazyMotion` with a dynamically imported feature bundle. The main JavaScript entry decreased from 506.73 kB / 143.55 kB gzip to 402.45 kB / 108.67 kB gzip; motion features are emitted as a separate 54.43 kB / 21.51 kB gzip chunk.
- Build gate: `npm run build` now runs `oxlint && tsc -b && vite build`. Latest tested run passed with 0 lint warnings, 0 lint errors and a successful TypeScript / Vite build.
- Focused visual QA reviewed the signature hero and story viewer at desktop and 400px mobile widths, including the three hero arrangements and multi-post source credits.

See [docs/PHASE_09_ASSET_PERFORMANCE_QA.md](docs/PHASE_09_ASSET_PERFORMANCE_QA.md) for the complete inventory, measurements and remaining QA gates.

## V10 — Complete immersive experience

V10 replaces the section-based portfolio shell with one image-led environment:
- A selected-image home stage with desktop neighbour previews, mobile single-frame composition, swipe / keyboard navigation, category filtering and a horizontal image index.
- Shared-image transitions from the home stage into each project experience.
- A dedicated project scene with contain-fit photography, frame navigation, thumbnails, original source links, project metadata and extracted production credits.
- A complete 38-project index combining 26 grouped Instagram stories and 12 Behance entries.
- Eight photographic worlds with original cover images, project counts and category-specific entry.
- Dedicated About and Contact scenes.
- A shared editorial navigation shell, optional Light / Dark palette, reduced-motion support, scene focus trapping and Escape dismissal.
- Desktop and mobile compositions are art-directed separately. At 400px and 320px, the home stage was measured with no document-level horizontal overflow.

The active entry point no longer renders the previous section-based shell. The former page structure and stylesheet have been replaced by the immersive experience architecture. See [docs/PHASE_10_IMMERSIVE_EXPERIENCE.md](docs/PHASE_10_IMMERSIVE_EXPERIENCE.md).

## V11 — Live reference walkthrough and corrected creative target

The three reference websites were entered and navigated in a live browser, including their project sequences, alternate views, archives and transitions. The walkthrough corrected the V10 interpretation: the target is a connected photographic journey, not a static premium landing page.

- Sofia Shcherbak: dual-frame project entry, technical context, numbered contact sheet, individual-frame view, scroll progress and automatic next-photoset handoff.
- Kenichi Aikawa: three-world cylindrical category discovery (Work / Fashion / Journey), persistent glass controls, vertical image sequences, individual gallery view and alternate List / Grid / Layout presentations.
- Madeleine Dalla: full-bleed editorial project entry, asymmetrical image storytelling, full-screen menu, overlapping project wall, typography-led archive and next-project handoff.

The intended Hady flow is a three-world entry (On-set / Production, Live / Events, Lifestyle / Fashion), spatial project discovery, editorial project stories, alternate image views and continuous progression between projects. The eight existing disciplines remain discoverable inside those primary worlds.

V10 is a working technical foundation, not the final creative target. See [docs/PHASE_11_LIVE_REFERENCE_WALKTHROUGH.md](docs/PHASE_11_LIVE_REFERENCE_WALKTHROUGH.md) for the live observations, detailed synthesis, content integrity boundaries and V11 implementation scope.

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

V10 runs `oxlint && tsc -b && vite build`; the latest tested build passed with 0 lint warnings and 0 errors. Vite transformed 2,658 modules. Main JavaScript is 377.29 kB / 103.91 kB gzip; deferred motion features are 107.22 kB / 37.50 kB gzip. The home scene, shared-image project transition, project viewer, complete index, eight worlds, About and Contact were reviewed on desktop. Responsive QA at 400px and 320px confirmed the home stage fits the viewport without document-level horizontal overflow; the mobile index and project viewer were also reviewed. Keyboard Escape dismissal and focus management were added. Full keyboard-only review, every filter/source link and complete archive acquisition remain before production approval.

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

