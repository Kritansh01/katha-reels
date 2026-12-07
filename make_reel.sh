#!/usr/bin/env bash
# usage: ./make_reel.sh stories/NN-name.js out.mp4
#   default: one-take narration (natural flow, pauses from the story)
#   PER_LINE=1: older per-line voice clips;  NO_VOICE=1: music only
set -euo pipefail
STORY=$(realpath "$1"); OUT=$(realpath -m "$2"); ROOT=$(cd "$(dirname "$0")" && pwd)
export HANDLE=${HANDLE:-@katha.sanskar} NODE_PATH=${NODE_PATH:-$(npm root -g)}
WORK=$(mktemp -d)
if [ -z "${NO_VOICE:-}" ]; then
  if [ -n "${PER_LINE:-}" ]; then
    node "$ROOT/engine/render.js" "$STORY" script > "$WORK/lines.json"
    python3 "$ROOT/engine/voice.py" "$WORK/lines.json" "$WORK/voice"
  else
    node "$ROOT/engine/render.js" "$STORY" items > "$WORK/items.json"
    python3 "$ROOT/engine/voice_take.py" "$WORK/items.json" "$WORK/voice"
  fi
  export VOICE_DIR="$WORK/voice"
fi
node "$ROOT/engine/render.js" "$STORY" video "$OUT"
rm -rf "$WORK"
echo "done: $OUT"
