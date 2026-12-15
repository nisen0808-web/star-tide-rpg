import { TideField, type FieldState } from './field';
// 潮汐引擎 · 存档数据与队伍数值

import type { GameDef, Stats, StatKey, ItemDef, SystemDef, Terms } from './types';
import type { Dir } from './util';

export interface Member {
  id: string;
  level: number;
  exp: number;
  hp: number;
  mp: number;
  equip: { weapon?: string; armor?: string; acc?: string };
  skills: string[];
}

export type EquipSlot = 'weapon' | 'armor' | 'acc';
export const EQUIP_SLOTS: EquipSlot[] = ['weapon', 'armor', 'acc'];
export const SLOT_NAMES: Record<EquipSlot, string> = { weapon: '武器', armor: '防具', acc: '饰品' };
export const STAT_NAMES: Record<StatKey, string> = {
  hp: '生命',
  mp: '魔力',
  atk: '攻击',
  def: '防御',
  mag: '魔攻',
  res: '魔防',
  spd: '速度',
};

/** 合并游戏自定义的用语与引擎默认值 */
export function resolveTerms(def: GameDef): Terms {
  const t = def.terms ?? {};
  const stats = { ...STAT_NAMES, ...(t.stats ?? {}) };
  return {
    currency: t.currency ?? '金币',
    hp: t.hp ?? stats.hp,
    mp: t.mp ?? stats.mp,
    combo: t.combo ?? '合体技',
    comboBook: t.comboBook ?? '合体技手册',
    stats,
  };
}

export function resolveSystem(def: GameDef): SystemDef {
  return { battleMusic: 'battle', bossMusic: 'boss', victoryMusic: 'victory', battleBg: 'battle', ...(def.system ?? {}) };
}
export const STAT_KEYS: StatKey[] = ['hp', 'mp', 'atk', 'def', 'mag', 'res', 'spd'];
export const MAX_LEVEL = 30;

export class GameState {
  field:FieldState = TideField.restore();
  party: Member[] = [];
  inventory: Record<string, number> = {};
  gold = 0;
  flags: Record<string, number | string | boolean> = {};
  map = '';
  x = 0;
  y = 0;
  dir: Dir = 'down';
  playTime = 0;
  steps = 0;
  /** 已发现的合体技 */
  combos: string[] = [];

  flag(k: string): boolean {
    return !!this.flags[k];
  }
  count(item: string): number {
    return this.inventory[item] ?? 0;
  }
  addItem(item: string, n = 1) {
    this.inventory[item] = (this.inventory[item] ?? 0) + n;
    if (this.inventory[item] <= 0) delete this.inventory[item];
  }
  member(id: string): Member | undefined {
    return this.party.find((m) => m.id === id);
  }
}

export function statsOf(def: GameDef, m: Member): Stats {
  const a = def.actors[m.id];
  const out = {} as Stats;
  for (const k of STAT_KEYS) out[k] = Math.round(a.base[k] + a.growth[k] * (m.level - 1));
  for (const slot of EQUIP_SLOTS) {
    const it = m.equip[slot] ? def.items[m.equip[slot]!] : undefined;
    if (it?.stats) for (const k of STAT_KEYS) out[k] += it.stats[k] ?? 0;
  }
  return out;
}

export const expToNext = (level: number) => Math.round(14 * Math.pow(level, 1.9));

export function createMember(def: GameDef, id: string, level = 1): Member {
  const a = def.actors[id];
  const m: Member = { id, level, exp: 0, hp: 1, mp: 0, equip: { ...a.equip }, skills: [] };
  m.skills = a.learn.filter((l) => l.level <= level).map((l) => l.skill);
  const s = statsOf(def, m);
  m.hp = s.hp;
  m.mp = s.mp;
  return m;
}

/** 加经验，返回升了几级、学会了哪些技能 */
export function addExp(def: GameDef, m: Member, exp: number): { levels: number; learned: string[] } {
  const a = def.actors[m.id];
  let levels = 0;
  const learned: string[] = [];
  m.exp += exp;
  while (m.level < MAX_LEVEL && m.exp >= expToNext(m.level)) {
    m.exp -= expToNext(m.level);
    const before = statsOf(def, m);
    m.level++;
    levels++;
    const after = statsOf(def, m);
    // 升级时把新增的上限直接补到当前值上
    if (m.hp > 0) m.hp += after.hp - before.hp;
    m.mp += after.mp - before.mp;
    for (const l of a.learn)
      if (l.level === m.level && !m.skills.includes(l.skill)) {
        m.skills.push(l.skill);
        learned.push(l.skill);
      }
  }
  return { levels, learned };
}

export function canEquip(item: ItemDef, memberId: string): boolean {
  return !item.users || item.users.includes(memberId);
}

export function healAll(def: GameDef, s: GameState) {
  for (const m of s.party) {
    const st = statsOf(def, m);
    m.hp = st.hp;
    m.mp = st.mp;
  }
}

// ---------- 存档 ----------
// 发布成在线页面后，localStorage 只属于当前浏览器，而且某些环境下会直接抛异常，
// 所以读写都包了 try/catch，失败时退回到内存里的临时存档。

// Only failed writes override storage. A successful save hands that slot
// back to localStorage, including later changes made in other tabs.
const unsaved = new Map<string, string>();

