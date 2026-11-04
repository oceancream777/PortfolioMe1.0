// City After Dark — original procedural synthwave. No samples or external services.
// Permission is granted to use this original composition and synth implementation
// with the portfolio, including commercial/public hosting, without music royalties.
export class CityAudio {
  ctx: AudioContext | null = null;
  timer: ReturnType<typeof setInterval> | null = null;
  gain: GainNode | null = null;
  starting = false;
  generation = 0;
  step = 0;
  noise: AudioBuffer | null = null;
  async unlock() {
    this.ctx ||= new AudioContext();
    await this.ctx.resume();
  }
  async start() {
    if (this.timer || this.starting) return;
    this.starting = true;
    const generation = ++this.generation;
    try {
      await this.unlock();
      if (generation !== this.generation) return;
      const ctx = this.ctx!;
      this.gain = ctx.createGain();
      this.gain.gain.value = 0.12;
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -20;
      compressor.ratio.value = 4;
      this.gain.connect(compressor);
      compressor.connect(ctx.destination);
      if (!this.noise) {
        this.noise = ctx.createBuffer(1, ctx.sampleRate * 0.18, ctx.sampleRate);
        const data = this.noise.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      }
      const note = (
        frequency: number,
        duration: number,
        level: number,
        type: OscillatorType = "triangle",
        cutoff = 1800,
      ) => {
        const osc = ctx.createOscillator(),
          amp = ctx.createGain(),
          filter = ctx.createBiquadFilter();
        osc.type = type;
        osc.frequency.value = frequency;
        filter.type = "lowpass";
        filter.frequency.value = cutoff;
        osc.connect(filter);
        filter.connect(amp);
        amp.connect(this.gain!);
        const now = ctx.currentTime;
        amp.gain.setValueAtTime(0.0001, now);
        amp.gain.exponentialRampToValueAtTime(level, now + 0.012);
        amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.onended = () => {
          osc.disconnect();
          filter.disconnect();
          amp.disconnect();
        };
        osc.start(now);
        osc.stop(now + duration + 0.02);
      };
      const noise = (level: number, cutoff: number, duration: number) => {
        const src = ctx.createBufferSource(),
          amp = ctx.createGain(),
          filter = ctx.createBiquadFilter();
        src.buffer = this.noise;
        filter.type = "highpass";
        filter.frequency.value = cutoff;
        src.connect(filter);
        filter.connect(amp);
        amp.connect(this.gain!);
        const now = ctx.currentTime;
        amp.gain.setValueAtTime(level, now);
        amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        src.onended = () => {
          src.disconnect();
          filter.disconnect();
          amp.disconnect();
        };
        src.start(now);
        src.stop(now + duration);
      };
      const tick = () => {
        if (!this.gain) return;
        const step = this.step++ % 64,
          bar = Math.floor(step / 16),
          beat = step % 16,
          root = [55, 43.654, 65.406, 49][bar];
        if (beat % 4 === 0) {
          const kick = ctx.createOscillator(),
            amp = ctx.createGain(),
            now = ctx.currentTime;
          kick.frequency.setValueAtTime(145, now);
          kick.frequency.exponentialRampToValueAtTime(43, now + 0.13);
          amp.gain.setValueAtTime(0.85, now);
          amp.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
          kick.connect(amp);
          amp.connect(this.gain!);
          kick.onended = () => {
            kick.disconnect();
            amp.disconnect();
          };
          kick.start(now);
          kick.stop(now + 0.24);
        }
        if (beat === 4 || beat === 12) noise(0.32, 1100, 0.15);
        if (beat % 2 === 0) noise(0.1, 7000, 0.045);
        if (beat % 2 === 0)
          note(root * (beat === 14 ? 2 : 1), 0.2, 0.34, "sawtooth", 430);
        const degrees = [0, 7, 12, 15, 7, 10, 12, 19];
        note(
          root * 4 * 2 ** (degrees[beat % 8] / 12),
          0.19,
          beat % 2 ? 0.1 : 0.15,
          "triangle",
          2300,
        );
        if (beat === 0)
          for (const semitone of [0, 3, 7])
            note(root * 2 * 2 ** (semitone / 12), 1.95, 0.045, "sine");
      };
      tick();
      this.timer = setInterval(tick, 60000 / 110 / 4);
    } finally {
      this.starting = false;
    }
  }
  stop() {
    this.generation++;
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.gain?.disconnect();
    this.gain = null;
    void this.ctx?.suspend();
  }
}
