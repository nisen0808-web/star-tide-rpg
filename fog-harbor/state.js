  var h5 = ["coins", "shards"], Ni = (e) => typeof e == "string" && /^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,63}$/.test(e) && !(e in Object.prototype), Wn = (e, t = 999999) => typeof e == "number" && Number.isSafeInteger(e) && e >= 0 && e <= t, el = (e) => !!e && typeof e == "object" && !Array.isArray(e), Nu = (e) => el(e) ? Object.entries(e).filter(([t]) => Ni(t)) : [], ap = (e) => Array.isArray(e) ? [...new Set(e.filter(Ni))] : [], cr = (e, t = "") => ({ ok: !t, state: e, reason: t });
  function vw(e) {
    let t = { v: 1, coins: 0, shards: 0, quests: {}, flags: {}, ranks: {}, choices: {}, skills: [], allies: [], ally: "" };
    if (!el(e)) return t;
    for (let r of h5) Wn(e[r]) && (t[r] = e[r]);
    for (let [r, i] of Nu(e.quests)) el(i) && Wn(i.goal) && i.goal && Wn(i.count, i.goal) && (t.quests[r] = { goal: i.goal, count: i.count, paid: i.paid === true && i.count === i.goal });
    for (let [r, i] of Nu(e.flags)) typeof i == "boolean" && (t.flags[r] = i);
    for (let [r, i] of Nu(e.ranks)) Wn(i) && (t.ranks[r] = i);
    for (let [r, i] of Nu(e.choices)) Ni(i) && (t.choices[r] = i);
    return t.skills = ap(e.skills), t.allies = ap(e.allies), Ni(e.ally) && t.allies.includes(e.ally) && (t.ally = e.ally), t;
  }
  function ww(e, t, r) {
    return !Ni(t) || !Wn(r) || r === 0 ? cr(e, "invalid") : e.quests[t] ? cr(e, "accepted") : cr({ ...e, quests: { ...e.quests, [t]: { goal: r, count: 0, paid: false } } });
  }
  function kw(e, t, r = 1) {
    if (!Ni(t) || !Wn(r) || !r) return cr(e, "invalid");
    let i = e.quests[t];
    return !i || i.paid || i.count === i.goal ? cr(e, "inactive") : cr({ ...e, quests: { ...e.quests, [t]: { ...i, count: Math.min(i.goal, i.count + r) } } });
  }
  function Bu(e, t, r) {
    if (!el(t) || !el(r) || Object.keys(t).some((n) => n !== "coins" && n !== "shards") || Object.keys(r).some((n) => !["coins", "shards", "flags", "skills", "allies"].includes(n))) return cr(e, "invalid");
    let i = { ...e };
    for (let n of h5) {
      let o = t[n] === void 0 ? 0 : t[n], s = r[n] === void 0 ? 0 : r[n];
      if (!Wn(o) || !Wn(s)) return cr(e, "invalid");
      if (o > e[n]) return cr(e, n);
      if (!Wn(e[n] - o + s)) return cr(e, "overflow");
      i[n] = e[n] - o + s;
    }
    for (let n of ["skills", "allies"]) if (r[n] !== void 0) {
      let o = r[n];
      if (!Array.isArray(o) || !o.every(Ni)) return cr(e, "invalid");
      i[n] = ap([...e[n], ...o]);
    }
    if (r.flags !== void 0) {
      if (!el(r.flags) || !Object.entries(r.flags).every(([n, o]) => Ni(n) && typeof o == "boolean")) return cr(e, "invalid");
      i.flags = { ...e.flags, ...r.flags };
    }
    return cr(i);
  }
  function Iw(e, t, r) {
    let i = Ni(t) ? e.quests[t] : void 0;
    if (!i || i.count !== i.goal || i.paid) return cr(e, "inactive");
    let n = Bu(e, {}, r);
    return n.ok ? cr({ ...n.state, quests: { ...e.quests, [t]: { ...i, paid: true } } }) : n;
  }
  function xw(e, t, r, i = {}, n = {}) {
    if (!Ni(t) || !Ni(r) || e.choices[t]) return cr(e, "locked");
    let o = Bu(e, n, i);
    return o.ok ? cr({ ...o.state, choices: { ...e.choices, [t]: r } }) : o;
  }
  function Mw(e, t, r, i = 3) {
    if (!Ni(t) || !Wn(i)) return cr(e, "invalid");
    let n = e.ranks[t] || 0;
    if (n >= i) return cr(e, "max");
    let o = Bu(e, r, {});
    return o.ok ? cr({ ...o.state, ranks: { ...e.ranks, [t]: n + 1 } }) : o;
  }
  function Sw(e, t) {
    return t !== "" && (!Ni(t) || !e.allies.includes(t)) ? cr(e, "locked") : cr({ ...e, ally: t });
  }
  var Xa = { restore: vw, accept: ww, progress: kw, trade: Bu, claim: Iw, choose: xw, upgrade: Mw, deploy: Sw }, Ru = "observer";
  function Ew(e, t) {
    let r = e.world ?? {}, i = Object.keys(e.maps), n = r.links ?? [], o = i.map((s) => ({ id: s, name: e.maps[s].name, type: "location", resources: {}, ...r.locations?.[s] }));
    return e.kernel.create({ id: e.saveKey, seed: r.seed ?? 1, player: Ru, name: e.actors[t.party[0].id].name, items: e.items, places: o, links: n, people: r.residents ?? [], colonies: r.colonies }, t);
  }
  function Aw(e, t) {
    if (!t || t.version !== 1 || t.id !== e.saveKey || !Number.isSafeInteger(t.tick) || t.tick < 0) throw Error("wrong_world");
    e.kernel.colony?.validate(t);
    let r = e.kernel.heroOf(t, Ru), i = r.meta.rpg;
    if (r.meta.playerId !== Ru || t.entities[r.id] !== r || !Object.prototype.hasOwnProperty.call(e.maps, r.locationId) || !t.locations[r.locationId] || !Number.isSafeInteger(r.resources.currency) || r.resources.currency < 0 || i?.version !== 1 || i.inventoryVersion !== 1 || !Array.isArray(i.party) || !i.party.length || !Array.isArray(i.combos) || !Number.isSafeInteger(i.sequence) || !Number.isSafeInteger(i.resolved) || i.resolved < 0 || i.sequence < i.resolved) throw Error("invalid_campaign");
    let n = /* @__PURE__ */ new Set(), o = Object.values(t.items.instances).filter((s) => s.ownerId === r.id && s.equipped);
    for (let s of i.party) {
      if (!e.actors[s.id] || n.has(s.id) || !Number.isSafeInteger(s.level) || s.level < 1 || !Number.isFinite(s.hp) || !Number.isFinite(s.mp) || !Array.isArray(s.skills)) throw Error("invalid_party");
      n.add(s.id);
      for (let [l, a] of Object.entries(s.equip)) {
        if (!a) continue;
        let c = o.findIndex((u) => u.meta.rpgWearer === s.id && u.definitionId === a && e.items[a]?.type === l);
        if (c < 0) throw Error("missing_equipment");
        o.splice(c, 1);
      }
    }
    if (o.length) throw Error("orphan_equipment");
    return r;
  }
  var B3 = Ru, Ow = { food: "粮食", water: "水", wood: "木料", metal: "金属", ore: "矿石", salt: "盐", herbs: "药草", stone: "石材", luxury: "珍品", fuel: "燃料", service: "劳务", knowledge: "学识" }, V3 = { "entity.rested": "休息", "entity.trained": "训练", "entity.worked": "工作", "resource.gathered": "采集物资", "entity.interacted": "与居民交谈", "resource.transferred": "交接物资", "entity.moved": "动身前往" };
  function Tw(e, t, r) {
    let i = t.locations[r.locationId], n = { ...Ow, ...e.world?.resourceNames, currency: e.terms?.currency ?? "金币" }, o = (u) => t.locations[u]?.name || u || "未知地点", s = Object.values(t.entities).filter((u) => u.id !== r.id && u.status === "alive").sort((u, d) => +(d.locationId === i.id) - +(u.locationId === i.id)).map((u) => ({ name: u.name || u.id, location: o(u.locationId), role: u.meta.role || "居民" })), l = Object.entries(i.resources).filter(([, u]) => Number.isFinite(u)).map(([u, d]) => ({ name: Object.prototype.hasOwnProperty.call(n, u) ? n[u] : u, amount: Math.floor(d) })), a = [];
    for (let u = t.events.length - 1; u >= 0 && a.length < 18; u--) {
      let d = t.events[u], f = t.entities[d.actorIds[0]];
      if (d.payload.text) a.push({ tick: d.tick, text: d.payload.text });
      else if (f && V3[d.type]) {
        let y = d.type === "entity.moved" ? o(d.payload.to || d.locationId) : "";
        a.push({ tick: d.tick, text: (f.name || f.id) + " · " + V3[d.type] + y });
      }
    }
    let c = Object.entries(r.meta.rpg.field.quests).map(([u, d]) => ({ name: e.world?.objectives?.[u]?.name || u, ...d }));
    return { tick: t.tick, place: i.name, people: s, resources: l, events: a, quests: c };
  }
  var ju = new Uint32Array(256);
  for (let e = 0; e < ju.length; e++) {
    let t = e;
    for (let r = 0; r < 8; r++) t = t >>> 1 ^ (t & 1 ? 3988292384 : 0);
    ju[e] = t;
  }
  function m5(e) {
    let t = -1;
    for (let r = 0; r < e.length; r++) {
      let i = e[r];
      t = t >>> 8 ^ ju[(t ^ i) & 255], t = t >>> 8 ^ ju[(t ^ i >>> 8) & 255];
    }
    return (~t >>> 0).toString(16).padStart(8, "0");
  }
  function y5(e) {
    let t = [];
    for (let r = 0; r < e.length; r += 8192) t.push(Reflect.apply(String.fromCharCode, null, e.subarray(r, r + 8192)));
    return t.join("");
  }
  function Cw(e) {
    let t = e.length;
    if (t > 16777216) throw Error("checkpoint_too_large");
    if (t < 256) return e;
    let r = new Uint16Array(t);
    for (let d = 0; d < t; d++) r[d] = e.charCodeAt(d);
    let i = new Uint16Array(t), n = new Int32Array(65536).fill(-1), o = new Int32Array(32768);
    function s(d) {
      let f = r[d] << 24 ^ r[d + 1] << 16 ^ r[d + 2] << 8 ^ r[d + 3], y = Math.imul(f, 2654435761) >>> 16, g = n[y];
      return o[d & 32767] = g, n[y] = d, g;
    }
    let l = 0, a = 0, c = -1;
    for (; l < t; ) {
      if (a + 4 >= t) return e;
      let d = 0, f = 0;
      if (l + 4 <= t) {
        let g = Math.min(32801, t - l), M = s(l);
        for (let p = 0; p < 8 && M >= 0 && l - M <= 32768; p++) {
          let m = 0;
          for (; m < g && r[M + m] === r[l + m]; ) m++;
          if (m >= 4 && m > d && (d = m, f = l - M, m === g || m >= 128) || l - M === 32768) break;
          M = o[M & 32767];
        }
      }
      if (d === 0 && r[l] < 128) {
        c < 0 ? c = r[l] : (i[a++] = 13312 + (c << 7) + r[l], c = -1), l++;
        continue;
      }
      if (c >= 0 && (i[a++] = 29696 + c, c = -1), d === 0) {
        i[a++] = 29824 + (r[l] >>> 15), i[a++] = 13312 + (r[l++] & 32767);
        continue;
      }
      i[a++] = 29696 + (Math.min(d, 34) - 3 << 9) + Math.min(f - 1, 511), d >= 34 && (i[a++] = 13312 + d - 34), f >= 512 && (i[a++] = 13312 + f - 512);
      let y = l + d;
      for (let g = l + 1; g < y && g + 4 <= t; g++) s(g);
      l = y;
    }
    c >= 0 && (i[a++] = 29696 + c);
    let u = "PT1:" + t + ":" + m5(r) + ":";
    return a + u.length < t ? u + y5(i.subarray(0, a)) : e;
  }
  function Nw(e) {
    if (e.length > 16777216) throw Error("checkpoint_too_large");
    if (/^\s*[\[{"0-9ntf-]/.test(e)) return e;
    let t = () => {
      throw Error("invalid_checkpoint");
    }, r = /^PT1:([1-9]\d{0,7}):([0-9a-f]{8}):/.exec(e);
    if (!r) return t();
    let i = Number(r[1]);
    if (i > 16777216) throw Error("checkpoint_too_large");
    let n = r[0].length, o = 0;
    if (e.length >= i || i > (e.length - n) * 32801) return t();
    let s = new Uint16Array(i);
    function l() {
      if (n >= e.length) return t();
      let a = e.charCodeAt(n++) - 13312;
      return a < 0 || a > 32767 ? t() : a;
    }
    for (; n < e.length; ) {
      if (o >= i) return t();
      let a = l();
      if (a < 16384) {
        if (o + 2 > i) return t();
        s[o++] = a >>> 7, s[o++] = a & 127;
      } else if (a < 16512) s[o++] = a & 127;
      else if (a < 16514) {
        let c = (a & 1) << 15 | l();
        if (c < 128) return t();
        s[o++] = c;
      } else {
        let c = (a >>> 9 & 31) + 3, u = (a & 511) + 1;
        if (c === 34 && (c += l()), u === 512 && (u += l()), c < 4 || u > 32768 || u > o || o + c > i) return t();
        for (let d = 0; d < c; d++, o++) s[o] = s[o - u];
      }
    }
    return o !== i || m5(s) !== r[2] ? t() : y5(s);
  }
  var Rw = ["weapon", "armor", "acc"];
  var jw = { hp: "生命", mp: "魔力", atk: "攻击", def: "防御", mag: "魔攻", res: "魔防", spd: "速度" };
  function $3(e) {
    let t = e.terms ?? {}, r = { ...jw, ...t.stats ?? {} };
    return { currency: t.currency ?? "金币", hp: t.hp ?? r.hp, mp: t.mp ?? r.mp, combo: t.combo ?? "合体技", comboBook: t.comboBook ?? "合体技手册", stats: r };
  }
  var z3 = ["hp", "mp", "atk", "def", "mag", "res", "spd"], _w = 30, bp = class {
    constructor() {
      this.field = Xa.restore(), this.party = [], this.inventory = {}, this.gold = 0, this.flags = {}, this.map = "", this.x = 0, this.y = 0, this.dir = "down", this.playTime = 0, this.steps = 0, this.combos = [], this.elapsed = 0, this.#r = 0, this.#e = 0;
    }
    get host() {
      return this.source.kernel;
    }
    get actor() {
      return this.host.heroOf(this.world, B3);
    }
    bind(e, t) {
      if (this.world || !e.kernel) return;
      if (!t && !this.party.length) throw Error("missing_party");
      let r = t || Ew(e, this), i = Aw(e, r), n = e.kernel.attach(r, i);
      t && n.sequence > n.resolved && e.kernel.cancel(i, n.sequence), n.field = Xa.restore(n.field), this.world = r, Object.defineProperty(this, "source", { value: e, enumerable: false });
      for (let o of ["party", "combos", "field", "flags"]) Object.defineProperty(this, o, { enumerable: true, get: () => this.actor.meta.rpg[o], set: (s) => {
        Object.assign(this.actor.meta.rpg, { [o]: s });
      } });
      Object.defineProperties(this, { gold: { enumerable: true, get: () => this.actor.resources.currency, set: (o) => {
        if (!Number.isSafeInteger(o) || o < 0) throw Error("invalid_currency");
        this.actor.resources.currency = o;
      } }, inventory: { enumerable: true, get: () => this.host.inventory.bag(r, this.actor) }, map: { enumerable: true, get: () => this.actor.locationId, set: (o) => {
        if (o !== this.actor.locationId) {
          if (!e.maps[o] || !r.locations[o]) throw Error("unknown_map");
          this.host.move(r, this.actor.id, o), this.elapse();
        }
      } } }), this.updateObjectives(!t), this.syncStats();
    }
    syncStats() {
      if (!this.world) return;
      let e = this.party[0], t = Qc(this.source, e);
      Object.assign(this.actor.stats, { health: e.hp, maxHealth: t.hp, energy: e.mp, maxEnergy: t.mp, power: t.atk, defense: t.def, speed: t.spd, intelligence: t.mag });
    }
    elapse() {
      this.world && (this.syncStats(), this.host.advance(this.world, B3), this.syncStats(), this.elapsed = 0);
    }
    idle(e) {
      this.world && (this.elapsed += e) >= 30 && this.elapse();
    }
    almanac() {
      return this.world ? Tw(this.source, this.world, this.actor) : null;
    }
    meet(e) {
      let t = this.world?.entities[e];
      !this.world || !t || t.locationId !== this.map || t.status !== "alive" || (this.host.record(this.world, this.actor, "entity.interacted", { effect: "social", amount: 1, text: "与" + t.name + "交谈" }, e), this.elapse());
    }
    updateObjectives(e = false) {
      if (this.world) for (let [t, r] of Object.entries(this.source.world?.objectives ?? {})) {
        let i = !!r.paidFlag && this.flag(r.paidFlag);
        if (!r.steps && !i && !this.field.quests[t]) continue;
        let n = this.host.objective(this.actor, t, r.steps?.length || 1);
        e && i ? (n.count = n.goal, n.paid = true) : r.steps && !n.paid && (n.count = r.steps.filter((o) => this.flag(o)).length);
      }
    }
    accept(e) {
      this.world ? this.host.objective(this.actor, e) : this.field = Xa.accept(this.field, e, 1).state;
    }
    claim(e, t, r = {}) {
      if (this.world) {
        let n = this.source.world?.objectives?.[e];
        if (!this.field.quests[e]) return false;
        n?.steps || this.host.progress(this.actor, e);
        let o = this.host.settle(this.world, this.actor, { quest: e, resources: { currency: t }, flags: r, text: (n?.name || e) + " · 获得 " + t + " " + $3(this.source).currency });
        return o && this.elapse(), !!o;
      }
      this.field = Xa.progress(this.field, e).state;
      let i = Xa.claim(this.field, e, { flags: r });
      return i.ok ? (this.field = i.state, this.gold += t, true) : false;
    }
    #r;
    #e;
    beginEncounter() {
      if (this.world) return this.host.begin(this.actor);
      if (this.#e) throw Error("encounter_in_progress");
      return this.#e = ++this.#r;
    }
    cancelEncounter(e) {
      this.world ? this.host.cancel(this.actor, e) : this.#e === e && (this.#e = 0);
    }
    rewardEncounter(e, t, r, i, n) {
      if (!this.world) {
        if (!e || this.#e !== e) return false;
        this.#e = 0, this.gold += t;
        for (let s of r) this.addItem(s);
        return n?.forEach((s, l) => Object.assign(this.party[l], s)), true;
      }
      let o = {};
      for (let s of r) o[s] = (o[s] || 0) + 1;
      return !!this.host.settle(this.world, this.actor, { ticket: e, growth: n, resources: { currency: t }, items: o, text: "战斗胜利 · " + i + " 经验、" + t + " " + $3(this.source).currency });
    }
    victory(e, t, r, i, n, o) {
      if (o.length !== this.party.length || !Number.isSafeInteger(n) || n < 0) return null;
      let s = this.party.map((c, u) => ({ ...c, skills: [...c.skills], hp: Math.max(1, o[u].hp), mp: o[u].mp })), l = s.map((c, u) => o[u].hp > 0 ? Lw(e, c, n) : { levels: 0, learned: [] }), a = this.rewardEncounter(t, r, i, n, s);
      return !a && (!i.length || !this.rewardEncounter(t, r, [], n, s)) ? null : (this.syncStats(), { gains: l, full: !a });
    }
    join(e) {
      if (!this.member(e.id)) {
        if (this.world && !this.host.inventory.joinGear(this.world, this.actor, e)) throw Error("join_gear_failed");
        this.party.push(e), this.world && this.host.record(this.world, this.actor, "campaign.join", { text: this.source.actors[e.id].name + "加入了队伍" });
      }
    }
    stock(e, t) {
      return this.world ? this.host.inventory.store(this.world, this.actor, e, t) : null;
    }
    trade(e, t, r, i, n) {
      if (!this.world) {
        if (n === void 0) return false;
        if (r === "buy") {
          if (this.gold < n) return false;
          this.gold -= n, this.addItem(i);
        } else {
          if (!this.count(i)) return false;
          this.gold += Math.floor(n / 2), this.addItem(i, -1);
        }
        return true;
      }
      return this.host.inventory.trade(this.world, this.actor, e, t, r, i) ? (this.host.record(this.world, this.actor, "campaign.trade", { text: e + " · " + (r === "buy" ? "买入" : "卖出") + this.source.items[i].name }), this.elapse(), true) : false;
    }
    equip(e, t, r) {
      if (!this.world) {
        let n = e.equip[t];
        return n && this.addItem(n), r && this.addItem(r, -1), e.equip[t] = r, true;
      }
      if (!this.host.inventory.equip(this.world, this.actor, e, t, r)) return false;
      let i = Qc(this.source, e);
      return e.hp = Math.min(e.hp, i.hp), e.mp = Math.min(e.mp, i.mp), this.syncStats(), true;
    }
    flag(e) {
      return !!this.flags[e];
    }
    count(e) {
      return this.inventory[e] ?? 0;
    }
    addItem(e, t = 1) {
      if (this.world) {
        if (t !== 0 && !this.host.inventory.change(this.world, this.actor, e, t)) throw Error("invalid_inventory_change");
        return;
      }
      this.inventory[e] = (this.inventory[e] ?? 0) + t, this.inventory[e] <= 0 && delete this.inventory[e];
    }
    member(e) {
      return this.party.find((t) => t.id === e);
    }
  };
  function Qc(e, t) {
    let r = e.actors[t.id], i = {};
    for (let n of z3) i[n] = Math.round(r.base[n] + r.growth[n] * (t.level - 1));
    for (let n of Rw) {
      let o = t.equip[n] ? e.items[t.equip[n]] : void 0;
      if (o?.stats) for (let s of z3) i[s] += o.stats[s] ?? 0;
    }
    return i;
  }
  var q3 = (e) => Math.round(14 * Math.pow(e, 1.9));
  function b5(e, t, r = 1) {
    let i = e.actors[t], n = { id: t, level: r, exp: 0, hp: 1, mp: 0, equip: { ...i.equip }, skills: [] };
    n.skills = i.learn.filter((s) => s.level <= r).map((s) => s.skill);
    let o = Qc(e, n);
    return n.hp = o.hp, n.mp = o.mp, n;
  }
  function Lw(e, t, r) {
    let i = e.actors[t.id], n = 0, o = [];
    for (t.exp += r; t.level < _w && t.exp >= q3(t.level); ) {
      t.exp -= q3(t.level);
      let s = Qc(e, t);
      t.level++, n++;
      let l = Qc(e, t);
      t.hp > 0 && (t.hp += l.hp - s.hp), t.mp += l.mp - s.mp;
      for (let a of i.learn) a.level === t.level && !t.skills.includes(a.skill) && (t.skills.push(a.skill), o.push(a.skill));
    }
    return { levels: n, learned: o };
  }
  var lp = {};
  function Pw(e) {
    if (Object.hasOwn(lp, e)) return lp[e];
    try {
      let t = window.localStorage.getItem(e);
      if (t !== null) return t;
    } catch {
    }
    return lp[e] ?? null;
  }
  function G3(e, t, r = true) {
    if (harborSavesStale()) return false;
    try {
      return window.localStorage.setItem(e, t), delete lp[e], true;
    } catch {
      return r && (lp[e] = t), false;
    }
  }
  function g5(e, t, r) {
    try {
      let i = Date.now();
      if (!t.world) return G3(`${e.saveKey}:${r}`, JSON.stringify({ v: 1, savedAt: i, state: { ...t } }));
      t.syncStats();
      let n = { mapName: e.maps[t.map].name, level: t.party[0].level, playTime: t.playTime, party: t.party.map((s) => s.id), savedAt: i }, o = Cw(JSON.stringify({ world: t.world, x: t.x, y: t.y, dir: t.dir, steps: t.steps, playTime: t.playTime }));
      return G3(`${e.saveKey}:${r}`, JSON.stringify({ v: 2, savedAt: i, summary: n, checkpoint: o }), false);
    } catch {
      return false;
    }
  }
  function v5(e, t) {
    let r = Pw(`${e.saveKey}:${t}`);
    if (!r) return null;
    try {
      let i = JSON.parse(r), n = new bp();
      if (i.v === 2) {
        if (!e.kernel || typeof i.checkpoint != "string") return null;
        let o = JSON.parse(Nw(i.checkpoint));
        if (!Number.isSafeInteger(o.steps) || o.steps < 0 || !Number.isFinite(o.playTime) || o.playTime < 0 || !["up", "right", "down", "left"].includes(o.dir) || (n.bind(e, o.world), !Number.isSafeInteger(o.x) || !Number.isSafeInteger(o.y) || !e.maps[n.map].grid[o.y]?.[o.x])) return null;
        n.x = o.x, n.y = o.y, n.dir = o.dir, n.steps = o.steps, n.playTime = o.playTime;
      } else {
        if (i.v !== 1 && i.v !== void 0) return null;
        let o = i.state;
        if (!o || !Object.prototype.hasOwnProperty.call(e.maps, o.map)) return null;
        for (let s of ["map", "x", "y", "dir", "steps", "playTime", "party", "inventory", "gold", "flags", "combos"]) o[s] !== void 0 && Object.assign(n, { [s]: o[s] });
        n.field = Xa.restore(o.field), n.bind(e);
      }
      return n;
    } catch {
      return null;
    }
  }
  var Fw = { id: "_attack", name: "攻击", desc: "对单个敌人进行普通攻击。", cost: 0, kind: "phys", target: "enemy", power: 1, anim: "slash" }, lA = { ...Fw, anim: "hit" };
  var cA = new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 1, notation: "compact" });
  var xr = Wu.default.fieldTools, Mr = Wu.default.campaign, dr = Wu.default.campaign.colony, dA = Wu.default.advance;
  var qt = { x: 47, y: 48 }, Ur = [{ name: "防波堤营地", ...qt }, { name: "西湾疗养院", x: 21, y: 33 }, { name: "杉林站", x: 28, y: 16 }, { name: "盐灯旧街", x: 51, y: 21 }, { name: "潮汐机厂", x: 76, y: 28 }, { name: "雾岭信号塔", x: 77, y: 53 }, { name: "三号码头", x: 67, y: 78 }, { name: "落潮林场", x: 28, y: 71 }, { name: "货运站", x: 63, y: 46 }], mn = [{ name: "值班员的手绘图", body: "图上画着三道弯曲的海岸线。最后一班船没进港，岸上却有人收到了报平安的电波。图角写着，先查西湾疗养院的值夜簿，值班护士听过那段声音。" }, { name: "西湾夜班簿", body: "凌晨两点，病房停了电。窗外的喇叭反复喊着同一个船名，每隔四十二秒，背景里就响一声鸟叫。杉林站的护林员说，那是他们去年放归的海雕。" }, { name: "林间录音带", body: "标签写着「海雕放归，六月二日」。翻到另一面，孩子们正在唱船歌，第四句有个小姑娘打了个喷嚏。录音棚的地址印在封套背后，盐灯旧街电台。" }, { name: "被退回的节目单", body: "广播员把节目单背面涂得很黑。斜着看，能辨出几行压痕。海雾封港，值守的人都走了，只剩一段旧录音在循环。备用发射机交给潮汐机厂修理。" }, { name: "机厂返修单", body: "验收栏里盖着一个歪歪扭扭的手印。修好的发射机被送往雾岭，师傅在备注里留了话，夜里别关掉那段船歌，海上还有人在循着声音往家走。" }, { name: "雾岭收听记录", body: "那声喷嚏之后，第一次有人接上了第五句。对面说，船已沿着航标灯摸进内湾，等岸边的电台回应。值守人用红笔在三号码头上画了一个圈。" }, { name: "没有寄出的船票", body: "票根上写着七个人的名字，旁边又挤进了三个。背后的字被潮气洇开，只剩最后一行清楚可见。等岸上亮起信号灯，我们就知道还有人要一起回家。" }], Dw = { car: [2, 1], cargo: [3, 1], ruin: [4, 3], factory: [4, 4], hospital: [4, 3], tower: [2, 2], boat: [3, 2] }, $n = (e, t) => t * 96 + e, w5 = (e, t) => e >= 40 && e <= 54 && t >= 41 && t <= 55, Hw = (e, t, r) => Math.max(t, Math.min(r, e));
  function Vu(e, t) {
    for (let r = 2; r < t.length; r += 2) if (e <= t[r]) return t[r - 1] + (t[r + 1] - t[r - 1]) * (e - t[r - 2]) / (t[r] - t[r - 2]);
    return t.at(-1);
  }
  function $u(e = 31) {
    let t = e >>> 0 || 31;
    function r() {
      return t = Math.imul(1664525, t) + 1013904223 >>> 0, t / 4294967296;
    }
    let i = Array(9216).fill("sea"), n = [], o = new Uint8Array(9216), s = [0, 30, 12, 15, 23, 7, 34, 8, 42, 17, 47, 15, 51, 29, 56, 37, 59, 37, 64, 23, 68, 14, 76, 16, 85, 24, 95, 37], l = [0, 27, 17, 12, 30, 5, 48, 9, 55, 6, 65, 12, 76, 11, 87, 17, 95, 26], a = [0, 69, 18, 80, 29, 85, 41, 80, 48, 70, 55, 69, 64, 76, 74, 75, 83, 71, 95, 67], c = [0, 80, 21, 90, 34, 88, 42, 81, 47, 83, 56, 91, 64, 87, 76, 78, 95, 59];
    for (let W = 1; W < 95; W++) for (let H = 1; H < 95; H++) {
      let D = Math.cos(W * 0.44) + 0.42 * Math.sin(W * 1.2), v = Math.sin(H * 0.41) + 0.6 * Math.cos(H * 1.1), b = Math.min(H - Vu(W, s) + D, Vu(W, c) - H - D, W - Vu(H, l) + v, Vu(H, a) - W - v), k = Math.abs(H - 64 - 1.5 * Math.sin(W * 0.29)) - Math.max(0, 2.4 - 0.065 * W), h = W < 32 ? Math.min(b, k) : b;
      h >= 0 && (i[$n(H, W)] = h < 1.3 + r() * 0.65 ? "sand" : "grass");
    }
    function u(W, H, D, v, b) {
      for (let k = 0; k < b; k++) for (let h = 0; h < v; h++) i[$n(H + h, D + k)] = W;
    }
    function d(W, H = 1) {
      for (let D = 2; D < W.length; D += 2) {
        let v = W[D - 2], b = W[D - 1], k = W[D] - v, h = W[D + 1] - b, x = Math.max(Math.abs(k), Math.abs(h));
        for (let E = 0; E <= x; E++) {
          let j = Math.round(v + k * E / x), w = Math.round(b + h * E / x);
          for (let Y = 0; Y < H; Y++) for (let U = 0; U < H; U++) {
            let q = $n(j + U, w + Y);
            i[q] === "grass" && (i[q] = "dirt");
          }
        }
      }
    }
    let f = [[13, 26, 17, 11], [23, 12, 9, 7], [40, 13, 16, 22], [59, 17, 3, 14], [69, 20, 15, 15], [59, 41, 10, 12], [73, 49, 10, 8], [22, 67, 14, 10], [60, 66, 16, 7], [41, 58, 9, 5], [33, 40, 6, 6]];
    for (let W of f) u("concrete", ...W);
    for (let W of [[5, 31, 9, 3], [8, 28, 2, 7], [60, 11, 12, 2], [34, 53, 3, 4], [30, 54, 5, 2], [12, 71, 11, 3], [59, 73, 18, 4], [61, 77, 2, 5], [66, 77, 3, 11], [69, 81, 5, 2], [70, 83, 1, 2], [75, 76, 2, 5], [81, 54, 11, 2]]) u("pier", ...W);
    for (let W of [[56, 10, 3, 61], [15, 37, 64, 3], [20, 32, 3, 7], [39, 22, 44, 3], [47, 13, 3, 26], [76, 22, 3, 22], [23, 63, 56, 3], [26, 64, 3, 8], [66, 65, 3, 9], [74, 55, 3, 10], [57, 46, 10, 3]]) u("road", ...W);
    d([20, 27, 20, 22, 26, 18], 2), d([32, 16, 35, 16, 39, 22], 2), d([31, 18, 35, 24, 33, 31, 36, 37], 2), d([33, 40, 32, 46, 38, 48, 56, 48], 2), d([46, 39, 46, 62], 2), d([75, 43, 75, 50], 2), d([69, 47, 74, 52], 2), d([29, 68, 37, 66, 43, 65], 2);
    for (let W = 41; W <= 55; W++) for (let H = 40; H <= 54; H++) {
      let D = "grass";
      H >= 42 && H <= 52 && W >= 42 && W <= 53 && (D = "dirt", (H < 46 && W < 47 || H > 49 && W > 49) && (D = "concrete"), (H === 42 || H === 52 || W === 42 || W === 53) && r() < 0.38 && (D = "grass")), (H === 46 || H === 47 || W === 48 || W === 49) && (D = "dirt"), i[$n(H, W)] = D;
    }
    u("sea", 36, 57, 1, 1);
    function y(W, H, D, v = {}) {
      let [b, k] = Dw[W] || [1, 1];
      for (let h = 0; h < k; h++) for (let x = 0; x < b; x++) {
        let E = $n(H + x, D + h);
        if (o[E] || w5(H + x, D + h) || i[E] === "sea" && W !== "boat") throw Error("Invalid footprint " + W + " at " + H + "," + D);
        o[E] = 1;
      }
      n.push({ id: "o" + (n.length + 1), kind: W, x: H, y: D, w: b, h: k, seed: Math.floor(r() * 1e6), ...v });
    }
    let g = (W, H) => {
      for (let [D, v] of H) y(W, D, v);
    };
    y("boat", 69, 83), [[39, 46], [19, 31], [29, 17], [51, 20], [76, 26], [79, 54], [67, 80]].forEach(([W, H], D) => y("file", W, H, { doc: D }));
    for (let [W, H, D] of [["yan", 23, 33], ["tao", 31, 72], ["xu", 74, 31]]) y("survivor", H, D, { npc: W });
    g("hospital", [[17, 27], [24, 27]]), g("tower", [[24, 13], [76, 50], [81, 50]]), g("factory", [[70, 25], [79, 26], [69, 30], [23, 73]]), g("ruin", [[14, 34], [25, 33], [27, 13], [41, 14], [41, 18], [51, 14], [42, 26], [42, 31], [51, 26], [51, 31], [70, 18], [79, 18], [34, 41], [63, 42], [42, 59], [73, 53], [29, 68], [61, 67], [71, 67]]), g("cargo", [[71, 21], [80, 31], [79, 33], [60, 42], [60, 44], [65, 49], [61, 51], [30, 75], [61, 71], [72, 71], [60, 74], [72, 75], [77, 40], [80, 52]]), g("car", [[18, 35], [28, 38], [41, 38], [57, 34], [45, 23], [52, 24], [59, 27], [65, 23], [72, 34], [76, 36], [56, 43], [57, 54], [54, 57], [56, 61], [67, 64], [36, 64], [24, 69], [70, 70]]), g("lampPost", [[16, 32], [24, 36], [39, 25], [46, 21], [50, 25], [55, 35], [59, 32], [68, 25], [75, 35], [59, 40], [55, 45], [59, 50], [55, 55], [59, 62], [65, 66], [69, 73], [66, 79], [77, 56]]), g("crate", [[17, 31], [23, 15], [43, 13], [51, 25], [74, 22], [80, 25], [75, 33], [64, 50], [61, 45], [60, 52], [69, 49], [75, 50], [74, 73], [67, 84], [62, 76], [29, 74], [34, 69], [43, 58], [38, 45], [52, 40]]), g("barrel", [[14, 29], [29, 16], [46, 32], [74, 29], [73, 29], [82, 32], [59, 44], [64, 51], [63, 45], [34, 76], [71, 75], [66, 86], [36, 52], [45, 40], [55, 51]]), g("cache", [[16, 30], [24, 30], [26, 31], [31, 14], [53, 17], [69, 27], [77, 54], [28, 74], [64, 72]]), g("scrap", [[37, 44], [39, 51], [47, 40], [55, 44], [57, 55], [61, 49], [67, 45], [75, 27], [81, 30], [79, 25], [45, 18], [23, 34], [24, 72], [76, 74]]), g("tree", [[38, 47], [39, 44], [36, 46], [38, 50], [39, 53], [40, 40], [42, 40], [50, 40], [54, 40], [55, 42], [55, 53], [53, 56], [50, 57], [49, 56], [45, 57], [43, 56], [40, 56], [39, 55]]), g("rock", [[39, 42], [38, 49], [38, 54], [41, 56], [48, 58], [52, 56], [55, 47]]), g("herb", [[39, 45], [40, 57], [54, 56], [44, 40], [37, 48], [19, 33]]);
    let M = new Uint8Array(9216), p = [1, -1, 96, -96];
    function m() {
      let W = new Int32Array(9216).fill(-1), H = new Int32Array(9216), D = $n(qt.x, qt.y), v = 1;
      H[0] = D, W[D] = D;
      for (let b = 0; b < v; b++) for (let k of p) {
        let h = H[b] + k;
        W[h] !== -1 || o[h] || i[h] === "sea" || (W[h] = H[b], H[v++] = h);
      }
      return W;
    }
    let T = m();
    function A(W) {
      if (T[W] === -1) throw Error("Unreachable landmark " + W);
      for (; !M[W]; ) M[W] = 1, W = T[W];
    }
    for (let W of Ur) A($n(W.x, W.y));
    for (let W of n.filter((H) => ["file", "boat", "survivor"].includes(H.kind))) {
      let H = $n(W.x, W.y), D = p.find((v) => T[H + v] !== -1);
      if (D === void 0) throw Error("Unreachable object " + W.id);
      A(H + D);
    }
    let S = [], V = [], $ = [];
    for (let W = 2; W < 94; W++) for (let H = 2; H < 94; H++) {
      let D = $n(H, W), v = i[D];
      if (!(o[D] || M[D] || T[D] === -1 || w5(H, W))) if (v === "grass") {
        let b = 0.24 * Math.cos(H * 0.35 + W * 0.08) + 0.17 * Math.sin(W * 0.54 - H * 0.12) + 0.19 * Math.cos((H + W) * 0.23), k = H < 40 && W < 30 || H < 45 && W > 65 || H > 78, h = Hw(0.3 + b + (k ? 0.25 : 0), 0.035, 0.86);
        S.push({ x: H, y: W, score: r() / h });
      } else v === "concrete" ? V.push({ x: H, y: W, score: r() }) : v === "sand" && $.push({ x: H, y: W, score: r() });
    }
    for (let W of [S, V, $]) W.sort((H, D) => H.score - D.score);
    let N = [1, 97, 96, 95, -1, -97, -96, -95], O = (W) => !o[W] && T[W] !== -1;
    function R(W) {
      let H = 0;
      for (let k of p) {
        let h = W + k;
        if (O(h)) {
          H++;
          continue;
        }
        if (o[h] && !p.some((x) => h + x !== W && O(h + x))) return false;
      }
      if (!H) return false;
      let D = N.findIndex((k) => !O(W + k));
      if (D < 0) return true;
      let v = 0, b = false;
      for (let k = 1; k <= 8; k++) {
        let h = (D + k) % 8;
        if (!O(W + N[h])) b = false;
        else if (h % 2 === 0 && !b) {
          if (++v > 1) return false;
          b = true;
        }
      }
      return true;
    }
    function F(W, H, D) {
      for (; D > 0 && W.length; ) {
        let v = W.pop();
        R($n(v.x, v.y)) && (y(H, v.x, v.y), D--);
      }
    }
    S.reverse(), F(S, "tree", 575);
    for (let W of S) W.score = r();
    return S.sort((W, H) => W.score - H.score), F(S, "rock", 100), F(S, "herb", 68), F(S, "crate", 14), F($, "rock", 48), F($, "scrap", 14), F($, "crate", 7), F(V, "scrap", 29), F(V, "barrel", 22), F(V, "crate", 22), F(V, "cache", 7), { terrain: i, objects: n };
  }
