import * as THREE from 'three';

export interface MicButtonUpdateParams {
  delta: number;
  elapsed: number;
  /** Real-time smoothed voice amplitude 0..1 (0 during silence/idle) */
  amplitude: number;
  /** Real-time spectral pitch brightness 0..1 */
  pitch: number;
  /** True when user is actively in listening/processing/speaking state */
  isActive: boolean;
  /** True while pointer is actively pressed down on the button */
  isPressed: boolean;
  /** Pointer hover factor 0..1 */
  hover: number;
  /** Monotonically incrementing click counter to trigger smooth 3D lift */
  clickCount: number;
  /** Reduced motion accessibility flag */
  prefersReducedMotion: boolean;
  /** Error tint mix 0..1 */
  errorMix: number;
  /** Processing state mix 0..1 */
  processingMix: number;
}

export interface MicButtonRig {
  group: THREE.Group;
  buttonRadius: number;
  update: (params: MicButtonUpdateParams) => void;
  getGlowHeadAngle: () => number;
  dispose: () => void;
}

// Large centered circular microphone button proportions
const BUTTON_RADIUS = 0.75;
const OUTLINE_RADIUS = 0.762;

const QUAD_VERTEX_SHADER = /* glsl */ `
  varying vec2 vLocalPos;

  void main() {
    vLocalPos = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Thin circular neon outline + soft layered purple/violet/electric-blue outer glow
// with voice-reactive intensity and smooth travelling luminous pulse around the circumference.
const NEON_BORDER_GLOW_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uHeadAngle;
  uniform float uTrailAngle;
  uniform float uRingRadius;
  uniform float uEnergy;
  uniform float uPitch;
  uniform float uActiveMix;
  uniform float uLiftMix;
  uniform float uTailLen;
  uniform float uErrorMix;

  varying vec2 vLocalPos;

  const float TWO_PI = 6.28318530718;

  // Smooth travelling luminous surge around the circular neon outline
  float travellingArc(float angle, float headAngle, float trailLen, float leadSharpness) {
    float behind = mod(angle - headAngle + TWO_PI, TWO_PI);
    float ahead = mod(headAngle - angle + TWO_PI, TWO_PI);
    float lead = exp(-ahead * leadSharpness) * smoothstep(0.5, 0.0, ahead);
    float tail = exp(-behind / max(0.22, trailLen)) * smoothstep(TWO_PI - 0.14, 0.0, behind);
    float hotspot = exp(-behind * 4.5) * 0.55;
    return max(lead * 0.88, tail + hotspot);
  }

  void main() {
    float r = length(vLocalPos);
    float angle = atan(vLocalPos.y, vLocalPos.x);
    if (angle < 0.0) angle += TWO_PI;

    // Mask cleanly outside the inner edge of the dark purple disc
    float innerClip = smoothstep(uRingRadius - 0.036, uRingRadius - 0.008, r);
    float distFromRim = r - uRingRadius;

    // Purple -> Violet -> Electric-Blue gradient around the circular border
    float gradPhase = 0.5 + 0.5 * cos(angle + 0.65);
    float electricPhase = 0.5 + 0.5 * sin(angle - 0.35);

    vec3 neonPurple = vec3(0.68, 0.30, 1.0);
    vec3 vividViolet = vec3(0.50, 0.28, 1.0);
    vec3 electricBlue = vec3(0.24, 0.62, 1.0);

    vec3 borderGradient = mix(
      mix(neonPurple, vividViolet, smoothstep(0.15, 0.85, gradPhase)),
      electricBlue,
      smoothstep(0.32, 0.92, electricPhase) * 0.78
    );

    // Subtle lift toward bright electric blue-violet on higher voice pitch
    borderGradient = mix(borderGradient, vec3(0.38, 0.78, 1.0), uPitch * 0.25);

    // Gentle coral tint only in error state
    vec3 errCol = vec3(0.95, 0.44, 0.58);
    borderGradient = mix(borderGradient, errCol, uErrorMix * 0.58);

    // 1. Crisp thin neon circular outline (always clearly defined)
    float outlineWidth = 0.0135 + uEnergy * 0.005;
    float thinOutline = exp(-(distFromRim * distFromRim) / (2.0 * outlineWidth * outlineWidth));

    // 2. Soft layered outer luminous glow (inner halo + wide atmospheric purple-violet bloom)
    float innerHaloW = 0.068 + uEnergy * 0.032 + uLiftMix * 0.022;
    float outerHaloW = 0.195 + uEnergy * 0.075 + uLiftMix * 0.055;
    float innerHalo = exp(-(distFromRim * distFromRim) / (2.0 * innerHaloW * innerHaloW));
    float outerHalo = exp(-(distFromRim * distFromRim) / (2.0 * outerHaloW * outerHaloW));
    float outerFade = smoothstep(uRingRadius + 0.54, uRingRadius + 0.04, r);

    // 3. Smooth voice-reactive moving energy highlight gliding around the circular neon border
    float mainLen = uTailLen * (1.0 + uEnergy * 0.45);
    float arc1 = travellingArc(angle, uHeadAngle, mainLen, 11.5);
    float arc2 = travellingArc(angle, uTrailAngle, mainLen * 0.58, 13.5) * 0.48;

    vec3 arcCol = mix(electricBlue, neonPurple, 0.48);
    arcCol = mix(arcCol, errCol, uErrorMix * 0.58);

    // Smooth purple glow boost when clicked / listening / speaking loudly
    float activeLiftBoost = 1.0 + uActiveMix * 0.34 + uLiftMix * 0.32 + uEnergy * 0.85;
    float travelBoost = (0.35 + uActiveMix * 0.42 + uEnergy * 0.95) * (arc1 + arc2);

    // Combine thin crisp neon outline + soft layered outer glow + travelling voice surge
    vec3 outlineRgb = borderGradient * thinOutline * (1.25 + uActiveMix * 0.28 + uEnergy * 0.55);
    vec3 layeredGlowRgb =
      borderGradient * (innerHalo * 0.58 + outerHalo * 0.26) * activeLiftBoost +
      arcCol * (thinOutline * 0.95 + innerHalo * 0.55) * travelBoost;

    vec3 finalRgb = outlineRgb + layeredGlowRgb;

    float alpha = clamp(
      (thinOutline * 0.98 +
        innerHalo * (0.48 + uActiveMix * 0.16 + uLiftMix * 0.14 + uEnergy * 0.28) +
        outerHalo * (0.24 + uActiveMix * 0.12 + uLiftMix * 0.12 + uEnergy * 0.18) +
        travelBoost * (thinOutline * 0.72 + innerHalo * 0.34)) *
        innerClip *
        outerFade,
      0.0,
      1.0
    );

    if (alpha < 0.003) discard;
    gl_FragColor = vec4(finalRgb, alpha);
  }
`;

