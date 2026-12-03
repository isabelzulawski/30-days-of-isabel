# Day 29 — knicks ticket landscape

**Status:** Working WebGL ticket-data artwork and recording

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-29-knicks/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-29-knicks) · [All 30 days](../README.md)

## What it is

A rotating 3D view of Madison Square Garden in which seating colors visualize supplied Knicks ticket-price medians across games.

## How it works

The self-contained HTML bundles a Three.js/WebGL renderer, arena geometry and supplied game/section data. It blends colors between game states on a shared $200–$12,000 scale and provides section-placement notes and a data overlay. `watch.html` presents a local screen recording.

## Try it

Choose a game, pause/resume, use previous/next, open Sections or enter full screen. Keyboard: Space pauses, arrows change game, F full screen, D data.

## Code and assets

- [index.html](../../day-29-knicks/index.html)
- [watch.html](../../day-29-knicks/watch.html)
- [video.mp4](../../day-29-knicks/video.mp4)
- [video-poster.jpg](../../day-29-knicks/video-poster.jpg)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-29-knicks/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The supplied medians are fixed data, not a live ticket-price feed. Blended colors are interpolated appearance, not additional price observations. Section positions are approximate; the page documents mappings and unplaced sections 205, 228 and 229. Bundled third-party renderer/license comments are preserved.
