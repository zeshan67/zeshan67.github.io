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
  const N = 100,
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
  const wire = mesh(new T.TorusGeometry(3.28, 0.022, 10, 180), ink);
  const rim = mesh(new T.TorusGeometry(3.02, 0.055, 12, 180), chrome);
  function compose(t, yaw) {
    const b = Math.max(0, 1 - Math.abs(t - 1)),
      c = Math.max(0, t - 1),
      a = 1 - b - c;
    leaves.forEach((m, i) => {
      const u = i / N,
        theta = 2 * pi * u,
        q = u * 2 - 1;
      const r = 2.06 + 0.18 * sin(theta * 3);
      m.position.set(
        a * r * cos(theta) + b * (q * 2.25) + c * 1.6 * sin(theta),
        a * r * sin(theta) + b * 1.36 * sin(theta) + c * q * 2.27,
        a * 0.72 * sin(2 * theta) + b * 1.2 * cos(theta) + c * 1.6 * cos(theta),
      );
      m.rotation.set(
        ((a + b) * pi) / 2 + c * 0.22,
        b * 0.6 * cos(theta) + a * (theta + pi * 0.21) + c * (theta * 1.5),
        a * theta + b * (pi / 2 - 0.75 * cos(theta)) + c * 0.14,
        "ZXY",
      );
      m.scale.set(
        2.65 + b * 0.6 + c * 0.95,
        1.65 + 0.4 * cos(2 * theta) + b * 0.64,
        0.028,
      );
      m.material = b > 0.5 && i >= 50 ? ink : paper;
    });
    ball.position.set(
      -0.18 * a + 1.85 * b - 1.6 * c,
      0.18 * a + 1.87 * b + 1.65 * c,
      1.18 + 1.3 * b + 1.52 * c,
    );
    ball.scale.setScalar(1.06 - 0.29 * b - 0.4 * c);
    bead.position.set(
      2.32 * a - 2 * b + 1.5 * c,
      -1.84 * a - 1.6 * b - 1.94 * c,
      2.1,
    );
    bead.scale.setScalar(0.48 + 0.24 * b);
    wire.rotation.set(1.22, 0.16, -0.58 + t * 0.8, "ZXY");
    wire.scale.setScalar(1.18);
    rim.rotation.set(1.03, -0.24, 0.87 + t * 0.7, "ZXY");
    rim.scale.setScalar(1.18);
    sculpture.rotation.set(
      0.42 * a - 0.27 * b,
      yaw + 0.22 * a,
      0.29 * a + 0.6 * b - 0.26 * c,
      "ZYX",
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
    const s = 4.2 / Math.min(w, h);
    Object.assign(camera, {
      left: -w * s,
      right: w * s,
      top: h * s,
      bottom: -h * s,
    });
    camera.updateProjectionMatrix();
    compose(current, angle);
  }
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
  let x;
  canvas.onpointerdown = (e) => {
    x = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (!canvas.hasPointerCapture(e.pointerId)) return;
    cancelAnimationFrame(frame);
    current = window.study;
    angle += ((e.clientX - x) * 5) / canvas.clientWidth;
    x = e.clientX;
    compose(current, angle);
  };
  canvas.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight", "Home"].includes(e.key)) {
      e.preventDefault();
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
  reset.onclick = () => turn(window.study, 0);
  window.addEventListener("study", () => turn(window.study, 0));
  canvas.onwebglcontextlost = (e) => {
    e.preventDefault();
    show(false);
  };
  canvas.onwebglcontextrestored = () => {
    show(true);
    resize();
  };
})();
