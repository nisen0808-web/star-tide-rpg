// 潮汐引擎 · 主菜单（状态 / 物品 / 技能 / 装备 / 合体技手册 / 记录 / 设置）

import type { Game } from './game';
import { W, H } from './game';
import type { MapScene } from './map';
import type { ItemDef, SkillDef } from './types';
import { COL, UIScene, drawBar, drawFace, drawText, drawWindow, wrapText, type ListItem, type ListWidget } from './ui';
import { EQUIP_SLOTS, SLOT_NAMES, STAT_KEYS, canEquip, expToNext, formatTime, inspectSlot, saveGame, saveSettings, statsOf, type EquipSlot, type Member } from './state';
import { TitleScene, slotItems } from './scenes';

type View = 'main' | 'items' | 'skills' | 'equip' | 'status' | 'combo' | 'save' | 'settings';

export class MenuScene extends UIScene {
  private view: View = 'main';
  private memberCursor = -1;
  private desc = '';
  private detail: Member | null = null;
  private preview: { member: Member; slot: EquipSlot; item: string | undefined } | null = null;
  private anyKey: (() => void) | null = null;
  private toast = '';
  private toastT = 0;

  constructor(
    game: Game,
    private map: MapScene,
  ) {
    super(game);
    void this.run();
  }

  private get party() {
    return this.game.state.party;
  }

  private async run() {
    const g = this.game;
    const main = this.open({
      x: 40,
      y: 40,
      w: 230,
      items: [{ label: '状态' }, { label: '物品' }, { label: '技能' }, { label: '装备' }, { label: g.terms.comboBook }, { label: '记录' }, { label: '设置' }, { label: '回到标题' }],
      rowH: 44,
    });
    for (;;) {
      this.view = 'main';
      this.desc = '';
      this.memberCursor = -1;
      const c = await main.wait();
      if (c < 0) break;
      if (c === 0) await this.statusView();
      else if (c === 1) await this.itemsView();
      else if (c === 2) await this.skillsView();
      else if (c === 3) await this.equipView();
      else if (c === 4) await this.comboView();
      else if (c === 5) await this.saveView();
      else if (c === 6) await this.settingsView();
      else if (c === 7) {
        const ok = await this.pick({ x: W / 2 - 190, y: 280, w: 380, title: '没记录的进度会丢失，确定吗？', items: [{ label: '再想想' }, { label: '回到标题' }] });
        if (ok === 1) {
          await g.fadeOut(0.5);
          g.reset(new TitleScene(g));
          await g.fadeIn(0.5);
          return;
        }
      }
    }
    this.close(main);
    g.pop(this);
  }

  /** 在队伍卡片上选人；返回下标或 -1 */
  private async pickMember(filter?: (m: Member) => boolean): Promise<number> {
    const w = this.open({ x: -999, y: -999, w: 10, items: this.party.map((m) => ({ label: m.id, disabled: filter ? !filter(m) : false })), onMove: (i) => (this.memberCursor = i), start: Math.max(0, this.memberCursor) });
    w.visible = false;
    const r = await w.wait();
    this.close(w);
    if (r < 0) this.memberCursor = -1;
    return r;
  }

  private flash(text: string) {
    this.toast = text;
    this.toastT = 1.6;
  }

  // ---------- 状态 ----------

  private async statusView() {
    for (;;) {
      const i = await this.pickMember();
      if (i < 0) return;
      this.view = 'status';
      this.detail = this.party[i];
      await new Promise<void>((r) => (this.anyKey = r));
      this.detail = null;
      this.view = 'main';
    }
  }

  // ---------- 物品 ----------

