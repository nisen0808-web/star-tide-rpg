// 潮汐引擎 · 界面基础件（中文排版、窗口、列表、对话框）

import type { Game, Scene } from './game';
import { W, H } from './game';
import { clamp, roundRect } from './util';

export const FONT = '"Noto Sans SC","PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC","Source Han Sans SC",sans-serif';
export const COL = {
  text: '#eef6ff',
  dim: '#8fa3c0',
  accent: '#7fe9ff',
  gold: '#ffd97a',
  good: '#8dffb0',
  bad: '#ff8a8a',
  hp: '#6ee7a0',
  mp: '#6ec3ff',
  disabled: '#5b6a84',
};

export interface TextOpts {
  size?: number;
  color?: string;
  align?: CanvasTextAlign;
  bold?: boolean;
  shadow?: boolean;
  baseline?: CanvasTextBaseline;
}

export function setFont(ctx: CanvasRenderingContext2D, size: number, bold = false) {
  ctx.font = `${bold ? '700' : '500'} ${size}px ${FONT}`;
}

export function drawText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, o: TextOpts = {}) {
  setFont(ctx, o.size ?? 24, o.bold);
  ctx.textAlign = o.align ?? 'left';
  ctx.textBaseline = o.baseline ?? 'top';
  if (o.shadow !== false) {
    ctx.fillStyle = 'rgba(0,10,30,0.75)';
    ctx.fillText(text, x + 1.5, y + 2);
  }
  ctx.fillStyle = o.color ?? COL.text;
  ctx.fillText(text, x, y);
}

const NO_LINE_START = '，。！？、；：）」』》…—”’';

/** 中文按字折行，并避免标点落在行首 */
export function wrapText(ctx: CanvasRenderingContext2D, text: string, maxW: number, size: number, bold = false): string[] {
  setFont(ctx, size, bold);
  const lines: string[] = [];
  for (const para of text.split('\n')) {
    let line = '';
    for (const ch of Array.from(para)) {
      if (ctx.measureText(line + ch).width > maxW && line && !NO_LINE_START.includes(ch)) {
        lines.push(line);
        line = ch;
      } else line += ch;
    }
    lines.push(line);
  }
  return lines;
}

export function drawWindow(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, alpha = 0.92) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  roundRect(ctx, x, y, w, h, 14);
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, `rgba(18,34,68,${alpha})`);
  g.addColorStop(1, `rgba(8,16,38,${alpha})`);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.restore();
  // 顶部一道高光
  ctx.save();
  roundRect(ctx, x, y, w, h, 14);
  ctx.clip();
  const hl = ctx.createLinearGradient(0, y, 0, y + 46);
  hl.addColorStop(0, 'rgba(140,220,255,0.14)');
  hl.addColorStop(1, 'rgba(140,220,255,0)');
  ctx.fillStyle = hl;
  ctx.fillRect(x, y, w, 46);
  ctx.restore();
  roundRect(ctx, x + 1, y + 1, w - 2, h - 2, 13);
  const b = ctx.createLinearGradient(x, y, x + w, y + h);
  b.addColorStop(0, '#9af0ff');
  b.addColorStop(0.5, '#5a8dff');
  b.addColorStop(1, '#b59bff');
  ctx.strokeStyle = b;
  ctx.lineWidth = 2;
  ctx.stroke();
}

export function drawBar(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, ratio: number, color: string) {
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.fill();
  const r = clamp(ratio, 0, 1);
  if (r > 0) {
    roundRect(ctx, x, y, Math.max(h, w * r), h, h / 2);
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.25, color);
    g.addColorStop(1, color);
    ctx.fillStyle = g;
    ctx.fill();
  }
}

export function drawCursor(ctx: CanvasRenderingContext2D, x: number, y: number, t: number) {
  const dx = Math.sin(t * 7) * 3;
  ctx.beginPath();
  ctx.moveTo(x + dx, y - 9);
  ctx.lineTo(x + 14 + dx, y);
  ctx.lineTo(x + dx, y + 9);
  ctx.closePath();
  ctx.fillStyle = COL.accent;
  ctx.shadowColor = COL.accent;
  ctx.shadowBlur = 10;
  ctx.fill();
  ctx.shadowBlur = 0;
}

// ---------- 列表控件 ----------

export interface ListItem {
  label: string;
  right?: string;
  disabled?: boolean;
  desc?: string;
  color?: string;
}

export interface ListOpts {
  x: number;
  y: number;
  w: number;
  items: ListItem[];
  rows?: number;
  cols?: number;
  rowH?: number;
  size?: number;
  title?: string;
  cancelable?: boolean;
  start?: number;
  onMove?: (i: number) => void;
}

