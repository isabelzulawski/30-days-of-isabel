# Day 09 — imagined portraits

**Status:** Static AI-image artwork and documentation

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-09-imagined-portraits/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-09-imagined-portraits) · [All 30 days](../README.md)

## What it is

Two imagined portraits generated from descriptions of personalities and interests rather than reference photographs or physical appearance.

## How it works

The HTML presents the finished portraits and contextual writing. The image files are stored in the portfolio’s `entries/` directory. The generator itself is not part of the site and no AI API runs when someone visits.

## Try it

Open the page and compare the two portraits with their accompanying descriptions.

## Code and assets

- [index.html](../../day-09-imagined-portraits/index.html)
- [../entries/day-09-friend.png](../../entries/day-09-friend.png)
- [../entries/day-09-isabel.png](../../entries/day-09-isabel.png)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-09-imagined-portraits/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The faces and other physical details are invented, not accurate likenesses or deductions about appearance. This archive contains the presentation code and resulting images, not an image-generation model or a reproducible generation pipeline.
