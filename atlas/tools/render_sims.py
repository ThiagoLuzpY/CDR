#!/usr/bin/env python3
"""Gera as simulações em vídeo do atlas. Cada cena anima o termo, com legenda."""

from __future__ import annotations

import math
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
IMG = ROOT / "img" / "termos"
OUT = ROOT / "__cursor" / "assets" / "video"
W, H, FPS, SECONDS = 1280, 720, 24, 6.5
FRAMES = int(FPS * SECONDS)
FONT = ImageFont.truetype("/usr/share/fonts/truetype/macos/Inter-Regular.ttf", 22)
FONT_SM = ImageFont.truetype("/usr/share/fonts/truetype/macos/Inter-Regular.ttf", 16)
SERIF = ImageFont.truetype("/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf", 28)

CAPTIONS = {
    "i0": "I₀: a onda de ordem atravessa o escuro. Ainda não há matéria.",
    "consciencia": "Consciência: o véu de luz é a interface, não um objeto.",
    "projecao": "Projeção: fragmentos soltos se organizam numa cena estável.",
    "realidade": "Realidade: montanha, água e céu permanecem no mesmo domínio.",
    "materia": "Matéria: a forma densa. A luz percorre o cristal e a pedra.",
    "cfq": "CFQ: as duas ondas de fase se aproximam até ficarem coerentes.",
    "mqc": "MQC: a matriz gira. Esferas são estados; fios dourados são acoplamentos.",
    "phi": "Φ: o núcleo abre a paisagem quando α, γ(Ψc) e κn3 se alinham.",
    "kappa": "κn3: as cascas externas são a dimensão n; o núcleo dourado é o espaço 3.",
    "eqep": "EQEP: o estado consciente percorre a espiral ao longo do tempo.",
    "sqp": "SQP: o ser projetado. A figura de luz não é um retrato empírico.",
    "holografia": "Holografia: a luz sai do volume e é lida na borda.",
    "p0": "P₀: um estado percorre o kernel. Os arcos são as transições esperadas.",
    "deltachi": "Δχ: as partes seguem separadas; a trança dourada é o ganho conjunto.",
    "epsilon": "ε: o campo ganha um viés dourado. Isso mede desvio, não consciência.",
    "energia": "Domínio energia: a corrente percorre a rede. Neste teste, ε ≈ 0.",
    "fmri": "Domínio fMRI: a atividade pulsa. O residual pequeno não é acoplamento EEG–QRNG.",
    "mobilidade": "Domínio mobilidade: os rastros são deslocamentos. Neste teste, ε ≈ 0.",
    "ecologia": "Domínio ecologia: as relações pulsam entre organismos e ambiente.",
    "proteina": "Domínio proteína: a hélice gira e mostra a forma dobrada. ε ≈ 0.",
    "eeg": "Domínio EEG: o traço é a atividade elétrica cerebral, um domínio só.",
    "rng": "Domínio RNG: o fluxo aleatório é o baseline, não uma prova de seleção.",
    "sincronizacao": "Sincronização: EEG e QRNG avançam no mesmo relógio.",
}

ALIASES = {
    "tsqp": "mqc",
    "p1": "cfq",
    "p2": "mqc",
    "p3": "holografia",
    "p5": "sqp",
    "cdr": "p0",
    "podiua": "i0",
    "eeg-publicacao": "sincronizacao",
}


def plate(name: str) -> np.ndarray:
    image = Image.open(IMG / f"termo-{name}.jpg").convert("RGB").resize((W, H), Image.Resampling.LANCZOS)
    return np.asarray(image).astype(np.float32)


def caption(frame: np.ndarray, text: str) -> np.ndarray:
    image = Image.fromarray(np.clip(frame, 0, 255).astype(np.uint8))
    draw = ImageDraw.Draw(image, "RGBA")
    draw.rectangle((0, H - 64, W, H), fill=(4, 10, 18, 210))
    draw.text((28, H - 44), text, font=FONT, fill=(236, 214, 164, 255))
    return np.asarray(image).astype(np.float32)


