import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CheckCircle2, FileCheck2 } from 'lucide-react';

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

function createDocumentFaceTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Crisp porcelain-white paper base
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 512, 640);

    // Subtle top government header stripe
    const hdrGrad = ctx.createLinearGradient(44, 48, 468, 48);
    hdrGrad.addColorStop(0, '#1769FF');
    hdrGrad.addColorStop(1, '#8257F5');
    ctx.fillStyle = hdrGrad;
    ctx.beginPath();
    ctx.roundRect(44, 52, 424, 24, 12);
    ctx.fill();

    // Secondary pill subtitle lines
    ctx.fillStyle = '#DBEAFE';
    ctx.beginPath();
    ctx.roundRect(44, 98, 220, 14, 7);
    ctx.fill();

    // Document structured rows (representing verified fields & IDs)
    const rows = [
      { y: 158, w: 340, checked: true },
      { y: 238, w: 300, checked: true },
      { y: 318, w: 325, checked: true },
      { y: 398, w: 260, checked: false },
    ];

    rows.forEach((row) => {
      // Check circle
      ctx.fillStyle = row.checked ? '#EAFBF3' : '#F1EDFF';
      ctx.beginPath();
      ctx.arc(68, row.y + 10, 20, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = row.checked ? '#10B981' : '#8257F5';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      if (row.checked) {
        ctx.moveTo(59, row.y + 10);
        ctx.lineTo(66, row.y + 17);
        ctx.lineTo(78, row.y + 3);
      } else {
        ctx.arc(68, row.y + 10, 7, 0, Math.PI * 2);
      }
      ctx.stroke();

      // Text lines
      ctx.fillStyle = '#07152E';
      ctx.globalAlpha = 0.14;
      ctx.beginPath();
      ctx.roundRect(106, row.y - 2, row.w, 12, 6);
      ctx.fill();

      ctx.fillStyle = '#1769FF';
      ctx.globalAlpha = 0.16;
      ctx.beginPath();
      ctx.roundRect(106, row.y + 18, row.w * 0.65, 9, 4.5);
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    // Subtle footer watermark bar
    ctx.fillStyle = '#F1F5F9';
    ctx.beginPath();
    ctx.roundRect(44, 510, 424, 68, 16);
    ctx.fill();

    ctx.fillStyle = '#1769FF';
    ctx.globalAlpha = 0.22;
    ctx.beginPath();
    ctx.roundRect(68, 536, 170, 14, 7);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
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

function createRoundedSheetShape(w: number, h: number, r: number): THREE.Shape {
  const hw = w / 2;
  const hh = h / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, hh);
  shape.lineTo(hw - r, hh);
  shape.quadraticCurveTo(hw, hh, hw, hh - r);
  shape.lineTo(hw, -hh + r);
  shape.quadraticCurveTo(hw, -hh, hw - r, -hh);
  shape.lineTo(-hw + r, -hh);
  shape.quadraticCurveTo(-hw, -hh, -hw, -hh + r);
  shape.lineTo(-hw, hh - r);
  shape.quadraticCurveTo(-hw, hh, -hw + r, hh);
  shape.closePath();
  return shape;
}

export const DocumentVerifyScene3D: React.FC<{ className?: string }> = ({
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
    const height = container.clientHeight || 240;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 35);
    camera.position.set(0, 0.12, 6.2);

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

    // Studio reflection environment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // 3-point warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight(0xf8fbff, 0xdceaff, 1.25);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.8);
    keyLight.position.set(3.8, 5.2, 4.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.camera.left = -2.8;
    keyLight.shadow.camera.right = 2.8;
    keyLight.shadow.camera.top = 2.8;
    keyLight.shadow.camera.bottom = -2.8;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const lavenderFill = new THREE.PointLight(0x8257f5, 4.2, 14, 2);
    lavenderFill.position.set(-3.2, 1.4, 3.0);
    scene.add(lavenderFill);

    const cyanRim = new THREE.PointLight(0x38bdf8, 4.4, 14, 2);
    cyanRim.position.set(3.2, -1.2, 2.8);
    scene.add(cyanRim);

    const rootGroup = new THREE.Group();
    rootGroup.position.set(-0.08, 0.08, 0);
    scene.add(rootGroup);

    // 1. Stacked Official Documents (3 layered sheets)
    const sheetShape = createRoundedSheetShape(1.62, 2.02, 0.16);
    const sheetGeom = new THREE.ExtrudeGeometry(sheetShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.025,
      bevelThickness: 0.025,
    });
    sheetGeom.center();

    // Back lavender translucent sheet
    const backSheetMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6deff,
      metalness: 0.05,
      roughness: 0.22,
      transmission: isSoftwareGl ? 0 : 0.4,
      transparent: true,
      opacity: isSoftwareGl ? 0.72 : 0.92,
      clearcoat: 0.8,
    });
    const backSheet = new THREE.Mesh(sheetGeom, backSheetMat);
    backSheet.position.set(-0.24, -0.08, -0.28);
    backSheet.rotation.set(0.03, -0.05, 0.14);
    backSheet.castShadow = !isSoftwareGl;
    rootGroup.add(backSheet);

    // Middle sky-blue frosted sheet
    const midSheetMat = new THREE.MeshPhysicalMaterial({
      color: 0xddf0ff,
      metalness: 0.04,
      roughness: 0.18,
      transmission: isSoftwareGl ? 0 : 0.45,
      transparent: true,
      opacity: isSoftwareGl ? 0.78 : 0.94,
      clearcoat: 0.9,
    });
    const midSheet = new THREE.Mesh(sheetGeom, midSheetMat);
    midSheet.position.set(0.14, 0.04, -0.14);
    midSheet.rotation.set(-0.02, 0.04, -0.09);
    midSheet.castShadow = !isSoftwareGl;
    rootGroup.add(midSheet);

    // Top primary porcelain-white document sheet
    const topSheetMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.02,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const topSheet = new THREE.Mesh(sheetGeom, topSheetMat);
    topSheet.position.set(0, 0.04, 0.02);
    topSheet.castShadow = !isSoftwareGl;
    topSheet.receiveShadow = !isSoftwareGl;
    rootGroup.add(topSheet);

    // Crisp procedural document text/checklist face plane on top sheet
    const docTexture = createDocumentFaceTexture();
    docTexture.anisotropy = maxAniso;
    const faceGeom = new THREE.PlaneGeometry(1.5, 1.88);
    const faceMat = new THREE.MeshStandardMaterial({
      map: docTexture,
      roughness: 0.35,
      metalness: 0.02,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const facePlane = new THREE.Mesh(faceGeom, faceMat);
    facePlane.position.set(0, 0.04, 0.082);
    rootGroup.add(facePlane);

    // 2. Rotating Official Verification Seal & Ribbon Assembly
    const sealGroup = new THREE.Group();
    sealGroup.position.set(0.76, -0.46, 0.28);
    rootGroup.add(sealGroup);

    // Seal disc
    const sealDiscGeom = new THREE.CylinderGeometry(0.4, 0.4, 0.08, 24);
    sealDiscGeom.rotateX(Math.PI / 2);
    const sealDiscMat = new THREE.MeshPhysicalMaterial({
      color: 0x2563eb,
      emissive: 0x1769ff,
      emissiveIntensity: 0.25,
      metalness: 0.72,
      roughness: 0.2,
      clearcoat: 1.0,
    });
    const sealDisc = new THREE.Mesh(sealDiscGeom, sealDiscMat);
    sealDisc.castShadow = !isSoftwareGl;
    sealGroup.add(sealDisc);

    // Outer scalloped/precision cyan-lavender ring around seal
    const sealRingGeom = new THREE.TorusGeometry(0.5, 0.022, 12, 64);
    const sealRingMat = new THREE.MeshStandardMaterial({
      color: 0x8257f5,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.45,
      metalness: 0.75,
      roughness: 0.22,
    });
    const sealRing = new THREE.Mesh(sealRingGeom, sealRingMat);
    sealGroup.add(sealRing);

    // 3. Subtle Animated Emerald Checkmark Floating on Seal
    const checkShape = new THREE.Shape();
    checkShape.moveTo(-0.22, 0.01);
    checkShape.lineTo(-0.15, 0.08);
    checkShape.lineTo(-0.04, -0.03);
    checkShape.lineTo(0.18, 0.2);
    checkShape.lineTo(0.25, 0.13);
    checkShape.lineTo(-0.04, -0.17);
    checkShape.closePath();

    const checkGeom = new THREE.ExtrudeGeometry(checkShape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.014,
      bevelThickness: 0.014,
    });
    checkGeom.center();

    const checkMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      emissive: 0x10b981,
      emissiveIntensity: 0.78,
      metalness: 0.14,
      roughness: 0.16,
      clearcoat: 1.0,
    });
    const checkMesh = new THREE.Mesh(checkGeom, checkMat);
    checkMesh.position.set(0.01, 0.02, 0.08);
    sealGroup.add(checkMesh);

    const sealGlowTex = createSoftGlowTexture(
      'rgba(16, 185, 129, 0.42)',
      'rgba(56, 189, 248, 0.18)',
      'rgba(255, 255, 255, 0)'
    );
    sealGlowTex.anisotropy = maxAniso;
    const sealGlowGeom = new THREE.CircleGeometry(0.68, 32);
    const sealGlowMat = new THREE.MeshBasicMaterial({
      map: sealGlowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.78,
    });
    const sealGlow = new THREE.Mesh(sealGlowGeom, sealGlowMat);
    sealGlow.position.z = -0.05;
    sealGroup.add(sealGlow);

    // 4. Subtle Ambient Particles (InstancedMesh)
    const particleCount = 22;
    const particleGeom = new THREE.SphereGeometry(0.032, 8, 8);
    const particleMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.62,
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
        (Math.random() - 0.5) * 4.6,
        (Math.random() - 0.5) * 2.8,
        (Math.random() - 0.5) * 1.6 - 0.5
      );
      const scale = 0.65 + Math.random() * 0.8;
      particleOffsets.push({
        base,
        speed: 0.42 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        scale,
      });
      _dummy.position.copy(base);
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      particles.setMatrixAt(i, _dummy.matrix);

      _tintColor.setHex(
        i % 3 === 0 ? 0x1769ff : i % 3 === 1 ? 0x8257f5 : 0x10b981
      );
      particles.setColorAt(i, _tintColor);
    }
    particles.instanceMatrix.needsUpdate = true;
    if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
    particles.frustumCulled = false;
    scene.add(particles);

    // 5. Soft Grounding Contact Shadow & Shadow Catcher
    const contactTexture = createSoftGlowTexture(
      'rgba(23, 105, 255, 0.2)',
      'rgba(130, 87, 245, 0.09)',
      'rgba(255, 255, 255, 0)'
    );
    contactTexture.anisotropy = maxAniso;
    const contactGeom = new THREE.PlaneGeometry(3.4, 1.5);
    const contactMat = new THREE.MeshBasicMaterial({
      map: contactTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
    });
    const contactPlane = new THREE.Mesh(contactGeom, contactMat);
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.y = -1.42;
    scene.add(contactPlane);

    const shadowPlaneGeom = new THREE.PlaneGeometry(5, 3);
    const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: 0.08 });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeom, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.4;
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
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 240;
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
        const floatY = Math.sin(elapsed * 1.15) * 0.08;
        rootGroup.position.y = 0.08 + floatY;

        const targetRotY =
          pointerRef.current.x * 0.28 + Math.sin(elapsed * 0.45) * 0.1;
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

        // Subtle document stack breathing
        backSheet.rotation.z = 0.14 + Math.sin(elapsed * 0.9) * 0.025;
        midSheet.rotation.z = -0.09 + Math.cos(elapsed * 0.85) * 0.02;

        // Rotating verification seal & pulsing emerald checkmark
        sealGroup.rotation.y = Math.sin(elapsed * 0.8) * 0.22;
        sealRing.rotation.x = Math.sin(elapsed * 0.7) * 0.35;
        sealRing.rotation.y += delta * 0.65;
        sealRing.rotation.z += delta * 0.3;

        checkMesh.scale.setScalar(1 + Math.sin(elapsed * 2.2) * 0.055);
        sealGlowMat.opacity = 0.68 + Math.sin(elapsed * 2.2) * 0.14;

        const shadowScale = 1 - floatY * 0.55;
        contactPlane.scale.set(shadowScale, shadowScale, 1);

        for (let i = 0; i < particleCount; i++) {
          const item = particleOffsets[i];
          _dummy.position.set(
            item.base.x,
            item.base.y + Math.sin(elapsed * item.speed + item.phase) * 0.08,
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

      sheetGeom.dispose();
      backSheetMat.dispose();
      midSheetMat.dispose();
      topSheetMat.dispose();
      faceGeom.dispose();
      faceMat.dispose();
      docTexture.dispose();
      sealDiscGeom.dispose();
      sealDiscMat.dispose();
      sealRingGeom.dispose();
      sealRingMat.dispose();
      checkGeom.dispose();
      checkMat.dispose();
      sealGlowGeom.dispose();
      sealGlowMat.dispose();
      sealGlowTex.dispose();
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
        className={`relative flex h-[210px] w-full items-center justify-center rounded-2xl border border-[#DCE7F7] bg-gradient-to-br from-[#F2F7FF] via-white to-[#F1EDFF] p-6 shadow-[0_14px_30px_rgba(23,105,255,0.08)] ${className}`}
      >
        <div className="relative flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1769FF] to-[#8257F5] text-white shadow-[0_14px_28px_rgba(23,105,255,0.25)]">
            <FileCheck2 className="h-8 w-8" />
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAFBF3] text-[#0D8F5A] shadow-sm">
            <CheckCircle2 className="h-5 w-5" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D document stack and verification seal"
      className={`relative h-[220px] w-full sm:h-[240px] ${className}`}
    />
  );
};
