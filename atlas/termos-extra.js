window.TERM_BANK = window.TERM_BANK || { items: {} };

Object.assign(window.TERM_BANK.items, {
  "operador-ontoquantico": {
    group: "tsqp", cats: ["matematico"], status: "formalizacao", symbol: "",
    related: ["pc", "ontoquantica", "projetado"],
    image: "img/termos/termo-pc.svg",
    pt: { title: "Operador de Projeção Ontoquântica", acronym: "" },
    en: { title: "Ontoquantum projection operator", acronym: "" }
  },
  p1: {
    group: "tsqp", cats: ["matematico"], status: "formalizacao", symbol: "P1",
    related: ["cfq", "eqp", "gama", "alfa"],
    image: "img/p1-fase.jpg",
    pt: { title: "P1 · CFQ e codificação fenomenológica quântica", acronym: "P1" },
    en: { title: "P1 · CFQ and quantum phenomenological coding", acronym: "P1" }
  },
  p2: {
    group: "tsqp", cats: ["matematico"], status: "formalizacao", symbol: "P2",
    related: ["mqc", "eqep", "pc", "ac"],
    image: "img/p2-matriz.jpg",
    pt: { title: "P2 · MQC e equação da evolução projetiva", acronym: "P2" },
    en: { title: "P2 · MQC and the projective evolution equation", acronym: "P2" }
  },
  p3: {
    group: "tsqp", cats: ["fisico", "matematico"], status: "hipotese", symbol: "P3",
    related: ["hcp", "adscft", "bulk", "boundary"],
    image: "img/p3-holografia.jpg",
    pt: { title: "P3 · Consciência e holografia", acronym: "P3" },
    en: { title: "P3 · Consciousness and holography", acronym: "P3" }
  },
  p4: {
    group: "tsqp", cats: ["matematico"], status: "simulacao", symbol: "P4",
    related: ["mqc", "cfq", "eqp"],
    image: "img/p4-simulacao.jpg",
    pt: { title: "P4 · Simulações e testes computacionais", acronym: "P4" },
    en: { title: "P4 · Simulations and computational tests", acronym: "P4" }
  },
  p5: {
    group: "tsqp", cats: ["filosofico"], status: "hipotese", symbol: "P5",
    related: ["cfq", "ontoquantica", "sqp"],
    image: "img/p5-sintese.jpg",
    pt: { title: "P5 · Bases para uma física ontoquântica da vida", acronym: "P5" },
    en: { title: "P5 · Bases for an ontoquantum physics of life", acronym: "P5" }
  },
  "tsqp-propoe": {
    group: "tsqp", cats: ["filosofico"], status: "hipotese", symbol: "",
    related: ["tsqp", "mqc", "cfq"],
    image: "img/termos/termo-tsqp.svg",
    pt: { title: "O que a TSQP propõe", acronym: "" },
    en: { title: "What TSQP proposes", acronym: "" }
  },
  "tsqp-limites": {
    group: "tsqp", cats: ["experimental"], status: "pendente", symbol: "",
    related: ["mqc", "cfq", "adscft"],
    image: "img/termos/termo-tsqp.svg",
    pt: { title: "O que ainda não está demonstrado", acronym: "" },
    en: { title: "What has not yet been demonstrated", acronym: "" }
  },
  "tsqp-mq": {
    group: "tsqp", cats: ["fisico"], status: "formalizacao", symbol: "",
    related: ["tsqp", "hilbert", "superposicao"],
    image: "img/termos/termo-hilbert.svg",
    pt: { title: "TSQP e mecânica quântica convencional", acronym: "" },
    en: { title: "TSQP and conventional quantum mechanics", acronym: "" }
  },
  "tsqp-simulacao": {
    group: "tsqp", cats: ["experimental"], status: "simulacao", symbol: "",
    related: ["eqp", "p4"],
    image: "img/p4-simulacao.jpg",
    pt: { title: "Simulação e validação experimental", acronym: "" },
    en: { title: "Simulation and experimental validation", acronym: "" }
  },
  "fase-i": {
    group: "cdr", cats: ["experimental"], status: "simulacao", symbol: "",
    related: ["epsilon", "injectability", "controle"],
    image: "img/termos/termo-injectability.svg",
    pt: { title: "Fase I · Validação controlada canônica", acronym: "" },
    en: { title: "Phase I · Canonical controlled validation", acronym: "" }
  },
  "fase-ii": {
    group: "cdr", cats: ["experimental"], status: "empirico", symbol: "",
    related: ["energia", "fmri", "mobilidade", "ecologia", "proteina"],
    image: "img/cdr-dominios.jpg",
    pt: { title: "Fase II · Validação em múltiplos domínios", acronym: "" },
    en: { title: "Phase II · Validation across domains", acronym: "" }
  },
  "fase-iii0": {
    group: "cdr", cats: ["experimental"], status: "exploratorio", symbol: "",
    related: ["eeg", "rng", "epsilon"],
    image: "img/termos/termo-eeg.jpg",
    pt: { title: "Fase III.0 · Análise EEG e RNG", acronym: "" },
    en: { title: "Phase III.0 · EEG and RNG analysis", acronym: "" }
  },
  "fase-iii1": {
    group: "cdr", cats: ["experimental"], status: "nulo", symbol: "",
    related: ["h0", "eeg", "rng"],
    image: "img/termos/termo-h0.svg",
    pt: { title: "Fase III.1 · Nulo limpo", acronym: "" },
    en: { title: "Phase III.1 · Clean null", acronym: "" }
  },
  "fase-iii2ad": {
    group: "cdr", cats: ["experimental"], status: "exploratorio", symbol: "",
    related: ["bic", "sincronizacao"],
    image: "img/cdr-eeg.jpg",
    pt: { title: "Fase III.2A–D · Exploração com dados públicos", acronym: "" },
    en: { title: "Phase III.2A–D · Exploration with public data", acronym: "" }
  },
  "fase-iii2e": {
    group: "cdr", cats: ["experimental"], status: "surrogate", symbol: "",
    related: ["surrogate", "bic", "aquisicao"],
    image: "img/termos/termo-sincronizacao.jpg",
    pt: { title: "Fase III.2E · Surrogate primary localized predictive lead", acronym: "" },
    en: { title: "Phase III.2E · Surrogate primary localized predictive lead", acronym: "" }
  },
  aquisicao: {
    group: "cdr", cats: ["experimental"], status: "pendente", symbol: "",
    related: ["sincronizacao", "fase-iii2e"],
    image: "img/termos/termo-sincronizacao.jpg",
    pt: { title: "Aquisição física simultânea", acronym: "" },
    en: { title: "Simultaneous physical acquisition", acronym: "" }
  },
  distinguibilidade: {
    group: "cdr", cats: ["estatistico"], status: "formalizacao", symbol: "",
    related: ["kl", "pe", "p0"],
    image: "img/termos/termo-kl.svg",
    pt: { title: "Distinguibilidade não é causalidade", acronym: "" },
    en: { title: "Distinguishability is not causality", acronym: "" }
  },
  "epsilon-consciencia": {
    group: "cdr", cats: ["estatistico"], status: "formalizacao", symbol: "ε",
    related: ["epsilon", "eeg"],
    image: "img/termos/termo-epsilon.jpg",
    pt: { title: "ε não é consciência", acronym: "" },
    en: { title: "ε is not consciousness", acronym: "" }
  },
  "chi-experiencia": {
    group: "cdr", cats: ["estatistico"], status: "formalizacao", symbol: "χ",
    related: ["chi", "deltachi"],
    image: "img/termos/termo-chi.svg",
    pt: { title: "χ não é experiência subjetiva", acronym: "" },
    en: { title: "χ is not subjective experience", acronym: "" }
  },
  "relatividade-kernel": {
    group: "cdr", cats: ["estatistico"], status: "formalizacao", symbol: "",
    related: ["kernel", "p0", "cdr"],
    image: "img/termos/termo-kernel.svg",
    pt: { title: "Relatividade ao kernel", acronym: "" },
    en: { title: "Kernel relativity", acronym: "" }
  },
  "resultado-nulo": {
    group: "cdr", cats: ["estatistico", "experimental"], status: "nulo", symbol: "",
    related: ["h0", "fase-iii1"],
    image: "img/termos/termo-h0.svg",
    pt: { title: "Resultado nulo", acronym: "" },
    en: { title: "Null result", acronym: "" }
  },
  "simulacao-controlada": {
    group: "cdr", cats: ["experimental"], status: "simulacao", symbol: "",
    related: ["fase-i", "injectability"],
    image: "img/termos/termo-injectability.svg",
    pt: { title: "Simulação controlada", acronym: "" },
    en: { title: "Controlled simulation", acronym: "" }
  },
  "validacao-empirica": {
    group: "cdr", cats: ["experimental"], status: "protocolo", symbol: "",
    related: ["kernel", "oos", "adversarial"],
    image: "img/termos/termo-oos.svg",
    pt: { title: "Validação empírica", acronym: "" },
    en: { title: "Empirical validation", acronym: "" }
  },
  "relacao-cdr-podiua": {
    group: "cdr", cats: ["filosofico"], status: "fundamento", symbol: "",
    related: ["cdr", "podiua", "i0", "chi"],
    image: "img/arquitetura-integrada.svg",
    pt: { title: "Relação entre CDR e PODIUA", acronym: "" },
    en: { title: "Relation between CDR and PODIUA", acronym: "" }
  },
  "relacao-cdr-tsqp": {
    group: "cdr", cats: ["filosofico"], status: "hipotese", symbol: "",
    related: ["cdr", "tsqp", "mqc", "cfq"],
    image: "img/arquitetura-integrada.svg",
    pt: { title: "Relação entre CDR e TSQP", acronym: "" },
    en: { title: "Relation between CDR and TSQP", acronym: "" }
  },
  "tres-niveis": {
    group: "cdr", cats: ["filosofico"], status: "fundamento", symbol: "",
    related: ["podiua", "tsqp", "cdr"],
    image: "img/arquitetura-integrada.svg",
    pt: { title: "Diferença entre os três níveis teóricos", acronym: "" },
    en: { title: "Difference among the three theoretical levels", acronym: "" }
  }
});
