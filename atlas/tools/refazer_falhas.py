#!/usr/bin/env python3
"""Refaz imagens e vídeos que a revisão termo a termo encontrou fora da especificação."""

from __future__ import annotations

import math
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
ASSETS = ROOT / "atlas" / "assets" / "termos"
VIDEOS = ROOT / "media" / "videos"
SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
W, H, FPS = 1280, 720, 12
BG = (7, 16, 28)
GOLD = (228, 196, 138)
TEAL = (127, 208, 214)
INK = (232, 236, 240)
MUTED = (168, 184, 196)


def sans(size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(SANS, size)


def save_webp(im: Image.Image, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.convert("RGB").save(dest, "WEBP", quality=90)


def fit_cover(src: Path, size: tuple[int, int]) -> Image.Image:
    im = Image.open(src).convert("RGB")
    im.thumbnail(size)
    canvas = Image.new("RGB", size, BG)
    canvas.paste(im, ((size[0] - im.width) // 2, (size[1] - im.height) // 2))
    return canvas


def frame_base(title: str, caption: str) -> tuple[Image.Image, ImageDraw.ImageDraw]:
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    d.text((36, 22), title, font=sans(28), fill=GOLD)
    d.text((36, 60), "Representação conceitual. Não é comprovação experimental.", font=sans(18), fill=TEAL)
    d.text((36, 668), caption, font=sans(20), fill=INK)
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
    print("video", name, flush=True)


def paste_plate(im: Image.Image, src: Path, box: tuple[int, int, int, int]) -> None:
    plate = Image.open(src).convert("RGB")
    plate.thumbnail((box[2] - box[0], box[3] - box[1]))
    x = box[0] + (box[2] - box[0] - plate.width) // 2
    y = box[1] + (box[3] - box[1] - plate.height) // 2
    im.paste(plate, (x, y))


def label_plate(src: Path, dest: Path, title: str, labels: list[tuple[int, int, str]], caption: str) -> None:
    im = fit_cover(src, (1280, 720))
    d = ImageDraw.Draw(im)
    d.rectangle((0, 0, 1280, 64), fill=BG)
    d.rectangle((0, 640, 1280, 720), fill=BG)
    d.text((36, 18), title, font=sans(28), fill=GOLD)
    for x, y, text in labels:
        d.text((x, y), text, font=sans(24), fill=INK)
    d.text((36, 662), caption, font=sans(20), fill=INK)
    save_webp(im, dest)


def fix_images() -> None:
    label_plate(
        Path("/opt/cursor/artifacts/assets/projetado-estado.jpg"),
        ASSETS / "tsqp" / "projetado" / "imagem.webp",
        "Estado projetado",
        [(70, 600, "|Ψ_MQC⟩  entrada"), (560, 600, "P_c"), (900, 600, "|φ⟩  saída")],
        "O estado original e |φ⟩ ficam em regiões separadas. Formalismo proposto.",
    )
    label_plate(
        Path("/opt/cursor/artifacts/assets/estabilizacao-contraste.jpg"),
        ASSETS / "podiua" / "estabilizacao" / "imagem.webp",
        "Estabilização",
        [(150, 600, "estado variável"), (820, 600, "configuração estável")],
        "A mesma estrutura passa de variável a estável. Metáfora conceitual.",
    )
    pe = Image.new("RGB", (1280, 720), BG)
    d = ImageDraw.Draw(pe)
    d.text((48, 28), "Kernel reponderado  P₀ e Pε", font=sans(28), fill=GOLD)
    left = [
        [0.40, 0.20, 0.25, 0.15],
        [0.15, 0.35, 0.30, 0.20],
        [0.25, 0.25, 0.20, 0.30],
        [0.20, 0.20, 0.35, 0.25],
    ]
    right = [
        [0.28, 0.32, 0.22, 0.18],
        [0.18, 0.30, 0.28, 0.24],
        [0.22, 0.28, 0.18, 0.32],
        [0.24, 0.22, 0.30, 0.24],
    ]
    for block, origin, color, title in ((left, 70, TEAL, "P₀"), (right, 700, GOLD, "Pε")):
        d.text((origin, 90), title, font=sans(24), fill=color)
        for r, row in enumerate(block):
            if abs(sum(row) - 1) > 1e-9:
                raise SystemExit("linha de probabilidade não soma 1")
            for c, val in enumerate(row):
                x = origin + c * 120
                y = 150 + r * 100
                changed = block is right and abs(val - left[r][c]) > 0.001
                d.rounded_rectangle((x, y, x + 100, y + 72), radius=8, outline=GOLD if changed else color, width=3 if changed else 2)
                d.text((x + 22, y + 22), f"{val:.2f}", font=sans(22), fill=INK)
    d.text((48, 640), "Dados ilustrativos. Cada linha soma 1. Contornos dourados marcam probabilidades alteradas.", font=sans(20), fill=INK)
    save_webp(pe, ASSETS / "cdr" / "pe" / "imagem.webp")

    phiy = Image.open(ASSETS / "tsqp" / "phiy" / "imagem.webp").convert("RGB")
    d = ImageDraw.Draw(phiy)
    d.rectangle((980, 80, 1240, 620), fill=(8, 14, 24))
    d.text((1000, 100), "escala de φ(y)", font=sans(20), fill=GOLD)
    for i, color in enumerate([(20, 70, 80), (30, 120, 120), (70, 150, 110), (160, 150, 70), (210, 170, 70)]):
        y = 160 + i * 70
        d.rectangle((1010, y, 1080, y + 48), fill=color)
        d.text((1094, y + 12), ["baixo", "médio-baixo", "médio", "médio-alto", "alto"][i], font=sans(16), fill=INK)
    d.text((40, 670), "Campo local ilustrativo. φ(y) não é energia nem consciência medida.", font=sans(20), fill=INK)
    save_webp(phiy, ASSETS / "tsqp" / "phiy" / "imagem.webp")

    p4 = fit_cover(Path("/opt/cursor/artifacts/assets/p4-simulacao.jpg"), (1280, 720))
    d = ImageDraw.Draw(p4)
    d.rectangle((0, 640, 1280, 720), fill=BG)
    d.text((36, 662), "Simulação computacional ilustrativa. Não é resultado experimental publicado.", font=sans(22), fill=INK)
    p4.save(ROOT / "atlas" / "img" / "p4-simulacao.jpg", quality=90)
    print("images ok", flush=True)


def staged_plate(name: str, title: str, image: Path, stages: list[tuple[float, str]], seconds: float) -> None:
    frames = []
    total = int(seconds * FPS)
    plate = Image.open(image).convert("RGB")
    plate.thumbnail((1120, 500))
    for i in range(total):
        u = i / max(1, total - 1)
        caption = next(text for start, text in reversed(stages) if u >= start)
        im, _ = frame_base(title, caption)
        shown = plate.copy()
        reveal = max(1, int(shown.width * min(1.0, 0.28 + u * 0.85)))
        crop = shown.crop((0, 0, reveal, shown.height))
        im.paste(crop, ((W - shown.width) // 2, 120))
        frames.append(im)
    encode(name, frames)


def operator_video(name: str, title: str, last: str) -> None:
    frames = []
    stages = [(0.0, "1. Estado de entrada |Ψ_MQC⟩."), (0.34, "2. Operador proposto P_c."), (0.67, last)]
    total = 9 * FPS
    for i in range(total):
        u = i / total
        im, d = frame_base(title, next(text for start, text in reversed(stages) if u >= start))
        d.rounded_rectangle((70, 230, 380, 430), radius=14, outline=GOLD, width=2)
        d.text((108, 310), "|Ψ_MQC⟩", font=sans(32), fill=GOLD)
        if u >= 0.34:
            d.polygon([(500, 230), (700, 330), (500, 430)], outline=TEAL)
            d.text((548, 312), "P_c", font=sans(32), fill=TEAL)
        if u >= 0.67:
            d.rounded_rectangle((860, 230, 1170, 430), radius=14, outline=TEAL, width=2)
            d.text((940, 310), "|φ⟩", font=sans(32), fill=TEAL)
        frames.append(im)
    encode(name, frames)


def bars(d: ImageDraw.ImageDraw, values: list[float], x: int, y: int, color) -> None:
    for i, val in enumerate(values):
        h = int(val * 220)
        d.rectangle((x + i * 70, y - h, x + i * 70 + 42, y), fill=color)


def render_videos() -> None:
    operator_video("pc.mp4", "Operador P_c", "3. Estado projetado |φ⟩. Formalismo proposto.")
    operator_video("projetado.mp4", "Estado projetado", "3. |φ⟩ é a saída. A entrada permanece distinta.")
    operator_video("operador-ontoquantico.mp4", "Operador ontoquântico", "3. Saída projetada. Distinto da projeção P da PODIUA.")

    staged_plate(
        "tsqp-termo.mp4", "TSQP", ASSETS / "tsqp" / "tsqp" / "imagem.webp",
        [(0.0, "1. Estado informacional abstrato."), (0.25, "2. CFQ proposta, não entidade observada."),
         (0.5, "3. Estrutura de projeção."), (0.75, "4. Manifestação observável. Modelo conceitual da TSQP.")],
        11,
    )
    staged_plate("bulk.mp4", "Bulk", ASSETS / "tsqp" / "bulk" / "imagem.webp",
                 [(0.0, "1. Domínio volumétrico didático."), (0.5, "2. A vista segue a geometria até a fronteira.")], 8)
    staged_plate("boundary.mp4", "Boundary", ASSETS / "tsqp" / "boundary" / "imagem.webp",
                 [(0.0, "1. Superfície de fronteira."), (0.5, "2. Graus de liberdade representados na fronteira.")], 8)
    staged_plate("adscft.mp4", "AdS/CFT", ASSETS / "tsqp" / "adscft" / "imagem.webp",
                 [(0.0, "1. Bulk gravitacional AdS."), (0.34, "2. Teoria conforme na fronteira."),
                  (0.67, "3. Correspondência matemática. Formalismo estabelecido, separado da HCP.")], 11)
    staged_plate("hcp.mp4", "HCP", ASSETS / "tsqp" / "hcp" / "imagem.webp",
                 [(0.0, "1. Domínio bulk."), (0.34, "2. Operação HCP proposta."),
                  (0.67, "3. Representação na fronteira. Extensão proposta pela TSQP.")], 10)
    staged_plate("erhq.mp4", "ERHQ", ASSETS / "tsqp" / "erhq" / "imagem.webp",
                 [(0.0, "1. Configuração de maior dimensionalidade."),
                  (0.5, "2. Representação de fronteira. Correspondência proposta, não mecanismo comprovado.")], 10)
    staged_plate("estabilizacao.mp4", "Estabilização", ASSETS / "podiua" / "estabilizacao" / "imagem.webp",
                 [(0.0, "1. A mesma estrutura em estado variável."),
                  (0.5, "2. A estrutura se estabiliza e mantém a forma. Metáfora conceitual.")], 8)
    staged_plate("kappa.mp4", "Coerência dimensional", ASSETS / "tsqp" / "kappa" / "imagem.webp",
                 [(0.0, "1. Ψₙ e Ψ₃ separados."), (0.5, "2. Região de correspondência κₙ₃.")], 8)
    staged_plate("compartilhada.mp4", "Realidade compartilhada", ASSETS / "podiua" / "compartilhada" / "imagem.webp",
                 [(0.0, "1. Uma perspectiva."), (0.33, "2. Outras perspectivas da mesma cena."),
                  (0.66, "3. Elementos comuns, sem criação por consenso.")], 10)
    staged_plate("coletiva.mp4", "Coerência coletiva", ASSETS / "podiua" / "coletiva" / "imagem.webp",
                 [(0.0, "1. Elementos independentes."), (0.5, "2. Organização coletiva compatível, com diferenças preservadas.")], 10)
    staged_plate("multiagente.mp4", "Projeção multiagente", ASSETS / "podiua" / "multiagente" / "imagem.webp",
                 [(0.0, "1. Agentes independentes."), (0.5, "2. Configurações distintas em uma estrutura compartilhada.")], 11)

    frames = []
    patterns = [
        [(0, 0), (1, 0), (0, 1), (1, 1)],
        [(1, 0), (0, 0), (1, 1), (0, 1)],
        [(0, 1), (1, 1), (0, 0), (1, 0)],
        [(1, 1), (0, 1), (1, 0), (0, 0)],
    ]
    labels = ["I_t", "I_t+1", "I_t+2", "I_t+3"]
    total = 8 * FPS
    for i in range(total):
        step = min(3, int(i / total * 4))
        im, d = frame_base("Estado I_t", "Cada bloco é uma configuração de componentes. Demonstração.")
        for n in range(4):
            x = 90 + n * 290
            color = GOLD if n == step else TEAL
            d.rounded_rectangle((x, 200, x + 220, 460), radius=12, outline=color, width=3)
            for k, (cx, cy) in enumerate(patterns[n]):
                px, py = x + 55 + cx * 90, 260 + cy * 90
                fill = GOLD if patterns[n][k][0] == patterns[n][k][1] else TEAL
                d.ellipse((px - 16, py - 16, px + 16, py + 16), fill=fill)
            d.text((x + 70, 480), labels[n], font=sans(24), fill=color)
        frames.append(im)
    encode("estado.mp4", frames)

    frames = []
    total = 9 * FPS
    probs = [0.10, 0.50, 0.30, 0.10]
    for i in range(total):
        im, d = frame_base("Kernel de referência", "Um estado atual se conecta a estados seguintes. Matriz ilustrativa.")
        d.rounded_rectangle((80, 280, 220, 400), radius=12, outline=GOLD, width=3)
        d.text((120, 320), "I_t", font=sans(28), fill=GOLD)
        for n, p in enumerate(probs):
            y = 160 + n * 110
            d.line((220, 340, 520, y + 30), fill=TEAL, width=max(2, int(p * 16)))
            d.rounded_rectangle((520, y, 760, y + 70), radius=10, outline=TEAL, width=2)
            d.text((545, y + 18), f"I_t+1 = {n}    {p:.2f}", font=sans(22), fill=INK)
        frames.append(im)
    encode("kernel.mp4", frames)

    frames = []
    total = 8 * FPS
    stages = [(0.0, "1. Descrição curta."), (0.34, "2. Descrição excessiva."), (0.67, "3. Descrição intermediária mais compacta.")]
    for i in range(total):
        u = i / total
        im, d = frame_base("MDL", next(text for start, text in reversed(stages) if u >= start))
        items = [("simples", 180, TEAL), ("excessiva", 520, GOLD), ("intermediária", 860, TEAL)]
        lit = 0 if u < 0.34 else 1 if u < 0.67 else 2
        for n, (name, x, color) in enumerate(items):
            d.rounded_rectangle((x, 220, x + 240, 460), radius=12, outline=GOLD if n == lit else color, width=3)
            d.text((x + 30, 310), name, font=sans(24), fill=INK)
        frames.append(im)
    encode("mdl.mp4", frames)

    frames = []
    total = 9 * FPS
    for i in range(total):
        u = i / total
        im, d = frame_base("Suficiência estrutural", "O baseline mais completo absorve o residual. Demonstração.")
        residual = 0.7 if u < 0.5 else 0.7 * (1 - (u - 0.5) * 2)
        bars(d, [0.4, 0.6, 0.3, residual], 360, 520, TEAL)
        d.text((360, 540), "baseline simples" if u < 0.5 else "baseline ampliado", font=sans(22), fill=GOLD)
        d.text((700, 300), f"residual {residual:.2f}", font=sans(24), fill=GOLD)
        frames.append(im)
    encode("suficiencia.mp4", frames)

    frames = []
    total = 10 * FPS
    stages = [(0.0, "1. Dados sintéticos."), (0.25, "2. Efeito conhecido inserido."), (0.5, "3. Estimação."), (0.75, "4. Valor inserido e valor recuperado.")]
    for i in range(total):
        u = i / total
        im, d = frame_base("Injectability", next(text for start, text in reversed(stages) if u >= start))
        d.text((180, 280), "ε inserido  0.20", font=sans(28), fill=GOLD)
        if u >= 0.75:
            d.text((180, 360), "ε recuperado  0.19", font=sans(28), fill=TEAL)
            d.text((180, 440), "Erro de recuperação em ambiente simulado.", font=sans(22), fill=INK)
        frames.append(im)
    encode("injectability.mp4", frames)

    frames = []
    total = 8 * FPS
    for i in range(total):
        im, d = frame_base("Controle negativo", "O controle negativo permanece sem o efeito investigado. Dados sintéticos.")
        d.rounded_rectangle((120, 220, 560, 500), radius=14, outline=GOLD, width=3)
        d.rounded_rectangle((720, 220, 1160, 500), radius=14, outline=TEAL, width=3)
        d.text((180, 280), "condição investigada", font=sans(24), fill=GOLD)
        d.text((800, 280), "controle negativo", font=sans(24), fill=TEAL)
        d.text((220, 380), "efeito presente", font=sans(22), fill=INK)
        d.text((820, 380), "efeito ausente", font=sans(22), fill=INK)
        frames.append(im)
    encode("controle.mp4", frames)

    frames = []
    total = 8 * FPS
    for i in range(total):
        linked = i / total > 0.5
        im, d = frame_base("Integração χ", "χ caracteriza dependência estatística, não consciência.")
        pts = [(220, 240), (220, 420), (420, 330)] if not linked else [(760, 240), (980, 240), (760, 420), (980, 420)]
        for p in pts:
            d.ellipse((p[0] - 22, p[1] - 22, p[0] + 22, p[1] + 22), outline=GOLD if linked else TEAL, width=3)
        if linked:
            d.line((782, 240, 958, 240), fill=GOLD, width=3)
            d.line((760, 262, 760, 398), fill=GOLD, width=3)
            d.text((800, 500), "dependências estatísticas", font=sans(22), fill=GOLD)
        else:
            d.text((180, 500), "componentes separados", font=sans(22), fill=TEAL)
        frames.append(im)
    encode("chi.mp4", frames)

    domain_jobs = [
        ("ecologia.mp4", "Domínio ecologia", ASSETS / "cdr" / "ecologia" / "imagem.webp",
         [(0.0, "1. Relações entre espécies, recursos e ambiente."), (0.55, "2. ε ≈ 0 documentado. Isso não significa ausência de relações ecológicas.")], 9),
        ("mobilidade.mp4", "Domínio mobilidade", ASSETS / "cdr" / "mobilidade" / "imagem.webp",
         [(0.0, "1. Trajetórias entre regiões."), (0.55, "2. ε ≈ 0 para os dados e o modelo avaliados.")], 8),
        ("proteina.mp4", "Domínio proteína", ASSETS / "cdr" / "proteina" / "imagem.webp",
         [(0.0, "1. Duas conformações."), (0.55, "2. ε ≈ 0 documentado. Não é uma nova descoberta biológica.")], 9),
        ("rng.mp4", "Domínio RNG", ASSETS / "cdr" / "rng" / "imagem.webp",
         [(0.0, "1. Sequência demonstrativa."), (0.55, "2. ε ≈ 0 no baseline estocástico. Não prova seleção.")], 8),
        ("sincronizacao.mp4", "Sincronização EEG–QRNG", ASSETS / "cdr" / "sincronizacao" / "imagem.webp",
         [(0.0, "1. EEG e QRNG em fluxos separados."), (0.33, "2. Base temporal comum."),
          (0.66, "3. Critérios: sync_quality ≥ 0,95 e deriva ≤ 50 ms. Aquisição física ainda pendente.")], 11),
        ("fisica.mp4", "Realidade física", ASSETS / "podiua" / "fisica" / "imagem.webp",
         [(0.0, "1. Exemplo do domínio físico convencional."), (0.5, "2. A dinâmica não é uma lei nova da PODIUA.")], 9),
    ]
    for name, title, image, stages, seconds in domain_jobs:
        staged_plate(name, title, image, stages, seconds)

    frames = []
    total = 10 * FPS
    plate = fit_cover(ROOT / "atlas" / "img" / "p4-simulacao.jpg", (1120, 500))
    for i in range(total):
        u = i / total
        caption = "1. Trajetória ilustrativa." if u < 0.5 else "2. Comparação computacional. Não é resultado experimental publicado."
        im, _ = frame_base("P4 · simulações", caption)
        im.paste(plate, (80, 120))
        frames.append(im)
    encode("p4.mp4", frames)

    frames = []
    domains = [
        ("energia", "ε ≈ 0, relativo ao kernel"),
        ("fMRI", "ε ≈ 0,06–0,08, sem EEG–QRNG"),
        ("mobilidade", "ε ≈ 0 nos dados avaliados"),
        ("ecologia", "ε ≈ 0; relações ecológicas permanecem"),
        ("proteína", "ε ≈ 0; não é descoberta nova"),
        ("EEG", "ε ≈ 0,04; sem causa RNG"),
        ("RNG", "ε ≈ 0; baseline, não seleção"),
    ]
    total = 11 * FPS
    for i in range(total):
        idx = min(len(domains) - 1, int(i / total * len(domains)))
        name, result = domains[idx]
        im, d = frame_base("Validação cruzada", f"{idx + 1}. Domínio {name}: {result}.")
        d.text((180, 300), name, font=sans(42), fill=GOLD)
        d.text((180, 380), result, font=sans(28), fill=INK)
        frames.append(im)
    encode("cruzada.mp4", frames)


if __name__ == "__main__":
    fix_images()
    render_videos()
