// Three.js r180. The three studies share a set of folded leaves.
(() => {
  const canvas = document.querySelector("canvas"),
    poster = document.querySelector("#poster");
  if (
    !window.THREE ||
    !canvas.getContext("webgl2", { alpha: true, antialias: true })
  )
    return;
  const T = THREE,
    scene = new T.Scene(),
    camera = new T.OrthographicCamera(-4, 4, 4, -4, 0.1, 70);
  camera.position.z = 18;
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  const sculpture = new T.Group();
  scene.add(sculpture);
  // Studio reflection strips
  const map = document.createElement("canvas");
  map.width = 1024;
  map.height = 512;
  const ctx = map.getContext("2d"),
    g = ctx.createLinearGradient(0, 0, 0, 512);
  for (const [stop, c] of [
    [0, "#ccc"],
    [0.3, "white"],
    [0.44, "#242424"],
    [0.51, "#080808"],
    [0.52, "#aaa"],
    [0.8, "white"],
    [1, "#555"],
  ])
    g.addColorStop(stop, c);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 512);
  for (let x = 0; x < 1024; x += 256) {
    ctx.fillStyle = "#101010";
    ctx.fillRect(x, 40, 46, 370);
    ctx.fillStyle = "white";
    ctx.fillRect(x + 115, 60, 22, 300);
  }
  const env = new T.CanvasTexture(map);
  env.mapping = T.EquirectangularReflectionMapping;
  env.colorSpace = T.SRGBColorSpace;
  const chrome = new T.MeshStandardMaterial({
    metalness: 1,
    roughness: 0.13,
    envMap: env,
    envMapIntensity: 1.45,
  });
  const key = new T.DirectionalLight(0xfffdf7, 2.6);
  key.position.set(-4, 7, 4);
  scene.add(key, new T.HemisphereLight(0xffffff, 0xaaa59a, 1.5));
  function mesh(geo, mat) {
    let m = new T.Mesh(geo, mat);
    sculpture.add(m);
    return m;
  }
  const N = 68,
    thickness = 0.024,
    sheetGap = 0.041,
    pi = Math.PI,
    { sin, cos } = Math;
  // Occlusion increases toward the center of the binding.
  const geo = new T.BoxGeometry(1, 1, 1, 12, 10, 1),
    pos = geo.attributes.position,
    colors = [];
  for (let i = 0; i < pos.count; i++) {
    const edge = Math.max(Math.abs(pos.getX(i)), Math.abs(pos.getY(i))) * 2;
    const l =
      Math.abs(geo.attributes.normal.getZ(i)) < 0.5
        ? 0.96
        : 0.055 + 0.91 * edge ** 3;
    colors.push(l, l, l * 0.98);
  }
  geo.setAttribute("color", new T.BufferAttribute(new Float32Array(colors), 3));
  const paper = new T.MeshStandardMaterial({ vertexColors: true }),
    ink = new T.MeshStandardMaterial({ color: 0x171715 });
  const yellow = new T.MeshStandardMaterial({
    color: 0xffd000,
    roughness: 0.32,
  });
  const leaves = Array.from({ length: N }, (_, i) => mesh(geo, paper));
  const ball = mesh(new T.SphereGeometry(1, 64, 48), yellow),
    bead = mesh(ball.geometry, chrome);

  // Concentric rails have separate radial envelopes. All moving parts stay
  // inside the inner rail, including while the study changes.
  const wire = mesh(new T.TorusGeometry(3.88, 0.022, 10, 180), ink);
  const rim = mesh(new T.TorusGeometry(3.62, 0.055, 12, 180), chrome);
  const inner = 3.5,
    gap = 0.075;
  const axisX = new T.Vector3(),
    axisY = new T.Vector3(),
    axisZ = new T.Vector3(),
    delta = new T.Vector3();
  // Find the largest uniformly trimmed sheet clear of both spherical
  // keep-outs. Measure in the sheet's frame, before the viewing rotation.
  function fitSheet(m, w, h) {
    const p = m.position;
    axisX.set(1, 0, 0).applyQuaternion(m.quaternion);
    axisY.set(0, 1, 0).applyQuaternion(m.quaternion);
    axisZ.set(0, 0, 1).applyQuaternion(m.quaternion);
    const X = Math.abs(p.dot(axisX)),
      Y = Math.abs(p.dot(axisY)),
      Z = Math.abs(p.dot(axisZ));
    function blocks(s, k) {
      delta.subVectors(s.position, p);
      const x = Math.max(0, Math.abs(delta.dot(axisX)) - w * k);
      const y = Math.max(0, Math.abs(delta.dot(axisY)) - h * k);
      const z = Math.max(0, Math.abs(delta.dot(axisZ)) - thickness / 2);
      return x * x + y * y + z * z < (s.scale.x + gap) ** 2;
    }
    function safe(k) {
      return (
        (X + w * k) ** 2 + (Y + h * k) ** 2 + (Z + thickness / 2) ** 2 <=
          inner ** 2 &&
        !blocks(ball, k) &&
        !blocks(bead, k)
      );
    }
    if (safe(1)) return 1;
    let lo = 0,
      hi = 1;
    for (let i = 0; i < 12; i++) {
      const mid = (lo + hi) / 2;
      if (safe(mid)) lo = mid;
      else hi = mid;
    }
    return lo;
  }
  // A sheet and half the air gap on each side must fit inside its
  // angular sector. Parallel families reserve the same gap along their stack.
  const minRadius =
    (thickness * Math.cos(pi / N) + sheetGap) / (2 * Math.sin(pi / N));
  const pitchX = Math.max(4.7 / N, thickness + sheetGap);
  const pitchY = Math.max(4.5 / N, thickness + sheetGap);
  let previous;
  function assemble(t) {
    const b = Math.max(0, 1 - Math.abs(t - 1)),
      c = Math.max(0, t - 1),
      a = 1 - b - c;
    // Opposite azimuths keep the spheres apart even in transit.
    const phi = pi * (0.75 - 0.35 * b);
    function place(s, r, z, size) {
      s.position.set(r * cos(phi), r * sin(phi), z);
      s.position.clampLength(0, inner - size);
      s.scale.setScalar(size);
    }
    place(
      ball,
      0.26 * a + 2.35 * b + 2.25 * c,
      1.18 * a + 1.6 * b + 1.65 * c,
      1.06 - 0.29 * b - 0.4 * c,
    );
    place(bead, -2.6, 1.55, 0.48 + 0.24 * b);
    // Fold each family away before deploying a different set of planes.
    // Within each family leaves occupy radial sectors or parallel slices.
    const family = Math.round(t);
    leaves.forEach((m, i) => {
      const u = i / N,
        theta = 2 * pi * u;
      let w, h;
      if (family === 0) {
        const r = 2.06 + 0.18 * sin(3 * theta);
        m.position.set(r * cos(theta), r * sin(theta), 0.72 * sin(2 * theta));
        m.rotation.set(pi / 2, 0, theta, "ZXY");
        m.rotateZ(theta + 0.21 * pi);
        w = 1.325;
        h = 0.825 + 0.2 * cos(2 * theta);
      } else if (family === 1) {
        m.position.set(
          (i - (N - 1) / 2) * pitchX,
          1.36 * sin(theta),
          1.2 * cos(theta),
        );
        m.rotation.set(pi / 2, 0, pi / 2, "ZXY");
        m.rotateZ(0.6 * cos(theta));
        w = 1.625;
        h = 1.145;
      } else {
        m.position.set(
          1.45 * sin(theta),
          (i - (N - 1) / 2) * pitchY,
          1.45 * cos(theta),
        );
        m.rotation.set(pi / 2, 0, 0, "ZXY");
        m.rotateZ(theta * 1.5);
        w = 1.8;
        h = 0.825;
      }
      const radialLimit =
        family === 0
          ? (Math.hypot(m.position.x, m.position.y) - minRadius) /
            (Math.abs(cos(theta + 0.21 * pi)) * w +
              Math.abs(sin(theta + 0.21 * pi)) * h)
          : 1;
      // A travelling fold closes all sectors before changing axes.
      const phase = Math.abs(t - family) * 2;
      const wave = 0.5 + 0.5 * cos(theta + family * pi);
      const fold =
        Math.cos(
          (pi / 2) * Math.min(1, Math.max(0, (phase - 0.22 * wave) / 0.78)),
        ) ** 2;
      const k = Math.min(radialLimit, fitSheet(m, w, h)) * fold;
      m.visible = k > 0.003;
      m.scale.set(2 * w * k, 2 * h * k, thickness);
      m.material = family === 1 && i >= N / 2 ? ink : paper;
    });
    wire.rotation.set(1.22, 0.16, -0.58 + t * 0.8, "ZXY");
    rim.rotation.set(1.03, -0.24, 0.87 + t * 0.7, "ZXY");
  }
  // Place labels in the sculpture's coordinate system. Rotate the 3D
  // anchors with it and project to the overlay without rotating the lettering.
  const base = new T.Group();
  base.rotation.set(-0.26, 0.2, 0.32, "ZYX");
  const inverse = base.quaternion.clone().invert();
  const local = anchors.map(([x, y, z]) =>
    new T.Vector3(x, y, z).applyQuaternion(inverse),
  );
  let pitch = 0,
    drift = 0;
  function compose(t, yaw) {
    if (t !== previous) {
      assemble(t);
      previous = t;
    }
    const b = Math.max(0, 1 - Math.abs(t - 1)),
      a = Math.max(0, 1 - t),
      c = Math.max(0, t - 1);
    sculpture.rotation.set(
      -0.26 * a - 0.85 * b + 0.82 * c + pitch + drift * 0.38,
      yaw + tilt + 0.2 * a - 0.1 * b - 0.89 * c + drift,
      0.32 * a - 0.61 * b - 0.96 * c,
      "ZYX",
    );
    paintMap(
      local.map((v) =>
        v.clone().applyQuaternion(sculpture.quaternion).toArray(),
      ),
    );
    renderer.render(scene, camera);
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(
      Math.min(2, devicePixelRatio, 1600 / Math.max(w, h)),
    );
    renderer.setSize(w, h, false);
    const s = 4.64 / Math.min(w, h);
    Object.assign(camera, {
      left: -w * s,
      right: w * s,
      top: h * s,
      bottom: -h * s,
    });
    camera.updateProjectionMatrix();
    compose(current, angle);
  }
  let tilt = 0;
  let current = 0,
    angle = 0,
    frame = 0;
  function turn(to, rotation) {
    cancelAnimationFrame(frame);
    const from = current,
      start = angle,
      begin = performance.now();
    function step(now) {
      const u = matchMedia("(prefers-reduced-motion:reduce)").matches
        ? 1
        : Math.max(0, Math.min(1, (now - begin) / 850));
      const k = u * u * (3 - 2 * u);
      current = from + (to - from) * k;
      angle = start + (rotation - start) * k;
      compose(current, angle);
      if (u < 1) frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
  }
  let x, y, hoverFrame, motionFrame;
  function settle() {
    cancelAnimationFrame(motionFrame);
    if (reduce || window.study !== 1) return;
    const start = performance.now();
    function sway(now) {
      const u = Math.min(1, (now - start) / 3600);
      drift = 0.5 * Math.sin(u * Math.PI * 2) * Math.sin(u * Math.PI);
      compose(current, angle);
      if (u < 1) motionFrame = requestAnimationFrame(sway);
    }
    motionFrame = requestAnimationFrame(sway);
  }
  function stopMotion() {
    cancelAnimationFrame(motionFrame);
    drift = 0;
  }
  function mapPointer(e) {
    const unit = Math.min(canvas.clientWidth, canvas.clientHeight) / 500;
    lightMap(
      250 + (e.offsetX - canvas.clientWidth / 2) / unit,
      250 + (e.offsetY - canvas.clientHeight / 2) / unit,
    );
  }
  function hover(value, vertical = 0) {
    cancelAnimationFrame(hoverFrame);
    function ease() {
      tilt += (value - tilt) * 0.18;
      pitch += (vertical - pitch) * 0.18;
      if (Math.abs(value - tilt) + Math.abs(vertical - pitch) > 0.001)
        hoverFrame = requestAnimationFrame(ease);
      else {
        tilt = value;
        pitch = vertical;
      }
      compose(current, angle);
    }
    hoverFrame = requestAnimationFrame(ease);
  }
  canvas.onpointerleave = () => {
    hover(0);
    lightMap(-500, -500);
  };

  canvas.onpointerdown = (e) => {
    stopMotion();
    mapPointer(e);
    y = e.clientY;
    x = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    mapPointer(e);
    if (!canvas.hasPointerCapture(e.pointerId)) {
      if (
        e.pointerType === "mouse" &&
        !matchMedia("(prefers-reduced-motion:reduce)").matches
      )
        hover(
          (e.offsetX / canvas.clientWidth - 0.5) *
            (window.study === 1 ? 1.05 : 0.38),
          (e.offsetY / canvas.clientHeight - 0.5) *
            (window.study === 1 ? 0.56 : 0.23),
        );
      return;
    }
    cancelAnimationFrame(frame);
    current = window.study;
    angle += ((e.clientX - x) * 5) / canvas.clientWidth;
    pitch = Math.max(
      -0.65,
      Math.min(0.65, pitch + ((e.clientY - y) * 2) / canvas.clientHeight),
    );
    y = e.clientY;
    x = e.clientX;
    compose(current, angle);
  };
  canvas.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight", "Home"].includes(e.key)) {
      e.preventDefault();
      stopMotion();
      if (e.key === "Home") hover(0);
      cancelAnimationFrame(frame);
      current = window.study;
      angle =
        e.key === "Home" ? 0 : angle + (e.key === "ArrowLeft" ? -0.22 : 0.22);
      compose(current, angle);
    }
  };
  const reset = document.querySelector("#reset"),
    hint = document.querySelector("#hint");
  function show(active) {
    canvas.hidden = reset.hidden = hint.hidden = !active;
    poster.hidden = active;
  }
  show(true);
  resize();
  new ResizeObserver(resize).observe(canvas);
  reset.onclick = () => {
    stopMotion();
    hover(0);
    turn(window.study, 0);
  };
  window.addEventListener("study", () => {
    stopMotion();
    hover(0);
    turn(window.study, 0);
    settle();
  });
  canvas.onwebglcontextlost = (e) => {
    e.preventDefault();
    show(false);
  };
  canvas.onwebglcontextrestored = () => {
    show(true);
    resize();
  };
})();
