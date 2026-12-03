# Day 19 — why would you take an art class?

**Status:** Working scrolling visual essay / refined selection 3

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-19-art-class/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-19-art-class) · [All 30 days](../README.md)

## What it is

A personal essay about childhood curiosity, engineering, music and making art.

## How it works

HTML contains the essay and captions; CSS controls sticky photographs, text pacing and the blush/cream/green sections. `story.js` handles text reveals, Caleb-photo timing and progressive project-image fades.

## Try it

Scroll through the essay. Photographs stay in view while the short text passages move alongside them. The refined version improves the opening, compositions and ending without rewriting the essay.

## Code and assets

- [index.html](../../day-19-art-class/index.html)
- [style.css](../../day-19-art-class/style.css)
- [story.js](../../day-19-art-class/story.js)
- [assets/](../../day-19-art-class/assets)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-19-art-class/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

Personal photographs, the fifth-grade book and project documentation are local assets. Reduced-motion behavior is supported. The original text and version remain separate from the refined presentation.

## Final refinement

[Refined selection and change notes](https://isabelzulawski.github.io/30-days-of-isabel/refined/project.html?project=selection-03) · [Refined experience](https://isabelzulawski.github.io/30-days-of-isabel/refined/art-class/). The original experiment is retained; the portfolio itself is the refined experience for Day 1.
