# Day 25 — Circuit Design as Art

**Status:** Working circuit-photo gallery / refined selection 5

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-25-art-of-engineering/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-25-art-of-engineering) · [All 30 days](../README.md)

## What it is

A dark gallery presenting the colors and intricate patterns inside integrated circuits as visual art. The calendar calls it “Circuit Design as Art”; the gallery/refinement uses “Silicon as Art.”

## How it works

`images.json` lists 70 photographs, titles and Zeptobars source URLs. Inline JavaScript builds Gallery/Index layouts and opens a full-image dialog with previous/next controls. The refined version adds cached six-color pixel extraction and hex-code copying.

## Try it

Switch Gallery/Index, open a photograph and use arrows or Escape. In the refined version, activate a swatch to copy its hex value.

## Code and assets

- [index.html](../../day-25-art-of-engineering/index.html)
- [images.json](../../day-25-art-of-engineering/images.json)
- [images/](../../day-25-art-of-engineering/images)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-25-art-of-engineering/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

These are attributed die photographs, not Isabel’s proprietary circuit designs. The original photographs and source URLs are preserved. Palette colors summarize image appearance, not semiconductor material composition.

Photography and per-image source attribution: https://zeptobars.com/en/ . Original URLs are retained in images.json.

## Final refinement

[Refined selection and change notes](https://isabelzulawski.github.io/30-days-of-isabel/refined/project.html?project=selection-05) · [Refined experience](https://isabelzulawski.github.io/30-days-of-isabel/refined/silicon-as-art/). The original experiment is retained; the portfolio itself is the refined experience for Day 1.
