(function () {
  const TEAL = 0x7fd0d6;
  const GOLD = 0xe4c48a;
  const CYCLE = 9;

  function pt() {
    return (localStorage.getItem("cdr-lang") || "pt") === "pt";
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function smooth(value) {
    const x = clamp(value, 0, 1);
    return x * x * (3 - 2 * x);
  }

  function stageOf(t) {
    if (t < 2) return 0;
    if (t < 5) return 1;
    if (t < 8) return 2;
    return 3;
  }

  function glass(color, opacity) {
    return new THREE.MeshPhysicalMaterial({
      color,
      metalness: 0.08,
      roughness: 0.18,
      transparent: true,
      opacity,
      transmission: 0.35,
      thickness: 0.4,
      side: THREE.DoubleSide
    });
  }

  function edge(color) {
    return new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.9 });
  }

  function framed(geometry, color, opacity) {
    const group = new THREE.Group();
    group.add(new THREE.Mesh(geometry, glass(color, opacity)));
    group.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry), edge(color === TEAL ? GOLD : TEAL)));
    return group;
  }

  function shell() {
    return framed(new THREE.SphereGeometry(0.42, 18, 12, 0, Math.PI * 1.15, 0, Math.PI * 0.72), TEAL, 0.42);
  }

  function sail() {
    const geometry = new THREE.PlaneGeometry(0.7, 0.46, 1, 1);
    geometry.rotateX(-0.4);
    return framed(geometry, TEAL, 0.38);
  }

  function frame() {
    const group = new THREE.Group();
    const material = edge(GOLD);
    const points = [
      new THREE.Vector3(-0.32, -0.22, 0),
      new THREE.Vector3(0.34, -0.18, 0.08),
      new THREE.Vector3(0.28, 0.3, -0.04),
      new THREE.Vector3(-0.26, 0.24, 0.06)
    ];
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points.concat([points[0]])), material));
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([points[0], points[2]]), material));
    return group;
  }

  function arc() {
    const curve = new THREE.EllipseCurve(0, 0, 0.38, 0.22, 0.2, Math.PI * 1.35, false, 0);
    const points = curve.getPoints(24).map((point) => new THREE.Vector3(point.x, point.y, 0));
    const group = new THREE.Group();
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), edge(TEAL)));
    return group;
  }

  function wedge() {
    return framed(new THREE.ConeGeometry(0.28, 0.62, 3, 1, true), GOLD, 0.34);
  }

  function ribbon() {
    const geometry = new THREE.CylinderGeometry(0.28, 0.28, 0.62, 16, 1, true, 0.2, Math.PI * 1.1);
    return framed(geometry, TEAL, 0.36);
  }

  const MAKERS = [shell, sail, frame, arc, wedge, ribbon];

  function architecture() {
    const group = new THREE.Group();
    const specs = [
      [new THREE.PlaneGeometry(1.7, 1.05), [0, 0.05, -0.15], [0.05, 0, 0]],
      [new THREE.PlaneGeometry(0.85, 1.2), [-0.85, 0.0, 0.05], [0.02, -0.7, 0]],
      [new THREE.PlaneGeometry(0.85, 1.2), [0.85, 0.0, 0.05], [-0.02, 0.7, 0]],
      [new THREE.PlaneGeometry(1.55, 0.08), [0, 0.58, 0.02], [0, 0, 0]],
      [new THREE.PlaneGeometry(1.55, 0.08), [0, -0.52, 0.02], [0, 0, 0]],
      [new THREE.PlaneGeometry(0.08, 1.15), [-0.78, 0.02, 0.02], [0, 0, 0]],
      [new THREE.PlaneGeometry(0.08, 1.15), [0.78, 0.02, 0.02], [0, 0, 0]]
    ];
    specs.forEach(([geometry, position, rotation]) => {
      const piece = framed(geometry, TEAL, 0.28);
      piece.position.set(...position);
      piece.rotation.set(...rotation);
      group.add(piece);
    });
    return group;
  }

  window.startProjecaoSim = function startProjecaoSim() {
    const canvas = document.getElementById("term-sim");
    if (!canvas || !window.THREE) return;
    if (window.stopTermSimExtra) window.stopTermSimExtra();

    const section = canvas.parentElement;
    section.classList.add("sim-stage-host");
    let overlay = section.querySelector(".sim-stages");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "sim-stages";
      section.appendChild(overlay);
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = canvas.clientWidth < 520;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: false });
    renderer.setClearColor(0x071018, 1);
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x071018, 8, 16);
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
    camera.position.set(0, 0.05, mobile ? 5.4 : 4.3);
    camera.lookAt(0, -0.15, 0);

    scene.add(new THREE.AmbientLight(0x9eb7c4, 0.55));
    const key = new THREE.DirectionalLight(0xffe6c2, 1.15);
    key.position.set(2.4, 3.2, 4);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x7fd0d6, 0.45);
    fill.position.set(-3, 1.2, 2);
    scene.add(fill);

    const count = mobile ? 6 : 9;
    const forms = [];
    for (let i = 0; i < count; i++) {
      const form = MAKERS[i % MAKERS.length]();
      const columns = mobile ? 3 : 5;
      const home = new THREE.Vector3(
        (i % columns - (columns - 1) / 2) * (mobile ? 1.05 : 1.45),
        -1.15 + Math.floor(i / columns) * (mobile ? 0.85 : 0.95),
        ((i * 0.37) % 1.2) - 0.45
      );
      form.scale.setScalar(mobile ? 1.15 : 1.35);
      form.position.copy(home);
      form.userData.home = home.clone();
      form.userData.spin = 0.35 + (i % 4) * 0.12;
      form.userData.phase = i * 0.7;
      form.userData.joins = mobile ? (i === 1 || i === 2 || i === 4) : (i >= 2 && i <= 6);
      scene.add(form);
      forms.push(form);
    }

    const center = architecture();
    center.position.set(0.15, 0.05, 0);
    center.scale.setScalar(0.001);
    scene.add(center);

    const links = [];
    const joiners = forms.filter((form) => form.userData.joins);
    for (let i = 0; i < joiners.length; i++) {
      const line = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.012, 1, 6),
        new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0 })
      );
      scene.add(line);
      links.push({ line, a: joiners[i], b: center });
    }

    let alive = true;
    let paused = false;
    let last = 0;
    let simTime = reduce ? 6.4 : 0;

    function fit() {
      const width = canvas.clientWidth || 640;
      const height = canvas.clientHeight || 280;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    }

    function place(time) {
      const cycle = time % CYCLE;
      const organize = cycle < 2 ? 0 : cycle < 5 ? smooth((cycle - 2) / 3) : cycle < 8 ? 1 : 1 - smooth((cycle - 8) / 1);
      const appear = cycle < 5 ? 0 : cycle < 8 ? smooth((cycle - 5) / 2.2) : 1 - smooth((cycle - 8) / 1);
      forms.forEach((form, index) => {
        const home = form.userData.home;
        const drift = Math.sin(time * form.userData.spin + form.userData.phase);
        const target = form.userData.joins
          ? new THREE.Vector3((index - 2) * 0.38, -0.2 + (index % 2) * 0.16, 0)
          : new THREE.Vector3(home.x * 1.15, home.y, home.z);
        form.position.lerpVectors(home, target, form.userData.joins ? organize * 0.78 : 0);
        form.position.x += drift * 0.12 * (1 - organize * 0.55);
        form.position.y += Math.cos(time * 0.7 + form.userData.phase) * 0.1 * (1 - organize * 0.4);
        form.rotation.y = time * form.userData.spin * 0.55;
        form.rotation.x = 0.25 + drift * 0.16;
        const fade = form.userData.joins ? 1 - appear * 0.85 : 1;
        form.scale.setScalar((mobile ? 1.15 : 1.35) * Math.max(0.2, fade));
        form.visible = fade > 0.22;
      });
      center.position.set(0, mobile ? -0.55 : -0.28, 0);
      center.scale.setScalar(0.001 + appear * (mobile ? 0.78 : 1.15));
      center.rotation.y = Math.sin(time * 0.25) * 0.18;
      links.forEach((link) => {
        const start = link.a.position;
        const end = link.b.position;
        const direction = new THREE.Vector3().subVectors(end, start);
        const length = Math.max(direction.length(), 0.001);
        link.line.position.copy(start).add(end).multiplyScalar(0.5);
        link.line.scale.set(1, length, 1);
        link.line.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
        link.line.material.opacity = organize * (1 - appear * 0.25) * 0.95;
        link.line.visible = link.a.visible && organize > 0.2 && appear < 0.85;
      });
      const stage = stageOf(cycle);
      const labels = pt()
        ? ["1. Possibilidades", "2. Organização projetiva", "3. Configuração pré-manifesta"]
        : ["1. Possibilities", "2. Projective organization", "3. Pre-manifest configuration"];
      const note = pt()
        ? "Representação conceitual: a projeção organiza possibilidades. Não vira matéria."
        : "Conceptual representation: projection organizes possibilities. It does not become matter.";
      overlay.innerHTML = labels.map((label, index) => {
        const active = stage === index || (stage === 3 && index === 0);
        return `<span class="${active ? "active" : ""}">${label}</span>`;
      }).join("") + `<small>${note}</small>`;
    }

    function frame(now) {
      if (!alive) return;
      if (!paused) {
        if (last) simTime += (now - last) / 1000;
        last = now;
      } else {
        last = now;
      }
      fit();
      overlay.style.top = `${canvas.offsetTop + 10}px`;
      place(simTime);
      renderer.render(scene, camera);
      if (!reduce) requestAnimationFrame(frame);
    }

    window.stopTermSimExtra = () => {
      alive = false;
      renderer.dispose();
      if (overlay) overlay.remove();
    };
    window.setTermSimPaused = (value) => { paused = value; };
    fit();
    requestAnimationFrame(frame);
  };
})();
