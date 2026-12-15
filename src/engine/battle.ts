// 潮汐引擎 · 回合制战斗
// 每回合先给全队下指令，再按速度结算。合并成「合体技」会取消治疗时，先由玩家决定。

import type { Game } from './game';
import { W, H } from './game';
import type { ActorDef, ComboDef, EnemyDef, ItemDef, SkillDef, Stats, StatusId } from './types';
import { addExp, statsOf, type Member } from './state';
import { COL, UIScene, drawBar, drawFace, drawText, drawWindow, setFont, type ListItem } from './ui';
import { FxSys } from './fx';
import { clamp, easeOut } from './util';

export type BattleResult = 'win' | 'lose' | 'escape';
export interface BattleOpts {
  bg?: string;
  boss?: boolean;
  music?: string;
  canLose?: boolean;
  keepMusic?: boolean;
  noEscape?: boolean;
}

interface Fighter {
  name: string;
  enemy: boolean;
  def?: EnemyDef;
  member?: Member;
  actor?: ActorDef;
  max: Stats;
  hp: number;
  mp: number;
  hpShown: number;
  status: Partial<Record<StatusId, number>>;
  /** 本回合已因麻痹无法行动。多次出手只结算一次麻痹。 */
  blockedByStun?: boolean;
  guard: boolean;
  x: number;
  y: number;
  ox: number;
  flash: number;
  shake: number;
  alpha: number;
  skills: string[];
}

interface Action {
  user: Fighter;
  type: 'attack' | 'skill' | 'item' | 'guard' | 'skip';
  skill?: SkillDef;
  item?: ItemDef;
  target?: Fighter;
  order: number;
  done?: boolean;
  /** 只对本次选择生效。撤回最后一位参与者的指令也会撤回确认。 */
  confirmedCombo?: string;
}

interface Popup {
  x: number;
  y: number;
  text: string;
  color: string;
  t: number;
  size: number;
}

const STATUS_LABEL: Record<StatusId, [string, string]> = {
  poison: ['毒', '#b98bff'],
  stun: ['麻', '#ffe38a'],
  atkUp: ['攻↑', '#ff9d7a'],
  defUp: ['防↑', '#8fd0ff'],
  defDown: ['防↓', '#c79bff'],
  atkDown: ['攻↓', '#c79bff'],
};
const STATUS_NAME: Record<StatusId, string> = {
  poison: '中毒',
  stun: '麻痹',
  atkUp: '力量提升',
  defUp: '防御提升',
  defDown: '防御下降',
  atkDown: '力量下降',
};

const ATTACK: SkillDef = { id: '_attack', name: '攻击', desc: '用手中的武器攻击一名敌人。', cost: 0, kind: 'phys', target: 'enemy', power: 1, anim: 'slash' };
const ENEMY_ATTACK: SkillDef = { ...ATTACK, anim: 'hit' };

// 画面下方 270px 留给指令与状态面板，所以站位都排在上半部分
const ENEMY_LAYOUT: Record<number, [number, number][]> = {
  1: [[340, 410]],
  2: [
    [240, 350],
    [450, 420],
  ],
  3: [
    [210, 300],
    [440, 340],
    [310, 424],
  ],
  4: [
    [190, 290],
    [400, 300],
    [300, 420],
    [500, 426],
  ],
};

export class BattleScene extends UIScene {
  opaque = true;
  readonly result: Promise<BattleResult>;
  private party: Fighter[] = [];
  private enemies: Fighter[] = [];
  private fx = new FxSys();
  private popups: Popup[] = [];
  private banner = '';
  private bannerHot = false;
  private bannerSub = '';
  private help = '';
  private waitConfirm: (() => void) | null = null;
  private targeting: { cands: Fighter[]; idx: number; all: boolean; resolve: (f: Fighter | null) => void } | null = null;
  private current: Fighter | null = null;
  private flashA = 0;
  private shakeT = 0;
  private queue: Action[] = [];
  private newCombos: ComboDef[] = [];
  private enraged = new Set<Fighter>();

  constructor(
    game: Game,
    enemyIds: string[],
    private o: BattleOpts = {},
  ) {
    super(game);
    const def = game.def;
    game.state.party.forEach((m, i) => {
      const max = statsOf(def, m);
      const actor = def.actors[m.id];
      this.party.push({
        name: actor.name,
        enemy: false,
        member: m,
        actor,
        max,
        hp: Math.min(m.hp, max.hp),
        mp: Math.min(m.mp, max.mp),
        hpShown: m.hp,
        status: {},
        guard: false,
        x: 880 + i * 62,
        y: 284 + i * 78,
        ox: 0,
        flash: 0,
        shake: 0,
        alpha: 1,
        skills: m.skills,
      });
    });
    const layout = ENEMY_LAYOUT[Math.min(4, enemyIds.length)] ?? ENEMY_LAYOUT[4];
    const counts: Record<string, number> = {};
    for (const id of enemyIds) counts[id] = (counts[id] ?? 0) + 1;
    const seen: Record<string, number> = {};
    enemyIds.slice(0, 4).forEach((id, i) => {
      const e = def.enemies[id];
      seen[id] = (seen[id] ?? 0) + 1;
      const suffix = counts[id] > 1 ? 'ABCD'[seen[id] - 1] : '';
      const [x, y] = e.boss ? [350, 438] : layout[i];
      this.enemies.push({ name: e.name + suffix, enemy: true, def: e, max: { ...e.stats }, hp: e.stats.hp, mp: e.stats.mp, hpShown: e.stats.hp, status: {}, guard: false, x, y, ox: 0, flash: 0, shake: 0, alpha: 1, skills: [] });
    });
    game.audio.playMusic(o.music ?? (o.boss ? game.system.bossMusic : game.system.battleMusic));
    this.result = this.run();
  }

