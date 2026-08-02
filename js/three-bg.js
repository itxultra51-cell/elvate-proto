/* ============================================================
   ELEVATE WEALTH SERVICES — Three.js Financial Particle System
   ============================================================ */

(function() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  // Scene setup
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true
  });

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  camera.position.z = 50;

  // Particles
  const particleCount = 120;
  const particles = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const velocities = [];
  const colors = new Float32Array(particleCount * 3);

  // Color palette
  const colorPalette = [
    new THREE.Color(0x2563EB), // Blue
    new THREE.Color(0x7C3AED), // Purple
    new THREE.Color(0x10B981), // Green
    new THREE.Color(0xD4AF37), // Gold
    new THREE.Color(0x3B82F6), // Light Blue
  ];

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 100;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 50;

    velocities.push({
      x: (Math.random() - 0.5) * 0.02,
      y: (Math.random() - 0.5) * 0.02,
      z: (Math.random() - 0.5) * 0.01
    });

    const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  // Particle material
  const particleMaterial = new THREE.PointsMaterial({
    size: 1.5,
    vertexColors: true,
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });

  const particleSystem = new THREE.Points(particles, particleMaterial);
  scene.add(particleSystem);

  // Connection lines
  const lineGeometry = new THREE.BufferGeometry();
  const linePositions = new Float32Array(particleCount * particleCount * 6);
  lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

  const lineMaterial = new THREE.LineBasicMaterial({
    color: 0x2563EB,
    transparent: true,
    opacity: 0.06,
    blending: THREE.AdditiveBlending
  });

  const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
  scene.add(lines);

  // Mouse interaction
  const mouse = { x: 0, y: 0 };
  document.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  // Animation loop
  function animate() {
    requestAnimationFrame(animate);

    const pos = particles.attributes.position.array;

    // Update particle positions
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] += velocities[i].x;
      pos[i * 3 + 1] += velocities[i].y;
      pos[i * 3 + 2] += velocities[i].z;

      // Boundary wrapping
      if (Math.abs(pos[i * 3]) > 50) velocities[i].x *= -1;
      if (Math.abs(pos[i * 3 + 1]) > 50) velocities[i].y *= -1;
      if (Math.abs(pos[i * 3 + 2]) > 25) velocities[i].z *= -1;

      // Mouse influence
      pos[i * 3] += mouse.x * 0.01;
      pos[i * 3 + 1] += mouse.y * 0.01;
    }
    particles.attributes.position.needsUpdate = true;

    // Update connection lines
    let lineIndex = 0;
    const maxDistance = 15;
    const linePos = lines.geometry.attributes.position.array;

    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < maxDistance && lineIndex < linePositions.length - 6) {
          linePos[lineIndex++] = pos[i * 3];
          linePos[lineIndex++] = pos[i * 3 + 1];
          linePos[lineIndex++] = pos[i * 3 + 2];
          linePos[lineIndex++] = pos[j * 3];
          linePos[lineIndex++] = pos[j * 3 + 1];
          linePos[lineIndex++] = pos[j * 3 + 2];
        }
      }
    }

    // Clear remaining line positions
    for (let i = lineIndex; i < linePositions.length; i++) {
      linePos[i] = 0;
    }
    lines.geometry.attributes.position.needsUpdate = true;

    // Gentle rotation
    particleSystem.rotation.y += 0.0003;
    particleSystem.rotation.x += 0.0001;

    renderer.render(scene, camera);
  }

  animate();

  // Resize handler
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Pause when not visible
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      renderer.setAnimationLoop(null);
    } else {
      renderer.setAnimationLoop(null);
      animate();
    }
  });
})();
