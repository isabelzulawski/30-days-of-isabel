# Day 12 — sick day

**Status:** Working Canvas adventure game

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-12-sick-day/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-12-sick-day) · [All 30 days](../README.md)

## What it is

A small pixel-art adventure inspired by being sick: complete a sequence of errands and home-care tasks before going to bed.

## How it works

`game.js` draws the scenes, sprites, text, inventory and interactive regions on a 512 × 336 Canvas. A page-session state machine tracks quests, dialogue and inventory; optional sound is synthesized.

## Try it

Click the dialogue box to continue. Visit the clinic/pharmacy, gather soup and tea, complete the home tasks, then handle the fictional doctor-note email and go to bed. Keyboard actions are also available.

## Code and assets

- [index.html](../../day-12-sick-day/index.html)
- [game.js](../../day-12-sick-day/game.js)
- [README.md](../../day-12-sick-day/README.md)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-12-sick-day/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The email is fictional and is not sent to anyone. Progress lasts for the current page session. Reduced-motion preferences reduce movement. No remote game service is used.
