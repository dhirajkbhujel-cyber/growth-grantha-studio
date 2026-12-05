#!/usr/bin/env bash
# Render Full HD MP4s (+ thumbnails) for a project.
#   npm run render -- <slug> [reels|youtube|both] [--no-thumbs]
# Output: out/<slug>/GrowthGrantha_<topic>_Reels_9x16_SFX.mp4   (_PREVIEW-noVO before a voice-over is imported)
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
MODE=$(node -e "console.log(require('./public/projects/$SLUG/timeline.json').voiceMode)")
SUFFIX="SFX"; [[ "$MODE" == "none" ]] && SUFFIX="PREVIEW-noVO"   # no voice-over imported yet
OUT="out/$SLUG"; mkdir -p "$OUT"
PROPS="{\"slug\":\"$SLUG\"}"
# Split CPU between the two parallel renders
CORES=$(node -e "console.log(require('os').cpus().length)")
HALF=$(( CORES > 1 ? CORES / 2 : 1 ))
[[ "$WHICH" != "both" ]] && HALF=$CORES   # one render gets every core

# bundle once, then both renders share it (faster, no webpack cache race)
BUNDLE=".cache/bundle"
npx remotion bundle --out-dir="$BUNDLE" --log=error >/dev/null

render_one () { # comp name
  local comp="$1" name="$2"
  local raw="$OUT/.${name}.raw.mp4" final="$OUT/${name}.mp4"
  npx remotion render "$BUNDLE" "$comp" "$raw" --props="$PROPS" --concurrency="$HALF" --log=error
  # loudness normalise to -15 LUFS / -1.5 dBTP, two-pass (measure, then apply), video copied untouched.
  # Audio is trimmed to the exact video length (AAC padding would add ~0.1 s).
  local vdur m; vdur=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$raw")
  m=$(ffmpeg -hide_banner -nostats -i "$raw" -af "loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
  local mi mtp mlra mth moff
  mi=$(echo "$m" | node -e "const j=JSON.parse(require('fs').readFileSync(0));console.log([j.input_i,j.input_tp,j.input_lra,j.input_thresh,j.target_offset].join(' '))")
  read -r mi mtp mlra mth moff <<<"$mi"
  ffmpeg -hide_banner -loglevel error -y -i "$raw" -t "$vdur" -c:v copy \
    -af "loudnorm=I=-15:TP=-1.5:LRA=11:measured_I=$mi:measured_TP=$mtp:measured_LRA=$mlra:measured_thresh=$mth:offset=$moff:linear=true,atrim=0:$vdur" \
    -ar 48000 -c:a aac -b:a 192k -movflags +faststart "$OUT/.${name}.tmp.mp4"
  mv "$OUT/.${name}.tmp.mp4" "$final"; rm -f "$raw"
  echo "done: $final"
}

START=$(date +%s)
pids=()
if [[ "$WHICH" == "reels" || "$WHICH" == "both" ]]; then render_one Reels "GrowthGrantha_${TOPIC}_Reels_9x16_${SUFFIX}" & pids+=($!); fi
if [[ "$WHICH" == "youtube" || "$WHICH" == "both" ]]; then render_one YouTube "GrowthGrantha_${TOPIC}_YouTube_16x9_${SUFFIX}" & pids+=($!); fi
for p in "${pids[@]}"; do wait "$p"; done

if [[ $THUMBS == 1 ]]; then
  N=$(node -e "const t=require('./public/projects/$SLUG/timeline.json');console.log((t.thumbnail&&t.thumbnail.variants||[1]).length)")
  for ((v=0; v<N; v++)); do
    npx remotion still "$BUNDLE" ThumbYouTube "$OUT/thumb_youtube_v$((v+1)).png" --props="{\"slug\":\"$SLUG\",\"variant\":$v}" --log=error
    npx remotion still "$BUNDLE" ThumbTikTok "$OUT/thumb_tiktok_v$((v+1)).png" --props="{\"slug\":\"$SLUG\",\"variant\":$v}" --log=error
  done
fi
echo "Rendered in $(( $(date +%s) - START ))s -> $OUT"
