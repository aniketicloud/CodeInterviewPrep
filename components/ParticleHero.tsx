'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const PARTICLE_COUNT = 6000;
const REPEL_RADIUS = 1.8;
const REPEL_STRENGTH = 0.35;
const RETURN_SPEED = 0.04;
const NOISE_STRENGTH = 0.012;

/** Simple value noise (fast, no dependency) */
function noise3(x: number, y: number, z: number) {
  const n = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
  return n - Math.floor(n);
}

function sampleLetterPoints(letter = 'R', count = PARTICLE_COUNT) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#fff';
  ctx.font = `bold ${size * 0.72}px system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(letter, size / 2, size / 2 + size * 0.04);

  const { data } = ctx.getImageData(0, 0, size, size);
  const candidates: [number, number][] = [];

  for (let y = 0; y < size; y += 2) {
    for (let x = 0; x < size; x += 2) {
      const i = (y * size + x) * 4;
      if (data[i] > 128) {
        // normalize to roughly -2.5 .. 2.5
        const nx = ((x / size) - 0.5) * 5;
        const ny = (0.5 - (y / size)) * 5;
        candidates.push([nx, ny]);
      }
    }
  }

  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const [x, y] = candidates[i % candidates.length];
    // slight random depth + scatter so it feels volumetric
    const jitter = 0.04;
    positions[i * 3] = x + (Math.random() - 0.5) * jitter;
    positions[i * 3 + 1] = y + (Math.random() - 0.5) * jitter;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 0.8;
  }
  return positions;
}

export default function ParticleHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    );
    camera.position.z = 6.5;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Target (rest) positions forming the letter
    const rest = sampleLetterPoints('R', PARTICLE_COUNT);
    const current = new Float32Array(rest); // working positions
    const velocities = new Float32Array(PARTICLE_COUNT * 3);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(current, 3));

    // Soft glow point texture
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d')!;
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(120, 220, 255, 1)');
    gradient.addColorStop(0.35, 'rgba(80, 180, 255, 0.55)');
    gradient.addColorStop(1, 'rgba(40, 120, 255, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.PointsMaterial({
      size: 0.045,
      map: texture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: new THREE.Color(0x7dd3fc),
      opacity: 0.9,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Mouse in NDC → projected roughly into particle plane (z≈0)
    const mouse = new THREE.Vector2(999, 999);
    const mouseWorld = new THREE.Vector3();

    const onPointerMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

      // Unproject to a plane near the logo
      mouseWorld.set(mouse.x, mouse.y, 0.5);
      mouseWorld.unproject(camera);
      const dir = mouseWorld.sub(camera.position).normalize();
      const dist = -camera.position.z / dir.z;
      mouseWorld.copy(camera.position).add(dir.multiplyScalar(dist));
    };

    const onPointerLeave = () => {
      mouse.set(999, 999);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerleave', onPointerLeave);

    let frame = 0;
    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      frame++;

      const pos = geometry.attributes.position.array as Float32Array;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;
        const rx = rest[i3];
        const ry = rest[i3 + 1];
        const rz = rest[i3 + 2];

        // Idle noise drift (keeps the shape alive)
        const n =
          (noise3(rx * 0.8 + t * 0.15, ry * 0.8, rz + t * 0.1) - 0.5) *
          NOISE_STRENGTH;
        const n2 =
          (noise3(ry * 0.9 + t * 0.12, rz * 0.7, rx + t * 0.08) - 0.5) *
          NOISE_STRENGTH;

        let tx = rx + n;
        let ty = ry + n2;
        let tz = rz + n * 0.5;

        // Mouse repulsion
        const dx = pos[i3] - mouseWorld.x;
        const dy = pos[i3 + 1] - mouseWorld.y;
        const dist = Math.sqrt(dx * dx + dy * dy) + 0.0001;

        if (dist < REPEL_RADIUS) {
          const force = (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH;
          velocities[i3] += (dx / dist) * force;
          velocities[i3 + 1] += (dy / dist) * force;
        }

        // Spring back to target + damping
        velocities[i3] += (tx - pos[i3]) * RETURN_SPEED;
        velocities[i3 + 1] += (ty - pos[i3 + 1]) * RETURN_SPEED;
        velocities[i3 + 2] += (tz - pos[i3 + 2]) * RETURN_SPEED;

        velocities[i3] *= 0.86;
        velocities[i3 + 1] *= 0.86;
        velocities[i3 + 2] *= 0.86;

        pos[i3] += velocities[i3];
        pos[i3 + 1] += velocities[i3 + 1];
        pos[i3 + 2] += velocities[i3 + 2];
      }

      geometry.attributes.position.needsUpdate = true;

      // Gentle camera breathe
      camera.position.x = Math.sin(t * 0.15) * 0.15;
      camera.position.y = Math.cos(t * 0.12) * 0.1;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 -z-10"
      aria-hidden
    />
  );
}
