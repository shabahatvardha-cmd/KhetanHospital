import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * 🦴 OrthoScene3D — Advanced WebGL orthopaedic background
 *
 * A real-time 3D anatomical knee joint (femur + patella + tibia) rendered with
 * Three.js: solid + wireframe bone meshes, a glowing condyle core, an orbiting
 * particle "bone-dust" field, depth fog and subtle mouse parallax.
 *
 * Designed as a low-opacity hero backdrop so foreground text and the doctor
 * portrait stay crisp and readable.
 */
export const OrthoScene3D = ({ className = '' }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a0b, 0.05);

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 8.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ── Lighting (white / silver) ──
    const ambient = new THREE.AmbientLight(0x94a3b8, 1.1);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0xffffff, 45, 40);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xe2e8f0, 26, 40);
    rimLight.position.set(-6, -2, 4);
    scene.add(rimLight);

    const backLight = new THREE.PointLight(0xcbd5e1, 20, 40);
    backLight.position.set(0, 3, -6);
    scene.add(backLight);

    // ── Joint group (nudged into the gap between the text column and the doctor photo) ──
    const joint = new THREE.Group();
    joint.position.set(1.4, -0.1, 0);
    joint.scale.setScalar(0.85);
    scene.add(joint);

    const solidMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      emissive: 0x334155,
      metalness: 0.9,
      roughness: 0.3,
      transparent: true,
      opacity: 0.5,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });

    const addBone = (geometry, position, rotation) => {
      const group = new THREE.Group();
      const solid = new THREE.Mesh(geometry, solidMat);
      const wire = new THREE.Mesh(geometry, wireMat);
      group.add(solid, wire);
      if (position) group.position.set(...position);
      if (rotation) group.rotation.set(...rotation);
      joint.add(group);
      return group;
    };

    // Femur shaft (angled thigh bone)
    addBone(
      new THREE.CapsuleGeometry(0.42, 1.9, 8, 24),
      [0.15, 1.35, 0],
      [0, 0, -0.12]
    );
    // Femur condyles (two rounded knobs at the knee)
    addBone(new THREE.SphereGeometry(0.5, 24, 24), [-0.28, 0.25, 0.05]);
    addBone(new THREE.SphereGeometry(0.5, 24, 24), [0.5, 0.25, 0.05]);

    // Patella (kneecap) floating in front
    addBone(new THREE.SphereGeometry(0.34, 20, 20), [0.1, 0.15, 0.62]);

    // Tibia shaft (shin bone)
    addBone(
      new THREE.CapsuleGeometry(0.46, 1.9, 8, 24),
      [-0.05, -1.4, 0],
      [0, 0, 0.06]
    );
    // Tibial plateau
    addBone(new THREE.CylinderGeometry(0.72, 0.6, 0.34, 28), [0, -0.4, 0]);

    // ── Glowing condyle core (white) ──
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    core.position.set(0.1, 0.25, 0.1);
    joint.add(core);

    const glowSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
      })
    );
    glowSprite.scale.set(2.6, 2.6, 1);
    glowSprite.position.copy(core.position);
    joint.add(glowSprite);

    // ── Orbiting particle "bone-dust" sphere (white, wide coverage) ──
    const PARTICLE_COUNT = 1400;
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const r = 4.5 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta) * 1.6;
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.035,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(particles);

    // ── Mouse parallax ──
    const mouse = { x: 0, y: 0 };
    const onMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove);

    // ── Resize ──
    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // ── Animation loop ──
    const clock = new THREE.Clock();
    let raf;
    const animate = () => {
      const t = clock.getElapsedTime();
      joint.rotation.y = t * 0.18 + mouse.x * 0.25;
      joint.rotation.x = Math.sin(t * 0.25) * 0.08 + mouse.y * 0.15;
      particles.rotation.y = -t * 0.05;
      particles.rotation.x = t * 0.02;
      const pulse = 1 + Math.sin(t * 1.6) * 0.12;
      core.scale.setScalar(pulse);
      glowSprite.material.opacity = 0.4 + Math.sin(t * 1.6) * 0.15;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    // ── Cleanup ──
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      ro.disconnect();
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m.dispose());
        }
      });
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={className} aria-hidden="true" />;
};

export default OrthoScene3D;