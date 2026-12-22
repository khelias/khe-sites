#!/usr/bin/env bash
# Runs film.py in Blender; its arguments are described there.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
"${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}" -b --factory-startup --python-exit-code 1 \
  --python "$here/film.py" -- "$@" 2>&1 | grep --line-buffered -E "FRAME|GPU|Error|line [0-9]"
