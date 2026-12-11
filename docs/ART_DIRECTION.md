# Hady Osama — Visual Research & Art Direction

Research date: 10 December 2026

## Subject and source map

- Behance: https://www.behance.net/hadyosama2
- Main / on-set stills: https://www.instagram.com/hadygraphy/
- Live / events: https://www.instagram.com/hadygphy/
- Lifestyle / fashion: https://www.instagram.com/dedography/
- Public contact link: https://taplink.cc/hadyosamaph

The main Instagram bio identifies Hady as an on-set stills photographer and points to the two specialist streams: events and lifestyle. The Behance profile identifies Giza, Egypt, and describes work across fashion, food, behind-the-scenes, events and wedding photography.

## Instagram extraction checkpoint

The logged-out public profile pages exposed 12 posts on `hadygraphy`, 12 on `hadygphy` and 11 on `dedography` (35 visible posts total). The public "Show more posts" action opened a sign-in gate and did not reveal older posts.

- 35 public posts indexed with original post links, captions/descriptions and timestamps.
- 73 clean local image frames captured; all 73 files are unique by SHA-256.
- 26 grouped stories created from the posts.
- Images were captured from loaded public post images by cloning the original image element into a clean browser layer, removing Instagram's login dimmer, page chrome and carousel controls.

Visible project/caption evidence includes Breadfast behind-the-scenes, Red Bull Egypt x Marwan Pablo x Nayer Nagui x Grand Egyptian Museum, Haier, Arsenic x Amira Adeeb, `3ady Kan Kadab`, Red Flag magazine premiere, live coverage featuring Marwan Pablo, MR1, Karim Osama and Disco Misr, and fashion/lifestyle work including Wear Your Feelings by Arwa Elbasha, Samar Gaber, Sarah El Seoudi and Eslam Shendy.

Only roles, names and credits supported by original captions or project pages are used. Tagged collaborators are not automatically described as clients or employers.

## Behance extraction checkpoint

The first public Behance page exposed 12 projects: Marwan Pablo, Karim Osama, Everest & Essam Elhadary, IL Nilo, BTS Clip (Kol Sana), Marathon The Trifactory, Party MR1, International Show, Concert MR1, Event Kokomo, EXEED and Coverage Hanimex.

- 11 original public cover images were retrieved from the Behance CDN.
- The Party MR1 cover returned 404; its card uses a related Instagram frame and is labelled `RELATED FRAME` rather than a Behance cover.
- The next-page route and individual project galleries were not reliably accessible in this session. The Behance import is therefore a first-page index, not a complete project-image archive.

## International portfolio research

### Unit stills / film publicity

1. **Brooke Palmer** — https://www.brookepalmer.com/work
   - Project-first film/series archive with concise production context and separate BTS/assorted stills areas.
   - Takeaway: let the project title and frame lead, then add compact production context.

2. **Daniel Geesen** — https://unitstillsphotographer.com/
   - Separates on-set stills, BTS, selected credits, awards and client testimony.
   - Takeaway: distinguish production stills from behind-the-scenes documentation.

3. **Jordan Joshua Smith** — https://www.jordansmithphotos.com/
   - Clear film-publicity proposition supported by credits and professional proof points.
   - Takeaway: state the photographer's specialty precisely; never borrow another photographer's awards.

4. **Jonathan Olley** — https://www.jonathanolley.co.uk/
   - Strong cinematic imagery with separate areas for unit stills, character portraits, key art, films and TV.
   - Takeaway: keep stills and commissioned portraits legible as related but distinct practices.

5. **Jaap Buitendijk** — https://jaapphoto.com/
   - Minimal navigation separates stills, key art, television, biography and résumé.
   - Takeaway: the photograph should dominate while credits and professional context remain easy to reach.

### Live music / events

6. **Luke Dyson** — https://lukedyson.com/
   - Image-first concert grid with restrained navigation; the photography occupies almost the entire visual field.
   - Takeaway: live coverage should feel immersive, not like a generic event-services list.

7. **Guy Joben** — https://www.guyjoben.com/
   - Combines a confident speciality statement, press mentions, festival relationships and distinct work categories.
   - Takeaway: show credibility through verified credits and publications, not invented client-logo decoration.

8. **Danny Clinch** — https://www.dannyclinch.com/
   - Deep, tightly edited music archive with minimal chrome and a strong author identity.
   - Takeaway: music photography can be presented as cultural documentation, not only event coverage.

### Fashion / portrait / editorial

9. **Nadine Ijewere** — https://www.nadineijewere.co.uk/
   - Spacious, image-led fashion portfolio with strong individual frames and restrained navigation.
   - Takeaway: treat fashion work as editorial stories rather than product tiles.

10. **Campbell Addy** — https://campbelladdy.com/
    - Distinctive visual language supported by an archive, exhibitions, publications and a concise biography.
    - Takeaway: a photographer's portfolio can behave like an authored visual world, not just a client list.

11. **Tyler Mitchell** — https://tylermitchell.co/
    - Organised across photography, films, exhibitions, books and projects; the portfolio is treated as a long-term archive.
    - The site's design case study describes an identity and online archive spanning more than 1,000 images.
    - Takeaway: build a durable archive with multiple entry points while keeping the current scope focused on photography.

12. **Eric Wolfinger** — https://www.ericwolfinger.com/
    - Organizes the practice through cookbooks, brands and films, separating editorial and commercial work.
    - Takeaway: food and lifestyle work can have its own context and sequence rather than being buried in a mixed gallery.

## Art direction decision

Working concept: **HADY OSAMA — THE IMAGE INDEX**.

A bespoke editorial archive, not a generic photographer template and not a reskin of the earlier portfolio concept.

- Visual language: near-black charcoal, warm photographic white, restrained vermilion accents, serif display typography and monospaced metadata.
- Hero: a real Hady frame, with no stock imagery, abstract placeholder art or AI substitute.
- Navigation: one coherent body of work with three photographic streams: On Set, Live and People / Life.
- Archive: an index of the 35 currently visible public posts, filterable by photographic stream.
- Project sequences: image viewer with captions, original source links, keyboard navigation and a mobile-friendly filmstrip.
- Behance: a separate first-page project index with direct project links and a clear distinction between original covers and the one related Instagram fallback.
- About: only verified Giza, Egypt location and source-supported practice/experience. No invented career duration, client roster, awards or follower metrics.
- Recognition: no awards section for Hady unless a real award is independently verified. Award-winning photographers are references for presentation architecture only.

## Current build and QA

- 35 Instagram posts, 73 unique local image frames and 26 grouped stories are integrated.
- 12 Behance first-page projects are integrated (11 original covers and one labelled related frame).
- Desktop and mobile layouts, archive filtering, story viewer, keyboard dismissal and mobile navigation have been exercised in browser QA.
- Production build passes.

## Remaining archive gaps

1. Request Hady's official Instagram data export or direct original-file handoff to retrieve older posts beyond the 35 currently visible public items.
2. Retrieve the Behance second page and full project galleries when access is available.
3. Replace the Party MR1 related-frame fallback with its original Behance cover if that cover can be obtained.
4. Review final project titles and credits with Hady before public deployment.
