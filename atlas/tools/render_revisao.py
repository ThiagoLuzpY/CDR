#!/usr/bin/env python3
"""Renderiza vídeos conceituais da revisão visual."""

from pathlib import Path
import math
import subprocess

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "media" / "videos"
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
W, H, FPS = 1280, 720, 24


def font(size):
    return ImageFont.truetype(FONT, size)


def frame(title, lines, progress, accent=(127, 208, 214)):
    im = Image.new("RGB", (W, H), (7, 16, 28))
    draw = ImageDraw.Draw(im)
    draw.text((48, 28), title, font=font(30), fill=(232, 214, 170))
    draw.text((48, 68), "Representação conceitual. Não é comprovação experimental.", font=font(18), fill=(170, 196, 206))
    draw_scene(draw, title, progress)
    y = 560
    for line in lines:
        draw.text((48, y), line, font=font(22), fill=(220, 230, 236))
        y += 32
    draw.rectangle((48, 680, 1232, 700), outline=accent, width=2)
    draw.rectangle((48, 680, 48 + int(1184 * progress), 700), fill=accent)
    return im


def box(draw, xy, text, lit=False):
    color = (228, 196, 138) if lit else (127, 208, 214)
    draw.rounded_rectangle(xy, radius=12, outline=color, width=3)
    draw.text((xy[0] + 16, xy[1] + 18), text, font=font(20), fill=color)


