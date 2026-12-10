# Hady Osama — The Image Index

A bespoke editorial photography archive for Hady Osama, built with React, TypeScript, Vite and Framer Motion. This is a new visual direction rather than a reskin of the earlier portfolio concept.

## Art direction

The site is conceived as **THE IMAGE INDEX**: a photographic archive organized around three connected streams, with a dark editorial interface, restrained signal-red accents, serif display typography, image-led chapter layouts and a keyboard-accessible frame viewer.

- On-set stills — `@hadygraphy`
- Live events — `@hadygphy`
- Lifestyle / fashion — `@dedography`

See [docs/ART_DIRECTION.md](docs/ART_DIRECTION.md) for the international visual research, source map and design rationale. See [docs/ASSET_HANDOFF.md](docs/ASSET_HANDOFF.md) for the official Instagram export handoff required to complete the historical archive.

## Imported work

- 35 posts currently visible on the three public Instagram profile grids.
- 73 unique Instagram image frames captured as local assets (30.90 MB).
- 26 grouped stories across on-set stills, live, portraits, fashion and lifestyle.
- 12 first-page Behance project entries: 11 original public cover images and one clearly labelled related Instagram frame for Party MR1, whose Behance cover could not be retrieved in this session.
- 84 local image files total (Instagram frames + Behance covers), approximately 31.65 MB.

The site uses local image assets rather than hotlinked Instagram CDN URLs.

## Important archive limits

This is not yet a complete historical account export. Instagram's logged-out public profile view exposed 12 posts on `hadygraphy`, 12 on `hadygphy`, and 11 on `dedography`. The public “Show more posts” action opened a login gate and did not reveal older posts. A complete archive needs Hady's official Instagram data export or direct delivery of the original files.

Behance's first public page exposed 12 projects. The pagination page and individual project pages were not reliably accessible from the current environment, so the import contains project links and public cover images rather than full-resolution galleries. Additional Behance pages and project images remain to be collected.

## Build and QA

```bash
npm install
npm run dev
npm run build
```

The production build has passed. Desktop and mobile layout, category filtering, project viewer, keyboard dismissal and mobile navigation have been exercised in browser QA. The remaining work is final content review, extended archive acquisition, and approval before public deployment.

## Public sources

- Behance: https://www.behance.net/hadyosama2
- On-set stills: https://www.instagram.com/hadygraphy/
- Live / events: https://www.instagram.com/hadygphy/
- Lifestyle: https://www.instagram.com/dedography/
- Enquiries: https://taplink.cc/hadyosamaph

## Deployment checkpoint (10 December 2026)

The `feat/hady-cinematic-archive` preview is deployed and READY on Vercel at commit `cc7eb13`. Production remains on `main` at `8b36dc2`; no production promotion has been performed. The preview uses Vercel Authentication, so review access is provided through a temporary share link outside this repository.

