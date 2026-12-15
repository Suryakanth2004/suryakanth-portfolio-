#!/bin/bash
# Run from the repo root to regenerate the illustrations and turntables.
set -eo pipefail
cd "$(dirname "$0")/../dist"
mkdir -p images/awards
OUTPUT="$PWD/images/awards" PX=720 SAMPLES=56 blender -b --factory-startup -t 8 --python-exit-code 1 --python ../models/trophies.py
export SPINS="$(mktemp -d)"
blender -b --factory-startup -t 8 --python-exit-code 1 --python ../models/turntables.py
for model in infinity presentation smart challenge idea graduate iste; do
  montage "$SPINS"/"$model"-*.png -background none -tile 8x4 -geometry +0+0 -quality 79 "images/awards/$model-turn.webp"
done
rm -r "$SPINS"