// Soft dark drop shadow behind the circular button for convincing 3D lift depth
const DEPTH_SHADOW_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uLift;

  varying vec2 vLocalPos;

  void main() {
    float r = length(vLocalPos);
    float outerEdge = 0.92 + uLift * 0.24;
    float shadow = smoothstep(outerEdge, 0.35, r);
    float alpha = shadow * (0.58 + uLift * 0.14);
    if (alpha < 0.003) discard;
    gl_FragColor = vec4(0.03, 0.0, 0.08, alpha);
  }
`;

/**
 * Generates the clean deep-purple circular button surface texture:
 * rich royal-purple dark centre fading smoothly toward deep midnight-purple outer rim,
 * with a crisp purple-violet-electric-blue thin inner edge highlight.
 */
function createCleanPurpleButtonTexture(maxAniso: number): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const cx = size / 2;
  const cy = size / 2;
  const outerR = size * 0.494;

  ctx.clearRect(0, 0, size, size);

  // Clean deep purple circular surface matching the dark purple gradient aesthetic
  const bodyGrad = ctx.createRadialGradient(
    cx - size * 0.06,
    cy - size * 0.08,
    size * 0.04,
    cx,
    cy,
    outerR
  );
  bodyGrad.addColorStop(0.0, '#2B0D6B');
  bodyGrad.addColorStop(0.55, '#1D064E');
  bodyGrad.addColorStop(0.88, '#140238');
  bodyGrad.addColorStop(1.0, '#10002B');

  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.fillStyle = bodyGrad;
  ctx.fill();

  // Subtle translucent inner violet-blue depth vignette near the neon border
  const innerRimGrad = ctx.createRadialGradient(cx, cy, outerR * 0.72, cx, cy, outerR);
  innerRimGrad.addColorStop(0.0, 'rgba(139, 92, 246, 0.0)');
  innerRimGrad.addColorStop(0.75, 'rgba(139, 92, 246, 0.10)');
  innerRimGrad.addColorStop(1.0, 'rgba(96, 165, 250, 0.28)');

  ctx.beginPath();
  ctx.arc(cx, cy, outerR - 3, 0, Math.PI * 2);
  ctx.fillStyle = innerRimGrad;
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAniso;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates a crisp 4-point concave sparkle star shape.
 */
function createFourPointSparkleShape(outerRadius: number, innerRadius: number): THREE.Shape {
  const shape = new THREE.Shape();
  shape.moveTo(0, outerRadius);
  shape.quadraticCurveTo(innerRadius, innerRadius, outerRadius, 0);
  shape.quadraticCurveTo(innerRadius, -innerRadius, 0, -outerRadius);
  shape.quadraticCurveTo(-innerRadius, -innerRadius, -outerRadius, 0);
  shape.quadraticCurveTo(-innerRadius, innerRadius, 0, outerRadius);
  return shape;
}

/**
 * Creates a crisp 2D rounded-capsule Shape (pure clean vector silhouette, zero bulky 3D shading).
 */
function createRoundedPillShape(width: number, height: number): THREE.Shape {
  const r = width / 2;
  const straightHalf = Math.max(0.001, height / 2 - r);
  const shape = new THREE.Shape();
  shape.absarc(0, straightHalf, r, 0, Math.PI, false);
  shape.absarc(0, -straightHalf, r, Math.PI, Math.PI * 2, false);
  shape.closePath();
  return shape;
}

/**
 * Builds the exact foreground Circular Microphone Button:
 * - Clean deep-purple circular disc (no glass sphere, no bulky metallic cylinder)
 * - Thin neon circular outline with purple, violet & electric-blue gradient glow
 * - Soft, layered outer luminous glow reacting to voice intensity and click lift
 * - Simple, crisp pure-white microphone icon (capsule, U-cradle, stand, base) + small sparkle
 * - Smooth 3D forward lift on click
 */
export function createVoiceMicButton3D(maxAniso: number): MicButtonRig {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeom = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // ---------------------------------------------------------------------------
  // 1. SOFT DEPTH SHADOW BEHIND THE CIRCULAR BUTTON (Reinforces 3D lift)
  // ---------------------------------------------------------------------------
  const shadowUniforms = { uLift: { value: 0.0 } };
  const shadowGeom = trackGeom(
    new THREE.PlaneGeometry(BUTTON_RADIUS * 2.8, BUTTON_RADIUS * 2.8)
  );
  const shadowMat = trackMat(
    new THREE.ShaderMaterial({
      uniforms: shadowUniforms,
      vertexShader: QUAD_VERTEX_SHADER,
      fragmentShader: DEPTH_SHADOW_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    })
  );
  const shadowMesh = new THREE.Mesh(shadowGeom, shadowMat);
  shadowMesh.position.set(0, -0.04, -0.14);
  shadowMesh.renderOrder = 2;
  group.add(shadowMesh);

  // ---------------------------------------------------------------------------
  // 2. MOVABLE 3D CIRCULAR BUTTON ASSEMBLY (Lifts smoothly forward on click)
  // ---------------------------------------------------------------------------
  const liftGroup = new THREE.Group();
  group.add(liftGroup);

  // 2a. Thin circular neon outline + soft layered purple/violet/electric-blue outer glow
  const glowRingGeom = trackGeom(
    new THREE.RingGeometry(BUTTON_RADIUS - 0.045, BUTTON_RADIUS + 0.56, 168, 1)
  );
  const glowUniforms = {
    uHeadAngle: { value: 0.9 },
    uTrailAngle: { value: 4.05 },
    uRingRadius: { value: OUTLINE_RADIUS },
    uEnergy: { value: 0.0 },
    uPitch: { value: 0.0 },
    uActiveMix: { value: 0.0 },
    uLiftMix: { value: 0.0 },
    uTailLen: { value: 1.25 },
    uErrorMix: { value: 0.0 },
  };
  const glowMat = trackMat(
    new THREE.ShaderMaterial({
      uniforms: glowUniforms,
      vertexShader: QUAD_VERTEX_SHADER,
      fragmentShader: NEON_BORDER_GLOW_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  const glowMesh = new THREE.Mesh(glowRingGeom, glowMat);
  glowMesh.position.z = -0.008;
  glowMesh.renderOrder = 3;
  liftGroup.add(glowMesh);

  // 2b. Clean sleek deep-purple circular button body (subtle thickness for authentic 3D lift)
  const buttonGroup = new THREE.Group();
  liftGroup.add(buttonGroup);

  const sideMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x16033d,
      roughness: 0.55,
      metalness: 0.1,
    })
  );
  const sideGeom = trackGeom(
    new THREE.CylinderGeometry(BUTTON_RADIUS, BUTTON_RADIUS, 0.06, 96, 1, true)
  );
  const sideMesh = new THREE.Mesh(sideGeom, sideMat);
  sideMesh.rotation.x = Math.PI / 2;
  sideMesh.position.z = -0.025;
  sideMesh.renderOrder = 4;
  buttonGroup.add(sideMesh);

  const faceTexture = createCleanPurpleButtonTexture(maxAniso);
  textures.push(faceTexture);

  const faceMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: faceTexture,
      toneMapped: true,
    })
  );
  const faceGeom = trackGeom(new THREE.CircleGeometry(BUTTON_RADIUS, 96));
  const faceMesh = new THREE.Mesh(faceGeom, faceMat);
  faceMesh.position.z = 0.006;
  faceMesh.renderOrder = 4;
  buttonGroup.add(faceMesh);

  // ---------------------------------------------------------------------------
  // 3. SIMPLE, CLEAN PURE-WHITE MICROPHONE ICON + STAND + SMALL SPARKLE
  // ---------------------------------------------------------------------------
  const iconGroup = new THREE.Group();
  iconGroup.position.set(0, -0.005, 0.022);
  iconGroup.scale.setScalar(0.95);
  buttonGroup.add(iconGroup);

  // Soft, balanced white strictly below the 0.86 UnrealBloomPass threshold:
  // eliminates harsh outer white bloom around the mic icon while rendering crisp soft white (~#D8D8D8 after ACES)
  // without affecting the surrounding purple neon ring's bloom.
  const whiteIconMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(
        0.72,
        0.72,
        0.72,
        THREE.LinearSRGBColorSpace
      ),
      toneMapped: true,
    })
  );

  // 3a. Simple rounded white microphone capsule
  const capsuleShape = createRoundedPillShape(0.17, 0.315);
  const capsuleGeom = trackGeom(new THREE.ShapeGeometry(capsuleShape, 28));
  const capsuleMesh = new THREE.Mesh(capsuleGeom, whiteIconMat);
  capsuleMesh.position.set(0, 0.088, 0);
  capsuleMesh.renderOrder = 5;
  iconGroup.add(capsuleMesh);

  // 3b. Clean U-shaped microphone cradle arc (flat clean ring segment + round stroke caps)
  const cradleRadius = 0.156;
  const strokeHalf = 0.0205;
  const cradleY = 0.022;

  const cradleGeom = trackGeom(
    new THREE.RingGeometry(
      cradleRadius - strokeHalf,
      cradleRadius + strokeHalf,
      48,
      1,
      Math.PI,
      Math.PI
    )
  );
  const cradleMesh = new THREE.Mesh(cradleGeom, whiteIconMat);
  cradleMesh.position.set(0, cradleY, 0);
  cradleMesh.renderOrder = 5;
  iconGroup.add(cradleMesh);

  const capGeom = trackGeom(new THREE.CircleGeometry(strokeHalf, 20));
  const leftCap = new THREE.Mesh(capGeom, whiteIconMat);
  leftCap.position.set(-cradleRadius, cradleY, 0);
  leftCap.renderOrder = 5;
  iconGroup.add(leftCap);

  const rightCap = new THREE.Mesh(capGeom, whiteIconMat);
  rightCap.position.set(cradleRadius, cradleY, 0);
  rightCap.renderOrder = 5;
  iconGroup.add(rightCap);

  // 3c. Clean vertical stand stem
  const stemShape = createRoundedPillShape(strokeHalf * 2, 0.13);
  const stemGeom = trackGeom(new THREE.ShapeGeometry(stemShape, 16));
  const stemMesh = new THREE.Mesh(stemGeom, whiteIconMat);
  stemMesh.position.set(0, cradleY - cradleRadius - 0.048, 0);
  stemMesh.renderOrder = 5;
  iconGroup.add(stemMesh);

  // 3d. Clean horizontal stand base
  const baseShape = createRoundedPillShape(strokeHalf * 2, 0.215);
  const baseGeom = trackGeom(new THREE.ShapeGeometry(baseShape, 16));
  const baseMesh = new THREE.Mesh(baseGeom, whiteIconMat);
  baseMesh.position.set(0, cradleY - cradleRadius - 0.108, 0);
  baseMesh.rotation.z = Math.PI / 2;
  baseMesh.renderOrder = 5;
  iconGroup.add(baseMesh);

  // 3e. Small crisp white 4-point sparkle symbol at upper-right
  const sparkleShape = createFourPointSparkleShape(0.072, 0.014);
  const sparkleGeom = trackGeom(new THREE.ShapeGeometry(sparkleShape, 20));
  const sparkleMesh = new THREE.Mesh(sparkleGeom, whiteIconMat);
  sparkleMesh.position.set(0.188, 0.205, 0.002);
  sparkleMesh.renderOrder = 5;
  iconGroup.add(sparkleMesh);

  // Smooth kinematic, glow, and click-lift state
  let headAngle = 0.9;
  let trailAngle = 4.05;
  let smoothEnergy = 0;
  let smoothPitch = 0;
  let smoothActive = 0;
  let smoothLift = 0;
  let smoothPress = 0;
  let clickImpulse = 0;
  let lastClickCount = 0;
  let smoothError = 0;

  const update = (p: MicButtonUpdateParams) => {
    const dt = p.delta;

    if (p.clickCount !== lastClickCount) {
      lastClickCount = p.clickCount;
      clickImpulse = 1.0;
    }
    clickImpulse = THREE.MathUtils.damp(clickImpulse, 0, 5.2, dt);

    smoothPress = THREE.MathUtils.damp(
      smoothPress,
      p.isPressed ? 1 : 0,
      18.0,
      dt
    );
    smoothEnergy = THREE.MathUtils.damp(
      smoothEnergy,
      p.amplitude,
      p.amplitude > smoothEnergy ? 12.0 : 4.2,
      dt
    );
    smoothPitch = THREE.MathUtils.damp(
      smoothPitch,
      p.pitch,
      p.pitch > smoothPitch ? 9.5 : 4.0,
      dt
    );
    smoothActive = THREE.MathUtils.damp(
      smoothActive,
      p.isActive ? 1 : 0,
      5.2,
      dt
    );
    smoothError = THREE.MathUtils.damp(smoothError, p.errorMix, 5.5, dt);

    // Smooth forward 3D lift on click & while listening (with tactile press-in feedback)
    const targetLift = Math.min(
      1.25,
      (p.isActive ? 0.72 : 0.0) + p.hover * 0.2 + clickImpulse * 0.65 - smoothPress * 0.5
    );
    smoothLift = THREE.MathUtils.damp(smoothLift, targetLift, 10.5, dt);

    if (!p.prefersReducedMotion) {
      liftGroup.position.z = smoothLift * 0.22;
      liftGroup.position.y =
        smoothLift * 0.038 + Math.sin(p.elapsed * 1.6) * 0.005 * smoothActive;
      liftGroup.rotation.x = smoothPress * 0.05 - clickImpulse * 0.045;

      const scaleFactor =
        1.0 + smoothLift * 0.045 - smoothPress * 0.022 + smoothEnergy * 0.015;
      buttonGroup.scale.setScalar(scaleFactor);
      glowMesh.scale.setScalar(scaleFactor + smoothEnergy * 0.038);

      shadowMesh.position.y = -0.04 - Math.max(0, smoothLift) * 0.042;
      shadowMesh.scale.setScalar(1.0 + Math.max(0, smoothLift) * 0.08);
      shadowUniforms.uLift.value = Math.max(0, smoothLift);

      const sparkleScale =
        1.0 + Math.sin(p.elapsed * 2.1) * 0.025 + smoothEnergy * 0.08;
      sparkleMesh.scale.setScalar(sparkleScale);
    }

    // Smooth travelling highlight around the circular neon outline synced to real voice energy
    const baseSpeed =
      0.52 + smoothActive * 0.55 + p.processingMix * 0.8 + p.hover * 0.12;
    const voiceSpeedBoost =
      smoothEnergy * 2.6 + smoothPitch * smoothEnergy * 0.75;
    const angularSpeed = p.prefersReducedMotion ? 0.06 : baseSpeed + voiceSpeedBoost;

    headAngle = (headAngle - dt * angularSpeed) % (Math.PI * 2);
    if (headAngle < 0) headAngle += Math.PI * 2;

    trailAngle = (trailAngle - dt * (angularSpeed * 0.95)) % (Math.PI * 2);
    if (trailAngle < 0) trailAngle += Math.PI * 2;

    glowUniforms.uHeadAngle.value = headAngle;
    glowUniforms.uTrailAngle.value = trailAngle;
    glowUniforms.uEnergy.value = smoothEnergy;
    glowUniforms.uPitch.value = smoothPitch;
    glowUniforms.uActiveMix.value = smoothActive;
    glowUniforms.uLiftMix.value = Math.max(0, smoothLift);
    glowUniforms.uTailLen.value = 1.15 + smoothActive * 0.2 + smoothEnergy * 0.45;
    glowUniforms.uErrorMix.value = smoothError;
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
  };

  return {
    group,
    buttonRadius: BUTTON_RADIUS,
    update,
    getGlowHeadAngle: () => headAngle,
    dispose,
  };
}
