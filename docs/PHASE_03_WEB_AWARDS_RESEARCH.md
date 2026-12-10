# Phase 03 — Awarded Photography Websites & Digital Experience Research

Research date: 10 December 2026  
Scope: award-recognised photographer websites, the design studios behind them, their live digital experiences, and the UI/UX decisions that can inform Hady Osama's portfolio. Awards are recorded by their exact published tier; nominees, Special Kudos and Honorable Mentions are not described as Website of the Day winners.

## 1. How the award evidence is classified

- **Awwwards Site of the Day / Site of the Month:** separate award tiers; a Site of the Month is not interchangeable with an ordinary mention.
- **CSS Design Awards Website of the Day (WOTD):** a jury-selected daily winner. CSSDA separately scores UI, UX and Innovation.
- **CSSDA Special Kudos:** a recognised score/commendation, but not a WOTD.
- **FWA of the Day (FOTD):** The FWA's daily recognition for digital design and development.
- **Webby People's Voice / People's Choice:** a separate audience-voted recognition; do not describe it as the same thing as a jury award.
- **Honorable Mention / nominee:** useful evidence of recognition, but not a top-tier win.

CSSDA's own FAQ defines UI as interface aesthetics/effects, UX as experience/functionality, and Innovation as new design/development ideas. This is a useful three-part evaluation rubric for Phase 03.

Official criteria: https://www.cssdesignawards.com/sites/kenichi-aikawa/49549/

## 2. Primary award-winning photographer website references

### A. Madeleine Dalla — the editorial restraint benchmark

Live site: https://www.madeleinedalla.art/  
Awwwards case article: https://www.awwwards.com/madeleine-dalla-wins-site-of-the-month-march-2020.html  
CSSDA award: https://www.cssdesignawards.com/sites/madeleine-dalla/36823/  
Designer/motion case study: https://www.yaelbienenstock.com/projects/madeleinedalla  
FWA: https://thefwa.com/cases/madeleine-dalla  
Webby Gallery: https://winners.webbyawards.com/2021/websites-and-mobile-sites/general-websites-and-mobile-sites/professional-services-self-promotion/168447/madeleine-dalla

**Verified recognition**
- Awwwards Site of the Month — March 2020.
- Awwwards Site of the Day and Developer Award — March 2020, as recorded by developer Jesper Vos.
- CSSDA Website of the Day — 29 March 2020.
- FWA of the Day.
- Webby People's Choice, as recorded by the credited project team and Webby Gallery.

**What the live experience does**
- The photographer's name and discipline become the identity; the first screen is not a conventional menu plus a grid of thumbnails.
- Oversized editorial typography is layered with one strong photograph.
- The project index supports two ways to browse: find a project by title or explore a visual, continuous carousel.
- Every project can be followed by a next-project path; a separate archive holds older projects and experiments.
- The site offers an optional dark mode inspired by analogue negatives and photographic development.
- The project pages use simple, transparent components and allow the photographs to dominate.
- Motion is deliberately delicate: title animation and rollovers accent the typography rather than compete with the images.
- The team documented accessibility treatment for animated titles and a PWA/offline presentation mode.
- The implementation was intentionally lightweight: only essential assets preload and most animations use CSS.

**Transfer to Hady**
- Build a dual index: a readable project list and an image-led visual browser.
- Give project pages a continuous next/previous path.
- Keep typography distinctive but subordinate to the photograph.
- Make the archive a real second layer, not a pile of social thumbnails.
- Keep motion light and purposeful; do not add a heavy WebGL scene simply because the reference site has motion.
- Consider an optional light/dark preference only if it improves image presentation; do not add a toggle for decoration.

### B. Kenichi Aikawa — category-led 3D portfolio

Live site: https://aikawakenichi.com/  
CSSDA award: https://www.cssdesignawards.com/sites/kenichi-aikawa/49549/  
Garden Eight award announcement (CSSDA): https://patio.garden-eight.com/en/updates/award-css-design-awards-website-of-the-day-kenichi-aikawa-2026/  
Garden Eight award announcement (FWA): https://patio.garden-eight.com/en/updates/award-the-fwa-fwa-of-the-day-kenichi-aikawa-2026/  
Secondary technical walkthrough: https://www.mesh3d.gallery/website/kenichi-aikawa-photographer

**Verified recognition**
- CSSDA Website of the Day — 25 June 2026; final judge score 8.50, with public UI 8.50, UX 8.32 and Innovation 8.67.
- FWA of the Day — 19 June 2026, confirmed by Garden Eight.
- Client: Kenichi Aikawa. Designer/developer: Nobuaki Honma, Garden Eight.

**Photographic scope**
Fashion, portrait, lifestyle, food and corporate advertising — unusually close to the breadth Hady is trying to communicate.

**What the experience does**
- A large serif portfolio title establishes an editorial, gallery-like identity.
- A sculptural glass-cylinder image environment creates a distinctive spatial browsing metaphor.
- Category names sit directly over the photographic world; selecting a category changes the image environment rather than simply changing a grid.
- The visual language stays minimal and light so the images remain central.
- Scroll, WebGL and custom shaders create the experience.

