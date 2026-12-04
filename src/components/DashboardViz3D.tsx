import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useLanguage } from '../i18n/LanguageContext';

interface DashboardViz3DProps {
  completionRatio: number;
  matchedCount: number;
}

function detectWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return { supported: false, isSoftwareGl: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return {
      supported: true,
      isSoftwareGl: /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu),
    };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

export const DashboardViz3D: React.FC<DashboardViz3DProps> = ({
  completionRatio,
  matchedCount,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const ratioRef = useRef(completionRatio);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    ratioRef.current = completionRatio;
  }, [completionRatio]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const { supported, isSoftwareGl } = detectWebGL();
    if (!supported) {
      setFallback(true);
      return;
    }

    let frameId = 0;
    let disposed = false;

    const width = container.clientWidth || 120;
    const height = container.clientHeight || 88;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 20);
    camera.position.set(0, 0.35, 3.8);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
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

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0xe8faff, 0x07152e, 0.9);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xffffff, 1.5);
    key.position.set(3, 4, 4);
    scene.add(key);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Mint & Turquoise Readiness Torus Ring
    const outerGeom = new THREE.TorusGeometry(0.92, 0.13, 18, 56);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0x39c98a,
      emissive: 0x00c9b7,
      emissiveIntensity: 0.4,
      metalness: 0.4,
      roughness: 0.22,
      clearcoat: 1.0,
    });
    const outerRing = new THREE.Mesh(outerGeom, outerMat);
    group.add(outerRing);

    // 2. Electric Blue & Violet Inner Gyro Ring
    const innerGeom = new THREE.TorusGeometry(0.58, 0.08, 16, 48);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x1769ff,
      emissive: 0x8257f5,
      emissiveIntensity: 0.55,
      metalness: 0.55,
      roughness: 0.2,
      clearcoat: 1.0,
    });
    const innerRing = new THREE.Mesh(innerGeom, innerMat);
    innerRing.rotation.x = Math.PI / 3;
    group.add(innerRing);

    // 3. Center Glowing Core Gem
    const coreGeom = new THREE.OctahedronGeometry(0.28, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x00d4ff,
      emissive: 0x1769ff,
      emissiveIntensity: 1.2,
      roughness: 0.15,
      metalness: 0.5,
    });
    const coreMesh = new THREE.Mesh(coreGeom, coreMat);
    group.add(coreMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setFallback(true);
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
        group.rotation.y = Math.sin(elapsed * 0.8) * 0.45;
        group.rotation.x = Math.cos(elapsed * 0.6) * 0.2;
        innerRing.rotation.z += delta * 0.9;
        coreMesh.rotation.y -= delta * 1.1;
        const scale = 0.85 + ratioRef.current * 0.22;
        outerRing.scale.setScalar(
          THREE.MathUtils.damp(outerRing.scale.x, scale, 4, delta)
        );
      }

      renderer.render(scene, camera);
      if (prefersReducedMotion) return;
      if (isSoftwareGl) afterDraw(animate);
      else frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      outerGeom.dispose();
      outerMat.dispose();
      innerGeom.dispose();
      innerMat.dispose();
      coreGeom.dispose();
      coreMat.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  const { t } = useLanguage();

  if (fallback) {
    return (
      <div className="flex h-[84px] w-[112px] items-center justify-center rounded-2xl bg-gradient-to-br from-[#39C98A]/20 via-[#00C9B7]/20 to-[#1769FF]/20 text-center">
        <span className="text-[18px] font-extrabold text-[#1769FF] tabular-nums">
          {matchedCount}
        </span>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-label={t.dashboard.vizAriaLabel}
      className="h-[88px] w-[116px] shrink-0"
    />
  );
};
