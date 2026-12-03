# Day 01 — digital portfolio

**Status:** Working portfolio / refined selection 1

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel) · [All 30 days](../README.md)

## What it is

A personal website collecting thirty daily experiments. The floating paper field, calendar, drawings, and font made from Isabel’s handwriting form the project itself.

## How it works

`assets/portfolio.js` renders the committed day records into a draggable, zoomable field and a calendar. Read-only dialogs show each day’s process, inspiration, preview, and project link. Shared navigation uses the ordered day map; Refined Works uses a separate JSON collection and reusable detail template.

## Try it

Drag the field, zoom with the controls, choose Calendar, or open a day. Follow previous/next links to browse in order. Refined Works opens the five final selections.

## Code and assets

- [index.html](../../index.html)
- [entries.js](../../entries.js)
- [entries/entries.json](../../entries/entries.json)
- [assets/portfolio.js](../../assets/portfolio.js)
- [assets/portfolio.css](../../assets/portfolio.css)
- [assets/projects.js](../../assets/projects.js)
- [assets/project-navigation.js](../../assets/project-navigation.js)
- [fonts/](../../fonts)
- [refined/projects.json](../../refined/projects.json)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The portfolio content is committed to files, not a browser database. Individual experiments may separately store preferences or drawings. Original hand-drawn assets and personal media are retained.

## Final refinement

[Refined selection and change notes](https://isabelzulawski.github.io/30-days-of-isabel/refined/project.html?project=selection-01) · [Refined experience](https://isabelzulawski.github.io/30-days-of-isabel/). The original experiment is retained; the portfolio itself is the refined experience for Day 1.
