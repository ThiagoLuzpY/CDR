(function () {
  const GOLD = "#e4c48a";
  const TEAL = "#7fd0d6";
  const INK = "#071018";

  function pt() {
    return (localStorage.getItem("cdr-lang") || "pt") === "pt";
  }

  function clear(ctx, w, h) {
    ctx.fillStyle = INK;
    ctx.fillRect(0, 0, w, h);
  }

  function caption(ctx, text) {
    ctx.fillStyle = "rgba(236,214,164,0.95)";
    ctx.font = "20px 'Noto Sans', sans-serif";
    ctx.fillText(text, 18, 32);
  }

  function gauss(u, mu, sigma) {
    const z = (u - mu) / sigma;
    return Math.exp(-0.5 * z * z);
  }

  function plot(ctx, w, h, fn, color, top, bottom) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const u = i / 160;
      const x = 48 + u * (w - 96);
      const y = bottom - fn(u) * (bottom - top);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  function bars(ctx, values, x, base, color) {
    values.forEach((value, i) => {
      const height = value * 180;
      ctx.fillStyle = color;
      ctx.fillRect(x + i * 36, base - height, 22, height);
    });
  }

  const scenes = {};

  scenes.tsqp = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const u = (t % 10) / 10;
    const labels = pt()
      ? ["estado informacional", "CFQ proposta", "projeção", "estado projetado"]
      : ["informational state", "proposed CFQ", "projection", "projected state"];
    labels.forEach((label, i) => {
      if (u < i * 0.2) return;
      const x = 36 + i * ((w - 72) / 4);
      ctx.strokeStyle = i % 2 ? TEAL : GOLD;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + 48, h * 0.42, 28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = GOLD;
      ctx.font = "14px 'Noto Sans', sans-serif";
      ctx.fillText(label, x, h * 0.68);
      if (i && u > i * 0.2) {
        ctx.beginPath();
        ctx.moveTo(x - 18, h * 0.42);
        ctx.lineTo(x - 4, h * 0.42);
        ctx.stroke();
      }
    });
    caption(ctx, pt() ? "Modelo conceitual da TSQP. Não é entidade observada." : "Conceptual TSQP model. Not an observed entity.");
  };

  scenes.ontoquantica = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const u = (t % 8) / 8;
    ctx.strokeStyle = GOLD;
    for (let i = 0; i < 7; i++) {
      const ang = (i / 7) * Math.PI * 2 + t * 0.2;
      const x = w * 0.24 + Math.cos(ang) * 54;
      const y = h * 0.46 + Math.sin(ang) * 40;
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(w * 0.24, h * 0.46);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    ctx.fillStyle = GOLD;
    ctx.font = "16px 'Noto Sans', sans-serif";
    ctx.fillText(pt() ? "estado n" : "state n", w * 0.18, h * 0.72);
    if (u > 0.35) {
      ctx.strokeStyle = TEAL;
      ctx.beginPath();
      ctx.moveTo(w * 0.4, h * 0.46);
      ctx.lineTo(w * 0.58, h * 0.46);
      ctx.stroke();
    }
    if (u > 0.55) {
      ctx.strokeStyle = TEAL;
      ctx.beginPath();
      ctx.moveTo(w * 0.76, h * 0.28);
      ctx.lineTo(w * 0.9, h * 0.5);
      ctx.lineTo(w * 0.76, h * 0.64);
      ctx.lineTo(w * 0.62, h * 0.5);
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = TEAL;
      ctx.fillText(pt() ? "projeção 3D" : "3D projection", w * 0.66, h * 0.72);
    }
    caption(ctx, pt() ? "O estado original e a projeção permanecem distintos." : "The original state and the projection remain distinct.");
  };

  scenes.pcd = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const gap = 180 - ((Math.sin(t * 0.7) + 1) / 2) * 90;
    ctx.strokeStyle = GOLD;
    ctx.strokeRect(w / 2 - gap - 120, h / 2 - 70, 140, 140);
    ctx.strokeStyle = TEAL;
    ctx.beginPath();
    ctx.arc(w / 2 + gap, h / 2, 70, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = GOLD;
    ctx.font = "28px 'Noto Sans', sans-serif";
    ctx.fillText("κₙ₃", w / 2 - 24, h / 2 + 8);
    caption(ctx, pt() ? "Região de compatibilidade, não uma partícula." : "A region of compatibility, not a particle.");
  };

  function bulkBoundary(ctx, w, h, t, text, mode) {
    clear(ctx, w, h);
    const u = (t % 8) / 8;
    ctx.lineWidth = 2;
    ctx.font = "16px 'Noto Sans', sans-serif";
    if (mode === "bulk") {
      for (let k = 0; k < 5; k++) {
        ctx.strokeStyle = TEAL;
        ctx.beginPath();
        ctx.ellipse(w * 0.42, h * 0.48, 150 - k * 22, 96 - k * 12, 0.2, 0, Math.PI * 2);
        ctx.stroke();
      }
      const x = w * 0.22 + u * w * 0.42;
      ctx.fillStyle = GOLD;
      ctx.beginPath();
      ctx.arc(x, h * 0.48, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = TEAL;
      ctx.fillText("bulk", w * 0.38, h * 0.78);
      if (u > 0.55) {
        ctx.strokeStyle = GOLD;
        ctx.beginPath();
        ctx.moveTo(w * 0.78, h * 0.22);
        ctx.lineTo(w * 0.78, h * 0.74);
        ctx.stroke();
        ctx.fillStyle = GOLD;
        ctx.fillText("boundary", w * 0.72, h * 0.8);
      }
    } else if (mode === "boundary") {
      ctx.strokeStyle = GOLD;
      ctx.strokeRect(w * 0.18, h * 0.22, w * 0.64, h * 0.5);
      for (let i = 0; i < 8; i++) {
        const on = ((Math.floor(t * 2) + i) % 4) < 2;
        ctx.fillStyle = on ? GOLD : TEAL;
        ctx.beginPath();
        ctx.arc(w * 0.26 + i * (w * 0.07), h * 0.46 + Math.sin(t + i) * 18, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = GOLD;
      ctx.fillText("boundary", w * 0.42, h * 0.8);
    } else if (mode === "adscft") {
      ctx.strokeStyle = TEAL;
      ctx.beginPath();
      ctx.ellipse(w * 0.28, h * 0.46, 100, 72, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = TEAL;
      ctx.fillText("AdS", w * 0.24, h * 0.74);
      ctx.strokeStyle = GOLD;
      ctx.strokeRect(w * 0.62, h * 0.24, 160, 200);
      ctx.fillStyle = GOLD;
      ctx.fillText("CFT", w * 0.68, h * 0.74);
      ctx.strokeStyle = "rgba(228,196,138,0.7)";
      ctx.beginPath();
      ctx.moveTo(w * 0.4, h * 0.46);
      ctx.lineTo(w * 0.62, h * 0.46);
      ctx.stroke();
      ctx.fillStyle = INK;
      ctx.fillText("Z_grav = Z_CFT", w * 0.4, h * 0.4);
    } else if (mode === "hcp") {
      ctx.strokeStyle = TEAL;
      ctx.strokeRect(w * 0.08, h * 0.28, 150, 150);
      ctx.fillStyle = TEAL;
      ctx.fillText("bulk", w * 0.12, h * 0.7);
      ctx.fillStyle = GOLD;
      ctx.font = "22px 'Noto Sans', sans-serif";
      ctx.fillText("HCP", w * 0.44, h * 0.48);
      ctx.strokeStyle = GOLD;
      ctx.beginPath();
      ctx.moveTo(w * 0.32, h * 0.46);
      ctx.lineTo(w * 0.42, h * 0.46);
      ctx.moveTo(w * 0.54, h * 0.46);
      ctx.lineTo(w * 0.66, h * 0.46);
      ctx.stroke();
      ctx.strokeRect(w * 0.68, h * 0.28, 150, 150);
      ctx.font = "16px 'Noto Sans', sans-serif";
      ctx.fillText("boundary", w * 0.7, h * 0.7);
    } else {
      ctx.strokeStyle = TEAL;
      ctx.beginPath();
      ctx.ellipse(w * 0.3, h * 0.46, 110, 80, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = GOLD;
      ctx.beginPath();
      ctx.ellipse(w * 0.72, h * 0.46, 70, 90, 0, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        const y = h * 0.32 + i * 28;
        ctx.strokeStyle = "rgba(127,208,214,0.55)";
        ctx.beginPath();
        ctx.moveTo(w * 0.42, y);
        ctx.lineTo(w * 0.64, y + Math.sin(t + i) * 8);
        ctx.stroke();
      }
      ctx.fillStyle = TEAL;
      ctx.fillText("volume", w * 0.24, h * 0.76);
      ctx.fillStyle = GOLD;
      ctx.fillText("fronteira", w * 0.66, h * 0.76);
    }
    caption(ctx, text);
  }

  scenes.erhq = (ctx, w, h, t) => bulkBoundary(ctx, w, h, t, pt() ? "Correspondência proposta. Não é mecanismo comprovado." : "Proposed correspondence. Not a proven mechanism.", "erhq");
  scenes.hcp = (ctx, w, h, t) => bulkBoundary(ctx, w, h, t, pt() ? "HCP é extensão proposta pela TSQP, não AdS/CFT original." : "HCP is a TSQP extension, not original AdS/CFT.", "hcp");
  scenes.bulk = (ctx, w, h, t) => bulkBoundary(ctx, w, h, t, pt() ? "Domínio volumétrico didático. A vista segue até a fronteira." : "Didactic volumetric domain. The view travels toward the boundary.", "bulk");
  scenes.boundary = (ctx, w, h, t) => bulkBoundary(ctx, w, h, t, pt() ? "A fronteira delimita o bulk e traz graus de liberdade." : "The boundary delimits the bulk and carries degrees of freedom.", "boundary");
  scenes.adscft = (ctx, w, h, t) => bulkBoundary(ctx, w, h, t, pt() ? "Formalismo estabelecido. Separado da HCP." : "Established formalism. Separate from HCP.", "adscft");

  scenes.colinearidade = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const align = (Math.sin(t * 0.5) + 1) / 2;
    for (let i = 0; i < 4; i++) {
      const y = 110 + i * 60;
      const tilt = (1 - align) * (i - 1.5) * 18;
      ctx.strokeStyle = i % 2 ? GOLD : TEAL;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(120, y + tilt);
      ctx.lineTo(w - 120, y - tilt);
      ctx.stroke();
    }
    caption(ctx, pt() ? "Alinhamento não torna as estruturas idênticas." : "Alignment does not make the structures identical.");
  };

  scenes.codificacao = function (ctx, w, h, t) {
    clear(ctx, w, h);
    for (let i = 0; i < 24; i++) {
      const x = 80 + (i % 8) * ((w - 160) / 7);
      const y = 120 + Math.floor(i / 8) * 80;
      const on = ((i + Math.floor(t)) % 5) === 0;
      ctx.fillStyle = on ? GOLD : TEAL;
      ctx.fillRect(x, y, 28, 28);
    }
    caption(ctx, pt() ? "Organização codificada. A MQC não é um computador." : "Coded organization. The MQC is not a computer.");
  };

  scenes.eqp = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const a = 0.35 + 0.4 * ((Math.sin(t * 0.7) + 1) / 2);
    const g = 0.30 + 0.5 * ((Math.sin(t * 0.5 + 1) + 1) / 2);
    const k = 0.40 + 0.4 * ((Math.sin(t * 0.4 + 2) + 1) / 2);
    const phi = a * g * k;
    const rows = [["α", a], ["γ(Ψc)", g], ["κₙ₃", k], ["φ", phi]];
    rows.forEach((row, i) => {
      const y = 90 + i * 70;
      ctx.fillStyle = GOLD;
      ctx.font = "24px 'Noto Sans', sans-serif";
      ctx.fillText(row[0], 40, y + 18);
      ctx.fillStyle = "rgba(127,208,214,0.25)";
      ctx.fillRect(180, y, w - 260, 28);
      ctx.fillStyle = TEAL;
      ctx.fillRect(180, y, (w - 260) * row[1], 28);
      ctx.fillStyle = GOLD;
      ctx.fillText(row[1].toFixed(2), w - 70, y + 20);
    });
    caption(ctx, pt() ? "Valores ilustrativos da EQP. Não são medidas experimentais." : "Illustrative EQP values. Not experimental measurements.");
  };
  scenes.pse = scenes.eqp;

  scenes.alfa = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const alpha = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.8));
    plot(ctx, w, h * 0.72, (u) => 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(u * 6 + t)), GOLD, 70, h * 0.62);
    ctx.fillStyle = GOLD;
    ctx.font = "20px 'Noto Sans', sans-serif";
    ctx.fillText("α(t) = " + alpha.toFixed(2), 40, 48);
    ctx.fillText("φ = α × γ × κ = " + (alpha * 0.62 * 0.55).toFixed(2), 40, h * 0.78);
    caption(ctx, pt() ? "α(t) é parâmetro teórico. Não há instrumento que o meça." : "α(t) is a theoretical parameter. No instrument measures it.");
  };

  scenes.gama = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const coh = (Math.sin(t * 0.6) + 1) / 2;
    for (let i = 0; i < 5; i++) {
      plot(ctx, w, h, (u) => 0.5 + 0.18 * Math.sin(u * 14 + i + (1 - coh) * i), i % 2 ? GOLD : TEAL, 80, h - 60);
    }
    caption(ctx, pt() ? "Coerência de fase ilustrativa de γ(Ψc)." : "Illustrative phase coherence of γ(Ψc).");
  };

  scenes.psic = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const ang = t * 0.6;
    ctx.strokeStyle = TEAL;
    ctx.beginPath();
    ctx.moveTo(w / 2, h / 2);
    ctx.lineTo(w / 2 + Math.cos(ang) * 140, h / 2 + Math.sin(ang) * 90);
    ctx.stroke();
    ctx.fillStyle = GOLD;
    ctx.font = "28px 'Noto Sans', sans-serif";
    ctx.fillText("Ψc", w / 2 + 16, h / 2 - 16);
    caption(ctx, pt() ? "Notação de estado. Não é imagem da consciência humana." : "State notation. Not an image of human consciousness.");
  };

  scenes.psin = function (ctx, w, h, t) {
    clear(ctx, w, h);
    ctx.strokeStyle = GOLD;
    for (let i = 0; i < 8; i++) {
      const ang = t * 0.3 + i * 0.8;
      ctx.beginPath();
      ctx.arc(w * 0.28 + Math.cos(ang) * 60, h * 0.46 + Math.sin(ang * 1.3) * 42, 6, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = TEAL;
    ctx.beginPath();
    ctx.moveTo(w * 0.72, h * 0.28);
    ctx.lineTo(w * 0.86, h * 0.5);
    ctx.lineTo(w * 0.72, h * 0.66);
    ctx.lineTo(w * 0.58, h * 0.5);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = GOLD;
    ctx.font = "22px 'Noto Sans', sans-serif";
    ctx.fillText("Ψₙ", w * 0.24, h * 0.74);
    ctx.fillText("Ψ₃", w * 0.7, h * 0.74);
    caption(ctx, pt() ? "A vista 3D é uma projeção didática." : "The 3D view is a didactic projection.");
  };

  scenes.pc = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const u = (t % 8) / 8;
    ctx.strokeStyle = GOLD;
    ctx.strokeRect(40, h * 0.32, 150, 90);
    ctx.fillStyle = GOLD;
    ctx.font = "22px 'Noto Sans', sans-serif";
    ctx.fillText("|ΨMQC⟩", 62, h * 0.32 + 52);
    if (u > 0.3) {
      ctx.strokeStyle = TEAL;
      ctx.beginPath();
      ctx.moveTo(w * 0.42, h * 0.32);
      ctx.lineTo(w * 0.58, h * 0.46);
      ctx.lineTo(w * 0.42, h * 0.6);
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = TEAL;
      ctx.fillText("Pc", w * 0.46, h * 0.48);
    }
    if (u > 0.6) {
      ctx.strokeStyle = TEAL;
      ctx.strokeRect(w - 190, h * 0.32, 150, 90);
      ctx.fillStyle = TEAL;
      ctx.fillText("|φ⟩", w - 140, h * 0.32 + 52);
    }
    caption(ctx, pt() ? "Entrada, operador proposto e saída. Sem propriedades extras." : "Input, proposed operator, and output. No extra properties.");
  };

  scenes.ac = function (ctx, w, h, t) {
    clear(ctx, w, h);
    ctx.strokeStyle = TEAL;
    ctx.strokeRect(60, 140, 180, 160);
    ctx.strokeStyle = GOLD;
    ctx.strokeRect(w - 240, 140, 180, 160);
    const n = 1 + Math.floor(((Math.sin(t) + 1) / 2) * 3);
    for (let i = 0; i < n; i++) {
      ctx.beginPath();
      ctx.moveTo(240, 170 + i * 30);
      ctx.lineTo(w - 240, 180 + i * 24);
      ctx.stroke();
    }
    ctx.fillStyle = GOLD;
    ctx.font = "26px 'Noto Sans', sans-serif";
    ctx.fillText("Ac", w / 2 - 16, 120);
    caption(ctx, pt() ? "Acesso e seleção. Diferente da projeção Pc." : "Access and selection. Different from projection Pc.");
  };

  scenes.projetado = function (ctx, w, h, t) {
    scenes.pc(ctx, w, h, t);
    caption(ctx, pt() ? "O estado projetado |φ⟩ é a saída. A entrada permanece distinta." : "The projected state |φ⟩ is the output. The input stays distinct.");
  };

  scenes.informacional = function (ctx, w, h, t) {
    clear(ctx, w, h);
    for (let i = 0; i < 12; i++) {
      const a = t * 0.4 + i;
      ctx.fillStyle = i % 2 ? GOLD : TEAL;
      ctx.beginPath();
      ctx.arc(w / 2 + Math.cos(a) * (80 + i * 8), h / 2 + Math.sin(a * 0.8) * 70, 7, 0, Math.PI * 2);
      ctx.fill();
    }
    caption(ctx, pt() ? "Configuração abstrata. Não é arquivo nem banco de dados." : "Abstract configuration. Not a file or database.");
  };

  scenes.superposicao = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const mix = (Math.sin(t * 0.5) + 1) / 2;
    ctx.strokeStyle = GOLD;
    ctx.beginPath();
    ctx.moveTo(120, h - 80);
    ctx.lineTo(120 + 160, h - 80 - 120);
    ctx.stroke();
    ctx.strokeStyle = TEAL;
    ctx.beginPath();
    ctx.moveTo(120, h - 80);
    ctx.lineTo(120 + 40, h - 80 - 150);
    ctx.stroke();
    ctx.strokeStyle = "#f6f0e6";
    ctx.beginPath();
    ctx.moveTo(120, h - 80);
    ctx.lineTo(120 + 160 * mix + 40 * (1 - mix), h - 80 - 120 * mix - 150 * (1 - mix));
    ctx.stroke();
    caption(ctx, pt() ? "Combinação linear. Não é mistura estatística." : "Linear combination. Not a statistical mixture.");
  };

  scenes.hilbert = function (ctx, w, h, t) {
    clear(ctx, w, h);
    ctx.strokeStyle = TEAL;
    ctx.beginPath();
    ctx.moveTo(80, h - 70);
    ctx.lineTo(w - 80, h - 70);
    ctx.moveTo(120, h - 40);
    ctx.lineTo(120, 80);
    ctx.stroke();
    ctx.strokeStyle = GOLD;
    ctx.beginPath();
    ctx.moveTo(120, h - 70);
    ctx.lineTo(120 + Math.cos(t * 0.4) * 180, h - 70 - Math.sin(t * 0.4) * 120);
    ctx.stroke();
    caption(ctx, pt() ? "Projeção didática de um espaço que pode ter mais dimensões." : "Didactic projection of a space that may have more dimensions.");
  };

  scenes.kernelk = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const x = (Math.sin(t * 0.5) + 1) / 2;
    plot(ctx, w, h, (u) => gauss(u, x, 0.12), GOLD, 90, h - 70);
    caption(ctx, pt() ? "K(x,y) ilustrativo. Demonstração matemática." : "Illustrative K(x,y). Mathematical demonstration.");
  };

  scenes.phiy = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const y = (Math.sin(t * 0.6) + 1) / 2;
    plot(ctx, w, h, (u) => 0.3 + 0.5 * gauss(u, 0.5, 0.18), TEAL, 90, h - 70);
    const x = 48 + y * (w - 96);
    ctx.strokeStyle = GOLD;
    ctx.beginPath();
    ctx.moveTo(x, 80);
    ctx.lineTo(x, h - 60);
    ctx.stroke();
    caption(ctx, pt() ? "φ(y) varia com a posição. Escala demonstrativa." : "φ(y) changes with position. Demonstrative scale.");
  };

  scenes["coerencia-projetiva"] = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const fit = (Math.sin(t * 0.5) + 1) / 2;
    ctx.strokeStyle = GOLD;
    ctx.strokeRect(80, 140, 140, 140);
    ctx.strokeStyle = TEAL;
    ctx.strokeRect(w - 220, 140 + (1 - fit) * 30, 140, 140);
    caption(ctx, pt() ? "Compatibilidade entre origem, projeção e resultado." : "Compatibility among origin, projection, and result.");
  };

  scenes["operador-ontoquantico"] = scenes.pc;

  function pairCurves(ctx, w, h, t, mu2, text) {
    clear(ctx, w, h);
    const shift = 0.08 * Math.sin(t * 0.5);
    plot(ctx, w, h, (u) => gauss(u, 0.38, 0.1), TEAL, 90, h - 70);
    plot(ctx, w, h, (u) => gauss(u, mu2 + shift, 0.11), GOLD, 90, h - 70);
    caption(ctx, text);
  }

  scenes.cdr = (ctx, w, h, t) => pairCurves(ctx, w, h, t, 0.62, pt() ? "P₀ e Pε. Dados sintéticos de demonstração." : "P₀ and Pε. Synthetic demonstration data.");
  scenes.kernel = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const row = Math.floor((t % 8) / 2);
    const probs = [0.1, 0.5, 0.3, 0.1];
    bars(ctx, probs, 80, h - 80, TEAL);
    ctx.fillStyle = GOLD;
    ctx.font = "24px 'Noto Sans', sans-serif";
    ctx.fillText("Iₜ = " + "ABCD"[row], 80, 80);
    caption(ctx, pt() ? "P₀(Iₜ₊₁ | Iₜ). Matriz ilustrativa." : "P₀(Iₜ₊₁ | Iₜ). Illustrative matrix.");
  };
  scenes.pe = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const eps = (Math.sin(t * 0.5) + 1) / 2;
    const base = [0.2, 0.3, 0.4, 0.1];
    const raw = base.map((p, i) => p * Math.exp(eps * (i - 1.5) * 0.4));
    const z = raw.reduce((a, b) => a + b, 0);
    const shifted = raw.map((p) => p / z);
    bars(ctx, base, 70, h - 90, TEAL);
    bars(ctx, shifted, w / 2 + 20, h - 90, GOLD);
    ctx.fillStyle = TEAL;
    ctx.font = "22px 'Noto Sans', sans-serif";
    ctx.fillText("P₀", 70, 78);
    ctx.fillStyle = GOLD;
    ctx.fillText("Pε   ε = " + eps.toFixed(2), w / 2 + 20, 78);
    caption(ctx, pt() ? "ε muda Pε. Cada distribuição soma 1. Demonstração." : "ε changes Pε. Each distribution sums to 1. Demonstration.");
  };
  scenes.chi = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const linked = (t % 8) > 4;
    [[160, 180], [160, 300], [300, 240]].forEach((p) => {
      ctx.strokeStyle = TEAL;
      ctx.beginPath();
      ctx.arc(p[0], p[1], 22, 0, Math.PI * 2);
      ctx.stroke();
    });
    [[w - 280, 180], [w - 160, 180], [w - 280, 300], [w - 160, 300]].forEach((p, i, all) => {
      ctx.strokeStyle = GOLD;
      ctx.beginPath();
      ctx.arc(p[0], p[1], 22, 0, Math.PI * 2);
      ctx.stroke();
      if (linked && i < 3) {
        ctx.beginPath();
        ctx.moveTo(p[0], p[1]);
        ctx.lineTo(all[i + 1][0], all[i + 1][1]);
        ctx.stroke();
      }
    });
    caption(ctx, pt() ? "χ descreve dependência estatística, não consciência." : "χ describes statistical dependence, not consciousness.");
  };
  scenes.estado = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const step = Math.floor(t % 8) % 4;
    const patterns = [
      [1, 0, 0, 1],
      [0, 1, 1, 0],
      [1, 1, 0, 0],
      [0, 0, 1, 1],
    ];
    for (let i = 0; i < 4; i++) {
      const x = 40 + i * ((w - 60) / 4);
      ctx.strokeStyle = i === step ? GOLD : TEAL;
      ctx.strokeRect(x, h * 0.28, 120, 150);
      patterns[i].forEach((bit, k) => {
        ctx.fillStyle = bit ? GOLD : TEAL;
        ctx.beginPath();
        ctx.arc(x + 36 + (k % 2) * 48, h * 0.38 + Math.floor(k / 2) * 52, 10, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = GOLD;
      ctx.font = "18px 'Noto Sans', sans-serif";
      ctx.fillText("I_t+" + i, x + 28, h * 0.28 + 176);
    }
    caption(ctx, pt() ? "Cada estado é uma configuração de componentes. Demonstração." : "Each state is a component configuration. Demonstration.");
  };
  scenes.theta = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const mu = 0.3 + 0.4 * ((Math.sin(t * 0.4) + 1) / 2);
    plot(ctx, w, h, (u) => gauss(u, mu, 0.1), TEAL, 90, h - 70);
    caption(ctx, pt() ? "θ altera P₀. ε não está sendo modificado aqui." : "θ changes P₀. ε is not being changed here.");
  };
  scenes.repeso = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const stage = Math.floor((t % 9) / 3);
    const base = [0.2, 0.3, 0.4, 0.1];
    const weighted = base.map((p, i) => p * Math.exp(0.4 * (i - 1)));
    const z = weighted.reduce((a, b) => a + b, 0);
    const shown = stage === 0 ? base : stage === 1 ? weighted : weighted.map((p) => p / z);
    bars(ctx, shown, 80, h - 80, stage === 2 ? GOLD : TEAL);
    caption(ctx, pt() ? ["P₀", "vezes exp(ε Δχ)", "normalizado por Z"][stage] : ["P₀", "times exp(ε Δχ)", "normalized by Z"][stage]);
  };
  scenes.zeta = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const raw = [0.4, 0.8, 0.5, 0.3].map((v, i) => v + 0.1 * Math.sin(t + i));
    const z = raw.reduce((a, b) => a + b, 0);
    bars(ctx, raw.map((v) => v / z), 80, h - 80, GOLD);
    caption(ctx, pt() ? "Z faz a soma das probabilidades voltar a 1." : "Z returns the probability sum to 1.");
  };
  scenes.kl = (ctx, w, h, t) => pairCurves(ctx, w, h, t, 0.6, pt() ? "D_KL cresce quando as distribuições se afastam." : "D_KL grows as the distributions separate.");
  scenes.minima = (ctx, w, h, t) => pairCurves(ctx, w, h, t, 0.46, pt() ? "A alternativa mínima se afasta só o necessário." : "The minimal alternative moves only as needed.");
  scenes.exponencial = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const mu = 0.35 + 0.3 * ((Math.sin(t * 0.4) + 1) / 2);
    plot(ctx, w, h, (u) => gauss(u, mu, 0.1), GOLD, 90, h - 70);
    caption(ctx, pt() ? "A forma muda dentro da mesma família." : "The shape changes inside the same family.");
  };
  scenes.markov = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const nodes = [[140, 160], [w / 2, 120], [w - 140, 180], [w / 2, h - 120]];
    ctx.strokeStyle = GOLD;
    nodes.forEach((a, i) => {
      const b = nodes[(i + 1) % nodes.length];
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    });
    const here = Math.floor(t) % 4;
    nodes.forEach((p, i) => {
      ctx.fillStyle = i === here ? GOLD : TEAL;
      ctx.beginPath();
      ctx.arc(p[0], p[1], 16, 0, Math.PI * 2);
      ctx.fill();
    });
    caption(ctx, pt() ? "Trajetória ilustrativa em um kernel de Markov." : "Illustrative path on a Markov kernel.");
  };
  scenes.h0 = function (ctx, w, h, t) {
    clear(ctx, w, h);
    plot(ctx, w, h, (u) => gauss(u, 0.5, 0.12), TEAL, 90, h - 70);
    plot(ctx, w, h, (u) => gauss(u, 0.5, 0.12), GOLD, 90, h - 70);
    caption(ctx, pt() ? "H₀: ε = 0 e Pε coincide com P₀." : "H₀: ε = 0 and Pε coincides with P₀.");
  };
  scenes.h1 = (ctx, w, h, t) => pairCurves(ctx, w, h, t, 0.66, pt() ? "H₁: ε > 0. Hipótese, não resultado confirmado." : "H₁: ε > 0. A hypothesis, not a confirmed result.");
  scenes.mda = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const layers = pt()
      ? ["referência", "parâmetros", "hipótese", "identificabilidade", "controles", "decisão"]
      : ["reference", "parameters", "hypothesis", "identifiability", "controls", "decision"];
    const shown = 1 + Math.floor(((t % 8) / 8) * layers.length);
    layers.slice(0, shown).forEach((label, i) => {
      ctx.strokeStyle = i % 2 ? GOLD : TEAL;
      ctx.strokeRect(w / 2 - 170, 36 + i * 42, 340, 32);
      ctx.fillStyle = GOLD;
      ctx.font = "16px 'Noto Sans', sans-serif";
      ctx.fillText(label, w / 2 - 150, 58 + i * 42);
    });
    caption(ctx, pt() ? "A avaliação depende das camadas do procedimento." : "The evaluation depends on the procedure layers.");
  };
  scenes.identificabilidade = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const close = (t % 8) > 4;
    plot(ctx, w, h, (u) => gauss(u, 0.35, 0.08), TEAL, 90, h - 70);
    plot(ctx, w, h, (u) => gauss(u, close ? 0.4 : 0.7, 0.08), GOLD, 90, h - 70);
    caption(ctx, close ? (pt() ? "Quase indistinguíveis." : "Almost indistinguishable.") : (pt() ? "Distribuições separáveis." : "Separable distributions."));
  };
  scenes.fisher = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const sigma = 0.08 + 0.1 * ((Math.sin(t * 0.4) + 1) / 2);
    plot(ctx, w, h, (u) => gauss(u, 0.5, sigma), GOLD, 90, h - 70);
    caption(ctx, pt() ? "Curvatura maior indica mais informação sobre o parâmetro." : "Greater curvature means more information about the parameter.");
  };
  scenes.hessiana = function (ctx, w, h, t) {
    clear(ctx, w, h);
    ctx.strokeStyle = GOLD;
    ctx.beginPath();
    for (let x = 40; x < w - 40; x += 4) {
      const y = h / 2 + Math.sin(x / 40 + t * 0.3) * 40 + ((x - w / 2) ** 2) / 900;
      if (x === 40) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    caption(ctx, pt() ? "A Hessiana descreve a curvatura local." : "The Hessian describes local curvature.");
  };
  scenes.bic = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const k = 1 + Math.floor(((Math.sin(t * 0.4) + 1) / 2) * 6);
    const bic = 20 + k * Math.log(40);
    ctx.fillStyle = GOLD;
    ctx.font = "28px 'Noto Sans', sans-serif";
    ctx.fillText("k = " + k, 40, 120);
    ctx.fillText("BIC ilustrativo = " + bic.toFixed(1), 40, 170);
    caption(ctx, pt() ? "Mais parâmetros aumentam a penalização." : "More parameters increase the penalty.");
  };
  scenes.mdl = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const pick = Math.floor((t % 9) / 3);
    [0, 1, 2].forEach((i) => {
      ctx.strokeStyle = i === pick ? GOLD : TEAL;
      ctx.strokeRect(60 + i * ((w - 80) / 3), 140, 120, 80 + i * 30);
    });
    caption(ctx, pt() ? "Compara descrição curta, adequada e excessiva." : "Compares short, adequate, and excessive descriptions.");
  };
  scenes.bayes = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const p1 = 0.2 + 0.6 * ((Math.sin(t * 0.5) + 1) / 2);
    const bf = p1 / 0.4;
    ctx.fillStyle = GOLD;
    ctx.font = "28px 'Noto Sans', sans-serif";
    ctx.fillText("BF10 ilustrativo = " + bf.toFixed(2), 40, 160);
    caption(ctx, pt() ? "A razão muda com a evidência sob cada hipótese." : "The ratio changes with the evidence under each hypothesis.");
  };
  scenes.verossimilhanca = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const mu = 0.4 + 0.2 * Math.sin(t * 0.4);
    plot(ctx, w, h, (u) => gauss(u, mu, 0.12), GOLD, 90, h - 70);
    caption(ctx, pt() ? "O máximo acompanha o parâmetro demonstrativo." : "The maximum follows the demonstrative parameter.");
  };
  scenes.priors = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const update = (Math.sin(t * 0.4) + 1) / 2;
    plot(ctx, w, h, (u) => gauss(u, 0.4, 0.16), TEAL, 90, h - 70);
    plot(ctx, w, h, (u) => gauss(u, 0.4 + 0.18 * update, 0.16 - 0.06 * update), GOLD, 90, h - 70);
    caption(ctx, pt() ? "Prior em teal, posterior em dourado." : "Prior in teal, posterior in gold.");
  };
  scenes.regime = function (ctx, w, h, t) {
    clear(ctx, w, h);
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 10; j++) {
        const stable = i > 1 && i < 5 && j > 2 && j < 8;
        ctx.fillStyle = stable ? "rgba(127,208,214,0.7)" : "rgba(228,196,138,0.25)";
        ctx.fillRect(40 + j * ((w - 80) / 10), 80 + i * 42, 28, 28);
      }
    }
    caption(ctx, pt() ? "Mapa ilustrativo de região estável e região frágil." : "Illustrative map of stable and fragile regions.");
  };
  scenes.controle = function (ctx, w, h, t) {
    clear(ctx, w, h);
    bars(ctx, [0.2, 0.7, 0.3], 80, h - 80, GOLD);
    bars(ctx, [0.2, 0.22, 0.25], w / 2 + 40, h - 80, TEAL);
    caption(ctx, pt() ? "O controle negativo permanece sem o efeito. Dados sintéticos." : "The negative control stays without the effect. Synthetic data.");
  };
  scenes.surrogate = function (ctx, w, h, t) {
    clear(ctx, w, h);
    plot(ctx, w, h, (u) => 0.5 + 0.25 * Math.sin(u * 18 + t), TEAL, 80, h / 2);
    plot(ctx, w, h, (u) => 0.5 + 0.25 * Math.sin(u * 18 + 1.2), GOLD, h / 2, h - 50);
    caption(ctx, pt() ? "Surrogate: substituta, não aquisição experimental." : "Surrogate: a substitute, not an experimental acquisition.");
  };
  scenes.adversarial = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const absorbed = (t % 8) > 4;
    plot(ctx, w, h, (u) => gauss(u, 0.4, 0.1), TEAL, 90, h - 70);
    plot(ctx, w, h, (u) => gauss(u, absorbed ? 0.43 : 0.65, 0.1), GOLD, 90, h - 70);
    caption(ctx, absorbed ? (pt() ? "O baseline mais forte absorve o residual." : "The stronger baseline absorbs the residual.") : (pt() ? "Baseline simples deixa um residual." : "A simple baseline leaves a residual."));
  };
  scenes.oos = function (ctx, w, h, t) {
    clear(ctx, w, h);
    ctx.fillStyle = TEAL;
    ctx.fillRect(50, 140, w * 0.55, 160);
    ctx.fillStyle = GOLD;
    ctx.fillRect(60 + w * 0.55, 140, w * 0.28, 160);
    caption(ctx, pt() ? "Treino à esquerda, teste reservado à direita." : "Training on the left, held-out test on the right.");
  };
  scenes.sensibilidade = function (ctx, w, h, t) {
    clear(ctx, w, h);
    plot(ctx, w, h, (u) => 0.45 + 0.12 * Math.sin(u * 8 + t * 0.2), TEAL, 90, h - 70);
    plot(ctx, w, h, (u) => 0.6 + 0.12 * Math.sin(u * 8 + t * 0.2), GOLD, 90, h - 70);
    caption(ctx, pt() ? "Faixa de resultados sob escolhas analíticas diferentes." : "Range of results under different analytic choices.");
  };
  scenes.injectability = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const inserted = 0.4;
    const recovered = 0.4 + 0.04 * Math.sin(t);
    ctx.fillStyle = GOLD;
    ctx.font = "26px 'Noto Sans', sans-serif";
    ctx.fillText((pt() ? "ε inserido " : "inserted ε ") + inserted.toFixed(2), 40, 140);
    ctx.fillText((pt() ? "ε recuperado " : "recovered ε ") + recovered.toFixed(2), 40, 190);
    caption(ctx, pt() ? "Recuperar efeito sintético não prova efeito natural." : "Recovering a synthetic effect does not prove a natural effect.");
  };
  scenes.suficiencia = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const residual = (t % 8) > 4 ? 0.12 : 0.55;
    ctx.fillStyle = GOLD;
    ctx.fillRect(80, h - 80 - residual * 220, 70, residual * 220);
    caption(ctx, residual < 0.2 ? (pt() ? "O kernel ampliado absorve o residual." : "The expanded kernel absorbs the residual.") : (pt() ? "O baseline simples deixa residual." : "The simple baseline leaves a residual."));
  };
  scenes.degenerescencia = function (ctx, w, h, t) {
    clear(ctx, w, h);
    plot(ctx, w, h, (u) => gauss(u, 0.5, 0.11), TEAL, 90, h - 70);
    plot(ctx, w, h, (u) => gauss(u, 0.51, 0.11), GOLD, 90, h - 70);
    caption(ctx, pt() ? "Modelos diferentes, distribuições quase iguais." : "Different models, nearly equal distributions.");
  };
  scenes.falsificabilidade = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const fail = (t % 8) > 4;
    ctx.strokeStyle = GOLD;
    ctx.strokeRect(60, h / 2 - 30, 140, 60);
    ctx.strokeStyle = fail ? "#d08078" : TEAL;
    ctx.strokeRect(w - 240, h / 2 - 30, 160, 60);
    ctx.fillStyle = GOLD;
    ctx.font = "22px 'Noto Sans', sans-serif";
    ctx.fillText(pt() ? "hipótese" : "hypothesis", 80, h / 2 + 6);
    ctx.fillText(fail ? (pt() ? "falha" : "fails") : (pt() ? "teste" : "test"), w - 200, h / 2 + 6);
    caption(ctx, pt() ? "A hipótese precisa admitir um teste em que falha." : "The hypothesis must admit a test on which it fails.");
  };
  scenes["colinearidade-param"] = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const close = (Math.sin(t * 0.4) + 1) / 2;
    ctx.strokeStyle = GOLD;
    ctx.beginPath();
    ctx.moveTo(80, h - 80);
    ctx.lineTo(w - 80, 100);
    ctx.stroke();
    ctx.strokeStyle = TEAL;
    ctx.beginPath();
    ctx.moveTo(80, h - 80);
    ctx.lineTo(w - 80, 100 + (1 - close) * 180);
    ctx.stroke();
    caption(ctx, pt() ? "Direções de ε e θ. Se coincidem, os efeitos não se separam." : "Directions of ε and θ. If they coincide, the effects do not separate.");
  };

  window.TERM_SCENES = scenes;
})();
