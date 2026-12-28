// Copyright (C) 2026 WOODWERD LLC. SPDX-License-Identifier: AGPL-3.0-only
// 3D ferrule crimp for the 97 72 180. Our own simplified model. The die order follows the marks on the tool; nothing is to scale.
function startCrimp(root, N) {
  const cv = root.querySelector('canvas'),
    cap = root.querySelector('.cap3'),
    play = root.querySelector('.play'),
    steps = [...root.querySelectorAll('[data-s]')];
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  R.setClearColor(0xf4f4f2);
  const S = new THREE.Scene(),
    C = new THREE.PerspectiveCamera(30, 1, 15, 250);
  S.add(new THREE.HemisphereLight(0xffffff, 0x77777a, 0.62));
  const sun = new THREE.DirectionalLight(0xffffff, 0.5);
  sun.position.set(50, 60, 45);
  S.add(sun);
  const mat = (c, s = 25) => new THREE.MeshPhongMaterial({ color: c, shininess: s, specular: 0x333333 }),
    steel = mat(0xb4b6b6, 50),
    dark = mat(0x4a4c4e, 40),
    red = mat(0xb5342b),
    blue = mat(0x2f4f9e),
    copper = mat(0xc57a3a, 60),
    tin = mat(0xc9cdd0, 70),
    collar = mat(0x2e6db4),
    ins = mat(0x2b2b2b);
  tin.side = THREE.DoubleSide;
  collar.side = THREE.DoubleSide;
  const PIV = 42,
    W = 8,
    RAD = 1.7,
    DEEP = 2.4,
    YC = RAD - DEEP; // jaw pivot, jaw width, sleeve radius, die depth, sleeve centre when seated
  const ext = (pts, w, x, m, bev) => {
    const s = pts instanceof THREE.Shape ? pts : new THREE.Shape(pts.map((p) => new THREE.Vector2(...p)));
    const g = new THREE.ExtrudeGeometry(s, {
      depth: w,
      bevelEnabled: !!bev,
      bevelSize: bev || 0,
      bevelThickness: bev || 0,
      bevelSegments: 3,
      curveSegments: 14,
    });
    g.rotateY(Math.PI / 2);
    const o = new THREE.Mesh(g, m);
    o.position.x = x;
    return o;
  };
  const jaw = (up) => {
    const k = up ? 1 : -1,
      s = new THREE.Shape();
    s.moveTo(-14, 0);
    N.forEach(([p, w], i) => {
      if ((i % 2 === 1) !== up) return;
      const c = (p - 155) / 10,
        h = i === 4 ? 1.75 : w / 20,
        d = i === 4 ? DEEP : h * 1.4;
      s.lineTo(c - h, 0);
      s.lineTo(c - h, k * (d - h));
      s.absarc(c, k * (d - h), h, Math.PI, 0, up);
      s.lineTo(c + h, 0);
    });
    s.lineTo(33, 0);
    s.lineTo(38, k * 6);
    s.lineTo(37, k * 10);
    s.lineTo(33.5, k * 12);
    s.lineTo(-14, k * 2.4);
    s.closePath();
    return s;
  };
  const label = (t, u, v) => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 64;
    const x = c.getContext('2d');
    x.font = '500 46px Arial,sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillStyle = '#161616';
    x.fillText(t, 64, 34);
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 2.6),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true }),
    );
    m.rotation.y = Math.PI / 2;
    m.position.set(0.06, v, -u);
    return m;
  };
  const handle = (k) => [
    [46, k * 2],
    [56, k * 5],
    [66, k * 9],
    [92, k * 15],
    [118, k * 15],
    [126, k * 13],
    [126, k * 22],
    [116, k * 24],
    [90, k * 24],
    [62, k * 17],
    [46, k * 11],
  ];
  const half = (up) => {
    const g = new THREE.Group(),
      k = up ? 1 : -1;
    g.add(ext(jaw(up), W, -W, steel));
    const d = new THREE.Mesh(new THREE.CylinderGeometry(10.5, 10.5, W / 2, 40), up ? steel : dark);
    d.rotation.z = Math.PI / 2;
    d.position.set(up ? -W / 4 : -W * 0.75, 0, -PIV);
    g.add(d);
    g.add(ext(handle(-k), W - 2, -W + 1, red, 1.2));
    g.add(
      ext(
        handle(-k).map(([u, v]) => [u < 60 ? 60 : u > 120 ? 120 : u, v * 0.86 - k * 2.3]),
        W,
        -W,
        blue,
        0.4,
      ),
    );
    const o = new THREE.Group();
    g.position.z = PIV;
    o.add(g);
    o.position.z = -PIV;
    return o;
  };
  const upJ = half(true),
    loJ = half(false);
  [
    [98, '1'],
    [155, '2.5'],
    [250, '6'],
    [395, '16'],
  ].forEach((a) => upJ.children[0].add(label(a[1], (a[0] - 155) / 10, a[0] > 300 ? 4 : a[0] < 150 ? 1.5 : 1.7)));
  [
    [125, '1.5'],
    [198, '4'],
    [316, '10'],
  ].forEach((a) => loJ.children[0].add(label(a[1], (a[0] - 155) / 10, a[0] > 300 ? -3 : -1.7)));
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 0.5, 40), tin);
  pin.rotation.z = Math.PI / 2;
  pin.position.set(0.2, 0, -PIV);
  S.add(upJ, loJ, pin);
  // Wire and ferrule. Everything runs along x: the wire comes in from +x and the tip points to -x.
  const tube = (r0, r1, x0, x1, m, seg = 32, n = 1, cap = false) => {
    const g = new THREE.CylinderGeometry(r1, r0, x1 - x0, seg, n, !cap);
    g.rotateZ(-Math.PI / 2);
    g.translate((x0 + x1) / 2, 0, 0);
    return new THREE.Mesh(g, m);
  };
  const fer = new THREE.Group(),
    wire = new THREE.Group(),
    SL = 10.4;
  const sleeve = tube(RAD, RAD, -SL, 0, tin, 40, 44),
    inner = tube(RAD * 0.86, RAD * 0.86, -SL, 0, tin, 40, 44);
  fer.add(
    sleeve,
    inner,
    tube(RAD, 2.9, 0, 1.8, collar),
    tube(2.9, 2.9, 1.8, 7.5, collar),
    tube(2.55, 2.55, 1.8, 7.5, collar),
  );
  const lip = new THREE.Mesh(new THREE.RingGeometry(2.55, 2.9, 32), collar);
  lip.rotation.y = Math.PI / 2;
  lip.position.x = 7.5;
  fer.add(lip);
  const rim = new THREE.Mesh(new THREE.RingGeometry(RAD * 0.86, RAD, 40), tin);
  rim.rotation.y = -Math.PI / 2;
  rim.position.x = -SL;
  fer.add(rim);
  wire.add(tube(2.4, 2.4, 2.2, 60, ins, 32, 1, true));
  const soft = [sleeve, inner];
  [
    [0, 0],
    ...Array.from({ length: 6 }, (_, i) => [0.57, i * 1.047]),
    ...Array.from({ length: 12 }, (_, i) => [1.13, i * 0.5236 + 0.26]),
  ].forEach(([r, a]) => {
    const m = tube(0.285, 0.285, -SL - 0.65, 2.4, copper, 10, 44, true);
    m.geometry.translate(0, r * Math.cos(a), r * Math.sin(a));
    wire.add(m);
    soft.push(m);
  });
  soft.forEach((m) => (m.userData.p = m.geometry.attributes.position.array.slice()));
  const work = new THREE.Group();
  work.add(fer, wire);
  S.add(work);
  const sm = (a, b, x) => {
    x = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return x * x * (3 - 2 * x);
  };
  let lastC = -1;
  const crimp = (c) => {
    if (c === lastC) return;
    lastC = c;
    soft.forEach((m) => {
      const p = m.userData.p,
        q = m.geometry.attributes.position;
      for (let i = 0; i < p.length; i += 3) {
        const k = c * sm(-W - 0.5, -W + 0.5, p[i]) * (1 - sm(-0.7, 0, p[i])),
          y = p[i + 1],
          z = p[i + 2];
        q.array[i + 1] = y > 0 ? y * (1 - k * 0.59) - k * 0.45 * Math.exp((-z * z) / 0.35) * (y / RAD) : y;
      }
      q.needsUpdate = true;
      m.geometry.computeVertexNormals();
    });
  };
  const END = 12,
    text = [
      'Slide the stripped wire in until the insulation is inside the collar and the strands just show.',
      'Lay the metal sleeve in the matching die, right up to the collar.',
      'Squeeze the handles fully closed.',
      'Open up and check: collar untouched, sleeve pressed tight, strands showing.',
    ],
    at = [0, 3, 6, 8.4];
  let t = 0,
    run = false,
    vis = false,
    drag = 0,
    raf = 0,
    prev = 0;
  function draw() {
    wire.position.x = 17 * (1 - sm(0.5, 2.3, t));
    const inn = sm(3, 4.4, t),
      down = sm(4.3, 5.3, t),
      out = sm(9, 10.4, t),
      lift = sm(8.4, 9, t);
    work.position.set(24 * (1 - inn) + 27 * out, YC + 3.6 * (1 - down) + 3 * lift + 2 * out, 0);
    upJ.rotation.x = -0.27 * (1 - sm(6.2, 7.8, t) + sm(8.2, 9, t));
    crimp(sm(7.35, 7.8, t));
    const z = sm(2.6, 4.4, t),
      f = sm(9, 11, t),
      az = 1.2 - 0.28 * z + 1.25 * f + drag,
      el = 0.42 + 0.12 * z - 0.04 * f,
      dist = (cv.clientWidth < 480 ? 74 : 70) - 22 * f - (1 - z) * 8;
    const tx = 27 * (1 - inn) + 23 * f + -2 * inn * (1 - f),
      tz = -4 * z * (1 - f);
    C.position.set(
      tx + dist * Math.cos(el) * Math.cos(az),
      dist * Math.sin(el),
      tz + dist * Math.cos(el) * Math.sin(az),
    );
    C.lookAt(tx, 1 + 2 * f, tz);
    const i = t >= at[3] ? 3 : t >= at[2] ? 2 : t >= at[1] ? 1 : 0;
    if (cap.dataset.i != i) {
      cap.dataset.i = i;
      cap.textContent = i + 1 + '. ' + text[i];
      steps.forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    }
    R.render(S, C);
  }
  const size = () => {
    const w = cv.clientWidth,
      h = cv.clientHeight;
    if (!w) return;
    R.setSize(w, h, false);
    C.aspect = w / h;
    C.updateProjectionMatrix();
    draw();
  };
  const tick = (n) => {
      raf = 0;
      if (!run || !vis) return;
      t += Math.min(0.05, (n - prev) / 1000);
      prev = n;
      if (t >= END) {
        t = END;
        run = false;
        ui();
      }
      draw();
      if (run) go();
    },
    go = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
  const ui = () => (play.textContent = run ? 'Pause' : t >= END ? 'Replay' : 'Play');
  const set = (r) => {
    run = r;
    prev = performance.now();
    ui();
    if (r) go();
  };
  play.addEventListener('click', () => {
    if (!run && t >= END) t = 0;
    set(!run);
    draw();
  });
  steps.forEach((b, i) =>
    b.addEventListener('click', () => {
      set(false);
      t = [2.6, 5.6, 7.9, END][i];
      ui();
      draw();
    }),
  );
  let px = null;
  cv.addEventListener('pointerdown', (e) => {
    px = e.clientX;
    cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener('pointermove', (e) => {
    if (px === null) return;
    drag += (e.clientX - px) * 0.01;
    px = e.clientX;
    if (!run) draw();
  });
  ['pointerup', 'pointercancel'].forEach((k) => cv.addEventListener(k, () => (px = null)));
  new ResizeObserver(size).observe(cv);
  size();
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let first = true;
  new IntersectionObserver(
    (a) => {
      vis = a[0].isIntersecting;
      if (vis && first) {
        first = false;
        if (!calm) set(true);
        else {
          t = 2.6;
          draw();
        }
      } else if (vis && run) {
        prev = performance.now();
        go();
      }
    },
    { threshold: 0.35 },
  ).observe(cv);
  ui();
  root.seek = (x) => {
    run = false;
    t = x;
    ui();
    draw();
  };
}
