# Day 16 — photo collage

The public static page is `index.html`; `viewer.js` contains the canvas drawing, photo arrangement, movement, zoom, and keyboard controls. `quilt.json` lists 58 photographs. Thumbnails and original close-ups are included in `public/quilt/` and `public/full/`.

Serve the portfolio root with `python3 -m http.server 8000` and open `/day-16-photo-collage/`. No build or external image hosting is required.

The original React/Next.js implementation is retained in `app/`. To run that source separately with Node 22 or later, use `npm install`, then `npm run dev`. Its public asset manifest is also included. The GitHub Pages version uses the same authored viewer with container-relative sizing and pointer coordinates to accommodate the shared portfolio navigation.

## Portfolio archive documentation

[Day 16: overview, operation, source files, running instructions and limitations](../docs/days/day-16.md).