  private itemList(): { ids: string[]; items: ListItem[] } {
    const def = this.game.def;
    const inv = this.game.state.inventory;
    const order = ['consumable', 'weapon', 'armor', 'acc', 'key'];
    const ids = Object.keys(inv)
      .filter((id) => inv[id] > 0 && def.items[id])
      .sort((a, b) => order.indexOf(def.items[a].type) - order.indexOf(def.items[b].type));
    return { ids, items: ids.map((id) => ({ label: def.items[id].name, right: `×${inv[id]}`, desc: def.items[id].desc, color: def.items[id].type === 'key' ? COL.gold : undefined })) };
  }

  private useItem(it: ItemDef, m: Member): boolean {
    const st = statsOf(this.game.def, m);
    let used = false;
    if (it.revive && m.hp <= 0) {
      m.hp = Math.max(1, Math.round(st.hp * 0.4));
      used = true;
    }
    if (it.heal && m.hp > 0 && m.hp < st.hp) {
      m.hp = Math.min(st.hp, m.hp + it.heal);
      used = true;
    }
    if (it.healMp && m.hp > 0 && m.mp < st.mp) {
      m.mp = Math.min(st.mp, m.mp + it.healMp);
      used = true;
    }
    return used;
  }

  private async itemsView() {
    this.view = 'items';
    let { ids, items } = this.itemList();
    const list = this.open({ x: 290, y: 40, w: 520, title: '物品', items, rows: 9, onMove: (i) => (this.desc = items[i]?.desc ?? '') });
    if (!ids.length) this.desc = '背包空空如也。';
    for (;;) {
      const i = await list.wait();
      if (i < 0) break;
      const it = this.game.def.items[ids[i]];
      if (it.type !== 'consumable' || it.cure) {
        this.game.audio.sfx('error');
        this.flash(it.type === 'consumable' ? '只能在战斗中使用。' : '这不是能直接使用的东西。');
        continue;
      }
      for (;;) {
        const m = await this.pickMember();
        if (m < 0) break;
        if (this.useItem(it, this.party[m])) {
          this.game.state.addItem(it.id, -1);
          this.game.audio.sfx('heal');
          if (this.game.state.count(it.id) <= 0) break;
        } else this.game.audio.sfx('error');
      }
      this.memberCursor = -1;
      ({ ids, items } = this.itemList());
      list.setItems(items);
      this.desc = items[list.cursor]?.desc ?? '';
    }
    this.close(list);
  }

  // ---------- 技能 ----------

  private castField(s: SkillDef, user: Member, target: Member): boolean {
    if (!s.field || user.hp <= 0 || user.mp < s.cost) return false;
    const def = this.game.def;
    const us = statsOf(def, user);
    const targets = s.target === 'allies' ? this.party : [target];
    let used = false;
    for (const t of targets) {
      const ts = statsOf(def, t);
      if (s.kind === 'heal' && t.hp > 0 && t.hp < ts.hp) {
        t.hp = Math.min(ts.hp, t.hp + Math.round((us.mag * 1.3 + 8) * s.power));
        used = true;
      } else if (s.kind === 'revive' && t.hp <= 0) {
        t.hp = Math.max(1, Math.round(ts.hp * s.power));
        used = true;
      }
    }
    if (used) user.mp -= s.cost;
    return used;
  }

  private async skillsView() {
    const def = this.game.def;
    for (;;) {
      this.view = 'main';
      const mi = await this.pickMember();
      if (mi < 0) return;
      const m = this.party[mi];
      this.view = 'skills';
      const build = (): ListItem[] =>
        m.skills.map((id) => {
          const s = def.skills[id];
          return { label: s.name, right: `${s.cost}`, desc: s.desc + (s.field ? '' : '　（战斗专用）'), color: s.field ? undefined : COL.dim };
        });
      let items = build();
      const list = this.open({ x: 290, y: 40, w: 520, title: `${def.actors[m.id].name} 的技能`, items, rows: 9, onMove: (i) => (this.desc = items[i]?.desc ?? '') });
      for (;;) {
        this.memberCursor = mi;
        const i = await list.wait();
        if (i < 0) break;
        const s = def.skills[m.skills[i]];
        if (!s.field || m.mp < s.cost || m.hp <= 0) {
          this.game.audio.sfx('error');
          this.flash(m.hp <= 0 ? '倒下的队员无法施放技能。' : !s.field ? '只能在战斗中使用。' : `${this.game.terms.mp}不足。`);
          continue;
        }
        for (;;) {
          const ti = await this.pickMember();
          if (ti < 0) break;
          if (this.castField(s, m, this.party[ti])) this.game.audio.sfx('heal');
          else this.game.audio.sfx('error');
          if (m.mp < s.cost) break;
        }
        items = build();
        list.setItems(items);
      }
      this.close(list);
      this.memberCursor = mi;
    }
  }