**Transfer to Hady**
- Treat each discipline as a different entrance into the archive, not just a filter chip.
- Make category transitions feel intentional and connected to the photographic material.
- Keep one strong signature interaction; do not recreate the glass cylinder literally.
- Because Hady's site must load quickly on phones, prefer CSS transforms and image transitions first. Only use WebGL if it is demonstrably smooth and provides a meaningful benefit.

### C. Sofia Shcherbak — image-led motion and sequence

Live site: https://www.phsofia.com/  
CSSDA award: https://www.cssdesignawards.com/sites/sofia-shcherbak/45343/  
Emotion Agency case study: https://www.emotion-agency.com/projects/sofia-shcherbak

**Verified recognition**
- CSSDA Website of the Day — 13 April 2024; final judge score 8.24.
- Awwwards Site of the Day and Developer Award, as recorded in the agency case study.
- CSSDA UI/UX/Innovation recognition and Communication Arts feature, as recorded by the agency.

**What the experience does**
- A loose filmstrip of portraits becomes the homepage's central composition.
- The project index is a numbered image system, with concise shoot context.
- The site uses a warm, restrained base, scattered image placement and deliberate transitions.
- A loading sequence introduces the visual language; sound effects are explicitly opt-in, with a start-without-sound path.
- The agency says imagery leads every decision: pacing, transitions and restraint.
- Its stack includes GSAP, Nuxt 3, Three.js, WebGL and Storyblok.

**Transfer to Hady**
- Use a contact-sheet/filmstrip motif to show image sequences and alternate frames.
- Let the photographs determine spacing and pacing.
- If any sound is ever introduced, it must be opt-in, off by default, and fully skippable. The current brief does not require sound.
- Do not use a blocking preloader. Hady's portfolio should reveal useful content immediately, with a small progressive image reveal if needed.

### D. Richard Prescott — image as a living digital narrative

Live site: https://www.richardprescott.com/  
Studio case study: https://375.studio/en/projects/richard-prescott

**Verified recognition, as listed by Studio375**
- FWA Site of the Day.
- Awwwards Honorable Mention.
- CSSDA Website of the Day, UI Design Award, UX Design Award and Innovation Design Award.

**What the experience does**
- A very large monogram/typographic identity sits over a moving photographic field.
- The site moves between overview, list and information rather than presenting one long conventional homepage.
- Studio375 describes a minimal but powerful experience, with WebGL animations and fluid movement applied to each image.
- Art direction and design were created in collaboration with Aurora Defiori.

**Transfer to Hady**
- Explore a typographic signature that can coexist with a photograph.
- Use image movement as a transition between projects, not as an always-running effect.
- Keep overview, project index and biography/contact easy to reach.
- Avoid oversized type obscuring faces or critical parts of Hady's frames.

### E. Brice Darmon — colour as navigation

Case study: https://bonhommeparis.com/en/projects/brice-darmon  
Photographer's studio site: https://www.bricedarmonstudio.com/

**Verified recognition, as listed by Bonhomme**
- Awwwards Site of the Day and Honorable Mention.
- CSSDA Website of the Day and Website of the Year.
- FWA of the Day.

**What the experience does**
- The project intentionally rejects the standard photographer portfolio structure.
- Images are grouped by colour-inspired visual themes, not only by client.
- Visitors can move horizontally and vertically between series.
- Graphic transitions and overlays reinforce the feeling of exploring an interactive gallery.
- The case study describes CSS transformations that keep large images fluid and visually sharp.

**Transfer to Hady**
- Add a visual discovery path in addition to discipline navigation.
- Use image colour, mood and atmosphere as a secondary route through the archive, only if the curation is coherent.
- A colour index could become a later archive feature; it should not replace the practical discipline index required by commissioners.
- Keep transitions intuitive and ensure the user can always return to a clear index.

### F. Daria Izbash — typography and scroll

CSSDA award: https://www.cssdesignawards.com/sites/daria-izbash/40189/  
Design exploration: https://dribbble.com/shots/17091413-Daria-Izbash

**Verified recognition**
- CSSDA Website of the Day — 7 December 2021; final judge score 8.54.
- The award listing describes a photographer portfolio focused on fashion, commercial and personal projects.
- CSSDA tags the project animated, scroll and typographic.

**Transfer to Hady**
- Use large typography as a navigation and hierarchy device.
- Make project categories readable and distinct.
- Keep scroll animation tied to a clear content transition, not continuous decorative movement.
- This is a reference for the visual system, not a source for Hady's content or images.

## 3. Additional specialist references — award tier clearly labelled

### Celso Marrero — commercial photography

Live site: https://www.celsomarrero.com/  
CSSDA listing: https://www.cssdesignawards.com/sites/celso-marrero/49854/  
About: https://www.celsomarrero.com/about

**Award status:** CSSDA Special Kudos — 29 July 2026 (not Website of the Day).

