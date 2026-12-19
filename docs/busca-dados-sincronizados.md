# Busca de dados EEG + QRNG sincronizados

Data da busca: 19 de dezembro de 2026.

Objetivo: encontrar registros públicos em que EEG e QRNG tenham sido adquiridos na mesma sessão, no mesmo participante, com relação de relógio auditável. Esse é o contrato da Fase III.2E. Sem esse contrato, o resultado pode validar o programa e não pode sustentar uma afirmação empírica de acoplamento.

## Resultado

Não foi encontrado um conjunto público que cumpra o contrato confirmatório da CDR.

Os arquivos já usados no projeto continuam sendo os únicos insumos empíricos disponíveis aqui:

- Sleep-EDF Expanded, PhysioNet, EEG de sono
- ANU QRNG, sequência aleatória pública
- substituto da Fase III.2E, alinhado por software a partir dos artefatos anteriores

Esses insumos não compartilham aquisição física nem relógio experimental. A Fase III.2A–D e a Fase III.2E já registraram esse limite.

## Fontes verificadas

| Fonte | O que existe | Por que não serve para a afirmação confirmatória |
| --- | --- | --- |
| [OSF 6uh43](https://osf.io/6uh43), Ryan, George e Panesar | Pré-registro de um ensaio com QRNG CryptaLabs e EEG Muse 2 | O registro público marca `has_data: false`. Os arquivos abertos do projeto pai [f6c39](https://osf.io/f6c39) contêm bits de QRNG, logs ambientais e PDFs. Não há arquivo de EEG. O próprio pré-registro descreve sincronização de início em ±5 s, acima do limite de 50 ms da CDR. |
| [Zenodo 15767676](https://doi.org/10.5281/zenodo.15767676), Watanabe | EEG Muse e execuções de circuito quântico no Rigetti Ankaa-3 | O EEG foi gravado no Japão e o circuito foi executado nos Estados Unidos. O alinhamento é posterior, por timestamp. O arquivo público traz EEG bruto só dos cinco participantes com as correlações mais fortes. A licença é CC BY-NC 4.0. Pode ser estudado como material exploratório separado. Não é uma aquisição concorrente de QRNG contínuo. |
| [OpenNeuro ds008837](https://openneuro.org/datasets/ds008837) | EEG Galea/OpenBCI em realidade virtual | O QRNG da ANU foi usado só para sortear a ordem dos estímulos. Não há fluxo contínuo de QRNG gravado junto com o EEG como série temporal a prever. |
| [Global Consciousness Project](https://global-mind.org/extract.html) | Somas de 200 bits, um ensaio por segundo, rede mundial de REG | Há RNG público e carimbo de tempo. Não há EEG do participante. |
| Sleep-EDF + ANU, já usados na CDR | EEG real e QRNG real | As duas séries foram coletadas em momentos e lugares diferentes. |
| PEAR | Experimentos históricos de REG | Não há arquivo público de EEG concorrente com o REG. |

## O que um arquivo precisa ter

O verificador deste repositório exige, no mínimo:

- `subject_id`, `session_id`, `window_id`
- `window_start_utc`, `window_end_utc`, `eeg_timestamp_utc`, `qrng_timestamp_utc`
- `sync_quality` maior ou igual a 0,95
- `clock_drift_ms` com valor absoluto menor ou igual a 50
- canais e potências de EEG, inclusive o par multicanal
- estado, balanço de bits, taxa de transição e entropia do QRNG
- `source_mode` igual a `real_concurrent_acquisition`
- `sync_mode` em um dos modos aceitos e registrados

Um arquivo que falhe nesse contrato pode ser inspecionado. Ele não libera `empirical_claim_allowed`.

## Pedido a laboratórios

Laboratórios raramente enviam EEG bruto a um pesquisador independente sem acordo, ética e anonimização. O caminho útil é pedir o depósito público, ou um arquivo já anonimizado no contrato acima, e registrar a resposta. Um e-mail sem resposta não altera o estado científico do projeto.

## Próximo uso destes achados

1. Manter a busca registrada neste documento.
2. Quando um arquivo candidato aparecer, passá-lo primeiro pelo verificador.
3. Só então decidir se a Fase III.2E v3 pode ser executada como análise confirmatória.
4. Até lá, o atlas e o código permanecem no estado já publicado: protocolo pronto, afirmação empírica bloqueada.
