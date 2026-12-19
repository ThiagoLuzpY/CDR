let stopTermSim = null;

window.startTermSim = function startTermSim(kind) {
  if (stopTermSim) stopTermSim();
  const canvas = document.getElementById("term-sim");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pt = (localStorage.getItem("cdr-lang") || "pt") === "pt";
  let alive = true;
  stopTermSim = () => { alive = false; };

  function size() {
    canvas.width = canvas.clientWidth * devicePixelRatio;
    canvas.height = canvas.clientHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }
  size();

  const nodes = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < 64; i++) {
    const y = 1 - (i / 63) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const radius = i < 46 ? 1 : 0.46;
    nodes.push([Math.cos(theta) * ring * radius, y * radius, Math.sin(theta) * ring * radius]);
  }
  function scaledNodes(span) {
    return nodes.map((node) => [node[0] * span, node[1] * span, node[2] * span]);
  }

  function rotate(point, yaw, pitch) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = point[0] * cy + point[2] * sy;
    const z1 = -point[0] * sy + point[2] * cy;
    const y1 = point[1] * cp - z1 * sp;
    const z2 = point[1] * sp + z1 * cp;
    return [x1, y1, z2];
  }

  function project(point, cx, cy) {
    const depth = point[2] + 520;
    const scale = 360 / Math.max(depth, 40);
    return [cx + point[0] * scale, cy + point[1] * scale, scale, depth];
  }

  function label(text) {
    ctx.fillStyle = "rgba(236,214,164,0.92)";
    ctx.font = "16px Source Sans 3, sans-serif";
    ctx.fillText(text, 18, 28);
  }

  function draw(time) {
    if (!alive) return;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const t = time / 1000;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#071018";
    ctx.fillRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2 + 6;

    if (kind === "lattice") {
      const span = Math.min(w * 0.34, h * 0.52);
      const projected = scaledNodes(span).map((node) => project(rotate(node, t * 0.55, 0.4), cx, cy));
      ctx.strokeStyle = "rgba(228,196,138,0.55)";
      ctx.lineWidth = 1;
      projected.forEach((p, i) => {
        const q = projected[(i + 7) % projected.length];
        ctx.beginPath();
        ctx.moveTo(p[0], p[1]);
        ctx.lineTo(q[0], q[1]);
        ctx.stroke();
        const phase = (t * 0.6 + i * 0.1) % 1;
        ctx.fillStyle = "#f0d08a";
        ctx.beginPath();
        ctx.arc(p[0] + (q[0] - p[0]) * phase, p[1] + (q[1] - p[1]) * phase, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });
      projected
        .slice()
        .sort((a, b) => b[3] - a[3])
        .forEach((p) => {
          const r = Math.max(3, 7 * p[2]);
          ctx.beginPath();
          ctx.fillStyle = "#7fd0d6";
          ctx.arc(p[0], p[1], r, 0, Math.PI * 2);
          ctx.fill();
        });
      label(pt ? "A matriz gira. Esferas = estados. Fios = acoplamentos." : "The matrix rotates. Spheres are states. Threads are couplings.");
    } else if (kind === "helix") {
      const left = [];
      const right = [];
      for (let i = 0; i < 48; i++) {
        const u = i / 47;
        const ang = u * Math.PI * 5 + t * 1.1;
        const z = (u - 0.5) * 220;
        left.push(project(rotate([Math.cos(ang) * 46, Math.sin(ang) * 46, z], 0.6, 0.4), cx, cy));
        right.push(project(rotate([Math.cos(ang + Math.PI) * 46, Math.sin(ang + Math.PI) * 46, z], 0.6, 0.4), cx, cy));
      }
      ctx.lineWidth = 3;
      for (let i = 0; i < left.length - 1; i++) {
        ctx.strokeStyle = "#7fd0d6";
        ctx.beginPath();
        ctx.moveTo(left[i][0], left[i][1]);
        ctx.lineTo(left[i + 1][0], left[i + 1][1]);
        ctx.stroke();
        ctx.strokeStyle = "#e4c48a";
        ctx.beginPath();
        ctx.moveTo(right[i][0], right[i][1]);
        ctx.lineTo(right[i + 1][0], right[i + 1][1]);
        ctx.stroke();
      }
      label(pt ? "A hélice gira e mostra a forma dobrada." : "The helix rotates and shows the folded form.");
    } else if (kind === "shells") {
      for (let shell = 0; shell < 4; shell++) {
        const radius = 36 + shell * 28;
        ctx.strokeStyle = shell === 0 ? "#e4c48a" : "rgba(127,208,214,0.7)";
        ctx.beginPath();
        for (let i = 0; i <= 64; i++) {
          const ang = (i / 64) * Math.PI * 2 + t * (0.4 + shell * 0.1);
          const x = cx + Math.cos(ang) * radius;
          const y = cy + Math.sin(ang) * radius * 0.42;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.fillStyle = "#e4c48a";
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.fill();
      label(pt ? "Cascas externas: dimensão n. Núcleo: espaço 3." : "Outer shells: dimension n. Core: space 3.");
    } else if (kind === "phase" || kind === "wave") {
      const lock = kind === "phase" ? Math.min(1, (t % 8) / 5) : 0.2;
      for (let band = 0; band < 2; band++) {
        ctx.beginPath();
        ctx.strokeStyle = band === 0 ? "#e4c48a" : "#7fd0d6";
        ctx.lineWidth = 2;
        for (let x = 16; x < w - 16; x += 4) {
          const drift = kind === "phase" ? (1 - lock) * (band === 0 ? -28 : 28) : 0;
          const y = cy + drift + Math.sin(x / 42 + t * 2 + band * (1 - lock) * 2) * 26;
          if (x === 16) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      label(kind === "phase"
        ? (lock > 0.85 ? (pt ? "Fase coerente." : "Coherent phase.") : (pt ? "Fase aberta, ainda sem travar." : "Open phase, not yet locked."))
        : (pt ? "Onda de ordem antes da matéria." : "Wave of order before matter."));
    } else if (kind === "clock" || kind === "trace") {
      const channels = kind === "clock" ? 4 : 5;
      const narrow = w < 640;
      const plotRight = kind === "clock" && !narrow ? w * 0.48 : w - 24;
      const top = 64;
      const span = kind === "clock" && narrow ? h * 0.52 : h - 100;
      for (let ch = 0; ch < channels; ch++) {
        ctx.beginPath();
        ctx.strokeStyle = "#7fd0d6";
        ctx.lineWidth = 2;
        const base = top + (ch + 0.5) * (span / channels);
        for (let x = 24; x < plotRight; x += 3) {
          const sample = t * 2.2 + (plotRight - x) / 50;
          const y = base + Math.sin(sample * (1.4 + ch * 0.2) + ch) * Math.min(16, span / channels / 3);
          if (x === 24) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      if (kind === "clock") {
        const ms = Math.floor(t * 1000) % 1000;
        const sec = Math.floor(t) % 60;
        const clockX = narrow ? 24 : w * 0.54;
        const clockY = narrow ? h - 78 : 78;
        ctx.fillStyle = "#e4c48a";
        ctx.font = "22px Source Sans 3, sans-serif";
        ctx.fillText(`00:00:${String(sec).padStart(2, "0")}.${String(ms).padStart(3, "0")}`, clockX, clockY);
        const bitSize = narrow ? 18 : 26;
        const gap = 8;
        const cols = narrow ? 8 : 6;
        const originX = narrow ? 24 : w * 0.54;
        const originY = narrow ? h - 58 : 110;
        for (let i = 0; i < 12; i++) {
          const bit = ((Math.floor(t * 8) + i) * 2654435761 >>> 13) & 1;
          const col = i % cols;
          const row = Math.floor(i / cols);
          const x = originX + col * (bitSize + gap);
          if (x + bitSize > w - 16) continue;
          ctx.fillStyle = bit ? "#e4c48a" : "#34505c";
          ctx.fillRect(x, originY + row * (bitSize + gap), bitSize, bitSize);
        }
        label(pt ? "EEG à esquerda, QRNG à direita, mesmo relógio." : "EEG on the left, QRNG on the right, same clock.");
      } else {
        label(pt ? "Traço de EEG: atividade elétrica cerebral." : "EEG trace: brain electrical activity.");
      }
    } else if (kind === "chain") {
      const count = 7;
      const xs = Array.from({ length: count }, (_, i) => 40 + i * ((w - 80) / (count - 1)));
      ctx.strokeStyle = "rgba(127,208,214,0.7)";
      for (let i = 0; i < count - 1; i++) {
        ctx.beginPath();
        ctx.arc((xs[i] + xs[i + 1]) / 2, cy, (xs[i + 1] - xs[i]) / 2, Math.PI, 0);
        ctx.stroke();
      }
      xs.forEach((x) => {
        ctx.fillStyle = "#7fd0d6";
        ctx.beginPath();
        ctx.arc(x, cy, 8, 0, Math.PI * 2);
        ctx.fill();
      });
      const step = t * 1.3;
      const i = Math.floor(step) % count;
      const frac = step % 1;
      const x = xs[i] + (xs[Math.min(i + 1, count - 1)] - xs[i]) * frac;
      ctx.fillStyle = "#e4c48a";
      ctx.beginPath();
      ctx.arc(x, cy - 36, 6, 0, Math.PI * 2);
      ctx.fill();
      label(pt ? "O estado percorre o kernel P₀." : "The state travels the P₀ kernel.");
    } else if (kind === "braid") {
      for (let strand = 0; strand < 3; strand++) {
        ctx.beginPath();
        ctx.strokeStyle = strand === 2 ? "#e4c48a" : "#7fd0d6";
        for (let x = 20; x < w - 20; x += 4) {
          const sep = Math.max(0, 1 - x / (w * 0.55));
          const y = cy + Math.sin(x / 36 + t * 2 + strand) * (12 + sep * 28) + (strand - 1) * sep * 22;
          if (x === 20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      label(pt ? "Partes separadas à esquerda; ganho conjunto à direita." : "Separate parts on the left; joint gain on the right.");
    } else if (kind === "bias") {
      const bias = (Math.sin(t * 0.6) + 1) / 2;
      for (let i = 0; i < 70; i++) {
        const x = (i * 47 + t * (18 + bias * 30)) % w;
        const y = 50 + ((i * 29) % (h - 80));
        ctx.fillStyle = bias > 0.5 ? "#e4c48a" : "#7fd0d6";
        ctx.fillRect(x, y, 4, 4);
      }
      label(bias < 0.45 ? "H0 · ε = 0" : (pt ? "O campo ganha um viés relativo a P₀." : "The field gains a bias relative to P₀."));
    } else if (kind === "spray") {
      for (let i = 0; i < 40; i++) {
        const age = (t * 0.7 + i * 0.08) % 1.4;
        const x = w * 0.28 + age * 220;
        const y = cy + Math.sin(i * 1.7) * age * 70;
        ctx.fillStyle = "#7fd0d6";
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      label(pt ? "Fluxo aleatório: baseline, não prova de seleção." : "Random stream: a baseline, not a proof of selection.");
    } else if (kind === "flow") {
      for (let i = 0; i < 9; i++) {
        const x = ((t * 80 + i * 70) % (w + 40)) - 20;
        const y = cy + Math.sin(i + t) * 28;
        ctx.strokeStyle = i % 2 ? "#e4c48a" : "#7fd0d6";
        ctx.beginPath();
        ctx.moveTo(x - 26, y);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = ctx.strokeStyle;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      label(pt ? "O fluxo percorre o domínio." : "The flow travels through the domain.");
    } else if (kind === "spiral") {
      ctx.beginPath();
      ctx.strokeStyle = "#7fd0d6";
      for (let i = 0; i < 180; i++) {
        const u = i / 179;
        const ang = u * Math.PI * 7 + t * 0.7;
        const rad = 12 + u * Math.min(w, h) * 0.32;
        const x = cx + Math.cos(ang) * rad;
        const y = cy + Math.sin(ang) * rad * 0.7;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      label(pt ? "O estado percorre a espiral no tempo." : "The state travels the spiral through time.");
    } else if (kind === "project") {
      ctx.fillStyle = "rgba(127,208,214,0.25)";
      ctx.fillRect(30, 50, w * 0.55, h - 90);
      ctx.fillStyle = "#e4c48a";
      ctx.fillRect(w - 48, 50, 8, h - 90);
      for (let i = 0; i < 10; i++) {
        const phase = (t * 0.35 + i / 10) % 1;
        ctx.fillStyle = "#f0d08a";
        ctx.beginPath();
        ctx.arc(50 + phase * (w - 110), cy + Math.sin(i + t) * 30, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      label(pt ? "A luz sai do volume e chega à borda." : "Light leaves the volume and reaches the boundary.");
    } else {
      const pulse = 28 + Math.sin(t * 1.6) * 8;
      ctx.strokeStyle = "#e4c48a";
      ctx.beginPath();
      ctx.arc(cx, cy, pulse + 36, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "rgba(127,208,214,0.85)";
      ctx.beginPath();
      ctx.arc(cx, cy, pulse, 0, Math.PI * 2);
      ctx.fill();
      label(pt ? "A cena mantém a forma enquanto a luz pulsa." : "The scene holds its form while the light pulses.");
    }

    if (!reduce) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
};
