import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createPlusSpriteTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(125, 211, 252, 0.95)');
  grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.35)');
  grad.addColorStop(1, 'rgba(5, 28, 56, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = 'rgba(224, 242, 254, 0.95)';
  ctx.fillRect(27, 14, 10, 36);
  ctx.fillRect(14, 27, 36, 10);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createBokehTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(224, 242, 254, 0.95)');
  grad.addColorStop(0.35, 'rgba(56, 189, 248, 0.5)');
  grad.addColorStop(1, 'rgba(5, 28, 56, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Builds a translucent X-ray bent knee & leg assembly (femur, condyles,
 * patella, tibia, fibula, and faint outer leg silhouette).
 */
function createXrayKneeJoint() {
  const group = new THREE.Group();

  const boneMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.25,
    roughness: 0.3,
    transparent: true,
    opacity: 0.78,
  });

  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x7dd3fc,
    wireframe: true,
    transparent: true,
    opacity: 0.16,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const shellMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.11,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  // Femur (angled up-left)
  const femurPivot = new THREE.Group();
  femurPivot.rotation.z = 0.58;
  const femurGeo = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.19, 2.2),
      new THREE.Vector2(0.2, 1.4),
      new THREE.Vector2(0.32, 0.55),
      new THREE.Vector2(0.4, 0.18),
      new THREE.Vector2(0.26, 0.02),
    ],
    22
  );
  femurPivot.add(new THREE.Mesh(femurGeo, boneMat));
  femurPivot.add(new THREE.Mesh(femurGeo, wireMat));

  const condyleGeo = new THREE.SphereGeometry(0.27, 16, 12);
  [-0.12, 0.12].forEach((zOff) => {
    const c = new THREE.Mesh(condyleGeo, boneMat);
    c.position.set(0.05, 0.12, zOff);
    c.scale.set(1.15, 0.9, 0.85);
    femurPivot.add(c);
  });
  group.add(femurPivot);

  // Anterior Patella
  const patella = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), boneMat);
  patella.position.set(0.5, 0.05, 0.06);
  patella.scale.set(0.6, 1.2, 0.9);
  group.add(patella);

  // Tibia + Fibula (angled down-right)
  const tibiaPivot = new THREE.Group();
  tibiaPivot.rotation.z = -0.35;
  const tibiaGeo = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.36, -0.06),
      new THREE.Vector2(0.38, -0.22),
      new THREE.Vector2(0.22, -0.65),
      new THREE.Vector2(0.15, -1.55),
      new THREE.Vector2(0.15, -2.25),
    ],
    22
  );
  tibiaPivot.add(new THREE.Mesh(tibiaGeo, boneMat));
  tibiaPivot.add(new THREE.Mesh(tibiaGeo, wireMat));

  const fibula = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.045, 1.85, 10, 6),
    boneMat
  );
  fibula.position.set(-0.23, -1.2, -0.14);
  tibiaPivot.add(fibula);
  group.add(tibiaPivot);

  // Faint outer leg silhouette
  const thighShell = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.52, 2.4, 22, 1, true),
    shellMat
  );
  thighShell.rotation.z = 0.58;
  thighShell.position.set(-0.68, 1.05, 0);
  group.add(thighShell);

  const calfShell = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.34, 2.4, 22, 1, true),
    shellMat
  );
  calfShell.rotation.z = -0.35;
  calfShell.position.set(0.45, -1.15, 0);
  group.add(calfShell);

  return group;
}

