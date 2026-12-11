# Instagram Archive Handoff — Hady Osama

## Why this is needed

The current site imports the 35 posts exposed by Instagram's logged-out public profile grids. The profile "Show more posts" control opens a sign-in gate, so the current public capture is not a complete historical archive.

To complete the archive without scraping behind a login wall, request the official account export from Hady for each of the three photography accounts:

- `@hadygraphy` — on-set stills
- `@hadygphy` — live / events
- `@dedography` — lifestyle / fashion

## Export steps

Instagram and Meta place account exports in Accounts Center. The wording can appear as **Accounts Center** or **Meta Account**, depending on the account/app version.

1. Open the Instagram profile for the account to export.
2. Open the profile menu, then enter **Accounts Center** (or **Meta Account**).
3. Open **Your information and permissions**.
4. Choose **Export your information** and select **Create export**.
5. Select the relevant Instagram profile and continue.
6. Choose **Export to device**.
7. Choose all available information, or at minimum the available posts/photos/videos/stories and their captions/metadata.
8. Choose the full date range (all time) and the highest available media quality.
9. Choose a structured export format if offered (JSON is preferred for metadata parsing), then start the export.
10. When Meta says the export is ready, download the ZIP archive and keep the original ZIP unchanged.

Meta's explanation of the centralized Accounts Center controls: https://about.fb.com/news/2023/10/manage-your-information-across-apps/
Instagram's official export help entry: https://help.instagram.com/181231772500920

## Delivery to the project

- Provide one ZIP per account, or a single ZIP containing three clearly named account folders.
- Preserve the original folder structure and filenames; do not rename the media files before import.
- Do not send account passwords, recovery codes or login cookies. The export ZIP is enough.
- Use a private Drive folder or another secure file-transfer route and share access to the ZIPs only.

## Import and validation plan

Once the ZIPs are available:

1. Extract the archives into separate account folders.
2. Parse the metadata and associate each media file with its original post, date, caption and account.
3. Match existing public captures to exported originals and replace only when the export provides a higher-quality original.
4. Deduplicate repeated media across accounts/posts without deleting legitimate separate posts.
5. Rebuild the local portfolio index and story groups; preserve original post URLs wherever available.
6. Generate contact sheets for all imported media and visually review image orientation, quality, missing files and duplicates.
7. Run production build and desktop/mobile browser QA, then update the source audit and PR.

## Current boundary

Until the official exports arrive, the live preview remains a public-grid sample: 35 posts / 73 captured image frames. Do not describe it as Hady's complete Instagram archive.
