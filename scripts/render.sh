#!/usr/bin/env bash
# Render Full HD MP4s (+ thumbnails) for a project.
#   npm run render -- <slug> [reels|youtube|both] [--no-thumbs]
# Output: out/<slug>/GrowthGrantha_<topic>_Reels_9x16_SFX.mp4
#         out/<slug>/GrowthGrantha_<topic>_YouTube_16x9_SFX.mp4
#         out/<slug>/thumb_youtube_v<N>.png, thumb_tiktok_v<N>.png
set -euo pipefail
cd "$(dirname "$0")/.."
SLUG="${1:?usage: npm run render -- <slug> [reels|youtube|both] [--no-thumbs]}"
WHICH="${2:-both}"
THUMBS=1; for a in "$@"; do [[ "$a" == "--no-thumbs" ]] && THUMBS=0; done
[[ "$WHICH" == --* ]] && WHICH=both

node scripts/build-project.mjs "$SLUG"
TOPIC=$(node -e "console.log(require('./public/projects/$SLUG/timeline.json').topic.replace(/[^\w-]+/g,'-'))")
OUT="out/$SLUG"; mkdir -p "$OUT"
PROPS="{\"slug\":\"$SLUG\"}"
# Split CPU between the two parallel renders
CORES=$(node -e "console.log(require('os').cpus().length)")
HALF=$(( CORES > 1 ? CORES / 2 : 1 ))

render_one () { # comp name
  local comp="$1" name="$2"
  local raw="$OUT/.${name}.raw.mp4" final="$OUT/${name}.mp4"
  npx remotion render "$comp" "$raw" --props="$PROPS" --concurrency="$HALF" --log=error
  # loudness normalise (I=-15 LUFS, like the skill) - video stream copied untouched
  # audio trimmed to the exact video length (AAC padding would add ~0.1 s)
  local vdur; vdur=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$raw")
  ffmpeg -hide_banner -loglevel error -y -i "$raw" -t "$vdur" -c:v copy \
    -af "loudnorm=I=-15:TP=-1.5:LRA=11,atrim=0:$vdur" -ar 48000 -c:a aac -b:a 192k -movflags +faststart "$OUT/.${name}.tmp.mp4"
  mv "$OUT/.${name}.tmp.mp4" "$final"; rm -f "$raw"
  echo "done: $final"
}

START=$(date +%s)
pids=()
if [[ "$WHICH" == "reels" || "$WHICH" == "both" ]]; then render_one Reels "GrowthGrantha_${TOPIC}_Reels_9x16_SFX" & pids+=($!); fi
if [[ "$WHICH" == "youtube" || "$WHICH" == "both" ]]; then render_one YouTube "GrowthGrantha_${TOPIC}_YouTube_16x9_SFX" & pids+=($!); fi
for p in "${pids[@]}"; do wait "$p"; done

if [[ $THUMBS == 1 ]]; then
  N=$(node -e "const t=require('./public/projects/$SLUG/timeline.json');console.log((t.thumbnail&&t.thumbnail.variants||[1]).length)")
  for ((v=0; v<N; v++)); do
    npx remotion still ThumbYouTube "$OUT/thumb_youtube_v$((v+1)).png" --props="{\"slug\":\"$SLUG\",\"variant\":$v}" --log=error
    npx remotion still ThumbTikTok "$OUT/thumb_tiktok_v$((v+1)).png" --props="{\"slug\":\"$SLUG\",\"variant\":$v}" --log=error
  done
fi
echo "Rendered in $(( $(date +%s) - START ))s -> $OUT"
