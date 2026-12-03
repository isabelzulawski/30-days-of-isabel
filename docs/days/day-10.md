# Day 10 — neural networks

**Status:** Working educational visualization

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-10-neural-network/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-10-neural-network) · [All 30 days](../README.md)

## What it is

A staged introduction to a small neural network with two inputs, three hidden units and one output.

## How it works

The page draws nodes and signed connections, computes a forward pass and updates the stage explanations. The numerical example and its formulas can be checked with the included math-check script.

## Try it

Advance through the walkthrough with the stage controls or arrow keys and follow the highlighted calculation.

## Code and assets

- [index.html](../../day-10-neural-network/index.html)
- [SOURCES.md](../../day-10-neural-network/SOURCES.md)
- [check-math.cjs](../../day-10-neural-network/check-math.cjs)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-10-neural-network/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

This is a small authored teaching example, not a trained general-purpose model or a prediction service. The source references are preserved in SOURCES.md; optional Google Fonts affect presentation only.

## Project-specific checks

```sh
node day-10-neural-network/check-math.cjs
```
