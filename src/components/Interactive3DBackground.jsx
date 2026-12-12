import { useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import * as THREE from 'three';

function createGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(243, 215, 120, 1)');
  grad.addColorStop(0.35, 'rgba(198, 167, 94, 0.5)');
  grad.addColorStop(1, 'rgba(198, 167, 94, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

export default function Interactive3DBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.4;
    container.appendChild(renderer.domElement);

    const updateCameraForViewport = () => {
      const w = window.innerWidth;
      camera.aspect = w / window.innerHeight;
      camera.position.z = w < 600 ? 11.2 : w < 900 ? 9.4 : 8.4;
      camera.updateProjectionMatrix();
      renderer.setSize(w, window.innerHeight);
    };
    updateCameraForViewport();

    // 3-Point Studio Lighting + Rim Light
    scene.add(new THREE.AmbientLight(0x28385c, 2.3));

    const keyLight = new THREE.DirectionalLight(0xffe49e, 4.0);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xe8dcc8, 6.5, 22);
    rimLight.position.set(-5, -3, 4);
    scene.add(rimLight);

    const goldCoreLight = new THREE.PointLight(0xc6a75e, 5.5, 15);
    goldCoreLight.position.set(0, 1.2, 2.2);
    scene.add(goldCoreLight);

    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // Materials
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4b36a,
      metalness: 0.9,
      roughness: 0.16,
      emissive: 0x3b2a0a,
      emissiveIntensity: 0.3,
    });

    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x1a243b,
      metalness: 0.65,
      roughness: 0.32,
    });

    const beigeMat = new THREE.MeshStandardMaterial({
      color: 0xe8dcc8,
      metalness: 0.92,
      roughness: 0.14,
    });

    // 1. Sculpted Championship Trophy Chalice
    const trophyPoints = [
      new THREE.Vector2(0.0, -1.65),
      new THREE.Vector2(0.76, -1.65),
      new THREE.Vector2(0.76, -1.45),
      new THREE.Vector2(0.58, -1.36),
      new THREE.Vector2(0.52, -1.2),
      new THREE.Vector2(0.22, -1.08),
      new THREE.Vector2(0.15, -0.52),
      new THREE.Vector2(0.26, -0.22),
      new THREE.Vector2(0.58, 0.08),
      new THREE.Vector2(0.88, 0.58),
      new THREE.Vector2(1.02, 1.15),
      new THREE.Vector2(1.06, 1.42),
      new THREE.Vector2(0.96, 1.42),
      new THREE.Vector2(0.84, 0.68),
      new THREE.Vector2(0.0, 0.18),
    ];
    const trophyGeo = new THREE.LatheGeometry(trophyPoints, 64);
    sculptureGroup.add(new THREE.Mesh(trophyGeo, goldMat));

    // Pedestal Trim Ring & Dark Navy Plinth
    const trimGeo = new THREE.TorusGeometry(0.62, 0.03, 16, 64);
    const trimMesh = new THREE.Mesh(trimGeo, beigeMat);
    trimMesh.rotation.x = Math.PI / 2;
    trimMesh.position.y = -1.36;
    sculptureGroup.add(trimMesh);

    const plinthGeo = new THREE.CylinderGeometry(0.76, 0.82, 0.24, 48);
    const plinthMesh = new THREE.Mesh(plinthGeo, baseMat);
    plinthMesh.position.y = -1.55;
    sculptureGroup.add(plinthMesh);

    // 2. Sculpted Outer Trophy Handles (TubeGeometry + Collar Joints)
    const rightCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.95, 1.18, 0),
      new THREE.Vector3(1.52, 1.24, 0),
      new THREE.Vector3(1.48, 0.56, 0),
      new THREE.Vector3(0.68, 0.32, 0),
    ]);
    const leftCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.95, 1.18, 0),
      new THREE.Vector3(-1.52, 1.24, 0),
      new THREE.Vector3(-1.48, 0.56, 0),
      new THREE.Vector3(-0.68, 0.32, 0),
    ]);

    const rightHandleGeo = new THREE.TubeGeometry(rightCurve, 44, 0.055, 16, false);
    const leftHandleGeo = new THREE.TubeGeometry(leftCurve, 44, 0.055, 16, false);
    sculptureGroup.add(new THREE.Mesh(rightHandleGeo, goldMat));
    sculptureGroup.add(new THREE.Mesh(leftHandleGeo, goldMat));

    // Handle Collar Joints
    const jointGeo = new THREE.SphereGeometry(0.085, 16, 16);
    const jointPositions = [
      [0.95, 1.18, 0],
      [0.68, 0.32, 0],
      [-0.95, 1.18, 0],
      [-0.68, 0.32, 0],
    ];
    jointPositions.forEach(([jx, jy, jz]) => {
      const joint = new THREE.Mesh(jointGeo, beigeMat);
      joint.position.set(jx, jy, jz);
      sculptureGroup.add(joint);
    });

    // 3. Wireframe Discovery Globe
    const globeGeo = new THREE.IcosahedronGeometry(2.2, 2);
    const globeMat = new THREE.MeshBasicMaterial({
      color: 0xe8dcc8,
      wireframe: true,
      transparent: true,
      opacity: 0.06,
    });
    const globeMesh = new THREE.Mesh(globeGeo, globeMat);
    sculptureGroup.add(globeMesh);

    // 4. Orbiting Scouting Rings & Pulsing Athlete Beacons
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.015, 16, 128), beigeMat);
    ring1.rotation.x = Math.PI / 2.4;
    sculptureGroup.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.85, 0.01, 16, 128), goldMat);
    ring2.rotation.y = Math.PI / 3;
    ring2.rotation.x = -Math.PI / 6;
    sculptureGroup.add(ring2);

    const beaconGeo = new THREE.SphereGeometry(0.065, 16, 16);
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0xf3d778 });
    const beacons = [];
    for (let i = 0; i < 6; i++) {
      const b = new THREE.Mesh(beaconGeo, beaconMat);
      const angle = (i / 6) * Math.PI * 2;
      b.position.set(Math.cos(angle) * 2.5, Math.sin(angle) * 2.5, 0);
      ring1.add(b);
      beacons.push(b);
    }

    // 5. Two-Layer Depth Bokeh Starfield
    const glowTexture = createGlowTexture();
    const createParticles = (count, spread, size, opacity) => {
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * spread;
        pos[i * 3 + 1] = (Math.random() - 0.5) * (spread * 0.75);
        pos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({
        map: glowTexture,
        size,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      return { points: new THREE.Points(geo, mat), geo, mat };
    };

    const nearParticles = createParticles(180, 18, 0.2, 0.8);
    const farParticles = createParticles(300, 26, 0.1, 0.45);
    scene.add(nearParticles.points);
    scene.add(farParticles.points);

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollTarget = 0;
    let scrollCurrent = 0;

    const onMouseMove = (e) => {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollTarget = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    const onResize = () => updateCameraForViewport();

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      mouse.x += (mouse.targetX - mouse.x) * 0.055;
      mouse.y += (mouse.targetY - mouse.y) * 0.055;
      scrollCurrent += (scrollTarget - scrollCurrent) * 0.055;

      camera.position.x = mouse.x * 0.45;
      camera.position.y = mouse.y * 0.28;
      camera.lookAt(0, 0, 0);

      const isDesktop = window.innerWidth >= 900;
      const baseOffsetX = isDesktop
        ? Math.sin(scrollCurrent * Math.PI * 2) * -1.85 + 1.85 * (1 - scrollCurrent)
        : 0;
      const baseOffsetY = Math.cos(scrollCurrent * Math.PI * 2) * 0.25;
      const scrollScale = 1 + Math.sin(scrollCurrent * Math.PI) * 0.14;

      sculptureGroup.position.x = baseOffsetX + mouse.x * 0.22;
      sculptureGroup.position.y = baseOffsetY + Math.sin(elapsed * 0.9) * 0.12 + mouse.y * 0.18;
      sculptureGroup.scale.setScalar(scrollScale);

      sculptureGroup.rotation.y = mouse.x * 0.55 + scrollCurrent * Math.PI * 1.3 + elapsed * 0.22;
      sculptureGroup.rotation.x = -mouse.y * 0.28 + scrollCurrent * 0.25;

      globeMesh.rotation.y = -elapsed * 0.08;
      ring1.rotation.z = elapsed * 0.35;
      ring2.rotation.z = -elapsed * 0.22;
      beacons.forEach((b, idx) => {
        const pulse = 0.85 + Math.sin(elapsed * 3.2 + idx * 1.1) * 0.35;
        b.scale.setScalar(pulse);
      });

      nearParticles.points.rotation.y = elapsed * 0.025 + mouse.x * 0.1;
      nearParticles.points.rotation.x = mouse.y * 0.06;
      farParticles.points.rotation.y = elapsed * 0.01 + mouse.x * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      glowTexture.dispose();
      trophyGeo.dispose();
      trimGeo.dispose();
      plinthGeo.dispose();
      rightHandleGeo.dispose();
      leftHandleGeo.dispose();
      jointGeo.dispose();
      globeGeo.dispose();
      beaconGeo.dispose();
      goldMat.dispose();
      baseMat.dispose();
      beigeMat.dispose();
      globeMat.dispose();
      beaconMat.dispose();
      nearParticles.geo.dispose();
      nearParticles.mat.dispose();
      farParticles.geo.dispose();
      farParticles.mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <Box
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        background:
          'radial-gradient(circle at 65% 35%, var(--sf-glow) 0%, var(--sf-paper) 55%, var(--sf-canvas) 100%)',
      }}
    >
      <Box ref={mountRef} sx={{ position: 'absolute', inset: 0 }} />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          opacity: 0.055,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </Box>
  );
}