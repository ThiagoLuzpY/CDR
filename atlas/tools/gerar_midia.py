#!/usr/bin/env python3
"""Gera o catálogo de mídia dos termos novos, sem alterar os termos que já tinham mídia."""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

# video None means the specification says not to produce a video.
TSQP = {
    "tsqp": (True, "Representação de teoria proposta.", "Proposed-theory representation.",
             "Componentes da TSQP como hipótese, não como entidades observadas.",
             "TSQP components as a hypothesis, not as observed entities."),
    "ontoquantica": (True, "Representação de processo proposto pela TSQP.", "Representation of a process proposed by TSQP.",
                     "Estado de maior dimensionalidade e sua projeção observável, mantidos distintos.",
                     "A higher-dimensional state and its observable projection, kept distinct."),
    "pcd": (True, "Representação matemática e conceitual.", "Mathematical and conceptual representation.",
            "Região de compatibilidade κₙ₃ entre estruturas de dimensões diferentes.",
            "Compatibility region κₙ₃ between structures of different dimensions."),
    "erhq": (True, "Proposta interpretativa da TSQP.", "Interpretive proposal of TSQP.",
             "Estrutura volumétrica e fronteira com padrões correspondentes.",
             "Volumetric structure and boundary with corresponding patterns."),
    "colinearidade": (True, "Representação conceitual.", "Conceptual representation.",
                      "Estruturas alinhadas por compatibilidade, sem se tornarem a mesma entidade.",
                      "Structures aligned by compatibility, without becoming the same entity."),
    "codificacao": (False, "Hipótese conceitual da TSQP.", "Conceptual hypothesis of TSQP.",
                    "Padrões informacionais organizados. A MQC não é um computador.",
                    "Organized informational patterns. The MQC is not a computer."),
    "eqp": (False, "Formalização proposta, sem validação física estabelecida.", "Proposed formalization, without established physical validation.",
            "φ = α × γ(Ψc) × κₙ₃(Ψₙ, Ψ₃), com os três fatores identificados.",
            "φ = α × γ(Ψc) × κₙ₃(Ψₙ, Ψ₃), with the three factors identified."),
    "pse": (False, "Denominação em inglês da EQP.", "English name of the EQP.",
            "A mesma composição da EQP, com a denominação PSE.",
            "The same composition as the EQP, labeled PSE."),
    "alfa": (True, "Parâmetro teórico da TSQP.", "Theoretical parameter of TSQP.",
             "Curva α(t) como parâmetro matemático, não como força física.",
             "Curve α(t) as a mathematical parameter, not as a physical force."),
    "gama": (True, "Variável teórica, não medida neurofisiológica estabelecida.", "Theoretical variable, not an established neurophysiological measure.",
             "Padrões de fase e a notação γ(Ψc).",
             "Phase patterns and the notation γ(Ψc)."),
    "psic": (True, "Representação matemática da notação da TSQP.", "Mathematical representation of TSQP notation.",
             "Vetor de estado Ψc em um espaço abstrato.",
             "State vector Ψc in an abstract space."),
    "psin": (True, "Representação matemática e conceitual.", "Mathematical and conceptual representation.",
             "Ψₙ e sua representação tridimensional Ψ₃.",
             "Ψₙ and its three-dimensional representation Ψ₃."),
    "pc": (True, "Operador proposto na TSQP.", "Operator proposed in TSQP.",
           "Entrada, operador Pc e estado de saída.",
           "Input, operator Pc, and output state."),
    "ac": (False, "Formalismo proposto.", "Proposed formalism.",
           "Interface de acesso Ac, distinta da projeção Pc.",
           "Access interface Ac, distinct from projection Pc."),
    "projetado": (True, "Representação matemática da operação proposta.", "Mathematical representation of the proposed operation.",
                  "Estado de entrada e estado projetado |φ⟩ em regiões separadas.",
                  "Input state and projected state |φ⟩ in separate regions."),
    "informacional": (False, "Representação teórica abstrata.", "Abstract theoretical representation.",
                      "Estados e relações informacionais, sem aparência de arquivo.",
                      "Informational states and relations, without the look of a file."),
    "superposicao": (True, "Conceito do formalismo quântico convencional.", "Concept from conventional quantum formalism.",
                     "Estados-base e combinação linear, distintos de uma mistura estatística.",
                     "Basis states and a linear combination, distinct from a statistical mixture."),
    "hilbert": (True, "Estrutura matemática estabelecida.", "Established mathematical structure.",
                "Vetores e bases em uma projeção didática tridimensional.",
                "Vectors and bases in a didactic three-dimensional projection."),
    "hcp": (True, "Proposta interpretativa da TSQP, não componente original da AdS/CFT.", "Interpretive TSQP proposal, not an original AdS/CFT component.",
            "Bulk e boundary ligados pela operação HCP proposta.",
            "Bulk and boundary linked by the proposed HCP operation."),
    "bulk": (True, "Representação didática de conceito do formalismo holográfico.", "Didactic representation of a holographic-formalism concept.",
             "Domínio volumétrico com fronteira identificável.",
             "Volumetric domain with an identifiable boundary."),
    "boundary": (True, "Representação didática de conceito holográfico.", "Didactic representation of a holographic concept.",
                 "Fronteira com graus de liberdade representados na superfície.",
                 "Boundary with degrees of freedom represented on the surface."),
    "adscft": (True, "Formalismo estabelecido da física matemática.", "Established formalism of mathematical physics.",
               "Bulk gravitacional e teoria de fronteira, separados da extensão HCP.",
               "Gravitational bulk and boundary theory, separate from the HCP extension."),
    "kernelk": (False, "Representação matemática da formulação da TSQP.", "Mathematical representation of the TSQP formulation.",
                "Superfície e matriz de relações K(x,y), com valores ilustrativos.",
                "Surface and relation matrix K(x,y), with illustrative values."),
    "phiy": (False, "Representação matemática da variável local.", "Mathematical representation of the local variable.",
             "Campo φ(y) sobre uma superfície, com escala visual.",
             "Field φ(y) over a surface, with a visual scale."),
    "coerencia-projetiva": (False, "Representação conceitual.", "Conceptual representation.",
                            "Compatibilidade entre estado de origem, projeção e resultado.",
                            "Compatibility among origin state, projection, and result."),
    "operador-ontoquantico": (True, "Formalismo proposto, distinto da projeção P da PODIUA.", "Proposed formalism, distinct from PODIUA projection P.",
                              "Operador entre estado de origem e estado projetado.",
                              "Operator between an origin state and a projected state."),
}

