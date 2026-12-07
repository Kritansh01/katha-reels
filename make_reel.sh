#!/usr/bin/env bash
# usage: ./make_reel.sh stories/05-hanuman-surya.js out.mp4   (set NO_VOICE=1 for music only)
set -euo pipefail
STORY=$(realpath "$1"); OUT=$(realpath -m "$2"); ROOT=$(cd "$(dirname "$0")" && pwd)
export HANDLE=${HANDLE:-@katha.sanskar} NODE_PATH=${NODE_PATH:-$(npm root -g)}
WORK=$(mktemp -d)
if [ -z "${NO_VOICE:-}" ]; then
  node "$ROOT/engine/render.js" "$STORY" script > "$WORK/lines.json"
  python3 "$ROOT/engine/voice.py" "$WORK/lines.json" "$WORK/voice"
  export VOICE_DIR="$WORK/voice"
fi
node "$ROOT/engine/render.js" "$STORY" video "$OUT"
rm -rf "$WORK"
echo "done: $OUT"
