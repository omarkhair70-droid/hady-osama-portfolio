# Phase 04 — Whole-Site Experience Review & Implementation

Date: 10 December 2026
Project: HADY OSAMA — THE IMAGE INDEX
Status: Implemented on `feat/hady-cinematic-archive`; production not promoted.

## 1. Why this phase exists

Phase 03 improved photographic curation and discipline art direction. Phase 04 deliberately widens the scope: the website must work as a complete professional experience, not only as a display surface for photographs.

The review covers first impression, information architecture, navigation, interaction, project discovery, biography, enquiry, social proof, mobile behavior, accessibility, SEO, performance and sharing.

## 2. Awarded digital experiences studied

### Madeleine Dalla — Awwwards Site of the Month, March 2020

Live site: https://www.madeleinedalla.art/
Awwwards case study: https://www.awwwards.com/madeleine-dalla-wins-site-of-the-month-march-2020.html

The Awwwards case study describes an editorial identity designed to frame the photography without overwhelming it with art direction or motion. Its strongest whole-site decisions are:
- A readable project index plus a second visual way to explore projects.
- Project pages with a clear next-project route.
- A separate archive for older projects and experiments.
- A direct About section and a dark-mode option tied to the metaphor of analogue negatives.
- Restrained typography and rollover motion.
- A lightweight implementation that preloads only essentials and relies mainly on CSS animation.
- Accessibility-aware title animation and an offline-capable PWA presentation mode.

**Lesson for Hady:** a photographer's site needs more than a gallery. Visitors should be able to enter through disciplines, browse the archive, understand the photographer, and continue from one project to another. Motion must serve discovery rather than compete with the work.

### Sofia Shcherbak — CSSDA Website of the Day, April 2024

Live site: https://www.phsofia.com/
CSSDA: https://www.cssdesignawards.com/sites/sofia-shcherbak/45343/
Agency case study: https://www.emotion-agency.com/projects/sofia-shcherbak

The agency describes an image-led experience built around photosets, a project index, deliberate transitions, and a very restrained navigation structure. It separates Home/Index, About and Contact rather than forcing every purpose into the same page area. Sound is optional, not imposed.

**Lesson for Hady:** keep the top-level navigation small and obvious. Let the work index and its discipline chapters do the deeper organizing. Contact must be easy to reach from every point in the journey.

### Kenichi Aikawa — CSSDA Website of the Day, 25 June 2026; FWA of the Day, 19 June 2026

Live site: https://aikawakenichi.com/
CSSDA: https://www.cssdesignawards.com/sites/kenichi-aikawa/49549/
Garden Eight CSSDA announcement: https://patio.garden-eight.com/en/updates/award-css-design-awards-website-of-the-day-kenichi-aikawa-2026/
Garden Eight FWA announcement: https://patio.garden-eight.com/en/updates/award-the-fwa-fwa-of-the-day-kenichi-aikawa-2026/

The portfolio uses a single sculptural browsing idea to make categories feel like different entrances into the photographer's practice. The work spans fashion, portrait, lifestyle, food and commercial advertising.

**Lesson for Hady:** categories should feel like meaningful entry points, not just arbitrary filters. A single coherent signature interaction is more valuable than several unrelated effects. The WebGL cylinder is not copied; Hady's site remains lightweight and image-first.

### Brice Darmon — award-recognised photography experience

Studio case study: https://bonhommeparis.com/en/projects/brice-darmon
Photographer site: https://www.bricedarmonstudio.com/

Bonhomme records Awwwards Site of the Day / Honorable Mention, CSSDA Website of the Day / Website of the Year, and FWA of the Day. The experience explores photography through colour-led groupings and horizontal/vertical discovery rather than relying only on conventional project cards.

**Lesson for Hady:** keep a clear discipline index for commissioners, then consider visual discovery as a secondary route through the archive. Colour and atmosphere can be useful browsing cues, but they must not replace the practical index.

### Richard Prescott — FWA Site of the Day and CSSDA recognition

Studio case study: https://375.studio/en/projects/richard-prescott

Studio375 records FWA Site of the Day, CSSDA Website of the Day and UI/UX/Innovation awards, plus an Awwwards Honorable Mention. Its image motion and large typographic identity turn the site into a coherent visual narrative.

**Lesson for Hady:** typography and motion can create a signature, but the image must remain readable and the site's core routes must remain obvious.

### Bruno Simon — CSSDA Website of the Year 2025 nominee / Best Portfolio Site

