import * as THREE from 'three';

export interface VoiceBarsUpdateParams {
  delta: number;
  elapsed: number;
  /** 7 real-time voice frequency bands 0..1 from Web Audio AnalyserNode */
  spectrum: readonly [number, number, number, number, number, number, number];
  /** Overall live voice amplitude 0..1 (0 during silence/idle) */
  amplitude: number;
  /** Spectral pitch brightness 0..1 */
  pitch: number;
  /** True when live microphone is actively listening */
  isListening: boolean;
  /** Processing state mix 0..1 */
  processingMix: number;
  /** Speaking (TTS) state mix 0..1 */
  speakingMix: number;
  /** Error state mix 0..1 */
  errorMix: number;
  /** Hover factor 0..1 */
  hover: number;
  /** Reduced motion accessibility flag */
  prefersReducedMotion: boolean;
}

export interface VoiceBarsRig {
  group: THREE.Group;
  update: (params: VoiceBarsUpdateParams) => void;
  dispose: () => void;
}

// Symmetrical horizontal rounded vertical waveform bars strictly BEHIND the circular microphone:
// - Shorter bars at the outer edges, taller bars closer to the microphone
// - Alternating semi-dark and semi-light blue-purple shades with soft transparency & subtle glow
const PAIR_COUNT = 7;
const TOTAL_BARS = PAIR_COUNT * 2;
const BAR_RADIUS = 0.062;
const BAR_DEPTH_SCALE = 0.35;
const BAR_SPACING = 0.238;

// Symmetrical tapering heights from innermost pair (closest to mic center) to outermost edge pair:
// At idle/silence they stay short and balanced; during louder speech they expand gracefully.
const PAIR_IDLE_HEIGHTS: readonly number[] = [0.96, 1.12, 1.0, 0.82, 0.64, 0.46, 0.3];
const PAIR_MAX_HEIGHTS: readonly number[] = [2.22, 2.44, 2.14, 1.78, 1.4, 1.04, 0.72];

// Band mapping across left & right sides for organic live frequency variation
const LEFT_BAND_MAP: readonly number[] = [6, 5, 4, 3, 2, 1, 0];
const RIGHT_BAND_MAP: readonly number[] = [0, 1, 2, 3, 4, 5, 6];

// Stretch-free rounded vertical capsule vertex shader (semicircular caps stay perfectly round at every height)
const BAR_VERTEX_SHADER = /* glsl */ `
  uniform float uHalfShaft;
  uniform float uRadius;

  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying float vGradT;

  void main() {
    vec3 pos = position;
    float halfSign = step(0.0, pos.y) * 2.0 - 1.0;
    pos.y += halfSign * uHalfShaft;

    float halfTotal = max(uRadius + uHalfShaft, 0.001);
    vGradT = clamp((pos.y + halfTotal) / (2.0 * halfTotal), 0.0, 1.0);

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);

    gl_Position = projectionMatrix * mvPos;
  }
`;

// Alternating semi-light & semi-dark blue-purple translucent waveform shader with subtle glow
const BAR_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform vec3 uTopColor;
  uniform vec3 uMidColor;
  uniform vec3 uBottomColor;
  uniform float uBaseAlpha;
  uniform float uEnergy;
  uniform float uErrorMix;

  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying float vGradT;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);

    // Smooth vertical blue-purple gradient
    vec3 gradCol = mix(
      mix(uBottomColor, uMidColor, smoothstep(0.0, 0.5, vGradT)),
      uTopColor,
      smoothstep(0.42, 1.0, vGradT)
    );

    // Subtle coral tint only if error state is active
    vec3 errGrad = mix(vec3(0.46, 0.2, 0.44), vec3(0.9, 0.5, 0.64), vGradT);
    gradCol = mix(gradCol, errGrad, uErrorMix * 0.45);

    float ndotv = max(dot(N, V), 0.0);
    float fresnel = pow(1.0 - ndotv, 2.0);

    // Soft internal illumination scaling directly with real voice volume
    float lum = 0.78 + ndotv * 0.22 + uEnergy * 0.52;
    vec3 color = gradCol * lum + gradCol * fresnel * (0.28 + uEnergy * 0.42);

    float edgeFeather = smoothstep(0.0, 0.24, ndotv);
    float alpha = (uBaseAlpha + uEnergy * 0.34) * (0.78 + edgeFeather * 0.22);

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.86));
  }
