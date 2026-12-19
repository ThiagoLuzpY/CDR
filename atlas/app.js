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
  return t().nav.map(([id, label]) => {
    const cls = active === id ? "active" : "";
    return `<a class="${cls}" href="#/${id}">${label}</a>`;
  }).join("");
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
      <img src="img/hero-projecao.jpg" alt="${c.homeTitle}">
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
    return `
      <article class="page split">
        <img src="${item.image}" alt="${item.title}">
        <div>
          <p class="kicker">${item.kicker}</p>
          <h1>${item.title}</h1>
          <p class="formula">${item.formula}</p>
          ${item.body.map((p) => `<p>${p}</p>`).join("")}
          <div class="actions"><a class="btn" href="#/teorias">${c.nav[1][1]}</a></div>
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
            <p class="muted">${item.kicker}</p>
          </a>`).join("")}
      </div>
      <div class="section">
        <h2>${c.papersTitle}</h2>
        <div class="grid">
          ${c.papers.map(([title, text]) => `<article class="panel"><h3>${title}</h3><p class="muted">${text}</p></article>`).join("")}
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
        <p class="kicker">${doc[2]}</p>
        <h1>${doc[1]}</h1>
        <div class="actions">
          <a class="btn" href="#/acervo">${c.backArchive}</a>
          <a class="btn primary" href="${doc[3]}" target="_blank" rel="noopener">${c.openDoc}</a>
        </div>
        <iframe title="${doc[1]}" src="${doc[3]}"></iframe>
      </section>`;
  }
  return `
    <section class="page">
      <h1>${c.archiveTitle}</h1>
      <p class="lead">${c.archiveLead}</p>
      <div class="grid">
        ${c.docs.map((doc) => `
          <a class="card" href="#/acervo/${doc[0]}">
            <img src="${doc[4]}" alt="${doc[1]}">
            <h3>${doc[1]}</h3>
            <p class="muted">${doc[2]}</p>
          </a>`).join("")}
      </div>
    </section>`;
}

function results() {
  const c = t();
  return `
    <section class="page split">
      <img src="img/dominios.jpg" alt="${c.resultsTitle}">
      <div>
        <h1>${c.resultsTitle}</h1>
        <p class="lead">${c.resultsLead}</p>
      </div>
    </section>
    <section class="panel section">
      <table>
        <thead><tr>${c.resultsHead.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
        <tbody>
          ${c.results.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </section>`;
}

function protocol() {
  const c = t();
  return `
    <section class="page split">
      <img src="img/eeg-qrng-sync.jpg" alt="${c.protocolTitle}">
      <div>
        <h1>${c.protocolTitle}</h1>
        <p class="lead">${c.protocolLead}</p>
        <ul>${c.protocolPoints.map((item) => `<li>${item}</li>`).join("")}</ul>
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
    r: Math.random() * 1.4 + 0.2,
    a: Math.random()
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
