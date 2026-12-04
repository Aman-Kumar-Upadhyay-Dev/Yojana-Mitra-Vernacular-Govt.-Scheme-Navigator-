/**
 * Real-time microphone frequency & amplitude analyzer using the Web Audio API.
 * Uses getUserMedia + AudioContext + AnalyserNode + getByteFrequencyData()
 * to produce live amplitude, spectral brightness, and multi-band frequency
 * levels for smooth voice-bar variation and synchronized perimeter glow.
 */

export type MicAnalyzerStatus =
  | 'inactive'
  | 'starting'
  | 'active'
  | 'denied'
  | 'unsupported';

export const SPECTRUM_BAND_COUNT = 7;

export interface VoiceFrequencyFrame {
  /** Normalized 0..1 amplitude across 7 human-voice frequency bands (mapped symmetrically across bars) */
  spectrum: [number, number, number, number, number, number, number];
  /** Overall voice energy 0..1 after adaptive noise-floor gating */
  volume: number;
  /** Normalized spectral brightness / pitch lift 0..1 */
  pitchFactor: number;
  /** True when live microphone input exceeds the silence gate */
  isVoiceDetected: boolean;
}

// Seven human-voice frequency bands (in Hz) spanning warm chest fundamentals to crisp upper harmonics
const VOICE_BAND_RANGES_HZ: ReadonlyArray<readonly [number, number]> = [
  [85, 220],
  [220, 440],
  [440, 780],
  [780, 1280],
  [1280, 1950],
  [1950, 2900],
  [2900, 4500],
];

// Per-band perceptual weighting so upper vocal formants remain expressive without clipping lows
const BAND_GAIN: readonly [number, number, number, number, number, number, number] = [
  1.08,
  1.04,
  1.08,
  1.16,
  1.24,
  1.34,
  1.46,
];

export class VoiceAudioAnalyzer {
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private source: MediaStreamAudioSourceNode | null = null;
  private stream: MediaStream | null = null;
  private freqData: Uint8Array<ArrayBuffer> | null = null;
  private binRanges: Array<[number, number]> = [];
  private noiseFloor = 0.045;
  private status: MicAnalyzerStatus = 'inactive';
  private activeSessionId = 0;

  public getStatus(): MicAnalyzerStatus {
    return this.status;
  }

