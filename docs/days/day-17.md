# Day 17 — building my own sound lab

**Status:** Hardware documentation plus working browser sound controls

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-17-sound-lab/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-17-sound-lab) · [All 30 days](../README.md)

## What it is

A soldered speaker/PAM8403 amplifier/audio-jack setup and a browser sound tool for physical vibration experiments.

## How it works

The day page presents hardware and interface photographs and links to `sound-lab/index.html`. That self-contained app uses Web Audio oscillators/gain control for tones, continuous sweeps and stepped scans with adjustable start/end/increment/hold values.

## Try it

Open Sound Lab, select a waveform and frequency/amplitude, then start a tone or scan. Pause, resume, stop and mute are provided. Physical experiments route laptop audio to the built speaker.

## Code and assets

- [index.html](../../day-17-sound-lab/index.html)
- [hardware.jpg](../../day-17-sound-lab/hardware.jpg)
- [interface.jpg](../../day-17-sound-lab/interface.jpg)
- [../sound-lab/index.html](../../sound-lab/index.html)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-17-sound-lab/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The browser app can run without the hardware, but material-response experiments need the actual speaker, amplifier, external power and audio connection. The output limit is a digital gain cap, not a measurement of physical sound pressure.
