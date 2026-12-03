# Day 11 — austin scrapbook

**Status:** Working digital scrapbook

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-11-austin-scrapbook/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-11-austin-scrapbook) · [All 30 days](../README.md)

## What it is

An illustrated, handwritten scrapbook of a trip to Austin, combining personal photographs and short captions.

## How it works

HTML/CSS constructs scrapbook spreads using local photographs and a bundled handwriting font. JavaScript changes pages and opens a photo viewer with previous/next controls.

## Try it

Use the page arrows to turn spreads, then tap/click a photograph to enlarge it. Close the photo viewer to return to the spread.

## Code and assets

- [index.html](../../day-11-austin-scrapbook/index.html)
- [photos/](../../day-11-austin-scrapbook/photos)
- [fonts/IsabelHand-Regular.ttf](../../day-11-austin-scrapbook/fonts/IsabelHand-Regular.ttf)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-11-austin-scrapbook/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

This is a fixed personal scrapbook, not an editable photo service. The local photographs and handwriting font are the authored media; no external account or backend is required.
