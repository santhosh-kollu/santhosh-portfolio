import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Interactive 3D Dark Showroom Neural Core & Particle Field
 * Runs continuously from frame 0 through the preloader reveal and into the live hero,
 * styled in a sleek dark obsidian + glacial cyan + indigo showroom atmosphere.
 */
export default function HeroCanvas3D({ entryProgressRef, onFrameTick }) {
  const containerRef = useRef(null);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 10.5);

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Master sculptural group
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // 1. Inner dark obsidian faceted core
    const innerGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x090b10,
      roughness: 0.18,
      metalness: 0.92,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    masterGroup.add(innerMesh);

    // 2. Outer cool glacial-cyan wireframe lattice
    const wireGeo = new THREE.IcosahedronGeometry(1.68, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    masterGroup.add(wireMesh);

    // 3. Secondary subtle platinum outer shell
    const haloGeo = new THREE.IcosahedronGeometry(2.08, 1);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xe2e8f0,
      wireframe: true,
      transparent: true,
      opacity: 0.075,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    masterGroup.add(haloMesh);

    // 4. Showroom Precision Orbital Rings
    const ringGeo1 = new THREE.TorusGeometry(2.45, 0.008, 12, 160);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.36,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.14;
    masterGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.92, 0.006, 12, 160);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.24,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    masterGroup.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(3.45, 0.004, 10, 180);
    const ringMat3 = new THREE.MeshBasicMaterial({
      color: 0xf3f5fa,
      transparent: true,
      opacity: 0.1,
    });
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.x = Math.PI * 0.48;
    masterGroup.add(ring3);

    // 5. Dynamic 1,800-node cool showroom particle nebula
    const particleCount = 1800;
    const positions = new Float32Array(particleCount * 3);
    const basePositions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const iceCyan = new THREE.Color(0x7dd3fc);
    const indigo = new THREE.Color(0x818cf8);
    const platinum = new THREE.Color(0xf3f5fa);
    const slate = new THREE.Color(0x475569);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 2.6 + Math.random() * 5.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta) * 0.78;
      const z = radius * Math.cos(phi);

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      basePositions[i3] = x;
      basePositions[i3 + 1] = y;
      basePositions[i3 + 2] = z;

      const mixPick = Math.random();
      const chosen =
        mixPick > 0.84
          ? iceCyan
          : mixPick > 0.68
          ? indigo
          : mixPick > 0.35
          ? platinum
          : slate;
      colors[i3] = chosen.r;
      colors[i3 + 1] = chosen.g;
      colors[i3 + 2] = chosen.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.032,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Showroom Stage Lighting
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.32);
    scene.add(ambient);

    const iceLight = new THREE.PointLight(0x7dd3fc, 14, 20);
    iceLight.position.set(3.5, 2.8, 4.2);
    scene.add(iceLight);

    const indigoLight = new THREE.PointLight(0x818cf8, 9, 20);
    indigoLight.position.set(-4.2, -2.5, 3);
    scene.add(indigoLight);

    // Pointer & Scroll interaction state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    // Continuous frame loop
    let rafId;
    let frameNum = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      frameNum += 1;

      if (onFrameTick && frameNum % 3 === 0) {
        onFrameTick(frameNum);
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      const entry = entryProgressRef?.current ?? 1;
      const scrollRatio = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);

      const targetZ = 10.5 - entry * 4.2 + scrollRatio * 2.1;
      camera.position.z += (targetZ - camera.position.z) * 0.08;
      camera.position.x = pointer.x * 0.55;
      camera.position.y = pointer.y * 0.35 - scrollRatio * 0.7;
      camera.lookAt(0, -scrollRatio * 0.3, 0);

      const breathe = 1 + Math.sin(t * 1.4) * 0.025;
      const entryScale = (0.45 + entry * 0.55) * breathe;
      masterGroup.scale.setScalar(entryScale);

      innerMesh.rotation.y = t * 0.22 + pointer.x * 0.4;
      innerMesh.rotation.x = t * 0.14 + pointer.y * 0.3;

      wireMesh.rotation.y = -t * 0.16 + pointer.x * 0.25;
      wireMesh.rotation.z = t * 0.1;

      haloMesh.rotation.y = t * 0.08;
      haloMesh.rotation.x = -t * 0.06;

      ring1.rotation.z = t * 0.26;
      ring2.rotation.y = -t * 0.2;
      ring3.rotation.z = -t * 0.12;

      const posAttr = particleGeo.attributes.position;
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const bx = basePositions[i3];
        const by = basePositions[i3 + 1];
        const bz = basePositions[i3 + 2];
        posAttr.array[i3] = bx + Math.sin(t * 0.45 + by * 0.6) * 0.08;
        posAttr.array[i3 + 1] = by + Math.cos(t * 0.38 + bx * 0.6) * 0.08;
        posAttr.array[i3 + 2] = bz;
      }
      posAttr.needsUpdate = true;
      particles.rotation.y = t * 0.035 + pointer.x * 0.12;
      particles.rotation.x = pointer.y * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      innerGeo.dispose();
      innerMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ringGeo3.dispose();
      ringMat3.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [entryProgressRef, onFrameTick]);

  if (webglError) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 showroom-beams"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-95"
    />
  );
}
