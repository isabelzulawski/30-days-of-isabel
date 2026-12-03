# Day 23 — Understanding Microelectronics

**Status:** Working educational visualization

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-23-invisible-world/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-23-invisible-world) · [All 30 days](../README.md)

## What it is

An interactive explanation of microscopic chip dimensions and one-bit memory for a nontechnical audience.

## How it works

Inline Canvas/DOM code draws a continuous scale journey, updates labels and a scale bar, and runs a stepwise zoom tour. A simplified switch and D flip-flop demonstration connect input, clock pulse, remembered output and a timing waveform.

## Try it

Drag the zoom control or play the tour. Compare the hair/cell/bacterium/chip-scale illustrations, then try the switch, data input and clock pulse in the memory demonstration.

## Code and assets

- [index.html](../../day-23-invisible-world/index.html)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-23-invisible-world/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The 60 nm and 28 nm markers are illustrative dimensions, not whole-transistor sizes. The page distinguishes a technology-node name from a literal measurement. It uses generic educational drawings, not NDA-protected design images; NIST and TSMC references are linked in the page.
