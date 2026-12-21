#!/usr/bin/env python3
"""Vídeos curtos dos termos novos: cada cena mostra o conceito, não um movimento decorativo."""

from __future__ import annotations

import math
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "__cursor" / "assets" / "video"
KEEP = ROOT.parent / "media" / "videos"
W, H, FPS = 1280, 720, 24
FONT = ImageFont.truetype("/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf", 26)
TITLE = ImageFont.truetype("/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf", 30)
GOLD = (228, 196, 138)
TEAL = (127, 208, 214)
INK = (7, 16, 24)

PROTECTED = {"tsqp.mp4", "cdr.mp4", "podiua.mp4"}

SCENES = {
    "tsqp": (11, "TSQP", "Modelo conceitual. Não é entidade observada.", "components"),
    "ontoquantica": (10, "Projeção ontoquântica", "O estado original e a projeção permanecem distintos.", "project"),
    "pcd": (9, "Ponto de coerência dimensional", "Região de compatibilidade, não partícula.", "pcd"),
    "erhq": (10, "ERHQ", "Correspondência proposta. Não é mecanismo comprovado.", "bulk"),
    "colinearidade": (8, "Co-linearidade ontológica", "Alinhamento não torna as estruturas idênticas.", "align"),
    "alfa": (8, "Intencionalidade α(t)", "Parâmetro teórico. Não é força física.", "curve"),
    "gama": (9, "Coerência γ(Ψc)", "Representação matemática da variável.", "waves"),
    "psic": (8, "Estado consciente Ψc", "Notação de estado, não imagem da consciência.", "vector"),
    "psin": (9, "Ψn e Ψ3", "A vista 3D é uma projeção didática.", "project"),
    "pc": (9, "Operador Pc", "Formalismo proposto: entrada, operação, saída.", "operator"),
    "projetado": (8, "Estado projetado", "Entrada, operação e resultado.", "operator"),
    "superposicao": (9, "Superposição", "Combinação linear, não mistura estatística.", "vector"),
    "hilbert": (8, "Espaço de Hilbert", "Projeção didática de um espaço matemático.", "vector"),
    "hcp": (11, "HCP", "Extensão proposta pela TSQP.", "bulk"),
    "bulk": (8, "Bulk", "Domínio volumétrico didático.", "bulk"),
    "boundary": (8, "Boundary", "A fronteira delimita o bulk.", "bulk"),
    "adscft": (11, "AdS/CFT", "Formalismo estabelecido, separado da HCP.", "bulk"),
    "operador-ontoquantico": (9, "Operador ontoquântico", "Distinto da projeção P da PODIUA.", "operator"),
    "cdr": (11, "CDR", "P0 e Pε. Dados sintéticos de demonstração.", "split"),
    "kernel": (9, "Kernel de referência", "Transições ilustrativas de P0.", "bars"),
    "pe": (9, "Kernel reponderado", "ε altera as probabilidades; a soma permanece 1.", "bars"),
    "chi": (8, "Integração χ", "Dependência estatística, não consciência.", "network"),
    "estado": (8, "Estado It", "Sequência de estados discretos.", "steps"),
    "kl": (8, "Divergência KL", "As distribuições se afastam e a divergência cresce.", "split"),
    "minima": (9, "Mínima intervenção", "A alternativa se afasta só o necessário.", "close"),
    "markov": (9, "Kernel de Markov", "Trajetória ilustrativa entre estados.", "network"),
    "h1": (8, "Hipótese H1", "Hipótese testada, não resultado confirmado.", "split"),
    "mda": (10, "MDA", "As camadas do procedimento se organizam.", "layers"),
    "identificabilidade": (9, "Identificabilidade", "Distribuições separáveis e depois quase iguais.", "split"),
    "mdl": (8, "MDL", "Descrição curta, excessiva e intermediária.", "layers"),
    "priors": (8, "Priors", "A prior se atualiza e produz a posterior.", "close"),
    "controle": (8, "Controle negativo", "O controle permanece sem o efeito. Dados sintéticos.", "bars"),
    "surrogate": (9, "Surrogate", "Série substituta, não aquisição experimental.", "waves"),
    "adversarial": (9, "Baseline adversarial", "O baseline mais forte absorve o residual.", "close"),
    "oos": (8, "Validação fora da amostra", "Treino e teste permanecem separados.", "splitbars"),
    "injectability": (10, "Injectabilidade", "Efeito sintético inserido e recuperado.", "bars"),
    "suficiencia": (9, "Suficiência estrutural", "O kernel ampliado absorve o residual.", "bars"),
    "degenerescencia": (8, "Degenerescência", "Modelos diferentes, distribuições quase iguais.", "close"),
    "falsificabilidade": (11, "Falsificabilidade", "A hipótese admite um teste em que falha.", "steps"),
}