function storeGet(key: string): string | null {
  if (unsaved.has(key)) return unsaved.get(key)!;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storeSet(key: string, value: string): boolean {
  try {
    window.localStorage.setItem(key, value);
    unsaved.delete(key);
    return true;
  } catch {
    unsaved.set(key, value);
    return false;
  }
}

export interface SlotInfo {
  mapName: string;
  level: number;
  playTime: number;
  party: string[];
  savedAt: number;
}

export function saveGame(def: GameDef, s: GameState, slot: number): boolean {
  const data = {
    v: 1,
    savedAt: Date.now(),
    state: { ...s },
  };
  return storeSet(`${def.saveKey}:${slot}`, JSON.stringify(data));
}

const own = (o: object, id: unknown): id is string =>
  typeof id === 'string' && Object.prototype.hasOwnProperty.call(o, id);
const record = (v: unknown): v is Record<string, unknown> =>
  v !== null && typeof v === 'object' && !Array.isArray(v);
const natural = (v: unknown): v is number => typeof v === 'number' && Number.isSafeInteger(v) && v >= 0;

function validMember(def: GameDef, m: Member) {
  if (!record(m) || typeof m.id !== 'string' || !natural(m.level) || m.level < 1 || m.level > MAX_LEVEL) return false;
  // 独立运行的 TideField 宿主没有战斗角色表。
  if (!def.actors) return true;
  if (!own(def.actors, m.id) || !natural(m.exp) || !natural(m.hp) || !natural(m.mp)) return false;
  if (!Array.isArray(m.skills) || !m.skills.every(id => own(def.skills, id))) return false;
  if (!record(m.equip)) return false;
  for (const [slot, id] of Object.entries(m.equip)) {
    if (!own(def.items, id) || !EQUIP_SLOTS.includes(slot as EquipSlot)) return false;
    const it = def.items[id];
    if (it.type !== slot || !canEquip(it, m.id)) return false;
  }
  const max = statsOf(def, m);
  return m.hp <= max.hp && m.mp <= max.mp;
}

/** 记录列表和实际载入走同一条校验路径。旧档缺少的新字段沿用 GameState 默认值。 */
function decodeSave(def: GameDef, raw: string | null) {
  if (raw === null) return null;
  try {
    const data = JSON.parse(raw);
    if (!record(data) || data.v !== 1 || !record(data.state)) return null;
    const source = data.state;
    const s = new GameState();
    // 只复制已声明的数据字段，存档键不能覆盖原型或方法。
    for (const key of Object.keys(s)) if (own(source, key)) Reflect.set(s, key, source[key]);
    if (!own(def.maps, s.map) || !natural(s.x) || !natural(s.y) || !['down', 'left', 'right', 'up'].includes(s.dir)) return null;
    const grid = def.maps[s.map].grid;
    if (grid && (!own(source, 'x') || !own(source, 'y') || s.y >= grid.length || s.x >= grid[s.y].length)) return null;
    if (!Array.isArray(s.party) || !s.party.every(m => validMember(def, m))) return null;
    if (def.actors && Object.keys(def.actors).length && !s.party.length) return null;
    if (new Set(s.party.map(m => m.id)).size !== s.party.length) return null;
    if (!natural(s.gold) || !natural(s.steps) || !Number.isFinite(s.playTime) || s.playTime < 0) return null;
    if (!record(s.inventory) || !Object.entries(s.inventory).every(([id, n]) => own(def.items, id) && natural(n))) return null;
    if (!record(s.flags) || !Object.values(s.flags).every(v => typeof v === 'boolean' || typeof v === 'string' || Number.isFinite(v))) return null;
    if (!Array.isArray(s.combos) || !s.combos.every(id => typeof id === 'string')) return null;
    s.field = TideField.restore(source.field);
    return { state: s, savedAt: natural(data.savedAt) ? data.savedAt : 0 };
  } catch {
    return null;
  }
}

export function loadGame(def: GameDef, slot: number): GameState | null {
  return decodeSave(def, storeGet(`${def.saveKey}:${slot}`))?.state ?? null;
}

export function inspectSlot(def: GameDef, slot: number) {
  const key = `${def.saveKey}:${slot}`;
  const raw = storeGet(key);
  const data = decodeSave(def, raw);
  if (!data) return { info: null, occupied: raw !== null, temporary: false };
  const { state: st, savedAt } = data;
  const info: SlotInfo = {
    mapName: def.maps[st.map].name,
    level: st.party[0]?.level ?? 1,
    playTime: st.playTime,
    party: st.party.map(m => m.id),
    savedAt,
  };
  return { info, occupied: true, temporary: unsaved.has(key) };
}

export function slotInfo(def: GameDef, slot: number): SlotInfo | null {
  return inspectSlot(def, slot).info;
}

export interface Settings {
  music: number;
  sfx: number;
}

export function loadSettings(def: GameDef): Settings {
  const out: Settings = { music: 0.55, sfx: 0.7 };
  try {
    const raw = storeGet(`${def.saveKey}:settings`);
    if (raw) {
      const saved = JSON.parse(raw);
      for (const key of ['music', 'sfx'] as const) {
        const volume = saved?.[key];
        if (Number.isFinite(volume) && volume >= 0 && volume <= 1) out[key] = volume;
      }
    }
  } catch {
    /* 用默认值 */
  }
  return out;
}

export function saveSettings(def: GameDef, s: Settings) {
  storeSet(`${def.saveKey}:settings`, JSON.stringify(s));
}

export function formatTime(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}


