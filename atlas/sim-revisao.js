(function () {
  const GOLD = "#e4c48a";
  const TEAL = "#7fd0d6";
  const INK = "#071018";
  const scenes = window.TERM_SCENES || {};

  function pt() {
    return (localStorage.getItem("cdr-lang") || "pt") === "pt";
  }

  function clear(ctx, w, h) {
    ctx.fillStyle = INK;
    ctx.fillRect(0, 0, w, h);
  }

  function caption(ctx, text) {
    const width = ctx.canvas.clientWidth || 640;
    const size = width < 520 ? 13 : 18;
    ctx.fillStyle = "rgba(236,214,164,0.95)";
    ctx.font = `${size}px 'Noto Sans', sans-serif`;
    const words = String(text).split(" ");
    let line = "";
    let y = size + 8;
    words.forEach((word) => {
      const next = line ? `${line} ${word}` : word;
      if (ctx.measureText(next).width > width - 28 && line) {
        ctx.fillText(line, 14, y);
        line = word;
        y += size + 4;
      } else {
        line = next;
      }
    });
    if (line) ctx.fillText(line, 14, y);
  }

  function loop(t) {
    return (t % 8) / 8;
  }

  function sphere(ctx, x, y, r, color) {
    const glow = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.15, x, y, r);
    glow.addColorStop(0, "#f4fbff");
    glow.addColorStop(0.35, color);
    glow.addColorStop(1, "#102028");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function cube(ctx, x, y, size, color) {
    const d = size * 0.42;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + size, y);
    ctx.lineTo(x + size, y + size);
    ctx.lineTo(x, y + size);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + d, y - d);
    ctx.lineTo(x + size + d, y - d);
    ctx.lineTo(x + size, y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.beginPath();
    ctx.moveTo(x + size, y);
    ctx.lineTo(x + size + d, y - d);
    ctx.lineTo(x + size + d, y + size - d);
    ctx.lineTo(x + size, y + size);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(228,196,138,0.55)";
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, size, size);
  }

  function plate(ctx, x, y, w, h) {
    ctx.fillStyle = "rgba(127,208,214,0.16)";
    ctx.strokeStyle = "rgba(127,208,214,0.8)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y - 10);
    ctx.lineTo(x + w, y + h - 10);
    ctx.lineTo(x, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  function box(ctx, x, y, w, h, title, lit) {
    ctx.strokeStyle = lit ? GOLD : TEAL;
    ctx.fillStyle = lit ? "rgba(228,196,138,0.12)" : "rgba(127,208,214,0.08)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = lit ? GOLD : TEAL;
    ctx.font = "18px 'Noto Sans', sans-serif";
    ctx.fillText(title, x + 12, y + 28);
  }

  scenes.i0 = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const cycle = loop(t);
    const u = Math.min(1, cycle / 0.5);
    const nodes = [];
    for (let i = 0; i < 16; i++) {
      const appear = Math.min(1, Math.max(0, (u * 1.7) - i * 0.04));
      const col = i % 4;
      const row = Math.floor(i / 4);
      const depth = row * 8;
      const x = w * 0.24 + col * (w * 0.16) + depth;
      const y = h * 0.30 + row * (h * 0.14) - depth * 0.35;
      nodes.push({ x, y, appear, i });
      ctx.globalAlpha = Math.max(0.55, appear);
      sphere(ctx, x, y, 7 + appear * 3, i % 2 ? GOLD : TEAL);
      ctx.globalAlpha = 1;
    }
    ctx.lineWidth = 1.6;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const near = Math.hypot(a.x - b.x, a.y - b.y) < w * 0.2;
        const linked = Math.min(a.appear, b.appear) > 0.95 && cycle > 0.32;
        if (near && linked) {
          ctx.strokeStyle = "rgba(186, 214, 206, 0.7)";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    caption(ctx, pt() ? "Distinções e relações surgem e se organizam. I₀ não é onda, campo nem objeto material." : "Distinctions and relations emerge and organize. I₀ is not a wave, a field, or a material object.");
  };

  scenes.consciencia = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const u = loop(t);
    const narrow = w < 520;
    const plateW = narrow ? w * 0.22 : 120;
    const plateH = narrow ? 22 : 36;
    const top = narrow ? 82 : 86;
    const gap = narrow ? 42 : 58;
    for (let i = 0; i < 4; i++) plate(ctx, 16, top + i * gap, plateW, plateH);
    const left = [];
    for (let i = 0; i < 8; i++) {
      const x = 28 + (i % 2) * (plateW * 0.42);
      const y = top + 14 + Math.floor(i / 2) * gap;
      left.push([x, y]);
      sphere(ctx, x, y, narrow ? 5 : 7, TEAL);
    }
    ctx.fillStyle = GOLD;
    ctx.font = `${narrow ? 14 : 18}px 'Noto Sans', sans-serif`;
    ctx.fillText("I₀", 18, top - 12);
    const mx = w * 0.48;
    const my = h * 0.58;
    const ring = narrow ? 26 : 42;
    ctx.strokeStyle = u > 0.18 ? GOLD : TEAL;
    ctx.lineWidth = narrow ? 5 : 8;
    ctx.beginPath();
    ctx.arc(mx, my, ring, 0, Math.PI * 2);
    ctx.stroke();
    sphere(ctx, mx, my, narrow ? 10 : 16, TEAL);
    ctx.fillStyle = GOLD;
    ctx.fillText(pt() ? "Consciência" : "Consciousness", mx - (narrow ? 36 : 52), my - ring - 12);
    if (u > 0.18) {
      ctx.strokeStyle = "rgba(127,208,214,0.85)";
      ctx.lineWidth = 2;
      left.forEach((point, i) => {
        if (u > 0.18 + i * 0.03) {
          ctx.beginPath();
          ctx.moveTo(point[0], point[1]);
          ctx.lineTo(mx - ring, my);
          ctx.stroke();
        }
      });
    }
    const cubeSize = narrow ? 14 : 22;
    const right = w - (narrow ? 58 : 78);
    const groups = [
      [[right - 36, h * 0.28], [right, h * 0.24], [right - 8, h * 0.34]],
      [[right - 40, h * 0.52], [right - 4, h * 0.48], [right - 18, h * 0.60]],
      [[right - 34, h * 0.76], [right + 2, h * 0.72], [right - 12, h * 0.84]]
    ];
    groups.forEach((group, gi) => {
      const lit = u > 0.42 + gi * 0.12;
      group.forEach((point) => cube(ctx, point[0], point[1], cubeSize, lit ? "#c4a15a" : "#3d7f86"));
      if (lit) {
        ctx.strokeStyle = GOLD;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(mx + ring, my);
        ctx.lineTo(group[0][0], group[0][1]);
        ctx.stroke();
      }
    });
    caption(ctx, pt() ? "A consciência recebe relações de I₀ e organiza possibilidades. Ela não cria I₀." : "Consciousness receives relations from I₀ and organizes possibilities. It does not create I₀.");
  };

  scenes.projecao = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const u = Math.min(1, loop(t) * 1.15);
    const narrow = w < 520;
    const size = narrow ? 14 : 22;
    const radiusX = Math.min(108, w * 0.28);
    const radiusY = Math.min(74, h * 0.22);
    const targets = [];
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      targets.push([w * 0.58 + Math.cos(ang) * radiusX, h * 0.58 + Math.sin(ang) * radiusY]);
    }
    const pieces = targets.map((target, i) => {
      const scatterX = 18 + (i * 53) % Math.max(90, w * 0.34);
      const scatterY = 64 + (i * 67) % Math.max(90, h * 0.5);
      return [
        scatterX + (target[0] - scatterX) * u,
        scatterY + (target[1] - scatterY) * u
      ];
    });
    if (u > 0.55) {
      ctx.strokeStyle = "rgba(228,196,138,0.8)";
      ctx.lineWidth = 2;
      pieces.forEach((point, i) => {
        const next = pieces[(i + 1) % pieces.length];
        ctx.beginPath();
        ctx.moveTo(point[0] + size / 2, point[1] + size / 2);
        ctx.lineTo(next[0] + size / 2, next[1] + size / 2);
        ctx.stroke();
      });
    }
    pieces.forEach((point, i) => cube(ctx, point[0], point[1], size, i % 2 ? "#c4a15a" : "#3d8f96"));
    caption(ctx, u > 0.82
      ? (pt() ? "A configuração ficou coerente e continua pré-manifesta. Não virou matéria." : "The configuration became coherent and remains pre-manifest. It did not become matter.")
      : (pt() ? "Possibilidades dispersas se organizam. A seleção é conceitual, não um desejo que cria um objeto." : "Scattered possibilities organize. The selection is conceptual, not a wish that creates an object."));
  };

  scenes.realidade = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const u = loop(t);
    const items = [[0.22, 0.55], [0.4, 0.38], [0.58, 0.62], [0.74, 0.42]];
    items.forEach((p, i) => {
      const x = w * p[0];
      const y = h * p[1];
      ctx.strokeStyle = u > i * 0.15 ? GOLD : TEAL;
      ctx.strokeRect(x, y, 70, 54);
      if (i > 0 && u > i * 0.15) {
        ctx.beginPath();
        ctx.moveTo(w * items[i - 1][0] + 70, h * items[i - 1][1] + 27);
        ctx.lineTo(x, y + 27);
        ctx.stroke();
      }
    });
    caption(ctx, pt() ? "Domínio coerente de relações. Não é só um objeto material." : "A coherent domain of relations. It is not only a material object.");
  };

  scenes.materia = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const u = loop(t);
    const size = 40 + u * 90;
    ctx.strokeStyle = TEAL;
    ctx.globalAlpha = 1 - u * 0.4;
    ctx.strokeRect(w / 2 - size, h / 2 - size * 0.6, size * 2, size * 1.2);
    ctx.globalAlpha = 1;
    ctx.fillStyle = `rgba(228,196,138,${0.15 + u * 0.55})`;
    ctx.fillRect(w / 2 - size * 0.7, h / 2 - size * 0.4, size * 1.4, size * 0.8);
    caption(ctx, pt() ? "Metáfora conceitual: a forma ganha volume e estabilidade." : "Conceptual metaphor: the form gains volume and stability.");
  };

  scenes.cfq = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const u = loop(t);
    for (let k = 0; k < 5; k++) {
      ctx.strokeStyle = k % 2 ? GOLD : TEAL;
      ctx.beginPath();
      for (let x = 40; x < w - 40; x += 6) {
        const phase = (1 - u) * k * 0.8;
        const y = h / 2 + Math.sin(x * 0.03 + phase + t) * (28 + k * 6);
        if (x === 40) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    caption(ctx, pt() ? "γ(Ψc): coerência postulada. Não é medida neurofisiológica." : "γ(Ψc): postulated coherence. It is not a neurophysiological measure.");
  };

  scenes.mqc = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const shift = Math.sin(t * 0.4) * 18;
    for (let layer = 0; layer < 4; layer++) {
      const y = 80 + layer * 70 + shift * (layer - 1.5) * 0.2;
      ctx.strokeStyle = layer % 2 ? GOLD : TEAL;
      ctx.strokeRect(80 + layer * 16, y, w - 180, 48);
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = TEAL;
        ctx.beginPath();
        ctx.arc(120 + layer * 16 + i * ((w - 240) / 5), y + 24, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    caption(ctx, pt() ? "MQC: substrato postulado. Não é objeto físico observado." : "MQC: postulated substrate. It is not an observed physical object.");
  };

  scenes.phi = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const u = loop(t);
    const a = 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(t));
    const g = 0.4 + 0.45 * (0.5 + 0.5 * Math.sin(t + 1.2));
    const k = 0.3 + 0.5 * (0.5 + 0.5 * Math.cos(t * 0.8));
    const phi = a * g * k;
    [["α", a, 70], ["γ(Ψc)", g, 150], ["κₙ₃", k, 230]].forEach((row) => {
      ctx.fillStyle = TEAL;
      ctx.font = "20px 'Noto Sans', sans-serif";
      ctx.fillText(row[0], 40, row[2]);
      ctx.fillStyle = "rgba(127,208,214,0.25)";
      ctx.fillRect(160, row[2] - 16, 280, 18);
      ctx.fillStyle = GOLD;
      ctx.fillRect(160, row[2] - 16, 280 * row[1], 18);
    });
    ctx.fillStyle = GOLD;
    ctx.font = "28px 'Noto Sans', sans-serif";
    ctx.fillText("φ = " + phi.toFixed(2), 40, 320);
    caption(ctx, pt() ? "Valores ilustrativos. φ não é energia nem consciência medida." : "Illustrative values. φ is not energy or measured consciousness.");
  };

  scenes.kappa = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const u = loop(t);
    const gap = 180 * (1 - u);
    ctx.strokeStyle = TEAL;
    ctx.strokeRect(80, h / 2 - 80, 160, 160);
    ctx.strokeStyle = GOLD;
    ctx.strokeRect(w - 260 - gap, h / 2 - 50, 120, 100);
    if (u > 0.7) {
      ctx.fillStyle = GOLD;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 16, 0, Math.PI * 2);
      ctx.fill();
    }
    caption(ctx, pt() ? "κₙ₃: região de correspondência, não uma partícula." : "κₙ₃: a correspondence region, not a particle.");
  };

  scenes.eqep = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const on = loop(t) > 0.5;
    ctx.strokeStyle = TEAL;
    ctx.beginPath();
    for (let x = 40; x < w - 40; x += 4) {
      const y = h / 2 + Math.sin(x * 0.02 + t) * 36;
      if (x === 40) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    if (on) {
      ctx.strokeStyle = GOLD;
      ctx.beginPath();
      for (let x = 40; x < w - 40; x += 4) {
        const y = h / 2 + Math.sin(x * 0.02 + t) * 36 - (x - 40) * 0.08;
        if (x === 40) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    caption(ctx, on
      ? (pt() ? "Pc ligado: trajetória proposta, não confirmação experimental." : "Pc on: proposed trajectory, not experimental confirmation.")
      : (pt() ? "Só H₀: evolução de referência." : "H₀ only: reference evolution."));
  };

  scenes.sqp = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const u = loop(t);
    const cy = h * 0.48;
    const cols = [w * 0.2, w * 0.5, w * 0.8];
    if (u > 0.02) {
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const x = cols[0] + Math.cos(ang) * 46;
        const y = cy + Math.sin(ang) * 34;
        ctx.strokeStyle = TEAL;
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cols[0], cy);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    }
    if (u > 0.28) {
      ctx.strokeStyle = GOLD;
      for (let k = 0; k < 4; k++) {
        ctx.beginPath();
        for (let x = -50; x <= 50; x += 4) {
          const y = cy + Math.sin(x * 0.12 + k) * (10 + k * 4) * (u > 0.7 ? 0.35 : 1);
          if (x === -50) ctx.moveTo(cols[1] + x, y);
          else ctx.lineTo(cols[1] + x, y);
        }
        ctx.stroke();
      }
    }
    if (u > 0.52) {
      ctx.strokeStyle = TEAL;
      ctx.beginPath();
      ctx.moveTo(cols[2], cy - 48);
      ctx.lineTo(cols[2] + 52, cy + 28);
      ctx.lineTo(cols[2] - 52, cy + 28);
      ctx.closePath();
      ctx.stroke();
    }
    if (u > 0.74) {
      ctx.strokeStyle = GOLD;
      ctx.beginPath();
      ctx.moveTo(cols[0] + 58, cy);
      ctx.lineTo(cols[1] - 58, cy);
      ctx.moveTo(cols[1] + 58, cy);
      ctx.lineTo(cols[2] - 58, cy);
      ctx.stroke();
    }
    ctx.fillStyle = GOLD;
    ctx.font = "16px 'Noto Sans', sans-serif";
    const labels = pt()
      ? ["estado informacional", "componente consciente", "projeção"]
      : ["informational state", "conscious component", "projection"];
    labels.forEach((name, i) => {
      if (u > i * 0.26) ctx.fillText(name, cols[i] - 70, h * 0.78);
    });
    caption(ctx, pt() ? "Unidade teórica. Não é criatura nem entidade física." : "A theoretical unit. It is not a creature or a physical entity.");
  };

  scenes.holografia = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const u = loop(t);
    ctx.strokeStyle = TEAL;
    ctx.strokeRect(48, h * 0.28, 180, 160);
    ctx.fillStyle = TEAL;
    ctx.font = "18px 'Noto Sans', sans-serif";
    ctx.fillText("MQC", 110, h * 0.28 + 190);
    ctx.strokeStyle = GOLD;
    ctx.beginPath();
    ctx.ellipse(w - 180, h * 0.48, 70, 100, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = GOLD;
    ctx.fillText("bulk / boundary", w - 250, h * 0.28 + 190);
    for (let i = 0; i < 4; i++) {
      const y = h * 0.34 + i * 32;
      ctx.strokeStyle = u > i * 0.18 ? GOLD : "rgba(127,208,214,0.35)";
      ctx.beginPath();
      ctx.moveTo(228, y);
      ctx.lineTo(w - 250, y);
      ctx.stroke();
    }
    caption(ctx, pt() ? "Correspondência proposta. Não é equivalência física demonstrada." : "Proposed correspondence. It is not a demonstrated physical equivalence.");
  };

  scenes.p0 = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const states = ["A", "B", "C", "D"];
    const current = Math.floor(loop(t) * 4) % 4;
    const probs = [0.1, 0.5, 0.3, 0.1];
    states.forEach((name, i) => {
      const x = 80 + i * ((w - 140) / 4);
      box(ctx, x, h * 0.55, 90, 70, name, i === current);
      if (i === current) return;
      ctx.strokeStyle = TEAL;
      ctx.lineWidth = 1 + probs[i] * 8;
      ctx.beginPath();
      ctx.moveTo(80 + current * ((w - 140) / 4) + 45, h * 0.55);
      ctx.lineTo(x + 45, h * 0.55);
      ctx.stroke();
      ctx.lineWidth = 1;
    });
    caption(ctx, pt() ? "P₀ ilustrativo. Probabilidades de transição, não resultado experimental." : "Illustrative P₀. Transition probabilities, not an experimental result.");
  };

  scenes.deltachi = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const dependent = loop(t) > 0.5;
    box(ctx, 50, h * 0.28, 200, 120, pt() ? "componente A" : "component A", true);
    box(ctx, w - 260, h * 0.28, 200, 120, pt() ? "componente B" : "component B", true);
    ctx.fillStyle = GOLD;
    ctx.font = "18px 'Noto Sans', sans-serif";
    ctx.fillText(dependent ? "P(A,B) ≠ P(A)P(B)" : "P(A,B) ≈ P(A)P(B)", w * 0.34, h * 0.62);
    ctx.fillText(dependent ? "Δχ ≠ 0" : "Δχ ≈ 0", w * 0.42, h * 0.72);
    if (dependent) {
      ctx.strokeStyle = GOLD;
      ctx.beginPath();
      ctx.moveTo(250, h * 0.28 + 60);
      ctx.lineTo(w - 260, h * 0.28 + 60);
      ctx.stroke();
    }
    caption(ctx, dependent
      ? (pt() ? "Dependência: Δχ ilustrativo diferente de zero. Não mede consciência." : "Dependence: illustrative Δχ away from zero. It does not measure consciousness.")
      : (pt() ? "Independência: Δχ ilustrativo próximo de zero." : "Independence: illustrative Δχ near zero."));
  };

  scenes.epsilon = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const eps = loop(t);
    ctx.strokeStyle = TEAL;
    ctx.beginPath();
    ctx.moveTo(60, h * 0.62);
    for (let i = 0; i <= 80; i++) {
      const x = 60 + i * ((w - 120) / 80);
      const y = h * 0.62 - Math.exp(-Math.pow((i - 28) / 12, 2)) * 120;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.strokeStyle = GOLD;
    ctx.beginPath();
    ctx.moveTo(60, h * 0.62);
    for (let i = 0; i <= 80; i++) {
      const x = 60 + i * ((w - 120) / 80);
      const y = h * 0.62 - Math.exp(-Math.pow((i - 28 - eps * 16) / 12, 2)) * 120;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
    caption(ctx, (pt() ? "ε ilustrativo = " : "Illustrative ε = ") + eps.toFixed(2) + (pt() ? ". ε = 0 faz Pε coincidir com P₀." : ". ε = 0 makes Pε coincide with P₀."));
  };

  function domain(ctx, w, h, t, text) {
    clear(ctx, w, h);
    caption(ctx, text);
  }

  scenes.energia = function (ctx, w, h, t) {
    domain(ctx, w, h, t, pt() ? "Domínio energia. Resultado documentado: ε ≈ 0, relativo ao kernel." : "Energy domain. Documented result: ε ≈ 0, relative to the kernel.");
    const u = loop(t);
    const nodes = [[0.18, 0.42], [0.4, 0.32], [0.62, 0.5], [0.82, 0.38]];
    nodes.forEach((p, i) => {
      ctx.strokeStyle = i / 4 < u ? GOLD : TEAL;
      ctx.strokeRect(w * p[0], h * p[1], 70, 46);
      if (i > 0) {
        ctx.beginPath();
        ctx.moveTo(w * nodes[i - 1][0] + 70, h * nodes[i - 1][1] + 23);
        ctx.lineTo(w * p[0], h * p[1] + 23);
        ctx.stroke();
      }
    });
  };
  scenes.fmri = function (ctx, w, h, t) {
    domain(ctx, w, h, t, pt() ? "fMRI exploratória. ε ≈ 0,06–0,08 documentado. Não mede consciência." : "Exploratory fMRI. Documented ε ≈ 0.06–0.08. It does not measure consciousness.");
    for (let i = 0; i < 6; i++) {
      const pulse = 0.35 + 0.65 * ((Math.sin(t * 1.4 + i) + 1) / 2);
      ctx.fillStyle = `rgba(127,208,214,${pulse})`;
      ctx.beginPath();
      ctx.arc(w * (0.2 + (i % 3) * 0.28), h * (0.42 + Math.floor(i / 3) * 0.22), 16 + pulse * 10, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  scenes.mobilidade = function (ctx, w, h, t) {
    domain(ctx, w, h, t, pt() ? "Mobilidade. Trajetórias ilustrativas. Resultado documentado: ε ≈ 0." : "Mobility. Illustrative trajectories. Documented result: ε ≈ 0.");
    ctx.strokeStyle = "rgba(127,208,214,0.35)";
    for (let i = 1; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(40, 80 + i * 50);
      ctx.lineTo(w - 40, 80 + i * 50);
      ctx.stroke();
    }
    const u = loop(t);
    ctx.strokeStyle = GOLD;
    ctx.beginPath();
    ctx.moveTo(50, h * 0.7);
    ctx.quadraticCurveTo(w * 0.4, h * 0.25, 50 + u * (w - 120), h * 0.45);
    ctx.stroke();
  };
  scenes.ecologia = function (ctx, w, h, t) {
    domain(ctx, w, h, t, pt() ? "Ecologia. Relações entre componentes. Resultado documentado: ε ≈ 0." : "Ecology. Relations among components. Documented result: ε ≈ 0.");
    const names = pt() ? ["planta", "água", "animal"] : ["plant", "water", "animal"];
    names.forEach((name, i) => {
      const x = w * (0.22 + i * 0.28);
      ctx.strokeStyle = i === Math.floor(loop(t) * 3) ? GOLD : TEAL;
      ctx.beginPath();
      ctx.arc(x, h * 0.48, 36, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = GOLD;
      ctx.font = "16px 'Noto Sans', sans-serif";
      ctx.fillText(name, x - 24, h * 0.48 + 6);
      if (i > 0) {
        ctx.beginPath();
        ctx.moveTo(x - w * 0.28 + 36, h * 0.48);
        ctx.lineTo(x - 36, h * 0.48);
        ctx.stroke();
      }
    });
  };
  scenes.proteina = function (ctx, w, h, t) {
    domain(ctx, w, h, t, pt() ? "Proteína. Transições conformacionais didáticas. ε ≈ 0 documentado." : "Protein. Didactic conformational transitions. Documented ε ≈ 0.");
    const open = (Math.sin(t * 0.7) + 1) / 2;
    ctx.strokeStyle = TEAL;
    ctx.beginPath();
    for (let i = 0; i < 40; i++) {
      const x = 80 + i * ((w - 160) / 40);
      const y = h * 0.5 + Math.sin(i * 0.45) * (28 + open * 36);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  };
  scenes.eeg = function (ctx, w, h, t) {
    clear(ctx, w, h);
    ctx.strokeStyle = TEAL;
    ctx.beginPath();
    for (let x = 30; x < w - 30; x += 3) {
      const y = h / 2 + Math.sin(x * 0.05 + t * 3) * 28 + Math.sin(x * 0.11) * 10;
      if (x === 30) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    caption(ctx, pt() ? "EEG sintético de demonstração. ε ≈ 0,04 documentado. Sem QRNG." : "Synthetic demonstration EEG. Documented ε ≈ 0.04. No QRNG.");
  };
  scenes.rng = function (ctx, w, h, t) {
    clear(ctx, w, h);
    for (let i = 0; i < 28; i++) {
      const bit = Math.sin(i * 12.9898 + Math.floor(t * 2)) > 0;
      ctx.fillStyle = bit ? GOLD : TEAL;
      ctx.fillRect(40 + i * ((w - 80) / 28), h / 2 - (bit ? 40 : 16), 10, bit ? 40 : 16);
    }
    caption(ctx, pt() ? "Sequência aleatória demonstrativa. Baseline: ε ≈ 0." : "Demonstrative random sequence. Baseline: ε ≈ 0.");
  };
  scenes.sincronizacao = function (ctx, w, h, t) {
    clear(ctx, w, h);
    const u = loop(t);
    const drift = (1 - u) * 40;
    ctx.strokeStyle = TEAL;
    ctx.beginPath();
    for (let x = 40; x < w - 40; x += 4) {
      const y = h * 0.38 + Math.sin(x * 0.04 + t) * 16;
      if (x === 40) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.strokeStyle = GOLD;
    ctx.beginPath();
    for (let x = 40; x < w - 40; x += 4) {
      const y = h * 0.62 + Math.sin((x - drift) * 0.04 + t) * 16;
      if (x === 40) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    const ok = u > 0.75;
    caption(ctx, ok
      ? (pt() ? "Demonstração do protocolo: sync_quality ≥ 0,95 e deriva ≤ 50 ms. Aquisição física ainda pendente." : "Protocol demonstration: sync_quality ≥ 0.95 and drift ≤ 50 ms. Physical acquisition is still pending.")
      : (pt() ? "Fluxos ainda separados. A Fase III.2E usou surrogate e timestamps de software." : "Streams still separate. Phase III.2E used surrogate data and software timestamps."));
  };

  window.TERM_SCENES = scenes;
})();