  // ---------- 小工具 ----------

  private alive(list: Fighter[]) {
    return list.filter((f) => f.hp > 0);
  }
  private side(f: Fighter, opposite: boolean) {
    return f.enemy !== opposite ? this.enemies : this.party;
  }
  private atk(f: Fighter) {
    return f.max.atk * (f.status.atkUp ? 1.35 : 1) * (f.status.atkDown ? 0.75 : 1);
  }
  private dfn(f: Fighter) {
    return f.max.def * (f.status.defUp ? 1.5 : 1) * (f.status.defDown ? 0.65 : 1);
  }
  private get fast() {
    return this.game.input.down('confirm') || this.game.input.down('cancel');
  }
  private wait(sec: number) {
    return this.game.wait(this.fast ? sec * 0.35 : sec);
  }
  /** 顶部横幅提示，停留一会儿自动继续 */
  private async say(text: string, hold = 0.85, sub = '') {
    this.bannerHot = false;
    this.banner = text;
    this.bannerSub = sub;
    await this.wait(hold);
  }
  /** 横幅提示，等玩家按确认 */
  private async sayWait(text: string) {
    this.bannerHot = false;
    this.banner = text;
    this.bannerSub = '';
    await this.game.wait(0.15);
    await new Promise<void>((r) => (this.waitConfirm = r));
  }
  private popup(f: Fighter, text: string, color: string, size = 34) {
    this.popups.push({ x: f.x + (Math.random() - 0.5) * 30, y: f.y - (f.enemy ? (f.def!.size ?? 120) * 0.7 : 110), text, color, t: 0, size });
  }
  private center(f: Fighter): [number, number] {
    return [f.x + f.ox, f.y - (f.enemy ? f.def!.size * 0.45 : 60)];
  }

  // ---------- 主流程 ----------

  private async run(): Promise<BattleResult> {
    const first = this.enemies[0];
    await this.game.wait(0.4);
    await this.say(this.o.boss ? `${first.def!.name} 挡住了去路！` : `${first.def!.name}${this.enemies.length > 1 ? ' 等' : ''}出现了！`, 1.1);
    for (let round = 1; ; round++) {
      const cmds = await this.command();
      this.banner = '';
      this.help = '';
      let actions: Action[] = [];
      if (cmds === 'flee') {
        if (this.game.rng.chance(0.7)) {
          this.game.audio.sfx('escape');
          await this.say('成功脱离了战斗！', 0.9);
          return this.finish('escape');
        }
        await this.say('没能甩开敌人！', 0.8);
      } else actions = cmds;
      for (const e of this.alive(this.enemies)) {
        let n = e.def!.actions ?? 1;
        const en = e.def!.enrage;
        if (en && e.hp / e.max.hp <= en.below) {
          n = en.actions;
          if (!this.enraged.has(e)) {
            this.enraged.add(e);
            this.game.audio.sfx('debuff');
            this.shakeT = 0.5;
            await this.say(en.message ?? `${e.name} 狂暴了！`, 1.2);
          }
        }
        // 同一敌人的多次行动共享本轮预算，实际出手时才扣费。
        let availableMp = e.mp;
        for (let i = 0; i < n; i++) {
          const action = this.enemyAction(e, round, availableMp);
          availableMp -= action.skill!.cost;
          actions.push(action);
        }
      }
      for (const a of actions) a.order = a.type === 'guard' ? 9999 : a.user.max.spd * this.game.rng.range(0.85, 1.15);
      actions.sort((a, b) => b.order - a.order);
      this.queue = actions;
      for (const a of actions) {
        if (a.done) continue;
        await this.perform(a);
        const r = this.checkEnd();
        if (r) return this.finish(r);
      }
      await this.endRound();
      const r = this.checkEnd();
      if (r) return this.finish(r);
    }
  }

  private checkEnd(): BattleResult | null {
    // 回合末中毒可能让双方同时全灭，不能带着全员倒下的队伍回到地图。
    if (!this.alive(this.party).length) return 'lose';
    if (!this.alive(this.enemies).length) return 'win';
    return null;
  }

  // ---------- 指令阶段 ----------

  private async command(): Promise<Action[] | 'flee'> {
    const acts: (Action | null)[] = this.party.map(() => null);
    const order = this.party.map((_, i) => i).filter((i) => this.party[i].hp > 0);
    let k = 0;
    while (k < order.length) {
      const f = this.party[order[k]];
      if (f.status.stun) {
        acts[order[k]] = { user: f, type: 'skip', order: 0 };
        k++;
        continue;
      }
      this.current = f;
      this.banner = '';
      const a = await this.commandFor(f, !acts.some((act) => act && act.type !== 'skip'), acts);
      if (a === 'flee') {
        this.current = null;
        return 'flee';
      }
      if (a === null) {
        // 退回上一个人重选
        do k--;
        while (k >= 0 && acts[order[k]]?.type === 'skip');
        if (k < 0) k = 0;
        acts[order[k]] = null;
        continue;
      }
      acts[order[k]] = a;
      k++;
    }
    this.current = null;
    return acts.filter((a): a is Action => !!a);
  }

