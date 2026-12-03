import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Full-screen 3D Doctors Intro Background:
 * - Centered 3D Medical Cross / Doctor's Symbol with glowing cyan & warm-gold orbital rings
 * - Whole-background floating 3D light particles & subtle depth rings reacting to scroll
 */
export function Doctors3DBackground({ className = '' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 768;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 9;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xbae6fd, 1.2));
    const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    keyLight.position.set(3, 5, 6);
    scene.add(keyLight);

    // 1. Centered 3D Medical Cross / Doctor's Symbol
    const centerGroup = new THREE.Group();
    const crossMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.45,
      roughness: 0.2,
      metalness: 0.5,
      transparent: true,
      opacity: 0.55,
    });
    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.55, 0.22), crossMat);
    const hBar = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.42, 0.22), crossMat);
    centerGroup.add(vBar, hBar);

    const ringCyanMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.35,
    });
    const ringGoldMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.32,
    });

    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.022, 10, 72), ringCyanMat);
    innerRing.rotation.x = 0.55;
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.018, 10, 72), ringGoldMat);
    outerRing.rotation.y = 0.65;
    centerGroup.add(innerRing, outerRing);
    centerGroup.scale.setScalar(isMobile ? 0.72 : 1.0);
    scene.add(centerGroup);

    // 2. Whole-background floating 3D light particles
    const particleCount = isMobile ? 45 : 85;
    const pos = new Float32Array(particleCount * 3);
    const base = [];
    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 16;
      const y = (Math.random() - 0.5) * 9;
      const z = (Math.random() - 0.5) * 5 - 0.5;
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      base.push({ x, y, z, dirX: Math.sign(x || 1), dirY: Math.sign(y || 1) });
    }
    const pGeom = new THREE.BufferGeometry();
    pGeom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.075,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    scene.add(new THREE.Points(pGeom, pMat));

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId;
    let smoothScroll = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const targetScroll = Math.min(window.scrollY / 550, 1.3);
      smoothScroll += (targetScroll - smoothScroll) * 0.08;

      centerGroup.rotation.y = t * 0.35 + smoothScroll * 1.4;
      centerGroup.position.y = Math.sin(t * 0.6) * 0.14;
      innerRing.rotation.z = t * 0.4;
      outerRing.rotation.z = -t * 0.3;

      const posAttr = pGeom.getAttribute('position');
      for (let i = 0; i < particleCount; i++) {
        const b = base[i];
        posAttr.setXYZ(
          i,
          b.x + b.dirX * smoothScroll * 1.2 + Math.sin(t * 0.5 + i) * 0.08,
          b.y + b.dirY * smoothScroll * 0.8 + Math.cos(t * 0.4 + i) * 0.08,
          b.z + smoothScroll * 1.0
        );
      }
      posAttr.needsUpdate = true;

      camera.position.z = 9 - smoothScroll * 0.9;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      crossMat.dispose();
      ringCyanMat.dispose();
      ringGoldMat.dispose();
      pGeom.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
}

export default Doctors3DBackground;
