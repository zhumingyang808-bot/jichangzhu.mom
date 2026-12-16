import * as THREE from 'three';

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#888888';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y++) {
      const v = 118 + Math.floor(Math.random() * 44);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, 512, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 2);
  return tex;
}

function createStudioEnvMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x141418);

  const addPanel = (
    w: number,
    h: number,
    color: number,
    pos: [number, number, number]
  ) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
    return { geo, mat };
  };

  // Large front-left softbox key light
  const p1 = addPanel(14, 9, 0xfaf5ec, [-7, 5, 7]);
  // Back-right champagne gold rim light
  const p2 = addPanel(10, 8, 0xf0c97e, [7, 4, -6]);
  // Top soft white fill
  const p3 = addPanel(14, 5, 0xf2f2f5, [0, 9, 1]);
  // Front precision reflection strip
  const p4 = addPanel(12, 1.4, 0xf5e1b4, [0, 1.6, 8]);
  // Left-back cool titanium fill so rotating sides stay legible
  const p5 = addPanel(8, 7, 0x7b7d85, [-7, 2, -6]);
  // Subtle warm bottom bounce
  const p6 = addPanel(10, 10, 0x4f3d24, [0, -6, 0]);

  const renderTarget = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  [p1, p2, p3, p4, p5, p6].forEach(({ geo, mat }) => {
    geo.dispose();
    mat.dispose();
  });
  return renderTarget.texture;
}

