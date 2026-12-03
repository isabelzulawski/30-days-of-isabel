# Day 02 — isabel.fm

**Status:** Working browser audio demo and Spotify remote / refined selection 2

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-02-player/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-02-player) · [All 30 days](../README.md)

## What it is

A pink-and-chrome music player inspired by early desktop players. The original combines synthesized demo loops with an optional remote for an already active Spotify app.

## How it works

`app.js` handles UI state, demo audio, and Spotify authorization/playback requests; `style.css` supplies the pink chrome styling. Spotify authentication uses Authorization Code with PKCE and a public Client ID, without a client secret. The original animated bars are decorative, not an analysis of Spotify audio.

## Try it

Press Play for the account-free demo. For Spotify, open Spotify on a device, connect using the registered developer app, then use the supported transport and volume controls.

## Code and assets

- [index.html](../../day-02-player/index.html)
- [app.js](../../day-02-player/app.js)
- [style.css](../../day-02-player/style.css)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-02-player/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

Live Spotify requires a registered exact callback URL, app-user access, a suitable account/device, and network access. Browser session storage holds sign-in state. Successful live-account playback is not guaranteed by the mocked API tests; the recent connection fix still needs a fresh real sign-in.

## Final refinement

[Refined selection and change notes](https://isabelzulawski.github.io/30-days-of-isabel/refined/project.html?project=selection-02) · [Refined experience](https://isabelzulawski.github.io/30-days-of-isabel/refined/isabel-fm/). The original experiment is retained; the portfolio itself is the refined experience for Day 1.
