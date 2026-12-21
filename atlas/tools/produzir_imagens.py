#!/usr/bin/env python3
"""Corrige rótulos das imagens da TSQP e gera imagens científicas dos termos novos da CDR."""

from __future__ import annotations

import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
FONT = "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf"
SERIF = "/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf"
GOLD = (236, 214, 164)
TEAL = (127, 208, 214)
INK = (7, 16, 24)
WHITE = (230, 236, 242)


def font(size: int, serif: bool = False) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(SERIF if serif else FONT, size)


def canvas() -> tuple[Image.Image, ImageDraw.ImageDraw]:
    image = Image.new("RGB", (1280, 720), INK)
    return image, ImageDraw.Draw(image)


def save(image: Image.Image, group: str, term_id: str) -> None:
    dest = ROOT / "assets" / "termos" / group / term_id / "imagem.webp"
    dest.parent.mkdir(parents=True, exist_ok=True)
    image.save(dest, "WEBP", quality=90)


def math_line(draw: ImageDraw.ImageDraw, x: int, y: int, parts: list[tuple[str, str]], size: int, fill=GOLD) -> None:
    base = font(size, True)
    sub = font(max(14, int(size * 0.55)), True)
    cursor = x
    for text, kind in parts:
        use = sub if kind == "sub" else base
        draw.text((cursor, y + (size * 0.42 if kind == "sub" else 0)), text, font=use, fill=fill)
        cursor += int(draw.textlength(text, font=use)) + (1 if kind == "sub" else 2)


def eqp_parts() -> list[tuple[str, str]]:
    return [
        ("φ = α × γ(Ψ", "base"), ("c", "sub"), (") × κ", "base"), ("n3", "sub"),
        ("(Ψ", "base"), ("n", "sub"), (", Ψ", "base"), ("3", "sub"), (")", "base"),
    ]


def fix_tsqp() -> None:
    eqp = Image.open(ROOT / "assets/termos/tsqp/eqp/imagem.webp").convert("RGB")
    draw = ImageDraw.Draw(eqp)
    draw.rectangle((70, 18, 1210, 108), fill=(8, 16, 28))
    math_line(draw, 150, 36, eqp_parts(), 42)
    draw.rectangle((40, 640, 1240, 710), fill=(6, 12, 20))
    draw.text((70, 658), "α  intencionalidade", font=font(26), fill=GOLD)
    math_line(draw, 430, 654, [("γ(Ψ", "base"), ("c", "sub"), (")  coerência", "base")], 26, TEAL)
    math_line(draw, 860, 654, [("κ", "base"), ("n3", "sub"), ("  coerência dimensional", "base")], 26, GOLD)
    save(eqp, "tsqp", "eqp")

    pse = eqp.copy()
    draw = ImageDraw.Draw(pse)
    draw.rectangle((70, 18, 1210, 108), fill=(8, 16, 28))
    draw.text((96, 42), "PSE", font=font(32, True), fill=TEAL)
    math_line(draw, 190, 36, eqp_parts(), 40)
    save(pse, "tsqp", "pse")

    pcd = Image.open(ROOT / "assets/termos/tsqp/pcd/imagem.webp").convert("RGB")
    draw = ImageDraw.Draw(pcd)
    draw.rounded_rectangle((490, 292, 790, 408), radius=16, fill=(8, 16, 28))
    math_line(draw, 545, 318, [("κ", "base"), ("n3", "sub")], 52)
    save(pcd, "tsqp", "pcd")

    ads = Image.open(ROOT / "assets/termos/tsqp/adscft/imagem.webp").convert("RGB")
    draw = ImageDraw.Draw(ads)
    draw.rectangle((455, 115, 835, 275), fill=(5, 10, 18))
    draw.text((530, 175), "campo - operador", font=font(22), fill=GOLD)
    save(ads, "tsqp", "adscft")

    labels = {
        "gama": [("γ(Ψ", "base"), ("c", "sub"), (")", "base")],
        "psic": [("Ψ", "base"), ("c", "sub")],
        "psin": [("Ψ", "base"), ("n", "sub"), ("    Ψ", "base"), ("3", "sub")],
        "kernelk": [("K(x, y)", "base")],
        "phiy": [("φ(y)", "base")],
        "alfa": [("α(t)", "base")],
        "pc": [("P", "base"), ("c", "sub")],
        "ac": [("A", "base"), ("c", "sub")],
        "hcp": [("HCP  ·  extensão proposta", "base")],
        "bulk": [("bulk", "base")],
        "boundary": [("boundary", "base")],
        "hilbert": [("projeção didática em 3D", "base")],
    }
    for term_id, parts in labels.items():
        image = Image.open(ROOT / "assets/termos/tsqp" / term_id / "imagem.webp").convert("RGB")
        draw = ImageDraw.Draw(image)
        draw.rectangle((24, 20, 520, 78), fill=(6, 12, 20))
        math_line(draw, 40, 28, parts, 32)
        save(image, "tsqp", term_id)


