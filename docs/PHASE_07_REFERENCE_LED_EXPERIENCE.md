# V07 — Reference-led Creative Direction

Date: 10 December 2026  
Branch: `feat/hady-cinematic-archive`  
Scope: Whole-site signature experience, project discovery and project viewing.

## Reference inspection

The following were inspected directly in the user's open browser tabs and public pages, including the screenshots supplied in the conversation.

### Sofia Shcherbak — homepage and Nastya photoset

- Homepage uses a sparse cream canvas, corner registration marks, a centered INDEX / ABOUT / CONTACT navigation, split lettermark, a horizontal ribbon of photographs and a visible Change Animation control.
- The live page exposes multiple photoset routes, and the Nastya project contains 17 numbered frames, a project description, location/camera/lens metadata, Change View and a Next progress action.
- The site offers an explicit choice to start with or without sound and states that sound effects are used for immersion.

Translated into Hady:
- A full-screen signature homepage with a restrained paper tone, corner marks, monogram and simple INDEX / ABOUT / CONTACT navigation.
- A horizontal image ribbon built only from Hady's own story covers.
- Change Animation switches between a film ribbon and a compact mosaic.
- Each image opens its actual Hady project.
- No sound is added: no matching project-specific audio asset or confirmed usage rights are present in the portfolio source.

### Kenichi Aikawa — Fashion / Journey

- The category experience exposes Category, Back, Work, Fashion, Journey and Mode.
- The Journey page has a sequence of large centered photographs and floating controls for previous / next actions and Layout.
- The work is presented as a spatial journey with generous whitespace, rather than a conventional image grid.

Translated into Hady:
- Add a JOURNEY view to every photographic project.
- Keep images large, centered and naturally proportioned.
- Add a floating dock with previous project, category, layout switch and next project.
- Offer Wide and Alternating layouts while retaining Sequence, Editorial and Contact Sheet modes.

### Madeleine Dalla — Projects

- The Projects landing page uses large overlapping, tilted image cards, a centered All Projects title and a separate Projects Index / Close navigation treatment.
- The actual project list includes distinct named photo stories, with a cover image and separate project route.
- The page includes a Dark Mode affordance.

Translated into Hady:
- Rebuild the Behance Projects introduction as an overlapping project wall using the 12 project covers already present in Hady's portfolio data.
- Cards can be selected; previous / next controls and a current-project caption provide navigation.
- Keep the full project index and source links below the wall.
- No third-party photographs, logos or copied page assets are used.

## Implemented

### Signature homepage
- Replaces the previous large-image split hero with a dedicated image-led first-contact experience.
- 9 selected Hady photo stories appear in a horizontal ribbon.
- Change Animation toggles Ribbon / Mosaic.
- Image selection opens the corresponding project viewer.
- Responsive layout and reduced-motion-aware transitions.

### Project viewer
- Adds Journey to the existing Sequence, Editorial and Contact Sheet modes.
- Journey presents every frame in a vertically scrollable photo sequence.
- Floating dock supports previous / next story, category context and Wide / Alternating layout.
- Existing source links, captions, focus management and Escape behavior are retained.

### Projects
- Adds an overlapping, layered Project Wall driven by existing Behance project data.
- Five nearby cards are visible around the selected project.
- Previous / next controls, project selection, category filters and external project links remain available.
- The full 12-item project grid remains below as a complete index.

## Source and editorial rules

- All visible photographs belong to Hady's existing archive or Behance project covers.
- No third-party reference images are presented as Hady's work.
- Existing titles, source URLs and project categories are preserved.
- Do not invent credits, clients, camera details, location details, awards or production facts.
- No sound is introduced without supplied project-specific audio and confirmed permission.
- Reference layouts and motion concepts are translated into original Hady-specific compositions; third-party source code, images and branding are not copied.

## Verification gate

- [ ] Vercel preview reaches READY on the final V07 commit.
- [ ] TypeScript and Vite build pass.
- [ ] Ribbon / Mosaic toggle works and respects reduced motion.
- [ ] Each ribbon image opens the correct story.
- [ ] Project wall selection, wraparound navigation, filters and external links work.
- [ ] Journey images preserve their aspect ratio and all controls remain accessible.
- [ ] Browser Back / Forward and direct project hashes remain correct.
- [ ] Sequence, Editorial and Contact Sheet remain functional.
- [ ] Desktop, tablet and mobile visual review is complete.
- [ ] Production remains unchanged until the preview is approved.


## Preview build and focused visual QA — 10 December 2026

- Latest preview deployment: `dpl_DTAxct5XXrGjZhJ8wrMrc8EEd2jP`.
- Commit: `b1738f5`.
- Deployment state: `READY`.
- Vercel ran `npm run build` (`tsc -b && vite build`); TypeScript passed, 2,655 modules transformed, and Vite completed successfully.
- Desktop visual review at 1280 × 800 confirmed the signature homepage composition and image ribbon.
- The Change Animation control was tested in both Ribbon and Mosaic modes.
- Selecting the MR1 / Live hero image opened the correct project viewer and project hash.
- Journey mode was opened; the floating project/category controls rendered and the layout control switched from Wide to Alternating.
- Project Wall was reviewed at desktop size; selecting a side card changed the active project and caption (Marwan Pablo → Coverage Hanimex).
- Responsive review at 400 px confirmed the compact mobile header, horizontal photo ribbon and mobile Project Wall composition, with no visible page-level horizontal overflow.
- Chrome DevTools showed no visible console errors during the focused interaction checks.

Remaining before production approval:
- Review all 12 project cards and every project filter.
- Complete keyboard-only and focus-restoration checks across Sequence, Journey, Editorial and Contact Sheet.
- Review all 8 discipline sections and About / Contact on narrow and wide viewports.
- Confirm image loading and direct-source behavior for the complete archive.
- Final creative review with Hady.

Production remains unchanged. The PR remains Draft pending the remaining QA and creative approval.
