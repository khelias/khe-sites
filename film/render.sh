#!/usr/bin/env bash
# Runs film.py in Blender, rooms.py for room:NAME, server.py for server:NAME, pairs.py for pair:NAME, shelf.py for shelf:NAME or more.py for more:NAME; their arguments are described there.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
script=film.py
[[ ${1:-} == room:* ]] && script=rooms.py
[[ ${1:-} == server:* ]] && script=server.py
[[ ${1:-} == pair:* ]] && script=pairs.py
[[ ${1:-} == shelf:* ]] && script=shelf.py
[[ ${1:-} == more:* ]] && script=more.py
"${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}" -b --factory-startup --python-exit-code 1 \
  --python "$here/$script" -- "$@" 2>&1 | grep --line-buffered -E "FRAME|GPU|Error|line [0-9]"
