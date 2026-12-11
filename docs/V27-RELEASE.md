# V27 final release audit

The V27 application is the V26 experience with corrected SEO portrait metadata, exact recovered source URLs and honest project-credit notes.

## Verification
- 86 recovered project routes; 93 total archive entries including seven legacy records.
- 15 individually art-directed featured projects.
- 2,956 recovered photographs represented by 5,912 WebP files; image integrity verified with Pillow.
- 178 exact recorded source links, no missing source IDs in the recovered catalog.
- Original personal portrait, SHA256 0ac7d255e86791ad7e1b2a716c4ea95c930644207c3704dbd6865ca91d039442.
- Local E2E: recovered project routes, archive/filmstrip, worlds, Interval, canvas, About, Contact, booking link markup, responsive widths 360/390/768/1440. No local JS/HTTP errors.
- Local cold-load observation: about 1.1 seconds until the three home photographs decoded; not a field performance score.
- External social/source URLs were checked against recorded originals, not independently authenticated or verified reachable.
- Source-owner permission and complete production credit review remain pending for all 86 recovered projects; do not describe them as cleared.

## Release
V24 staged production deployment dpl_3VZg6mPDHosypYBzvKnP3TAEb6tK is retained.
V25 upload finished but deployment creation was rejected by Vercel api-deployments-free-per-day. Do not loop retries or bypass the account quota.
V27 uses explicit VITE_ARCHIVE_RELEASE=1 and generated public/catalog.js and public/media, which are excluded from Git. Keep the locally verified release package and source archive. Use the checked prebuilt package on the original Vercel project after quota reset and rights review. Stage with --prod --skip-domain, verify the hosted catalog and portrait, then promote only that tested deployment. The production domain remains unchanged.
