// 潮汐引擎 · 事件脚本接口
// 剧情用 async 函数书写：await api.say(...) 会一直等到玩家翻页，读起来就是台本顺序。

import type { Game } from './game';
import type { MapScene } from './map';
import type { PanelDef } from './types';
import type { Dir } from './util';
import { ChoiceScene, MessageScene, type SayOpts } from './ui';
import { createMember, healAll } from './state';
import { BattleScene, type BattleOpts, type BattleResult } from './battle';
import { ShopScene } from './shop';
import { runAction, type ActionController, type ActionOptions, type ActionResult } from './action';
import { PanelScene, GameOverScene } from './scenes';

export class ScriptAPI {
  private lastMessage?: { scene: MessageScene; time: number };

  constructor(
    public game: Game,
    public scene: MapScene,
  ) {}

  get state() {
    return this.game.state;
  }
  flag(k: string) {
    return this.state.flag(k);
  }
  setFlag(k: string, v: number | string | boolean = true) {
    this.state.flags[k] = v;
    this.scene.refresh();
  }

  /** 对话。speaker 为空时是旁白/系统提示 */
  async say(text: string, o: SayOpts = {}) {
    const m = new MessageScene(this.game, text, o);
    this.game.push(m);
    await m.finished;
    this.lastMessage = { scene: m, time: this.game.time };
  }
  /** 以队伍角色的身份说话，自动带上名字和立绘 */
  async talk(actorId: string, text: string, expr = 'normal', right = false) {
    const a = this.game.def.actors[actorId];
    await this.say(text, { speaker: a.name, portrait: a.portrait, expr, right });
  }
  async choice(options: string[], cancelable = false): Promise<number> {
    // 仅保留紧接在 say / talk 后的问题，不带入下一次交互。
    const prompt = this.lastMessage?.time === this.game.time ? this.lastMessage.scene : undefined;
    this.lastMessage = undefined;
    const c = new ChoiceScene(this.game, options, cancelable, prompt);
    this.game.push(c);
    return c.result;
  }

  wait(sec: number) {
    return this.game.wait(sec);
  }
  fadeOut(sec?: number, color?: string) {
    return this.game.fadeOut(sec, color);
  }
  fadeIn(sec?: number) {
    return this.game.fadeIn(sec);
  }
  music(id: string) {
    this.game.audio.playMusic(id);
  }
  sfx(id: string) {
    this.game.audio.sfx(id);
  }
  shake(sec = 0.4, pow = 6) {
    this.scene.shake(sec, pow);
  }

  async teleport(map: string, x: number, y: number, dir: Dir = 'down') {
    await this.game.fadeOut(0.3);
    this.scene.load(map, x, y, dir);
    await this.game.fadeIn(0.3);
  }
  /** 不带淡入淡出的换图，剧情里自己控制黑屏时用 */
  setMap(map: string, x: number, y: number, dir: Dir = 'down') {
    this.scene.load(map, x, y, dir, false);
  }
  face(dir: Dir) {
    this.scene.player.dir = dir;
    this.state.dir = dir;
  }
  walk(path: string) {
    return this.scene.walkPlayer(path);
  }
  walkEnt(id: string, path: string, speed?: number) {
    return this.scene.walkEnt(id, path, speed);
  }
  turnEnt(id: string, dir: Dir) {
    const e = this.scene.ent(id);
    if (e) e.dir = dir;
  }

  async give(item: string, n = 1, silent = false) {
    this.state.addItem(item, n);
    if (!silent) {
      this.sfx('item');
      await this.say(`获得了「${this.game.def.items[item].name}」${n > 1 ? ` ×${n}` : ''}。`);
    }
  }
  async gold(n: number, silent = false) {
    this.state.gold = Math.max(0, this.state.gold + n);
    if (!silent && n > 0) {
      this.sfx('item');
      await this.say(`获得了 ${n} ${this.game.terms.currency}。`);
    }
  }
  join(actorId: string, level?: number) {
    if (this.state.member(actorId)) return;
    const lv = level ?? Math.max(1, this.state.party[0]?.level ?? 1);
    this.state.party.push(createMember(this.game.def, actorId, lv));
    this.scene.syncFollowers();
  }
  healAll() {
    healAll(this.game.def, this.state);
  }

  /** 只在当前地图交互时启动。调用者按结果决定奖励、失败或撤离。 */
  action<R extends string = 'win' | 'lose'>(
    create: () => ActionController<R>, options: ActionOptions = {},
  ): Promise<ActionResult<R>> {
    if (this.game.top !== this.scene) return Promise.resolve('aborted');
    return runAction(this.game, create, options);
  }

  async battle(enemies: string[], o: BattleOpts = {}): Promise<BattleResult> {
    const g = this.game;
    const prevMusic = g.audio.current;
    g.audio.sfx('encounter');
    await g.fadeOut(0.35, '#dff6ff');
    const b = new BattleScene(g, enemies, { bg: this.scene.map.battleBg, ...o });
    g.push(b);
    await g.fadeIn(0.3);
    const result = await b.result;
    if (result === 'lose' && !o.canLose) {
      await g.fadeOut(0.8, '#000');
      g.audio.stopMusic();
      g.reset(new GameOverScene(g));
      await g.fadeIn(0.6);
      // 游戏结束：这段剧情不再往下走
      return new Promise<BattleResult>(() => {});
    }
    await g.fadeOut(0.3, '#000');
    g.pop(b);
    if (!o.keepMusic) g.audio.playMusic(prevMusic);
    this.scene.syncFollowers();
    await g.fadeIn(0.3);
    return result;
  }

  async shop(name: string, items: string[]) {
    const s = new ShopScene(this.game, name, items);
    this.game.push(s);
    await s.closed;
  }

  /** 分镜过场：pages 的每一项是一屏里依次出现的若干格 */
  async panels(pages: PanelDef[][]) {
    const p = new PanelScene(this.game, pages);
    this.game.push(p);
    await p.finished;
  }
}

