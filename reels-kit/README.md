# Calcera reels kit

Claude's own reel renderer for @calcera.global. A reel is one HTML page whose every frame is a pure function of time: `window.render(t)` sets all styles, `window.REEL = {duration, fps}`. `reel.py` films it frame by frame with headless Chrome and encodes H.264 with FFmpeg. A 16 s reel renders in about 30 s.

- `init.sh <dir>`: new project (kit + brand fonts and logos from this branch)
- `engine.js`: eases, springs, word reveals, rolls, counters, beat grid, scene switching, safe-zone overlay, text audit
- `reel.py`: render, check (safe zone, frame-0 hook, text size), sheet, stills, cover, beats, mix
- `template.html`: starter (hook scene + end card)
- `cover916.py <cover.html> <out.jpg>`: the reel cover. Takes a 1080x1350 feed-template post and makes the 9:16 cover whose 3:4 profile-grid crop lines up exactly with the posts (1440x2560, q100, 4:4:4)
- `examples/nine-pm/index.html`: full 16 s reel (6 scenes, whip, colour flood, counter, bar chart, iris, 3 hook versions)
- `examples/pause-industry/index.html`: 15 s pause game on a 126 BPM grid (countdown, 16 one-beat cards, comment box, iris); `cover.html` is its grid cover in the feed template

Requires Python 3 with Playwright, Pillow, FFmpeg and Chrome. `beats` needs librosa.
