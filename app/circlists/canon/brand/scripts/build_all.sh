#!/bin/sh
# Rebuild everything from a clean assets/. Set PY to a Python with the dependencies the brand spec lists.
# check_pack.py is run separately (it reads the prototype's tokens.css).
# "Clean" means every generated file is removed; the hand-written .md files in assets/ stay, and so do the
# hand-authored animated SVGs in assets/motion/ (build_motion.py checks them; it does not write them).
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
PY="${PY:-python3}"   # a Python with the dependencies the brand spec lists; the monorepo has no venv for them
cd "$HERE"
find "$HERE/../assets" -type f ! -name '*.md' ! -path '*/assets/motion/*' -delete
"$PY" build_mark.py
"$PY" wordmark-outline.py
"$PY" build_lockup.py
"$PY" build_rasters.py
"$PY" build_motion.py
"$PY" build_board.py
