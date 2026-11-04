// Original procedural harmony. No recordings, licensed melodies, or network services.
export class CityAudio {
  ctx: AudioContext | null = null;
  timer: ReturnType<typeof setInterval> | null = null;
  gain: GainNode | null = null;
  async start() {
    if (this.timer) return;
    this.ctx ||= new AudioContext();
    await this.ctx.resume();
    this.gain = this.ctx.createGain();
    this.gain.gain.value = 0.075;
    this.gain.connect(this.ctx.destination);
    let step = 0;
    const tick = () => {
      if (!this.ctx || !this.gain) return;
      const chords = [
        [130.81, 164.81, 196, 246.94],
        [146.83, 174.61, 220, 261.63],
        [123.47, 155.56, 185, 233.08],
        [98, 146.83, 174.61, 220],
      ];
      const chord = chords[Math.floor(step / 8) % 4];
      const freq = chord[step % 4] * (step % 2 ? 2 : 1);
      const osc = this.ctx.createOscillator(),
        env = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      const t = this.ctx.currentTime;
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(0.7, t + 0.01);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
      osc.connect(env);
      env.connect(this.gain);
      osc.start(t);
      osc.stop(t + 0.4);
      step++;
    };
    tick();
    this.timer = setInterval(tick, 280);
  }
  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.gain?.disconnect();
    this.ctx?.suspend();
  }
}
