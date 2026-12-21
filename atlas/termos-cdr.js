window.TERM_BANK = window.TERM_BANK || { items: {} };

Object.assign(window.TERM_BANK.items, {
  cdr: {
    group: "cdr", cats: ["estatistico", "matematico"], status: "formalizacao", symbol: "CDR",
    related: ["p0", "deltachi", "epsilon", "pe", "h0", "h1", "mda"],
    image: "img/arquitetura-integrada.svg",
    pt: {
      title: "Core Distinguishability Relativity",
      acronym: "CDR",
      intuitive: "A CDR é um framework matemático e estatístico desenvolvido para investigar a existência de padrões de seleção informacional em sistemas dinâmicos.",
      technical: "Seu princípio central é comparar a dinâmica observada com uma dinâmica de referência previamente definida. A diferença é representada por uma reponderação controlada do kernel original. A estrutura utiliza divergência de Kullback–Leibler, hipóteses estatísticas, inferência Bayesiana e critérios de identificabilidade. O termo relativity significa que a distinguibilidade é relativa ao kernel escolhido, e não uma referência à teoria da relatividade de Einstein. A CDR não é uma teoria da consciência.",
      role: "Teste operacional de distinguibilidade relativa a um kernel.",
      equation: "H₀: ε = 0    H₁: ε > 0",
      differs: "Relativity não é a relatividade de Einstein. A CDR não detecta consciência diretamente.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Core Distinguishability Relativity",
      acronym: "CDR",
      intuitive: "CDR is a mathematical and statistical framework for investigating informational selection patterns in dynamical systems.",
      technical: "Its central principle is to compare observed dynamics with a previously defined reference dynamics. The difference is represented by a controlled reweighting of the original kernel. The structure uses Kullback–Leibler divergence, statistical hypotheses, Bayesian inference, and identifiability criteria. Relativity means that distinguishability is relative to the chosen kernel, not a reference to Einstein's relativity. CDR is not a theory of consciousness.",
      role: "Operational test of distinguishability relative to a kernel.",
      equation: "H₀: ε = 0    H₁: ε > 0",
      differs: "Relativity is not Einstein's relativity. CDR does not detect consciousness directly.",
      refs: "CDR, February 2026."
    }
  },
  kernel: {
    group: "cdr", cats: ["estatistico", "matematico"], status: "formalizacao", symbol: "P₀",
    related: ["p0", "markov", "theta", "adversarial"],
    image: "img/termos/termo-kernel.svg",
    pt: {
      title: "Kernel de referência",
      acronym: "",
      intuitive: "O kernel de referência é o modelo probabilístico que descreve como um sistema transita de um estado atual para um estado seguinte na ausência do efeito adicional investigado pela CDR.",
      technical: "Ele funciona como a hipótese de base contra a qual os dados observados serão comparados. Sua notação principal é P₀. O kernel precisa ser especificado antes da análise. Um modelo de base inadequado pode produzir diferenças artificiais. O resultado sempre deve ser interpretado em relação ao kernel utilizado.",
      role: "Baseline contra o qual a distinguibilidade é medida.",
      equation: "P₀(Iₜ₊₁ | Iₜ)",
      differs: "Não é o kernel fenomenológico K(x,y) da TSQP.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Reference kernel",
      acronym: "",
      intuitive: "The reference kernel is the probabilistic model of how a system moves from a current state to a next state in the absence of the additional effect investigated by CDR.",
      technical: "It is the baseline against which observed data are compared. Its main notation is P₀. The kernel must be specified before the analysis. An inadequate baseline can produce artificial differences. The result must always be interpreted relative to the kernel used.",
      role: "Baseline against which distinguishability is measured.",
      equation: "P₀(Iₜ₊₁ | Iₜ)",
      differs: "It is not the TSQP phenomenological kernel K(x,y).",
      refs: "CDR, February 2026."
    }
  },
  p0: {
    group: "cdr", cats: ["estatistico", "matematico"], status: "formalizacao", symbol: "P₀",
    related: ["kernel", "pe", "theta", "h0", "markov"],
    image: "img/termos/termo-p0.jpg",
    pt: {
      title: "Kernel de referência",
      acronym: "P₀",
      intuitive: "P₀ representa matematicamente o kernel de referência da CDR.",
      technical: "Em sua forma condicional, P₀(Iₜ₊₁ | Iₜ) descreve a distribuição de probabilidade do próximo estado, dado o estado atual. O modelo pode depender de parâmetros adicionais, representados por θ. Sob a hipótese nula, P₀ é suficiente para descrever a dinâmica do sistema. P₀ não representa necessariamente uma lei física universal: é uma referência estatística definida para o sistema e a análise em questão.",
      role: "Notação matemática do kernel de referência.",
      equation: "P₀(Iₜ₊₁ | Iₜ)",
      differs: "Alterar a estrutura de P₀ pode alterar a conclusão sobre distinguibilidade.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Reference kernel",
      acronym: "P₀",
      intuitive: "P₀ is the mathematical notation of the CDR reference kernel.",
      technical: "In conditional form, P₀(Iₜ₊₁ | Iₜ) is the probability distribution of the next state given the current state. The model may depend on additional parameters θ. Under the null hypothesis, P₀ is sufficient to describe the system dynamics. P₀ is not necessarily a universal physical law. It is a statistical reference defined for the system and the analysis.",
      role: "Mathematical notation of the reference kernel.",
      equation: "P₀(Iₜ₊₁ | Iₜ)",
      differs: "Changing the structure of P₀ can change the conclusion about distinguishability.",
      refs: "CDR, February 2026."
    }
  },
  pe: {
    group: "cdr", cats: ["estatistico", "matematico"], status: "formalizacao", symbol: "Pε",
    related: ["p0", "epsilon", "deltachi", "zeta", "kl"],
    image: "img/termos/termo-pe.svg",
    pt: {
      title: "Kernel reponderado",
      acronym: "Pε",
      intuitive: "Pε representa o kernel de referência após a aplicação de uma reponderação informacional controlada pelo parâmetro ε.",
      technical: "Na formulação exponencial, essa alteração utiliza o ganho local Δχ e um fator de normalização Z. A CDR não substitui arbitrariamente o modelo original: ela constrói uma família de distribuições alternativas a partir de P₀. Quando ε tende a zero, Pε deve recuperar P₀. A existência de uma diferença matemática não basta para confirmar sua relevância empírica.",
      role: "Família alternativa construída a partir de P₀.",
      equation: "Pε(Iₜ₊₁ | Iₜ) = P₀(Iₜ₊₁ | Iₜ) × exp[ε Δχ(Iₜ₊₁; Iₜ)] / Z(Iₜ)",
      differs: "Pε não é um mecanismo físico novo por si só.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Reweighted kernel",
      acronym: "Pε",
      intuitive: "Pε is the reference kernel after an informational reweighting controlled by the parameter ε.",
      technical: "In the exponential formulation this change uses the local gain Δχ and a normalization factor Z. CDR does not arbitrarily replace the original model. It builds a family of alternative distributions from P₀. When ε tends to zero, Pε must recover P₀. A mathematical difference is not enough to confirm empirical relevance.",
      role: "Alternative family built from P₀.",
      equation: "Pε(Iₜ₊₁ | Iₜ) = P₀(Iₜ₊₁ | Iₜ) × exp[ε Δχ(Iₜ₊₁; Iₜ)] / Z(Iₜ)",
      differs: "Pε is not by itself a new physical mechanism.",
      refs: "CDR, February 2026."
    }
  },
  epsilon: {
    group: "cdr", cats: ["estatistico"], status: "formalizacao", symbol: "ε",
    related: ["pe", "h0", "h1", "identificabilidade", "bic"],
    image: "img/termos/termo-epsilon.jpg",
    pt: {
      title: "Parâmetro de reponderação informacional",
      acronym: "ε",
      intuitive: "ε é o parâmetro que controla a intensidade da reponderação aplicada ao kernel de referência.",
      technical: "Na estrutura principal da CDR, ε = 0 corresponde à ausência do efeito adicional, enquanto ε > 0 representa a hipótese de uma reponderação positiva. Sua função é quantificar o afastamento estruturado entre Pε e P₀. O parâmetro é estimado a partir dos dados e deve ser acompanhado de incerteza estatística. Um valor positivo estimado não demonstra, isoladamente, a existência de um mecanismo físico novo: pode refletir especificação inadequada do modelo, confundimento ou variáveis omitidas. Por isso, a CDR exige controles negativos, modelos adversariais e validação fora da amostra. ε não é uma medida de consciência, intenção, energia ou intensidade subjetiva.",
      role: "Quantifica o afastamento estruturado entre Pε e P₀.",
      equation: "H₀: ε = 0    H₁: ε > 0",
      differs: "ε não é intensidade de consciência, intenção, coerência neural ou energia.",
      refs: "CDR e publicações de validação."
    },
    en: {
      title: "Informational reweighting parameter",
      acronym: "ε",
      intuitive: "ε controls the intensity of the reweighting applied to the reference kernel.",
      technical: "In the main CDR structure, ε = 0 is the absence of the additional effect, while ε > 0 is the hypothesis of a positive reweighting. An estimated positive value does not, by itself, demonstrate a new physical mechanism. ε is not a measure of consciousness, intention, energy, or subjective intensity.",
      role: "Quantifies the structured departure between Pε and P₀.",
      equation: "H₀: ε = 0    H₁: ε > 0",
      differs: "ε is not intensity of consciousness, intention, neural coherence, or energy.",
      refs: "CDR and the validation publications."
    }
  },
  chi: {
    group: "cdr", cats: ["estatistico", "matematico"], status: "formalizacao", symbol: "χ",
    related: ["deltachi", "p0", "estado"],
    image: "img/termos/termo-chi.svg",
    pt: {
      title: "Medida operacional de integração",
      acronym: "χ",
      intuitive: "χ representa uma medida operacional utilizada pela CDR para caracterizar relações estatísticas entre componentes de um sistema.",
      technical: "Sua função é permitir avaliar se a estrutura conjunta contém informação adicional em relação ao que seria explicado por componentes ou condicionamentos de referência. A medida é utilizada na construção do ganho local Δχ. O significado de χ depende da definição operacional, da partição dos componentes e do condicionamento estabelecido no protocolo. χ não representa diretamente consciência, experiência subjetiva ou informação primária.",
      role: "Medida operacional usada na construção de Δχ.",
      equation: "χ",
      differs: "χ não é consciência, experiência subjetiva ou I₀.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Operational integration measure",
      acronym: "χ",
      intuitive: "χ is an operational measure used by CDR to characterize statistical relations among components of a system.",
      technical: "It allows one to assess whether the joint structure contains additional information relative to what components or reference conditionings would explain. The measure is used in the construction of the local gain Δχ. The meaning of χ depends on the operational definition, the partition of components, and the conditioning of the protocol. χ does not directly represent consciousness, subjective experience, or primary information.",
      role: "Operational measure used to build Δχ.",
      equation: "χ",
      differs: "χ is not consciousness, subjective experience, or I₀.",
      refs: "CDR, February 2026."
    }
  },
  deltachi: {
    group: "cdr", cats: ["estatistico", "matematico"], status: "formalizacao", symbol: "Δχ",
    related: ["chi", "p0", "pe", "epsilon", "identificabilidade"],
    image: "img/termos/termo-deltachi.jpg",
    pt: {
      title: "Ganho local de integração",
      acronym: "Δχ",
      intuitive: "Δχ representa o ganho local associado à estrutura de integração ou dependência estatística entre componentes do sistema.",
      technical: "Ele é utilizado como termo de reponderação na construção de Pε. Em termos didáticos, procura expressar quanto a configuração observada oferece de estrutura adicional em relação à referência condicional estabelecida. A CDR utiliza essa estrutura para construir uma família de transições reponderadas, e não para afirmar que todo ganho estatístico corresponde a uma forma de consciência. A forma documentada é Δχ(I'; I) = log [ P₀(I'|I) / Πk P₀(I'k|I) ].",
      role: "Termo de reponderação de Pε.",
      equation: "Δχ(I'; I) = log [ P₀(I'|I) / Πk P₀(I'k|I) ]",
      differs: "Δχ não é experiência subjetiva nem consciência.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Local integration gain",
      acronym: "Δχ",
      intuitive: "Δχ is the local gain associated with the integration or statistical dependence among components of the system.",
      technical: "It is the reweighting term in the construction of Pε. In teaching terms, it seeks to express how much additional structure the observed configuration offers relative to the established conditional reference. CDR uses this structure to build a family of reweighted transitions, not to claim that every statistical gain is a form of consciousness. The documented form is Δχ(I'; I) = log [ P₀(I'|I) / Πk P₀(I'k|I) ].",
      role: "Reweighting term of Pε.",
      equation: "Δχ(I'; I) = log [ P₀(I'|I) / Πk P₀(I'k|I) ]",
      differs: "Δχ is not subjective experience or consciousness.",
      refs: "CDR, February 2026."
    }
  },
  estado: {
    group: "cdr", cats: ["estatistico"], status: "formalizacao", symbol: "Iₜ",
    related: ["p0", "chi", "informacional"],
    image: "img/termos/termo-estado.svg",
    pt: {
      title: "Estado informacional no tempo",
      acronym: "Iₜ",
      intuitive: "Iₜ representa o estado informacional do sistema no instante ou índice temporal t.",
      technical: "Ele pode corresponder a um vetor de variáveis, uma configuração de componentes ou outra representação definida pelo protocolo. A sequência I₀, I₁, ..., Iₜ forma uma trajetória do sistema. O kernel P₀ utiliza o estado atual para modelar a distribuição do próximo estado. Uma escolha inadequada de variáveis, discretização ou particionamento pode ocultar ou criar padrões de dependência. Iₜ da CDR não é o I₀ da PODIUA.",
      role: "Representação do estado usada pelo kernel.",
      equation: "Iₜ",
      differs: "Iₜ não é a Informação Primária I₀ e não é o estado informacional da TSQP.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Informational state at a time",
      acronym: "Iₜ",
      intuitive: "Iₜ is the informational state of the system at time or temporal index t.",
      technical: "It may be a vector of variables, a configuration of components, or another representation defined by the protocol. The sequence I₀, I₁, ..., Iₜ forms a trajectory. The kernel P₀ uses the current state to model the distribution of the next state. A poor choice of variables, discretization, or partition can hide or create dependence patterns. CDR Iₜ is not PODIUA I₀.",
      role: "State representation used by the kernel.",
      equation: "Iₜ",
      differs: "Iₜ is not Primary Information I₀ and it is not the TSQP informational state.",
      refs: "CDR, February 2026."
    }
  },
  theta: {
    group: "cdr", cats: ["estatistico", "matematico"], status: "formalizacao", symbol: "θ",
    related: ["p0", "epsilon", "identificabilidade", "fisher"],
    image: "img/termos/termo-theta.svg",
    pt: {
      title: "Parâmetros do kernel de referência",
      acronym: "θ",
      intuitive: "θ representa o conjunto de parâmetros utilizados para definir o kernel de referência P₀.",
      technical: "Uma questão central da CDR é verificar se a contribuição de ε pode ser distinguida das alterações que poderiam ser explicadas apenas pela mudança dos parâmetros θ. Se os efeitos forem estatisticamente indistinguíveis, ε poderá não ser identificável. θ não deve ser confundido com ε.",
      role: "Parâmetros do modelo de base.",
      equation: "θ",
      differs: "θ não é o parâmetro ε.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Parameters of the reference kernel",
      acronym: "θ",
      intuitive: "θ is the set of parameters used to define the reference kernel P₀.",
      technical: "A central CDR question is whether the contribution of ε can be distinguished from changes that could be explained only by changing θ. If the effects are statistically indistinguishable, ε may not be identifiable. θ must not be confused with ε.",
      role: "Parameters of the baseline model.",
      equation: "θ",
      differs: "θ is not the parameter ε.",
      refs: "CDR, February 2026."
    }
  },
  repeso: {
    group: "cdr", cats: ["matematico", "estatistico"], status: "formalizacao", symbol: "",
    related: ["pe", "deltachi", "zeta", "minima", "exponencial"],
    image: "img/termos/termo-repeso.svg",
    pt: {
      title: "Reponderação exponencial",
      acronym: "",
      intuitive: "A reponderação exponencial é o mecanismo matemático pelo qual a CDR constrói Pε a partir de P₀.",
      technical: "Em sua forma condicional representativa, Pε(Iₜ₊₁ | Iₜ) = P₀(Iₜ₊₁ | Iₜ) × exp[ε Δχ(Iₜ₊₁; Iₜ)] / Z(Iₜ). Quando ε = 0, a distribuição deve retornar a P₀. Essa reponderação é uma construção estatística; não significa, por si só, a existência de uma força ou mecanismo físico adicional.",
      role: "Constrói a família alternativa a partir da referência.",
      equation: "Pε = P₀ exp(ε Δχ) / Z",
      differs: "Não é uma força física adicional.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Exponential reweighting",
      acronym: "",
      intuitive: "Exponential reweighting is the mathematical mechanism by which CDR builds Pε from P₀.",
      technical: "In representative conditional form, Pε(Iₜ₊₁ | Iₜ) = P₀(Iₜ₊₁ | Iₜ) × exp[ε Δχ(Iₜ₊₁; Iₜ)] / Z(Iₜ). When ε = 0, the distribution must return to P₀. This reweighting is a statistical construction. It does not, by itself, mean that an additional force or physical mechanism exists.",
      role: "Builds the alternative family from the reference.",
      equation: "Pε = P₀ exp(ε Δχ) / Z",
      differs: "It is not an additional physical force.",
      refs: "CDR, February 2026."
    }
  },
  zeta: {
    group: "cdr", cats: ["matematico"], status: "formalizacao", symbol: "Z(Iₜ)",
    related: ["pe", "repeso"],
    image: "img/termos/termo-zeta.svg",
    pt: {
      title: "Fator de normalização",
      acronym: "Z(Iₜ)",
      intuitive: "Z(Iₜ) garante que as probabilidades da distribuição alternativa continuem somando um.",
      technical: "Ele depende do estado atual Iₜ e da soma ou integral dos pesos reponderados possíveis para os estados seguintes. Sem essa normalização, a expressão exponencial poderia produzir valores que não constituem uma distribuição probabilística válida. Z não é um parâmetro independente equivalente a ε.",
      role: "Normaliza Pε.",
      equation: "Z(Iₜ)",
      differs: "Z não é um parâmetro livre equivalente a ε.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Normalization factor",
      acronym: "Z(Iₜ)",
      intuitive: "Z(Iₜ) keeps the probabilities of the alternative distribution summing to one.",
      technical: "It depends on the current state Iₜ and on the sum or integral of the possible reweighted weights for the next states. Without this normalization, the exponential expression could produce values that are not a valid probability distribution. Z is not an independent parameter equivalent to ε.",
      role: "Normalizes Pε.",
      equation: "Z(Iₜ)",
      differs: "Z is not a free parameter equivalent to ε.",
      refs: "CDR, February 2026."
    }
  },
  kl: {
    group: "cdr", cats: ["matematico", "estatistico"], status: "formalizacao", symbol: "D_KL",
    related: ["pe", "p0", "minima"],
    image: "img/termos/termo-kl.svg",
    pt: {
      title: "Divergência de Kullback–Leibler",
      acronym: "KL",
      intuitive: "A divergência de Kullback–Leibler quantifica a diferença entre duas distribuições de probabilidade.",
      technical: "Na CDR, ela avalia quanto o kernel reponderado Pε se distingue do kernel de referência P₀. A forma condicional é D_KL(Pε || P₀) = Σ Pε(x) log[Pε(x) / P₀(x)]. A divergência KL é não negativa e não é uma distância métrica no sentido estrito, pois não é simétrica. Uma divergência positiva indica diferença entre distribuições, mas não demonstra automaticamente importância científica ou causalidade física.",
      role: "Medida de separação estatística entre Pε e P₀.",
      equation: "D_KL(Pε || P₀) = Σ Pε(x) log[Pε(x) / P₀(x)]",
      differs: "KL não é uma distância simétrica e não demonstra causalidade.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Kullback–Leibler divergence",
      acronym: "KL",
      intuitive: "Kullback–Leibler divergence quantifies the difference between two probability distributions.",
      technical: "In CDR it assesses how far the reweighted kernel Pε is from the reference kernel P₀. The conditional form is D_KL(Pε || P₀) = Σ Pε(x) log[Pε(x) / P₀(x)]. KL divergence is non-negative and is not a metric distance in the strict sense, because it is not symmetric. A positive divergence indicates a difference between distributions, but it does not automatically demonstrate scientific importance or physical causality.",
      role: "Measure of statistical separation between Pε and P₀.",
      equation: "D_KL(Pε || P₀) = Σ Pε(x) log[Pε(x) / P₀(x)]",
      differs: "KL is not a symmetric distance and does not demonstrate causality.",
      refs: "CDR, February 2026."
    }
  },
  minima: {
    group: "cdr", cats: ["matematico", "estatistico"], status: "formalizacao", symbol: "",
    related: ["kl", "pe", "exponencial"],
    image: "img/termos/termo-minima.svg",
    pt: {
      title: "Princípio de mínima intervenção informacional",
      acronym: "",
      intuitive: "A distribuição alternativa deve se afastar da referência apenas o necessário para incorporar a estrutura adicional.",
      technical: "A divergência KL funciona como critério de custo para essa alteração. Em vez de substituir P₀ por uma distribuição arbitrária, a CDR procura a distribuição que satisfaz a condição imposta com a menor alteração informacional possível. O princípio limita a liberdade do modelo alternativo e reduz o risco de ajustes excessivos.",
      role: "Restringe a construção de Pε.",
      equation: "",
      differs: "Não autoriza substituir P₀ por uma distribuição arbitrária.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Principle of minimal informational intervention",
      acronym: "",
      intuitive: "The alternative distribution should depart from the reference only as much as needed to incorporate the additional structure.",
      technical: "KL divergence is the cost criterion for that change. Instead of replacing P₀ with an arbitrary distribution, CDR seeks the distribution that meets the imposed condition with the smallest informational change. The principle limits the freedom of the alternative model and reduces the risk of excessive fitting.",
      role: "Constrains the construction of Pε.",
      equation: "",
      differs: "It does not authorize replacing P₀ with an arbitrary distribution.",
      refs: "CDR, February 2026."
    }
  },
  exponencial: {
    group: "cdr", cats: ["matematico"], status: "formalizacao", symbol: "",
    related: ["repeso", "pe", "minima"],
    image: "img/termos/termo-exponencial.svg",
    pt: {
      title: "Família exponencial",
      acronym: "",
      intuitive: "Uma família exponencial é uma classe de distribuições cuja forma pode ser expressa por funções exponenciais de estatísticas suficientes e parâmetros.",
      technical: "A construção de Pε pela CDR possui essa estrutura, pois o termo ε Δχ atua como uma reponderação exponencial sobre a distribuição de referência. Isso permite estudar normalização, estimação, curvatura e identificabilidade. A presença dessa estrutura não garante que o modelo represente corretamente o sistema real.",
      role: "Torna a formulação tratável estatisticamente.",
      equation: "exp(ε Δχ)",
      differs: "A forma exponencial não garante que o modelo descreva o sistema real.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Exponential family",
      acronym: "",
      intuitive: "An exponential family is a class of distributions whose form can be written with exponential functions of sufficient statistics and parameters.",
      technical: "The CDR construction of Pε has this structure, because the term ε Δχ acts as an exponential reweighting of the reference distribution. This allows study of normalization, estimation, curvature, and identifiability. The presence of this structure does not guarantee that the model correctly represents the real system.",
      role: "Makes the formulation statistically tractable.",
      equation: "exp(ε Δχ)",
      differs: "Exponential form does not guarantee that the model describes the real system.",
      refs: "CDR, February 2026."
    }
  },
  markov: {
    group: "cdr", cats: ["matematico", "estatistico"], status: "formalizacao", symbol: "",
    related: ["p0", "kernel", "estado"],
    image: "img/termos/termo-markov.svg",
    pt: {
      title: "Kernel de Markov",
      acronym: "",
      intuitive: "Um kernel de Markov descreve probabilisticamente a transição de um estado atual para um estado seguinte.",
      technical: "A distribuição do próximo estado depende do estado presente conforme a estrutura condicional definida pelo modelo. Na CDR, P₀ é um kernel de referência desse tipo. A propriedade de Markov depende da representação escolhida e não significa que todo sistema real seja naturalmente markoviano.",
      role: "Tipo de modelo usado como referência.",
      equation: "P(Iₜ₊₁ | Iₜ)",
      differs: "A hipótese de Markov depende da representação do estado.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Markov kernel",
      acronym: "",
      intuitive: "A Markov kernel describes probabilistically the transition from a current state to a next state.",
      technical: "The distribution of the next state depends on the present state according to the conditional structure of the model. In CDR, P₀ is a reference kernel of this kind. The Markov property depends on the chosen representation and does not mean that every real system is naturally Markovian.",
      role: "Kind of model used as the reference.",
      equation: "P(Iₜ₊₁ | Iₜ)",
      differs: "The Markov hypothesis depends on the state representation.",
      refs: "CDR, February 2026."
    }
  },
  h0: {
    group: "cdr", cats: ["estatistico"], status: "formalizacao", symbol: "H₀",
    related: ["h1", "epsilon", "p0"],
    image: "img/termos/termo-h0.svg",
    pt: {
      title: "Hipótese nula",
      acronym: "H₀",
      intuitive: "H₀ é a hipótese de que o kernel de referência é suficiente para explicar a dinâmica observada.",
      technical: "Sua condição central é H₀: ε = 0. Nesse cenário, Pε retorna a P₀. A hipótese nula não significa ausência de informação, ausência de dependência entre componentes ou ausência de dinâmica complexa. Um resultado compatível com H₀ limita a hipótese alternativa nas condições analisadas.",
      role: "Hipótese de suficiência do kernel de referência.",
      equation: "H₀: ε = 0",
      differs: "H₀ não é prova de inexistência universal de seleção informacional.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Null hypothesis",
      acronym: "H₀",
      intuitive: "H₀ is the hypothesis that the reference kernel is sufficient to explain the observed dynamics.",
      technical: "Its central condition is H₀: ε = 0. In that case Pε returns to P₀. The null hypothesis does not mean absence of information, absence of dependence among components, or absence of complex dynamics. A result compatible with H₀ limits the alternative hypothesis under the conditions analyzed.",
      role: "Hypothesis that the reference kernel is sufficient.",
      equation: "H₀: ε = 0",
      differs: "H₀ is not a proof of the universal absence of informational selection.",
      refs: "CDR, February 2026."
    }
  },
  h1: {
    group: "cdr", cats: ["estatistico"], status: "formalizacao", symbol: "H₁",
    related: ["h0", "epsilon", "bic", "identificabilidade"],
    image: "img/termos/termo-h1.svg",
    pt: {
      title: "Hipótese alternativa",
      acronym: "H₁",
      intuitive: "H₁ é a hipótese de que existe uma reponderação positiva e identificável do kernel de referência.",
      technical: "Sua condição central é H₁: ε > 0. Para que H₁ seja sustentada, não basta encontrar um valor positivo de ε em uma estimação isolada. É necessário identificabilidade, controles negativos, penalização por complexidade e validação fora da amostra. H₁ é uma hipótese estatística testável, não uma afirmação automática sobre consciência ou causalidade.",
      role: "Hipótese de reponderação identificável.",
      equation: "H₁: ε > 0",
      differs: "Um ε positivo isolado não sustenta H₁.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Alternative hypothesis",
      acronym: "H₁",
      intuitive: "H₁ is the hypothesis that there is a positive and identifiable reweighting of the reference kernel.",
      technical: "Its central condition is H₁: ε > 0. For H₁ to be supported, a positive ε in one isolated estimate is not enough. Identifiability, negative controls, complexity penalty, and out-of-sample validation are required. H₁ is a testable statistical hypothesis, not an automatic claim about consciousness or causality.",
      role: "Hypothesis of identifiable reweighting.",
      equation: "H₁: ε > 0",
      differs: "An isolated positive ε does not support H₁.",
      refs: "CDR, February 2026."
    }
  },
  mda: {
    group: "cdr", cats: ["estatistico", "experimental"], status: "formalizacao", symbol: "MDA",
    related: ["h0", "h1", "pe", "kl", "identificabilidade", "falsificabilidade"],
    image: "img/termos/termo-mda.svg",
    pt: {
      title: "Minimal Distinguishability Architecture",
      acronym: "MDA",
      intuitive: "A MDA é a arquitetura mínima de condições matemáticas e estatísticas necessárias para tornar a hipótese de distinguibilidade da CDR testável.",
      technical: "Ela organiza as hipóteses H₀ e H₁, a construção de Pε, a separação por divergência KL, a identificabilidade e os critérios de seleção de modelos. A MDA também estabelece condições sob as quais a hipótese deve falhar. O Atlas apresenta a MDA como arquitetura de teste, não como uma nova medida estatística isolada.",
      role: "Arquitetura de teste e falsificabilidade.",
      equation: "",
      differs: "Não é uma medida estatística isolada.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Minimal Distinguishability Architecture",
      acronym: "MDA",
      intuitive: "MDA is the minimal architecture of mathematical and statistical conditions needed to make the CDR distinguishability hypothesis testable.",
      technical: "It organizes H₀ and H₁, the construction of Pε, separation by KL divergence, identifiability, and model-selection criteria. MDA also states conditions under which the hypothesis should fail. The atlas presents MDA as a test architecture, not as a new isolated statistical measure.",
      role: "Test and falsifiability architecture.",
      equation: "",
      differs: "It is not an isolated statistical measure.",
      refs: "CDR, February 2026."
    }
  },
  identificabilidade: {
    group: "cdr", cats: ["estatistico", "matematico"], status: "formalizacao", symbol: "",
    related: ["epsilon", "theta", "fisher", "hessiana", "regime"],
    image: "img/termos/termo-identificabilidade.svg",
    pt: {
      title: "Identificabilidade",
      acronym: "",
      intuitive: "Identificabilidade é a condição em que os dados e o modelo permitem distinguir de maneira confiável os parâmetros que se deseja estimar.",
      technical: "Na CDR, a questão central é saber se ε pode ser separado dos parâmetros θ do kernel de referência. Se alterações em θ produzirem praticamente o mesmo efeito que alterações em ε, o parâmetro adicional não será identificável. Identificabilidade é uma propriedade conjunta do modelo, dos dados e do regime analisado.",
      role: "Condição para interpretar uma estimativa de ε.",
      equation: "",
      differs: "Ausência de identificabilidade não equivale necessariamente a ε = 0.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Identifiability",
      acronym: "",
      intuitive: "Identifiability is the condition in which the data and the model allow the parameters of interest to be distinguished reliably.",
      technical: "In CDR the central question is whether ε can be separated from the parameters θ of the reference kernel. If changes in θ produce practically the same effect as changes in ε, the additional parameter is not identifiable. Identifiability is a joint property of the model, the data, and the regime analyzed.",
      role: "Condition for interpreting an estimate of ε.",
      equation: "",
      differs: "Lack of identifiability is not necessarily the same as ε = 0.",
      refs: "CDR, February 2026."
    }
  },
  fisher: {
    group: "cdr", cats: ["estatistico", "matematico"], status: "formalizacao", symbol: "",
    related: ["identificabilidade", "hessiana", "epsilon"],
    image: "img/termos/termo-fisher.svg",
    pt: {
      title: "Informação de Fisher",
      acronym: "",
      intuitive: "A informação de Fisher mede quanto a distribuição dos dados contém informação estatística sobre os parâmetros de um modelo.",
      technical: "Ela está relacionada à curvatura esperada da log-verossimilhança e à precisão possível das estimativas. Na CDR, é utilizada para verificar se ε pode ser distinguido dos parâmetros do kernel de referência. A informação de Fisher não representa informação ontológica ou consciência.",
      role: "Diagnóstico de estimação e identificabilidade.",
      equation: "",
      differs: "Não é informação ontológica nem consciência.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Fisher information",
      acronym: "",
      intuitive: "Fisher information measures how much statistical information the data distribution contains about the parameters of a model.",
      technical: "It is related to the expected curvature of the log-likelihood and to the possible precision of estimates. In CDR it is used to check whether ε can be distinguished from the parameters of the reference kernel. Fisher information does not represent ontological information or consciousness.",
      role: "Diagnostic of estimation and identifiability.",
      equation: "",
      differs: "It is not ontological information or consciousness.",
      refs: "CDR, February 2026."
    }
  },
  hessiana: {
    group: "cdr", cats: ["matematico", "estatistico"], status: "formalizacao", symbol: "",
    related: ["fisher", "identificabilidade", "degenerescencia"],
    image: "img/termos/termo-hessiana.svg",
    pt: {
      title: "Hessiana",
      acronym: "",
      intuitive: "A Hessiana é a matriz das segundas derivadas de uma função em relação aos seus parâmetros.",
      technical: "Em problemas de estimação, ela permite analisar a curvatura local da log-verossimilhança. Na CDR, a Hessiana é utilizada para investigar se a estimação de ε e dos parâmetros θ possui estabilidade suficiente. Uma Hessiana singular ou mal condicionada pode indicar redundância ou falta de informação nos dados.",
      role: "Diagnóstico de curvatura e estabilidade local.",
      equation: "",
      differs: "Curvatura adequada não garante que o modelo esteja corretamente especificado.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Hessian",
      acronym: "",
      intuitive: "The Hessian is the matrix of second derivatives of a function with respect to its parameters.",
      technical: "In estimation problems it allows analysis of the local curvature of the log-likelihood. In CDR the Hessian is used to investigate whether estimation of ε and of the parameters θ is stable enough. A singular or ill-conditioned Hessian can indicate redundancy or lack of information in the data.",
      role: "Diagnostic of local curvature and stability.",
      equation: "",
      differs: "Adequate curvature does not guarantee that the model is correctly specified.",
      refs: "CDR, February 2026."
    }
  },
  "colinearidade-param": {
    group: "cdr", cats: ["estatistico", "matematico"], status: "formalizacao", symbol: "",
    related: ["identificabilidade", "theta", "epsilon", "degenerescencia"],
    image: "img/termos/termo-colinearidade-param.svg",
    pt: {
      title: "Não colinearidade paramétrica",
      acronym: "",
      intuitive: "É a condição em que o efeito de ε não pode ser reproduzido simplesmente por uma combinação de alterações nos parâmetros θ.",
      technical: "Se as direções de variação associadas a ε e θ forem praticamente colineares, o modelo não conseguirá separar seus efeitos. Isso compromete a interpretação de ε e pode produzir estimativas instáveis.",
      role: "Condição de separação entre ε e θ.",
      equation: "",
      differs: "Não é a co-linearidade ontológica da TSQP.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Parametric non-collinearity",
      acronym: "",
      intuitive: "It is the condition in which the effect of ε cannot be reproduced simply by a combination of changes in the parameters θ.",
      technical: "If the directions of variation associated with ε and θ are practically collinear, the model cannot separate their effects. This compromises the interpretation of ε and can produce unstable estimates.",
      role: "Separation condition between ε and θ.",
      equation: "",
      differs: "It is not the ontological co-linearity of TSQP.",
      refs: "CDR, February 2026."
    }
  },
  bic: {
    group: "cdr", cats: ["estatistico"], status: "formalizacao", symbol: "BIC",
    related: ["mdl", "bayes", "h1", "verossimilhanca"],
    image: "img/termos/termo-bic.svg",
    pt: {
      title: "Critério de informação Bayesiano",
      acronym: "BIC",
      intuitive: "O BIC equilibra ajuste aos dados e penalização pela quantidade de parâmetros.",
      technical: "Sua forma usual é BIC = -2 log(L̂) + k log(n). Valores menores indicam preferência pelo modelo segundo esse critério. Na CDR, o BIC verifica se a introdução de ε melhora suficientemente a explicação dos dados para justificar a complexidade adicional. O BIC não é uma probabilidade direta de uma hipótese ser verdadeira. Na Phase III.2E, o modelo aumentado não foi favorecido pelo BIC.",
      role: "Seleção de modelos com penalização por complexidade.",
      equation: "BIC = -2 log(L̂) + k log(n)",
      differs: "BIC não é a probabilidade de a hipótese ser verdadeira.",
      refs: "CDR; validação EEG–QRNG."
    },
    en: {
      title: "Bayesian information criterion",
      acronym: "BIC",
      intuitive: "BIC balances fit to the data against a penalty for the number of parameters.",
      technical: "Its usual form is BIC = -2 log(L̂) + k log(n). Smaller values indicate preference for the model under this criterion. In CDR, BIC checks whether introducing ε improves the explanation of the data enough to justify the extra complexity. BIC is not a direct probability that a hypothesis is true. In Phase III.2E, the augmented model was not favored by BIC.",
      role: "Model selection with a complexity penalty.",
      equation: "BIC = -2 log(L̂) + k log(n)",
      differs: "BIC is not the probability that the hypothesis is true.",
      refs: "CDR; EEG–QRNG validation."
    }
  },
  mdl: {
    group: "cdr", cats: ["estatistico"], status: "formalizacao", symbol: "MDL",
    related: ["bic", "bayes"],
    image: "img/termos/termo-mdl.svg",
    pt: {
      title: "Minimum Description Length",
      acronym: "MDL",
      intuitive: "MDL é um princípio segundo o qual uma boa explicação deve oferecer uma descrição compacta dos dados e do próprio modelo.",
      technical: "Na CDR, o MDL funciona como defesa contra modelos alternativos que parecem melhores apenas porque introduzem parâmetros adicionais. O Atlas não trata MDL e BIC como fórmulas sempre idênticas. Quando o estudo apresentar um critério MDL específico, a definição correspondente deve ser a do documento.",
      role: "Penalização por complexidade descritiva.",
      equation: "",
      differs: "MDL não é sempre a mesma fórmula que o BIC.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Minimum Description Length",
      acronym: "MDL",
      intuitive: "MDL is a principle according to which a good explanation should give a compact description of the data and of the model itself.",
      technical: "In CDR, MDL defends against alternative models that look better only because they introduce extra parameters. The atlas does not treat MDL and BIC as always identical formulas. When a study presents a specific MDL criterion, the document's definition is the one that applies.",
      role: "Penalty for descriptive complexity.",
      equation: "",
      differs: "MDL is not always the same formula as BIC.",
      refs: "CDR, February 2026."
    }
  },
  bayes: {
    group: "cdr", cats: ["estatistico"], status: "formalizacao", symbol: "BF₁₀",
    related: ["h0", "h1", "priors", "bic"],
    image: "img/termos/termo-bayes.svg",
    pt: {
      title: "Bayes Factor",
      acronym: "BF₁₀",
      intuitive: "O Bayes Factor compara a evidência dos dados sob duas hipóteses estatísticas.",
      technical: "Na CDR, BF₁₀ = P(D | H₁) / P(D | H₀). Valores maiores que um favorecem H₁ em relação a H₀. O resultado depende das escolhas de prior e do modelo probabilístico. O Bayes Factor não deve ser confundido com um p-valor ou com a probabilidade posterior de H₁ sem considerar as probabilidades a priori.",
      role: "Comparação de evidência marginal entre H₁ e H₀.",
      equation: "BF₁₀ = P(D | H₁) / P(D | H₀)",
      differs: "Não é um p-valor.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Bayes factor",
      acronym: "BF₁₀",
      intuitive: "The Bayes factor compares the evidence of the data under two statistical hypotheses.",
      technical: "In CDR, BF₁₀ = P(D | H₁) / P(D | H₀). Values greater than one favor H₁ over H₀. The result depends on the prior choices and on the probabilistic model. The Bayes factor must not be confused with a p-value, or with the posterior probability of H₁ without the prior probabilities of the hypotheses.",
      role: "Comparison of marginal evidence between H₁ and H₀.",
      equation: "BF₁₀ = P(D | H₁) / P(D | H₀)",
      differs: "It is not a p-value.",
      refs: "CDR, February 2026."
    }
  },
  verossimilhanca: {
    group: "cdr", cats: ["estatistico", "matematico"], status: "formalizacao", symbol: "L",
    related: ["p0", "pe", "bic", "bayes"],
    image: "img/termos/termo-verossimilhanca.svg",
    pt: {
      title: "Verossimilhança",
      acronym: "",
      intuitive: "A verossimilhança representa a compatibilidade dos dados observados com um modelo parametrizado.",
      technical: "Na CDR, ela é construída a partir das probabilidades de transição ao longo da trajetória. Sob H₀, utiliza-se P₀; sob H₁, utiliza-se Pε. Uma verossimilhança maior não basta para escolher um modelo, pois é necessário considerar complexidade, identificabilidade e validação.",
      role: "Compatibilidade dos dados com P₀ ou com Pε.",
      equation: "",
      differs: "Verossimilhança não é o mesmo que probabilidade de uma hipótese.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Likelihood",
      acronym: "",
      intuitive: "Likelihood represents the compatibility of the observed data with a parameterized model.",
      technical: "In CDR it is built from the transition probabilities along the trajectory. Under H₀ one uses P₀; under H₁ one uses Pε. A higher likelihood is not enough to choose a model, because complexity, identifiability, and validation must also be considered.",
      role: "Compatibility of the data with P₀ or with Pε.",
      equation: "",
      differs: "Likelihood is not the same as the probability of a hypothesis.",
      refs: "CDR, February 2026."
    }
  },
  priors: {
    group: "cdr", cats: ["estatistico"], status: "formalizacao", symbol: "",
    related: ["bayes", "theta", "epsilon"],
    image: "img/termos/termo-priors.svg",
    pt: {
      title: "Priors",
      acronym: "",
      intuitive: "Priors são distribuições de probabilidade atribuídas aos parâmetros antes da observação dos dados.",
      technical: "Na CDR, são utilizadas para representar as distribuições a priori de θ e de ε sob H₁. A escolha de priors influencia a evidência marginal e, consequentemente, o Bayes Factor. O material da CDR enfatiza priors explícitos e parcimoniosos.",
      role: "Distribuições a priori da análise Bayesiana.",
      equation: "",
      differs: "A escolha de prior altera o Bayes Factor.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Priors",
      acronym: "",
      intuitive: "Priors are probability distributions assigned to parameters before the data are observed.",
      technical: "In CDR they represent the prior distributions of θ and of ε under H₁. The choice of priors influences the marginal evidence and therefore the Bayes factor. The CDR material emphasizes explicit and parsimonious priors.",
      role: "Prior distributions of the Bayesian analysis.",
      equation: "",
      differs: "The choice of prior changes the Bayes factor.",
      refs: "CDR, February 2026."
    }
  },
  regime: {
    group: "cdr", cats: ["estatistico"], status: "formalizacao", symbol: "",
    related: ["identificabilidade", "deltachi", "epsilon"],
    image: "img/termos/termo-regime.svg",
    pt: {
      title: "Regime de identificabilidade",
      acronym: "",
      intuitive: "É a região de condições e parâmetros na qual a contribuição de ε pode ser estimada de maneira estável.",
      technical: "A CDR não pressupõe que todos os sistemas permitam identificar o parâmetro. A variabilidade de Δχ sob P₀ e a independência de sua contribuição em relação às direções de θ são condições relevantes. A ausência de identificabilidade não equivale necessariamente a ε = 0.",
      role: "Delimita quando ε pode ser estimado com segurança.",
      equation: "",
      differs: "Falta de identificabilidade não é o mesmo que resultado nulo.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Identifiability regime",
      acronym: "",
      intuitive: "It is the region of conditions and parameters in which the contribution of ε can be estimated stably.",
      technical: "CDR does not assume that every system allows the parameter to be identified. Variability of Δχ under P₀ and independence of its contribution from the directions of θ are relevant conditions. Lack of identifiability is not necessarily the same as ε = 0.",
      role: "Marks when ε can be estimated safely.",
      equation: "",
      differs: "Lack of identifiability is not the same as a null result.",
      refs: "CDR, February 2026."
    }
  },
  controle: {
    group: "cdr", cats: ["experimental", "estatistico"], status: "protocolo", symbol: "",
    related: ["surrogate", "adversarial", "falsificabilidade", "epsilon"],
    image: "img/termos/termo-controle.svg",
    pt: {
      title: "Controle negativo",
      acronym: "",
      intuitive: "Um controle negativo é uma condição na qual o efeito investigado não deveria aparecer.",
      technical: "Na CDR, controles negativos verificam se o método retorna uma estimativa de ε compatível com zero quando a estrutura adicional está ausente. Exemplos incluem dados embaralhados, associações temporais destruídas ou condições sem o mecanismo investigado. Um controle negativo aprovado fortalece a confiabilidade do protocolo, mas não demonstra sozinho a hipótese alternativa.",
      role: "Teste de falsificação do protocolo.",
      equation: "",
      differs: "Controle aprovado não demonstra H₁.",
      refs: "CDR e publicações de validação."
    },
    en: {
      title: "Negative control",
      acronym: "",
      intuitive: "A negative control is a condition in which the investigated effect should not appear.",
      technical: "In CDR, negative controls check whether the method returns an estimate of ε compatible with zero when the additional structure is absent. Examples include shuffled data, destroyed temporal associations, or conditions without the mechanism under study. A passed negative control strengthens the protocol, but it does not by itself demonstrate the alternative hypothesis.",
      role: "Falsification test of the protocol.",
      equation: "",
      differs: "A passed control does not demonstrate H₁.",
      refs: "CDR and the validation publications."
    }
  },
  surrogate: {
    group: "cdr", cats: ["experimental", "estatistico"], status: "surrogate", symbol: "",
    related: ["controle", "sincronizacao", "falsificabilidade"],
    image: "img/termos/termo-surrogate.svg",
    pt: {
      title: "Surrogate",
      acronym: "",
      intuitive: "Um surrogate é uma série ou conjunto de dados substituto, gerado ou transformado para preservar determinadas propriedades e destruir outras.",
      technical: "Na CDR, surrogates verificam se a estrutura detectada depende de uma relação real ou pode surgir de características genéricas dos dados. A Phase III.2E usou entrada surrogate, com timestamps de software, e não aquisição física simultânea de EEG e QRNG. O próprio documento registra que a evidência empírica de acoplamento não é permitida para esse resultado.",
      role: "Controle ou entrada substituta, conforme o protocolo.",
      equation: "",
      differs: "Entrada surrogate não é aquisição real simultânea.",
      refs: "Validação condicional EEG–QRNG, junho de 2026."
    },
    en: {
      title: "Surrogate",
      acronym: "",
      intuitive: "A surrogate is a substitute series or data set, generated or transformed to preserve some properties and destroy others.",
      technical: "In CDR, surrogates check whether detected structure depends on a real relation or can arise from generic features of the data. Phase III.2E used surrogate input, with software timestamps, and not a real simultaneous acquisition of EEG and QRNG. The document itself records that empirical evidence of coupling is not allowed for that result.",
      role: "Control or substitute input, according to the protocol.",
      equation: "",
      differs: "Surrogate input is not a real simultaneous acquisition.",
      refs: "Conditional EEG–QRNG validation, June 2026."
    }
  },
  adversarial: {
    group: "cdr", cats: ["estatistico", "experimental"], status: "protocolo", symbol: "",
    related: ["p0", "suficiencia", "epsilon", "oos"],
    image: "img/termos/termo-adversarial.svg",
    pt: {
      title: "Baseline adversarial",
      acronym: "",
      intuitive: "Um baseline adversarial é um modelo de referência alternativo, construído para testar se o suposto efeito de ε pode ser explicado por uma descrição melhor da dinâmica convencional.",
      technical: "Na CDR, ele funciona como defesa contra a possibilidade de que Pε esteja apenas compensando uma especificação inadequada de P₀. Se um baseline adversarial explicar os dados tão bem ou melhor, a contribuição adicional de ε pode deixar de ser necessária.",
      role: "Testa se a referência era insuficiente.",
      equation: "",
      differs: "Não é o kernel pré-registrado original.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Adversarial baseline",
      acronym: "",
      intuitive: "An adversarial baseline is an alternative reference model built to test whether the supposed effect of ε can be explained by a better description of conventional dynamics.",
      technical: "In CDR it defends against the possibility that Pε is only compensating for an inadequate specification of P₀. If an adversarial baseline explains the data as well or better, the additional contribution of ε may no longer be necessary.",
      role: "Tests whether the reference was insufficient.",
      equation: "",
      differs: "It is not the original pre-registered kernel.",
      refs: "CDR, February 2026."
    }
  },
  oos: {
    group: "cdr", cats: ["estatistico", "experimental"], status: "protocolo", symbol: "",
    related: ["bic", "h1", "sensibilidade"],
    image: "img/termos/termo-oos.svg",
    pt: {
      title: "Validação fora da amostra",
      acronym: "Out-of-sample",
      intuitive: "A validação out-of-sample avalia o modelo em dados que não foram utilizados durante o ajuste dos parâmetros.",
      technical: "Na CDR, ela verifica se a estrutura atribuída a ε generaliza para novas observações, períodos ou condições. Em séries temporais, uma divisão aleatória pode introduzir vazamento de informação. A separação deve respeitar a estrutura temporal e experimental do sistema.",
      role: "Verifica se o ganho de Pε generaliza.",
      equation: "",
      differs: "Ajuste dentro da amostra não basta.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Out-of-sample validation",
      acronym: "Out-of-sample",
      intuitive: "Out-of-sample validation evaluates the model on data that were not used while fitting the parameters.",
      technical: "In CDR it checks whether the structure attributed to ε generalizes to new observations, periods, or conditions. In time series, a random split can leak information. The split must respect the temporal and experimental structure of the system.",
      role: "Checks whether the gain of Pε generalizes.",
      equation: "",
      differs: "In-sample fit is not enough.",
      refs: "CDR, February 2026."
    }
  },
  sensibilidade: {
    group: "cdr", cats: ["estatistico", "experimental"], status: "protocolo", symbol: "",
    related: ["oos", "epsilon"],
    image: "img/termos/termo-sensibilidade.svg",
    pt: {
      title: "Sensitivity envelope",
      acronym: "",
      intuitive: "É a avaliação da estabilidade dos resultados diante de mudanças razoáveis nas escolhas analíticas.",
      technical: "Na CDR, essa análise considera fatores como discretização, intervalo temporal, limiares, particionamento de componentes e parâmetros do processamento. Um resultado que desaparece sob pequenas mudanças pode indicar fragilidade. A sensibilidade não substitui replicação independente.",
      role: "Verifica se a conclusão depende de uma escolha arbitrária.",
      equation: "",
      differs: "Não substitui replicação independente.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Sensitivity envelope",
      acronym: "",
      intuitive: "It is the assessment of result stability under reasonable changes in analytical choices.",
      technical: "In CDR this analysis considers discretization, time interval, thresholds, component partitions, and processing parameters. A result that disappears under small changes may indicate fragility. Sensitivity analysis does not replace independent replication.",
      role: "Checks whether the conclusion depends on an arbitrary choice.",
      equation: "",
      differs: "It does not replace independent replication.",
      refs: "CDR, February 2026."
    }
  },
  injectability: {
    group: "cdr", cats: ["experimental", "estatistico"], status: "simulacao", symbol: "",
    related: ["epsilon", "controle", "falsificabilidade"],
    image: "img/termos/termo-injectability.svg",
    pt: {
      title: "Injectability",
      acronym: "",
      intuitive: "Injectability é a capacidade de inserir deliberadamente um efeito conhecido e verificar se o procedimento da CDR consegue recuperá-lo.",
      technical: "Em uma simulação controlada, pode-se gerar dados com um valor conhecido de ε e testar se a estimação recupera esse valor. A recuperação de um efeito sintético demonstra que o método consegue detectar aquele efeito sob as condições simuladas. Não prova que o mesmo mecanismo exista em dados naturais. A injetabilidade não é uma propriedade ontológica já demonstrada.",
      role: "Teste de sensibilidade do método em ambiente controlado.",
      equation: "",
      differs: "Recuperar ε injetado não prova o efeito em dados naturais.",
      refs: "CDR; Phase I."
    },
    en: {
      title: "Injectability",
      acronym: "",
      intuitive: "Injectability is the ability to insert a known effect deliberately and check whether the CDR procedure can recover it.",
      technical: "In a controlled simulation, data can be generated with a known value of ε and the estimation can be tested for recovery of that value. Recovery of a synthetic effect shows that the method can detect that effect under the simulated conditions. It does not prove that the same mechanism exists in natural data. Injectability is not an ontological property already demonstrated.",
      role: "Sensitivity test of the method in a controlled setting.",
      equation: "",
      differs: "Recovering injected ε does not prove the effect in natural data.",
      refs: "CDR; Phase I."
    }
  },
  suficiencia: {
    group: "cdr", cats: ["estatistico"], status: "formalizacao", symbol: "",
    related: ["p0", "adversarial", "h0"],
    image: "img/termos/termo-suficiencia.svg",
    pt: {
      title: "Structural sufficiency",
      acronym: "",
      intuitive: "É a condição em que o kernel de referência possui estrutura suficiente para explicar a dinâmica observada sem a reponderação adicional de ε.",
      technical: "Quando um baseline mais completo absorve a contribuição de ε, isso pode indicar que o efeito inicial era consequência de uma referência insuficiente. Structural sufficiency é critério de avaliação da referência, não prova de que um modelo específico é universalmente completo.",
      role: "Avalia se P₀ basta.",
      equation: "",
      differs: "Não prova que um modelo é universalmente completo.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Structural sufficiency",
      acronym: "",
      intuitive: "It is the condition in which the reference kernel has enough structure to explain the observed dynamics without the additional reweighting of ε.",
      technical: "When a more complete baseline absorbs the contribution of ε, the initial effect may have come from an insufficient reference. Structural sufficiency is a criterion for evaluating the reference, not a proof that a specific model is universally complete.",
      role: "Assesses whether P₀ is enough.",
      equation: "",
      differs: "It does not prove that a model is universally complete.",
      refs: "CDR, February 2026."
    }
  },
  degenerescencia: {
    group: "cdr", cats: ["estatistico", "matematico"], status: "formalizacao", symbol: "",
    related: ["identificabilidade", "fisher", "hessiana", "adversarial"],
    image: "img/termos/termo-degenerescencia.svg",
    pt: {
      title: "Degenerescência de modelo",
      acronym: "",
      intuitive: "Ocorre quando diferentes combinações de parâmetros ou estruturas produzem distribuições praticamente indistinguíveis.",
      technical: "Na CDR, um problema importante é a possibilidade de o efeito de ε ser absorvido por uma alteração do kernel de referência. Nesse cenário, P₀ com parâmetros ajustados pode imitar Pε. Uma estimativa positiva isolada não resolve essa dificuldade.",
      role: "Explica por que ε pode perder identificabilidade.",
      equation: "",
      differs: "Uma estimativa positiva isolada não resolve a degenerescência.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Model degeneracy",
      acronym: "",
      intuitive: "It occurs when different combinations of parameters or structures produce practically indistinguishable distributions.",
      technical: "In CDR an important problem is the possibility that the effect of ε is absorbed by a change in the reference kernel. In that case P₀ with adjusted parameters can imitate Pε. An isolated positive estimate does not resolve this difficulty.",
      role: "Explains why ε can lose identifiability.",
      equation: "",
      differs: "An isolated positive estimate does not resolve degeneracy.",
      refs: "CDR, February 2026."
    }
  },
  falsificabilidade: {
    group: "cdr", cats: ["experimental", "estatistico"], status: "formalizacao", symbol: "",
    related: ["mda", "controle", "injectability", "h1"],
    image: "img/termos/termo-falsificabilidade.svg",
    pt: {
      title: "Falsificabilidade",
      acronym: "",
      intuitive: "Falsificabilidade é a possibilidade de uma hipótese produzir previsões que possam ser contrariadas por observações ou testes.",
      technical: "A CDR procura tornar sua hipótese de reponderação testável por critérios explícitos: recuperação de ε quando inserido, colapso para zero sob H₀, comportamento correto dos controles negativos, identificabilidade e resistência a baselines adversariais. Se os controles reproduzirem o mesmo efeito, se ε não for identificável ou se um modelo de referência adequado absorver a contribuição adicional, a hipótese perde sustentação naquele regime.",
      role: "Define condições de sucesso e de falha.",
      equation: "",
      differs: "Um resultado não pode ser reinterpretado automaticamente como confirmação.",
      refs: "CDR, fevereiro de 2026."
    },
    en: {
      title: "Falsifiability",
      acronym: "",
      intuitive: "Falsifiability is the possibility that a hypothesis produces predictions that observations or tests can contradict.",
      technical: "CDR seeks to make its reweighting hypothesis testable by explicit criteria: recovery of ε when it is inserted, collapse to zero under H₀, correct behavior of negative controls, identifiability, and resistance to adversarial baselines. If controls reproduce the same effect, if ε is not identifiable, or if an adequate reference model absorbs the additional contribution, the hypothesis loses support in that regime.",
      role: "Defines conditions of success and of failure.",
      equation: "",
      differs: "A result cannot be automatically reinterpreted as confirmation.",
      refs: "CDR, February 2026."
    }
  }
});
