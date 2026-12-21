#!/usr/bin/env python3
"""Corrige notação e refaz vídeos que a revisão encontrou fora da especificação."""

from __future__ import annotations

import math
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
ASSETS = ROOT / "atlas" / "assets" / "termos"
VIDEOS = ROOT / "media" / "videos"
SERIF = "/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf"
SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
W, H, FPS = 1280, 720, 12
BG = (7, 16, 28)
GOLD = (228, 196, 138)
TEAL = (127, 208, 214)
INK = (232, 236, 240)
MUTED = (168, 184, 196)


def serif(size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(SERIF, size)


def sans(size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(SANS, size)


def save_webp(im: Image.Image, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.convert("RGB").save(dest, "WEBP", quality=90)


def math_line(draw: ImageDraw.ImageDraw, x: int, y: int, parts: list[tuple[str, str]], size: int, fill=GOLD) -> int:
    base = serif(size)
    sub = serif(max(14, int(size * 0.55)))
    cursor = x
    for text, kind in parts:
        use = sub if kind == "sub" else base
        draw.text((cursor, y + (size * 0.42 if kind == "sub" else 0)), text, font=use, fill=fill)
        cursor += int(draw.textlength(text, font=use)) + (1 if kind == "sub" else 2)
    return cursor


def eqp_parts() -> list[tuple[str, str]]:
    return [
        ("φ = α × γ(Ψ", "base"), ("c", "sub"), (") × κ", "base"), ("n3", "sub"),
        ("(Ψ", "base"), ("n", "sub"), (", Ψ", "base"), ("3", "sub"), (")", "base"),
    ]


def fix_images() -> None:
    phi = Image.new("RGB", (1280, 720), BG)
    d = ImageDraw.Draw(phi)
    d.text((48, 36), "Grau de manifestação fenomenológica", font=sans(28), fill=GOLD)
    math_line(d, 250, 118, eqp_parts(), 40, INK)
    cards = [
        (70, [("α", "base")], "intencionalidade"),
        (470, [("γ(Ψ", "base"), ("c", "sub"), (")", "base")], "coerência consciente"),
        (870, [("κ", "base"), ("n3", "sub")], "coerência dimensional"),
    ]
    for x0, parts, label in cards:
        d.rounded_rectangle((x0, 250, x0 + 340, 470), radius=16, outline=TEAL, width=2)
        math_line(d, x0 + 110, 300, parts, 36, GOLD)
        d.text((x0 + 36, 390), label, font=sans(22), fill=INK)
    d.text((70, 520), "escala demonstrativa de φ", font=sans(22), fill=TEAL)
    d.rounded_rectangle((70, 560, 1210, 600), radius=8, outline=TEAL, width=2)
    d.rectangle((72, 562, 620, 598), fill=GOLD)
    d.text((70, 630), "φ não é energia, luz física nem quantidade de consciência medida.", font=sans(22), fill=INK)
    save_webp(phi, ASSETS / "tsqp" / "phi" / "imagem.webp")

    eqep = Image.new("RGB", (1280, 720), BG)
    d = ImageDraw.Draw(eqep)
    d.text((48, 36), "Equação da evolução consciente projetada", font=sans(28), fill=GOLD)
    math_line(
        d, 180, 120,
        [
            ("iℏ  ∂Ψ", "base"), ("c", "sub"), ("/∂t  =  [H", "base"), ("0", "sub"),
            (" + P", "base"), ("c", "sub"), ("(α, γ, κ)] Ψ", "base"), ("c", "sub"),
        ],
        36, GOLD,
    )
    math_line(d, 70, 220, [("H", "base"), ("0", "sub"), ("   evolução de referência", "base")], 26, TEAL)
    math_line(d, 70, 268, [("P", "base"), ("c", "sub"), ("   contribuição projetiva proposta", "base")], 26, GOLD)
    d.line((80, 560, 1200, 560), fill=TEAL, width=2)
    pts_a, pts_b = [], []
    for i in range(80):
        x = 80 + i * 14
        pts_a.append((x, 430 + math.sin(i * 0.16) * 46))
        pts_b.append((x, 430 + math.sin(i * 0.16) * 46 + math.sin(i * 0.09) * 28))
    d.line(pts_a, fill=TEAL, width=3)
    d.line(pts_b, fill=GOLD, width=3)
    d.text((1160, 572), "t", font=sans(22), fill=MUTED)
    d.text((70, 640), "Formulação proposta. A comparação de trajetórias não é confirmação experimental.", font=sans(22), fill=INK)
    save_webp(eqep, ASSETS / "tsqp" / "eqep" / "imagem.webp")

    for term, box, xy, size in (
        ("kappa", (520, 630, 780, 710), (575, 648), 36),
        ("pcd", (490, 292, 790, 408), (545, 318), 48),
    ):
        im = Image.open(ASSETS / "tsqp" / term / "imagem.webp").convert("RGB")
        d = ImageDraw.Draw(im)
        d.rounded_rectangle(box, radius=12, fill=BG)
        math_line(d, xy[0], xy[1], [("κ", "base"), ("n3", "sub")], size, GOLD)
        save_webp(im, ASSETS / "tsqp" / term / "imagem.webp")

    pc = Image.open(ASSETS / "tsqp" / "pc" / "imagem.webp").convert("RGB")
    d = ImageDraw.Draw(pc)
    d.rectangle((0, 620, 1280, 720), fill=BG)
    math_line(d, 70, 648, [("|Ψ", "base"), ("MQC", "sub"), ("⟩", "base")], 28, TEAL)
    math_line(d, 590, 648, [("P", "base"), ("c", "sub")], 28, GOLD)
    d.text((1080, 652), "|φ⟩", font=serif(28), fill=TEAL)
    save_webp(pc, ASSETS / "tsqp" / "pc" / "imagem.webp")

    tsqp = Image.open(ASSETS / "tsqp" / "tsqp" / "imagem.webp").convert("RGB")
    d = ImageDraw.Draw(tsqp)
    d.rectangle((0, 640, 1280, 720), fill=BG)
    labels = ["estado informacional", "CFQ proposta", "estrutura de projeção", "manifestação observável"]
    for i, label in enumerate(labels):
        d.text((40 + i * 310, 662), label, font=sans(20), fill=GOLD if i % 2 == 0 else TEAL)
    save_webp(tsqp, ASSETS / "tsqp" / "tsqp" / "imagem.webp")

    energia = Image.open(ASSETS / "cdr" / "energia" / "imagem.webp").convert("RGB")
    d = ImageDraw.Draw(energia)
    d.rounded_rectangle((860, 28, 1248, 250), radius=12, fill=(8, 16, 28), outline=TEAL, width=2)
    math_line(d, 880, 42, [("P", "base"), ("0", "sub"), ("  kernel de referência", "base")], 22, GOLD)
    vals = [["0.10", "0.50", "0.30"], ["0.20", "0.20", "0.40"], ["0.40", "0.10", "0.10"]]
    for r, row in enumerate(vals):
        for c, val in enumerate(row):
            d.text((900 + c * 100, 100 + r * 42), val, font=sans(20), fill=INK)
    d.text((880, 214), "ilustrativo · relativo ao kernel", font=sans(16), fill=MUTED)
    save_webp(energia, ASSETS / "cdr" / "energia" / "imagem.webp")

    dep = Image.open(ASSETS / "podiua" / "dependencia" / "imagem.webp").convert("RGB")
    d = ImageDraw.Draw(dep)
    d.rectangle((0, 668, 1280, 720), fill=BG)
    math_line(d, 40, 676, [("I", "base"), ("0", "sub"), (" ⇒", "base"), ("o", "sub"), (" C ⇒", "base"), ("o", "sub"), (" P ⇒", "base"), ("o", "sub"), (" R ⇒", "base"), ("o", "sub"), (" M", "base")], 22, GOLD)
    d.text((620, 680), "dependência ontológica, não cronologia", font=sans(20), fill=TEAL)
    save_webp(dep, ASSETS / "podiua" / "dependencia" / "imagem.webp")


def frame_base(title: str, caption: str) -> tuple[Image.Image, ImageDraw.ImageDraw]:
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    d.text((36, 24), title, font=sans(28), fill=GOLD)
    d.text((36, 64), "Representação conceitual. Não é comprovação experimental.", font=sans(18), fill=TEAL)
    d.text((36, 668), caption, font=sans(22), fill=INK)
    return im, d


def encode(name: str, frames: list[Image.Image]) -> None:
    dest = VIDEOS / name
    proc = subprocess.Popen(
        ["ffmpeg", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
         "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", str(dest)],
        stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    assert proc.stdin is not None
    for fr in frames:
        proc.stdin.write(fr.convert("RGB").tobytes())
    proc.stdin.close()
    if proc.wait() != 0:
        raise SystemExit(f"ffmpeg falhou em {name}")


def hold(frames: list[Image.Image], im: Image.Image, seconds: float) -> None:
    frames.extend([im] * int(seconds * FPS))


def lattice(d: ImageDraw.ImageDraw, cx: int, cy: int, color) -> None:
    pts = []
    for i in range(8):
        ang = i * math.pi / 4
        pts.append((cx + math.cos(ang) * 70, cy + math.sin(ang) * 52))
    for i, p in enumerate(pts):
        d.line((cx, cy, p[0], p[1]), fill=color, width=2)
        d.ellipse((p[0] - 8, p[1] - 8, p[0] + 8, p[1] + 8), outline=color, width=2)
        q = pts[(i + 1) % 8]
        d.line((p[0], p[1], q[0], q[1]), fill=color, width=2)


def waves(d: ImageDraw.ImageDraw, cx: int, cy: int, align: float) -> None:
    for k in range(4):
        pts = []
        for x in range(-70, 71, 4):
            y = cy + math.sin(x * 0.12 + k * (1 - align) * 1.4) * (12 + k * 5)
            pts.append((cx + x, y))
        d.line(pts, fill=GOLD, width=2)


def crystal(d: ImageDraw.ImageDraw, cx: int, cy: int) -> None:
    top, left, right, bot = (cx, cy - 70), (cx - 78, cy + 10), (cx + 78, cy + 10), (cx, cy + 62)
    for a, b in ((top, left), (top, right), (left, bot), (right, bot), (left, right), (top, bot)):
        d.line((a[0], a[1], b[0], b[1]), fill=TEAL, width=2)


def render_videos() -> None:
    # TSQP
    frames = []
    stages = [
        (0.0, "1. Estado informacional abstrato."),
        (0.25, "2. Componente de coerência consciente proposto."),
        (0.5, "3. Operação de projeção."),
        (0.75, "4. Estado projetado. Modelo conceitual da TSQP."),
    ]
    for i in range(11 * FPS):
        u = i / (11 * FPS)
        im, d = frame_base("TSQP", next(text for start, text in reversed(stages) if u >= start))
        labels = ["estado", "CFQ", "projeção", "projetado"]
        for n, label in enumerate(labels):
            if u < n * 0.22:
                continue
            x = 140 + n * 280
            d.rounded_rectangle((x, 250, x + 180, 430), radius=16, outline=GOLD if n % 2 == 0 else TEAL, width=3)
            d.text((x + 28, 320), label, font=sans(24), fill=INK)
            if n:
                d.line((x - 70, 340, x - 12, 340), fill=GOLD, width=3)
        hold(frames, im, 1 / FPS)
    encode("tsqp-termo.mp4", frames)

    def operator_video(name: str, title: str, last: str) -> None:
        frames_local = []
        for i in range(9 * FPS):
            u = i / (9 * FPS)
            if u < 0.33:
                cap = "1. Estado de entrada."
            elif u < 0.66:
                cap = "2. Operador proposto."
            else:
                cap = last
            im, d = frame_base(title, cap)
            d.rounded_rectangle((70, 250, 340, 450), radius=14, outline=GOLD, width=3)
            math_line(d, 120, 330, [("|Ψ", "base"), ("MQC", "sub"), ("⟩", "base")], 28, INK)
            if u >= 0.33:
                d.polygon([(470, 280), (700, 350), (470, 420)], outline=TEAL)
                math_line(d, 530, 330, [("P", "base"), ("c", "sub")], 28, GOLD)
            if u >= 0.66:
                d.rounded_rectangle((860, 250, 1160, 450), radius=14, outline=TEAL, width=3)
                d.text((960, 330), "|φ⟩", font=serif(32), fill=INK)
            hold(frames_local, im, 1 / FPS)
        encode(name, frames_local)

    operator_video("pc.mp4", "Operador Pc", "3. Estado projetado. Formalismo proposto.")
    operator_video("operador-ontoquantico.mp4", "Operador ontoquântico", "3. Saída projetada. Distinto da projeção P da PODIUA.")
    operator_video("projetado.mp4", "Estado projetado", "3. |φ⟩ é a saída da operação proposta.")

    frames = []
    for i in range(10 * FPS):
        u = i / (10 * FPS)
        cap = "1. Estrutura multidimensional." if u < 0.33 else ("2. Transformação projetiva." if u < 0.66 else "3. Original e projeção lado a lado.")
        im, d = frame_base("Projeção ontoquântica", cap)
        lattice(d, 280, 340, GOLD)
        d.text((190, 470), "estado n", font=sans(22), fill=GOLD)
        if u >= 0.33:
            d.line((430, 340, 760, 340), fill=TEAL, width=3)
            d.polygon([(760, 340), (730, 324), (730, 356)], fill=TEAL)
        if u >= 0.55:
            crystal(d, 980, 340)
            d.text((900, 470), "representação 3D", font=sans(22), fill=TEAL)
        hold(frames, im, 1 / FPS)
    encode("ontoquantica.mp4", frames)

    frames = []
    for i in range(9 * FPS):
        u = i / (9 * FPS)
        im, d = frame_base("Ψₙ e Ψ₃", "A vista 3D é uma projeção didática, sem física extra de dimensões.")
        lattice(d, 300, 340, GOLD)
        math_line(d, 250, 470, [("Ψ", "base"), ("n", "sub")], 26, GOLD)
        if u > 0.35:
            crystal(d, 900, 340)
            math_line(d, 860, 470, [("Ψ", "base"), ("3", "sub")], 26, TEAL)
        hold(frames, im, 1 / FPS)
    encode("psin.mp4", frames)

    frames = []
    for i in range(8 * FPS):
        ang = i / FPS * 0.7
        im, d = frame_base("Estado consciente Ψc", "Vetor em um espaço de estados. Não é imagem da consciência humana.")
        d.line((220, 520, 1040, 520), fill=TEAL, width=2)
        d.line((280, 580, 280, 160), fill=TEAL, width=2)
        x = 280 + math.cos(ang) * 280
        y = 520 - math.sin(ang) * 180
        d.line((280, 520, x, y), fill=GOLD, width=4)
        math_line(d, int(x) + 12, int(y) - 28, [("Ψ", "base"), ("c", "sub")], 26, GOLD)
        hold(frames, im, 1 / FPS)
    encode("psic.mp4", frames)

    def bulk_video(name: str, title: str, captions: list[str], mode: str) -> None:
        frames_local = []
        seconds = 10 if name != "bulk.mp4" and name != "boundary.mp4" else 8
        for i in range(seconds * FPS):
            u = i / (seconds * FPS)
            cap = captions[min(len(captions) - 1, int(u * len(captions)))]
            im, d = frame_base(title, cap)
            d.ellipse((120, 180, 560, 540), outline=TEAL, width=3)
            for k in range(5):
                d.arc((160 + k * 18, 220 + k * 12, 520 - k * 18, 500 - k * 12), 200, 340, fill=TEAL, width=1)
            if mode != "bulk" or u > 0.45:
                d.arc((760, 160, 1160, 560), 250, 470, fill=GOLD, width=4)
            if mode in {"hcp", "erhq", "adscft", "boundary"} and u > 0.4:
                for k in range(6):
                    y = 230 + k * 42
                    d.ellipse((900, y, 916, y + 16), fill=GOLD)
                    d.line((520, 250 + k * 36, 900, y + 8), fill=(90, 120, 130), width=1)
            if mode == "hcp" and 0.28 < u < 0.62:
                d.text((600, 330), "HCP", font=sans(28), fill=GOLD)
            hold(frames_local, im, 1 / FPS)
        encode(name, frames_local)

    bulk_video("hcp.mp4", "HCP", ["1. Domínio bulk.", "2. Operação HCP.", "3. Representação boundary.", "Extensão proposta pela TSQP."], "hcp")
    bulk_video("adscft.mp4", "AdS/CFT", ["1. Bulk gravitacional.", "2. Boundary conforme.", "3. Correspondência matemática.", "Formalismo estabelecido, separado da HCP."], "adscft")
    bulk_video("bulk.mp4", "Bulk", ["Domínio volumétrico didático.", "A câmera segue a geometria até a fronteira."], "bulk")
    bulk_video("boundary.mp4", "Boundary", ["O volume aparece primeiro.", "A fronteira delimita o bulk e traz graus de liberdade."], "boundary")
    bulk_video("erhq.mp4", "ERHQ", ["Estrutura volumétrica.", "Padrões correspondentes na fronteira.", "Correspondência proposta. Não é mecanismo comprovado."], "erhq")

    frames = []
    for i in range(8 * FPS):
        t = i / FPS
        alpha = 0.25 + 0.5 * (0.5 + 0.5 * math.sin(t * 0.9))
        phi = alpha * 0.62 * 0.55
        im, d = frame_base("Intencionalidade α(t)", "α(t) entra na EQP. Não é força física nem desejo medido.")
        pts = []
        for k in range(90):
            x = 70 + k * 7
            y = 420 - (0.25 + 0.5 * (0.5 + 0.5 * math.sin(k * 0.12))) * 180
            pts.append((x, y))
        d.line(pts, fill=GOLD, width=3)
        mark = 70 + (t / 8) * 620
        d.ellipse((mark - 6, 250, mark + 6, 262), fill=TEAL)
        math_line(d, 760, 180, [("α(t) = ", "base")], 26, GOLD)
        d.text((860, 184), f"{alpha:.2f}", font=sans(26), fill=INK)
        math_line(d, 760, 250, eqp_parts(), 22, TEAL)
        d.text((760, 320), f"φ ilustrativo = {phi:.2f}", font=sans(24), fill=INK)
        hold(frames, im, 1 / FPS)
    encode("alfa.mp4", frames)

    frames = []
    for i in range(9 * FPS):
        u = i / (9 * FPS)
        dependent = u > 0.45
        cap = "1. Componentes independentes. Δχ ilustrativo ≈ 0." if not dependent else "2. Dependência estatística. Δχ muda. Não mede consciência."
        im, d = frame_base("Ganho local Δχ", cap)
        d.rounded_rectangle((80, 220, 520, 520), radius=16, outline=TEAL, width=3)
        d.rounded_rectangle((760, 220, 1200, 520), radius=16, outline=GOLD, width=3)
        d.text((150, 250), "parte A", font=sans(24), fill=TEAL)
        d.text((860, 250), "parte B", font=sans(24), fill=GOLD)
        d.text((140, 360), "conjunta ≈ produto" if not dependent else "conjunta ≠ produto", font=sans(22), fill=INK)
        d.text((840, 360), "Δχ ≈ 0" if not dependent else "Δχ ≠ 0", font=sans(28), fill=INK)
        if dependent:
            d.line((520, 370, 760, 370), fill=GOLD, width=4)
        hold(frames, im, 1 / FPS)
    encode("deltachi.mp4", frames)

    frames = []
    layers = ["modelo de referência", "parâmetros", "hipótese", "identificabilidade", "controles", "critério de decisão"]
    for i in range(10 * FPS):
        shown = 1 + int((i / (10 * FPS)) * len(layers))
        im, d = frame_base("MDA", "As camadas se organizam até o procedimento de avaliação.")
        for n, label in enumerate(layers[:shown]):
            y = 130 + n * 80
            d.rounded_rectangle((280, y, 1000, y + 62), radius=10, outline=GOLD if n % 2 == 0 else TEAL, width=2)
            d.text((310, y + 16), label, font=sans(24), fill=INK)
        hold(frames, im, 1 / FPS)
    encode("mda.mp4", frames)

    frames = []
    for i in range(11 * FPS):
        u = i / (11 * FPS)
        if u < 0.33:
            cap = "1. Hipótese e previsão."
        elif u < 0.66:
            cap = "2. Testes: H₀, controle, identificabilidade, baseline."
        else:
            cap = "3. Um resultado contradiz a previsão. A hipótese admite falha."
        im, d = frame_base("Falsificabilidade", cap)
        d.rounded_rectangle((80, 250, 360, 430), radius=14, outline=GOLD, width=3)
        d.text((130, 320), "hipótese", font=sans(26), fill=INK)
        if u >= 0.33:
            for n, label in enumerate(("H₀", "controle", "baseline")):
                x = 460 + n * 240
                d.rounded_rectangle((x, 270, x + 180, 400), radius=12, outline=TEAL, width=2)
                d.text((x + 30, 320), label, font=sans(22), fill=INK)
        if u >= 0.66:
            d.rounded_rectangle((460, 460, 1100, 560), radius=12, outline=(208, 128, 120), width=3)
            d.text((500, 490), "o teste falha · não é selo de validação", font=sans(24), fill=INK)
        hold(frames, im, 1 / FPS)
    encode("falsificabilidade.mp4", frames)

    frames = []
    for i in range(11 * FPS):
        u = i / (11 * FPS)
        if u < 0.25:
            cap = "1. Distribuição de referência P₀."
        elif u < 0.5:
            cap = "2. Entra a reponderação por ε."
        elif u < 0.75:
            cap = "3. Pε se compara com P₀."
        else:
            cap = "4. A hipótese estatística é testada. Dados ilustrativos."
        im, d = frame_base("CDR", cap)
        def curve(mu, color):
            pts = []
            for k in range(100):
                x = 80 + k * 11
                z = (k / 100 - mu) / 0.12
                y = 520 - math.exp(-z * z) * 220
                pts.append((x, y))
            d.line(pts, fill=color, width=3)
        curve(0.38, TEAL)
        math_line(d, 180, 160, [("P", "base"), ("0", "sub")], 28, TEAL)
        if u >= 0.25:
            d.text((520, 170), "ε ilustrativo", font=sans(24), fill=GOLD)
        if u >= 0.5:
            curve(0.62, GOLD)
            math_line(d, 860, 160, [("P", "base"), ("ε", "sub")], 28, GOLD)
        hold(frames, im, 1 / FPS)
    encode("cdr-termo.mp4", frames)

    frames = []
    for i in range(9 * FPS):
        u = i / (9 * FPS)
        gap = int(180 - u * 90)
        im, d = frame_base("Ponto de coerência dimensional", "Região de compatibilidade. Não é uma partícula.")
        lattice(d, 320 - gap // 3, 340, GOLD)
        crystal(d, 900 + gap // 3, 340)
        if u > 0.55:
            d.ellipse((600, 300, 680, 380), outline=GOLD, width=3)
            math_line(d, 608, 318, [("κ", "base"), ("n3", "sub")], 26, GOLD)
        hold(frames, im, 1 / FPS)
    encode("pcd.mp4", frames)

    frames = []
    for i in range(9 * FPS):
        mix = 0.5 + 0.5 * math.sin(i / FPS)
        im, d = frame_base("Superposição", "Combinação linear de estados-base. Não é mistura estatística.")
        d.line((180, 520, 180, 180), fill=TEAL, width=2)
        d.line((180, 520, 700, 520), fill=TEAL, width=2)
        d.line((180, 520, 520, 260), fill=GOLD, width=3)
        d.line((180, 520, 300, 220), fill=TEAL, width=3)
        d.line((180, 520, 520 * mix + 300 * (1 - mix), 260 * mix + 220 * (1 - mix)), fill=INK, width=4)
        d.text((540, 240), "|0⟩", font=serif(24), fill=GOLD)
        d.text((250, 190), "|1⟩", font=serif(24), fill=TEAL)
        d.text((760, 300), "α|0⟩ + β|1⟩", font=serif(28), fill=INK)
        hold(frames, im, 1 / FPS)
    encode("superposicao.mp4", frames)

    frames = []
    for i in range(8 * FPS):
        ang = i / FPS * 0.5
        im, d = frame_base("Espaço de Hilbert", "A vista 3D é uma projeção didática de um espaço matemático.")
        d.line((160, 540, 700, 540), fill=TEAL, width=2)
        d.line((200, 580, 200, 160), fill=TEAL, width=2)
        d.line((200, 540, 200 + math.cos(ang) * 260, 540 - math.sin(ang) * 180), fill=GOLD, width=4)
        d.line((200, 540, 420, 300), fill=TEAL, width=2)
        d.text((760, 240), "base e estado", font=sans(24), fill=INK)
        d.text((760, 290), "projeção didática", font=sans(24), fill=TEAL)
        hold(frames, im, 1 / FPS)
    encode("hilbert.mp4", frames)

    # kappa and energia videos use the corrected stills
    for name, title, still, seconds, caps in (
        ("kappa.mp4", "Coerência dimensional", ASSETS / "tsqp" / "kappa" / "imagem.webp", 8,
         ["1. Duas estruturas separadas.", "2. Aproximação.", "3. Região κₙ₃. Não é partícula."]),
        ("energia.mp4", "Domínio energia", ASSETS / "cdr" / "energia" / "imagem.webp", 9,
         ["1. Fluxos e estados de transição.", "2. Comparação com o kernel P₀.", "3. ε ≈ 0 documentado, relativo ao kernel."]),
    ):
        src = Image.open(still).convert("RGB")
        src.thumbnail((1100, 500))
        frames = []
        for i in range(seconds * FPS):
            u = i / (seconds * FPS)
            im, d = frame_base(title, caps[min(len(caps) - 1, int(u * len(caps)))])
            im.paste(src, ((W - src.width) // 2, 110))
            hold(frames, im, 1 / FPS)
        encode(name, frames)


if __name__ == "__main__":
    fix_images()
    render_videos()
    print("revisão corrigida")
