#!/usr/bin/env python3
"""Refaz as simulações que antes só balançavam a foto."""

from __future__ import annotations

import math
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "__cursor" / "assets" / "video"
W, H, FPS = 1280, 720, 24
FONT = ImageFont.truetype("/usr/share/fonts/truetype/macos/Inter-Regular.ttf", 22)
SERIF = ImageFont.truetype("/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf", 32)


def canvas():
    image = Image.new("RGB", (W, H), (7, 16, 24))
    return image, ImageDraw.Draw(image, "RGBA")


def bloom(image):
    glow = image.filter(ImageFilter.GaussianBlur(6))
    base = np.asarray(image).astype(np.int16)
    lit = np.asarray(glow).astype(np.int16)
    return Image.fromarray(np.clip(base + lit // 2, 0, 255).astype(np.uint8))


def finish(image, text):
    draw = ImageDraw.Draw(image, "RGBA")
    draw.rectangle((0, H - 64, W, H), fill=(4, 10, 18, 220))
    draw.text((28, H - 44), text, font=FONT, fill=(236, 214, 164, 255))
    return np.asarray(image)


def scene_i0(t):
    image, draw = canvas()
    order = min(1.0, t / 3.2)
    for i in range(260):
        x = 40 + (i * 53) % (W - 80)
        loose = math.sin(i * 1.7 + t * 2.2) * 90
        y = 340 + loose * (1 - order) + math.sin(x / 70 + t) * 36 * order
        color = (228, 196, 138) if order > 0.65 else (127, 208, 214)
        draw.ellipse((x - 4, y - 4, x + 4, y + 4), fill=color)
    title = "I₀: a ordem aparece" if order > 0.65 else "I₀: ainda sem ordem e sem matéria"
    draw.text((40, 36), title, font=SERIF, fill=(236, 214, 164))
    return finish(bloom(image), "I₀: a informação se ordena antes de existir qualquer objeto.")


def scene_veil(t):
    image, draw = canvas()
    for i in range(18):
        y = 140 + i * 24
        draw.ellipse((70, y, 82, y + 12), fill=(127, 208, 214))
        draw.ellipse((1180, y, 1192, y + 12), fill=(228, 196, 138))
    pts = [(640 + math.sin(y / 36 + t * 2) * 16, y) for y in range(120, 600, 6)]
    draw.line(pts, fill=(228, 196, 138), width=4)
    cross = (t * 0.28) % 1
    x = 90 + cross * 1080
    draw.ellipse((x - 8, 340, x + 8, 356), fill=(246, 240, 230))
    draw.text((40, 36), "consciência = interface", font=SERIF, fill=(236, 214, 164))
    draw.text((70, 100), "campo solto", font=FONT, fill=(127, 208, 214))
    draw.text((1080, 100), "cena organizada", font=FONT, fill=(228, 196, 138))
    return finish(image, "Consciência: a interface organiza o que atravessa o véu.")


def scene_gather(t):
    image, draw = canvas()
    lock = min(1.0, t / 3.6)
    for i in range(48):
        u = i / 47
        if u < 0.55:
            gx = 140 + (u / 0.55) * 520
            gy = 470 - math.sin((u / 0.55) * math.pi) * 210
        else:
            gx = 660 + ((u - 0.55) / 0.45) * 480
            gy = 470 - math.sin(((u - 0.55) / 0.45) * math.pi) * 90
        sx = 60 + (i * 97) % 1160
        sy = 90 + (i * 53) % 480
        x = sx + (gx - sx) * lock
        y = sy + (gy - sy) * lock
        draw.ellipse((x - 5, y - 5, x + 5, y + 5), fill=(228, 196, 138) if lock > 0.85 else (127, 208, 214))
    title = "a cena fecha" if lock > 0.85 else "possibilidades soltas"
    draw.text((40, 36), "Projeção: " + title, font=SERIF, fill=(236, 214, 164))
    if lock > 0.9:
        draw.line([(80, 500), (1200, 500)], fill=(127, 208, 214), width=2)
    return finish(bloom(image), "Projeção: possibilidades soltas se fecham numa cena estável.")


def scene_stable(t):
    image, draw = canvas()
    shake = math.sin(t * 4) * 4
    for y in range(H):
        shade = 8 + int(18 * y / H)
        draw.line((0, y, W, y), fill=(shade, shade + 8, shade + 18))
    for i in range(40):
        x = (i * 97) % W
        y = 40 + (i * 53) % 220
        draw.ellipse((x, y, x + 2, y + 2), fill=(220, 210, 180))
    draw.polygon([(40, 500), (360 + shake, 170), (620, 340), (900, 210), (1240, 360), (1240, 500)], fill=(16, 36, 52))
    for i in range(8):
        y = 520 + i * 14
        pts = [(x, y + math.sin(x / 40 + t * 1.5 + i) * 3) for x in range(40, 1240, 12)]
        draw.line(pts, fill=(70, 120, 140), width=2)
    draw.text((40, 36), "Realidade: a cena permanece coerente", font=SERIF, fill=(236, 214, 164))
    return finish(bloom(image), "Realidade: montanha, água e horizonte ficam no mesmo domínio.")


def scene_dense(t):
    image, draw = canvas()
    grown = min(1.0, t / 4.2)
    for row in range(6):
        for col in range(10):
            if (row * 10 + col) / 60 > grown:
                continue
            x = 340 + col * 60 + (row % 2) * 24
            y = 160 + row * 70
            draw.rectangle((x, y, x + 36, y + 36), outline=(228, 196, 138), fill=(20, 60, 70))
    draw.text((40, 36), "Matéria: a rede endurece", font=SERIF, fill=(236, 214, 164))
    return finish(bloom(image), "Matéria: a ordem cresce, trava e fica densa.")


def scene_phase(t):
    image, draw = canvas()
    lock = min(1.0, t / 4.5)
    for x, extra, color in ((420, 0.0, (228, 196, 138)), (860, (1 - lock) * 2.2, (127, 208, 214))):
        ang = t * 1.8 + extra
        draw.ellipse((x - 90, 270, x + 90, 450), outline=color, width=3)
        draw.line((x, 360, x + math.cos(ang) * 78, 360 + math.sin(ang) * 78), fill=color, width=4)
    title = "fase coerente" if lock > 0.92 else "fases ainda separadas"
    draw.text((40, 36), "CFQ: " + title, font=SERIF, fill=(236, 214, 164))
    return finish(bloom(image), "CFQ: as duas fases se aproximam até girarem juntas.")


def scene_phi(t):
    image, draw = canvas()
    rise = min(1.0, t / 3.8)
    for i, name in enumerate(("α", "γ", "κ")):
        x = 80 + i * 120
        draw.rectangle((x, 180, x + 48, 520), outline=(127, 208, 214), width=2)
        draw.rectangle((x, 520 - rise * 340, x + 48, 520), fill=(228, 196, 138))
        draw.text((x + 8, 140), name, font=SERIF, fill=(246, 240, 230))
    if rise > 0.9:
        draw.line([(520, 460), (820, 220), (1180, 400)], fill=(228, 196, 138), width=4)
    draw.text((40, 36), "Φ = α · γ(Ψc) · κn3", font=SERIF, fill=(236, 214, 164))
    return finish(image, "Φ: a paisagem abre quando os três fatores se alinham.")


def scene_figure(t):
    image, draw = canvas()
    for i in range(28):
        ang = i / 28 * math.pi * 2 + t * 0.6
        x = 640 + math.cos(ang) * 260
        y = 340 + math.sin(ang) * 110
        draw.ellipse((x - 5, y - 5, x + 5, y + 5), fill=(127, 208, 214))
    draw.ellipse((612, 210, 668, 266), outline=(228, 196, 138), width=4)
    draw.line((640, 266, 640, 400), fill=(228, 196, 138), width=4)
    draw.line((580, 320, 700, 320), fill=(228, 196, 138), width=4)
    draw.line((640, 400, 600, 500), fill=(228, 196, 138), width=4)
    draw.line((640, 400, 680, 500), fill=(228, 196, 138), width=4)
    draw.text((40, 36), "SQP: figura projetada", font=SERIF, fill=(236, 214, 164))
    return finish(image, "SQP: o ser aparece como projeção da matriz, não como retrato empírico.")


def scene_energy(t):
    image, draw = canvas()
    for i in range(5):
        x = 140 + i * 240
        draw.line((x, 180, x, 520), fill=(90, 120, 130), width=4)
        draw.line((x - 40, 240, x + 40, 240), fill=(90, 120, 130), width=3)
    draw.line((140, 240, 1100, 240), fill=(127, 208, 214), width=3)
    pulse = 140 + (t * 180) % 960
    draw.ellipse((pulse - 10, 230, pulse + 10, 250), fill=(228, 196, 138))
    draw.text((40, 36), "Domínio energia · ε ≈ 0", font=SERIF, fill=(236, 214, 164))
    return finish(image, "Energia: a corrente percorre a rede. Neste teste, ε ≈ 0.")


def scene_fmri(t):
    image, draw = canvas()
    draw.ellipse((430, 120, 850, 600), outline=(127, 208, 214), width=3)
    for i in range(14):
        ang = t * 0.9 + i
        x = 640 + math.cos(ang) * (50 + (i % 4) * 28)
        y = 360 + math.sin(ang * 1.2) * (70 + (i % 3) * 30)
        color = (228, 196, 138) if i < 2 else (127, 208, 214)
        draw.ellipse((x - 7, y - 7, x + 7, y + 7), fill=color)
    draw.text((40, 36), "fMRI: residual pequeno", font=SERIF, fill=(236, 214, 164))
    return finish(image, "fMRI: pontos dourados são residual. Isso não é acoplamento EEG–QRNG.")


def scene_mobility(t):
    image, draw = canvas()
    for i in range(6):
        y = 140 + i * 80
        draw.line((60, y, 1220, y), fill=(30, 50, 64), width=8)
    for i in range(8):
        x = 80 + (t * 140 + i * 130) % 1100
        y = 140 + (i % 6) * 80
        draw.ellipse((x - 8, y - 8, x + 8, y + 8), fill=(228, 196, 138) if i % 2 else (127, 208, 214))
    draw.text((40, 36), "Domínio mobilidade · ε ≈ 0", font=SERIF, fill=(236, 214, 164))
    return finish(image, "Mobilidade: os pontos são deslocamentos. Neste teste, ε ≈ 0.")


def scene_ecology(t):
    image, draw = canvas()
    nodes = [(280, 240), (640, 180), (980, 260), (420, 480), (860, 500)]
    for i, (x, y) in enumerate(nodes):
        for j in range(i + 1, len(nodes)):
            draw.line((x, y, nodes[j][0], nodes[j][1]), fill=(50, 90, 100), width=2)
        pulse = 10 + 4 * math.sin(t * 2 + i)
        draw.ellipse((x - pulse, y - pulse, x + pulse, y + pulse), fill=(127, 208, 214) if i % 2 else (228, 196, 138))
    draw.text((40, 36), "Domínio ecologia", font=SERIF, fill=(236, 214, 164))
    return finish(image, "Ecologia: as relações pulsam entre organismos e ambiente.")


SCENES = {
    "i0": (scene_i0, "podiua"),
    "consciencia": (scene_veil, None),
    "projecao": (scene_gather, None),
    "realidade": (scene_stable, None),
    "materia": (scene_dense, None),
    "cfq": (scene_phase, "p1"),
    "phi": (scene_phi, None),
    "sqp": (scene_figure, "p5"),
    "energia": (scene_energy, None),
    "fmri": (scene_fmri, None),
    "mobilidade": (scene_mobility, None),
    "ecologia": (scene_ecology, None),
}


def encode(path: Path, frames) -> None:
    proc = subprocess.Popen(
        ["ffmpeg", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
         "-i", "-", "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "19", "-movflags", "+faststart", str(path)],
        stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    assert proc.stdin is not None
    for frame in frames:
        proc.stdin.write(frame.tobytes())
    proc.stdin.close()
    if proc.wait() != 0:
        raise SystemExit(path)


def frames_for(fn, seconds=6.5):
    for i in range(int(FPS * seconds)):
        yield fn(i / FPS)


def program_frames():
    sequence = [
        (scene_i0, "Programa: I₀ ordena o campo antes da matéria."),
        (scene_phase, "Programa: a CFQ trava a fase e organiza a projeção."),
        (scene_figure, "Programa: a matriz projeta a cena."),
        (scene_stable, "Programa: a CDR testa a cena já formada. O acoplamento EEG–QRNG ainda não foi demonstrado."),
    ]
    for fn, text in sequence:
        for i in range(int(FPS * 3.0)):
            image = Image.fromarray(fn(i / FPS))
            yield finish(image, text)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (fn, alias) in SCENES.items():
        print("render", name, flush=True)
        encode(OUT / f"{name}.mp4", frames_for(fn))
        if alias:
            (OUT / f"{alias}.mp4").write_bytes((OUT / f"{name}.mp4").read_bytes())
    print("render programa", flush=True)
    encode(OUT / "programa.mp4", program_frames())
    # validação cruzada: remonta os domínios refeitos
    print("render cruzada", flush=True)
    import importlib.util
    spec = importlib.util.spec_from_file_location("old", ROOT / "tools" / "render_sims.py")
    old = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(old)
    photos = {name: old.plate(name) for name in ("proteina", "eeg", "rng")}

    def kept(name):
        def draw(t):
            frame = old.caption(old.render_term(name, t, photos), old.CAPTIONS[name])
            return np.clip(frame, 0, 255).astype(np.uint8)
        return draw

    domains = [scene_energy, scene_fmri, scene_mobility, scene_ecology, kept("proteina"), kept("eeg"), kept("rng")]
    encode(OUT / "cruzada.mp4", (frame for fn in domains for frame in frames_for(fn, 0.9)))
    keep = ROOT.parent / "media" / "videos"
    keep.mkdir(parents=True, exist_ok=True)
    for src in OUT.glob("*.mp4"):
        (keep / src.name).write_bytes(src.read_bytes())
    print("ok", flush=True)


if __name__ == "__main__":
    main()
