#!/usr/bin/env bash
# Exports khe-house3d's made-up demo house in summer, without its surroundings, to film/out/house.
# khe-house3d's still exporter only knows winter, so a scratch copy of it gets that one line changed.
# Needs that repo's `npm ci` and `npm run build`, its Node, and Chrome with a GPU.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
repos=${KHE_REPOS:-$(cd "$(git -C "$here" rev-parse --path-format=absolute --git-common-dir)/../.." && pwd)}
engine=$repos/khe-house3d
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$tmp/view" "$here/out"
rsync -a --exclude node_modules --exclude .git --exclude test-results --exclude playwright-report "$engine/" "$tmp/engine/"
ln -s "$engine/node_modules" "$tmp/engine/node_modules"
cd "$tmp/engine"
page=scripts/house3d-stills-page.js
sed -i.bak "s/season: 'winter', off: \['future'\]/season: 'summer', off: ['future','surroundings']/" "$page"
grep -q "season: 'summer'" "$page" || { echo "house.sh: the season line in $page has changed" >&2; exit 1; }
node dist/cli.js model --card tests/house3d/fixture-demo.md >"$tmp/view/model.json"
node dist/cli.js assets "$tmp/view/assets" >/dev/null
npx --no-install vite build -c scripts/house3d-stills.vite.mjs --outDir "$tmp/view"
node scripts/house3d-stills-export.mjs "$tmp/view" "$here/out/house" --size 1200x800