def gauss(u, mu, sigma):
    z = (u - mu) / sigma
    return math.exp(-0.5 * z * z)


def plot(draw, fn, color, top=160, bottom=560):
    points = []
    for i in range(180):
        u = i / 179
        points.append((70 + u * 1140, bottom - fn(u) * (bottom - top)))
    draw.line(points, fill=color, width=4)


def draw_scene(kind: str, t: float, seconds: float) -> Image.Image:
    image = Image.new("RGB", (W, H), INK)
    draw = ImageDraw.Draw(image)
    u = t / seconds
    if kind == "split":
        plot(draw, lambda x: gauss(x, 0.36, 0.1), TEAL)
        plot(draw, lambda x: gauss(x, 0.36 + 0.28 * u, 0.11), GOLD)
    elif kind == "close":
        plot(draw, lambda x: gauss(x, 0.42, 0.1), TEAL)
        plot(draw, lambda x: gauss(x, 0.42 + 0.22 * (1 - u), 0.11), GOLD)
    elif kind == "curve":
        plot(draw, lambda x: 0.25 + 0.5 * (0.5 + 0.5 * math.sin(x * 6 + u * 4)), GOLD)
    elif kind == "waves":
        coh = u
        for i in range(4):
            plot(draw, lambda x, i=i: 0.5 + 0.16 * math.sin(x * 16 + i * (1 - coh) * 2), GOLD if i % 2 else TEAL, 140, 580)
    elif kind == "bars":
        values = [0.15 + 0.2 * math.sin(u * 3 + i) ** 2 for i in range(6)]
        total = sum(values)
        for i, value in enumerate(values):
            height = int((value / total) * 360)
            draw.rectangle((160 + i * 150, 560 - height, 250 + i * 150, 560), fill=GOLD if i % 2 else TEAL)
    elif kind == "splitbars":
        draw.rectangle((80, 180, 760, 540), outline=TEAL, width=4)
        draw.rectangle((820, 180, 1200, 540), outline=GOLD, width=4)
        draw.text((340, 330), "treino", font=TITLE, fill=TEAL)
        draw.text((940, 330), "teste", font=TITLE, fill=GOLD)
    elif kind == "network":
        nodes = [(220, 220), (640, 160), (1040, 240), (640, 500)]
        lit = int(u * 4)
        for i, (x, y) in enumerate(nodes):
            if i:
                draw.line((nodes[i - 1][0], nodes[i - 1][1], x, y), fill=GOLD if i <= lit else TEAL, width=4)
            draw.ellipse((x - 28, y - 28, x + 28, y + 28), outline=GOLD if i <= lit else TEAL, width=4)
    elif kind == "steps":
        step = min(3, int(u * 4))
        for i in range(4):
            x = 120 + i * 280
            draw.rounded_rectangle((x, 250, x + 180, 430), radius=16, outline=GOLD if i == step else TEAL, width=4)
    elif kind == "layers":
        shown = 1 + int(u * 5)
        for i in range(shown):
            draw.rounded_rectangle((340, 120 + i * 85, 940, 185 + i * 85), radius=12, outline=GOLD if i % 2 == 0 else TEAL, width=3)
    elif kind == "components":
        labels = ["estado", "CFQ", "projeção", "projetado"]
        shown = 1 + int(u * 3)
        for i, label in enumerate(labels[:shown]):
            x = 80 + i * 300
            draw.rounded_rectangle((x, 260, x + 220, 420), radius=16, outline=GOLD, width=3)
            draw.text((x + 30, 320), label, font=FONT, fill=GOLD)
    elif kind == "project":
        draw.rectangle((120, 180, 420, 500), outline=GOLD, width=4)
        draw.polygon([(760, 220), (1120, 360), (760, 500)], outline=TEAL)
        draw.line((420, 340, 760, 360), fill=GOLD, width=3)
    elif kind == "pcd":
        gap = int(220 - 120 * u)
        draw.rectangle((640 - gap - 160, 220, 640 - gap, 500), outline=GOLD, width=4)
        draw.ellipse((640 + gap, 220, 640 + gap + 280, 500), outline=TEAL, width=4)
        draw.text((590, 330), "κ", font=TITLE, fill=GOLD)
        draw.text((618, 348), "n3", font=FONT, fill=GOLD)
    elif kind == "align":
        for i in range(4):
            tilt = int((1 - u) * (i - 1.5) * 40)
            draw.line((140, 180 + i * 110 + tilt, 1140, 180 + i * 110 - tilt), fill=GOLD if i % 2 else TEAL, width=5)
    elif kind == "vector":
        ang = u * math.pi
        draw.line((200, 520, 200 + math.cos(ang) * 420, 520 - math.sin(ang) * 280), fill=GOLD, width=5)
        draw.line((200, 520, 620, 520), fill=TEAL, width=3)
        draw.line((200, 520, 200, 160), fill=TEAL, width=3)
    elif kind == "operator":
        draw.rounded_rectangle((80, 240, 360, 460), radius=16, outline=GOLD, width=4)
        draw.rounded_rectangle((520, 260, 760, 440), radius=16, outline=TEAL, width=4)
        if u > 0.55:
            draw.rounded_rectangle((920, 240, 1200, 460), radius=16, outline=GOLD, width=4)
        draw.text((140, 330), "entrada", font=FONT, fill=GOLD)
        draw.text((590, 330), "operador", font=FONT, fill=TEAL)
        if u > 0.55:
            draw.text((980, 330), "saída", font=FONT, fill=GOLD)
    elif kind == "bulk":
        draw.ellipse((180, 180, 620, 540), outline=TEAL, width=4)
        draw.ellipse((860, 160, 1040, 560), outline=GOLD, width=4)
        y = 220 + int(u * 280)
        draw.ellipse((980, y, 1000, y + 20), fill=GOLD)
    return image


