#!/usr/bin/env python3
"""
NSWERworld cloud media localizer.
Runs inside GitHub Actions, not on the user's Windows computer.
It preserves the original manifest src/sourceUrl and adds localSrc only after
a valid image has been downloaded and checked by its file signature.
"""
from __future__ import annotations

import csv
import json
import mimetypes
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "assets" / "photo" / "manifest.json"
SCRIPT = ROOT / "script.js"
PHOTO_DIR = ROOT / "assets" / "photo" / "local"
VIDEO_DIR = ROOT / "assets" / "video" / "covers"
VIDEO_INDEX = ROOT / "assets" / "video" / "covers.json"
REPORT = ROOT / "media-localization-report.csv"
USER_AGENT = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"
)
MAX_BYTES = 20 * 1024 * 1024

def image_extension(data: bytes, content_type: str | None = None) -> str | None:
    if len(data) < 16:
        return None
    if data.startswith(b"\xff\xd8\xff"):
        return ".jpg"
    if data.startswith(b"\x89PNG\r\n\x1a\n"):
        return ".png"
    if data.startswith((b"GIF87a", b"GIF89a")):
        return ".gif"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return ".webp"
    if len(data) >= 12 and data[4:8] == b"ftyp" and data[8:12] in (b"avif", b"avis"):
        return ".avif"
    return None

def fetch_image(url: str, referer: str | None = None) -> tuple[bytes, str] | None:
    if not url or not url.startswith(("http://", "https://")):
        return None
    headers = {
        "User-Agent": USER_AGENT,
        "Accept": "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
    }
    if referer:
        headers["Referer"] = referer
    request = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            data = response.read(MAX_BYTES + 1)
            if len(data) > MAX_BYTES:
                return None
            ext = image_extension(data, response.headers.get("Content-Type"))
            if not ext:
                return None
            return data, ext
    except (urllib.error.URLError, TimeoutError, ValueError, OSError):
        return None

def save_candidates(candidates: list[tuple[str, str | None]], target_stem: Path) -> str | None:
    for url, referer in candidates:
        result = fetch_image(url, referer)
        if not result:
            continue
        data, ext = result
        target = target_stem.with_suffix(ext)
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
        return "/" + target.relative_to(ROOT).as_posix()
    return None

def safe_key(value: str) -> str:
    return re.sub(r"[^A-Za-z0-9_-]", "_", value)

