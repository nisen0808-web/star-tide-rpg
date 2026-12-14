// 潮汐引擎 · 商店

import type { Game } from './game';
import { W } from './game';
import { COL, UIScene, drawText, drawWindow, wrapText, type ListItem } from './ui';
import { STAT_KEYS, canEquip, statsOf, type EquipSlot, type Member } from './state';

export class ShopScene extends UIScene {
  readonly closed: Promise<void>;
  private focus: string | null = null;
  private mode: 'top' | 'buy' | 'sell' = 'top';

  constructor(
    game: Game,
    private name: string,
    private stock: string[],
  ) {
    super(game);
    this.closed = this.run();
  }

  private async run() {
    const g = this.game;
    const def = g.def;
    const st = g.state;
    const top = this.open({ x: 60, y: 110, w: 200, items: [{ label: '购买' }, { label: '出售' }, { label: '离开' }] });
    for (;;) {
      this.mode = 'top';
      this.focus = null;
      const c = await top.wait();
      if (c < 0 || c === 2) break;
      if (c === 0) {
        this.mode = 'buy';
        const build = (): ListItem[] => this.stock.map((id) => ({ label: def.items[id].name, right: `${def.items[id].price} ${g.terms.currency}`, disabled: st.gold < def.items[id].price }));
        const list = this.open({ x: 280, y: 110, w: 470, title: '商品', items: build(), rows: 8, onMove: (i) => (this.focus = this.stock[i]) });
        for (;;) {
          const i = await list.wait();
          if (i < 0) break;
          const it = def.items[this.stock[i]];
          st.gold -= it.price;
          st.addItem(it.id, 1);
          g.audio.sfx('buy');
          list.setItems(build());
        }
        this.close(list);
      } else {
        this.mode = 'sell';
        const build = () => {
          const ids = Object.keys(st.inventory).filter((id) => st.inventory[id] > 0 && def.items[id] && def.items[id].type !== 'key' && def.items[id].price > 0);
          return { ids, items: ids.map((id): ListItem => ({ label: def.items[id].name, right: `×${st.inventory[id]}　${Math.floor(def.items[id].price / 2)} ${g.terms.currency}` })) };
        };
        let cur = build();
        const list = this.open({ x: 280, y: 110, w: 470, title: '出售（半价回收）', items: cur.items, rows: 8, onMove: (i) => (this.focus = cur.ids[i] ?? null) });
        for (;;) {
          if (!cur.ids.length) this.focus = null;
          const i = await list.wait();
          if (i < 0) break;
          const it = def.items[cur.ids[i]];
          st.gold += Math.floor(it.price / 2);
          st.addItem(it.id, -1);
          g.audio.sfx('buy');
          cur = build();
          list.setItems(cur.items);
          this.focus = cur.ids[list.cursor] ?? null;
        }
        this.close(list);
      }
    }
    this.close(top);
    g.pop(this);
  }

  draw(ctx: CanvasRenderingContext2D) {
    const g = this.game;
    const def = g.def;
    ctx.fillStyle = 'rgba(4,8,22,0.6)';
    ctx.fillRect(0, 0, W, 720);
    drawWindow(ctx, 60, 30, 690, 64);
    drawText(ctx, this.name, 86, 46, { size: 28, bold: true, color: COL.accent });
    drawText(ctx, `持有 ${g.state.gold} ${g.terms.currency}`, 726, 50, { size: 22, align: 'right', color: COL.gold });
    this.drawWidgets(ctx);
    if (!this.focus) return;
    const it = def.items[this.focus];
    drawWindow(ctx, 770, 30, 450, 560);
    drawText(ctx, it.name, 796, 50, { size: 28, bold: true });
    drawText(ctx, `持有 ${g.state.count(it.id)}`, 1196, 56, { size: 20, align: 'right', color: COL.dim });
    wrapText(ctx, it.desc, 400, 21)
      .slice(0, 4)
      .forEach((l, i) => drawText(ctx, l, 796, 100 + i * 30, { size: 21, color: COL.dim }));
    if (it.type === 'weapon' || it.type === 'armor' || it.type === 'acc') {
      const slot = it.type as EquipSlot;
      g.state.party.forEach((m, i) => {
        const y = 240 + i * 112;
        const a = def.actors[m.id];
        ctx.fillStyle = 'rgba(110,200,255,0.08)';
        ctx.fillRect(790, y - 8, 410, 100);
        drawText(ctx, a.name, 804, y, { size: 22, bold: true });
        if (!canEquip(it, m.id)) {
          drawText(ctx, '无法装备', 804, y + 36, { size: 20, color: COL.disabled });
          return;
        }
        if (m.equip[slot] === it.id) {
          drawText(ctx, '装备中', 804, y + 36, { size: 20, color: COL.accent });
          return;
        }
        const cur = statsOf(def, m);
        const tmp: Member = { ...m, equip: { ...m.equip, [slot]: it.id } };
        const nx = statsOf(def, tmp);
        let col = 0;
        for (const k of STAT_KEYS) {
          const d = nx[k] - cur[k];
          if (!d) continue;
          drawText(ctx, `${g.terms.stats[k]} ${d > 0 ? '+' : ''}${d}`, 804 + (col % 3) * 132, y + 34 + Math.floor(col / 3) * 28, { size: 19, color: d > 0 ? COL.good : COL.bad });
          col++;
        }
        if (!col) drawText(ctx, '没有变化', 804, y + 36, { size: 20, color: COL.dim });
      });
    }
  }
}
