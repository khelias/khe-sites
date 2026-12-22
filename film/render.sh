#!/usr/bin/env bash
# Runs film.py in Blender, or rooms.py for room:NAME; their arguments are described there.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
script=film.py
[[ ${1:-} == room:* ]] && script=rooms.py
"${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}" -b --factory-startup --python-exit-code 1 \
  --python "$here/$script" -- "$@" 2>&1 | grep --line-buffered -E "FRAME|GPU|Error|line [0-9]"
