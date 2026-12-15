// 潮汐引擎 · 地图场景（格子移动、队伍跟随、事件触发、遇敌、镜头）

import type { Game, Scene } from './game';
import { W, H, TILE, ART_SCALE } from './game';
import type { EntityDef, MapDef, TileDef } from './types';
import { clamp, DIRS, hash2, type Dir } from './util';
import { drawBanner } from './ui';
import { ScriptAPI } from './script';
import { MenuScene } from './menu';

interface Ent {
  def: EntityDef;
  x: number;
  y: number;
  dir: Dir;
  active: boolean;
  // 走动补间
  fx: number;
  fy: number;
  mt: number; // 1 表示静止
  wanderT: number;
  scripted?: boolean;
}

interface Walker {
  x: number;
  y: number;
  fx: number;
  fy: number;
  dir: Dir;
}

const WALK_SPEED = 5.6; // 格/秒
const CYCLE = [0, 1, 0, 2];

export class MapScene implements Scene {
  opaque = true;
  map!: MapDef;
  w = 0;
  h = 0;
  private ground: TileDef[][] = [];
  private over: (TileDef | null)[][] = [];
  private mask: number[][] = [];
  ents: Ent[] = [];
  player: Walker = { x: 0, y: 0, fx: 0, fy: 0, dir: 'down' };
  followers: Walker[] = [];
  private moveT = 1;
  /** Normalized step interpolation for alternate world renderers. */
  get stepProgress() { return this.moveT; }
  private walkClock = 0;
  /** 剧情正在接管主角移动 */
  private scripted = false;
  busy = false;
  private stepsLeft = 0;
  private bannerT = 99;
  private shakeT = 0;
  private shakePow = 0;
  private camX = 0;
  private camY = 0;
  readonly api: ScriptAPI;

  constructor(public game: Game) {
    this.api = new ScriptAPI(game, this);
    const s = game.state;
    this.load(s.map, s.x, s.y, s.dir, true);
  }

  // ---------- 载入 ----------

  load(mapId: string, x: number, y: number, dir: Dir = 'down', showBanner = true) {
    const def = this.game.def;
    const map = def.maps[mapId];
    if (!map) throw new Error(`地图不存在：${mapId}`);
    const nameChanged = !this.map || this.map.name !== map.name;
    this.map = map;
    this.h = map.grid.length;
    this.w = map.grid[0].length;
    this.ground = [];
    this.over = [];
    for (let j = 0; j < this.h; j++) {
      const row = map.grid[j];
      if (row.length !== this.w) throw new Error(`地图 ${mapId} 第 ${j} 行宽度 ${row.length} ≠ ${this.w}`);
      const g: TileDef[] = [];
      const o: (TileDef | null)[] = [];
      for (let i = 0; i < this.w; i++) {
        const lg = map.legend[row[i]];
        if (!lg) throw new Error(`地图 ${mapId} 出现未定义字符 “${row[i]}” (${i},${j})`);
        g.push(def.tiles[lg.ground]);
        o.push(lg.over ? def.tiles[lg.over] : null);
        if (!def.tiles[lg.ground]) throw new Error(`图块未定义：${lg.ground}`);
      }
      this.ground.push(g);
      this.over.push(o);
    }
    // 邻接掩码：上右下左哪几边的地面和自己不同，美术用它画岸线和墙沿
    this.mask = this.ground.map((row, j) =>
      row.map((t, i) => {
        const diff = (dx: number, dy: number) => {
          const n = this.ground[j + dy]?.[i + dx];
          return n && n.id !== t.id ? 1 : 0;
        };
        return diff(0, -1) | (diff(1, 0) << 1) | (diff(0, 1) << 2) | (diff(-1, 0) << 3);
      }),
    );
    this.ents = map.entities.map((d) => ({ def: d, x: d.x, y: d.y, dir: d.dir ?? 'down', active: true, fx: d.x, fy: d.y, mt: 1, wanderT: 1 + Math.random() * 3 }));
    this.placePlayer(x, y, dir);
    const s = this.game.state;
    s.map = mapId;
    this.refresh();
    this.resetEncounter();
    this.game.audio.playMusic(map.music);
    if (showBanner && nameChanged) this.bannerT = 0;
    this.updateCamera(true);
  }

