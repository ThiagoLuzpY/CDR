#!/usr/bin/env python3
"""Copia os vídeos do repositório para a pasta que o atlas serve."""

from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "media" / "videos"
DST = ROOT / "atlas" / "__cursor" / "assets" / "video"


def main() -> None:
    if not SRC.is_dir():
        raise SystemExit(f"pasta ausente: {SRC}")
    DST.mkdir(parents=True, exist_ok=True)
    copied = 0
    for src in sorted(SRC.glob("*.mp4")):
        shutil.copy2(src, DST / src.name)
        copied += 1
    print(f"{copied} vídeos em {DST}")


if __name__ == "__main__":
    main()