  private async commandFor(f: Fighter, isFirst: boolean, planned: readonly (Action | null)[]): Promise<Action | 'flee' | null> {
    const cmd = this.open({
      x: 30,
      y: 444,
      w: 220,
      rowH: 40,
      title: f.name,
      items: [{ label: '攻击' }, { label: '技能', disabled: !f.skills.length }, { label: '道具' }, { label: '防御' }, { label: '逃跑', disabled: !!this.o.noEscape || !!this.o.boss }],
      cancelable: !isFirst,
    });
    try {
      for (;;) {
        this.help = '';
        const c = await cmd.wait();
        if (c < 0) return null;
        if (c === 0) {
          const t = await this.pickTarget(this.alive(this.enemies), false);
          if (t) return { user: f, type: 'attack', skill: ATTACK, target: t, order: 0 };
        } else if (c === 1) {
          const a = await this.pickSkill(f, planned);
          if (a) return a;
        } else if (c === 2) {
          const a = await this.pickItem(f, planned);
          if (a) return a;
        } else if (c === 3) return { user: f, type: 'guard', order: 0 };
        else if (c === 4) return 'flee';
      }
    } finally {
      this.close(cmd);
    }
  }

  /** 合体技取代治疗、复活或净化时，不能默认牺牲这些效果。 */
  private replacedRecovery(combo: ComboDef) {
    return combo.needs.map((id) => this.game.def.skills[id]).find((s) =>
      (s.kind === 'heal' || s.kind === 'revive' || s.kind === 'cure') && s.kind !== combo.result.kind);
  }

  private async pickSkill(f: Fighter, planned: readonly (Action | null)[]): Promise<Action | null> {
    const def = this.game.def;
    const skills = f.skills.map((id) => def.skills[id]);
    const pending = planned.filter((a): a is Action => a?.type === 'skill');
    const choices = skills.map((skill) => this.findCombo({ user: f, type: 'skill', skill, order: 0 }, pending)?.combo);
    const items: ListItem[] = skills.map((s, i) => {
      const preview = choices[i];
      const combo = preview && this.game.state.combos.includes(preview.id) ? preview : undefined;
      return { label: (combo ? '✦ ' : '') + s.name, right: `${s.cost}`, disabled: f.mp < s.cost, desc: s.desc + (combo ? `　✦ 可引发${this.game.terms.combo}「${combo.name}」` : ''), color: combo ? COL.gold : undefined };
    });
    const list = this.open({ x: 262, y: 444, w: 360, title: `技能　${this.game.terms.mp} ${f.mp}/${f.max.mp}`, items, rows: 4, onMove: (i) => (this.help = items[i]?.desc ?? '') });
    try {
      for (;;) {
        const i = await list.wait();
        if (i < 0) return null;
        const s = skills[i];
        const t = await this.pickTargetFor(f, s);
        if (t === null) continue;
        const action: Action = { user: f, type: 'skill', skill: s, target: t, order: 0 };
        const combo = choices[i];
        const recovery = combo && this.replacedRecovery(combo);
        if (combo && recovery) {
          this.help = combo.desc;
          const answer = await this.pick({
            x: 354, y: 232, w: 572, title: `发动${this.game.terms.combo}「${combo.name}」？`,
            items: [
              { label: `分别出招，保留「${recovery.name}」` },
              { label: `发动「${combo.name}」，放弃「${recovery.name}」` },
            ],
          });
          if (answer < 0) continue;
          if (answer === 1) action.confirmedCombo = combo.id;
        }
        return action;
      }
    } finally {
      this.close(list);
      this.help = '';
    }
  }

  private async pickItem(f: Fighter, planned: readonly (Action | null)[]): Promise<Action | null> {
    const def = this.game.def;
    const inv = this.game.state.inventory;
    // 从本轮有效指令推算余量。退回重选时撤掉指令即可释放，不提前改背包。
    const ids = Object.keys(inv).filter((id) => def.items[id]?.type === 'consumable' && inv[id] > 0);
    if (!ids.length) {
      this.help = '背包里没有能用的道具。';
      this.game.audio.sfx('error');
      await this.game.wait(0.6);
      return null;
    }
    const items: ListItem[] = ids.map((id) => {
      const reserved = planned.filter((a) => a?.type === 'item' && a.item?.id === id).length;
      const remaining = Math.max(0, inv[id] - reserved);
      const desc = remaining ? def.items[id].desc : '本回合已安排其他队员使用，取消之前的指令可重新分配。';
      return { label: def.items[id].name, right: `×${remaining}`, desc, disabled: !remaining };
    });
    const list = this.open({ x: 262, y: 444, w: 360, title: '道具', items, rows: 4, onMove: (i) => (this.help = items[i]?.desc ?? '') });
    try {
      for (;;) {
        const i = await list.wait();
        if (i < 0) return null;
        if (items[i].disabled) continue;
        const it = def.items[ids[i]];
        const cands = it.revive ? this.party.filter((p) => p.hp <= 0) : this.alive(this.party);
        if (!cands.length) {
          this.help = '现在没有人需要它。';
          this.game.audio.sfx('error');
          continue;
        }
        const t = await this.pickTarget(cands, false);
        if (t) return { user: f, type: 'item', item: it, target: t, order: 0 };
      }
    } finally {
      this.close(list);
      this.help = '';
    }
  }

