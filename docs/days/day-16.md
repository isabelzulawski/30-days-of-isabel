# Day 16 — photo collage

**Status:** Working photo quilt / refined selection 4

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-16-photo-collage/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-16-photo-collage) · [All 30 days](../README.md)

## What it is

A moving patchwork made from 58 personal photographs, with an enlarged-photo interaction.

## How it works

`viewer.js` draws a seam-connected Canvas quilt, warps its geometry in response to pointer movement, exchanges neighboring images and lifts a selected tile. `quilt.json` lists the 58 preview/full-size pairs. An earlier React/Next implementation is also retained in `app/`.

## Try it

Move over the quilt to reshape it and click a photograph to enlarge it. Escape returns; the original Space control reshuffles. Use the refined version for protected selection, photo arrows, pause/play and speed.

## Code and assets

- [index.html](../../day-16-photo-collage/index.html)
- [viewer.js](../../day-16-photo-collage/viewer.js)
- [quilt.json](../../day-16-photo-collage/quilt.json)
- [public/](../../day-16-photo-collage/public)
- [app/](../../day-16-photo-collage/app)
- [package.json](../../day-16-photo-collage/package.json)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-16-photo-collage/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The static GitHub Pages version needs no React build. All 58 preview/full-size pairs are committed. The original interaction behavior is preserved separately from the refined fix.

## Final refinement

[Refined selection and change notes](https://isabelzulawski.github.io/30-days-of-isabel/refined/project.html?project=selection-04) · [Refined experience](https://isabelzulawski.github.io/30-days-of-isabel/refined/photo-quilt/). The original experiment is retained; the portfolio itself is the refined experience for Day 1.
