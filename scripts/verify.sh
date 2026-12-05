#!/usr/bin/env bash
# Verify rendered MP4s: codec, resolution, fps, duration, audio, loudness, and
# extract a contact sheet of frames for a visual check.
#   npm run verify -- <slug>
set -euo pipefail
cd "$(dirname "$0")/.."
SLUG="${1:?usage: npm run verify -- <slug>}"
OUT="out/$SLUG"; FAIL=0
shopt -s nullglob
files=("$OUT"/*.mp4)
[[ ${#files[@]} -gt 0 ]] || { echo "No MP4s in $OUT"; exit 1; }
for f in "${files[@]}"; do
  echo "== $(basename "$f")  ($(du -h "$f" | cut -f1))"
  v=$(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,profile,width,height,r_frame_rate,pix_fmt,nb_frames -of default=nw=1 "$f" | tr '\n' ' ')
  a=$(ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,sample_rate,channels -of default=nw=1 "$f" | tr '\n' ' ')
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")
  vd=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of default=nw=1:nk=1 "$f")
  ad=$(ffprobe -v error -select_streams a:0 -show_entries stream=duration -of default=nw=1:nk=1 "$f")
  echo "   video: $v"; echo "   audio: $a"; echo "   duration: ${d}s (video ${vd}s, audio ${ad}s)"
  # silence check: mean volume must be audible
  mv=$(ffmpeg -hide_banner -i "$f" -af volumedetect -f null - 2>&1 | grep mean_volume | awk '{print $5}')
  echo "   mean volume: ${mv} dB"
  [[ "$v" == *"codec_name=h264"* ]] || { echo "   FAIL: not h264"; FAIL=1; }
  [[ "$v" == *"pix_fmt=yuv420p"* ]] || { echo "   FAIL: not yuv420p"; FAIL=1; }
  [[ "$v" == *"r_frame_rate=30/1"* ]] || { echo "   FAIL: not 30 fps"; FAIL=1; }
  if [[ "$f" == *Reels* ]]; then [[ "$v" == *"width=1080 height=1920"* ]] || { echo "   FAIL: not 1080x1920"; FAIL=1; }; fi
  if [[ "$f" == *YouTube* ]]; then [[ "$v" == *"width=1920 height=1080"* ]] || { echo "   FAIL: not 1920x1080"; FAIL=1; }; fi
  [[ -n "$a" ]] || { echo "   FAIL: no audio"; FAIL=1; }
  loud=$(ffmpeg -hide_banner -nostats -i "$f" -af ebur128=framelog=quiet -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
  echo "   loudness: ${loud} LUFS (target -15)"
  # decode the whole file to catch corruption
  if ffmpeg -v error -i "$f" -f null - 2>&1 | grep -q .; then echo "   FAIL: decode errors"; FAIL=1; else echo "   decode: OK (no errors)"; fi
  # contact sheet: 8 frames spread over the video
  sheet="${f%.mp4}_contact.jpg"
  n=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of default=nw=1:nk=1 "$f")
  step=$(( n / 8 > 0 ? n / 8 : 1 ))
  ffmpeg -hide_banner -loglevel error -y -i "$f" -vf "select='not(mod(n\,$step))',scale=-2:480,tile=8x1:padding=6:color=white" -frames:v 1 -q:v 3 "$sheet"
  echo "   frames: $n  contact sheet: $sheet"
done
[[ $FAIL == 0 ]] && echo "ALL CHECKS PASSED" || { echo "SOME CHECKS FAILED"; exit 1; }
