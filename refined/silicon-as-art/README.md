# Silicon as Art — refined Day 25

This is a separate refinement of `day-25-art-of-engineering/`. It keeps the dark aesthetic, typography, gallery/index layouts, original 70 images and titles, and Zeptobars attribution/source links. The refined page is selection 05 in Refined Works.

## Palette extraction

Opening a photograph loads its original same-origin image into a canvas scaled to a maximum of 192 pixels per side. A small 5-bit RGB histogram, weighted median-cut initialization, and six clustering passes produce six representative colors. Swatches use sampled pixel colors nearest the cluster centers, ordered from dark to light. No colors are supplied by hand. Small/transparent or monochrome inputs can honestly return fewer colors.

The palette summarizes a reduced-size rendition of the photograph; it is not a measurement of semiconductor materials. Resampling and browser image/color handling can slightly affect hex values. The original photographs are not changed or copied into this directory.

Results and in-flight work are cached by image URL for the visit. Version guards discard obsolete results after rapid navigation/closing. Extraction is on demand, not a scan of the whole gallery on startup. Failed extractions can be retried and do not prevent viewing the image/source.

## Viewer

Six hex-labeled swatches sit below the enlarged photo. Click or keyboard-activate a swatch to copy its hex value. A short live confirmation reports success. If clipboard access is blocked/unavailable, a selected read-only hex field permits manual copying. Previous/next buttons, arrow keys, Escape and the Gallery/Index switch remain available. The palette wraps to two rows on mobile.

## Running and checks

Serve the portfolio root with `python3 -m http.server 8000`; open `/refined/silicon-as-art/`. GitHub Pages serves it with no build, dependency or external API.

- `node --test refined/silicon-as-art/palette.test.mjs`
- `node scripts/check-portfolio.cjs`
- `node scripts/check-refined.cjs`

Validation also sampled all 70 original photographs: each produced six distinct colors. Browser QA covered copying confirmation, rapid navigation, mobile overflow, six swatches, index layout and source attribution.
