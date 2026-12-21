window.TERM_BANK = window.TERM_BANK || { items: {} };

Object.assign(window.TERM_BANK.items, {
  energia: {
    group: "cdr", cats: ["experimental"], status: "nulo", symbol: "",
    related: ["p0", "epsilon", "mobilidade"],
    image: "img/termos/termo-energia.jpg",
    pt: {
      title: "Domínio energia",
      acronym: "Fase II.1A",
      intuitive: "Na Fase II, o domínio de energia foi um dos sistemas estruturados aos quais a CDR foi aplicada.",
      technical: "O resultado documentado ficou em ε ≈ 0. Isso significa que, relativo ao kernel usado nessa análise, não restou a reponderação adicional investigada. O resultado não afirma que o sistema energético não tenha qualquer forma de integração.",
      role: "Domínio empírico da validação cruzada.",
      equation: "ε ≈ 0",
      differs: "ε ≈ 0 não é uma afirmação sobre consciência.",
      refs: "Cross-Domain Empirical Validation of CDR, 27 de abril de 2026."
    },
    en: {
      title: "Energy domain",
      acronym: "Phase II.1A",
      intuitive: "In Phase II, the energy domain was one of the structured systems to which CDR was applied.",
      technical: "The documented result stayed at ε ≈ 0. Relative to the kernel used in that analysis, the additional reweighting under investigation did not remain. The result does not claim that the energy system has no form of integration at all.",
      role: "Empirical domain of the cross-domain validation.",
      equation: "ε ≈ 0",
      differs: "ε ≈ 0 is not a claim about consciousness.",
      refs: "Cross-Domain Empirical Validation of CDR, 27 April 2026."
    }
  },
  fmri: {
    group: "cdr", cats: ["experimental"], status: "exploratorio", symbol: "",
    related: ["eeg", "epsilon", "chi"],
    image: "img/termos/termo-fmri.jpg",
    pt: {
      title: "Domínio fMRI",
      acronym: "Fase II.1B",
      intuitive: "A fMRI foi um dos domínios neurais da Fase II.",
      technical: "Os valores documentados ficaram em ε ≈ 0,06–0,08. Esse residual pequeno não é acoplamento EEG–QRNG e não mede consciência. A leitura permanece relativa ao kernel e à representação usados na análise.",
      role: "Domínio neural com residual pequeno.",
      equation: "ε ≈ 0,06–0,08",
      differs: "Residual em fMRI não demonstra acoplamento com QRNG.",
      refs: "Cross-Domain Empirical Validation of CDR."
    },
    en: {
      title: "fMRI domain",
      acronym: "Phase II.1B",
      intuitive: "fMRI was one of the neural domains of Phase II.",
      technical: "The documented values stayed at ε ≈ 0.06–0.08. This small residual is not EEG–QRNG coupling and does not measure consciousness. The reading remains relative to the kernel and the representation used in the analysis.",
      role: "Neural domain with a small residual.",
      equation: "ε ≈ 0.06–0.08",
      differs: "An fMRI residual does not demonstrate coupling with a QRNG.",
      refs: "Cross-Domain Empirical Validation of CDR."
    }
  },
  mobilidade: {
    group: "cdr", cats: ["experimental"], status: "nulo", symbol: "",
    related: ["energia", "ecologia", "p0"],
    image: "img/termos/termo-mobilidade.jpg",
    pt: {
      title: "Domínio mobilidade",
      acronym: "Fase II.2",
      intuitive: "A mobilidade humana foi um dos domínios estruturados da Fase II.",
      technical: "O resultado documentado ficou em ε ≈ 0, relativo ao kernel usado. O kernel de referência bastou para esse sistema na análise publicada.",
      role: "Domínio empírico da validação cruzada.",
      equation: "ε ≈ 0",
      differs: "O nulo vale para o modelo e os dados analisados.",
      refs: "Cross-Domain Empirical Validation of CDR."
    },
    en: {
      title: "Mobility domain",
      acronym: "Phase II.2",
      intuitive: "Human mobility was one of the structured domains of Phase II.",
      technical: "The documented result stayed at ε ≈ 0, relative to the kernel used. The reference kernel was enough for this system in the published analysis.",
      role: "Empirical domain of the cross-domain validation.",
      equation: "ε ≈ 0",
      differs: "The null holds for the model and the data that were analyzed.",
      refs: "Cross-Domain Empirical Validation of CDR."
    }
  },
  ecologia: {
    group: "cdr", cats: ["experimental"], status: "nulo", symbol: "",
    related: ["mobilidade", "proteina", "p0"],
    image: "img/termos/termo-ecologia.jpg",
    pt: {
      title: "Domínio ecologia",
      acronym: "Fase II.3",
      intuitive: "A dinâmica ecológica foi um dos domínios da Fase II.",
      technical: "O resultado documentado ficou em ε ≈ 0. A análise investigou distinguibilidade estatística relativa ao kernel utilizado.",
      role: "Domínio empírico da validação cruzada.",
      equation: "ε ≈ 0",
      differs: "O nulo não descreve ausência de qualquer relação ecológica.",
      refs: "Cross-Domain Empirical Validation of CDR."
    },
    en: {
      title: "Ecology domain",
      acronym: "Phase II.3",
      intuitive: "Ecological dynamics were one of the domains of Phase II.",
      technical: "The documented result stayed at ε ≈ 0. The analysis investigated statistical distinguishability relative to the kernel used.",
      role: "Empirical domain of the cross-domain validation.",
      equation: "ε ≈ 0",
      differs: "The null does not describe the absence of every ecological relation.",
      refs: "Cross-Domain Empirical Validation of CDR."
    }
  },
  proteina: {
    group: "cdr", cats: ["experimental"], status: "nulo", symbol: "",
    related: ["ecologia", "p0", "epsilon"],
    image: "img/termos/termo-proteina.jpg",
    pt: {
      title: "Domínio proteína",
      acronym: "Fase II.4",
      intuitive: "A dinâmica molecular de proteínas foi um dos domínios da Fase II.",
      technical: "O resultado documentado ficou em ε ≈ 0. A CDR, nesse domínio, testou se as transições exigiam reponderação além do kernel de referência.",
      role: "Domínio empírico da validação cruzada.",
      equation: "ε ≈ 0",
      differs: "O resultado não é uma afirmação biológica nova além do teste publicado.",
      refs: "Cross-Domain Empirical Validation of CDR."
    },
    en: {
      title: "Protein domain",
      acronym: "Phase II.4",
      intuitive: "Protein molecular dynamics were one of the domains of Phase II.",
      technical: "The documented result stayed at ε ≈ 0. In this domain CDR tested whether the transitions required reweighting beyond the reference kernel.",
      role: "Empirical domain of the cross-domain validation.",
      equation: "ε ≈ 0",
      differs: "The result is not a new biological claim beyond the published test.",
      refs: "Cross-Domain Empirical Validation of CDR."
    }
  },
  eeg: {
    group: "cdr", cats: ["experimental"], status: "exploratorio", symbol: "",
    related: ["rng", "sincronizacao", "fmri", "epsilon"],
    image: "img/termos/termo-eeg.jpg",
    pt: {
      title: "Domínio EEG",
      acronym: "Fase III.0",
      intuitive: "A análise EEG-only da Fase III.0 apresentou uma estimativa pequena e não nula.",
      technical: "O valor documentado ficou em ε ≈ 0,04, associado a uma estrutura residual de baixa intensidade. Encontrar estrutura residual em uma série EEG não demonstra relação causal com um gerador aleatório.",
      role: "Análise de um só domínio, separada do RNG.",
      equation: "ε ≈ 0,04",
      differs: "EEG isolado não demonstra acoplamento com RNG ou QRNG.",
      refs: "Cross-Domain Empirical Validation of CDR."
    },
    en: {
      title: "EEG domain",
      acronym: "Fase III.0",
      intuitive: "The EEG-only analysis of Phase III.0 gave a small non-zero estimate.",
      technical: "The documented value stayed at ε ≈ 0.04, associated with low-intensity residual structure. Finding residual structure in an EEG series does not demonstrate a causal relation with a random generator.",
      role: "Single-domain analysis, separate from the RNG.",
      equation: "ε ≈ 0.04",
      differs: "Isolated EEG does not demonstrate coupling with an RNG or a QRNG.",
      refs: "Cross-Domain Empirical Validation of CDR."
    }
  },
  rng: {
    group: "cdr", cats: ["experimental"], status: "nulo", symbol: "",
    related: ["eeg", "sincronizacao", "controle"],
    image: "img/termos/termo-rng.jpg",
    pt: {
      title: "Domínio RNG",
      acronym: "Fase III.0",
      intuitive: "A análise RNG-only da Fase III.0 apresentou resultado aproximadamente nulo.",
      technical: "O valor documentado ficou em ε ≈ 0 no baseline estocástico testado. O RNG isolado serve de contraste. Ele não é prova de seleção.",
      role: "Baseline estocástico da Fase III.0.",
      equation: "ε ≈ 0",
      differs: "O nulo do RNG não prova nem refuta uma relação com o EEG.",
      refs: "Cross-Domain Empirical Validation of CDR."
    },
    en: {
      title: "RNG domain",
      acronym: "Fase III.0",
      intuitive: "The RNG-only analysis of Phase III.0 gave an approximately null result.",
      technical: "The documented value stayed at ε ≈ 0 in the stochastic baseline that was tested. Isolated RNG serves as a contrast. It is not a proof of selection.",
      role: "Stochastic baseline of Phase III.0.",
      equation: "ε ≈ 0",
      differs: "The RNG null neither proves nor refutes a relation with EEG.",
      refs: "Cross-Domain Empirical Validation of CDR."
    }
  },
  sincronizacao: {
    group: "cdr", cats: ["experimental"], status: "pendente", symbol: "",
    related: ["eeg", "rng", "surrogate", "controle"],
    image: "img/termos/termo-sincronizacao.jpg",
    pt: {
      title: "Sincronização EEG–QRNG",
      acronym: "",
      intuitive: "A aquisição real e simultânea de EEG e QRNG é a etapa ainda pendente para uma afirmação empírica mais forte.",
      technical: "O protocolo exige aquisição física simultânea, base temporal comum e auditável, dados brutos preservados, identificação dos dispositivos, pré-registro, controles negativos, critérios de replicação, análise de generalização e critério BIC preservado ou formalmente revisado antes da análise. A Fase III.2E validou o protocolo com entrada surrogate. Ela não demonstrou acoplamento físico EEG–QRNG. O contrato congelado pede sync_quality ≥ 0,95, deriva absoluta ≤ 50 ms e source_mode = real_concurrent_acquisition.",
      role: "Condição da próxima etapa experimental.",
      equation: "sync_quality ≥ 0,95 · |deriva| ≤ 50 ms",
      differs: "Timestamps de software e dados públicos separados não são aquisição simultânea real.",
      refs: "Conditional EEG–QRNG Protocol Validation of CDR, junho de 2026."
    },
    en: {
      title: "EEG–QRNG synchronization",
      acronym: "",
      intuitive: "Real simultaneous acquisition of EEG and QRNG is the stage still pending for a stronger empirical claim.",
      technical: "The protocol requires simultaneous physical acquisition, a shared auditable time base, preserved raw data, device identification, preregistration, negative controls, replication criteria, generalization analysis, and a BIC criterion kept or formally revised before analysis. Phase III.2E validated the protocol on surrogate input. It did not demonstrate physical EEG–QRNG coupling. The frozen contract asks for sync_quality ≥ 0.95, absolute drift ≤ 50 ms, and source_mode = real_concurrent_acquisition.",
      role: "Condition of the next experimental stage.",
      equation: "sync_quality ≥ 0.95 · |drift| ≤ 50 ms",
      differs: "Software timestamps and separate public data are not a real simultaneous acquisition.",
      refs: "Conditional EEG–QRNG Protocol Validation of CDR, June 2026."
    }
  }
});
