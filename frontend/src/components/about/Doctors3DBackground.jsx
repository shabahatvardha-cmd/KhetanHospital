import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Builds the 3D Upper Torso (Spine + Sternum + Ribcage + Clavicles) on the left/center.
 */
function createThoraxAssembly() {
  const thoraxGroup = new THREE.Group();

  const boneMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbeafe,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.22,
    roughness: 0.35,
    transparent: true,
    opacity: 0.72,
  });

  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x7dd3fc,
    wireframe: true,
    transparent: true,
    opacity: 0.14,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  // 1. Cervical + Thoracic Spine Column
  const spineGroup = new THREE.Group();
  const vGeo = new THREE.CylinderGeometry(0.28, 0.3, 0.2, 14, 1);
  for (let i = 0; i < 12; i += 1) {
    const y = (i / 11 - 0.45) * 4.2;
    const v = new THREE.Mesh(vGeo, boneMat);
    v.position.set(0, y, -0.45 + Math.sin((i / 11) * Math.PI) * 0.18);
    spineGroup.add(v);
  }
  thoraxGroup.add(spineGroup);

  // 2. Sternum (Manubrium + Body)
  const sternumGeo = new THREE.BoxGeometry(0.38, 1.85, 0.12);
  const sternum = new THREE.Mesh(sternumGeo, boneMat);
  sternum.position.set(0, -0.15, 0.65);
  thoraxGroup.add(sternum);

  // 3. Curved Ribcage Pairs
  for (let r = 0; r < 6; r += 1) {
    const t = r / 5;
    const y = 0.65 - t * 2.1;
    const radiusX = 1.05 + Math.sin(t * Math.PI * 0.85) * 0.55;
    const radiusZ = 0.72 + Math.sin(t * Math.PI * 0.85) * 0.28;

    const ribGeo = new THREE.TorusGeometry(radiusX, 0.048, 8, 28, Math.PI * 1.45);
    const rib = new THREE.Mesh(ribGeo, boneMat);
    rib.position.set(0, y, 0.1);
    rib.rotation.x = Math.PI / 2 + 0.18;
    rib.rotation.z = -Math.PI * 0.22;
    rib.scale.set(1, radiusZ / radiusX, 1);
    thoraxGroup.add(rib);

    const ribWire = new THREE.Mesh(ribGeo, wireMat);
    ribWire.position.copy(rib.position);
    ribWire.rotation.copy(rib.rotation);
    ribWire.scale.copy(rib.scale);
    thoraxGroup.add(ribWire);
  }

  // 4. Right Clavicle (Collarbone) reaching toward the Shoulder Joint
  const clavicleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.18, 0.92, 0.62),
    new THREE.Vector3(0.95, 1.08, 0.45),
    new THREE.Vector3(1.75, 1.02, 0.15),
    new THREE.Vector3(2.35, 1.1, -0.05),
  ]);
  const clavicleGeo = new THREE.TubeGeometry(clavicleCurve, 20, 0.085, 10, false);
  const clavicle = new THREE.Mesh(clavicleGeo, boneMat);
  thoraxGroup.add(clavicle);

  return { thoraxGroup, clavicle };
}

/**
 * Builds the 3D Shoulder Joint (Scapula + Humeral Head + Humerus) on the right
 * with warm amber joint-highlight illumination.
 */
