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
Combined local image library: 84 files, 31.65 MB.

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

- Commit `cc7eb13` on `feat/hady-cinematic-archive` has a Vercel preview deployment in `READY` state.
- The production deployment still points to `main` at `8b36dc2`; the new portfolio has not been promoted to production.
- The preview is protected by Vercel Authentication. A temporary review link was generated for the user and expires on 11 December 2026 at 09:18 (local Vercel display time).
