const stage = document.getElementById("stage");
const nav = document.getElementById("nav");
const sky = document.getElementById("sky");
let lang = localStorage.getItem("cdr-lang") || "pt";
let current = "";

function t() { return window.ATLAS[lang]; }

function route() {
  const raw = (location.hash || "#/inicio").replace(/^#\/?/, "");
  const [page, id] = raw.split("/");
  return { page: page || "inicio", id: id || "" };
}

function setLang(next) {
  lang = next;
  localStorage.setItem("cdr-lang", lang);
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t()[node.dataset.i18n];
  });
  render(true);
}

function navHtml(active) {
  return t().nav.map(([id, label]) => `<a class="${active === id ? "active" : ""}" href="#/${id}">${label}</a>`).join("");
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

function g() { return window.GLOSSARY[lang]; }

function videoBlock(pub) {
  const c = t();
  return `
    <section class="section film">
      <h2>${c.videoTitle}</h2>
      <p class="muted">${pub.videoLead}</p>
      <video controls playsinline preload="metadata" poster="${pub.image}">
        <source src="${pub.video}" type="video/mp4">
      </video>
      <p class="legend">${g().legendLabel}: ${pub.videoLead}</p>
    </section>`;
}

function termLinks(ids) {
  if (!ids || !ids.length) return "";
  const gloss = g();
  return `
    <section class="section">
      <h2>${gloss.termsTitle}</h2>
      <div class="grid">
        ${ids.map((id) => {
          const term = gloss.terms[id];
          return `<a class="card" href="#/glossario/${id}"><img src="${term.image}" alt="${term.title}"><h3>${term.title}</h3><p class="muted">${term.legend}</p></a>`;
        }).join("")}
      </div>
    </section>`;
}

function glossary(id) {
  const gloss = g();
  if (id && gloss.terms[id]) {
    const term = gloss.terms[id];
    return `
      <article class="page essay">
        <p class="kicker">${gloss.title}</p>
        <h1>${term.title}</h1>
        <figure><img src="${term.image}" alt="${term.title}"></figure>
        <p class="legend">${gloss.legendLabel}: ${term.legend}</p>
        <section class="section">
          <h2>${gloss.simLabel}</h2>
          <canvas id="term-sim" class="term-sim" data-sim="${term.sim}"></canvas>
        </section>
        <section class="section film">
          <h2>${t().videoTitle}</h2>
          <video controls playsinline preload="metadata" poster="${term.image}">
            <source src="${term.video}" type="video/mp4">
          </video>
          <p class="legend">${gloss.legendLabel}: ${term.legend}</p>
        </section>
        <div class="prose">${term.body.map((paragraph) => `<p>${paragraph}</p>`).join("")}</div>
        <div class="actions"><a class="btn" href="#/glossario">${gloss.backGlossary}</a></div>
      </article>`;
  }
  return `
    <section class="page">
      <h1>${gloss.title}</h1>
      <p class="lead">${gloss.lead}</p>
      ${gloss.groups.map(([group, title]) => `
        <section class="section">
          <h2>${title}</h2>
          <div class="grid">
            ${Object.entries(gloss.terms).filter(([, term]) => term.group === group).map(([key, term]) => `
              <a class="card" href="#/glossario/${key}">
                <img src="${term.image}" alt="${term.title}">
                <h3>${term.title}</h3>
                <p class="muted">${term.legend}</p>
              </a>`).join("")}
          </div>
        </section>`).join("")}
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

function home() {
  const c = t();
  return `
    <section class="page hero">
      <div>
        <p class="kicker">${c.homeKicker}</p>
        <h1>${c.homeTitle}</h1>
        <p class="lead">${c.homeLead}</p>
        <div class="actions">
          <a class="btn primary" href="#/teorias">${c.homePrimary}</a>
          <a class="btn" href="#/acervo">${c.homeSecondary}</a>
          <button class="btn" type="button" data-tour="start">${c.tourStart}</button>
        </div>
      </div>
      <figure class="home-stage">
        <canvas id="home-sim" class="home-sim" aria-label="${c.homeSimLabel}"></canvas>
        <figcaption>${c.homeSimLabel}</figcaption>
      </figure>
    </section>
    <section class="section film">
      <h2>${c.homeVideoTitle}</h2>
      <p class="muted">${c.homeVideoLead}</p>
      <video controls playsinline preload="metadata" poster="img/hero-projecao.jpg">
        <source src="/__cursor/assets/video/programa.mp4" type="video/mp4">
      </video>
      <p class="legend">${g().legendLabel}: ${c.homeVideoLead}</p>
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

function theoryHub(id) {
  const c = t();
  const item = c.theories[id];
  const main = c.publications[item.main];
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
      ${videoBlock(main)}
      <div class="prose">
        ${item.body.map((paragraph) => `<p>${paragraph}</p>`).join("")}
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
        <a class="btn primary" href="${main.pdf}" target="_blank" rel="noopener">${c.openArchive}</a>
      </div>
    </article>`;
}

function theories(id) {
  const c = t();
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
    </section>`;
}

function publication(id) {
  const c = t();
  const pub = c.publications[id];
  if (!pub) return archive("");
  return `
    <article class="page essay viewer">
      <p class="kicker">${pub.kicker}</p>
      <h1>${pub.title}</h1>
      <p class="lead">${pub.lead}</p>
      <div class="split">
        <figure>
          <img src="${pub.image}" alt="${pub.title}">
        </figure>
        <figure>
          <img src="${pub.detail}" alt="${pub.title}">
        </figure>
      </div>
      ${videoBlock(pub)}
      ${highlightBlock(pub)}
      ${formulaBlock(pub)}
      ${termLinks(window.PAGE_TERMS[id] || window.PAGE_TERMS[pub.theory])}
      <div class="prose">
        ${pub.body.map((paragraph) => `<p>${paragraph}</p>`).join("")}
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
    </section>`;
}

function results() {
  const c = t();
  return `
    <section class="page split">
      <figure>
        <img src="img/dominios.jpg" alt="${c.resultsTitle}">
        <figcaption>${c.resultsTitle}</figcaption>
      </figure>
      <div>
        <h1>${c.resultsTitle}</h1>
        <p class="lead">${c.resultsLead}</p>
      </div>
    </section>
    <section class="section">
      ${rising(c.results.map((row) => [row[0], row[1], row[2]]))}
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
        ${rising(c.protocolPoints.map((item, index) => [String(index + 1).padStart(2, "0"), item, ""]))}
        <p class="formula">${c.protocolCmd}</p>
      </div>
    </section>`;
}

function view() {
  const { page, id } = route();
  if (page === "teorias") return theories(id);
  if (page === "glossario") return glossary(id);
  if (page === "acervo") return archive(id);
  if (page === "resultados") return results();
  if (page === "protocolo") return protocol();
  return home();
}

function render(instant) {
  const { page } = route();
  nav.innerHTML = navHtml(page);
  const paint = () => {
    stage.innerHTML = view() + tourBar();
    startReel();
    const sim = stage.querySelector("#term-sim");
    if (sim && window.startTermSim) window.startTermSim(sim.dataset.sim);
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
    window.scrollTo({ top: 0, behavior: instant ? "auto" : "smooth" });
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
