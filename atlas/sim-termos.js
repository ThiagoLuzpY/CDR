(function () {
  const kinds = new Set([
    "podiua", "condicao", "dependencia", "acesso", "premanifesta", "fenomenal",
    "formal", "fisica", "compartilhada", "estabilizacao", "coletiva", "multiagente", "feedback"
  ]);

  function pt() {
    return (localStorage.getItem("cdr-lang") || "pt") === "pt";
  }

  function fit(canvas, ctx) {
    canvas.width = canvas.clientWidth * devicePixelRatio;
    canvas.height = canvas.clientHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }

  function label(ctx, text) {
    ctx.fillStyle = "rgba(236,214,164,0.95)";
    ctx.font = "20px 'Noto Sans', sans-serif";
    ctx.fillText(text, 18, 30);
  }

  function node(ctx, x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function slab(ctx, cx, y, width, name, lit) {
    ctx.fillStyle = lit ? "rgba(228,196,138,0.16)" : "rgba(127,208,214,0.08)";
    ctx.strokeStyle = lit ? "#e4c48a" : "#7fd0d6";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.rect(cx - width / 2, y - 28, width, 56);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f0d08a";
    ctx.font = "28px 'Noto Sans', sans-serif";
    ctx.fillText(name, cx - width / 2 + 18, y + 10);
  }

  function arrowUp(ctx, x, y1, y2) {
    ctx.strokeStyle = "#e4c48a";
    ctx.fillStyle = "#e4c48a";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, y1);
    ctx.lineTo(x, y2 + 12);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y2);
    ctx.lineTo(x - 8, y2 + 14);
    ctx.lineTo(x + 8, y2 + 14);
    ctx.closePath();
    ctx.fill();
  }

  function draw(ctx, kind, w, h, t) {
    ctx.fillStyle = "#071018";
    ctx.fillRect(0, 0, w, h);
    const u = (t % 8) / 8;
    const lang = pt();
    const cx = w / 2;
    const cy = h / 2 + 10;

    if (kind === "podiua") {
      const names = ["I₀", "C", "P", "R", "M"];
      const shown = Math.min(5, Math.floor(u * 5) + 1);
      names.forEach((name, i) => {
        if (i >= shown) return;
        const y = h - 78 - i * ((h - 150) / 4);
        slab(ctx, cx, y, Math.min(420, w - 80), name, i === 0);
        if (i > 0) {
          ctx.strokeStyle = "#e4c48a";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx + 150, y + 22);
          ctx.lineTo(cx + 150, y + ((h - 150) / 4) - 22);
          ctx.stroke();
        }
      });
      label(ctx, lang ? "Níveis de fundamentação. Não é uma linha do tempo." : "Levels of grounding. This is not a timeline.");
    } else if (kind === "condicao") {
      const baseOn = u < 0.7;
      ctx.fillStyle = baseOn ? "#c6a15a" : "#243140";
      ctx.fillRect(cx - 220, h - 110, 440, 42);
      if (baseOn) {
        slab(ctx, cx, h - 200, 320, lang ? "nível superior" : "upper level", false);
        slab(ctx, cx, h - 280, 220, lang ? "nível superior" : "upper level", false);
      }
      label(ctx, baseOn
        ? (lang ? "A base sustenta os níveis superiores." : "The base supports the upper levels.")
        : (lang ? "Sem o fundamento, os níveis dependentes perdem sustentação." : "Without the ground, dependent levels lose support."));
    } else if (kind === "dependencia") {
      const names = ["I₀", "C", "P", "R", "M"];
      const lit = Math.min(4, Math.floor(u * 5));
      names.forEach((name, i) => {
        const y = h - 70 - i * ((h - 140) / 4);
        const width = Math.min(w - 180, 460 + (4 - i) * 28);
        slab(ctx, cx - 40, y, width, name, i <= lit);
        if (i < 4 && i < lit) {
          const nextY = h - 70 - (i + 1) * ((h - 140) / 4);
          const ax = cx - 40 + width / 2 + 28;
          arrowUp(ctx, ax, y - 22, nextY + 22);
          ctx.fillStyle = "#e4c48a";
          ctx.font = "24px 'Noto Sans', sans-serif";
          ctx.fillText("⇒ₒ", ax + 16, (y + nextY) / 2 + 6);
        }
      });
      label(ctx, lang ? "I₀ na base. Dependência ontológica, não cronologia." : "I₀ at the base. Ontological dependence, not chronology.");
    } else if (kind === "acesso") {
      node(ctx, w * 0.22, cy, 54, "#e4c48a");
      node(ctx, w * 0.78, cy, 54, "#7fd0d6");
      const links = 1 + Math.floor(((Math.sin(t * 0.8) + 1) / 2) * 3);
      for (let i = 0; i < links; i++) {
        ctx.strokeStyle = "rgba(228,196,138,0.9)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.22 + 54, cy - 24 + i * 18);
        ctx.lineTo(w * 0.78 - 54, cy - 16 + i * 16);
        ctx.stroke();
      }
      ctx.font = "22px 'Noto Sans', sans-serif";
      ctx.fillStyle = "#071018";
      ctx.fillText("I₀", w * 0.22 - 12, cy + 8);
      ctx.fillText("C", w * 0.78 - 8, cy + 8);
      label(ctx, lang ? "Acesso parcial. A consciência não cria I₀." : "Partial access. Consciousness does not create I₀.");
    } else if (kind === "premanifesta") {
      const lock = Math.min(1, u * 1.25);
      for (let i = 0; i < 20; i++) {
        const looseX = 50 + ((i * 73) % (w - 100));
        const looseY = 80 + ((i * 47) % (h - 160));
        const gx = cx - 120 + (i % 5) * 60;
        const gy = cy - 70 + Math.floor(i / 5) * 48;
        node(ctx, looseX + (gx - looseX) * lock, looseY + (gy - looseY) * lock, 7, lock > 0.75 ? "#e4c48a" : "#7fd0d6");
      }
      label(ctx, lang ? "Configuração abstrata. Ainda não é matéria." : "Abstract configuration. It is not yet matter.");
    } else if (kind === "fenomenal") {
      const close = (Math.sin(t * 0.45) + 1) / 2;
      const scale = 0.72 + close * 0.45;
      ctx.fillStyle = "#3a2a1c";
      ctx.fillRect(40, h * 0.62, w - 80, 18);
      ctx.fillStyle = "#c4a46a";
      ctx.beginPath();
      ctx.ellipse(w * 0.38, h * 0.58, 54 * scale, 28 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#8d9398";
      ctx.beginPath();
      ctx.ellipse(w * 0.58, h * 0.6, 36 * scale, 26 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#d7eef2";
      ctx.strokeRect(w * 0.46, h * 0.28, 28 * scale, 70 * scale);
      label(ctx, close > 0.55
        ? (lang ? "Perspectiva subjetiva da mesma cena." : "Subjective viewpoint of the same scene.")
        : (lang ? "Vista compartilhada. A percepção não cria a cena." : "Shared view. Perception does not create the scene."));
    } else if (kind === "formal") {
      ctx.strokeStyle = "rgba(127,208,214,0.7)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(40, cy);
      ctx.lineTo(w - 40, cy);
      ctx.moveTo(cx, 50);
      ctx.lineTo(cx, h - 40);
      ctx.stroke();
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.35);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx.strokeStyle = i % 2 ? "#e4c48a" : "#7fd0d6";
        ctx.lineWidth = 3;
        ctx.strokeRect(Math.cos(a) * 110 - 28, Math.sin(a) * 110 - 28, 56, 56);
      }
      ctx.restore();
      label(ctx, lang ? "A estrutura se reorganiza por simetria formal." : "The structure reorganizes by formal symmetry.");
    } else if (kind === "fisica") {
      const travel = (Math.sin(t * 0.9) + 1) / 2;
      const x1 = 90 + travel * (cx - 160);
      const x2 = w - 120 - travel * (cx - 180);
      node(ctx, x1, cy - 10, 28, "#d5e2ee");
      node(ctx, x2, cy + 24, 22, "#e4c48a");
      ctx.fillStyle = "#8d8174";
      ctx.fillRect(cx - 46, cy + 48, 92, 64);
      ctx.strokeStyle = "rgba(213,226,238,0.7)";
      ctx.beginPath();
      ctx.moveTo(x1 + 28, cy - 10);
      ctx.lineTo(cx - 46, cy + 70);
      ctx.stroke();
      label(ctx, lang ? "Exemplo do domínio físico. Não é uma lei nova da PODIUA." : "Example of the physical domain. It is not a new law of PODIUA.");
    } else if (kind === "compartilhada") {
      ctx.fillStyle = "#8d8174";
      ctx.beginPath();
      ctx.moveTo(cx - 36, cy + 50);
      ctx.lineTo(cx, cy - 40);
      ctx.lineTo(cx + 36, cy + 50);
      ctx.fill();
      node(ctx, cx, cy + 28, 16, "#e4c48a");
      [[0.16, 0], [0.5, -16], [0.84, 10]].forEach((view, i) => {
        const on = Math.floor(u * 3) === i || u > 0.82;
        ctx.strokeStyle = on ? "#e4c48a" : "rgba(127,208,214,0.45)";
        ctx.lineWidth = 3;
        ctx.strokeRect(w * view[0] - 48, 78 + view[1], 96, 70);
      });
      label(ctx, lang ? "Perspectivas diferentes. Os mesmos elementos permanecem." : "Different perspectives. The same elements remain.");
    } else if (kind === "estabilizacao") {
      const settle = Math.min(1, u * 1.15);
      const amp = (1 - settle) * Math.min(28, h * 0.08);
      const nodes = [];
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 5; col++) {
          const baseX = cx - 120 + col * 60;
          const baseY = cy - 78 + row * 52;
          const jitterX = Math.sin(t * 3 + row * 1.7 + col) * amp;
          const jitterY = Math.cos(t * 2.4 + col * 1.3 + row) * amp;
          nodes.push([baseX + jitterX, baseY + jitterY]);
        }
      }
      ctx.strokeStyle = settle > 0.85 ? "#e4c48a" : "#7fd0d6";
      ctx.lineWidth = 2;
      nodes.forEach((point, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        if (col < 4) {
          ctx.beginPath();
          ctx.moveTo(point[0], point[1]);
          ctx.lineTo(nodes[i + 1][0], nodes[i + 1][1]);
          ctx.stroke();
        }
        if (row < 3) {
          ctx.beginPath();
          ctx.moveTo(point[0], point[1]);
          ctx.lineTo(nodes[i + 5][0], nodes[i + 5][1]);
          ctx.stroke();
        }
      });
      nodes.forEach((point) => node(ctx, point[0], point[1], 5, settle > 0.85 ? "#e4c48a" : "#7fd0d6"));
      label(ctx, lang ? "A mesma estrutura oscila menos até ficar estável. Metáfora conceitual." : "The same structure oscillates less until it stays stable. Conceptual metaphor.");
    } else if (kind === "coletiva") {
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.4;
        const spread = Math.min(w, h) * (0.28 - u * 0.06);
        const x = cx + Math.cos(a) * spread;
        const y = cy + Math.sin(a) * spread * 0.72;
        node(ctx, x, y, 16, i % 2 ? "#e4c48a" : "#7fd0d6");
        if (u > 0.3) {
          ctx.strokeStyle = "rgba(228,196,138,0.75)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(x, y);
          ctx.stroke();
        }
      }
      node(ctx, cx, cy, 10, "#f0d08a");
      label(ctx, lang ? "Compatibilidade coletiva, com diferenças preservadas." : "Collective compatibility, with differences preserved.");
    } else if (kind === "multiagente") {
      for (let i = 0; i < 4; i++) {
        const x = 80 + i * ((w - 160) / 3);
        node(ctx, x, 100, 16, i % 2 ? "#e4c48a" : "#7fd0d6");
        const sides = 3 + i;
        ctx.strokeStyle = "#7fd0d6";
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let s = 0; s <= sides; s++) {
          const a = (s / sides) * Math.PI * 2 + t * 0.4;
          const px = x + Math.cos(a) * 36;
          const py = cy + 16 + Math.sin(a) * 36;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      if (u > 0.55) {
        ctx.strokeStyle = "#e4c48a";
        ctx.lineWidth = 3;
        ctx.strokeRect(cx - 70, h - 100, 140, 42);
      }
      label(ctx, lang ? "Configurações próprias. Algumas se tornam compatíveis." : "Own configurations. Some become compatible.");
    } else if (kind === "feedback") {
      for (let i = 0; i < 5; i++) {
        const y = h - 64 - i * ((h - 150) / 4);
        slab(ctx, cx - 50, y, Math.min(w - 220, 520 - i * 42), ["I₀", "C", "P", "R", "M"][i], true);
      }
      if (u > 0.2) {
        arrowUp(ctx, cx + 230, h - 48, 86);
      }
      if (u > 0.45) {
        ctx.strokeStyle = "#7fd0d6";
        ctx.fillStyle = "#7fd0d6";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx + 280, 110);
        ctx.quadraticCurveTo(Math.min(w - 36, cx + 380), cy, cx + 280, cy + 70);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx + 280, cy + 70);
        ctx.lineTo(cx + 294, cy + 54);
        ctx.lineTo(cx + 266, cy + 54);
        ctx.closePath();
        ctx.fill();
      }
      label(ctx, lang ? "O retorno ajusta. A base continua sendo o fundamento." : "The return adjusts. The base remains the ground.");
    }
  }

  const previous = window.startTermSim;
  window.startTermSim = function startNewOrOld(kind) {
    const extra = window.TERM_SCENES && window.TERM_SCENES[kind];
    if (!kinds.has(kind) && !extra) {
      if (previous) previous(kind);
      return;
    }
    if (window.stopTermSimExtra) window.stopTermSimExtra();
    if (kind === "projecao" && window.startProjecaoSim) {
      window.startProjecaoSim();
      return;
    }
    const canvas = document.getElementById("term-sim");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alive = true;
    let paused = false;
    let lastTime = 0;
    let simTime = 0;
    window.stopTermSimExtra = () => { alive = false; };
    window.setTermSimPaused = (value) => { paused = value; };
    fit(canvas, ctx);
    function frame(time) {
      if (!alive) return;
      if (!paused) {
        if (lastTime) simTime += time - lastTime;
      }
      lastTime = time;
      if (extra) extra(ctx, canvas.clientWidth, canvas.clientHeight, simTime / 1000);
      else draw(ctx, kind, canvas.clientWidth, canvas.clientHeight, simTime / 1000);
      if (!reduce) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  };
})();
