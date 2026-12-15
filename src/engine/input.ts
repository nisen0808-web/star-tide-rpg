// 潮汐引擎 · 输入（键盘 + 触屏虚拟按键）

export type Direction = 'up' | 'down' | 'left' | 'right';
export type CombatButton = Direction | 'attack' | 'heavy' | 'skill' | 'ultimate' | 'dodge'
  | 'guard' | 'jump' | 'sprint' | 'interact';
export type Action = CombatButton | 'confirm' | 'cancel' | 'pause';
export type Bindings = Readonly<Record<string, Action>>;

const KEYMAP: Record<string, Action> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  KeyW: 'up',
  KeyS: 'down',
  KeyA: 'left',
  KeyD: 'right',
  KeyZ: 'confirm',
  Enter: 'confirm',
  Space: 'confirm',
  KeyJ: 'confirm',
  KeyX: 'cancel',
  Escape: 'cancel',
  KeyK: 'cancel',
  Backspace: 'cancel',
};

export class Input {
  private map: Bindings = KEYMAP;
  private sources = new Map<string, Action>();
  private held = new Map<Action, number>();
  private edge = new Set<Action>();
  private rep = new Set<Action>();
  /** 首次游戏输入，兼容一次性初始化。 */
  onFirstGesture: (() => void) | null = null;
  /** 真实用户手势。音频被系统再次挂起时仍需要这个机会恢复。 */
  onGesture: (() => void) | null = null;

  constructor(target: Window) {
    // 捕获阶段也能收到由场景 onTap 或触屏控件消费的点击。
    target.addEventListener('pointerdown', () => this.onGesture?.(), true);
    target.addEventListener('pointerup', (e) => {
      if (e.pointerType === 'touch') this.onGesture?.();
    }, true);
    target.addEventListener('keydown', (e) => {
      if (e.metaKey || e.altKey || e.ctrlKey) return;
      if (!e.repeat) this.onGesture?.();
      const a = this.map[e.code];
      if (!a) return;
      e.preventDefault();
      if (!e.repeat) this.press(a, e.code);
    });
    target.addEventListener('keyup', (e) => {
      const a = this.sources.get(e.code);
      if (a) this.release(a, e.code);
    });
    target.addEventListener('blur', () => this.clear());
  }

  /** 不把确认剧情的按键带入战斗，也不把格挡或攻击带回菜单。 */
  useBindings(map: Bindings = KEYMAP) {
    if (this.map === map) return;
    this.clear();
    this.map = map;
  }
  clear() {
    this.sources.clear();
    this.held.clear();
    this.endFrame();
  }

  private gesture() {
    if (this.onFirstGesture) {
      const f = this.onFirstGesture;
      this.onFirstGesture = null;
      f();
    }
  }

  press(a: Action, source = 'pad:' + a) {
    this.gesture();
    this.sources.set(source, a);
    if (!this.held.has(a)) {
      this.held.set(a, 0);
      this.edge.add(a);
      this.rep.add(a);
    }
  }
  release(a: Action, source = 'pad:' + a) {
    this.sources.delete(source);
    for (const held of this.sources.values()) if (held === a) return;
    this.held.delete(a);
  }
  /** 点一下（触屏点画面 = 确认） */
  tap(a: Action) {
    this.gesture();
    this.edge.add(a);
    this.rep.add(a);
  }

  /** 这一帧刚按下 */
  pressed(a: Action): boolean {
    return this.edge.has(a);
  }
  /** 正按着 */
  down(a: Action): boolean {
    return this.held.has(a);
  }
  /** 刚按下，或长按时的连发（菜单移动光标用） */
  repeat(a: Action): boolean {
    return this.rep.has(a);
  }

  /** 每帧开头调用：累计长按时间并生成连发 */
  update(dt: number) {
    for (const [a, t] of this.held) {
      const nt = t + dt;
      if (t >= 0.32 && Math.floor((nt - 0.32) / 0.08) > Math.floor((t - 0.32) / 0.08)) this.rep.add(a);
      this.held.set(a, nt);
    }
  }
  /** 每帧结尾调用 */
  endFrame() {
    this.edge.clear();
    this.rep.clear();
  }
}

