import * as THREE from '../vendor/three.module.min.js';

/**
 * Interactive 3D WebGL Engine for Ryota Sako's Portfolio (v10)
 * Fixes from 100-persona audit:
 *  1. Smooth crossfade + scale/camera easing between L4 Fleet, Tokyo — LA, and Systems (zero 1-frame pop cuts)
 *  2. Systems 3D mode vertical fibers & pulse spheres dynamically track live rotated node positions (zero detachment)
 *  3. Theme switch (Obsidian <-> Paper) updates materials & fog in-place (zero rebuildAll flash or position reset)
 *  4. Active 1-line scene caption metadata (SCENE_META) wired to UI with aria-live
 *  5. prefers-reduced-motion renders a single static frame and stops requestAnimationFrame completely
 *  6. Coarse pointer (mobile touch) disables canvas drag-orbit so vertical scrolling never conflicts
 */

export const SCENE_META = {
  lidar: {
    label: 'L4 Fleet',
    caption: 'Remote-monitoring cloud model: autonomous shuttles beaming route telemetry up to a serverless hub.',
  },
  globe: {
    label: 'Tokyo — LA',
    caption: 'Career & OEM network: Tokyo (UTokyo, BOLDLY) to Los Angeles (UCLA Anderson), plus global vendor links.',
  },
  architecture: {
    label: 'Systems',
    caption: '4-tier fault-isolated topology: Multi-OEM Edge → Standard Schema → 50 AWS APIs → 1,000+ Operator UI.',
  },
};