  /** 返回 Fighter=单体目标，undefined=不需要选（全体/自身），null=取消 */
  private async pickTargetFor(f: Fighter, s: SkillDef): Promise<Fighter | undefined | null> {
    const offensive = s.kind === 'phys' || s.kind === 'magic' || s.kind === 'debuff';
    if (s.target === 'self') return undefined;
    if (s.target === 'enemies' || s.target === 'allies') {
      const t = await this.pickTarget(this.alive(offensive ? this.enemies : this.party), true);
      return t ? undefined : null;
    }
    const cands = offensive ? this.alive(this.enemies) : s.kind === 'revive' ? this.party.filter((p) => p.hp <= 0) : this.alive(this.party);
    if (!cands.length) {
      this.help = '现在没有合适的对象。';
      this.game.audio.sfx('error');
      return null;
    }
    return this.pickTarget(cands, false);
  }

  private pickTarget(cands: Fighter[], all: boolean): Promise<Fighter | null> {
    return new Promise((resolve) => {
      this.targeting = { cands, idx: 0, all, resolve };
    });
  }

  // ---------- 敌人 AI ----------

  private enemyAction(e: Fighter, round: number, availableMp = e.mp): Action {
    const def = this.game.def;
    const pool = e.def!.skills.filter((s) =>
      (s.minTurn ?? 0) <= round && (s.hpBelow === undefined || e.hp / e.max.hp <= s.hpBelow)
      && (s.skill === '_attack' || def.skills[s.skill]?.cost <= availableMp));
    const pickDef = pool.length ? this.game.rng.weighted(pool) : { skill: '_attack', weight: 1 };
    const skill = pickDef.skill === '_attack' ? ENEMY_ATTACK : def.skills[pickDef.skill];
    const targets = this.alive(this.party);
    return { user: e, type: skill === ENEMY_ATTACK ? 'attack' : 'skill', skill, target: this.game.rng.pick(targets), order: 0 };
  }

  // ---------- 结算 ----------

  /** 传入已选指令时预览配方；实际结算时重新核对付费能力、状态及玩家确认。 */
  private findCombo(a: Action, planned?: readonly Action[]): { combo: ComboDef; partners: Action[] } | null {
    if (a.user.enemy || a.type !== 'skill' || !a.skill || a.user.mp < a.skill.cost) return null;
    // 需要人数多的配方优先
    const combos = [...this.game.def.combos].sort((x, y) => y.needs.length - x.needs.length);
    for (const combo of combos) {
      const needs = [...combo.needs];
      const si = needs.indexOf(a.skill.id);
      if (si < 0) continue;
      needs.splice(si, 1);
      const partners: Action[] = [];
      let ok = true;
      for (const need of needs) {
        const p = (planned ?? this.queue).find((q) => q.user !== a.user && !q.done && !partners.includes(q) && !q.user.enemy && q.type === 'skill' && q.skill?.id === need && q.user.hp > 0 && !q.user.status.stun && q.user.mp >= q.skill.cost);
        if (!p) {
          ok = false;
          break;
        }
        partners.push(p);
      }
      if (!ok) continue;
      if (!planned && this.replacedRecovery(combo) && ![a, ...partners].some((p) => p.confirmedCombo === combo.id)) continue;
      return { combo, partners };
    }
    return null;
  }

  private resolveTargets(u: Fighter, s: SkillDef, chosen?: Fighter): Fighter[] {
    const offensive = s.kind === 'phys' || s.kind === 'magic' || s.kind === 'debuff';
    const list = this.side(u, offensive);
    if (s.kind === 'revive') {
      const fallen = list.filter((f) => f.hp <= 0);
      if (s.target === 'self') return u.hp <= 0 ? [u] : [];
      if (s.target === 'allies' || s.target === 'enemies') return fallen;
      return chosen && fallen.includes(chosen) ? [chosen] : fallen.slice(0, 1);
    }
    const live = this.alive(list);
    switch (s.target) {
      case 'self':
        return [u];
      case 'enemies':
      case 'allies':
        return live;
      default:
        if (chosen && chosen.hp > 0 && list.includes(chosen)) return [chosen];
        if (!live.length) return [];
        if (offensive) return [this.game.rng.pick(live)];
        return [live.reduce((a, b) => (a.hp / a.max.hp < b.hp / b.max.hp ? a : b))];
    }
  }

  private async step(users: Fighter[], dist: number) {
    await this.game.tween(this.fast ? 0.06 : 0.14, (k) => {
      for (const u of users) u.ox = (u.enemy ? 1 : -1) * dist * easeOut(k);
    });
  }
  private async stepBack(users: Fighter[]) {
    const from = users.map((u) => u.ox);
    await this.game.tween(this.fast ? 0.06 : 0.14, (k) => users.forEach((u, i) => (u.ox = from[i] * (1 - easeOut(k)))));
  }

