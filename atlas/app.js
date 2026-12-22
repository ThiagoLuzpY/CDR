const stage = document.getElementById("stage");
const nav = document.getElementById("nav");
const sky = document.getElementById("sky");
let lang = localStorage.getItem("cdr-lang") || "pt";
let current = "";
let glossaryQuery = "";
let glossaryTheory = "todos";
let glossaryCat = "todos";
let podiuaDomain = "i0";
let podiuaPath = "ontologia";
let mapFocus = "";

function t() { return window.ATLAS[lang]; }
function k() { return window.KNOW[lang]; }
function g() { return window.GLOSSARY[lang]; }

function route() {
  const raw = (location.hash || "#/inicio").replace(/^#\/?/, "");
  const [page, id] = raw.split("/");
  return { page: page || "inicio", id: id || "" };
}

function videoPoster(src) {
  const name = String(src || "").split("/").pop().replace(/\.mp4$/, "");
  return name ? `assets/videos/${name}.jpg` : "";
}

function setLang(next) {
  const y = window.scrollY;
  const hash = location.hash;
  lang = next;
  localStorage.setItem("cdr-lang", lang);
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t()[node.dataset.i18n];
  });
  render(true, true);
  if ((location.hash || "#/inicio") === (hash || "#/inicio")) window.scrollTo(0, y);
}

function navHtml(active) {
  const extra = lang === "pt"
    ? [["linha", "Linha do tempo"], ["mapa", "Mapa"], ["arquitetura", "Arquitetura"]]
    : [["linha", "Timeline"], ["mapa", "Map"], ["arquitetura", "Architecture"]];
  return t().nav.concat(extra).map(([id, label]) => `<a class="${active === id ? "active" : ""}" href="#/${id}">${label}</a>`).join("");
}

function rising(items, kind) {
  return `<ol class="rise ${kind || ""}">${items.map((item, index) => {
    const [mark, title, text, href] = item.length >= 3 ? item : [String(index + 1).padStart(2, "0"), item[0], item[1] || ""];
    const body = `<span>${mark}</span><strong>${title}</strong>${text ? `<p>${text}</p>` : ""}`;
    return href
      ? `<li style="--i:${index}"><a href="${href}">${body}</a></li>`
      : `<li style="--i:${index}">${body}</li>`;
  }).join("")}</ol>`;
}

