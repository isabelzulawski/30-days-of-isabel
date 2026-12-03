# Day 27 — datamosh

**Status:** Video artwork

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-27-datamosh/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-27-datamosh) · [All 30 days](../README.md)

## What it is

A datamosh experiment in which images glitch, break apart and bleed through motion.

## How it works

A minimal HTML/CSS page embeds the supplied finished MP4 and its poster image. Playback is native browser video; the page does not run the datamoshing process.

## Try it

Open the page and play/scrub the video using its controls.

## Code and assets

- [index.html](../../day-27-datamosh/index.html)
- [video.mp4](../../day-27-datamosh/video.mp4)
- [poster.jpg](../../day-27-datamosh/poster.jpg)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-27-datamosh/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The archive includes the finished video and web presentation source. It does not include an editing timeline, datamoshing tool/source session, or the original transformation command chain. The supplied video’s underlying third-party footage is not relicensed by this repository.