  private async perform(a: Action) {
    a.done = true;
    const u = a.user;
    const g = this.game;
    if (u.hp <= 0) return;
    if (u.status.stun) {
      if (u.blockedByStun) return;
      u.blockedByStun = true;
      await this.say(`${u.name} 麻痹了，动弹不得！`, 0.7);
      return;
    }
    if (a.type === 'skip') return;
    if (a.type === 'guard') {
      u.guard = true;
      await this.say(`${u.name} 摆出防御架势。`, 0.45);
      return;
    }
    if (a.type === 'item') {
      const it = a.item!;
      if (g.state.count(it.id) <= 0) {
        await this.say(`${it.name} 已经用完了。`, 0.6);
        return;
      }
      const candidates = it.revive ? this.party.filter((p) => p.hp <= 0) : this.alive(this.party);
      const t = a.target && candidates.includes(a.target) ? a.target : candidates[0];
      if (!t) return;
      g.state.addItem(it.id, -1);
      this.banner = `${u.name} 使用了「${it.name}」`;
      await this.step([u], 30);
      const [cx, cy] = this.center(t);
      this.fx.spawn('heal', cx, cy);
      g.audio.sfx('heal');
      await this.wait(0.3);
      if (it.revive && t.hp <= 0) {
        t.hp = Math.max(1, Math.round(t.max.hp * 0.4));
        t.alpha = 1;
        this.popup(t, '复苏', COL.good);
      }
      if (it.heal && t.hp > 0) {
        const n = Math.min(it.heal, t.max.hp - t.hp);
        t.hp += n;
        this.popup(t, `+${n}`, COL.good);
      }
      if (it.healMp && t.hp > 0) {
        const n = Math.min(it.healMp, t.max.mp - t.mp);
        t.mp += n;
        this.popup(t, `${g.terms.mp}+${n}`, COL.mp, 28);
      }
      if (it.cure) {
        for (const k of ['poison', 'stun', 'atkDown', 'defDown'] as StatusId[]) delete t.status[k];
        this.popup(t, '异常解除', COL.good, 28);
      }
      await this.wait(0.5);
      await this.stepBack([u]);
      return;
    }

    const cost = a.skill!.cost;
    if (u.mp < cost) {
      await this.say(`${u.name} 的${g.terms.mp}不足！`, 0.7);
      return;
    }
    const found = this.findCombo(a);
    const combo = found?.combo;
    const skill = combo?.result ?? a.skill!;
    // 前面行动可能已复活目标。确认仍有可作用对象，再消耗自己和合体队友的资源。
    const targets = this.resolveTargets(u, skill, a.target);
    if (!targets.length) return;
    const users = [u];
    u.mp -= cost;
    if (found) {
      for (const p of found.partners) {
        p.done = true;
        p.user.mp -= p.skill!.cost;
        users.push(p.user);
      }
    }

    if (combo) {
      this.banner = `${g.terms.combo}「${combo.name}」！`;
      this.bannerHot = true;
      this.bannerSub = users.map((x) => x.name).join(' × ');
    } else {
      this.bannerHot = false;
      this.banner = a.type === 'attack' ? `${u.name} 的攻击！` : `${u.name} 使出「${skill.name}」！`;
      this.bannerSub = '';
    }
    await this.step(users, combo ? 60 : 40);
    if (combo) {
      g.audio.sfx('combo');
      this.flashA = 0.8;
      this.fx.spawn('combo', W / 2 - 180, 400);
      await this.wait(0.45);
    }
    for (const t of targets) {
      const [cx, cy] = this.center(t);
      this.fx.spawn(skill.anim, cx, cy);
    }
    const sfxMap: Record<string, string> = { slash: 'slash', hit: 'hit', dark: 'debuff', poison: 'debuff' };
    g.audio.sfx(sfxMap[skill.anim] ?? skill.anim);
    await this.wait(0.3);
    for (const t of targets) this.apply(users, skill, t, !!combo);
    await this.wait(0.5);
    await this.stepBack(users);
    // 倒下的敌人淡出
    const dying = this.enemies.filter((e) => e.hp <= 0 && e.alpha > 0.99);
    if (dying.length) {
      g.audio.sfx('defeat');
      await g.tween(this.fast ? 0.15 : 0.4, (k) => dying.forEach((e) => (e.alpha = 1 - k)));
    }
    if (combo && !g.state.combos.includes(combo.id)) {
      g.state.combos.push(combo.id);
      this.newCombos.push(combo);
      g.audio.sfx('levelup');
      await this.say(`发现了${g.terms.combo}「${combo.name}」！`, 1.3, `已记入${g.terms.comboBook}`);
    }
  }