CSSDA WOTY results: https://www.cssdesignawards.com/blog/2025-website-of-the-year-winners/430/
CSSDA project: https://www.cssdesignawards.com/woty2025/sites/brunos-portfolio/

Bruno's Portfolio was named Best Portfolio Site in CSSDA's 2025 Best-in-Class results and appeared among the WOTY top ten. It demonstrates an immersive 3D experience, but its interaction is intentionally specific to a developer's personal brand.

**Lesson for Hady:** innovation should express the photographer's identity. A 3D interaction is not automatically better for a photography portfolio; Hady's own visual language should determine the technology.

### How the awards judge the experience

CSSDA distinguishes:
- **UI:** interface aesthetics and effects.
- **UX:** experience and functionality.
- **Innovation:** new design and development ideas.

Official judging explanation: https://www.cssdesignawards.com/woty2025/sites/brunos-portfolio/

This review uses all three dimensions, plus photography curation, performance, accessibility and professional trust.

## 3. Whole-site audit findings before this phase

1. The desktop navigation contained ten section links, and the mobile menu repeated the same long list.
2. The "Selected work" link pointed to an editorial introduction rather than a real work index.
3. Discipline cards sent visitors to a generic archive filter instead of the relevant story chapter.
4. The About copy was generic and did not use Hady's public self-description, service scope or worldwide availability.
5. Enquiry actions depended only on an external Taplink page; the publicly listed direct phone route was not available from the portfolio.
6. The footer exposed only a subset of Hady's public channels.
7. The mobile menu did not close with Escape and did not lock background scrolling.
8. The image viewer did not expose dialog semantics or trap keyboard focus.
9. The page had no skip link, active-section navigation state, or reading-progress indicator.
10. The document title contained a malformed dash character. Canonical, social preview, structured profile data, robots and sitemap metadata were incomplete.
11. The social preview image was a portrait image rather than a dedicated horizontal share card.
12. The long page needed a simpler primary navigation and clearer routes to Work, Archive, Projects, About and Contact.

## 4. Public profile facts used in this phase

The following details were taken from Hady's public Taplink page, not invented:
- Self-description: "Creative photographer specializing in BTS, fashion, portrait, food, commercial, coverage, and advertising photography."
- Location: Cairo.
- Availability: worldwide.
- Public phone action: `tel:+201128125025`.
- Public social links: three Instagram accounts, Behance, TikTok, LinkedIn and Facebook.
- Booking/contact page: https://taplink.cc/hadyosamaph

No email address was published on the inspected Taplink page, so none has been invented or added.

## 5. Implemented whole-site improvements

### Information architecture and navigation
- Replaced ten top-level links with five primary routes: Work, Instagram Archive, Projects, About and Contact.
- The wordmark remains the Home route.
- Added active-section state to the desktop and mobile navigation.
- Added a subtle reading-progress line for the long editorial page.
- Added a skip-to-content link.
- Discipline cards now lead directly to their corresponding chapter. Commercial and Sport cards still route to the filtered Behance project index.

### About and professional identity
- Replaced generic About text with Hady's public self-description.
- Added Cairo / Egypt and Available Worldwide.
- Listed the verified service areas: BTS, fashion, portrait, food, commercial, coverage and advertising.
- Kept the three Instagram streams and added the publicly listed Behance, TikTok, LinkedIn and Facebook links.

### Enquiry and footer
- Added a direct phone CTA using the public Taplink phone action.
- Kept the booking/contact page as a second enquiry route.
- Added all seven public social destinations to the footer, plus Call and Back to Top.
- Did not invent an email address or add an unverified booking form.

### Interaction and accessibility
- Mobile menu now locks background scrolling, moves focus into the menu, traps Tab focus, closes on Escape and restores focus to the toggle.
- Image viewer now has `role="dialog"`, `aria-modal="true"`, a labelled title, focus trapping, Escape handling and focus restoration.
- Reduced-motion preferences are passed to the Framer Motion menu and viewer transitions.
- The reading-progress indicator updates its transform directly without rerendering the full page on every scroll.
- Existing visible focus states and reduced-motion CSS remain in place.

### Search and sharing
- Fixed the malformed document title.
- Added canonical URL for the verified Vercel production domain.
- Added Open Graph and Twitter metadata.
- Created a dedicated 1200 × 630 Open Graph card using Hady's own live-music photograph and the site's wordmark system.
- Added Person structured data with Hady's public profile links and self-description.
- Added `robots.txt` and `sitemap.xml`.
- Moved Google Fonts from CSS `@import` to HTML preconnect and stylesheet links.