  placePlayer(x: number, y: number, dir: Dir) {
    this.player = { x, y, fx: x, fy: y, dir };
    this.moveT = 1;
    this.syncFollowers(true);
    const s = this.game.state;
    s.x = x;
    s.y = y;
    s.dir = dir;
  }

  syncFollowers(reset = false) {
    const n = Math.max(0, this.game.state.party.length - 1);
    if (reset) this.followers = [];
    while (this.followers.length < n) {
      const p = this.followers[this.followers.length - 1] ?? this.player;
      this.followers.push({ x: p.x, y: p.y, fx: p.x, fy: p.y, dir: p.dir });
    }
    this.followers.length = n;
  }

  /** 重新计算哪些事件当前生效 */
  refresh() {
    for (const e of this.ents) e.active = e.def.when ? e.def.when(this.game.state) : true;
  }

  resetEncounter() {
    const enc = this.map.encounter;
    this.stepsLeft = enc ? this.game.rng.int(enc.minSteps, enc.maxSteps) : 0;
  }

  ent(id: string): Ent | undefined {
    return this.ents.find((e) => e.def.id === id);
  }

  // ---------- 通行与触发 ----------

  private covers(e: Ent, x: number, y: number) {
    const w = e.def.w ?? 1,
      h = e.def.h ?? 1;
    return x >= e.x && x < e.x + w && y >= e.y && y < e.y + h;
  }
  private isSolidEnt(e: Ent) {
    if (!e.active) return false;
    if (e.def.solid !== undefined) return e.def.solid;
    return !!(e.def.sprite || e.def.prop) && e.def.trigger !== 'touch';
  }
  passable(x: number, y: number, ignore?: Ent): boolean {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return false;
    if (this.ground[y][x].solid) return false;
    if (this.over[y][x]?.solid) return false;
    for (const e of this.ents) if (e !== ignore && this.isSolidEnt(e) && this.covers(e, x, y)) return false;
    return true;
  }
  private entAt(x: number, y: number, trigger: string): Ent | undefined {
    return this.ents.find((e) => e.active && e.def.script && (e.def.trigger ?? 'action') === trigger && this.covers(e, x, y));
  }
  private facing(): [number, number] {
    const d = DIRS[this.player.dir];
    return [this.player.x + d[0], this.player.y + d[1]];
  }

  async run(e: Ent) {
    if (this.busy || !e.def.script) return;
    this.busy = true;
    // 被搭话的人转向主角
    if (e.def.sprite && (e.def.trigger ?? 'action') === 'action') {
      const dx = this.player.x - e.x,
        dy = this.player.y - e.y;
      e.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
    }
    try {
      await e.def.script(this.api, e.def);
    } finally {
      this.busy = false;
    }
    this.refresh();
    this.syncFollowers();
    this.checkAuto();
  }

  /** 进入地图或事件结束后，检查自动事件 */
  checkAuto() {
    if (this.busy) return;
    const e = this.ents.find((e) => e.active && e.def.trigger === 'auto' && e.def.script);
    if (e) void this.run(e);
  }

  shake(sec: number, pow: number) {
    this.shakeT = sec;
    this.shakePow = pow;
  }

  // ---------- 更新 ----------

  updateCovered(dt: number) {
    this.advanceBackground(dt, false);
  }

  private advanceBackground(dt: number, allowWander: boolean) {
    if (!this.game.top?.ownsPlayTime) this.game.state.playTime += dt;
    this.bannerT += dt;
    if (this.shakeT > 0) this.shakeT -= dt;
    this.updateEnts(dt, allowWander);
  }

  update(dt: number) {
    this.advanceBackground(dt, !this.busy);
    if (this.moveT < 1 && !this.scripted) {
      this.moveT = Math.min(1, this.moveT + dt * WALK_SPEED);
      this.walkClock += dt;
      if (this.moveT >= 1) this.arrive();
    }
    if (this.moveT >= 1 && !this.busy) this.control();
    this.updateCamera(false);
  }