def axes(draw, box, color=TEAL):
    x0, y0, x1, y1 = box
    draw.line((x0, y1, x1, y1), fill=color, width=2)
    draw.line((x0, y0, x0, y1), fill=color, width=2)


def curve(draw, box, fn, color, width=3):
    x0, y0, x1, y1 = box
    points = []
    for i in range(180):
        u = i / 179
        points.append((x0 + u * (x1 - x0), y1 - fn(u) * (y1 - y0)))
    draw.line(points, fill=color, width=width)


def gauss(mu, sigma):
    def fn(u):
        z = (u - mu) / sigma
        return math.exp(-0.5 * z * z)
    return fn


def bars(draw, origin, values, color, scale=180, gap=28):
    x, y = origin
    for i, value in enumerate(values):
        h = int(value * scale)
        draw.rectangle((x + i * gap, y - h, x + i * gap + 18, y), fill=color)


def title(draw, text):
    draw.text((36, 24), text, font=font(28, True), fill=GOLD)


def note(draw, text):
    draw.text((36, 670), text, font=font(20), fill=TEAL)


def make_cdr() -> None:
    image, draw = canvas()
    title(draw, "CDR")
    math_line(draw, 160, 20, [("P", "base"), ("0", "sub"), ("  e  P", "base"), ("ε", "sub")], 28)
    axes(draw, (80, 140, 1180, 560))
    curve(draw, (100, 160, 1160, 540), gauss(0.38, 0.12), TEAL)
    curve(draw, (100, 160, 1160, 540), gauss(0.58, 0.14), GOLD)
    math_line(draw, 180, 140, [("P", "base"), ("0", "sub")], 24, TEAL)
    math_line(draw, 760, 140, [("P", "base"), ("ε", "sub")], 24, GOLD)
    note(draw, "Distinguibilidade relativa ao modelo de referência. Dados apenas ilustrativos.")
    save(image, "cdr", "cdr")

    image, draw = canvas()
    title(draw, "Kernel de referência")
    states = ["A", "B", "C", "D"]
    probs = [[0.1, 0.5, 0.3, 0.1], [0.2, 0.2, 0.4, 0.2], [0.4, 0.1, 0.1, 0.4], [0.25, 0.25, 0.25, 0.25]]
    for i, row in enumerate(probs):
        for j, value in enumerate(row):
            shade = int(40 + value * 180)
            draw.rectangle((280 + j * 140, 160 + i * 110, 390 + j * 140, 240 + i * 110), fill=(shade, int(shade * 0.8), 70))
            draw.text((318 + j * 140, 186 + i * 110), f"{value:.2f}", font=font(22), fill=INK)
        draw.text((180, 186 + i * 110), states[i], font=font(24), fill=GOLD)
        draw.text((318 + i * 140, 120), states[i], font=font(24), fill=TEAL)
    note(draw, "Matriz ilustrativa de transição. Não é um resultado experimental.")
    save(image, "cdr", "kernel")

    image, draw = canvas()
    title(draw, "Kernel reponderado")
    math_line(draw, 420, 20, [("P", "base"), ("0", "sub"), ("  e  P", "base"), ("ε", "sub")], 28)
    for offset, color, label in ((80, TEAL, "P0"), (700, GOLD, "Pε")):
        math_line(draw, offset, 100, [("P", "base"), ("0" if label == "P0" else "ε", "sub")], 26, color)
        for i in range(4):
            for j in range(4):
                value = 0.15 + 0.1 * ((i + j + offset) % 3)
                draw.rectangle((offset + j * 90, 170 + i * 90, offset + 70 + j * 90, 240 + i * 90), outline=color, width=2)
                draw.text((offset + 16 + j * 90, 190 + i * 90), f"{value:.2f}", font=font(18), fill=WHITE)
    note(draw, "A reponderação altera probabilidades. A soma de cada linha permanece 1 na simulação.")
    save(image, "cdr", "pe")

    image, draw = canvas()
    title(draw, "χ  ·  relações estatísticas entre componentes")
    for i, (x, y) in enumerate(((220, 240), (220, 460), (460, 350))):
        draw.ellipse((x - 36, y - 36, x + 36, y + 36), outline=TEAL, width=3)
        draw.text((x - 8, y - 14), str(i + 1), font=font(24), fill=TEAL)
    for i, (x, y) in enumerate(((820, 240), (980, 240), (820, 460), (980, 460))):
        draw.ellipse((x - 36, y - 36, x + 36, y + 36), outline=GOLD, width=3)
    draw.line((856, 240, 944, 240), fill=GOLD, width=4)
    draw.line((820, 276, 820, 424), fill=GOLD, width=4)
    draw.line((980, 276, 980, 424), fill=GOLD, width=4)
    draw.line((856, 460, 944, 460), fill=GOLD, width=4)
    draw.text((180, 540), "componentes separados", font=font(22), fill=TEAL)
    draw.text((800, 540), "dependências estatísticas", font=font(22), fill=GOLD)
    note(draw, "χ caracteriza relações entre componentes. Não mede consciência.")
    save(image, "cdr", "chi")

    image, draw = canvas()
    title(draw, "Estado informacional no tempo")
    for i, name in enumerate(("Iₜ", "Iₜ₊₁", "Iₜ₊₂", "Iₜ₊₃")):
        x = 120 + i * 280
        draw.rounded_rectangle((x, 250, x + 180, 430), radius=18, outline=GOLD if i == 1 else TEAL, width=3)
        for k in range(4):
            draw.ellipse((x + 30 + (k % 2) * 70, 290 + (k // 2) * 60, x + 62 + (k % 2) * 70, 322 + (k // 2) * 60), fill=GOLD if (k + i) % 2 == 0 else TEAL)
        draw.text((x + 50, 450), name, font=font(24), fill=WHITE)
        if i < 3:
            draw.line((x + 190, 340, x + 260, 340), fill=GOLD, width=3)
    note(draw, "Cada bloco é uma configuração de componentes em um instante discreto.")
    save(image, "cdr", "estado")

    image, draw = canvas()
    title(draw, "Parâmetros θ do kernel de referência")
    for i, name in enumerate(("θ1", "θ2", "θ3")):
        y = 200 + i * 120
        draw.text((120, y), name, font=font(28), fill=GOLD)
        draw.line((240, y + 18, 1040, y + 18), fill=TEAL, width=4)
        knob = 360 + i * 180
        draw.ellipse((knob, y, knob + 36, y + 36), fill=GOLD)
    note(draw, "Mudar θ altera P0. Isso é diferente de alterar ε.")
    save(image, "cdr", "theta")

    image, draw = canvas()
    title(draw, "Reponderação exponencial")
    math_line(draw, 180, 180, [("P", "base"), ("ε", "sub"), (" = P", "base"), ("0", "sub"), (" exp(ε Δχ) / Z", "base")], 46)
    for i, (label, color) in enumerate((("referência P₀", TEAL), ("fator exp(ε Δχ)", GOLD), ("normalização Z", WHITE))):
        draw.rounded_rectangle((140 + i * 360, 360, 440 + i * 360, 500), radius=16, outline=color, width=3)
        draw.text((170 + i * 360, 410), label, font=font(24), fill=color)
    note(draw, "Mecanismo matemático da CDR. ε repondera; não é energia nem consciência.")
    save(image, "cdr", "repeso")

    image, draw = canvas()
    title(draw, "Normalização Z")
    bars(draw, (180, 520), [0.4, 0.7, 0.5, 0.9, 0.3], TEAL, 280, 50)
    bars(draw, (760, 520), [0.15, 0.26, 0.19, 0.33, 0.11], GOLD, 280, 50)
    draw.text((180, 160), "pesos antes", font=font(24), fill=TEAL)
    draw.text((760, 160), "depois de dividir por Z", font=font(24), fill=GOLD)
    draw.text((760, 540), "soma = 1", font=font(24), fill=GOLD)
    note(draw, "Z ajusta os pesos para que a distribuição some 1.")
    save(image, "cdr", "zeta")

    image, draw = canvas()
    title(draw, "Divergência de Kullback–Leibler")
    axes(draw, (90, 150, 1180, 560))
    curve(draw, (110, 170, 1160, 540), gauss(0.40, 0.12), TEAL)
    curve(draw, (110, 170, 1160, 540), gauss(0.62, 0.13), GOLD)
    math_line(draw, 420, 120, [("D", "base"), ("KL", "sub"), ("(P", "base"), ("ε", "sub"), (" || P", "base"), ("0", "sub"), (")", "base")], 32)
    note(draw, "A divergência compara distribuições e não é uma distância simétrica.")
    save(image, "cdr", "kl")

    image, draw = canvas()
    title(draw, "Mínima intervenção informacional")
    axes(draw, (80, 160, 1180, 560))
    curve(draw, (100, 180, 1160, 540), gauss(0.42, 0.11), TEAL, 4)
    curve(draw, (100, 180, 1160, 540), gauss(0.50, 0.12), GOLD, 4)
    curve(draw, (100, 180, 1160, 540), gauss(0.72, 0.10), (180, 120, 120), 2)
    draw.text((150, 140), "referência", font=font(22), fill=TEAL)
    draw.text((520, 140), "alternativa mínima", font=font(22), fill=GOLD)
    note(draw, "A alternativa se afasta só o necessário para incorporar a estrutura adicional.")
    save(image, "cdr", "minima")

    image, draw = canvas()
    title(draw, "Família exponencial")
    axes(draw, (80, 150, 1180, 560))
    for mu, color in ((0.30, TEAL), (0.48, GOLD), (0.66, WHITE)):
        curve(draw, (100, 170, 1160, 540), gauss(mu, 0.10), color)
    note(draw, "A forma muda com o parâmetro, dentro da mesma família.")
    save(image, "cdr", "exponencial")

    image, draw = canvas()
    title(draw, "Kernel de Markov")
    nodes = {"A": (240, 240), "B": (640, 180), "C": (1040, 260), "D": (640, 500)}
    edges = [("A", "B", 6), ("A", "D", 3), ("B", "C", 5), ("B", "D", 2), ("D", "C", 4), ("C", "A", 2)]
    for a, b, width in edges:
        draw.line((*nodes[a], *nodes[b]), fill=GOLD, width=width)
    for name, (x, y) in nodes.items():
        draw.ellipse((x - 42, y - 42, x + 42, y + 42), fill=INK, outline=TEAL, width=3)
        draw.text((x - 10, y - 16), name, font=font(28), fill=TEAL)
    note(draw, "Cada ligação dirigida representa uma probabilidade de transição.")
    save(image, "cdr", "markov")

    image, draw = canvas()
    title(draw, "Hipótese nula  ·  ε = 0")
    axes(draw, (90, 160, 1180, 560))
    curve(draw, (110, 180, 1160, 540), gauss(0.48, 0.13), TEAL, 6)
    curve(draw, (110, 180, 1160, 540), gauss(0.48, 0.13), GOLD, 2)
    math_line(draw, 400, 128, [("P", "base"), ("ε", "sub"), (" coincide com P", "base"), ("0", "sub")], 26)
    note(draw, "Sob H0, a reponderação adicional não entra no modelo.")
    save(image, "cdr", "h0")

    image, draw = canvas()
    title(draw, "Hipótese alternativa  ·  ε > 0")
    axes(draw, (90, 160, 1180, 560))
    curve(draw, (110, 180, 1160, 540), gauss(0.36, 0.11), TEAL, 4)
    curve(draw, (110, 180, 1160, 540), gauss(0.64, 0.12), GOLD, 4)
    note(draw, "H1 é a hipótese testada. A imagem não apresenta um resultado confirmado.")
    save(image, "cdr", "h1")

    image, draw = canvas()
    title(draw, "MDA  ·  arquitetura mínima de distinguibilidade")
    layers = ["modelo de referência", "parâmetros", "hipótese", "identificabilidade", "controles", "decisão"]
    for i, label in enumerate(layers):
        y = 120 + i * 85
        draw.rounded_rectangle((260, y, 1020, y + 64), radius=12, outline=GOLD if i % 2 == 0 else TEAL, width=3)
        draw.text((300, y + 16), label, font=font(26), fill=WHITE)
    note(draw, "A avaliação depende de todas as camadas do procedimento.")
    save(image, "cdr", "mda")

    image, draw = canvas()
    title(draw, "Identificabilidade")
    axes(draw, (70, 180, 600, 560))
    curve(draw, (90, 200, 580, 540), gauss(0.32, 0.10), TEAL)
    curve(draw, (90, 200, 580, 540), gauss(0.70, 0.10), GOLD)
    axes(draw, (680, 180, 1210, 560))
    curve(draw, (700, 200, 1190, 540), gauss(0.48, 0.12), TEAL)
    curve(draw, (700, 200, 1190, 540), gauss(0.52, 0.12), GOLD)
    draw.text((160, 140), "distinguíveis", font=font(24), fill=TEAL)
    draw.text((800, 140), "quase iguais", font=font(24), fill=GOLD)
    note(draw, "Parâmetros só são identificáveis quando as distribuições podem ser separadas.")
    save(image, "cdr", "identificabilidade")

    image, draw = canvas()
    title(draw, "Informação de Fisher")
    axes(draw, (90, 160, 1180, 560))
    curve(draw, (110, 180, 1160, 540), gauss(0.50, 0.08), GOLD, 4)
    curve(draw, (110, 180, 1160, 540), gauss(0.50, 0.20), TEAL, 3)
    draw.text((160, 140), "curva larga: menos informação", font=font(22), fill=TEAL)
    draw.text((700, 140), "curva estreita: mais informação", font=font(22), fill=GOLD)
    note(draw, "A curvatura da verossimilhança indica sensibilidade ao parâmetro.")
    save(image, "cdr", "fisher")

    image, draw = canvas()
    title(draw, "Hessiana  ·  curvatura local")
    for i in range(18):
        y = 180 + i * 22
        points = []
        for j in range(40):
            x = 180 + j * 24
            z = math.sin(j / 6) * math.cos(i / 5)
            points.append((x, y - z * 28))
        draw.line(points, fill=GOLD if i % 2 == 0 else TEAL, width=2)
    note(draw, "A matriz de segundas derivadas descreve a curvatura da função.")
    save(image, "cdr", "hessiana")

    image, draw = canvas()
    title(draw, "BIC  ·  ajuste e complexidade")
    draw.rectangle((180, 220, 420, 540), fill=(40, 70, 80))
    draw.rectangle((520, 300, 760, 540), fill=(70, 90, 70))
    draw.rectangle((860, 180, 1100, 540), fill=(90, 70, 40))
    draw.text((200, 560), "simples", font=font(22), fill=TEAL)
    draw.text((540, 560), "equilíbrio", font=font(22), fill=GOLD)
    draw.text((860, 560), "complexo", font=font(22), fill=WHITE)
    note(draw, "BIC = −2 log L + k log n. O critério penaliza parâmetros extras.")
    save(image, "cdr", "bic")

    image, draw = canvas()
    title(draw, "MDL  ·  comprimento de descrição")
    draw.rounded_rectangle((80, 200, 400, 520), radius=16, outline=TEAL, width=3)
    draw.rounded_rectangle((480, 160, 800, 560), radius=16, outline=GOLD, width=3)
    draw.rounded_rectangle((880, 140, 1200, 580), radius=16, outline=WHITE, width=3)
    draw.text((140, 340), "descrição\ncurta", font=font(26), fill=TEAL)
    draw.text((540, 340), "descrição\nadequada", font=font(26), fill=GOLD)
    draw.text((930, 340), "descrição\nexcessiva", font=font(26), fill=WHITE)
    note(draw, "O custo total soma o modelo e os dados descritos por ele.")
    save(image, "cdr", "mdl")

    image, draw = canvas()
    title(draw, "Bayes Factor")
    math_line(draw, 280, 180, [("BF", "base"), ("10", "sub"), (" = P(D | H", "base"), ("1", "sub"), (") / P(D | H", "base"), ("0", "sub"), (")", "base")], 40)
    draw.rectangle((220, 360, 520, 520), outline=TEAL, width=3)
    draw.rectangle((760, 300, 1060, 520), outline=GOLD, width=3)
    draw.text((300, 420), "H0", font=font(36), fill=TEAL)
    draw.text((860, 380), "H1", font=font(36), fill=GOLD)
    note(draw, "A razão compara a evidência dos dados sob cada hipótese.")
    save(image, "cdr", "bayes")

    image, draw = canvas()
    title(draw, "Verossimilhança")
    axes(draw, (90, 160, 1180, 560))
    curve(draw, (110, 180, 1160, 540), gauss(0.58, 0.12), GOLD, 4)
    draw.line((760, 200, 760, 540), fill=TEAL, width=2)
    draw.text((780, 210), "máximo", font=font(22), fill=TEAL)
    note(draw, "A curva mostra a verossimilhança em função de um parâmetro.")
    save(image, "cdr", "verossimilhanca")

    image, draw = canvas()
    title(draw, "Prior e posterior")
    axes(draw, (90, 160, 1180, 560))
    curve(draw, (110, 180, 1160, 540), gauss(0.40, 0.16), TEAL, 4)
    curve(draw, (110, 180, 1160, 540), gauss(0.58, 0.09), GOLD, 4)
    draw.text((180, 140), "prior", font=font(24), fill=TEAL)
    draw.text((760, 140), "posterior", font=font(24), fill=GOLD)
    note(draw, "A posterior atualiza a prior depois da entrada dos dados.")
    save(image, "cdr", "priors")

    image, draw = canvas()
    title(draw, "Regime de identificabilidade")
    for i in range(8):
        for j in range(12):
            stable = 2 < i < 6 and 3 < j < 9
            color = (70, 120, 90) if stable else (70, 50, 50)
            draw.rectangle((140 + j * 80, 140 + i * 60, 210 + j * 80, 190 + i * 60), fill=color)
    draw.text((420, 620), "região estável ao centro; bordas frágeis", font=font(22), fill=GOLD)
    note(draw, "O mapa é ilustrativo. Não é uma estimativa publicada.")
    save(image, "cdr", "regime")

    image, draw = canvas()
    title(draw, "Controle negativo")
    draw.rounded_rectangle((120, 200, 560, 540), radius=18, outline=GOLD, width=3)
    draw.rounded_rectangle((720, 200, 1160, 540), radius=18, outline=TEAL, width=3)
    draw.text((200, 340), "condição\ninvestigada", font=font(28), fill=GOLD)
    draw.text((800, 340), "controle\nnegativo", font=font(28), fill=TEAL)
    note(draw, "No controle, o efeito investigado não deveria aparecer. Dados sintéticos.")
    save(image, "cdr", "controle")

    image, draw = canvas()
    title(draw, "Série original e série surrogate")
    for series, color, y0 in ((0, TEAL, 260), (1, GOLD, 500)):
        points = []
        for x in range(80, 1200, 6):
            y = y0 + math.sin(x / 28 + series) * 40 + math.sin(x / 11) * (18 if series == 0 else 12)
            points.append((x, y))
        draw.line(points, fill=color, width=3)
    draw.text((80, 180), "original", font=font(22), fill=TEAL)
    draw.text((80, 420), "surrogate", font=font(22), fill=GOLD)
    note(draw, "A surrogate preserva algumas características e altera outras. Não é aquisição real.")
    save(image, "cdr", "surrogate")

    image, draw = canvas()
    title(draw, "Baseline adversarial")
    axes(draw, (70, 180, 600, 560))
    curve(draw, (90, 200, 580, 540), gauss(0.40, 0.12), TEAL)
    curve(draw, (90, 200, 580, 540), gauss(0.62, 0.12), GOLD)
    axes(draw, (680, 180, 1210, 560))
    curve(draw, (700, 200, 1190, 540), gauss(0.48, 0.12), TEAL)
    curve(draw, (700, 200, 1190, 540), gauss(0.52, 0.12), GOLD)
    draw.text((140, 140), "baseline simples", font=font(22), fill=TEAL)
    draw.text((760, 140), "baseline mais completo", font=font(22), fill=GOLD)
    note(draw, "Um modelo de referência mais forte pode absorver o efeito residual.")
    save(image, "cdr", "adversarial")

    image, draw = canvas()
    title(draw, "Validação fora da amostra")
    draw.rectangle((100, 220, 760, 520), outline=TEAL, width=3)
    draw.rectangle((760, 220, 1180, 520), outline=GOLD, width=3)
    draw.text((300, 340), "treino", font=font(32), fill=TEAL)
    draw.text((880, 340), "teste", font=font(32), fill=GOLD)
    note(draw, "O modelo é ajustado no treino e avaliado nos dados reservados.")
    save(image, "cdr", "oos")

    image, draw = canvas()
    title(draw, "Envelope de sensibilidade")
    axes(draw, (90, 160, 1180, 560))
    curve(draw, (110, 180, 1160, 540), lambda u: 0.45 + 0.18 * math.sin(u * 8), TEAL, 2)
    curve(draw, (110, 180, 1160, 540), lambda u: 0.62 + 0.16 * math.sin(u * 8), GOLD, 2)
    curve(draw, (110, 180, 1160, 540), lambda u: 0.53 + 0.10 * math.sin(u * 8), WHITE, 3)
    note(draw, "A faixa mostra resultados sob escolhas analíticas diferentes. Demonstração.")
    save(image, "cdr", "sensibilidade")

    image, draw = canvas()
    title(draw, "Injectabilidade")
    steps = ["dados sintéticos", "efeito inserido", "estimação", "valor recuperado"]
    for i, label in enumerate(steps):
        x = 70 + i * 300
        draw.rounded_rectangle((x, 260, x + 250, 430), radius=16, outline=GOLD if i == 3 else TEAL, width=3)
        draw.text((x + 24, 320), label, font=font(22), fill=WHITE)
        if i < 3:
            draw.line((x + 250, 345, x + 300, 345), fill=GOLD, width=3)
    note(draw, "Recuperar um efeito sintético não demonstra que ele exista em dados naturais.")
    save(image, "cdr", "injectability")

    image, draw = canvas()
    title(draw, "Suficiência estrutural")
    draw.rectangle((140, 240, 280, 540), fill=GOLD)
    draw.rectangle((420, 360, 560, 540), fill=TEAL)
    draw.rectangle((760, 470, 900, 540), fill=(80, 90, 100))
    draw.text((120, 560), "baseline simples", font=font(20), fill=GOLD)
    draw.text((400, 560), "residual", font=font(20), fill=TEAL)
    draw.text((720, 560), "baseline ampliado", font=font(20), fill=WHITE)
    note(draw, "Se o kernel mais completo explica a dinâmica, o residual deixa de exigir ε.")
    save(image, "cdr", "suficiencia")

    image, draw = canvas()
    title(draw, "Degenerescência de modelo")
    axes(draw, (90, 160, 1180, 560))
    curve(draw, (110, 180, 1160, 540), gauss(0.50, 0.12), TEAL, 6)
    curve(draw, (110, 180, 1160, 540), gauss(0.51, 0.12), GOLD, 2)
    note(draw, "Parâmetros diferentes podem produzir distribuições praticamente iguais.")
    save(image, "cdr", "degenerescencia")

    image, draw = canvas()
    title(draw, "Falsificabilidade")
    draw.rounded_rectangle((80, 280, 340, 420), radius=14, outline=GOLD, width=3)
    draw.text((130, 330), "hipótese", font=font(26), fill=GOLD)
    draw.line((340, 350, 500, 240), fill=TEAL, width=3)
    draw.line((340, 350, 500, 480), fill=(200, 120, 110), width=3)
    draw.rounded_rectangle((500, 180, 860, 300), radius=14, outline=TEAL, width=3)
    draw.rounded_rectangle((500, 430, 860, 550), radius=14, outline=(200, 120, 110), width=3)
    draw.text((540, 220), "teste compatível", font=font(24), fill=TEAL)
    draw.text((540, 470), "teste que falha", font=font(24), fill=(220, 160, 150))
    note(draw, "Uma hipótese científica precisa admitir condições em que falha.")
    save(image, "cdr", "falsificabilidade")

    image, draw = canvas()
    title(draw, "Não colinearidade paramétrica")
    draw.line((180, 540, 1080, 180), fill=GOLD, width=4)
    draw.line((180, 540, 1080, 500), fill=TEAL, width=4)
    draw.text((200, 160), "direção de ε", font=font(24), fill=GOLD)
    draw.text((820, 520), "direção de θ", font=font(24), fill=TEAL)
    note(draw, "Se as direções quase coincidem, os efeitos de ε e θ não se separam.")
    save(image, "cdr", "colinearidade-param")


def make_missing_tsqp() -> None:
    image, draw = canvas()
    title(draw, "Coerência projetiva")
    draw.ellipse((140, 220, 420, 500), outline=GOLD, width=4)
    draw.polygon([(560, 220), (760, 360), (560, 500)], outline=TEAL)
    draw.ellipse((860, 220, 1140, 500), outline=WHITE, width=4)
    draw.text((200, 340), "origem", font=font(24), fill=GOLD)
    draw.text((600, 340), "projeção", font=font(24), fill=TEAL)
    draw.text((930, 340), "resultado", font=font(24), fill=WHITE)
    note(draw, "Compatibilidade entre origem, projeção e resultado. Não é sinônimo automático de CFQ.")
    save(image, "tsqp", "coerencia-projetiva")

    image, draw = canvas()
    title(draw, "Operador de projeção ontoquântica")
    draw.rounded_rectangle((80, 240, 380, 480), radius=16, outline=GOLD, width=3)
    draw.rounded_rectangle((900, 240, 1200, 480), radius=16, outline=TEAL, width=3)
    draw.polygon([(500, 280), (780, 360), (500, 440)], outline=WHITE)
    draw.text((140, 340), "estado de origem", font=font(22), fill=GOLD)
    draw.text((540, 340), "operador", font=font(22), fill=WHITE)
    draw.text((940, 340), "estado projetado", font=font(22), fill=TEAL)
    note(draw, "Formalismo proposto. Distinto da projeção ontológica P da PODIUA.")
    save(image, "tsqp", "operador-ontoquantico")


if __name__ == "__main__":
    fix_tsqp()
    make_cdr()
    make_missing_tsqp()
    print("imagens prontas")
