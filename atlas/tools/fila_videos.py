#!/usr/bin/env python3
"""Renderiza, legenda e sincroniza vídeos 3D, um termo por vez."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
TOOLS = Path(__file__).resolve().parent


def main():
    terms = sys.argv[1:]
    for term in terms:
        out = Path(f"/tmp/vidreal/{term}")
        if out.exists():
            for old in out.glob("**/*"):
                if old.is_file():
                    old.unlink()
        out.mkdir(parents=True, exist_ok=True)
        print("RENDER", term, flush=True)
        subprocess.check_call([
            "blender", "-b", "-P", str(TOOLS / "blender_videos.py"),
            "--", "--term", term, "--out", str(out),
        ])
        subprocess.check_call(["python3", str(TOOLS / "fechar_video.py"), term, str(out)])
        subprocess.check_call(["python3", str(TOOLS / "sync_assets.py")])
        print("OK", term, flush=True)


if __name__ == "__main__":
    main()
