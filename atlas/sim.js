let stopTermSim = null;
let stopHomeSim = null;

function simLang() {
  return (localStorage.getItem("cdr-lang") || "pt") === "pt";
}

function fitCanvas(canvas, ctx) {
  canvas.width = canvas.clientWidth * devicePixelRatio;
  canvas.height = canvas.clientHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

function paintLabel(ctx, text) {
  ctx.fillStyle = "rgba(236,214,164,0.95)";
  ctx.font = "16px sans-serif";
  ctx.fillText(text, 18, 28);
}

window.startHomeSim = function startHomeSim() {
  if (stopHomeSim) stopHomeSim();
  const canvas = document.getElementById("home-sim");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pt = simLang();
  let alive = true;
  stopHomeSim = () => { alive = false; };
  fitCanvas(canvas, ctx);
  const stages = pt
    ? [
        ["PODIUA", "I₀ fundamenta. Não é campo nem onda."],
        ["TSQP", "A fase e a matriz são proposta teórica."],
        ["CDR", "O kernel testa o que resta além de Markov."],
        ["Limite", "EEG e QRNG ainda precisam do mesmo relógio."]
      ]
    : [
        ["PODIUA", "I₀ grounds. It is not a field or a wave."],
        ["TSQP", "Phase and matrix are a theoretical proposal."],
        ["CDR", "The kernel tests what remains beyond Markov."],
        ["Limit", "EEG and QRNG still need the same clock."]
      ];

  function draw(time) {
    if (!alive) return;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const t = time / 1000;
    const stage = Math.floor(t / 4) % 4;
    const local = t % 4;
    ctx.fillStyle = "#071018";
    ctx.fillRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2 + 8;

    if (stage === 0) {
      for (let i = 0; i < 70; i++) {
        const order = Math.min(1, local / 2.4);
        const x = 30 + ((i * 47) % (w - 60));
        const noise = Math.sin(i * 1.7 + t * 3) * 40 * (1 - order);
        const y = cy + Math.sin(x / 46 + t) * 28 * order + noise;
        ctx.fillStyle = order > 0.7 ? "#e4c48a" : "#7fd0d6";
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (stage === 1) {
      for (let i = 0; i < 36; i++) {
        const ang = (i / 36) * Math.PI * 2 + t * 0.6;
        const rad = 40 + (i % 5) * 16;
        const x = cx + Math.cos(ang) * rad * 1.5;
        const y = cy + Math.sin(ang) * rad * 0.7;
        ctx.fillStyle = "#7fd0d6";
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
        const j = (i + 5) % 36;
        const ang2 = (j / 36) * Math.PI * 2 + t * 0.6;
        const rad2 = 40 + (j % 5) * 16;
        ctx.strokeStyle = "rgba(228,196,138,0.45)";
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(cx + Math.cos(ang2) * rad2 * 1.5, cy + Math.sin(ang2) * rad2 * 0.7);
        ctx.stroke();
      }
    } else if (stage === 2) {
      for (let i = 0; i < 6; i++) {
        const x = 50 + i * ((w - 100) / 5);
        ctx.fillStyle = "#7fd0d6";
        ctx.beginPath();
        ctx.arc(x, cy, 9, 0, Math.PI * 2);
        ctx.fill();
        if (i) {
          ctx.strokeStyle = "rgba(127,208,214,0.7)";
          ctx.beginPath();
          ctx.arc((x + 50 + (i - 1) * ((w - 100) / 5)) / 2, cy, Math.max(1, ((w - 100) / 5) / 2), Math.PI, 0);
          ctx.stroke();
        }
      }
      const walk = (local / 4) * 5;
      const i = Math.min(4, Math.floor(walk));
      const x = 50 + (i + (walk % 1)) * ((w - 100) / 5);
      ctx.fillStyle = "#e4c48a";
      ctx.beginPath();
      ctx.arc(x, cy - 34, 6, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.strokeStyle = "#7fd0d6";
      ctx.beginPath();
      for (let x = 24; x < w * 0.46; x += 4) {
        const y = cy + Math.sin(x / 18 + t * 3) * 16;
        if (x === 24) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = "#e4c48a";
      ctx.font = "20px sans-serif";
      const ms = Math.floor(t * 1000) % 1000;
      ctx.fillText(`00:00:0${Math.floor(t) % 10}.${String(ms).padStart(3, "0")}`, w * 0.52, cy - 24);
      for (let i = 0; i < 8; i++) {
        const bit = ((Math.floor(t * 6) + i) * 17) & 1;
        ctx.fillStyle = bit ? "#e4c48a" : "#34505c";
        ctx.fillRect(w * 0.52 + i * 22, cy, 16, 16);
      }
    }

    ctx.fillStyle = "#e4c48a";
    ctx.font = "22px Cormorant Garamond, serif";
    ctx.fillText(stages[stage][0], 18, h - 36);
    ctx.fillStyle = "#d5e2ee";
    ctx.font = "15px sans-serif";
    ctx.fillText(stages[stage][1], 18, h - 14);
    if (!reduce) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
};

window.startTermSim = function startTermSim(kind) {
  if (stopTermSim) stopTermSim();
  const canvas = document.getElementById("term-sim");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pt = simLang();
  let alive = true;
  let paused = false;
  let frozen = 0;
  stopTermSim = () => { alive = false; };
  window.setTermSimPaused = (value) => { paused = value; };
  fitCanvas(canvas, ctx);

  const nodes = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < 64; i++) {
    const y = 1 - (i / 63) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const radius = i < 46 ? 1 : 0.46;
    nodes.push([Math.cos(theta) * ring * radius, y * radius, Math.sin(theta) * ring * radius]);
  }

  function rotate(point, yaw, pitch) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = point[0] * cy + point[2] * sy;
    const z1 = -point[0] * sy + point[2] * cy;
    return [x1, point[1] * cp - z1 * sp, point[1] * sp + z1 * cp];
  }
  function project(point, cx, cy) {
    const depth = point[2] + 520;
    const scale = 360 / Math.max(depth, 40);
    return [cx + point[0] * scale, cy + point[1] * scale, scale, depth];
  }

  let lastTime = 0;
  let simTime = 0;
  window.setTermSimPaused = (value) => { paused = value; };

  function draw(time) {
    if (!alive) return;
    if (!paused) {
      if (lastTime) simTime += time - lastTime;
    }
    lastTime = time;
    if (paused) {
      if (!reduce) requestAnimationFrame(draw);
      return;
    }
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const t = simTime / 1000;
    ctx.fillStyle = "#071018";
    ctx.fillRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2 + 8;

    if (kind === "lattice") {
      const span = Math.min(w * 0.34, h * 0.52);
      const projected = nodes.map((node) => project(rotate(node.map((v) => v * span), t * 0.55, 0.4), cx, cy));
      ctx.strokeStyle = "rgba(228,196,138,0.55)";
      projected.forEach((p, i) => {
        const q = projected[(i + 7) % projected.length];
        ctx.beginPath();
        ctx.moveTo(p[0], p[1]);
        ctx.lineTo(q[0], q[1]);
        ctx.stroke();
      });
      projected.slice().sort((a, b) => b[3] - a[3]).forEach((p) => {
        ctx.fillStyle = "#7fd0d6";
        ctx.beginPath();
        ctx.arc(p[0], p[1], Math.max(3, 7 * p[2]), 0, Math.PI * 2);
        ctx.fill();
      });
      paintLabel(ctx, pt ? "A matriz gira. Esferas = estados. Fios = acoplamentos." : "The matrix rotates. Spheres are states. Threads are couplings.");
    } else if (kind === "wave") {
      const order = (Math.sin(t * 0.45) + 1) / 2;
      for (let i = 0; i < 90; i++) {
        const x = 24 + ((i * 53) % (w - 48));
        const loose = Math.sin(i * 2.1 + t * 2.4) * 70;
        const y = cy + loose * (1 - order) + Math.sin(x / 40 + t) * 26 * order;
        ctx.fillStyle = order > 0.55 ? "#e4c48a" : "#7fd0d6";
        ctx.beginPath();
        ctx.arc(x, y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      paintLabel(ctx, order > 0.55
        ? (pt ? "I₀: os pontos entram em ordem. Ainda não há objeto." : "I₀: the points enter order. There is still no object.")
        : (pt ? "Antes da ordem: pontos soltos, sem matéria." : "Before order: loose points, no matter."));
    } else if (kind === "veil") {
      for (let i = 0; i < 28; i++) {
        const y = 60 + (i % 14) * 22;
        const left = i < 14;
        ctx.fillStyle = left ? "#7fd0d6" : "#e4c48a";
        ctx.beginPath();
        ctx.arc(left ? 40 + (i % 4) * 16 : w - 90 + (i % 4) * 16, y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = "rgba(228,196,138,0.9)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let y = 50; y < h - 30; y += 6) {
        const x = cx + Math.sin(y / 28 + t * 2) * 10;
        if (y === 50) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      const cross = (t * 0.35) % 1;
      ctx.fillStyle = "#f6f0e6";
      ctx.beginPath();
      ctx.arc(70 + cross * (w - 140), cy, 6, 0, Math.PI * 2);
      ctx.fill();
      paintLabel(ctx, pt ? "A consciência é a interface: organiza o que atravessa." : "Consciousness is the interface: it organizes what crosses.");
    } else if (kind === "gather") {
      const lock = Math.min(1, (t % 6) / 3.2);
      const target = [];
      for (let i = 0; i < 36; i++) {
        const u = i / 35;
        target.push([80 + u * (w - 160), cy + 40 - Math.sin(u * Math.PI) * 90]);
      }
      target.forEach((goal, i) => {
        const sx = 40 + ((i * 67) % (w - 80));
        const sy = 50 + ((i * 41) % (h - 90));
        const x = sx + (goal[0] - sx) * lock;
        const y = sy + (goal[1] - sy) * lock;
        ctx.fillStyle = lock > 0.85 ? "#e4c48a" : "#7fd0d6";
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      });
      paintLabel(ctx, lock > 0.85
        ? (pt ? "Projeção: as possibilidades fecham numa cena." : "Projection: possibilities close into a scene.")
        : (pt ? "Projeção: possibilidades ainda soltas." : "Projection: possibilities still loose."));
    } else if (kind === "stable") {
      ctx.strokeStyle = "#7fd0d6";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(30, cy + 50);
      ctx.lineTo(w * 0.38, cy - 70);
      ctx.lineTo(w * 0.62, cy + 10);
      ctx.lineTo(w - 30, cy - 20);
      ctx.stroke();
      ctx.strokeStyle = "#e4c48a";
      ctx.beginPath();
      ctx.moveTo(30, cy + 70);
      for (let x = 30; x < w - 30; x += 8) ctx.lineTo(x, cy + 70 + Math.sin(x / 30 + t) * 3);
      ctx.stroke();
      ctx.strokeStyle = "rgba(127,208,214,0.85)";
      for (let row = 0; row < 4; row++) {
        ctx.beginPath();
        for (let x = 30; x < w - 30; x += 8) {
          const y = cy + 88 + row * 12 + Math.sin(x / 24 + t * 2 + row) * 4;
          if (x === 30) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      paintLabel(ctx, pt ? "Realidade: a cena treme pouco e volta a ficar coerente." : "Reality: the scene shakes a little and returns to coherence.");
    } else if (kind === "dense") {
      const grown = Math.min(1, (t % 7) / 4);
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 8; col++) {
          if ((row * 8 + col) / 40 > grown) continue;
          const x = cx - 140 + col * 40 + (row % 2) * 16;
          const y = cy - 70 + row * 36;
          ctx.strokeStyle = "#e4c48a";
          ctx.strokeRect(x, y, 22, 22);
          ctx.fillStyle = "rgba(127,208,214,0.35)";
          ctx.fillRect(x, y, 22, 22);
        }
      }
      paintLabel(ctx, pt ? "Matéria: a rede cresce e endurece." : "Matter: the lattice grows and hardens.");
    } else if (kind === "phase") {
      const lock = Math.min(1, (t % 8) / 5);
      const a1 = t * 1.6;
      const a2 = t * 1.6 + (1 - lock) * 1.8;
      [[cx - 90, a1, "#e4c48a"], [cx + 90, a2, "#7fd0d6"]].forEach(([x, ang, color]) => {
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.arc(x, cy, 46, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, cy);
        ctx.lineTo(x + Math.cos(ang) * 40, cy + Math.sin(ang) * 40);
        ctx.stroke();
      });
      const diff = Math.abs(((a2 - a1 + Math.PI) % (Math.PI * 2)) - Math.PI);
      paintLabel(ctx, lock > 0.9
        ? (pt ? "CFQ: as duas fases travaram juntas." : "CFQ: the two phases locked together.")
        : (pt ? `CFQ: diferença de fase ${diff.toFixed(2)}.` : `CFQ: phase difference ${diff.toFixed(2)}.`));
    } else if (kind === "burst") {
      const rise = Math.min(1, (t % 7) / 4);
      [["α", 0.2], ["γ", 0.45], ["κ", 0.7]].forEach(([name, slot], i) => {
        const x = 50 + i * 90;
        ctx.strokeStyle = "#7fd0d6";
        ctx.strokeRect(x, cy - 20, 28, 120);
        ctx.fillStyle = "#e4c48a";
        ctx.fillRect(x, cy + 100 - rise * 120, 28, rise * 120);
        ctx.fillStyle = "#f6f0e6";
        ctx.fillText(name, x + 6, cy - 28);
      });
      if (rise > 0.85) {
        ctx.strokeStyle = "#e4c48a";
        ctx.beginPath();
        ctx.moveTo(340, cy + 40);
        ctx.lineTo(w * 0.62, cy - 50);
        ctx.lineTo(w - 40, cy + 20);
        ctx.stroke();
      }
      paintLabel(ctx, rise > 0.85
        ? (pt ? "Φ abre a paisagem quando α, γ e κ se alinham." : "Φ opens the landscape when α, γ, and κ align.")
        : (pt ? "Φ cresce enquanto os três fatores sobem." : "Φ grows while the three factors rise."));
    } else if (kind === "figure") {
      for (let i = 0; i < 20; i++) {
        const ang = (i / 20) * Math.PI * 2 + t * 0.5;
        ctx.fillStyle = "#7fd0d6";
        ctx.beginPath();
        ctx.arc(cx + Math.cos(ang) * 120, cy + Math.sin(ang) * 50, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = "#e4c48a";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy - 36, 16, 0, Math.PI * 2);
      ctx.moveTo(cx, cy - 20);
      ctx.lineTo(cx, cy + 40);
      ctx.moveTo(cx - 28, cy);
      ctx.lineTo(cx + 28, cy);
      ctx.moveTo(cx, cy + 40);
      ctx.lineTo(cx - 18, cy + 78);
      ctx.moveTo(cx, cy + 40);
      ctx.lineTo(cx + 18, cy + 78);
      ctx.stroke();
      paintLabel(ctx, pt ? "SQP: a figura aparece projetada pela matriz." : "SQP: the figure appears as a projection of the matrix.");
    } else if (kind === "neural") {
      ctx.strokeStyle = "rgba(127,208,214,0.8)";
      ctx.beginPath();
      ctx.ellipse(cx, cy, 90, 120, 0, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const ang = t * 0.8 + i;
        const x = cx + Math.cos(ang) * (30 + (i % 4) * 12);
        const y = cy + Math.sin(ang * 1.3) * (40 + (i % 3) * 16);
        ctx.fillStyle = i < 2 ? "#e4c48a" : "#7fd0d6";
        ctx.beginPath();
        ctx.arc(x, y, i < 2 ? 5 : 4, 0, Math.PI * 2);
        ctx.fill();
      }
      paintLabel(ctx, pt ? "fMRI: atividade teal. Pontos dourados = residual pequeno." : "fMRI: teal activity. Gold points = small residual.");
    } else if (kind === "helix") {
      ctx.lineWidth = 3;
      for (let i = 0; i < 47; i++) {
        const u = i / 46;
        const ang = u * Math.PI * 5 + t * 1.1;
        const z = (u - 0.5) * 220;
        const a = project(rotate([Math.cos(ang) * 46, Math.sin(ang) * 46, z], 0.6, 0.4), cx, cy);
        const b = project(rotate([Math.cos(ang + 0.12) * 46, Math.sin(ang + 0.12) * 46, z + 5], 0.6, 0.4), cx, cy);
        ctx.strokeStyle = "#7fd0d6";
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      }
      paintLabel(ctx, pt ? "A hélice gira e mostra a forma dobrada." : "The helix rotates and shows the folded form.");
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
      paintLabel(ctx, pt ? "Cascas externas: dimensão n. Núcleo: espaço 3." : "Outer shells: dimension n. Core: space 3.");
    } else if (kind === "clock" || kind === "trace") {
      const channels = kind === "clock" ? 4 : 5;
      const narrow = w < 640;
      const plotRight = kind === "clock" && !narrow ? w * 0.48 : w - 24;
      for (let ch = 0; ch < channels; ch++) {
        ctx.beginPath();
        ctx.strokeStyle = "#7fd0d6";
        const base = 70 + ch * 48;
        for (let x = 24; x < plotRight; x += 3) {
          const y = base + Math.sin(t * 2.2 + (plotRight - x) / 40 + ch) * 12;
          if (x === 24) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      if (kind === "clock") {
        const ms = Math.floor(t * 1000) % 1000;
        ctx.fillStyle = "#e4c48a";
        ctx.font = "22px sans-serif";
        ctx.fillText(`00:00:${String(Math.floor(t) % 60).padStart(2, "0")}.${String(ms).padStart(3, "0")}`, narrow ? 24 : w * 0.54, narrow ? h - 70 : 78);
        paintLabel(ctx, pt ? "EEG à esquerda, QRNG à direita, mesmo relógio." : "EEG on the left, QRNG on the right, same clock.");
      } else {
        paintLabel(ctx, pt ? "Traço de EEG: atividade elétrica cerebral." : "EEG trace: brain electrical activity.");
      }
    } else if (kind === "chain") {
      const count = 7;
      const xs = Array.from({ length: count }, (_, i) => 40 + i * ((w - 80) / (count - 1)));
      xs.forEach((x, i) => {
        ctx.fillStyle = "#7fd0d6";
        ctx.beginPath();
        ctx.arc(x, cy, 8, 0, Math.PI * 2);
        ctx.fill();
        if (i) {
          ctx.strokeStyle = "rgba(127,208,214,0.7)";
          ctx.beginPath();
          ctx.arc((xs[i - 1] + x) / 2, cy, Math.max(1, (x - xs[i - 1]) / 2), Math.PI, 0);
          ctx.stroke();
        }
      });
      const step = t * 1.3;
      const i = Math.floor(step) % count;
      const x = xs[i] + (xs[Math.min(i + 1, count - 1)] - xs[i]) * (step % 1);
      ctx.fillStyle = "#e4c48a";
      ctx.beginPath();
      ctx.arc(x, cy - 36, 6, 0, Math.PI * 2);
      ctx.fill();
      paintLabel(ctx, pt ? "O estado percorre o kernel P₀." : "The state travels the P₀ kernel.");
    } else if (kind === "braid" || kind === "bias" || kind === "spray" || kind === "flow" || kind === "spiral" || kind === "project") {
      if (kind === "spiral") {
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
        paintLabel(ctx, pt ? "EQEP: o estado percorre a espiral no tempo." : "EQEP: the state travels the spiral through time.");
      } else if (kind === "project") {
        for (let i = 0; i < 10; i++) {
          const phase = (t * 0.35 + i / 10) % 1;
          ctx.fillStyle = "#f0d08a";
          ctx.beginPath();
          ctx.arc(50 + phase * (w - 110), cy + Math.sin(i + t) * 30, 3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = "#e4c48a";
        ctx.fillRect(w - 48, 50, 8, h - 90);
        paintLabel(ctx, pt ? "A luz sai do volume e chega à borda." : "Light leaves the volume and reaches the boundary.");
      } else if (kind === "flow") {
        for (let i = 0; i < 9; i++) {
          const x = ((t * 80 + i * 70) % (w + 40)) - 20;
          ctx.fillStyle = i % 2 ? "#e4c48a" : "#7fd0d6";
          ctx.beginPath();
          ctx.arc(x, cy + Math.sin(i + t) * 28, 5, 0, Math.PI * 2);
          ctx.fill();
        }
        paintLabel(ctx, pt ? "O fluxo percorre o domínio." : "The flow travels through the domain.");
      } else if (kind === "spray") {
        for (let i = 0; i < 40; i++) {
          const age = (t * 0.7 + i * 0.08) % 1.4;
          ctx.fillStyle = "#7fd0d6";
          ctx.beginPath();
          ctx.arc(w * 0.28 + age * 220, cy + Math.sin(i * 1.7) * age * 70, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
        paintLabel(ctx, pt ? "Fluxo aleatório: baseline, não prova de seleção." : "Random stream: a baseline, not a proof of selection.");
      } else if (kind === "bias") {
        const bias = (Math.sin(t * 0.6) + 1) / 2;
        for (let i = 0; i < 70; i++) {
          ctx.fillStyle = bias > 0.5 ? "#e4c48a" : "#7fd0d6";
          ctx.fillRect((i * 47 + t * 30) % w, 50 + ((i * 29) % (h - 80)), 4, 4);
        }
        paintLabel(ctx, bias < 0.45 ? "H0 · ε = 0" : (pt ? "O campo ganha um viés relativo a P₀." : "The field gains a bias relative to P₀."));
      } else {
        for (let strand = 0; strand < 3; strand++) {
          ctx.beginPath();
          ctx.strokeStyle = strand === 2 ? "#e4c48a" : "#7fd0d6";
          for (let x = 20; x < w - 20; x += 4) {
            const y = cy + Math.sin(x / 36 + t * 2 + strand) * 18;
            if (x === 20) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        paintLabel(ctx, pt ? "Δχ: as partes seguem e a trança marca o ganho conjunto." : "Δχ: the parts continue and the braid marks the joint gain.");
      }
    } else {
      paintLabel(ctx, pt ? "Simulação deste termo." : "Simulation of this term.");
    }

    if (!reduce) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
};
