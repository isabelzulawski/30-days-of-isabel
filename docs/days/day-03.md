# Day 03 — cymatics

**Status:** Working browser audiovisual experiment

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-03-cymatics/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-03-cymatics) · [All 30 days](../README.md)

## What it is

A monochrome, Chladni-inspired exploration of the relationship between tone frequency and visual patterns.

## How it works

Inline JavaScript draws particles and symmetric nodal patterns on Canvas, changes the field with the frequency control, and generates a tone with Web Audio. The drawing loop uses animation frames; the save control exports a pattern image.

## Try it

Change the frequency slider, shuffle the pattern, press the audio button to hear the tone, and save a pattern using the download control.

## Code and assets

- [index.html](../../day-03-cymatics/index.html)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-03-cymatics/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The visual is a digital representation inspired by Chladni patterns, not a validated simulation of a particular physical plate. Sound starts only after a user interaction; no physical speaker experiment is reproduced by the drawing.
