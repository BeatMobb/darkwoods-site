#!/usr/bin/env bash
# One-shot commit + push script generated 2026-04-18.
# Run from repo root: `bash commit-and-push.sh`
set -euo pipefail

cd "$(dirname "$0")"

# Clean any stale git lock (safe — we're about to run git anyway)
[ -f .git/index.lock ] && rm -f .git/index.lock

git add -A
git status --short

git commit -m "Hero Too Lost CTA + favicon set + layout/font refresh

- Add DJ Woods 'Tomorrow's Another Day' release:
  - Hero: STREAM NOW CTA linking to https://too.fm/bx34ljj
  - Artists: release strip on DJ Woods card with Stream Now button
- Favicons: full set generated from logo-darkwoods.png
  - favicon.ico (multi-res), 16/32/48/180/192/512 PNGs, SVG, webmanifest
  - wired up in index.html (replaces default Vite icon)
- Typography: import Unbounded + Bebas Neue via Google Fonts;
  apply Unbounded to section headings and brand mark
- Navigation: taller bar (h-20 / h-24), larger logo (h-12 / h-16),
  text-only 'DarkWoods' brand mark on mobile
- Footer: same mobile text fallback + larger logo
- Artists:
  - remove logo PIP overlay from cards
  - per-artist objectPosition (defaults to center; fixes Malysin + Show of Force cropping)
- Media Gallery: replace circular play button with 'IN PRODUCTION' label
- Page order: Hero, Artists, Media, About, Contact (About moved below Media)

Closes #2 (nav logo), #3 (TAD release link), #5 (artist images),
#10 (PIP removal), #11 (fonts)."

git push origin main

echo
echo "Done. View the repo: https://github.com/BeatMobb/darkwoods-site"
