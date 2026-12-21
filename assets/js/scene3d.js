import * as THREE from '../vendor/three.module.min.js';

/**
 * Interactive 3D WebGL Engine for Ryota Sako's Portfolio
 * Modes:
 *  1. 'lidar'        — Autonomous Mobility L4 LiDAR Corridor & Serverless Telemetry Cloud
 *  2. 'globe'        — Tokyo (UTokyo · SoftBank/BOLDLY) -> Los Angeles (UCLA Anderson MBA) Geodesic Globe
 *  3. 'architecture' — 10,000+ Vehicle Fault-Isolated Distributed Systems Topology
 */

const SCENE_META = {
  lidar: {
    badge: 'WEBGL · L4 LIDAR TELEMETRY',
    caption: 'Real-time 3D LiDAR point-cloud corridor with autonomous bus trajectories beaming telemetry to a serverless cloud cluster.',
    coords: '35.6762° N, 139.6503° E · LEVEL 4 OPS',
  },
  globe: {
    badge: 'WEBGL · TOKYO → LOS ANGELES',
    caption: 'Geodesic trajectory from aerospace engineering & L4 mobility leadership in Tokyo to UCLA Anderson MBA in Los Angeles.',
    coords: 'TYO 35.68°N → LA 34.07°N · 8,815 KM',
  },
  architecture: {
    badge: 'WEBGL · 10K-SCALE TOPOLOGY',
    caption: '4-tier fault-isolated architecture: 40+ OEM models → Standard Data Model → 50 Serverless APIs → 23 Sites & 1,000+ Staff.',
    coords: 'MQTT · PROTOBUF · AWS SERVERLESS',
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
    // Warm Stone Paper — Sculptural Graphite + Burnished Amber
    return {
      bg: 0xfaf8f5,
      fog: 0xfaf8f5,
      cyan: 0x3b352e,
      blue: 0x8f877d,
      gold: 0x9a6728,
      emerald: 0x5c554c,
      grid: 0xd6cfc4,
      pointAlpha: 0.62,
      lineAlpha: 0.34,
      blending: THREE.NormalBlending,
    };
  }
  // Warm Obsidian Cinema — Warm Ash Silver + Burnished Tungsten Gold (#D6A964)
  return {
    bg: 0x111110,
    fog: 0x111110,
    cyan: 0xd8d1c5,
    blue: 0x57524b,
    gold: 0xd6a964,
    emerald: 0xa89f91,
    grid: 0x3b3834,
    pointAlpha: 0.78,
    lineAlpha: 0.36,
    blending: THREE.AdditiveBlending,
  };
}

