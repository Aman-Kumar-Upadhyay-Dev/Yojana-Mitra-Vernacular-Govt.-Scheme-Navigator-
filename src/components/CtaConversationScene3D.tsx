import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MessageSquareHeart, ShieldCheck } from 'lucide-react';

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

function createSoftGlowTexture(
  innerColor: string,
  midColor: string,
  outerColor: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 6, 128, 128, 124);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.45, midColor);
    grad.addColorStop(1, outerColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createRoundedBubbleShape(
  w: number,
  h: number,
  r: number,
  withTail: boolean
): THREE.Shape {
  const hw = w / 2;
  const hh = h / 2;
  const shape = new THREE.Shape();

  shape.moveTo(-hw + r, hh);
  shape.lineTo(hw - r, hh);
  shape.quadraticCurveTo(hw, hh, hw, hh - r);
  shape.lineTo(hw, -hh + r);
  shape.quadraticCurveTo(hw, -hh, hw - r, -hh);

  if (withTail) {
    shape.lineTo(-hw + r + 0.42, -hh);
    shape.quadraticCurveTo(-hw + r + 0.14, -hh - 0.36, -hw + r - 0.18, -hh - 0.44);
    shape.quadraticCurveTo(-hw + r - 0.02, -hh - 0.18, -hw + r + 0.04, -hh);
  }

  shape.lineTo(-hw + r, -hh);
  shape.quadraticCurveTo(-hw, -hh, -hw, -hh + r);
  shape.lineTo(-hw, hh - r);
  shape.quadraticCurveTo(-hw, hh, -hw + r, hh);
  shape.closePath();

  return shape;
}

export const CtaConversationScene3D: React.FC<{ className?: string }> = ({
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

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 290;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
    camera.position.set(0, 0.08, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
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

    // Studio environment map for glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Soft studio lighting
    const hemiLight = new THREE.HemisphereLight(0xf8fbff, 0xdbeafe, 1.2);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.7);
    keyLight.position.set(3.8, 4.8, 4.5);
    scene.add(keyLight);

    const lavenderFill = new THREE.PointLight(0x8257f5, 4.6, 15, 2);
    lavenderFill.position.set(-3.2, 1.2, 3.0);
    scene.add(lavenderFill);

    const cyanRim = new THREE.PointLight(0x00d4ff, 4.8, 15, 2);
    cyanRim.position.set(3.2, -1.0, 2.8);
    scene.add(cyanRim);

    const rootGroup = new THREE.Group();
    rootGroup.position.y = 0.08;
    scene.add(rootGroup);

    // 1. Frosted Glass Speech Bubble Body
    const bubbleShape = createRoundedBubbleShape(2.45, 1.62, 0.42, true);
    const bubbleGeom = new THREE.ExtrudeGeometry(bubbleShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.06,
      bevelThickness: 0.06,
    });
    bubbleGeom.center();

    const bubbleMat = new THREE.MeshPhysicalMaterial({
      color: 0xeff7ff,
      metalness: 0.05,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.84,
      transparent: true,
      opacity: isSoftwareGl ? 0.56 : 0.96,
      ior: 1.48,
      thickness: 1.1,
      attenuationColor: new THREE.Color(0xd2e7ff),
      attenuationDistance: 2.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });
    const bubbleMesh = new THREE.Mesh(bubbleGeom, bubbleMat);
    rootGroup.add(bubbleMesh);

    // Subtle soft cyan-blue rim outline around the bubble
    const bubbleEdgeGeom = new THREE.EdgesGeometry(bubbleGeom, 28);
    const bubbleEdgeMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.45,
    });
    const bubbleEdges = new THREE.LineSegments(bubbleEdgeGeom, bubbleEdgeMat);
    bubbleMesh.add(bubbleEdges);

    // 2. Three Glowing AI Voice / Conversation Wave Bars inside the bubble
    const barConfigs = [
      { x: -0.44, length: 0.34, color: 0x1769ff, emissive: 0x00d4ff },
      { x: 0.0, length: 0.58, color: 0x8257f5, emissive: 0x8257f5 },
      { x: 0.44, length: 0.4, color: 0x00c9b7, emissive: 0x00d4ff },
    ];
    const barGeometries: THREE.CapsuleGeometry[] = [];
    const barMaterials: THREE.MeshPhysicalMaterial[] = [];
    const barMeshes: THREE.Mesh[] = [];

    barConfigs.forEach((cfg) => {
      const geom = new THREE.CapsuleGeometry(0.11, cfg.length, 8, 16);
      const mat = new THREE.MeshPhysicalMaterial({
        color: cfg.color,
        emissive: cfg.emissive,
        emissiveIntensity: 0.72,
        roughness: 0.18,
        metalness: 0.2,
        clearcoat: 1.0,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(cfg.x, 0.1, 0.24);
      barGeometries.push(geom);
      barMaterials.push(mat);
      barMeshes.push(mesh);
      rootGroup.add(mesh);
    });

    // 3. Small Floating Glowing Shield Emblem (top-right corner of the bubble)
    const shieldGroup = new THREE.Group();
    shieldGroup.position.set(1.12, 0.76, 0.34);
    rootGroup.add(shieldGroup);

    const miniShieldShape = new THREE.Shape();
    miniShieldShape.moveTo(0, 0.44);
    miniShieldShape.lineTo(0.34, 0.3);
    miniShieldShape.lineTo(0.34, -0.02);
    miniShieldShape.quadraticCurveTo(0.32, -0.32, 0, -0.46);
    miniShieldShape.quadraticCurveTo(-0.32, -0.32, -0.34, -0.02);
    miniShieldShape.lineTo(-0.34, 0.3);
    miniShieldShape.closePath();

    const miniShieldGeom = new THREE.ExtrudeGeometry(miniShieldShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.025,
      bevelThickness: 0.025,
    });
    miniShieldGeom.center();

    const miniShieldMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      emissive: 0x00c9b7,
      emissiveIntensity: 0.78,
      metalness: 0.18,
      roughness: 0.16,
      clearcoat: 1.0,
    });
    const miniShieldMesh = new THREE.Mesh(miniShieldGeom, miniShieldMat);
    shieldGroup.add(miniShieldMesh);

    const haloTex = createSoftGlowTexture(
      'rgba(0, 212, 255, 0.5)',
      'rgba(130, 87, 245, 0.2)',
      'rgba(255, 255, 255, 0)'
    );
    haloTex.anisotropy = maxAniso;
    const shieldHaloGeom = new THREE.CircleGeometry(0.62, 32);
    const shieldHaloMat = new THREE.MeshBasicMaterial({
      map: haloTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.8,
    });
    const shieldHalo = new THREE.Mesh(shieldHaloGeom, shieldHaloMat);
    shieldHalo.position.z = -0.08;
    shieldGroup.add(shieldHalo);

    // 4. Subtle Orbiting Accessibility Ring
    const orbitRingGeom = new THREE.TorusGeometry(1.75, 0.015, 12, 84);
    const orbitRingMat = new THREE.MeshStandardMaterial({
      color: 0x8257f5,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.38,
      metalness: 0.65,
      roughness: 0.26,
      transparent: true,
      opacity: 0.75,
    });
    const orbitRing = new THREE.Mesh(orbitRingGeom, orbitRingMat);
    orbitRing.rotation.set(Math.PI / 2.7, Math.PI / 7, 0.2);
    rootGroup.add(orbitRing);

    // 5. Soft Ambient Particles (InstancedMesh)
    const particleCount = 24;
    const particleGeom = new THREE.SphereGeometry(0.032, 8, 8);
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
    const particleOffsets: {
      base: THREE.Vector3;
      speed: number;
      phase: number;
      scale: number;
    }[] = [];

    for (let i = 0; i < particleCount; i++) {
      const base = new THREE.Vector3(
        (Math.random() - 0.5) * 4.8,
        (Math.random() - 0.5) * 3.0,
        (Math.random() - 0.5) * 1.8 - 0.6
      );
      const scale = 0.65 + Math.random() * 0.85;
      particleOffsets.push({
        base,
        speed: 0.45 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        scale,
      });
      _dummy.position.copy(base);
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      particles.setMatrixAt(i, _dummy.matrix);

      _tintColor.setHex(
        i % 3 === 0 ? 0x1769ff : i % 3 === 1 ? 0x8257f5 : 0x00c9b7
      );
      particles.setColorAt(i, _tintColor);
    }
    particles.instanceMatrix.needsUpdate = true;
    if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
    particles.frustumCulled = false;
    scene.add(particles);

    // 6. Soft Grounding Contact Shadow
    const shadowTex = createSoftGlowTexture(
      'rgba(23, 105, 255, 0.18)',
      'rgba(130, 87, 245, 0.08)',
      'rgba(255, 255, 255, 0)'
    );
    shadowTex.anisotropy = maxAniso;
    const contactGeom = new THREE.PlaneGeometry(3.4, 1.5);
    const contactMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.8,
    });
    const contactPlane = new THREE.Mesh(contactGeom, contactMat);
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.y = -1.48;
    scene.add(contactPlane);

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
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 290;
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
        const floatY = Math.sin(elapsed * 1.15) * 0.1;
        rootGroup.position.y = 0.08 + floatY;

        const targetRotY =
          pointerRef.current.x * 0.28 + Math.sin(elapsed * 0.45) * 0.11;
        const targetRotX =
          -pointerRef.current.y * 0.16 + Math.cos(elapsed * 0.35) * 0.04;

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

        // Gentle speech wave pulse
        barMeshes.forEach((bar, i) => {
          const wave = 1 + Math.sin(elapsed * 2.8 + i * 1.15) * 0.24;
          bar.scale.set(1, wave, 1);
        });

        // Subtle independent hover for verification shield badge
        shieldGroup.position.y = 0.76 + Math.sin(elapsed * 1.65 + 0.8) * 0.06;
        shieldGroup.rotation.y = Math.sin(elapsed * 0.8) * 0.18;
        shieldHaloMat.opacity = 0.68 + Math.sin(elapsed * 2.2) * 0.14;

        orbitRing.rotation.z += delta * 0.24;

        const shadowScale = 1 - floatY * 0.55;
        contactPlane.scale.set(shadowScale, shadowScale, 1);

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

      bubbleGeom.dispose();
      bubbleMat.dispose();
      bubbleEdgeGeom.dispose();
      bubbleEdgeMat.dispose();
      barGeometries.forEach((g) => g.dispose());
      barMaterials.forEach((m) => m.dispose());
      miniShieldGeom.dispose();
      miniShieldMat.dispose();
      shieldHaloGeom.dispose();
      shieldHaloMat.dispose();
      haloTex.dispose();
      orbitRingGeom.dispose();
      orbitRingMat.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      contactGeom.dispose();
      contactMat.dispose();
      shadowTex.dispose();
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
        className={`relative mx-auto flex h-[240px] w-full max-w-[340px] items-center justify-center rounded-3xl border border-[#DCE7F7] bg-gradient-to-br from-[#E8FAFF] via-white to-[#F1EDFF] p-8 shadow-[0_18px_40px_rgba(23,105,255,0.12)] sm:h-[280px] ${className}`}
      >
        <div className="relative flex items-center justify-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#1769FF] via-[#00D4FF] to-[#8257F5] text-white shadow-[0_18px_36px_rgba(23,105,255,0.28)]">
            <MessageSquareHeart className="h-11 w-11" />
          </div>
          <div className="absolute -top-3 -right-3 flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-white bg-gradient-to-br from-[#39C98A] to-[#00C9B7] text-white shadow-md">
            <ShieldCheck className="h-5 w-5" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D AI voice conversation and verified scheme assistant graphic"
      className={`relative mx-auto h-[250px] w-full max-w-[390px] sm:h-[290px] ${className}`}
    />
  );
};
