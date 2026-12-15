// 潮汐引擎 · 主循环与场景栈

import { Input, type Bindings } from './input';
import { AudioSys } from './audio';
import { GameState, loadSettings, resolveSystem, resolveTerms, type Settings } from './state';
import type { GameDef, SystemDef, Terms } from './types';
import { clamp, easeInOut, Rng } from './util';

export const W = 1280;
export const H = 720;
export const TILE = 48;
/** 允许前台低帧率补帧，但不无限补算长时间阻塞。 */
export const MAX_FRAME_DELTA = 0.25;
/** 缓存美术的超采样倍率：逻辑 48px 的图块实际按 96px 绘制 */
export const ART_SCALE = 2;

export interface Scene {
  update(dt: number): void;
  /** 被覆盖时只推进背景表现，不读取输入或触发新事件。 */
  updateCovered?(dt: number): void;
  /** 自行按逻辑步计时的场景，地图无需再累计这一帧。 */
  readonly ownsPlayTime?: boolean;
  draw(ctx: CanvasRenderingContext2D): void;
  /** 仅在栈顶时生效。不指定时沿用原地图键位。 */
  readonly bindings?: Bindings;
  /** 点击以逻辑分辨率传递，消费后不再触发默认确认。 */
  onTap?(x: number, y: number): boolean;
  onSuspend?(reason: 'cover' | 'blur'): void;
  onRemove?(): void;
  /** 不透明场景会挡住下面所有场景，下面的就不用画了 */
  opaque?: boolean;
}

interface Timer {
  t: number;
  dur: number;
  fn?: (k: number) => void;
  resolve: () => void;
}

export class Game {
  readonly canvas: HTMLCanvasElement;
  readonly ctx: CanvasRenderingContext2D;
  readonly input: Input;
  readonly audio: AudioSys;
  readonly rng = new Rng();
  readonly terms: Terms;
  readonly system: SystemDef;
  settings: Settings;
  state = new GameState();
  scenes: Scene[] = [];
  /** 全局时钟（秒），动画都读它 */
  time = 0;
  /** 调试用：整体加速 */
  timeScale = 1;
  fade = 0;
  fadeColor = '#000';
  private timers: Timer[] = [];
  private last = 0;
  private pixelScale = 1;

  constructor(
    public def: GameDef,
    private mount: HTMLElement,
  ) {
    this.canvas = document.createElement('canvas');
    this.canvas.style.display = 'block';
    mount.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d')!;
    this.input = new Input(window);
    const blur = () => {
      this.input.clear();
      this.top?.onSuspend?.('blur');
    };
    window.addEventListener('blur', blur);
    document.addEventListener('visibilitychange', () => {
      // 浏览器在后台可能停止发帧，重新可见时从当前时刻算起。
      this.last = performance.now();
      if (document.hidden) blur();
    });
    this.terms = resolveTerms(def);
    this.system = resolveSystem(def);
    this.settings = loadSettings(def);
    this.audio = new AudioSys(def.music);
    this.audio.musicVolume = this.settings.music;
    this.audio.sfxVolume = this.settings.sfx;
    this.input.onGesture = () => this.audio.unlock();
    this.canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (e.button !== 0) return;
      if (this.top?.onTap) {
        const r = this.canvas.getBoundingClientRect();
        if (this.top.onTap((e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height)) return;
      }
      this.input.tap('confirm');
    });
    this.canvas.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      this.input.tap('cancel');
    });
    window.addEventListener('resize', () => this.resize());
    this.resize();
  }

  get art() {
    return this.def.art;
  }

  resize() {
    const dpr = window.devicePixelRatio || 1;
    const cw = this.mount.clientWidth || W;
    const ch = this.mount.clientHeight || H;
    const s = Math.min(cw / W, ch / H);
    this.canvas.style.width = `${Math.floor(W * s)}px`;
    this.canvas.style.height = `${Math.floor(H * s)}px`;
    this.pixelScale = clamp(s * dpr, 1, 3);
    this.canvas.width = Math.round(W * this.pixelScale);
    this.canvas.height = Math.round(H * this.pixelScale);
  }

  start() {
    this.last = performance.now();
    const loop = (now: number) => {
      const dt = clamp((now - this.last) / 1000, 0, MAX_FRAME_DELTA) * this.timeScale;
      this.last = now;
      if (!document.hidden) this.tick(dt);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /** 推进一帧。测试时也可以直接手动调用 */
  tick(dt: number) {
    this.time += dt;
    this.input.update(dt);
    // 计时器与补间
    for (const tm of [...this.timers]) {
      tm.t += dt;
      const k = tm.dur <= 0 ? 1 : clamp(tm.t / tm.dur, 0, 1);
      tm.fn?.(k);
      if (k >= 1) {
        this.timers.splice(this.timers.indexOf(tm), 1);
        tm.resolve();
      }
    }
    for (let i = 0; i < this.scenes.length - 1; i++) this.scenes[i].updateCovered?.(dt);
    this.top?.update(dt);
    this.input.endFrame();
    this.render();
  }

  private render() {
    const ctx = this.ctx;
    ctx.setTransform(this.pixelScale, 0, 0, this.pixelScale, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#05070d';
    ctx.fillRect(0, 0, W, H);
    let first = 0;
    for (let i = this.scenes.length - 1; i >= 0; i--)
      if (this.scenes[i].opaque) {
        first = i;
        break;
      }
    for (let i = first; i < this.scenes.length; i++) {
      ctx.save();
      this.scenes[i].draw(ctx);
      ctx.restore();
    }
    if (this.fade > 0) {
      ctx.globalAlpha = clamp(this.fade, 0, 1);
      ctx.fillStyle = this.fadeColor;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }
  }

  get top(): Scene | undefined {
    return this.scenes[this.scenes.length - 1];
  }
  push(s: Scene) {
    this.top?.onSuspend?.('cover');
    this.scenes.push(s);
    this.input.useBindings(s.bindings);
  }
  pop(s?: Scene) {
    const i = s ? this.scenes.lastIndexOf(s) : this.scenes.length - 1;
    if (i < 0) return;
    const [removed] = this.scenes.splice(i, 1);
    this.input.useBindings(this.top?.bindings);
    removed.onRemove?.();
  }
  /** 清空场景栈，换成一个新场景 */
  reset(s: Scene) {
    const old = this.scenes;
    this.scenes = [s];
    this.input.useBindings(s.bindings);
    for (let i = old.length - 1; i >= 0; i--) if (old[i] !== s) old[i].onRemove?.();
  }

  wait(sec: number): Promise<void> {
    return new Promise((resolve) => this.timers.push({ t: 0, dur: sec, resolve }));
  }
  /** 补间：fn 每帧收到 0→1 的进度 */
  tween(sec: number, fn: (k: number) => void): Promise<void> {
    return new Promise((resolve) => this.timers.push({ t: 0, dur: sec, fn, resolve }));
  }
  async fadeOut(sec = 0.35, color = '#000') {
    this.fadeColor = color;
    const from = this.fade;
    await this.tween(sec, (k) => (this.fade = from + (1 - from) * easeInOut(k)));
  }
  async fadeIn(sec = 0.35) {
    const from = this.fade;
    await this.tween(sec, (k) => (this.fade = from * (1 - easeInOut(k))));
  }
}

