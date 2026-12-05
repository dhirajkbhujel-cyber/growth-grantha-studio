#!/usr/bin/env bash
# One-time setup for a new machine / cloud session. Safe to re-run.
#   npm run setup            # core tools
#   WHISPER=1 npm run setup  # also build whisper.cpp (local transcription)
set -euo pipefail
cd "$(dirname "$0")/.."
SUDO=""; [[ $(id -u) -ne 0 ]] && command -v sudo >/dev/null && SUDO="sudo"

need_apt=()
command -v ffmpeg >/dev/null || need_apt+=(ffmpeg)
command -v espeak-ng >/dev/null || need_apt+=(espeak-ng)
if [[ ${#need_apt[@]} -gt 0 ]]; then
  if command -v apt-get >/dev/null; then
    echo "Installing: ${need_apt[*]}"
    $SUDO apt-get install -y "${need_apt[@]}" >/dev/null 2>&1 || { $SUDO apt-get update -qq && $SUDO apt-get install -y "${need_apt[@]}"; }
  elif command -v brew >/dev/null; then
    brew install "${need_apt[@]}"
  else
    echo "Please install manually: ${need_apt[*]}"
  fi
fi

PIP="python3 -m pip install -q"
python3 -m pip install --help 2>/dev/null | grep -q -- --break-system-packages && PIP="$PIP --break-system-packages"
$PIP edge-tts numpy

[[ -d node_modules/remotion ]] || npm ci --no-audit --no-fund

if [[ "${WHISPER:-0}" == "1" ]]; then
  node -e "import('@remotion/install-whisper-cpp').then(m=>m.installWhisperCpp({to:'whisper.cpp',version:'1.7.6',printOutput:false})).then(()=>console.log('whisper.cpp ready'))"
fi

# brand assets are committed; regenerate only if missing
[[ -f public/audio/music/gg-lofi-90bpm.mp3 ]] || python3 scripts/make_music.py
[[ -f public/audio/sfx/whoosh.wav ]] || python3 scripts/make_sfx.py

echo
echo "Setup OK:  node $(node -v) | $(ffmpeg -version | head -1 | cut -d' ' -f1-3) | espeak-ng $(command -v espeak-ng >/dev/null && echo yes || echo no) | edge-tts $(python3 -c 'import edge_tts;print("yes")' 2>/dev/null || echo no)"
