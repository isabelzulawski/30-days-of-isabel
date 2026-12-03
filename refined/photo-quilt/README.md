# a day in pieces — refined Day 16

A moving quilt of 58 personal photographs, made easier to explore one piece at a time.

## What changed

Selection: Hovering protects a tile from exchanges and freezes an in-progress fade. A fine cream outline marks the selected piece. Mouse and touch presses capture the visible photo identity immediately, before release; dragging or cancelling a press does not open a photo.

Viewing: A full-photograph viewer pauses the quilt, supports previous/next buttons and arrow keys, and returns to the same arrangement when closed. Full-size image loading is guarded against rapid-navigation races.

Playback: Minimal pause/play and 0.25×–2× speed controls adjust the quilt’s motion and exchanges. Reduced-motion preferences start the quilt paused. Keyboard users can select tiles with arrows and open them with Enter.

Preservation: The refined version reuses the complete original manifest and all 58 local thumbnail/full-size pairs. The original Day 16 remains unchanged.

## Source and running

[Original project documentation](../../docs/days/day-16.md) · [All final refinements](../../SUBMISSION.md).

Serve the repository root with `python3 -m http.server 8000`, then open `/refined/photo-quilt/`. No build is needed. The original project and images are reused by relative paths in the same repository; do not serve this folder alone.

`viewer.mjs` contains Canvas rendering, photo viewing and controls; `model.mjs` handles selection protection and the animation clock. `model.test.mjs` and `viewer.test.mjs` test hover/touch/press cancellation, navigation and pause behavior. Run `node --test refined/photo-quilt/*.test.mjs` from the root. The local manifest still contains all 58 thumbnail/full-size pairs.
