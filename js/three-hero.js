/**
 * THREE.JS AUTOMOTIVE AERODYNAMIC SLIPSTREAM VISUALIZER
 * Creates an interactive futuristic particle & vector slipstream tunnel
 */

function initPorscheThreeHero(canvasId = "heroCanvas") {
  const canvas = document.getElementById(canvasId);
  if (!canvas || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
  camera.position.z = 220;

  const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Particles grid representing wind-tunnel aerodynamics
  const particleCount = 750;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  // Red and Silver luxury automotive stream colors
  const color1 = new THREE.Color(0xD62835); // Porsche Racing Red
  const color2 = new THREE.Color(0xC5C7CB); // Metallic Silver
  const color3 = new THREE.Color(0x353840); // Dark Graphite

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 500;
    positions[i3 + 1] = (Math.random() - 0.5) * 300;
    positions[i3 + 2] = (Math.random() - 0.5) * 400;

    const mixedColor = Math.random() > 0.7 ? color1 : (Math.random() > 0.4 ? color2 : color3);
    colors[i3] = mixedColor.r;
    colors[i3 + 1] = mixedColor.g;
    colors[i3 + 2] = mixedColor.b;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 2.2,
    vertexColors: true,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending
  });

  const particleSystem = new THREE.Points(geometry, material);
  scene.add(particleSystem);

  // Aerodynamic speed rings
  const rings = [];
  for (let r = 0; r < 4; r++) {
    const ringGeo = new THREE.TorusGeometry(60 + r * 35, 0.4, 8, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: r === 0 ? 0xD62835 : 0x2A2E36,
      transparent: true,
      opacity: 0.35
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.z = -100 + r * 80;
    ring.rotation.x = Math.PI / 2.2;
    scene.add(ring);
    rings.push(ring);
  }

  // Mouse interaction
  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 40;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 40;
  });

  // Animation loop
  let clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    particleSystem.rotation.y = elapsedTime * 0.04;
    particleSystem.rotation.x = elapsedTime * 0.02;

    camera.position.x += (mouseX - camera.position.x) * 0.03;
    camera.position.y += (-mouseY - camera.position.y) * 0.03;
    camera.lookAt(scene.position);

    rings.forEach((ring, idx) => {
      ring.rotation.z = elapsedTime * (0.1 + idx * 0.05);
    });

    renderer.render(scene, camera);
  }
  animate();

  // Resize handler
  window.addEventListener('resize', () => {
    if (!canvas) return;
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  });
}
