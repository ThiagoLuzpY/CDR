# CDR — teoria, código e limite empírico

Este repositório reúne os documentos do projeto, o código da última validação publicada e o atlas de leitura.

## Como ler

1. `Teoria dos Seres Quânticos Projetados.pdf`
2. `P1` a `P5`
3. `Core Distinguishability Relativity (CDR).pdf`
4. `CROSS-DOMAIN EMPIRICAL VALIDATION OF CORE DISTINGUISHABILITY RELATIVITY (CDR).pdf`
5. `Conditional EEG–QRNG Protocol Validation Of Core Distinguishability Relativity (CDR).pdf`
6. `PODIUA - A Theory of Information as Ontological Ground - v1.1.pdf`

O atlas em `atlas/index.html` apresenta PODIUA, TSQP e CDR em português e em inglês. Os vídeos ficam em `atlas/__cursor/assets/video/` e são gerados de novo com `python3 atlas/tools/render_sims.py` e `python3 atlas/tools/render_scenes.py`. P1 a P5 ficam dentro da TSQP, com o PDF principal. A CDR abre as três publicações. O glossário abre cada termo com foto, simulação, vídeo e legenda. Um tour percorre as páginas principais.

## O que já está no repositório

- Os dez PDFs do projeto
- `analysis/`: cópia do código publicado em [cdr-phase3.2-Regime-Lag-Conditional-EEG-RNG](https://github.com/ThiagoLuzpY/cdr-phase3.2-Regime-Lag-Conditional-EEG-RNG)
- `protocol/fase-iii-2e-v3-congelado.md`: alvo e regras travados antes de dado sincronizado real
- `docs/busca-dados-sincronizados.md`: busca pública de 19 de dezembro de 2026
- `intake/`: verificador que decide se um CSV pode seguir para análise confirmatória

## Estado científico

A CDR já mostrou que o estimador recupera estrutura injetada e que vários sistemas estruturados ficam compatíveis com o kernel de Markov pré-registrado. O acoplamento EEG–QRNG não foi demonstrado. A Fase III.2E validou o protocolo em entrada substituta e bloqueou a afirmação empírica.

A busca pública não encontrou um arquivo que cumpra o contrato de aquisição concorrente. Quando um arquivo candidato existir, ele entra assim:

```bash
python3 -m intake caminho/do/arquivo.csv
python3 -m unittest tests.test_intake
```

O código das fases anteriores continua em `analysis/` e deve ser executado a partir dessa pasta.

## Limite atual

Sem EEG e QRNG gravados juntos, com o mesmo relógio, o próximo resultado confirmatório não pode ser produzido só com os arquivos já publicados no GitHub.
