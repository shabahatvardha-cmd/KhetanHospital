import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Generates a soft radial bokeh sprite texture for ambient 3D depth particles.
 */
function createBokehTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, 'rgba(186, 230, 253, 0.95)');
  grad.addColorStop(0.3, 'rgba(56, 189, 248, 0.55)');
  grad.addColorStop(0.7, 'rgba(14, 165, 233, 0.14)');
  grad.addColorStop(1, 'rgba(2, 8, 19, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Builds the 3D bent-knee anatomical assembly split into separate sub-groups
 * so they stay connected at scroll=0 and break apart smoothly on scroll.
 */
function createExplodableKneeAssembly() {
  const root = new THREE.Group();

  const contourMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    wireframe: true,
    transparent: true,
    opacity: 0.14,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const boneWireMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    wireframe: true,
    transparent: true,
    opacity: 0.34,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const brightWireMat = new THREE.MeshBasicMaterial({
    color: 0x7dd3fc,
    wireframe: true,
    transparent: true,
    opacity: 0.52,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const bonePointMat = new THREE.PointsMaterial({
    color: 0xbae6fd,
    size: 0.032,
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  // 1. Femur Group (angles up-right from the bent knee joint)
  const femurGroup = new THREE.Group();
  const femurPivot = new THREE.Group();
  femurPivot.rotation.z = -0.62;

  const femurProfile = [
    new THREE.Vector2(0.24, 2.55),
    new THREE.Vector2(0.22, 1.95),
    new THREE.Vector2(0.23, 1.35),
    new THREE.Vector2(0.28, 0.85),
    new THREE.Vector2(0.42, 0.42),
    new THREE.Vector2(0.46, 0.16),
    new THREE.Vector2(0.32, 0.02),
  ];
  const femurGeo = new THREE.LatheGeometry(femurProfile, 26);
  femurPivot.add(new THREE.Mesh(femurGeo, boneWireMat));
  femurPivot.add(new THREE.Points(femurGeo, bonePointMat));

  // Inner trabecular / marrow core mesh for layered depth
  const femurInnerGeo = new THREE.CylinderGeometry(0.11, 0.16, 2.1, 14, 10, true);
  const femurInner = new THREE.Mesh(femurInnerGeo, contourMat);
  femurInner.position.y = 1.3;
  femurPivot.add(femurInner);

  // Medial & lateral femoral condyles
  const condyleGeo = new THREE.SphereGeometry(0.29, 18, 14);
  [-0.14, 0.14].forEach((zOff) => {
    const condyle = new THREE.Mesh(condyleGeo, brightWireMat);
    condyle.position.set(-0.04, 0.14, zOff);
    condyle.scale.set(1.22, 0.92, 0.88);
    femurPivot.add(condyle);
  });

  femurGroup.add(femurPivot);
  root.add(femurGroup);

  // 2. Patella (Kneecap) Group positioned cleanly on the anterior (-X) bend
  const patellaGroup = new THREE.Group();
  const patellaGeo = new THREE.SphereGeometry(0.26, 20, 16);
  const patellaMesh = new THREE.Mesh(patellaGeo, brightWireMat);
  patellaMesh.position.set(-0.56, 0.06, 0.08);
  patellaMesh.scale.set(0.62, 1.25, 0.92);
  patellaMesh.rotation.z = 0.25;
  patellaGroup.add(patellaMesh);
  const patellaPts = new THREE.Points(patellaGeo, bonePointMat);
  patellaPts.position.copy(patellaMesh.position);
  patellaPts.scale.copy(patellaMesh.scale);
  patellaPts.rotation.copy(patellaMesh.rotation);
  patellaGroup.add(patellaPts);
  root.add(patellaGroup);

  // 3. Glowing Robotic Joint Core (concentric rings inside the hinge)
  const coreGroup = new THREE.Group();
  coreGroup.position.set(-0.08, -0.02, 0.06);

  const coreOuterGeo = new THREE.TorusGeometry(0.28, 0.014, 12, 48);
  const coreOuterMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const coreOuter = new THREE.Mesh(coreOuterGeo, coreOuterMat);
  coreGroup.add(coreOuter);

  const coreInnerGeo = new THREE.RingGeometry(0.11, 0.16, 36);
  const coreInnerMat = new THREE.MeshBasicMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.65,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const coreInner = new THREE.Mesh(coreInnerGeo, coreInnerMat);
  coreGroup.add(coreInner);
  root.add(coreGroup);

  // 4. Tibia + Fibula Group (angles down-right from the knee joint)
  const tibiaGroup = new THREE.Group();
  const tibiaPivot = new THREE.Group();
  tibiaPivot.rotation.z = 0.48;

  const tibiaProfile = [
    new THREE.Vector2(0.4, -0.06),
    new THREE.Vector2(0.42, -0.22),
    new THREE.Vector2(0.28, -0.52),
    new THREE.Vector2(0.18, -1.05),
    new THREE.Vector2(0.15, -1.75),
    new THREE.Vector2(0.16, -2.45),
  ];
  const tibiaGeo = new THREE.LatheGeometry(tibiaProfile, 26);
  tibiaPivot.add(new THREE.Mesh(tibiaGeo, boneWireMat));
  tibiaPivot.add(new THREE.Points(tibiaGeo, bonePointMat));

  // Lateral Fibula running beside the Tibia
  const fibulaGeo = new THREE.CylinderGeometry(0.065, 0.052, 2.05, 12, 10);
  const fibula = new THREE.Mesh(fibulaGeo, brightWireMat);
  fibula.position.set(0.25, -1.3, -0.18);
  tibiaPivot.add(fibula);

  tibiaGroup.add(tibiaPivot);
  root.add(tibiaGroup);

  // 5. Outer Leg Wireframe Contour (wraps thigh + knee + calf)
  const contourGroup = new THREE.Group();

  const thighContourGeo = new THREE.CylinderGeometry(0.76, 0.56, 2.7, 26, 12, true);
  const thighContour = new THREE.Mesh(thighContourGeo, contourMat);
  thighContour.rotation.z = -0.62;
  thighContour.position.set(0.84, 1.15, 0);
  contourGroup.add(thighContour);

  const calfContourGeo = new THREE.CylinderGeometry(0.62, 0.36, 2.7, 26, 12, true);
  const calfContour = new THREE.Mesh(calfContourGeo, contourMat);
  calfContour.rotation.z = 0.48;
  calfContour.position.set(0.65, -1.25, 0);
  contourGroup.add(calfContour);

  root.add(contourGroup);

  return {
    root,
    femurGroup,
    patellaGroup,
    coreGroup,
    tibiaGroup,
    contourGroup,
    contourMat,
  };
}

/**
 * Builds a full-bleed 3D plexus network (glowing nodes + connecting lines)
 * and soft bokeh depth sprites across the entire background.
 */
function createPlexusAndBokeh(bokehTexture) {
  const plexusGroup = new THREE.Group();

  const nodeCount = 72;
  const basePositions = new Float32Array(nodeCount * 3);
  const scatterDirs = new Float32Array(nodeCount * 3);

  for (let i = 0; i < nodeCount; i += 1) {
    // Bias slightly denser across left & center-left while spanning full canvas
    const x = (Math.random() - 0.55) * 12.5;
    const y = (Math.random() - 0.5) * 6.5;
    const z = (Math.random() - 0.5) * 4.2 - 1.2;
    basePositions[i * 3] = x;
    basePositions[i * 3 + 1] = y;
    basePositions[i * 3 + 2] = z;

    scatterDirs[i * 3] = (Math.random() - 0.5) * 2.2;
    scatterDirs[i * 3 + 1] = (Math.random() - 0.5) * 1.8;
    scatterDirs[i * 3 + 2] = (Math.random() - 0.5) * 1.6;
  }

  // Connect nearby nodes with thin glowing lines
  const pairs = [];
  for (let i = 0; i < nodeCount; i += 1) {
    for (let j = i + 1; j < nodeCount; j += 1) {
      const dx = basePositions[i * 3] - basePositions[j * 3];
      const dy = basePositions[i * 3 + 1] - basePositions[j * 3 + 1];
      const dz = basePositions[i * 3 + 2] - basePositions[j * 3 + 2];
      const distSq = dx * dx + dy * dy + dz * dz;
      if (distSq < 4.6) {
        pairs.push(i, j);
      }
    }
  }

  const linePositions = new Float32Array(pairs.length * 3);
  for (let p = 0; p < pairs.length; p += 1) {
    const idx = pairs[p];
    linePositions[p * 3] = basePositions[idx * 3];
    linePositions[p * 3 + 1] = basePositions[idx * 3 + 1];
    linePositions[p * 3 + 2] = basePositions[idx * 3 + 2];
  }

  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x0ea5e9,
    transparent: true,
    opacity: 0.24,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  plexusGroup.add(lines);

  const nodeGeo = new THREE.BufferGeometry();
  const liveNodePositions = new Float32Array(basePositions);
  nodeGeo.setAttribute('position', new THREE.BufferAttribute(liveNodePositions, 3));
  const nodeMat = new THREE.PointsMaterial({
    color: 0x7dd3fc,
    map: bokehTexture,
    size: 0.24,
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const nodes = new THREE.Points(nodeGeo, nodeMat);
  plexusGroup.add(nodes);

  // Soft large depth bokeh orbs across background
  const bokehCount = 38;
  const bokehPositions = new Float32Array(bokehCount * 3);
  for (let i = 0; i < bokehCount; i += 1) {
    bokehPositions[i * 3] = (Math.random() - 0.56) * 13;
    bokehPositions[i * 3 + 1] = (Math.random() - 0.5) * 7;
    bokehPositions[i * 3 + 2] = -2.2 - Math.random() * 2.5;
  }
  const bokehGeo = new THREE.BufferGeometry();
  bokehGeo.setAttribute('position', new THREE.BufferAttribute(bokehPositions, 3));
  const bokehMat = new THREE.PointsMaterial({
    color: 0x0284c7,
    map: bokehTexture,
    size: 0.95,
    transparent: true,
    opacity: 0.32,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const bokehOrbs = new THREE.Points(bokehGeo, bokehMat);
  plexusGroup.add(bokehOrbs);

  const updateExplode = (explodeAmount) => {
    const posAttr = nodeGeo.getAttribute('position');
    const lineAttr = lineGeo.getAttribute('position');

    for (let i = 0; i < nodeCount; i += 1) {
      liveNodePositions[i * 3] = basePositions[i * 3] + scatterDirs[i * 3] * explodeAmount;
      liveNodePositions[i * 3 + 1] =
        basePositions[i * 3 + 1] + scatterDirs[i * 3 + 1] * explodeAmount;
      liveNodePositions[i * 3 + 2] =
        basePositions[i * 3 + 2] + scatterDirs[i * 3 + 2] * explodeAmount;
    }

    for (let p = 0; p < pairs.length; p += 1) {
      const idx = pairs[p];
      linePositions[p * 3] = liveNodePositions[idx * 3];
      linePositions[p * 3 + 1] = liveNodePositions[idx * 3 + 1];
      linePositions[p * 3 + 2] = liveNodePositions[idx * 3 + 2];
    }

    posAttr.needsUpdate = true;
    lineAttr.needsUpdate = true;
  };

  return { plexusGroup, updateExplode };
}

export const RoboticSurgeryBackground = ({ className = '' }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x020813, 1);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    const bokehTexture = createBokehTexture();
    const { plexusGroup, updateExplode } = createPlexusAndBokeh(bokehTexture);
    scene.add(plexusGroup);

    const knee = createExplodableKneeAssembly();
    scene.add(knee.root);

    const updateLayout = (aspect) => {
      if (aspect >= 1.15) {
        // Large bent-knee framing the right & center-right of the hero
        knee.root.position.set(2.05, -0.05, 0.1);
        knee.root.scale.setScalar(1.22);
      } else {
        knee.root.position.set(0.35, 0.25, -0.3);
        knee.root.scale.setScalar(0.92);
      }
    };
    updateLayout(width / height);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let scrollProgress = 0;
    const getScrollRatio = () => {
      const span = Math.max(window.innerHeight * 0.85, 420);
      return Math.min(1, Math.max(0, window.scrollY / span));
    };

    const handleResize = () => {
      if (!container) return;
      const nextW = container.clientWidth || window.innerWidth;
      const nextH = container.clientHeight || window.innerHeight;
      if (!nextW || !nextH) return;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
      updateLayout(nextW / nextH);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        pointer.x += (pointer.targetX - pointer.x) * 0.05;
        pointer.y += (pointer.targetY - pointer.y) * 0.05;

        const targetScroll = getScrollRatio();
        scrollProgress += (targetScroll - scrollProgress) * 0.085;
        const p = scrollProgress;

        // Subtle 3D breathing + pointer orbit around the bent-knee profile
        knee.root.rotation.y = -0.34 + Math.sin(elapsed * 0.4) * 0.14 + pointer.x * 0.2;
        knee.root.rotation.x = Math.sin(elapsed * 0.3) * 0.04 - pointer.y * 0.1;

        // Connect at scroll=0, break/explode apart smoothly on scroll
        knee.femurGroup.position.set(0.85 * p, 0.9 * p, 0.25 * p);
        knee.femurGroup.rotation.z = -0.18 * p;

        knee.patellaGroup.position.set(-0.78 * p, 0.25 * p, 0.85 * p);
        knee.patellaGroup.rotation.y = 0.65 * p;

        knee.tibiaGroup.position.set(0.7 * p, -0.95 * p, -0.25 * p);
        knee.tibiaGroup.rotation.z = 0.22 * p;

        knee.coreGroup.scale.setScalar(1 + 0.45 * p + Math.sin(elapsed * 2.2) * 0.05);
        knee.coreGroup.rotation.z = elapsed * 0.45;

        knee.contourGroup.scale.setScalar(1 + 0.18 * p);
        knee.contourMat.opacity = 0.14 * (1 - 0.55 * p);

        updateExplode(p);
        plexusGroup.rotation.y = elapsed * 0.02 + pointer.x * 0.06;
        plexusGroup.rotation.x = -pointer.y * 0.04;
      }

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);

      if (bokehTexture) bokehTexture.dispose();

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });

      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none bg-[#020813] ${className}`}
      aria-hidden="true"
    >
      {/* Full-bleed Three.js Holographic Knee + Plexus Background */}
      <div ref={containerRef} className="absolute inset-0" />

      {/* Subtle radial glow behind the knee core & readability vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 68% 50%, rgba(56,189,248,0.14) 0%, transparent 45%), radial-gradient(ellipse at center, transparent 42%, rgba(2,8,19,0.68) 100%)',
        }}
      />
    </div>
  );
};

export default RoboticSurgeryBackground;
