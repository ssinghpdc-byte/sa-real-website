#!/bin/sh
# Renders index.html to ../../public/assets/ebook-cover.png with a transparent
# background, using Playwright's headless Chromium shell. Needs network for
# the Google Fonts (Oswald, Inter); `display=block` plus the virtual-time
# budget keep the title from rendering in a fallback font.
set -e
cd "$(dirname "$0")"
SHELL_BIN="${CHROME_HEADLESS:-$(ls -d "$HOME"/Library/Caches/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-*/chrome-headless-shell | tail -1)}"
"$SHELL_BIN" --headless --disable-gpu --hide-scrollbars \
  --default-background-color=00000000 --virtual-time-budget=4000 \
  --window-size=1000,1250 --screenshot=out.png "file://$PWD/index.html"
python3 -I -c "
from PIL import Image
im = Image.open('out.png'); im = im.crop(im.getbbox()); im.save('../../public/assets/ebook-cover.png', optimize=True); print(im.size)
"
rm out.png
