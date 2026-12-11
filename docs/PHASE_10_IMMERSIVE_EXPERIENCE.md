# V10 — Complete Immersive Image-Making Experience

Date: 10 December 2026  
Branch: `feat/hady-cinematic-archive`  
Latest Preview: `dpl_14qBp8v7LjfbBNU391n342dCcXCq`  
Commit: `3278133b0491fe8c7edb0b283d1d9b515a755f2c`

## Creative decision

V10 replaces the previous section-based portfolio shell rather than adding another collection of decorative effects to it.

The site is now structured as one image-led environment with distinct scenes:
- Home / selected image stage
- Project experience
- Complete image index
- Eight photographic worlds
- About
- Contact

The navigation and project imagery form the primary interface. Traditional page sections are no longer the central organizing model.

## What was rebuilt

### 1. Home — selected image stage
- A single featured photograph is the primary visual focus.
- Adjacent image previews provide previous / next discovery on desktop.
- The active category and project context remain visible without turning the image into a conventional content card.
- The bottom image index exposes all projects in the active category.
- Category controls filter the home stage by photographic world.
- Pointer movement adds subtle parallax to the main frame.
- Left / right keyboard navigation and touch swipe move through the project sequence.

### 2. Shared project transition
- Selecting the featured image opens the full project scene.
- The home image and project image share a Framer Motion layout identity, creating a continuous image transition rather than a generic modal pop.
- Project URLs use `#project/<id>` and can be opened directly.
- Browser Back / Forward keeps the scene in sync with the URL.

### 3. Project experience
- Large contain-fit image stage preserves the complete photograph.
- Frame navigation includes previous / next controls, numbered thumbnails and keyboard arrows.
- Project title, category, date and source context are presented alongside the image.
- Available production credits are extracted from all grouped source captions.
- Original Instagram or Behance source links remain available.
- Behance entries are clearly identified as cover-only records when the complete original gallery is unavailable.

### 4. Complete image index
- One unified archive combines the 26 grouped Instagram stories and 12 Behance entries.
- Eight category filters expose the archive by photographic world.
- Selecting a tile enters the corresponding project experience.
- The index is a dedicated scene, not a long page section.

### 5. Eight photographic worlds
- On Set, Live Music, Events, Portraits, Fashion, Lifestyle, Commercial and Sport.
- Each world uses an available original cover, category description and project count.
- Choosing a world returns to the image stage filtered to that category.

### 6. About and Contact
- About is a dedicated editorial scene with Hady's supplied biography and social destinations.
- Contact is a dedicated booking / enquiry scene with the supplied phone and booking links.

### 7. Interaction and accessibility
- Scene entry and exit motion respects reduced-motion preferences.
- Scene overlays lock background scrolling, focus the close/back control, trap Tab navigation and restore focus where the original trigger remains mounted.
- Escape dismisses scenes.
- Project scenes support keyboard frame navigation.
- Mobile uses a dedicated vertical composition and removes desktop neighbour cards to protect the primary photograph.

### 8. Visual system
- Dark image-led environment with restrained paper typography, registration marks, large editorial serif type and fine index labels.
- Optional light theme.
- Shared navigation shell across all scenes.
- The old section-based stylesheet and page shell are retired from the active entry point.

## Verified content inventory

| Source | Count |
|---|---:|
| Grouped Instagram stories | 26 |
| Visible public Instagram posts | 35 |
| Behance project entries | 12 |
| Total projects in the unified index | 38 |
| Photographic worlds | 8 |
| Dimension-valid still frames | 72 |
| Story media records with alt text | 73 / 73 |

The imported Instagram records represent the visible public subset, not a complete historical account export. Behance project pages were not directly accessible during inspection; their available covers and original links are retained without fabricating galleries, credits or metadata.

## V10 build and performance

Latest Vercel Preview:
- Deployment: `dpl_14qBp8v7LjfbBNU391n342dCcXCq`
- State: `READY`
- Commit: `3278133b0491fe8c7edb0b283d1d9b515a755f2c`
- Build: `oxlint && tsc -b && vite build`
- Oxlint: 0 warnings, 0 errors.
- TypeScript: passed.
- Vite: 2,658 modules transformed.

Build output:
- Main JavaScript: 377.29 kB (103.91 kB gzip).
- Deferred motion features: 107.22 kB (37.50 kB gzip).
- CSS: 28.09 kB (6.54 kB gzip).
- Rolldown runtime: 0.59 kB (0.35 kB gzip).

## Focused visual and interaction QA

Desktop (1280 × 800):
- Home image stage and previous / next image previews.
- Project open, frame advance, source credits and back-to-index.
- Index scene and project selection.
- Worlds scene.
- About and Contact scenes.
- Light / Dark theme switch.
- Escape dismissal.

Mobile responsive (400 × 543):
- Home image stage and mobile menu.
- Index scene and two-column project archive.
- Project scene and frame controls.
- Escape dismissal.
- DOM measurement confirmed `document.documentElement.scrollWidth === innerWidth` at 400px after the mobile grid-track correction.

Narrow mobile (320 × 543):
- Home scene reviewed.
- DOM measurement confirmed `document.documentElement.scrollWidth === innerWidth` at 320px after the mobile grid-track correction.

The floating Vercel preview feedback control visible in the screenshots is platform UI, not part of the portfolio.

## Remaining before production

- Full keyboard-only audit on every scene and all project controls.
- Verify all eight world filters and all 38 project links.
- Review all projects with Hady for sequence, image selection, credits and titles.
- Acquire the full Instagram export and accessible Behance galleries for complete project-level sequences.
- Final creative sign-off.

Production is unchanged. PR #1 remains Draft.
