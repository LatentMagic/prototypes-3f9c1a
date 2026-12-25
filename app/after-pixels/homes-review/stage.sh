#!/usr/bin/env bash
# Gathers the review page and every concept into one folder, with the page at index.html, ready to put online.
# bash homes-review/stage.sh <empty folder>
set -euo pipefail
out=$1; here=$(cd "$(dirname "$0")/.." && pwd); mkdir -p "$out"
[ -z "$(ls -A "$out")" ] || { echo "$out isn't empty" >&2; exit 1; }
cd "$here"
cp homes.html "$out/index.html"
find homes-review homes-4 homes-5 -type f \( -path '*/src-*' -o -name '*.md' -o -name '*.sh' -o -name '*.cjs' -o -name 'see.js' -o -path 'homes-4/index.html' -o -path 'homes-4/alternates.html' -o -path 'homes-4/shots/*-d.jpg' -o -path 'homes-4/parts/index.html' \) -prune -o -type f -print0 | tar --null -T - -cf - | tar -xf - -C "$out"
echo "$(find "$out" -type f | wc -l) files, $(du -sh "$out" | cut -f1)"