function createRightShoulderJoint() {
  const shoulderGroup = new THREE.Group();

  const ivoryBoneMat = new THREE.MeshPhysicalMaterial({
    color: 0xfef3c7,
    emissive: 0xd97706,
    emissiveIntensity: 0.16,
    roughness: 0.45,
    transparent: true,
    opacity: 0.9,
  });

  const scapulaMat = new THREE.MeshPhysicalMaterial({
    color: 0xfde68a,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.2,
    roughness: 0.4,
    transparent: true,
    opacity: 0.55,
  });

  // Scapula blade behind shoulder
  const scapula = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.45, 0.14), scapulaMat);
  scapula.position.set(-0.65, -0.45, -0.35);
  scapula.rotation.z = 0.22;
  shoulderGroup.add(scapula);

  // Humeral Head + Anatomical Neck + Shaft
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 22, 16), ivoryBoneMat);
  head.scale.set(0.95, 1.05, 0.95);
  shoulderGroup.add(head);

  const shaftProfile = [
    new THREE.Vector2(0.32, -0.2),
    new THREE.Vector2(0.21, -0.6),
    new THREE.Vector2(0.17, -1.45),
    new THREE.Vector2(0.16, -2.5),
  ];
  const shaft = new THREE.Mesh(new THREE.LatheGeometry(shaftProfile, 20), ivoryBoneMat);
  shaft.position.set(0.22, -0.18, 0);
  shaft.rotation.z = 0.18;
  shoulderGroup.add(shaft);

  return shoulderGroup;
}

export const Doctors3DBackground = () => {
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
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 7.2);

    scene.add(new THREE.AmbientLight(0x93c5fd, 0.75));
    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 1.1);
    keyLight.position.set(-3, 5, 6);
    scene.add(keyLight);

    // Warm amber point light illuminating the right shoulder joint
    const shoulderGlow = new THREE.PointLight(0xf59e0b, 2.4, 6);
    shoulderGlow.position.set(2.4, 0.4, 0.8);
    scene.add(shoulderGlow);

    const { thoraxGroup, clavicle } = createThoraxAssembly();
    const shoulderGroup = createRightShoulderJoint();

    scene.add(thoraxGroup);
    scene.add(shoulderGroup);

    let baseThoraxX = -1.65;
    let baseShoulderX = 2.55;

    const applyLayout = (w, h) => {
      const aspect = w / Math.max(h, 1);
      if (aspect >= 1.15) {
        baseThoraxX = -1.65;
        baseShoulderX = 2.55;
        thoraxGroup.scale.setScalar(1.05);
        shoulderGroup.scale.setScalar(1.08);
      } else {
        baseThoraxX = -0.85;
        baseShoulderX = 1.45;
        thoraxGroup.scale.setScalar(0.75);
        shoulderGroup.scale.setScalar(0.78);
      }
      thoraxGroup.position.set(baseThoraxX, -0.1, -0.2);
      shoulderGroup.position.set(baseShoulderX, 0.25, 0.1);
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

        camera.position.x = pointer.x * 0.24;
        camera.position.y = 0.1 - pointer.y * 0.14;
        camera.position.z = 7.2 - scrollProgress * 0.65;
        camera.lookAt(0, 0, 0);

        thoraxGroup.position.x = baseThoraxX - scrollProgress * 0.95;
        thoraxGroup.rotation.y = 0.15 + Math.sin(elapsed * 0.32) * 0.1 + pointer.x * 0.12;
        clavicle.rotation.z = scrollProgress * 0.08;

        shoulderGroup.position.x = baseShoulderX + scrollProgress * 1.05;
        shoulderGroup.position.y = 0.25 + Math.sin(elapsed * 0.55) * 0.08;
        shoulderGroup.rotation.z = Math.sin(elapsed * 0.45) * 0.05 - scrollProgress * 0.15;
        shoulderGroup.rotation.y = -0.2 + Math.cos(elapsed * 0.3) * 0.12;

        shoulderGlow.intensity = 2.1 + Math.sin(elapsed * 1.8) * 0.4;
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
          'radial-gradient(circle at 74% 48%, rgba(245, 158, 11, 0.28) 0%, rgba(217, 119, 6, 0.08) 28%, transparent 52%), radial-gradient(circle at 26% 50%, rgba(37, 99, 235, 0.35) 0%, transparent 55%), linear-gradient(135deg, #041833 0%, #08284d 55%, #051b36 100%)',
      }}
      aria-hidden="true"
    >
      <div ref={containerRef} className="absolute inset-0" />
    </div>
  );
};

export default Doctors3DBackground;
