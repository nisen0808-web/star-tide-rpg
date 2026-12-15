// 潮汐引擎 · 音频（WebAudio 实时合成，不依赖任何音频文件）

import type { TrackDef } from './types';

const SEMI: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

interface Note {
  freq: number; // 0 表示休止
  beats: number;
}

/** 记谱：用空格分隔，"C4" 一拍，"E4:2" 两拍，"-:0.5" 半拍休止，升降号写 C#4 / Eb4 */
function parseNotes(src: string, octaveShift = 0): Note[] {
  const out: Note[] = [];
  for (const tok of src.trim().split(/\s+/)) {
    if (!tok) continue;
    const [name, len] = tok.split(':');
    const beats = len ? parseFloat(len) : 1;
    if (!Number.isFinite(beats) || beats <= 0) continue;
    if (name === '-') {
      out.push({ freq: 0, beats });
      continue;
    }
    const m = /^([A-G])([#b]?)(\d)$/.exec(name);
    if (!m) continue;
    let semi = SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
    semi += (parseInt(m[3], 10) + octaveShift - 4) * 12 - 9; // 相对 A4
    out.push({ freq: 440 * Math.pow(2, semi / 12), beats });
  }
  return out;
}

interface Voice {
  notes: { freq: number; offset: number; duration: number }[];
  idx: number;
  start: number;
  cycle: number;
  wave: OscillatorType;
  vol: number;
}

const LOOKAHEAD = 0.4;
const MAX_NOTES_PER_TICK = 32;

/** 休止符只占时间。按声部预计算起音时间，切回页面时可以直接跳到下一拍。 */
function prepareVoice(v: TrackDef['voices'][number], beat: number, start: number): Voice {
  const notes: Voice['notes'] = [];
  let cycle = 0;
  for (const n of parseNotes(v.notes, v.octave ?? 0)) {
    const duration = n.beats * beat;
    if (!Number.isFinite(duration) || duration <= 0) continue;
    if (n.freq > 0) notes.push({ freq: n.freq, offset: cycle, duration });
    cycle += duration;
  }
  return { notes, idx: 0, start, cycle, wave: v.wave, vol: v.vol };
}

interface MusicBus {
  output: GainNode;
  notes: Set<OscillatorNode>;
}

export class AudioSys {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private bus: MusicBus | null = null;
  private sfxGain: GainNode | null = null;
  private voices: Voice[] = [];
  private timer: number | null = null;
  private track: TrackDef | null = null;
  private pending: string | null = null;
  current = '';
  musicVolume = 0.55;
  sfxVolume = 0.7;
  muted = false;

  constructor(private tracks: Record<string, TrackDef>) {}

  /** 浏览器要求用户操作后才能出声，系统挂起后下次手势可以重试。 */
  unlock() {
    if (this.ctx) {
      this.resume();
      return;
    }
    try {
      const AC: typeof AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.9;
      const comp = this.ctx.createDynamicsCompressor();
      this.master.connect(comp);
      comp.connect(this.ctx.destination);
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.musicVolume;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 3200;
      this.musicGain.connect(lp);
      lp.connect(this.master);
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxVolume;
      this.sfxGain.connect(this.master);
      this.resume();
      if (this.pending) {
        const p = this.pending;
        this.pending = null;
        this.current = '';
        this.playMusic(p);
      }
    } catch {
      this.ctx = null;
    }
  }

  private resume() {
    const ctx = this.ctx;
    if (ctx && ctx.state !== 'running' && ctx.state !== 'closed') {
      void ctx.resume().catch(() => { /* 本次手势不被接受时等待下一次。 */ });
    }
  }

  setMusicVolume(v: number) {
    this.musicVolume = v;
    if (this.musicGain && this.ctx) this.musicGain.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05);
  }
  setSfxVolume(v: number) {
    this.sfxVolume = v;
    if (this.sfxGain && this.ctx) this.sfxGain.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05);
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.9, this.ctx.currentTime, 0.05);
  }

  playMusic(id: string) {
    if (id === this.current) return;
    this.current = id;
    if (!this.ctx) {
      this.pending = id;
      return;
    }
    this.stopVoices();
    const tr = this.tracks[id];
    if (!tr || !Number.isFinite(tr.bpm) || tr.bpm <= 0) return;
    // 音乐总线只控制用户音量。每首曲子的淡出和音符调度互相独立。
    this.bus = { output: this.ctx.createGain(), notes: new Set() };
    this.bus.output.connect(this.musicGain!);
    this.track = tr;
    const start = this.ctx.currentTime + 0.2;
    this.voices = tr.voices.map(v => prepareVoice(v, 60 / tr.bpm, start));
    this.timer = window.setInterval(() => this.schedule(), 60);
    this.schedule();
  }

  stopMusic() {
    this.current = '';
    this.pending = null;
    this.stopVoices();
  }

  private stopVoices() {
    if (this.timer !== null) window.clearInterval(this.timer);
    this.timer = null;
    this.voices = [];
    this.track = null;
    const old = this.bus;
    this.bus = null;
    if (this.ctx && old) {
      const t = this.ctx.currentTime;
      old.output.gain.setValueAtTime(1, t);
      old.output.gain.linearRampToValueAtTime(0, t + 0.04);
      // 已排期但还未开始的音符也会取消。最后一个 ended 回调负责断开旧总线。
      for (const note of old.notes) note.stop(t + 0.04);
      if (!old.notes.size) old.output.disconnect();
    }
  }

  private schedule() {
    const bus = this.bus;
    if (!this.ctx || !this.track || !bus) return;
    const now = this.ctx.currentTime;
    const horizon = now + LOOKAHEAD;
    for (const v of this.voices) {
      if (!v.notes.length) continue;
      if (v.start + v.cycle <= now) {
        if (!this.track.loop) continue;
        v.start += Math.floor((now - v.start) / v.cycle) * v.cycle;
        v.idx = 0;
      }
      // 只在尚未排期的区间二分查找。已经过去的音符不能同时从现在起音。
      if (v.idx < v.notes.length && v.start + v.notes[v.idx].offset < now) {
        let end = v.notes.length;
        while (v.idx < end) {
          const mid = Math.floor((v.idx + end) / 2);
          if (v.start + v.notes[mid].offset < now) v.idx = mid + 1;
          else end = mid;
        }
      }
      // 即使传入了异常密集的乐谱，每次调度新建的节点数也有上限。
      for (let i = 0; i < MAX_NOTES_PER_TICK; i++) {
        if (v.idx >= v.notes.length) {
          if (!this.track.loop) break;
          v.idx = 0;
          v.start += v.cycle;
        }
        const n = v.notes[v.idx];
        const at = v.start + n.offset;
        if (at >= horizon) break;
        v.idx++;
        if (at < now) continue;
        const o = this.tone(n.freq, at, n.duration, v.wave, v.vol, bus.output);
        bus.notes.add(o);
        o.onended = () => {
          bus.notes.delete(o);
          if (this.bus !== bus && !bus.notes.size) bus.output.disconnect();
        };
      }
    }
  }

  private tone(freq: number, at: number, dur: number, wave: OscillatorType, vol: number, dest: AudioNode, slideTo?: number) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = wave;
    o.frequency.setValueAtTime(freq, at);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), at + dur);
    const a = Math.min(0.015, dur * 0.2);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(vol, at + a);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, vol * 0.45), at + dur * 0.7);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur * 0.98);
    o.connect(g);
    g.connect(dest);
    o.start(at);
    o.stop(at + dur + 0.02);
    return o;
  }

  private noise(at: number, dur: number, vol: number, freq: number) {
    const ctx = this.ctx!;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = freq;
    f.Q.value = 0.8;
    const g = ctx.createGain();
    g.gain.value = vol;
    src.connect(f);
    f.connect(g);
    g.connect(this.sfxGain!);
    src.start(at);
  }

  sfx(name: string) {
    if (!this.ctx || !this.sfxGain) return;
    const t = this.ctx.currentTime + 0.005;
    const d = this.sfxGain;
    switch (name) {
      case 'cursor':
        this.tone(880, t, 0.05, 'triangle', 0.18, d);
        break;
      case 'confirm':
        this.tone(660, t, 0.06, 'triangle', 0.22, d);
        this.tone(990, t + 0.06, 0.1, 'triangle', 0.22, d);
        break;
      case 'cancel':
        this.tone(520, t, 0.07, 'triangle', 0.2, d, 330);
        break;
      case 'error':
        this.tone(160, t, 0.14, 'square', 0.12, d);
        break;
      case 'text':
        this.tone(1250, t, 0.018, 'sine', 0.05, d);
        break;
      case 'hit':
        this.noise(t, 0.13, 0.5, 900);
        this.tone(180, t, 0.1, 'square', 0.14, d, 70);
        break;
      case 'crit':
        this.noise(t, 0.2, 0.7, 1500);
        this.tone(320, t, 0.18, 'sawtooth', 0.16, d, 60);
        break;
      case 'slash':
        this.noise(t, 0.16, 0.45, 3200);
        break;
      case 'frost':
        for (let i = 0; i < 5; i++) this.tone(1400 + i * 260, t + i * 0.04, 0.12, 'sine', 0.12, d);
        break;
      case 'volt':
        for (let i = 0; i < 6; i++) this.tone(300 + Math.random() * 1400, t + i * 0.03, 0.04, 'sawtooth', 0.11, d);
        this.noise(t, 0.2, 0.3, 2400);
        break;
      case 'tide':
        this.noise(t, 0.45, 0.45, 600);
        this.tone(240, t, 0.4, 'sine', 0.12, d, 520);
        break;
      case 'flame':
        this.noise(t, 0.4, 0.5, 400);
        break;
      case 'heal':
        [523, 659, 784, 1047].forEach((f, i) => this.tone(f, t + i * 0.07, 0.16, 'sine', 0.16, d));
        break;
      case 'buff':
        this.tone(440, t, 0.3, 'triangle', 0.16, d, 880);
        break;
      case 'debuff':
        this.tone(520, t, 0.3, 'triangle', 0.16, d, 200);
        break;
      case 'combo':
        [392, 523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, t + i * 0.05, 0.22, 'triangle', 0.16, d));
        this.noise(t + 0.3, 0.5, 0.5, 1800);
        break;
      case 'encounter':
        for (let i = 0; i < 6; i++) this.tone(300 + i * 120, t + i * 0.06, 0.07, 'square', 0.1, d);
        break;
      case 'levelup':
        [523, 659, 784, 1047, 784, 1047].forEach((f, i) => this.tone(f, t + i * 0.09, 0.14, 'square', 0.1, d));
        break;
      case 'item':
        this.tone(784, t, 0.08, 'triangle', 0.18, d);
        this.tone(1175, t + 0.08, 0.16, 'triangle', 0.18, d);
        break;
      case 'chest':
        this.noise(t, 0.1, 0.3, 500);
        [659, 831, 988, 1319].forEach((f, i) => this.tone(f, t + 0.1 + i * 0.07, 0.16, 'triangle', 0.16, d));
        break;
      case 'save':
        [784, 988, 1175].forEach((f, i) => this.tone(f, t + i * 0.1, 0.25, 'sine', 0.16, d));
        break;
      case 'buy':
        this.tone(1568, t, 0.05, 'square', 0.08, d);
        this.tone(2093, t + 0.06, 0.12, 'square', 0.08, d);
        break;
      case 'bell':
        [196, 392, 588, 784].forEach((f, i) => this.tone(f, t, 2.2 - i * 0.3, 'sine', 0.2 / (i + 1), d));
        break;
      case 'switch':
        this.noise(t, 0.08, 0.5, 300);
        this.tone(110, t + 0.05, 0.3, 'square', 0.1, d, 60);
        break;
      case 'defeat':
        this.noise(t, 0.5, 0.4, 300);
        this.tone(220, t, 0.5, 'sawtooth', 0.12, d, 40);
        break;
      case 'escape':
        this.noise(t, 0.3, 0.3, 2000);
        break;
    }
  }
}