export const Services3DBackground = () => {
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
    const isMobile = width < 768;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    scene.add(new THREE.AmbientLight(0xbae6fd, 0.85));
    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 1.2);
    keyLight.position.set(3, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.9);
    rimLight.position.set(-5, -2, -3);
    scene.add(rimLight);

    // Bottom-Left & Top-Right X-ray Knee Joints
    const leftKnee = createXrayKneeJoint();
    const rightKnee = createXrayKneeJoint();
    rightKnee.rotation.y = Math.PI - 0.35;
    scene.add(leftKnee);
    scene.add(rightKnee);

    // Glowing '+' medical crosses & bokeh particles
    const plusTex = createPlusSpriteTexture();
    const bokehTex = createBokehTexture();

    const plusCount = isMobile ? 14 : 28;
    const plusPos = new Float32Array(plusCount * 3);
    for (let i = 0; i < plusCount; i += 1) {
      plusPos[i * 3] = (Math.random() - 0.5) * 10.5;
      plusPos[i * 3 + 1] = (Math.random() - 0.5) * 5.6;
      plusPos[i * 3 + 2] = (Math.random() - 0.5) * 3 - 0.3;
    }
    const plusGeo = new THREE.BufferGeometry();
    plusGeo.setAttribute('position', new THREE.BufferAttribute(plusPos, 3));
    const plusMat = new THREE.PointsMaterial({
      map: plusTex,
      size: 0.36,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const plusPoints = new THREE.Points(plusGeo, plusMat);
    scene.add(plusPoints);

    const bokehCount = isMobile ? 45 : 110;
    const bokehPos = new Float32Array(bokehCount * 3);
    for (let i = 0; i < bokehCount; i += 1) {
      bokehPos[i * 3] = (Math.random() - 0.5) * 11.5;
      bokehPos[i * 3 + 1] = (Math.random() - 0.5) * 6.2;
      bokehPos[i * 3 + 2] = (Math.random() - 0.5) * 3.5 - 0.8;
    }
    const bokehGeo = new THREE.BufferGeometry();
    bokehGeo.setAttribute('position', new THREE.BufferAttribute(bokehPos, 3));
    const bokehMat = new THREE.PointsMaterial({
      map: bokehTex,
      color: 0x7dd3fc,
      size: 0.24,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const bokehPoints = new THREE.Points(bokehGeo, bokehMat);
    scene.add(bokehPoints);

    let baseLeft = { x: -3.25, y: -0.95 };
    let baseRight = { x: 3.25, y: 1.05 };

    const applyLayout = (w, h) => {
      const aspect = w / Math.max(h, 1);
      if (aspect >= 1.15) {
        baseLeft = { x: -3.25, y: -0.95 };
        baseRight = { x: 3.25, y: 1.05 };
        leftKnee.scale.setScalar(1.05);
        rightKnee.scale.setScalar(0.92);
      } else {
        baseLeft = { x: -1.45, y: -1.05 };
        baseRight = { x: 1.45, y: 1.1 };
        leftKnee.scale.setScalar(0.72);
        rightKnee.scale.setScalar(0.68);
      }
      leftKnee.position.set(baseLeft.x, baseLeft.y, -0.2);
      rightKnee.position.set(baseRight.x, baseRight.y, -0.4);
    };
    applyLayout(width, height);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      applyLayout(w, h);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let scrollProgress = 0;
    let rafId = 0;
    let isPaused = document.hidden;
    const clock = new THREE.Clock();

    const animate = () => {
      if (isPaused) return;
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        pointer.x += (pointer.targetX - pointer.x) * 0.05;
        pointer.y += (pointer.targetY - pointer.y) * 0.05;

        const targetScroll = Math.min(
          1,
          Math.max(0, window.scrollY / Math.max(window.innerHeight, 500))
        );
        scrollProgress += (targetScroll - scrollProgress) * 0.08;

        camera.position.x = pointer.x * 0.25;
        camera.position.y = -pointer.y * 0.16;
        camera.position.z = 7.6 - scrollProgress * 0.7;
        camera.lookAt(0, 0, 0);

        leftKnee.position.x = baseLeft.x - scrollProgress * 1.1;
        leftKnee.position.y = baseLeft.y - scrollProgress * 0.45 + Math.sin(elapsed * 0.6) * 0.08;
        leftKnee.rotation.y = 0.25 + Math.sin(elapsed * 0.35) * 0.15 + scrollProgress * 0.4;

        rightKnee.position.x = baseRight.x + scrollProgress * 1.1;
        rightKnee.position.y = baseRight.y + scrollProgress * 0.45 + Math.cos(elapsed * 0.55) * 0.08;
        rightKnee.rotation.y = Math.PI - 0.35 - Math.sin(elapsed * 0.32) * 0.15 - scrollProgress * 0.4;

        plusPoints.rotation.y = elapsed * 0.03 + scrollProgress * 0.25;
        plusPoints.position.y = scrollProgress * 0.5;
        bokehPoints.rotation.y = -elapsed * 0.025;
        bokehPoints.position.y = -scrollProgress * 0.4;
      }

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const onVisibilityChange = () => {
      isPaused = document.hidden;
      if (!isPaused && !prefersReducedMotion) {
        clock.getDelta();
        rafId = window.requestAnimationFrame(animate);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    animate();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);

      if (plusTex) plusTex.dispose();
      if (bokehTex) bokehTex.dispose();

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
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{
        background:
          'radial-gradient(circle at 20% 75%, rgba(14, 116, 144, 0.45) 0%, transparent 50%), radial-gradient(circle at 80% 25%, rgba(2, 132, 199, 0.35) 0%, transparent 50%), linear-gradient(135deg, #041833 0%, #09305c 50%, #051c38 100%)',
      }}
      aria-hidden="true"
    >
      <div ref={containerRef} className="absolute inset-0" />
    </div>
  );
};

export default Services3DBackground;

