#!/usr/bin/env bash
# Full pipeline for one project:
#   voice -> word timings -> timeline -> render (Reels + YouTube + thumbnails) -> verify
#   npm run make -- <slug> [--provider edge|espeak|file] [--timing auto|edge|whisper|align]
set -euo pipefail
cd "$(dirname "$0")/.."
SLUG="${1:?usage: npm run make -- <slug> [--provider edge|espeak|file] [--timing auto|whisper|align]}"; shift
PROVIDER=""; TIMING="auto"
while [[ $# -gt 0 ]]; do
  case "$1" in
    --provider) PROVIDER="$2"; shift 2;;
    --timing) TIMING="$2"; shift 2;;
    *) shift;;
  esac
done
[[ -n "$PROVIDER" ]] || PROVIDER=$(node -e "console.log(require('./projects/$SLUG/project.json').voice?.provider||'edge')")

echo "== 1/4 voice ($PROVIDER)"
python3 scripts/tts.py "$SLUG" --provider "$PROVIDER"

echo "== 2/4 word timings ($TIMING)"
if [[ "$PROVIDER" == "edge" && "$TIMING" == "auto" ]]; then
  echo "edge voice already has exact word boundaries"
elif [[ "$TIMING" == "whisper" ]]; then
  node scripts/transcribe.mjs "$SLUG"
elif [[ "$TIMING" == "align" ]]; then
  python3 scripts/align.py "$SLUG" --force
else # auto: try whisper, fall back to offline align
  node scripts/transcribe.mjs "$SLUG" || { echo "whisper unavailable -> offline align"; python3 scripts/align.py "$SLUG" --force; }
fi

echo "== 3/4 render"
bash scripts/render.sh "$SLUG"

echo "== 4/4 verify"
bash scripts/verify.sh "$SLUG"
