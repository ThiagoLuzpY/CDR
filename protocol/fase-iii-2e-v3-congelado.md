# Fase III.2E v3 — protocolo congelado

Este documento trava as regras antes de qualquer dado sincronizado real ser analisado.

## Estado atual

- A Fase III.2E v2 terminou em entrada substituta.
- Classificação: `surrogate_primary_localized_predictive_lead_bic_limited`
- `empirical_claim_allowed`: falso
- A busca de 19 de dezembro de 2026 não encontrou arquivo público que cumpra o contrato.

## Alvo primário, já registrado

```text
janela: 30 segundos
lag: +5 janelas / +150 segundos
direção: EEG multicanal acrescentado à previsão do próximo estado do QRNG
modelo baseline: E2_QRNG_next_given_QRNG
modelo aumentado: E6_QRNG_next_given_QRNG_MCEEG
```

As outras direções continuam no programa como controles de assimetria. Elas não substituem o alvo primário depois que o dado real for aberto.

## Regras que permanecem

- H0: nenhum domínio acrescenta informação preditiva reproduzível sobre o futuro do outro, além da estrutura autorregressiva.
- O BIC oficial continua sendo o critério de complexidade. A falha de BIC na v2 não autoriza afrouxar o critério depois de ver o resultado.
- Qualquer revisão de F8 precisa ser escrita neste protocolo antes da análise do dado real.
- Controles negativos, holdout, consistência entre participantes, localização de lag e janela, guarda de comparações múltiplas e diagnóstico de saturação de épsilon permanecem obrigatórios.
- `sync_quality >= 0.95` e `|clock_drift_ms| <= 50`.
- Alinhamento escolhido para maximizar o sinal é rejeitado.

## O que libera uma afirmação empírica

A afirmação só pode ser considerada quando todas as condições abaixo forem verdadeiras:

1. `source_mode = real_concurrent_acquisition`
2. EEG e QRNG da mesma sessão e do mesmo participante
3. modo de sincronização aceito e registrado
4. contrato de colunas completo
5. gates oficiais avaliados no alvo primário
6. proveniência gravada junto com o resultado

Entrada substituta, arquivo público não sincronizado, pareamento posterior de arquivos independentes e dado sem registro de relógio permanecem fora da afirmação empírica.

## Como um arquivo entra no projeto

```bash
python3 -m intake caminho/do/arquivo.csv
```

O verificador classifica o arquivo. A análise CDR completa só começa depois dessa classificação.