export class ListWidget {
  cursor: number;
  scroll = 0;
  visible = true;
  private resolve: ((i: number) => void) | null = null;
  readonly rows: number;
  readonly cols: number;
  readonly rowH: number;

  constructor(public o: ListOpts) {
    this.cols = Math.max(1, o.cols ?? 1);
    this.rowH = o.rowH ?? 44;
    this.rows = Math.max(1, o.rows ?? Math.ceil(o.items.length / this.cols));
    this.cursor = clamp(o.start ?? 0, 0, Math.max(0, o.items.length - 1));
    this.keepVisible();
  }
  get height() {
    return this.rows * this.rowH + 28 + (this.o.title ? 40 : 0);
  }
  get active() {
    return this.resolve !== null;
  }
  get item(): ListItem | undefined {
    return this.o.items[this.cursor];
  }
  /** 等待玩家选择；返回下标，取消返回 -1。可以反复 wait */
  wait(): Promise<number> {
    this.o.onMove?.(this.cursor);
    return new Promise((r) => (this.resolve = r));
  }
  setItems(items: ListItem[]) {
    this.o.items = items;
    this.cursor = clamp(this.cursor, 0, Math.max(0, items.length - 1));
    this.keepVisible();
  }
  private keepVisible() {
    const row = Math.floor(this.cursor / this.cols);
    // 卖出或用完一类物品后，即使光标仍在视区内，末页也要向前补足。
    const lastPage = Math.max(0, Math.ceil(this.o.items.length / this.cols) - this.rows);
    this.scroll = Math.min(this.scroll, lastPage);
    if (row < this.scroll) this.scroll = row;
    if (row >= this.scroll + this.rows) this.scroll = row - this.rows + 1;
  }
  private finish(i: number) {
    const r = this.resolve;
    this.resolve = null;
    r?.(i);
  }

  update(game: Game) {
    if (!this.resolve) return;
    const inp = game.input;
    const n = this.o.items.length;
    let c = this.cursor;
    if (n > 0) {
      if (inp.repeat('down')) c = (c + this.cols) % (Math.ceil(n / this.cols) * this.cols);
      if (inp.repeat('up')) c = c - this.cols < 0 ? c + (Math.ceil(n / this.cols) - 1) * this.cols : c - this.cols;
      if (this.cols > 1) {
        if (inp.repeat('right')) c = c + 1;
        if (inp.repeat('left')) c = c - 1;
      }
      c = ((c % n) + n) % n;
      if (c >= n) c = n - 1;
    }
    if (c !== this.cursor) {
      this.cursor = c;
      this.keepVisible();
      game.audio.sfx('cursor');
      this.o.onMove?.(c);
    }
    if (inp.pressed('confirm')) {
      const it = this.o.items[this.cursor];
      if (!it || it.disabled) game.audio.sfx('error');
      else {
        game.audio.sfx('confirm');
        this.finish(this.cursor);
      }
    } else if (inp.pressed('cancel') && this.o.cancelable !== false) {
      game.audio.sfx('cancel');
      this.finish(-1);
    }
  }

  draw(ctx: CanvasRenderingContext2D, t: number) {
    if (!this.visible) return;
    const { x, y, w, items } = this.o;
    const size = this.o.size ?? 24;
    drawWindow(ctx, x, y, w, this.height);
    let top = y + 14;
    if (this.o.title) {
      drawText(ctx, this.o.title, x + 22, top + 2, { size: 20, color: COL.accent, bold: true });
      top += 40;
    }
    const colW = (w - 28) / this.cols;
    for (let r = 0; r < this.rows; r++)
      for (let c = 0; c < this.cols; c++) {
        const i = (r + this.scroll) * this.cols + c;
        const it = items[i];
        if (!it) continue;
        const ix = x + 14 + c * colW;
        const iy = top + r * this.rowH;
        const sel = i === this.cursor && this.active;
        if (i === this.cursor) {
          roundRect(ctx, ix + 2, iy + 2, colW - 4, this.rowH - 4, 8);
          ctx.fillStyle = this.active ? `rgba(110,200,255,${0.2 + Math.sin(t * 5) * 0.06})` : 'rgba(110,200,255,0.1)';
          ctx.fill();
        }
        if (sel) drawCursor(ctx, ix + 8, iy + this.rowH / 2, t);
        const col = it.disabled ? COL.disabled : (it.color ?? COL.text);
        drawText(ctx, it.label, ix + 32, iy + (this.rowH - size) / 2 - 2, { size, color: col });
        if (it.right) drawText(ctx, it.right, ix + colW - 14, iy + (this.rowH - size) / 2 - 2, { size: size - 2, color: it.disabled ? COL.disabled : COL.dim, align: 'right' });
      }
    // 滚动提示
    const totalRows = Math.ceil(items.length / this.cols);
    if (this.scroll > 0) drawText(ctx, '▲', x + w - 30, top - 6, { size: 14, color: COL.accent });
    if (this.scroll + this.rows < totalRows) drawText(ctx, '▼', x + w - 30, top + this.rows * this.rowH - 8, { size: 14, color: COL.accent });
  }
}

