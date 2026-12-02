import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Soft 3D ambient lights & floating dots background for HomeDoctorsShowcase.
 * Transparent Three.js canvas layered over the light medical-sky gradient.
 */
export default function DoctorsShowcase3DBackground({ className = '' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const createGlowTexture = (innerColor, outerColor) => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, innerColor);
      grad.addColorStop(0.35, outerColor);
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
      return new THREE.CanvasTexture(canvas);
    };

    const orbTexture = createGlowTexture('rgba(56, 189, 248, 0.65)', 'rgba(14, 165, 233, 0.22)');
    const dotTexture = createGlowTexture('rgba(2, 132, 199, 0.9)', 'rgba(56, 189, 248, 0.3)');

    // 1. Soft 3D light orbs
    const orbGroup = new THREE.Group();
    const orbs = [];
    const orbCount = 14;
    for (let i = 0; i < orbCount; i++) {
      const mat = new THREE.SpriteMaterial({
        map: orbTexture,
        transparent: true,
        opacity: 0.6 + Math.random() * 0.3,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      const scale = 1.5 + Math.random() * 2.2;
      sprite.scale.set(scale, scale, 1);
      const basePos = new THREE.Vector3(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 4 - 1
      );
      sprite.position.copy(basePos);
      orbGroup.add(sprite);
      orbs.push({
        sprite,
        basePos,
        speed: 0.35 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
      });
    }
    scene.add(orbGroup);

    // 2. Movable floating 3D dots
    const dotCount = 80;
    const dotPositions = new Float32Array(dotCount * 3);
    const dotVelocities = [];
    for (let i = 0; i < dotCount; i++) {
      dotPositions[i * 3] = (Math.random() - 0.5) * 15;
      dotPositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      dotPositions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      dotVelocities.push({
        vx: (Math.random() - 0.5) * 0.01,
        vy: (Math.random() - 0.5) * 0.01,
        vz: (Math.random() - 0.5) * 0.005,
      });
    }
    const dotGeom = new THREE.BufferGeometry();
    dotGeom.setAttribute('position', new THREE.BufferAttribute(dotPositions, 3));
    const dotMat = new THREE.PointsMaterial({
      size: 0.28,
      map: dotTexture,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });
    const dotPoints = new THREE.Points(dotGeom, dotMat);
    scene.add(dotPoints);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMouseMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 0.9;
      mouse.ty = -(e.clientY / window.innerHeight - 0.5) * 0.6;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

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
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      camera.position.x = mouse.x;
      camera.position.y = mouse.y;
      camera.lookAt(0, 0, 0);

      for (const orb of orbs) {
        orb.sprite.position.x = orb.basePos.x + Math.sin(t * orb.speed + orb.phase) * 0.5;
        orb.sprite.position.y = orb.basePos.y + Math.cos(t * orb.speed * 0.8 + orb.phase) * 0.4;
      }

      const posAttr = dotGeom.getAttribute('position');
      for (let i = 0; i < dotCount; i++) {
        let x = posAttr.getX(i) + dotVelocities[i].vx;
        let y = posAttr.getY(i) + dotVelocities[i].vy;
        let z = posAttr.getZ(i) + dotVelocities[i].vz;
        if (x > 7.5 || x < -7.5) dotVelocities[i].vx *= -1;
        if (y > 4.5 || y < -4.5) dotVelocities[i].vy *= -1;
        if (z > 2 || z < -2) dotVelocities[i].vz *= -1;
        posAttr.setXYZ(i, x, y, z);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      orbTexture.dispose();
      dotTexture.dispose();
      dotGeom.dispose();
      dotMat.dispose();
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