  // ---------- 装备 ----------

  private async equipView() {
    const def = this.game.def;
    const st = this.game.state;
    for (;;) {
      this.view = 'main';
      const mi = await this.pickMember();
      if (mi < 0) return;
      const m = this.party[mi];
      this.view = 'equip';
      const slotItemsOf = (): ListItem[] => EQUIP_SLOTS.map((sl) => ({ label: `${SLOT_NAMES[sl]}　${m.equip[sl] ? def.items[m.equip[sl]!].name : '—— 无 ——'}`, desc: m.equip[sl] ? def.items[m.equip[sl]!].desc : '' }));
      const slots = this.open({ x: 290, y: 40, w: 520, title: `${def.actors[m.id].name} 的装备`, items: slotItemsOf(), onMove: (i) => (this.desc = slotItemsOf()[i].desc ?? '') });
      for (;;) {
        this.preview = null;
        const si = await slots.wait();
        if (si < 0) break;
        const slot = EQUIP_SLOTS[si];
        const ids = Object.keys(st.inventory).filter((id) => st.inventory[id] > 0 && def.items[id]?.type === slot && canEquip(def.items[id], m.id));
        const choices: (string | undefined)[] = [...ids, undefined];
        const items: ListItem[] = [...ids.map((id) => ({ label: def.items[id].name, right: `×${st.inventory[id]}`, desc: def.items[id].desc })), { label: '卸下', desc: '取下当前的装备。', disabled: !m.equip[slot] }];
        const ci = await this.pick({
          x: 290,
          y: 250,
          w: 520,
          title: `更换${SLOT_NAMES[slot]}`,
          items,
          rows: 5,
          onMove: (i) => {
            this.desc = items[i]?.desc ?? '';
            this.preview = { member: m, slot, item: choices[i] };
          },
        });
        this.preview = null;
        if (ci < 0) continue;
        const old = m.equip[slot];
        const next = choices[ci];
        if (old) st.addItem(old, 1);
        if (next) st.addItem(next, -1);
        m.equip[slot] = next;
        const max = statsOf(def, m);
        m.hp = Math.min(m.hp, max.hp);
        m.mp = Math.min(m.mp, max.mp);
        this.game.audio.sfx('item');
        slots.setItems(slotItemsOf());
      }
      this.close(slots);
    }
  }

  // ---------- 合体技手册 ----------

  private async comboView() {
    this.view = 'combo';
    const def = this.game.def;
    const known = this.game.state.combos;
    const items: ListItem[] = def.combos.map((c) => {
      const k = known.includes(c.id);
      const recipe = c.needs.map((id) => def.skills[id].name).join(' ＋ ');
      return { label: k ? c.name : '？？？', right: k ? recipe : '尚未发现', desc: k ? c.desc : '同一回合里，让不同的伙伴使出合适的技能，或许会有反应。', color: k ? COL.gold : COL.dim };
    });
    const list = this.open({ x: 290, y: 40, w: 950, title: `${this.game.terms.comboBook}　${known.length}/${def.combos.length}`, items, rows: 8, onMove: (i) => (this.desc = items[i]?.desc ?? '') });
    for (;;) if ((await list.wait()) < 0) break;
    this.close(list);
  }