  private apply(users: Fighter[], s: SkillDef, t: Fighter, isCombo: boolean) {
    const g = this.game;
    const rng = g.rng;
    const best = (fn: (f: Fighter) => number) => Math.max(...users.map(fn)) * (isCombo ? 1.15 : 1);
    if (s.kind === 'phys' || s.kind === 'magic') {
      const raw = s.kind === 'phys' ? best((f) => this.atk(f)) - this.dfn(t) / 2 : best((f) => f.max.mag) - t.max.res / 2;
      let dmg = Math.max(1, raw) * s.power * rng.range(0.9, 1.1);
      let tag = '';
      const el = s.element ?? 'none';
      if (t.def?.weak?.includes(el)) {
        dmg *= 1.5;
        tag = '弱点！';
      } else if (t.def?.resist?.includes(el)) {
        dmg *= 0.5;
        tag = '抵抗';
      }
      const crit = s.kind === 'phys' && !isCombo && rng.chance(0.08);
      if (crit) {
        dmg *= 1.5;
        tag = '会心！';
      }
      if (t.guard) dmg *= 0.5;
      const n = Math.max(1, Math.round(dmg));
      t.hp = Math.max(0, t.hp - n);
      t.flash = 1;
      t.shake = 0.3;
      this.popup(t, `${n}`, t.enemy ? '#ffffff' : '#ff9a8a', crit || isCombo ? 46 : 36);
      if (tag) this.popups.push({ x: t.x, y: t.y - (t.enemy ? t.def!.size * 0.7 : 110) - 40, text: tag, color: COL.gold, t: -0.1, size: 24 });
      if (crit) g.audio.sfx('crit');
      else if (s.anim !== 'hit') g.audio.sfx('hit');
      if (!t.enemy || crit || isCombo) this.shakeT = isCombo ? 0.45 : 0.2;
      if (t.hp <= 0) t.status = {};
    } else if (s.kind === 'heal') {
      if (t.hp <= 0) return;
      const amt = Math.round((best((f) => f.max.mag) * 1.3 + 8) * s.power * rng.range(0.95, 1.05));
      const n = Math.min(amt, t.max.hp - t.hp);
      t.hp += n;
      this.popup(t, `+${n}`, COL.good);
    } else if (s.kind === 'revive') {
      if (t.hp > 0) return;
      t.hp = Math.max(1, Math.round(t.max.hp * s.power));
      t.alpha = 1;
      this.popup(t, '复苏', COL.good);
    } else if (s.kind === 'cure') {
      for (const k of ['poison', 'stun', 'atkDown', 'defDown'] as StatusId[]) delete t.status[k];
      this.popup(t, '异常解除', COL.good, 28);
    }
    if (s.status && t.hp > 0) {
      if (rng.chance(s.status.chance)) {
        // 攻防增减益持续指定的完整回合。中毒当轮结算，麻痹只计算实际阻断行动的回合。
        const { id, turns } = s.status;
        if (id === 'stun') t.blockedByStun = false;
        t.status[id] = turns + (id === 'poison' || id === 'stun' ? 0 : 1);
        const [lab, col] = STATUS_LABEL[s.status.id];
        this.popups.push({ x: t.x + 30, y: t.y - (t.enemy ? t.def!.size * 0.5 : 80), text: STATUS_NAME[s.status.id] ?? lab, color: col, t: -0.25, size: 24 });
      }
    }
  }

  private async endRound() {
    const all = [...this.party, ...this.enemies];
    let poisoned = false;
    for (const f of all) {
      f.guard = false;
      if (f.hp <= 0) continue;
      if (f.status.poison) {
        const n = Math.max(1, Math.floor(f.max.hp * 0.06));
        f.hp = Math.max(0, f.hp - n);
        this.popup(f, `${n}`, '#b98bff', 28);
        const [cx, cy] = this.center(f);
        this.fx.spawn('poison', cx, cy);
        poisoned = true;
      }
      for (const k of Object.keys(f.status) as StatusId[]) {
        if (k === 'stun' && !f.blockedByStun) continue;
        f.status[k]! -= 1;
        if (f.status[k]! <= 0) delete f.status[k];
      }
      f.blockedByStun = false;
      if (f.hp <= 0) f.status = {};
    }
    if (poisoned) {
      this.game.audio.sfx('debuff');
      await this.wait(0.6);
      const dying = this.enemies.filter((e) => e.hp <= 0 && e.alpha > 0.99);
      if (dying.length) await this.game.tween(0.3, (k) => dying.forEach((e) => (e.alpha = 1 - k)));
    }
  }

  private async finish(r: BattleResult): Promise<BattleResult> {
    const g = this.game;
    const def = g.def;
    this.current = null;
    if (r === 'win') {
      g.audio.playMusic(g.system.victoryMusic);
      const exp = this.enemies.reduce((s, e) => s + e.def!.exp, 0);
      const gold = this.enemies.reduce((s, e) => s + e.def!.gold, 0);
      g.state.gold += gold;
      await this.sayWait(`战斗胜利！　获得 ${exp} 经验、${gold} ${g.terms.currency}`);
      for (const e of this.enemies)
        for (const d of e.def!.drops ?? [])
          if (g.rng.chance(d.chance)) {
            g.state.addItem(d.item, 1);
            g.audio.sfx('item');
            await this.sayWait(`${e.def!.name} 掉落了「${def.items[d.item].name}」！`);
          }
      for (const f of this.party) {
        const m = f.member!;
        m.hp = f.hp;
        m.mp = f.mp;
        if (f.hp <= 0) continue;
        const res = addExp(def, m, exp);
        if (res.levels > 0) {
          f.max = statsOf(def, m);
          f.hp = m.hp;
          f.mp = m.mp;
          g.audio.sfx('levelup');
          const [cx, cy] = this.center(f);
          this.fx.spawn('buff', cx, cy);
          await this.sayWait(`${f.name} 升到了 ${m.level} 级！`);
          for (const sk of res.learned) await this.sayWait(`${f.name} 学会了「${def.skills[sk].name}」！`);
        }
      }
    } else {
      for (const f of this.party) {
        f.member!.hp = f.hp;
        f.member!.mp = f.mp;
      }
      if (r === 'lose') {
        g.audio.sfx('defeat');
        await this.say('队伍全灭了……', 1.8);
      }
    }
    return r;
  }