`;

interface BarInstance {
  mesh: THREE.Mesh;
  pairIndex: number;
  bandIndex: number;
  secondaryBandIndex: number;
  phaseOffset: number;
  idleHeight: number;
  maxHeight: number;
  uniforms: {
    uHalfShaft: { value: number };
    uRadius: { value: number };
    uTopColor: { value: THREE.Color };
    uMidColor: { value: THREE.Color };
    uBottomColor: { value: THREE.Color };
    uBaseAlpha: { value: number };
    uEnergy: { value: number };
    uErrorMix: { value: number };
  };
  currentHeight: number;
  currentEnergy: number;
}

/**
 * Builds the symmetrical horizontal rounded vertical waveform bars strictly behind the microphone,
 * with alternating semi-light and semi-dark blue-purple shades, shorter outer bars tapering up
 * toward the center, and smooth live voice-volume synchronization.
 */
export function createVoiceBars3D(): VoiceBarsRig {
  const group = new THREE.Group();

  const sharedGeom = new THREE.CapsuleGeometry(BAR_RADIUS, 0.002, 16, 28);
  const materials: THREE.ShaderMaterial[] = [];
  const bars: BarInstance[] = [];

  for (let i = 0; i < TOTAL_BARS; i++) {
    const isRight = i >= PAIR_COUNT;
    const pairIndex = isRight ? i - PAIR_COUNT : PAIR_COUNT - 1 - i;
    const side: -1 | 1 = isRight ? 1 : -1;

    const xPos = side * (BAR_SPACING * 0.5 + pairIndex * BAR_SPACING);
    const idleH = PAIR_IDLE_HEIGHTS[pairIndex];
    const maxH = PAIR_MAX_HEIGHTS[pairIndex];

    // Alternating semi-light & semi-dark blue-purple shades symmetrically from the center outward
    const isLightShade = pairIndex % 2 === 1;
    const outwardFade = 1.0 - (pairIndex / (PAIR_COUNT - 1)) * 0.32;

    const topColor = isLightShade
      ? new THREE.Color(0x6fa8ff) // semi-light luminous electric blue-periwinkle
      : new THREE.Color(0x4a43b8); // semi-dark deep blue-indigo
    const midColor = isLightShade
      ? new THREE.Color(0x6366f1) // bright indigo-violet
      : new THREE.Color(0x3a258a); // deep royal purple-blue
    const bottomColor = isLightShade
      ? new THREE.Color(0x7c3aed) // rich violet-purple
      : new THREE.Color(0x281163); // dark midnight violet

    const baseAlpha = (isLightShade ? 0.54 : 0.36) * outwardFade;

    const uniforms = {
      uHalfShaft: { value: Math.max(0.001, idleH * 0.5 - BAR_RADIUS) },
      uRadius: { value: BAR_RADIUS },
      uTopColor: { value: topColor },
      uMidColor: { value: midColor },
      uBottomColor: { value: bottomColor },
      uBaseAlpha: { value: baseAlpha },
      uEnergy: { value: 0.0 },
      uErrorMix: { value: 0.0 },
    };

    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: BAR_VERTEX_SHADER,
      fragmentShader: BAR_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });
    materials.push(mat);

    const mesh = new THREE.Mesh(sharedGeom, mat);
    mesh.position.set(xPos, 0, -pairIndex * 0.01);
    mesh.scale.set(1, 1, BAR_DEPTH_SCALE);
    mesh.renderOrder = 1;
    group.add(mesh);

    const primaryBand = isRight
      ? RIGHT_BAND_MAP[pairIndex]
      : LEFT_BAND_MAP[PAIR_COUNT - 1 - pairIndex];
    const secondaryBand = (primaryBand + (isRight ? 2 : 1)) % 7;

    bars.push({
      mesh,
      pairIndex,
      bandIndex: primaryBand,
      secondaryBandIndex: secondaryBand,
      phaseOffset: i * 0.55,
      idleHeight: idleH,
      maxHeight: maxH,
      uniforms,
      currentHeight: idleH,
      currentEnergy: 0,
    });
  }

  let smoothError = 0;

  const update = (p: VoiceBarsUpdateParams) => {
    const dt = p.delta;
    smoothError = THREE.MathUtils.damp(smoothError, p.errorMix, 5.5, dt);

    for (let i = 0; i < bars.length; i++) {
      const bar = bars[i];
      const travelSpan = bar.maxHeight - bar.idleHeight;

      // Subtle gentle breathing when paused/silent (zero exaggerated independent looping)
      const subtleIdle = p.prefersReducedMotion
        ? 0
        : Math.sin(p.elapsed * 1.35 + bar.phaseOffset) * 0.018;

      let barEnergy = 0;
      let targetHeight = bar.idleHeight + subtleIdle + p.hover * 0.02;

      if (p.isListening) {
        // Real-time microphone volume + per-band frequency variation:
        // Loud speech -> tall, brighter bars; soft speech -> gentle shorter movement; silence -> calm idle.
        const freqA = p.spectrum[bar.bandIndex];
        const freqB = p.spectrum[bar.secondaryBandIndex];
        const localFreq = freqA * 0.65 + freqB * 0.35;
        const voiceLevel = p.amplitude * 0.54 + localFreq * 0.46;
        barEnergy = Math.min(1, voiceLevel * (0.92 + p.pitch * 0.18));
        targetHeight =
          bar.idleHeight + subtleIdle * 0.3 + barEnergy * travelSpan;
      } else if (p.speakingMix > 0.01) {
        const freqVal = p.spectrum[bar.bandIndex];
        barEnergy = Math.min(1, freqVal * p.speakingMix);
        targetHeight =
          bar.idleHeight + subtleIdle * 0.35 + barEnergy * travelSpan * 0.68;
      } else if (p.processingMix > 0.01) {
        const wave = p.prefersReducedMotion
          ? 0.14
          : (Math.sin(p.elapsed * 3.6 - bar.pairIndex * 0.6) * 0.5 + 0.5) * 0.25;
        barEnergy = wave * p.processingMix;
        targetHeight = bar.idleHeight + barEnergy * travelSpan * 0.42;
      }

      targetHeight = THREE.MathUtils.clamp(
        targetHeight,
        BAR_RADIUS * 2.15,
        bar.maxHeight
      );

      // Smooth responsive attack on voice, natural gentle return to idle on pause/silence
      const heightLambda = targetHeight > bar.currentHeight ? 13.5 : 4.6;
      bar.currentHeight = THREE.MathUtils.damp(
        bar.currentHeight,
        targetHeight,
        heightLambda,
        dt
      );

      const energyLambda = barEnergy > bar.currentEnergy ? 11.5 : 4.4;
      bar.currentEnergy = THREE.MathUtils.damp(
        bar.currentEnergy,
        barEnergy,
        energyLambda,
        dt
      );

      bar.uniforms.uHalfShaft.value = Math.max(
        0.001,
        bar.currentHeight * 0.5 - BAR_RADIUS
      );
      bar.uniforms.uEnergy.value = bar.currentEnergy;
      bar.uniforms.uErrorMix.value = smoothError;
    }
  };

  const dispose = () => {
    sharedGeom.dispose();
    materials.forEach((m) => m.dispose());
  };

  return {
    group,
    update,
    dispose,
  };
}
