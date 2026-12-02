import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Full-bleed 3D Wireframe Globes, Milestone Light Arcs & Scattered Nodes
 * distributed all around the Memorable Moments intro section, reacting to scroll.
 */
export default function MemorableMoments3DBackground({ className = '' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.z = 9;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Helper to build a wireframe globe + tilted orbital ring + milestone arc
    const createGlobeCluster = (radius, baseX, baseY, baseZ, colorHex) => {
      const group = new THREE.Group();
      group.position.set(baseX, baseY, baseZ);

      const sphereGeom = new THREE.IcosahedronGeometry(radius, 2);
      const wireGeom = new THREE.WireframeGeometry(sphereGeom);
      const wireMat = new THREE.LineBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.28,
      });
      group.add(new THREE.LineSegments(wireGeom, wireMat));
      sphereGeom.dispose();

      // Orbital ring
      const ringGeom = new THREE.TorusGeometry(radius * 1.28, 0.014, 8, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.45,
      });
      const ring = new THREE.Mesh(ringGeom, ringMat);
      ring.rotation.x = Math.PI * 0.38;
      ring.rotation.y = Math.PI * 0.18;
      group.add(ring);

      // Curved milestone light arc
      const arcCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-radius * 0.9, -radius * 0.3, radius * 0.4),
        new THREE.Vector3(0, radius * 1.35, radius * 0.9),
        new THREE.Vector3(radius * 0.9, radius * 0.2, radius * 0.3)
      );
      const arcGeom = new THREE.BufferGeometry().setFromPoints(arcCurve.getPoints(32));
      const arcMat = new THREE.LineBasicMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0.65,
      });
      group.add(new THREE.Line(arcGeom, arcMat));

      return { group, baseX, baseY, baseZ };
    };

    // Place globe clusters all around the intro (left, right, top-left, bottom-right)
    const clusters = [
      createGlobeCluster(1.55, -4.6, 1.4, -0.5, 0x38bdf8),
      createGlobeCluster(1.35, 4.7, -1.2, -0.4, 0x7dd3fc),
      createGlobeCluster(0.95, 4.2, 2.2, -1.2, 0xfbbf24),
      createGlobeCluster(1.05, -4.2, -2.1, -1.0, 0x0ea5e9),
    ];
    clusters.forEach((c) => scene.add(c.group));

    // Scattered glowing milestone nodes all around the viewport
    const nodeCount = 85;
    const nodePos = new Float32Array(nodeCount * 3);
    const nodeBase = [];
    for (let i = 0; i < nodeCount; i++) {
      const x = (Math.random() - 0.5) * 16;
      const y = (Math.random() - 0.5) * 9.5;
      const z = (Math.random() - 0.5) * 5 - 0.5;
      nodePos[i * 3] = x;
      nodePos[i * 3 + 1] = y;
      nodePos[i * 3 + 2] = z;
      nodeBase.push({ x, y, z, dirX: Math.sign(x || 1), dirY: Math.sign(y || 1) });
    }
    const nodeGeom = new THREE.BufferGeometry();
    nodeGeom.setAttribute('position', new THREE.BufferAttribute(nodePos, 3));
    const nodeMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.085,
      transparent: true,
      opacity: 0.75,
    });
    const nodes = new THREE.Points(nodeGeom, nodeMat);
    scene.add(nodes);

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
      const scrollFactor = Math.min(window.scrollY / 600, 1.5);

      clusters.forEach((c, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        c.group.rotation.y = t * 0.18 * dir + scrollFactor * 0.9 * dir;
        c.group.rotation.x = Math.sin(t * 0.25 + idx) * 0.15 + scrollFactor * 0.35;
        c.group.position.x = c.baseX + Math.sign(c.baseX) * scrollFactor * 1.1;
        c.group.position.y = c.baseY + Math.sin(t * 0.4 + idx) * 0.18 + Math.sign(c.baseY) * scrollFactor * 0.6;
      });

      const posAttr = nodeGeom.getAttribute('position');
      for (let i = 0; i < nodeCount; i++) {
        const b = nodeBase[i];
        posAttr.setXYZ(
          i,
          b.x + b.dirX * scrollFactor * 1.4 + Math.sin(t * 0.5 + i) * 0.08,
          b.y + b.dirY * scrollFactor * 0.9 + Math.cos(t * 0.4 + i) * 0.08,
          b.z + scrollFactor * 1.2
        );
      }
      posAttr.needsUpdate = true;

      camera.position.z = 9 - scrollFactor * 1.1;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      nodeGeom.dispose();
      nodeMat.dispose();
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
