import type { Tool } from '../three/scenes';

/* Small synthesised tool sounds, so there are no audio files to download. */

let audio: AudioContext | null = null;

function burst(ctx: AudioContext, at: number, length: number, type: BiquadFilterType, pitch: number, volume: number, attack = 0.004) {
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = pitch;
  filter.Q.value = type === 'bandpass' ? 3 : 0.7;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(volume, at + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start(at);
}

function hum(ctx: AudioContext, at: number, length: number, pitch: number, volume: number) {
  const tone = ctx.createOscillator();
  tone.type = 'sawtooth';
  tone.frequency.value = pitch;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 1400;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(volume, at + 0.04);
  gain.gain.setValueAtTime(volume, at + length - 0.1);
  gain.gain.linearRampToValueAtTime(0, at + length);
  tone.connect(filter).connect(gain).connect(ctx.destination);
  tone.start(at);
  tone.stop(at + length);
}

export function playTool(tool: Tool) {
  try {
    audio ??= new AudioContext();
    void audio.resume();
  } catch {
    return;
  }
  const ctx = audio;
  const now = ctx.currentTime + 0.01;
  if (tool === 'scissors') {
    for (let i = 0; i < 3; i++) {
      burst(ctx, now + i * 0.25, 0.07, 'highpass', 4200, 0.16);
      burst(ctx, now + i * 0.25 + 0.08, 0.04, 'bandpass', 6800, 0.3);
    }
  }
  if (tool === 'dryer') {
    burst(ctx, now, 1.5, 'bandpass', 900, 0.2, 0.25);
    burst(ctx, now, 1.5, 'lowpass', 300, 0.2, 0.25);
  }
  if (tool === 'clippers') {
    hum(ctx, now, 1.2, 118, 0.07);
    burst(ctx, now, 1.2, 'bandpass', 3200, 0.06, 0.04);
  }
  if (tool === 'razor') {
    burst(ctx, now, 0.05, 'bandpass', 5200, 0.25);
    burst(ctx, now + 0.45, 0.4, 'highpass', 5200, 0.07, 0.15);
  }
}
