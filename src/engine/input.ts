// 潮汐引擎 · 输入（键盘 + 触屏虚拟按键）

export type Action = 'up' | 'down' | 'left' | 'right' | 'confirm' | 'cancel';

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
  private held = new Map<Action, number>();
  private edge = new Set<Action>();
  private rep = new Set<Action>();
  /** 任意按键或点击后触发一次，用来解锁浏览器的音频 */
  onFirstGesture: (() => void) | null = null;

  constructor(target: Window) {
    target.addEventListener('keydown', (e) => {
      const a = KEYMAP[e.code];
      if (!a) return;
      e.preventDefault();
      this.gesture();
      if (!e.repeat) this.press(a);
    });
    target.addEventListener('keyup', (e) => {
      const a = KEYMAP[e.code];
      if (a) this.release(a);
    });
    target.addEventListener('blur', () => this.held.clear());
  }

  private gesture() {
    if (this.onFirstGesture) {
      const f = this.onFirstGesture;
      this.onFirstGesture = null;
      f();
    }
  }

  press(a: Action) {
    this.gesture();
    if (!this.held.has(a)) {
      this.held.set(a, 0);
      this.edge.add(a);
      this.rep.add(a);
    }
  }
  release(a: Action) {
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
