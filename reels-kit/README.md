# Calcera reels kit

Claude's own reel renderer for @calcera.global. A reel is one HTML page whose every frame is a pure function of time: `window.render(t)` sets all styles, `window.REEL = {duration, fps}`. `reel.py` films it frame by frame with headless Chrome and encodes H.264 with FFmpeg. A 16 s reel renders in about 30 s.

- `init.sh <dir>`: new project (kit + brand fonts and logos from this branch)
- `engine.js`: eases, springs, word reveals, rolls, counters, beat grid, scene switching, safe-zone overlay, text audit
- `reel.py`: render, check (safe zone, frame-0 hook, text size), sheet, stills, cover, beats, mix
- `template.html`: starter (hook scene + end card)
- `examples/nine-pm/index.html`: full 16 s reel (6 scenes, whip, colour flood, counter, bar chart, iris, 3 hook versions)

Requires Python 3 with Playwright, Pillow, FFmpeg and Chrome. `beats` needs librosa.