  // ---------- 更新与绘制 ----------

  update(dt: number) {
    super.update(dt);
    const inp = this.game.input;
    if (this.waitConfirm && (inp.pressed('confirm') || inp.pressed('cancel'))) {
      const r = this.waitConfirm;
      this.waitConfirm = null;
      this.game.audio.sfx('cursor');
      r();
    }
    const tg = this.targeting;
    if (tg) {
      const n = tg.cands.length;
      if (!tg.all) {
        let i = tg.idx;
        if (inp.repeat('down') || inp.repeat('right')) i = (i + 1) % n;
        if (inp.repeat('up') || inp.repeat('left')) i = (i + n - 1) % n;
        if (i !== tg.idx) {
          tg.idx = i;
          this.game.audio.sfx('cursor');
        }
      }
      if (inp.pressed('confirm')) {
        this.targeting = null;
        this.game.audio.sfx('confirm');
        tg.resolve(tg.cands[tg.idx]);
      } else if (inp.pressed('cancel')) {
        this.targeting = null;
        this.game.audio.sfx('cancel');
        tg.resolve(null);
      }
    }
    this.fx.update(dt);
    this.flashA = Math.max(0, this.flashA - dt * 2.2);
    this.shakeT = Math.max(0, this.shakeT - dt);
    for (const f of [...this.party, ...this.enemies]) {
      f.flash = Math.max(0, f.flash - dt * 4);
      f.shake = Math.max(0, f.shake - dt);
      f.hpShown += (f.hp - f.hpShown) * Math.min(1, dt * 8);
    }
    for (const p of this.popups) p.t += dt;
    this.popups = this.popups.filter((p) => p.t < 1.1);
  }