def draw_scene(draw, title, progress):
    if title == "SQP":
        labels = ["estado informacional", "componente consciente", "projeção"]
        for i, label in enumerate(labels):
            if progress < i * 0.22:
                continue
            x = 70 + i * 400
            box(draw, (x, 220, x + 340, 420), label, progress > 0.72)
            if i and progress > 0.72:
                draw.line((x - 60, 320, x, 320), fill=(228, 196, 138), width=4)
        return
    if title == "Consciência":
        box(draw, (70, 240, 300, 420), "I₀", True)
        if progress > 0.3:
            box(draw, (470, 220, 780, 440), "consciência", True)
            draw.line((300, 330, 470, 330), fill=(127, 208, 214), width=3)
        if progress > 0.6:
            for i, name in enumerate(["possibilidade A", "possibilidade B"]):
                box(draw, (900, 200 + i * 140, 1200, 310 + i * 140), name, True)
        return
    if title == "Projeção":
        for i in range(10):
            spread = (1 - progress) * 180
            x = 180 + (i % 5) * 180 + math.sin(i) * spread * 0.2
            y = 200 + (i // 5) * 160 + math.cos(i) * spread * 0.15
            if progress > 0.55:
                x = 280 + (i % 5) * 140
                y = 240 + (i // 5) * 140
            draw.rectangle((x, y, x + 70, y + 70), outline=(127, 208, 214), width=2)
        return
    if title in {"Realidade", "Matéria", "CFQ", "MQC", "κₙ₃", "Holografia", "P₀", "Δχ"}:
        box(draw, (80, 220, 420, 460), "antes", progress < 0.5)
        if progress > 0.35:
            draw.line((420, 340, 760, 340), fill=(228, 196, 138), width=4)
            box(draw, (760, 220, 1160, 460), "depois", True)
        return
    if title.startswith("Domínio") or title.startswith("Sincronização") or title == "Programa":
        for i in range(8):
            x = 90 + i * 140
            y = 300 + int(math.sin(progress * 8 + i) * 40)
            draw.ellipse((x, y, x + 28, y + 28), fill=(228, 196, 138) if progress > i / 8 else (127, 208, 214))
            if i:
                draw.line((x - 112, 314, x, y + 14), fill=(127, 208, 214), width=2)
        return


def write_video(name, seconds, painter):
    dest = OUT / name
    cmd = [
        "ffmpeg", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
        "-r", str(FPS), "-i", "-", "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p",
        str(dest),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    total = int(seconds * FPS)
    for i in range(total):
        im = painter(i / max(total - 1, 1))
        proc.stdin.write(im.tobytes())
    proc.stdin.close()
    if proc.wait() != 0:
        raise SystemExit(f"ffmpeg falhou em {name}")
    print(dest, dest.stat().st_size)


SCENES = {
    "sqp.mp4": (9, [
        (0.00, "SQP", ["1. Estado informacional aparece sozinho."]),
        (0.25, "SQP", ["2. O componente consciente entra como estrutura distinta."]),
        (0.50, "SQP", ["3. A projeção aparece como terceira estrutura."]),
        (0.75, "SQP", ["4. As três estruturas se ligam numa unidade teórica.", "Não é criatura nem entidade física."]),
    ]),
    "consciencia.mp4": (9, [
        (0.00, "Consciência", ["O fundamento informacional permanece separado."]),
        (0.33, "Consciência", ["A consciência media as relações."]),
        (0.66, "Consciência", ["As possibilidades são organizadas.", "A consciência não cria I₀."]),
    ]),
    "projecao.mp4": (10, [
        (0.00, "Projeção", ["Possibilidades ainda desorganizadas."]),
        (0.33, "Projeção", ["Organização progressiva."]),
        (0.66, "Projeção", ["Configuração coerente e pré-manifesta.", "A cena não vira matéria automaticamente."]),
    ]),
    "realidade.mp4": (9, [
        (0.00, "Realidade", ["Uma configuração abstrata começa a ganhar estrutura."]),
        (0.50, "Realidade", ["Relações e formas passam a um domínio coerente.", "Sem explosão cósmica."]),
    ]),
    "materia.mp4": (9, [
        (0.00, "Matéria", ["Configuração ainda abstrata."]),
        (0.50, "Matéria", ["Contorno, volume e estabilidade.", "Metáfora conceitual, não mecanismo físico."]),
    ]),
    "cfq.mp4": (9, [
        (0.00, "CFQ", ["Fases dispersas."]),
        (0.50, "CFQ", ["As fases se alinham.", "Coerência postulada pela TSQP, não medida estabelecida."]),
    ]),
    "mqc.mp4": (9, [
        (0.00, "MQC", ["Estados informacionais distintos."]),
        (0.50, "MQC", ["Relações numa estrutura multidimensional.", "Substrato postulado, não objeto observado."]),
    ]),
    "kappa.mp4": (8, [
        (0.00, "κₙ₃", ["Duas estruturas separadas."]),
        (0.50, "κₙ₃", ["Aproximação e região de correspondência."]),
    ]),
    "holografia.mp4": (9, [
        (0.00, "Holografia", ["Domínio volumétrico, o bulk."]),
        (0.50, "Holografia", ["Representação na boundary.", "Leitura didática. A HCP é extensão proposta."]),
    ]),
    "p0.mp4": (9, [
        (0.00, "P₀", ["Um estado atual."]),
        (0.50, "P₀", ["Estados seguintes com probabilidades distintas.", "Kernel de referência ilustrativo."]),
    ]),
    "deltachi.mp4": (9, [
        (0.00, "Δχ", ["Componentes independentes."]),
        (0.50, "Δχ", ["Dependência estatística e mudança da razão.", "Δχ não mede consciência."]),
    ]),
    "energia.mp4": (8, [
        (0.00, "Domínio energia", ["Fluxos e estados de transição."]),
        (0.50, "Domínio energia", ["Comparação com o kernel de referência.", "Resultado documentado: ε ≈ 0."]),
    ]),
    "fmri.mp4": (9, [
        (0.00, "Domínio fMRI", ["Atividade e organização dos dados."]),
        (0.50, "Domínio fMRI", ["Estimativa documentada: ε ≈ 0,06–0,08.", "Não mede consciência e não envolve QRNG."]),
    ]),
    "mobilidade.mp4": (8, [
        (0.00, "Domínio mobilidade", ["Trajetórias entre regiões."]),
        (0.50, "Domínio mobilidade", ["O kernel explica as transições.", "Resultado documentado: ε ≈ 0."]),
    ]),
    "ecologia.mp4": (9, [
        (0.00, "Domínio ecologia", ["Estados ecológicos e relações."]),
        (0.50, "Domínio ecologia", ["Resultado documentado: ε ≈ 0.", "Isso não significa ausência de relações ecológicas."]),
    ]),
    "proteina.mp4": (9, [
        (0.00, "Domínio proteína", ["A proteína muda de conformação."]),
        (0.50, "Domínio proteína", ["Transições comparadas ao kernel.", "Resultado documentado: ε ≈ 0."]),
    ]),
    "eeg.mp4": (9, [
        (0.00, "Domínio EEG", ["Eletrodos e série temporal."]),
        (0.50, "Domínio EEG", ["Análise só de EEG.", "Resultado documentado: ε ≈ 0,04. Sem relação causal com RNG."]),
    ]),
    "rng.mp4": (8, [
        (0.00, "Domínio RNG", ["Geração de uma sequência."]),
        (0.50, "Domínio RNG", ["Análise estatística do baseline.", "Resultado documentado: ε ≈ 0."]),
    ]),
    "sincronizacao.mp4": (11, [
        (0.00, "Sincronização EEG–QRNG", ["EEG e QRNG em fluxos separados."]),
        (0.28, "Sincronização EEG–QRNG", ["Uma base temporal comum é estabelecida."]),
        (0.55, "Sincronização EEG–QRNG", ["Os sinais são alinhados."]),
        (0.78, "Sincronização EEG–QRNG", ["Critérios: sync_quality ≥ 0,95 e deriva ≤ 50 ms.", "Protocolo pendente. A Fase III.2E usou surrogate."]),
    ]),
}


def painter_for(steps):
    def paint(progress):
        current = steps[0]
        for step in steps:
            if progress >= step[0]:
                current = step
        return frame(current[1], current[2], progress)
    return paint


def home(progress):
    if progress < 0.25:
        return frame("Programa", ["I₀ é fundamento de distinções.", "Não é campo, onda nem sinal mensurável."], progress)
    if progress < 0.5:
        return frame("Programa", ["Consciência e projeção dependem do fundamento.", "A ordem é ontológica, não uma cronologia física."], progress)
    if progress < 0.75:
        return frame("Programa", ["A TSQP propõe matriz e projeção.", "As equações não são leis físicas confirmadas."], progress)
    return frame("Programa", ["A CDR compara Pε com P₀.", "O acoplamento EEG–QRNG ainda não foi demonstrado."], progress)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (seconds, steps) in SCENES.items():
        write_video(name, seconds, painter_for(steps))
    write_video("programa.mp4", 12, home)


if __name__ == "__main__":
    main()
