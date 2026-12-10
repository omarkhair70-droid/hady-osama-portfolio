# Phase 03 — Image Curation & Discipline Art Direction

Date: 10 December 2026
Status: active implementation brief
Project identity: **HADY OSAMA — THE IMAGE INDEX**

## 1. Creative objective

Turn the current portfolio into a fully curated photographic archive with a distinct visual experience for each discipline. The award-winning website research is documented in `PHASE_03_WEB_AWARDS_RESEARCH.md`; this document translates the research into Hady's own visual system.

The references inform interaction principles and presentation quality only. No external photographer's photographs, awards, credits or identity are to appear as Hady's work.

## 2. Curated content map

The current public sample contains 35 posts, 73 unique Instagram image frames, 72 dimension-validated stills after excluding one zero-dimension media placeholder, 26 grouped stories and 12 first-page Behance project entries. The first 35 posts are not a complete historical archive.

### Homepage hero
- Main image: `red-bull-marwan-pablo` — `/assets/instagram/hadygraphy/DZc8XJkDKJa-01.webp`.
- Secondary portrait: `eslam-shendy` — `/assets/instagram/dedography/DgtCSHeCBNy-01.webp`.
- Purpose: introduce both sides of the practice: production/live work and subject-led portraiture.
- Avoid text over the subject's face or the key action.

### Discipline cover selection

| Discipline | Canonical content | Curated cover asset | Art direction |
|---|---|---|---|
| On Set & BTS | `breadfast-bts`, `haier-bts`, `arsenic-amira-adeeb`, `3ady-kan-kadab` | `/assets/instagram/hadygraphy/DZDUEWHDIcT-01.webp` | Cinematic, layered, warm practical light, visible production context |
| Live Music | `mr1-live`, `marwan-pablo-live`, `disco-misr-live`, `karim-osama-alexandria`, `red-bull-marwan-pablo` | `/assets/instagram/hadygphy/Dffgt1qjE2F-01.webp` | High contrast, saturated stage light, movement and crowd energy |
| Events & Performance | `event-portrait-dec-2026`, `event-group-portraits`, `vodafone-business-event` | `/assets/instagram/hadygphy/Dgfv_TbEaQY-01.webp` | Documentary warmth, room atmosphere, details and people |
| Portraits & People | `eslam-shendy`, `artist-portrait-dec-2026`, `portrait-dec-03-2026`, `portrait-dec-01-2026`, `samar-gaber`, `red-flag-premiere` | `/assets/instagram/dedography/DgtCSHeCBNy-01.webp` | Character-led, quiet, expressive, subject-first |
| Fashion & Beauty | `wear-your-feelings`, `hanady-ali-halloween`, `sarah-el-seoudi`, `fashion-editorial-nov-29`, `fashion-editorial-nov-09`, `fashion-editorial-nov-07` | `/assets/instagram/dedography/Dfz0eUOiFgo-01.webp` | Editorial, silhouette, styling, negative space and sequence |
| Lifestyle | `lifestyle-billiards` | `/assets/instagram/dedography/DffJG1UipS2-01.webp` | Observational, intimate, atmospheric, quieter pacing |
| Commercial & Brand | Behance `exeed`, `il-nilo`, `coverage-hanimex` | `/assets/behance/exeed.webp` | Clear product/brand context, confident crop, concise metadata |
| Sport & Movement | Behance `marathon-the-trifactory` | `/assets/behance/marathon-the-trifactory.webp` | Movement, scale, participation and event context |

The image choices above are initial curation decisions based on the current contact sheets and local asset manifest. Final hero crops must be reviewed in the browser at desktop and mobile sizes before production.

### Project/story sequence principles

**On Set & BTS**
1. Establishing frame / production environment.
2. Subject, cast or key action in context.
3. Crew/process detail.
4. Gesture, atmosphere or transitional frame.
5. Closing image that returns to the production's visual world.

**Live Music**
1. Artist or stage-setting frame.
2. Strong performance gesture.
3. Stage lighting / venue scale.
4. Audience or crowd response.
5. A quieter or unexpected moment if available.

**Events**
1. Venue or event identity.
2. People / central moment.
3. Details and environmental context.
4. Group or audience reaction.
5. Closing atmosphere.

**Portraits**
1. Strongest expressive frame.
2. Alternate pose / crop.
3. Environmental or detail frame.
4. Supporting portrait variation.

**Fashion**
1. Full look / strongest silhouette.
2. Movement and garment shape.
3. Detail of styling / texture.
4. Expressive portrait.
5. Alternate frame that completes the concept.

**Lifestyle**
1. Establish the scene.
2. Human interaction or action.
3. Details / atmosphere.
4. A quiet closing frame if available.

Do not invent missing sequence images. If a post only has two usable frames, the project remains a concise two-frame story.

## 3. Visual identity system

### Core palette
- Ink: `#0B0C0D`
- Ink soft: `#151719`
- Paper: `#EEEAE2`
- Paper deep: `#DED9CF`
- Signal red: `#C9473B`
- Red deep: `#A9322A`
- Muted text: `#8B8C88`

Use the red as an index signal, not as a large decorative surface. The photography may introduce its own colors; do not force a single color grade across every project.

### Typography
- Display: Cormorant Garamond — project names, discipline titles and editorial statements.
- Body: Manrope — descriptions, credits and navigation.
- Metadata: IBM Plex Mono — dates, frame numbers, categories and technical labels.

Use display typography sparingly and at deliberate scale. Avoid stacking several oversized lines over the subject or forcing a headline to compete with the image.

