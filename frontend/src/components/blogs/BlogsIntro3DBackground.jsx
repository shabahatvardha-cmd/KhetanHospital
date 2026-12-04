import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createSymbolTexture(label, { fontSize = 64, color = '#38bdf8', isWord = false } = {}) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = isWord ? 512 : 192;
  canvas.height = isWord ? 128 : 192;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(56, 189, 248, 0.55)';
  ctx.shadowBlur = 18;
  ctx.fillStyle = color;
  ctx.font = isWord
    ? `700 ${fontSize}px "Inter", "Noto Sans Devanagari", system-ui, sans-serif`
    : `800 ${fontSize}px "Inter", "Noto Sans Devanagari", system-ui, sans-serif`;

  ctx.fillText(label, canvas.width / 2, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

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
    renderer.setClearColor(0x072a4f, 1);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x072a4f, 0.06);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0, 6);

    const items = [
      { label: '℞', isWord: false, fontSize: 96, color: '#38bdf8', scale: 1.25 },
      { label: '+', isWord: false, fontSize: 112, color: '#0ea5e9', scale: 1.15 },
      { label: '🩺', isWord: false, fontSize: 84, color: '#7dd3fc', scale: 1.2 },
      { label: '⚕', isWord: false, fontSize: 96, color: '#38bdf8', scale: 1.25 },
      { label: 'चिकित्सा', isWord: true, fontSize: 54, color: '#7dd3fc', scale: 2.95 },
      { label: 'स्वास्थ्य', isWord: true, fontSize: 54, color: '#38bdf8', scale: 2.85 },
      { label: 'सेवा', isWord: true, fontSize: 58, color: '#0ea5e9', scale: 2.45 },
      { label: 'ORTHOPAEDICS', isWord: true, fontSize: 40, color: '#38bdf8', scale: 3.2 },
      { label: 'JOINT CARE', isWord: true, fontSize: 44, color: '#7dd3fc', scale: 2.85 },
      { label: 'CLINICAL RESEARCH', isWord: true, fontSize: 38, color: '#0ea5e9', scale: 3.35 },
      { label: 'CARE', isWord: true, fontSize: 52, color: '#38bdf8', scale: 2.35 },
    ];

    const textures = items.map((item) => createSymbolTexture(item.label, item));
    const nodes = [];

    for (let i = 0; i < 24; i += 1) {
      const idx = i % items.length;
      const item = items[idx];
      const mat = new THREE.SpriteMaterial({
        map: textures[idx],
        transparent: true,
        opacity: 0.18 + (i % 4) * 0.06,
        depthWrite: false,
      });

      const sprite = new THREE.Sprite(mat);
      const baseX = ((i * 1.73) % 10) - 5;
      const baseY = ((i * 1.37) % 6.4) - 3.2;
      const baseZ = -3.8 + (i % 5) * 1.05;

      sprite.position.set(baseX, baseY, baseZ);
      const aspect = item.isWord ? 4 : 1;
      sprite.scale.set(item.scale * (item.isWord ? 1 : 0.85), (item.scale / aspect) * (item.isWord ? 1 : 0.85), 1);

      scene.add(sprite);
      nodes.push({
        sprite,
        material: mat,
        baseX,
        baseY,
        baseZ,
        phase: i * 0.65,
        speed: 0.35 + (i % 5) * 0.08,
        parallax: 0.0025 + (i % 5) * 0.0012,
      });
    }

    let scrollY = window.scrollY || 0;
    let mouseX = 0;
    let mouseY = 0;

    const onScroll = () => {
      scrollY = window.scrollY || 0;
    };

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.35;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      camera.position.x += (mouseX - camera.position.x) * 0.04;
      camera.position.y += (-mouseY - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        n.sprite.position.x = n.baseX + Math.sin(t * n.speed + n.phase) * 0.22;
        n.sprite.position.y = n.baseY + Math.cos(t * n.speed + n.phase) * 0.16 + scrollY * n.parallax;
        n.sprite.position.z = n.baseZ + Math.sin(t * 0.4 + n.phase) * 0.15;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);

      nodes.forEach((n) => n.material.dispose());
      textures.forEach((tex) => tex.dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#072a4f]"
      aria-hidden="true"
    />
  );
};
