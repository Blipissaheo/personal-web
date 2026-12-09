type Layer = 'night' | 'ocean' | 'deep' | 'garden';

const LAYER_LEVEL: Record<Layer, number> = { night: 0.3, ocean: 0.45, deep: 0.35, garden: 0.22 };
const MASTER_LEVEL = 0.8;

interface LayerRange {
  fadeInStart: number;
  fullAt: number;
  fadeOutStart: number;
  fadeOutEnd: number;
}

const LAYER_RANGES: Record<Layer, LayerRange> = {
  night: { fadeInStart: -1, fullAt: -0.5, fadeOutStart: 0.25, fadeOutEnd: 0.4 },
  ocean: { fadeInStart: 0.1, fullAt: 0.22, fadeOutStart: 0.36, fadeOutEnd: 0.5 },
  deep: { fadeInStart: 0.36, fullAt: 0.5, fadeOutStart: 0.7, fadeOutEnd: 0.82 },
  garden: { fadeInStart: 0.7, fullAt: 0.85, fadeOutStart: 1.1, fadeOutEnd: 1.2 },
};

function layerWeight(progress: number, range: LayerRange): number {
  if (progress <= range.fadeInStart) return 0;
  if (progress < range.fullAt) return (progress - range.fadeInStart) / (range.fullAt - range.fadeInStart);
  if (progress <= range.fadeOutStart) return 1;
  if (progress < range.fadeOutEnd) return 1 - (progress - range.fadeOutStart) / (range.fadeOutEnd - range.fadeOutStart);
  return 0;
}

function createNoiseBuffer(ctx: AudioContext, brown: boolean): AudioBuffer {
  const length = ctx.sampleRate * 4;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    if (brown) {
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.5;
    } else {
      data[i] = white * 0.5;
    }
  }
  return buffer;
}

function loopSource(ctx: AudioContext, buffer: AudioBuffer): AudioBufferSourceNode {
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  return source;
}

function lfo(ctx: AudioContext, frequency: number, depth: number, target: AudioParam): void {
  const oscillator = ctx.createOscillator();
  const scale = ctx.createGain();
  oscillator.frequency.value = frequency;
  scale.gain.value = depth;
  oscillator.connect(scale);
  scale.connect(target);
  oscillator.start();
}

export class AmbienceEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private layers: Partial<Record<Layer, GainNode>> = {};
  private suspendTimer: number | null = null;

  setEnabled(enabled: boolean): void {
    if (enabled) {
      this.start();
      return;
    }
    this.fadeOut();
  }

  setScene(progress: number): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    (Object.keys(this.layers) as Layer[]).forEach((layer) => {
      const gain = this.layers[layer];
      if (!gain) return;
      const target = layerWeight(progress, LAYER_RANGES[layer]) * LAYER_LEVEL[layer];
      gain.gain.setTargetAtTime(target, now, 1.4);
    });
  }

  dispose(): void {
    if (this.suspendTimer !== null) window.clearTimeout(this.suspendTimer);
    this.ctx?.close();
    this.ctx = null;
    this.master = null;
    this.layers = {};
  }

  private start(): void {
    if (this.suspendTimer !== null) {
      window.clearTimeout(this.suspendTimer);
      this.suspendTimer = null;
    }
    if (!this.ctx) this.build();
    if (!this.ctx || !this.master) return;
    void this.ctx.resume().catch(() => undefined);
    this.master.gain.setTargetAtTime(MASTER_LEVEL, this.ctx.currentTime, 0.6);
  }

  private fadeOut(): void {
    if (!this.ctx || !this.master) return;
    const ctx = this.ctx;
    this.master.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
    this.suspendTimer = window.setTimeout(() => {
      void ctx.suspend();
      this.suspendTimer = null;
    }, 1600);
  }

  private build(): void {
    const AudioContextClass = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const brown = loopSource(ctx, createNoiseBuffer(ctx, true));
    const white = loopSource(ctx, createNoiseBuffer(ctx, false));

    const nightFilter = ctx.createBiquadFilter();
    nightFilter.type = 'bandpass';
    nightFilter.frequency.value = 900;
    nightFilter.Q.value = 0.4;
    lfo(ctx, 0.05, 260, nightFilter.frequency);
    const nightGain = ctx.createGain();
    nightGain.gain.value = 0;
    white.connect(nightFilter).connect(nightGain).connect(master);

    const oceanFilter = ctx.createBiquadFilter();
    oceanFilter.type = 'lowpass';
    oceanFilter.frequency.value = 520;
    const oceanGain = ctx.createGain();
    oceanGain.gain.value = 0;
    brown.connect(oceanFilter).connect(oceanGain).connect(master);
    lfo(ctx, 0.09, 0.12, oceanGain.gain);

    const deepGain = ctx.createGain();
    deepGain.gain.value = 0;
    deepGain.connect(master);
    [55, 82.4].forEach((frequency) => {
      const oscillator = ctx.createOscillator();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      oscillator.connect(deepGain);
      oscillator.start();
    });
    lfo(ctx, 0.15, 0.04, deepGain.gain);

    const gardenGain = ctx.createGain();
    gardenGain.gain.value = 0;
    gardenGain.connect(master);
    [220, 329.6, 440].forEach((frequency) => {
      const oscillator = ctx.createOscillator();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      const tone = ctx.createGain();
      tone.gain.value = 0.25;
      oscillator.connect(tone).connect(gardenGain);
      oscillator.start();
      lfo(ctx, 0.07 + frequency * 0.0001, 1.5, oscillator.frequency);
    });

    brown.start();
    white.start();

    this.ctx = ctx;
    this.master = master;
    this.layers = { night: nightGain, ocean: oceanGain, deep: deepGain, garden: gardenGain };
  }
}