  // ---------- 记录 ----------

  private async saveView() {
    this.view = 'save';
    this.desc = '选择存档位置。记录保存在这台设备的浏览器里。';
    let start = 0;
    for (;;) {
      const slots = slotItems(this.game);
      const i = await this.pick({ x: 290, y: 40, w: 950, title: '记录进度', items: slots.map((s) => ({ label: s.label, right: s.right })), rowH: 56, start });
      if (i < 0) return;
      start = i;
      const current = inspectSlot(this.game.def, i);
      if (current.occupied) {
        this.toastT = 0;
        const confirm = await this.pick({
          x: W / 2 - 230, y: 270, w: 460,
          title: current.info ? `确定覆盖记录 ${i + 1} 吗？` : `记录 ${i + 1} 无法读取，仍要覆盖吗？`,
          items: [{ label: '保留原记录' }, { label: '覆盖记录', color: COL.bad }],
        });
        if (confirm !== 1) continue;
      }
      const ok = saveGame(this.game.def, this.game.state, i);
      this.game.audio.sfx(ok ? 'save' : 'error');
      this.flash(ok ? `已写入记录 ${i + 1}。` : '未能写入本机，刷新或关闭本页前可临时读取。');
    }
  }

  // ---------- 设置 ----------

  private async settingsView() {
    this.view = 'settings';
    const g = this.game;
    const st = g.settings;
    const pct = (v: number) => `${Math.round(v * 100)}%`;
    const build = (): ListItem[] => [
      { label: '音乐音量', right: pct(st.music), desc: '按确认键调整，每次 20%。' },
      { label: '音效音量', right: pct(st.sfx), desc: '按确认键调整，每次 20%。' },
    ];
    const items = build();
    const list = this.open({ x: 290, y: 40, w: 520, title: '设置', items, onMove: (i) => (this.desc = items[i]?.desc ?? '') });
    for (;;) {
      const i = await list.wait();
      if (i < 0) break;
      const step = (v: number) => (v >= 0.99 ? 0 : Math.min(1, Math.round((v + 0.2) * 5) / 5));
      if (i === 0) {
        st.music = step(st.music);
        g.audio.setMusicVolume(st.music);
      } else {
        st.sfx = step(st.sfx);
        g.audio.setSfxVolume(st.sfx);
        g.audio.sfx('confirm');
      }
      saveSettings(g.def, st);
      list.setItems(build());
    }
    this.close(list);
  }

  // ---------- 更新与绘制 ----------

  update(dt: number) {
    this.toastT -= dt;
    if (this.anyKey) {
      const inp = this.game.input;
      if (inp.pressed('confirm') || inp.pressed('cancel')) {
        const r = this.anyKey;
        this.anyKey = null;
        this.game.audio.sfx('cancel');
        r();
      }
      return;
    }
    super.update(dt);
  }

  draw(ctx: CanvasRenderingContext2D) {
    const g = this.game;
    const def = g.def;
    ctx.fillStyle = 'rgba(4,8,22,0.72)';
    ctx.fillRect(0, 0, W, H);

    // 左下：所持金、地点、时间
    drawWindow(ctx, 40, 452, 230, 228);
    drawText(ctx, '所在地', 62, 466, { size: 16, color: COL.dim });
    drawText(ctx, this.map.map.name, 62, 486, { size: 22 });
    drawText(ctx, g.terms.currency, 62, 528, { size: 16, color: COL.dim });
    drawText(ctx, `${g.state.gold}`, 62, 548, { size: 26, bold: true, color: COL.gold });
    drawText(ctx, '旅行时间', 62, 596, { size: 16, color: COL.dim });
    drawText(ctx, formatTime(g.state.playTime), 62, 616, { size: 22 });

    if (this.view === 'status' && this.detail) this.drawDetail(ctx, this.detail);
    else if (this.view === 'main') this.drawCards(ctx, 290, 40, 950, 150);
    else {
      if (this.view === 'items' || this.view === 'skills') this.drawCards(ctx, 830, 40, 410, 112);
      if (this.view === 'equip') this.drawEquipPreview(ctx);
      // 说明栏
      drawWindow(ctx, 290, 580, 950, 100);
      const lines = wrapText(ctx, this.desc, 900, 22);
      lines.slice(0, 2).forEach((l, i) => drawText(ctx, l, 314, 600 + i * 32, { size: 22 }));
    }
    this.drawWidgets(ctx);
    if (this.toastT > 0) {
      ctx.globalAlpha = Math.min(1, this.toastT * 2);
      const tw = Math.max(360, this.toast.length * 24 + 80);
      drawWindow(ctx, (W - tw) / 2, 300, tw, 70, 0.97);
      drawText(ctx, this.toast, W / 2, 322, { size: 24, align: 'center' });
      ctx.globalAlpha = 1;
    }
    void def;
  }

