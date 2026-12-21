#!/usr/bin/env python3
"""Refaz imagens e vídeos que a revisão encontrou fora da especificação."""

from pathlib import Path
import math
import subprocess

from PIL import Image, ImageDraw, ImageFont, ImageEnhance

ROOT = Path(__file__).resolve().parents[2]
ATLAS = ROOT / "atlas"
ASSETS = ATLAS / "assets" / "termos"
VIDEOS = ROOT / "media" / "videos"
SRC = Path("/opt/cursor/artifacts/assets")

DEJAVU = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
MATH = "/usr/share/fonts/truetype/noto/NotoSansMath-Regular.ttf"
W, H, FPS = 1280, 720, 12
BG = (7, 16, 28)
GOLD = (228, 196, 138)
TEAL = (127, 208, 214)
INK = (232, 236, 240)


def font(size, math=False):
    return ImageFont.truetype(MATH if math else DEJAVU, size)


def save_webp(im, dest):
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.convert("RGB").save(dest, "WEBP", quality=88)


def fit(im, size=(1280, 720)):
    im = im.convert("RGB")
    im.thumbnail(size, Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", size, BG)
    canvas.paste(im, ((size[0] - im.width) // 2, (size[1] - im.height) // 2))
    return canvas


def banner(im, text):
    draw = ImageDraw.Draw(im)
    draw.rectangle((0, 0, im.width, 54), fill=(7, 16, 28))
    draw.text((28, 14), text, font=font(24), fill=GOLD)
    return im


def install_images():
    fenomenal = fit(Image.open(SRC / "fenomenal-revisao.jpg"))
    draw = ImageDraw.Draw(fenomenal)
    draw.rectangle((0, 660, 1280, 720), fill=BG)
    draw.text((40, 676), "perspectiva subjetiva", font=font(22), fill=GOLD)
    draw.text((760, 676), "a mesma cena, vista compartilhada", font=font(22), fill=TEAL)
    save_webp(fenomenal, ASSETS / "podiua" / "fenomenal" / "imagem.webp")

    realidade = fit(Image.open(SRC / "realidade-revisao-2.jpg"))
    banner(realidade, "relações e configurações coerentes, não só objetos materiais")
    save_webp(realidade, ASSETS / "podiua" / "realidade" / "imagem.webp")

    proteina = fit(Image.open(SRC / "proteina-revisao.jpg"))
    banner(proteina, "proteína · duas conformações · não é DNA")
    save_webp(proteina, ASSETS / "cdr" / "proteina" / "imagem.webp")

    redraw_phi()
    redraw_eqep()
    fix_kappa_label()
    label_podiua()
    label_pc()
    redraw_kl()


def redraw_phi():
    im = Image.new("RGB", (1280, 720), BG)
    d = ImageDraw.Draw(im)
    d.text((48, 36), "Grau de manifestação fenomenológica", font=font(28), fill=GOLD)
    # φ = α × γ(Ψ_c) × κₙ₃(Ψₙ, Ψ₃)
    x, y = 250, 120
    d.text((x, y), "φ  =  α  ×  γ(Ψ", font=font(40), fill=INK)
    d.text((x + 268, y + 18), "c", font=font(22), fill=INK)
    d.text((x + 286, y), ")  ×  ", font=font(40), fill=INK)
    d.text((x + 400, y - 4), "κ", font=font(46, math=True), fill=INK)
    d.text((x + 432, y + 18), "n3", font=font(22), fill=INK)
    d.text((x + 468, y), "(Ψ", font=font(40), fill=INK)
    d.text((x + 522, y + 18), "n", font=font(22), fill=INK)
    d.text((x + 540, y), ", Ψ", font=font(40), fill=INK)
    d.text((x + 600, y + 18), "3", font=font(22), fill=INK)
    d.text((x + 616, y), ")", font=font(40), fill=INK)
    cards = [
        (70, "α", None, "intencionalidade"),
        (470, "γ(Ψ", "c", "coerência consciente"),
        (870, "κ", "n3", "coerência dimensional"),
    ]
    for x0, main, sub, label in cards:
        d.rounded_rectangle((x0, 250, x0 + 340, 470), radius=16, outline=TEAL, width=2)
        if main == "κ":
            d.text((x0 + 130, 290), "κ", font=font(42, math=True), fill=GOLD)
            d.text((x0 + 162, 318), "n3", font=font(22), fill=GOLD)
        elif sub:
            d.text((x0 + 100, 300), main, font=font(36), fill=GOLD)
            d.text((x0 + 168, 322), sub, font=font(20), fill=GOLD)
            d.text((x0 + 184, 300), ")", font=font(36), fill=GOLD)
        else:
            d.text((x0 + 145, 300), main, font=font(40), fill=GOLD)
        d.text((x0 + 36, 390), label, font=font(22), fill=INK)
    d.text((70, 520), "escala demonstrativa de φ", font=font(22), fill=TEAL)
    d.rounded_rectangle((70, 560, 1210, 600), radius=8, outline=TEAL, width=2)
    d.rectangle((72, 562, 620, 598), fill=GOLD)
    d.text((70, 630), "φ não é energia, luz física nem quantidade de consciência medida.", font=font(22), fill=INK)
    save_webp(im, ASSETS / "tsqp" / "phi" / "imagem.webp")


def redraw_eqep():
    im = Image.open(ASSETS / "tsqp" / "eqep" / "imagem.webp").convert("RGB")
    d = ImageDraw.Draw(im)
    d.rectangle((180, 90, 1120, 190), fill=BG)
    # iℏ ∂Ψ_c/∂t = [H₀ + P_c(α, γ, κ)] Ψ_c
    x, y = 250, 118
    d.text((x, y), "iℏ  ∂Ψ", font=font(36), fill=GOLD)
    d.text((x + 108, y + 16), "c", font=font(20), fill=GOLD)
    d.text((x + 124, y), "/∂t  =  [H", font=font(36), fill=GOLD)
    d.text((x + 292, y + 16), "0", font=font(20), fill=GOLD)
    d.text((x + 308, y), " + P", font=font(36), fill=GOLD)
    d.text((x + 372, y + 16), "c", font=font(20), fill=GOLD)
    d.text((x + 388, y), "(α, γ, ", font=font(36), fill=GOLD)
    d.text((x + 500, y - 2), "κ", font=font(40, math=True), fill=GOLD)
    d.text((x + 530, y), ")] Ψ", font=font(36), fill=GOLD)
    d.text((x + 600, y + 16), "c", font=font(20), fill=GOLD)
    d.rectangle((60, 210, 620, 310), fill=BG)
    d.text((70, 220), "H", font=font(26), fill=TEAL)
    d.text((92, 234), "0", font=font(16), fill=TEAL)
    d.text((108, 220), "  evolução de referência", font=font(26), fill=TEAL)
    d.text((70, 262), "P", font=font(26), fill=GOLD)
    d.text((90, 276), "c", font=font(16), fill=GOLD)
    d.text((106, 262), "  contribuição projetiva proposta", font=font(26), fill=GOLD)
    save_webp(im, ASSETS / "tsqp" / "eqep" / "imagem.webp")


def fix_kappa_label():
    im = Image.open(ASSETS / "tsqp" / "kappa" / "imagem.webp").convert("RGB")
    d = ImageDraw.Draw(im)
    d.rectangle((540, 640, 760, 710), fill=BG)
    d.text((575, 655), "κ", font=font(36, math=True), fill=GOLD)
    d.text((604, 672), "n3", font=font(18), fill=GOLD)
    save_webp(im, ASSETS / "tsqp" / "kappa" / "imagem.webp")


def label_podiua():
    im = Image.open(ASSETS / "podiua" / "podiua" / "imagem.webp").convert("RGB")
    d = ImageDraw.Draw(im)
    labels = [
        (28, "Matéria"),
        (168, "Realidade"),
        (310, "Projeção"),
        (455, "Consciência"),
        (620, "Informação Primária"),
    ]
    for y, text in labels:
        d.rectangle((16, y, 250, y + 32), fill=(7, 16, 28))
        d.text((24, y + 4), text, font=font(20), fill=GOLD)
    save_webp(im, ASSETS / "podiua" / "podiua" / "imagem.webp")


def label_pc():
    im = Image.open(ASSETS / "tsqp" / "pc" / "imagem.webp").convert("RGB")
    d = ImageDraw.Draw(im)
    d.rectangle((40, 640, 1240, 710), fill=BG)
    d.text((70, 658), "|Ψ", font=font(28), fill=TEAL)
    d.text((108, 672), "MQC", font=font(16), fill=TEAL)
    d.text((150, 658), "⟩", font=font(28), fill=TEAL)
    d.text((560, 654), "P", font=font(30), fill=GOLD)
    d.text((582, 670), "c", font=font(16), fill=GOLD)
    d.text((1040, 658), "|φ⟩", font=font(28), fill=TEAL)
    save_webp(im, ASSETS / "tsqp" / "pc" / "imagem.webp")


def redraw_kl():
    im = Image.new("RGB", (1280, 720), BG)
    d = ImageDraw.Draw(im)
    d.text((48, 32), "Divergência de Kullback–Leibler", font=font(28), fill=GOLD)
    d.text((470, 90), "D", font=font(32), fill=INK)
    d.text((494, 108), "KL", font=font(18), fill=INK)
    d.text((524, 90), "(P", font=font(32), fill=INK)
    d.text((556, 108), "ε", font=font(18), fill=INK)
    d.text((572, 90), " || P", font=font(32), fill=INK)
    d.text((640, 108), "0", font=font(18), fill=INK)
    d.text((654, 90), ")", font=font(32), fill=INK)
    base = 560
    left, right = 80, 1200

    def curve(mu, color, width=3):
        pts = []
        for i in range(left, right, 3):
            x = (i - 640) / 90
            y = base - math.exp(-0.5 * ((x - mu) ** 2)) * 280
            pts.append((i, y))
        d.line(pts, fill=color, width=width)
        return pts

    p0 = curve(-1.1, TEAL)
    pe = curve(1.1, GOLD)
    # highlight the non-overlap
    for (x, y0), (_, y1) in zip(p0, pe):
        if abs(y0 - y1) > 8:
            d.line((x, y0, x, y1), fill=(180, 90, 70), width=1)
    d.line((70, base, 1210, base), fill=TEAL, width=2)
    d.text((120, 600), "P", font=font(24), fill=TEAL)
    d.text((142, 614), "0", font=font(14), fill=TEAL)
    d.text((980, 600), "P", font=font(24), fill=GOLD)
    d.text((1002, 614), "ε", font=font(14), fill=GOLD)
    d.text((48, 660), "As regiões marcadas são a diferença. A divergência não é uma distância simétrica.", font=font(22), fill=INK)
    d.text((48, 690), "Dados ilustrativos. Não é resultado experimental.", font=font(18), fill=TEAL)
    save_webp(im, ASSETS / "cdr" / "kl" / "imagem.webp")


def load_term(group, term_id):
    return Image.open(ASSETS / group / term_id / "imagem.webp").convert("RGB")


def frame_base(title, caption):
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    d.text((36, 22), title, font=font(28), fill=GOLD)
    d.text((36, 62), "Representação conceitual. Não é comprovação experimental.", font=font(18), fill=TEAL)
    d.rectangle((0, 640, W, H), fill=(5, 12, 20))
    d.text((36, 662), caption, font=font(22), fill=INK)
    return im, d


def paste_fit(canvas, im, box):
    x0, y0, x1, y1 = box
    piece = im.copy()
    piece.thumbnail((x1 - x0, y1 - y0), Image.Resampling.LANCZOS)
    canvas.paste(piece, (x0 + (x1 - x0 - piece.width) // 2, y0 + (y1 - y0 - piece.height) // 2))


def write_video(name, seconds, painter):
    frames = Path("/tmp/revisao-frames") / name
    frames.mkdir(parents=True, exist_ok=True)
    total = int(seconds * FPS)
    for i in range(total):
        painter(i / max(1, total - 1)).save(frames / f"{i:04d}.png")
    out = VIDEOS / f"{name}.mp4"
    subprocess.run(
        ["ffmpeg", "-y", "-framerate", str(FPS), "-i", str(frames / "%04d.png"),
         "-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(out)],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    print("video", name, seconds)


def reveal_image(name, title, group, term_id, captions, seconds=9):
    src = load_term(group, term_id)

    def painter(u):
        idx = min(len(captions) - 1, int(u * len(captions)))
        im, d = frame_base(title, captions[idx])
        shown = src.copy()
        # reveal from the bottom or left according to progress, without a mere zoom
        cut = int(src.height * (1 - min(1, u * 1.15)))
        if cut > 0:
            cover = Image.new("RGB", (src.width, cut), BG)
            shown.paste(cover, (0, 0))
        paste_fit(im, shown, (40, 100, 1240, 620))
        return im

    write_video(name, seconds, painter)


def render_videos():
    sqp = load_term("tsqp", "sqp")
    parts = [
        sqp.crop((0, 80, 430, 620)),
        sqp.crop((430, 80, 850, 620)),
        sqp.crop((850, 80, 1280, 620)),
    ]

    def sqp_painter(u):
        captions = [
            "1. O estado informacional aparece sozinho.",
            "2. O componente consciente entra como estrutura distinta.",
            "3. A projeção entra como terceira estrutura.",
            "4. As três estruturas formam a unidade teórica SQP. Não é criatura.",
        ]
        stage = min(3, int(u * 4))
        im, d = frame_base("Ser Quântico Projetado", captions[stage])
        if stage < 3:
            paste_fit(im, parts[stage], (340, 140, 940, 600))
        else:
            paste_fit(im, sqp, (80, 120, 1200, 620))
        return im

    write_video("sqp", 9, sqp_painter)

    cons = load_term("podiua", "consciencia")

    def cons_painter(u):
        captions = [
            "1. O fundamento informacional já está presente.",
            "2. A consciência media. Ela não cria I₀.",
            "3. As possibilidades são organizadas.",
        ]
        stage = min(2, int(u * 3))
        im, d = frame_base("Consciência", captions[stage])
        shown = cons.copy()
        if stage == 0:
            shown = cons.crop((0, 0, 480, cons.height))
        elif stage == 1:
            shown = cons.crop((0, 0, 860, cons.height))
        paste_fit(im, shown, (60, 110, 1220, 620))
        return im

    write_video("consciencia", 9, cons_painter)

    proj = load_term("podiua", "projecao")

    def proj_painter(u):
        captions = [
            "1. Possibilidades ainda dispersas.",
            "2. Organização progressiva.",
            "3. Configuração coerente, ainda pré-manifesta.",
        ]
        stage = min(2, int(u * 3))
        im, d = frame_base("Projeção", captions[stage])
        if stage == 0:
            shown = ImageEnhance.Brightness(proj.crop((0, 0, 700, proj.height))).enhance(0.85)
        elif stage == 1:
            shown = proj.crop((200, 0, 1000, proj.height))
        else:
            shown = proj
        paste_fit(im, shown, (60, 110, 1220, 620))
        return im

    write_video("projecao", 10, proj_painter)

    fen = load_term("podiua", "fenomenal")

    def fen_painter(u):
        captions = [
            "1. Uma perspectiva subjetiva da cena.",
            "2. A mesma cena, de outro ponto de vista.",
            "3. A percepção não cria sozinha a realidade externa.",
        ]
        stage = min(2, int(u * 3))
        im, d = frame_base("Realidade fenomenal", captions[stage])
        if stage == 0:
            shown = fen.crop((0, 0, 640, 660))
        elif stage == 1:
            shown = fen.crop((640, 0, 1280, 660))
        else:
            shown = fen
        paste_fit(im, shown, (80, 110, 1200, 620))
        return im

    write_video("fenomenal", 9, fen_painter)

    reveal_image(
        "podiua-termo", "PODIUA", "podiua", "podiua",
        [
            "1. Informação Primária como fundamento abstrato.",
            "2. Consciência e projeção como níveis de manifestação.",
            "3. Realidade como domínio coerente.",
            "4. Matéria como manifestação estabilizada.",
            "5. Os cinco níveis juntos. Fundamentação, não linha do tempo.",
        ],
        11,
    )
    reveal_image(
        "dependencia", "Dependência ontológica", "podiua", "dependencia",
        [
            "1. I₀ na base.",
            "2. C, P e R dependem do nível anterior.",
            "3. M no topo. Dependência ontológica, não cronologia.",
        ],
        9,
    )
    reveal_image(
        "realidade", "Realidade", "podiua", "realidade",
        [
            "1. Formas ainda pouco relacionadas.",
            "2. As relações tornam a configuração coerente.",
            "3. Domínio de manifestação, não só objetos materiais.",
        ],
        9,
    )
    reveal_image(
        "materia", "Matéria", "podiua", "materia",
        [
            "1. Estrutura material com volume e textura.",
            "2. A forma permanece estável.",
            "3. Metáfora de manifestação estabilizada, não mecanismo físico novo.",
        ],
        9,
    )
    reveal_image(
        "cfq", "Consciência de Fase Quântica", "tsqp", "cfq",
        [
            "1. Fases dispersas.",
            "2. Alinhamento progressivo.",
            "3. γ(Ψc) figura a coerência postulada pela TSQP.",
        ],
        9,
    )
    reveal_image(
        "mqc", "Matriz Quântica Consciente", "tsqp", "mqc",
        [
            "1. Estados informacionais abstratos.",
            "2. Relações entre os estados.",
            "3. Substrato postulado pela TSQP. Não é objeto físico observado.",
        ],
        9,
    )
    reveal_image(
        "kappa", "Coerência dimensional", "tsqp", "kappa",
        [
            "1. Ψn e Ψ3 separados.",
            "2. Aproximação das duas estruturas.",
            "3. Região de correspondência κn3. Não é partícula.",
        ],
        8,
    )
    reveal_image(
        "holografia", "Holografia", "tsqp", "holografia",
        [
            "1. Domínio volumétrico, o bulk.",
            "2. Fronteira, o boundary.",
            "3. Correspondência proposta. HCP não é AdS/CFT original.",
        ],
        9,
    )

    def p0_painter(u):
        captions = [
            "1. Um estado atual.",
            "2. Estados seguintes com probabilidades distintas.",
            "3. P₀ é o modelo de referência. Matriz ilustrativa.",
        ]
        stage = min(2, int(u * 3))
        im, d = frame_base("Kernel de referência", captions[stage])
        d.text((80, 140), "P", font=font(32), fill=TEAL)
        d.text((104, 156), "0", font=font(18), fill=TEAL)
        states = ["A", "B", "C", "D"]
        probs = [0.10, 0.50, 0.30, 0.10]
        d.rounded_rectangle((80, 300, 240, 430), radius=12, outline=GOLD, width=3)
        d.text((140, 345), "I", font=font(28), fill=GOLD)
        d.text((158, 360), "t", font=font(16), fill=GOLD)
        if stage >= 1:
            for i, (name, p) in enumerate(zip(states, probs)):
                y = 180 + i * 100
                d.line((240, 365, 520, y + 30), fill=TEAL, width=max(2, int(p * 16)))
                d.rounded_rectangle((520, y, 700, y + 70), radius=10, outline=TEAL, width=2)
                d.text((545, y + 18), f"{name}   {p:.2f}", font=font(22), fill=INK)
        if stage >= 2:
            d.text((780, 320), "Cada linha soma 1.", font=font(24), fill=GOLD)
            d.text((780, 370), "Não é resultado experimental.", font=font(22), fill=INK)
        return im

    write_video("p0", 9, p0_painter)

    def dchi_painter(u):
        captions = [
            "1. Componentes independentes.",
            "2. Dependência estatística entre componentes.",
            "3. Δχ muda com a razão probabilística. Não mede consciência.",
        ]
        stage = min(2, int(u * 3))
        im, d = frame_base("Ganho local de integração", captions[stage])
        d.rounded_rectangle((120, 260, 380, 430), radius=12, outline=TEAL, width=3)
        d.rounded_rectangle((900, 260, 1160, 430), radius=12, outline=TEAL, width=3)
        d.text((180, 320), "parte 1", font=font(24), fill=TEAL)
        d.text((960, 320), "parte 2", font=font(24), fill=TEAL)
        if stage >= 1:
            d.line((380, 345, 900, 345), fill=GOLD, width=6)
        if stage >= 2:
            d.text((430, 480), "Δχ ilustrativo", font=font(28), fill=GOLD)
        return im

    write_video("deltachi", 9, dchi_painter)

    domains = {
        "energia": ("podiua", None, "cdr", "energia", "Domínio energia", "Resultado documentado: ε ≈ 0, relativo ao kernel. Não significa ausência de integração."),
        "fmri": ("cdr", "fmri", "fMRI", "Mapa de atividade. ε ≈ 0,06–0,08 documentado. Não mede consciência. Sem QRNG."),
        "mobilidade": ("cdr", "mobilidade", "Mobilidade", "Trajetórias entre regiões. Resultado documentado: ε ≈ 0."),
        "ecologia": ("cdr", "ecologia", "Ecologia", "Relações entre espécies e ambiente. Resultado documentado: ε ≈ 0."),
        "proteina": ("cdr", "proteina", "Proteína", "Duas conformações. ε ≈ 0 documentado. Não é descoberta biológica nova."),
        "eeg": ("cdr", "eeg", "EEG", "Eletrodos e série temporal. ε ≈ 0,04 documentado. Não lê pensamentos e não usa QRNG."),
        "rng": ("cdr", "rng", "RNG", "Sequência demonstrativa. Baseline estocástico: ε ≈ 0."),
    }
    # fix energia tuple misuse by handling domains explicitly
    domain_specs = [
        ("energia", "cdr", "energia", "Domínio energia", "ε ≈ 0 documentado, relativo ao kernel. Não é ausência de integração."),
        ("fmri", "cdr", "fmri", "Domínio fMRI", "ε ≈ 0,06–0,08 documentado. Não mede consciência e não liga EEG a QRNG."),
        ("mobilidade", "cdr", "mobilidade", "Domínio mobilidade", "Trajetórias entre regiões. ε ≈ 0 documentado para os dados e o modelo."),
        ("ecologia", "cdr", "ecologia", "Domínio ecologia", "Relações ecológicas. ε ≈ 0 não significa ausência dessas relações."),
        ("proteina", "cdr", "proteina", "Domínio proteína", "Conformações da proteína. ε ≈ 0 documentado. Não é descoberta nova."),
        ("eeg", "cdr", "eeg", "Domínio EEG", "Série temporal de EEG. ε ≈ 0,04 documentado. Sem relação causal com QRNG."),
        ("rng", "cdr", "rng", "Domínio RNG", "Sequência demonstrativa. Baseline: ε ≈ 0. Não prova seleção."),
    ]
    for name, group, term_id, title, result in domain_specs:
        src = load_term(group, term_id)

        def painter(u, src=src, title=title, result=result):
            caption = "1. O domínio analisado." if u < 0.45 else ("2. A análise compara transições com o kernel." if u < 0.75 else "3. " + result)
            im, d = frame_base(title, caption)
            paste_fit(im, src, (50, 110, 1230, 620))
            return im

        write_video(name, 9 if name != "mobilidade" else 8, painter)

    sync = load_term("cdr", "sincronizacao")

    def sync_painter(u):
        captions = [
            "1. EEG e QRNG em fluxos separados.",
            "2. Uma base temporal comum é exigida pelo protocolo.",
            "3. Os sinais só se alinham se a deriva for pequena.",
            "4. Critérios: sync_quality ≥ 0,95 e deriva ≤ 50 ms. Aquisição física ainda pendente.",
        ]
        stage = min(3, int(u * 4))
        im, d = frame_base("Sincronização EEG–QRNG", captions[stage])
        paste_fit(im, sync, (40, 110, 1240, 620))
        return im

    write_video("sincronizacao", 11, sync_painter)

    i0 = load_term("podiua", "i0")

    def i0_painter(u):
        captions = [
            "Representação conceitual. Não é visualização literal de I₀.",
            "Relações geométricas se organizam. I₀ não é onda, campo nem sinal.",
        ]
        im, d = frame_base("Informação Primária", captions[0 if u < 0.5 else 1])
        paste_fit(im, i0, (180, 110, 1100, 620))
        return im

    write_video("i0", 8, i0_painter)

    def home_painter(u):
        scenes = [
            (0.00, "podiua", "i0", "I₀ é fundamento de distinções. Não é campo, onda nem sinal."),
            (0.25, "tsqp", "sqp", "A TSQP propõe a unidade projetada. Não é entidade observada."),
            (0.50, "cdr", "kl", "A CDR compara Pε com P₀. ε é reponderação estatística."),
            (0.75, "cdr", "sincronizacao", "O acoplamento EEG–QRNG ainda não foi demonstrado."),
        ]
        chosen = scenes[0]
        for item in scenes:
            if u >= item[0]:
                chosen = item
        im, d = frame_base("Programa", chosen[3])
        paste_fit(im, load_term(chosen[1], chosen[2]), (80, 110, 1200, 620))
        return im

    write_video("programa", 12, home_painter)


if __name__ == "__main__":
    install_images()
    render_videos()
