# Final submission — 30 days of isabel

**Creative Coding Art and Research Practice · Isabel Zulawski**

## Links to send to the professor

- **Code repository:** [github.com/isabelzulawski/30-days-of-isabel](https://github.com/isabelzulawski/30-days-of-isabel)
- **Hosted portfolio:** [30 days of isabel](https://isabelzulawski.github.io/30-days-of-isabel/)
- **Five final refinements:** [Refined Works](https://isabelzulawski.github.io/30-days-of-isabel/refined/)
- **All 30 project documents:** [documentation index](docs/README.md)
- **Download repository:** [ZIP of main](https://github.com/isabelzulawski/30-days-of-isabel/archive/refs/heads/main.zip)

The browser code, local media and project documentation are committed to the repository. The public portfolio is a static GitHub Pages site; it does not need a private deployment service or browser-saved portfolio content. Some original experiments keep a visitor’s own drawings/preferences locally. Native-project exceptions are listed below rather than described as complete source archives.

## Five selected refinements

| Selection | Project and original day | What was improved | Code / documentation | Hosted experience |
| --- | --- | --- | --- | --- |
| 1 | 30 days of isabel — Day 1 | Consistent back/previous/next navigation, finished read-only portfolio, responsive spacing and a Refined Works collection; original handwriting and floating-paper personality retained. | [Day 1](docs/days/day-01.md), [portfolio logic](assets/portfolio.js), [styles](assets/portfolio.css), [refinement notes](https://isabelzulawski.github.io/30-days-of-isabel/refined/project.html?project=selection-01) | [open](https://isabelzulawski.github.io/30-days-of-isabel/) |
| 2 | isabel.fm — Day 2 | Tactile pink stereo, selectable playlist stations, original synth demo, disc presentation and real demo-audio VU meter; improved Spotify error handling. | [refined source and setup](refined/isabel-fm/), [original](day-02-player/), [Day 2](docs/days/day-02.md) | [open](https://isabelzulawski.github.io/30-days-of-isabel/refined/isabel-fm/) |
| 3 | Why Would You Take an Art Class? — Day 19 | More intentional opening, clearer photo/project compositions and reveal timing, more spacious closing; essay and captions preserved word for word. | [refined source](refined/art-class/), [original](day-19-art-class/), [Day 19](docs/days/day-19.md) | [open](https://isabelzulawski.github.io/30-days-of-isabel/refined/art-class/) |
| 4 | a day in pieces — Day 16 | Protected hover/press photo selection, paused background in the photo viewer, previous/next controls, pause/play and speed; all 58 photos retained. | [refined source](refined/photo-quilt/), [original](day-16-photo-collage/), [Day 16](docs/days/day-16.md) | [open](https://isabelzulawski.github.io/30-days-of-isabel/refined/photo-quilt/) |
| 5 | Silicon as Art — Day 25 | Six pixel-extracted palette colors per photograph, labeled hex codes, copy confirmation, cached extraction and mobile viewer spacing; original gallery and Zeptobars attribution retained. | [refined source and method](refined/silicon-as-art/), [original](day-25-art-of-engineering/), [Day 25](docs/days/day-25.md) | [open](https://isabelzulawski.github.io/30-days-of-isabel/refined/silicon-as-art/) |

These selections are iterations of the original experiments. Their change notes also appear on the Refined Works detail pages. The original individual versions are still available; for the portfolio selection the current root website is the iterated work itself.

## Run the archive

Clone or download this repository, open a terminal at its root, and run:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/` and use the calendar or `http://localhost:8000/refined/`. No npm installation/build is needed for the published static versions. An older optional Next.js photo-quilt implementation is retained separately in `day-16-photo-collage/app/`; the served quilt uses its included static viewer instead.

Use HTTP rather than double-clicking files: several pages fetch local manifests or import JavaScript modules. Web Audio starts after user interaction; 3D experiences need WebGL. Spotify is an optional external service: the synth demo needs no account, while authenticated remote playback requires the registered app/callback, allowed user, account/device access and a working connection. **Real-account Spotify playback remains unconfirmed after the recent compatibility fix.**

## Code map

- `index.html`, `assets/`, `entries.js`, `entries/entries.json`, `fonts/`: portfolio shell, drawing/font assets, navigation and committed day data.
- `day-*/`: original browser projects, local media, any supplied native models/files, and a README linking the corresponding numbered project document.
- `sound-lab/index.html`: the actual Web Audio tool linked by Day 17, not just the screenshot.
- `refined/`: five-selection data/template and separate refined project source directories.
- `docs/days/`: one Markdown document for each day, explaining what it is, how it works, included source, use, local running and limitations.
- `scripts/`: repository integrity and documentation checks.

Some large experiences contain inline JavaScript, styles, geometry or bundled libraries in `index.html`; that HTML is their source, not merely a preview. For example, Day 29 bundles its renderer/model/data, and Day 15 stores model geometry in `fat-cat-data.js`. Existing third-party license/attribution comments remain in place.

## Archive status and material not included

These limitations are important for archival review; documentation does not substitute for missing or restricted native source.

| Day | Included | Limitation / follow-up |
| --- | --- | --- |
| 9 | Portrait images and presentation code. | No executable image-generation pipeline/model; the results are static artwork. |
| 15 | Working viewers, encoded mesh data and real-print photos. | The separate original `FatCat.stl`/printer project is not in this archive; model reference is linked in the day documentation. |
| 18 | Sketches, mockup images and comparison-page code. | Static concepts, not working mobile apps or a tide-safety system. |
| 20 | Website, MadMapper screenshot and two projection recordings. | No native MadMapper project file; physical reproduction needs the projector/software setup. |
| 21 | Intentional public NDA placeholder and documentation. | Confidential Cadence circuit material and the private class document are not published. Consult Isabel only through a permitted sharing arrangement. |
| 24 | Workshop photographs, selected clips and presentation code. | Not a full schematic/program archive of the workshop’s physical apparatus. |
| 26 | Print STL, interactive viewer, images and concept description. | Original SketchUp file is not included; planned translucent print/LED ticket display is not documented as completed. |
| 27 | Final datamosh video, poster and player page. | No editing/datamosh authoring session or reproducible transformation command chain. |
| 28 | Light-garden proposal, inspiration image and webpage. | No completed installation, firmware or wiring/controller implementation is included. |
| 30 | Latest water-only recording, poster, website and an older `.toe`. | **The matching latest water-only TouchDesigner `.toe` plus any referenced external assets is still needed.** The older fish-pond file is not labeled as the current source. |

Personal artwork/media and third-party imagery are not newly relicensed by this repository. Zeptobars photo/source attribution remains available for every Day 25 image. Paper references, model references and other available credits appear in the individual documents. Sources that are not identified in the supplied material are marked accordingly rather than invented.

## Verification

From the repository root with Node available:

```sh
node scripts/check-portfolio.cjs
node scripts/check-refined.cjs
node scripts/check-documentation.cjs
node --test refined/isabel-fm/player.test.mjs
node --test refined/photo-quilt/*.test.mjs
node --test refined/silicon-as-art/palette.test.mjs
```

The documentation checker verifies all 30 numbered Markdown records, mapped source folders, required explanation sections, five final selections and local documentation links. Existing portfolio checks verify day records/routes, previews, static asset links, syntax, matching content snapshots and the photo-quilt’s 58 local image pairs. Automated tests use mocked environments where appropriate; they are not a substitute for Spotify account or native-hardware validation.
