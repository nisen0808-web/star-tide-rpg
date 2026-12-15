// 潮汐引擎 · 独立于地图帧率和回合战斗的实时场景
import { W, H, MAX_FRAME_DELTA, type Game, type Scene } from './game';
import type { Bindings, CombatButton } from './input';

export type ActionResult<R extends string = 'win' | 'lose'> = R | 'escape' | 'aborted';
export interface ActionControls {
  /** 只在按下后的第一个逻辑步为真，长按不会反复触发。 */
  pressed(key: CombatButton): boolean;
  down(key: CombatButton): boolean;
}
export interface ActionController<R extends string = 'win' | 'lose'> {
  /** dt 为固定秒数。返回结果结束本次战斗，未结束时无返回值。 */
  step(dt: number, input: ActionControls): R | void;
  /** alpha 为本逻辑步与下一个逻辑步之间的插值系数。 */
  draw(ctx: CanvasRenderingContext2D, alpha: number): void;
  /** 暂停、失焦或盖上对话框时取消蓄力等未完成的手势。 */
  suspend?(): void;
  dispose?(): void;
}
export interface ActionOptions {
  /** 默认 60 Hz，支持 30 到 240 Hz。 */
  hz?: number;
  canEscape?: boolean;
  /** 控制器自行绘制的暂停按钮，坐标使用 1280×720 的逻辑画面。 */
  pauseButton?: { x: number; y: number; w: number; h: number };
  /** 使用 KeyboardEvent.code 局部覆盖键位。 */
  keys?: Bindings;
}

const KEYS: Bindings = {
  ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down',
  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
  KeyJ: 'attack', KeyK: 'heavy', KeyL: 'skill', KeyQ: 'ultimate', KeyR: 'guard',
  Space: 'dodge', ShiftLeft: 'sprint', ShiftRight: 'sprint', KeyI: 'jump', KeyE: 'interact',
  Enter: 'confirm', NumpadEnter: 'confirm', KeyZ: 'confirm',
  KeyX: 'cancel', Backspace: 'cancel', Escape: 'pause', KeyP: 'pause',
};
const BUTTONS: CombatButton[] = [
  'left', 'right', 'up', 'down', 'attack', 'heavy', 'skill', 'ultimate',
  'dodge', 'guard', 'jump', 'sprint', 'interact',
];

/** 用 runAction 或 ScriptAPI.action 创建，阻止重复事件同时接管输入。 */
class ActionScene<R extends string> implements Scene, ActionControls {
  readonly opaque = true;
  readonly ownsPlayTime = true;
  readonly bindings: Bindings;
  readonly result: Promise<ActionResult<R>>;
  private resolve!: (r: ActionResult<R>) => void;
  private reject!: (error: unknown) => void;
  private outcome: ActionResult<R> = 'aborted';
  private disposed = false;
  private paused = false;
  private pending = new Set<CombatButton>();
  private dt: number;
  private accumulator = 0;

  constructor(
    private game: Game,
    private controller: ActionController<R>,
    private options: ActionOptions,
  ) {
    this.bindings = { ...KEYS, ...options.keys };
    const hz = options.hz ?? 60;
    this.dt = 1 / (Number.isFinite(hz) ? Math.max(30, Math.min(240, hz)) : 60);
    this.result = new Promise((resolve, reject) => {
      this.resolve = resolve;
      this.reject = reject;
    });
  }

  down(key: CombatButton) {
    const input = this.game.input;
    return input.down(key) || (key === 'attack' && input.down('confirm'))
      || (key === 'dodge' && input.down('cancel'));
  }
  pressed(key: CombatButton) {
    return this.pending.has(key);
  }

  onTap(x: number, y: number) {
    const b = this.options.pauseButton;
    if (!b || this.paused || x < b.x || y < b.y || x >= b.x + b.w || y >= b.y + b.h) return false;
    this.game.input.tap('pause');
    return true;
  }

  onSuspend(reason: 'cover' | 'blur') {
    this.accumulator = 0;
    this.pending.clear();
    this.game.input.clear();
    if (this.paused || this.disposed) return;
    this.paused = reason === 'blur';
    try {
      this.controller.suspend?.();
    } catch (error) {
      this.fail(error);
    }
  }
  onRemove() {
    if (this.disposed) return;
    this.disposed = true;
    this.pending.clear();
    try {
      this.controller.dispose?.();
      this.resolve(this.outcome);
    } catch (error) {
      this.reject(error);
    }
  }
  // 交还给 await 的脚本处理，防止单个控制器的异常截断整个游戏的帧循环。
  private fail(error: unknown) {
    this.reject(error);
    this.game.pop(this);
  }
  private finish(result: ActionResult<R>) {
    this.outcome = result;
    this.game.pop(this);
  }

  update(elapsed: number) {
    if (this.disposed) return;
    const input = this.game.input;
    if (this.paused) {
      if (input.pressed('cancel') && this.options.canEscape !== false) this.finish('escape');
      else if (input.pressed('pause') || input.pressed('confirm')) {
        input.clear();
        this.paused = false;
      }
      return;
    }
    if (input.pressed('pause')) {
      this.onSuspend('blur');
      return;
    }
    // 高频渲染有时一帧也分不到逻辑步，必须保留这期间的短按。
    for (const k of BUTTONS) if (input.pressed(k)) this.pending.add(k);
    if (input.pressed('confirm')) this.pending.add('attack');
    if (input.pressed('cancel')) this.pending.add('dodge');
    if (!(elapsed > 0)) return;
    this.accumulator += Math.min(elapsed, MAX_FRAME_DELTA);
    while (this.accumulator + 1e-10 >= this.dt && this.game.top === this && !this.paused) {
      this.accumulator = Math.max(0, this.accumulator - this.dt);
      this.game.state.playTime += this.dt;
      let result: R | void;
      try {
        result = this.controller.step(this.dt, this);
      } catch (error) {
        this.fail(error);
        return;
      }
      this.pending.clear();
      if (result !== undefined) {
        this.finish(result);
        return;
      }
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    try {
      this.controller.draw(ctx, this.accumulator / this.dt);
    } catch (error) {
      this.fail(error);
      return;
    } finally {
      ctx.restore();
    }
    if (!this.paused) return;
    ctx.fillStyle = 'rgba(4, 12, 26, .78)';
    ctx.fillRect(0, 0, W, H);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff5d9';
    ctx.font = 'bold 44px "Microsoft YaHei", sans-serif';
    ctx.fillText('战斗暂停', W / 2, H / 2 - 20);
    ctx.fillStyle = '#86e1f7';
    ctx.font = '24px "Microsoft YaHei", sans-serif';
    const exit = this.options.canEscape === false ? '' : '　　 X / 取消键  撤退';
    ctx.fillText('Enter / 确认键  继续' + exit, W / 2, H / 2 + 40);
  }
}

const starting = new WeakSet<Game>();

/** 也可脱离地图脚本使用。中途切回标题或被强制移出时返回 aborted。 */
export async function runAction<R extends string = 'win' | 'lose'>(
  game: Game, create: () => ActionController<R>, options: ActionOptions = {},
): Promise<ActionResult<R>> {
  if (starting.has(game) || game.scenes.some((s) => s instanceof ActionScene)) return 'aborted';
  starting.add(game);
  try {
    const owner = game.top;
    const scene = new ActionScene(game, create(), options);
    if (game.top !== owner) scene.onRemove();
    else {
      game.push(scene);
      if (document.hidden) scene.onSuspend('blur');
    }
    return scene.result;
  } finally {
    starting.delete(game);
  }
}
