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
    const [mark, title, text] = item.length === 3 ? item : [String(index + 1).padStart(2, "0"), item[0], item[1] || ""];
    return `<li style="--i:${index}"><span>${mark}</span><strong>${title}</strong>${text ? `<p>${text}</p>` : ""}</li>`;
  }).join("")}</ol>`;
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
        </div>
      </div>
      <figure>
        <img src="img/hero-projecao.jpg" alt="${c.homeTitle}">
      </figure>
    </section>
    ${reelHtml()}
    <section class="section">
      <h2>${c.sequenceTitle}</h2>
      ${rising(c.sequence)}
    </section>
    <section class="section">
      <h2>${c.layersTitle}</h2>
      <div class="grid">
        ${c.layers.map(([title, text]) => `<article class="panel"><h3>${title}</h3><p class="muted">${text}</p></article>`).join("")}
      </div>
    </section>`;
}

function theories(id) {
  const c = t();
  if (id && c.theories[id]) {
    const item = c.theories[id];
    const doc = c.docs.find((entry) => entry[0] === item.doc);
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
        <div class="prose">
          ${item.body.map((paragraph) => `<p>${paragraph}</p>`).join("")}
          <p class="limit">${item.limit}</p>
          <div class="actions">
            <a class="btn" href="#/teorias">${c.nav[1][1]}</a>
            <a class="btn primary" href="${doc[4]}" target="_blank" rel="noopener">${c.openArchive}</a>
          </div>
        </div>
      </article>`;
  }
  return `
    <section class="page">
      <p class="kicker">TSQP · CDR · PODIUA</p>
      <h1>${c.theoriesTitle}</h1>
      <p class="lead">${c.theoriesLead}</p>
      <div class="grid">
        ${Object.entries(c.theories).map(([key, item]) => `
          <a class="card" href="#/teorias/${key}">
            <img src="${item.image}" alt="${item.title}">
            <h3>${item.title}</h3>
            <p class="muted">${item.body[0]}</p>
          </a>`).join("")}
      </div>
      <div class="section">
        <h2>${c.papersTitle}</h2>
        <div class="stack">
          ${c.papers.map(([id, title, text], index) => `
            <a class="paper" href="#/acervo/${id}" style="--i:${index}">
              <strong>${title}</strong>
              <p>${text}</p>
            </a>`).join("")}
        </div>
      </div>
    </section>`;
}

function archive(id) {
  const c = t();
  const doc = c.docs.find((item) => item[0] === id);
  if (doc) {
    return `
      <section class="page viewer">
        <p class="kicker">${doc[3]}</p>
        <h1>${doc[2]}</h1>
        <p class="lead">${doc[6]}</p>
        <div class="actions">
          <a class="btn" href="#/acervo">${c.backArchive}</a>
          <a class="btn primary" href="${doc[4]}" target="_blank" rel="noopener">${c.openPdf}</a>
        </div>
        <iframe title="${doc[2]}" src="${doc[4]}"></iframe>
      </section>`;
  }
  return `
    <section class="page">
      <h1>${c.archiveTitle}</h1>
      <p class="lead">${c.archiveLead}</p>
      ${c.groups.map(([group, title, text]) => `
        <section class="section">
          <h2>${title}</h2>
          <p class="muted">${text}</p>
          <div class="grid">
            ${c.docs.filter((doc) => doc[1] === group).map((doc) => `
              <article class="card static">
                <img src="${doc[5]}" alt="${doc[2]}">
                <h3>${doc[2]}</h3>
                <p class="muted">${doc[6]}</p>
                <div class="actions">
                  <a class="btn" href="#/acervo/${doc[0]}">${c.openDoc}</a>
                  <a class="btn primary" href="${doc[4]}" target="_blank" rel="noopener">${c.openPdf}</a>
                </div>
              </article>`).join("")}
          </div>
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
  if (page === "acervo") return archive(id);
  if (page === "resultados") return results();
  if (page === "protocolo") return protocol();
  return home();
}

function render(instant) {
  const { page } = route();
  nav.innerHTML = navHtml(page);
  const paint = () => {
    stage.innerHTML = view();
    startReel();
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