def main() -> int:
    if not MANIFEST.exists():
        print(f"ERROR: manifest not found: {MANIFEST}", file=sys.stderr)
        return 2
    if not SCRIPT.exists():
        print(f"ERROR: script.js not found: {SCRIPT}", file=sys.stderr)
        return 2

    manifest = json.loads(MANIFEST.read_text(encoding="utf-8-sig"))
    photos = manifest if isinstance(manifest, list) else manifest.get("photos", [])
    if not isinstance(photos, list) or not photos:
        print("ERROR: manifest has no photos array.", file=sys.stderr)
        return 2

    PHOTO_DIR.mkdir(parents=True, exist_ok=True)
    VIDEO_DIR.mkdir(parents=True, exist_ok=True)
    (PHOTO_DIR / ".gitkeep").touch(exist_ok=True)
    (VIDEO_DIR / ".gitkeep").touch(exist_ok=True)

    rows: list[dict[str, str]] = []
    photo_ok = 0
    photo_fail = 0

    print(f"PHOTO: processing {len(photos)} entries")
    for index, photo in enumerate(photos, start=1):
        photo_id = str(photo.get("id", index))
        existing_local = photo.get("localSrc")
        if existing_local:
            local_file = ROOT / existing_local.lstrip("/")
            if local_file.exists() and image_extension(local_file.read_bytes()[:32]):
                rows.append({
                    "type": "PHOTO", "id": photo_id,
                    "title": str(photo.get("title", "")),
                    "status": "ALREADY_LOCAL", "local_path": existing_local,
                    "source": str(photo.get("src", "")),
                })
                photo_ok += 1
                continue

        candidates: list[tuple[str, str | None]] = []
        for src in [photo.get("src"), *(photo.get("fallbackSrcs") or [])]:
            if src:
                candidates.append((str(src), str(photo.get("sourceUrl") or "") or None))

        local_path = save_candidates(candidates, PHOTO_DIR / safe_key(photo_id))
        if local_path:
            photo["localSrc"] = local_path
            status = "LOCAL_OK"
            photo_ok += 1
        else:
            photo.pop("localSrc", None)
            status = "REMOTE_ONLY"
            photo_fail += 1
        rows.append({
            "type": "PHOTO", "id": photo_id,
            "title": str(photo.get("title", "")),
            "status": status, "local_path": str(photo.get("localSrc", "")),
            "source": str(photo.get("src", "")),
        })
        print(f"PHOTO {photo_id}: {status}")
        time.sleep(0.15)

    # Preserve the manifest's outer shape and every existing field.
    if isinstance(manifest, list):
        output_manifest = photos
    else:
        manifest["photos"] = photos
        output_manifest = manifest
    MANIFEST.write_text(
        json.dumps(output_manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    script_text = SCRIPT.read_text(encoding="utf-8")
    match = re.search(
        r"const videoItems = (\[.*?\]);\s*let selectedVideoEra",
        script_text,
        flags=re.S,
    )
    if not match:
        print("ERROR: could not parse videoItems from script.js.", file=sys.stderr)
        return 2
    try:
        videos = json.loads(match.group(1))
    except json.JSONDecodeError as exc:
        print(f"ERROR: videoItems is not valid JSON: {exc}", file=sys.stderr)
        return 2
    if len(videos) != 49:
        print(
            f"ERROR: expected 49 videos but found {len(videos)}. "
            "Stopped to protect the current video catalogue.",
            file=sys.stderr,
        )
        return 2

    print("VIDEO: processing 49 entries")
    # Preserve previously downloaded covers so a new run only needs to fill
    # missing entries; it must not discard the 36 already-working local covers.
    existing_covers: dict[str, str] = {}
    if VIDEO_INDEX.exists():
        try:
            loaded_covers = json.loads(VIDEO_INDEX.read_text(encoding="utf-8-sig"))
            if isinstance(loaded_covers, dict):
                existing_covers = {
                    str(k): str(v) for k, v in loaded_covers.items()
                    if isinstance(k, str) and isinstance(v, str)
                }
        except (OSError, json.JSONDecodeError):
            existing_covers = {}

    covers: dict[str, str] = dict(existing_covers)
    video_ok = 0
    video_fail = 0

    for video in videos:
        youtube_id = str(video.get("youtubeId") or "")
        bvid = str(video.get("bvid") or "")
        key = youtube_id or bvid
        if not key:
            continue

        existing_local = existing_covers.get(key)
        if existing_local:
            existing_file = ROOT / existing_local.lstrip("/")
            try:
                existing_bytes = existing_file.read_bytes()
                if image_extension(existing_bytes[:32]):
                    rows.append({
                        "type": "VIDEO", "id": key,
                        "title": str(video.get("title", "")),
                        "status": "ALREADY_LOCAL", "local_path": existing_local,
                        "source": "preserved existing local cover",
                    })
                    video_ok += 1
                    print(f"VIDEO {key}: ALREADY_LOCAL")
                    continue
            except OSError:
                pass

        candidates: list[tuple[str, str | None]] = []
        if youtube_id:
            for quality in ("hqdefault", "maxresdefault", "sddefault"):
                candidates.append((
                    f"https://i.ytimg.com/vi/{youtube_id}/{quality}.jpg",
                    "https://www.youtube.com/",
                ))
        if bvid:
            try:
                api_url = "https://api.bilibili.com/x/web-interface/view?bvid=" + urllib.parse.quote(bvid)
                req = urllib.request.Request(
                    api_url,
                    headers={"User-Agent": USER_AGENT, "Referer": "https://www.bilibili.com/"},
                )
                with urllib.request.urlopen(req, timeout=25) as response:
                    payload = json.loads(response.read().decode("utf-8"))
                pic = payload.get("data", {}).get("pic")
                if pic:
                    if pic.startswith("//"):
                        pic = "https:" + pic
                    candidates.append((pic, "https://www.bilibili.com/"))
            except (urllib.error.URLError, TimeoutError, ValueError, OSError):
                pass

        # If Bilibili's public metadata endpoint is blocked or rate-limited,
        # use the verified official YouTube counterpart for the thumbnail only.
        # The Bilibili bvid remains the card's playback destination.
        cover_youtube_id = str(video.get("coverYoutubeId") or "")
        if not youtube_id and cover_youtube_id:
            for quality in ("hqdefault", "maxresdefault", "sddefault"):
                candidates.append((
                    f"https://i.ytimg.com/vi/{cover_youtube_id}/{quality}.jpg",
                    "https://www.youtube.com/",
                ))

        local_path = save_candidates(candidates, VIDEO_DIR / safe_key(key))
        if local_path:
            covers[key] = local_path
            status = "LOCAL_OK"
            video_ok += 1
        else:
            status = "REMOTE_FALLBACK"
            video_fail += 1
        rows.append({
            "type": "VIDEO", "id": key,
            "title": str(video.get("title", "")),
            "status": status, "local_path": covers.get(key, ""),
            "source": " | ".join(url for url, _ in candidates),
        })
        print(f"VIDEO {key}: {status}")
        time.sleep(0.15)

    VIDEO_INDEX.parent.mkdir(parents=True, exist_ok=True)
    VIDEO_INDEX.write_text(
        json.dumps(covers, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    with REPORT.open("w", newline="", encoding="utf-8-sig") as handle:
        writer = csv.DictWriter(
            handle,
            fieldnames=["type", "id", "title", "status", "local_path", "source"],
        )
        writer.writeheader()
        writer.writerows(rows)

    print("\n=== MEDIA LOCALIZATION SUMMARY ===")
    print(f"PHOTO local: {photo_ok}; PHOTO remote fallback: {photo_fail}")
    print(f"VIDEO local: {video_ok}; VIDEO remote fallback: {video_fail}")
    print(f"Report: {REPORT}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
