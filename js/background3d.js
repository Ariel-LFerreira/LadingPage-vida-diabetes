/* ══════════════════════════════════════════════════
   VidaDiabetes — background3d.js
   Fundo 3D animado com Three.js
   ══════════════════════════════════════════════════ */

(function () {
  const canvas = document.getElementById('bg-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 300);
  camera.position.set(0, 0, 32);

  // ── PARTÍCULAS ────────────────────────────────────────
  const N   = 4000;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);

  const cA = new THREE.Color('#00c97a');
  const cB = new THREE.Color('#007a47');
  const cC = new THREE.Color('#003d24');

  for (let i = 0; i < N; i++) {
    const i3 = i * 3;
    pos[i3]     = (Math.random() - .5) * 140;
    pos[i3 + 1] = (Math.random() - .5) * 90;
    pos[i3 + 2] = (Math.random() - .5) * 90;

    const t = Math.random();
    const c = t < .5
      ? cA.clone().lerp(cB, t * 2)
      : cB.clone().lerp(cC, (t - .5) * 2);
    col[i3] = c.r; col[i3 + 1] = c.g; col[i3 + 2] = c.b;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  pGeo.setAttribute('color',    new THREE.BufferAttribute(col, 3));

  const pMat = new THREE.PointsMaterial({
    size: .3, vertexColors: true,
    transparent: true, opacity: .7, sizeAttenuation: true,
  });

  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // ── GRADE WIREFRAME ───────────────────────────────────
  const gridVerts = [];
  const GS = 16, GR = 60;

  for (let x = 0; x <= GS; x++) {
    const xp = (x / GS - .5) * GR * 2;
    gridVerts.push(xp, -GR / 2, -12,  xp, GR / 2, -12);
  }
  for (let y = 0; y <= GS; y++) {
    const yp = (y / GS - .5) * GR;
    gridVerts.push(-GR, yp, -12,  GR, yp, -12);
  }

  const gridGeo = new THREE.BufferGeometry();
  gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridVerts, 3));
  const gridLines = new THREE.LineSegments(gridGeo,
    new THREE.LineBasicMaterial({ color: 0x00c97a, transparent: true, opacity: .05 })
  );
  scene.add(gridLines);

  // ── ORBS FLUTUANTES ───────────────────────────────────
  const orbConfig = [
    { r: 4.5, x: -18, y:  7, z:  -6, c: 0x00c97a, o: .07 },
    { r: 2.8, x:  16, y: -5, z:  -9, c: 0x007a47, o: .09 },
    { r: 6.5, x:   4, y: 12, z: -18, c: 0x003d24, o: .06 },
    { r: 1.8, x:  -9, y: -9, z:   3, c: 0x00c97a, o: .14 },
    { r: 3.2, x:  24, y:  2, z:  -4, c: 0x00a060, o: .08 },
    { r: 2.0, x: -22, y: -3, z:  -7, c: 0x00c97a, o: .10 },
  ];

  const orbsGroup = new THREE.Group();
  orbConfig.forEach((d, i) => {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(d.r, 32, 32),
      new THREE.MeshBasicMaterial({ color: d.c, transparent: true, opacity: d.o })
    );
    mesh.position.set(d.x, d.y, d.z);
    mesh.userData = { ox: d.x, oy: d.y, idx: i };

    // wireframe shell
    const wire = new THREE.Mesh(
      new THREE.SphereGeometry(d.r * 1.06, 10, 10),
      new THREE.MeshBasicMaterial({ color: d.c, transparent: true, opacity: d.o * .5, wireframe: true })
    );
    mesh.add(wire);
    orbsGroup.add(mesh);
  });
  scene.add(orbsGroup);

  // ── TORI ──────────────────────────────────────────────
  function makeTorus(R, r, color, opacity, px, py, pz, rx, ry) {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(R, r, 8, 80),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
    );
    mesh.position.set(px, py, pz);
    mesh.rotation.set(rx, ry, 0);
    scene.add(mesh);
    return mesh;
  }

  const torus1 = makeTorus(8, .14, 0x00c97a, .11,  14, -2, -9,  Math.PI / 4, 0);
  const torus2 = makeTorus(5, .09, 0x007a47, .09, -17,  4, -13, 0, Math.PI / 3);
  const torus3 = makeTorus(3, .08, 0x00c97a, .13,   0, -8,   5, Math.PI / 2, 0);

  // ── HÉLICE DNA ────────────────────────────────────────
  const hp1 = [], hp2 = [], rungs = [];
  for (let i = 0; i < 140; i++) {
    const frac  = i / 140;
    const angle = frac * Math.PI * 10;
    const y     = (frac - .5) * 44;
    hp1.push(new THREE.Vector3( Math.cos(angle) * 3 + 22, y,  Math.sin(angle) * 3 - 6));
    hp2.push(new THREE.Vector3( Math.cos(angle + Math.PI) * 3 + 22, y, Math.sin(angle + Math.PI) * 3 - 6));
    if (i % 7 === 0) {
      rungs.push(
        new THREE.Vector3( Math.cos(angle) * 3 + 22, y,  Math.sin(angle) * 3 - 6),
        new THREE.Vector3( Math.cos(angle + Math.PI) * 3 + 22, y, Math.sin(angle + Math.PI) * 3 - 6)
      );
    }
  }

  const dnaGroup = new THREE.Group();
  dnaGroup.add(new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(hp1),
    new THREE.LineBasicMaterial({ color: 0x00c97a, transparent: true, opacity: .2 })
  ));
  dnaGroup.add(new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(hp2),
    new THREE.LineBasicMaterial({ color: 0x007a47, transparent: true, opacity: .15 })
  ));
  dnaGroup.add(new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(rungs),
    new THREE.LineBasicMaterial({ color: 0x00c97a, transparent: true, opacity: .08 })
  ));
  scene.add(dnaGroup);

  // ── ICOSAEDRO ─────────────────────────────────────────
  const ico = new THREE.Mesh(
    new THREE.IcosahedronGeometry(3, 1),
    new THREE.MeshBasicMaterial({ color: 0x00c97a, transparent: true, opacity: .06, wireframe: true })
  );
  ico.position.set(-5, 0, 0);
  scene.add(ico);

  // ── INTERAÇÃO: MOUSE + SCROLL ─────────────────────────
  let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0, scrollY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = (e.clientX / window.innerWidth  - .5) * 2;
    mouseY = (e.clientY / window.innerHeight - .5) * 2;
  });

  window.addEventListener('scroll', () => { scrollY = window.scrollY; });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ── LOOP DE ANIMAÇÃO ──────────────────────────────────
  let t = 0;

  function animate() {
    requestAnimationFrame(animate);
    t += .005;

    // parallax suave com mouse
    targetX += (mouseX - targetX) * .04;
    targetY += (mouseY - targetY) * .04;
    camera.position.x = targetX * 5;
    camera.position.y = -targetY * 2.5 - scrollY * .01;
    camera.lookAt(0, -scrollY * .006, 0);

    // partículas
    particles.rotation.y = t * .05;
    particles.rotation.x = t * .02;

    // grade
    gridLines.rotation.z = t * .012;
    gridLines.position.y = Math.sin(t * .25) * 2.5;

    // orbs
    orbsGroup.children.forEach((orb, i) => {
      const d = orbConfig[i];
      orb.position.y = d.y + Math.sin(t * 1.1 + i * 1.3) * 2.8;
      orb.position.x = d.x + Math.cos(t * .8  + i * 1.1) * 1.8;
      orb.rotation.y += .003;
      orb.rotation.x += .002;
    });

    // tori
    torus1.rotation.z += .004;  torus1.rotation.x += .002;
    torus2.rotation.z -= .003;  torus2.rotation.y += .004;
    torus3.rotation.x += .005;  torus3.rotation.z += .003;

    // DNA
    dnaGroup.rotation.y  = t * .10;
    dnaGroup.position.y  = Math.sin(t * .35) * 3 - scrollY * .006;

    // icosaedro
    ico.rotation.x += .006;
    ico.rotation.y += .009;
    ico.position.y  = Math.sin(t * .5) * 2;

    renderer.render(scene, camera);
  }

  animate();
})();