  public async start(
    onStatusChange?: (status: MicAnalyzerStatus) => void
  ): Promise<MicAnalyzerStatus> {
    this.stop();
    const sessionId = ++this.activeSessionId;

    if (
      typeof window === 'undefined' ||
      !navigator.mediaDevices?.getUserMedia
    ) {
      this.status = 'unsupported';
      onStatusChange?.(this.status);
      return this.status;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) {
      this.status = 'unsupported';
      onStatusChange?.(this.status);
      return this.status;
    }

    this.status = 'starting';
    onStatusChange?.(this.status);

    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
        video: false,
      });

      if (sessionId !== this.activeSessionId) {
        mediaStream.getTracks().forEach((track) => track.stop());
        return this.status;
      }

      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      if (sessionId !== this.activeSessionId) {
        mediaStream.getTracks().forEach((track) => track.stop());
        if (ctx.state !== 'closed') {
          void ctx.close();
        }
        return this.status;
      }

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.78;
      analyser.minDecibels = -84;
      analyser.maxDecibels = -18;

      const source = ctx.createMediaStreamSource(mediaStream);
      source.connect(analyser);

      const binCount = analyser.frequencyBinCount;
      const nyquist = ctx.sampleRate / 2;
      const hzPerBin = nyquist / binCount;

      this.binRanges = VOICE_BAND_RANGES_HZ.map(([lowHz, highHz]) => {
        const startBin = Math.max(1, Math.floor(lowHz / hzPerBin));
        const endBin = Math.min(
          binCount - 1,
          Math.max(startBin + 1, Math.ceil(highHz / hzPerBin))
        );
        return [startBin, endBin];
      });

      this.stream = mediaStream;
      this.audioContext = ctx;
      this.analyser = analyser;
      this.source = source;
      this.freqData = new Uint8Array(new ArrayBuffer(binCount));
      this.noiseFloor = 0.045;
      this.status = 'active';
      onStatusChange?.(this.status);
      return this.status;
    } catch (err) {
      if (sessionId !== this.activeSessionId) {
        return this.status;
      }
      const errorName = err instanceof DOMException ? err.name : '';
      this.status =
        errorName === 'NotAllowedError' ||
        errorName === 'PermissionDeniedError' ||
        errorName === 'SecurityError'
          ? 'denied'
          : 'unsupported';
      onStatusChange?.(this.status);
      return this.status;
    }
  }

  /**
   * Samples live FFT frequency data into the provided reusable frame object
   * with zero per-frame heap allocations.
   */
  public sampleInto(out: VoiceFrequencyFrame): boolean {
    if (
      this.status !== 'active' ||
      !this.analyser ||
      !this.freqData ||
      this.binRanges.length !== SPECTRUM_BAND_COUNT
    ) {
      for (let i = 0; i < SPECTRUM_BAND_COUNT; i++) out.spectrum[i] = 0;
      out.volume = 0;
      out.pitchFactor = 0;
      out.isVoiceDetected = false;
      return false;
    }

    this.analyser.getByteFrequencyData(this.freqData);

    const rawBands = out.spectrum;
    let weightedSum = 0;
    let totalEnergy = 0;
    let maxBand = 0;

    for (let b = 0; b < SPECTRUM_BAND_COUNT; b++) {
      const [startBin, endBin] = this.binRanges[b];
      let sum = 0;
      let peak = 0;
      const count = Math.max(1, endBin - startBin + 1);

      for (let i = startBin; i <= endBin; i++) {
        const v = this.freqData[i] / 255;
        sum += v;
        if (v > peak) peak = v;
      }

      const combined = (sum / count) * 0.64 + peak * 0.36;
      rawBands[b] = combined;
      weightedSum += combined * (b + 1);
      totalEnergy += combined;
      if (combined > maxBand) maxBand = combined;
    }

    const meanEnergy = totalEnergy / SPECTRUM_BAND_COUNT;

    // Gently track ambient room noise only during quiet periods
    if (meanEnergy < this.noiseFloor + 0.028) {
      this.noiseFloor = this.noiseFloor * 0.96 + meanEnergy * 0.04;
    } else {
      this.noiseFloor = Math.max(0.035, this.noiseFloor * 0.996);
    }

    const gate = Math.max(0.055, this.noiseFloor * 1.42 + 0.024);
    const isVoiceDetected = meanEnergy > gate || maxBand > gate * 1.32;

    if (!isVoiceDetected) {
      for (let i = 0; i < SPECTRUM_BAND_COUNT; i++) rawBands[i] = 0;
      out.volume = 0;
      out.pitchFactor = 0;
      out.isVoiceDetected = false;
      return true;
    }

    const centroid =
      totalEnergy > 0.001
        ? (weightedSum / totalEnergy - 1) / (SPECTRUM_BAND_COUNT - 1)
        : 0.35;
    const pitchFactor = Math.max(0, Math.min(1, centroid));
    const pitchLift = 1 + pitchFactor * 0.24;

    let gatedTotal = 0;
    for (let b = 0; b < SPECTRUM_BAND_COUNT; b++) {
      const aboveGate = Math.max(0, rawBands[b] - gate * 0.72);
      const scaled = Math.pow(
        Math.min(
          1,
          (aboveGate / Math.max(0.18, 1 - gate)) *
            BAND_GAIN[b] *
            pitchLift *
            1.44
        ),
        0.88
      );
      rawBands[b] = Math.max(0, Math.min(1, scaled));
      gatedTotal += rawBands[b];
    }

    // Subtle neighbor smoothing (14%) for cohesive, fluid spectral variation across adjacent bars
    const prev0 = rawBands[0];
    const prev1 = rawBands[1];
    const prev2 = rawBands[2];
    const prev3 = rawBands[3];
    const prev4 = rawBands[4];
    const prev5 = rawBands[5];
    const prev6 = rawBands[6];

    rawBands[0] = Math.min(1, prev0 * 0.88 + prev1 * 0.12);
    rawBands[1] = Math.min(1, prev1 * 0.82 + prev0 * 0.09 + prev2 * 0.09);
    rawBands[2] = Math.min(1, prev2 * 0.82 + prev1 * 0.09 + prev3 * 0.09);
    rawBands[3] = Math.min(1, prev3 * 0.82 + prev2 * 0.09 + prev4 * 0.09);
    rawBands[4] = Math.min(1, prev4 * 0.82 + prev3 * 0.09 + prev5 * 0.09);
    rawBands[5] = Math.min(1, prev5 * 0.82 + prev4 * 0.09 + prev6 * 0.09);
    rawBands[6] = Math.min(1, prev6 * 0.88 + prev5 * 0.12);

    out.volume = Math.max(0, Math.min(1, gatedTotal / SPECTRUM_BAND_COUNT));
    out.pitchFactor = pitchFactor;
    out.isVoiceDetected = true;
    return true;
  }

  public stop(): void {
    this.activeSessionId++;
    this.status = 'inactive';

    if (this.source) {
      try {
        this.source.disconnect();
      } catch {
        // ignore
      }
      this.source = null;
    }

    if (this.analyser) {
      try {
        this.analyser.disconnect();
      } catch {
        // ignore
      }
      this.analyser = null;
    }

    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }

    if (this.audioContext) {
      if (this.audioContext.state !== 'closed') {
        void this.audioContext.close().catch(() => {
          // ignore
        });
      }
      this.audioContext = null;
    }

    this.freqData = null;
    this.binRanges = [];
  }
}