  draw(ctx: CanvasRenderingContext2D) {
    const g = this.game;
    const t = g.time;
    const art = g.art;
    ctx.save();
    if (this.shakeT > 0) ctx.translate((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 10);
    art.drawBackground(ctx, this.o.bg ?? g.system.battleBg, t, W, H);

    const tg = this.targeting;
    const isTarget = (f: Fighter) => !!tg && (tg.all ? tg.cands.includes(f) : tg.cands[tg.idx] === f);
    const all = [...this.enemies, ...this.party].sort((a, b) => a.y - b.y);
    for (const f of all) {
      if (f.alpha <= 0.01) continue;
      const sx = f.shake > 0 ? Math.sin(t * 90) * 7 * (f.shake / 0.3) : 0;
      const x = f.x + f.ox + sx;
      ctx.save();
      if (f.enemy) {
        ctx.globalAlpha = f.alpha;
        // 脚下的影子
        ctx.fillStyle = 'rgba(0,10,30,0.35)';
        ctx.beginPath();
        ctx.ellipse(x, f.y + 4, f.def!.size * 0.42, f.def!.size * 0.1, 0, 0, Math.PI * 2);
        ctx.fill();
        art.drawEnemy(ctx, f.def!.art, x, f.y, f.def!.size, t + f.x * 0.01);
        if (f.flash > 0) {
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = f.flash * 0.7 * f.alpha;
          art.drawEnemy(ctx, f.def!.art, x, f.y, f.def!.size, t + f.x * 0.01);
        }
      } else {
        const ko = f.hp <= 0;
        const active = this.current === f;
        const bob = active ? Math.sin(t * 6) * 3 : 0;
        if (ko) {
          ctx.globalAlpha = 0.75;
          ctx.translate(x + 30, f.y - 8);
          ctx.rotate(Math.PI / 2);
          art.drawSprite(ctx, f.actor!.sprite, 0, 0, 'left', 0, 2.3);
        } else {
          if (active) {
            ctx.fillStyle = `rgba(127,233,255,${0.25 + Math.sin(t * 6) * 0.1})`;
            ctx.beginPath();
            ctx.ellipse(x, f.y + 2, 52, 14, 0, 0, Math.PI * 2);
            ctx.fill();
          }
          const frame = f.ox !== 0 ? 1 : 0;
          art.drawSprite(ctx, f.actor!.sprite, x - (active ? 16 : 0), f.y + bob, 'left', frame, 2.3);
          if (f.flash > 0) {
            ctx.globalCompositeOperation = 'lighter';
            ctx.globalAlpha = f.flash * 0.6;
            art.drawSprite(ctx, f.actor!.sprite, x - (active ? 16 : 0), f.y + bob, 'left', frame, 2.3);
          }
          if (f.guard) {
            ctx.globalCompositeOperation = 'source-over';
            ctx.globalAlpha = 0.5 + Math.sin(t * 8) * 0.15;
            ctx.strokeStyle = '#9fe8ff';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(x - 30, f.y - 60, 62, Math.PI * 0.6, Math.PI * 1.4);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
      // 敌人血条
      if (f.enemy && f.hp > 0) {
        const bw = Math.min(150, Math.max(80, f.def!.size * 0.7));
        drawBar(ctx, f.x - bw / 2, f.y + 16, bw, 8, f.hpShown / f.max.hp, '#ff7a7a');
        this.drawStatus(ctx, f, f.x - bw / 2, f.y + 30);
      }
    }
    this.fx.draw(ctx);
    ctx.restore();

    // 目标光标
    if (tg)
      for (const f of tg.all ? tg.cands : [tg.cands[tg.idx]]) {
        if (!f) continue;
        const top = f.y - (f.enemy ? f.def!.size : 150) - 18 + Math.sin(t * 7) * 5;
        ctx.fillStyle = COL.gold;
        ctx.shadowColor = COL.gold;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(f.x - 14, top - 18);
        ctx.lineTo(f.x + 14, top - 18);
        ctx.lineTo(f.x, top);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
        if (!tg.all) {
          setFont(ctx, 22, true);
          const nw = ctx.measureText(f.name).width + 36;
          drawWindow(ctx, f.x - nw / 2, top - 64, nw, 38, 0.95);
          drawText(ctx, f.name, f.x, top - 57, { size: 22, bold: true, align: 'center' });
        }
      }
    void isTarget;

    // 伤害数字
    for (const p of this.popups) {
      if (p.t < 0) continue;
      const k = p.t / 1.1;
      const y = p.y - easeOut(Math.min(1, k * 2)) * 46;
      ctx.globalAlpha = clamp(2.2 - k * 2.4, 0, 1);
      setFont(ctx, p.size, true);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 6;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(10,16,40,0.9)';
      ctx.strokeText(p.text, p.x, y);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.x, y);
      ctx.globalAlpha = 1;
    }

    if (this.flashA > 0) {
      ctx.fillStyle = `rgba(230,250,255,${this.flashA})`;
      ctx.fillRect(0, 0, W, H);
    }
    this.drawHud(ctx);
    this.drawWidgets(ctx);

    // 顶部横幅 / 技能说明
    const text = this.help || this.banner;
    if (text) {
      const sub = this.help ? '' : this.bannerSub;
      setFont(ctx, 26, !this.help);
      const tw = Math.min(W - 80, Math.max(420, ctx.measureText(text).width + 90));
      drawWindow(ctx, (W - tw) / 2, 22, tw, sub ? 92 : 62, 0.92);
      drawText(ctx, text, W / 2, 38, { size: this.help ? 23 : 26, bold: !this.help, align: 'center', color: this.bannerHot && !this.help ? COL.gold : COL.text });
      if (sub) drawText(ctx, sub, W / 2, 76, { size: 20, align: 'center', color: COL.accent });
      if (this.waitConfirm && Math.sin(t * 6) > -0.3) drawText(ctx, '▼', (W + tw) / 2 - 34, 46, { size: 16, color: COL.accent });
    }
  }

  private drawStatus(ctx: CanvasRenderingContext2D, f: Fighter, x: number, y: number) {
    let sx = x;
    for (const k of Object.keys(f.status) as StatusId[]) {
      const [lab, col] = STATUS_LABEL[k];
      setFont(ctx, 16, true);
      const w = ctx.measureText(lab).width + 12;
      ctx.fillStyle = 'rgba(8,14,34,0.85)';
      ctx.fillRect(sx, y, w, 22);
      drawText(ctx, lab, sx + 6, y + 3, { size: 16, bold: true, color: col, shadow: false });
      sx += w + 4;
    }
  }

  private drawHud(ctx: CanvasRenderingContext2D) {
    const n = this.party.length;
    const rowH = 62;
    const hw = 600;
    const hh = n * rowH + 24;
    const hx = W - hw - 30,
      hy = H - hh - 22;
    drawWindow(ctx, hx, hy, hw, hh, 0.9);
    this.party.forEach((f, i) => {
      const y = hy + 12 + i * rowH;
      if (this.current === f) {
        ctx.fillStyle = 'rgba(110,200,255,0.16)';
        ctx.fillRect(hx + 8, y, hw - 16, rowH - 4);
      }
      drawFace(this.game, ctx, f.actor!.portrait, hx + 18, y + 3, 52, f.hp <= 0 ? 'shut' : f.hp < f.max.hp * 0.3 ? 'sad' : 'normal');
      drawText(ctx, f.name, hx + 84, y + 4, { size: 22, bold: true, color: f.hp <= 0 ? COL.bad : COL.text });
      drawText(ctx, `Lv ${f.member!.level}`, hx + 84, y + 33, { size: 16, color: COL.dim });
      this.drawStatus(ctx, f, hx + 136, y + 32);
      // 生命
      drawText(ctx, this.game.terms.hp, hx + 232, y + 6, { size: 16, color: COL.dim });
      drawText(ctx, `${Math.round(f.hpShown)}`, hx + 378, y + 1, { size: 24, bold: true, align: 'right', color: f.hp < f.max.hp * 0.3 ? COL.bad : COL.text });
      drawText(ctx, `/${f.max.hp}`, hx + 380, y + 8, { size: 16, color: COL.dim });
      drawBar(ctx, hx + 232, y + 34, 190, 9, f.hpShown / f.max.hp, f.hp < f.max.hp * 0.3 ? '#ff7a7a' : COL.hp);
      // MP
      drawText(ctx, this.game.terms.mp, hx + 440, y + 6, { size: 16, color: COL.dim });
      drawText(ctx, `${f.mp}`, hx + 540, y + 1, { size: 24, bold: true, align: 'right' });
      drawText(ctx, `/${f.max.mp}`, hx + 542, y + 8, { size: 16, color: COL.dim });
      drawBar(ctx, hx + 440, y + 34, 140, 9, f.mp / Math.max(1, f.max.mp), COL.mp);
    });
  }
}