  private drawCards(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
    const def = this.game.def;
    const compact = w < 600;
    this.party.forEach((m, i) => {
      const cy = y + i * (h + 12);
      const st = statsOf(def, m);
      const a = def.actors[m.id];
      drawWindow(ctx, x, cy, w, h, i === this.memberCursor ? 0.98 : 0.9);
      if (i === this.memberCursor) {
        ctx.strokeStyle = COL.gold;
        ctx.lineWidth = 3;
        ctx.strokeRect(x + 5, cy + 5, w - 10, h - 10);
      }
      const fs = h - 28;
      drawFace(this.game, ctx, a.portrait, x + 14, cy + 14, fs, m.hp <= 0 ? 'shut' : 'normal');
      const tx = x + fs + 34;
      drawText(ctx, a.name, tx, cy + 14, { size: compact ? 22 : 28, bold: true });
      drawText(ctx, compact ? `Lv ${m.level}` : `${a.title}　Lv ${m.level}`, compact ? x + w - 20 : tx + 110, cy + (compact ? 18 : 22), { size: compact ? 18 : 20, color: COL.dim, align: compact ? 'right' : 'left' });
      const bw = compact ? w - fs - 60 : 300;
      const by = cy + (compact ? 48 : 62);
      drawText(ctx, '生命', tx, by, { size: 16, color: COL.dim });
      drawText(ctx, `${m.hp}/${st.hp}`, tx + bw, by - 2, { size: 18, align: 'right', color: m.hp <= 0 ? COL.bad : COL.text });
      drawBar(ctx, tx, by + 22, bw, 8, m.hp / st.hp, COL.hp);
      const mx = compact ? tx : tx + bw + 40;
      const my = compact ? by + 30 : by;
      if (!compact || h > 130) {
        drawText(ctx, this.game.terms.mp, mx, my, { size: 16, color: COL.dim });
        drawText(ctx, `${m.mp}/${st.mp}`, mx + bw, my - 2, { size: 18, align: 'right' });
        drawBar(ctx, mx, my + 22, bw, 8, m.mp / Math.max(1, st.mp), COL.mp);
      } else {
        drawText(ctx, `${this.game.terms.mp} ${m.mp}/${st.mp}`, tx, by + 36, { size: 16, color: COL.mp });
      }
      if (!compact) {
        drawText(ctx, `距下一级还需 ${Math.max(0, expToNext(m.level) - m.exp)} 经验`, tx, cy + h - 36, { size: 16, color: COL.dim });
      }
    });
  }

