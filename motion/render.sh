#!/usr/bin/env bash
# Renders the home-page hero film with HyperFrames and encodes the web versions.
# Local tool, not part of the site build. Usage: motion/render.sh (needs Node 22+ and ffmpeg)
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
out=../public/media
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
mkdir -p "$out"
npx --yes hyperframes@0.10.68 render hero-film -o "$work/master.mp4" -q high --quiet
ffmpeg -v error -y -i "$work/master.mp4" -an -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart "$out/hero-film.mp4"
ffmpeg -v error -y -i "$work/master.mp4" -an -vf scale=720:-2 -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart "$out/hero-film-small.mp4"
# The still the page shows first: the film's own first frame, so the film takes over unseen.
ffmpeg -v error -y -i "$work/master.mp4" -frames:v 1 -q:v 2 ../src/assets/photos/hero-film-still.jpg
ls -la "$out"
