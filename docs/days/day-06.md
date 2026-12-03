# Day 06 — digital bedroom

**Status:** Working browser care game

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-06-digital-bedroom/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-06-digital-bedroom) · [All 30 days](../README.md)

## What it is

A personalized Tamagotchi-style bedroom with small care, play, study, and rest activities.

## How it works

The page combines a supplied room image, Canvas-drawn character/effects, modal activities, timers, and a saved game state. JavaScript updates status and rewards after activities.

## Try it

Choose Feed, Care, Play, Study, Rest, or My Room and follow the activity dialog. The clock/date and character status remain part of the scene.

## Code and assets

- [index.html](../../day-06-digital-bedroom/index.html)
- [assets/room.png](../../day-06-digital-bedroom/assets/room.png)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-06-digital-bedroom/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

Progress is local to the browser, not a shared online account. Google Fonts is referenced for the pixel typography. This is a playful care routine rather than a health or productivity assessment.
