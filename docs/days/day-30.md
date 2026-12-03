# Day 30 — water ripples

**Status:** TouchDesigner interaction documented by video

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-30-fish-pond/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-30-fish-pond) · [All 30 days](../README.md)

## What it is

A water-only study in TouchDesigner: a webcam captures Isabel’s movements and changes the ripples on the water.

## How it works

The current page embeds the supplied December 3 screen recording as a local, browser-compatible silent H.264 MP4. Its poster and the calendar preview come from the water-only recording. The browser page displays the recording and does not run TouchDesigner or request a visitor’s camera.

## Try it

Play, pause or scrub the 18-second recording. Read the explanation of how webcam movement affected the original physical/software interaction.

## Code and assets

- [index.html](../../day-30-fish-pond/index.html)
- [water-ripples.mp4](../../day-30-fish-pond/water-ripples.mp4)
- [README.md](../../day-30-fish-pond/README.md)
- [fish-pond.toe](../../day-30-fish-pond/fish-pond.toe)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-30-fish-pond/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The legacy `day-30-fish-pond/` name is retained for existing links. The included fish-pond.toe is an older, unlinked historical project and is not the source of the current water-only recording. The matching latest water-only .toe and its external assets are not yet included; they are needed for a complete native-project archive.
