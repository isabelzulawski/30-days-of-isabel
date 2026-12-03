# Day 26 — mini msg

**Status:** Working 3D print-model viewer and proposal

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-27-msg/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-27-msg) · [All 30 days](../README.md)

## What it is

A simplified interior seating-bowl model of Madison Square Garden, prepared as a step toward a translucent, LED-lit physical ticket-price display.

## How it works

`model.stl` contains the print geometry, `viewer.js` provides the WebGL model viewer, and the page includes model/print images and an explanation of the physical idea.

## Try it

Drag the model to rotate, zoom with the mouse wheel or buttons, and reset the view. Read the planned connection between physical seating and ticket-price colors.

## Code and assets

- [index.html](../../day-27-msg/index.html)
- [viewer.js](../../day-27-msg/viewer.js)
- [model.stl](../../day-27-msg/model.stl)
- [interior.png](../../day-27-msg/interior.png)
- [print.png](../../day-27-msg/print.png)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-27-msg/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The day is 26 despite its `day-27-msg/` folder name. The model was simplified with AI assistance from a SketchUp model; the original SketchUp source is not included. The translucent print/LED data installation is a stated next step, not a completed feature of this page. The distinct Day 29 is the digital ticket landscape.