function latLonToVec3(latDeg, lonDeg, radius) {
  const phi = THREE.MathUtils.degToRad(90 - latDeg);
  const theta = THREE.MathUtils.degToRad(lonDeg + 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function getPalette(theme) {
  if (theme === 'light') {
    return {
      bg: 0xfaf8f5,
      fog: 0xfaf8f5,
      primary: 0x3b352e,
      secondary: 0x8f877d,
      accent: 0x9a6728,
      tertiary: 0x5c554c,
      blending: THREE.NormalBlending,
      pointScale: 0.72,
    };
  }
  return {
    bg: 0x111110,
    fog: 0x111110,
    primary: 0xd8d1c5,
    secondary: 0x57524b,
    accent: 0xd6a964,
    tertiary: 0xa89f91,
    blending: THREE.AdditiveBlending,
    pointScale: 0.85,
  };
}

export function initScene3D(canvas, callbacks = {}) {
  if (!canvas) return null;

  const prefersReduced = Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const isCoarsePointer = Boolean(
    window.matchMedia && window.matchMedia('(pointer: coarse)').matches
  );

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    renderFallback2D(canvas);
    return {
      setMode: (mode) => {
        if (callbacks.onModeChange && SCENE_META[mode]) callbacks.onModeChange(mode, SCENE_META[mode]);
      },
      setTheme: () => {},
      getMeta: (m) => SCENE_META[m] || SCENE_META.lidar,
    };
  }

  let currentTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  let palette = getPalette(currentTheme);
  let currentMode = 'lidar';
  let isVisible = true;
  let rafId = null;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(palette.fog, 0.042);

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 120);
  const camTargets = {
    lidar: new THREE.Vector3(0.6, 3.2, 11.0),
    globe: new THREE.Vector3(0.2, 1.4, 10.6),
    architecture: new THREE.Vector3(0.4, 1.8, 11.4),
  };
  camera.position.copy(camTargets.lidar);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const worldRoot = new THREE.Group();
  scene.add(worldRoot);

  scene.add(new THREE.AmbientLight(0xffffff, 0.78));
  const keyLight = new THREE.PointLight(0xffffff, 1.8, 42);
  keyLight.position.set(6, 9, 8);
  scene.add(keyLight);
  const warmLight = new THREE.PointLight(0xd6a964, 1.3, 35);
  warmLight.position.set(-7, 4, 6);
  scene.add(warmLight);

  const groups = {
    lidar: new THREE.Group(),
    globe: new THREE.Group(),
    architecture: new THREE.Group(),
  };

  // Smooth transition weights per scene (0..1)
  const sceneWeights = { lidar: 1, globe: 0, architecture: 0 };
  // Track materials by role for in-place theme switching & opacity crossfade
  const materialRegistry = { lidar: [], globe: [], architecture: [] };

  Object.values(groups).forEach((g) => worldRoot.add(g));

  function registerMat(modeKey, mat, role, baseOpacity) {
    mat.transparent = true;
    materialRegistry[modeKey].push({ mat, role, baseOpacity });
    return mat;
  }

  const anim = {
    shuttles: [],
    globePackets: [],
    archTiers: [],
    archLinks: [],
    lidarPointColors: null,
    globePointColors: null,
  };

  // =========================================================================
  // SCENE 1: L4 Autonomous Mobility Remote-Monitoring Cloud
  // =========================================================================
  function buildLidarScene() {
    const g = groups.lidar;
    const cols = 44;
    const rows = 44;
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const meta = [];

    let ptr = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        const x = (ix - cols / 2) * 0.34;
        const z = (iz - rows / 2) * 0.34;
        const dist = Math.hypot(x, z);
        const block =
          Math.abs(Math.sin(x * 0.85)) > 0.78 && Math.abs(Math.cos(z * 0.85)) > 0.78 && dist > 1.8
            ? 0.52 + 0.42 * Math.sin(ix * 1.7 + iz * 2.3)
            : 0;
        const y = -1.75 + Math.sin(x * 0.42) * Math.cos(z * 0.42) * 0.2 + block;
        positions[ptr * 3] = x;
        positions[ptr * 3 + 1] = y;
        positions[ptr * 3 + 2] = z;
        meta.push({ block, dist });
        ptr++;
      }
    }

    const pcGeo = new THREE.BufferGeometry();
    pcGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const colorAttr = new THREE.BufferAttribute(colors, 3);
    pcGeo.setAttribute('color', colorAttr);
    anim.lidarPointColors = { attr: colorAttr, meta };

    const pcMat = registerMat(
      'lidar',
      new THREE.PointsMaterial({
        size: 0.08,
        vertexColors: true,
        opacity: 0.86,
        blending: palette.blending,
        depthWrite: false,
      }),
      'points',
      0.86
    );
    g.add(new THREE.Points(pcGeo, pcMat));

    const routeConfigs = [
      {
        pts: [
          new THREE.Vector3(-5.8, -1.35, -3.2),
          new THREE.Vector3(-2.6, -1.35, -1.0),
          new THREE.Vector3(0.4, -1.35, 0.2),
          new THREE.Vector3(3.4, -1.35, -0.9),
          new THREE.Vector3(6.0, -1.35, 1.8),
        ],
        role: 'primary',
      },
      {
        pts: [
          new THREE.Vector3(-4.5, -1.35, 3.8),
          new THREE.Vector3(-1.4, -1.35, 1.6),
          new THREE.Vector3(0.4, -1.35, 0.2),
          new THREE.Vector3(2.2, -1.35, 2.3),
          new THREE.Vector3(5.2, -1.35, 3.6),
        ],
        role: 'accent',
      },
      {
        pts: [
          new THREE.Vector3(-1.8, -1.35, -5.2),
          new THREE.Vector3(-0.3, -1.35, -2.0),
          new THREE.Vector3(0.4, -1.35, 0.2),
          new THREE.Vector3(-0.9, -1.35, 3.2),
          new THREE.Vector3(-2.8, -1.35, 5.4),
        ],
        role: 'tertiary',
      },
    ];

    const cloudCenter = new THREE.Vector3(0.4, 2.45, 0.1);
    const cloudCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.5, 1),
      registerMat('lidar', new THREE.MeshBasicMaterial({ color: palette.primary, wireframe: true, opacity: 0.72 }), 'primary', 0.72)
    );
    cloudCore.position.copy(cloudCenter);
    g.add(cloudCore);

    const cloudOuter = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.08, 1),
      registerMat('lidar', new THREE.MeshBasicMaterial({ color: palette.accent, wireframe: true, opacity: 0.34 }), 'accent', 0.34)
    );
    cloudOuter.position.copy(cloudCenter);
    g.add(cloudOuter);

    const halo = new THREE.Mesh(
      new THREE.RingGeometry(1.38, 1.43, 64),
      registerMat('lidar', new THREE.MeshBasicMaterial({ color: palette.primary, side: THREE.DoubleSide, opacity: 0.34 }), 'primary', 0.34)
    );
    halo.position.copy(cloudCenter);
    halo.rotation.x = Math.PI / 2.2;
    g.add(halo);

    routeConfigs.forEach((cfg, idx) => {
      const curve = new THREE.CatmullRomCurve3(cfg.pts);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(84));
      const lineMat = registerMat(
        'lidar',
        new THREE.LineBasicMaterial({ color: palette[cfg.role], opacity: 0.65 }),
        cfg.role,
        0.65
      );
      g.add(new THREE.Line(lineGeo, lineMat));

      for (let s = 0; s < 2; s++) {
        const vehicleGroup = new THREE.Group();
        const bodyMat = registerMat(
          'lidar',
          new THREE.MeshStandardMaterial({
            color: palette[cfg.role],
            emissive: palette[cfg.role],
            emissiveIntensity: 0.45,
            roughness: 0.3,
            metalness: 0.5,
            opacity: 0.95,
          }),
          cfg.role,
          0.95
        );
        vehicleGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.18, 0.2), bodyMat));

        const ringMat = registerMat(
          'lidar',
          new THREE.MeshBasicMaterial({ color: palette[cfg.role], side: THREE.DoubleSide, opacity: 0.6 }),
          cfg.role,
          0.6
        );
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.26, 0.32, 32), ringMat);
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = -0.06;
        vehicleGroup.add(ring);
        g.add(vehicleGroup);

        const beamGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), cloudCenter.clone()]);
        const beamMat = registerMat(
          'lidar',
          new THREE.LineBasicMaterial({ color: palette[cfg.role], opacity: 0.2 }),
          cfg.role,
          0.2
        );
        const beam = new THREE.Line(beamGeo, beamMat);
        g.add(beam);

        anim.shuttles.push({
          group: vehicleGroup,
          ring,
          beam,
          curve,
          t: (idx * 0.27 + s * 0.52) % 1,
          speed: 0.042 + idx * 0.007,
          phase: idx * 2.1 + s * Math.PI,
          cloudCenter,
        });
      }
    });

    g.userData.cloudCore = cloudCore;
    g.userData.cloudOuter = cloudOuter;
    g.userData.halo = halo;
  }

  // =========================================================================
  // SCENE 2: Tokyo -> Los Angeles Geodesic Trajectory Globe
  // =========================================================================
  function buildGlobeScene() {
    const g = groups.globe;
    const R = 3.0;
    const dotCount = 1800;
    const positions = new Float32Array(dotCount * 3);
    const colors = new Float32Array(dotCount * 3);
    const yNorms = new Float32Array(dotCount);
    const goldenRatio = (1 + Math.sqrt(5)) / 2;

    for (let i = 0; i < dotCount; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / dotCount);
      const x = R * Math.sin(phi) * Math.cos(theta);
      const y = R * Math.cos(phi);
      const z = R * Math.sin(phi) * Math.sin(theta);
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      yNorms[i] = (y / R + 1) * 0.5;
    }

    const spherePtsGeo = new THREE.BufferGeometry();
    spherePtsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const colorAttr = new THREE.BufferAttribute(colors, 3);
    spherePtsGeo.setAttribute('color', colorAttr);
    anim.globePointColors = { attr: colorAttr, yNorms };

    const ptsMat = registerMat(
      'globe',
      new THREE.PointsMaterial({
        size: 0.065,
        vertexColors: true,
        opacity: 0.86,
        blending: palette.blending,
        depthWrite: false,
      }),
      'points',
      0.86
    );
    g.add(new THREE.Points(spherePtsGeo, ptsMat));

    const cageMat = registerMat(
      'globe',
      new THREE.MeshBasicMaterial({ color: palette.primary, wireframe: true, opacity: 0.09 }),
      'primary',
      0.09
    );
    g.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.992, 24, 16), cageMat));

    const orbitMat = registerMat(
      'globe',
      new THREE.MeshBasicMaterial({ color: palette.accent, opacity: 0.44 }),
      'accent',
      0.44
    );
    const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(R + 0.62, 0.012, 12, 120), orbitMat);
    orbitRing.rotation.x = Math.PI / 2.6;
    orbitRing.rotation.y = 0.35;
    g.add(orbitRing);

    const tokyo = latLonToVec3(35.6762, 139.6503, R);
    const la = latLonToVec3(34.0703, -118.4468, R);

    [
      { pos: tokyo, role: 'primary' },
      { pos: la, role: 'accent' },
    ].forEach(({ pos, role }) => {
      const bMat = registerMat('globe', new THREE.MeshBasicMaterial({ color: palette[role], opacity: 0.95 }), role, 0.95);
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), bMat);
      beacon.position.copy(pos);
      g.add(beacon);

      const hMat = registerMat(
        'globe',
        new THREE.MeshBasicMaterial({ color: palette[role], side: THREE.DoubleSide, opacity: 0.72 }),
        role,
        0.72
      );
      const haloMesh = new THREE.Mesh(new THREE.RingGeometry(0.18, 0.25, 32), hMat);
      haloMesh.position.copy(pos.clone().multiplyScalar(1.015));
      haloMesh.lookAt(pos.clone().multiplyScalar(2));
      g.add(haloMesh);
    });

    const arcPts = [];
    for (let i = 0; i <= 64; i++) {
      const t = i / 64;
      const p = new THREE.Vector3().lerpVectors(tokyo, la, t).normalize();
      p.multiplyScalar(R + Math.sin(Math.PI * t) * 1.12);
      arcPts.push(p);
    }
    const arcCurve = new THREE.CatmullRomCurve3(arcPts);
    g.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(arcCurve, 72, 0.024, 8, false),
        registerMat('globe', new THREE.MeshBasicMaterial({ color: palette.accent, opacity: 0.88 }), 'accent', 0.88)
      )
    );

    const secondaryCities = [
      latLonToVec3(33.4255, -111.94, R),
      latLonToVec3(30.6187, -96.3365, R),
      latLonToVec3(59.437, 24.7536, R),
      latLonToVec3(48.8566, 2.3522, R),
    ];

    secondaryCities.forEach((dest) => {
      const pts = [];
      for (let i = 0; i <= 32; i++) {
        const t = i / 32;
        const p = new THREE.Vector3().lerpVectors(tokyo, dest, t).normalize();
        p.multiplyScalar(R + Math.sin(Math.PI * t) * 0.54);
        pts.push(p);
      }
      g.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(pts),
          registerMat('globe', new THREE.LineBasicMaterial({ color: palette.primary, opacity: 0.3 }), 'primary', 0.3)
        )
      );
    });

    for (let i = 0; i < 4; i++) {
      const role = i % 2 === 0 ? 'accent' : 'primary';
      const pkt = new THREE.Mesh(
        new THREE.SphereGeometry(0.08, 12, 12),
        registerMat('globe', new THREE.MeshBasicMaterial({ color: palette[role], opacity: 0.95 }), role, 0.95)
      );
      g.add(pkt);
      anim.globePackets.push({ mesh: pkt, curve: arcCurve, t: i * 0.25, speed: 0.18 });
    }

    g.rotation.y = -2.45;
    g.rotation.x = 0.28;
    g.userData.orbitRing = orbitRing;
  }

  // =========================================================================
  // SCENE 3: 4-Tier Distributed Systems Topology (FIXED: Dynamic Connected Lines)
  // =========================================================================
  function buildArchitectureScene() {
    const g = groups.architecture;

    const tiers = [
      { y: -2.05, radius: 2.95, nodes: 10, role: 'tertiary' }, // Tier 1: Multi-OEM Edge
      { y: -0.68, radius: 2.28, nodes: 8, role: 'primary' },   // Tier 2: Standard Schema
      { y: 0.72, radius: 1.85, nodes: 8, role: 'secondary' },  // Tier 3: Serverless AWS Core
      { y: 2.1, radius: 1.22, nodes: 5, role: 'accent' },      // Tier 4: Operator Control & AI
    ];

    const tierNodeMeta = [];

    tiers.forEach((tier, tIdx) => {
      const tierGroup = new THREE.Group();
      tierGroup.position.y = tier.y;

      const ringMat = registerMat(
        'architecture',
        new THREE.MeshBasicMaterial({ color: palette[tier.role], opacity: 0.56 }),
        tier.role,
        0.56
      );
      const ring = new THREE.Mesh(new THREE.TorusGeometry(tier.radius, 0.015, 10, 80), ringMat);
      ring.rotation.x = Math.PI / 2;
      tierGroup.add(ring);

      const nodeList = [];
      for (let i = 0; i < tier.nodes; i++) {
        const baseAngle = (i / tier.nodes) * Math.PI * 2 + tIdx * 0.35;
        const x = Math.cos(baseAngle) * tier.radius;
        const z = Math.sin(baseAngle) * tier.radius;

        const nodeGeo = tIdx === 2 ? new THREE.BoxGeometry(0.24, 0.24, 0.24) : new THREE.OctahedronGeometry(0.16, 0);
        const nodeMat = registerMat(
          'architecture',
          new THREE.MeshStandardMaterial({
            color: palette[tier.role],
            emissive: palette[tier.role],
            emissiveIntensity: 0.45,
            roughness: 0.3,
            metalness: 0.5,
            opacity: 0.95,
          }),
          tier.role,
          0.95
        );
        const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
        nodeMesh.position.set(x, 0, z);
        tierGroup.add(nodeMesh);

        nodeList.push({ tierGroup, baseAngle, radius: tier.radius, y: tier.y });
      }

      g.add(tierGroup);
      anim.archTiers.push({
        group: tierGroup,
        speed: (tIdx % 2 === 0 ? 1 : -1) * (0.06 + tIdx * 0.016),
      });
      tierNodeMeta.push(nodeList);
    });

    // Dynamic vertical interconnect fibers & pulse spheres whose endpoints recompute from live tier rotation
    for (let t = 0; t < tierNodeMeta.length - 1; t++) {
      const lower = tierNodeMeta[t];
      const upper = tierNodeMeta[t + 1];
      const upperRole = tiers[t + 1].role;

      lower.forEach((n1, idx) => {
        const n2 = upper[idx % upper.length];
        const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
        const lineMat = registerMat(
          'architecture',
          new THREE.LineBasicMaterial({ color: palette[upperRole], opacity: 0.26 }),
          upperRole,
          0.26
        );
        const line = new THREE.Line(lineGeo, lineMat);
        g.add(line);

        let pulseMesh = null;
        if (idx % 2 === 0) {
          pulseMesh = new THREE.Mesh(
            new THREE.SphereGeometry(0.058, 8, 8),
            registerMat('architecture', new THREE.MeshBasicMaterial({ color: palette[upperRole], opacity: 0.95 }), upperRole, 0.95)
          );
          g.add(pulseMesh);
        }

        anim.archLinks.push({
          n1,
          n2,
          line,
          pulseMesh,
          t: (idx * 0.19 + t * 0.33) % 1,
          speed: 0.3 + t * 0.07,
        });
      });
    }
  }

  // Update vertex colors & material colors in-place (zero rebuildAll flash!)
  function applyThemeColorsInPlace() {
    scene.fog.color.setHex(palette.fog);
    const cPrimary = new THREE.Color(palette.primary);
    const cSecondary = new THREE.Color(palette.secondary);
    const cAccent = new THREE.Color(palette.accent);

    if (anim.lidarPointColors) {
      const { attr, meta } = anim.lidarPointColors;
      for (let i = 0; i < meta.length; i++) {
        const { block, dist } = meta[i];
        const col =
          block > 0.2
            ? cAccent.clone().lerp(cPrimary, 0.38)
            : cSecondary.clone().lerp(cPrimary, Math.max(0, 1 - dist / 8.5));
        attr.setXYZ(i, col.r, col.g, col.b);
      }
      attr.needsUpdate = true;
    }

    if (anim.globePointColors) {
      const { attr, yNorms } = anim.globePointColors;
      for (let i = 0; i < yNorms.length; i++) {
        const col = cSecondary.clone().lerp(cPrimary, yNorms[i]);
        attr.setXYZ(i, col.r, col.g, col.b);
      }
      attr.needsUpdate = true;
    }

    Object.keys(materialRegistry).forEach((modeKey) => {
      materialRegistry[modeKey].forEach(({ mat, role }) => {
        if (role === 'points') {
          mat.blending = palette.blending;
          mat.needsUpdate = true;
          return;
        }
        const hex = palette[role] ?? palette.primary;
        if (mat.color) mat.color.setHex(hex);
        if (mat.emissive) mat.emissive.setHex(hex);
      });
    });
  }

  function applySceneWeights() {
    Object.keys(groups).forEach((modeKey) => {
      const w = sceneWeights[modeKey];
      const g = groups[modeKey];
      g.visible = w > 0.005;
      // Subtle scale lift during crossfade (0.94 -> 1.0)
      const s = 0.94 + 0.06 * w;
      g.scale.setScalar(s);
      materialRegistry[modeKey].forEach(({ mat, baseOpacity }) => {
        mat.opacity = baseOpacity * w;
      });
    });
  }

  // Compute live world-local coordinates of an architecture tier node (fixes detached lines!)
  const tmpP1 = new THREE.Vector3();
  const tmpP2 = new THREE.Vector3();
  function updateArchLinks(dt, speedFactor) {
    anim.archLinks.forEach((link) => {
      const a1 = link.n1.baseAngle - link.n1.tierGroup.rotation.y;
      const a2 = link.n2.baseAngle - link.n2.tierGroup.rotation.y;
      tmpP1.set(Math.cos(a1) * link.n1.radius, link.n1.y, Math.sin(a1) * link.n1.radius);
      tmpP2.set(Math.cos(a2) * link.n2.radius, link.n2.y, Math.sin(a2) * link.n2.radius);

      const posAttr = link.line.geometry.attributes.position;
      posAttr.setXYZ(0, tmpP1.x, tmpP1.y, tmpP1.z);
      posAttr.setXYZ(1, tmpP2.x, tmpP2.y, tmpP2.z);
      posAttr.needsUpdate = true;

      if (link.pulseMesh) {
        link.t = (link.t + dt * link.speed * speedFactor) % 1;
        link.pulseMesh.position.lerpVectors(tmpP1, tmpP2, link.t);
      }
    });
  }

  // Pointer parallax + desktop-only drag orbit (mobile scroll stays 100% free!)
  const pointer = { x: 0, y: 0, dragging: false, lastX: 0, lastY: 0, targetRotY: 0, targetRotX: 0 };

  function onPointerDown(e) {
    if (isCoarsePointer || e.pointerType === 'touch') return;
    pointer.dragging = true;
    pointer.lastX = e.clientX;
    pointer.lastY = e.clientY;
  }

  function onPointerMove(e) {
    if (e.pointerType === 'touch') return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    }
    if (pointer.dragging) {
      const dx = e.clientX - pointer.lastX;
      const dy = e.clientY - pointer.lastY;
      pointer.targetRotY += dx * 0.0055;
      pointer.targetRotX = THREE.MathUtils.clamp(pointer.targetRotX + dy * 0.0038, -0.5, 0.5);
      pointer.lastX = e.clientX;
      pointer.lastY = e.clientY;
    }
  }

  function onPointerUp() {
    pointer.dragging = false;
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUp, { passive: true });

  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const w = parent.clientWidth;
    const h = parent.clientHeight;
    if (w === 0 || h === 0) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);

    worldRoot.position.x = w > 960 ? 2.75 : 0;
    worldRoot.position.y = w > 960 ? 0.2 : 0.35;
    const scale = w < 640 ? 0.76 : w < 960 ? 0.9 : 1.08;
    worldRoot.scale.setScalar(scale);
    if (prefersReduced) {
      renderer.render(scene, camera);
    }
  }

  window.addEventListener('resize', resize, { passive: true });

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !prefersReduced && !rafId) {
          clock.getDelta();
          tick();
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.02 }
    );
    obs.observe(canvas);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && isVisible && !prefersReduced && !rafId) {
      clock.getDelta();
      tick();
    }
  });

  buildLidarScene();
  buildGlobeScene();
  buildArchitectureScene();
  applyThemeColorsInPlace();
  updateArchLinks(0, 0);
  applySceneWeights();
  resize();

  if (callbacks.onModeChange) {
    callbacks.onModeChange(currentMode, SCENE_META[currentMode]);
  }

  // Position shuttles & packets for initial frame
  function stepObjects(dt, elapsed, speedFactor) {
    // 1. L4 Fleet
    if (groups.lidar.visible) {
      const g = groups.lidar;
      if (!pointer.dragging) g.rotation.y += dt * 0.065 * speedFactor;
      if (g.userData.cloudCore) {
        g.userData.cloudCore.rotation.y += dt * 0.36 * speedFactor;
        g.userData.cloudCore.rotation.x += dt * 0.2 * speedFactor;
      }
      if (g.userData.cloudOuter) g.userData.cloudOuter.rotation.y -= dt * 0.18 * speedFactor;
      if (g.userData.halo) g.userData.halo.rotation.z += dt * 0.28 * speedFactor;

      const w = sceneWeights.lidar;
      anim.shuttles.forEach((s) => {
        s.t = (s.t + dt * s.speed * speedFactor) % 1;
        const pos = s.curve.getPointAt(s.t);
        const nextPos = s.curve.getPointAt((s.t + 0.01) % 1);
        s.group.position.copy(pos);
        s.group.lookAt(nextPos);

        const pulse = 1 + 0.5 * ((Math.sin(elapsed * 2.6 + s.phase) + 1) * 0.5);
        s.ring.scale.setScalar(pulse);
        s.ring.material.opacity = Math.max(0.05, 0.65 - (pulse - 1) * 0.85) * w;

        const attr = s.beam.geometry.attributes.position;
        attr.setXYZ(0, pos.x, pos.y + 0.12, pos.z);
        attr.setXYZ(1, s.cloudCenter.x, s.cloudCenter.y, s.cloudCenter.z);
        attr.needsUpdate = true;
      });
    }

    // 2. Globe
    if (groups.globe.visible) {
      const g = groups.globe;
      if (!pointer.dragging) g.rotation.y += dt * 0.11 * speedFactor;
      if (g.userData.orbitRing) g.userData.orbitRing.rotation.z += dt * 0.14 * speedFactor;
      anim.globePackets.forEach((p) => {
        p.t = (p.t + dt * p.speed * speedFactor) % 1;
        p.mesh.position.copy(p.curve.getPointAt(p.t));
      });
    }

    // 3. Systems Topology (nodes + dynamically connected fibers stay 100% locked!)
    if (groups.architecture.visible) {
      const g = groups.architecture;
      if (!pointer.dragging) g.rotation.y += dt * 0.09 * speedFactor;
      anim.archTiers.forEach((tier) => {
        tier.group.rotation.y += dt * tier.speed * speedFactor;
      });
      updateArchLinks(dt, speedFactor);
    }
  }

  // Initial static placement (even when prefers-reduced-motion is active!)
  stepObjects(0, 0, 0);
  renderer.render(scene, camera);

  const clock = new THREE.Clock();

  function tick() {
    if (!isVisible || document.hidden) {
      rafId = null;
      return;
    }
    rafId = requestAnimationFrame(tick);

    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;
    const speedFactor = 0.6;

    // Smooth crossfade weights (~380ms eased blend, zero 1-frame hard cut!)
    let weightsChanged = false;
    Object.keys(sceneWeights).forEach((key) => {
      const target = key === currentMode ? 1 : 0;
      const diff = target - sceneWeights[key];
      if (Math.abs(diff) > 0.002) {
        sceneWeights[key] += diff * Math.min(1, dt * 7.5);
        weightsChanged = true;
      } else if (sceneWeights[key] !== target) {
        sceneWeights[key] = target;
        weightsChanged = true;
      }
    });
    if (weightsChanged) applySceneWeights();

    // Smooth camera interpolation toward active mode's ideal framing + subtle pointer parallax
    const camGoal = camTargets[currentMode] || camTargets.lidar;
    camera.position.x += (camGoal.x + pointer.x * 0.55 - camera.position.x) * 0.055;
    camera.position.y += (camGoal.y - pointer.y * 0.38 - camera.position.y) * 0.055;
    camera.position.z += (camGoal.z - camera.position.z) * 0.055;
    camera.lookAt(worldRoot.position.x * 0.35, 0.08, 0);

    // Gentle damped orbit rotation (never snaps abruptly!)
    worldRoot.rotation.y += (pointer.targetRotY - worldRoot.rotation.y) * 0.07;
    worldRoot.rotation.x += (pointer.targetRotX - worldRoot.rotation.x) * 0.07;

    stepObjects(dt, elapsed, speedFactor);
    renderer.render(scene, camera);
  }

  // Respect prefers-reduced-motion strictly: stop RAF loop when user requests reduced motion
  if (!prefersReduced) {
    tick();
  }

  return {
    setMode(mode) {
      if (!groups[mode] || mode === currentMode) return;
      currentMode = mode;
      // Smoothly ease orbit back toward neutral instead of snapping
      pointer.targetRotX *= 0.25;
      pointer.targetRotY *= 0.25;
      if (prefersReduced) {
        Object.keys(sceneWeights).forEach((k) => {
          sceneWeights[k] = k === currentMode ? 1 : 0;
        });
        camera.position.copy(camTargets[currentMode]);
        camera.lookAt(worldRoot.position.x * 0.35, 0.08, 0);
        applySceneWeights();
        renderer.render(scene, camera);
      }
      if (callbacks.onModeChange) {
        callbacks.onModeChange(currentMode, SCENE_META[currentMode]);
      }
    },
    setTheme(theme) {
      if (theme === currentTheme) return;
      currentTheme = theme;
      palette = getPalette(theme);
      applyThemeColorsInPlace();
      applySceneWeights();
      if (prefersReduced) {
        renderer.render(scene, camera);
      }
    },
    getMeta(mode) {
      return SCENE_META[mode] || SCENE_META.lidar;
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.dispose();
    },
  };
}

function renderFallback2D(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const parent = canvas.parentElement;
  canvas.width = parent ? parent.clientWidth : 1200;
  canvas.height = parent ? parent.clientHeight : 700;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const cx = canvas.width * 0.72;
  const cy = canvas.height * 0.5;
  for (let r = 60; r <= 260; r += 50) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(214, 169, 100, 0.24)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
}