/** 带控件栈的场景基类：菜单、商店、战斗指令都继承它 */
export abstract class UIScene implements Scene {
  widgets: ListWidget[] = [];
  opaque = false;
  constructor(public game: Game) {}

  open(o: ListOpts): ListWidget {
    const w = new ListWidget(o);
    this.widgets.push(w);
    return w;
  }
  close(w: ListWidget) {
    const i = this.widgets.indexOf(w);
    if (i >= 0) this.widgets.splice(i, 1);
  }
  async pick(o: ListOpts): Promise<number> {
    const w = this.open(o);
    const r = await w.wait();
    this.close(w);
    return r;
  }
  update(_dt: number) {
    for (let i = this.widgets.length - 1; i >= 0; i--)
      if (this.widgets[i].active) {
        this.widgets[i].update(this.game);
        break;
      }
  }
  drawWidgets(ctx: CanvasRenderingContext2D) {
    for (const w of this.widgets) w.draw(ctx, this.game.time);
  }
  abstract draw(ctx: CanvasRenderingContext2D): void;
}

// ---------- 对话框 ----------

const MESSAGE = { margin: 60, padding: 36, height: 176, bottom: 24, size: 27, rows: 3 };

export interface SayOpts {
  speaker?: string;
  portrait?: string;
  expr?: string;
  /** 立绘放右边 */
  right?: boolean;
}

export class MessageScene implements Scene {
  private readonly lines: string[];
  private start = 0;
  private page: string[][] = [];
  private pageDrawn = false;
  private shown = 0;
  private total = 0;
  private done!: () => void;
  readonly finished: Promise<void>;
  private appear = 0;
  private tick = 0;

  constructor(
    private game: Game,
    text: string,
    private o: SayOpts = {},
  ) {
    game.ctx.save();
    this.lines = wrapText(game.ctx, text, W - 2 * (MESSAGE.margin + MESSAGE.padding), MESSAGE.size);
    game.ctx.restore();
    this.setPage(0);
    this.finished = new Promise((r) => (this.done = r));
  }

  private setPage(start: number) {
    this.start = start;
    this.page = this.lines.slice(start, start + MESSAGE.rows).map(line => Array.from(line));
    this.total = this.page.reduce((n, chars) => n + chars.length, 0);
    this.pageDrawn = false;
    this.shown = this.tick = 0;
  }

  update(dt: number) {
    this.appear = Math.min(1, this.appear + dt * 6);
    const inp = this.game.input;
    if (this.shown < this.total) {
      const speed = inp.down('confirm') || inp.down('cancel') ? 160 : 46;
      const before = Math.floor(this.shown);
      this.shown = Math.min(this.total, this.shown + dt * speed);
      this.tick += Math.floor(this.shown) - before;
      if (this.tick >= 3) {
        this.tick = 0;
        this.game.audio.sfx('text');
      }
      if (inp.pressed('confirm')) {
        this.shown = this.total;
        this.appear = 1;
      }
    } else if (this.pageDrawn && (inp.pressed('confirm') || inp.pressed('cancel'))) {
      this.game.audio.sfx('cursor');
      const next = this.start + this.page.length;
      if (next < this.lines.length) {
        this.setPage(next);
        return;
      }
      this.game.pop(this);
      this.done();
    }
  }

