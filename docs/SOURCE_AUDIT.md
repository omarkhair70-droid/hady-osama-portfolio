# Source & Asset Audit

Audit date: 10 December 2026

| Source | Public items inspected | Local media | Notes |
|---|---:|---:|---|
| @hadygraphy | 12 posts | 28 images | Current logged-out grid only |
| @hadygphy | 12 posts | 23 images | Current logged-out grid only |
| @dedography | 11 posts | 22 images | Current logged-out grid only |
| Behance | 12 first-page projects | 11 original covers | Party MR1 cover unavailable; related Instagram frame labelled as such |

Instagram extraction total: 35 posts, 73 unique image files, 30.90 MB.
Behance covers: 11 files, 0.75 MB.
Canonical local image library: 84 source JPEG files, 31.65 MB. In addition, 37 unique WebP cover derivatives (4.94 MB) are used for hero, chapter and Behance-card display; this reduces selected-cover transfer size by approximately 65% while preserving all JPEG originals.

## Instagram access boundary

The public profile view exposed 12, 12 and 11 post links respectively. Clicking the profile's “Show more posts” control opened Instagram's sign-in dialog and did not expand the public grid. Older posts were not guessed or fabricated. Request an official Instagram account data export from Hady to complete the historical archive.

## Behance access boundary

The public Behance profile's first page exposed 12 projects. Eleven cover assets were retrieved. The Party MR1 cover URL returned 404 and is represented in the site by a related Instagram frame, explicitly labelled `RELATED FRAME`. The next-page route and individual project pages returned access errors during this capture; full project galleries remain uncollected.

## Image capture method

Instagram image elements were captured from public post pages at their loaded source resolution. The capture removes the login dimmer, page chrome and carousel controls, then clones the original image element into an isolated browser layer before writing a local JPEG. The contact sheets in the local research folder were visually reviewed for overlays and mismatched media.

## Additional indexed Behance titles (not yet imported)

The public search index for Hady's Behance profile also surfaced these project titles alongside some first-page projects already imported:

- NFSA Bts
- Ceramica Platino
- Behind The Scenes (LG)
- Bts Eyad Elmoogy
- Party Shehab & Massar Egbari
- Fashion Photography With Nagham Saleh

These are retained as retrieval leads only. The profile's next-page route and individual project links were not accessible from the current public session, so no project IDs, images, dates or credits are invented and these titles are not yet displayed as live project cards. Revisit them when the second page or direct project URLs are available.

## Deployment checkpoint

- The `feat/hady-cinematic-archive` branch has an automatically updated Vercel preview; the Phase 03 preview was verified in `READY` state after the research and design implementation.
- The production deployment still points to `main` at `8b36dc2`; the new portfolio has not been promoted to production.
- The preview is protected by Vercel Authentication. Review access is provided through a temporary share link; verify its current expiry in Vercel before forwarding it.

## Updated portfolio architecture — 10 December 2026

The site now has eight discipline entry points: On Set & BTS, Live Music, Events & Performance, Portraits & People, Fashion & Beauty, Lifestyle, Commercial & Brand, and Sport & Movement. Six separate editorial chapters cover On Set, Live Music, Events, Portraits, Fashion and Lifestyle. Commercial and Sport remain discoverable through the Behance project index until the original archive supports deeper galleries.

The Instagram archive now has List and Grid modes, category filters, a full-screen viewer, keyboard navigation and source-backed production-credit extraction. The Behance project archive is a responsive grid with independent category filters. Invalid zero-dimension media is excluded from rendered galleries: 73 image files were captured, 72 stills pass dimension validation, and one zero-dimension placeholder is not displayed. Thirty-seven selected story and Behance covers use WebP derivatives (about 4.94 MB total), approximately 65% smaller than their JPEG originals; canonical JPEGs are retained for full-resolution sequences.

The AOP, IPA, Sony World Photography Awards, Abbey Road Music Photography Awards and World Food Photography Awards research is documented in `docs/PHOTOGRAPHY_BENCHMARK.md`. Award-winning website research, exact award tiers and live site analysis are documented in `docs/PHASE_03_WEB_AWARDS_RESEARCH.md`. The curation map, discipline art direction and Phase 03 acceptance criteria are in `docs/PHASE_03_ART_DIRECTION.md`. These awards and external photographers remain internal benchmarks only; the public site does not attribute their work, clients or awards to Hady.

Food & Drink and Weddings remain conditional disciplines. Hady's Behance profile mentions them, but the current 35-post public Instagram sample does not provide a substantial dedicated set. Do not publish empty or stock-filled galleries.

Browser QA for Phase 03: 8 discipline cards, 6 chapters, 35 archive rows in both List and Grid modes, 3 Events rows after filtering, 3 Commercial Behance projects, 1 Sport Behance project, viewer open/close with Escape, 4 source-backed credits on the Breadfast sequence, mobile menu, no horizontal overflow at 390px, zero page errors and zero failed network requests.
## Whole-site experience audit — Phase 04

The whole-site reference research, baseline audit, implementation decisions and QA results are documented in docs/PHASE_04_WHOLE_SITE_EXPERIENCE.md.

Public profile facts used: Taplink describes Hady as a creative photographer specializing in BTS, fashion, portrait, food, commercial, coverage and advertising; based in Cairo and available worldwide. The same public page lists tel:+201128125025 and links to Instagram, Behance, TikTok, LinkedIn and Facebook. No email address was listed.

Implemented: five primary navigation routes, active-section state, direct chapter routing from discipline cards, skip link, reading progress, About and Contact copy from the public profile, direct phone and booking CTAs, full public social footer, keyboard-managed mobile menu and viewer, SEO/social metadata, Person JSON-LD, dedicated 1200x630 Open Graph card, robots.txt and sitemap.xml.

QA: production build passed; Oxlint reported zero warnings/errors; browser test passed at 320, 360, 390, 768, 1024, 1440 and 1920 pixels with no horizontal overflow; 68/68 images loaded; zero broken images, JavaScript errors or failed requests; robots.txt and sitemap.xml both returned HTTP 200.

The production deployment remains unchanged until Hady approves the public bio, phone/contact details, final images and credits.
