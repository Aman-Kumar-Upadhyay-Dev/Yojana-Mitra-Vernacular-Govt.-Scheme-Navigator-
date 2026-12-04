import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ShieldLogo } from './ShieldLogo';

function detectSoftwareWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return { supported: false, isSoftwareGl: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

export const HeroAiScene3D: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const { supported, isSoftwareGl } = detectSoftwareWebGL();

    if (!supported) {
      setFallbackMode(true);
      return;
    }

    let frameId = 0;
    let disposed = false;

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 0.12, 7.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    // Procedural Studio Environment Map for authentic metallic & glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Studio Lighting with Electric Blue, Violet & Cyan accents
    const hemiLight = new THREE.HemisphereLight(0xf1edff, 0x07152e, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(4.5, 5.5, 5);
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight(0x00d4ff, 7.0, 18, 2);
    cyanRim.position.set(-3.8, 1.9, 3.2);
    scene.add(cyanRim);

    const violetRim = new THREE.PointLight(0x8257f5, 7.2, 18, 2);
    violetRim.position.set(3.8, -1.9, 2.8);
    scene.add(violetRim);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Extruded Beveled Futuristic Shield Frame
    const shieldShape = new THREE.Shape();
    shieldShape.moveTo(0, 1.48);
    shieldShape.lineTo(1.12, 1.02);
    shieldShape.lineTo(1.12, -0.08);
    shieldShape.quadraticCurveTo(1.06, -1.02, 0, -1.52);
    shieldShape.quadraticCurveTo(-1.06, -1.02, -1.12, -0.08);
    shieldShape.lineTo(-1.12, 1.02);
    shieldShape.closePath();

    const shieldHole = new THREE.Path();
    shieldHole.moveTo(0, 1.2);
    shieldHole.lineTo(0.86, 0.84);
    shieldHole.lineTo(0.86, -0.05);
    shieldHole.quadraticCurveTo(0.8, -0.8, 0, -1.22);
    shieldHole.quadraticCurveTo(-0.8, -0.8, -0.86, -0.05);
    shieldHole.lineTo(-0.86, 0.84);
    shieldHole.closePath();
    shieldShape.holes.push(shieldHole);

    const shieldGeom = new THREE.ExtrudeGeometry(shieldShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.055,
      bevelThickness: 0.055,
    });
    shieldGeom.center();

    const shieldMat = new THREE.MeshPhysicalMaterial({
      color: 0x132b66,
      metalness: 0.84,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const shieldMesh = new THREE.Mesh(shieldGeom, shieldMat);
    rootGroup.add(shieldMesh);

    // 2. Cyan Rim Edges on Shield
    const shieldEdgeGeom = new THREE.EdgesGeometry(shieldGeom, 24);
    const shieldEdgeMat = new THREE.LineBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.6,
    });
    const shieldEdges = new THREE.LineSegments(shieldEdgeGeom, shieldEdgeMat);
    shieldMesh.add(shieldEdges);

    // 3. Translucent Glass Faceted Core
    const glassGeom = new THREE.IcosahedronGeometry(0.68, 1);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe8faff,
      metalness: 0.05,
      roughness: 0.07,
      transmission: isSoftwareGl ? 0 : 0.75,
      transparent: true,
      opacity: isSoftwareGl ? 0.5 : 1,
      ior: 1.52,
      thickness: 1.3,
      clearcoat: 1.0,
    });
    const glassCore = new THREE.Mesh(glassGeom, glassMat);
    glassCore.position.z = 0.05;
    rootGroup.add(glassCore);

    // 4. Inner Glowing Violet-Cyan Energy Core
    const innerGeom = new THREE.OctahedronGeometry(0.34, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x8257f5,
      emissive: 0x1769ff,
      emissiveIntensity: 1.7,
      roughness: 0.18,
      metalness: 0.45,
    });
    const innerCore = new THREE.Mesh(innerGeom, innerMat);
    rootGroup.add(innerCore);

    // 5. Electric Blue -> Cyan Orbital Ring
    const ring1Geom = new THREE.TorusGeometry(1.74, 0.03, 16, 88);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x1769ff,
      emissive: 0x00d4ff,
      emissiveIntensity: 0.95,
      metalness: 0.72,
      roughness: 0.2,
    });
    const ring1 = new THREE.Mesh(ring1Geom, ring1Mat);
    ring1.rotation.set(Math.PI / 3.2, Math.PI / 6, 0);
    rootGroup.add(ring1);

    // 6. Vibrant Violet Orbital Ring
    const ring2Geom = new THREE.TorusGeometry(2.08, 0.024, 16, 96);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x8257f5,
      emissive: 0x8257f5,
      emissiveIntensity: 0.85,
      metalness: 0.68,
      roughness: 0.22,
    });
    const ring2 = new THREE.Mesh(ring2Geom, ring2Mat);
    ring2.rotation.set(-Math.PI / 3.5, -Math.PI / 5, 0.4);
    rootGroup.add(ring2);

    // 7. Turquoise Accent Outer Ring
    const ring3Geom = new THREE.TorusGeometry(2.36, 0.014, 12, 96);
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: 0x00c9b7,
      emissive: 0x00d4ff,
      emissiveIntensity: 0.65,
      metalness: 0.6,
      roughness: 0.25,
    });
    const ring3 = new THREE.Mesh(ring3Geom, ring3Mat);
    ring3.rotation.set(Math.PI / 2.2, -Math.PI / 3, 0.15);
    rootGroup.add(ring3);

    // 8. Interconnected Orbital Network Nodes (InstancedMesh) + Bridges
    const nodeCount = 24;
    const nodeGeom = new THREE.SphereGeometry(0.06, 14, 14);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x00d4ff,
      emissiveIntensity: 1.35,
      roughness: 0.2,
      metalness: 0.3,
    });
    const nodesInstanced = new THREE.InstancedMesh(nodeGeom, nodeMat, nodeCount);
    const nodePositions: THREE.Vector3[] = [];
    const lineVertices: number[] = [];

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const dummy = new THREE.Object3D();
    const tintColor = new THREE.Color();

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const r = 1.92 + (i % 3) * 0.22;
      const pos = new THREE.Vector3(
        Math.cos(theta) * radiusAtY * r,
        y * r * 0.86,
        Math.sin(theta) * radiusAtY * r
      );
      nodePositions.push(pos);

      dummy.position.copy(pos);
      dummy.scale.setScalar(i % 4 === 0 ? 1.35 : 0.9);
      dummy.updateMatrix();
      nodesInstanced.setMatrixAt(i, dummy.matrix);

      tintColor.setHex(
        i % 3 === 0 ? 0x00d4ff : i % 3 === 1 ? 0x8257f5 : 0x1769ff
      );
      nodesInstanced.setColorAt(i, tintColor);

      if (i % 3 === 0) {
        lineVertices.push(0, 0, 0, pos.x, pos.y, pos.z);
      }
      if (i > 0) {
        const prev = nodePositions[i - 1];
        lineVertices.push(prev.x, prev.y, prev.z, pos.x, pos.y, pos.z);
      }
      if (i === nodeCount - 1) {
        const first = nodePositions[0];
        lineVertices.push(pos.x, pos.y, pos.z, first.x, first.y, first.z);
      }
    }
    nodesInstanced.instanceMatrix.needsUpdate = true;
    if (nodesInstanced.instanceColor) {
      nodesInstanced.instanceColor.needsUpdate = true;
    }
    nodesInstanced.computeBoundingSphere();
    rootGroup.add(nodesInstanced);

    const networkLineGeom = new THREE.BufferGeometry();
    networkLineGeom.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(lineVertices, 3)
    );
    const networkLineMat = new THREE.LineBasicMaterial({
      color: 0x8257f5,
      transparent: true,
      opacity: 0.42,
    });
    const networkLines = new THREE.LineSegments(networkLineGeom, networkLineMat);
    rootGroup.add(networkLines);

    // 9. Multi-tinted Depth Particles (InstancedMesh)
    const particleCount = 72;
    const particleGeom = new THREE.SphereGeometry(0.03, 8, 8);
    const particleMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.InstancedMesh(
      particleGeom,
      particleMat,
      particleCount
    );
    const particleOffsets: { base: THREE.Vector3; speed: number; phase: number }[] = [];
    for (let i = 0; i < particleCount; i++) {
      const base = new THREE.Vector3(
        (Math.random() - 0.5) * 7.6,
        (Math.random() - 0.5) * 5.2,
        (Math.random() - 0.5) * 3.5 - 0.8
      );
      particleOffsets.push({
        base,
        speed: 0.35 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
      });
      dummy.position.copy(base);
      dummy.scale.setScalar(0.65 + Math.random() * 0.9);
      dummy.updateMatrix();
      particles.setMatrixAt(i, dummy.matrix);

      tintColor.setHex(
        i % 3 === 0 ? 0x1769ff : i % 3 === 1 ? 0x8257f5 : 0x00c9b7
      );
      particles.setColorAt(i, tintColor);
    }
    particles.instanceMatrix.needsUpdate = true;
    if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
    particles.frustumCulled = false;
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackMode(true);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);

    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const animate = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        rootGroup.position.y = Math.sin(elapsed * 1.15) * 0.14;
        const targetRotY =
          pointerRef.current.x * 0.36 + Math.sin(elapsed * 0.45) * 0.12;
        const targetRotX =
          -pointerRef.current.y * 0.22 + Math.cos(elapsed * 0.35) * 0.06;

        rootGroup.rotation.y = THREE.MathUtils.damp(
          rootGroup.rotation.y,
          targetRotY,
          4.5,
          delta
        );
        rootGroup.rotation.x = THREE.MathUtils.damp(
          rootGroup.rotation.x,
          targetRotX,
          4.5,
          delta
        );

        glassCore.rotation.y += delta * 0.4;
        glassCore.rotation.x += delta * 0.18;
        innerCore.rotation.y -= delta * 0.72;
        innerCore.scale.setScalar(1 + Math.sin(elapsed * 2.4) * 0.08);

        ring1.rotation.z += delta * 0.42;
        ring2.rotation.z -= delta * 0.31;
        ring3.rotation.x += delta * 0.2;
        nodesInstanced.rotation.y += delta * 0.15;
        networkLines.rotation.y += delta * 0.15;

        particles.rotation.y = THREE.MathUtils.damp(
          particles.rotation.y,
          pointerRef.current.x * 0.09,
          3.0,
          delta
        );
        particles.rotation.x = THREE.MathUtils.damp(
          particles.rotation.x,
          -pointerRef.current.y * 0.06,
          3.0,
          delta
        );
        for (let i = 0; i < particleCount; i++) {
          const item = particleOffsets[i];
          dummy.position.set(
            item.base.x,
            item.base.y + Math.sin(elapsed * item.speed + item.phase) * 0.12,
            item.base.z
          );
          dummy.scale.setScalar(0.85);
          dummy.updateMatrix();
          particles.setMatrixAt(i, dummy.matrix);
        }
        particles.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(animate);
      } else {
        frameId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('webglcontextlost', handleContextLost);

      shieldGeom.dispose();
      shieldMat.dispose();
      shieldEdgeGeom.dispose();
      shieldEdgeMat.dispose();
      glassGeom.dispose();
      glassMat.dispose();
      innerGeom.dispose();
      innerMat.dispose();
      ring1Geom.dispose();
      ring1Mat.dispose();
      ring2Geom.dispose();
      ring2Mat.dispose();
      ring3Geom.dispose();
      ring3Mat.dispose();
      nodeGeom.dispose();
      nodeMat.dispose();
      networkLineGeom.dispose();
      networkLineMat.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  if (fallbackMode) {
    return (
      <div
        className={`relative flex items-center justify-center rounded-3xl border border-[#DCE7F7] bg-gradient-to-br from-[#E8FAFF] via-white to-[#F1EDFF] p-10 ${className}`}
      >
        <div className="relative flex flex-col items-center text-center">
          <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-[#1769FF] via-[#00D4FF] to-[#8257F5] p-5 shadow-[0_24px_48px_rgba(130,87,245,0.28)]">
            <ShieldLogo className="h-16 w-16" accentColor="#FFFFFF" navyColor="#07152E" />
          </div>
          <span className="mt-4 text-[13px] font-semibold text-[#1769FF]">
            AI Welfare Intelligence Core
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D AI welfare shield and network visualization"
      className={`relative h-[340px] w-full sm:h-[420px] lg:h-[460px] ${className}`}
    />
  );
};
