#!/usr/bin/env bash
# Register the vendored diagram fonts so Inkscape and browsers resolve the same faces.
set -euo pipefail
cd "$(dirname "$0")/.."

target="${XDG_DATA_HOME:-$HOME/.local/share}/fonts/constructing-visualizations"
mkdir -p "$target"
cp public/fonts/epigrafica/*.otf public/fonts/inconsolata/*.ttf public/fonts/cmu-serif/*.otf "$target/"
fc-cache -f "$target"

for family in Epigrafica Inconsolata "CMU Serif"; do
  match="$(fc-match -f '%{family}|%{file}' "$family")"
  case "$match" in
    *"$family"*"$target"*) echo "$family -> ${match#*|}" ;;
    *) echo "Fontconfig did not resolve $family to the vendored font: $match" >&2; exit 1 ;;
  esac
done