NO_VIDEO = {
    "codificacao": "Vídeo não recomendado para este termo. A ideia é estrutural e matemática. A imagem e a simulação de organização informacional são mais didáticas.",
    "eqp": "Vídeo não recomendado. A fórmula é mais bem explicada por uma simulação matemática dinâmica, com os fatores sendo alterados e o resultado acompanhando as mudanças.",
    "pse": "Vídeo não recomendado. É uma denominação em inglês da EQP, não uma equação independente.",
    "ac": "Vídeo não obrigatório. Uma animação de diagrama matemático é suficiente. Não se inventa uma operação física de acesso à informação.",
    "informacional": "Vídeo não necessário. A animação conceitual contínua é suficiente para explicar o conceito.",
    "kernelk": "Vídeo não recomendado. A simulação matemática é mais clara e precisa.",
    "phiy": "Vídeo não necessário. A animação do campo e o gráfico são suficientes.",
    "coerencia-projetiva": "Vídeo não recomendado para este termo. A especificação numerada não define um vídeo próprio, e a compatibilidade é mais clara na imagem e na simulação.",
}

CDR = {
    "cdr": (True, "Framework matemático-estatístico.", "Mathematical-statistical framework."),
    "kernel": (True, "Representação matemática de um modelo de referência.", "Mathematical representation of a reference model."),
    "pe": (True, "Representação matemática da CDR.", "Mathematical representation of CDR."),
    "chi": (True, "Representação estatística. χ não é consciência.", "Statistical representation. χ is not consciousness."),
    "estado": (True, "Representação matemática de estado de sistema.", "Mathematical representation of a system state."),
    "theta": (False, "Representação estatística.", "Statistical representation."),
    "repeso": (False, "Mecanismo matemático da CDR.", "Mathematical mechanism of CDR."),
    "zeta": (False, "Operação matemática de normalização.", "Mathematical normalization operation."),
    "kl": (True, "Conceito estatístico estabelecido.", "Established statistical concept."),
    "minima": (True, "Princípio matemático e estatístico da formulação.", "Mathematical and statistical principle of the formulation."),
    "exponencial": (False, "Conceito estatístico estabelecido.", "Established statistical concept."),
    "markov": (True, "Conceito matemático estabelecido.", "Established mathematical concept."),
    "h0": (False, "Hipótese estatística.", "Statistical hypothesis."),
    "h1": (True, "Hipótese estatística. Não é resultado confirmado.", "Statistical hypothesis. Not a confirmed result."),
    "mda": (True, "Estrutura metodológica da CDR.", "Methodological structure of CDR."),
    "identificabilidade": (True, "Conceito estatístico.", "Statistical concept."),
    "fisher": (False, "Conceito estatístico estabelecido.", "Established statistical concept."),
    "hessiana": (False, "Conceito matemático.", "Mathematical concept."),
    "bic": (False, "Critério estatístico estabelecido.", "Established statistical criterion."),
    "mdl": (True, "Princípio estatístico e informacional.", "Statistical and informational principle."),
    "bayes": (False, "Ferramenta estatística bayesiana.", "Bayesian statistical tool."),
    "verossimilhanca": (False, "Conceito estatístico estabelecido.", "Established statistical concept."),
    "priors": (True, "Conceito bayesiano estabelecido.", "Established Bayesian concept."),
    "regime": (False, "Análise estatística.", "Statistical analysis."),
    "controle": (True, "Procedimento metodológico com dados sintéticos.", "Methodological procedure with synthetic data."),
    "surrogate": (True, "Técnica metodológica. Não é aquisição experimental real.", "Methodological technique. Not a real experimental acquisition."),
    "adversarial": (True, "Teste metodológico e estatístico.", "Methodological and statistical test."),
    "oos": (True, "Procedimento estatístico estabelecido.", "Established statistical procedure."),
    "sensibilidade": (False, "Análise de robustez.", "Robustness analysis."),
    "injectability": (True, "Teste metodológico em ambiente simulado.", "Methodological test in a simulated setting."),
    "suficiencia": (True, "Critério de avaliação da referência.", "Criterion for evaluating the reference."),
    "degenerescencia": (True, "Problema matemático e estatístico.", "Mathematical and statistical problem."),
    "falsificabilidade": (True, "Princípio metodológico.", "Methodological principle."),
    "colinearidade-param": (False, "Condição estatística de separação entre ε e θ.", "Statistical condition for separating ε and θ."),
}

