#!/usr/bin/env bash
# Builds src/landing/2026/globe.js from a khe-kuul checkout with its dependencies installed:
#   film/2026/build.sh ../khe-kuul
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
kuul=$(cd "$1" && pwd)
base=3bb9df8
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
git -C "$kuul" archive "$base" web/src/globe | tar -x -C "$work"
patch -s -p1 -d "$work" < "$here/globe.patch"
cp -r "$here/globe.ts" "$here/rooms" "$work/"
cd "$work"
NODE_PATH="$kuul/node_modules" "$kuul/node_modules/.bin/esbuild" globe.ts --bundle --format=iife --global-name=Globe \
  --minify --target=es2022 --loader:.webp=dataurl --outfile="$here/../../src/landing/2026/globe.js" --log-level=warning
