# Day 28 — interactive light garden

**Status:** Final-project proposal, not completed installation

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-29-light-garden/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-29-light-garden) · [All 30 days](../README.md)

## What it is

A proposal for an interactive light garden: translucent handmade flowers with RGB LEDs that respond to people and potentially influence neighboring flowers.

## How it works

The handwritten page describes an ESP32, addressable LEDs, translucent petals and a planned Wi-Fi color interface. It contains the proposal text and an inspiration image; it does not execute hardware control.

## Try it

Read the proposal’s technical approach, materials and goals. The planned first milestone is one functioning flower before a small arrangement.

## Code and assets

- [index.html](../../day-29-light-garden/index.html)
- [inspiration.png](../../day-29-light-garden/inspiration.png)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-29-light-garden/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The day is 28 despite the `day-29-light-garden/` folder. No ESP32 firmware, wiring diagram, working web controller or completed garden documentation is present in this day’s archive. The inspiration image’s original source is not identified in the supplied files; do not imply it is Isabel’s completed installation.
