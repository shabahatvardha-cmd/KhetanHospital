import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * JointScene3D — bright orthopaedic hero: floating shoulder + knee joint sculptures.
 * Raw three.js. Light ice-blue/white palette, soft studio lighting, scroll-driven motion.
 */
export const JointScene3D = ({ className = '' }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 9);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.0));
    const key = new THREE.DirectionalLight(0xffffff, 1.1);
    key.position.set(6, 8, 7);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xd7ecf8, 0.7);
    fill.position.set(-7, -3, 5);
    scene.add(fill);

    const boneMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, metalness: 0.05 });
    const blueMat = new THREE.MeshStandardMaterial({ color: 0x6daed6, roughness: 0.3, metalness: 0.1, transparent: true, opacity: 0.55 });
    const cartilageMat = new THREE.MeshStandardMaterial({ color: 0xa9dcef, roughness: 0.2, transparent: true, opacity: 0.5 });

    // ── Shoulder joint (ball & socket) ──
    const shoulder = new THREE.Group();
    const humeralHead = new THREE.Mesh(new THREE.SphereGeometry(0.9, 24, 24), boneMat);
    shoulder.add(humeralHead);
    const shaft = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 1.6, 6, 12), boneMat);
    shaft.position.set(0.2, -1.4, 0);
    shaft.rotation.z = 0.25;
    shoulder.add(shaft);
    const glenoid = new THREE.Mesh(new THREE.SphereGeometry(0.95, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.55), blueMat);
    glenoid.position.set(-0.35, 0.15, -0.1);
    glenoid.rotation.z = Math.PI * 0.5;
    shoulder.add(glenoid);
    const shoulderRing = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.02, 8, 48), cartilageMat);
    shoulderRing.rotation.x = Math.PI * 0.4;
    shoulder.add(shoulderRing);
    shoulder.position.set(-3.0, 1.1, 0);
    scene.add(shoulder);

    // ── Knee joint (femur + tibia + patella) ──
    const knee = new THREE.Group();
    const condyleL = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 20), boneMat);
    condyleL.position.set(-0.35, 0.5, 0);
    const condyleR = condyleL.clone();
    condyleR.position.x = 0.35;
    knee.add(condyleL, condyleR);
    const femur = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 1.4, 6, 12), boneMat);
    femur.position.set(0, 1.4, 0);
    knee.add(femur);
    const tibia = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.4, 1.6, 20), boneMat);
    tibia.position.set(0, -1.1, 0);
    knee.add(tibia);
    const cartilage = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.12, 20), cartilageMat);
    cartilage.position.set(0, 0.05, 0);
    knee.add(cartilage);
    const patella = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 16), boneMat);
    patella.position.set(0, 0.35, 0.55);
    knee.add(patella);
    const kneeRing = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.02, 8, 48), cartilageMat);
    kneeRing.rotation.x = Math.PI * 0.5;
    knee.add(kneeRing);
    knee.position.set(3.0, -1.2, -1.0);
    scene.add(knee);

    let scrollTarget = 0, scrollCurrent = 0;
    const onScroll = () => { scrollTarget = Math.min(window.scrollY / window.innerHeight, 1.5); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', onResize);

    let raf;
    const clock = new THREE.Clock();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      scrollCurrent += (scrollTarget - scrollCurrent) * 0.06;
      const p = scrollCurrent;

      shoulder.rotation.y = t * 0.15 + p * 1.2;
      shoulder.rotation.x = Math.sin(t * 0.2) * 0.1 + p * 0.4;
      shoulder.position.y = 1.1 + Math.sin(t * 0.5) * 0.1 - p * 0.5;
      shoulder.position.z = p * 1.5;

      knee.rotation.y = -t * 0.12 - p * 1.0;
      knee.rotation.z = Math.sin(t * 0.18) * 0.08;
      knee.position.y = -1.2 + Math.cos(t * 0.45) * 0.1 + p * 0.4;
      knee.position.z = -1.0 + p * 2.0;

      camera.position.z = 9 - p * 1.5;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) o.material.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className={`absolute inset-0 pointer-events-none ${className}`} />;
};

export default JointScene3D;