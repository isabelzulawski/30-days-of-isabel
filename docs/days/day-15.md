# Day 15 — shelf cat

**Status:** Working 3D study with physical-print photographs

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-15-shelf-cat/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-15-shelf-cat) · [All 30 days](../README.md)

## What it is

A shelf-edge cat print, shown through the original reconstructed render, a print-derived digital model, and photographs of the real object.

## How it works

The page’s first render is drawn with its inline graphics code. `stl-viewer.js` provides orbit/zoom-style model viewing, and `fat-cat-data.js` stores the bundled mesh data used for the print model. Tabs switch between model/render/photos.

## Try it

Choose 3D print model, First render, or Real print. Drag to rotate the digital views and use Reset view to restore their camera.

## Code and assets

- [index.html](../../day-15-shelf-cat/index.html)
- [stl-viewer.js](../../day-15-shelf-cat/stl-viewer.js)
- [fat-cat-data.js](../../day-15-shelf-cat/fat-cat-data.js)
- [photos/](../../day-15-shelf-cat/photos)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-15-shelf-cat/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The bundled print geometry is encoded in JavaScript; this folder does not include a separately downloadable original FatCat.stl. The public model reference supplied for the project is MakerWorld’s Sleepy Fat Cat; source/model rights remain with their creators. Physical print settings and the complete original printer project are not included.

Original model reference: https://makerworld.com/en/models/1294114-sleepy-fat-cat#profileId-1342819