  /** 自带界面的地图可以覆盖此入口，键盘、触屏和右键走同一条路径。 */
  protected openMenu() {
    this.game.audio.sfx('confirm');
    this.game.push(new MenuScene(this.game, this));
  }

  private control() {
    const inp = this.game.input;
    if (inp.pressed('cancel')) {
      this.openMenu();
      return;
    }
    if (inp.pressed('confirm')) {
      const [fx, fy] = this.facing();
      const e = this.entAt(fx, fy, 'action');
      if (e) {
        void this.run(e);
        return;
      }
    }
    let dir: Dir | null = null;
    if (inp.down('up')) dir = 'up';
    else if (inp.down('down')) dir = 'down';
    else if (inp.down('left')) dir = 'left';
    else if (inp.down('right')) dir = 'right';
    if (!dir) return;
    this.player.dir = dir;
    this.game.state.dir = dir;
    const d = DIRS[dir];
    const nx = this.player.x + d[0],
      ny = this.player.y + d[1];
    if (!this.passable(nx, ny)) return;
    this.stepTo(nx, ny);
  }

  private stepTo(nx: number, ny: number) {
    const p = this.player;
    let px = p.x,
      py = p.y;
    for (const f of this.followers) {
      const ox = f.x,
        oy = f.y;
      f.fx = ox;
      f.fy = oy;
      if (px !== ox || py !== oy) f.dir = px > ox ? 'right' : px < ox ? 'left' : py > oy ? 'down' : 'up';
      f.x = px;
      f.y = py;
      px = ox;
      py = oy;
    }
    p.fx = p.x;
    p.fy = p.y;
    p.x = nx;
    p.y = ny;
    this.moveT = 0;
  }

  private arrive() {
    const s = this.game.state;
    const p = this.player;
    s.x = p.x;
    s.y = p.y;
    s.steps++;
    for (const f of this.followers) {
      f.fx = f.x;
      f.fy = f.y;
    }
    p.fx = p.x;
    p.fy = p.y;
    const touch = this.entAt(p.x, p.y, 'touch');
    if (touch) {
      void this.run(touch);
      return;
    }
    const enc = this.map.encounter;
    if (enc && !this.ground[p.y][p.x].safe && --this.stepsLeft <= 0) {
      this.resetEncounter();
      const group = this.game.rng.weighted(enc.groups);
      this.busy = true;
      void this.api.battle(group.enemies).then(() => {
        this.busy = false;
        this.checkAuto();
      });
    }
  }

  /** 剧情里让主角按路径走，如 "uull" */
  async walkPlayer(path: string) {
    const map: Record<string, Dir> = { u: 'up', d: 'down', l: 'left', r: 'right' };
    this.scripted = true;
    for (const c of path) {
      const dir = map[c];
      if (!dir) continue;
      this.player.dir = dir;
      const d = DIRS[dir];
      this.stepTo(this.player.x + d[0], this.player.y + d[1]);
      await this.game.tween(1 / WALK_SPEED, (k) => {
        this.moveT = Math.min(k, 0.999);
        this.walkClock += 1 / 60;
        this.updateCamera(false);
      });
      this.moveT = 1;
      const p = this.player;
      p.fx = p.x;
      p.fy = p.y;
      for (const f of this.followers) {
        f.fx = f.x;
        f.fy = f.y;
      }
      this.game.state.x = p.x;
      this.game.state.y = p.y;
    }
    this.scripted = false;
  }

  async walkEnt(id: string, path: string, speed = 4.5) {
    const e = this.ent(id);
    if (!e) return;
    const map: Record<string, Dir> = { u: 'up', d: 'down', l: 'left', r: 'right' };
    for (const c of path) {
      const dir = map[c];
      if (!dir) continue;
      e.dir = dir;
      const d = DIRS[dir];
      e.fx = e.x;
      e.fy = e.y;
      e.x += d[0];
      e.y += d[1];
      e.scripted = true;
      await this.game.tween(1 / speed, (k) => (e.mt = Math.min(k, 0.999)));
      e.scripted = false;
      e.mt = 1;
      e.fx = e.x;
      e.fy = e.y;
    }
  }

