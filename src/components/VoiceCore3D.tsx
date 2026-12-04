import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { useLanguage } from '../i18n/LanguageContext';
import {
  VoiceAudioAnalyzer,
  type MicAnalyzerStatus,
  type VoiceFrequencyFrame,
} from './voiceAudioAnalyzer';
import { createVoiceBars3D } from './voiceBars3D';
import { createVoiceMicButton3D } from './voiceMicButton3D';

export type VoiceState =
  | 'idle'
  | 'listening'
  | 'processing'
  | 'speaking'
  | 'error';

interface VoiceCore3DProps {
  voiceState: VoiceState;
  onToggleMic: () => void;
}

const ZERO_SPECTRUM: readonly [
  number,
  number,
  number,
  number,
  number,
  number,
  number,
] = [0, 0, 0, 0, 0, 0, 0];

interface StateVisualProfile {
  bloomStrength: number;
  stateBoost: number;
}

// High-threshold selective bloom so ONLY the thin purple-violet-electric-blue neon outline blooms softly
const STATE_PROFILES: Record<VoiceState, StateVisualProfile> = {
  idle: {
    bloomStrength: 0.34,
    stateBoost: 0.0,
  },
  listening: {
    bloomStrength: 0.48,
    stateBoost: 0.25,
  },
  processing: {
    bloomStrength: 0.44,
    stateBoost: 0.28,
  },
  speaking: {
    bloomStrength: 0.46,
    stateBoost: 0.24,
  },
  error: {
    bloomStrength: 0.3,
    stateBoost: 0.0,
  },
};

// Deep dark purple gradient background (#10002B -> #180044) with subtle centered violet radial depth
const BACKDROP_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const BACKDROP_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uEnergy;
  uniform float uActiveMix;

  varying vec2 vUv;

  void main() {
    vec2 centered = (vUv - vec2(0.5)) * vec2(1.15, 1.0);
    float dist = length(centered);

    // Exact requested deep dark purple gradient: #10002B outer -> #180044 center
    vec3 deepOuter = vec3(0.0627, 0.0, 0.1686);     // #10002B
    vec3 deepCenter = vec3(0.0941, 0.0, 0.2667);    // #180044
    vec3 softCoreGlow = vec3(0.18, 0.05, 0.42);     // subtle dark-violet lift behind mic

    float radialGrad = exp(-dist * dist * 2.1);
    float coreHalo = exp(-dist * dist * 5.8);

    vec3 col = mix(deepOuter, deepCenter, radialGrad);
    col = mix(col, softCoreGlow, coreHalo * (0.35 + uActiveMix * 0.22 + uEnergy * 0.28));

    gl_FragColor = vec4(col, 1.0);
  }
