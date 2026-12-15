// 潮汐引擎（Tide Engine）对外入口
export * from './types';
export * from './util';
export { Game, W, H, TILE, ART_SCALE, MAX_FRAME_DELTA, type Scene } from './game';
export {
  GameState, createMember, statsOf, healAll, saveGame, loadGame, inspectSlot, slotInfo,
  saveSettings, loadSettings, type Member, type EquipSlot, type SlotInfo, type Settings,
} from './state';
export { ScriptAPI } from './script';
export { MapScene } from './map';
export { BattleScene, type BattleOpts, type BattleResult } from './battle';
export { runAction, type ActionResult, type ActionController, type ActionControls, type ActionOptions } from './action';
export { Input, type Action, type CombatButton, type Direction, type Bindings } from './input';
export { AudioSys } from './audio';
export { TitleScene, PanelScene, GameOverScene } from './scenes';
export { MenuScene } from './menu';
export { ShopScene } from './shop';
export {
  UIScene, MessageScene, ChoiceScene, ListWidget, COL, FONT, drawText, drawWindow, wrapText,
  type SayOpts, type TextOpts, type ListOpts, type ListItem,
} from './ui';

export { TideField, type FieldState, type FieldResult, type Goods, type Commission } from './field';
export type { WorldPort, WorldIntent, WorldReceipt, WorldView, WorldItem, WorldShop, WorldGoods, Place } from './world-types';
export { WorldSession, browserJournal, type WorldJournal, type Settlement } from './world-session';
export { DurableWorldPort, WorldHttpError, type DurableWorldOptions } from './world-http';
export { projectLocation, type WorldLayout } from './world-map';