def encode(path: Path, frames) -> None:
    proc = subprocess.Popen(
        ["ffmpeg", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
         "-i", "-", "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "22", "-movflags", "+faststart", str(path)],
        stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    assert proc.stdin is not None
    for frame in frames:
        proc.stdin.write(np.asarray(frame).tobytes())
    proc.stdin.close()
    if proc.wait() != 0:
        raise SystemExit(path)


def video_name(term_id: str) -> str:
    if term_id == "tsqp":
        return "tsqp-termo.mp4"
    if term_id == "cdr":
        return "cdr-termo.mp4"
    return f"{term_id}.mp4"


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    KEEP.mkdir(parents=True, exist_ok=True)
    for term_id, (seconds, title, caption, kind) in SCENES.items():
        name = video_name(term_id)
        if name in PROTECTED:
            raise SystemExit(name)
        print("render", term_id, flush=True)
        frames = []
        for i in range(int(FPS * seconds)):
            image = draw_scene(kind, i / FPS, seconds)
            draw = ImageDraw.Draw(image)
            draw.rectangle((0, 0, W, 56), fill=(4, 10, 18))
            draw.text((24, 12), title, font=TITLE, fill=GOLD)
            draw.rectangle((0, H - 58, W, H), fill=(4, 10, 18))
            draw.text((24, H - 42), caption, font=FONT, fill=GOLD)
            frames.append(image)
        dest = OUT / name
        encode(dest, frames)
        (KEEP / name).write_bytes(dest.read_bytes())
    print("ok", len(SCENES), flush=True)


if __name__ == "__main__":
    main()
