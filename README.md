# 30 days of isabel

A finished portfolio of thirty experiments, October 23–November 21, 2026. The floating paper field, original handwriting font, drawings, colors, project artwork, and daily descriptions are retained. A separate **Refined Works** section showcases further-developed experiments for the final submission.

- **Website:** https://isabelzulawski.github.io/30-days-of-isabel/
- **Refined Works:** https://isabelzulawski.github.io/30-days-of-isabel/refined/
- **Repository:** https://github.com/isabelzulawski/30-days-of-isabel

## For grading and archival review

**[Final submission guide](SUBMISSION.md)** lists the five refined projects, their changes, hosted experiences and source. **[Documentation for all 30 days](docs/README.md)** links a dedicated Markdown explanation of each project and how it works. Every individual day folder also links its numbered document. [Day 1’s document](docs/days/day-01.md) covers the portfolio itself.

The browser projects and presentation code are included. [Archive status](SUBMISSION.md#archive-status-and-material-not-included) explicitly identifies restricted/missing native source, proposal-only work and the latest TouchDesigner source still needed.

## Run and check

No build or dependency installation is needed for the public portfolio:

```sh
python3 -m http.server 8000
node scripts/check-portfolio.cjs
node scripts/check-refined.cjs
node scripts/check-documentation.cjs
```

Open http://localhost:8000. Serve this directory itself, or mount it under any subdirectory; navigation and asset paths are relative. GitHub Pages serves `main` at the repository root. `.nojekyll` preserves the static files.

## Structure

| Location | Purpose |
| --- | --- |
| `index.html` | Original paper field, calendar, and read-only day details |
| `entries.js` | Canonical descriptions, preview images, project URLs, and video links for all 30 days |
| `entries/entries.json` | Matching content snapshot, retained in the repository |
| `entries/` | Every day’s preview image |
| `assets/portfolio.css`, `assets/portfolio.js` | Landing-page styles and behavior |
| `assets/projects.js` | Ordered day-to-folder mapping for shared navigation |
| `assets/project-navigation.*` | Back-to-day, calendar, previous-day, and next-day links; isolated from experiment styles with Shadow DOM |
| `assets/`, `fonts/` | Original hand-drawn artwork and Isabel’s handwriting font |
| `day-*/` | Original individual projects, their source, and documentation |
| `sound-lab/` | Working sound controls linked from Day 17 |
| `refined/` | Five selection slots and one reusable project-detail template |
| `docs/`, `SUBMISSION.md` | All 30 project documents, final-refinement index and archive status |
| `scripts/check-documentation.cjs` | Checks documentation coverage and relative links |
| `scripts/check-portfolio.cjs` | Dependency-free checks of routes, assets, content, previews, syntax, and data |

Folder names sometimes retain an earlier assignment number. **`entries.js` and `assets/projects.js` are authoritative for the current day order**, especially Day 22 (tea), Day 26 (mini MSG), Day 28 (light garden), and Day 29 (Knicks).

## Navigation and content

The landing page offers the original floating field and a readable calendar. `?view=calendar` opens the calendar; `?day=29&view=calendar` opens a specific day. Day details include previous/next controls and open projects in the same tab. Every individual day page and the Sound Lab / MSG-video subpages have shared portfolio navigation. Subpages also return to their parent project.

All published descriptions and images come from committed files. The portfolio does **not** read browser local storage or IndexedDB. The unused day editor, file-upload interface, import/export controls, and browser backup menu have been removed. Existing browser storage has not been deleted. Individual experiments may still save user preferences or artwork locally as part of their original functionality; no portfolio content depends on that state.

All 30 entries and preview images have been preserved. The original project files remain accessible. The photo collage now runs as a static canvas page with all 58 quilt thumbnails and full-size photos included in `day-16-photo-collage/public/`. Its original React source is retained in `day-16-photo-collage/app/`; the static version requires no React build.

## Refined Works

The five selections are: **30 days of isabel** (the refined website itself), **isabel.fm** (Day 2), **Why Would You Take an Art Class?** (Day 19), **a day in pieces** (Day 16), and **Silicon as Art** (Day 25). The original thirty-day experience remains accessible.

Edit `refined/projects.json` to fill a slot. Both `refined/index.html` and `refined/project.html?project=selection-01` use the same data and renderer. Each detail page supports the project title, original day, short description, experience/demo, images/videos with captions, changes, original-experiment link, and source-code link. Empty values render clearly labeled placeholders rather than broken links. See `refined/README.md` for the field reference.

## Project-specific notes

- **Spotify player:** the original demo mix works without Spotify. Live Spotify integration requires the user’s own developer app and an approved callback URL for this GitHub Pages address. No tokens or secrets are committed.
- **Sound Lab:** the working interface is bundled locally; physical sound experiments need the original speaker setup. The original sound-generation controls are unchanged.
- **VLSI / NDA:** Day 21 intentionally shows only “VLSI circuit design: consult isabel for more info.” No confidential circuit designs or screenshots are included.
- **MSG:** interactive ticket landscape in `day-29-knicks/index.html`; screen recording in `day-29-knicks/watch.html` and `video.mp4`. The separate mini MSG print study remains in `day-27-msg/`.
- **Day 30 — water ripples:** the final entry uses the supplied December 3 screen recording of water without fish. A browser-compatible, silent MP4 and a matching preview are included. The page documents how webcam-captured movements change the water ripples, not fish behavior, and no longer links the older native download. The existing `day-30-fish-pond/` directory/URL is retained for link compatibility; its older `.toe` file remains an unlinked historical source, not the source of this updated recording.
- Some experiments use web APIs (for example Spotify) or optional Google Fonts. Their original offline/demo behavior is preserved; the main portfolio and handwritten font are served locally.

## Validation

`node scripts/check-portfolio.cjs` verifies all 30 day records and previews, project routes, static HTML/CSS asset links, shared navigation inclusion, JavaScript syntax, the five Refined Works records, all 58 local photograph pairs, matching content snapshots, and the absence of browser-storage dependencies in the portfolio shell.

`node scripts/check-refined.cjs` exercises the reusable renderer with empty and populated test data, including media, same-origin demos, source/original links, unsafe URL rejection, and unknown project IDs.

Browser checks additionally cover the day sequence on a 390px mobile viewport, the calendar and day dialogs, original project controls, the collage’s 58 loaded photos, Refined Works listing/detail pages, parent/subpage navigation, and representative desktop layouts. New selections and substantive changes to individual experiments should be tested again before submission.

## Refined isabel.fm

Open `refined/isabel-fm/` to use the stereo. The demo requires no account. Spotify mode offers ’70s, Lana Del Rey, and classic-rock playlist presets plus your own playlists; it remotely controls an active Spotify device and requires account/app access and the new registered callback. The VU meter analyzes only the original demo audio; Spotify artwork and remote-mode visuals stay static. The original `day-02-player/` is preserved. See `refined/isabel-fm/README.md` for setup, sources, and live-account verification limits.

Run `node --test refined/isabel-fm/player.test.mjs` for the audio/authentication/API tests.

### Refined Day 19: Why Would You Take an Art Class?

`refined/art-class/` is a separate refinement; `day-19-art-class/` remains unchanged. The refined page reuses the original local images and preserves every essay sentence and caption.

1. **Opening:** more intentional title composition, a subtle entrance, and a minimal reading arrow.
2. **Images:** larger book presentation, varied childhood/then-and-now compositions, and a clearer five-project collage with progressive reveals.
3. **Ending:** longer pauses, stronger typography, the returning childhood photograph, and a fine underline on the final sentence.

The page supports reduced motion and needs no browser storage or external services. It is listed as selection 03 in Refined Works.

### Refined Day 16: a day in pieces

`refined/photo-quilt/` is selection 04 in Refined Works. The original `day-16-photo-collage/` and its 58 photographs are unchanged. The refined version loads that same local manifest and photo collection. No build, remote hosting, or browser storage is required.

- Hovering protects a tile from exchanges and freezes its fade; a cream outline marks the target. Identity is latched on pointerdown for mouse/touch. During a crossfade the more visible photograph is selected. A cancelled press or drag does not open the viewer.
- The full-photo dialog freezes scene time, provides previous/next buttons and left/right keyboard navigation, and restores the same collage without reshuffling. Loading results are versioned so rapid navigation cannot show an older request.
- Pause/play and 0.25×–2× speed control both reshaping and photo exchange timing. Space toggles playback; arrows choose a tile and Enter opens it. Reduced-motion users start paused. All 58 photographs remain available in the viewer.

Run `node --test refined/photo-quilt/*.test.mjs` for hover/crossfade protection, press identity, clock pause/resume, navigation wraparound, and preservation of all 58 photo identities. Run `node scripts/check-portfolio.cjs` and `node scripts/check-refined.cjs` for portfolio routes and Refined Works checks.

### Refined Day 25: Silicon as Art

`refined/silicon-as-art/` is selection 05. The original `day-25-art-of-engineering/` and all 70 photographs/Zeptobars source links remain unchanged. The new viewer extracts six representative colors from a small canvas only when an image is opened, caches the result, and offers hex-code copying with confirmation. No API, library, browser storage, or build is required.

Run `node --test refined/silicon-as-art/palette.test.mjs` for pixel-derived palette, transparency, determinism, accent-color and cache/retry checks. See the project README for the method and limitations.
