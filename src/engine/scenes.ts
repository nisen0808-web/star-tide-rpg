// 潮汐引擎 · 标题画面、分镜过场、游戏结束

import type { Game, Scene } from './game';
import { W, H } from './game';
import type { PanelDef } from './types';
import { COL, UIScene, drawText, drawWindow, wrapText } from './ui';
import { GameState, formatTime, inspectSlot, loadGame } from './state';
import { MapScene } from './map';
import { easeOut, roundRect } from './util';

export const SAVE_SLOTS = 3;

export function slotItems(game: Game) {
  const out = [];
  for (let i = 0; i < SAVE_SLOTS; i++) {
    const { info, occupied, temporary } = inspectSlot(game.def, i);
    const status = info ? `${info.mapName}　Lv ${info.level}${temporary ? '（临时）' : ''}` :
      occupied ? '无法读取' : '—— 空 ——';
    out.push({
      label: `记录 ${i + 1}　${status}`,
      right: info ? formatTime(info.playTime) : '',
      empty: !occupied,
      readable: !!info,
    });
  }
  return out;
}

export class TitleScene extends UIScene {
  opaque = true;
  private showHelp = false;
  private t0: number;

  constructor(game: Game) {
    super(game);
    this.t0 = game.time;
    game.audio.playMusic(game.def.titleMusic);
    void this.run();
  }

  private async run() {
    const g = this.game;
    for (;;) {
      const records = slotItems(g);
      const hasSave = records.some(s => s.readable);
      const unreadable = !hasSave && records.some(s => !s.empty);
      const i = await this.pick({
        x: W / 2 - 150,
        y: 468,
        w: 300,
        items: [{ label: '新的旅程' }, { label: unreadable ? '记录无法读取' : '继续旅程', disabled: !hasSave }, { label: '操作说明' }],
        cancelable: false,
        start: hasSave ? 1 : 0,
        rowH: 50,
        size: 26,
      });
      if (i === 0) {
        await g.fadeOut(0.6);
        g.state = new GameState();
        g.def.newGame(g.state);
        const map = new MapScene(g);
        g.reset(map);
        map.busy = true;
        await g.def.intro(map.api);
        map.busy = false;
        map.refresh();
        map.checkAuto();
        return;
      }
      if (i === 1) {
        const slots = slotItems(g);
        const s = await this.pick({ x: W / 2 - 300, y: 440, w: 600, title: '读取记录', items: slots.map((x) => ({ label: x.label, right: x.right, disabled: !x.readable })), rowH: 50 });
        if (s < 0) continue;
        const st = loadGame(g.def, s);
        if (!st) continue;
        await g.fadeOut(0.5);
        g.state = st;
        g.reset(new MapScene(g));
        await g.fadeIn(0.5);
        return;
      }
      if (i === 2) {
        this.showHelp = true;
        await new Promise<void>((r) => (this.helpDone = r));
        this.showHelp = false;
      }
    }
  }
  private helpDone: (() => void) | null = null;

  update(dt: number) {
    if (this.showHelp) {
      const inp = this.game.input;
      if (inp.pressed('confirm') || inp.pressed('cancel')) {
        this.game.audio.sfx('cancel');
        this.helpDone?.();
        this.helpDone = null;
      }
      return;
    }
    super.update(dt);
  }

  draw(ctx: CanvasRenderingContext2D) {
    const g = this.game;
    const t = g.time;
    g.art.drawBackground(ctx, g.def.titleBg, t, W, H);
    const k = easeOut(Math.min(1, (t - this.t0) / 1.4));
    // 标题字
    ctx.save();
    ctx.globalAlpha = k;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `900 108px "Noto Serif SC","Source Han Serif SC","Songti SC","SimSun","Noto Serif CJK SC",serif`;
    const ty = 210 - (1 - k) * 20;
    ctx.shadowColor = 'rgba(90,200,255,0.9)';
    ctx.shadowBlur = 40;
    const grad = ctx.createLinearGradient(0, ty - 60, 0, ty + 60);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.5, '#bfefff');
    grad.addColorStop(1, '#6fb8ff');
    ctx.fillStyle = grad;
    ctx.fillText(g.def.title, W / 2, ty);
    ctx.shadowBlur = 0;
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(20,40,90,0.6)';
    ctx.strokeText(g.def.title, W / 2, ty);
    ctx.restore();
    ctx.globalAlpha = k;
    drawText(ctx, g.def.subtitle, W / 2, 292, { size: 26, align: 'center', color: '#d6f2ff' });
    const lg = ctx.createLinearGradient(W / 2 - 260, 0, W / 2 + 260, 0);
    lg.addColorStop(0, 'rgba(160,230,255,0)');
    lg.addColorStop(0.5, 'rgba(160,230,255,0.9)');
    lg.addColorStop(1, 'rgba(160,230,255,0)');
    ctx.fillStyle = lg;
    ctx.fillRect(W / 2 - 260, 276, 520, 1.5);
    ctx.globalAlpha = 1;
    if (!this.showHelp) this.drawWidgets(ctx);
    drawText(ctx, `${g.def.version}　·　潮汐引擎 Tide Engine`, W - 24, H - 34, { size: 16, align: 'right', color: 'rgba(220,240,255,0.6)' });
    if (this.showHelp) {
      const x = W / 2 - 330,
        y = 330,
        w = 660,
        h = 330;
      drawWindow(ctx, x, y, w, h, 0.95);
      drawText(ctx, '操作说明', x + 36, y + 24, { size: 26, bold: true, color: COL.accent });
      const rows: [string, string][] = [
        ['移动 / 选择', '方向键 或 W A S D'],
        ['确认 / 调查 / 对话', 'Z、回车、空格（或点击画面）'],
        ['取消 / 打开菜单', 'X、Esc（或鼠标右键）'],
        ['加快对话与战斗', '按住确认键'],
        ['触屏', '使用画面下方的虚拟按键'],
      ];
      rows.forEach(([a, b], i) => {
        drawText(ctx, a, x + 40, y + 78 + i * 44, { size: 22, color: COL.gold });
        drawText(ctx, b, x + 280, y + 78 + i * 44, { size: 22 });
      });
      drawText(ctx, '按任意键返回', x + w / 2, y + h - 40, { size: 18, align: 'center', color: COL.dim });
    }
  }
}