### Layout
- Desktop: fixed editorial navigation, 12-column logic, large image-led chapters, variable image ratios and generous negative space.
- Tablet: reduce the sidebar and preserve image-first navigation.
- Mobile: two-column discipline index, single-column chapters, horizontal filmstrip only where it improves sequence browsing, and a compact menu.
- Project index: responsive grid with full visible project cards; avoid a clipped horizontal strip as the only way to browse 12 projects.
- Archive: offer both List and Grid views; the list supports quick title/metadata scanning, while the grid supports visual discovery.

### Discipline-specific surfaces
- On Set and Live Music stay on dark surfaces to retain cinematic contrast.
- Events and Portraits use the warm paper surface where it helps human details and skin tones breathe.
- Fashion uses the paper surface with larger serif typography and more negative space.
- Lifestyle uses a quieter neutral surface and slower image rhythm.
- Commercial and Sport remain within the Behance/project archive until enough original Instagram material exists for a separate full chapter.

The surface changes must remain part of one identity; do not create eight unrelated microsites.

## 4. Interaction design

### Global navigation
- Desktop fixed sidebar: Home, Disciplines, On Set, Live Music, Events, Portraits, Fashion, Lifestyle, Project Archive, About.
- Mobile menu: same information architecture, with visible close control and no accidental overlay lock.
- Social channels remain source links, not substitutes for the site navigation.

### Visual archive
- List/Grid toggle.
- Filter by All, On Set, Live, Events, People, Fashion and Life.
- Each item opens the original post or grouped sequence.
- Original source link is always available.

### Project viewer
- Full-screen image with contained image rendering; do not crop originals in the viewer.
- Previous/next controls, filmstrip and keyboard arrows.
- Escape closes the viewer.
- Show category, date, account/source, and source-backed credits when present.
- Credit extraction must be conservative: only parse lines with known role labels and an explicit value. Never infer Hady's role from a crew list.

### Behance index
- Grid, not an exclusively horizontal carousel.
- Filters for On Set, Live, Events, People, Commercial and Sport.
- Every card opens the original Behance project.
- Party MR1 remains labelled as a related Instagram frame until the actual Behance cover is retrieved.

## 5. Motion and transitions

- Use restrained 180–500ms transitions for navigation, image hover, title reveal and viewer entry/exit.
- Image hover: subtle scale or position change; never warp the image or obscure the frame.
- Chapter reveal: small opacity/translate effect when it supports reading order.
- Project viewer: short fade/scale transition, not a long theatrical loading screen.
- No forced full-screen loader. The first meaningful photograph and navigation must appear immediately.
- No autoplay sound. If sound is ever introduced later, it must be opt-in and off by default.
- Respect `prefers-reduced-motion` for every new effect.
- WebGL is not a default requirement. Use it only if it materially improves discovery and stays smooth on mid-range phones.

## 6. Image quality and performance

- Remove media with missing/zero width or height from visible sequences.
- Use local files; no hotlinked Instagram CDN images.
- Use the 37 optimized WebP cover derivatives for hero, chapter and Behance-card display; keep source JPEGs for full-resolution originals and archival integrity.
- Hero image eager-loads; all below-the-fold images lazy-load.
- Selected story and Behance covers use 37 WebP display derivatives (about 4.94 MB total), averaging 65% smaller than their JPEG originals; canonical JPEGs remain in the project for full-resolution sequences.
- Provide width/height or aspect ratio to avoid layout shift.
- Use `object-fit: cover` for designed thumbnails only; viewer displays the whole source frame.
- Review every selected cover at 1440px, 768px and 390px.
- Do not add further responsive WebP/AVIF variants unless the build pipeline can preserve the source originals and demonstrate a meaningful quality/performance gain beyond the 37 validated WebP covers already in use.
- Keep the original files as canonical assets.
- Track broken images and network failures in browser QA.

## 7. Accessibility and professional trust

- Keyboard navigation for viewer and menus.
- Visible focus states.
- Descriptive alt text for each photograph, based on visible content where possible.
- Correct contrast for metadata and body text.
- No sound autoplay.
- Reduced-motion support.
- Links clearly indicate whether they open Instagram, Behance or an external contact page.
- Project credits and dates must match the original captions or verified project sources.
- No award logos or awards for Hady unless Hady's own award is independently verified.
- No invented client list, campaign results, production roles, rates, years of experience or availability claims.

## 8. Content and archive gates

- Food & Drink: pending a meaningful original set.
- Weddings: pending actual wedding files and permission to publish.
- Sport: currently represented by Marathon The Trifactory on Behance; do not claim a deep sports archive.
- Commercial: three Behance projects currently provide a starting index; obtain full galleries and exact credits before creating long-form campaign pages.
- Instagram: the 35 visible public posts are a sample, not the full archive.
- Behance: the 12 first-page project entries are not the full profile archive.

## 9. Phase 03 acceptance checklist

- [x] Explicit image curation map is implemented for the hero, discipline cards and chapter features.
- [x] Six distinct chapters exist: On Set, Live Music, Events, Portraits, Fashion and Lifestyle.
- [x] Commercial and Sport remain discoverable through the Behance project index.
- [x] Instagram archive has List and Grid modes.
- [x] Behance index is a responsive grid and remains filterable.
- [x] Viewer shows source-backed production credits where available.
- [x] Invalid zero-dimension media is excluded from all visible galleries.
- [x] Selected hero, chapter and Behance cover assets use optimized WebP derivatives while retaining JPEG originals.
- [ ] Desktop, tablet and mobile crop review is complete for every curated cover and chapter image.
- [ ] Reduced motion, keyboard operation, sound defaults and focus states are verified in a dedicated accessibility pass.
- [x] Production build passes.
- [x] Browser QA reports zero JavaScript errors and zero broken image requests.
- [ ] Hady reviews final images, credits and public wording before production promotion.
