# Phase 05 — Creative Experience Prototype: Fashion Image Study

Date: 10 December 2026  
Project: HADY OSAMA — THE IMAGE INDEX  
Status: Implemented on `feat/hady-fashion-study-experience`; Vercel preview READY and production build verified. Manual interactive review remains before merge. Production remains unchanged.

## 1. Purpose

Phase 05 moves one photographic discipline from a conventional chapter and image viewer into a more authored, project-led digital experience. It is a controlled prototype, not a site-wide redesign and not a copy of any reference website.

The first test discipline is Fashion & Beauty because the current local archive contains six source-backed fashion stories and fifteen dimension-valid frames. The prototype uses only Hady's existing local photographs and the original Instagram source URLs already stored in the portfolio data.

## 2. Reference deconstruction

### Kenichi Aikawa — Fashion
Reference: https://aikawakenichi.com/fashion

The public route places Fashion within a wider photographer practice and exposes a concise category context (Category / Back / Work / Fashion / Journey / Mode). The useful principle for this prototype is that a discipline can be an intentional entrance into the work, not merely a filter label.

Adopted:
- A distinct Fashion entry point from the existing Fashion chapter.
- A dedicated experience context with its own navigation and visual hierarchy.
- A clear route back to the larger portfolio.

Not copied:
- No 3D glass cylinder, WebGL scene, layout, or interaction implementation is reproduced.

### Sofia Shcherbak — Nastya
Reference: https://www.phsofia.com/photoset/nastya

The page presents a named photoset, a numbered image sequence (001–017), an optional choice to start with or without sound, a Change view control, a Next progress route, and concise project/camera/location information. The page also explicitly notes that sound effects are used to support immersion.

Adopted:
- A sequence-led presentation rather than a static gallery.
- A visible frame counter and direct frame selection.
- A second contact-sheet view for scanning the complete set.
- A project switcher that preserves the distinction between separate photo stories.

Not copied:
- No sound is included in this prototype because no project-specific audio asset or usage permission is part of the supplied archive. There is no autoplay audio.
- No unsupported camera, lens, location, model, or production details are added to Hady's stories.

### Madeleine Dalla — Beneath the Surface
Reference: https://www.madeleinedalla.art/project/beneath-the-surface  
Related whole-site reference study: https://www.awwwards.com/madeleine-dalla-wins-site-of-the-month-march-2020.html

The reference is treated as an editorial project-page benchmark: a work should feel like a considered visual chapter with a title, hierarchy, pacing and a route through the photographer's wider practice.

Adopted:
- Editorial title and metadata hierarchy around the photographs.
- A project-specific viewing context.
- A clear distinction between project selection, sequence view and contact sheet.

Not copied:
- No page composition, type treatment, animation or graphic element is traced from the reference.

## 3. Hady source material used

The prototype reads the existing `fashionStories` collection in `src/data/portfolio.json`. It currently contains:

| Photo story | Valid frames | Source posts |
|---|---:|---:|
| Hanady Ali / Halloween Editorial | 2 | 1 |
| Sarah El Seoudi / Fashion | 2 | 1 |
| Fashion Photography / 29 November 2026 | 2 | 1 |
| Wear Your Feelings / Arwa Elbasha | 5 | 3 |
| Fashion Photography / 09 November 2026 | 2 | 1 |
| Fashion Photography / 07 November 2026 | 2 | 1 |
| **Total** | **15** | **8** |

The frame counts exclude the zero-dimension video placeholder already filtered out by the archive's media validation. Every source link is the original post URL already present in the data file.

## 4. Implemented experience

Entry point: the Fashion & Beauty chapter now exposes **ENTER THE FASHION STUDY**.

The full-screen study includes:
- A dedicated editorial index for the six existing fashion stories.
- A large, full-frame sequence viewer that preserves portrait image proportions with `object-fit: contain`.
- Previous / next controls, keyboard arrow navigation and a numbered frame counter.
- A filmstrip for direct frame selection.
- A Change View action that opens a contact sheet for the active story.
- A project switcher that keeps each photo story and its source posts separate.
- Direct links back to the original Instagram source posts.
- Escape-to-close, focus trapping, focus restoration and background scroll locking.
- Reduced-motion-aware transitions.
- Responsive desktop and mobile layouts.

The existing archive viewer remains unchanged. The new experience is an additional route from the Fashion chapter, not a replacement for the original archive or Behance index.

## 5. Editorial and trust rules

- Use Hady's original local photographs only.
- Keep every photo story separate; do not combine different assignments into a fictional campaign.
- Do not invent a creative brief, client relationship, production credit, location, camera, lens, award, result or metric.
- Preserve source links.
- Do not use third-party reference photography in the public experience.
- Do not add sound until Hady provides project-specific audio and confirms permission.
- Do not promote the prototype to Production without visual review.

## 6. Verification checklist

- [ ] Vercel preview build reaches READY.
- [ ] Production build and TypeScript checks pass.
- [ ] Lint passes without new warnings or errors.
- [ ] All six story tabs open the correct story.
- [ ] Frame counter, arrows, keyboard navigation and filmstrip remain synchronized.
- [ ] Contact sheet opens and returns to the selected frame.
- [ ] Every image loads and remains fully visible in sequence view.
- [ ] Every source link opens the matching original post.
- [ ] Escape closes the study and focus returns to the launch control.
- [ ] Tab focus remains inside the dialog while it is open.
- [ ] Background page does not scroll while the study is open.
- [ ] Desktop, tablet and mobile layouts have no horizontal overflow.
- [ ] Reduced-motion mode suppresses non-essential transitions.
- [ ] The existing archive viewer and all other site routes remain functional.
- [ ] Production deployment remains unchanged.

## 7. Next research / implementation gates

This phase establishes the interaction pattern for one discipline only. It does not automatically apply the same layout to On Set, Live Music, Portraits or Events. Each discipline must be reviewed against its own photographs, story structure and practical audience needs before it receives a dedicated experience.


## 8. Preview verification — 10 December 2026

- Latest Vercel preview deployment: `dpl_CjuctfxUoKC1UEdMiHoZHfH5odJz`.
- Branch: `feat/hady-fashion-study-experience`.
- Latest verified commit: `395f745` (CSS-only overflow refinement; the initial component build also passed at `63e22b7`).
- Deployment state: `READY`.
- Vercel ran `npm run build`, which executed `tsc -b && vite build`; TypeScript completed, 2,656 modules transformed, and Vite completed the production build.
- Preview HTML, compiled JavaScript and compiled CSS returned HTTP 200.
- The JavaScript bundle contains the Fashion Study entry point, Change View control, story navigation and contact-sheet implementation.
- JavaScript-rendered page extraction confirmed the Fashion & Beauty chapter, all six story entries and the `ENTER THE FASHION STUDY` launch control.
- The rendered page exposes the expected local Hady image assets and existing source links.

The deployed build is verified. The remaining checklist items that require direct interaction (open/close, keyboard, focus, contact-sheet selection and device-size visual review) remain pending and must be completed before merging or production promotion.
