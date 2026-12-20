# CDR — teoria, código e limite empírico

Este repositório reúne os documentos do projeto, o código da última validação publicada e o atlas de leitura.

## Como ler

Os PDFs estão em `teoria/`, nesta ordem. O índice com o título original de cada arquivo está em `teoria/README.md`.

1. `teoria/01-teoria-seres-quanticos-projetados.pdf`
2. `teoria/02-p1-consciencia-de-fase.pdf` a `teoria/06-p5-seres-quanticos-projetados.pdf`
3. `teoria/07-cdr.pdf`
4. `teoria/08-validacao-cruzada.pdf`
5. `teoria/09-eeg-qrng.pdf`
6. `teoria/10-podiua.pdf`

O atlas em `atlas/index.html` apresenta PODIUA, TSQP e CDR em português e em inglês. As cópias que o site abre ficam em `atlas/archive/` e têm o mesmo conteúdo. Os vídeos versionados ficam em `media/videos/`. Para o atlas local, copie-os com `python3 atlas/tools/sync_assets.py`. Eles podem ser gerados de novo com `python3 atlas/tools/render_sims.py` e `python3 atlas/tools/render_scenes.py`. P1 a P5 ficam dentro da TSQP, com o PDF principal. A CDR abre as três publicações. O glossário abre cada termo com foto, simulação, vídeo e legenda. Um tour percorre as páginas principais.

## O que já está no repositório

- Os dez PDFs do projeto, em `teoria/`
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