CDR_NO_VIDEO = {
    "theta": "Vídeo não necessário. A simulação com controles é a forma mais adequada de explicar o conceito.",
    "repeso": "Vídeo não necessário. A sequência matemática animada é mais didática e precisa.",
    "zeta": "Vídeo não recomendado. A simulação de normalização em tempo real é suficiente.",
    "exponencial": "Vídeo não necessário. A visualização matemática dinâmica é mais adequada.",
    "h0": "Vídeo não necessário. A comparação matemática visual é suficiente.",
    "fisher": "Vídeo não necessário. A visualização matemática da curvatura e da sensibilidade dos parâmetros é mais precisa.",
    "hessiana": "Vídeo não necessário. Uma simulação interativa é muito mais explicativa.",
    "bic": "Vídeo não recomendado. A calculadora visual e o gráfico comparativo explicam o critério com maior precisão.",
    "bayes": "Vídeo não necessário. Uma comparação matemática dinâmica é mais apropriada.",
    "verossimilhanca": "Vídeo não necessário. A curva animada é suficiente.",
    "regime": "Vídeo não necessário. Um mapa dinâmico de regiões identificáveis é mais adequado.",
    "sensibilidade": "Vídeo não necessário. A visualização interativa da faixa de sensibilidade é mais útil.",
    "colinearidade-param": "Vídeo não recomendado para este termo. A separação entre as direções de ε e θ é mais clara na imagem e na simulação.",
}


def entry(group, term_id, video, kind_pt, kind_en, caption_pt, caption_en, no_video=None):
    sim = "eqp" if term_id == "pse" else term_id
    image = f"assets/termos/{group}/{term_id}/imagem.webp"
    record = {
        "image": image,
        "sim": sim,
        "video": f"/__cursor/assets/video/{term_id}.mp4" if video else None,
        "kindPt": kind_pt,
        "kindEn": kind_en,
        "altPt": caption_pt,
        "altEn": caption_en,
        "captionPt": caption_pt,
        "captionEn": caption_en,
        "videoPt": "Representação visual do conceito. Não é comprovação experimental.",
        "videoEn": "Visual representation of the concept. It is not experimental proof.",
    }
    if not video:
        record["noVideoPt"] = no_video
        record["noVideoEn"] = no_video
    return record


def main() -> None:
    current = (ROOT / "midia-termos.js").read_text()
    # Keep the already written PODIUA records and append the new families.
    prefix = current.rsplit("};", 1)[0].rstrip()
    if not prefix.endswith(","):
        prefix += ","
    records = {}
    for term_id, (video, kind_pt, kind_en, cap_pt, cap_en) in TSQP.items():
        records[term_id] = entry("tsqp", term_id, video, kind_pt, kind_en, cap_pt, cap_en, NO_VIDEO.get(term_id))
    for term_id, (video, kind_pt, kind_en) in CDR.items():
        caption = f"Composição científica própria do termo. {kind_pt}"
        records[term_id] = entry("cdr", term_id, video, kind_pt, kind_en, caption, caption, CDR_NO_VIDEO.get(term_id))
    body = json.dumps(records, ensure_ascii=False, indent=2)
    # json object includes outer braces; splice entries into the existing object.
    inner = body.strip()[1:-1].strip()
    text = prefix + "\n  " + inner.replace("\n", "\n  ") + "\n};\n"
    (ROOT / "midia-termos.js").write_text(text)
    print("termos", len(records))


if __name__ == "__main__":
    main()
