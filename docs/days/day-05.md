# Day 05 — to do wheel

**Status:** Working browser task picker

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-05-to-do-wheel/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-05-to-do-wheel) · [All 30 days](../README.md)

## What it is

A wheel that chooses what to do next from a user-entered to-do list.

## How it works

The page keeps a task list, draws labeled colored sectors on Canvas, animates a spin, and reports the selected task. Task changes are saved with localStorage.

## Try it

Add tasks, remove any you no longer want, then choose Spin. Clear all resets the list.

## Code and assets

- [index.html](../../day-05-to-do-wheel/index.html)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-05-to-do-wheel/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The wheel is a playful task-selection aid, not a scheduler or a measure of task priority. The saved task list belongs to the current browser. The page references Google Fonts for its type styling.
