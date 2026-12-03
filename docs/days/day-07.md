# Day 07 — pixelate

**Status:** Working browser image tool

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-07-pixelate/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-07-pixelate) · [All 30 days](../README.md)

## What it is

A small tool for turning a chosen photograph into pixelated art with palette and texture controls.

## How it works

The selected file is loaded locally, sampled into a coarse image, quantized to the chosen colors and rendered to Canvas. The controls change pixel size, palette and texture; PNG export saves the result.

## Try it

Choose/drop a photo or try the included sample. Adjust color and pixel size, compare original/pixelated views, then save the image.

## Code and assets

- [index.html](../../day-07-pixelate/index.html)
- [assets/sample.png](../../day-07-pixelate/assets/sample.png)
- [assets/sample-data.js](../../day-07-pixelate/assets/sample-data.js)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-07-pixelate/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

Selected user photographs stay in the browser; the app has no upload service. Very large input files can use significant memory. Google Fonts is referenced for interface typography.
