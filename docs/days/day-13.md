# Day 13 — pixel art

**Status:** Working pixel-art editor

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-13-pixel-art/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-13-pixel-art) · [All 30 days](../README.md)

## What it is

A small studio for drawing pixel art on a 16 × 16 or 32 × 32 canvas.

## How it works

`pixels.js` holds the drawing model, connected-area fill, stroke interpolation and undo/redo behavior. `studio.js` handles input, rendering, local saving and transparent PNG export.

## Try it

Choose a size, color, and pencil/fill/eraser. Draw with mouse or touch, undo/redo, toggle the grid and download a PNG. Keyboard arrows move the selected pixel; Space draws.

## Code and assets

- [index.html](../../day-13-pixel-art/index.html)
- [pixels.js](../../day-13-pixel-art/pixels.js)
- [studio.js](../../day-13-pixel-art/studio.js)
- [README.md](../../day-13-pixel-art/README.md)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-13-pixel-art/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The current drawing saves only in this browser when localStorage is available. Export is a 512 × 512 PNG without the editing grid. No account, server or external drawing service is required.
