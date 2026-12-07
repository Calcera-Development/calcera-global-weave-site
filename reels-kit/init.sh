#!/usr/bin/env bash
# Start a new Calcera reel project: bash init.sh <dir>
# Pulls the kit and brand files from the public social branch, so it works in any fresh session.
set -euo pipefail
DIR="${1:?usage: init.sh <dir>}"
RAW="https://raw.githubusercontent.com/Calcera-Development/calcera-global-weave-site/social"
mkdir -p "$DIR/assets/fonts" "$DIR/out"
cd "$DIR"
for f in engine.js reel.py template.html; do curl -fsSL "$RAW/reels-kit/$f" -o "$f"; done
[ -f index.html ] || cp template.html index.html
curl -fsSL "$RAW/brand/logo-white.svg" -o assets/logo-white.svg
curl -fsSL "$RAW/brand/logo-blue.svg" -o assets/logo-blue.svg
curl -fsSL "$RAW/brand/fonts/bricolage.woff2" -o assets/fonts/bricolage.woff2
curl -fsSL "$RAW/brand/fonts/figtree.woff2" -o assets/fonts/figtree.woff2
python3 -c "import playwright" 2>/dev/null || pip install -q --break-system-packages playwright
echo "Ready: $DIR (edit index.html, then: python3 reel.py check index.html)"
