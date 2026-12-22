(function () {
  const TEAL = 0x7fd0d6;
  const GOLD = 0xe4c48a;
  const CYCLE = 9.5;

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
      metalness: 0.02,
      roughness: 0.18,
      transparent: true,
      opacity,
      transmission: 0.55,
      thickness: 0.28,
      side: THREE.DoubleSide
    });
  }

  function edge(color, opacity) {
    return new THREE.LineBasicMaterial({ color, transparent: true, opacity: opacity == null ? 0.95 : opacity });
  }

  function framed(geometry, color, opacity) {
    const group = new THREE.Group();
    group.add(new THREE.Mesh(geometry, glass(color, opacity)));
    group.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry), edge(GOLD)));
    return group;
  }

  function openShell() {
    return framed(new THREE.SphereGeometry(0.42, 18, 12, 0.15, Math.PI * 1.15, 0.2, Math.PI * 0.72), TEAL, 0.36);
  }

  function sail() {
    return framed(new THREE.PlaneGeometry(0.78, 0.5), TEAL, 0.34);
  }

  function wall() {
    return framed(new THREE.PlaneGeometry(0.7, 1.05), TEAL, 0.3);
  }

  function rear() {
    return framed(new THREE.PlaneGeometry(1.15, 0.92), GOLD, 0.26);
  }

  function linearFrame() {
    const group = new THREE.Group();
    const material = edge(GOLD);
    const points = [
      new THREE.Vector3(-0.42, -0.28, 0),
      new THREE.Vector3(0.42, -0.28, 0),
      new THREE.Vector3(0.42, 0.28, 0),
      new THREE.Vector3(-0.42, 0.28, 0)
    ];
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points.concat([points[0]])), material));
    return group;
  }

  function arc() {
    const curve = new THREE.EllipseCurve(0, 0, 0.62, 0.34, 0.08, Math.PI - 0.08, false, 0);
    const points = curve.getPoints(32).map((point) => new THREE.Vector3(point.x, point.y, 0));
    const group = new THREE.Group();
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), edge(TEAL)));
    group.add(new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 32, 0.018, 6, false),
      glass(TEAL, 0.4)
    ));
    return group;
  }

  function openWedge() {
    return framed(new THREE.ConeGeometry(0.28, 0.62, 3, 1, true), GOLD, 0.32);
  }

  function ribbon() {
    return framed(new THREE.CylinderGeometry(0.16, 0.16, 0.92, 16, 1, true), TEAL, 0.34);
  }

  function foldedPlane() {
    const geometry = new THREE.PlaneGeometry(0.7, 1.05);
    return framed(geometry, GOLD, 0.28);
  }

  function incompleteRing() {
    const group = new THREE.Group();
    group.add(new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.028, 8, 28, Math.PI * 1.4),
      glass(TEAL, 0.42)
    ));
    return group;
  }

  const FORMS = [
    { make: wall, home: [-3.15, 0.95, 0.35], homeRot: [0.4, 0.7, 0.2], joins: true, slot: [-1.2, 0.06, 0.18], slotRot: [0, 0.55, 0] },
    { make: foldedPlane, home: [3.05, 0.85, -0.25], homeRot: [-0.3, -0.55, 0.15], joins: true, slot: [1.2, 0.06, 0.18], slotRot: [0, -0.55, 0] },
    { make: rear, home: [-2.05, -1.05, -0.4], homeRot: [0.55, 0.25, -0.2], joins: true, slot: [0, 0.04, -0.72], slotRot: [0.02, 0, 0] },
    { make: arc, home: [-0.55, 1.25, 0.2], homeRot: [0.2, 0.4, 0.3], joins: true, slot: [0, 0.72, 0.08], slotRot: [0, 0, 0] },
    { make: linearFrame, home: [1.85, -1.05, 0.3], homeRot: [0.35, -0.4, 0.25], joins: true, slot: [0, 0.02, 0.78], slotRot: [0, 0, 0] },
    { make: ribbon, home: [0.55, -1.2, 0.15], homeRot: [0.8, 0.2, 0.4], joins: true, slot: [0, -0.04, 0.02], slotRot: [0, 0, 0] },
    { make: openShell, home: [-3.25, -0.15, -0.15], homeRot: [0.35, 0.5, 0.1], joins: false, slot: [-3.25, -0.15, -0.15], slotRot: [0.35, 0.5, 0.1] },
    { make: incompleteRing, home: [3.3, -0.05, 0.2], homeRot: [0.5, -0.35, 0.25], joins: false, slot: [3.3, -0.05, 0.2], slotRot: [0.5, -0.35, 0.25] },
    { make: openWedge, home: [2.55, 1.15, 0.35], homeRot: [-0.2, 0.45, 0.15], joins: false, slot: [2.55, 1.15, 0.35], slotRot: [-0.2, 0.45, 0.15] },
    { make: sail, home: [-2.45, -1.2, 0.25], homeRot: [0.6, -0.3, 0.2], joins: false, slot: [-2.45, -1.2, 0.25], slotRot: [0.6, -0.3, 0.2] }
  ];

  const PAIRS = [[0, 3], [3, 1], [0, 2], [1, 2], [0, 4], [1, 4], [4, 5], [2, 5]];

  const CONTOUR = [
    [[-1.2, -0.48, 0.18], [1.2, -0.48, 0.18]],
    [[-1.2, 0.55, 0.18], [-0.55, 0.7, 0.08]],
    [[1.2, 0.55, 0.18], [0.55, 0.7, 0.08]],
    [[-1.2, -0.48, 0.18], [-1.2, -0.48, -0.72]],
    [[1.2, -0.48, 0.18], [1.2, -0.48, -0.72]],
    [[-1.2, 0.55, -0.72], [1.2, 0.55, -0.72]],
    [[-1.2, -0.48, -0.72], [1.2, -0.48, -0.72]]
  ];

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
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
    camera.position.set(0.05, mobile ? 0.05 : 0.15, mobile ? 8.3 : 7.15);
    camera.lookAt(0, mobile ? 0.42 : 0.0, 0);

    scene.add(new THREE.AmbientLight(0xb7c6ce, 0.7));
    const key = new THREE.DirectionalLight(0xffe6c2, 1.1);
    key.position.set(2.4, 3.2, 4.2);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x7fd0d6, 0.45);
    fill.position.set(-3.2, 1.1, 2.2);
    scene.add(fill);

    const spread = mobile ? 0.62 : 1;
    const chosen = mobile ? FORMS.filter((_, index) => index !== 8 && index !== 9) : FORMS;
    const forms = chosen.map((spec, index) => {
      const form = spec.make();
      const home = new THREE.Vector3(...spec.home).multiplyScalar(spread);
      const slot = new THREE.Vector3(...spec.slot).multiplyScalar(mobile ? 0.68 : 1);
      form.position.copy(home);
      form.rotation.set(...spec.homeRot);
      form.userData = {
        home,
        slot,
        homeQuat: new THREE.Quaternion().setFromEuler(new THREE.Euler(...spec.homeRot)),
        slotQuat: new THREE.Quaternion().setFromEuler(new THREE.Euler(...spec.slotRot)),
        joins: spec.joins,
        spin: 0.18 + (index % 5) * 0.05,
        phase: index * 0.9,
        homeRot: spec.homeRot
      };
      scene.add(form);
      return form;
    });

    const links = [];
    PAIRS.forEach(([a, b]) => {
      if (!forms[a] || !forms[b] || !forms[a].userData.joins || !forms[b].userData.joins) return;
      const line = new THREE.Mesh(
        new THREE.CylinderGeometry(0.016, 0.016, 1, 6),
        new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0 })
      );
      scene.add(line);
      links.push({ line, a: forms[a], b: forms[b] });
    });

    const contours = CONTOUR.map(([a, b]) => {
      const start = new THREE.Vector3(...a).multiplyScalar(mobile ? 0.68 : 1);
      const end = new THREE.Vector3(...b).multiplyScalar(mobile ? 0.68 : 1);
      const direction = new THREE.Vector3().subVectors(end, start);
      const line = new THREE.Mesh(
        new THREE.CylinderGeometry(0.02, 0.02, Math.max(direction.length(), 0.001), 6),
        new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0 })
      );
      line.position.copy(start).add(end).multiplyScalar(0.5);
      line.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.clone().normalize());
      line.visible = false;
      scene.add(line);
      return line;
    });

    let alive = true;
    let paused = false;
    let last = 0;
    let simTime = reduce ? 6.5 : 0;
    const scratch = new THREE.Quaternion();

    function fit() {
      const width = canvas.clientWidth || 640;
      const height = canvas.clientHeight || 280;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    }

    function placeLink(link, opacity) {
      const start = link.a.position;
      const end = link.b.position;
      const direction = new THREE.Vector3().subVectors(end, start);
      const length = Math.max(direction.length(), 0.001);
      link.line.position.copy(start).add(end).multiplyScalar(0.5);
      link.line.scale.set(1, length, 1);
      link.line.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
      link.line.material.opacity = opacity;
      link.line.visible = opacity > 0.04;
    }

    function place(time) {
      const cycle = time % CYCLE;
      const organize = cycle < 2 ? 0 : cycle < 5 ? smooth((cycle - 2) / 3) : cycle < 8 ? 1 : 1 - smooth((cycle - 8) / 1.5);
      const settle = cycle < 5 ? 0 : cycle < 8 ? smooth((cycle - 5) / 2.2) : 1 - smooth((cycle - 8) / 1.5);
      forms.forEach((form) => {
        const data = form.userData;
        const drift = Math.sin(time * data.spin + data.phase);
        const sway = Math.cos(time * (data.spin * 0.7) + data.phase);
        if (data.joins) {
          form.position.lerpVectors(data.home, data.slot, organize);
          form.position.x += drift * 0.09 * (1 - organize);
          form.position.y += sway * 0.07 * (1 - organize);
          scratch.copy(data.homeQuat).slerp(data.slotQuat, organize);
          form.quaternion.copy(scratch);
          form.rotateY(time * data.spin * 0.22 * (1 - organize));
          form.rotateX(drift * 0.08 * (1 - organize));
        } else {
          form.position.copy(data.home);
          form.position.x += drift * 0.12;
          form.position.y += sway * 0.09;
          form.rotation.set(
            data.homeRot[0] + drift * 0.12,
            data.homeRot[1] + time * data.spin * 0.28,
            data.homeRot[2]
          );
        }
        form.scale.setScalar(mobile ? 0.88 : 1.12);
        form.visible = true;
      });
      links.forEach((link) => {
        placeLink(link, organize * (1 - settle * 0.82) * 0.92);
      });
      contours.forEach((line) => {
        line.material.opacity = settle * 0.95;
        line.visible = settle > 0.04;
      });
      const stage = stageOf(cycle);
      const labels = pt()
        ? ["Possibilidades.", "Organização projetiva.", "Configuração pré-manifesta."]
        : ["Possibilities.", "Projective organization.", "Pre-manifest configuration."];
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
