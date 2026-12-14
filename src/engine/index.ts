// 潮汐引擎（Tide Engine）对外入口
export * from './types';
export * from './util';
export { Game, W, H, TILE, ART_SCALE, type Scene } from './game';
export { GameState, createMember, statsOf, healAll, saveGame, loadGame, type Member } from './state';
export { ScriptAPI } from './script';
export { MapScene } from './map';
export { BattleScene } from './battle';
export { runAction, type ActionResult, type ActionController, type ActionControls, type ActionOptions } from './action';
export { type CombatButton, type Bindings } from './input';
export { TitleScene, PanelScene, GameOverScene } from './scenes';
export { MenuScene } from './menu';
export { ShopScene } from './shop';
export { COL, FONT, drawText, drawWindow, wrapText } from './ui';

export { TideField, type FieldState, type FieldResult, type Goods, type Commission } from './field';
export type { WorldPort, WorldIntent, WorldReceipt, WorldView, WorldItem, WorldShop, WorldGoods, Place } from './world-types';
export { WorldSession, browserJournal, type WorldJournal, type Settlement } from './world-session';
export { DurableWorldPort, WorldHttpError, type DurableWorldOptions } from './world-http';
export { projectLocation, type WorldLayout } from './world-map';
