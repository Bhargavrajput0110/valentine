import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Ripple {
  position: THREE.Vector3;
  radius: number;
  maxRadius: number;
  age: number;
  maxAge: number;
  strength: number;
}

export const ButterflyEffectScene: React.FC<{ onComplete?: () => void }> = ({
  onComplete,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.Camera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const butterflyRef = useRef<THREE.Group | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const ripplesRef = useRef<Ripple[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const cameraTargetRef = useRef(new THREE.Vector3());

  useEffect(() => {
    if (!containerRef.current) return;

    // ==================== SCENE SETUP ====================
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Gradient background (pink to rose)
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    const gradient = ctx.createLinearGradient(0, 0, 0, 256);
    gradient.addColorStop(0, '#fde4e8'); // blush pink
    gradient.addColorStop(0.5, '#fcc5d2'); // pastel magenta
    gradient.addColorStop(1, '#f4a6bc'); // rose
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);

    const texture = new THREE.CanvasTexture(canvas);
    scene.background = texture;

    // ==================== CAMERA & RENDERER ====================
    const camera = new THREE.PerspectiveCamera(
      60,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 15);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setSize(
      containerRef.current.clientWidth,
      containerRef.current.clientHeight
    );
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    rendererRef.current = renderer;
    containerRef.current.appendChild(renderer.domElement);

    // ==================== LIGHTING ====================
    // Soft ambient lighting
    const ambientLight = new THREE.AmbientLight('#ffc0d9', 1.5);
    scene.add(ambientLight);

    // Soft directional light
    const directionalLight = new THREE.DirectionalLight('#f8d7e8', 1);
    directionalLight.position.set(5, 8, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Soft point light for bloom
    const pointLight = new THREE.PointLight('#ffb3d9', 0.8);
    pointLight.position.set(0, 5, 10);
    scene.add(pointLight);

    // ==================== PARTICLE FOG SYSTEM ====================
    const particleCount = 300;
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;

      velocities[i * 3] = (Math.random() - 0.5) * 0.02;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: '#ffb3d9',
      size: 0.1,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.6,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
    particlesRef.current = particles;

    // ==================== BUTTERFLY GEOMETRY ====================
    const butterfly = new THREE.Group();
    butterflyRef.current = butterfly;

    // Body (simple cylinder)
    const bodyGeometry = new THREE.CylinderGeometry(0.15, 0.12, 1, 8);
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: '#ff99cc',
      metalness: 0.3,
      roughness: 0.4,
      emissive: '#ffb3d9',
      emissiveIntensity: 0.3,
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    butterfly.add(body);

    // Wings (translucent pink with light refraction)
    const wingGeometry = new THREE.BufferGeometry();
    const wingPositions = new Float32Array([
      // Left wing
      0, 0, 0, -2, 1.5, 0, -2, -1.5, 0,
      // Right wing
      0, 0, 0, 2, 1.5, 0, 2, -1.5, 0,
    ]);
    wingGeometry.setAttribute('position', new THREE.BufferAttribute(wingPositions, 3));
    wingGeometry.computeVertexNormals();

    const wingMaterial = new THREE.MeshStandardMaterial({
      color: '#ff99cc',
      metalness: 0.5,
      roughness: 0.2,
      transparent: true,
      opacity: 0.7,
      emissive: '#ffb3d9',
      emissiveIntensity: 0.5,
      side: THREE.DoubleSide,
    });

    const leftWing = new THREE.Mesh(wingGeometry, wingMaterial);
    leftWing.scale.set(-1, 1, 1);
    butterfly.add(leftWing);

    const rightWing = new THREE.Mesh(wingGeometry, wingMaterial);
    butterfly.add(rightWing);

    scene.add(butterfly);

    // ==================== ANIMATION STATE ====================
    let wingFlap = 0;
    let time = 0;
    const ripplesRef_current = ripplesRef.current;

    // ==================== MOUSE TRACKING ====================
    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // ==================== ANIMATION LOOP ====================
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      time += 0.016; // ~60fps

      // ---- Butterfly wing flapping (slow, smooth) ----
      wingFlap = Math.sin(time * 1.5) * 0.4;
      if (leftWing && rightWing) {
        leftWing.rotation.z = wingFlap;
        rightWing.rotation.z = -wingFlap;
      }

      // ---- Emit ripples on wing flap peaks ----
      if (Math.abs(Math.cos(time * 1.5)) < 0.1 && Math.random() > 0.85) {
        ripplesRef_current.push({
          position: butterfly.position.clone(),
          radius: 0.1,
          maxRadius: 8,
          age: 0,
          maxAge: 2,
          strength: 1,
        });
      }

      // ---- Update ripples ----
      for (let i = ripplesRef_current.length - 1; i >= 0; i--) {
        const ripple = ripplesRef_current[i];
        ripple.age += 0.016;
        ripple.radius += 0.05;
        ripple.strength = 1 - ripple.age / ripple.maxAge;

        if (ripple.age > ripple.maxAge) {
          ripplesRef_current.splice(i, 1);
        }
      }

      // ---- Update particles (floating + ripple influence) ----
      if (particles) {
        const posAttr = particles.geometry.getAttribute('position');
        const velAttr = particles.geometry.getAttribute('velocity');
        const positions = posAttr.array as Float32Array;
        const velocities = velAttr.array as Float32Array;

        for (let i = 0; i < particleCount; i++) {
          // Apply velocity
          positions[i * 3] += velocities[i * 3];
          positions[i * 3 + 1] += velocities[i * 3 + 1];
          positions[i * 3 + 2] += velocities[i * 3 + 2];

          // Ripple influence
          for (const ripple of ripplesRef_current) {
            const px = positions[i * 3];
            const py = positions[i * 3 + 1];
            const pz = positions[i * 3 + 2];

            const dx = px - ripple.position.x;
            const dy = py - ripple.position.y;
            const dz = pz - ripple.position.z;
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (
              dist > ripple.radius - 0.5 &&
              dist < ripple.radius + 0.5
            ) {
              const force = ripple.strength * 0.3;
              const nx = dx / dist;
              const ny = dy / dist;
              const nz = dz / dist;

              velocities[i * 3] += nx * force;
              velocities[i * 3 + 1] += ny * force;
              velocities[i * 3 + 2] += nz * force;
            }
          }

          // Damping and bounds
          velocities[i * 3] *= 0.98;
          velocities[i * 3 + 1] *= 0.98;
          velocities[i * 3 + 2] *= 0.98;

          // Wrap around
          if (positions[i * 3] > 25) positions[i * 3] = -25;
          if (positions[i * 3] < -25) positions[i * 3] = 25;
          if (positions[i * 3 + 1] > 25) positions[i * 3 + 1] = -25;
          if (positions[i * 3 + 1] < -25) positions[i * 3 + 1] = 25;
          if (positions[i * 3 + 2] > 20) positions[i * 3 + 2] = -20;
          if (positions[i * 3 + 2] < -20) positions[i * 3 + 2] = 20;
        }

        posAttr.needsUpdate = true;
      }

      // ---- Camera parallax based on mouse ----
      if (cameraRef.current) {
        cameraTargetRef.current.x = mouseRef.current.x * 2;
        cameraTargetRef.current.y = mouseRef.current.y * 2;
        cameraRef.current.position.x += (cameraTargetRef.current.x - cameraRef.current.position.x) * 0.05;
        cameraRef.current.position.y += (cameraTargetRef.current.y - cameraRef.current.position.y) * 0.05;
        cameraRef.current.lookAt(0, 0, 0);
      }

      // Render
      renderer.render(scene, camera as THREE.Camera);
    };

    animate();

    // ==================== RESIZE HANDLER ====================
    const handleResize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;

      if (camera instanceof THREE.PerspectiveCamera) {
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      }
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Auto-skip after 6 seconds
    const skipTimer = setTimeout(() => {
      onComplete?.();
    }, 6000);

    // ==================== CLEANUP ====================
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      clearTimeout(skipTimer);
      cancelAnimationFrame(animationFrameId);
      containerRef.current?.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full"
      style={{ cursor: 'pointer' }}
      onClick={onComplete}
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <p className="text-pink-400 text-sm opacity-50">Click or wait 6s to continue</p>
      </div>
    </div>
  );
};