function createSculptedPeakGeometry(height: number, width: number, depth: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const hw = width / 2;
  shape.moveTo(-hw, 0);
  shape.quadraticCurveTo(-hw * 0.55, height * 0.45, 0, height);
  shape.quadraticCurveTo(hw * 0.55, height * 0.45, hw, 0);
  shape.lineTo(hw * 0.62, 0);
  shape.quadraticCurveTo(0, height * 0.34, -hw * 0.62, 0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 3,
    curveSegments: 16,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

export function mountCrownScene(container: HTMLElement, onReady?: () => void): () => void {
  const width = container.clientWidth || 560;
  const height = container.clientHeight || 520;
  const isMobile = window.innerWidth < 768;

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const envTex = createStudioEnvMap(renderer);
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 50);
  camera.position.set(0, 1.48, 5.9);
  camera.lookAt(0, 0.18, 0);

  const brushedMap = createBrushedMetalTexture();

  // Calibrated V3.0 Luxury Metal Materials (no pure black)
  const blackTitaniumMat = new THREE.MeshPhysicalMaterial({
    color: 0x303033,
    metalness: 0.86,
    roughness: 0.3,
    roughnessMap: brushedMap,
    clearcoat: 0.38,
    clearcoatRoughness: 0.24,
    envMapIntensity: 1.45,
  });

  const lightTitaniumMat = new THREE.MeshPhysicalMaterial({
    color: 0x424247,
    metalness: 0.88,
    roughness: 0.25,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
    envMapIntensity: 1.55,
  });

  const champagneGoldMat = new THREE.MeshPhysicalMaterial({
    color: 0xd6b477,
    metalness: 0.94,
    roughness: 0.19,
    clearcoat: 0.6,
    clearcoatRoughness: 0.14,
    envMapIntensity: 1.7,
  });

  const goldHighlightMat = new THREE.MeshPhysicalMaterial({
    color: 0xf5e1b4,
    metalness: 0.96,
    roughness: 0.15,
    clearcoat: 0.7,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.8,
  });

  const darkBronzeMat = new THREE.MeshPhysicalMaterial({
    color: 0x957040,
    metalness: 0.9,
    roughness: 0.26,
    envMapIntensity: 1.4,
  });

  const crownGroup = new THREE.Group();
  crownGroup.position.y = 0.22;
  scene.add(crownGroup);

  // 1. Continuous LatheGeometry stepped & CNC-chamfered crown ring
  const ringProfile = [
    new THREE.Vector2(1.16, -0.64),
    new THREE.Vector2(1.36, -0.64),
    new THREE.Vector2(1.42, -0.58),
    new THREE.Vector2(1.42, -0.48),
    new THREE.Vector2(1.36, -0.44),
    new THREE.Vector2(1.36, -0.22),
    new THREE.Vector2(1.32, -0.17),
    new THREE.Vector2(1.22, -0.17),
    new THREE.Vector2(1.18, -0.22),
    new THREE.Vector2(1.18, -0.54),
    new THREE.Vector2(1.16, -0.64),
  ];
  const crownBodyGeo = new THREE.LatheGeometry(ringProfile, 72);
  const crownBody = new THREE.Mesh(crownBodyGeo, blackTitaniumMat);
  crownBody.castShadow = true;
  crownBody.receiveShadow = true;
  crownGroup.add(crownBody);

  // Multi-layer chamfered metallic bands & champagne gold trim rings
  const lowerBevelRing = new THREE.Mesh(
    new THREE.CylinderGeometry(1.43, 1.45, 0.05, 72),
    lightTitaniumMat
  );
  lowerBevelRing.position.y = -0.55;
  crownGroup.add(lowerBevelRing);

  const goldLowerTrim = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.022, 16, 84), champagneGoldMat);
  goldLowerTrim.rotation.x = Math.PI / 2;
  goldLowerTrim.position.y = -0.62;
  crownGroup.add(goldLowerTrim);

  const goldMidTrim = new THREE.Mesh(new THREE.TorusGeometry(1.37, 0.018, 16, 84), champagneGoldMat);
  goldMidTrim.rotation.x = Math.PI / 2;
  goldMidTrim.position.y = -0.45;
  crownGroup.add(goldMidTrim);

  const goldUpperTrim = new THREE.Mesh(new THREE.TorusGeometry(1.33, 0.024, 16, 84), goldHighlightMat);
  goldUpperTrim.rotation.x = Math.PI / 2;
  goldUpperTrim.position.y = -0.18;
  crownGroup.add(goldUpperTrim);

  // Fine mechanical tick marks around lower calibrated collar
  const tickCount = 60;
  const tickGeo = new THREE.BoxGeometry(0.014, 0.045, 0.025);
  for (let i = 0; i < tickCount; i++) {
    const a = (i / tickCount) * Math.PI * 2;
    const isMajor = i % 5 === 0;
    const tick = new THREE.Mesh(tickGeo, isMajor ? goldHighlightMat : darkBronzeMat);
    const r = 1.44;
    tick.position.set(Math.sin(a) * r, -0.55, Math.cos(a) * r);
    tick.rotation.y = a;
    if (isMajor) tick.scale.set(1.4, 1.35, 1.2);
    crownGroup.add(tick);
  }

  // 2. 5 Main Tall Peaks + 5 Secondary Lower Peaks with curved arches & faceted finials
  const peakCount = 5;
  const mainPeakGeo = createSculptedPeakGeometry(0.96, 0.56, 0.09);
  const secPeakGeo = createSculptedPeakGeometry(0.56, 0.42, 0.075);
  const radius = 1.28;

  for (let i = 0; i < peakCount; i++) {
    const angle = (i / peakCount) * Math.PI * 2;

    // Main tall peak
    const mainHolder = new THREE.Group();
    mainHolder.rotation.y = angle;

    const mainMesh = new THREE.Mesh(mainPeakGeo, blackTitaniumMat);
    mainMesh.position.set(0, -0.2, radius);
    mainMesh.castShadow = true;
    mainHolder.add(mainMesh);

    const mainGoldEdge = new THREE.Mesh(mainPeakGeo, champagneGoldMat);
    mainGoldEdge.position.set(0, -0.2, radius + 0.004);
    mainGoldEdge.scale.set(0.76, 0.86, 1.06);
    mainHolder.add(mainGoldEdge);

    // Faceted metallic finial (diamond-obelisk cut)
    const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.068, 0), goldHighlightMat);
    finial.position.set(0, 0.82, radius);
    finial.scale.set(0.85, 1.35, 0.85);
    mainHolder.add(finial);

    crownGroup.add(mainHolder);

    // Secondary lower peak (offset 36 deg)
    const secAngle = angle + Math.PI / peakCount;
    const secHolder = new THREE.Group();
    secHolder.rotation.y = secAngle;

    const secMesh = new THREE.Mesh(secPeakGeo, lightTitaniumMat);
    secMesh.position.set(0, -0.2, radius);
    secMesh.castShadow = true;
    secHolder.add(secMesh);

    const secFinial = new THREE.Mesh(new THREE.OctahedronGeometry(0.044, 0), darkBronzeMat);
    secFinial.position.set(0, 0.4, radius);
    secFinial.scale.set(0.9, 1.25, 0.9);
    secHolder.add(secFinial);

    crownGroup.add(secHolder);

    // Smooth curved connecting arch between main and secondary peak
    const nextAngle = secAngle;
    const midAngle = (angle + nextAngle) / 2;
    const pStart = new THREE.Vector3(Math.sin(angle) * radius, 0.08, Math.cos(angle) * radius);
    const pMid = new THREE.Vector3(Math.sin(midAngle) * (radius + 0.03), -0.06, Math.cos(midAngle) * (radius + 0.03));
    const pEnd = new THREE.Vector3(Math.sin(nextAngle) * radius, 0.04, Math.cos(nextAngle) * radius);
    const archCurve = new THREE.CatmullRomCurve3([pStart, pMid, pEnd]);
    const archTube = new THREE.Mesh(new THREE.TubeGeometry(archCurve, 16, 0.022, 8, false), champagneGoldMat);
    crownGroup.add(archTube);

    const midAngle2 = nextAngle + Math.PI / (peakCount * 2);
    const angle2 = angle + (Math.PI * 2) / peakCount;
    const pStart2 = new THREE.Vector3(Math.sin(nextAngle) * radius, 0.04, Math.cos(nextAngle) * radius);
    const pMid2 = new THREE.Vector3(Math.sin(midAngle2) * (radius + 0.03), -0.06, Math.cos(midAngle2) * (radius + 0.03));
    const pEnd2 = new THREE.Vector3(Math.sin(angle2) * radius, 0.08, Math.cos(angle2) * radius);
    const archCurve2 = new THREE.CatmullRomCurve3([pStart2, pMid2, pEnd2]);
    const archTube2 = new THREE.Mesh(new THREE.TubeGeometry(archCurve2, 16, 0.022, 8, false), champagneGoldMat);
    crownGroup.add(archTube2);
  }

  // 3. Front independent geometric brand emblem
  const emblemGroup = new THREE.Group();
  emblemGroup.position.set(0, -0.34, 1.38);

  const emblemOuter = new THREE.Mesh(new THREE.OctahedronGeometry(0.15, 0), goldHighlightMat);
  emblemOuter.scale.set(0.85, 1.15, 0.24);
  emblemGroup.add(emblemOuter);

  const emblemMid = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), lightTitaniumMat);
  emblemMid.scale.set(0.85, 1.15, 0.28);
  emblemMid.position.z = 0.014;
  emblemGroup.add(emblemMid);

  const emblemCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), champagneGoldMat);
  emblemCore.scale.set(0.85, 1.15, 0.34);
  emblemCore.position.z = 0.025;
  emblemGroup.add(emblemCore);

  crownGroup.add(emblemGroup);

  // 4. Lowered & Proportioned Black Metal Pedestal (-25% height) + Fine Champagne Gold Ring
  const pedestalGroup = new THREE.Group();
  pedestalGroup.position.y = -0.82;
  scene.add(pedestalGroup);

  const pedestalMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(1.56, 1.7, 0.11, 72),
    new THREE.MeshPhysicalMaterial({
      color: 0x242428,
      metalness: 0.84,
      roughness: 0.32,
      clearcoat: 0.35,
      envMapIntensity: 1.25,
    })
  );
  pedestalMesh.receiveShadow = true;
  pedestalGroup.add(pedestalMesh);

  const pedestalGlowRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.57, 0.012, 12, 96),
    new THREE.MeshBasicMaterial({ color: 0xd6b477 })
  );
  pedestalGlowRing.rotation.x = Math.PI / 2;
  pedestalGlowRing.position.y = 0.056;
  pedestalGroup.add(pedestalGlowRing);

  const floorPlane = new THREE.Mesh(
    new THREE.CircleGeometry(3.0, 64),
    new THREE.ShadowMaterial({ opacity: 0.22 })
  );
  floorPlane.rotation.x = -Math.PI / 2;
  floorPlane.position.y = -0.875;
  floorPlane.receiveShadow = true;
  scene.add(floorPlane);

  // Studio Lights
  const keyLight = new THREE.DirectionalLight(0xfff5e6, 2.4);
  keyLight.position.set(-5.0, 6.2, 5.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xd6b477, 2.9);
  rimLight.position.set(5.5, 3.8, -5.0);
  scene.add(rimLight);

  const topFill = new THREE.SpotLight(0xffffff, 1.75, 16, Math.PI / 3.5, 0.55);
  topFill.position.set(0, 7.5, 2.2);
  scene.add(topFill);

  const frontStrip = new THREE.PointLight(0xf5e1b4, 1.05, 10);
  frontStrip.position.set(0, 0.85, 4.4);
  scene.add(frontStrip);

  const frontSoftFill = new THREE.DirectionalLight(0xeaecef, 0.95);
  frontSoftFill.position.set(0.8, 1.8, 6.0);
  scene.add(frontSoftFill);

  const ambientBounce = new THREE.HemisphereLight(0x5e5e68, 0x33291b, 0.65);
  scene.add(ambientBounce);

  container.appendChild(renderer.domElement);
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.cursor = 'grab';

  if (onReady) onReady();

  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let dragRotY = 0;
  let dragRotX = 0;
  let pointerOffsetX = 0;
  let pointerOffsetY = 0;
  let autoAngle = 0;

  const onPointerDown = (e: PointerEvent) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
    renderer.domElement.style.cursor = 'grabbing';
  };

  const onPointerMove = (e: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      pointerOffsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.14;
      pointerOffsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.08;
    }
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    const dy = e.clientY - prevY;
    prevX = e.clientX;
    prevY = e.clientY;
    dragRotY += dx * 0.008;
    dragRotX = Math.max(-0.32, Math.min(0.4, dragRotX + dy * 0.005));
  };

  const onPointerUp = () => {
    isDragging = false;
    renderer.domElement.style.cursor = 'grab';
  };

  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);

  let animId = 0;
  let isVisible = true;
  let isTabVisible = !document.hidden;
  let lastTime = performance.now();
  const ROT_SPEED = (Math.PI * 2) / 54;
  const frameInterval = isMobile ? 1000 / 36 : 0;
  let lastRender = 0;

  const tick = (now: number) => {
    if (!isVisible || !isTabVisible) {
      animId = 0;
      return;
    }
    if (frameInterval > 0 && now - lastRender < frameInterval) {
      animId = requestAnimationFrame(tick);
      return;
    }
    lastRender = now;

    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (!isDragging) {
      autoAngle += ROT_SPEED * dt;
      dragRotY *= Math.pow(0.92, dt * 60);
      dragRotX *= Math.pow(0.92, dt * 60);
    }

    crownGroup.rotation.y = autoAngle + dragRotY + pointerOffsetX;
    crownGroup.rotation.x = 0.09 + dragRotX + pointerOffsetY;
    crownGroup.position.y = 0.22 + Math.sin(now * 0.0012) * 0.04;

    renderer.render(scene, camera);
    animId = requestAnimationFrame(tick);
  };

  const startLoop = () => {
    if (!animId && isVisible && isTabVisible) {
      lastTime = performance.now();
      animId = requestAnimationFrame(tick);
    }
  };

  const stopLoop = () => {
    if (animId) {
      cancelAnimationFrame(animId);
      animId = 0;
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible) startLoop();
      else stopLoop();
    },
    { threshold: 0.05 }
  );
  io.observe(container);

  const onVisibilityChange = () => {
    isTabVisible = !document.hidden;
    if (isTabVisible) startLoop();
    else stopLoop();
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  const ro = new ResizeObserver(() => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w > 0 && h > 0) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
  });
  ro.observe(container);

  startLoop();

  return () => {
    stopLoop();
    io.disconnect();
    ro.disconnect();
    document.removeEventListener('visibilitychange', onVisibilityChange);
    renderer.domElement.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    brushedMap.dispose();
    envTex.dispose();
    blackTitaniumMat.dispose();
    lightTitaniumMat.dispose();
    champagneGoldMat.dispose();
    goldHighlightMat.dispose();
    darkBronzeMat.dispose();
    renderer.dispose();
  };
}
