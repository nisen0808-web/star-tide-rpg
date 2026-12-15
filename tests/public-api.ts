// Consumer-side typecheck. Import through the package export map, never the source tree.
import {
  Game, GameState, MapScene, UIScene, TideField, WorldSession, DurableWorldPort,
  projectLocation, runAction, type ActionController, type ArtProvider, type GameDef,
  type FieldState, type WorldPort, type WorldView, type WorldLayout,
} from 'tide-engine';

declare const host: HTMLElement;
declare const def: GameDef;
declare const view: WorldView;
declare const layout: WorldLayout;
declare const transport: DurableWorldPort;
declare const controller: ActionController;
const art: ArtProvider = def.art;
const port: WorldPort = transport;
const map = projectLocation(view, layout);
const game = new Game({ ...def, art, maps: { [map.id]: map } }, host);
const state: GameState = game.state;
const field: FieldState = TideField.restore(state.field);
const session = new WorldSession(port);
class Overlay extends UIScene {
  draw(ctx: CanvasRenderingContext2D) { this.drawWidgets(ctx); }
}
class CustomMap extends MapScene {
  protected override openMenu() { this.game.push(new Overlay(this.game)); }
}
game.reset(new CustomMap(game));
void runAction(game, () => controller);
void field;
void session;
