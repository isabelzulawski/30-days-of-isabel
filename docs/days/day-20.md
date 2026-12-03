# Day 20 — projecting text with madmapper

**Status:** Projection-process documentation

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-20-madmapper/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-20-madmapper) · [All 30 days](../README.md)

## What it is

A first MadMapper experiment projecting pink text into a room using a projector supplied by Keene.

## How it works

The public HTML/CSS page presents a screenshot of MadMapper’s input/stage views and two local projection-test videos. The documented process uses a Quad surface, Text Generator and corner adjustment.

## Try it

Read the short setup notes and play the two projection tests. Videos are presented without sound.

## Code and assets

- [index.html](../../day-20-madmapper/index.html)
- [madmapper.png](../../day-20-madmapper/madmapper.png)
- [projection-4274.mp4](../../day-20-madmapper/projection-4274.mp4)
- [projection-4276.mp4](../../day-20-madmapper/projection-4276.mp4)
- [projection-4274.jpg](../../day-20-madmapper/projection-4274.jpg)
- [projection-4276.jpg](../../day-20-madmapper/projection-4276.jpg)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-20-madmapper/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The website is documentation, not a projection-mapping application. Recreating the physical test needs MadMapper and a projector. A native MadMapper project file is not included; the included artifacts are the screenshot, recordings and web source.
