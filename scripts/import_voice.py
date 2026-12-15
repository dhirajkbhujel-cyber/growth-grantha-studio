#!/usr/bin/env python3
"""Import YOUR recorded voice-over (no text-to-speech anywhere in this project).

Two ways to supply it:

  A) One continuous recording (recommended - keeps your natural pacing):
       projects/<slug>/voiceover.(wav|mp3|m4a|aac|ogg|flac|opus|webm|mp4|mov)
     or pass any path:  npm run import-voice -- <slug> --file path/to/voiceover.m4a
     Scene boundaries are found later from the word timings (whisper/align),
     matched against each scene's narration text in project.json.

  B) One recording per scene:
       projects/<slug>/recordings/<sceneId>.(wav|mp3|m4a|...)

Output (normalised mono 44.1 kHz MP3, low rumble removed, leading/trailing silence trimmed):
  A) public/projects/<slug>/voice/full.mp3
  B) public/projects/<slug>/voice/<sceneId>.mp3
"""
import argparse
import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EXTS = ["wav", "mp3", "m4a", "aac", "ogg", "flac", "opus", "webm", "mp4", "mov"]
TRIM = ("silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,"
        "areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse")


def ffmpeg(*args):
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *args], check=True)


def duration(p):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)],
                       capture_output=True, text=True, check=True)
    return float(r.stdout.strip())


def import_file(src: Path, dst: Path):
    if not src.exists():
        sys.exit(f"File not found: {src}")
    # must actually contain audio
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries", "stream=codec_name",
                        "-of", "csv=p=0", str(src)], capture_output=True, text=True)
    if not r.stdout.strip():
        sys.exit(f"No audio stream in {src}")
    tmp = dst.with_name(dst.stem + ".tmp.mp3")
    ffmpeg("-i", str(src), "-vn", "-af", f"highpass=f=70,{TRIM}", "-ac", "1", "-ar", "44100",
           "-c:a", "libmp3lame", "-q:a", "2", str(tmp))
    tmp.replace(dst)
    print(f"  {src.name} -> {dst.relative_to(ROOT)} ({duration(dst):.2f}s)")


def has_video(p: Path) -> bool:
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=codec_name,disposition",
                        "-of", "json", str(p)], capture_output=True, text=True)
    st = json.loads(r.stdout or "{}").get("streams", [])
    return any(not x.get("disposition", {}).get("attached_pic") for x in st)


def lead_silence(p: Path) -> float:
    """seconds of silence at the very start (same threshold as TRIM)"""
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(p), "-vn", "-af", "silencedetect=n=-45dB:d=0.08", "-f", "null", "-"],
                       capture_output=True, text=True)
    starts = [float(l.split("silence_start:")[1]) for l in r.stderr.splitlines() if "silence_start:" in l]
    ends = [float(l.split("silence_end:")[1].split("|")[0]) for l in r.stderr.splitlines() if "silence_end:" in l]
    return max(0.0, ends[0] - 0.08) if starts and ends and starts[0] <= 0.05 else 0.0


def import_presenter(src: Path, dst_dir: Path):
    """Camera recording (face + voice): the voice is cut from it, and the picture is kept as presenter.mp4,
    trimmed by the same leading silence so lips stay in sync with the voice track (theme "card")."""
    lead = lead_silence(src)
    ffmpeg("-ss", f"{lead:.3f}", "-i", str(src), "-vn", "-af", "highpass=f=70,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse",
           "-ac", "1", "-ar", "44100", "-c:a", "libmp3lame", "-q:a", "2", str(dst_dir / "voice" / "full.mp3"))
    # 1080x1920 cover crop, 30 fps, no audio (voice plays from full.mp3)
    ffmpeg("-ss", f"{lead:.3f}", "-i", str(src), "-an", "-vf", "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30",
           "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(dst_dir / "presenter.mp4"))
    print(f"  {src.name} -> voice/full.mp3 ({duration(dst_dir / 'voice' / 'full.mp3'):.2f}s) + presenter.mp4 (camera, trimmed {lead:.2f}s)")


def find(base: Path, stem: str):
    return next((base / f"{stem}.{e}" for e in EXTS if (base / f"{stem}.{e}").exists()), None)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug")
    ap.add_argument("--file", help="path to a single continuous voice-over recording")
    a = ap.parse_args()

    pdir = ROOT / "projects" / a.slug
    proj = json.loads((pdir / "project.json").read_text(encoding="utf-8"))
    out = ROOT / "public" / "projects" / a.slug
    # fresh start: stale voice/timings from a previous import must not survive
    for sub in ("voice", "words"):
        shutil.rmtree(out / sub, ignore_errors=True)
        (out / sub).mkdir(parents=True, exist_ok=True)

    single = Path(a.file).resolve() if a.file else find(pdir, "voiceover")
    if single:
        (out / "presenter.mp4").unlink(missing_ok=True)
        if has_video(single):
            print("Camera recording (presenter + voice):")
            import_presenter(single, out)
        else:
            print("Continuous voice-over:")
            import_file(single, out / "voice" / "full.mp3")
    else:
        rec = pdir / "recordings"
        missing = [s["id"] for s in proj["scenes"] if not find(rec, s["id"])]
        if missing:
            sys.exit(
                "No voice-over found. Put your recording at\n"
                f"  {pdir}/voiceover.<ext>   (one file for the whole video), or\n"
                f"  {rec}/<sceneId>.<ext>     (one per scene; missing: {', '.join(missing)})\n"
                "or pass --file path/to/recording")
        print("Per-scene recordings:")
        for s in proj["scenes"]:
            import_file(find(rec, s["id"]), out / "voice" / f"{s['id']}.mp3")
    print(f"Next: npm run transcribe -- {a.slug}   (offline fallback: npm run align -- {a.slug})")


if __name__ == "__main__":
    main()
