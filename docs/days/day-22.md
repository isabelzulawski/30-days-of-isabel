# Day 22 — steep dream

**Status:** Working image/typography animation

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-27-tea-trip/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-27-tea-trip) · [All 30 days](../README.md)

## What it is

A psychedelic visual response to sayings printed on tea bags, using the original photographs as inspiration.

## How it works

The self-contained page uses Canvas animation and image textures for the moving composition. It layers cropped quote areas from the local tea-bag photographs so the source sayings remain visible.

## Try it

Move to stir the image and tap to dissolve/transition. Pause stops the motion; open/close the quote-image view to look at the photographic source.

## Code and assets

- [index.html](../../day-27-tea-trip/index.html)
- [photos/](../../day-27-tea-trip/photos)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-27-tea-trip/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The day is 22 even though the retained folder is named `day-27-tea-trip/`. The work uses five local tea-bag photographs; printed sayings remain quotations from their photographed source, not newly authored technical or factual claims.
