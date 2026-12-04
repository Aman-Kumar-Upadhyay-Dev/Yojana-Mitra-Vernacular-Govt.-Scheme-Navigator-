import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Gem } from 'lucide-react';

const _dummy = new THREE.Object3D();
const _tintColor = new THREE.Color();

function detectSoftwareWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return { supported: false, isSoftwareGl: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl =
      /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

function createRadialGlowTexture(
  innerColor: string,
  midColor: string,
  outerColor: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(128, 128, 6, 128, 128, 124);
    gradient.addColorStop(0, innerColor);
    gradient.addColorStop(0.45, midColor);
    gradient.addColorStop(1, outerColor);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export const TrustShieldScene3D: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const visibleRef = useRef(true);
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

    const width = container.clientWidth || 540;
    const height = container.clientHeight || 340;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 45);
    camera.position.set(0, 0.14, 7.25);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    // Studio environment map for optical glass reflections & refractions
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Soft balanced studio lighting
    const hemiLight = new THREE.HemisphereLight(0xf8fbff, 0xdceaff, 1.25);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.75);
    keyLight.position.set(4.2, 5.5, 5.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -3.2;
    keyLight.shadow.camera.right = 3.2;
    keyLight.shadow.camera.top = 3.2;
    keyLight.shadow.camera.bottom = -3.2;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const lavenderFill = new THREE.PointLight(0x8b5cf6, 4.4, 16, 2);
    lavenderFill.position.set(-3.6, 1.6, 3.2);
    scene.add(lavenderFill);

    const cyanRim = new THREE.PointLight(0x38bdf8, 4.8, 16, 2);
    cyanRim.position.set(3.5, -1.4, 3.2);
    scene.add(cyanRim);

    const rootGroup = new THREE.Group();
    rootGroup.position.y = 0.12;
    scene.add(rootGroup);

    // 1. Outer Translucent Faceted Crystal Prism (6-sided LatheGeometry double-terminated crystal)
    const outerCrystalProfile = [
      new THREE.Vector2(0.001, -1.42),
      new THREE.Vector2(0.84, -0.78),
      new THREE.Vector2(1.04, 0.0),
      new THREE.Vector2(0.84, 0.78),
      new THREE.Vector2(0.001, 1.42),
    ];
    const outerCrystalGeom = new THREE.LatheGeometry(outerCrystalProfile, 6);
    outerCrystalGeom.computeVertexNormals();

    const outerCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xeef7ff,
      metalness: 0.02,
      roughness: 0.06,
      transmission: isSoftwareGl ? 0 : 0.88,
      transparent: true,
      opacity: isSoftwareGl ? 0.36 : 0.96,
      ior: 1.52,
      thickness: 1.35,
      attenuationColor: new THREE.Color(0xcce4ff),
      attenuationDistance: 2.6,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      iridescence: 0.35,
      iridescenceIOR: 1.32,
      flatShading: true,
      depthWrite: false,
    });
    const outerCrystalMesh = new THREE.Mesh(outerCrystalGeom, outerCrystalMat);
    outerCrystalMesh.renderOrder = 4;
    outerCrystalMesh.castShadow = !isSoftwareGl;
    rootGroup.add(outerCrystalMesh);

    const outerEdgeGeom = new THREE.EdgesGeometry(outerCrystalGeom, 12);
    const outerEdgeMat = new THREE.LineBasicMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.56,
    });
    const outerEdges = new THREE.LineSegments(outerEdgeGeom, outerEdgeMat);
    outerCrystalMesh.add(outerEdges);

    // 2. Mid Nested Lavender Glass Prism Layer (counter-rotated for optical depth)
    const midCrystalProfile = [
      new THREE.Vector2(0.001, -0.96),
      new THREE.Vector2(0.62, -0.52),
      new THREE.Vector2(0.74, 0.0),
      new THREE.Vector2(0.62, 0.52),
      new THREE.Vector2(0.001, 0.96),
    ];
    const midCrystalGeom = new THREE.LatheGeometry(midCrystalProfile, 6);
    midCrystalGeom.computeVertexNormals();

    const midCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6deff,
      metalness: 0.05,
      roughness: 0.09,
      transmission: isSoftwareGl ? 0 : 0.72,
      transparent: true,
      opacity: isSoftwareGl ? 0.44 : 0.84,
      ior: 1.46,
      thickness: 0.9,
      attenuationColor: new THREE.Color(0xc4b5fd),
      attenuationDistance: 2.0,
      clearcoat: 1.0,
      flatShading: true,
      depthWrite: false,
    });
    const midCrystalMesh = new THREE.Mesh(midCrystalGeom, midCrystalMat);
    midCrystalMesh.rotation.y = Math.PI / 6;
    midCrystalMesh.renderOrder = 3;
    rootGroup.add(midCrystalMesh);

    const midEdgeGeom = new THREE.EdgesGeometry(midCrystalGeom, 12);
    const midEdgeMat = new THREE.LineBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.5,
    });
    const midEdges = new THREE.LineSegments(midEdgeGeom, midEdgeMat);
    midCrystalMesh.add(midEdges);

    // 3. Inner Luminous Sky-Cyan Core Crystal & Subtle Layered Glass Planes
    const innerCoreGeom = new THREE.OctahedronGeometry(0.4, 0);
    const innerCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.68,
      roughness: 0.14,
      metalness: 0.18,
      clearcoat: 1.0,
      flatShading: true,
    });
    const innerCoreMesh = new THREE.Mesh(innerCoreGeom, innerCoreMat);
    innerCoreMesh.renderOrder = 1;
    rootGroup.add(innerCoreMesh);

    // Soft internal glow halo behind the crystal core
    const coreHaloTexture = createRadialGlowTexture(
      'rgba(56, 189, 248, 0.45)',
      'rgba(139, 92, 246, 0.18)',
      'rgba(255, 255, 255, 0)'
    );
    coreHaloTexture.anisotropy = maxAniso;
    const coreHaloGeom = new THREE.CircleGeometry(0.95, 40);
    const coreHaloMat = new THREE.MeshBasicMaterial({
      map: coreHaloTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.78,
    });
    const coreHalo = new THREE.Mesh(coreHaloGeom, coreHaloMat);
    coreHalo.renderOrder = 2;
    rootGroup.add(coreHalo);

    // 4. Slowly Rotating 3D Precision Rings (Soft Blue & Lavender)
    const ring1Geom = new THREE.TorusGeometry(1.76, 0.018, 16, 96);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x60a5fa,
      emissiveIntensity: 0.34,
      metalness: 0.74,
      roughness: 0.22,
    });
    const ring1 = new THREE.Mesh(ring1Geom, ring1Mat);
    ring1.rotation.set(Math.PI / 3.1, Math.PI / 6.2, 0.12);
    rootGroup.add(ring1);

    const ring2Geom = new THREE.TorusGeometry(2.1, 0.013, 14, 96);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0xa78bfa,
      emissiveIntensity: 0.32,
      metalness: 0.7,
      roughness: 0.25,
    });
    const ring2 = new THREE.Mesh(ring2Geom, ring2Mat);
    ring2.rotation.set(-Math.PI / 3.4, -Math.PI / 5.4, 0.32);
    rootGroup.add(ring2);

    // 5. Connected Orbital Data Constellation (Nodes + Subtle Hairline Links)
    const constellationGroup = new THREE.Group();
    rootGroup.add(constellationGroup);

    const nodeCount = 14;
    const nodeGeom = new THREE.SphereGeometry(0.052, 12, 12);
    const nodeMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.55,
      roughness: 0.16,
      metalness: 0.25,
      clearcoat: 0.9,
    });
    const nodesInstanced = new THREE.InstancedMesh(nodeGeom, nodeMat, nodeCount);
    const nodePositions: THREE.Vector3[] = [];
    const linkVertices: number[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const radius = 1.72 + (i % 3) * 0.2;
      const pos = new THREE.Vector3(
        Math.cos(theta) * rAtY * radius,
        y * radius * 0.78,
        Math.sin(theta) * rAtY * radius
      );
      nodePositions.push(pos);

      _dummy.position.copy(pos);
      _dummy.scale.setScalar(i % 3 === 0 ? 1.25 : 0.9);
      _dummy.updateMatrix();
      nodesInstanced.setMatrixAt(i, _dummy.matrix);

      _tintColor.setHex(
        i % 4 === 0
          ? 0x38bdf8
          : i % 4 === 1
            ? 0x8b5cf6
            : i % 4 === 2
              ? 0x2563eb
              : 0xffffff
      );
      nodesInstanced.setColorAt(i, _tintColor);

      if (i > 0) {
        const prev = nodePositions[i - 1];
        linkVertices.push(prev.x, prev.y, prev.z, pos.x, pos.y, pos.z);
      }
      if (i >= 3 && i % 2 === 0) {
        const cross = nodePositions[i - 3];
        linkVertices.push(cross.x, cross.y, cross.z, pos.x, pos.y, pos.z);
      }
    }
    const firstNode = nodePositions[0];
    const lastNode = nodePositions[nodeCount - 1];
    linkVertices.push(
      lastNode.x,
      lastNode.y,
      lastNode.z,
      firstNode.x,
      firstNode.y,
      firstNode.z
    );

    nodesInstanced.instanceMatrix.needsUpdate = true;
    if (nodesInstanced.instanceColor) nodesInstanced.instanceColor.needsUpdate = true;
    nodesInstanced.computeBoundingSphere();
    constellationGroup.add(nodesInstanced);

    const linkGeom = new THREE.BufferGeometry();
    linkGeom.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(linkVertices, 3)
    );
    const linkMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.28,
    });
    const linkLines = new THREE.LineSegments(linkGeom, linkMat);
    constellationGroup.add(linkLines);

    // 6. Subtle Floating Ambient Light Particles (InstancedMesh)
    const particleCount = 28;
    const particleGeom = new THREE.SphereGeometry(0.03, 8, 8);
    const particleMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.58,
    });
    const particles = new THREE.InstancedMesh(
      particleGeom,
      particleMat,
      particleCount
    );
    const particleOffsets: {
      base: THREE.Vector3;
      speed: number;
      phase: number;
      scale: number;
    }[] = [];

    for (let i = 0; i < particleCount; i++) {
      const base = new THREE.Vector3(
        (Math.random() - 0.5) * 6.4,
        (Math.random() - 0.5) * 3.6,
        (Math.random() - 0.5) * 2.2 - 0.8
      );
      const scale = 0.65 + Math.random() * 0.85;
      particleOffsets.push({
        base,
        speed: 0.4 + Math.random() * 0.4,
        phase: Math.random() * Math.PI * 2,
        scale,
      });
      _dummy.position.copy(base);
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      particles.setMatrixAt(i, _dummy.matrix);

      _tintColor.setHex(
        i % 3 === 0 ? 0x2563eb : i % 3 === 1 ? 0x8b5cf6 : 0x38bdf8
      );
      particles.setColorAt(i, _tintColor);
    }
    particles.instanceMatrix.needsUpdate = true;
    if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
    particles.frustumCulled = false;
    scene.add(particles);

    // 7. Soft Grounding Contact Shadow & Shadow Catcher Plane
    const contactTexture = createRadialGlowTexture(
      'rgba(37, 99, 235, 0.2)',
      'rgba(139, 92, 246, 0.09)',
      'rgba(247, 250, 255, 0)'
    );
    contactTexture.anisotropy = maxAniso;
    const contactGeom = new THREE.PlaneGeometry(4.0, 1.9);
    const contactMat = new THREE.MeshBasicMaterial({
      map: contactTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.82,
    });
    const contactPlane = new THREE.Mesh(contactGeom, contactMat);
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.y = -1.94;
    scene.add(contactPlane);

    const shadowPlaneGeom = new THREE.PlaneGeometry(6, 4);
    const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: 0.06 });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeom, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.92;
    shadowPlane.receiveShadow = !isSoftwareGl;
    scene.add(shadowPlane);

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
      const w = container.clientWidth || 540;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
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

    const scheduleNext = () => {
      if (disposed || prefersReducedMotion || !visibleRef.current) return;
      if (isSoftwareGl) {
        afterDraw(animate);
      } else {
        frameId = requestAnimationFrame(animate);
      }
    };

    const animate = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        const floatY = Math.sin(elapsed * 1.05) * 0.1;
        rootGroup.position.y = 0.12 + floatY;

        const targetRotY = pointerRef.current.x * 0.28;
        const targetRotX = -pointerRef.current.y * 0.18;

        rootGroup.rotation.y = THREE.MathUtils.damp(
          rootGroup.rotation.y,
          targetRotY,
          4.0,
          delta
        );
        rootGroup.rotation.x = THREE.MathUtils.damp(
          rootGroup.rotation.x,
          targetRotX,
          4.0,
          delta
        );

        // Smooth layered crystal rotation
        outerCrystalMesh.rotation.y += delta * 0.22;
        midCrystalMesh.rotation.y -= delta * 0.31;
        innerCoreMesh.rotation.y += delta * 0.45;
        innerCoreMesh.rotation.x += delta * 0.18;
        innerCoreMesh.scale.setScalar(1 + Math.sin(elapsed * 1.8) * 0.045);

        coreHaloMat.opacity = 0.68 + Math.sin(elapsed * 1.8) * 0.12;

        // Slowly rotating rings & connected data constellation
        ring1.rotation.z += delta * 0.24;
        ring2.rotation.z -= delta * 0.18;
        constellationGroup.rotation.y += delta * 0.14;
        constellationGroup.rotation.x = Math.sin(elapsed * 0.35) * 0.08;

        const shadowScale = 1 - floatY * 0.55;
        contactPlane.scale.set(shadowScale, shadowScale, 1);

        // Subtle ambient particle drift
        particles.rotation.y = THREE.MathUtils.damp(
          particles.rotation.y,
          pointerRef.current.x * 0.07,
          2.6,
          delta
        );
        particles.rotation.x = THREE.MathUtils.damp(
          particles.rotation.x,
          -pointerRef.current.y * 0.05,
          2.6,
          delta
        );
        for (let i = 0; i < particleCount; i++) {
          const item = particleOffsets[i];
          _dummy.position.set(
            item.base.x,
            item.base.y + Math.sin(elapsed * item.speed + item.phase) * 0.09,
            item.base.z
          );
          _dummy.scale.setScalar(item.scale);
          _dummy.updateMatrix();
          particles.setMatrixAt(i, _dummy.matrix);
        }
        particles.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);
      scheduleNext();
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        const wasVisible = visibleRef.current;
        visibleRef.current = isVisible;
        if (isVisible && !wasVisible && !prefersReducedMotion && !disposed) {
          clock.getDelta();
          cancelAnimationFrame(frameId);
          clearTimeout(frameId);
          animate();
        }
      },
      { rootMargin: '200px 0px' }
    );
    intersectionObserver.observe(container);

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('webglcontextlost', handleContextLost);

      outerCrystalGeom.dispose();
      outerCrystalMat.dispose();
      outerEdgeGeom.dispose();
      outerEdgeMat.dispose();
      midCrystalGeom.dispose();
      midCrystalMat.dispose();
      midEdgeGeom.dispose();
      midEdgeMat.dispose();
      innerCoreGeom.dispose();
      innerCoreMat.dispose();
      coreHaloGeom.dispose();
      coreHaloMat.dispose();
      coreHaloTexture.dispose();
      ring1Geom.dispose();
      ring1Mat.dispose();
      ring2Geom.dispose();
      ring2Mat.dispose();
      nodeGeom.dispose();
      nodeMat.dispose();
      linkGeom.dispose();
      linkMat.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      contactGeom.dispose();
      contactMat.dispose();
      contactTexture.dispose();
      shadowPlaneGeom.dispose();
      shadowPlaneMat.dispose();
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
        className={`relative mx-auto flex h-[280px] max-w-[460px] items-center justify-center rounded-3xl border border-[#DCE7F7] bg-gradient-to-br from-[#E8FAFF] via-white to-[#F1EDFF] p-8 shadow-[0_20px_50px_rgba(23,105,255,0.12)] sm:h-[320px] ${className}`}
      >
        <div className="relative flex flex-col items-center text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#38BDF8] via-[#1769FF] to-[#8257F5] p-5 text-white shadow-[0_20px_40px_rgba(23,105,255,0.28)]">
            <Gem className="h-12 w-12" />
          </div>
          <span className="mt-4 text-[13px] font-bold text-[#1769FF]">
            Transparent Public Sources · Zero Storage
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D transparent glass crystal prism representing verified public trust"
      className={`relative mx-auto h-[290px] w-full max-w-[560px] sm:h-[340px] ${className}`}
    />
  );
};
