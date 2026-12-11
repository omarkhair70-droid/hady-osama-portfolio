# V09 — Asset, Metadata, Performance and QA Audit

Date: 10 December 2026  
Branch: `feat/hady-cinematic-archive`  
Preview deployment: `dpl_C76m9icor8gdj7GhAeLP9vzhMvt8`  
Commit: `04ffa480c0c2a88f817b3dd66d386f39831884cd`

## 1. Asset inventory

Source: `src/data/portfolio.json` and the complete changed-file list for PR #1.

| Inventory | Audited result |
|---|---:|
| Visible public Instagram posts in current import | 35 |
| Grouped photographic stories | 26 |
| Story media records | 73 |
| Dimension-valid still frames used by the gallery | 72 |
| Story cover assets | 26 |
| Behance project entries | 12 |
| Unique local image paths referenced by the portfolio | 110 |
| Referenced local paths returning HTTP 200 on the Preview deployment | 110 / 110 |
| Story media records with alt text | 73 / 73 |
| Stories with at least one original source URL | 26 / 26 |
| Imported post captions present | 35 / 35 |
| Imported post dates present | 34 / 35 |

### Asset notes

- One media record, `DfkKcavomxN-video-1.jpg`, has zero width and height metadata. It is retained in the source data but filtered out of the still-image gallery; the original Reel remains linked as a source.
- The 72 valid stills comprise 63 portrait and 9 landscape images. The viewer uses contain-fit presentation to preserve their full composition.
- The 12 Behance entries include 11 actual Behance cover captures and one related Instagram frame where a Behance cover was unavailable. The source field identifies that exception.
- One imported post has no reliable date. It remains undated; no date is inferred.
- The 35 posts are the visible public subset captured from logged-out Instagram profile grids, not a complete account export.
- All 110 referenced local image paths returned HTTP 200 from the current Vercel Preview. This confirms path availability, not creative approval or image-rights clearance.
- No missing image path was found in the PR's tracked asset set.

## 2. Source metadata and credits

- Story project details now consolidate captions from every post grouped into the story, rather than taking only the first caption.
- Production-role extraction includes the roles actually present in the imported captions, including Director & Dop, Production House, Producer, Line Producer, 1st AD, 2nd Unit Camera, Editor, Colorist, Head of Production, Production Team, Creative Director, Photographer, Star, Corset and related source labels.
- Duplicate credits are de-duplicated by role and value.
- The project description line no longer repeats the project title or display hashtag-only lines.
- Original post URLs remain visible on the project viewer.
- Missing dates and unavailable Behance galleries are not filled with invented metadata.

## 3. Initial JavaScript performance

V08 build baseline:
- Main JavaScript: 506.73 kB (143.55 kB gzip).
- Vite emitted the standard warning because the minified entry chunk exceeded 500 kB.

V09 implementation:
- Replaced eager `motion.*` components with Framer Motion's `LazyMotion` and `m.*` components.
- Moved `domAnimation` into a dynamically imported feature module: `src/motion-features.ts`.
- Kept `AnimatePresence` and reduced-motion behavior.
- Added lint to the required build command: `oxlint && tsc -b && vite build`.

V09 build output:
- Main JavaScript: 402.45 kB (108.67 kB gzip).
- Deferred motion feature chunk: 54.43 kB (21.51 kB gzip).
- Rolldown runtime: 0.59 kB (0.35 kB gzip).
- CSS: 86.71 kB (16.46 kB gzip).

The main JavaScript entry decreased by 104.28 kB minified (about 20.6%) and 34.88 kB gzip (about 24.3%) against the V08 baseline. Motion features are emitted as a separate dynamic chunk.

## 4. Build and lint acceptance

Latest V09 Preview:
- Deployment: `dpl_C76m9icor8gdj7GhAeLP9vzhMvt8`
- State: `READY`
- Commit: `04ffa480c0c2a88f817b3dd66d386f39831884cd`
- Build: `oxlint && tsc -b && vite build`
- Oxlint: 0 warnings, 0 errors.
- TypeScript: passed.
- Vite: 2,657 modules transformed; build completed.
- GitHub commit status: Vercel success.

## 5. Focused visual and interaction QA

Desktop:
- Signature Ribbon, Mosaic and Stack modes load with lazy motion features.
- Stack uses a balanced active-frame composition and preserves the Hady wordmark on the reviewed short desktop viewport.
- Direct story hash `#project/red-bull-marwan-pablo` opens the correct source-backed project.
- Sequence controls and image filmstrip render.
- Journey mode renders the project sequence, numbered frame index and floating navigation dock.
- Wide / Alternating layout toggle works.
- Source Credits display multiple roles from the original caption.
- Project Wall and Project Index were previously checked for selection and open / close behavior.

Responsive:
- 400px mobile hero reviewed in Ribbon and Stack modes.
- 400px story viewer reviewed with source credits and vertically scrollable project details.
- The project viewer retains the full image composition and does not force a horizontal page overflow in the reviewed viewport.

## 6. Remaining gates

- Full keyboard-only pass and focus restoration for the story viewer, Projects Index and Project Detail.
- Verify every category destination, all discovery and archive filters, all twelve Behance source links and all story source links.
- Test all four story modes (Sequence, Journey, Editorial and Contact Sheet) on short and long stories.
- Complete responsive review at 320, 375, 400, 430, 768, 1024, 1440 and 1920px.
- Obtain Hady's complete Instagram export and accessible original Behance project galleries before building additional project galleries.
- Final creative sign-off.

Production remains unchanged. PR #1 remains Draft.
