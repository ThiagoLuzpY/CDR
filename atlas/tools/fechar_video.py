#!/usr/bin/env python3
"""Legenda e codifica um vídeo 3D já renderizado."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
VIDEOS = ROOT / "media" / "videos"
POSTERS = ROOT / "atlas" / "assets" / "videos"
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

CAPTIONS = {
    "sqp": ("Ser Quântico Projetado", [
        (0.00, "O estado informacional aparece como estrutura própria."),
        (0.34, "O componente consciente entra como estrutura distinta."),
        (0.62, "A projeção organiza uma forma observável."),
        (0.82, "As três estruturas se relacionam. Não é criatura."),
    ]),
    "projetado": ("Estado projetado", [
        (0.00, "O estado de entrada permanece distinto."),
        (0.34, "O operador proposto transforma a representação."),
        (0.68, "Entrada e saída ficam lado a lado."),
    ]),
    "pc": ("Operador P_c", [
        (0.00, "Estado de entrada."),
        (0.34, "Operador proposto P_c."),
        (0.68, "Estado projetado. Formalismo proposto."),
    ]),
    "fenomenal": ("Realidade fenomenal", [
        (0.00, "A câmera começa perto da mesma cena."),
        (0.50, "O ponto de vista muda. Os objetos permanecem."),
        (0.82, "A vista compartilhada mostra a mesma cena de longe."),
    ]),
    "dependencia": ("Dependência ontológica", [
        (0.00, "A câmera percorre os níveis a partir de I₀."),
        (0.55, "Cada nível se apoia no anterior."),
        (0.82, "Dependência ontológica, não cronologia."),
    ]),
    "condicao": ("Condição de possibilidade", [
        (0.00, "A base aparece primeiro."),
        (0.45, "Os níveis superiores dependem da base."),
        (0.80, "Fundamentação, não uma sequência de eventos físicos."),
    ]),
    "podiua": ("PODIUA", [
        (0.00, "A estrutura informacional aparece."),
        (0.30, "Consciência e projeção surgem como domínios."),
        (0.58, "A estrutura se organiza como realidade."),
        (0.82, "A matéria aparece como manifestação estabilizada."),
    ]),
    "fisica": ("Domínio físico", [
        (0.00, "Objetos materiais interagem."),
        (0.70, "Exemplo do domínio físico. Não é a PODIUA inteira."),
    ]),
    "estabilizacao": ("Estabilização ontológica", [
        (0.00, "A mesma estrutura oscila."),
        (0.55, "A oscilação diminui."),
        (0.82, "A forma permanece estável. Metáfora conceitual."),
    ]),
    "kl": ("Divergência KL", [
        (0.00, "As duas distribuições começam iguais."),
        (0.55, "As distribuições se separam."),
        (0.82, "A divergência aumenta. Dados ilustrativos."),
    ]),
    "tsqp": ("TSQP", [
        (0.00, "Estado informacional abstrato."),
        (0.28, "Componente de coerência consciente proposto."),
        (0.55, "Operação de projeção."),
        (0.80, "Estado projetado. Modelo conceitual da TSQP."),
    ]),
    "cfq": ("CFQ", [
        (0.00, "Padrões de fase dispersos."),
        (0.60, "Os padrões se alinham."),
        (0.82, "Coerência consciente postulada pela TSQP."),
    ]),
    "compartilhada": ("Realidade compartilhada", [
        (0.00, "Primeira perspectiva da mesma cena."),
        (0.35, "Segunda perspectiva."),
        (0.65, "Terceira perspectiva."),
        (0.85, "A composição comum pode ser compartilhada."),
    ]),
    "materia": ("Matéria", [
        (0.00, "Uma configuração abstrata ainda sem contorno estável."),
        (0.55, "A forma ganha volume."),
        (0.82, "Movimento simbólico, não mecanismo físico real."),
    ]),
    "markov": ("Cadeia de Markov", [
        (0.00, "Um estado inicial."),
        (0.45, "Transições possíveis."),
        (0.80, "Uma trajetória percorre os estados. Dados ilustrativos."),
    ]),
    "falsificabilidade": ("Falsificabilidade", [
        (0.00, "Uma hipótese é apresentada."),
        (0.40, "O teste é aplicado."),
        (0.75, "O resultado contradiz a previsão. A hipótese admite falha."),
    ]),
    "mobilidade": ("Mobilidade", [
        (0.00, "Trajetórias entre regiões."),
        (0.60, "As transições se agrupam."),
        (0.82, "Resultado documentado: ε ≈ 0 para os dados e o modelo avaliados."),
    ]),
    "rng": ("RNG", [
        (0.00, "O aparelho gera uma sequência."),
        (0.50, "A sequência é analisada."),
        (0.82, "Resultado documentado: ε ≈ 0 no baseline testado."),
    ]),
    "fmri": ("fMRI", [
        (0.00, "Representação da aquisição por fMRI."),
        (0.50, "Os dados são organizados."),
        (0.82, "ε ≈ 0,06–0,08. Não mede consciência e não envolve QRNG."),
    ]),
    "eeg": ("EEG", [
        (0.00, "Eletrodos sobre o modelo de aquisição."),
        (0.50, "A série temporal aparece."),
        (0.82, "Resultado documentado: ε ≈ 0,04. Não demonstra causa com RNG."),
    ]),
    "proteina": ("Proteína", [
        (0.00, "A cadeia está estendida."),
        (0.55, "A conformação muda."),
        (0.82, "Resultado documentado: ε ≈ 0. Não é nova descoberta biológica."),
    ]),
    "sincronizacao": ("Sincronização", [
        (0.00, "EEG e QRNG em fluxos separados."),
        (0.35, "Uma base temporal comum é proposta."),
        (0.65, "Os sinais são alinhados para verificação."),
        (0.85, "Protocolo pendente: sync_quality ≥ 0,95 e deriva ≤ 50 ms."),
    ]),
    "bulk": ("Bulk", [
        (0.00, "A câmera entra na geometria volumétrica."),
        (0.70, "O travelling segue até a fronteira."),
    ]),
    "boundary": ("Boundary", [
        (0.00, "A câmera parte do volume."),
        (0.70, "O deslocamento termina na superfície de fronteira."),
    ]),
    "cdr": ("CDR", [
        (0.00, "Distribuição de referência."),
        (0.35, "A reponderação é introduzida."),
        (0.65, "As distribuições são comparadas."),
        (0.85, "A hipótese testada é estatística."),
    ]),
    "pe": ("Kernel reponderado", [
        (0.00, "P₀ aparece primeiro."),
        (0.40, "A reponderação entra."),
        (0.75, "Pε é revelado. Cada distribuição soma 1."),
    ]),
    "h1": ("Hipótese H1", [
        (0.00, "Distribuição de referência."),
        (0.55, "A alternativa recebe reponderação positiva."),
        (0.82, "H1 é hipótese, não resultado confirmado."),
    ]),
    "acesso": ("Acesso ontológico", [
        (0.00, "Dois domínios distintos."),
        (0.45, "A região mediadora organiza a conexão."),
        (0.82, "A notação não é instrumento de medição física."),
    ]),
    "premanifesta": ("Realidade pré-manifesta", [
        (0.00, "Possibilidades dispersas."),
        (0.60, "Elas se organizam em uma configuração definida."),
        (0.82, "A cena termina antes da manifestação material."),
    ]),
    "coletiva": ("Realidade coletiva", [
        (0.00, "Elementos independentes."),
        (0.55, "As conexões aparecem."),
        (0.82, "A organização coletiva permanece compatível."),
    ]),
    "multiagente": ("Sistema multiagente", [
        (0.00, "Agentes independentes."),
        (0.40, "Configurações distintas."),
        (0.70, "A estrutura compartilhada preserva as diferenças."),
    ]),
    "feedback": ("Feedback ontológico", [
        (0.00, "A hierarquia principal aparece."),
        (0.50, "O retorno modifica a organização superior."),
        (0.82, "A base ontológica permanece intacta."),
    ]),
    "estado": ("Estado informacional I_t", [
        (0.00, "O primeiro estado aparece."),
        (0.50, "Os estados seguintes se sucedem."),
        (0.82, "A sequência mostra evolução, não prova experimental."),
    ]),
    "chi": ("Informação integrada χ", [
        (0.00, "Os componentes começam separados."),
        (0.55, "As dependências estatísticas os aproximam."),
        (0.82, "χ é estatístico. Não é consciência."),
    ]),
    "ecologia": ("Ecologia", [
        (0.00, "Nichos e recursos."),
        (0.50, "As espécies ocupam o ambiente."),
        (0.82, "Resultado documentado: ε ≈ 0. Não significa ausência de relações."),
    ]),
    "mda": ("MDA", [
        (0.00, "As camadas da arquitetura aparecem."),
        (0.70, "O procedimento de avaliação fica completo."),
    ]),
    "priors": ("Priors bayesianos", [
        (0.00, "A distribuição inicial."),
        (0.40, "Os dados entram."),
        (0.75, "A distribuição posterior aparece."),
    ]),
    "realidade": ("Realidade ontológica", [
        (0.00, "A configuração ainda está aberta."),
        (0.50, "Os limites organizam o domínio."),
        (0.82, "Manifestação coerente, sem explosão cósmica."),
    ]),
    "hilbert": ("Espaço de Hilbert", [
        (0.00, "Eixos e bases no espaço abstrato."),
        (0.50, "O estado ocupa o espaço."),
        (0.82, "A projeção visual é uma simplificação didática."),
    ]),
    "consciencia": ("Consciência ontológica", [
        (0.00, "O fundamento informacional já está presente."),
        (0.38, "O domínio mediador recebe relações. Ele não cria I₀."),
        (0.72, "As possibilidades se organizam. Representação conceitual."),
    ]),
    "projecao": ("Projeção ontológica", [
        (0.00, "Possibilidades distintas, ainda sem configuração manifesta."),
        (0.25, "Relações aparecem e a organização projetiva avança."),
        (0.50, "Surge uma configuração translúcida, ainda abstrata."),
        (0.75, "P — Projeção. Organização de possibilidades em uma configuração projetiva."),
    ]),
    "identificabilidade": ("Identificabilidade", [
        (0.00, "Dois parâmetros com resultados diferentes."),
        (0.55, "Depois, dois resultados quase indistinguíveis."),
    ]),
    "controle": ("Controle negativo", [
        (0.00, "Os dois grupos aparecem."),
        (0.55, "O grupo tratado muda."),
        (0.82, "O controle negativo permanece sem o efeito investigado."),
    ]),
    "energia": ("Energia", [
        (0.00, "O sistema e suas transições."),
        (0.50, "Comparação com o modelo de referência."),
        (0.82, "Resultado documentado: ε ≈ 0, relativo ao kernel."),
    ]),
}


def line_for(term, t):
    title, steps = CAPTIONS.get(term, (term, [(0.0, "Representação conceitual do termo.")]))
    current = steps[0][1]
    for start, text in steps:
        if t >= start:
            current = text
    return title, current


def stamp(path, title, line):
    im = Image.open(path).convert("RGB")
    draw = ImageDraw.Draw(im, "RGBA")
    w, h = im.size
    draw.rectangle((0, 0, w, 78), fill=(7, 16, 24, 200))
    draw.rectangle((0, h - 64, w, h), fill=(7, 16, 24, 210))
    draw.text((28, 14), title, font=ImageFont.truetype(FONT, 26), fill=(228, 196, 138, 255))
    draw.text((28, 46), "Representação conceitual. Não é comprovação experimental.", font=ImageFont.truetype(FONT, 16), fill=(127, 208, 214, 255))
    draw.text((28, h - 42), line, font=ImageFont.truetype(FONT, 20), fill=(232, 236, 240, 255))
    return im


VIDEO_NAME = {
    "podiua": "podiua-termo",
    "tsqp": "tsqp-termo",
    "cdr": "cdr-termo",
}


def main():
    term = sys.argv[1]
    src = Path(sys.argv[2])
    frames = sorted(src.glob("f*.png"))
    if len(frames) < 24:
        raise SystemExit(f"{term}: quadros insuficientes ({len(frames)})")
    stamped = src / "legendado"
    stamped.mkdir(exist_ok=True)
    for index, frame in enumerate(frames):
        title, line = line_for(term, index / max(1, len(frames) - 1))
        stamp(frame, title, line).save(stamped / frame.name)
    dest = VIDEOS / f"{VIDEO_NAME.get(term, term)}.mp4"
    fps = "30" if term == "projecao" else "12"
    subprocess.check_call([
        "ffmpeg", "-y", "-framerate", fps, "-i", str(stamped / "f%03d.png"),
        "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", str(dest),
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    POSTERS.mkdir(parents=True, exist_ok=True)
    Image.open(stamped / frames[0].name).convert("RGB").save(POSTERS / f"{VIDEO_NAME.get(term, term)}.jpg", quality=88)
    print("fechado", dest, flush=True)


if __name__ == "__main__":
    main()