export function initScene3D(canvas, callbacks = {}) {
  if (!canvas) return null;

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    renderFallback2D(canvas);
    return {
      setMode: () => {},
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
  scene.fog = new THREE.FogExp2(palette.fog, 0.045);

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 120);
  camera.position.set(0.8, 3.6, 11.2);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  // Root container offset slightly to the right on wide desktop so the 3D artwork balances the left typography
  const worldRoot = new THREE.Group();
  scene.add(worldRoot);

  // Subtle ambient & point lights for meshes
  const ambient = new THREE.AmbientLight(0xffffff, 0.75);
  scene.add(ambient);
  const keyLight = new THREE.PointLight(0x38bdf8, 2.2, 40);
  keyLight.position.set(6, 9, 8);
  scene.add(keyLight);
  const warmLight = new THREE.PointLight(0xf5b82e, 1.4, 35);
  warmLight.position.set(-7, 4, 6);
  scene.add(warmLight);

  // Groups for each 3D mode
  const groups = {
    lidar: new THREE.Group(),
    globe: new THREE.Group(),
    architecture: new THREE.Group(),
  };

  Object.values(groups).forEach((g) => worldRoot.add(g));

  // Animation state holders
  const anim = {
    shuttles: [],
    radarRings: [],
    telemetryPulses: [],
    globePackets: [],
    archPulses: [],
    archTiers: [],
    lidarField: null,
  };

  // =========================================================================
  // SCENE 1: L4 Autonomous Mobility LiDAR Corridor & Serverless Cloud
  // =========================================================================
  function buildLidarScene() {
    clearGroup(groups.lidar);
    anim.shuttles = [];
    anim.radarRings = [];
    anim.telemetryPulses = [];

    const g = groups.lidar;

    // 1. LiDAR Point-Cloud Terrain / Urban Grid
    const cols = 46;
    const rows = 46;
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cCyan = new THREE.Color(palette.cyan);
    const cBlue = new THREE.Color(palette.blue);
    const cGold = new THREE.Color(palette.gold);

    let ptr = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        const x = (ix - cols / 2) * 0.34;
        const z = (iz - rows / 2) * 0.34;
        const dist = Math.hypot(x, z);
        // Sculpted urban blocks + gentle wave
        const block = (Math.abs(Math.sin(x * 0.85)) > 0.78 && Math.abs(Math.cos(z * 0.85)) > 0.78 && dist > 1.8)
          ? 0.55 + 0.45 * Math.sin(ix * 1.7 + iz * 2.3)
          : 0;
        const y = -1.75 + Math.sin(x * 0.42) * Math.cos(z * 0.42) * 0.22 + block;

        positions[ptr * 3] = x;
        positions[ptr * 3 + 1] = y;
        positions[ptr * 3 + 2] = z;

        const mixColor = block > 0.2 ? cGold.clone().lerp(cCyan, 0.4) : cBlue.clone().lerp(cCyan, Math.max(0, 1 - dist / 8.5));
        colors[ptr * 3] = mixColor.r;
        colors[ptr * 3 + 1] = mixColor.g;
        colors[ptr * 3 + 2] = mixColor.b;
        ptr++;
      }
    }

    const pcGeo = new THREE.BufferGeometry();
    pcGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pcGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const pcMat = new THREE.PointsMaterial({
      size: 0.082,
      vertexColors: true,
      transparent: true,
      opacity: currentTheme === 'light' ? 0.8 : 0.92,
      blending: palette.blending,
      depthWrite: false,
    });
    const pointCloud = new THREE.Points(pcGeo, pcMat);
    g.add(pointCloud);
    anim.lidarField = pointCloud;

    // 2. Glowing Autonomous Bus Spline Routes (3 intersecting L4 corridors)
    const routeConfigs = [
      {
        pts: [
          new THREE.Vector3(-5.8, -1.35, -3.2),
          new THREE.Vector3(-2.6, -1.35, -1.0),
          new THREE.Vector3(0.4, -1.35, 0.2),
          new THREE.Vector3(3.4, -1.35, -0.9),
          new THREE.Vector3(6.0, -1.35, 1.8),
        ],
        color: palette.cyan,
      },
      {
        pts: [
          new THREE.Vector3(-4.5, -1.35, 3.8),
          new THREE.Vector3(-1.4, -1.35, 1.6),
          new THREE.Vector3(0.4, -1.35, 0.2),
          new THREE.Vector3(2.2, -1.35, 2.3),
          new THREE.Vector3(5.2, -1.35, 3.6),
        ],
        color: palette.gold,
      },
      {
        pts: [
          new THREE.Vector3(-1.8, -1.35, -5.2),
          new THREE.Vector3(-0.3, -1.35, -2.0),
          new THREE.Vector3(0.4, -1.35, 0.2),
          new THREE.Vector3(-0.9, -1.35, 3.2),
          new THREE.Vector3(-2.8, -1.35, 5.4),
        ],
        color: palette.emerald,
      },
    ];

    // 3. Floating Serverless Cloud Hub above the fleet
    const cloudCenter = new THREE.Vector3(0.4, 2.55, 0.1);
    const cloudCoreGeo = new THREE.OctahedronGeometry(0.52, 1);
    const cloudCoreMat = new THREE.MeshBasicMaterial({
      color: palette.cyan,
      wireframe: true,
      transparent: true,
      opacity: 0.78,
    });
    const cloudCore = new THREE.Mesh(cloudCoreGeo, cloudCoreMat);
    cloudCore.position.copy(cloudCenter);
    g.add(cloudCore);

    const cloudOuterGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const cloudOuterMat = new THREE.MeshBasicMaterial({
      color: palette.gold,
      wireframe: true,
      transparent: true,
      opacity: currentTheme === 'light' ? 0.34 : 0.38,
    });
    const cloudOuter = new THREE.Mesh(cloudOuterGeo, cloudOuterMat);
    cloudOuter.position.copy(cloudCenter);
    g.add(cloudOuter);

    // Subtle orbital halo around cloud hub
    const haloGeo = new THREE.RingGeometry(1.42, 1.47, 64);
    const haloMat = new THREE.MeshBasicMaterial({
      color: palette.cyan,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.4,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.position.copy(cloudCenter);
    halo.rotation.x = Math.PI / 2.2;
    g.add(halo);

    routeConfigs.forEach((cfg, idx) => {
      const curve = new THREE.CatmullRomCurve3(cfg.pts);
      const sampled = curve.getPoints(90);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(sampled);
      const lineMat = new THREE.LineBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.72,
      });
      g.add(new THREE.Line(lineGeo, lineMat));

      // Two autonomous shuttles per corridor
      for (let s = 0; s < 2; s++) {
        const vehicleGroup = new THREE.Group();
        const bodyGeo = new THREE.BoxGeometry(0.42, 0.19, 0.22);
        const bodyMat = new THREE.MeshStandardMaterial({
          color: cfg.color,
          emissive: cfg.color,
          emissiveIntensity: 0.65,
          roughness: 0.25,
          metalness: 0.6,
        });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        vehicleGroup.add(body);

        // Pulsing LiDAR scan ring around vehicle
        const ringGeo = new THREE.RingGeometry(0.28, 0.34, 32);
        const ringMat = new THREE.MeshBasicMaterial({
          color: cfg.color,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.65,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = -0.06;
        vehicleGroup.add(ring);
        g.add(vehicleGroup);

        // Dynamic telemetry beam from shuttle up to serverless cloud hub
        const beamGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(),
          cloudCenter.clone(),
        ]);
        const beamMat = new THREE.LineBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: 0.22,
        });
        const beam = new THREE.Line(beamGeo, beamMat);
        g.add(beam);

        anim.shuttles.push({
          group: vehicleGroup,
          ring,
          beam,
          curve,
          t: (idx * 0.27 + s * 0.52) % 1,
          speed: 0.045 + idx * 0.008,
          phase: idx * 2.1 + s * Math.PI,
          cloudCenter,
        });
      }
    });

    // Store cloud meshes for gentle spin
    g.userData.cloudCore = cloudCore;
    g.userData.cloudOuter = cloudOuter;
    g.userData.halo = halo;
  }

  // =========================================================================
  // SCENE 2: Tokyo -> Los Angeles Geodesic Career Trajectory Globe
  // =========================================================================
  function buildGlobeScene() {
    clearGroup(groups.globe);
    anim.globePackets = [];

    const g = groups.globe;
    const R = 3.05;

    // 1. Fibonacci Sphere Dot-Matrix Globe
    const dotCount = 1900;
    const positions = new Float32Array(dotCount * 3);
    const colors = new Float32Array(dotCount * 3);
    const cCyan = new THREE.Color(palette.cyan);
    const cBlue = new THREE.Color(palette.blue);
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

      const mix = cBlue.clone().lerp(cCyan, (y / R + 1) * 0.5);
      colors[i * 3] = mix.r;
      colors[i * 3 + 1] = mix.g;
      colors[i * 3 + 2] = mix.b;
    }

    const spherePtsGeo = new THREE.BufferGeometry();
    spherePtsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    spherePtsGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const spherePtsMat = new THREE.PointsMaterial({
      size: 0.068,
      vertexColors: true,
      transparent: true,
      opacity: currentTheme === 'light' ? 0.82 : 0.92,
      blending: palette.blending,
      depthWrite: false,
    });
    g.add(new THREE.Points(spherePtsGeo, spherePtsMat));

    // Wireframe lat/lon cage
    const cageGeo = new THREE.SphereGeometry(R * 0.992, 24, 16);
    const cageMat = new THREE.MeshBasicMaterial({
      color: palette.cyan,
      wireframe: true,
      transparent: true,
      opacity: currentTheme === 'light' ? 0.14 : 0.09,
    });
    g.add(new THREE.Mesh(cageGeo, cageMat));

    // Tilted outer orbital ring
    const orbitGeo = new THREE.TorusGeometry(R + 0.65, 0.012, 12, 120);
    const orbitMat = new THREE.MeshBasicMaterial({
      color: palette.gold,
      transparent: true,
      opacity: 0.45,
    });
    const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
    orbitRing.rotation.x = Math.PI / 2.6;
    orbitRing.rotation.y = 0.35;
    g.add(orbitRing);

    // 2. Tokyo & Los Angeles Beacons + Pacific Geodesic Arc
    const tokyo = latLonToVec3(35.6762, 139.6503, R);
    const la = latLonToVec3(34.0703, -118.4468, R);

    [
      { pos: tokyo, color: palette.cyan },
      { pos: la, color: palette.gold },
    ].forEach(({ pos, color }) => {
      const beaconGeo = new THREE.SphereGeometry(0.11, 16, 16);
      const beaconMat = new THREE.MeshBasicMaterial({ color });
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.copy(pos);
      g.add(beacon);

      const haloGeo = new THREE.RingGeometry(0.18, 0.25, 32);
      const haloMat = new THREE.MeshBasicMaterial({
        color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.78,
      });
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      haloMesh.position.copy(pos.clone().multiplyScalar(1.015));
      haloMesh.lookAt(pos.clone().multiplyScalar(2));
      g.add(haloMesh);
    });

    // Build smooth great-circle elevated arc from Tokyo to Los Angeles
    const arcPts = [];
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const p = new THREE.Vector3().lerpVectors(tokyo, la, t).normalize();
      const elevation = Math.sin(Math.PI * t) * 1.15;
      p.multiplyScalar(R + elevation);
      arcPts.push(p);
    }
    const arcCurve = new THREE.CatmullRomCurve3(arcPts);
    const arcTubeGeo = new THREE.TubeGeometry(arcCurve, 72, 0.025, 8, false);
    const arcTubeMat = new THREE.MeshBasicMaterial({
      color: palette.gold,
      transparent: true,
      opacity: 0.9,
    });
    g.add(new THREE.Mesh(arcTubeGeo, arcTubeMat));

    // Secondary partner arcs (Tokyo -> China / Europe / Arizona / Texas)
    const secondaryCities = [
      latLonToVec3(33.4255, -111.94, R), // ASU, Arizona
      latLonToVec3(30.6187, -96.3365, R), // Texas A&M
      latLonToVec3(59.437, 24.7536, R), // Estonia (OEM partner)
      latLonToVec3(48.8566, 2.3522, R), // France (OEM partner)
    ];

    secondaryCities.forEach((dest) => {
      const pts = [];
      for (let i = 0; i <= 32; i++) {
        const t = i / 32;
        const p = new THREE.Vector3().lerpVectors(tokyo, dest, t).normalize();
        p.multiplyScalar(R + Math.sin(Math.PI * t) * 0.55);
        pts.push(p);
      }
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({
        color: palette.cyan,
        transparent: true,
        opacity: 0.34,
      });
      g.add(new THREE.Line(lineGeo, lineMat));
    });

    // Traveling luminous packets along Tokyo -> LA arc
    for (let i = 0; i < 4; i++) {
      const pktGeo = new THREE.SphereGeometry(0.085, 12, 12);
      const pktMat = new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? palette.gold : palette.cyan });
      const pkt = new THREE.Mesh(pktGeo, pktMat);
      g.add(pkt);
      anim.globePackets.push({ mesh: pkt, curve: arcCurve, t: i * 0.25, speed: 0.2 });
    }

    // Orient globe so Pacific (Tokyo + LA) faces camera clearly
    g.rotation.y = -2.45;
    g.rotation.x = 0.28;
    g.userData.orbitRing = orbitRing;
  }

  // =========================================================================
  // SCENE 3: 4-Tier 10,000+ Scale Distributed Architecture Topology
  // =========================================================================
  function buildArchitectureScene() {
    clearGroup(groups.architecture);
    anim.archPulses = [];
    anim.archTiers = [];

    const g = groups.architecture;

    const tiers = [
      { y: -2.1, radius: 3.0, nodes: 10, color: palette.emerald }, // Tier 1: 40+ OEM Vehicles / 6 Vendors
      { y: -0.7, radius: 2.3, nodes: 8, color: palette.cyan },     // Tier 2: Standard Data Model (MQTT/Protobuf)
      { y: 0.75, radius: 1.9, nodes: 8, color: palette.blue },     // Tier 3: 50 Serverless AWS APIs (Fault-Isolated)
      { y: 2.15, radius: 1.25, nodes: 5, color: palette.gold },    // Tier 4: 23 Sites & 1,000+ Operator Control Plane
    ];

    const tierNodePositions = [];

    tiers.forEach((tier, tIdx) => {
      const tierGroup = new THREE.Group();
      tierGroup.position.y = tier.y;

      // Translucent architectural ring platform
      const ringGeo = new THREE.TorusGeometry(tier.radius, 0.015, 10, 80);
      const ringMat = new THREE.MeshBasicMaterial({
        color: tier.color,
        transparent: true,
        opacity: 0.62,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      tierGroup.add(ring);

      const positions = [];
      for (let i = 0; i < tier.nodes; i++) {
        const angle = (i / tier.nodes) * Math.PI * 2 + tIdx * 0.35;
        const x = Math.cos(angle) * tier.radius;
        const z = Math.sin(angle) * tier.radius;
        const worldPos = new THREE.Vector3(x, tier.y, z);
        positions.push(worldPos);

        const nodeGeo = tIdx === 2
          ? new THREE.BoxGeometry(0.24, 0.24, 0.24)
          : new THREE.OctahedronGeometry(0.16, 0);
        const nodeMat = new THREE.MeshStandardMaterial({
          color: tier.color,
          emissive: tier.color,
          emissiveIntensity: 0.55,
          roughness: 0.3,
          metalness: 0.5,
        });
        const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
        nodeMesh.position.set(x, 0, z);
        tierGroup.add(nodeMesh);
      }

      g.add(tierGroup);
      anim.archTiers.push({ group: tierGroup, speed: (tIdx % 2 === 0 ? 1 : -1) * (0.08 + tIdx * 0.02) });
      tierNodePositions.push(positions);
    });

    // Vertical interconnect fibers + flowing data packets between tiers
    for (let t = 0; t < tierNodePositions.length - 1; t++) {
      const lower = tierNodePositions[t];
      const upper = tierNodePositions[t + 1];

      lower.forEach((p1, idx) => {
        const p2 = upper[idx % upper.length];
        const lineGeo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
        const lineMat = new THREE.LineBasicMaterial({
          color: tiers[t + 1].color,
          transparent: true,
          opacity: 0.25,
        });
        g.add(new THREE.Line(lineGeo, lineMat));

        if (idx % 2 === 0) {
          const pktGeo = new THREE.SphereGeometry(0.06, 8, 8);
          const pktMat = new THREE.MeshBasicMaterial({ color: tiers[t + 1].color });
          const pkt = new THREE.Mesh(pktGeo, pktMat);
          g.add(pkt);
          anim.archPulses.push({
            mesh: pkt,
            start: p1,
            end: p2,
            t: (idx * 0.19 + t * 0.33) % 1,
            speed: 0.32 + t * 0.08,
          });
        }
      });
    }
  }

  function clearGroup(group) {
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      if (child.geometry) child.geometry.dispose();
      if (child.material) {
        if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
        else child.material.dispose();
      }
    }
  }

  function rebuildAll() {
    scene.fog = new THREE.FogExp2(palette.fog, 0.042);
    buildLidarScene();
    buildGlobeScene();
    buildArchitectureScene();
    applyModeVisibility();
  }

  function applyModeVisibility() {
    Object.entries(groups).forEach(([key, group]) => {
      group.visible = key === currentMode;
    });
    if (callbacks.onModeChange) {
      callbacks.onModeChange(currentMode, SCENE_META[currentMode]);
    }
  }

  // Pointer parallax + click-and-drag orbit
  const pointer = { x: 0, y: 0, dragging: false, lastX: 0, lastY: 0, rotY: 0, rotX: 0 };

  function onPointerDown(e) {
    pointer.dragging = true;
    pointer.lastX = e.clientX;
    pointer.lastY = e.clientY;
  }

  function onPointerMove(e) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    }
    if (pointer.dragging) {
      const dx = e.clientX - pointer.lastX;
      const dy = e.clientY - pointer.lastY;
      pointer.rotY += dx * 0.006;
      pointer.rotX = THREE.MathUtils.clamp(pointer.rotX + dy * 0.004, -0.55, 0.55);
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

  // Resize handler
  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const w = parent.clientWidth;
    const h = parent.clientHeight;
    if (w === 0 || h === 0) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);

    // Offset artwork subtly to the right on wide desktop so it frames cleanly beside the Apple-minimal left hero copy
    worldRoot.position.x = w > 960 ? 2.75 : 0;
    worldRoot.position.y = w > 960 ? 0.25 : 0.35;
    const scale = w < 640 ? 0.78 : w < 960 ? 0.92 : 1.12;
    worldRoot.scale.setScalar(scale);
  }

  window.addEventListener('resize', resize, { passive: true });

  // Pause rendering when hero scrolled off-screen
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
      },
      { threshold: 0.02 }
    );
    obs.observe(canvas);
  }

  rebuildAll();
  resize();

  const clock = new THREE.Clock();

  function tick() {
    rafId = requestAnimationFrame(tick);
    if (!isVisible) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;
    const speedFactor = prefersReduced ? 0.1 : 0.55;

    // Gentle camera parallax
    const targetCamX = pointer.x * 0.65;
    const targetCamY = 3.15 - pointer.y * 0.45;
    camera.position.x += (targetCamX - camera.position.x) * 0.04;
    camera.position.y += (targetCamY - camera.position.y) * 0.04;
    camera.lookAt(worldRoot.position.x * 0.35, 0.1, 0);

    // Smoothly blend user orbit rotation
    worldRoot.rotation.y += (pointer.rotY - worldRoot.rotation.y) * 0.08;
    worldRoot.rotation.x += (pointer.rotX - worldRoot.rotation.x) * 0.08;

    if (currentMode === 'lidar') {
      const g = groups.lidar;
      if (!pointer.dragging) {
        g.rotation.y += dt * 0.075 * speedFactor;
      }
      if (g.userData.cloudCore) {
        g.userData.cloudCore.rotation.y += dt * 0.45 * speedFactor;
        g.userData.cloudCore.rotation.x += dt * 0.25 * speedFactor;
      }
      if (g.userData.cloudOuter) {
        g.userData.cloudOuter.rotation.y -= dt * 0.22 * speedFactor;
      }
      if (g.userData.halo) {
        g.userData.halo.rotation.z += dt * 0.35 * speedFactor;
      }

      anim.shuttles.forEach((s) => {
        s.t = (s.t + dt * s.speed * speedFactor) % 1;
        const pos = s.curve.getPointAt(s.t);
        const nextPos = s.curve.getPointAt((s.t + 0.01) % 1);
        s.group.position.copy(pos);
        s.group.lookAt(nextPos);

        const pulse = 1 + 0.55 * ((Math.sin(elapsed * 3.0 + s.phase) + 1) * 0.5);
        s.ring.scale.setScalar(pulse);
        s.ring.material.opacity = 0.72 - (pulse - 1) * 0.9;

        const attr = s.beam.geometry.attributes.position;
        attr.setXYZ(0, pos.x, pos.y + 0.12, pos.z);
        attr.setXYZ(1, s.cloudCenter.x, s.cloudCenter.y, s.cloudCenter.z);
        attr.needsUpdate = true;
      });
    } else if (currentMode === 'globe') {
      const g = groups.globe;
      if (!pointer.dragging) {
        g.rotation.y += dt * 0.14 * speedFactor;
      }
      if (g.userData.orbitRing) {
        g.userData.orbitRing.rotation.z += dt * 0.18 * speedFactor;
      }
      anim.globePackets.forEach((p) => {
        p.t = (p.t + dt * p.speed * speedFactor) % 1;
        p.mesh.position.copy(p.curve.getPointAt(p.t));
      });
    } else if (currentMode === 'architecture') {
      const g = groups.architecture;
      if (!pointer.dragging) {
        g.rotation.y += dt * 0.12 * speedFactor;
      }
      anim.archTiers.forEach((tier) => {
        tier.group.rotation.y += dt * tier.speed * speedFactor;
      });
      anim.archPulses.forEach((p) => {
        p.t = (p.t + dt * p.speed * speedFactor) % 1;
        p.mesh.position.lerpVectors(p.start, p.end, p.t);
      });
    }

    renderer.render(scene, camera);
  }

  tick();

  return {
    setMode(mode) {
      if (!groups[mode]) return;
      currentMode = mode;
      pointer.rotX = 0;
      pointer.rotY = 0;
      applyModeVisibility();
    },
    setTheme(theme) {
      if (theme === currentTheme) return;
      currentTheme = theme;
      palette = getPalette(theme);
      rebuildAll();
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

/**
 * Clean 2D isometric fallback if WebGL is unavailable in an environment
 */
function renderFallback2D(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const parent = canvas.parentElement;
  canvas.width = parent ? parent.clientWidth : 1200;
  canvas.height = parent ? parent.clientHeight : 700;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const cx = canvas.width * 0.72;
  const cy = canvas.height * 0.5;
  for (let r = 60; r <= 280; r += 55) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
}