function statusPill(status) {
  const label = k().statuses[status] || status;
  return `<span class="status status-${status}">${k().statusLabel}: ${label}</span>`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sourceOf(id) {
  const item = window.TEXTOS_FONTE && window.TEXTOS_FONTE[id];
  return item ? item.pt : "";
}

function sourceHtml(text) {
  return text.split(/\n\s*\n/).map((block) => {
    const clean = block.trim();
    if (!clean) return "";
    const lines = clean.split("\n").map((line) => line.trim()).filter(Boolean);
    if (lines.length === 1 && /[=:]/.test(lines[0]) && lines[0].length < 140 && !/[.!?]$/.test(lines[0])) {
      return `<p class="formula">${escapeHtml(lines[0])}</p>`;
    }
    return `<p>${lines.map(escapeHtml).join("<br>")}</p>`;
  }).join("");
}

function termOf(id) {
  const base = g().terms[id];
  const extra = window.TERM_BANK && window.TERM_BANK.items[id];
  if (!base && !extra) return null;
  const loc = extra ? extra[lang] : null;
  const source = sourceOf(id);
  const media = window.TERM_MEDIA && window.TERM_MEDIA[id];
  return {
    id,
    group: (extra && extra.group) || (base && base.group),
    cats: (extra && extra.cats) || [],
    status: (extra && extra.status) || "fundamento",
    symbol: (extra && extra.symbol) || "",
    related: (extra && extra.related) || [],
    image: (media && media.image) || (base && base.image) || (extra && extra.image),
    video: media ? media.video : (base && base.video),
    sim: media ? media.sim : (base && base.sim),
    media,
    legend: source ? source.split(/(?<=\.)\s/)[0] : ((base && base.legend) || (loc && loc.intuitive) || ""),
    title: loc ? (loc.acronym && loc.acronym !== loc.title && loc.acronym.length <= 16 ? `${loc.title} · ${loc.acronym}` : loc.title) : base.title,
    loc,
    source,
    body: base && base.body
  };
}

function allTermIds() {
  const ids = new Set([...Object.keys(g().terms), ...Object.keys(window.TERM_BANK.items)]);
  return [...ids];
}

function videoBlock(pub) {
  const c = t();
  return `
    <section class="section film">
      <h2>${c.videoTitle}</h2>
      <p class="muted">${pub.videoLead}</p>
      <video controls playsinline preload="metadata" poster="${videoPoster(pub.video)}">
        <source src="${pub.video}" type="video/mp4">
      </video>
      <p class="legend">${g().legendLabel}: ${pub.videoLead}</p>
    </section>`;
}

function termLinks(ids) {
  if (!ids || !ids.length) return "";
  return `
    <section class="section">
      <h2>${g().termsTitle}</h2>
      <div class="grid">
        ${ids.map((id) => {
          const term = termOf(id);
          if (!term) return "";
          return `<a class="card" href="#/glossario/${id}"><img src="${term.image}" alt="${escapeHtml(term.title)}"><h3>${escapeHtml(term.title)}</h3><p class="muted">${escapeHtml(term.legend)}</p></a>`;
        }).join("")}
      </div>
    </section>`;
}

function termCard(id) {
  const term = termOf(id);
  if (!term) return "";
  return `<a class="card" href="#/glossario/${id}"><img src="${term.image}" alt="${escapeHtml(term.title)}" loading="lazy"><h3>${escapeHtml(term.title)}</h3>${statusPill(term.status)}<p class="muted">${escapeHtml(term.legend)}</p></a>`;
}

function matchesTerm(id) {
  const term = termOf(id);
  if (!term) return false;
  if (glossaryTheory !== "todos" && term.group !== glossaryTheory) return false;
  if (glossaryCat !== "todos" && !(term.cats || []).includes(glossaryCat)) return false;
  const q = glossaryQuery.trim().toLowerCase();
  if (!q) return true;
  const blob = [term.title, term.legend, term.symbol, term.source, term.loc && term.loc.intuitive, term.loc && term.loc.technical].join(" ").toLowerCase();
  return blob.includes(q);
}

function glossary(id) {
  const gloss = g();
  if (id && termOf(id)) {
    const term = termOf(id);
    const loc = term.loc;
    const related = (term.related || []).filter((rid) => termOf(rid));
    return `
      <article class="page essay">
        <p class="kicker">${gloss.title}</p>
        <h1>${term.title}</h1>
        ${statusPill(term.status)}
        ${term.source ? `
          <div class="ficha fonte">
            ${term.symbol ? `<p><strong>${lang === "pt" ? "Símbolo" : "Symbol"}.</strong> ${escapeHtml(term.symbol)}</p>` : ""}
            ${sourceHtml(term.source)}
          </div>` : ""}
        <figure>
          <button type="button" class="image-open" data-enlarge="${term.image}" aria-label="${lang === "pt" ? "Ampliar imagem" : "Enlarge image"}">
            <img src="${term.image}" alt="${escapeHtml(term.media ? (lang === "pt" ? term.media.altPt : term.media.altEn) : term.title)}">
          </button>
        </figure>
        ${term.media ? `<p class="legend">${escapeHtml(lang === "pt" ? term.media.captionPt : term.media.captionEn)}</p><p class="muted">${escapeHtml(lang === "pt" ? term.media.kindPt : term.media.kindEn)}</p>` : ""}
        ${term.video || term.source || term.media ? "" : `<p class="legend">${gloss.legendLabel}: ${escapeHtml(term.legend)}</p>`}
        ${term.source ? "" : loc ? `
          <div class="ficha">
            <p><strong>${lang === "pt" ? "Definição intuitiva" : "Intuitive definition"}.</strong> ${loc.intuitive}</p>
            <p><strong>${lang === "pt" ? "Definição técnica" : "Technical definition"}.</strong> ${loc.technical}</p>
            <p><strong>${lang === "pt" ? "Função" : "Function"}.</strong> ${loc.role}</p>
            ${term.symbol ? `<p><strong>${lang === "pt" ? "Símbolo" : "Symbol"}.</strong> ${term.symbol}</p>` : ""}
            ${loc.equation ? `<p class="formula">${loc.equation}</p>` : ""}
            <p><strong>${lang === "pt" ? "Diferenças" : "Differences"}.</strong> ${loc.differs}</p>
            <p><strong>${lang === "pt" ? "Referências" : "References"}.</strong> ${loc.refs}</p>
          </div>` : `<div class="prose">${(term.body || []).map((paragraph) => `<p>${paragraph}</p>`).join("")}</div>`}
        ${term.sim ? `
          <section class="section">
            <h2>${gloss.simLabel}</h2>
            <canvas id="term-sim" class="term-sim" data-sim="${term.sim}"></canvas>
            <div class="sim-controls">
              <button type="button" class="btn" data-sim-pause>${lang === "pt" ? "Pausar" : "Pause"}</button>
              <button type="button" class="btn" data-sim-restart>${lang === "pt" ? "Reiniciar" : "Restart"}</button>
            </div>
          </section>` : ""}
        ${term.video ? `
          <section class="section film">
            <h2>${t().videoTitle}</h2>
            <video controls playsinline muted preload="metadata" poster="${videoPoster(term.video)}">
              <source src="${term.video}?v=20261222c" type="video/mp4">
            </video>
            <p class="legend">${gloss.legendLabel}: ${escapeHtml(term.media ? (lang === "pt" ? term.media.videoPt : term.media.videoEn) : term.legend)}</p>
          </section>` : term.media && term.media.noVideoPt ? `<p class="muted">${escapeHtml(lang === "pt" ? term.media.noVideoPt : term.media.noVideoEn)}</p>` : ""}
        ${related.length ? `<section class="section"><h2>${k().related}</h2><div class="grid">${related.map(termCard).join("")}</div></section>` : ""}
        <div class="actions">
          <a class="btn" href="#/glossario">${gloss.backGlossary}</a>
          <a class="btn" href="#/mapa/${id}">${k().mapTitle}</a>
        </div>
      </article>`;
  }
  const ids = allTermIds().filter(matchesTerm);
  return `
    <section class="page">
      <h1>${gloss.title}</h1>
      <p class="lead">${gloss.lead}</p>
      <div class="filters">
        <label>${k().search}<input id="gloss-q" type="search" value="${glossaryQuery.replace(/"/g, "&quot;")}"></label>
        <div class="chips">
          <button type="button" class="chip ${glossaryTheory === "todos" ? "active" : ""}" data-theory="todos">${k().filterAll}</button>
          ${gloss.groups.map(([group, title]) => `<button type="button" class="chip ${glossaryTheory === group ? "active" : ""}" data-theory="${group}">${title}</button>`).join("")}
        </div>
        <div class="chips">
          <button type="button" class="chip ${glossaryCat === "todos" ? "active" : ""}" data-cat="todos">${k().filterAll}</button>
          ${k().filters.map(([cat, title]) => `<button type="button" class="chip ${glossaryCat === cat ? "active" : ""}" data-cat="${cat}">${title}</button>`).join("")}
        </div>
      </div>
      <p class="muted">${ids.length} ${lang === "pt" ? "termos" : "terms"}</p>
      ${ids.length ? `<div class="grid">${ids.map(termCard).join("")}</div>` : `<p class="limit">${lang === "pt" ? "Nenhum termo corresponde a esta busca e a estes filtros." : "No term matches this search and these filters."}</p>`}
    </section>`;
}

const TOUR = ["#/inicio", "#/teorias", "#/teorias/podiua", "#/glossario/i0", "#/teorias/tsqp", "#/glossario/mqc", "#/glossario/cfq", "#/teorias/cdr", "#/glossario/p0", "#/glossario/energia", "#/glossario/sincronizacao", "#/acervo"];
let tourIndex = -1;

function tourBar() {
  if (tourIndex < 0) return "";
  const c = t();
  return `<div class="tour-bar"><strong>${tourIndex + 1}/${TOUR.length}</strong><button class="btn" type="button" data-tour="prev">${c.tourPrev}</button><button class="btn primary" type="button" data-tour="next">${c.tourNext}</button><button class="btn" type="button" data-tour="end">${c.tourEnd}</button></div>`;
}

function formulaBlock(pub) {
  const c = t();
  return `
    <section class="section">
      <h2>${c.formulaTitle}</h2>
      <div class="formula-grid">
        ${pub.formulas.map(([name, expr, note]) => `
          <article class="panel">
            <p class="kicker">${name}</p>
            <p class="formula">${expr}</p>
            <p class="muted">${note}</p>
          </article>`).join("")}
      </div>
    </section>`;
}

function highlightBlock(pub) {
  const c = t();
  return `
    <section class="section">
      <h2>${c.highlightTitle}</h2>
      <div class="grid">
        ${pub.highlights.map(([title, text]) => `<article class="panel"><h3>${title}</h3><p class="muted">${text}</p></article>`).join("")}
      </div>
    </section>`;
}

function pubCards(ids) {
  const c = t();
  return `<div class="grid">${ids.map((id) => {
    const pub = c.publications[id];
    return `
      <article class="card static">
        <img src="${pub.image}" alt="${pub.title}">
        <h3>${pub.title}</h3>
        <p class="muted">${pub.lead}</p>
        <div class="actions">
          <a class="btn" href="#/acervo/${id}">${c.openDoc}</a>
          <a class="btn primary" href="${pub.pdf}" target="_blank" rel="noopener">${c.openPdf}</a>
        </div>
      </article>`;
  }).join("")}</div>`;
}

function reelHtml() {
  const c = t();
  const frames = c.reel.map(([src, title, text], index) => `
    <figure class="reel-frame${index === 0 ? " on" : ""}" data-reel="${index}">
      <img src="${src}" alt="${title}">
      <figcaption><strong>${title}</strong><span>${text}</span></figcaption>
    </figure>`).join("");
  return `
    <section class="section reel" aria-label="${c.reelTitle}">
      <h2>${c.reelTitle}</h2>
      <div class="reel-stage">${frames}</div>
    </section>`;
}

function startReel() {
  const frames = [...stage.querySelectorAll(".reel-frame")];
  if (frames.length < 2) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let index = 0;
  const timer = setInterval(() => {
    if (!document.body.contains(frames[0])) {
      clearInterval(timer);
      return;
    }
    frames[index].classList.remove("on");
    index = (index + 1) % frames.length;
    frames[index].classList.add("on");
  }, 2800);
}

function layerBlock(rows) {
  return `
    <section class="section" id="camadas">
      <h2>${k().layers}</h2>
      <nav class="layer-nav">${rows.map((row, index) => `<a href="#camada-${index}">${row[0]}</a>`).join("")}</nav>
      ${rows.map((row, index) => `<article class="panel" id="camada-${index}"><h3>${row[0]}</h3><p>${row[1]}</p></article>`).join("")}
    </section>`;
}

function home() {
  const c = t();
  const know = k();
  return `
    <section class="page hero">
      <div>
        <p class="kicker">${c.homeKicker}</p>
        <h1>${c.homeTitle}</h1>
        <p class="lead">${c.homeLead}</p>
        <div class="actions">
          <a class="btn primary" href="#/teorias">${c.homePrimary}</a>
          <a class="btn" href="#/resultados">${know.resultsLink}</a>
          <a class="btn" href="#/acervo">${know.papersLink}</a>
          <button class="btn" type="button" data-tour="start">${c.tourStart}</button>
        </div>
      </div>
      <figure class="home-stage">
        <canvas id="home-sim" class="home-sim" aria-label="${c.homeSimLabel}"></canvas>
        <figcaption>${c.homeSimLabel}</figcaption>
      </figure>
    </section>
    <section class="section">
      <h2>${know.whatTitle}</h2>
      <p class="lead">${know.what}</p>
    </section>
    <section class="section">
      <h2>${know.relationTitle}</h2>
      <figure class="diagram"><img src="img/arquitetura-integrada.svg" alt="${know.archTitle}"><figcaption>${lang === "pt" ? "Em tela estreita, deslize o diagrama para ver TSQP e CDR." : "On a narrow screen, slide the diagram to see TSQP and CDR."}</figcaption></figure>
      <p>${know.relation}</p>
      <p class="limit">${know.synthesis}</p>
      <div class="actions">
        <a class="btn" href="#/arquitetura">${know.archTitle}</a>
        <a class="btn" href="#/linha">${know.timelineTitle}</a>
        <a class="btn" href="#/mapa">${know.mapTitle}</a>
      </div>
    </section>
    <section class="section film">
      <h2>${c.homeVideoTitle}</h2>
      <p class="muted">${c.homeVideoLead}</p>
      <video controls playsinline preload="metadata" poster="img/hero-programa.jpg">
        <source src="/__cursor/assets/video/programa.mp4" type="video/mp4">
      </video>
      <p class="legend">${g().legendLabel}: ${c.homeVideoLead}</p>
    </section>
    <section class="section">
      <h2>${know.startTitle}</h2>
      <p class="muted">${lang === "pt" ? "A sequência pedagógica é PODIUA → TSQP → CDR. Ela não é a cronologia documental." : "The pedagogical sequence is PODIUA → TSQP → CDR. It is not the documentary chronology."}</p>
      <div class="grid">
        ${know.reading.map(([title, role, short, learn, href]) => `
          <a class="card" href="${href}">
            <h3>${title}</h3>
            <p><strong>${know.role}.</strong> ${role}</p>
            <p class="muted">${short}</p>
            <p><strong>${know.learn}.</strong> ${learn}</p>
          </a>`).join("")}
      </div>
    </section>
    <section class="section">
      <h2>${c.sequenceTitle}</h2>
      ${rising(c.sequence)}
    </section>
    <section class="section">
      <h2>${c.layersTitle}</h2>
      <div class="grid">
        ${c.theoryOrder.map((key) => {
          const item = c.theories[key];
          return `<a class="card" href="#/teorias/${key}"><img src="${item.image}" alt="${item.title}"><h3>${item.title}</h3><p class="muted">${item.card}</p></a>`;
        }).join("")}
      </div>
    </section>`;
}

function podiuaExplorer() {
  const domains = {
    i0: termOf("i0"),
    consciencia: termOf("consciencia"),
    projecao: termOf("projecao"),
    realidade: termOf("realidade"),
    materia: termOf("materia")
  };
  const currentDomain = domains[podiuaDomain] || domains.i0;
  const pathText = podiuaPath === "acesso"
    ? (lang === "pt"
      ? "Via de acesso: Realidade/Matéria → Consciência → Informação. Essa via não inverte a hierarquia de fundamentação."
      : "Access path: Reality/Matter → Consciousness → Information. This path does not reverse the grounding hierarchy.")
    : (lang === "pt"
      ? "Hierarquia ontológica: I₀ ⇒ₒ C ⇒ₒ P ⇒ₒ R ⇒ₒ M. A seta indica dependência, não uma cadeia temporal."
      : "Ontological hierarchy: I₀ ⇒ₒ C ⇒ₒ P ⇒ₒ R ⇒ₒ M. The arrow marks dependence, not a temporal chain.");
  return `
    <section class="section" id="dominios">
      <h2>${lang === "pt" ? "Arquitetura clicável da PODIUA" : "Clickable PODIUA architecture"}</h2>
      <p class="limit">${lang === "pt" ? "Modelo visual conceitual da arquitetura ontológica da PODIUA — não representa uma simulação física ou uma validação experimental." : "Conceptual visual model of the PODIUA ontological architecture — it is not a physical simulation or an experimental validation."}</p>
      <div class="chips">
        ${[["i0", "I₀"], ["consciencia", "C"], ["projecao", "P"], ["realidade", "R"], ["materia", "M"]].map(([id, label]) => `<button type="button" class="chip ${podiuaDomain === id ? "active" : ""}" data-domain="${id}">${label}</button>`).join("")}
        <button type="button" class="chip ${podiuaPath === "ontologia" ? "active" : ""}" data-path="ontologia">${lang === "pt" ? "Hierarquia" : "Hierarchy"}</button>
        <button type="button" class="chip ${podiuaPath === "acesso" ? "active" : ""}" data-path="acesso">${lang === "pt" ? "Via de acesso" : "Access path"}</button>
      </div>
      <p>${pathText}</p>
      <article class="panel">
        <h3>${currentDomain.title}</h3>
        ${statusPill(currentDomain.status)}
        <p>${currentDomain.loc.technical}</p>
        <p><strong>${lang === "pt" ? "O que não significa" : "What it does not mean"}.</strong> ${currentDomain.loc.differs}</p>
        <a class="btn" href="#/glossario/${currentDomain.id}">${g().openTerm}</a>
      </article>
      <figure><img src="img/podiua-sequencia.jpg" alt="I0, C, P, R, M"></figure>
      <article class="panel">
        <h3>${lang === "pt" ? "Três notações, três funções" : "Three notations, three functions"}</h3>
        <p class="formula">I₀ ⇒ₒ C ⇒ₒ P ⇒ₒ R ⇒ₒ M</p>
        <p>${lang === "pt" ? "Dependência ontológica." : "Ontological dependence."}</p>
        <p class="formula">${lang === "pt" ? "Realidade/Matéria → Consciência → Informação" : "Reality/Matter → Consciousness → Information"}</p>
        <p>${lang === "pt" ? "Via de acesso mediado pela consciência." : "Access path mediated by consciousness."}</p>
        <p class="formula">I₀ → A(C, I₀) → K(P) → Mnf(R) → Stb(M)</p>
        <p>${lang === "pt" ? "Percurso conceitual de acesso, configuração, manifestação e estabilização. Nenhuma dessas notações é uma equação física validada." : "Conceptual path of access, configuration, manifestation, and stabilization. None of these notations is a validated physical equation."}</p>
      </article>
    </section>`;
}

function theoryHub(id) {
  const c = t();
  const item = c.theories[id];
  const main = c.publications[item.main];
  const layers = id === "podiua" ? k().layersPodiua : id === "tsqp" ? k().layersTsqp : k().layersCdr;
  return `
    <article class="page essay">
      <div class="split">
        <figure>
          <img src="${item.image}" alt="${item.title}">
          <figcaption>${item.kicker}</figcaption>
        </figure>
        <div>
          <p class="kicker">${item.kicker}</p>
          <h1>${item.title}</h1>
          <p class="formula">${item.formula}</p>
          ${rising(item.steps.map((step) => [step, ""]), "compact")}
        </div>
      </div>
      ${layerBlock(layers)}
      ${sourceOf(id) ? `<div class="ficha fonte">${sourceHtml(sourceOf(id))}</div>` : ""}
      ${id === "podiua" ? podiuaExplorer() : ""}
      ${id === "tsqp" ? `<section class="section"><h2>${k().evoTitle}</h2><p>${k().evoLead}</p><figure><img src="img/tsqp-evolucao.jpg" alt="P1 P2 P3 P4 P5"></figure><a class="btn" href="#/evolucao">${k().evoTitle}</a></section>` : ""}
      ${id === "cdr" ? `<section class="section"><p class="limit">${lang === "pt" ? "Relativity, na CDR, significa relatividade ao kernel de referência. Não é a relatividade de Einstein. ε não mede consciência." : "Relativity, in CDR, means relativity to the reference kernel. It is not Einstein's relativity. ε does not measure consciousness."}</p><a class="btn" href="#/resultados">${k().phasesTitle}</a></section>` : ""}
      ${videoBlock(main)}
      <div class="prose">
        ${sourceOf(id) ? "" : item.body.map((paragraph) => `<p>${paragraph}</p>`).join("")}
        <p class="limit">${item.limit}</p>
      </div>
      ${highlightBlock(main)}
      ${formulaBlock(main)}
      ${termLinks(window.PAGE_TERMS[id])}
      <section class="section">
        <h2>${item.pubsTitle}</h2>
        <p class="muted">${item.pubsLead}</p>
        ${pubCards(item.pubs)}
      </section>
      <div class="actions">
        <a class="btn" href="#/teorias">${c.nav[1][1]}</a>
        <a class="btn" href="#/arquitetura">${k().archTitle}</a>
        <a class="btn primary" href="${main.pdf}" target="_blank" rel="noopener">${c.openArchive}</a>
      </div>
    </article>`;
}

function theories(id) {
  const c = t();
  if (id === "evolucao") return evolution();
  if (id && c.theories[id]) return theoryHub(id);
  return `
    <section class="page">
      <p class="kicker">PODIUA · TSQP · CDR</p>
      <h1>${c.theoriesTitle}</h1>
      <p class="lead">${c.theoriesLead}</p>
      <div class="grid">
        ${c.theoryOrder.map((key) => {
          const item = c.theories[key];
          return `
            <a class="card" href="#/teorias/${key}">
              <img src="${item.image}" alt="${item.title}">
              <h3>${item.title}</h3>
              <p class="muted">${item.card}</p>
            </a>`;
        }).join("")}
      </div>
      <div class="actions">
        <a class="btn" href="#/evolucao">${k().evoTitle}</a>
        <a class="btn" href="#/arquitetura">${k().archTitle}</a>
      </div>
    </section>`;
}

function archiveSource(id) {
  const map = {
    podiua: ["podiua"],
    teoria: ["tsqp"],
    p1: ["p1"],
    p2: ["p2"],
    p3: ["p3"],
    p4: ["p4"],
    p5: ["p5"],
    cdr: ["cdr"],
    cruzada: ["fase-i", "fase-ii", "fase-iii0"],
    eeg: ["fase-iii1", "fase-iii2ad", "fase-iii2e", "aquisicao"]
  };
  const ids = map[id];
  if (!ids) return "";
  return ids.map((termId) => {
    const text = sourceOf(termId);
    if (!text) return "";
    const title = window.TEXTOS_FONTE[termId].title;
    return `<section class="section"><h2>${escapeHtml(title)}</h2><div class="ficha fonte">${sourceHtml(text)}</div></section>`;
  }).join("");
}

function phaseCards() {
  const rows = [
    ["fase-i", "simulacao"],
    ["fase-ii", "empirico"],
    ["fase-iii0", "exploratorio"],
    ["fase-iii1", "nulo"],
    ["fase-iii2ad", "exploratorio"],
    ["fase-iii2e", "surrogate"],
    ["aquisicao", "pendente"]
  ];
  return rows.map(([id, status]) => {
    const term = termOf(id);
    return `
      <article class="panel">
        <h3><a href="#/glossario/${id}">${term ? term.title : id}</a></h3>
        ${statusPill(status)}
        <div class="ficha fonte">${sourceHtml(sourceOf(id))}</div>
      </article>`;
  }).join("");
}

function publication(id) {
  const c = t();
  const pub = c.publications[id];
  if (!pub) return archive("");
  const meta = k().documents.find((row) => row[0] === id);
  return `
    <article class="page essay viewer">
      <p class="kicker">${pub.kicker}</p>
      <h1>${pub.title}</h1>
      <p class="lead">${pub.lead}</p>
      ${meta ? `<p class="muted">${meta[2]} · ${meta[3]} · ${meta[4]} · ${meta[5]} · ${meta[6]} ${lang === "pt" ? "páginas" : "pages"}</p><p>${meta[7]}</p>${meta[8] ? `<p><a href="${meta[8]}" target="_blank" rel="noopener">Zenodo</a></p>` : `<p class="limit">${k().pendingZenodo}</p>`}` : ""}
      <div class="split">
        <figure><img src="${pub.image}" alt="${pub.title}"></figure>
        <figure><img src="${pub.detail}" alt="${pub.title}"></figure>
      </div>
      ${videoBlock(pub)}
      ${highlightBlock(pub)}
      ${formulaBlock(pub)}
      ${termLinks(window.PAGE_TERMS[id] || window.PAGE_TERMS[pub.theory])}
      <div class="prose">
        ${archiveSource(id) || pub.body.map((paragraph) => `<p>${paragraph}</p>`).join("")}
        <p class="limit">${pub.limit}</p>
      </div>
      <div class="actions">
        <a class="btn" href="#/teorias/${pub.theory}">${c.backTheory}</a>
        <a class="btn" href="#/acervo">${c.backArchive}</a>
        <a class="btn primary" href="${pub.pdf}" target="_blank" rel="noopener">${c.openPdf}</a>
      </div>
      <iframe title="${pub.title}" src="${pub.pdf}"></iframe>
    </article>`;
}

function archive(id) {
  const c = t();
  if (id) return publication(id);
  return `
    <section class="page">
      <h1>${c.archiveTitle}</h1>
      <p class="lead">${c.archiveLead}</p>
      ${c.groups.map(([group, title, text]) => `
        <section class="section">
          <h2>${title}</h2>
          <p class="muted">${text}</p>
          ${pubCards(c.publicationsOrder.filter((key) => c.publications[key].group === group))}
        </section>`).join("")}
      <section class="section">
        <h2>${k().docsTitle}</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>${lang === "pt" ? "Documento" : "Document"}</th><th>${lang === "pt" ? "Data" : "Date"}</th><th>${lang === "pt" ? "Páginas" : "Pages"}</th><th>Zenodo</th></tr></thead>
            <tbody>
              ${k().documents.map((row) => `<tr><td><a href="#/acervo/${row[0]}">${row[1]}</a></td><td>${row[3]}</td><td>${row[6]}</td><td>${row[8] ? `<a href="${row[8]}" target="_blank" rel="noopener">${row[8].split("zenodo.")[1]}</a>` : (lang === "pt" ? "Pendente" : "Pending")}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
        <p class="limit">${k().pendingZenodo}</p>
        <p><a href="https://github.com/ThiagoLuzpY/cdr-phase3.2-Regime-Lag-Conditional-EEG-RNG" target="_blank" rel="noopener">GitHub · cdr-phase3.2-Regime-Lag-Conditional-EEG-RNG</a></p>
      </section>
    </section>`;
}

function results() {
  const c = t();
  return `
    <section class="page split">
      <figure>
        <img src="img/dominios.jpg" alt="${c.resultsTitle}">
        <figcaption>${lang === "pt" ? "Domínios já analisados" : "Domains already analyzed"}</figcaption>
      </figure>
      <div>
        <h1>${c.resultsTitle}</h1>
        <p class="lead">${c.resultsLead}</p>
      </div>
    </section>
    <section class="section">
      <h2>${k().phasesTitle}</h2>
      <div class="phase-grid">
        ${phaseCards()}
      </div>
    </section>
    <section class="section">
      <h2>${k().nextTitle}</h2>
      ${statusPill("pendente")}
      <div class="ficha fonte">${sourceHtml(sourceOf("aquisicao"))}</div>
      <a class="btn" href="#/protocolo">${c.protocolTitle}</a>
    </section>`;
}

function protocol() {
  const c = t();
  return `
    <section class="page split">
      <figure>
        <img src="img/eeg-qrng-sync.jpg" alt="${c.protocolTitle}">
        <figcaption>${c.protocolTitle}</figcaption>
      </figure>
      <div>
        <h1>${c.protocolTitle}</h1>
        <p class="lead">${c.protocolLead}</p>
        ${statusPill("pendente")}
        ${rising(c.protocolPoints.map((item, index) => [String(index + 1).padStart(2, "0"), item, ""]))}
        <p class="formula">${c.protocolCmd}</p>
        <div class="ficha fonte">${sourceHtml(sourceOf("aquisicao"))}</div>
      </div>
    </section>`;
}

function timeline() {
  return `
    <section class="page">
      <h1>${k().timelineTitle}</h1>
      <p class="lead">${k().timelineLead}</p>
      ${rising(k().timeline.map((row) => [row[0], row[1], row[2]]))}
      <p class="limit">${k().conceptTimeline}</p>
      <p class="muted">${lang === "pt" ? "A ordem de leitura continua PODIUA → TSQP → CDR." : "The reading order remains PODIUA → TSQP → CDR."}</p>
    </section>`;
}

function architecture() {
  return `
    <section class="page">
      <h1>${k().archTitle}</h1>
      <figure class="diagram"><img src="img/arquitetura-integrada.svg" alt="${k().archTitle}"><figcaption>${lang === "pt" ? "Em tela estreita, deslize o diagrama para ver TSQP e CDR." : "On a narrow screen, slide the diagram to see TSQP and CDR."}</figcaption></figure>
      <p class="lead">${k().relation}</p>
      <p class="limit">${k().synthesis}</p>
      <div class="grid">
        ${k().relations.map(([title, kind, text]) => `<article class="panel"><p class="kicker">${kind}</p><h3>${title}</h3><p>${text}</p></article>`).join("")}
      </div>
      <section class="section">
        <h2>${lang === "pt" ? "O que não se identifica" : "What is not identified"}</h2>
        <ul class="plain">
          <li>I₀ ≠ MQC</li>
          <li>${lang === "pt" ? "Consciência ontológica ≠ CFQ" : "Ontological consciousness ≠ CFQ"}</li>
          <li>${lang === "pt" ? "Projeção da PODIUA ≠ P_c, EQP, EQEP ou HCP" : "PODIUA projection ≠ P_c, EQP, EQEP, or HCP"}</li>
          <li>χ ≠ ${lang === "pt" ? "consciência" : "consciousness"}</li>
          <li>ε ≠ ${lang === "pt" ? "intensidade de consciência" : "intensity of consciousness"}</li>
        </ul>
      </section>
    </section>`;
}

function evolution() {
  return `
    <section class="page">
      <h1>${k().evoTitle}</h1>
      <p class="lead">${k().evoLead}</p>
      <figure><img src="img/tsqp-evolucao.jpg" alt="P1 P2 P3 P4 P5"></figure>
      <div class="grid">
        ${["p1", "p2", "p3", "p4", "p5"].map((id) => `<article class="panel"><p class="kicker">${id.toUpperCase()}</p><h3><a href="#/glossario/${id}">${termOf(id).title}</a></h3><div class="ficha fonte">${sourceHtml(sourceOf(id))}</div><a class="btn" href="#/acervo/${id}">${t().openDoc}</a></article>`).join("")}
      </div>
      <section class="section">
        <h2>${lang === "pt" ? "Comparação P1–P5" : "Comparison P1–P5"}</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>${lang === "pt" ? "Elemento" : "Element"}</th><th>P1</th><th>P2</th><th>P3</th><th>P4</th><th>P5</th></tr></thead>
            <tbody>${k().compare.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        </div>
      </section>
      <p class="limit">${lang === "pt" ? "Os PDFs originais de P1 a P5 continuam no acervo." : "The original P1 to P5 PDFs remain in the archive."}</p>
    </section>`;
}

function conceptMap(id) {
  const focus = id && termOf(id) ? id : (mapFocus && termOf(mapFocus) ? mapFocus : "i0");
  const term = termOf(focus);
  const nodes = ["i0", "consciencia", "projecao", "realidade", "materia", "mqc", "cfq", "pc", "p0", "deltachi", "epsilon"];
  return `
    <section class="page">
      <h1>${k().mapTitle}</h1>
      <p class="lead">${k().mapLead}</p>
      <p class="limit">${k().synthesis}</p>
      <div class="map">
        ${nodes.map((nid) => {
          const node = termOf(nid);
          return `<a class="map-node ${nid === focus ? "active" : ""}" href="#/mapa/${nid}">${node.title}</a>`;
        }).join("")}
      </div>
      <article class="panel">
        <h2>${term.title}</h2>
        ${statusPill(term.status)}
        ${term.source ? `<div class="ficha fonte">${sourceHtml(term.source)}</div>` : `<p>${term.loc ? term.loc.technical : term.legend}</p>`}
        ${!term.source && term.loc && term.loc.equation ? `<p class="formula">${term.loc.equation}</p>` : ""}
        ${!term.source && term.loc ? `<p>${term.loc.differs}</p><p class="muted">${term.loc.refs}</p>` : ""}
        <div class="actions">
          <a class="btn primary" href="#/glossario/${focus}">${g().openTerm}</a>
        </div>
        <div class="chips">${(term.related || []).filter((rid) => termOf(rid)).map((rid) => `<a class="chip" href="#/mapa/${rid}">${termOf(rid).title}</a>`).join("")}</div>
      </article>
    </section>`;
}

function view() {
  const { page, id } = route();
  if (page === "teorias") return theories(id);
  if (page === "evolucao") return evolution();
  if (page === "glossario") return glossary(id);
  if (page === "acervo") return archive(id);
  if (page === "resultados") return results();
  if (page === "protocolo") return protocol();
  if (page === "linha") return timeline();
  if (page === "mapa") return conceptMap(id);
  if (page === "arquitetura") return architecture();
  return home();
}

function pageTitle() {
  const { page, id } = route();
  const names = {
    inicio: lang === "pt" ? "Início" : "Home",
    teorias: lang === "pt" ? "Teorias" : "Theories",
    glossario: lang === "pt" ? "Glossário" : "Glossary",
    acervo: lang === "pt" ? "Acervo" : "Archive",
    resultados: lang === "pt" ? "Resultados" : "Results",
    protocolo: lang === "pt" ? "Protocolo" : "Protocol",
    linha: k().timelineTitle,
    mapa: k().mapTitle,
    arquitetura: k().archTitle,
    evolucao: k().evoTitle
  };
  const term = page === "glossario" && id ? termOf(id) : null;
  return `${term ? term.title : (names[page] || names.inicio)} · Atlas CDR`;
}

function bindPage() {
  if (window.stopTermSimExtra) window.stopTermSimExtra();
  const sim = stage.querySelector("#term-sim");
  if (sim && window.startTermSim) window.startTermSim(sim.dataset.sim);
  const pauseBtn = stage.querySelector("[data-sim-pause]");
  const restartBtn = stage.querySelector("[data-sim-restart]");
  let simPaused = false;
  if (pauseBtn) {
    pauseBtn.addEventListener("click", () => {
      simPaused = !simPaused;
      if (window.setTermSimPaused) window.setTermSimPaused(simPaused);
      pauseBtn.textContent = simPaused ? (lang === "pt" ? "Continuar" : "Resume") : (lang === "pt" ? "Pausar" : "Pause");
    });
  }
  if (restartBtn && sim) {
    restartBtn.addEventListener("click", () => {
      simPaused = false;
      if (pauseBtn) pauseBtn.textContent = lang === "pt" ? "Pausar" : "Pause";
      if (window.startTermSim) window.startTermSim(sim.dataset.sim);
    });
  }
  stage.querySelectorAll("[data-enlarge]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const viewer = document.createElement("div");
      viewer.className = "lightbox";
      viewer.innerHTML = `<button type="button" class="btn" data-close-lightbox>${lang === "pt" ? "Fechar" : "Close"}</button><img src="${btn.dataset.enlarge}" alt="">`;
      viewer.addEventListener("click", (event) => {
        if (event.target === viewer || event.target.closest("[data-close-lightbox]")) viewer.remove();
      });
      document.body.appendChild(viewer);
    });
  });
  if (stage.querySelector("#home-sim") && window.startHomeSim) window.startHomeSim();
  stage.querySelectorAll("[data-tour]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.tour === "start") tourIndex = 0;
      if (btn.dataset.tour === "next") tourIndex = Math.min(TOUR.length - 1, tourIndex + 1);
      if (btn.dataset.tour === "prev") tourIndex = Math.max(0, tourIndex - 1);
      if (btn.dataset.tour === "end") tourIndex = -1;
      if (tourIndex >= 0 && location.hash !== TOUR[tourIndex]) location.hash = TOUR[tourIndex];
      else render(true);
    });
  });
  const search = stage.querySelector("#gloss-q");
  if (search) {
    search.addEventListener("input", () => {
      glossaryQuery = search.value;
      const y = window.scrollY;
      render(true, true);
      window.scrollTo(0, y);
      const again = stage.querySelector("#gloss-q");
      if (again) {
        again.focus();
        again.setSelectionRange(again.value.length, again.value.length);
      }
    });
  }
  stage.querySelectorAll("[data-theory]").forEach((btn) => {
    btn.addEventListener("click", () => {
      glossaryTheory = btn.dataset.theory;
      render(true, true);
    });
  });
  stage.querySelectorAll("[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      glossaryCat = btn.dataset.cat;
      render(true, true);
    });
  });
  stage.querySelectorAll("[data-domain]").forEach((btn) => {
    btn.addEventListener("click", () => {
      podiuaDomain = btn.dataset.domain;
      render(true, true);
    });
  });
  stage.querySelectorAll("[data-path]").forEach((btn) => {
    btn.addEventListener("click", () => {
      podiuaPath = btn.dataset.path;
      render(true, true);
    });
  });
}

function render(instant, keepScroll) {
  const { page } = route();
  nav.innerHTML = navHtml(page);
  document.title = pageTitle();
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", k().what);
  const paint = () => {
    stage.innerHTML = view() + tourBar();
    startReel();
    bindPage();
    if (!keepScroll) window.scrollTo({ top: 0, behavior: instant ? "auto" : "smooth" });
  };
  const existing = stage.querySelector(".page");
  if (!instant && existing && current) {
    existing.classList.add("leave");
    setTimeout(paint, 220);
  } else {
    paint();
  }
  current = location.hash;
}

function drawSky() {
  const ctx = sky.getContext("2d");
  const stars = Array.from({ length: 90 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.4 + 0.2
  }));
  function frame(time) {
    const w = sky.width = window.innerWidth;
    const h = sky.height = window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    stars.forEach((star, i) => {
      const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(time / 1400 + i));
      ctx.beginPath();
      ctx.fillStyle = `rgba(228, 196, 138, ${twinkle * 0.7})`;
      ctx.arc(star.x * w, star.y * h, star.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(frame);
  }
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(frame);
}

document.querySelectorAll("[data-lang]").forEach((btn) => {
  btn.addEventListener("click", () => setLang(btn.dataset.lang));
});
window.addEventListener("hashchange", () => render(false));
setLang(lang);
drawSky();
