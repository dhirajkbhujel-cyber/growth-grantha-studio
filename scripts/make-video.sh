#!/usr/bin/env bash
# Full pipeline for one project, from YOUR recorded voice-over:
#   import voice -> word timings -> timeline -> render (Reels + YouTube + thumbnails) -> verify
#   npm run make -- <slug> [--file path/to/voiceover.m4a] [--timing auto|whisper|align]
set -euo pipefail
cd "$(dirname "$0")/.."
SLUG="${1:?usage: npm run make -- <slug> [--file voiceover.m4a] [--timing auto|whisper|align]}"; shift
FILE=""; TIMING="auto"
while [[ $# -gt 0 ]]; do
  case "$1" in
    --file) FILE="$2"; shift 2;;
    --timing) TIMING="$2"; shift 2;;
    *) shift;;
  esac
done

echo "== 1/4 import voice-over"
if [[ -n "$FILE" ]]; then python3 scripts/import_voice.py "$SLUG" --file "$FILE"; else python3 scripts/import_voice.py "$SLUG"; fi
# loud, clear, natural voice (EQ, de-ess, gentle compression, -16 LUFS); timings unchanged
python3 scripts/enhance_voice.py "$SLUG" --strength "${VOICE_STRENGTH:-normal}"

echo "== 2/4 word timings ($TIMING)"
case "$TIMING" in
  whisper) node scripts/transcribe.mjs "$SLUG" ;;
  align) python3 scripts/align.py "$SLUG" ;;
  *) node scripts/transcribe.mjs "$SLUG" || { echo "whisper unavailable -> offline align"; python3 scripts/align.py "$SLUG"; } ;;
esac

echo "== 3/4 render"
bash scripts/render.sh "$SLUG"

echo "== 4/4 verify"
bash scripts/verify.sh "$SLUG"
