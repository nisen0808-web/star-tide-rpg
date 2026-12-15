// 潮汐引擎 · 数据定义
// 引擎只认这些接口，游戏内容（角色、技能、地图、剧情、美术）全部由 GameDef 注入。

import type { Dir } from './util';
import type { GameState } from './state';
import type { ScriptAPI } from './script';

export type Element = 'none' | 'tide' | 'frost' | 'volt' | 'flame';
export type StatKey = 'hp' | 'mp' | 'atk' | 'def' | 'mag' | 'res' | 'spd';
export type Stats = Record<StatKey, number>;
export type StatusId = 'poison' | 'stun' | 'atkUp' | 'defUp' | 'defDown' | 'atkDown';

export interface SkillDef {
  id: string;
  name: string;
  desc: string;
  cost: number;
  kind: 'phys' | 'magic' | 'heal' | 'buff' | 'debuff' | 'revive' | 'cure';
  target: 'enemy' | 'enemies' | 'ally' | 'allies' | 'self';
  power: number;
  element?: Element;
  status?: { id: StatusId; chance: number; turns: number };
  anim: string;
  /** 野外菜单里是否可用（治疗类） */
  field?: boolean;
}

export interface ComboDef {
  id: string;
  name: string;
  desc: string;
  /** 同一回合内由不同角色选中的技能 id */
  needs: string[];
  result: SkillDef;
}

export interface ItemDef {
  id: string;
  name: string;
  desc: string;
  type: 'consumable' | 'weapon' | 'armor' | 'acc' | 'key';
  price: number;
  /** 消耗品效果 */
  heal?: number;
  healMp?: number;
  revive?: boolean;
  cure?: boolean;
  /** 装备加成 */
  stats?: Partial<Stats>;
  /** 可装备的角色 id，省略表示全员 */
  users?: string[];
}

export interface ActorDef {
  id: string;
  name: string;
  title: string;
  bio: string;
  base: Stats;
  growth: Stats;
  learn: { level: number; skill: string }[];
  equip: { weapon?: string; armor?: string; acc?: string };
  sprite: string;
  portrait: string;
}

export interface EnemyDef {
  id: string;
  name: string;
  stats: Stats;
  exp: number;
  gold: number;
  art: string;
  size: number;
  weak?: Element[];
  resist?: Element[];
  drops?: { item: string; chance: number }[];
  skills: { skill: string; weight: number; minTurn?: number; hpBelow?: number }[];
  boss?: boolean;
  /** 每回合行动次数，默认 1 */
  actions?: number;
  /** 生命低于 below（0~1）后进入狂暴：每回合行动 actions 次 */
  enrage?: { below: number; actions: number; message?: string };
}

export interface TileDef {
  id: string;
  solid?: boolean;
  /** 水面等动画图块的帧数 */
  frames?: number;
  /** 画在角色层、按行遮挡排序的物件 */
  object?: boolean;
  /** 物件向上超出一格的高度（单位：格） */
  tall?: number;
  /** 是否算作“水”，用于岸边描边 */
  water?: boolean;
  /** 遇敌安全格 */
  safe?: boolean;
}

export interface EntityDef {
  id: string;
  x: number;
  y: number;
  sprite?: string;
  prop?: string;
  /** 物件占地（格） */
  w?: number;
  h?: number;
  dir?: Dir;
  solid?: boolean;
  trigger?: 'action' | 'touch' | 'auto';
  wander?: boolean;
  when?: (s: GameState) => boolean;
  script?: (api: ScriptAPI, self: EntityDef) => Promise<void>;
}

export interface EncounterDef {
  minSteps: number;
  maxSteps: number;
  groups: { enemies: string[]; weight: number }[];
}

export interface MapDef {
  id: string;
  name: string;
  /** 每个字符是一格，含义见 legend */
  grid: string[];
  legend: Record<string, { ground: string; over?: string }>;
  entities: EntityDef[];
  encounter?: EncounterDef;
  music: string;
  battleBg: string;
  /** 0~1，洞窟里的环境暗度，会在主角周围留出光圈 */
  dark?: number;
  /** 地图外的底色 */
  backdrop?: string;
}

export interface TrackDef {
  bpm: number;
  loop: boolean;
  voices: { wave: OscillatorType; vol: number; notes: string; octave?: number }[];
}

export interface PanelDef {
  art: string;
  /** 分镜在 1280×720 画面里的位置 */
  rect: [number, number, number, number];
  caption?: string;
  from?: 'left' | 'right' | 'top' | 'bottom' | 'fade';
}

/** 美术提供者：引擎只调接口，不关心画是代码画的还是图片 */
export interface ArtProvider {
  tile(id: string, variant: number, frame: number): CanvasImageSource | null;
  /** 物件图块的逻辑尺寸，与贴图分辨率无关。省略时兼容旧版按画布像素与 ART_SCALE 换算。 */
  objectSize?(id: string): { width: number; height: number } | undefined;
  drawProp(ctx: CanvasRenderingContext2D, id: string, x: number, y: number, w: number, h: number, t: number): void;
  /** 以脚底为锚点画行走图，frame: 0 站立 1/2 迈步 */
  drawSprite(ctx: CanvasRenderingContext2D, id: string, x: number, y: number, dir: Dir, frame: number, scale?: number): void;
  drawPortrait(ctx: CanvasRenderingContext2D, id: string, expr: string, x: number, y: number, h: number, flip?: boolean): void;
  drawEnemy(ctx: CanvasRenderingContext2D, art: string, x: number, y: number, size: number, t: number): void;
  drawBackground(ctx: CanvasRenderingContext2D, id: string, t: number, w: number, h: number): void;
  drawPanel(ctx: CanvasRenderingContext2D, id: string, x: number, y: number, w: number, h: number, t: number): void;
}

/** 游戏用语：引擎界面上出现的名词都从这里取，换一个游戏只要改这张表 */
export interface Terms {
  currency: string;
  hp: string;
  mp: string;
  combo: string;
  comboBook: string;
  stats: Record<StatKey, string>;
}

export interface SystemDef {
  battleMusic: string;
  bossMusic: string;
  victoryMusic: string;
  /** 地图没指定战斗背景时用它 */
  battleBg: string;
}

export interface GameDef {
  title: string;
  subtitle: string;
  version: string;
  saveKey: string;
  actors: Record<string, ActorDef>;
  skills: Record<string, SkillDef>;
  combos: ComboDef[];
  items: Record<string, ItemDef>;
  enemies: Record<string, EnemyDef>;
  tiles: Record<string, TileDef>;
  maps: Record<string, MapDef>;
  music: Record<string, TrackDef>;
  art: ArtProvider;
  /** 新游戏：初始化存档并返回开场脚本 */
  newGame: (s: GameState) => void;
  intro: (api: ScriptAPI) => Promise<void>;
  titleBg: string;
  titleMusic: string;
  /** 省略的项使用引擎默认值 */
  terms?: Partial<Omit<Terms, 'stats'>> & { stats?: Partial<Record<StatKey, string>> };
  system?: Partial<SystemDef>;
}
