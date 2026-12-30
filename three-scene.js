import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const canvas = document.getElementById('futureCanvas');
const area = document.getElementById('orbArea');

if (canvas && area) {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.z = 7;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
  renderer.setSize(area.clientWidth, area.clientHeight);

  const group = new THREE.Group();
  scene.add(group);

  const geometry = new THREE.IcosahedronGeometry(1.35, 5);
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x18b875,
    metalness: 0.65,
    roughness: 0.19,
    transmission: 0.12,
    thickness: 0.8,
    clearcoat: 1,
    clearcoatRoughness: 0.12
  });

  const sphere = new THREE.Mesh(geometry, material);
  group.add(sphere);

  const wire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.39, 2),
    new THREE.MeshBasicMaterial({
      color: 0x9bffca,
      wireframe: true,
      transparent: true,
      opacity: 0.16
    })
  );
  group.add(wire);

  const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0x83ffc0,
    transparent: true,
    opacity: 0.5
  });

  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.85 + i * 0.18, 0.006, 8, 160),
      ringMaterial
    );
    ring.rotation.x = 0.8 + i * 0.45;
    ring.rotation.y = i * 0.8;
    group.add(ring);
  }

  scene.add(new THREE.AmbientLight(0x8affc0, 1.4));

  const light = new THREE.PointLight(0x80ffba, 45);
  light.position.set(3, 3, 4);
  scene.add(light);

  const pointer = { x: 0, y: 0 };
  area.addEventListener('pointermove', e => {
    const r = area.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width - 0.5) * 1.2;
    pointer.y = ((e.clientY - r.top) / r.height - 0.5) * 1.2;
  });

  area.addEventListener('pointerleave', () => {
    pointer.x = 0;
    pointer.y = 0;
  });

  function resize() {
    const w = area.clientWidth;
    const h = area.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  window.addEventListener('resize', resize);

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    group.rotation.y += (pointer.x * 0.35 + t * 0.12 - group.rotation.y) * 0.025;
    group.rotation.x += (pointer.y * 0.25 - group.rotation.x) * 0.025;
    sphere.rotation.y = t * 0.08;
    wire.rotation.y = -t * 0.1;

    renderer.render(scene, camera);
  }

  resize();
  animate();
}