  private updateEnts(dt: number, allowWander: boolean) {
    for (const e of this.ents) {
      if (!e.active || !e.def.wander || e.scripted) continue;
      if (e.mt < 1) {
        e.mt = Math.min(1, e.mt + dt * 2.6);
        if (e.mt >= 1) {
          e.fx = e.x;
          e.fy = e.y;
        }
        continue;
      }
      if (!allowWander) continue;
      e.wanderT -= dt;
      if (e.wanderT > 0) continue;
      e.wanderT = 1.6 + Math.random() * 3;
      const dir = (['up', 'down', 'left', 'right'] as Dir[])[Math.floor(Math.random() * 4)];
      const d = DIRS[dir];
      const nx = e.x + d[0],
        ny = e.y + d[1];
      e.dir = dir;
      if (Math.abs(nx - e.def.x) > 2 || Math.abs(ny - e.def.y) > 2) continue;
      if (!this.passable(nx, ny, e)) continue;
      if (nx === this.player.x && ny === this.player.y) continue;
      if (this.followers.some((f) => f.x === nx && f.y === ny)) continue;
      if (this.ents.some((o) => o !== e && o.active && this.covers(o, nx, ny))) continue;
      e.fx = e.x;
      e.fy = e.y;
      e.x = nx;
      e.y = ny;
      e.mt = 0;
    }
  }

  // ---------- 绘制 ----------

  private pos(wk: { x: number; y: number; fx: number; fy: number }, t: number): [number, number] {
    return [(wk.fx + (wk.x - wk.fx) * t + 0.5) * TILE, (wk.fy + (wk.y - wk.fy) * t + 1) * TILE - 6];
  }

