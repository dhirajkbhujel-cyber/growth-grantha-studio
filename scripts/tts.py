#!/usr/bin/env python3
"""Generate one voice-over file per scene for a Growth Grantha project.

Usage:
  python3 scripts/tts.py <slug> [--provider edge|espeak|file] [--only <sceneId>]

Providers
  edge    Microsoft Edge neural voice (ne-NP-SagarNeural by default). Free, no API key,
          but needs network access to speech.platform.bing.com. Also writes exact
          word timings (WordBoundary) to public/projects/<slug>/words/<id>.json.
  espeak  espeak-ng Nepali voice. Fully offline (robotic) - good for drafts and tests.
          Word timings come afterwards from `npm run transcribe` or `npm run align`.
  file    Your own recordings: projects/<slug>/recordings/<sceneId>.(wav|mp3|m4a|ogg)
          are normalised and copied. Then run transcribe/align for word timings.

Output: public/projects/<slug>/voice/<sceneId>.mp3 (44.1 kHz mono)
"""
import argparse
import asyncio
import json
import os
import ssl
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def load_project(slug):
    p = ROOT / "projects" / slug / "project.json"
    if not p.exists():
        sys.exit(f"Project not found: {p}")
    return json.loads(p.read_text(encoding="utf-8"))


def ffmpeg(*args):
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *args], check=True)


def to_mp3(src, dst):
    tmp = dst.with_suffix(".tmp.mp3")
    # trim leading/trailing silence so scene timing is tight, then mono 44.1 kHz
    ffmpeg("-i", str(src),
           "-af", "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,"
                  "areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse",
           "-ac", "1", "-ar", "44100", "-c:a", "libmp3lame", "-q:a", "2", str(tmp))
    tmp.replace(dst)


# ---------------------------------------------------------------- edge-tts
def patch_edge_ssl():
    """Cloud sessions route HTTPS through a proxy with its own CA."""
    import edge_tts.communicate as c
    for ca in [os.environ.get("SSL_CERT_FILE"), os.path.expanduser("~/.ccr/ca-bundle.crt"), "/root/.ccr/ca-bundle.crt"]:
        if ca and os.path.exists(ca):
            c._SSL_CTX = ssl.create_default_context(cafile=ca)
            break


async def _edge_stream(comm, raw, words):
    with open(raw, "wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start = chunk["offset"] / 1e7
                dur = chunk["duration"] / 1e7
                words.append({"text": chunk["text"], "startMs": round(start * 1000), "endMs": round((start + dur) * 1000)})


async def edge_scene(text, voice, rate, mp3_path, words_path):
    import edge_tts
    comm = edge_tts.Communicate(text, voice, rate=rate, boundary="WordBoundary")
    words = []
    raw = mp3_path.with_suffix(".raw.mp3")
    try:
        await _edge_stream(comm, raw, words)
    except Exception:
        raw.unlink(missing_ok=True)
        raise
    # keep edge audio untrimmed so word offsets stay valid; just re-encode
    ffmpeg("-i", str(raw), "-ac", "1", "-ar", "44100", "-c:a", "libmp3lame", "-q:a", "2", str(mp3_path))
    raw.unlink()
    words_path.write_text(json.dumps({"source": "edge", "words": words}, ensure_ascii=False, indent=1), encoding="utf-8")


# ---------------------------------------------------------------- espeak-ng
def espeak_scene(text, voice, speed, mp3_path):
    wav = mp3_path.with_suffix(".raw.wav")
    subprocess.run(["espeak-ng", "-v", voice, "-s", str(speed), "-w", str(wav), text], check=True)
    to_mp3(wav, mp3_path)
    wav.unlink()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug")
    ap.add_argument("--provider", choices=["edge", "espeak", "file"])
    ap.add_argument("--only")
    a = ap.parse_args()

    proj = load_project(a.slug)
    v = proj.get("voice", {})
    provider = a.provider or v.get("provider", "edge")
    out = ROOT / "public" / "projects" / a.slug
    (out / "voice").mkdir(parents=True, exist_ok=True)
    (out / "words").mkdir(parents=True, exist_ok=True)

    if provider == "edge":
        patch_edge_ssl()

    for s in proj["scenes"]:
        if a.only and s["id"] != a.only:
            continue
        mp3 = out / "voice" / f"{s['id']}.mp3"
        words = out / "words" / f"{s['id']}.json"
        text = s["narration"]
        print(f"[{provider}] {s['id']}: {text}")
        if provider == "edge":
            try:
                asyncio.run(edge_scene(text, v.get("edgeVoice", "ne-NP-SagarNeural"), v.get("edgeRate", "+0%"), mp3, words))
            except Exception as e:  # noqa: BLE001
                sys.exit(f"edge-tts failed ({e}).\nIs speech.platform.bing.com reachable? "
                         f"Retry with --provider espeak for an offline draft voice.")
        elif provider == "espeak":
            espeak_scene(text, v.get("espeakVoice", "ne"), v.get("espeakSpeed", 160), mp3)
            words.unlink(missing_ok=True)  # stale timings
        else:
            rec_dir = ROOT / "projects" / a.slug / "recordings"
            src = next((rec_dir / f"{s['id']}.{e}" for e in ["wav", "mp3", "m4a", "ogg", "flac"]
                        if (rec_dir / f"{s['id']}.{e}").exists()), None)
            if not src:
                sys.exit(f"Missing recording for scene '{s['id']}' in {rec_dir}")
            to_mp3(src, mp3)
            words.unlink(missing_ok=True)
    print("Voice done ->", out / "voice")
    if provider != "edge":
        print("Next: npm run transcribe -- " + a.slug + "   (or offline: npm run align -- " + a.slug + ")")


if __name__ == "__main__":
    main()
