# Day 24 — a workshop with andy cavatorta

**Status:** Workshop documentation

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-24-workshop/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-24-workshop) · [All 30 days](../README.md)

## What it is

Photos and short recordings from a workshop with Andy Cavatorta exploring electricity, magnets, motors, ferrofluid and an oscilloscope.

## How it works

The page arranges supplied local photographs and MP4 clips in a responsive media gallery with captions/context.

## Try it

Scroll the gallery and use the video controls to inspect the workshop experiments.

## Code and assets

- [index.html](../../day-24-workshop/index.html)
- [media/](../../day-24-workshop/media)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-24-workshop/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

This is documentation of physical workshop activity, not a browser simulation or a complete reproducible hardware schematic. The site includes the selected short clips and photographs, not native instrument/motor control programs.