  private drawEquipPreview(ctx: CanvasRenderingContext2D) {
    const def = this.game.def;
    const m = this.party[this.memberCursor >= 0 ? this.memberCursor : 0];
    if (!m) return;
    drawWindow(ctx, 830, 40, 410, 520);
    const a = def.actors[m.id];
    drawFace(this.game, ctx, a.portrait, 852, 60, 96);
    drawText(ctx, a.name, 966, 66, { size: 28, bold: true });
    drawText(ctx, `${a.title}　Lv ${m.level}`, 966, 108, { size: 18, color: COL.dim });
    const cur = statsOf(def, m);
    let next = cur;
    if (this.preview && this.preview.member === m) {
      const tmp: Member = { ...m, equip: { ...m.equip, [this.preview.slot]: this.preview.item } };
      next = statsOf(def, tmp);
    }
    STAT_KEYS.forEach((k, i) => {
      const y = 190 + i * 48;
      drawText(ctx, this.game.terms.stats[k], 860, y, { size: 22, color: COL.dim });
      drawText(ctx, `${cur[k]}`, 1010, y, { size: 24, align: 'right' });
      if (next[k] !== cur[k]) {
        const up = next[k] > cur[k];
        drawText(ctx, '→', 1050, y, { size: 22, color: COL.dim, align: 'center' });
        drawText(ctx, `${next[k]}`, 1150, y, { size: 24, bold: true, align: 'right', color: up ? COL.good : COL.bad });
        drawText(ctx, up ? '▲' : '▼', 1164, y + 4, { size: 16, color: up ? COL.good : COL.bad });
      }
    });
  }

  private drawDetail(ctx: CanvasRenderingContext2D, m: Member) {
    const def = this.game.def;
    const a = def.actors[m.id];
    const st = statsOf(def, m);
    drawWindow(ctx, 290, 40, 950, 640);
    ctx.save();
    ctx.beginPath();
    ctx.rect(294, 44, 400, 632);
    ctx.clip();
    this.game.art.drawPortrait(ctx, a.portrait, 'smile', 470, 700, 600, false);
    ctx.restore();
    const x = 700;
    drawText(ctx, a.name, x, 66, { size: 40, bold: true });
    drawText(ctx, `${a.title}　Lv ${m.level}`, x, 118, { size: 22, color: COL.accent });
    const bio = wrapText(ctx, a.bio, 500, 19);
    bio.slice(0, 3).forEach((l, i) => drawText(ctx, l, x, 156 + i * 28, { size: 19, color: COL.dim }));
    drawText(ctx, `生命 ${m.hp}/${st.hp}`, x, 252, { size: 22 });
    drawBar(ctx, x, 284, 230, 9, m.hp / st.hp, COL.hp);
    drawText(ctx, `${this.game.terms.mp} ${m.mp}/${st.mp}`, x + 270, 252, { size: 22 });
    drawBar(ctx, x + 270, 284, 230, 9, m.mp / Math.max(1, st.mp), COL.mp);
    (['atk', 'def', 'mag', 'res', 'spd'] as const).forEach((k, i) => {
      const cx = x + (i % 3) * 170,
        cy = 314 + Math.floor(i / 3) * 40;
      drawText(ctx, this.game.terms.stats[k], cx, cy, { size: 20, color: COL.dim });
      drawText(ctx, `${st[k]}`, cx + 120, cy, { size: 22, align: 'right' });
    });
    drawText(ctx, `距下一级还需 ${Math.max(0, expToNext(m.level) - m.exp)} 经验`, x, 400, { size: 18, color: COL.dim });
    drawText(ctx, '装备', x, 440, { size: 20, color: COL.accent, bold: true });
    EQUIP_SLOTS.forEach((sl, i) => drawText(ctx, `${SLOT_NAMES[sl]}　${m.equip[sl] ? def.items[m.equip[sl]!].name : '——'}`, x, 472 + i * 30, { size: 20 }));
    drawText(ctx, '技能', x + 270, 440, { size: 20, color: COL.accent, bold: true });
    m.skills.slice(0, 7).forEach((id, i) => drawText(ctx, def.skills[id].name, x + 270, 472 + i * 30, { size: 20 }));
    drawText(ctx, '按任意键返回', 1210, 640, { size: 16, color: COL.dim, align: 'right' });
  }
}

export type { ListWidget };
