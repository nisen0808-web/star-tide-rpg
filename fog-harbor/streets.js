  function R8(e, t, r) {
    let i = e.linkWorld?.village?.pieces().find((o) => o.id === t);
    if (i) return Se(e.d.inside, i) <= 1.1 ? tm(e, i, r, "", "", rm(e, t)) : Ht(e, { spot: t }), true;
    let n = ru(e, t);
    return !n || !Ic(e) || !r0(e, n) ? false : (e.d.panic > 0 || (Se(e.d.inside, n) <= 1.1 ? tu(e, n, r, "", "", rm(e, t)) : Ht(e, { spot: t })), true);
  }
  function hf(e, t, r, i) {
    if (!t.startsWith("furn")) return false;
    if (e.linkWorld?.village && e.linkWorld.peerHomes.has(e.d.inside?.id)) return GM(e, t, r, i);
    if (!Ic(e) || e.d.panic > 0 || e.d.dead) return true;
    if (yh(e), t === "furnMenu") return VM(e, i), true;
    if (t === "furnCancel") return Ot(e), true;
    if (t === "furnPlace" && Object.hasOwn(hr, r)) return I8(e, i, r), true;
    let [n, o, s, l] = r.split(":"), a = ru(e, n);
    if (!a || !a.packed && !r0(e, a)) return true;
    if (t === "furnVisit" && !a.packed) return Ht(e, { spot: n }) && (i.close(), i.begin()), true;
    if (!a.packed && Se(e.d.inside, a) > 1.1) return true;
    if (t === "furnMove") return I8(e, i, a.type, n), true;
    if (a.packed) return true;
    if (t === "furnView" && hr[a.type].capacity && ["bag", "stock", "out"].includes(o)) return tu(e, a, i, "", o), true;
    if (t === "furnShare" && hr[a.type].capacity && vc(e) && e.linkWorld?.village) {
      let c = e.linkWorld.village;
      return c.open.has(a) ? c.open.delete(a) : c.open.add(a), c.publish(), tu(e, a, i), true;
    }
    if (["furnTransfer", "furnPut", "furnTake"].includes(t) && hr[a.type].capacity || t === "furnPower" && a.type === "tv") {
      let c = typeof document < "u" && document.querySelector("dialog[open]"), u = c?.scrollTop, d = t === "furnTransfer" ? s === "stockIn" ? "stock" : s === "bagIn" ? "bag" : "out" : t === "furnTake" ? "out" : "bag", f = "";
      if (t !== "furnPower" && e.linkWorld?.village?.stale(a)) return tu(e, a, i, "同伴刚刚更新了柜内物资，请核对后再操作"), true;
      t === "furnPower" ? a.on = !a.on : t === "furnTransfer" ? f = qM(e, a, o, s, l === "all") : f = j8(e, a, t, o, s, _s(a) - js(a)), i.save(0, true), e.linkWorld?.village?.publish(), tu(e, a, i, f, d), c && (c.scrollTop = u);
    } else (t === "furnUpgrade" && a.level < 3 || ["furnPack", "furnScrap"].includes(t) && !js(a) && !nm(e, a) || t === "furnRest" && a.type === "bed" && !(a.ready > e.d.time)) && A8(e, i, t.slice(4).toLowerCase(), a.type, n, a.x, a.y);
    return true;
  }
  var UM = /* @__PURE__ */ new Set(["car", "boat", "wall", "lamp", "solar", "cell"]), mm = (e) => !!e && !e.plan && !UM.has(e.kind) && (e.base || ["ruin", "hospital", "tower", "factory", "cargo"].includes(e.kind) || Object.hasOwn(Ge, e.kind)), Uo = (e, t) => e.d.sandbox && t && e.d.thresholds && (e.d.thresholds[t.id] || (mm(t) ? u0(e, t) : null)), _n = (e) => e?.door === "locked" && e.window === "locked", _8 = (e) => e.door === "broken" || e.window === "broken", Pa = (e, t) => e.d.inside?.id === t && e.d.inside.floor || 0, _a = { locked: "上锁", open: "打开", broken: "破损" };
  function Mi(e, t, r = 0) {
    let i = e.d.thresholds?.[t];
    return r > 0 ? i?.upperWindows?.[r] ?? "locked" : i?.window;
  }
  function nu(e, t, r) {
    t > 0 ? (e.upperWindows ??= {})[t] = r : e.window = r;
  }
  function ph(e, t, r) {
    if (Mi(e, t, r) !== "open") return false;
    let i = e.d.thresholds[t];
    return nu(i, r, "locked"), r || (i.key = true), true;
  }
  var pm = (e) => Math.max(0, Math.ceil(e.hp * 100 / e.max)), L8 = (e) => e.collapsed ? "废墟" : _n(e) ? e.key ? "已上锁" : "门窗锁闭" : _8(e) ? "门窗破损" : e.door === "open" ? "门未锁" : "窗已开", La = (e) => e.hp <= 0.3 * e.max;
  function Si(e, t) {
    let r = Uo(e, t);
    return !!t && !t.collapsed && (!r || !r.collapsed && (r.key || !_n(r)));
  }
  function P8(e, t) {
    return _n(Uo(e, t));
  }
  function ZM(e, t) {
    let r = e.d, i = t.id === r.starterId, n = t.base || !!Ge[t.kind], o = i || n || !!r.interiors?.[t.id], s = Li(e, t, "doors"), l = r.cityVersion && !o ? s % 13 : -1, a = Pt(t.kind, t.level || 1), c = i || t.base || l === 0 || l === 1 ? "locked" : l === 2 ? "broken" : "open", u = l === 3 ? "broken" : "locked", f = { hp: t.hp ?? (i || !r.cityVersion ? a : Math.floor(a * (0.39 + s % 62 / 100))), max: a, door: c, window: u, key: !!o, quiet: 0 };
    if (r.cityVersion && !o) for (let y = 1; y < t.floors; y++) {
      let g = Li(e, t, "window:" + y) % 13;
      g < 4 && nu(f, y, g < 2 ? "broken" : "open");
    }
    return f;
  }
  function u0(e, t) {
    let r = e.d, i = r.thresholds[t.id] ??= ZM(e, t);
    return !i.collapsed && t.hp != null && (i.hp = t.hp, i.max = Pt(t.kind, t.level || 1)), i;
  }
  function Bd(e) {
    let t = e.d;
    if (!t.sandbox) return;
    let r = !t.thresholds;
    t.thresholds ??= {};
    let i = false;
    for (let [n, o] of Object.entries(t.thresholds)) {
      if (!o.collapsed || t.removed[n]) continue;
      let s = e.byId.get(n);
      s ? (s.collapsed = true, s.floors = 0) : o.footprint && (e.objects.push({ ...o.footprint }), i = true);
    }
    i && e.refresh();
    for (let n of e.all) if (mm(n)) {
      let o = u0(e, n);
      r && !t.cityVersion && n.hp === 0 && (n.hp = o.hp = Math.ceil(o.max * 0.2)), t.inside?.id === n.id && o.collapsed && t.inside.worksite !== "rubble" && gr(e);
    }
  }
  function y2(e, t) {
    if (!e.d.sandbox) return;
    let r = u0(e, t);
    r.key = true, t.hp > r.max && (t.hp = r.hp = r.max), r.door !== "broken" && (r.door = "locked"), r.window !== "broken" && (r.window = "locked");
    for (let i of Object.keys(r.upperWindows || {})) ph(e, t.id, Number(i));
  }
  function f0(e, t) {
    let r = Uo(e, t);
    return r ? r.collapsed ? "房屋已倒塌，清理前可搜救遗物。" : L8(r) + " · 结构 " + r.hp + "/" + r.max + (La(r) ? " · 危房，正在加速坍塌" : "") : "";
  }
  function p0(e, t, r) {
    let i = Uo(e, t);
    return i ? r("threshold:" + t.id, i.collapsed ? "查看废墟" : Si(e, t) ? "门窗与维修" : "门窗 · 尝试进入", La(i) || !Si(e, t) ? "warn" : "") : "";
  }
  function F8(e, t, r) {
    let i = e.d.thresholds?.[t?.id];
    if (!i) return "";
    let n = e.d.entryWork;
    if (n) return r("threshold:" + n.id, n.label + " " + Math.floor(n.progress * 100) + "% · 工单");
    let o = Pa(e, t.id);
    if (o) {
      let s = Mi(e, t.id, o);
      return r("threshold:" + t.id, o + 1 + " 楼窗" + _a[s] + " · 首层" + (_n(i) ? "已锁" : "未封") + " " + pm(i) + "%", La(i) || s !== "locked" || !_n(i) ? "warn" : "good");
    }
    return r("threshold:" + t.id, (La(i) ? "危房" : _n(i) ? "门窗已锁" : L8(i)) + " " + pm(i) + "%", La(i) || !_n(i) ? "warn" : "good");
  }
  function a0(e, t) {
    e.buried ??= [];
    for (let r of t || []) if (r.n > 0) {
      let i = !Qe[r.k] && e.buried.find((n) => n.k === r.k);
      i ? i.n += r.n : e.buried.push({ k: r.k, n: r.n, hp: r.hp });
    }
  }
  function fm(e, t) {
    for (let r of Object.keys(He)) t?.[r] > 0 && (a0(e, [{ k: r, n: t[r] }]), t[r] = 0);
  }
  function YM(e, t, r) {
    let i = e.d, n = t.id, o = n === i.baseId, s = n === i.inside?.id;
    if (r.collapsed) return;
    if (r.hp = 0, r.collapsed = true, i.collapses = (i.collapses || 0) + 1, s && (e.abortAction(), gr(e), e.hp -= 10, e.flash = 0.4), i.entryWork?.id === n && rc(e), (e.follow?.id === n || e.work?.id === n) && e.cancelMotion(), i.manualJob?.id === n && e.abortAction(), e.buildings.some((c) => c.id === n) && (Ea(e, n), e.disable(t), e.site.buildings = e.buildings.filter((c) => c.id !== n)), o) {
      i.baseId = "", delete i.anchor, delete i.baseFloor, delete i.baseRoom, i.lesson = null, fm(r, e.stock);
      for (let c of i.furniture.pieces) c.packed || (fm(r, c.contents), a0(r, c.items));
      i.furniture.pieces = i.furniture.pieces.filter((c) => c.packed);
    }
    ny(e, n, (c) => {
      fm(r, c.contents), a0(r, c.items);
    });
    for (let [c, u] of Object.entries(i.containers)) u.roomId === n && (a0(r, u.items.filter((d) => d.deposited)), delete i.containers[c]);
    delete i.interiors?.[n], i.gone[n] = i.time || 0.01;
    let l = e.objects.find((c) => c.id === n);
    l || (l = { id: n, kind: t.kind, x: t.x, y: t.y, w: t.w, h: t.h, rotation: t.rotation, turn: t.turn, seed: t.seed || 1 }, e.objects.push(l)), l.collapsed = true, l.floors = 0, r.footprint = { ...l }, e.refresh(), e.location(), an(e, t, 17, "房屋坍塌", 7);
    let a = o ? "基地倒塌，另择住处" : s ? "房屋倒塌，你已逃到屋外" : "附近房屋坍塌";
    (s || o || Ve(e.p, t) < 12) && e.notify(a + (s ? " · 生命 −10" : "") + (r.buried?.length ? " · 可从废墟取回物品" : ""), "story");
  }
  function KM(e, t) {
    let r = 0;
    for (let i = t.buried.length - 1; i >= 0; i--) {
      let n = t.buried[i], o = n.k, s = e.d.kit;
      for (; n.n > 0 && !wt(e, { [o]: 1 }); ) {
        if (o === "ammo") s.ammo++;
        else if (Qe[o]) s.items.push({ id: "e" + s.next++, k: o, hp: n.hp ?? Qe[o].life, stored: false });
        else if (Object.hasOwn(He, o)) e.bag[o] = (e.bag[o] || 0) + 1;
        else break;
        n.n--, r++;
      }
      n.n || t.buried.splice(i, 1);
    }
    return r;
  }
  function iu(e, t, r) {
    t.hp = Math.max(0, Math.min(r, t.max)), e.hp != null && (e.hp = t.hp);
  }
  function JM(e, t, r) {
    let i = e.d, n = i.inside?.id === t.id;
    if (!(r.collapsed || i.removed[t.id])) {
      if (La(r)) {
        !r.alerted && (n || t.base || Ve(e.p, t) < 10) && (r.alerted = true, e.notify("危房 · 结构不足三成，正在加速损坏。尽快修复或撤离。", "story"));
        let o = r.hp <= r.max * 0.1 ? 8e-3 : r.hp <= r.max * 0.2 ? 5e-3 : 25e-4;
        iu(t, r, r.hp - Math.max(1, Math.ceil(o * r.max)));
      } else delete r.alerted, t.hp == null && (n || i.interiors?.[t.id]) && (r.wear = (r.wear || 0) + 1, r.wear >= Je / 6 && (r.wear = 0, iu(t, r, r.hp - 1)));
      if (n && !t.base && r.hp > 0 && r.loud >= 5) {
        let o = i.enemies.filter((s) => Ve(s, t) < 1.51 && s.hp > 0).length;
        if (o) {
          let s = Math.min(3, o) * (1 - Ls(e, t.id)) + (r.impactFraction || 0), l = Math.floor(s + 1e-8);
          r.impactFraction = Math.max(0, s - l), iu(t, r, r.hp - l);
        }
      }
      r.hp || YM(e, t, r);
    }
  }
  function QM(e, t, r) {
    if (r.hp <= 0 || r.vault || r.stun > 0 || Ve(r, t) > 1.5) return false;
    let i = Math.round(r.x), n = Math.round(r.y), o = Math.sign(Math.max(t.x, Math.min(i, t.x + ur(t) - 1)) - i), s = Math.sign(Math.max(t.y, Math.min(n, t.y + fr(t) - 1)) - n);
    return !o || !s || e.nav.free(i + o, n) || e.nav.free(i, n + s);
  }
  function l0(e, t, r, i = true) {
    let n = e.d, o = i ? n.inside : null, s = i ? Xe(e) : null;
    if (i && !s) return;
    r.loud = 0;
    for (let a of bd(e)) a.type !== "scent" && (a.inside === t.id || a.label === "门窗开合" && Ve(a, t) === 0) && (r.loud = Math.max(r.loud, a.radius));
    r.quiet = i ? n.senses?.[e.controlId]?.quiet ?? (r.loud || o.moving ? 0 : r.quiet + 1) : 0;
    let l = n.interiors?.[t.id]?.floors[0].enemies;
    if (l) {
      if (!_n(r) && l.length < 6 && n.time >= (r.cooldown || 0)) {
        let a = n.enemies.findIndex((u) => QM(e, t, u)), c = Math.min(0.88, (_8(r) ? 0.31 : 0.17) + r.loud * 0.045) * (r.loud ? 1 : Math.max(0.22, 1 - r.quiet / 26));
        if (a >= 0 && e.random() < c) {
          let u = { x: 5, y: 7 };
          if (i && !o.floor && r.window !== "locked") {
            let { bounds: d } = s, f = hm(e);
            for (let y = 0; y < d.h; y++) if (f.free(d.x, d.y + y) && !l.some((g) => Se(g, { x: d.x, y: d.y + y }) < 0.8)) {
              u = { x: d.x, y: d.y + y };
              break;
            }
          }
          if (!l.some((d) => Se(d, u) < 0.8)) {
            let [d] = n.enemies.splice(a, 1);
            l.push({ ...u, hp: d.hp, maxHp: d.maxHp || d.hp, seed: d.seed, cd: 1.35, stun: 0, wait: 0, path: [], facing: 0.8, moving: false, entered: n.time }), r.cooldown = n.time + 2, (i || t.id === n.baseId) && e.notify(i ? "丧尸从" + (r.window === "locked" ? "门口" : "窗边") + "闯进一楼" + (o.floor ? "，小心楼梯！" : "！") : "门窗未锁好，有丧尸进入基地一楼！", "story");
          }
        }
      }
      if (i && o.floor > 0 && r.loud >= 2 && y1(e, t.id, o.floor)) {
        let a = l.findIndex((f) => f.hp > 0 && n.time - f.entered >= o.floor * 5), c = s.stairs.find((f) => f.id === "down");
        if (a < 0 || !c || s.enemies.length >= 6) return;
        let u = hm(e), d = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([f, y]) => ({ x: f + c.x, y: y + c.y })).find((f) => u.free(f.x, f.y) && Se(f, o) > 1 && !s.enemies.some((y) => Se(f, y) < 0.8));
        if (d) {
          let [f] = l.splice(a, 1);
          s.enemies.push(Object.assign(f, d, { path: [], wait: 0, cd: 1.4 })), e.notify("楼梯上传来脚步声，丧尸跟上来了！", "story");
        }
      }
    }
  }
  var Ps = (e) => e === "stripDoor" || e === "stripWindow", Mc = (e) => e === "door" || e === "window" || e === "house" || Ps(e), Fa = (e, t) => e === "stripDoor" || e === "door" ? "door" : "window" + (t || 0), ym = (e, t) => e.d.inside?.id === t && !ut(e, t) && !Jt(e, t) && (!e.linkWorld || e.linkWorld.host && !e.linkWorld.peerHomes?.has(t)), bm = (e, t, r, i) => !e.id.startsWith("built:") && !t.frames?.[Fa(r, i)];
  function Jh(e, t, r) {
    return Mi(e, t, r) === "broken" && e.d.thresholds?.[t]?.frames?.[Fa("window", r)] === "gone";
  }
  var c0 = (e, t = e.d.entryLimit ?? 3) => No(e, t);
  function rc(e) {
    let t = e.d.entryWork;
    t && (Id(e, t.id), e.d.entryWork = null, e.cancelMotion());
  }
  function XM(e, t, r, { cmd: i, row: n, wrap: o }) {
    let s = t.id, l = e.d.entryWork, a = e.d.crews.find((g) => g.id === s), c = Ps(l?.op), u = (g) => ot(g, e) + (c ? " · 拆解 " : " · 维修 ") + yt(e, c ? "salvage" : "repair", g);
    if (l?.id === s && Mc(l.op)) return n(l.label, Math.floor(100 * l.progress) + "% · " + (l.working ? "施工中" : "前往工地")) + n("领工", u(l.actor)) + (a?.entryAid ? a.team.map((g) => n(u(g), e.personPos(g)?.working ? c ? "协拆中" : "协修中" : e.personPos(g)?.moving ? "前往工地" : "等待领工")).join("") + n("已到场", (l.onSite || 0) + " / " + (1 + a.team.length) + " 人" + (a.remaining != null ? " · 约 " + Math.ceil(a.remaining) + " 秒" : "")) : "");
    let d = Pa(e, s);
    if (l || e.people.length < 2 || !ym(e, s) && (d || r.door !== "broken") && Mi(e, s, d) !== "broken" && r.hp >= r.max) return "";
    let f = wm(e, t), y = c0(e);
    return n("门窗施工人数上限 · 含自己", y + " 人") + o(Array.from({ length: c0(e, 6) }, (g, M) => i("thresholdCount:" + (M + 1) + ":" + s, M ? M + 1 + " 人" : "单人", y === M + 1 ? "good" : "")).join("")) + n("附近空闲队友", f.map(u).join("、") || "暂无") + "<p>12 格内的队友到场后可协助拆装和抢修。相应技能越高越快。队友体力不足或路不通时，你可先独自施工。</p>";
  }
  var d0 = { pryDoor: ["撬门", 4, 6, {}], pryWindow: ["撬窗", 3, 5, {}], stripDoor: ["拆门板", 8, 11, {}], stripWindow: ["拆窗框", 6, 8, {}], door: ["修门", 5, 7, { wood: 1, parts: 1 }], window: ["修窗", 4, 6, { wood: 1 }], house: ["抢修结构", 8, 12, { wood: 2, stone: 1 }], rehouse: ["协助搬家", 10, 10, { water: 1, food: 1 }], salvage: ["搜救遗物", 4, 6, {}] };
  function ou(e, t, r = e.controlId) {
    let [i, n, o, s] = d0[t], l = yt(e, t === "rehouse" ? "build" : t === "salvage" || Ps(t) ? "salvage" : "repair", r), a = n / (1 + 0.16 * l);
    return { label: i, cost: s, seconds: Mc(t) ? a : Math.ceil(a), energy: Math.max(2, o - l) };
  }
  function xc(e, t, r, i, n = 0) {
    return !t || !r || e.d.removed[t.id] ? false : i === "salvage" ? r.collapsed && r.buried?.length : r.collapsed || t.hp === 0 ? false : i === "rehouse" ? !yd(e, t) : n && (!e.d.interiors?.[t.id]?.floors?.[n] || i !== "window" && i !== "stripWindow" && i !== "house") || Mc(i) && e.d.crews.some((o) => o.id === t.id && !o.entryAid) ? false : i === "house" ? r.hp < r.max : Ps(i) ? ym(e, t.id) && r.frames?.[Fa(i, n)] !== "gone" : i === "window" ? Mi(e, t.id, n) === "broken" : i === "pryDoor" || i === "pryWindow" ? !Si(e, t) : r[i] === "broken";
  }
  function D8(e, t, r, i, n) {
    let o = e.d, s = Pa(e, t.id);
    if (!xc(e, t, r, i, s)) return "现场已变化，请重新查看";
    if (o.entryWork || o.dead || o.ride || o.swimming || o.panic || o.lesson?.id === e.controlId || Yt(e, e.controlId) || e.site.jobs.some((c) => c.worker === e.controlId)) return "请先结束当前工作，回到地面";
    if (o.inside && o.inside.id !== t.id) return "请先离开房间";
    let l = ou(e, i);
    if (i === "rehouse") {
      let c = ut(e, t)?.id;
      if (!qp(e, t, n, c)) return "新住处已不合适，请重新挑选";
      Object.assign(l, { destination: n, resident: c });
    }
    if (Ps(i)) {
      if (yt(e, "salvage") < 1) return "需要拆解 1 级，先拆除小件物品练习";
      let c = bm(t, r, i, s) && !e.vault && wt(e, { wood: 1 });
      if (c) return c;
    }
    if ((i === "door" || i === "window") && r.frames?.[Fa(i, s)] === "gone" && (l.label = i === "door" ? "复建门板" : "复建窗框"), s && i === "window" && (l.label = (Jh(e, t.id, s) ? "复建 " : "修理 ") + (s + 1) + " 楼窗户"), !e.canCraft(l.cost)) return "缺少材料 · " + Gt(l.cost);
    if (o.stamina < l.energy) return "需要 " + l.energy + " 体力";
    let a = o.inside ? [] : e.nav.route(e.p, t, 1.45);
    return a ? (e.abortAction(), e.cancelMotion(), Ot(e), e.p.path = a, o.entryWork = { ...l, id: t.id, actor: e.controlId, op: i, floor: s, progress: 0, inside: !!o.inside, working: !a.length }, Mc(i) && wd(e, t, c0(e), null, Ps(i) ? "dismantle" : "repair"), e.started = true, "") : "无法走到门前";
  }
  function eS(e, t) {
    let r = e.d, i = r.entryWork;
    if (!i) return;
    let n = e.byId.get(i.id), o = Uo(e, n), s = (u) => {
      rc(e), e.notify(u, "quiet");
    };
    if (r.panic || r.dead || r.ride || r.swimming || e.controlId !== i.actor || r.manualJob || r.farmWork || r.lesson?.id === i.actor || Yt(e, i.actor) || e.site.jobs.some((u) => u.worker === i.actor) || (i.floor ?? 0) !== Pa(e, i.id) || !xc(e, n, o, i.op, i.floor) || i.inside !== !!r.inside || r.inside && (r.inside.id !== i.id || r.inside.path.length || r.inside.focus || r.inside.decorWork)) return s("操作已中止，未扣除材料");
    i.working = i.inside || Ve(e.p, n) <= 1.6;
    let l = Mc(i.op) ? R1(e, n, i, t) : [];
    if (!i.working) {
      if (!e.p.path.length) {
        let u = e.nav.route(e.p, n, 1.45);
        if (!u?.length) return s("无法抵达，操作已中止");
        e.p.path = u;
      }
      return;
    }
    if (e.p.path = [], !j1(e, i, t, l, (u) => ou(e, i.op, u))) return s("体力耗尽，操作已中止");
    if (i.progress < 0.999999) return;
    let a = i.op === "rehouse" && qp(e, n, i.destination, i.resident);
    if (i.op === "rehouse" && !a) return s("新住处已不安全，搬迁暂停，未扣物资");
    if (!e.payMaterials(i.cost)) return s("材料不足，操作已中止");
    rc(e);
    let c = i.label + "完成";
    if (a) fy(e, a), c += " · 屋主已出发，旧址可以改建";
    else if (Ps(i.op)) {
      let u = bm(n, o, i.op, i.floor);
      if (u && !e.addLoot({ wood: 1 }, n)) return s("无法收纳，拆解中止");
      (o.frames ??= {})[Fa(i.op, i.floor)] = "gone", i.op === "stripDoor" ? o.door = "broken" : nu(o, i.floor, "broken"), c += (u ? " · 木材 ×1" : "") + (i.floor ? " · 声音与气味外泄" : " · 首层出现缺口");
    } else if (i.op === "house") iu(n, o, o.max), r.fixed++;
    else if (i.op === "pryDoor" || i.op === "pryWindow") o[i.op === "pryDoor" ? "door" : "window"] = "broken", iu(n, o, Math.max(1, o.hp - 5)), c += " · 入口已损坏，入室后记得维修";
    else if (i.op === "salvage") {
      let u = KM(e, o);
      c = u ? "已从废墟取回 " + u + " 件" : "背包装不下，遗物仍在原处";
    } else {
      let u = Fa(i.op, i.floor);
      o.frames?.[u] && (o.frames[u] = "rebuilt"), i.op === "window" ? nu(o, i.floor, "locked") : o.door = "locked", i.floor || (o.key = true), r.fixed++, c += " · 已重新上锁";
    }
    e.notify(c, "build", e.p);
  }
  function mf(e, t) {
    let r = e.d;
    if (!r.sandbox || (r.thresholds || Bd(e), eS(e, t), r.thresholdTimer = (r.thresholdTimer || 0) + t, r.thresholdTimer < 1)) return;
    r.thresholdTimer -= 1;
    for (let l of e.buildings) mm(l) && u0(e, l);
    let i = e.byId.get(r.inside?.id), n = Uo(e, i);
    n && !n.collapsed && l0(e, i, n);
    let o = e.core, s = Uo(e, o);
    s && o.id !== i?.id && !s.collapsed && !_n(s) && l0(e, o, s, false);
    for (let [l, a] of Object.entries(r.thresholds)) {
      let c = e.byId.get(l);
      c && !a.collapsed && JM(e, c, a);
    }
  }
  function ja(e, t, r, i, n = "") {
    let { show: o, cmd: s, row: l, wrap: a } = i, c = t.id, u = e.d.inside?.id === c, d = Pa(e, c), f = Mi(e, c, d), y = (p) => {
      let m = ou(e, p);
      return (p === "door" || p === "window") && r.frames?.[Fa(p, d)] === "gone" && (m.label = p === "door" ? "复建门板" : "复建窗框"), s("thresholdJob:" + p + ":" + c, m.label + " · " + (Mc(p) ? "单人 " : "") + Number(m.seconds.toFixed(1)) + " 秒" + (Object.keys(m.cost).length ? " · " + Gt(m.cost) : ""), p.startsWith("pry") ? "warn" : "good", !xc(e, t, r, p, d) || !e.canCraft(m.cost) || e.d.stamina < m.energy || !!e.d.entryWork);
    }, g = n ? '<p class="warn">' + n + "</p>" : "";
    if (r.collapsed) {
      let p = r.buried || [];
      g += "<p>原有楼层已经坍塌。可到废墟现场搜救遗物，清场后未取回的东西将永久消失。</p>" + p.map((m) => l(Er(m.k), "× " + m.n)).join("") + (p.length ? a(y("salvage")) : "<p>这里已经没有遗物。</p>") + a((u ? "" : s("siteEnter:" + c, "进入废墟", "good")) + s((u ? "siteClear:" : "scrap:") + c, u ? "离场并查看拆除" : "拆除废墟", "warn") + s("close", "返回")), o("废墟", g, "原址 · " + t.x + " , " + t.y);
      return;
    }
    let M = (p) => {
      let m = p === "door" ? r.door : f, T = m === "locked";
      if (m === "broken") return y(p);
      let A = p === "door" ? T ? "解锁门" : "锁门" : T ? "开窗" : "关窗上锁";
      return s("thresholdToggle:" + p + ":" + c, A, T ? "" : "good", !u && (Ve(e.p, t) > 1.8 || !r.key && T));
    };
    if (g += l("房屋耐久", r.hp + " / " + r.max + " · " + pm(r) + "%") + (La(r) ? '<p class="warn">结构正在加速损坏。耐久归零会倒塌，请尽快维修或离开。</p>' : ""), d ? g += l(d + 1 + " 楼窗户 · " + _a[f], M("window")) + l("首层入口", "大门" + _a[r.door] + " · 窗户" + _a[r.window]) + (_n(r) ? "<p>首层已锁，街上的丧尸无法进入。</p>" : '<p class="warn">首层有缺口，丧尸可能闯入并沿楼梯上来。下到一楼才能处理入口。</p>') + "<p>" + (f === "locked" ? "本层已关窗，声音和气味不易传到街上。" : "本层的声音和气味更容易传到街上，丧尸无法直接从楼上窗户进入。") + "</p>" : g += l("大门 · " + _a[r.door], M("door")) + l("窗户 · " + _a[f], M("window")), !d && !Si(e, t) ? g += "<p>外面没有钥匙，撬开门或窗都能进去。破损处会持续引来入侵，修好才能锁上。</p>" + a(y("pryDoor") + y("pryWindow")) : d || (g += "<p>" + (_n(r) ? "门窗均已锁好，你可以自由出入。屋外丧尸无法进来。" : "门窗没有全部锁好，附近丧尸可能闯入。") + "</p>", u || (g += (Ve(e.p, t) > 1.8 ? "<p>走近房屋或进去后可操作门窗。</p>" : "") + a(s("visit:" + c, "进入房屋", "good")))), u) {
      if (!e.d.entryWork && ym(e, c)) {
        let T = ["stripDoor", "stripWindow"].filter((A) => xc(e, t, r, A, d));
        T.length && (g += a(T.map((A) => s("thresholdStrip:" + A + ":" + c, d0[A][0] + "…", "warn")).join("")));
      }
      let p = e.d.interiors?.[c]?.floors?.flatMap((T, A) => A && A !== d && T.seen ? [A + 1 + " 楼" + _a[Mi(e, c, A)]] : []);
      p?.length && (g += l("已查看的其他楼层", p.join(" · ")));
      let m = e.d.enemies.filter((T) => Ve(T, t) < 4 && T.hp > 0).length;
      g += l("屋外 4 格内", m + " 只丧尸") + l("屋内动静", r.loud ? "声圈 " + Math.round(r.loud) + " 格" : "已静默 " + Math.floor(r.quiet) + " 秒");
    }
    g += XM(e, t, r, i), xc(e, t, r, "house") && (g += a(y("house"))), g += "<p>结构降至三成会加速损坏。维修耗体力、会发出声音，完工才扣材料。静默能让屋外丧尸逐渐散去。</p>" + a((e.d.entryWork?.id === c ? s("thresholdStop:" + c, "停止工作", "warn") : "") + s("close", "返回")), o("门窗与结构", g, (u ? d + 1 + " 楼" : "房屋") + " · " + t.x + " , " + t.y);
  }
  function gm(e, t, r, i) {
    let n = e.d, o = e.byId.get(n.inside?.id);
    if (!ut(e, o)) return i.toast("这里没有需要安置的屋主"), true;
    let l = Uo(e, o), { cmd: a, show: c, row: u, wrap: d } = i;
    if (t === "rehouseStart") {
      let m = D8(e, o, l, "rehouse", r);
      return m ? i.toast(m) : (i.close(), i.begin(), i.save(0, true)), true;
    }
    let f = ou(e, "rehouse"), y = yd(e, o), g = { house: "民宅", villa: "别墅", office: "写字楼", school: "学校", fuel: "加油站", market: "超市", books: "书店", toys: "玩具店", diner: "饭店" }, M = uy(e, o), p = e.canCraft(f.cost) && n.stamina >= f.energy;
    return c("与屋主协商搬迁", u("协助打包", f.seconds + " 秒 · " + f.energy + " 体力") + u("完工交付", Gt(f.cost)) + "<p>" + (y || "屋主愿意搬到已逐层查看、没有丧尸、门窗和楼梯完好的空房。交付后，屋主自行走往新址。旧址可拆解或重新定居。") + "</p>" + (y ? "" : M.length ? (p ? "" : "<p>请备齐口粮和饮水，恢复体力再来。</p>") + d(M.map((m) => a("rehouseStart:" + m.id, "迁往" + (g[m.style] || "空房") + " · " + m.x + " , " + m.y, "good", !p)).join("")) : "<p>还没有合适的住处。先清理一栋无主房屋，再回到这里敲门。</p>") + d(a("close", "取消")), "安置屋主"), true;
  }
  function vm(e, t, r, i) {
    if (!t.startsWith("threshold")) return false;
    let n = e.d, o = r.indexOf(":"), s = t === "thresholdToggle" || t === "thresholdJob" || t === "thresholdCount" || t === "thresholdStrip", l = s ? r.slice(0, o) : "", a = s ? r.slice(o + 1) : r, c = e.byId.get(a), u = Uo(e, c);
    if (!u || !c || n.dead || n.inside && n.inside.id !== a) return i.toast("请前往房屋再查看"), true;
    if (t === "thresholdStrip" && Ps(l)) {
      let d = Pa(e, a), f = ou(e, l), { cmd: y, wrap: g, show: M, row: p } = i;
      if (!xc(e, c, u, l, d)) return ja(e, c, u, i, "无法拆解此处门窗。"), true;
      let m = yt(e, "salvage") < 1 ? "需要拆解 1 级，请先拆小件练习。" : n.stamina < f.energy ? "体力不足，请休息后再来。" : "", T = d ? "声音和气味会从缺口传到街上，丧尸无法直接从楼上进入。" : "首层会留下无法上锁的缺口，丧尸可能闯入。出口仍可通行。";
      M(f.label, '<p class="warn">' + T + "</p>" + p("单人施工", Number(f.seconds.toFixed(1)) + " 秒 · " + f.energy + " 体力") + p("原件回收", bm(c, u, l, d) ? "木材 ×1 · 仅首次" : "无额外材料") + p("复建需要", Gt(d0[l === "stripDoor" ? "door" : "window"][3])) + (m ? "<p>" + m + "</p>" : "") + g(y("thresholdJob:" + l + ":" + a, "确认拆解", "warn", !!m) + y("threshold:" + a, "保留")), d + 1 + " 楼 · 拆解施工");
    } else if (t === "thresholdJob" && Object.hasOwn(d0, l)) {
      let d = D8(e, c, u, l);
      d ? ja(e, c, u, i, d) : (i.close(), i.begin(), i.save(0, true));
    } else if (t === "thresholdToggle" && ["door", "window"].includes(l)) {
      let d = n.inside?.id === a, f = Pa(e, a), y = l === "window" ? Mi(e, a, f) : u.door;
      if (f && l === "door") return ja(e, c, u, i, "请下到一楼操作大门。"), true;
      if (u.collapsed || y === "broken" || n.ride || n.swimming || n.panic || !d && (Ve(e.p, c) > 1.8 || !u.key && y === "locked")) return ja(e, c, u, i, "靠近完好的门窗后才能操作。"), true;
      let g = y === "locked" ? "open" : "locked";
      l === "window" ? nu(u, f, g) : u.door = g, !f && (d || g === "locked") && (u.key = true), an(e, f ? e.p : c, 2, "门窗开合", 1), e.started = true, i.save(0, true), ja(e, c, u, i);
    } else t === "thresholdCount" ? (n.entryWork || (n.entryLimit = c0(e, l), i.save(0, true)), ja(e, c, u, i)) : t === "thresholdStop" ? (n.entryWork?.id === a && rc(e), i.close(), i.save(0, true)) : ja(e, c, u, i);
    return true;
  }
  function Tr(e, t, r) {
    let i = t.walk, n = i.events ??= [];
    i.last = r, !(n[0]?.text === r && e.d.time - n[0].time < 5) && (n.unshift({ time: e.d.time, day: e.day, clock: e.clock, text: r }), n.length > 12 && n.pop());
  }
  function Sc(e, t) {
    let r = e.d.inside?.id === t.home && e.d.inside.visit, i = t.indoor ??= r?.id === t.id && r.actor || { resident: t.id, x: 5, y: 6, facing: 1.1, path: [], moving: false };
    return i.floor ??= 0, i.path ??= [], i.restUntil ??= e.d.time + 4, r?.id === t.id && (r.actor = i), i;
  }
  function M1(e, t, r) {
    let i = Ec(e, t, r), n = (o) => !e.d.removed?.[o.id];
    return { ...i, id: t.id, walls: i.walls.filter(n), spots: i.props.filter(n), enemies: e.d.interiors?.[t.id]?.floors[r]?.enemies || [] };
  }
  function Im(e, t, r, i, n, o, s) {
    if (r.task !== s || !r.path.length) {
      let l = i.route(r, n, o);
      if (!l) return false;
      r.path = l, r.task = s;
    }
    return t.walk.action = s, true;
  }
  function h0(e, t, r, i, n, o = false) {
    let s = t.id === "merchant" ? t.walk.needs : e.d.needs[t.id];
    r.running = o, _t(i, r, n, o && s.stamina > 5 ? 2.3 : 1.16), r.moving && (s.stamina = Math.max(0, s.stamina - (o ? 4 : 0.4) * n));
  }
  function km(e, t, r, i, n, o, s, l) {
    let a = i.stairs.find((p) => p.id === (s ? "up" : "down")), c = r.floor + (s ? 1 : -1), u = e.byId.get(t.home);
    if (!a || c < 0 || c >= Gn(e, u)) return false;
    let d = M1(e, u, c), f = d.stairs.find((p) => p.id === (s ? "down" : "up"));
    if (!f) return false;
    let y = ki(d), g = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([p, m]) => ({ x: f.x + p, y: f.y + m })).find((p) => y.free(p.x, p.y) && !d.enemies.some((m) => m.hp > 0 && Se(p, m) < 1.5));
    return !g || !Im(e, t, r, n, a, 1, l ? "楼梯避险" : s ? "去楼上休息" : "下楼") ? false : r.path.length ? l && i.enemies.some((p) => p.hp > 0 && Se(p, r.path[0]) < 1) ? false : (h0(e, t, r, n, o, l), true) : Se(a, r) > 1.01 ? false : (Object.assign(r, g, { floor: c, path: [], moving: false, running: false, task: "", restUntil: e.d.time + 4 }), t.walk.action = l ? "隐蔽" : "在家休息", Tr(e, t, (l ? "为躲避丧尸，" : "") + "经楼梯到达 " + (c + 1) + " 楼。"), true);
  }
  function xm(e, t, r, i, n, o) {
    if ((r.running || r.task === "楼梯避险") && (r.path = [], r.running = false, r.task = ""), r.task === "屋内走动" && r.path.length) {
      h0(e, t, r, n, o), r.path.length || (r.restUntil = e.d.time + 6, t.walk.action = t.id === "merchant" ? "店内换物" : "在家休息");
      return;
    }
    if (r.restUntil > e.d.time) return;
    r.restUntil = e.d.time + 5;
    let s = i.spots.filter((l) => l.type !== "machine");
    s.length && (r.turn = ((r.turn || 0) + 1) % s.length, Im(e, t, r, n, s[r.turn], 1, "屋内走动"));
  }
  function tS(e, t, r, i, n, o, s, l) {
    for (let a of r.enemies) {
      if (t.dead || a.hp <= 0) continue;
      if (a.cd = (a.cd || 0) - o, a.wait = (a.wait || 0) - o, a.stun = (a.stun || 0) - o, a.stun > 0) {
        a.moving = false;
        continue;
      }
      if (Se(a, i) < 1.07 && ai(r, a, i)) {
        a.moving = false, s(e, t, a, l) && !t.dead && (i.shoutUntil = e.d.time + 1.5);
        continue;
      }
      let c = m0(e, r, a, 1 / 0, false);
      a.wait <= 0 && (a.wait = c ? 0.45 : 1.8, a.path = c ? n.route(a, c) || [] : []), _t(n, a, o, e.night ? 1.42 : 0.96);
    }
  }
  function rS(e, t, r, i) {
    let n = e.d, o = n.thresholds?.[t.home];
    if (n.inside?.id === t.home || !o || o.collapsed || o.door === "locked" && o.window === "locked" || i.pulse > n.time || (i.pulse = n.time + 1, !n.enemies.some((a) => a.hp > 0 && Ve(a, r) <= 1.5))) return;
    let s = Is(e, r).floors[0].enemies, l = s.length;
    l0(e, r, o, false), s.length > l && Tr(e, t, "有丧尸从门窗闯进一楼。");
  }
  function tb(e, t, r, i, n, o) {
    let s = e.d, l = e.byId.get(t.home), a = Sc(e, t);
    if (!l || a.updated === s.time) return false;
    let c = s.inside?.id === t.home;
    if (c && s.inside.floor === a.floor) return false;
    a.updated = s.time, a.moving = false, rS(e, t, l, a);
    let u = M1(e, l, a.floor), d = ki(u);
    if (u.remote = a, u.enemies.length && tS(e, t, u, a, d, r, n, o), t.dead) return false;
    let f = u.enemies.filter((g) => g.hp > 0 && Se(a, g) < 4 && ai(u, a, g));
    if (f.length) return a.running || Tr(e, t, "在 " + (a.floor + 1) + " 楼遇到丧尸，正在避险。"), !a.floor && km(e, t, a, u, d, r, true, true) || ((!(a.repath > s.time) || !a.path.length || a.task !== "避险") && (a.path = ka(d, a, f), a.repath = s.time + 0.55, a.task = "避险"), t.walk.action = "避险", h0(e, t, a, d, r, true)), false;
    a.running && (a.path = [], a.running = false, a.task = "", a.restUntil = s.time + 2);
    let y = s.society.invitation?.id === t.id || c && s.inside.visit?.waiting;
    if (a.floor) {
      if (i || y) return km(e, t, a, u, d, r, false, false), false;
    } else if (i) {
      let g = { x: 5, y: 6 };
      return Se(a, g) < 0.1 ? true : (Im(e, t, a, d, g, 0, "准备外出") && h0(e, t, a, d, r), false);
    } else if (!c && !y && t.id !== "merchant" && s.time >= a.restUntil && (e.night || t.walk.wait - s.time > 8 || a.task === "去楼上休息") && km(e, t, a, u, d, r, true, false)) return false;
    return xm(e, t, a, u, d, r), false;
  }
  var y0 = (e) => Lt[e.id] || "陆小满", H8 = (e) => e && !e.joined && !e.dead, Ac = (e, t) => t.id === "merchant" ? t.walk.needs : e.d.needs[t.id], b0 = (e) => Math.max(0, Math.min(100, e)), so = (e) => e.id === "merchant", iS = (e) => ["market", "books", "diner", "toys", "fuel"].includes(e.style), nS = (e) => ["house", "villa"].includes(e.style), Mm = (e) => e.awayRunning && !e.d.autoSurvive;
  function ut(e, t) {
    let r = e.d, i = r.society, n = typeof t == "string" ? t : t?.id;
    if (!r.cityVersion || !n || !i?.homes || Ut(e, n) || r.removed[n] || r.thresholds?.[n]?.collapsed) return;
    let o = i.persons[i.homes[n]];
    if (H8(o) && o.home === n) return o;
  }
  function wn(e, t) {
    if (!t.home) return;
    let r = e.d.society.homes;
    r?.[t.home] === t.id && delete r[t.home], delete t.home, delete t.atHome, delete t.indoor;
    let i = e.byId?.get(t.walk.oid);
    i && delete i.indoorId;
  }
  function oS(e, t, r) {
    let i = t.x, n = t.y + t.h, o = [[i + 1, n], [i, n], [i - 1, n - 1], [i + t.w, n - 1], [i + 1, t.y - 1]];
    for (let [s, l] of o) if (e.free(s, l) && e.route(r, { x: s, y: l })) return { x: s, y: l };
  }
  function W2(e, t, r) {
    let i = t.walk;
    t.atHome = true, r.indoorId = t.home, delete t.indoor, Sc(e, t), Object.assign(i, { moving: false, running: false, hiding: true, working: false, goal: null, path: [], action: so(t) ? "店内换物" : "在家休息", wait: e.d.time + 24 }), Object.assign(r, { moving: false, running: false, hiding: true, working: false }), i.last = so(t) ? "我在一楼做生意。每隔半天会有一批新货。" : "忙了一阵，回到家里歇一歇。";
  }
  function Y1(e) {
    let t = e.d, r = t.society;
    if (!t.cityVersion) return;
    let i = r.homes;
    r.homes ??= {};
    let n = e.objects.filter((c) => c.kind === "ruin" && c.id !== t.starterId && !Ut(e, c.id) && !c.collapsed && !t.thresholds?.[c.id]?.collapsed && !t.removed[c.id] && !t.gone[c.id] && !t.interiors?.[c.id] && t.inside?.id !== c.id), o = e.objects.find((c) => c.id === t.starterId), s = o ? { x: o.x + Math.min(2, o.w - 1), y: o.y + o.h } : e.p, l = new Fi(e.terrain);
    l.reset([...e.objects.filter((c) => !t.removed[c.id]), ...e.buildings]);
    let a = ["merchant", "yan", "tao", "xu"].map((c) => r.persons[c]).filter((c) => H8(c) && c.walk);
    for (let c of a) {
      let u = c.walk, d = e.objects.find((g) => g.id === u.oid);
      if (!d) continue;
      if (c.home) if (ut(e, c.home) !== c || !e.objects.some((g) => g.id === c.home && !g.collapsed)) wn(e, c);
      else {
        c.atHome && (d.indoorId = c.home, Sc(e, c));
        continue;
      }
      if (!so(c) && (i || Object.keys(r.homes).length >= 3)) continue;
      let f = n.filter((g) => !r.homes[g.id]), y = (g) => so(c) ? Ve(s, g) + (iS(g) ? 0 : 24) : Ve(d, g) + (nS(g) ? 0 : 65);
      f.sort((g, M) => y(g) - y(M));
      for (let g of f) {
        let M = oS(l, g, s);
        if (!M) continue;
        c.home = g.id, r.homes[g.id] = c.id;
        let p = Ac(e, c);
        p.stress ??= 0, !p.stress && !c.met && (p.stress = so(c) ? 9 : 24 + (g.seed + t.layoutSeed >>> 0) % 49), u.origin = M, so(c) && (r.market = M, c.nextDelivery ??= t.time + Je / 2), t.time > 0 ? (u.wait = 0, u.goal = null, u.path = [], u.headingHome = true) : (Object.assign(d, M), Object.assign(u, M), W2(e, c, d));
        break;
      }
    }
  }
  function W8(e, t) {
    if (t.hostile) return 100;
    let r = Ac(e, t).stress || 0;
    return Math.max(2, Math.min(98, Math.round(8 + 0.68 * r + 0.24 * (e.d.stress || 0) - 0.2 * t.trust + (t.rogue ? 8 : 0))));
  }
  var B8 = (e, t) => e.d.society.invitation?.actor === e.controlId && e.d.society.invitation?.id === t.id && e.d.society.invitation.until >= e.d.time, V8 = (e) => e && !e.key && e.door === "locked" && e.window === "locked";
  function $8(e, t, r) {
    let i = ut(e, t);
    if (!i) return "";
    let n = so(i) ? "门边画着换物记号 · 行商的据点" : "门内有人生活的痕迹";
    if (!i.atHome) return "<p>" + n + " · 主人外出，暂时无人应门。</p>";
    let o = i.hostile ? "屋主与你敌对。" : "屋主压抑 " + Math.floor(Ac(e, i).stress || 0) + " · 直接闯入有 " + W8(e, i) + "% 的概率发生冲突。";
    return '<div class="msg"><b>' + n + "</b><p>" + o + "</p>" + (i.hostile ? "" : r("knock:" + i.id, "敲门拜访" + (so(i) ? " · 换物" : ""), "good")) + "</div>";
  }
  function yb(e, t, r) {
    let i = e.byId.get(t.home);
    if (!i || ut(e, i) !== t || !t.atHome || t.hostile || e.d.inside || e.d.swimming || e.d.ride) return;
    let n = Ac(e, t);
    if (!so(t) && n.stress > 75 && t.trust < 50) {
      r.show("屋主拒绝开门", "<p>屋主压抑太高，请稍后再来。强行进入可能发生冲突。</p>" + r.wrap(r.cmd("close", "离开")));
      return;
    }
    let o = e.nav.route(e.p, i, 1.45);
    if (!o) {
      r.toast?.("找不到可以到达的入口");
      return;
    }
    let s = e.d.society.invitation = { id: t.id, actor: e.controlId, until: e.d.time + 60 };
    if (o.length) {
      s.destination = o.at(-1), r.goto(s.destination);
      return;
    }
    let l = e.d.thresholds?.[i.id];
    V8(l) && (l.door = "open"), r.goto(i, "enter");
  }
  function bb(e) {
    let t = e.d.society, r = t.invitation;
    if (!r) return;
    let i = t.persons[r.id], n = e.byId.get(i?.home), o = r.destination;
    if (!n || !i.atHome || i.hostile || !B8(e, i) || e.d.inside || e.d.ride || e.d.swimming || e.d.panic || Mm(e)) {
      delete t.invitation;
      return;
    }
    if (!o) {
      e.work?.id !== n.id && e.follow?.id !== n.id && delete t.invitation;
      return;
    }
    if (e.p.path?.length) {
      Se(e.p.path.at(-1), o) > 0.01 && delete t.invitation;
      return;
    }
    if (Se(e.p, o) > 0.1 || e.work || e.follow) {
      delete t.invitation;
      return;
    }
    delete r.destination;
    let s = e.d.thresholds?.[n.id];
    V8(s) && (s.door = "open"), e.interact(n, "enter");
  }
  function Nd(e, t) {
    let r = ut(e, t);
    if (!r?.atHome || Mm(e)) return;
    let i = e.d, n = Ac(e, r), o = B8(e, r) && !r.hostile;
    delete i.society.invitation;
    let s = o ? 0 : W8(e, r), l = r.hostile || !o && e.random() * 100 < s, a = o ? "屋主同意你进来。" : l ? "未经允许闯入，屋主发起反击。" : "屋主有些戒备，愿意先谈一谈。", c = Sc(e, r);
    if (i.inside.visit = { id: r.id, invited: o, chance: s, msg: a, actor: c }, r.met = true, r.watch = i.time + 4, l && (r.hostile || (r.hostile = true, To(e, r, -25)), r.trust = 0, i.stress = b0((i.stress || 0) + 12)), n.stress = b0((n.stress || 0) + (o ? -4 : l ? 14 : 6)), o) {
      let u = i.thresholds?.[t.id];
      u?.door === "open" && (u.door = "locked");
    }
    e.notify(y0(r) + " · " + a, l ? "hurt" : "story"), c.floor === i.inside.floor ? e.pending.push({ kind: "meet", id: r.walk.oid }) : (i.inside.visit.waiting = true, e.notify("屋主在 " + (c.floor + 1) + " 楼", "quiet"));
  }
  function zl(e, t) {
    let r = e.d.inside;
    return !!(r && t.atHome && ut(e, r.id) === t && (r.floor || 0) === (t.indoor?.floor || 0));
  }
  function z8(e, t, r) {
    let i = ut(e, t.id);
    return i?.atHome ? t.floor !== (i.indoor?.floor || 0) ? "<span>屋主在 " + ((i.indoor?.floor || 0) + 1) + " 楼</span>" : t.p.visit?.actor?.running ? "<span>" + y0(i) + "正在躲避丧尸</span>" : r("social:" + i.id, i.hostile ? "应对冲突" : so(i) ? "行商 · 换物" : y0(i) + " · 交谈", i.hostile ? "warn" : "good") : "";
  }
  function Po(e, t) {
    let r = ut(e, t.id);
    if (!r || !zl(e, r)) return [];
    let i = t.p.visit ??= {};
    return i.actor = Sc(e, r), [i.actor];
  }
  function ka(e, t, r) {
    let i = (u) => Math.min(...r.map((d) => Se(u, d))), n = { x: Math.round(t.x), y: Math.round(t.y) }, o = i(t), s = [{ ...n, path: [] }], l = /* @__PURE__ */ new Set([n.x + "," + n.y]), a = o, c = [];
    for (let u of s) if (!(u.path.length >= 5)) for (let [d, f] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
      let y = u.x + d, g = u.y + f, M = y + "," + g;
      if (l.has(M) || !e.free(y, g)) continue;
      l.add(M);
      let p = { x: y, y: g }, m = i(p);
      if (m < Math.min(o, 1.1)) continue;
      let T = [...u.path, p], A = m - 0.1 * T.length;
      s.push({ ...p, path: T }), A > a && (a = A, c = T);
    }
    return c;
  }
  function q8(e, t, r, i, n) {
    let o = ut(e, t.id);
    if (!o || !zl(e, o) || Mm(e)) return;
    t.p.visit?.id !== o.id && Nd(e, e.byId.get(t.id));
    let [s] = Po(e, t);
    t.p.visit?.waiting && (delete t.p.visit.waiting, e.pending.push({ kind: "meet", id: o.walk.oid })), s.updated = e.d.time, s.moving = false;
    let l = t.enemies.filter((a) => a.hp > 0 && Se(s, a) < 4 && i(t, s, a));
    if (l.length || s.running && s.path.length) {
      l.length && (!s.running || !(s.repath > e.d.time)) && (s.path = ka(r, s, l), s.repath = e.d.time + 0.55, o.walk.last = "屋里有丧尸，先躲开再说。");
      let a = Ac(e, o);
      s.running = true, _t(r, s, n, a.stamina > 5 ? 2.3 : 1.2), s.moving && (a.stamina = b0(a.stamina - 4 * n));
      return;
    }
    if (s.running && (s.running = false, s.repath = 0), !o.hostile) return xm(e, o, s, t, r, n);
    if (Se(s, t.p) <= 1.6 && i(t, s, t.p)) {
      e.d.time >= o.watch && (o.watch = e.d.time + 3.8, e.hp = Math.max(0, e.hp - 6), e.flash = 0.35, e.d.stress = b0((e.d.stress || 0) + 5), e.notify(y0(o) + "正在驱赶你 · 生命 −6，压抑 +5", "hurt"));
      return;
    }
    s.repath > e.d.time || (s.path = r.route(s, t.p, 1) || [], s.repath = e.d.time + 0.5), _t(r, s, n, 1.28);
  }
  var Oc = (e, t) => t === "bo" ? ot(t, e) : t === "merchant" ? "行商" : Lt[t] || "过路人", Da = (e) => Math.round(10 * e) / 10, Sm = /* @__PURE__ */ new WeakMap();
  function Ln(e, t) {
    return e.d.senses[t] ??= { grime: t === "bo" ? 6 : 12, quiet: 0, steps: 0 };
  }
  function bh(e) {
    if (!e.d.sandbox) return;
    e.d.senses ??= {};
    for (let r of e.people) Ln(e, r);
    let t = (e.objects || []).filter((r) => r.kind === "survivor").map((r) => [r.id, r.npc]);
    Sm.set(e, t);
    for (let [, r] of t) r && Ln(e, r);
  }
  function Z8(e, t) {
    if (t === e.controlId) return (e.load || 0) / Math.max(1, e.limit || 240);
    let r = e.d.personal?.[t];
    if (!r) return 0;
    let i = (r.kit?.ammo || 0) + dd(e, t);
    for (let [n, o] of Object.entries(r.bag || {})) i += o * Yr(n);
    for (let n of r.kit?.items || []) n.stored || (i += Yr(n.k));
    return i / 240;
  }
  function ic(e, t) {
    if (!e.d.sandbox) return t ? 5.35 : 3.12;
    let r = Z8(e, e.controlId);
    return r > 1 ? (t ? 3.2 : 2) / (1 + 0.75 * (r - 1)) : (t ? 5.8 - 2.6 * r : 3.4 - 1.4 * r) * _i(e, "move");
  }
  function g0(e, t, r) {
    if (t === e.controlId && e.d.swimming) return 5;
    let i = Math.min(2, Z8(e, t));
    return Da((r ? 7.5 : 2.4) + (r ? 4 : 2.8) * i);
  }
  function G8(e, t, r) {
    e.grime = Math.min(100, e.grime + t * r * 26 / Je);
  }
  function Hd(e, t, r) {
    let i = e.d;
    if (!i.sandbox) return;
    i.senses || bh(e);
    let n = e.people;
    for (let [o, s] of Sm.get(e) || []) if (s && !n.includes(s)) {
      let l = e.byId.get(o);
      if (!l) continue;
      let a = Ln(e, s), u = l.indoorId && i.society?.persons[s]?.indoor || i.society?.persons[s]?.walk || l;
      a.quiet = u.moving || u.working || u.shoutUntil > i.time ? 0 : a.quiet + t, Number.isFinite(l.scent) ? a.grime = Math.max(0, Math.min(100, l.scent)) : G8(a, t, u.running ? 2.6 : u.moving ? 1.4 : 0.6);
    }
    for (let o of n) {
      let s = o === e.controlId, l = Ln(e, o), a = s ? i.inside : null, c = a || e.personPos(o);
      if (!c) continue;
      let u = s ? !!r : c.evadeUntil > i.time, d = s && !!i.ride, f = c.working || s && (a?.focus || a?.decorWork || i.entryWork?.working || i.manualJob?.working || i.farmWork || e.hot > 0 || e.work), y = a?.id || "";
      if (y !== l.room || l.floor !== a?.floor) {
        let g = y && l.room !== void 0;
        l.room = y, l.floor = a?.floor, l.quiet = 0, l.steps = 0, g && (l.steps = 4.6, l.until = i.time + 0.7, l.action = "进门");
      }
      l.quiet = c.moving || f ? 0 : l.quiet + t, G8(l, t, c.moving && !d ? u ? 2.6 : 1.4 : f ? 1.6 : 1), c.moving && !d ? (l.steps = g0(e, o, u), l.until = i.time + 0.34, l.action = s && i.swimming ? "划水" : u ? "跑步" : "脚步") : a?.focus && a.progress > 0 ? (l.steps = 3.8, l.until = i.time + 0.8, l.action = "翻找") : (d || l.until <= i.time) && (l.steps = 0);
    }
  }
  function Ha(e, t, r = false, i = e.d.inside?.id === t ? e.d.inside.floor : 0) {
    let n = e.d.thresholds?.[t], o = n?.door === "locked" && n?.window === "locked";
    if (i > 0) {
      if (Mi(e, t, i) !== "locked") return r ? 0.64 : 0.88;
      if (!o) return r ? 0.23 : 0.64;
    }
    return r ? o ? 0 : 0.64 : o ? 0.54 : 0.88;
  }
  function su(e) {
    return e.grime < 2 ? 0 : Da(0.9 + e.grime * 0.082);
  }
  function Y8(e, t) {
    return t?.shoutUntil > e.d.time ? [7, "惊呼"] : t?.moving ? t.running ? [6, "逃跑"] : [2.5, "脚步"] : [1.42, "呼吸"];
  }
  function Up(e, t) {
    let r = e.d, i = t.remote ? t : t.p, n = r.senses?.[e.controlId], o = [];
    if (!n) return [];
    if (!t.remote) {
      let s = n.until > r.time && n.room === i.id && n.floor === i.floor ? n.steps : 0, l = s ? n.action : "呼吸";
      i.moving && (s = Math.max(s, g0(e, e.controlId, false))), i.focus && i.progress > 0 && (s = Math.max(s, 3.8), l = "翻找"), (i.decorWork || r.entryWork?.working || r.manualJob?.working) && (s = Math.max(s, 8), l = "室内施工");
      let a = { x: i.x, y: i.y, person: e.controlId };
      o.push({ ...a, radius: Math.max(1.42, s), type: "sound", label: Oc(e, e.controlId) + " · " + l }), su(n) > 0 && o.push({ ...a, radius: su(n), type: "scent", label: Oc(e, e.controlId) + " · 气味" });
    }
    for (let s of t.remote ? [t.remote] : Po(e, t)) {
      let l = s.resident, a = { x: s.x, y: s.y, person: l }, [c, u] = Y8(e, s), d = su(Ln(e, l));
      o.push({ ...a, radius: c, type: "sound", label: Oc(e, l) + " · " + u }), d > 0 && o.push({ ...a, radius: d, type: "scent", label: Oc(e, l) + " · 气味" });
    }
    for (let s of r.noises || []) s.local && s.inside === i.id && s.local.floor === i.floor && s.until > r.time && o.push({ ...s.local, type: "sound", label: s.label });
    for (let s of t.spots || []) s.furniture && (s.type === "fridge" || s.type === "tv" && s.on) && o.push({ x: s.x, y: s.y, radius: s.type === "fridge" ? 5 : 7, type: "sound", furniture: true, label: s.name || "家电" });
    return o;
  }
  function sS(e, t, r) {
    let i = r.x - t.x, n = r.y - t.y;
    for (let o of e.walls || []) {
      let s = 0, l = 1, a = o.x - t.x, c = o.y - t.y;
      if (i) s = Math.max(s, (a - (i > 0 ? 0.5 : -0.5)) / i), l = Math.min(l, (a + (i > 0 ? 0.5 : -0.5)) / i);
      else if (Math.abs(a) > 0.5) continue;
      if (!(s > l)) {
        if (n) s = Math.max(s, (c - (n > 0 ? 0.5 : -0.5)) / n), l = Math.min(l, (c + (n > 0 ? 0.5 : -0.5)) / n);
        else if (Math.abs(c) > 0.5) continue;
        if (s <= l) return true;
      }
    }
    return false;
  }
  function Zp(e, t, r) {
    let i = t.x - r.x, n = t.y - r.y, o = i * i + n * n;
    if (o > r.radius * r.radius) return -1;
    let s = sS(e, t, r);
    return s && r.type === "scent" ? -1 : r.radius - Math.sqrt(o) - (s ? 3 : 0);
  }
  function m0(e, t, r, i, n) {
    let o = e.d, s = t.p;
    if (!o.cityVersion || !o.senses?.[e.controlId]) return s;
    let l, a = 0, c = 0;
    for (let u of Up(e, t)) {
      let d = u.person === e.controlId ? !n && u.type === "scent" ? -1 : u.radius - i - (n ? 0 : 3) : Zp(t, r, u);
      d >= 0 && (c += d), d >= a && (a = d, l = u);
    }
    if (l) {
      let u = l;
      if (l.furniture) {
        let d = t.bounds, f = [];
        for (let [y, g] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
          let M = l.x + y, p = l.y + g;
          M < d.x || p < d.y || M >= d.x + d.w || p >= d.y + d.h || [t.walls, t.spots, t.stairs].some((m) => m?.some((T) => T.x === M && T.y === p)) || f.push({ x: M, y: p, r: Math.hypot(r.x - M, r.y - p) });
        }
        u = f.sort((y, g) => y.r - g.r)[0] || l;
      }
      r.trail = { x: u.x, y: u.y, person: l.person, until: o.time + Math.min(8, 2.6 + (l.radius + 0.25 * (c - a)) * 0.36) };
    } else r.trail && (o.time >= r.trail.until || Math.hypot(r.x - r.trail.x, r.y - r.trail.y) < 0.7) && (delete r.trail, r.path = [], r.wait = 0.65);
    return r.trail;
  }
  function K8(e, t) {
    let r = e.d;
    if (!r.sandbox || !r.senses) return;
    let i = e.people;
    function n(o, s, l = false) {
      let a = o === e.controlId;
      if (!s || a && r.ride) return;
      let c = Ln(e, o), u = (a ? r.inside?.id : l && s.indoorId) || null;
      if (l && u && ut(e, u)?.id !== o) return;
      let d = u ? Ft(e.byId.get(u) || s) : { x: s.x, y: s.y }, f = (g, M, p) => {
        let m = l && !!e.visited && !e.visited.has(Ye(d.x, d.y));
        g > 0.3 && t.push({ ...d, person: o, inside: u, unseen: m, radius: Da(g), type: p, label: Oc(e, o) + " · " + M });
      };
      if (l && u) {
        let g = r.society?.persons[o]?.indoor, [M, p] = Y8(e, g);
        g && (g.moving || g.shoutUntil > r.time) && f(M * Ha(e, u, false, g.floor), p, "sound");
      } else l && r.society?.persons[o]?.walk?.shoutUntil > r.time ? f(7, "惊呼", "sound") : l && !s.hiding && (s.moving || s.working || s.running) ? f(s.running ? 8 : s.working ? 5 : 2.5, s.running ? "跑步" : s.working ? "劳作" : "脚步", "sound") : !l && c.steps && c.until > r.time && f(c.steps * (u ? Ha(e, u) : 1), c.action, "sound");
      let y = su(l && Number.isFinite(s.scent) ? { grime: s.scent } : c);
      u && (y *= Ha(e, u, true, l ? r.society?.persons[o]?.indoor?.floor : r.inside?.floor) * Math.max(0.42, 1 - c.quiet * 0.04)), l && !u && s.hiding ? y *= 0.12 : l && s.moving === void 0 && !Number.isFinite(s.scent) && (y = Math.min(y, 2.2)), f(y, "气味", "scent");
    }
    for (let o of i) n(o, e.personPos(o));
    for (let [o, s] of Sm.get(e) || []) s && !i.includes(s) && n(s, e.byId.get(o), true);
  }
  function U8(e) {
    let t = e.d;
    return t.ride || t.swimming || t.dead || t.panic || e.danger ? "请先远离危险，回到安全处" : !t.inside && !e.buildings.some((r) => r.kind === "water" && r.hp > 0 && Ve(e.p, r) < 1.8) ? "请进屋，或走到集水站旁" : e.work || t.entryWork || t.inside?.decorWork || t.manualJob || t.farmWork || t.lesson?.id === e.controlId || e.p.working ? "请先完成正在做的事" : e.availableOf("water") < 1 ? "需要 1 份饮水" : Ln(e, e.controlId).grime < 2 ? "已经很干净了" : "";
  }
  function J8(e, t) {
    if (!e.d.sandbox || !e.d.senses) return "";
    let r = Math.floor(Ln(e, e.controlId).grime);
    return t("scent", "气味 " + r, r >= 60 ? "warn" : "");
  }
  function Q8(e, t, r, i) {
    let n = e.d;
    if (!n.sandbox || !n.senses) return false;
    let { cmd: o, show: s, wrap: l, row: a } = i;
    if (t === "scent") {
      let c = Ln(e, e.controlId), u = U8(e), d = n.inside ? Ha(e, n.inside.id) : 1, f = e.people.map((M) => {
        let p = Ln(e, M);
        return a(Oc(e, M) + (M === e.controlId ? " · 当前" : ""), Math.floor(p.grime) + "%　气味 " + su(p) + " 格");
      }).join(""), y = e.load > e.limit || n.stamina < 3, g = (n.hunger < 8 ? 0.8 : 1) * (y ? 0.6 : 1);
      return s("气味与脚步", f + a("步行 / 奔跑速度", Da(ic(e, false) * g) + " / " + (y ? "不能奔跑" : Da(ic(e, true) * g) + " 格每秒")) + a("脚步 / 跑步声", Da(g0(e, e.controlId, false) * d) + " / " + Da(g0(e, e.controlId, true) * d) + " 格") + (n.inside ? a("室内静止", Math.floor(c.quiet) + " 秒") : "") + "<p>气味随时间和活动增加。负重越多，脚步越响，速度越慢。关好门窗能隔绝气味、减弱噪音。按 N 打开热图，颜色越红越容易引来丧尸。</p><p>到安全的室内或集水站旁洗澡，消耗 1 饮水。" + (u ? "当前无法洗澡，" + u + "。" : "") + "</p>" + l(o("wash", "洗澡 · 1 饮水", "good", !!u) + o("soundMap", "声音与气味") + o("close", "返回")), "生存　/　隐蔽"), true;
    }
    if (t === "wash") {
      let c = U8(e);
      if (c || !e.take("water")) return i.toast(c || "缺少饮水"), true;
      let u = Ln(e, e.controlId);
      return Object.assign(u, { grime: 0, steps: 4, until: n.time + 1.8, action: "洗澡", quiet: 0 }), e.started = true, i.close(), i.begin(), i.save(0, true), e.notify("已洗去气味 · 饮水 −1", "gain", e.p), true;
    }
    return false;
  }
  var X8 = { id: "door", name: "离开", x: 5, y: 7 }, e9 = [[1, 1], [4, 1], [8, 2], [1, 5], [8, 6]], i9 = { shelter: [["locker", "值班柜"], ["bench", "木作台"], ["shelf", "储物架"], ["med", "急救箱"], ["bag", "巡护背包"]], kitchen: [["fridge", "冷藏柜"], ["shelf", "调料架"], ["bench", "备餐台"], ["bag", "保温袋"]], farm: [["chest", "种子箱"], ["bench", "育苗台"], ["shelf", "农具架"]], pen: [["chest", "饲料箱"], ["shelf", "牧具架"]], water: [["shelf", "水样架"], ["desk", "值班桌"], ["chest", "滤材箱"]], solar: [["bench", "检测台"], ["locker", "更衣柜"], ["chest", "耗材箱"]], cell: [["locker", "储存柜"], ["bench", "检修台"], ["bag", "工具袋"]], wall: [["chest", "料箱"], ["bench", "工台"], ["bag", "帆布袋"]], lamp: [["locker", "灯罩柜"], ["bench", "调光台"], ["bag", "配件袋"]], workshop: [["shelf", "备件架"], ["bench", "维修台"], ["locker", "工作柜"], ["chest", "回收箱"]], store: [["chest", "木箱"], ["desk", "收货台"], ["shelf", "物资架"], ["bag", "行李袋"], ["locker", "储物柜"]], clinic: [["med", "药箱"], ["desk", "登记台"], ["fridge", "冷藏柜"], ["shelf", "护理架"]], watch: [["locker", "值班柜"], ["desk", "观察台"], ["bag", "巡查包"]], radio: [["chest", "设备箱"], ["desk", "播音台"], ["shelf", "资料架"]], ruin: [["locker", "衣橱"], ["desk", "旧书桌"], ["shelf", "杂物架"], ["bag", "行李包"]], hospital: [["med", "药品柜"], ["desk", "护士台"], ["fridge", "冷藏柜"], ["med", "急救箱"], ["bag", "随身包"]], factory: [["chest", "废料箱"], ["bench", "装配台"], ["shelf", "零件架"], ["locker", "工衣柜"], ["bag", "工具包"]], tower: [["locker", "值班柜"], ["desk", "记录台"], ["shelf", "设备架"], ["chest", "防潮箱"]], cargo: [["chest", "封装箱"], ["shelf", "货架"], ["bag", "旅行包"]], container: [["chest", "余料箱"], ["shelf", "加固件货架"], ["bag", "搬运工具包"]], crane: [["locker", "检修柜"], ["desk", "吊装控制台"], ["chest", "备件箱"], ["bag", "司机背包"]], car: [["locker", "杂物箱"], ["med", "急救包"], ["bag", "后座背包"]], boat: [["locker", "船员柜"], ["desk", "海图桌"], ["chest", "行李箱"], ["med", "急救柜"], ["bag", "应急背包"]] };
  function ar(e) {
    return !!e && !e.plan && !e.collapsed && (Object.hasOwn(i9, e.kind) || Object.hasOwn(Ge, e.kind));
  }
  var v0 = { wall: "路障检修区", solar: "光伏板检修区", lamp: "引航灯检修区", cell: "电池检修区" }, aS = { house: "民宅", villa: "独栋别墅", office: "写字楼", school: "学校", pen: "畜栏 · 饲料棚", farm: "菜圃 · 育苗棚", ...v0, ...gn }, Am = (e) => e.name || aS[na(e)] || Ge[e.kind]?.[0] || Sr[e.kind]?.[0] || "室内", lS = (e, t, r = 0) => "room_" + e.id.replaceAll(":", "-") + (r ? "_f" + r : "") + "_" + t, Om = (e, t) => e.d.sandbox ? Ut(e, t.id) : t.kind === "shelter", t9 = /* @__PURE__ */ new WeakMap(), cS = { house: [["nightstand", "床头柜", "卧室", "water"], ["rack", "杂志架", "客厅", "book"]], villa: [["record", "唱片柜", "客厅", "parts"], ["nightstand", "橡木床头柜", "卧室", "water"]], office: [["copier", "复印机底柜", "办公室", "parts"], ["rack", "文件报架", "档案室", "book"]], school: [["rack", "绘本架", "图书室", "book"], ["cart", "美术推车", "教室", "toy"]], hospital: [["cart", "护理推车", "护士站", "meds"], ["nightstand", "病床边柜", "病房", "water"]], tower: [["record", "录音设备柜", "信号室", "parts"], ["rack", "维护日志架", "值班室", "book"]], factory: [["cart", "工具推车", "车间", "parts"], ["rack", "工艺图纸架", "库房", "book"]], books: [["rack", "期刊展架", "书架区", "book"], ["cart", "还书车", "阅览室", "book"]], toys: [["cart", "积木推车", "体验区", "toy"], ["rack", "拼图展架", "展厅", "toy"]], diner: [["cart", "送餐推车", "餐厅", "food"], ["rack", "菜单架", "餐厅", "book"]], market: [["cart", "理货推车", "仓库", "food"], ["rack", "促销展架", "卖场", "water"]], fuel: [["cart", "油料推车", "维修间", "petrol"], ["rack", "公路地图架", "便利店", "book"]] };
  function dS(e, t, r) {
    let i = cS[na(t)];
    if (!i || t.id.startsWith("built:")) return [];
    let n = ia(Li(e, t, "fittings" + r)), o = n(2);
    return (n(3) === 0 ? [i[o], i[1 - o]] : [i[o]]).map(([l, a, c, u]) => [l, a, c, t.id !== e.d.starterId && n(3) === 0 ? u : null]);
  }
  function uS(e, t, r) {
    let l = [[3, 4], [7, 4], [3, 6], [7, 6], [5, 4]], a = Li(e, t, "service") % l.length, c = r.map(([u, d], f) => {
      let [y, g] = l[(f + a) % l.length];
      return { x: y, y: g, type: u, name: d, index: f };
    });
    return { style: t.kind, service: true, floor: 0, floors: 1, bounds: { x: 3, y: 4, w: 5, h: 4 }, walls: [], stairs: [], zones: [], gaps: [], props: c };
  }
  function Ec(e, t, r) {
    let i = t9.get(e.d);
    i || t9.set(e.d, i = /* @__PURE__ */ new Map());
    let n = [t.id, na(t), e.d.layoutSeed, !!e.d.sandbox, e.d.starterId, r].join("|");
    if (!i.has(n)) {
      let o = i9[t.kind] || [["chest", "工具箱"], ["shelf", "备品架"]], s = e.d.interiors?.[t.id], l = Object.hasOwn(v0, t.kind) && (!s || s.service), a = e.d.sandbox && (!s || s.fittings) ? dS(e, t, r) : [], c = l ? uS(e, t, o) : e.d.sandbox ? E4(e, t, r, o, a) : { style: t.kind, floor: 0, floors: 1, bounds: { x: 0, y: 0, w: 10, h: 8 }, walls: [], stairs: [], zones: [], gaps: [], props: o.map(([u, d], f) => ({ type: u, name: d, index: f, x: e9[f][0], y: e9[f][1] })) };
      for (let u of c.props) u.id = lS(t, u.index, r), u.roomId = t.id;
      for (let u of c.walls) Object.assign(u, { id: "divider_" + t.id + "_" + r + "_" + u.x + "_" + u.y, type: "partition", name: "室内隔墙", roomId: t.id });
      e.d.sandbox && (c.trims = jy(t.id, c)), i.set(n, c);
    }
    return ay(e, t.id, i.get(n));
  }
  function fS(e, t, r) {
    let i = t.kind;
    if (t.id.startsWith("built:")) {
      let l = Object.entries(Ge[i][3]).find(([, a]) => a >= 2)?.[0];
      return l ? [[l]] : [];
    }
    if (i === "shelter") return [["gun", ["ammo", 8]], ["staff"], ["boots", "shirt"], ["meds"], ["club", "shield", "jacket"]];
    if (i === "kitchen") return [["grain"], ["food"], ["dagger"], ["water"]];
    if (i === "water") return [["water"], [], ["pipe"]];
    if (i === "solar") return [["parts"], ["coat"], []];
    if (i === "cell") return [[], ["parts"], [["ammo", 4]]];
    if (i === "farm") return [["grain"], ["fiber"], []];
    if (i === "pen") return [["grain"], ["fiber"]];
    if (i === "lamp") return [[], [], ["water"]];
    if (i === "wall") return [[], [], ["wood"]];
    if (i === "container") return [["parts"], ["stone"], ["water"]];
    if (i === "crane") return [["parts"], ["water"], ["wood"], ["boots"]];
    let n = e.d.sandbox ? Li(e, t, "supplies" + r) : t.seed >>> 0, o = (...l) => l[(n = Math.imul(n, 1664525) + 1013904223 >>> 0) % l.length], s = ["ammo", o(4, 6, 8, 10, 12)];
    if (e.d.sandbox) {
      let l = R4(t, o);
      if (l) return l;
      if (t.id === e.d.starterId) return [["club", "jacket"], [["wood", 3], "parts"], ["water"], ["meds"], ["shirt"], [["food", 2], "grain"], [o("boots", "shield", "fiber")]];
      let a = o("boots", "coat", "shirt", "jacket"), c = o("shield", "club", "dagger", "staff", "gun");
      switch (na(t)) {
        case "school":
          return [["water"], [o("parts", "wood")], ["fiber"], [o("food", "water")], ["club"], [a], ["meds"]];
        case "office":
          return [[a], ["parts"], ["water"], [c], [o("food", "parts")], [o("chip", "parts", "parts")], [o(s, "fiber")]];
        case "hospital":
          return [[["meds", 2]], ["water"], ["food"], ["meds"], [a], ["fiber"], [o("water", "fiber")]];
        case "factory":
          return [["stone"], ["pipe"], [["parts", 2]], [a], [s], [o("parts", "chip")]];
        case "house":
        case "villa":
          return [[a], [o("parts", "water", s)], ["wood"], [c], ["fiber"], [o("food", "water", "grain")], [o("meds", "parts", "fiber")]];
      }
    }
    switch (i) {
      case "hospital":
        return [[["meds", 2]], ["water"], ["food"], ["meds"], [o("boots", "shirt", "coat")]];
      case "factory":
        return [["stone"], ["pipe"], [["parts", 2]], [o("jacket", "boots", "shield")], [s]];
      case "tower":
        return [[o("gun", "staff")], ["food"], ["parts"], [s, "water"]];
      case "boat":
        return [["coat"], ["parts"], [s], ["meds"], ["water", "food"]];
      case "cargo":
        return [[o("pipe", "staff", "shield")], ["parts"], [o("coat", "jacket", "boots"), s]];
      case "car":
        return [[o("dagger", "club", "pipe", "parts")], [o("meds", "water")], [o("shirt", "food", s)]];
      case "ruin":
        return [[o("shirt", "jacket", "coat", "boots")], [o("parts", "water", s)], [o("food", "wood", "fiber")], [o("shield", "club", "dagger", "staff", "gun")]];
      default:
        return [];
    }
  }
  function w0(e, t, r) {
    let i = e.d.containers ??= {}, n = fS(e, t, r);
    for (let { id: o, name: s, index: l, supply: a } of Ec(e, t, r).props) e.d.removed?.[o] || (i[o] ??= { name: s, roomId: t.id, floor: r, items: (a ? [a] : n[l] || []).map((c) => {
      let [u, d] = Array.isArray(c) ? c : [c, 1];
      return { k: u, n: d };
    }) }, i[o].roomId = t.id, i[o].floor = r);
  }
  function Wo(e, t, r, i = false) {
    let n = e.byId.get(t);
    if (!ar(n) || !Number.isInteger(r) || r < 0 || r >= Gn(e, n)) return null;
    let o = Is(e, n), s = o.floors[r];
    return s ? (i && w0(e, n, r), { state: s, record: o, plan: Ec(e, n, r) }) : null;
  }
  function n9(e, t, r, i) {
    if (!e.d.sandbox || Om(e, t) || ut(e, t) || Object.hasOwn(v0, t.kind) || t.id === e.d.starterId && !i) return [];
    let n = Ec(e, t, r), o = ia(Li(e, t, "occupants" + r + "_" + i)), { x: s, y: l, w: a, h: c } = n.bounds, u = a <= 4, d = u ? 25 : { house: 41, villa: 59, factory: 70, office: 62, hospital: 74, school: 63 }[n.style] || 42;
    if (o(100) >= d) return [];
    let f = 1 + o(u ? 1 : d > 66 ? 3 : 2), y = [];
    for (let M = s; M < s + a; M++) for (let p = l; p < l + c; p++) {
      let m = { x: M, y: p };
      Se({ x: 5, y: 6 }, m) < 3 || [...n.walls, ...n.props, ...n.stairs, ...n.hatches || []].some((T) => T.x === M && T.y === p) || y.push(m);
    }
    let g = [];
    for (; g.length < f && y.length; ) {
      let M = y.splice(o(y.length), 1)[0], p = 10 + o(5);
      g.push({ ...M, seed: o(1e5), hp: p, maxHp: p, cd: 1.25, stun: 0, wait: 0.25 + o(7) / 10, path: [], facing: 0.8, moving: false });
    }
    return g;
  }
  function Is(e, t) {
    let r = e.d.interiors ??= {};
    return r[t.id] ??= { fittings: 1, ...Object.hasOwn(v0, t.kind) ? { service: true } : {}, floors: Array.from({ length: Gn(e, t) }, (i, n) => ({ seen: false, enemies: n9(e, t, n, 0) })), cycle: 0 };
  }
  function pS(e, t) {
    let r = Is(e, t);
    for (let i of r.floors) i.enemies = i.enemies.filter((n) => n.hp > 0);
    if (e.d.sandbox && !e.linkWorld?.occupied(t.id) && !Om(e, t) && !ut(e, t) && !P8(e, t) && Number.isFinite(r.left) && e.d.time - r.left >= Je) {
      r.cycle++;
      for (let [i, n] of r.floors.entries()) n.enemies.some((o) => o.hp > 0) || (n.enemies = n9(e, t, i, r.cycle), n.enemies.length && (n.seen = false));
    }
    delete r.left, r.floors[0].seen = true, w0(e, t, 0);
  }
  function ps(e, t = e.byId.get(e.d.inside?.id)) {
    if (!ar(t)) return { floors: 0, unseen: 0, remaining: 0 };
    let r = e.d.interiors?.[t.id]?.floors, i = Gn(e, t), n = r ? r.filter((s) => !s.seen).length : i, o = r ? r.reduce((s, l) => s + l.enemies.filter((a) => a.hp > 0).length, 0) : 0;
    return { floors: i, unseen: n, remaining: o };
  }
  function Xe(e) {
    let t = e.d.inside;
    if (!t) return null;
    let r = e.byId.get(t.id);
    if (t.worksite) return m6(e, r, t);
    if (!ar(r)) return null;
    let i = Is(e, r);
    t.floor ??= 0, i.floors[t.floor] || (t.floor = 0);
    let n = i.floors[t.floor];
    n.seen || (n.seen = true, w0(e, r, t.floor));
    let o = Ec(e, r, t.floor), s = hS(e, o), l = o.props.filter((c) => !e.d.removed?.[c.id]).map((c) => ({ ...c, empty: !e.d.containers?.[c.id]?.items.length }));
    (Om(e, r) || e.linkWorld?.peerHomes?.has(r.id)) && l.push(...S8(e));
    let a = t.floor ? { ...X8, name: "下楼" } : X8;
    return { ...o, ..._y(e, o), walls: s, kind: r.kind, id: r.id, name: Am(r), p: t, spots: l, door: a, focus: t.focus, progress: t.progress, enemies: n.enemies };
  }
  var r9 = /* @__PURE__ */ new WeakMap();
  function hS(e, t) {
    let r = r9.get(t);
    if (r && r.rev === e.d.razed) return r.walls;
    let i = t.walls.filter((n) => !e.d.removed?.[n.id]);
    return r9.set(t, { rev: e.d.razed, walls: i }), i;
  }
  function Ro(e, t) {
    let r = Xe(e);
    return r && (r.spots.find((i) => i.id === t && !i.furniture) || r.walls.find((i) => i.id === t) || r.trims?.find((i) => i.id === t) || r.stairs.find((i) => i.changeId === t || i.id === t) || r.hatches?.find((i) => i.id === t));
  }
  function hs(e, t) {
    return Xe(e)?.spots.some((i) => !i.furniture && i.id === t) ? e.d.containers[t] : null;
  }
  function mh(e, t) {
    if (e.d.inside || e.d.dead || !ar(t) || !ar(e.byId.get(t.id)) || e.d.sandbox && !Si(e, t)) return false;
    e.cancelMotion(), e.started = true, pS(e, t), e.d.inside = { id: t.id, floor: 0, x: 5, y: 6, facing: -1.6, moving: false, path: [], focus: "", progress: 0, outside: { x: e.p.x, y: e.p.y } };
    let r = ut(e, t), i = Hi(e, t.id), n = i ? " · " + El(i, e) + (Jt(e, t.id) ? "，私人物品受保护" : "，欢迎回家") : r ? (r.atHome ? " · 屋主在家" : " · 屋主外出") + "，不能占用或拆除" : " · 点击容器搜寻物资";
    return e.notify("进入" + Am(t) + n, "story"), Nd(e, t), true;
  }
  function gr(e) {
    let t = e.d.inside;
    if (!t) return false;
    let r = t.outside || e.p;
    if (e.d.interiors?.[t.id] && (e.d.interiors[t.id].left = e.d.time), e.cancelMotion(), e.d.inside = null, e.p.swing = 0, e.refresh(), e.nav.free(r.x, r.y)) e.p.x = r.x, e.p.y = r.y;
    else {
      let i = null;
      for (let n = Math.round(r.x) - 5; n <= Math.round(r.x) + 5; n++) for (let o = Math.round(r.y) - 5; o <= Math.round(r.y) + 5; o++) e.nav.free(n, o) && (!i || Se(r, { x: n, y: o }) < Se(r, i)) && (i = { x: n, y: o });
      Object.assign(e.p, i || e.safeHome());
    }
    if (t.worksite === "foundation") {
      let i = e.d.drops?.filter((n) => n.room === t.id) || [];
      for (let n of i) Object.assign(n, { room: "", floor: 0, x: e.p.x, y: e.p.y });
      i.length && e.notify("临时工地内的掉落物已移至出入口，保留原到期时间", "quiet");
    }
    return e.location(), e.reveal(), e.notify("离开" + (e.byId.has(t.id) ? Am(e.byId.get(t.id)) : "室内"), "story"), true;
  }
  function Ot(e) {
    let t = e.d.inside;
    t && (t.path = [], t.focus = "", t.progress = 0, t.moving = false, delete t.placing, delete t.decorWork, delete t.cutTarget, delete t.rest);
  }
  var Tc = /* @__PURE__ */ new Map();
  function ki(e) {
    let { x: t, y: r, w: i, h: n } = e.bounds, o = [...e.walls, ...e.stairs, ...e.spots, ...e.hatches || [], ...e.markers || []], s = [t, r, i, n, ...o.map((l) => l.y * 10 + l.x)].join(",");
    if (!Tc.has(s)) {
      let l = Array(9216).fill("sea");
      for (let c = t; c < t + i; c++) for (let u = r; u < r + n; u++) l[Ye(c, u)] = "concrete";
      let a = new Fi(l);
      a.reset(o), Tc.size >= 8 && Tc.delete(Tc.keys().next().value), Tc.set(s, a);
    }
    return Tc.get(s);
  }
  function hm(e) {
    let t = Xe(e);
    return t ? ki(t) : null;
  }
  function ai(e, t, r) {
    if (!e.walls.length) return true;
    let i = r.x - t.x, n = r.y - t.y;
    return !e.walls.some((o) => {
      let s = 0, l = 1;
      for (let [a, c, u] of [[t.x, i, o.x], [t.y, n, o.y]]) {
        if (!c) {
          if (Math.abs(a - u) > 0.5) return false;
          continue;
        }
        let d = (u - 0.5 - a) / c, f = (u + 0.5 - a) / c;
        if (s = Math.max(s, Math.min(d, f)), l = Math.min(l, Math.max(d, f)), s > l) return false;
      }
      return true;
    });
  }
  function ls(e, t, r) {
    let i = Xe(e);
    return !!i && ai(i, t, r);
  }
  function Tm(e) {
    let t = Xe(e);
    if (!t) return null;
    let { p: r, spots: i, stairs: n, door: o } = t;
    return Se(r, o) < 0.65 ? o : [...i, ...n].filter((l) => !e.d.sandbox && r.x === 5 && r.y === 6 && !l.empty || Se(r, l) <= 3.25).sort((l, a) => e.d.sandbox ? Se(l, r) - Se(a, r) : Number(l.empty) - Number(a.empty) || Se(l, r) - Se(a, r))[0] || (Se(r, o) <= 1.6 ? o : null);
  }
  function Ht(e, { x: t, y: r, spot: i, cut: n = false }, o = false) {
    let s = Xe(e);
    if (!s) return false;
    let { p: l, spots: a, stairs: c, door: u, bounds: d } = s, f = [...a, ...c, ...s.hatches || [], ...s.markers || [], u];
    n && i && f.push(...s.walls, ...s.trims || []);
    let y = f.find((m) => i ? m.id === i : m.x === t && m.y === r);
    if (n && (!y || y === u || y.direction === "down" || s.markers?.includes(y))) return false;
    if (n && (ut(e, s.id) || Jt(e, s.id))) return e.notify("这里有人居住，不能拆除", "quiet"), true;
    if (!y && (i || !Number.isInteger(t) || !Number.isInteger(r) || t < d.x || r < d.y || t >= d.x + d.w || r >= d.y + d.h)) return false;
    let g = ki(s), M = g.route(l, y || { x: t, y: r }, o || y && y !== u ? 1 : 0);
    if (!M) return false;
    Ot(e), e.started = true;
    let p = { x: Math.round(l.x), y: Math.round(l.y) };
    return Se(l, p) > 0.01 && Se(p, M[0] || l) > 0.01 && M.unshift(p), l.path = M, l.focus = y?.id || "", n && y && !y.furniture && (l.cutTarget = y.id), true;
  }
  function o9(e) {
    let t = Tm(e);
    return t ? e.d.inside.focus === t.id ? true : Ht(e, { spot: t.id }) : (e.notify("靠近容器，或直接点击它进行搜寻", "quiet"), false);
  }
  function Em(e, t) {
    let r = e.d.inside, i = e.byId.get(r.id), n = r.floor + t;
    if (Ot(e), n < 0 || n >= Gn(e, i)) return;
    if (e.d.removed?.[md(i.id, Math.min(r.floor, n))]) {
      t < 0 ? gr(e) : e.notify("楼梯已拆除，请先复建", "quiet");
      return;
    }
    r.floor = n, r.swing = 0, w0(e, i, n), Is(e, i).floors[n].seen = true;
    let o = Xe(e), s = ki(o), l = o.stairs.find((a) => a.id === (t > 0 ? "down" : "up"));
    if (l) {
      let a = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([d, f]) => ({ x: l.x + d, y: l.y + f })).filter((d) => s.free(d.x, d.y)), c = (d) => Math.min(20, ...o.enemies.map((f) => Se(d, f))), u = a.sort((d, f) => c(f) - c(d))[0];
      u && Object.assign(r, u);
    }
    r.facing = 1.4;
    for (let a of o.enemies) a.cd = Math.max(0.7, a.cd);
    e.notify(o.name + " · " + (n + 1) + " 楼" + (o.enemies.some((a) => a.hp > 0) ? " · 发现丧尸" : ""), "story");
  }
  function mS(e, t, r, i) {
    let { p: n, enemies: o } = t, [s] = Po(e, t), l = s && ut(e, t.id);
    for (let a = o.length - 1; a >= 0; a--) {
      let c = o[a];
      if (c.hp <= 0) {
        o.splice(a, 1);
        continue;
      }
      if (c.cd -= i, c.wait -= i, c.stun -= i, c.stun > 0) {
        c.moving = false;
        continue;
      }
      let u = Se(c, n), d = ai(t, c, n);
      if (l && !l.dead && Se(c, s) < Math.min(1.07, d ? u : 1 / 0) && ai(t, c, s)) {
        c.moving = false, Wl(e, l, c, sn) && !l.dead && (s.shoutUntil = e.d.time + 1.5, e.notify((l.id === "merchant" ? "行商" : "屋主") + "遭袭受伤", "hurt"));
        continue;
      }
      if (u < 1.07 && d) {
        if (c.moving = false, c.cd <= 0) {
          e.d.sandbox ? wa(e, e.controlId) : e.d.infect = Math.min(100, e.d.infect + 3);
          let y = k0(e);
          c.cd = e.night ? 1.45 : 1.85, e.hp -= y, e.flash = 0.4, e.notify("室内遭袭 · 生命 −" + y.toFixed(1), "quiet");
        }
        continue;
      }
      let f = m0(e, t, c, u, d);
      if (c.wait <= 0 || f && !c.path.length) {
        c.wait = f ? 0.47 : 1.5 + e.random() * 2.5;
        let y = f || { x: Math.round(c.x + e.random() * 5 - 2.5), y: Math.round(c.y + e.random() * 5 - 2.5) };
        c.path = r.free(y.x, y.y) ? r.route(c, y) || [] : [];
        let g = { x: Math.round(c.x), y: Math.round(c.y) };
        Se(c, g) > 0.05 && (!c.path.length || !r.free(c.x, c.path[0].y) || !r.free(c.path[0].x, c.y)) && c.path.unshift(g);
      }
      _t(r, c, i, e.night ? 1.42 : 0.96);
    }
  }
  function Qb(e, t, r = {}, i = 3.12) {
    let n = Xe(e);
    if (!n) {
      e.d.inside && gr(e);
      return;
    }
    let { p: o, spots: s, stairs: l, door: a } = n, c = ki(n);
    q8(e, n, c, ai, t), n.enemies.length && mS(e, n, c, t);
    let { x: u = 0, y: d = 0 } = r;
    if (u || d) {
      Ot(e);
      let p = u + 2 * d, m = 2 * d - u, T = Math.hypot(p, m);
      Eo(c, o, p / T * i * t, m / T * i * t), o.x = Math.max(n.bounds.x, Math.min(n.bounds.x + n.bounds.w - 1, o.x)), o.y = Math.max(n.bounds.y, Math.min(n.bounds.y + n.bounds.h - 1, o.y)), Se(o, a) < 0.5 && (o.floor ? Em(e, -1) : gr(e));
      return;
    }
    if (o.path.length) {
      _t(c, o, t, i);
      return;
    }
    if (o.moving = false, e.d.panic > 0) {
      Ot(e);
      return;
    }
    if (o.decorWork) {
      O8(e, n, t);
      return;
    }
    if (!o.focus) return;
    if (o.focus === "door") {
      o.floor ? Em(e, -1) : gr(e);
      return;
    }
    let f = o.cutTarget === o.focus, y = [...s, ...l, ...n.hatches || [], ...n.markers || [], ...f ? n.walls : [], ...f ? n.trims || [] : []].find((p) => p.id === o.focus);
    if (!y || Se(o, y) > 1.1) {
      Ot(e);
      return;
    }
    if (n.markers?.includes(y)) {
      Ot(e), e.pending.push({ kind: n.worksite === "rubble" ? "threshold" : "inspect", id: n.id });
      return;
    }
    if (y.type === "hatch" || f && l.includes(y)) {
      Ot(e), e.pending.push({ kind: "scrapReady", id: y.changeId });
      return;
    }
    if (l.includes(y)) {
      Em(e, y.id === "up" ? 1 : -1);
      return;
    }
    if (f && (y.type === "partition" || y.empty)) {
      Ot(e), e.pending.push({ kind: "scrapReady", id: y.id });
      return;
    }
    let g = y.x - o.x, M = y.y - o.y;
    o.facing = Math.atan2((g + M) * 0.5, g - M), o.progress = Math.min(1, o.progress + t * e1(e) / 0.5), o.progress >= 1 - 1e-8 && (Ot(e), e.pending.push({ kind: "search", id: y.id }));
  }
  var s9 = (e, t) => Object.hasOwn(He, e) ? Ze(e, t) : At(e, t), a9 = (e, t) => !!t && (e.d.sandbox ? Ut(e, t) : t === e.core?.id), lu = (e, t) => a9(e, t) && Kr(e, t) || e.linkWorld?.secured.has(t), au = 24, yS = (e, t) => e === "ammo" ? h9(t) : t, zi = (e) => (e || []).reduce((t, r) => t + yS(r.k, r.n), 0), jm = (e, t) => {
    let r = e.d.kit, i = [];
    if (!t) for (let n of Object.keys(He)) e.bag[n] > 0 && i.push({ k: n, n: e.bag[n] });
    r.ammo && i.push({ k: "ammo", n: r.ammo });
    for (let n of r.items) n.stored || i.push({ k: n.k, n: 1, item: n, hp: n.hp });
    return i;
  };
  function l9(e, t, r, i, n) {
    let { k: o, item: s } = i, l = n ? e.d.time + Je : void 0, a = o === "ammo" ? 12 : 1, c = (g) => g.deposited && g.k === o && g.expires === l, u = !s && (t.find((g) => c(g) && g.n % a) || t.find(c)), d = u?.n || 0, f = xr.stackSlots(d, a);
    return { n: r < 0 ? 0 : xr.acceptedUnits({ slots: f, maxSlots: f + r, mass: 0, maxMass: 0 }, { held: d, stackSize: a, unitMass: 0 }, i.n), stack: u, expires: l };
  }
  function i0(e, t, r, i, n, o, s) {
    let l = jm(e, s)[r], a = e.d.kit;
    if (!l || !l.n) return "物品已不在背包内";
    let { n: c, stack: u, expires: d } = l9(e, t, i, l, o);
    if (!c) return "柜内没有空位";
    let { k: f, item: y, hp: g } = l, M = n ? c : 1, p = { k: f, n: M, deposited: true };
    if (y) {
      let m = Qe[f].slot;
      a.wear[m] === y.id && delete a.wear[m], a.items.splice(a.items.indexOf(y), 1), p.hp = g;
    } else f === "ammo" ? a.ammo -= M : e.bag[f] -= M;
    return o && (p.expires = d, e.d.nextTheft = Math.min(e.d.nextTheft ?? 1 / 0, p.expires)), u ? u.n += M : t.push(p), "已存入 " + Er(f) + " ×" + M + (n && M < l.n ? "，剩余留在背包" : "");
  }
  function Es(e, t, r, i = false) {
    let n = t[r];
    if (!n || !(n.n > 0)) return "物品已被取走";
    let { k: o } = n, s = e.d.kit, l = Qe[o], a = Oo(e, o, i || l ? 1 : n.n);
    if (!a) return wt(e, { [o]: 1 }) + "，物品留在柜内";
    if (l) s.items.push({ id: "e" + s.next++, k: o, hp: n.hp ?? l.life, stored: false });
    else if (o === "ammo") s.ammo += a;
    else if (Object.hasOwn(He, o)) e.bag[o] = (e.bag[o] || 0) + a;
    else return "无法识别该物品";
    return n.n -= a, n.n || t.splice(r, 1), (n.deposited ? "已取回 " : "拾取 ") + Er(o) + " ×" + a + (n.n ? "，剩余留在柜内" : "");
  }
  function tc(e, t) {
    e.d.nextTheft != null && e.d.time >= e.d.nextTheft && xn(e);
  }
  function xn(e) {
    let t = e.d;
    delete t.nextTheft;
    let r = t.sandbox ? t.baseId : e.core?.id, i = r && "room_" + r.replaceAll(":", "-") + "_";
    for (let [n, o] of Object.entries(t.containers || {})) {
      !o.roomId && i && n.startsWith(i) && /^(?:f\d+_)?\d+$/.test(n.slice(i.length)) && (o.roomId = r);
      let s = lu(e, o.roomId), l = 0;
      for (let a = o.items.length - 1; a >= 0; a--) {
        let c = o.items[a];
        if (c.deposited) {
          if (s) {
            delete c.expires, delete c.linkedExpiry;
            continue;
          }
          if (Number.isFinite(c.expires) || (c.expires = t.time + Je), c.expires > t.time) {
            t.nextTheft = Math.min(t.nextTheft ?? 1 / 0, c.expires);
            continue;
          }
          o.items.splice(a, 1), l += c.n;
        }
      }
      l && e.notify("野外寄存丢失 · " + o.name + "少了 " + l + " 件物品", "story");
    }
  }
  function n0(e, t, r, i = At("stash", 32)) {
    let n = (o, s, l, a, c = "") => {
      let u = Math.min(100, Math.round(l * 100 / (a || 1)));
      return '<div class="storeGauge' + (+l >= +a ? " atLimit" : "") + '">' + o + "<div><span>" + s + c + "</span><b>" + l + " / " + a + '</b><i aria-hidden="true" style="--fill:' + u + '%"></i></div></div>';
    };
    return '<div class="cargoLine storeMeters">' + n(i, "柜内", t, r) + n(At("slots", 26), "背包", e.used, e.capacity) + n(At("weight", 26), "负重", Lr(e.load), Lr(e.limit), " kg") + "</div>";
  }
  function um(e, t, r, i, n = "") {
    let o = Array.isArray(r);
    return '<article class="piece cargoCard"><div class="storeItem">' + s9(e, 38) + "<div><b>" + t + "</b>" + (o ? "" : "<small>" + r + "</small>") + "</div></div>" + (o ? '<small class="storeCounts"><span>' + r.join("</span> <span>") + "</span></small>" : "") + n + "<aside>" + i + "</aside></article>";
  }
  var Ra = (e, t = "") => e ? (t ? "<h3>" + t + "</h3>" : "") + '<div class="cargoGrid">' + e + "</div>" : "";
  function c9(e, t, r) {
    let { k: i, n, item: o, hp: s, expires: l, deposited: a } = t, c = Qe[i], u = o && Object.values(e.d.kit.wear).includes(o.id), d = a ? l != null && !lu(e, e.d.inside?.id) ? "寄存 · 还剩 " + Math.max(0, Math.ceil(l - e.d.time)) + " 秒" : "已寄存" : u ? "装备中 · 存入时卸下" : "";
    return um(i, Er(i) + (n > 1 ? " ×" + n : ""), Lr(Yr(i) * n) + " kg" + (c ? " · 耐久 " + (s ?? c.life) + " / " + c.life : ""), r, d ? '<small class="' + (l != null ? "warn" : "") + '">' + d + "</small>" : "");
  }
  function o0(e, t, r, i, n) {
    return r.map((o, s) => {
      let l = n + ":" + i + ":" + s, a = Oo(e, o.k, o.n), c = a ? a < o.n ? "取 " + a : o.n > 1 ? "取整组" : o.deposited ? "取回" : "拾取" : "超限";
      return c9(e, o, (a > 1 ? t.cmd(l + ":one", "取 1", "") : "") + t.cmd(l, c, "good", !a));
    }).join("");
  }
  var d9 = (e) => e.item?.id || e.k;
  function s0(e, t, r, i, n, o, s, l = false, a = "") {
    let c = jm(e, o).map((d, f) => ({ row: d, i: f })), u = a ? c.findIndex((d) => d9(d.row) === a) : -1;
    return u > 0 && c.unshift(...c.splice(u, 1)), c.map(({ row: d, i: f }) => {
      let y = i + ":" + r + ":" + f, { n: g } = l9(e, s, n, d, l);
      return c9(e, d, t.cmd(y, d.n > 1 ? "存 1" : "存入", "good", !g) + (g > 1 ? t.cmd(y + ":all", g < d.n ? "存 " + g : "存整组", "") : ""));
    }).join("");
  }
  function j8(e, t, r, i, n, o) {
    return Jt(e) ? "这是队友的私人物品" : r === "furnPut" && !Kr(e, e.d.inside?.id) ? "请先建造储物柜" : (t.items ??= [], r === "furnPut" ? i0(e, t.items, i, o, n === "all", false, true) : Es(e, t.items, i, n === "one"));
  }
  var Cm = (e) => a9(e, e.d.inside?.id), Nm = /* @__PURE__ */ new WeakMap();
  function u9(e) {
    let t = Xe(e);
    if (!t || Jt(e)) return [];
    let r = e.linkWorld?.peerHomes.has(t.id);
    return t.spots.filter((i) => i.furniture ? ["cabinet", "fridge"].includes(i.type) && (r ? i.shared : Kr(e, t.id)) : !r && !!e.d.containers?.[i.id]).sort((i, n) => +!!n.furniture - +!!i.furniture || Se(i, t.p) - Se(n, t.p));
  }
  function Rm(e, t, r, i = "") {
    let { cmd: n, show: o, wrap: s } = r, l = u9(e), a = e.d.inside?.id, c = e.linkWorld?.peerHomes.has(a), u = jm(e, false).find((M) => d9(M) === t), d = lu(e, a), f = a ? Jt(e) ? "这里是私人住宅，请切换到屋主。" : c ? "仅列出同伴已授权的家具，取放前请保持连接。" : d ? "本楼已建储物柜，寄存物品受保护。" : "可临时寄存 1 个游戏日。安家并建好储物柜后，本楼的寄存品会受到保护。" : "请进入有柜子的房间。";
    !l.length && !c && !Jt(e) && a && (f += " 本层没有可用容器，请到其他楼层或房间。");
    let y = l.map((M) => {
      let p = !M.furniture && e.d.containers[M.id], m = p ? zi(p.items) + " / " + au + " 格" : c ? "同伴共用" : "家具 · Lv." + M.level, T = Se(M, e.d.inside) <= 1.1, A = M.type === "bag" ? Ze("pack", 30) : At(["locker", "cabinet", "fridge"].includes(M.type) ? "wardrobe" : "stash", 32);
      return n("stashWalk:" + M.id + ":" + (u ? t : ""), A + "<span><b>" + M.name + "</b><small>" + m + "</small></span><em>" + (T ? "身旁" : "走近") + "</em>", "stashDest");
    }).join(""), g = Cm(e) && !Jt(e) && !d ? n("furnMenu", "布置家具") : "";
    o(u ? "存放 · " + Er(u.k) : "选择储物点", (u ? '<div class="storeSelection">' + s9(u.k, 36) + "<strong>" + Er(u.k) + " ×" + u.n + "</strong><span>选好位置后再确认数量</span></div>" : "") + '<p class="explain">' + f + "</p>" + (i ? '<p class="warn">' + i + "</p>" : "") + '<div class="stashPlaces">' + y + "</div>" + s(g + n("pack", "返回背包")), "室内储物 · 当前楼层", "widePanel storeRoom");
  }
  function bS(e, t, r, i) {
    if (!u9(e).find((o) => o.id === t)) return Rm(e, r, i, "此处已不可用，请重新选择。");
    if (e.abortAction(), !Ht(e, { spot: t })) return Rm(e, r, i, "通道被挡住了，请换一个储物点。");
    Nm.set(e, { id: t, key: r || "", person: e.controlId, house: e.d.inside.id }), i.close(), i.begin();
  }
  function f9(e, t) {
    let r = Nm.get(e);
    return Nm.delete(e), r?.id === t && r.house === e.d.inside?.id && r.person === e.controlId ? r : null;
  }
  var rm = (e, t) => f9(e, t)?.key || "";
  function p9(e, t) {
    if (Jt(e) || e.linkWorld?.peerHomes.has(e.d.inside?.id)) return null;
    let r = Xe(e), i = r?.spots.find((n) => n.id === t && !n.furniture);
    return !e.d.panic && !e.d.dead && i && Se(r.p, i) <= 1.1 ? hs(e, t) : null;
  }
  function Wa(e, t, r, i = "", n = "", o = "") {
    if (e.linkWorld?.peerHomes.has(e.d.inside?.id)) return r.show("同伴的住处", "<p>这里的物资由同伴保管。如需物资，可当面换物。</p>" + r.wrap(r.cmd("close", "返回")), "个人住处"), true;
    if (Jt(e)) return r.show(El(Hi(e, e.d.inside.id), e), "<p>这里的柜子由住户保管。请切换到屋主后再存取。</p>" + r.wrap(r.cmd("close", "返回")), "个人住处"), true;
    let s = p9(e, t);
    if (!s) return false;
    e.linkWorld?.observeBox(t, s);
    let { cmd: l, show: a, wrap: c } = r, u = zi(s.items), d = ut(e, e.d.inside.id), f = f9(e, t);
    f && (n = "in", o = f.key);
    let y = !lu(e, e.d.inside.id), g = Cm(e) && y, M = Cm(e) ? g ? '<span class="warn">可临时寄存 1 个游戏日。</span> 在本楼建好储物柜后，未到期的寄存品会自动转为长期保管。' : "已受储物柜保护，搬离前寄存品不会失窃。" : '<span class="warn">野外寄存仅保留 1 个游戏日，之后会丢失。</span>', p = o0(e, r, s.items, t, "stashTake"), m = s0(e, r, t, "stashPut", au - u, false, s.items, y, o), T = n === "in" || !n && !p, A = '<div class="stashNav storeTabs">' + l("stashView:" + t + ":in", "存入物品", T ? "good" : "") + l("stashView:" + t + ":out", "取出物品", T ? "" : "good") + "</div>", S = e.vault && Object.keys(He).some((R) => e.stock[R] > 0), V = '<section class="stashGive"><h3>从背包存入</h3>' + (u >= au ? '<p class="warn">柜内已满，可补齐同批堆叠，或先取出物品。</p>' : "") + (S ? '<p class="explain">返营物资会自动入库。' + l("reserve", "查看基地库存") + "</p>" : "") + (Ra(m) || "<p>背包里没有可寄存的物品。</p>") + "</section>", $ = '<section class="stashTake"><div class="storeHeading"><h3>柜内物品</h3>' + (p ? l("stashSweep:" + t, "全部拾取", "good") : "") + "</div>" + (Ra(p) || '<p class="storeEmpty">柜内已空。这里仍可存放物品。</p>') + "</section>", N = E1(e, t, l), O = n0(e, u, au) + A + (i ? '<div class="msg" role="status">' + i + "</div>" : "") + '<div class="stashHint"><span>' + M + "</span>" + N + (g ? l("furnMenu", "布置家具") : "") + "</div>" + (T ? V + $ : $ + V) + c(l("gear", "查看装备") + l("close", "继续探索") + (d ? "" : l("scrapSpot:" + t, s.items.length ? "清空后可拆除" : "拆除并回收", "warn", !!s.items.length))) + (d ? '<p class="explain">' + (d.atHome ? "屋主在家" : "屋主外出") + "，不能拆除这里的物品。</p>" : "");
    return a(s.name, O, "室内储物　/　" + Xe(e).name, "widePanel stashPanel storeRoom"), true;
  }
  function I0(e, t, r, i) {
    if (!t.startsWith("stash")) return false;
    let [n, o, s] = r.split(":");
    if (t === "stashList") return Rm(e, r, i), true;
    if (t === "stashWalk") return bS(e, n, o, i), true;
    let l = p9(e, n);
    if (!l) return Jt(e) || e.linkWorld?.peerHomes.has(e.d.inside?.id) ? Wa(e, n, i) : (i.toast?.("请靠近可存取的柜子后再试"), true);
    if (t === "stashView") return Wa(e, n, i, "", o);
    let a = typeof document < "u" && document.querySelector("dialog[open]"), c = (d) => {
      e.started = true, i.save(0, true), (!a || a.open) && Wa(e, n, i, d, t === "stashPut" ? "in" : "");
    }, u = () => gS(e, l, t, o, s);
    return e.linkWorld ? e.linkWorld.cabinet(n, l, t, u, c) : c(u()), true;
  }
  function gS(e, t, r, i, n) {
    let o = "";
    if (r === "stashPut") t.roomId = e.d.inside.id, o = i0(e, t.items, i, au - zi(t.items), n === "all", !lu(e, t.roomId), false);
    else if (r === "stashTake" || r === "stashSweep") {
      let a = function(c) {
        let u = t.items[c];
        if (!u) return;
        let d = u.n, f = Es(e, t.items, c, n === "one");
        d > u.n ? (s += d - u.n, !u.deposited && !t.counted && (t.counted = true, e.d.gathered++)) : l = f, o = f;
      }, s = 0, l = "";
      if (r === "stashTake") a(i);
      else {
        for (let c = t.items.length - 1; c >= 0; c--) a(c);
        o = s ? "已拾取 " + s + " 件" + (t.items.length ? "，其余留在柜内" : "") : l || "柜内已空";
      }
    }
    return o;
  }
  var _m = (e) => Number.isSafeInteger(e) && e > 0 ? e : 0, Lm = (e) => !!(e.linkWorld || e.d.pairEpoch || e.def?.saveKey?.startsWith("fogharbor.pair.")), m9 = (e) => e.d.cabinetPending || e.d.swapPending || e.linkWorld?.locked?.() || e.linkWorld?.exchangeBusy?.();
  function y9(e, t, r) {
    if (!t || t.packed || t.peer || t.shared || !["cabinet", "fridge"].includes(t.type)) return false;
    if (!Lm(e)) return true;
    let i = e.linkWorld;
    return i?.g === e && !i.closed && !i.peerHomes?.has(r) && i.village?.open instanceof WeakSet && !i.village.open.has(t);
  }
  function vS(e) {
    let t = e.d, r = t.inside?.id, i = t.personalHomes?.[e.controlId];
    if (!t.sandbox || t.inside?.worksite) return;
    let n = r || (e.isHome ? t.baseId : null);
    if (!(!n || t.removed?.[n] || t.thresholds?.[n]?.collapsed)) {
      if (i?.id === n) return { room: n, pieces: i.furniture?.pieces };
      if (n === t.baseId) return { room: n, pieces: t.furniture?.pieces };
    }
  }
  function b9(e) {
    if (m9(e)) return [];
    let t = e.d, r = vS(e), i = [];
    if ((!t.sandbox || e.vault) && i.push({ ledger: e.stock }), r) {
      let { room: n, pieces: o } = r, s = /* @__PURE__ */ new Set();
      for (let l of o || []) !y9(e, l, n) || !l.id || s.has(l.id) || t.removed?.[l.id] || (s.add(l.id), i.push({ room: n, piece: l.id, ledger: l.contents, items: l.items }));
      if (!Lm(e)) for (let [l, a] of Object.entries(t.containers || {})) a?.roomId !== n || t.removed?.[l] || a.shared || a.peer || i.push({ room: n, box: l, items: a.items });
    }
    return t.sandbox && i.push({ ledger: e.bag, bag: true }), i;
  }
  function* g9(e, t, r) {
    let i = /* @__PURE__ */ new Set();
    for (let n of t) {
      let { ledger: o, items: s, box: l } = n;
      if (o && Object.hasOwn(o, r) && _m(o[r]) && !i.has(o) && (i.add(o), yield { source: n, obj: o, key: r }), !!Array.isArray(s)) for (let [a, c] of s.entries()) c?.k !== r || !_m(c.n) || i.has(c) || l && c.deposited !== true || c.expires != null && (!Number.isFinite(c.expires) || c.expires <= e.d.time) || c.linkedExpiry != null || (i.add(c), yield { source: n, obj: c, key: "n", index: a });
    }
  }
  function Xb(e, t) {
    if (!Object.hasOwn(He, t)) return 0;
    let r = 0;
    for (let { obj: i, key: n } of g9(e, b9(e), t)) r += i[n];
    return r;
  }
  function Ao(e, t) {
    if (!t || typeof t != "object" || Array.isArray(t)) return null;
    let r = b9(e), i = [], n = {};
    for (let [o, s] of Object.entries(t)) {
      if (!Object.hasOwn(He, o) || !Number.isSafeInteger(s) || s < 0) return null;
      let l = s;
      for (let a of g9(e, r, o)) {
        if (!l) break;
        let c = Math.min(l, a.obj[a.key]);
        i.push({ ...a, k: o, take: c }), a.source.bag && (n[o] = c), l -= c;
      }
      if (l) return null;
    }
    return { steps: i, bag: n };
  }
  function wf(e, t, r, i) {
    let n = Ao(e, t);
    if (!n) return false;
    let o = [];
    for (let { source: l, obj: a, key: c, index: u, k: d, take: f } of n.steps) {
      if (i && l.room) {
        let { room: y, piece: g, box: M } = l;
        o.push({ room: y, piece: g, box: M, k: d, n: f, ...u == null ? {} : { index: u, whole: a.n === f, row: { ...a, n: f } } });
      }
      a[c] -= f;
    }
    let s = false;
    try {
      s = !r || !!r();
    } finally {
      if (!s) for (let { obj: l, key: a, take: c } of n.steps) l[a] += c;
    }
    if (!s) return false;
    for (let { source: l, obj: a, index: c } of n.steps) {
      if (c == null || a.n) continue;
      let u = l.items.indexOf(a);
      u >= 0 && l.items.splice(u, 1);
    }
    return o.length && (i.storedCost = o.sort((l, a) => (l.index ?? -1) - (a.index ?? -1))), true;
  }
  function v9(e, t, r) {
    let i = e.d, n = {};
    for (let o of t.storedCost || []) {
      let { k: s, n: l, room: a } = o;
      if (!Object.hasOwn(He, s) || !_m(l) || l > (t.cost[s] || 0) - (n[s] || 0) - (t.bagCost?.[s] || 0)) continue;
      let c = i.baseId === a ? i : i.personalHomes?.[t.payer], u = false;
      if (!m9(e) && c && (c === i || c.id === a) && !i.removed?.[a] && !i.thresholds?.[a]?.collapsed) {
        let d = o.piece && c.furniture?.pieces?.find((M) => M.id === o.piece && y9(e, M, a)), f = !Lm(e) && o.box && i.containers?.[o.box], y = d || f?.roomId === a && !f.peer && !f.shared && f, g = d ? (d.type === "cabinet" ? 20 : 12) * d.level : 24;
        if (y && !i.removed?.[o.piece || o.box] && zi(y.items) + Object.values(y.contents || {}).reduce((M, p) => M + p, 0) + l <= g) {
          if (!o.row && d) d.contents[s] = (d.contents[s] || 0) + l, u = true;
          else if (o.row && (o.row.expires == null || o.row.expires > i.time)) {
            let M = y.items ??= [], p = M[o.index];
            !o.whole && p?.k === s && p.deposited === o.row.deposited && p.expires === o.row.expires ? p.n += l : M.splice(o.index, 0, { ...o.row, n: l }), u = true;
          }
        }
      }
      !u && r && (r[s] = (r[s] || 0) + l, u = true), u && (n[s] = (n[s] || 0) + l);
    }
    return n;
  }
  var x0 = { repair: "维修", upgrade: "升级", stack: "加层" }, M0 = 6, Pm = (e, t) => e.buildings.find((r) => r.id === t), w9 = (e) => e === "repair" ? "repair" : e === "dismantle" ? "salvage" : "build", Fm = (e, t) => e.kind === "container" && t === "upgrade" ? "stack" : t, Ba = (e) => e.kind === "container" ? e.stack || e.level || 1 : e.level || 1, Dm = (e) => Ge[e.kind]?.[0] || "设施", Va = (e, t) => e.d.crews?.find((r) => r.id === t), Yt = (e, t) => e.d.crews?.find((r) => r.team.includes(t)) || null;
  function Hm(e, t) {
    switch (Fm(e, t)) {
      case "stack":
        return { wood: 2, stone: 2, parts: 6 };
      case "repair":
        return qu(e);
      case "upgrade":
        return I5(e);
    }
    return {};
  }
  function S0(e, t) {
    switch (Fm(e, t)) {
      case "stack":
        return 15 + 3 * (Ba(e) - 1);
      case "repair":
        return 6;
      case "upgrade":
        return 12 + 2 * (Ba(e) - 1);
    }
    return 0;
  }
  function e7(e) {
    e.d.crews ??= [];
    for (let t of e.d.crews) t.spots ??= {}, t.team ??= [], t.retry = 0, t.working = 0, t.remaining = null;
  }
  function Wm(e, t, r) {
    let i = e.personPos(r);
    i && (i.path = [], i.moving = false, i.working = false, i.wait = 0), delete t.spots[r];
  }
  function Xt(e, t) {
    let r = Yt(e, t);
    return r ? (r.team.splice(r.team.indexOf(t), 1), Wm(e, r, t), r.retry = 0, r.working = Math.min(r.working, r.team.length), r.remaining = null, r.team.length || (r.status = "等待人手"), true) : false;
  }
  function E0(e, t) {
    let r = e.d.crews.indexOf(t);
    if (r < 0) return false;
    e.d.crews.splice(r, 1);
    for (let i of t.team) Wm(e, t, i);
    return true;
  }
  function Ea(e, t, r = "工程取消，材料已退回") {
    let i = Va(e, t);
    if (!i || !E0(e, i)) return false;
    if (i.entryAid) return i.manualAid && e.d.manualJob?.id === t && e.abortAction(), e.d.entryWork?.id === t && (e.d.entryWork = null, e.cancelMotion()), true;
    let n = i.payer === e.controlId ? e.bag : e.d.personal?.[i.payer]?.bag, o = v9(e, i, n);
    for (let [s, l] of Object.entries(i.cost)) {
      let a = n && i.bagCost?.[s] || 0;
      a && (n[s] = (n[s] || 0) + a);
      let c = l - a - (o[s] || 0);
      c > 0 && (e.stock[s] = (e.stock[s] || 0) + c);
    }
    return e.notify(r, "build"), true;
  }
  function A0(e, t, r = false) {
    let i = t === e.controlId;
    if (!e.people.includes(t) || e.unavailable(t) || e.d.lesson?.id === t || e.d.entryWork?.actor === t || e.d.manualJob?.actor === t || i && (e.d.dead || e.d.ride || e.d.swimming || e.d.inside) || e.personPos(t)?.evadeUntil > e.d.time || !r && Yt(e, t) || e.site.jobs.some((o) => o.worker === t)) return false;
    let n = e.personNeeds(t);
    return n && n.stamina >= (r ? 1e-5 : 8) && !n.inside && !!e.personPos(t);
  }
  function wS(e, t, r, i, n) {
    let o = [], s = ur(t), l = fr(t), a = e.d.crews.filter((u) => u !== i), c = [i, ...a].flatMap((u) => Object.entries(u.spots).filter(([d]) => d !== n).map(([, d]) => d));
    if (i.entryAid) {
      let u = e.p.path?.at(-1) || e.p;
      c.push({ x: Math.round(u.x), y: Math.round(u.y) });
    }
    for (let u = t.x - 1; u <= t.x + s; u++) for (let d = t.y - 1; d <= t.y + l; d++) u >= t.x && u < t.x + s && d >= t.y && d < t.y + l || e.nav.free(u, d) && !c.some((f) => f.x === u && f.y === d) && o.push({ x: u, y: d });
    return o.sort((u, d) => Se(r, u) - Se(r, d));
  }
  function k9(e, t, r, i) {
    let n = e.personPos(i);
    for (let o of wS(e, t, n, r, i)) {
      let s = e.nav.route(n, o);
      if (!s || r.entryAid && s.length > 12) continue;
      i === e.controlId && !Yt(e, i) && e.cancelMotion();
      let l = { x: Math.round(n.x), y: Math.round(n.y) };
      return Se(n, l) > 0.01 && s.unshift(l), n.path = s, n.working = false, n.moving = !!s.length, r.spots[i] = o, true;
    }
    return false;
  }
  function Bm(e, t, r, i) {
    return t.team.length >= t.count || !A0(e, i) || !k9(e, r, t, i) ? false : (t.team.push(i), true);
  }
  function O0(e, t, r) {
    let i = w9(t.op), n = Ft(r), o = (l) => yt(e, i, l) * 3 - Se(e.personPos(l), n), s = t.entryAid ? wm(e, r) : e.people.filter((l) => l !== e.controlId && A0(e, l));
    s.sort((l, a) => o(a) - o(l));
    for (let l of s) {
      if (t.team.length >= t.count) break;
      Bm(e, t, r, l);
    }
    t.retry = 0.85;
  }
  function I9(e, t, r = e.controlId) {
    let i = Va(e, t), n = Pm(e, t);
    return i?.entryAid ? i.manualAid ? "附近的空闲队友会自动协助" : "请从门窗工单安排协修" : !i || !n ? "工程不存在" : i.op === "stack" && !e.has("crane") ? "等待吊车修复" : i.team.length >= i.count ? "人手已齐" : Bm(e, i, n, r) ? (i.status = "前往工地", e.started = true, e.notify("已加入" + Dm(n) + x0[i.op] + "工程", "build", Ft(n)), "") : "人员忙碌、体力不足或无法到达";
  }
  function t7(e, t, r, i = 3) {
    let n = t && Pm(e, t.id);
    if (!n || n.plan) return "请先完成建造";
    if (Va(e, n.id) || e.d.entryWork?.id === n.id || e.d.manualJob?.id === n.id) return "这座设施已有工程";
    if (r = Fm(n, r), !Object.hasOwn(x0, r)) return "未知工程";
    if (r === "repair") {
      if (n.hp >= Pt(n.kind, Ba(n))) return "这座设施无需维修";
    } else {
      if (n.hp <= 0) return "设施停用，请先维修";
      if (r === "stack") {
        if (n.kind !== "container") return "仅货柜可以加层";
        if (Ba(n) >= 3) return "货柜最多堆三层";
        if (!e.has("crane")) return "加层需要一台正常工作的吊车";
      } else if (Ba(n) >= 3) return "设施已满级";
    }
    let o = Hm(n, r);
    if (!Ao(e, o)) return "材料不足，需要" + Gt(o);
    i = Math.min(M0, Math.max(1, Math.trunc(Number(i)) || 1));
    let s = { id: n.id, kind: n.kind, op: r, count: i, cost: o, seconds: S0(n, r), progress: 0, team: [], spots: {}, working: 0, remaining: null, status: "前往工地" };
    if (Bm(e, s, n, e.controlId), O0(e, s, n), !s.team.length) return "没有可到场的工人，请检查体力、通路和正在执行的任务";
    let l = e.d.sandbox ? { ...e.bag } : null;
    if (!wf(e, o, null, s)) {
      for (let a of s.team) Wm(e, s, a);
      return "材料不足";
    }
    return l && (s.payer = e.controlId, s.bagCost = Object.fromEntries(Object.keys(o).map((a) => [a, (l[a] || 0) - (e.bag[a] || 0)]))), e.d.crews.push(s), e.started = true, e.notify(Dm(n) + "开始" + x0[r] + " · " + s.team.length + " 人已接单", "build", Ft(n)), "";
  }
  function kS(e, t, r) {
    if (!E0(e, t)) return;
    t.progress = 1, t.op === "repair" ? e.d.fixed++ : (r.level = Ba(r) + 1, t.op === "stack" && (r.stack = r.level)), r.hp = Pt(r.kind, Ba(r));
    let i = t.op === "repair" ? "已修复" : t.op === "stack" ? "堆至 " + r.stack + " 层" : "升至 " + r.level + " 级";
    e.refresh(), e.notify(Dm(r) + " " + i, "build", Ft(r));
  }
  function x9(e, t, r = false) {
    if (t === e.controlId || !A0(e, t, r) || e.personHp(t) <= 0) return false;
    let i = e.personNeeds(t), n = e.personPos(t);
    return i.hunger > 0 && i.thirst > 0 && !n.returning && (r || !n.working);
  }
  function wm(e, t) {
    return e.people.filter((r) => x9(e, r) && Ve(e.personPos(r), t) <= 12);
  }
  function No(e, t) {
    return Math.max(1, Math.min(M0, e.people.length, Math.trunc(Number(t)) || 1));
  }
  function T0(e, t, r, i = "", n = false) {
    if (!e.d.sandbox || e.people.length < 2) return "";
    let o = No(e, e.d.workLimit ?? 3);
    return "<b>" + (n ? "复建" : i ? "拆除" : "建造") + "人数上限 · 含自己</b>" + r(Array.from({ length: No(e, M0) }, (s, l) => t(i ? "scrapLimit:" + (l + 1) + ":" + i : "workLimit:" + (l + 1), l ? l + 1 + " 人" : "单人", l + 1 === o ? "good" : "")).join("")) + "<p>建造和拆除共用人数设置。12 格内的空闲队友到场后分担体力消耗，技能越高，完工越快。" + (e.d.inside ? "室内施工时，队友在楼外协助搬运。" : "") + "</p>";
  }
  function Vm(e) {
    return !e || e.teamSize < 2 || !e.teamSize ? "" : "到场 " + e.onSite + "/" + e.teamSize + " 人" + (e.remaining != null ? " · 约 " + Math.ceil(e.remaining) + " 秒" : "") + " ";
  }
  function wd(e, t, r, i = null, n = i || "repair") {
    if (r <= 1 || Va(e, t.id)) return;
    let o = { entryAid: true, manualAid: !!i, id: t.id, kind: t.kind, op: n, count: Math.min(M0, r) - 1, progress: 0, team: [], spots: {}, working: 0, remaining: null, status: "等待人手" };
    O0(e, o, t), o.team.length && (o.status = "前往工地"), e.d.crews.push(o);
    let s = i ? e.d.manualJob : e.d.entryWork;
    s && (s.teamSize = 1 + o.team.length, s.onSite = Number(s.working));
  }
  function Id(e, t) {
    let r = Va(e, t);
    r?.entryAid && E0(e, r);
  }
  function M9(e, t, r, i, n) {
    let o = e.personPos(i), s = r.spots[i];
    if (!s || !e.nav.free(s.x, s.y) || Se(o, s) > 0.06) return o.working = false, (!s || !e.nav.free(s.x, s.y) || !o.path?.length || !e.nav.free(o.path[0].x, o.path[0].y)) && !k9(e, t, r, i) ? (Xt(e, i), false) : ((!_t(e.nav, o, n, i === e.controlId ? 3.12 : 2.4) || !o.moving) && (o.path = []), false);
    let l = Ft(t);
    return o.path = [], o.moving = false, o.working = true, o.facing = Math.atan2((l.x - o.x + l.y - o.y) * 0.5, l.x - o.x - l.y + o.y), true;
  }
  function R1(e, t, r, i) {
    let n = Va(e, t.id);
    if (!n?.entryAid) return [];
    for (let l of [...n.team]) x9(e, l, true) || Xt(e, l);
    n.retry -= i, n.team.length < n.count && n.retry <= 0 && O0(e, n, t);
    let o = [...n.team].filter((l) => M9(e, t, n, l, i));
    if (!r.working) for (let l of o) e.personPos(l).working = false;
    n.working = r.working ? o.length : 0;
    let s = n.op === "build" ? "建造中" : n.op === "dismantle" ? "拆除中" : "协修中";
    return n.status = n.working ? s : o.length ? "等待领工" : n.team.length ? "前往工地" : r.working ? "单人施工" : "等待人手", r.teamSize = 1 + n.team.length, r.onSite = Number(r.working) + o.length, r.working || (r.remaining = n.remaining = null), o;
  }
  function j1(e, t, r, i, n) {
    if (!(r > 0)) return true;
    let o = [e.d, ...i.map((c) => e.personNeeds(c))], s = o.map((c, u) => {
      let { seconds: d, energy: f } = u === 0 ? t : n(i[u - 1]);
      return { seconds: d, energy: f, available: Math.max(0, c.stamina) };
    }), l = xr.planWorkStep(t.progress, r, s, true);
    if (l.blocked) return false;
    o.forEach((c, u) => c.stamina = Math.max(0, c.stamina - l.spent[u])), t.progress = l.progress;
    let a = Va(e, t.id);
    return a?.entryAid && (a.progress = t.progress, t.remaining = a.remaining = l.remainingSeconds), true;
  }
  function yf(e, t) {
    if (!(!e.d.crews?.length || !Number.isFinite(t) || t <= 0 || e.d.dead)) for (let r of [...e.d.crews]) {
      if (r.entryAid) {
        !e.awayRunning && (r.manualAid ? e.d.manualJob : e.d.entryWork)?.id !== r.id && E0(e, r);
        continue;
      }
      let i = Pm(e, r.id);
      if (!i || i.kind !== r.kind || r.op !== "repair" && i.hp <= 0) {
        Ea(e, r.id, "工程目标已损坏或拆除，材料已退回");
        continue;
      }
      for (let s of [...r.team]) A0(e, s, true) || Xt(e, s);
      if (r.op === "stack" && !e.has("crane")) {
        for (let s of [...r.team]) Xt(e, s);
        r.status = "等待吊车", r.working = 0, r.remaining = null;
        continue;
      }
      r.retry -= t, r.team.length < r.count && r.retry <= 0 && O0(e, r, i);
      let n = [];
      for (let s of [...r.team]) {
        if (!M9(e, i, r, s, t)) continue;
        let l = yt(e, w9(r.op), s), a = (1 + 0.22 * l) * _i(e, "work", s), c = s === e.controlId ? Ei(e) : 1, u = (r.op === "repair" ? 2.2 : 1.65) * c * (1 - 0.05 * l), d = e.personNeeds(s), f = r.seconds / a;
        n.push({ n: d, seconds: f, energy: u * f, available: Math.max(0, d.stamina) });
      }
      r.working = n.length, r.status = r.working ? x0[r.op] + "中" : r.team.length ? "前往工地" : "等待人手";
      let o = xr.planWorkStep(r.progress, t, n);
      r.remaining = o.remainingSeconds, !o.blocked && (n.forEach(({ n: s }, l) => s.stamina = Math.max(0, s.stamina - o.spent[l])), r.progress = o.progress, r.progress >= 1 - 1e-8 && kS(e, r, i));
    }
  }
  function ot(e, t) {
    let r = e === "bo" && t?.d?.creator?.name;
    return os(r) ? r : Lt[e] || Np.name;
  }
  var $m = ["hunger", "thirst", "stamina", "infect", "stress", "panic", "strain"];
  function r7(e) {
    let t = e.d;
    t.control ??= "bo", t.personal ??= {}, t.needs.bo ??= { hunger: 98, thirst: 95, stamina: 100 };
    for (let r of [t, ...Object.values(t.needs)]) for (let i of $m) r[i] ??= 0;
    for (let r of Object.values(t.workers)) r.moving = false, r.path = [], r.wait = 0;
    if (!t.combatVersion) {
      for (let r of t.enemies) {
        let i = r.raid ? 3 : 2;
        r.maxHp = r.raid ? 20 : 13, r.hp = Math.ceil(r.maxHp * Math.min(1, r.hp / i));
      }
      t.combatVersion = 1;
    }
  }
  function J2(e, t) {
    if (!e.d.cityVersion || !t.joined || t.dead) return;
    let r = t.id, i = r !== "bo" && e.w.entities[r];
    if (r !== e.controlId) {
      let n = e.d.personal[r] ??= {};
      n.hp ??= e.personHp(r), n.hot ??= 0, n.bag ??= r === "bo" ? {} : t.stock ?? i?.resources ?? {};
    }
    i && (i.resources = {}), Object.defineProperty(t, "stock", { configurable: true, enumerable: false, get: () => r === e.controlId ? e.bag : e.d.personal[r]?.bag || {} });
  }
  function rn(e, t, r) {
    if (!e.d.cityVersion || t.id === "merchant") return "";
    let { kit: i, skills: n } = e.d.personal[t.id] || {}, o = Object.create(e, { d: { value: { ...e.d, ...e.d.needs[t.id], control: t.id, skills: n, kit: i || { items: [], ammo: 0 } } }, bag: { value: t.stock } }), s = wt(o, r);
    return s ? "对方" + s : "";
  }
  function i7(e, t) {
    let r = e.d, i = e.controlId;
    if (i === t) return "";
    if (!e.people.includes(t) || !r.workers[t] || e.personHp(t) <= 0) return "此人无法接管";
    if (r.dead || r.inside || r.ride || r.swimming) return "请先回到室外陆地";
    if (e.unavailable(t)) return "对方暂时失控，请稍后接管";
    let n = e.site.jobs.find((l) => l.worker === t);
    n?.type === "produce" && dr.cancel(e.w, "home", n.seq);
    let o = r.personal[t] || {}, s = e.personHp(t);
    e.cancelMotion(), r.workers[i] = e.p, Object.assign(r.workers[i], { returning: !e.isHome, wait: 0, working: false, swing: 0 });
    for (let l of $m) r.needs[i][l] = r[l];
    r.personal[i] = { kit: r.kit, skills: r.skills || {}, bag: { ...e.bag }, hp: e.hp, hot: e.hot }, i !== "bo" && (e.w.entities[i].stats.health = e.hp), r.control = t, r.p = r.workers[t], delete r.workers[t], delete r.personal[t];
    for (let l of $m) r[l] = r.needs[t][l] || 0;
    return e.p.wait = 0, e.p.moving = false, e.p.working = false, e.p.path = [], e.p.returning = false, r.kit = o.kit, r.skills = o.skills || {}, kf(e), e.hero.resources = { currency: 0, ...o.bag }, e.hp = s, e.hot = o.hot || 0, r.home = e.isHome, Mr.move(e.w, e.hero.id, r.home ? "home" : "wild"), e.lastTile = null, e.reveal(), e.started = true, e.flash = 0, e.notify("已接管" + ot(t, e) + " · " + ot(i, e) + "转为自主行动", "quiet"), "";
  }
  function n7(e, t) {
    let r = e.personPos(t), i = e.d.personal[t]?.bag;
    if (!r.returning || !e.atHome(r) || !e.hasLocker) return;
    r.returning = false;
    let n = 0;
    if (i) for (let o of Object.keys(He)) i[o] && (e.stock[o] = (e.stock[o] || 0) + i[o], n += i[o], delete i[o]);
    n && e.notify(ot(t, e) + "返营 · 运回 " + n + " 份物资", "gain", r);
  }
  var Sa = (e, t) => t === e.controlId || !!Yt(e, t) || e.unavailable(t) || e.d.lesson?.id === t;
  function IS(e, t, r) {
    let i = e.personPos(t), n = t === e.controlId, o = e.d;
    if (i.wait = (i.wait || 0) - r, !(i.wait > 0 || n && (o.swimming || o.ride))) {
      if (i.wait = 1.2 + e.random() * 1.8, n && o.inside) {
        let s = o.inside;
        Ht(e, { x: Math.round(s.x + e.random() * 4 - 2), y: Math.round(s.y + e.random() * 4 - 2) }) && (s.focus = "");
        return;
      }
      for (let s = 0; s < 8; s++) {
        let l = { x: Math.round(i.x + e.random() * 6 - 3), y: Math.round(i.y + e.random() * 6 - 3) };
        if (!e.nav.free(l.x, l.y)) continue;
        let a = e.nav.route(i, l, 0, 60);
        if (a?.length) {
          i.path = a;
          break;
        }
      }
    }
  }
  function bf(e, t) {
    let r = e.d;
    for (let i of e.people) {
      let n = e.personNeeds(i), o = e.personPos(i), s = i === e.controlId;
      if (!s && r.personal[i] && (r.personal[i].hot = Math.max(0, r.personal[i].hot - t)), n.panic > 0) {
        n.panic = Math.max(0, n.panic - t), n.panic ? IS(e, i, t) : (n.stress = 47, n.strain = 0, o.path = [], o.wait = 0, s && r.inside && Ot(e), e.notify(ot(i, e) + "已恢复冷静", "gain", o));
        continue;
      }
      let l = s && r.inside ? e.danger : r.enemies.some((u) => Se(u, o) < 4), a = 0.16 + (e.night ? 0.09 : 0) + (l ? 0.65 : 0) + (n.hunger < 22 ? 0.44 : 0) + (n.thirst < 22 ? 0.55 : 0) + (n.stamina < 14 ? 0.3 : 0) + (e.personHp(i) < 40 ? 0.2 : 0) - (s ? om(e) : e.atHome(o) && !o.working ? 0.11 : 0), c = n.stress;
      n.stress = Math.max(0, Math.min(100, c + t * a)), c < 85 && n.stress >= 85 && e.notify(ot(i, e) + "压抑过高，去避难所休息或看电视", "story"), n.strain = n.stress >= 95 ? n.strain + t : 0, !(n.strain < 6) && (n.panic = 12, n.strain = 0, o.path = [], o.wait = 0, r.lesson?.id === i && (r.lesson = null), Xt(e, i), s && (e.cancelMotion(), r.inside && (Ot(e), delete r.inside.placing, delete r.inside.decorWork)), e.notify(ot(i, e) + "暂时失控 · 12 秒后恢复", "story", o));
    }
  }
  var ao = (e, t, r, i, n) => ({ name: e, slot: t, mass: r, life: i, ...n }), Qe = { club: ao("木棒", "main", 12, 32, { power: 2 }), pipe: ao("铁管", "main", 24, 55, { power: 3 }), dagger: ao("匕首", "main", 5, 28, { power: 2, light: true }), staff: ao("长杖", "main", 31, 64, { power: 4, both: true }), gun: ao("雾港信号枪", "main", 29, 38, { power: 5, both: true, ranged: true }), shield: ao("巡护盾", "off", 32, 60, { guard: 18, effort: 6 }), shirt: ao("轻便衬衣", "body", 4, 32, { guard: 6, effort: 2 }), jacket: ao("巡护夹克", "body", 16, 60, { guard: 18, effort: 12 }), coat: ao("加厚防寒服", "body", 39, 100, { guard: 32, effort: 30 }), boots: ao("长途靴", "feet", 11, 51, { guard: 5, effort: -6 }) }, Er = (e) => Qe[e]?.name || He[e] || (e === "ammo" ? "子弹" : "物品"), xS = { wood: 10, stone: 17, parts: 6, water: 7, food: 4, meds: 2, fiber: 1, grain: 3, chip: 1, ammo: 1, petrol: 9, book: 4, toy: 2, meat: 4.5, serum: 1 }, Yr = (e) => Qe[e]?.mass ?? xS[e] ?? 0, Lr = (e) => (e / 10).toFixed(Number.isInteger(e) ? 1 : 2), Cc = { main: "主手", off: "副手", body: "衣服", feet: "鞋靴" }, ci = { salvage: ["拆解", "缩短拆除时间，解锁大型构筑物回收", 12], haul: ["负重", "力量 +2，基础负重上限 +3 kg", 16], melee: ["格斗", "格斗效果提高，体力消耗下降", 17], aim: ["枪法", "命中和爆头概率提高，行动间隔缩短", 12], medical: ["医疗", "药品额外恢复 5 生命，降低制作血清的体力消耗", 10], repair: ["维修", "减少维修耗时与体力消耗", 12], build: ["建筑", "加快施工与加层，减少体力消耗", 14] }, MS = { lin: { build: 1 }, ye: { repair: 1 }, tao: { haul: 1 }, xu: { aim: 1 }, yan: { medical: 2 } };
  function kf(e) {
    let t = e.d;
    t.kit ??= { next: 1, items: [], wear: {}, ammo: 0, reserve: 0 }, t.lessons ??= { bo: {} };
    for (let r of Object.keys(Lt)) t.lessons[r] ??= { ...MS[r] };
    t.containers ??= {};
  }
  var yt = (e, t, r = e.controlId || "bo") => e.d.lessons?.[r]?.[t] || 0;
  function Nc(e, t = e.controlId || "bo") {
    return yl(t === "bo" ? e.d.creator?.points : void 0, e.d.lessons?.[t], t === (e.controlId || "bo") ? e.rank("run") : 0);
  }
  var S9 = (e, t) => t === e.controlId ? e.d.kit : e.d.personal?.[t]?.kit;
  function Pn(e, t, r = e.controlId) {
    let i = S9(e, r);
    return i?.items.find((n) => !n.stored && n.id === i.wear[t] && n.hp > 0);
  }
  var o7 = (e) => Object.fromEntries(Object.keys(Cc).map((t) => [t, Pn(e, t)?.k])), h9 = (e) => xr.stackSlots(e, 12), As = (e) => Object.keys(He).reduce((t, r) => t + (e.bag[r] || 0), 0), fd = (e) => Hp(e, e.bag, e.d.kit);
  function wl(e) {
    let t = e.d.kit;
    return dd(e) + Object.keys(He).reduce((r, i) => r + (e.bag[i] || 0) * Yr(i), t.ammo) + t.items.reduce((r, i) => r + (i.stored ? 0 : Yr(i.k)), 0);
  }
  function kl(e) {
    let t = e.d, r = 150 + 15 * Nc(e).strength + 20 * e.rank("haul") + 10 * Vd(e, "haul");
    return Math.floor(r * (0.6 + 0.4 * Math.min(1, t.stamina / 55)) * (t.hunger < 10 ? 0.9 : 1) * (t.thirst < 10 ? 0.9 : 1));
  }
  var cu = (e, t = e.controlId) => Object.values((t === e.controlId ? e.outfit : e.personOutfit(t)) || {}).reduce((r, i) => r + (Qe[i]?.guard || 0), 0), Ei = (e) => Math.max(0.74, 1 + Object.values(e.outfit).reduce((t, r) => t + (Qe[r]?.effort || 0), 0) / 100 + 0.22 * wl(e) / kl(e) - 0.02 * (Nc(e).endurance - 6)), E9 = (e) => ({ slots: fd(e), mass: wl(e), maxSlots: e.capacity, maxMass: kl(e) }), A9 = (e, t) => ({ held: t === "ammo" ? e.d.kit.ammo : e.bag[t] || 0, stackSize: gl(e, t), unitMass: Yr(t) }), Oo = (e, t, r) => xr.acceptedUnits(E9(e), A9(e, t), r);
  function wt(e, t) {
    let r = Object.entries(t).map(([n, o]) => ({ ...A9(e, n), delta: o })), { reason: i } = xr.previewCapacity(E9(e), r);
    return i === "insufficient" ? "背包物资不足" : i === "slots" ? "背包格数不足" : i === "mass" ? "超过当前负重上限" : "";
  }
  function C0(e, t, r) {
    let i = e.d.kit, n = i.items.find((a) => a.id === r);
    if (!n) return "物品不在背包中";
    let o = Qe[n.k], s = o.slot, l = () => {
      i.wear[s] === r && delete i.wear[s];
    };
    if (t === "wear") return n.stored || !n.hp ? "这件装备当前不可穿戴" : i.wear[s] === r ? (l(), "已卸下" + o.name) : (o.both && delete i.wear.off, s === "off" && Qe[Pn(e, "main")?.k]?.both && delete i.wear.main, i.wear[s] = r, "已装备" + o.name);
    if (!e.isHome) return "请先回营";
    if (t === "recycle" && n.hp <= 0) return l(), i.items.splice(i.items.indexOf(n), 1), e.stock.parts = (e.stock.parts || 0) + 1, "回收零件 ×1";
    if (t !== "store") return "";
    if (e.d.sandbox) return "请走到储物柜前存取装备";
    if (n.stored) {
      let a = wt(e, { [n.k]: 1 });
      if (a) return a;
    }
    return l(), n.stored = !n.stored, n.stored ? "已存入装备柜" : "已放入背包";
  }
  function O9(e, t) {
    let r = e.d.kit;
    if (e.d.sandbox) return "请走到储物柜前存取物品";
    if (!e.isHome) return "请先回营";
    if (t) return r.reserve += r.ammo, r.ammo = 0, "已存入装备柜";
    let i = Oo(e, "ammo", Math.min(12, r.reserve));
    return i ? (r.reserve -= i, r.ammo += i, "已取出 " + i + " 枚") : "背包过重、已满或没有库存";
  }
  function zm(e, t, r) {
    let i = t?.items[r];
    if (!i || i.n <= 0) return "这里已经搜过了";
    let { k: n } = i, o = e.d.kit, s = Qe[n], l = e.vault && Object.hasOwn(He, n), a = i.n;
    if (!l && (a = Oo(e, n, a), !a)) return wt(e, { [n]: i.n }) + "，物品留在原处";
    if (s) a = 1, o.items.push({ id: "e" + o.next++, k: n, hp: s.life, stored: false });
    else if (n === "ammo") o.ammo += a;
    else if (Object.hasOwn(He, n)) {
      if (l) e.stock[n] = (e.stock[n] || 0) + a;
      else if (!e.trade({ resources: { [n]: a } }, "室内搜集 · " + He[n])) return "收取失败，请重试";
    } else return "未知物品";
    return i.n -= a, i.n || t.items.splice(r, 1), t.counted || (t.counted = true, e.d.gathered++), (l ? "入库 " : "拾取 ") + Er(n) + " ×" + a + (i.n ? "，剩余留在原处" : "");
  }
  function T9(e, t, r = e.controlId) {
    let i = Pn(e, t, r);
    if (i && --i.hp <= 0) {
      delete S9(e, r).wear[t];
      let n = r === e.controlId ? "" : ot(r, e) + " · ";
      e.notify(n + Qe[i.k].name + " 耐久耗尽，已自动卸下", "story");
    }
  }
  function k0(e, t = e.controlId) {
    let r = 6 * (1 - cu(e, t) / 100);
    for (let i of ["off", "body", "feet"]) T9(e, i, t);
    return r;
  }
  function qm(e) {
    let t = Qe[Pn(e, "main")?.k], r = !!t?.ranged && e.d.kit.ammo > 0, i = r ? "aim" : "melee", n = yt(e, i) + (e.isHome ? Vd(e, i) * 0.5 : 0);
    return { ranged: r, swing: !!t?.ranged && !r, level: n, accuracy: r ? Math.min(0.98, 0.66 + n * 0.056) : 1, critChance: r ? Math.min(0.56, 0.055 + n * 0.086) : 0 };
  }
  function s7(e, t = e.p, r = e.d.enemies, i = null, n = () => true) {
    let o = e.d, s = o.kit, l = Pn(e, "main"), a = Qe[l?.k], { level: c, accuracy: u, critChance: d, ranged: f, swing: y } = qm(e), g = Math.max(4, Math.ceil(((a?.light ? 6 : 9) - (f ? 0 : yt(e, "melee") * 0.8)) * Ei(e)));
    if (o.stamina < g) return "体力不足，休息或补充食物和水";
    let M = f ? 9 : y ? 1.7 : a ? a.both ? 2.3 : 1.88 : 1.44, p = r.filter((N) => N.hp > 0 && (!i || N === i) && Se(t, N) <= M && n(N)).sort((N, O) => Se(t, N) - Se(t, O));
    if (p.splice(1), !p.length) return f ? "射程内没有可见目标" : (y ? "挥击" : "近击") + "范围 " + M + " 格 · 请靠近可见目标";
    e.cancelMotion(), e.hot = f ? 0.82 - 0.07 * yt(e, "aim") : 0.53, o.stamina -= g, t.swing = 0.32;
    let m = p[0], T = m.x - t.x, A = m.y - t.y;
    t.facing = Math.atan2((T + A) * 0.5, T - A), f && s.ammo--, l && T9(e, "main");
    let S = f && e.random() > u, V = f && !S && e.random() < d, $ = a ? (y ? 2.4 : a.power * (f ? 1.55 : 1.45)) + 0.45 * c : 0.72 + 0.12 * c;
    return { targets: p, power: $, ranged: f, swing: y, miss: S, critical: V };
  }
  function a7(e, t) {
    return e.d.stamina + 1e-4 < t ? false : (e.d.stamina = Math.max(0, e.d.stamina - t), true);
  }
  function ha(e, t, r) {
    let i = r === "repair", n = i ? 13 : r === "upgrade" ? 18 : 8 + (Ge[t]?.[4] || 1) * 3, o = i ? "repair" : "build";
    return Math.ceil(n * Ei(e) * (1 - 0.1 * yt(e, o) - 0.035 * Vd(e, o)));
  }
  function N0(e, t, r = e.controlId || "bo") {
    let i = e.d, n = e.personNeeds(r), o = yt(e, t, r);
    if (!e.isHome || !e.has("shelter")) return "请回营并确保避难所完好";
    if (!Object.hasOwn(ci, t) || !n || !e.people.includes(r) || e.unavailable(r)) return "无法安排训练";
    if (i.lesson) return "已有训练进行中";
    if (o >= 5) return "已经满级";
    if (e.site.jobs.some((l) => l.worker === r) || e.d.crews?.some((l) => l.team.includes(r))) return "居民正在工作";
    let s = du(e, t, r);
    return n.hunger < 18 || n.thirst < 18 ? "先补充食物和饮水" : n.stamina < s ? "体力不足，先吃饭、喝水或休息" : e.danger && !i.inside ? "先脱离危险" : (r === e.controlId && (e.abortAction?.(), e.cancelMotion(), Ot(e)), n.stamina -= s, n.hunger = Math.max(0, n.hunger - 5), n.thirst = Math.max(0, n.thirst - 7), i.lesson = { k: t, id: r, time: 0, duration: (6 + o * 3) / t1(e, r, t) }, e.started = true, e.notify("开始" + ci[t][0] + "训练", "story"), "");
  }
  function du(e, t, r = e.controlId || "bo") {
    return Math.ceil((ci[t][2] + yt(e, t, r) * 3) * (r === e.controlId ? Ei(e) : 1));
  }
  function l7(e, t) {
    let r = e.d, i = r.lesson;
    if (!i) return;
    let n = i.id === e.controlId;
    if (!e.has("shelter") || (n ? !e.isHome : !e.people.includes(i.id))) {
      r.lesson = null, e.notify("训练中断，营地条件发生变化", "story");
      return;
    }
    if (i.time += t, i.time < i.duration) return;
    let o = r.lessons[i.id], s = o[i.k] = Math.min(5, (o[i.k] || 0) + 1);
    e.log(ot(i.id, e) + " · " + ci[i.k][0] + "提升至 " + s + " 级"), r.lesson = null;
  }
  var Vd = (e, t) => Math.max(0, ...e.people.filter((r) => r !== e.controlId && !e.unavailable(r)).map((r) => yt(e, t, r)));
  var Zm = (e) => e?.kind === "wall" && !e.plan && (e.level || 1) === 1, Um = (e, t) => e.atHome ? e.atHome(t) : il(t), SS = { repair: "维修", upgrade: "升级", stack: "吊装", build: "施工" };
  function an(e, t, r, i, n = 4) {
    if (!t || !(r > 0) || !(n > 0)) return;
    let o = e.d.noises ??= [], s = t === e.p && e.d.sandbox && e.d.inside?.id || null, l = e.d.senses?.[e.controlId];
    l && (t === e.p || t.id && t.id === e.d.inside?.id) && (l.quiet = 0);
    let a = Ft(s && e.byId.get(s) || t), c = s && e.d.inside, u = c ? { x: c.x, y: c.y, floor: c.floor, radius: r } : null;
    s && (r = Math.round(r * Ha(e, s) * 10) / 10);
    let d = o.find((y) => y.label === i && y.inside === s && y.local?.floor === u?.floor && Se(y, a) < 0.8), f = { ...a, radius: r, label: i, inside: s, local: u, type: "sound", until: e.d.time + n };
    d ? Object.assign(d, f) : (o.push(f), o.length > 20 && o.shift());
  }
  function bd(e) {
    let t = e.d, r = (t.noises || []).filter((s) => s.until > t.time);
    K8(e, r);
    function i(s, l, a, c = null) {
      s && (t.sandbox && s === e.p && t.inside && (c = t.inside.id, s = e.byId.get(c) || s, l = Math.round(l * Ha(e, c) * 10) / 10), r.push({ ...Ft(s), radius: l, label: a, type: "sound", inside: c }));
    }
    function n(s, l) {
      if (!s || s.collapsed || s.hp <= 0) return;
      let a = (l?.pieces || []).filter((c) => !c.packed && (c.type === "fridge" || c.type === "tv" && c.on));
      if (a.length) {
        let c = a.reduce((u, d) => u + (d.type === "fridge" ? 2 : 4), 0);
        i(s, Math.min(32, 3 + c), "家电 ×" + a.length, s.id);
      }
    }
    n(e.core, t.furniture);
    for (let s of Object.values(t.personalHomes || {})) n(e.byId.get(s.id), s.furniture);
    for (let s of Object.values(t.inheritedHomes || {})) n(e.byId.get(s.id), s.furniture);
    for (let s of t.crews || []) s.working > 0 && i(e.byId.get(s.id), (s.op === "stack" ? 10 : 6) + s.working, (SS[s.op] || "施工") + " · " + s.working + " 人");
    for (let s of e.site.jobs) {
      let l = e.personPos(s.worker);
      if (l?.working && (s.type === "build" && s.building && Ve(l, s.building) < 1.7 && i(l, 8, "施工"), s.type === "produce")) {
        let a = e.byId.get(s.station);
        a && e.active(a) && Ve(l, a) < 1.7 && i(a, a.kind === "workshop" ? 10 : 5, "生产");
      }
    }
    if (t.entryWork?.working) i(e.p, t.entryWork.op.startsWith("pry") ? 12 : 8, t.entryWork.op.startsWith("pry") ? "破拆" : "房屋维修");
    else if (t.manualJob?.working) i(e.p, t.manualJob.op === "build" ? 8 : 10, t.manualJob.op === "build" ? "施工" : "拆卸");
    else if (t.farmWork && !t.farmWork.walking) i(e.p, 5, t.farmWork.label || "农牧");
    else if (t.inside?.decorWork && !t.inside.path?.length && t.inside.decorWork.op !== "rest") i(e.p, 8, "家具施工");
    else if (e.work) {
      let s = e.byId.get(e.work.id);
      e.work.op === "vehicle:mend" ? i(e.p, 10, "检修") : s && ["tree", "scrap", "rock", "car", "cargo", "lampPost"].includes(s.kind) && i(e.p, 7, "采集");
    }
    t.ride && e.p.moving && i(e.p, t.ride === "kayak" ? 4 : 16, t.ride === "kayak" ? "划船" : "引擎");
    let o = Ss(e);
    if (o.noise !== 1 || o.scent !== 1) for (let s = 0; s < r.length; s++) {
      let l = r[s];
      r[s] = { ...l, radius: l.radius * (l.type === "scent" ? o.scent : o.noise) };
    }
    return r.sort((s, l) => l.radius - s.radius);
  }
  var j9 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]], C9 = /* @__PURE__ */ new WeakMap(), Gm = 88;
  function ES(e, t) {
    let r = e.nav, i = C9.get(e);
    (!i || i.revision !== e.revision || i.nav !== r) && (i = { revision: e.revision, nav: r, data: /* @__PURE__ */ new Map() }, C9.set(e, i));
    let n = Ye(t.x, t.y);
    if (i.data.has(n)) return i.data.get(n);
    let o = new Uint8Array(9216).fill(255), s = new Int16Array(9216).fill(-1), l = Array.from({ length: Gm + 1 }, () => []), a = r.solid[n];
    function c(d, f) {
      if (!r.free(d, f)) return;
      let y = Ye(d, f);
      o[y] = 0, l[0].push(y), s[y] = y;
    }
    if (a) for (let d = a.y - 1; d <= a.y + fr(a); d++) for (let f = a.x - 1; f <= a.x + ur(a); f++) c(f, d);
    else c(Math.round(t.x), Math.round(t.y));
    for (let d = 0; d < Gm; d++) for (let f of l[d]) {
      if (o[f] !== d) continue;
      let y = f % 96, g = Math.floor(f / 96);
      for (let [M, p] of j9) {
        let m = y + M, T = g + p, A = d + (M && p ? 3 : 2);
        if (!en(m, T)) continue;
        if (r.free(m, T)) {
          if (M && p && (!r.free(m, g) || !r.free(y, T))) continue;
        } else {
          if (M && p || !Zm(r.solid[Ye(m, T)]) || !r.free(m + M, T + p)) continue;
          m += M, T += p, A = d + 15;
        }
        let S = Ye(m, T);
        A > Gm || A >= o[S] || (s[S] = f, o[S] = A, l[A].push(S));
      }
    }
    i.data.size >= 10 && i.data.delete(i.data.keys().next().value);
    let u = { next: s, costs: o };
    return i.data.set(n, u), u;
  }
  function N9(e, t, r, i) {
    let { next: n, costs: o } = ES(e, r), s = Ye(t.x, t.y);
    if (n[s] < 0) return null;
    let l = [], a = ts(s);
    if (i && n[s] !== s && i.has(n[s])) {
      let c = o[s], u = null;
      for (let [d, f] of j9) {
        let y = a.x + d, g = a.y + f, M = Ye(y, g);
        !e.nav.free(y, g) || i.has(M) || o[M] > c || d && f && (!e.nav.free(a.x, g) || !e.nav.free(y, a.y)) || (u = { x: y, y: g }, c = o[M]);
      }
      return u ? [u] : [];
    }
    for (; n[s] !== s; ) {
      let c = n[s], u = ts(c);
      (Math.abs(s - c) === 2 || Math.abs(s - c) === 192) && (u.fence = (s + c) / 2), l.push(u), s = c;
    }
    return Se(a, t) > 1e-3 && (l[0]?.fence != null || !l.length) && l.unshift(a), l;
  }
  function R9(e, t, r, i) {
    let n = t.path?.[0], o = t.vault;
    if (!o && n?.fence == null) return false;
    let s = e.nav.solid[n?.fence];
    if (t.moving = false, !Zm(s) || !e.nav.free(n.x, n.y) || i?.has(Ye(n.x, n.y)) || o && o.id !== s.id || Se(t, s) > 1.12) return delete t.vault, t.wait = 0, t.path = [], true;
    if (!o) {
      t.vault = { time: 0, span: e.night ? 1.45 : 2.15, id: s.id };
      let l = n.x - t.x, a = n.y - t.y;
      t.facing = Math.atan2((l + a) * 0.5, l - a), e.pending.push({ kind: "hit", text: "翻越路障", where: ts(n.fence) });
    }
    return i?.add(Ye(n.x, n.y)), t.vault.time += r, t.vault.time >= t.vault.span && (t.x = n.x, t.y = n.y, t.path.shift(), t.wait = 0, t.cd = Math.max(0.45, t.cd), delete t.vault), true;
  }
  function xa(e, t, r) {
    let i = r.x - t.x, n = r.y - t.y, o = Math.ceil(Math.max(Math.abs(i), Math.abs(n)) * 3), s = e.nav.solid[Ye(r.x, r.y)], l, a = 0;
    for (let c = 1; c < o; c++) {
      let u = e.nav.solid[Ye(t.x + c * i / o, t.y + c * n / o)];
      u && u !== l && u !== s && !Zm(u) && !["herb", "file", "survivor", "lampPost", "barrel", "rock", "tree", "crate", "scrap", "cache"].includes(u.kind) && a++, l = u;
    }
    return a;
  }
  function Al(e, t, r) {
    let i = r.x - t.x, n = r.y - t.y, o = i * i + n * n;
    if (o > r.radius * r.radius) return -1;
    let s = e.d.sandbox ? xa(e, t, r) : 0;
    return r.type === "scent" && s ? -1 : r.radius - Math.sqrt(o) - 3 * s;
  }
  function AS(e, t) {
    let r = e.d, i = r.inside && e.byId.get(r.inside.id), n = r.senses?.[e.controlId]?.quiet || 0;
    if (!i || n < 4 || Ve(t, i) > 7 || e.random() > Math.min(0.8, (n - 3) * 0.035)) return false;
    let o = Ft(i), s = Math.atan2(t.y - o.y, t.x - o.x);
    for (let l = 0; l < 5; l++) {
      let a = s + (e.random() - 0.5) * 2.6, c = { x: Math.round(t.x + 5 * Math.cos(a)), y: Math.round(t.y + 5 * Math.sin(a)) };
      if (!e.nav.free(c.x, c.y) || Ve(c, i) < Ve(t, i) + 1) continue;
      let u = e.nav.route(t, c, 0, 260);
      if (u?.length) return t.path = u, t.target = "", t.raid = false, t.wait = 3, delete t.heard, true;
    }
    return false;
  }
  function OS(e, t, r, i, n) {
    let o = e.d, s = !o.sandbox && i < (e.night ? 9 : 4.4), l = e.core, a = 0, c = null, u = 0, d = [];
    for (let p of r) {
      let m = Al(e, t, p);
      m >= 0 && (d.push({ s: p, signal: m }), u += m);
    }
    for (let p of d) {
      let m = p.s, T = p.signal;
      if (o.sandbox) for (let A of d) A !== p && (T += Math.min(A.signal, Math.max(0, Al(e, m, A.s))));
      T >= a && (a = T, c = m);
    }
    if (c) t.heard = { x: c.x, y: c.y, until: o.time + Math.min(9, 2 + c.radius * 0.32 + (o.sandbox ? u * 0.08 : 0)) };
    else {
      if (o.sandbox && AS(e, t)) return;
      t.heard && (t.heard.until <= o.time || Se(t, t.heard) < 1.2) && delete t.heard;
    }
    let f = null;
    s ? f = e.p : t.heard ? f = t.heard : t.raid && !o.sandbox && (f = l?.hp > 0 ? l : e.p);
    let y = f && e.nav.solid[Ye(f.x, f.y)], g = y?.hp > 0 && (!o.sandbox || y.base || Ge[y.kind]) ? y : f?.hp > 0 ? f : null;
    if (f) {
      let p = N9(e, t, f, n);
      if (p) {
        t.path = p, t.target = g?.id || (f === e.p ? "player" : "sound");
        return;
      }
    }
    let M = e.buildings.reduce((p, m) => m.hp > 0 && !(o.sandbox && m.base) && (!p || Ve(t, m) < Ve(t, p)) ? m : p, null);
    if (M && (f || !o.sandbox && Ve(t, M) < 4.4)) {
      let p = N9(e, t, M, n);
      if (p) {
        t.target = M.id, t.path = p;
        return;
      }
    }
    if (!t.path?.length || t.target) {
      t.target = "", t.wait += 1 + e.random() * 3, t.path = [];
      let p = { x: Math.round(t.x + e.random() * 6 - 3), y: Math.round(t.y + e.random() * 6 - 3) };
      e.nav.free(p.x, p.y) && (t.path = e.nav.route(t, p, 0, 65) || []);
    }
  }
  function TS(e, t) {
    let r = e.d;
    if (!r.sandbox || r.time < (r.nextDrift ?? 12)) return;
    let i = t.find((a) => a.radius >= 8 && Se(a, e.p) < 12);
    r.nextDrift = r.time + (i ? 3 : e.night ? 5 : 9);
    let n = r.enemies.filter((a) => Se(e.p, a) < 22).length, o = (e.night ? 10 : 5) + (i ? Math.min(10, Math.floor(i.radius / 2)) : 0), s = e.night ? 84 : 72;
    if (n >= o) return;
    let l = r.enemies.length >= s ? r.enemies.findIndex((a) => !a.raid && !a.heard && !a.vault && !Um(e, a) && Se(a, e.p) > 30) : -1;
    if (!(r.enemies.length >= s && l < 0)) {
      for (let a = 0; a < 40; a++) {
        let c = e.random() * Math.PI * 2, u = i ? Math.max(13, Math.min(20, i.radius - 1)) : 18 + 3 * e.random(), d = i || e.p, f = Math.round(d.x + u * Math.cos(c)), y = Math.round(d.y + u * Math.sin(c)), g = { x: f, y };
        if (Se(e.p, g) < 12 || !e.nav.free(f, y) || Um(e, g) || r.enemies.some((m) => Se(m, g) < 1.4) || Object.values(r.workers).some((m) => Se(m, g) < 9)) continue;
        l >= 0 && r.enemies.splice(l, 1);
        let M = Math.floor(e.random() * 99999), p = 12 + M % 5;
        r.enemies.push({ x: f, y, path: [], moving: false, facing: c + Math.PI, seed: M, raid: false, stun: 0, wait: 0.4, cd: 0, hp: p, maxHp: p });
        return;
      }
      l < 0 && e.spawn(false);
    }
  }
  function CS(e, t) {
    let r = e.d, i = e.personPos(t);
    if (!i || e.unavailable(t) || i.evadeCheck > r.time) return;
    i.evadeCheck = r.time + 0.45;
    let n = r.enemies.filter((l) => l.hp > 0 && Se(l, i) < 3.7 && !xa(e, l, i));
    if (!n.length) return;
    let o = ka(e.nav, i, n);
    if (!o.length) return;
    let s = Xt(e, t) || r.lesson?.id === t;
    r.lesson?.id === t && (r.lesson = null), s && e.notify("同伴遇到丧尸，暂停工作避险", "story", i), i.path = o, i.working = false, i.wait = o.length / 2.1 + 0.1, i.evadeUntil = r.time + i.wait;
  }
  function NS(e, t) {
    let r = e.d.personal?.[t]?.kit, i = Object.values(e.personOutfit(t) || {}).reduce((n, o) => n + (Qe[o]?.guard || 0), 0);
    if (wa(e, t), r) for (let n of ["off", "body", "feet"]) {
      let o = r.items.find((s) => s.id === r.wear[n] && !s.stored && s.hp > 0);
      o && --o.hp === 0 && (delete r.wear[n], e.notify(ot(t, e) + " · " + Qe[o.k].name + " 耐久耗尽，已自动卸下", "story"));
    }
    return 6 * (1 - i / 100);
  }
  function c7(e, t) {
    let { d: r, p: i } = e;
    r.noises?.length && (r.noises = r.noises.filter((d) => d.until > r.time));
    let n = bd(e), o = e.buildings.filter((d) => d.kind === "watch" && e.active(d)), s = e.night ? e.buildings.filter((d) => d.kind === "lamp" && e.active(d)) : [], l = e.night ? 1.74 : 0.92, a = r.sandbox ? new Set(r.enemies.map((d) => Ye(d.x, d.y))) : null, c = r.sandbox ? e.people.filter((d) => d !== e.controlId) : [], u = r.cityVersion ? Object.values(r.society.persons).filter((d) => d.walk && !d.joined && !d.dead && !d.atHome && e.byId.has(d.walk.oid) && !c.includes(d.id) && d.id !== e.controlId) : [];
    if (r.cityVersion) for (let d of c) CS(e, d);
    for (let d of r.enemies) {
      if (d.hp <= 0) continue;
      if (r.sandbox && d.raid && !e.night && (d.raid = false, d.wait = 0, d.path = [], d.target = ""), d.stun = (d.stun || 0) - t, d.cd = (d.cd || 0) - t, d.wait = (d.wait || 0) - t, d.stun > 0) {
        d.moving = false, d.vault && (delete d.vault, d.path = [], d.wait = 0);
        continue;
      }
      if (d.vault && R9(e, d, t, a)) continue;
      let f = r.swimming || r.ride === "kayak", y = !r.sandbox || f && n.some((S) => (S.person === e.controlId || S.label === "划船") && Al(e, d, S) >= 0);
      if (O6(e, d, t, y)) continue;
      let g = r.inside ? 1 / 0 : Se(d, i), M = !d.heard && n.some((S) => Al(e, d, S) >= 0);
      if (Se(d, i) > 21 && !d.raid && !Um(e, d) && !d.heard && !M && !c.some((S) => e.personPos(S) && Se(d, e.personPos(S)) < 1.11) && !u.some((S) => !S.dead && Se(d, S.walk) < 1.08)) {
        d.moving = false;
        continue;
      }
      if (M && (d.wait = 0), d.wait <= 0) {
        d.wait = (e.night ? 0.42 : 0.65) + e.random() * 0.51;
        let S = o.find((V) => Ve(d, V) < 5 + V.level);
        if ((S || s.some((V) => Ve(d, V) < 4)) && (S || e.random() < 0.34) && (d.hp -= S ? 2 + S.level : 1, d.stun = 0.45, d.hp <= 0)) {
          r.repelled++, e.notify("防线驱离丧尸", "gain", d);
          continue;
        }
        OS(e, d, n, g, a);
      }
      let p = d.target && e.byId.get(d.target), m, T, A = g < 1.11 && !xa(e, d, i) ? g : 1 / 0;
      for (let S of c) {
        let V = e.personPos(S), $ = V ? Se(d, V) : 1 / 0;
        $ < 1.11 && $ < A && !xa(e, d, V) && (m = S, A = $);
      }
      for (let S of u) {
        let V = Se(d, S.walk);
        !S.dead && V < 1.08 && V < A && !xa(e, d, S.walk) && (T = S, A = V);
      }
      if (T) d.moving = false, Wl(e, T, d, sn);
      else if (!m && A !== 1 / 0) {
        if (d.moving = false, d.cd <= 0) {
          let S = r.fleet[r.ride];
          if (d.cd = 1.8, S?.hp > 0) {
            S.hp = Math.max(0, S.hp - 4), e.pending.push({ kind: "hurt", text: "车辆 −4", where: { x: i.x, y: i.y } });
            continue;
          }
          r.sandbox ? wa(e, e.controlId) : r.infect = Math.min(100, r.infect + 4);
          let V = k0(e);
          e.hp -= V, e.flash = 0.4, e.pending.push({ kind: "hurt", text: "受伤 −" + V.toFixed(1), where: { x: i.x, y: i.y } });
        }
      } else if (m) {
        if (d.moving = false, d.cd <= 0) {
          d.cd = 1.8;
          let S = e.personPos(m), V = NS(e, m);
          ib(e, m, V), e.pending.push({ kind: "hurt", text: "受伤 −" + V.toFixed(1), where: { x: S.x, y: S.y } });
        }
      } else if (p && p.hp > 0 && Ve(d, p) <= 1.48) {
        if (d.moving = false, d.cd <= 0) {
          let S = p.id === e.core?.id, V = S ? Ls(e) : 0, $ = S && r.sandbox ? 2 : Math.round(7 * (1 - V));
          d.cd = S && r.sandbox ? 2.6 / (1 - V) : 2.6, p.hp = Math.max(0, p.hp - $);
          let N = Ge[p.kind]?.[0] || "基地";
          p.hp ? r.time - (e.lastAlert ?? -20) > 10 && (e.notify("营地受袭 · " + N + " 耐久降低", "story"), e.lastAlert = r.time) : (e.disable(p), e.notify(N + " 已停用，请维修", "story"), d.wait = 0);
        }
      } else if (!R9(e, d, t, a)) {
        if (a && d.path?.length) {
          let S = d.path[0], V = Ye(S.x, S.y);
          if (V !== Ye(d.x, d.y) && a.has(V)) {
            d.moving = false;
            continue;
          }
          a.add(V);
        }
        _t(e.nav, d, t, l);
      }
    }
    r.enemies = r.enemies.filter((d) => d.hp > 0), TS(e, n);
  }