`;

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
      isSoftwareGl: /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
        gpu
      ),
    };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

export const VoiceCore3D: React.FC<VoiceCore3DProps> = ({
  voiceState,
  onToggleMic,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<VoiceState>(voiceState);
  const analyzerRef = useRef<VoiceAudioAnalyzer | null>(null);
  const pointerRef = useRef({ hovered: false, pressed: false });
  const clickCountRef = useRef(0);
  const visibleRef = useRef(true);
  const [fallbackMode, setFallbackMode] = useState(false);
  const [micStatus, setMicStatus] = useState<MicAnalyzerStatus>('inactive');

  useEffect(() => {
    stateRef.current = voiceState;
  }, [voiceState]);

  // Real-time Web Audio API (getUserMedia + AudioContext + AnalyserNode) bound to active listening
  useEffect(() => {
    if (!analyzerRef.current) {
      analyzerRef.current = new VoiceAudioAnalyzer();
    }
    const analyzer = analyzerRef.current;

    if (voiceState === 'listening') {
      void analyzer.start((nextStatus) => {
        setMicStatus(nextStatus);
      });
    } else {
      analyzer.stop();
      setMicStatus('inactive');
    }

    return () => {
      analyzer.stop();
    };
  }, [voiceState]);

  const handleMicActivate = () => {
    pointerRef.current.pressed = false;
    clickCountRef.current += 1;
    onToggleMic();
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const { supported, isSoftwareGl } = detectWebGL();
    if (!supported) {
      setFallbackMode(true);
      return;
    }

    let frameId = 0;
    let disposed = false;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 310;

    // 1. Scene & Camera (Deep dark purple #10002B atmosphere)
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x10002b);

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);
    camera.position.set(0, 0.04, 5.45);
    camera.lookAt(0, 0, 0);

    // 2. Lightweight WebGLRenderer (ACES Filmic Tone Mapping + SRGB output)
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    const pixelRatio = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // 3. Deep Dark Purple Gradient Backdrop Plane (#10002B -> #180044)
    const backdropUniforms = {
      uEnergy: { value: 0.0 },
      uActiveMix: { value: 0.0 },
    };
    const backdropGeom = new THREE.PlaneGeometry(14, 9);
    const backdropMat = new THREE.ShaderMaterial({
      uniforms: backdropUniforms,
      vertexShader: BACKDROP_VERTEX_SHADER,
      fragmentShader: BACKDROP_FRAGMENT_SHADER,
      depthWrite: false,
    });
    const backdropMesh = new THREE.Mesh(backdropGeom, backdropMat);
    backdropMesh.position.set(0, 0, -1.8);
    backdropMesh.renderOrder = 0;
    scene.add(backdropMesh);

    // Subtle light for the thin button edge thickness during 3D lift
    const ambientLight = new THREE.AmbientLight(0xb8a4ff, 0.85);
    scene.add(ambientLight);

    // 4. BACKGROUND WAVEFORM (Strictly BEHIND the foreground circular mic, z = -0.46):
    // Symmetrical rounded vertical bars with alternating semi-dark & semi-light blue-purple shades
    const voiceBars = createVoiceBars3D();
    voiceBars.group.position.set(0, -0.06, -0.46);
    scene.add(voiceBars.group);

    // 5. FOREGROUND HERO (Centered in front, z = +0.34):
    // Large dark purple circular microphone button, crisp white mic + stand + sparkle icon,
    // thin purple-violet-electric-blue neon outline, soft layered outer glow, and 3D click lift
    const micButton = createVoiceMicButton3D(maxAniso);
    micButton.group.position.set(0, -0.06, 0.34);
    scene.add(micButton.group);

    // 6. Selective Post-Processing Bloom (GPU only; high 0.86 threshold blooms ONLY the neon glow, never the crisp white icon)
    let composer: EffectComposer | null = null;
    let composerTarget: THREE.WebGLRenderTarget | null = null;
    let bloomPass: UnrealBloomPass | null = null;

    if (!isSoftwareGl) {
      composerTarget = new THREE.WebGLRenderTarget(
        width * pixelRatio,
        height * pixelRatio,
        {
          type: THREE.HalfFloatType,
          samples: 4,
        }
      );
      composer = new EffectComposer(renderer, composerTarget);
      composer.setPixelRatio(pixelRatio);
      composer.setSize(width, height);

      composer.addPass(new RenderPass(scene, camera));

      bloomPass = new UnrealBloomPass(
        new THREE.Vector2(width, height),
        STATE_PROFILES[stateRef.current].bloomStrength,
        0.58,
        0.86
      );
      composer.addPass(bloomPass);
      composer.addPass(new OutputPass());

      renderer.compile(scene, camera);
    }

    // 7. Pointer Hover & Tactile Press/Release Events
    const handlePointerEnter = () => {
      pointerRef.current.hovered = true;
    };
    const handlePointerLeave = () => {
      pointerRef.current.hovered = false;
      pointerRef.current.pressed = false;
    };
    const handlePointerDown = () => {
      pointerRef.current.pressed = true;
    };
    const handlePointerUp = () => {
      pointerRef.current.pressed = false;
    };

    container.addEventListener('pointerenter', handlePointerEnter, {
      passive: true,
    });
    container.addEventListener('pointerleave', handlePointerLeave, {
      passive: true,
    });
    container.addEventListener('pointerdown', handlePointerDown, {
      passive: true,
    });
    window.addEventListener('pointerup', handlePointerUp, {
      passive: true,
    });

    // 8. Responsive ResizeObserver
    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 310;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (composer) composer.setSize(w, h);
      if (bloomPass) bloomPass.resolution.set(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener('resize', handleResize);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackMode(true);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);

    // 9. Software WebGL Fence Pacing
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

    const clock = new THREE.Clock();
    const speakingSpectrum: [
      number,
      number,
      number,
      number,
      number,
      number,
      number,
    ] = [0, 0, 0, 0, 0, 0, 0];
    let smoothAmplitude = 0;
    let smoothHover = 0;
    let smoothActive = 0;
    let smoothProcessing = 0;
    let smoothSpeaking = 0;

    // Reusable live audio frame container (zero per-frame heap allocation)
    const audioFrame: VoiceFrequencyFrame = {
      spectrum: [0, 0, 0, 0, 0, 0, 0],
      volume: 0,
      pitchFactor: 0,
      isVoiceDetected: false,
    };

    const scheduleNext = () => {
      if (disposed || prefersReducedMotion || !visibleRef.current) return;
      if (isSoftwareGl) {
        afterDraw(animate);
      } else {
        frameId = requestAnimationFrame(animate);
      }
    };

    // 10. Synchronized 60 FPS Animation Loop Driven by Real Microphone Audio
    const animate = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const currentState = stateRef.current;
      const profile = STATE_PROFILES[currentState];

      const isVoiceActive =
        currentState === 'listening' ||
        currentState === 'processing' ||
        currentState === 'speaking';

      smoothHover = THREE.MathUtils.damp(
        smoothHover,
        pointerRef.current.hovered ? 1 : 0,
        6.0,
        delta
      );
      smoothActive = THREE.MathUtils.damp(
        smoothActive,
        isVoiceActive ? 1 : 0,
        5.2,
        delta
      );
      smoothProcessing = THREE.MathUtils.damp(
        smoothProcessing,
        currentState === 'processing' ? 1 : 0,
        5.5,
        delta
      );
      smoothSpeaking = THREE.MathUtils.damp(
        smoothSpeaking,
        currentState === 'speaking' ? 1 : 0,
        5.5,
        delta
      );

      // Sample real live microphone volume & frequency data when listening
      let hasLiveMicData = false;
      if (currentState === 'listening' && analyzerRef.current) {
        hasLiveMicData = analyzerRef.current.sampleInto(audioFrame);
      } else {
        for (let i = 0; i < 7; i++) audioFrame.spectrum[i] = 0;
        audioFrame.volume = 0;
        audioFrame.pitchFactor = 0;
        audioFrame.isVoiceDetected = false;
      }

      const isListeningLive = currentState === 'listening';
      const liveVoiceActive =
        isListeningLive && hasLiveMicData && audioFrame.isVoiceDetected;

      let effectiveAmplitude = liveVoiceActive ? audioFrame.volume : 0;
      let effectivePitch = liveVoiceActive ? audioFrame.pitchFactor : 0;
      let effectiveSpectrum: readonly [
        number,
        number,
        number,
        number,
        number,
        number,
        number,
      ] = liveVoiceActive ? audioFrame.spectrum : ZERO_SPECTRUM;

      if (currentState === 'speaking') {
        let sum = 0;
        for (let b = 0; b < 7; b++) {
          const val =
            Math.abs(Math.sin(elapsed * (3.6 + b * 0.55) + b * 0.72)) * 0.5;
          speakingSpectrum[b] = val;
          sum += val;
        }
        effectiveAmplitude = sum / 7;
        effectivePitch = 0.34;
        effectiveSpectrum = speakingSpectrum;
      } else if (currentState === 'processing') {
        effectiveAmplitude = 0.14;
        effectivePitch = 0.28;
      }

      smoothAmplitude = THREE.MathUtils.damp(
        smoothAmplitude,
        effectiveAmplitude,
        effectiveAmplitude > smoothAmplitude ? 12.0 : 4.2,
        delta
      );

      backdropUniforms.uEnergy.value = smoothAmplitude;
      backdropUniforms.uActiveMix.value = smoothActive;

      // Update symmetrical alternating blue-purple waveform bars behind the microphone
      voiceBars.update({
        delta,
        elapsed,
        spectrum: effectiveSpectrum,
        amplitude: effectiveAmplitude,
        pitch: effectivePitch,
        isListening: isListeningLive,
        processingMix: smoothProcessing,
        speakingMix: smoothSpeaking,
        errorMix: currentState === 'error' ? 1 : 0,
        hover: smoothHover,
        prefersReducedMotion,
      });

      // Update foreground circular microphone button, neon border glow & 3D click lift
      micButton.update({
        delta,
        elapsed,
        amplitude: effectiveAmplitude,
        pitch: effectivePitch,
        isActive: isVoiceActive,
        isPressed: pointerRef.current.pressed,
        hover: smoothHover,
        clickCount: clickCountRef.current,
        prefersReducedMotion,
        errorMix: currentState === 'error' ? 1 : 0,
        processingMix: smoothProcessing,
      });

      if (bloomPass) {
        bloomPass.strength = THREE.MathUtils.damp(
          bloomPass.strength,
          profile.bloomStrength + smoothAmplitude * 0.24 + smoothHover * 0.04,
          6.5,
          delta
        );
      }

      if (composer && !isSoftwareGl) {
        composer.render();
      } else {
        renderer.render(scene, camera);
      }

      scheduleNext();
    };

    // Pause cleanly when scrolled offscreen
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
      container.removeEventListener('pointerenter', handlePointerEnter);
      container.removeEventListener('pointerleave', handlePointerLeave);
      container.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('webglcontextlost', handleContextLost);

      backdropGeom.dispose();
      backdropMat.dispose();
      micButton.dispose();
      voiceBars.dispose();

      if (bloomPass) bloomPass.dispose();
      if (composer) composer.dispose();
      if (composerTarget) composerTarget.dispose();
      renderer.dispose();

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  const { t } = useLanguage();

  // Accessible fallback matching the exact #10002B -> #180044 dark purple aesthetic if WebGL is unavailable
  if (fallbackMode) {
    return (
      <button
        type="button"
        onClick={handleMicActivate}
        aria-label={
          voiceState === 'listening'
            ? t.voiceCore.stopListeningAria
            : t.voiceCore.activateMicAria
        }
        className="relative flex h-[290px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_52%,#180044_0%,#10002B_78%)] text-[#EAF3F2] sm:h-[320px]"
      >
        {voiceState === 'listening' && (
          <span className="absolute top-4 text-[13.5px] font-medium tracking-wide text-[#EDE9FE]">
            Listening...
          </span>
        )}
        <div className="relative flex items-center justify-center">
          <div aria-hidden="true" className="flex items-center gap-2">
            {[28, 42, 58, 76, 94, 110, 110, 94, 76, 58, 42, 28].map((h, idx) => (
              <span
                key={idx}
                style={{ height: `${h}px` }}
                className={`w-2.5 rounded-full ${
                  idx % 2 === 0
                    ? 'bg-gradient-to-b from-[#6FA8FF] via-[#6366F1] to-[#7C3AED] opacity-55'
                    : 'bg-gradient-to-b from-[#4A43B8] via-[#3A258A] to-[#281163] opacity-40'
                }`}
              />
            ))}
          </div>

          <div className="absolute flex h-28 w-28 items-center justify-center rounded-full border border-[#8B5CF6] bg-[#16033D] shadow-[0_0_24px_rgba(139,92,246,0.6),0_0_46px_rgba(59,130,246,0.35)]">
            <svg
              viewBox="0 0 48 48"
              className="h-11 w-11 text-[#DCDCE6]"
              fill="none"
              aria-hidden="true"
            >
              <rect x="19" y="10" width="10" height="16" rx="5" fill="currentColor" />
              <path
                d="M14.5 23.5C14.5 28.747 18.753 33 24 33C29.247 33 33.5 28.747 33.5 23.5"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M24 33V38.5M18.5 38.5H29.5"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M35.5 9.5C36.05 12.4 37.1 13.45 40 14C37.1 14.55 36.05 15.6 35.5 18.5C34.95 15.6 33.9 14.55 31 14C33.9 13.45 34.95 12.4 35.5 9.5Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>
      </button>
    );
  }

  return (
    <div className="relative h-[290px] w-full overflow-hidden rounded-2xl bg-[#10002B] sm:h-[320px]">
      <div
        ref={mountRef}
        onClick={handleMicActivate}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleMicActivate();
          }
        }}
        aria-label={
          voiceState === 'listening'
            ? t.voiceCore.stopListeningAria
            : t.voiceCore.activate3dAria
        }
        className="h-full w-full cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-[#EBA64B]"
      />

      {/* Display "Listening..." cleanly above the microphone when listening */}
      {voiceState === 'listening' && (
        <div className="pointer-events-none absolute inset-x-0 top-3.5 flex justify-center">
          <span className="text-[13.5px] font-medium tracking-wide text-[#EDE9FE]">
            Listening...
          </span>
        </div>
      )}

      {/* Graceful microphone permission denied / unavailable device notice */}
      {voiceState === 'listening' &&
        (micStatus === 'denied' || micStatus === 'unsupported') && (
          <div className="pointer-events-none absolute inset-x-4 bottom-3 flex justify-center">
            <span className="rounded-full border border-[#F08080]/35 bg-[#10002B]/90 px-3 py-1 text-[11px] font-medium text-[#FFD6D6]">
              {micStatus === 'denied'
                ? t.navigator.micDeniedError
                : t.navigator.speechUnavailableError}
            </span>
          </div>
        )}
    </div>
  );
};