**Useful observations**
- Separate Still Life, Lifestyle, Fashion and Moving Images.
- Separate Personal and Commissioned work.
- Strong photographic portrait, oversized serif name and restrained navigation.
- The photographer describes a clear visual approach: bold colour, strong composition, controlled light and attention to detail.
- A selected-client list and direct contact details are kept in the About area.

**Transfer to Hady**
- Separate personal/editorial from commissioned/commercial work.
- Give commercial work a clear, image-led entry point.
- Only add clients and credits that Hady can verify.

### Ross Halfin Photography — music archive

CSSDA listing: https://www.cssdesignawards.com/sites/ross-halfin-photography/49820/

**Award status:** CSSDA Special Kudos — 24 July 2026 (not Website of the Day).

The listing describes a high-performance digital archive reimagining four decades of rock photography, with e-commerce and minimal photographic presentation.

**Transfer to Hady**
- Music photography can grow into a long-lived cultural archive.
- A strong archive needs search, categories and a coherent image index, not only a homepage carousel.
- Commerce is not required for Hady's current site; archive quality is the relevant lesson.

## 4. Award principles translated into a Hady design rubric

1. **UI:** distinctive type, deliberate image crops, strong contrast, consistent spacing, and no visual clutter.
2. **UX:** visitors can reach the right discipline quickly, understand project context, move through sequences and return to the index.
3. **Innovation:** one or two signature interactions that deepen image discovery — not a stack of unrelated animations.
4. **Photography:** curation and sequence matter more than the number of images.
5. **Performance:** no long forced loader, no giant WebGL dependency for basic navigation, no broken/zero-dimension assets.
6. **Accessibility:** keyboard controls, visible focus, descriptive alt text, reduced-motion support, sound off by default, and responsive image sizing.
7. **Professional trust:** exact credits, roles, dates and sources; no borrowed awards, invented client logos or fictional case-study claims.

## 5. Design decisions for Phase 03

- Keep the existing **THE IMAGE INDEX** identity; do not copy the look of the references.
- Keep the dark charcoal / warm paper foundation, but give fashion, portrait and lifestyle chapters a warmer editorial surface while live music and on-set remain cinematic.
- Keep Cormorant Garamond, Manrope and IBM Plex Mono as the current type system; tune hierarchy and spacing before introducing more fonts.
- Replace generic first-item selection with an explicit curation map for hero images, chapter features and discipline cards.
- Expand the chapter architecture so Portraits, Fashion and Lifestyle are not collapsed into one mixed chapter.
- Add an image-led grid/list switch for the Instagram archive.
- Make the Behance project index a responsive grid rather than a horizontally clipped strip, while retaining category filters.
- Add source-backed production credits to the image viewer when the original caption contains them.
- Filter invalid media dimensions before rendering any sequence.
- Keep the image viewer, keyboard navigation and reduced-motion support.
- No third-party reference photography, logos or award marks are to be copied into Hady's public site.

## 6. Sources

- Awwwards — Madeleine Dalla Site of the Month article: https://www.awwwards.com/madeleine-dalla-wins-site-of-the-month-march-2020.html
- Awwwards — Madeleine Dalla award profile: https://www.awwwards.com/sites/madeleine-dalla
- CSSDA — Photography Sites gallery (includes award-tier labels): https://www.cssdesignawards.com/website-gallery?industry=photography&page=9
- CSSDA — Madeleine Dalla: https://www.cssdesignawards.com/sites/madeleine-dalla/36823/
- Jesper Vos — award record and development credits: https://jespervos.nl/projects
- Webby — Madeleine Dalla: https://winners.webbyawards.com/2021/websites-and-mobile-sites/general-websites-and-mobile-sites/professional-services-self-promotion/168447/madeleine-dalla
- FWA — Madeleine Dalla: https://thefwa.com/cases/madeleine-dalla
- Yaël Bienenstock — Madeleine Dalla case study: https://www.yaelbienenstock.com/projects/madeleinedalla
- CSSDA — Kenichi Aikawa: https://www.cssdesignawards.com/sites/kenichi-aikawa/49549/
- Garden Eight — Kenichi Aikawa CSSDA award: https://patio.garden-eight.com/en/updates/award-css-design-awards-website-of-the-day-kenichi-aikawa-2026/
- Garden Eight — Kenichi Aikawa FWA award: https://patio.garden-eight.com/en/updates/award-the-fwa-fwa-of-the-day-kenichi-aikawa-2026/
- CSSDA — Sofia Shcherbak: https://www.cssdesignawards.com/sites/sofia-shcherbak/45343/
- Emotion Agency — Sofia Shcherbak: https://www.emotion-agency.com/projects/sofia-shcherbak
- Studio375 — Richard Prescott: https://375.studio/en/projects/richard-prescott
- Bonhomme — Brice Darmon: https://bonhommeparis.com/en/projects/brice-darmon
- CSSDA — Daria Izbash: https://www.cssdesignawards.com/sites/daria-izbash/40189/
- CSSDA — Celso Marrero Special Kudos: https://www.cssdesignawards.com/sites/celso-marrero/49854/
- CSSDA — Ross Halfin Photography Special Kudos: https://www.cssdesignawards.com/sites/ross-halfin-photography/49820/
