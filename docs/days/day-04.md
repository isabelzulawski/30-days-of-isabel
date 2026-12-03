# Day 04 — pomodoro timer

**Status:** Working browser timer

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-04-pomodoro/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-04-pomodoro) · [All 30 days](../README.md)

## What it is

A cozy focus timer with separate illustrations for focus, short rest, and long rest.

## How it works

`timer-core.mjs` contains timer transitions and deadlines. `app.js` connects the model to controls, artwork and browser storage. Defaults are 25/5/15 minutes, with a long rest after four completed focus rounds; skipped sessions do not count as completed focus rounds.

## Try it

Start/pause the clock, reset or skip a session, and open settings to change durations or automatic transitions.

## Code and assets

- [index.html](../../day-04-pomodoro/index.html)
- [timer-core.mjs](../../day-04-pomodoro/timer-core.mjs)
- [app.js](../../day-04-pomodoro/app.js)
- [style.css](../../day-04-pomodoro/style.css)
- [images/](../../day-04-pomodoro/images)
- [test-timer.mjs](../../day-04-pomodoro/test-timer.mjs)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-04-pomodoro/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

Settings and timing state are saved only in the current browser. A saved deadline lets the display catch up after background throttling; audio chimes still depend on browser audio permissions. Supplied reference illustrations are not relicensed by this repository.

## Project-specific checks

```sh
node day-04-pomodoro/test-timer.mjs
```
