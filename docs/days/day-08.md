# Day 08 — chip design

**Status:** Working conceptual educational walkthrough

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-08-chip-fabrication/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-08-chip-fabrication) · [All 30 days](../README.md)

## What it is

A visual introduction to the stages of integrated-circuit fabrication, from silicon to packaged chip.

## How it works

A sequence of authored stages updates explanatory text and schematic drawings. Stage buttons and keyboard arrows move through wafer preparation, pattern transfer, transistor/interconnect snapshots, testing, separation and packaging.

## Try it

Use Next/Back or the keyboard arrows to step through the process. Read the stage notes alongside each schematic.

## Code and assets

- [index.html](../../day-08-chip-fabrication/index.html)
- [README.md](../../day-08-chip-fabrication/README.md)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-08-chip-fabrication/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The drawings are conceptual and not to scale; they do not specify a foundry process or reproduce proprietary design rules. The existing README explains simplifications and lists ASML, imec, SIA and Intel references. Google Fonts is optional network typography.
