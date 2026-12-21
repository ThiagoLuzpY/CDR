#!/usr/bin/env python3
"""Renderiza os vídeos conceituais dos termos novos a partir da imagem de cada termo."""

from __future__ import annotations

import math
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "__cursor" / "assets" / "video"
KEEP = ROOT.parent / "media" / "videos"
W, H, FPS = 1280, 720, 24
FONT = ImageFont.truetype("/usr/share/fonts/truetype/macos/Inter-Regular.ttf", 22)
SERIF = ImageFont.truetype("/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf", 28)

SCENES = {
    "podiua": (11, "PODIUA", "Representação conceitual. Fundamentação, não linha do tempo."),
    "condicao": (8, "Condição ontológica", "Fundamentação conceitual, não causa física no tempo."),
    "dependencia": (9, "Dependência ontológica", "Dependência ontológica, não cronologia."),
    "acesso": (8, "Acesso ontológico", "Acesso parcial. A notação não mede I₀."),
    "premanifesta": (8, "Configuração pré-manifesta", "A cena termina antes da manifestação material."),
    "fenomenal": (9, "Realidade fenomenal", "A mesma cena, a partir de outro ponto de vista."),
    "fisica": (9, "Realidade física", "Exemplo do domínio físico. Não demonstra a PODIUA."),
    "compartilhada": (10, "Realidade compartilhada", "Três perspectivas. Os mesmos elementos permanecem."),
    "estabilizacao": (8, "Estabilização", "Metáfora conceitual: a forma passa da variação à estabilidade."),
    "coletiva": (10, "Coerência coletiva", "Organização comum, sem apagar as diferenças."),
    "multiagente": (11, "Projeção multiagente", "Representação conceitual. Diferenças preservadas."),
    "feedback": (10, "Feedback sem fundamentação recíproca", "O retorno ajusta. A base não é criada pelo nível superior."),
}


def plate(term_id: str) -> Image.Image:
    path = ROOT / "assets" / "termos" / "podiua" / term_id / "imagem.webp"
    image = Image.open(path).convert("RGB")
    return image.resize((W, H), Image.Resampling.LANCZOS)


def frame_for(term_id: str, base: Image.Image, t: float, seconds: float, title: str, caption: str) -> np.ndarray:
    progress = min(1.0, t / max(seconds - 0.4, 1))
    zoom = 1.0 + 0.06 * progress
    zw, zh = int(W * zoom), int(H * zoom)
    grown = base.resize((zw, zh), Image.Resampling.LANCZOS)
    if term_id == "fenomenal":
        left = int((zw - W) * (0.5 + 0.5 * math.sin(t * 0.7)))
    elif term_id == "compartilhada":
        left = int((zw - W) * ((t / seconds) % 1))
    else:
        left = (zw - W) // 2
    top = (zh - H) // 2
    image = grown.crop((left, top, left + W, top + H))

    if term_id == "condicao" and t > 6.0:
        image = ImageEnhance.Brightness(image).enhance(0.45)
    if term_id == "estabilizacao":
        # A imagem já compara o estado disperso e o estável; o vídeo percorre da esquerda para a direita.
        left = int((zw - W) * progress)
        image = grown.crop((left, top, left + W, top + H))
    if term_id == "podiua":
        shade = Image.new("RGB", (W, H), (7, 16, 24))
        reveal = min(1.0, t / 7.5)
        image = Image.blend(shade, image, 0.25 + 0.75 * reveal)

    draw = ImageDraw.Draw(image, "RGBA")
    draw.rectangle((0, 0, W, 64), fill=(4, 10, 18, 170))
    draw.text((28, 18), title, font=SERIF, fill=(236, 214, 164, 255))
    draw.rectangle((0, H - 58, W, H), fill=(4, 10, 18, 220))
    draw.text((28, H - 40), caption, font=FONT, fill=(236, 214, 164, 255))
    return np.asarray(image)


def encode(path: Path, frames) -> None:
    proc = subprocess.Popen(
        ["ffmpeg", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
         "-i", "-", "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-movflags", "+faststart", str(path)],
        stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    assert proc.stdin is not None
    for frame in frames:
        proc.stdin.write(frame.tobytes())
    proc.stdin.close()
    if proc.wait() != 0:
        raise SystemExit(path)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    KEEP.mkdir(parents=True, exist_ok=True)
    for term_id, (seconds, title, caption) in SCENES.items():
        print("render", term_id, flush=True)
        base = plate(term_id)
        frames = (frame_for(term_id, base, i / FPS, seconds, title, caption) for i in range(int(FPS * seconds)))
        video_id = "podiua-termo" if term_id == "podiua" else term_id
        dest = OUT / f"{video_id}.mp4"
        encode(dest, frames)
        (KEEP / f"{video_id}.mp4").write_bytes(dest.read_bytes())
    print("ok", flush=True)


if __name__ == "__main__":
    main()
