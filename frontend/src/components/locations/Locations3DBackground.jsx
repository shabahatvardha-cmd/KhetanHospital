import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createGlowTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(224, 242, 254, 1)');
  grad.addColorStop(0.35, 'rgba(56, 189, 248, 0.7)');
  grad.addColorStop(1, 'rgba(4, 36, 51, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export const Locations3DBackground = () => {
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
    renderer.setClearColor(0x042433, 1);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    const loader = new THREE.TextureLoader();
    const bgTex = loader.load('/images/locations-globe-bg.webp');
    bgTex.colorSpace = THREE.SRGBColorSpace;

    const bgPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1, 16, 16),
      new THREE.MeshBasicMaterial({ map: bgTex, transparent: true, opacity: 0.78 })
    );
    scene.add(bgPlane);

    // 3D Orbital Rings
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.012, 8, 96), ringMat);
    ring1.rotation.set(1.15, 0.25, 0);
    ring1.position.z = 0.6;
    scene.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.009, 8, 96), ringMat);
    ring2.rotation.set(1.35, -0.35, 0);
    ring2.position.z = 0.4;
    scene.add(ring2);

    // Scattered glowing network nodes + connecting lines
    const glowTex = createGlowTexture();
    const count = 65;
    const basePos = new Float32Array(count * 3);
    const scatter = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      basePos[i * 3] = (Math.random() - 0.5) * 10.5;
      basePos[i * 3 + 1] = (Math.random() - 0.5) * 5.8;
      basePos[i * 3 + 2] = 0.3 + Math.random() * 1.4;
      scatter[i * 3] = (Math.random() - 0.5) * 2.2;
      scatter[i * 3 + 1] = (Math.random() - 0.5) * 1.6;
      scatter[i * 3 + 2] = Math.random() * 0.9;
    }

    const pairs = [];
    for (let i = 0; i < count; i += 1) {
      for (let j = i + 1; j < count; j += 1) {
        const dx = basePos[i * 3] - basePos[j * 3];
        const dy = basePos[i * 3 + 1] - basePos[j * 3 + 1];
        const dz = basePos[i * 3 + 2] - basePos[j * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < 4.2) pairs.push(i, j);
      }
    }

    const livePos = new Float32Array(basePos);
    const linePos = new Float32Array(pairs.length * 3);
    for (let p = 0; p < pairs.length; p += 1) {
      const idx = pairs[p];
      linePos[p * 3] = livePos[idx * 3];
      linePos[p * 3 + 1] = livePos[idx * 3 + 1];
      linePos[p * 3 + 2] = livePos[idx * 3 + 2];
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
    const lines = new THREE.LineSegments(
      lineGeo,
      new THREE.LineBasicMaterial({
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(lines);

    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(livePos, 3));
    const points = new THREE.Points(
      ptsGeo,
      new THREE.PointsMaterial({
        color: 0xbae6fd,
        map: glowTex,
        size: 0.22,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(points);

    const fitPlane = (w, h) => {
      const aspect = w / Math.max(h, 1);
      const visH = 2 * Math.tan((45 * Math.PI) / 360) * 5.4;
      const visW = visH * aspect;
      const scale = Math.max(visW / 1.45, visH) * 1.18;
      bgPlane.scale.set(scale * 1.45, scale, 1);
    };
    fitPlane(width, height);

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
      fitPlane(w, h);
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
        const p = scrollProgress;

        bgPlane.rotation.y = pointer.x * 0.09 + Math.sin(elapsed * 0.35) * 0.03 + p * 0.12;
        bgPlane.rotation.x = -pointer.y * 0.07 - p * 0.1;
        bgPlane.position.z = p * 0.75;

        ring1.rotation.z = elapsed * 0.18 + p * 0.8;
        ring2.rotation.z = -elapsed * 0.14 - p * 0.6;
        ring1.scale.setScalar(1 + p * 0.25);
        ring2.scale.setScalar(1 + p * 0.3);

        const pAttr = ptsGeo.getAttribute('position');
        const lAttr = lineGeo.getAttribute('position');
        for (let i = 0; i < count; i += 1) {
          livePos[i * 3] = basePos[i * 3] + scatter[i * 3] * p;
          livePos[i * 3 + 1] = basePos[i * 3 + 1] + scatter[i * 3 + 1] * p;
          livePos[i * 3 + 2] = basePos[i * 3 + 2] + scatter[i * 3 + 2] * p;
        }
        for (let k = 0; k < pairs.length; k += 1) {
          const idx = pairs[k];
          linePos[k * 3] = livePos[idx * 3];
          linePos[k * 3 + 1] = livePos[idx * 3 + 1];
          linePos[k * 3 + 2] = livePos[idx * 3 + 2];
        }
        pAttr.needsUpdate = true;
        lAttr.needsUpdate = true;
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

      bgTex.dispose();
      if (glowTex) glowTex.dispose();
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
    <div className="absolute inset-0 overflow-hidden pointer-events-none bg-[#042433]" aria-hidden="true">
      <div ref={containerRef} className="absolute inset-0" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(4, 36, 51, 0.25) 0%, rgba(4, 36, 51, 0.7) 100%)',
        }}
      />
    </div>
  );
};

export default Locations3DBackground;

