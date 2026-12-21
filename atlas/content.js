window.ATLAS = {
  pt: {
    brand: "Atlas científico",
    footer: "Thiago Luz · atlas de leitura, teoria e limite empírico",
    nav: [["inicio", "Início"], ["teorias", "Teorias"], ["glossario", "Glossário"], ["acervo", "Acervo"], ["resultados", "Resultados"], ["protocolo", "Protocolo"]],
    tourStart: "Começar o tour",
    tourNext: "Próximo",
    tourPrev: "Anterior",
    tourEnd: "Encerrar o tour",
    homeKicker: "PODIUA · TSQP · CDR",
    homeTitle: "Da informação à prova operacional",
    homeLead: "I₀ fundamenta consciência, projeção, realidade e matéria. A TSQP propõe a projeção. A CDR testa o que os dados ainda permitem afirmar.",
    homeSimLabel: "A simulação percorre informação, projeção, teste e o limite empírico.",
    homeVideoTitle: "A essência do programa",
    homeVideoLead: "I₀ é fundamento, não um campo. A TSQP propõe a projeção. A CDR só afirma o que o kernel e o protocolo permitem.",
    homePrimary: "Entrar nas teorias",
    homeSecondary: "Abrir o acervo",
    reelTitle: "Uma passagem breve pelo programa",
    reel: [
      ["img/podiua-ordem.jpg", "PODIUA", "A informação entra como condição anterior à consciência."],
      ["img/tsqp-acervo.jpg", "TSQP", "A consciência de fase organiza a projeção da realidade."],
      ["img/cdr-teoria.jpg", "CDR", "O kernel pré-registrado testa se resta estrutura além de Markov."],
      ["img/cdr-eeg.jpg", "EEG–QRNG", "O acoplamento só pode ser afirmado com aquisição sincronizada."]
    ],
    sequenceTitle: "A ordem em que o programa se lê",
    sequence: [
      ["01", "PODIUA", "A informação entra como condição anterior. Ainda não é o teste.", "#/teorias/podiua"],
      ["02", "TSQP", "A consciência de fase e a matriz consciente organizam a projeção.", "#/teorias/tsqp"],
      ["03", "CDR", "O kernel pré-registrado decide se resta estrutura além de Markov.", "#/teorias/cdr"],
      ["04", "Dados", "Só a aquisição sincronizada pode sustentar o acoplamento EEG–QRNG.", "#/protocolo"]
    ],
    layersTitle: "Três teorias, três estatutos",
    theoryOrder: ["podiua", "tsqp", "cdr"],
    theoriesTitle: "O que é cada teoria",
    theoriesLead: "Abra uma teoria para ver a explicação, o vídeo, as fórmulas e as publicações dela. P1 a P5 ficam dentro da TSQP. Os três PDFs da CDR ficam dentro da CDR.",
    openArchive: "Abrir o PDF principal",
    openDoc: "Abrir a publicação",
    openPdf: "Abrir PDF",
    backArchive: "Voltar ao acervo",
    backTheory: "Voltar à teoria",
    videoTitle: "Simulação em vídeo",
    highlightTitle: "Pontos fortes",
    formulaTitle: "Fórmulas principais",
    theories: {
      podiua: {
        title: "PODIUA",
        kicker: "Princípio ontológico",
        image: "img/podiua-ordem.jpg",
        formula: "Informação → Consciência → Projeção → Realidade → Matéria",
        card: "A informação como condição anterior. Uma publicação.",
        main: "podiua",
        pubs: ["podiua"],
        pubsTitle: "A publicação da PODIUA",
        pubsLead: "PODIUA tem um único PDF. A página da publicação traz o vídeo, os pontos fortes e o texto completo.",
        steps: ["Informação", "Consciência", "Projeção", "Realidade", "Matéria"],
        body: [
          "PODIUA foi a última formulação do programa e, na ordem de leitura, entra primeiro porque pergunta o que precisa existir antes da consciência, da projeção, da realidade e da matéria.",
          "A sequência não é uma cadeia mecânica nem um processo no tempo. É uma hierarquia de dependência ontológica.",
          "A versão 1.1 é uma revisão filosófica. Ela não substitui o teste da CDR."
        ],
        limit: "Estatuto atual: princípio conceitual. Não há, neste atlas, uma medida de I₀."
      },
      tsqp: {
        title: "TSQP",
        kicker: "Teoria dos Seres Quânticos Projetados",
        image: "img/tsqp-matriz.jpg",
        formula: "Φ = α · γ(Ψc) · κn3",
        card: "O livro principal e os módulos P1 a P5.",
        main: "teoria",
        pubs: ["teoria", "p1", "p2", "p3", "p4", "p5"],
        pubsTitle: "PDF principal e módulos P1 a P5",
        pubsLead: "O livro em português abre a TSQP. Em seguida vêm os cinco módulos em inglês, cada um com vídeo, destaques e fórmulas.",
        steps: ["Ψc", "γ(Ψc)", "κn3", "Φ"],
        body: [
          "A TSQP trata a consciência de fase quântica como variável causal na projeção da realidade observável.",
          "A projeção Φ reúne amplitude, coerência consciente e acoplamento dimensional. A Matriz Quântica Consciente é o substrato informacional dessa arquitetura.",
          "Os módulos P1 a P5 desenvolvem o mesmo edifício. Eles aparecem aqui, dentro da TSQP, e não soltos na página principal."
        ],
        limit: "Estatuto atual: teoria formal. A confirmação empírica depende do teste operacional."
      },
      cdr: {
        title: "CDR",
        kicker: "Core Distinguishability Relativity",
        image: "img/cdr-kernel.jpg",
        formula: "Δχ(I'; I) = log [ P0(I'|I) / Πk P0(I'k|I) ]",
        card: "A prova empírica, em três publicações.",
        main: "cdr",
        pubs: ["cdr", "cruzada", "eeg"],
        pubsTitle: "As três publicações da CDR",
        pubsLead: "A teoria canônica, a validação entre domínios e o protocolo EEG–QRNG. Cada uma tem vídeo, destaques e PDF próprio.",
        steps: ["P0 pré-registrado", "Δχ", "Pε", "ε = 0 ou ε > 0"],
        body: [
          "A CDR pergunta se as transições observadas exigem seleção dirigida por informação além de um kernel de Markov de referência.",
          "A hipótese nula é ε = 0. A alternativa pré-registrada é ε > 0. O kernel precisa estar fixado antes do teste.",
          "O acoplamento EEG–QRNG ainda não foi demonstrado. A terceira publicação registra esse limite."
        ],
        limit: "Estatuto atual: método operacional pronto. Afirmação empírica de acoplamento EEG–QRNG bloqueada."
      }
    },
    publicationsOrder: ["teoria", "p1", "p2", "p3", "p4", "p5", "cdr", "cruzada", "eeg", "podiua"],
    publications: {
      teoria: {
        group: "tsqp", theory: "tsqp", title: "Teoria dos Seres Quânticos Projetados", kicker: "PDF principal · português",
        image: "img/tsqp-acervo.jpg", detail: "img/capa-tsqp.jpg", video: "/__cursor/assets/video/mqc.mp4", pdf: "archive/teoria-tsqp.pdf",
        lead: "Livro de entrada da TSQP. Apresenta a projeção consciente, a matriz e o lugar da consciência na arquitetura.",
        videoLead: "A matriz gira em volume: cada esfera é um estado e cada fio dourado é um acoplamento.",
        highlights: [["Consciência estrutural", "A consciência entra como parte da arquitetura, não só como observadora."], ["EQP e EQEP", "O livro formula a equação do estado projetado e a evolução consciente."], ["Fronteira de rigor", "O texto separa a formulação teórica dos testes ainda em aberto."]],
        formulas: [["Projeção", "Φ = α · γ(Ψc) · κn3", "A projeção cresce quando intencionalidade, coerência e código dimensional se alinham."], ["Limite", "EQEP → Schrödinger", "A dinâmica consciente recupera Schrödinger quando o termo de interação tende a zero."]],
        body: ["O livro percorre premissas, conceitos-chave, base matemática, predições e limites de testabilidade.", "A leitura dos módulos P1 a P5 aprofunda cada peça dessa arquitetura."],
        limit: "O livro formula a teoria. Ele não é o resultado empírico da CDR."
      },
      p1: {
        group: "tsqp", theory: "tsqp", title: "P1 · Consciência de fase quântica", kicker: "Módulo TSQP · inglês",
        image: "img/p1-fase.jpg", detail: "assets/termos/tsqp/cfq/imagem.webp", video: "/__cursor/assets/video/cfq.mp4", pdf: "archive/p1.pdf",
        lead: "Define a CFQ como variável causal e projetiva, com γ(Ψc), κn3 e o kernel K(x,y).",
        videoLead: "As duas ondas de fase começam separadas e se aproximam até ficarem coerentes.",
        highlights: [["CFQ causal", "A consciência de fase deixa de ser só observadora e passa a variável de projeção."], ["EQP", "A equação junta intencionalidade, coerência, código dimensional e o kernel fenomenológico."], ["Estabilidade", "Variações bruscas de γ podem tornar a projeção instável."]],
        formulas: [["EQP", "φ(x) = α(t) · γ(Ψc) · κn3 · ∫ K(x,y) Ψ(y) dy", "φ(x) é a manifestação fenomenológica projetada."], ["Grau de projeção", "Φ = α(t) · γ(Ψc) · κn3", "O colapso exige coerência, intencionalidade e ressonância dimensional."]],
        body: ["P1 é o ponto de partida modular da TSQP.", "O artigo prepara a MQC em P2 e o formalismo holográfico em P3."],
        limit: "P1 propõe um quadro testável. A medida confirmatória fica com o protocolo empírico."
      },
      p2: {
        group: "tsqp", theory: "tsqp", title: "P2 · Matriz Quântica Consciente", kicker: "Módulo TSQP · inglês",
        image: "img/p2-matriz.jpg", detail: "img/p2-acoplamento.jpg", video: "/__cursor/assets/video/mqc.mp4", pdf: "archive/p2.pdf",
        lead: "Formaliza a MQC como substrato informacional não local e auto-regulado.",
        videoLead: "A matriz quântica consciente gira. As esferas são estados; os fios são acoplamentos.",
        highlights: [["Substrato", "A MQC organiza a projeção fenomenológica em espaço de Hilbert multidimensional."], ["Operador Ac", "O acesso consciente é tratado por operadores hermitianos."], ["Estabilidade", "A projeção fica estável quando α, γ e κn3 permanecem compatíveis."]],
        formulas: [["Estado projetado", "|φ⟩ = Pc |ΨMQC⟩", "O estado colapsado torna-se observável na realidade fenomenológica."], ["Estabilidade", "Φ → 1", "A estabilidade pede α estável, γ pouco variável e κn3 coerente."]],
        body: ["P2 dá forma matemática à matriz que P1 já usava como estrutura de fundo.", "As implicações citadas incluem simulação, computação quântica e interfaces mente-matéria, ainda no plano teórico."],
        limit: "A formalização da MQC não é, por si, uma validação experimental."
      },
      p3: {
        group: "tsqp", theory: "tsqp", title: "P3 · Formalismo holográfico", kicker: "Módulo TSQP · inglês",
        image: "img/p3-holografia.jpg", detail: "img/p3-borda.jpg", video: "/__cursor/assets/video/holografia.mp4", pdf: "archive/p3.pdf",
        lead: "Liga a dinâmica informacional consciente à dualidade AdS/CFT.",
        videoLead: "A luz sai do volume, o bulk, e chega à borda onde a informação é lida.",
        highlights: [["Interface", "A CFQ aparece como interface entre estados de dimensão superior e a realidade 3D."], ["HCP", "Os operadores de projeção holográfica consciente atuam entre o bulk AdS e a borda CFT."], ["Predições", "O artigo aponta testes indiretos por simulação, interferometria e espectroscopia."]],
        formulas: [["Bulk e borda", "|Φboundary⟩ = HCP |Ψbulk⟩", "A informação do bulk é projetada na fronteira observável."], ["Norma", "⟨Φ|Φ⟩ = ⟨Ψ| HCP† HCP |Ψ⟩", "A correspondência preserva a coerência informacional."]],
        body: ["P3 estende a TSQP ao vocabulário holográfico.", "A consciência entra como interface ativa de codificação e projeção."],
        limit: "As predições de P3 ainda dependem de teste indireto. Não há confirmação empírica neste atlas."
      },
      p4: {
        group: "tsqp", theory: "tsqp", title: "P4 · Aplicações cosmológicas", kicker: "Módulo TSQP · inglês",
        image: "img/p4-simulacao.jpg", detail: "img/p4-simulacao.jpg", video: "/__cursor/assets/video/p4.mp4", pdf: "archive/p4.pdf",
        lead: "Leva a MQC e a CFQ a questões de cosmologia, gravidade quântica e física informacional.",
        videoLead: "A simulação computacional compara trajetórias ilustrativas. Não é resultado experimental publicado.",
        highlights: [["Matéria e energia escuras", "O artigo as trata como fenômenos informacionais, em chave teórica."], ["Curvatura", "O colapso consciente é ligado a uma curvatura gravitacional quântica."], ["Simulação", "TensorFlow Quantum e Qiskit aparecem como vias de predição numérica."]],
        formulas: [["Arquitetura", "MQC + CFQ → cosmologia", "A mesma matriz e a mesma coerência são levadas à escala cosmológica."], ["Estatuto", "predição teórica", "As aplicações de P4 ainda não foram medidas neste programa."]],
        body: ["P4 amplia o alcance da TSQP sem mudar o estatuto teórico do conjunto.", "Singularidades, matéria escura e energia escura entram como hipóteses informacionais."],
        limit: "P4 permanece no plano teórico. Não há observação cosmológica confirmatória neste atlas."
      },
      p5: {
        group: "tsqp", theory: "tsqp", title: "P5 · Consolidação da TSQP", kicker: "Módulo TSQP · inglês",
        image: "img/p5-sintese.jpg", detail: "img/tsqp-matriz.jpg", video: "/__cursor/assets/video/sqp.mp4", pdf: "archive/p5.pdf",
        lead: "Fecha a unificação da TSQP e consolida as estruturas dos módulos anteriores.",
        videoLead: "Três estruturas, estado informacional, componente consciente e projeção, formam a unidade teórica SQP.",
        highlights: [["Revisão", "P5 retoma α, γ e κn3 depois de P1 a P4."], ["EQP definitiva", "A equação do estado projetado ganha a forma integral consolidada."], ["EQEP", "A evolução consciente é apresentada como generalização não unitária de Schrödinger."]],
        formulas: [["EQP", "φ(x,t) = α(t) · γ(Ψc) · κn3 · ∫ K(x,y) Ψ(y,t) dy", "Forma consolidada da projeção fenomenológica."], ["EQEP", "iℏ ∂Ψc/∂t = [H0 + Pc(α, γ, κ)] Ψc", "H0 é o hamiltoniano padrão; Pc é o operador projetivo consciente."]],
        body: ["P5 é o fechamento modular da TSQP.", "A consolidação mantém o critério de testabilidade e aponta a continuidade experimental."],
        limit: "A unificação formal não substitui o teste empírico da CDR."
      },
      cdr: {
        group: "cdr", theory: "cdr", title: "Core Distinguishability Relativity", kicker: "CDR · teoria",
        image: "img/cdr-teoria.jpg", detail: "img/cdr-repeso.jpg", video: "/__cursor/assets/video/p0.mp4", pdf: "archive/cdr.pdf",
        lead: "Texto canônico da CDR. Define Δχ, o kernel reponderado, H0 e H1.",
        videoLead: "Um estado percorre o kernel P₀. Os arcos são as transições esperadas antes do teste.",
        highlights: [["Pré-registro", "O kernel de referência é fixado antes do teste."], ["Não circularidade", "Δχ depende só de P0 e da transição candidata."], ["Falseabilidade", "Controles negativos, BIC e identificabilidade fazem parte da teoria."]],
        formulas: [["Ganho de integração", "Δχ(I'; I) = log [ P0(I'|I) / Πk P0(I'k|I) ]", "Mede o excesso da transição conjunta sobre as marginais."], ["Kernel reponderado", "Pε(I'|I) = P0(I'|I) exp(ε Δχ) / Z(I)", "Quando ε = 0, Pε volta exatamente a P0."], ["Hipóteses", "H0: ε = 0    H1: ε > 0", "As hipóteses são aninhadas."]],
        body: ["Relatividade, na CDR, significa relatividade ao kernel.", "Uma afirmação de seleção só é admissível se vencer a comparação penalizada, colapsar nos controles negativos e tiver ε identificável."],
        limit: "A teoria está pronta. A confirmação depende dos dados e do protocolo."
      },
      cruzada: {
        group: "cdr", theory: "cdr", title: "Validação empírica entre domínios", kicker: "CDR · segunda publicação",
        image: "img/cdr-dominios.jpg", detail: "img/cdr-oito-dominios.jpg", video: "/__cursor/assets/video/cruzada.mp4", pdf: "archive/validacao-cruzada.pdf",
        lead: "Aplica a CDR a sistemas estruturados, ao baseline de RNG e à primeira análise conjunta EEG + RNG.",
        videoLead: "Cada trecho mostra um domínio: energia, fMRI, mobilidade, ecologia, proteína, EEG e RNG.",
        highlights: [["Fase I", "O estimador recupera estrutura quando ela é injetada."], ["Domínios estruturados", "Energia, mobilidade, ecologia e proteína ficam perto de ε ≈ 0."], ["EEG + RNG", "A análise conjunta permaneceu estável e falsificável, com ε conjunto fraco."]],
        formulas: [["Suficiência", "ε ≈ 0", "O kernel de referência basta para a maior parte dos sistemas estruturados."], ["Residual neural", "ε pequeno e não nulo", "fMRI e EEG mostraram residual baixo, sem acoplamento forte."]],
        body: ["Esta é a segunda publicação da CDR.", "O RNG isolado permaneceu perto do nulo e colapsou nos controles."],
        limit: "A validação cruzada não demonstrou acoplamento robusto entre EEG e RNG."
      },
      eeg: {
        group: "cdr", theory: "cdr", title: "Protocolo condicional EEG–QRNG", kicker: "CDR · terceira publicação",
        image: "img/cdr-eeg.jpg", detail: "img/eeg-relogio.jpg", video: "/__cursor/assets/video/sincronizacao.mp4", pdf: "archive/eeg-qrng.pdf",
        lead: "Relata o nulo da Fase III.1, as pistas condicionais da III.2A–D e o alvo substituto da III.2E.",
        videoLead: "O EEG e o QRNG avançam juntos somente quando compartilham o mesmo relógio.",
        highlights: [["III.1", "O modelo conjunto mais rico não superou o melhor baseline de um só domínio."], ["III.2A–D", "Houve pistas exploratórias, sem candidato forte e sem aquisição conjunta."], ["III.2E", "O protocolo rodou em entrada substituta e ficou limitado pelo BIC."]],
        formulas: [["Alvo", "janela 30 s · lag +150 s", "EEG multicanal para o próximo estado do QRNG."], ["Contrato", "sync ≥ 0,95 · |deriva| ≤ 50 ms", "A afirmação empírica exige aquisição concorrente real."]],
        body: ["Esta é a terceira publicação da CDR.", "Sleep-EDF e ANU QRNG não foram gravados juntos, então o ciclo não estabelece acoplamento em tempo real."],
        limit: "A afirmação empírica continua bloqueada até haver EEG e QRNG da mesma sessão."
      },
      podiua: {
        group: "podiua", theory: "podiua", title: "PODIUA v1.1", kicker: "Publicação única · inglês",
        image: "img/podiua-acervo.jpg", detail: "img/podiua-ordem.jpg", video: "/__cursor/assets/video/i0.mp4", pdf: "archive/podiua.pdf",
        lead: "Revisão filosófica do princípio segundo o qual a informação é a condição anterior à consciência, à projeção, à realidade e à matéria.",
        videoLead: "Representação conceitual de relações geométricas. Não é visualização literal de I₀, nem onda ou campo.",
        highlights: [["Anterioridade", "A informação não está dentro do universo como um objeto entre outros."], ["Neutralidade", "O texto não identifica informação com Deus, energia, campo ou computação."], ["Limite da versão", "Extensões empíricas e matemáticas ficam para trabalhos posteriores."]],
        formulas: [["Sequência", "Informação → Consciência → Projeção → Realidade → Matéria", "Hierarquia de dependência, não processo mecânico."], ["I₀", "condição de possibilidade", "I₀ é tratado como limite conceitual, não como objeto medido."]],
        body: ["PODIUA pergunta o que precisa ser o caso para que uma realidade ordenada seja possível.", "A publicação é autônoma e conceitual."],
        limit: "PODIUA não é um resultado experimental e não substitui a CDR."
      }
    },
    archiveTitle: "Acervo",
    archiveLead: "A TSQP reúne o livro e P1 a P5. A CDR reúne as três publicações. PODIUA tem um único PDF. Cada ficha abre a publicação completa, com vídeo, e também o PDF direto.",
    groups: [
      ["tsqp", "TSQP", "Livro em português e os módulos P1 a P5."],
      ["cdr", "CDR", "Teoria, validação entre domínios e protocolo EEG–QRNG."],
      ["podiua", "PODIUA", "A publicação única do princípio ontológico."]
    ],
    resultsTitle: "O que os dados já mostraram",
    resultsLead: "A CDR já opera como instrumento. O acoplamento EEG–QRNG ainda não foi demonstrado.",
    results: [
      ["I", "O estimador recupera ε injetado", "O método detecta estrutura quando ela é colocada nos dados."],
      ["II", "Energia, mobilidade, ecologia e proteína em ε ≈ 0; fMRI com residual pequeno", "Na maior parte desses sistemas, o kernel de Markov pré-registrado é suficiente."],
      ["III.0", "EEG com residual fraco; RNG em ε ≈ 0", "Há um sinal neural pequeno e um baseline aleatório limpo."],
      ["III.1", "Nulo limpo no modelo conjunto", "O modelo mais rico não superou os baselines."],
      ["III.2A–D", "Pistas exploratórias, sem candidato forte", "Sleep-EDF e ANU QRNG não foram adquiridos juntos."],
      ["III.2E", "Pista substituta limitada pelo BIC", "O protocolo rodou. A afirmação empírica continua bloqueada."]
    ],
    protocolTitle: "Protocolo congelado",
    protocolLead: "O próximo teste confirmatório já tem alvo, limiar e regra de entrada.",
    protocolPoints: [
      "Janela de 30 segundos, lag de +150 segundos, EEG multicanal para o próximo estado do QRNG.",
      "sync_quality ≥ 0,95 e deriva absoluta ≤ 50 ms.",
      "A afirmação empírica exige source_mode = real_concurrent_acquisition.",
      "Em 19 de dezembro de 2026, a busca pública não encontrou arquivo aberto que cumpra esse contrato."
    ],
    protocolCmd: "python3 -m intake caminho/do/arquivo.csv"
  },
  en: {
    brand: "Scientific atlas",
    footer: "Thiago Luz · atlas of reading, theory, and empirical limit",
    nav: [["inicio", "Home"], ["teorias", "Theories"], ["glossario", "Glossary"], ["acervo", "Archive"], ["resultados", "Results"], ["protocolo", "Protocol"]],
    tourStart: "Start the tour",
    tourNext: "Next",
    tourPrev: "Previous",
    tourEnd: "End the tour",
    homeKicker: "PODIUA · TSQP · CDR",
    homeTitle: "From information to an operational test",
    homeLead: "I₀ grounds consciousness, projection, reality, and matter. TSQP proposes projection. CDR tests what the data still allow one to claim.",
    homeSimLabel: "The simulation walks through information, projection, the test, and the empirical limit.",
    homeVideoTitle: "The essence of the program",
    homeVideoLead: "I₀ is a ground, not a field. TSQP proposes projection. CDR claims only what the kernel and the protocol allow.",
    homePrimary: "Enter the theories",
    homeSecondary: "Open the archive",
    reelTitle: "A brief passage through the program",
    reel: [
      ["img/podiua-ordem.jpg", "PODIUA", "Information enters as the condition prior to consciousness."],
      ["img/tsqp-acervo.jpg", "TSQP", "Phase consciousness organizes the projection of reality."],
      ["img/cdr-teoria.jpg", "CDR", "The pre-registered kernel tests whether structure remains beyond Markov."],
      ["img/cdr-eeg.jpg", "EEG–QRNG", "Coupling can be claimed only with synchronized acquisition."]
    ],
    sequenceTitle: "The order in which the program is read",
    sequence: [
      ["01", "PODIUA", "Information enters as the prior condition. It is not yet the test.", "#/teorias/podiua"],
      ["02", "TSQP", "Phase consciousness and the conscious matrix organize projection.", "#/teorias/tsqp"],
      ["03", "CDR", "The pre-registered kernel decides whether structure remains beyond Markov.", "#/teorias/cdr"],
      ["04", "Data", "Only synchronized acquisition can support EEG–QRNG coupling.", "#/protocolo"]
    ],
    layersTitle: "Three theories, three statuses",
    theoryOrder: ["podiua", "tsqp", "cdr"],
    theoriesTitle: "What each theory is",
    theoriesLead: "Open a theory to see its explanation, video, formulas, and publications. P1 through P5 sit inside TSQP. The three CDR PDFs sit inside CDR.",
    openArchive: "Open the main PDF",
    openDoc: "Open the publication",
    openPdf: "Open PDF",
    backArchive: "Back to the archive",
    backTheory: "Back to the theory",
    videoTitle: "Video simulation",
    highlightTitle: "Strong points",
    formulaTitle: "Main formulas",
    theories: {
      podiua: {
        title: "PODIUA",
        kicker: "Ontological principle",
        image: "img/podiua-ordem.jpg",
        formula: "Information → Consciousness → Projection → Reality → Matter",
        card: "Information as the prior condition. One publication.",
        main: "podiua",
        pubs: ["podiua"],
        pubsTitle: "The PODIUA publication",
        pubsLead: "PODIUA has a single PDF. The publication page carries the video, the strong points, and the full text.",
        steps: ["Information", "Consciousness", "Projection", "Reality", "Matter"],
        body: [
          "PODIUA was the last formulation of the program and, in reading order, comes first because it asks what must exist before consciousness, projection, reality, and matter.",
          "The sequence is not a mechanical chain or a process in time. It is a hierarchy of ontological dependence.",
          "Version 1.1 is a philosophical revision. It does not replace the CDR test."
        ],
        limit: "Current status: conceptual principle. This atlas contains no measurement of I₀."
      },
      tsqp: {
        title: "TSQP",
        kicker: "Theory of Projected Quantum Beings",
        image: "img/tsqp-matriz.jpg",
        formula: "Φ = α · γ(Ψc) · κn3",
        card: "The main book and modules P1 through P5.",
        main: "teoria",
        pubs: ["teoria", "p1", "p2", "p3", "p4", "p5"],
        pubsTitle: "Main PDF and modules P1 through P5",
        pubsLead: "The Portuguese book opens TSQP. The five English modules follow, each with a video, highlights, and formulas.",
        steps: ["Ψc", "γ(Ψc)", "κn3", "Φ"],
        body: [
          "TSQP treats quantum phase consciousness as a causal variable in the projection of observable reality.",
          "The projection Φ joins amplitude, conscious coherence, and dimensional coupling. The Quantum Conscious Matrix is the informational substrate of this architecture.",
          "Modules P1 through P5 develop the same structure. They appear here, inside TSQP, rather than loose on the main page."
        ],
        limit: "Current status: formal theory. Empirical confirmation depends on the operational test."
      },
      cdr: {
        title: "CDR",
        kicker: "Core Distinguishability Relativity",
        image: "img/cdr-kernel.jpg",
        formula: "Δχ(I'; I) = log [ P0(I'|I) / Πk P0(I'k|I) ]",
        card: "The empirical test, in three publications.",
        main: "cdr",
        pubs: ["cdr", "cruzada", "eeg"],
        pubsTitle: "The three CDR publications",
        pubsLead: "The canonical theory, the cross-domain validation, and the EEG–QRNG protocol. Each has its own video, highlights, and PDF.",
        steps: ["Pre-registered P0", "Δχ", "Pε", "ε = 0 or ε > 0"],
        body: [
          "CDR asks whether observed transitions require information-driven selection beyond a reference Markov kernel.",
          "The null hypothesis is ε = 0. The pre-registered alternative is ε > 0. The kernel must be fixed before the test.",
          "EEG–QRNG coupling has not been demonstrated. The third publication records that limit."
        ],
        limit: "Current status: operational method ready. The empirical claim of EEG–QRNG coupling remains blocked."
      }
    },
    publicationsOrder: ["teoria", "p1", "p2", "p3", "p4", "p5", "cdr", "cruzada", "eeg", "podiua"],
    publications: {
      teoria: {
        group: "tsqp", theory: "tsqp", title: "Theory of Projected Quantum Beings", kicker: "Main PDF · Portuguese",
        image: "img/tsqp-acervo.jpg", detail: "img/capa-tsqp.jpg", video: "/__cursor/assets/video/mqc.mp4", pdf: "archive/teoria-tsqp.pdf",
        lead: "Entry book for TSQP. It presents conscious projection, the matrix, and the place of consciousness in the architecture.",
        videoLead: "The matrix rotates in volume: each sphere is a state and each gold thread is a coupling.",
        highlights: [["Structural consciousness", "Consciousness enters as part of the architecture, not only as an observer."], ["EQP and EQEP", "The book formulates the projected-state equation and conscious evolution."], ["Rigor boundary", "The text separates the theoretical formulation from tests that remain open."]],
        formulas: [["Projection", "Φ = α · γ(Ψc) · κn3", "Projection grows when intentionality, coherence, and dimensional code align."], ["Limit", "EQEP → Schrödinger", "Conscious dynamics recover Schrödinger when the interaction term tends to zero."]],
        body: ["The book covers premises, key concepts, mathematical basis, predictions, and limits of testability.", "Modules P1 through P5 deepen each piece of that architecture."],
        limit: "The book formulates the theory. It is not the empirical result of CDR."
      },
      p1: {
        group: "tsqp", theory: "tsqp", title: "P1 · Quantum phase consciousness", kicker: "TSQP module · English",
        image: "img/p1-fase.jpg", detail: "assets/termos/tsqp/cfq/imagem.webp", video: "/__cursor/assets/video/cfq.mp4", pdf: "archive/p1.pdf",
        lead: "Defines CFQ as a causal and projective variable, with γ(Ψc), κn3, and the kernel K(x,y).",
        videoLead: "The two phase waves start apart and move together until they become coherent.",
        highlights: [["Causal CFQ", "Phase consciousness stops being only an observer and becomes a projection variable."], ["EQP", "The equation joins intentionality, coherence, dimensional code, and the phenomenological kernel."], ["Stability", "Abrupt changes in γ can make the projection unstable."]],
        formulas: [["EQP", "φ(x) = α(t) · γ(Ψc) · κn3 · ∫ K(x,y) Ψ(y) dy", "φ(x) is the projected phenomenological manifestation."], ["Projection degree", "Φ = α(t) · γ(Ψc) · κn3", "Collapse requires coherence, intentionality, and dimensional resonance."]],
        body: ["P1 is the modular starting point of TSQP.", "The paper prepares the MQC in P2 and the holographic formalism in P3."],
        limit: "P1 proposes a testable framework. Confirmatory measurement belongs to the empirical protocol."
      },
      p2: {
        group: "tsqp", theory: "tsqp", title: "P2 · Quantum Conscious Matrix", kicker: "TSQP module · English",
        image: "img/p2-matriz.jpg", detail: "img/p2-acoplamento.jpg", video: "/__cursor/assets/video/mqc.mp4", pdf: "archive/p2.pdf",
        lead: "Formalizes the MQC as a non-local, self-regulating informational substrate.",
        videoLead: "The quantum conscious matrix rotates. Spheres are states; threads are couplings.",
        highlights: [["Substrate", "The MQC organizes phenomenological projection in a multidimensional Hilbert space."], ["Ac operator", "Conscious access is treated with Hermitian operators."], ["Stability", "Projection stays stable when α, γ, and κn3 remain compatible."]],
        formulas: [["Projected state", "|φ⟩ = Pc |ΨMQC⟩", "The collapsed state becomes observable in phenomenological reality."], ["Stability", "Φ → 1", "Stability asks for stable α, slowly varying γ, and coherent κn3."]],
        body: ["P2 gives mathematical form to the matrix that P1 already used as background structure.", "The cited implications include simulation, quantum computing, and mind-matter interfaces, still on the theoretical plane."],
        limit: "The formalization of the MQC is not, by itself, an experimental validation."
      },
      p3: {
        group: "tsqp", theory: "tsqp", title: "P3 · Holographic formalism", kicker: "TSQP module · English",
        image: "img/p3-holografia.jpg", detail: "img/p3-borda.jpg", video: "/__cursor/assets/video/holografia.mp4", pdf: "archive/p3.pdf",
        lead: "Links conscious informational dynamics to AdS/CFT duality.",
        videoLead: "Light leaves the volume, the bulk, and reaches the boundary where information is read.",
        highlights: [["Interface", "CFQ appears as the interface between higher-dimensional states and 3D reality."], ["HCP", "Conscious holographic projection operators act between the AdS bulk and the CFT boundary."], ["Predictions", "The paper points to indirect tests by simulation, interferometry, and spectroscopy."]],
        formulas: [["Bulk and boundary", "|Φboundary⟩ = HCP |Ψbulk⟩", "Bulk information is projected onto the observable boundary."], ["Norm", "⟨Φ|Φ⟩ = ⟨Ψ| HCP† HCP |Ψ⟩", "The correspondence preserves informational coherence."]],
        body: ["P3 extends TSQP into holographic vocabulary.", "Consciousness enters as an active interface of encoding and projection."],
        limit: "P3 predictions still depend on indirect test. This atlas contains no empirical confirmation."
      },
      p4: {
        group: "tsqp", theory: "tsqp", title: "P4 · Cosmological applications", kicker: "TSQP module · English",
        image: "img/p4-simulacao.jpg", detail: "img/p4-simulacao.jpg", video: "/__cursor/assets/video/p4.mp4", pdf: "archive/p4.pdf",
        lead: "Carries the MQC and CFQ into cosmology, quantum gravity, and informational physics.",
        videoLead: "The computational simulation compares illustrative trajectories. It is not a published experimental result.",
        highlights: [["Dark matter and dark energy", "The paper treats them as informational phenomena, in a theoretical key."], ["Curvature", "Conscious collapse is linked to quantum gravitational curvature."], ["Simulation", "TensorFlow Quantum and Qiskit appear as routes to numerical prediction."]],
        formulas: [["Architecture", "MQC + CFQ → cosmology", "The same matrix and the same coherence are carried to cosmological scale."], ["Status", "theoretical prediction", "P4 applications have not been measured in this program."]],
        body: ["P4 widens the reach of TSQP without changing the theoretical status of the set.", "Singularities, dark matter, and dark energy enter as informational hypotheses."],
        limit: "P4 remains theoretical. This atlas contains no confirmatory cosmological observation."
      },
      p5: {
        group: "tsqp", theory: "tsqp", title: "P5 · TSQP consolidation", kicker: "TSQP module · English",
        image: "img/p5-sintese.jpg", detail: "img/tsqp-matriz.jpg", video: "/__cursor/assets/video/sqp.mp4", pdf: "archive/p5.pdf",
        lead: "Closes the unification of TSQP and consolidates the structures of the earlier modules.",
        videoLead: "Three structures, informational state, conscious component, and projection, form the theoretical SQP unit.",
        highlights: [["Review", "P5 returns to α, γ, and κn3 after P1 through P4."], ["Definitive EQP", "The projected-state equation receives its consolidated integral form."], ["EQEP", "Conscious evolution is presented as a non-unitary generalization of Schrödinger."]],
        formulas: [["EQP", "φ(x,t) = α(t) · γ(Ψc) · κn3 · ∫ K(x,y) Ψ(y,t) dy", "Consolidated form of phenomenological projection."], ["EQEP", "iℏ ∂Ψc/∂t = [H0 + Pc(α, γ, κ)] Ψc", "H0 is the standard Hamiltonian; Pc is the conscious projective operator."]],
        body: ["P5 is the modular closing of TSQP.", "The consolidation keeps the testability criterion and points to experimental continuity."],
        limit: "Formal unification does not replace the empirical CDR test."
      },
      cdr: {
        group: "cdr", theory: "cdr", title: "Core Distinguishability Relativity", kicker: "CDR · theory",
        image: "img/cdr-teoria.jpg", detail: "img/cdr-repeso.jpg", video: "/__cursor/assets/video/p0.mp4", pdf: "archive/cdr.pdf",
        lead: "Canonical CDR text. It defines Δχ, the reweighted kernel, H0, and H1.",
        videoLead: "A state travels the P₀ kernel. The arcs are the transitions expected before the test.",
        highlights: [["Pre-registration", "The reference kernel is fixed before the test."], ["Non-circularity", "Δχ depends only on P0 and the candidate transition."], ["Falsifiability", "Negative controls, BIC, and identifiability are part of the theory."]],
        formulas: [["Integration gain", "Δχ(I'; I) = log [ P0(I'|I) / Πk P0(I'k|I) ]", "Measures the excess of the joint transition over the marginals."], ["Reweighted kernel", "Pε(I'|I) = P0(I'|I) exp(ε Δχ) / Z(I)", "When ε = 0, Pε returns exactly to P0."], ["Hypotheses", "H0: ε = 0    H1: ε > 0", "The hypotheses are nested."]],
        body: ["Relativity, in CDR, means kernel-relativity.", "A selection claim is admissible only if it wins penalized comparison, collapses under negative controls, and has identifiable ε."],
        limit: "The theory is ready. Confirmation depends on the data and the protocol."
      },
      cruzada: {
        group: "cdr", theory: "cdr", title: "Cross-domain empirical validation", kicker: "CDR · second publication",
        image: "img/cdr-dominios.jpg", detail: "img/cdr-oito-dominios.jpg", video: "/__cursor/assets/video/cruzada.mp4", pdf: "archive/validacao-cruzada.pdf",
        lead: "Applies CDR to structured systems, the RNG baseline, and the first joint EEG + RNG analysis.",
        videoLead: "Each segment shows one domain: energy, fMRI, mobility, ecology, protein, EEG, and RNG.",
        highlights: [["Phase I", "The estimator recovers structure when that structure is injected."], ["Structured domains", "Energy, mobility, ecology, and protein remain near ε ≈ 0."], ["EEG + RNG", "The joint analysis stayed stable and falsifiable, with a weak joint ε."]],
        formulas: [["Sufficiency", "ε ≈ 0", "The reference kernel is enough for most structured systems."], ["Neural residual", "small non-zero ε", "fMRI and EEG showed a low residual, without strong coupling."]],
        body: ["This is the second CDR publication.", "Isolated RNG remained near the null and collapsed under controls."],
        limit: "The cross-domain validation did not demonstrate robust coupling between EEG and RNG."
      },
      eeg: {
        group: "cdr", theory: "cdr", title: "Conditional EEG–QRNG protocol", kicker: "CDR · third publication",
        image: "img/cdr-eeg.jpg", detail: "img/eeg-relogio.jpg", video: "/__cursor/assets/video/sincronizacao.mp4", pdf: "archive/eeg-qrng.pdf",
        lead: "Reports the Phase III.1 null, the conditional leads of III.2A–D, and the surrogate target of III.2E.",
        videoLead: "EEG and QRNG advance together only when they share the same clock.",
        highlights: [["III.1", "The richer joint model did not outperform the strongest single-domain baseline."], ["III.2A–D", "There were exploratory leads, with no strong candidate and no joint acquisition."], ["III.2E", "The protocol ran on surrogate input and remained limited by BIC."]],
        formulas: [["Target", "30 s window · +150 s lag", "Multichannel EEG predicting the next QRNG state."], ["Contract", "sync ≥ 0.95 · |drift| ≤ 50 ms", "An empirical claim requires real concurrent acquisition."]],
        body: ["This is the third CDR publication.", "Sleep-EDF and ANU QRNG were not recorded together, so the cycle does not establish real-time coupling."],
        limit: "The empirical claim remains blocked until EEG and QRNG come from the same session."
      },
      podiua: {
        group: "podiua", theory: "podiua", title: "PODIUA v1.1", kicker: "Single publication · English",
        image: "img/podiua-acervo.jpg", detail: "img/podiua-ordem.jpg", video: "/__cursor/assets/video/i0.mp4", pdf: "archive/podiua.pdf",
        lead: "Philosophical revision of the principle that information is the condition prior to consciousness, projection, reality, and matter.",
        videoLead: "Conceptual representation of geometric relations. It is not a literal view of I₀, and not a wave or a field.",
        highlights: [["Priority", "Information is not inside the universe as one object among others."], ["Neutrality", "The text does not identify information with God, energy, field, or computation."], ["Version limit", "Empirical and mathematical extensions are reserved for later work."]],
        formulas: [["Sequence", "Information → Consciousness → Projection → Reality → Matter", "A hierarchy of dependence, not a mechanical process."], ["I₀", "condition of possibility", "I₀ is treated as a conceptual limit, not as a measured object."]],
        body: ["PODIUA asks what must be the case for an ordered reality to be possible.", "The publication is autonomous and conceptual."],
        limit: "PODIUA is not an experimental result and does not replace CDR."
      }
    },
    archiveTitle: "Archive",
    archiveLead: "TSQP gathers the book and P1 through P5. CDR gathers the three publications. PODIUA has a single PDF. Each card opens the full publication, with video, and the direct PDF.",
    groups: [
      ["tsqp", "TSQP", "Portuguese book and modules P1 through P5."],
      ["cdr", "CDR", "Theory, cross-domain validation, and the EEG–QRNG protocol."],
      ["podiua", "PODIUA", "The single publication of the ontological principle."]
    ],
    resultsTitle: "What the data have already shown",
    resultsLead: "CDR already operates as an instrument. EEG–QRNG coupling has not been demonstrated.",
    results: [
      ["I", "The estimator recovers injected ε", "The method detects structure when that structure is placed in the data."],
      ["II", "Energy, mobility, ecology, and protein at ε ≈ 0; fMRI with a small residual", "In most of these systems, the pre-registered Markov kernel is sufficient."],
      ["III.0", "EEG with a weak residual; RNG at ε ≈ 0", "There is a small neural signal and a clean random baseline."],
      ["III.1", "Clean null in the joint model", "The richer model did not outperform the baselines."],
      ["III.2A–D", "Exploratory leads, no strong candidate", "Sleep-EDF and ANU QRNG were not co-acquired."],
      ["III.2E", "Surrogate lead limited by BIC", "The protocol ran. The empirical claim remains blocked."]
    ],
    protocolTitle: "Frozen protocol",
    protocolLead: "The next confirmatory test already has a target, a threshold, and an entry rule.",
    protocolPoints: [
      "30-second window, +150-second lag, multichannel EEG predicting the next QRNG state.",
      "sync_quality ≥ 0.95 and absolute drift ≤ 50 ms.",
      "An empirical claim requires source_mode = real_concurrent_acquisition.",
      "On 19 December 2026, the public search found no open file that meets this contract."
    ],
    protocolCmd: "python3 -m intake path/to/file.csv"
  }
};