### Performance
- Kept the hero preload.
- Retained the 37 optimized WebP cover derivatives while preserving original JPEGs.
- Kept below-the-fold images lazy-loaded.
- Kept the site free of a forced full-screen loader, autoplay sound and unnecessary WebGL.

## 6. Verification results

- Production build: passed.
- Oxlint: 0 warnings, 0 errors.
- Desktop/mobile browser audit: HTTP 200, zero JavaScript errors, zero failed requests and zero 4xx requests.
- Primary navigation: 5 items; all internal anchor destinations resolve.
- Work structure: 8 discipline cards and 6 chapters.
- Archives: 35 Instagram posts and 12 Behance projects.
- Footer: 9 links (7 public social destinations, Call and Back to Top).
- Contact: direct phone and Taplink booking routes both present.
- Accessibility: mobile menu Escape/scroll lock/focus restoration passed; viewer dialog semantics, focus trap and focus restoration passed.
- Responsive widths tested: 320, 360, 390, 768, 1024, 1440 and 1920 pixels; no horizontal overflow at any tested width.
- Full image-load pass: 68 of 68 images loaded; zero broken images.
- `robots.txt` and `sitemap.xml`: both return HTTP 200.

## 7. Remaining gates before production

- Hady must approve the public About wording, phone number, service scope and public social links.
- Final image crop/selection review remains a human art-direction decision; the automated test only confirms loading and layout.
- The Instagram archive still contains only the 35 posts exposed by the logged-out public grids. A full account export is required for older posts.
- Behance still contains the first 12 public project entries; full project galleries and further pages remain to be imported.
- Food and Weddings can be listed as services based on the public profile, but dedicated galleries remain hidden until original images are supplied.
- Production is not promoted. The current changes remain on `feat/hady-cinematic-archive` until the final review is approved.

## 8. Sources

- Awwwards — Madeleine Dalla Site of the Month: https://www.awwwards.com/madeleine-dalla-wins-site-of-the-month-march-2020.html
- Madeleine Dalla live site: https://www.madeleinedalla.art/
- CSSDA — Sofia Shcherbak: https://www.cssdesignawards.com/sites/sofia-shcherbak/45343/
- Emotion Agency — Sofia Shcherbak case study: https://www.emotion-agency.com/projects/sofia-shcherbak
- CSSDA — Kenichi Aikawa: https://www.cssdesignawards.com/sites/kenichi-aikawa/49549/
- Garden Eight — Kenichi Aikawa CSSDA award: https://patio.garden-eight.com/en/updates/award-css-design-awards-website-of-the-day-kenichi-aikawa-2026/
- Garden Eight — Kenichi Aikawa FWA award: https://patio.garden-eight.com/en/updates/award-the-fwa-fwa-of-the-day-kenichi-aikawa-2026/
- Bonhomme — Brice Darmon: https://bonhommeparis.com/en/projects/brice-darmon
- Studio375 — Richard Prescott: https://375.studio/en/projects/richard-prescott
- CSSDA — 2025 Website of the Year: https://www.cssdesignawards.com/blog/2025-website-of-the-year-winners/430/
- CSSDA — Bruno's Portfolio: https://www.cssdesignawards.com/woty2025/sites/brunos-portfolio/
- Hady's public profile and contact details: https://taplink.cc/hadyosamaph

## 9. Follow-up defect — full-size viewer image cropping

A real desktop reproduction on the MR1 / Live sequence exposed a viewer-layout defect. The source JPEG was valid (1440 × 1923, HTTP 200), and the filmstrip thumbnails showed it correctly, but the portrait image element exceeded the viewer's landscape grid row. The overflow-hidden viewer container clipped the frame to the center band, leaving mostly the orange stage background visible.

This was not a corrupted asset or a failed image request. It was a CSS sizing issue: the image's intrinsic aspect ratio was affecting its grid-item height because the image remained in normal grid flow.

Fix:
- The viewer's main image is now absolutely positioned inside its already-bounded relative image stage.
- The image element fills the stage and uses object-fit: contain with centered positioning.
- The viewer grid has an explicit minmax(0, 1fr) row so image content cannot expand the available track.
- The filmstrip and archive thumbnails retain their intentional object-fit: cover crops; only the full-size viewer is changed.

Regression QA:
- All four MR1 portrait frames render completely on desktop.
- A landscape 16:9 frame from 3ady Kan Kadab also renders completely.
- The MR1 portrait frame renders completely on mobile.
- Browser metrics confirm the image element stays within the viewer stage at desktop and mobile sizes.
- Zero browser errors, failed requests or 4xx responses in the regression run.
