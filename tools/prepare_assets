#!/usr/bin/env python3
# Merge user-owned/licensed local images into the existing PHOTO manifest.
from pathlib import Path
import json, shutil, re

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets-source" / "photo"
DEST = ROOT / "assets" / "photo"
LOCAL_DEST = DEST / "local"
MANIFEST = DEST / "manifest.json"
ALLOWED = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
ERA_ALIASES = {
    "FE3O4-BREAK": "FE3O4:BREAK",
    "FE3O4-STICK OUT": "FE3O4:STICK OUT",
    "FE3O4-FORWARD": "FE3O4:FORWARD",
}

def safe_name(name):
    return re.sub(r"[^A-Za-z0-9._-]+", "_", name).strip("._") or "photo"

DEST.mkdir(parents=True, exist_ok=True)
if MANIFEST.exists():
    current = json.loads(MANIFEST.read_text(encoding="utf-8"))
    photos = current.get("photos", []) if isinstance(current, dict) else current
else:
    photos = []
existing_paths = {p.get("src") for p in photos}
counter = max((int(p.get("id", 0)) for p in photos), default=0) + 1
added = 0

for era_dir in sorted(SOURCE.iterdir()) if SOURCE.exists() else []:
    if not era_dir.is_dir():
        continue
    era = ERA_ALIASES.get(era_dir.name, era_dir.name)
    for member_dir in sorted(era_dir.iterdir()):
        if not member_dir.is_dir():
            continue
        member = member_dir.name.upper()
        source_file = member_dir / "source.txt"
        source_url = source_file.read_text(encoding="utf-8").strip() if source_file.exists() else ""
        for file in sorted(member_dir.iterdir()):
            if not file.is_file() or file.suffix.lower() not in ALLOWED:
                continue
            target_dir = LOCAL_DEST / safe_name(era) / safe_name(member)
            target_dir.mkdir(parents=True, exist_ok=True)
            target_name = f"{counter:04d}_{safe_name(file.name)}"
            target = target_dir / target_name
            shutil.copy2(file, target)
            rel = target.relative_to(ROOT).as_posix()
            if rel in existing_paths:
                continue
            photos.append({
                "id": counter, "era": era, "member": member,
                "type": "group" if member == "GROUP" else "single",
                "title": f"{era} · local photo", "src": rel,
                "source": "Local user-provided file", "sourceUrl": source_url
            })
            existing_paths.add(rel)
            counter += 1
            added += 1

if added:
    MANIFEST.write_text(json.dumps({"photos": photos, "updatedAt": "local-import"}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"完成：新增 {added} 张本地照片；原有图库记录已保留。")
if not added:
    print("没有找到可导入的图片；当前 manifest 未修改。")