  draw(ctx: CanvasRenderingContext2D, asPrompt = false) {
    const { margin: bx, padding: padL, height: bh, bottom, size } = MESSAGE;
    const appear = asPrompt ? 1 : this.appear;
    const bw = W - 2 * bx;
    const by = H - bh - bottom + (1 - appear) * 20;
    ctx.globalAlpha = appear;
    if (this.o.portrait) {
      const ph = 430;
      const px = this.o.right ? W - 250 : 250;
      this.game.art.drawPortrait(ctx, this.o.portrait, this.o.expr ?? 'normal', px, by + 40, ph, !!this.o.right);
    }
    drawWindow(ctx, bx, by, bw, bh, 0.94);
    if (this.o.speaker) {
      setFont(ctx, 24, true);
      const nw = ctx.measureText(this.o.speaker).width + 44;
      const nx = this.o.right ? bx + bw - nw - 28 : bx + 28;
      drawWindow(ctx, nx, by - 30, nw, 46, 0.98);
      drawText(ctx, this.o.speaker, nx + nw / 2, by - 21, { size: 24, bold: true, color: COL.accent, align: 'center' });
    }
    let left = Math.floor(this.shown);
    let y = by + 30;
    for (const chars of this.page) {
      if (left <= 0) break;
      drawText(ctx, chars.slice(0, left).join(''), bx + padL, y, { size });
      left -= chars.length;
      y += size + 14;
    }
    // 多次逻辑更新可能只画一帧。当前页完整显示过才能继续。
    if (!asPrompt && this.shown >= this.total && this.appear > 0) {
      this.pageDrawn = true;
      if (Math.sin(this.game.time * 6) > -0.3) drawText(ctx, '▼', bx + bw - 44, by + bh - 34, { size: 18, color: COL.accent });
    }
    ctx.globalAlpha = 1;
  }
}

/** 选项框，浮在对话框上方 */
export class ChoiceScene extends UIScene {
  readonly result: Promise<number>;
  private drawn = false;
  constructor(game: Game, options: string[], cancelable = false, private prompt?: MessageScene) {
    super(game);
    game.ctx.save();
    setFont(game.ctx, 24);
    const w = Math.max(220, ...options.map((o) => game.ctx.measureText(o).width + 90));
    game.ctx.restore();
    const rows = Math.min(options.length, 9);
    const list = this.open({
      x: W - MESSAGE.margin - w - 20,
      y: H - MESSAGE.height - MESSAGE.bottom - (rows * 44 + 28) - 46,
      w, rows, items: options.map((label) => ({ label })), cancelable,
    });
    this.result = list.wait().then((i) => {
      game.pop(this);
      return i;
    });
  }
  update(dt: number) {
    if (this.drawn) super.update(dt);
  }
  draw(ctx: CanvasRenderingContext2D) {
    this.prompt?.draw(ctx, true);
    this.drawWidgets(ctx);
    this.drawn = true;
  }
}

/** 头像：把立绘裁到一个圆角方框里 */
export function drawFace(game: Game, ctx: CanvasRenderingContext2D, portrait: string, x: number, y: number, size: number, expr = 'normal') {
  ctx.save();
  roundRect(ctx, x, y, size, size, size * 0.16);
  const g = ctx.createLinearGradient(0, y, 0, y + size);
  g.addColorStop(0, '#27457e');
  g.addColorStop(1, '#101c3c');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.clip();
  const h = size * 2.25;
  game.art.drawPortrait(ctx, portrait, expr, x + size / 2, y + size * 0.5 + h * 0.655, h, false);
  ctx.restore();
  roundRect(ctx, x, y, size, size, size * 0.16);
  ctx.strokeStyle = 'rgba(154,240,255,0.8)';
  ctx.lineWidth = 2;
  ctx.stroke();
}

/** 屏幕上方的地名横幅 */
export function drawBanner(ctx: CanvasRenderingContext2D, text: string, k: number) {
  // k: 0→1 出现，1→2 停留，2→3 消失
  const a = k < 1 ? k : k > 2 ? 3 - k : 1;
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha = a;
  const y = 70 - (1 - a) * 14;
  const g = ctx.createLinearGradient(W / 2 - 300, 0, W / 2 + 300, 0);
  g.addColorStop(0, 'rgba(8,16,38,0)');
  g.addColorStop(0.5, 'rgba(8,16,38,0.85)');
  g.addColorStop(1, 'rgba(8,16,38,0)');
  ctx.fillStyle = g;
  ctx.fillRect(W / 2 - 300, y - 8, 600, 56);
  const l = ctx.createLinearGradient(W / 2 - 220, 0, W / 2 + 220, 0);
  l.addColorStop(0, 'rgba(127,233,255,0)');
  l.addColorStop(0.5, 'rgba(127,233,255,0.9)');
  l.addColorStop(1, 'rgba(127,233,255,0)');
  ctx.fillStyle = l;
  ctx.fillRect(W / 2 - 220, y - 8, 440, 2);
  ctx.fillRect(W / 2 - 220, y + 46, 440, 2);
  drawText(ctx, text, W / 2, y + 4, { size: 30, bold: true, align: 'center' });
  ctx.restore();
}

export { W, H };