def bloom(base: np.ndarray, glow: np.ndarray) -> np.ndarray:
    blurred = np.asarray(
        Image.fromarray(np.clip(glow, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(7))
    ).astype(np.float32)
    return np.clip(base + glow * 0.55 + blurred * 0.85, 0, 255)


def undulate(src: np.ndarray, t: float, amp: float = 9.0, speed: float = 2.4) -> np.ndarray:
    yy, xx = np.mgrid[0:H, 0:W]
    shift = (amp * np.sin(xx / 78.0 + t * speed) + amp * 0.35 * np.sin(xx / 31.0 - t * 1.3)).astype(np.int32)
    return src[np.clip(yy + shift, 0, H - 1), xx]


def fib_sphere(count: int, radius: float) -> np.ndarray:
    pts = []
    golden = math.pi * (3 - math.sqrt(5))
    for i in range(count):
        y = 1 - (i / max(count - 1, 1)) * 2
        ring = math.sqrt(max(0.0, 1 - y * y))
        theta = golden * i
        pts.append((math.cos(theta) * ring * radius, y * radius, math.sin(theta) * ring * radius))
    return np.asarray(pts, dtype=np.float32)


def rotate(pts: np.ndarray, yaw: float, pitch: float) -> np.ndarray:
    cy, sy = math.cos(yaw), math.sin(yaw)
    cp, sp = math.cos(pitch), math.sin(pitch)
    x, y, z = pts[:, 0], pts[:, 1], pts[:, 2]
    x1 = x * cy + z * sy
    z1 = -x * sy + z * cy
    y1 = y * cp - z1 * sp
    z2 = y * sp + z1 * cp
    return np.stack([x1, y1, z2], axis=1)


def project(pts: np.ndarray, cx: float, cy: float, dist: float = 460.0, fov: float = 540.0):
    depth = pts[:, 2] + dist
    scale = fov / np.maximum(depth, 40)
    return cx + pts[:, 0] * scale, cy + pts[:, 1] * scale, scale, depth


MQC_OUTER = fib_sphere(72, 210)
MQC_INNER = fib_sphere(28, 96)
MQC_PTS = np.concatenate([MQC_OUTER, MQC_INNER])
MQC_EDGES = []
for i, point in enumerate(MQC_PTS):
    dist = np.linalg.norm(MQC_PTS - point, axis=1)
    for j in np.argsort(dist)[1:4]:
        if i < j:
            MQC_EDGES.append((i, int(j)))


def draw_lattice(t: float, backdrop: np.ndarray | None = None) -> np.ndarray:
    if backdrop is None:
        frame = np.zeros((H, W, 3), dtype=np.float32)
        frame[:] = (6, 12, 22)
    else:
        frame = backdrop * 0.42
    glow = np.zeros_like(frame)
    image = Image.fromarray(frame.astype(np.uint8))
    glow_im = Image.fromarray(glow.astype(np.uint8))
    draw = ImageDraw.Draw(image, "RGBA")
    gdraw = ImageDraw.Draw(glow_im, "RGBA")
    pts = rotate(MQC_PTS, t * 0.55, 0.38 + 0.08 * math.sin(t * 0.4))
    xs, ys, scales, depth = project(pts, W / 2, H / 2 - 12)
    order = np.argsort(depth)[::-1]
    for i, j in MQC_EDGES:
        alpha = int(70 + 90 * (1 - min(depth[i], depth[j]) / 700))
        draw.line((xs[i], ys[i], xs[j], ys[j]), fill=(228, 196, 120, alpha), width=2)
        phase = (t * 0.7 + i * 0.13) % 1
        px = xs[i] + (xs[j] - xs[i]) * phase
        py = ys[i] + (ys[j] - ys[i]) * phase
        gdraw.ellipse((px - 3, py - 3, px + 3, py + 3), fill=(255, 214, 120, 220))
    for i in order:
        radius = max(4.0, 11.0 * float(scales[i]))
        shade = 0.45 + 0.55 * (1 - float(depth[i]) / 700)
        color = (int(70 * shade), int(190 * shade), int(200 * shade), 235)
        draw.ellipse((xs[i] - radius, ys[i] - radius, xs[i] + radius, ys[i] + radius), fill=color)
        hx, hy = xs[i] - radius * 0.28, ys[i] - radius * 0.32
        draw.ellipse((hx - radius * 0.28, hy - radius * 0.22, hx + radius * 0.18, hy + radius * 0.16), fill=(230, 250, 255, 180))
        gdraw.ellipse((xs[i] - radius, ys[i] - radius, xs[i] + radius, ys[i] + radius), fill=(40, 140, 160, 90))
    frame = np.asarray(image).astype(np.float32)
    return bloom(frame, np.asarray(glow_im).astype(np.float32))


def draw_helix(t: float) -> np.ndarray:
    frame = np.zeros((H, W, 3), dtype=np.float32)
    frame[:] = (5, 10, 18)
    image = Image.fromarray(frame.astype(np.uint8))
    glow_im = Image.new("RGB", (W, H))
    draw = ImageDraw.Draw(image, "RGBA")
    gdraw = ImageDraw.Draw(glow_im, "RGBA")
    steps = 90
    left, right = [], []
    for i in range(steps):
        u = i / (steps - 1)
        ang = u * math.pi * 6 + t * 1.15
        z = (u - 0.5) * 460
        left.append((math.cos(ang) * 118, math.sin(ang) * 118, z))
        right.append((math.cos(ang + math.pi) * 118, math.sin(ang + math.pi) * 118, z))
    left = rotate(np.asarray(left, dtype=np.float32), 0.7, 0.45)
    right = rotate(np.asarray(right, dtype=np.float32), 0.7, 0.45)
    lx, ly, ls, ld = project(left, W / 2, H / 2 - 10, dist=640, fov=700)
    rx, ry, rs, rd = project(right, W / 2, H / 2 - 10, dist=640, fov=700)
    for i in range(steps - 1):
        draw.line((lx[i], ly[i], lx[i + 1], ly[i + 1]), fill=(90, 210, 214, 230), width=5)
        draw.line((rx[i], ry[i], rx[i + 1], ry[i + 1]), fill=(228, 190, 110, 230), width=5)
        gdraw.line((lx[i], ly[i], lx[i + 1], ly[i + 1]), fill=(40, 160, 170, 180), width=8)
        gdraw.line((rx[i], ry[i], rx[i + 1], ry[i + 1]), fill=(180, 140, 60, 160), width=8)
    for i in range(0, steps, 3):
        draw.line((lx[i], ly[i], rx[i], ry[i]), fill=(210, 220, 200, 160), width=2)
        for x, y, s, color in (
            (lx[i], ly[i], ls[i], (120, 230, 230, 240)),
            (rx[i], ry[i], rs[i], (240, 206, 130, 240)),
        ):
            r = max(3.5, 7.0 * float(s))
            draw.ellipse((x - r, y - r, x + r, y + r), fill=color)
    return bloom(np.asarray(image).astype(np.float32), np.asarray(glow_im).astype(np.float32))


def draw_shells(t: float) -> np.ndarray:
    frame = np.zeros((H, W, 3), dtype=np.float32)
    frame[:] = (6, 10, 20)
    image = Image.fromarray(frame.astype(np.uint8))
    draw = ImageDraw.Draw(image, "RGBA")
    cx, cy = W / 2, H / 2 - 16
    for shell, radius in enumerate((78, 128, 182, 236)):
        yaw = t * (0.45 + shell * 0.12)
        color = (228, 196, 120, 210) if shell == 0 else (130, 200, 214, 170)
        for axis in range(3):
            pts = []
            for i in range(72):
                ang = i / 72 * math.pi * 2
                if axis == 0:
                    pts.append((0.0, math.cos(ang) * radius, math.sin(ang) * radius))
                elif axis == 1:
                    pts.append((math.cos(ang) * radius, 0.0, math.sin(ang) * radius))
                else:
                    pts.append((math.cos(ang) * radius, math.sin(ang) * radius, 0.0))
            pts = rotate(np.asarray(pts, dtype=np.float32), yaw + axis * 0.4, 0.55)
            xs, ys, _, _depth = project(pts, cx, cy, dist=560, fov=520)
            for i in range(len(pts)):
                j = (i + 1) % len(pts)
                draw.line((xs[i], ys[i], xs[j], ys[j]), fill=color, width=2)
    pulse = 18 + 4 * math.sin(t * 3)
    draw.ellipse((cx - pulse, cy - pulse, cx + pulse, cy + pulse), fill=(236, 196, 96, 240))
    draw.text((cx - 210, 36), "cascas n", font=FONT_SM, fill=(170, 210, 220, 230))
    draw.text((cx + 120, cy + 28), "espaço 3", font=FONT_SM, fill=(236, 214, 164, 240))
    return np.asarray(image).astype(np.float32)


def draw_phase(t: float, photo: np.ndarray) -> np.ndarray:
    lock = min(1.0, t / 4.2)
    frame = photo * (0.55 + 0.2 * lock)
    image = Image.fromarray(np.clip(frame, 0, 255).astype(np.uint8))
    draw = ImageDraw.Draw(image, "RGBA")
    for band, color in enumerate(((228, 186, 96, 200), (110, 214, 214, 200))):
        pts = []
        for x in range(40, W - 40, 6):
            side = -1 if band == 0 else 1
            drift = (1 - lock) * side * 46
            y = 250 + drift + math.sin(x / 70 + t * 2.2 + band * (1 - lock) * 2.4) * (36 + band * 8)
            pts.append((x, y))
        draw.line(pts, fill=color, width=3)
    label = "fase aberta" if lock < 0.85 else "fase coerente"
    draw.text((40, 36), label, font=SERIF, fill=(236, 214, 164, 240))
    return np.asarray(image).astype(np.float32)


def eeg_sample(t: float, channel: int) -> float:
    return (
        math.sin(t * (7.5 + channel) + channel) * 0.55
        + math.sin(t * (13.0 + channel * 0.4)) * 0.25
        + math.sin(t * 3.1 + channel * 1.7) * 0.2
    )


def draw_sync(t: float, photo: np.ndarray) -> np.ndarray:
    frame = photo * 0.42
    image = Image.fromarray(np.clip(frame, 0, 255).astype(np.uint8))
    draw = ImageDraw.Draw(image, "RGBA")
    draw.rounded_rectangle((36, 70, 430, 430), radius=18, fill=(6, 14, 24, 210))
    draw.rounded_rectangle((850, 70, 1244, 430), radius=18, fill=(6, 14, 24, 210))
    draw.text((56, 86), "EEG", font=SERIF, fill=(150, 220, 220, 255))
    draw.text((872, 86), "QRNG", font=SERIF, fill=(236, 214, 164, 255))
    for ch in range(4):
        pts = []
        base = 160 + ch * 62
        for x in range(56, 410, 3):
            sample_t = t * 2.4 + (410 - x) / 70
            pts.append((x, base - eeg_sample(sample_t, ch) * 18))
        draw.line(pts, fill=(120, 214, 214, 230), width=2)
    bits = []
    for i in range(18):
        bit_t = int((t * 8) + i)
        bit = ((bit_t * 2654435761) >> 13) & 1
        bits.append(bit)
        x = 880 + (i % 6) * 56
        y = 160 + (i // 6) * 70
        color = (236, 196, 96, 240) if bit else (70, 110, 130, 220)
        draw.rounded_rectangle((x, y, x + 42, y + 42), radius=8, fill=color)
        draw.text((x + 14, y + 10), str(bit), font=FONT, fill=(8, 14, 22, 255))
    ms = int(t * 1000) % 1000
    sec = int(t) % 60
    clock = f"00:00:{sec:02d}.{ms:03d}"
    draw.rounded_rectangle((470, 150, 810, 280), radius=20, fill=(8, 16, 28, 230), outline=(228, 196, 120, 220), width=2)
    draw.text((508, 188), clock, font=SERIF, fill=(236, 214, 164, 255))
    draw.text((548, 232), "mesmo relógio", font=FONT_SM, fill=(170, 210, 220, 240))
    draw.line((430, 250, 470, 220), fill=(228, 196, 120, 200), width=2)
    draw.line((810, 220, 850, 250), fill=(228, 196, 120, 200), width=2)
    draw.rectangle((80, 470, 1200, 478), fill=(40, 60, 80, 255))
    cursor = 80 + (t / SECONDS) * 1120
    draw.rectangle((80, 470, cursor, 478), fill=(228, 196, 120, 255))
    draw.text((80, 492), "linha do tempo compartilhada", font=FONT_SM, fill=(200, 210, 220, 230))
    return np.asarray(image).astype(np.float32)


def draw_eeg(t: float, photo: np.ndarray) -> np.ndarray:
    frame = photo * 0.38
    image = Image.fromarray(np.clip(frame, 0, 255).astype(np.uint8))
    draw = ImageDraw.Draw(image, "RGBA")
    draw.rounded_rectangle((70, 80, 1210, 560), radius=20, fill=(5, 12, 20, 220))
    for ch in range(6):
        pts = []
        base = 140 + ch * 68
        draw.text((90, base - 28), f"canal {ch + 1}", font=FONT_SM, fill=(150, 190, 200, 220))
        for x in range(180, 1180, 3):
            sample_t = t * 2.6 + (1180 - x) / 64
            pts.append((x, base - eeg_sample(sample_t, ch) * 16))
        draw.line(pts, fill=(126, 214, 210, 235), width=2)
    return np.asarray(image).astype(np.float32)


def draw_rng(t: float, photo: np.ndarray) -> np.ndarray:
    frame = photo * 0.55
    image = Image.fromarray(np.clip(frame, 0, 255).astype(np.uint8))
    draw = ImageDraw.Draw(image, "RGBA")
    rng = np.random.default_rng(7)
    origin = (860, 340)
    for i in range(70):
        age = (t * 0.8 + i * 0.07) % 1.6
        ang = rng.normal(0, 0.28) + (i % 5) * 0.01
        dist = age * 280
        x = origin[0] + math.cos(ang) * dist
        y = origin[1] + math.sin(ang) * dist * 0.55
        r = 2 + (i % 3)
        draw.ellipse((x - r, y - r, x + r, y + r), fill=(140, 230, 220, 200))
    draw.text((48, 40), "baseline aleatório", font=SERIF, fill=(236, 214, 164, 240))
    return np.asarray(image).astype(np.float32)


def pulse_bright(photo: np.ndarray, t: float, thresh: float = 150) -> np.ndarray:
    lum = photo.max(axis=2)
    mask = lum > thresh
    yy, xx = np.mgrid[0:H, 0:W]
    wave = 0.72 + 0.55 * (0.5 + 0.5 * np.sin((xx + yy) / 36.0 - t * 5.0))
    out = photo.copy()
    out[mask] = np.clip(out[mask] * wave[mask, None], 0, 255)
    return out


def draw_p0(t: float, photo: np.ndarray) -> np.ndarray:
    frame = np.zeros_like(photo)
    frame[:] = (5, 10, 18)
    image = Image.fromarray(np.clip(frame, 0, 255).astype(np.uint8))
    draw = ImageDraw.Draw(image, "RGBA")
    nodes = 7
    xs = [140 + i * 160 for i in range(nodes)]
    y = 390
    step = int(t * 1.6) % nodes
    frac = (t * 1.6) % 1
    for i in range(nodes - 1):
        draw.arc((xs[i], y - 90, xs[i + 1], y + 20), 200, 340, fill=(90, 180, 190, 160), width=2)
    for i, x in enumerate(xs):
        draw.ellipse((x - 16, y - 16, x + 16, y + 16), fill=(80, 200, 206, 230))
    x = xs[step] + (xs[min(step + 1, nodes - 1)] - xs[step]) * frac
    draw.ellipse((x - 10, y - 78, x + 10, y - 58), fill=(240, 206, 120, 255))
    draw.text((48, 40), "kernel fixado antes do teste", font=SERIF, fill=(236, 214, 164, 240))
    return np.asarray(image).astype(np.float32)


def draw_braid(t: float) -> np.ndarray:
    frame = np.zeros((H, W, 3), dtype=np.float32)
    frame[:] = (6, 12, 20)
    image = Image.fromarray(frame.astype(np.uint8))
    draw = ImageDraw.Draw(image, "RGBA")
    for strand, color in enumerate(((110, 200, 206, 220), (150, 180, 190, 200), (228, 196, 120, 230))):
        pts = []
        for x in range(60, W - 60, 5):
            sep = max(0.0, 1 - x / 700)
            y = 300 + math.sin(x / 50 + t * 2 + strand) * (18 + sep * 70) + (strand - 1) * sep * 50
            if strand == 2 and x > 640:
                y = 300 + math.sin(x / 42 + t * 2.4) * 22
            pts.append((x, y))
        draw.line(pts, fill=color, width=4 if strand == 2 else 3)
    draw.text((48, 40), "partes", font=SERIF, fill=(160, 210, 214, 240))
    draw.text((900, 40), "transição conjunta", font=SERIF, fill=(236, 214, 164, 240))
    return np.asarray(image).astype(np.float32)


def draw_bias(t: float) -> np.ndarray:
    frame = np.zeros((H, W, 3), dtype=np.float32)
    frame[:] = (6, 12, 20)
    image = Image.fromarray(frame.astype(np.uint8))
    draw = ImageDraw.Draw(image, "RGBA")
    bias = min(1.0, t / 5.0)
    rng = np.random.default_rng(3)
    for i in range(160):
        x = (rng.random() * W + t * (20 + bias * 40) + i) % W
        y = (rng.random() * (H - 90) + math.sin(t + i) * 8) % (H - 90)
        color = (int(90 + 140 * bias), int(190 - 40 * bias), int(200 - 90 * bias), 210)
        draw.ellipse((x, y, x + 5, y + 5), fill=color)
    draw.text((48, 36), "H0  ε = 0" if bias < 0.45 else "desvio relativo a P₀", font=SERIF, fill=(236, 214, 164, 240))
    return np.asarray(image).astype(np.float32)


def draw_spiral(t: float) -> np.ndarray:
    frame = np.zeros((H, W, 3), dtype=np.float32)
    frame[:] = (6, 10, 18)
    image = Image.fromarray(frame.astype(np.uint8))
    draw = ImageDraw.Draw(image, "RGBA")
    pts = []
    for i in range(220):
        u = i / 219
        ang = u * math.pi * 8 + t * 0.8
        rad = 20 + u * 230
        pts.append((W / 2 + math.cos(ang) * rad, H / 2 - 10 + math.sin(ang) * rad * 0.62))
    draw.line(pts, fill=(120, 210, 210, 220), width=3)
    head = pts[int((t / SECONDS) * (len(pts) - 1))]
    draw.ellipse((head[0] - 9, head[1] - 9, head[0] + 9, head[1] + 9), fill=(240, 206, 120, 255))
    return np.asarray(image).astype(np.float32)


def draw_project(t: float, photo: np.ndarray) -> np.ndarray:
    frame = photo * 0.62
    image = Image.fromarray(np.clip(frame, 0, 255).astype(np.uint8))
    draw = ImageDraw.Draw(image, "RGBA")
    for i in range(16):
        phase = (t * 0.35 + i / 16) % 1
        x = 180 + phase * 860
        y = 180 + math.sin(i + t) * 70 + phase * 40
        draw.ellipse((x - 4, y - 4, x + 4, y + 4), fill=(240, 210, 130, 230))
        draw.line((180, 250, x, y), fill=(120, 200, 200, 70), width=1)
    draw.rectangle((1080, 80, 1100, 560), fill=(228, 196, 120, int(80 + 120 * (0.5 + 0.5 * math.sin(t * 2)))))
    draw.text((48, 36), "bulk", font=SERIF, fill=(150, 214, 214, 240))
    draw.text((1040, 36), "borda", font=SERIF, fill=(236, 214, 164, 240))
    return np.asarray(image).astype(np.float32)


def assemble(photo: np.ndarray, t: float) -> np.ndarray:
    progress = min(1.0, t / 4.5)
    rng = np.random.default_rng(11)
    frame = np.zeros_like(photo)
    frame[:] = (5, 10, 16)
    tile = 40
    for y in range(0, H, tile):
        for x in range(0, W, tile):
            ox = int((1 - progress) * rng.integers(-180, 180))
            oy = int((1 - progress) * rng.integers(-120, 120))
            sx, sy = min(W - tile, max(0, x + ox)), min(H - tile, max(0, y + oy))
            frame[y : y + tile, x : x + tile] = photo[sy : sy + tile, sx : sx + tile]
    return frame * (0.55 + 0.45 * progress) + photo * (0.45 * progress)


def render_term(name: str, t: float, photos: dict[str, np.ndarray]) -> np.ndarray:
    photo = photos[name]
    if name == "mqc":
        enter = min(1.0, max(0.0, (t - 1.1) / 1.2))
        live = pulse_bright(photo, t, 145)
        lattice = draw_lattice(t, photo)
        return live * (1 - enter) + lattice * enter
    if name == "proteina":
        enter = min(1.0, max(0.0, (t - 0.8) / 1.0))
        return photo * (1 - enter) + draw_helix(t) * enter
    if name == "kappa":
        return draw_shells(t)
    if name == "cfq":
        return draw_phase(t, photo)
    if name == "sincronizacao":
        return draw_sync(t, photo)
    if name == "eeg":
        return draw_eeg(t, photo)
    if name == "rng":
        return draw_rng(t, photo)
    if name == "p0":
        return draw_p0(t, photo)
    if name == "deltachi":
        return draw_braid(t)
    if name == "epsilon":
        return draw_bias(t)
    if name == "eqep":
        return draw_spiral(t)
    if name == "holografia":
        return draw_project(t, photo)
    if name == "i0":
        return undulate(photo, t, amp=14, speed=1.8)
    if name == "projecao":
        return assemble(photo, t)
    if name == "phi":
        reveal = min(1.0, t / 4.0)
        yy, xx = np.mgrid[0:H, 0:W]
        radius = 40 + reveal * 620
        mask = np.clip((radius - np.hypot(xx - W / 2, yy - H / 2)) / 80, 0, 1)[..., None]
        dark = photo * 0.15
        return dark * (1 - mask) + photo * mask
    if name == "consciencia":
        wave = undulate(photo, t, amp=6, speed=1.4)
        return wave
    if name in {"energia", "fmri", "mobilidade", "ecologia", "materia", "realidade", "sqp"}:
        return pulse_bright(undulate(photo, t, amp=3.5, speed=1.1), t, 135 if name != "realidade" else 170)
    return undulate(photo, t)


def encode(path: Path, frames) -> None:
    proc = subprocess.Popen(
        [
            "ffmpeg", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
            "-i", "-", "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "19", "-movflags", "+faststart",
            str(path),
        ],
        stdin=subprocess.PIPE,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    assert proc.stdin is not None
    for frame in frames:
        proc.stdin.write(np.clip(frame, 0, 255).astype(np.uint8).tobytes())
    proc.stdin.close()
    if proc.wait() != 0:
        raise SystemExit(f"ffmpeg falhou em {path}")


def term_frames(name: str, photos: dict[str, np.ndarray]):
    for i in range(FRAMES):
        t = i / FPS
        yield caption(render_term(name, t, photos), CAPTIONS[name])


def cruzada_frames(photos: dict[str, np.ndarray]):
    domains = ["energia", "fmri", "mobilidade", "ecologia", "proteina", "eeg", "rng"]
    per = FRAMES // len(domains)
    for index, name in enumerate(domains):
        count = per if index < len(domains) - 1 else FRAMES - per * (len(domains) - 1)
        for i in range(count):
            t = i / FPS
            text = f"Validação cruzada · {CAPTIONS[name]}"
            yield caption(render_term(name, t + index, photos), text)


def p4_frames(photos: dict[str, np.ndarray]):
    for i in range(FRAMES):
        t = i / FPS
        lattice = draw_lattice(t * 0.8, photos["mqc"])
        opened = render_term("phi", t, photos)
        mix = min(1.0, t / 3.5)
        frame = lattice * (1 - mix) + opened * mix
        yield caption(frame, "P4: o campo gira e a projeção se abre. É uma figura da hipótese, não uma medida.")


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    names = list(CAPTIONS)
    photos = {name: plate(name) for name in names}
    for name in names:
        print(f"render {name}", flush=True)
        encode(OUT / f"{name}.mp4", term_frames(name, photos))
    print("render cruzada", flush=True)
    encode(OUT / "cruzada.mp4", cruzada_frames(photos))
    print("render p4", flush=True)
    encode(OUT / "p4.mp4", p4_frames(photos))
    for alias, source in ALIASES.items():
        if alias == "eeg-publicacao":
            continue
        (OUT / f"{alias}.mp4").write_bytes((OUT / f"{source}.mp4").read_bytes())
    keep = ROOT.parent / "media" / "videos"
    keep.mkdir(parents=True, exist_ok=True)
    for src in OUT.glob("*.mp4"):
        (keep / src.name).write_bytes(src.read_bytes())
    print("ok", flush=True)


if __name__ == "__main__":
    main()
