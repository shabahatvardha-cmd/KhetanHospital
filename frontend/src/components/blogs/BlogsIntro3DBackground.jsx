import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const BlogsIntro3DBackground = () => {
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
    renderer.setClearColor(0x031926, 1);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const loader = new THREE.TextureLoader();
    const texture = loader.load('/images/blogs-ortho-bg.webp');
    texture.colorSpace = THREE.SRGBColorSpace;

    const planeGeo = new THREE.PlaneGeometry(1, 1, 16, 16);
    const planeMat = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      opacity: 0.72,
    });
    const bgPlane = new THREE.Mesh(planeGeo, planeMat);
    scene.add(bgPlane);

    // Subtle floating cyan depth particles in front of the 3D image plane
    const pCount = 55;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i += 1) {
      pPos[i * 3] = (Math.random() - 0.5) * 10;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pPos[i * 3 + 2] = 0.4 + Math.random() * 1.4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.045,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const fitPlaneToViewport = (w, h) => {
      const aspect = w / Math.max(h, 1);
      const visibleH = 2 * Math.tan((45 * Math.PI) / 360) * 5.2;
      const visibleW = visibleH * aspect;
      const size = Math.max(visibleW, visibleH) * 1.22;
      bgPlane.scale.set(size, size, 1);
    };
    fitPlaneToViewport(width, height);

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
      fitPlaneToViewport(w, h);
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

        // 3D perspective tilt, depth zoom & pan on scroll
        bgPlane.rotation.y = pointer.x * 0.1 + Math.sin(elapsed * 0.35) * 0.04 + scrollProgress * 0.14;
        bgPlane.rotation.x = -pointer.y * 0.08 + Math.cos(elapsed * 0.3) * 0.03 - scrollProgress * 0.12;
        bgPlane.position.z = scrollProgress * 0.85;
        bgPlane.position.y = -scrollProgress * 0.35;

        particles.rotation.y = elapsed * 0.03 + pointer.x * 0.08;
        particles.position.z = scrollProgress * 1.1;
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

      texture.dispose();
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
    <div className="absolute inset-0 overflow-hidden pointer-events-none bg-[#031926]" aria-hidden="true">
      <div ref={containerRef} className="absolute inset-0" />
      {/* Soft readability scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(3, 25, 38, 0.35) 0%, rgba(3, 25, 38, 0.72) 100%)',
        }}
      />
    </div>
  );
};

export default BlogsIntro3DBackground;