/** 分镜过场：一屏里的格子依次滑入，每格配一段字幕 */
export class PanelScene implements Scene {
  opaque = true;
  private page = 0;
  private shown = 0; // 当前页已经出现的格数
  private appear = 0; // 最新一格的入场进度
  private pageAlpha = 1;
  private leaving = false;
  private done!: () => void;
  readonly finished: Promise<void>;

  constructor(
    private game: Game,
    private pages: PanelDef[][],
  ) {
    this.finished = new Promise((r) => (this.done = r));
    this.shown = 1;
  }

  update(dt: number) {
    const inp = this.game.input;
    if (this.leaving) {
      this.pageAlpha -= dt * 2.4;
      if (this.pageAlpha <= 0) {
        this.page++;
        if (this.page >= this.pages.length) {
          // 收场时保持黑屏，由剧情脚本决定什么时候淡入
          this.game.fade = 1;
          this.game.fadeColor = '#000';
          this.game.pop(this);
          this.done();
          return;
        }
        this.leaving = false;
        this.pageAlpha = 1;
        this.shown = 1;
        this.appear = 0;
      }
      return;
    }
    this.appear = Math.min(1, this.appear + dt * 1.8);
    if (inp.pressed('confirm') || inp.pressed('cancel')) {
      if (this.appear < 0.9) {
        this.appear = 1;
        return;
      }
      this.game.audio.sfx('cursor');
      if (this.shown < this.pages[this.page].length) {
        this.shown++;
        this.appear = 0;
      } else this.leaving = true;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    const t = this.game.time;
    ctx.fillStyle = '#04060c';
    ctx.fillRect(0, 0, W, H);
    const panels = this.pages[this.page];
    if (!panels) return;
    for (let i = 0; i < this.shown; i++) {
      const p = panels[i];
      const k = i === this.shown - 1 ? easeOut(this.appear) : 1;
      let [x, y, w, h] = p.rect;
      const off = (1 - k) * 60;
      if (p.from === 'left') x -= off;
      else if (p.from === 'right') x += off;
      else if (p.from === 'top') y -= off;
      else if (p.from === 'bottom') y += off;
      ctx.save();
      ctx.globalAlpha = k * this.pageAlpha;
      ctx.shadowColor = 'rgba(0,0,0,0.6)';
      ctx.shadowBlur = 20;
      ctx.fillStyle = '#000';
      ctx.fillRect(x, y, w, h);
      ctx.shadowBlur = 0;
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y, w, h);
      ctx.clip();
      this.game.art.drawPanel(ctx, p.art, x, y, w, h, t);
      if (p.caption) {
        const lines = wrapText(ctx, p.caption, w - 60, 24);
        const ch = lines.length * 36 + 28;
        const g = ctx.createLinearGradient(0, y + h - ch - 30, 0, y + h);
        g.addColorStop(0, 'rgba(4,8,20,0)');
        g.addColorStop(0.35, 'rgba(4,8,20,0.78)');
        g.addColorStop(1, 'rgba(4,8,20,0.92)');
        ctx.fillStyle = g;
        ctx.fillRect(x, y + h - ch - 30, w, ch + 30);
        lines.forEach((l, j) => drawText(ctx, l, x + 30, y + h - ch + 8 + j * 36, { size: 24 }));
      }
      ctx.restore();
      ctx.strokeStyle = '#eef6ff';
      ctx.lineWidth = 4;
      ctx.strokeRect(x, y, w, h);
      ctx.restore();
    }
    if (!this.leaving && this.appear >= 0.9 && Math.sin(t * 6) > -0.3) drawText(ctx, '▼', W - 50, H - 44, { size: 20, color: COL.accent });
  }
}

export class GameOverScene implements Scene {
  opaque = true;
  private t = 0;
  constructor(private game: Game) {}
  update(dt: number) {
    this.t += dt;
    const inp = this.game.input;
    if (this.t > 1.2 && (inp.pressed('confirm') || inp.pressed('cancel'))) {
      this.t = -999;
      void (async () => {
        await this.game.fadeOut(0.5);
        this.game.reset(new TitleScene(this.game));
        await this.game.fadeIn(0.5);
      })();
    }
  }
  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = '#03050b';
    ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 500);
    g.addColorStop(0, 'rgba(40,90,160,0.35)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    drawText(ctx, '游戏结束', W / 2, H / 2 - 50, { size: 44, bold: true, align: 'center' });
    drawText(ctx, '按确认键回到标题', W / 2, H / 2 + 30, { size: 22, align: 'center', color: COL.dim });
    void roundRect;
  }
}
