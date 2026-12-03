# Sound Lab

Working Web Audio interface used by [Day 17](../docs/days/day-17.md). The complete published application is in `index.html`: oscillator/gain audio, waveform and tone controls, continuous sweeps, stepped scans, pause/resume/stop and digital output limit.

Serve the repository root with `python3 -m http.server 8000` and open `/sound-lab/`. Audio begins after interaction. The page needs no backend; the physical experiment additionally needs Isabel’s speaker/amplifier/audio connection. The output limit is digital gain, not a sound-pressure measurement.