  private updateCamera(snap: boolean) {
    const [px, py] = this.pos(this.player, this.moveT);
    const mw = this.w * TILE,
      mh = this.h * TILE;
    const tx = mw <= W ? (mw - W) / 2 : clamp(px - W / 2, 0, mw - W);
    const ty = mh <= H ? (mh - H) / 2 : clamp(py - TILE / 2 - H / 2, 0, mh - H);
    if (snap) {
      this.camX = tx;
      this.camY = ty;
    } else {
      this.camX += (tx - this.camX) * 0.25;
      this.camY += (ty - this.camY) * 0.25;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    const g = this.game;
    const art = g.art;
    const t = g.time;
    ctx.fillStyle = this.map.backdrop ?? '#06101f';
    ctx.fillRect(0, 0, W, H);
    let cx = Math.round(this.camX),
      cy = Math.round(this.camY);
    if (this.shakeT > 0) {
      cx += Math.round((Math.random() - 0.5) * this.shakePow * 2);
      cy += Math.round((Math.random() - 0.5) * this.shakePow * 2);
    }
    ctx.save();
    ctx.translate(-cx, -cy);
    const x0 = Math.max(0, Math.floor(cx / TILE) - 1),
      x1 = Math.min(this.w - 1, Math.ceil((cx + W) / TILE) + 1);
    const y0 = Math.max(0, Math.floor(cy / TILE) - 1),
      y1 = Math.min(this.h - 1, Math.ceil((cy + H) / TILE) + 3);
    // 地面
    for (let j = y0; j <= y1; j++)
      for (let i = x0; i <= x1; i++) {
        const td = this.ground[j][i];
        const v = Math.floor(hash2(i, j) * 4) + this.mask[j][i] * 4;
        const frame = td.frames ? Math.floor(t * 2.5 + hash2(i, j, 7) * 0) % td.frames : 0;
        const img = art.tile(td.id, v, frame);
        if (img) ctx.drawImage(img, i * TILE, j * TILE, TILE + 0.6, TILE + 0.6);
      }
    // 物件与角色按行排序
    const p = this.player;
    const walkers: { row: number; draw: () => void }[] = [];
    const party = g.state.party;
    const walking = this.moveT < 1;
    const frame = walking ? CYCLE[Math.floor(this.walkClock * 9) % 4] : 0;
    for (let i = this.followers.length - 1; i >= 0; i--) {
      const f = this.followers[i];
      const m = party[i + 1];
      if (!m) continue;
      const moving = walking && (f.fx !== f.x || f.fy !== f.y);
      const [fx, fy] = this.pos(f, this.moveT);
      const spr = g.def.actors[m.id].sprite;
      walkers.push({ row: fy / TILE, draw: () => art.drawSprite(ctx, spr, fx, fy, f.dir, moving ? CYCLE[(Math.floor(this.walkClock * 9) + i + 1) % 4] : 0) });
    }
    if (party[0]) {
      const [px, py] = this.pos(p, this.moveT);
      const spr = g.def.actors[party[0].id].sprite;
      walkers.push({ row: py / TILE + 0.01, draw: () => art.drawSprite(ctx, spr, px, py, p.dir, frame) });
    }
    for (const e of this.ents) {
      if (!e.active) continue;
      if (e.def.prop) {
        const w = e.def.w ?? 1,
          h = e.def.h ?? 1;
        walkers.push({ row: e.y + h - 0.2, draw: () => art.drawProp(ctx, e.def.prop!, e.x * TILE, e.y * TILE, w * TILE, h * TILE, t) });
      } else if (e.def.sprite) {
        const [ex, ey] = this.pos(e, e.mt);
        const fr = e.mt < 1 ? CYCLE[Math.floor(t * 7) % 4] : 0;
        walkers.push({ row: ey / TILE, draw: () => art.drawSprite(ctx, e.def.sprite!, ex, ey, e.dir, fr) });
      }
    }
    walkers.sort((a, b) => a.row - b.row);
    let wi = 0;
    for (let j = y0; j <= y1; j++) {
      for (let i = x0; i <= x1; i++) {
        const od = this.over[j][i];
        if (!od) continue;
        const frm = od.frames ? Math.floor(t * 2.5) % od.frames : 0;
        const img = art.tile(od.id, Math.floor(hash2(i, j, 3) * 4), frm) as HTMLCanvasElement | null;
        if (!img) continue;
        const size = art.objectSize?.(od.id);
        const iw = size?.width ?? img.width / ART_SCALE,
          ih = size?.height ?? img.height / ART_SCALE;
        ctx.drawImage(img, i * TILE - (iw - TILE) / 2, (j + 1) * TILE - ih, iw, ih);
      }
      while (wi < walkers.length && walkers[wi].row < j + 1.001) walkers[wi++].draw();
    }
    while (wi < walkers.length) walkers[wi++].draw();
    // 可交互提示
    if (!this.busy && this.moveT >= 1) {
      const [fx, fy] = this.facing();
      const e = this.entAt(fx, fy, 'action');
      if (e) {
        const w = e.def.w ?? 1;
        const bx = (e.x + w / 2) * TILE,
          by = e.y * TILE - (e.def.prop ? 30 : 34) + Math.sin(t * 5) * 3;
        ctx.fillStyle = 'rgba(255,255,255,0.95)';
        ctx.beginPath();
        ctx.ellipse(bx, by, 15, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(bx - 4, by + 9);
        ctx.lineTo(bx, by + 17);
        ctx.lineTo(bx + 5, by + 9);
        ctx.fill();
        ctx.fillStyle = '#3b6cff';
        for (let k = -1; k <= 1; k++) {
          ctx.beginPath();
          ctx.arc(bx + k * 7, by, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
    // 洞窟暗角
    const dark = this.map.dark ?? 0;
    if (dark > 0) {
      const [px, py] = this.pos(p, this.moveT);
      const sx = px - cx,
        sy = py - cy - 30;
      const gr = ctx.createRadialGradient(sx, sy, 150, sx, sy, 620);
      gr.addColorStop(0, 'rgba(4,8,24,0)');
      gr.addColorStop(1, `rgba(4,8,24,${dark})`);
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, W, H);
    }
    drawBanner(ctx, this.map.name, this.bannerT * 1.1);
  }
}
