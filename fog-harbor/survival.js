  function xx(e, t, r, i) {
    if (r.path.length) {
      _t(e.nav, r, i, r.species === "cow" ? 0.66 : 0.94);
      return;
    }
    if (r.moving = false, r.wait -= i, !(r.wait > 0)) {
      r.wait = 3.2 + On(t) * 5.8;
      for (let n = 0; n < 6; n++) {
        let o = Math.round(r.x + On(t) * 5 - 2.5), s = Math.round(r.y + On(t) * 5 - 2.5);
        if (!af(e, o, s) || Se(r, { x: o, y: s }) < 0.8 || t.animals.some((a) => a !== r && Se(a, { x: o, y: s }) < 1.25)) continue;
        let l = e.nav.route(r, { x: o, y: s }, 0, 58);
        if (l?.length && l.length <= 5) {
          r.path = l;
          break;
        }
      }
    }
  }
  function Mx(e, t) {
    if (af(e, t.x, t.y)) return true;
    for (let r = 1; r <= 6; r++) for (let i = -r; i <= r; i++) for (let n = -r; n <= r; n++) {
      let o = Math.round(t.x) + i, s = Math.round(t.y) + n;
      if (af(e, o, s)) return Object.assign(t, { x: o, y: s, path: [], moving: false, wait: 1 }), true;
    }
    return false;
  }
  function Hb(e, t) {
    return e.buildings.filter((i) => z1(e, i)).sort((i, n) => Ve(t, i) - Ve(t, n)).find((i) => e.nav.route(t, i, 1.43));
  }
  function ch(e) {
    let t = e.d;
    return t.inside || t.swimming || t.ride ? "请先到室外陆地" : t.dead || t.panic || t.manualJob || t.entryWork || t.lesson?.id === e.controlId || t.crews?.some((r) => r.team.includes(e.controlId)) ? "人物正忙，暂时无法接近动物" : "";
  }
  function Sx(e, t, r, i) {
    let n = e.d, o = ch(e);
    if (o || n.farmWork) return i.toast(o || "已有农务进行中");
    let s = !r && Hb(e, t);
    if (!r && !s) return i.toast("没有可到达的空闲畜栏");
    let l = r ? 6 : 5;
    if (n.stamina < l) return i.toast("至少需要 " + l + " 点体力");
    let a = e.nav.route(e.p, t, 1.15);
    if (!a) return i.toast("无法走到动物身边");
    i.close(), i.begin(), e.abortAction(), e.cancelMotion(), t.path = [], t.moving = false, e.p.path = a, e.started = true, n.farmWork = { wild: true, id: t.id, op: r ? "meat" : "lead", pen: s?.id, worker: e.controlId, label: (r ? "取肉 · " : "捕捉 · ") + t.name, energy: l, seconds: r ? 5 : 3.5, walking: !!a.length, progress: 0 }, i.save(0, true);
  }
  function Fo(e, t) {
    vs(e), t && e.notify(t, "quiet");
  }
  function Lb(e, t, r, i) {
    let n = e.nav.route(r, e.p), o = e.nav.route(e.p, i, 1.43);
    return !n || !o ? false : (e.p.path = o, r.path = n.concat(o), t.returning = true, t.walking = true, t.label = "牵" + r.name + "回栏", e.p.working = false, true);
  }
  function Ex(e, t, r, i) {
    let n = Pb(e, r.id), o = e.d;
    if (!n || r.worker !== e.controlId || e.work || e.follow || ch(e)) return Fo(e, "照料中断");
    let s = e.byId.get(r.pen);
    if (r.op === "lead" && !z1(e, s)) return Fo(e, "畜栏已满或停用，动物仍在野外");
    if (r.resume) if (r.resume = false, r.returning) {
      if (!Lb(e, r, n, s)) return Fo(e, "无法返回畜栏");
    } else e.p.path = e.nav.route(e.p, n, 1.15) || [];
    if (r.returning) {
      if (n.path.length ? _t(e.nav, n, i, Math.min(4.2, 1.6 + Se(n, e.p) * 0.9)) : n.moving = false, e.p.path.length || n.path.length) return;
      if (Ve(e.p, s) > 1.75 || Ve(n, s) > 1.75) return Fo(e, "道路受阻，动物留在了原地");
      if (!D6(e, s, n.species)) return Fo(e, "没有空闲畜栏");
    } else {
      if (r.walking && e.p.path.length) return;
      if (Se(e.p, n) > 1.4 || e.p.path.length) return Fo(e, "动物离得太远");
      if (r.walking = false, e.p.working = true, r.progress = Math.min(1, r.progress + i / r.seconds), r.progress < 1) return;
      if (o.stamina < r.energy) return Fo(e, "体力不足，动物仍在野外");
      if (r.op === "lead") return Lb(e, r, n, s) ? void 0 : Fo(e, "无法返回畜栏");
      let l = on[n.species].meat;
      if (!e.addLoot({ meat: l }, { x: n.x, y: n.y, kind: n.name })) return Fo(e, "鲜肉放不下，动物仍在原处");
    }
    o.stamina = Math.max(0, o.stamina - r.energy), t.animals.splice(t.animals.indexOf(n), 1), vs(e), e.notify(r.returning ? n.name + "已入栏 · 先用鲜蔬和饮水喂养" : "得到鲜肉，可在基地烹饪", "build", e.p);
  }
  function lf(e, t) {
    let r = e.d, i = r.wildlife;
    if (!i || !r.sandbox) return;
    let n = r.farmWork?.wild ? r.farmWork : null;
    for (let o of i.animals) !Mx(e, o) || o.id === n?.id || xx(e, i, o, t);
    n && Ex(e, i, n, t), r.time >= i.next && (i.next = r.time + 12 + On(i) * 16, i.animals.length < Ix && (i.animals.filter((s) => Se(e.p, s) <= 12).length >= 3 || !Ma(e, i, null, 9, 13)) && Ma(e, i));
  }
  function Wb(e, t, r) {
    return '<article><canvas width="112" height="96" data-wild="' + e.species + '"></canvas><div><b>' + e.name + "</b><small>" + t + "</small></div><aside>" + r + "</aside></article>";
  }
  function lh(e, t, r, i) {
    if (t.show(r, '<section class="growPanel">' + i + "</section>", "半岛　/　野外动物", "widePanel"), !(typeof document > "u")) for (let n of document.querySelectorAll("#body canvas[data-wild]")) {
      let o = n.getContext("2d");
      o.translate(56, 54), o.scale(2, 2), D1(o, n.dataset.wild);
    }
  }
  function Ax(e, t) {
    let { cmd: r, wrap: i } = t, n = e.d.wildlife.animals.filter((a) => Fb(e, a)).sort((a, c) => Se(e.p, a) - Se(e.p, c)), o = "<p>鸡鸭产蛋，牛羊产奶。野外动物会四处觅食，丧尸不会追逐它们。点击地图上的动物可走近捕捉，或取肉做饭。</p>", s = n.map((a) => Wb(a, "相距 " + Se(e.p, a).toFixed(1) + " 格　·　" + Math.round(a.x) + ", " + Math.round(a.y), r("animal:" + a.id, "查看", "good"))).join(""), l = e.d.inside;
    lh(e, t, "附近动物", o + (l ? "<p>请先离开房间，到野外寻找动物。</p>" : s || "<p>附近已探索区域暂时没有动物，沿草地或林边找找。</p>") + i((l ? r("exit", "离开房间", "good") : "") + r("grow:pen", "畜栏") + r("grow:cook", "做饭")));
  }
  function Bb(e, t, r, i) {
    if (!e.d.sandbox || !e.d.wildlife) return false;
    if (t === "wildlife") return Ax(e, i), true;
    if (!["animal", "wildMeat", "wildTake", "wildLead"].includes(t)) return false;
    let n = Pb(e, r);
    if (!n || !Fb(e, n)) return i.toast("动物已走远，靠近后再试"), true;
    let { cmd: o, wrap: s } = i, l = on[n.species];
    if (t === "animal") {
      let a = Hb(e, n), c = ch(e) || (e.d.farmWork ? "请先结束当前农务" : ""), u = l.product === "egg" ? "禽蛋" : "鲜奶", d = a ? "走近后用 3.5 秒捕捉，消耗 5 体力。将它牵到畜栏后记得喂养。" : "先安家并建好有空位的畜栏，才能将它牵回。";
      lh(e, i, "野外的" + n.name, Wb(n, "相距 " + Se(e.p, n).toFixed(1) + " 格 · 每轮" + u + " ×" + l.yield, o("wildlife", "附近动物")) + "<p>" + d + "</p><p>也可以直接收取鲜肉，回到基地煮汤。" + c + "</p>" + s(o("wildLead:" + r, "捕捉并牵回", "good", !!c || !a) + o("wildMeat:" + r, "取肉 ×" + l.meat, "warn", !!c) + o("close", "离开")));
    } else t === "wildMeat" ? lh(e, i, "收取肉食", "<p>耗时 5 秒，消耗 6 体力。取走 " + l.meat + " 份鲜肉后，这只" + n.name + "会永久消失。</p>" + s(o("animal:" + r, "返回") + o("wildTake:" + r, "确认取肉", "warn", e.d.stamina < 6))) : Sx(e, n, t === "wildTake", i);
    return true;
  }
  var xi = (e) => Number.isFinite(e) && e >= 0, df = (e) => Number.isSafeInteger(e) && e >= 0 && e <= 864e13, uf = (e) => !!(e.linkWorld || e.d.pairEpoch || e.def.saveKey?.startsWith("fogharbor.pair.")), Tn = (e) => Math.max(0, e.d.time - (e.d.awayPaused || 0));
  function zb(e) {
    let t = e.d;
    t.cityVersion && (t.autoSurvive = t.autoSurvive === true, t.autoSurvive && uf(e) && Do(e), Array.isArray(t.awayLog) || (t.awayLog = []), xi(t.awayPaused) || (t.awayPaused = 0), t.autoSurvive || (t.autoAction = ""), t.autoSurvive && !t.dead && (e.started = true, Tx(e)));
  }
  function Ox(e, t) {
    let r = e.d;
    if (delete t.trip, !t.auto || r.inside || r.ride || r.swimming || r.dead || !r.autoTask) return;
    let i = e.follow || e.work;
    !((r.autoTask.escape || r.autoTask.scout) && e.p.path?.length) && !(i && r.autoTask.id === i.id) || (t.trip = { x: e.p.x, y: e.p.y, path: (e.p.path || []).map(({ x: n, y: o }) => ({ x: n, y: o })), moving: !!e.p.moving, ...i ? { id: i.id, op: i.op, ...e.work ? { t: e.work.t, duration: e.work.duration } : {} } : {} });
  }
  function Tx(e) {
    let t = e.d, r = t.awayClock, i = r?.trip;
    if (!i || r.v !== 1 || !r.auto || r.at !== t.time || r.id !== e.controlId || t.inside || t.ride || t.swimming || !t.autoTask || i.x !== e.p.x || i.y !== e.p.y || !Array.isArray(i.path) || i.path.length > 4096) return;
    let n = e.p;
    for (let o of i.path) {
      if (!Number.isInteger(o?.x) || !Number.isInteger(o?.y) || !e.nav.free(o.x, o.y) || Se(o, n) > 2.5) return;
      n = o;
    }
    if (i.id) {
      let o = e.byId.get(i.id);
      if (!o || t.autoTask.id !== i.id || o.collapsed || t.removed[i.id] || (i.op === "enter" ? !ar(o) || !Si(e, o) : i.op !== "auto" || !["crate", "cache", "barrel"].includes(o.kind) || t.gone[i.id])) return;
      if (i.duration !== void 0) {
        if (!xi(i.t) || !xi(i.duration) || i.t >= i.duration || i.duration > 30 || i.path.length) return;
        e.work = { id: i.id, op: i.op, t: i.t, duration: i.duration };
      } else e.follow = { id: i.id, op: i.op };
    } else if (!t.autoTask.escape && !t.autoTask.scout) return;
    e.p.path = i.path.map(({ x: o, y: s }) => ({ x: o, y: s })), e.p.moving = !!i.moving, delete r.trip;
  }
  function ff(e, t = Date.now()) {
    let r = e.d;
    !r.cityVersion || !df(t) || e.awayRunning || (r.awayAt = df(r.awayAt) ? Math.max(r.awayAt, t) : t);
  }
  function qb(e) {
    let t = e.d, r = t.autoTask;
    r && (r.room && t.inside?.id === r.room && t.inside.floor === r.floor && (t.inside.focus === r.spot || t.inside.rest?.auto && t.inside.rest.spot === r.spot || r.want === "rest" && t.inside.decorWork?.id === r.spot) ? Ot(e) : !r.room && (e.follow?.id === r.id || e.work?.id === r.id || r.escape || r.scout) && e.cancelMotion(), delete t.autoTask);
  }
  function Do(e) {
    let t = e.d;
    return t.autoSurvive ? (qb(e), delete t.awayClock, t.autoSurvive = false, t.autoAction = "", delete t.autoNext, delete t.autoExit, delete t.autoWatchAt, true) : false;
  }
  function fh(e, t) {
    let r = e.d;
    return !r.cityVersion || r.dead ? false : t ? uf(e) ? false : (r.inside?.rest && Ot(e), r.autoSurvive || delete r.awayClock, r.autoSurvive = true, r.autoAction = "观察周围", r.autoNext = 0, e.started = true, true) : Do(e);
  }
  function fogTakeSupply(game, key) {
    if (m9(game)) return false;
    if (game.d.sandbox && _m(game.bag[key])) {
      game.bag[key]--;
      return true;
    }
    return game.payMaterials({ [key]: 1 });
  }
  function Cx(game) {
    const d = game.d, id2 = game.controlId;
    if (m9(game)) return "";
    const has = (key) => game.materialCount(key) > 0;
    const bitten = d.bites?.[id2]?.end > d.time;
    if (bitten) {
      if (!has("serum")) eh(game);
      if (has("serum")) {
        th(game, id2);
        if (!d.bites[id2]) return "使用血清";
      }
    }
    if (game.hp < 55 && game.materialCount("meds") > (bitten && game.hp >= 25 ? 1 : 0)) {
      game.use("meds", "auto");
      return "处理伤势";
    }
    const needEnergy = bitten && d.stamina < X2(game) && game.canCraft(vb);
    if ((d.thirst < 55 || needEnergy) && has("water")) {
      game.use("water", "auto");
      return "补充饮水";
    }
    if (d.hunger < 58 || needEnergy) {
      const food = has("food") ? "food" : has("grain") ? "grain" : null;
      if (food) {
        game.use(food, "auto");
        return "补充食物";
      }
    }
    return "";
  }
  function Vb(game) {
    const d = game.d, missing = /* @__PURE__ */ new Set(), count = (key) => game.materialCount(key);
    if (d.bites?.[game.controlId]?.end > d.time && !count("serum")) {
      const inputs = Object.keys(vb).filter((k) => count(k) < vb[k]);
      if (inputs.length) {
        missing.add("serum");
        for (const key of inputs) missing.add(key);
      }
    }
    if (d.thirst < 72 && !count("water")) missing.add("water");
    if (d.hunger < 70 && !count("food") && !count("grain")) {
      missing.add("food");
      missing.add("grain");
    }
    if (game.hp < 65 && !count("meds")) missing.add("meds");
    return [...missing];
  }
  function Gb(e) {
    let t = [];
    return e.materialCount("water") < 4 && t.push("water"), e.materialCount("food") + e.materialCount("grain") < 4 && t.push("food", "grain"), e.materialCount("meds") < 2 && t.push("meds"), t;
  }
  function cf(e, t, r, i) {
    let n = e.d;
    return Ht(e, { spot: t }) ? (n.autoTask = { room: n.inside.id, floor: n.inside.floor, spot: t, want: i, action: r }, n.autoAction = r, true) : false;
  }
  function Nx(e, t) {
    let r = e.d, { p: i, bounds: n } = t;
    if (r.stamina < 70) {
      r.autoAction = "停步恢复体力";
      return;
    }
    let o = ki(t), s = { x: t.door.x, y: t.door.y - 1 }, l = [];
    Se(i, s) > 2 && l.push(s);
    let a = [];
    for (let c = n.x; c < n.x + n.w; c++) for (let u = n.y; u < n.y + n.h; u++) (c === n.x || c === n.x + n.w - 1 || u === n.y || u === n.y + n.h - 1) && a.push({ x: c, y: u });
    l.push(...a.sort((c, u) => Se(i, u) - Se(i, c)));
    for (let c of l) {
      if (!o.free(c.x, c.y) || !Se(c, t.door) || Se(c, i) < 1.5 || !Ht(e, c)) continue;
      let u = c === s ? "巡查出入口" : "巡查房间";
      r.autoTask = { room: t.id, floor: t.floor, spot: "", watch: true, action: u }, r.autoAction = u;
      return;
    }
    r.autoAction = "周围没有可走的巡查路线";
  }
  function Ub(e) {
    let t = e.d, r = t.autoTask, i = t.inside;
    if (!t.autoSurvive || !r || !i || i.id !== r.room || i.floor !== r.floor || i.path?.length || i.focus) return;
    if (r.watch) {
      delete t.autoTask, t.autoWatchAt = t.time + 3, t.autoAction = "停步观察室内";
      return;
    }
    if (!r.want) return;
    let n = e.pending.findIndex((d) => d.kind === "search" && d.id === r.spot);
    if (n < 0) return;
    e.pending.splice(n, 1), delete t.autoTask, t.autoNext = 0;
    let o = Xe(e)?.spots.find((d) => d.id === r.spot), s = t.containers?.[r.spot];
    if (r.want === "rest" && o?.furniture && o.type === "bed") {
      hf(e, "furnRest", o.id, { toast() {
      }, begin() {
      }, close() {
      } }), i.decorWork?.op === "rest" && (t.autoTask = r);
      return;
    }
    if (!o || !s || Jt(e, i.id) || ut(e, i.id) || Se(i, o) > 1.1) return;
    let l = s.items.findIndex((d) => d.k === r.want && !d.deposited && d.n > 0);
    if (l < 0) return;
    let a = s.items[l], c = a.n, u = Es(e, s.items, l, true);
    a.n < c && (s.counted || (s.counted = true, t.gathered++), t.autoAction = u, e.notify("托管 · " + u, "gain"));
  }
  function Zb(e, t) {
    let r = e.d.thresholds?.[t.id];
    return t.enemies.some((i) => i.hp > 0) || r && (r.hp <= 0.3 * r.max || r.door === "broken" || r.window === "broken" || Mi(e, t.id, t.floor) === "broken");
  }
  function $b(e, t, r) {
    let i = e.d, n = i.thresholds?.[t.id], o = Zb(e, t), s = Jt(e, t.id) || !!ut(e, t.id);
    if (!o && !s && !t.worksite && i.autoExit !== t.id) {
      let a = t.floor > 0 ? ph(e, t.id, t.floor) ? "window" : null : ["door", "window"].find((u) => n?.[u] === "open");
      if (a) {
        t.floor || (n[a] = "locked", n.key = true), an(e, e.byId.get(t.id), 2, "门窗开合", 1), i.autoAction = "锁好" + (a === "door" ? "大门" : "窗户");
        return;
      }
      if (!r.length) {
        if (i.stamina < 60 || i.stress > 55) {
          let u = i.stamina >= 44 && i.stress < 62, d = (y) => y.type === "sofa" ? u ? 0 : 2 : y.furniture ? -1 : 1, f = t.spots.filter((y) => y.type === "bed" || y.type === "sofa").sort((y, g) => d(y) - d(g));
          for (let y of f) if (!vd(e, y.id, true)) {
            let g = y.type === "bed" ? "在床上睡觉" : "在沙发小息";
            i.autoTask = { room: t.id, floor: t.floor, spot: y.id, action: g }, i.autoAction = t.p.rest.active ? g : "走向" + (y.type === "bed" ? "床边" : "沙发");
            return;
          }
        }
        if (i.stamina < 50) {
          i.autoAction = "停步恢复体力";
          return;
        }
        if (i.autoWatchAt > i.time) {
          i.autoAction = "停步观察室内";
          return;
        }
      }
      let c = t.spots.filter((u) => !u.furniture && !u.empty).sort((u, d) => Se(u, t.p) - Se(d, t.p));
      for (let u of r.length ? r : Gb(e)) if (!wt(e, { [u]: 1 })) {
        for (let d of c) if (i.containers[d.id]?.items.some((f) => f.k === u && f.n > 0 && !f.deposited) && cf(e, d.id, "搜寻" + He[u] + " · " + d.name, u)) return;
      }
      if (!r.length) return Nx(e, t);
      if (t.stairs.some((u) => u.id === "up") && cf(e, "up", "上楼寻找补给")) return;
    }
    i.autoExit = t.id, (i.autoVisited ??= {})[t.id] = i.time + (o ? 60 : Je);
    let l = o ? "撤离危险房间" : s ? "离开他人住宅" : t.worksite ? "离开工地" : "外出寻找补给";
    t.floor && t.stairs.some((a) => a.id === "down") && cf(e, "down", l + " · 下楼") || cf(e, "door", l) || (i.autoAction = "出口受阻");
  }
  function Yb(e, t) {
    let r = e.d, i = e.p, n = Math.atan2(i.y - t.y, i.x - t.x);
    for (let o of [0, 0.6, -0.6, 1.15, -1.15, 1.55, -1.55]) {
      let s = { x: Math.round(i.x + 5 * Math.cos(n + o)), y: Math.round(i.y + 5 * Math.sin(n + o)) };
      if (!e.nav.free(s.x, s.y) || r.enemies.some((a) => a.hp > 0 && Se(a, s) < 3)) continue;
      let l = e.nav.route(i, s, 0, 130);
      if (!(!l?.length || l.some((a) => Se(a, t) < Math.min(1.2, Se(i, t))))) return e.cancelMotion(), i.path = l, r.autoTask = { escape: true, action: "绕开丧尸" }, r.autoAction = r.autoTask.action, true;
    }
    return false;
  }
  function Rx(e) {
    let t = e.d, r = e.p, i = [];
    for (let n of [6, 3]) for (let o = 0; o < 8; o++) {
      let s = Math.round(r.x + n * Math.cos(o * Math.PI / 4)), l = Math.round(r.y + n * Math.sin(o * Math.PI / 4));
      e.nav.free(s, l) && i.push({ x: s, y: l });
    }
    i.sort((n, o) => Number(e.known(n)) - Number(e.known(o)));
    for (let n of i) {
      let o = e.nav.route(r, n, 0, 220);
      if (!(!o?.length || o.length > 10 || o.some((s) => t.enemies.some((l) => l.hp > 0 && Se(s, l) < 3)))) return e.cancelMotion(), r.path = o, t.autoTask = { scout: true, action: "沿街寻找补给和住处" }, t.autoAction = t.autoTask.action, true;
    }
    return false;
  }
  function jx(e, t) {
    let r = e.d, i = e.p;
    delete r.autoExit;
    let n = r.enemies.find((a) => a.hp > 0 && Se(i, a) < 4);
    if (n && Yb(e, n)) return;
    if (!n && r.stamina < 27) {
      r.autoAction = "停步休息";
      return;
    }
    let o = [], s = Dt(e)?.id, l = t.length ? t : Gb(e);
    for (let a of e.all) {
      if (a.plan || a.collapsed || r.removed[a.id] || !e.known(a) || r.autoVisited?.[a.id] > r.time || Jt(e, a.id) || ut(e, a.id)) continue;
      let c = Ve(i, a), u = a.id === r.baseId || a.id === s, d = a.id === r.starterId;
      if (!u && !d && c > 24) continue;
      if (["crate", "cache", "barrel"].includes(a.kind) && !r.gone[a.id]) {
        let M = a.kind === "barrel" ? { ...Sr.barrel[2], petrol: 1 } : Sr[a.kind]?.[2];
        M && (t.length || c <= 8 && !e.night) && l.some((p) => M[p]) && !wt(e, M) && !r.enemies.some((p) => p.hp > 0 && Ve(p, a) < 3) && o.push({ o: a, op: "auto", rank: c - 5 });
        continue;
      }
      if (!ar(a) || !Si(e, a) || !r.thresholds?.[a.id]) continue;
      let f = r.thresholds[a.id];
      if (f.hp <= 0.3 * f.max || f.door === "broken" || f.window === "broken" || r.enemies.some((M) => M.hp > 0 && Ve(M, a) < 1.6)) continue;
      let y = t.length && ["market", "diner", "hospital", "fuel"].includes(a.style || a.kind), g = a.id === r.baseId && e.hasLocker && t.some((M) => e.stock[M] > 0);
      o.push({ o: a, op: "enter", rank: c - (g ? 28 : a.id === s ? 16 : u ? 8 : y ? 7 : d ? 3 : 0) });
    }
    for (let { o: a, op: c } of o.sort((u, d) => u.rank - d.rank).slice(0, 6)) {
      if (e.interact(a, c), !e.follow && !e.work) continue;
      let u = c === "auto" ? "搜寻" + Sr[a.kind][0] : t.length ? "进屋寻找补给" : "前往安全住处";
      r.autoTask = { id: a.id, action: u }, r.autoAction = u;
      return;
    }
    Rx(e) || (r.autoAction = n ? "等待脱身机会" : "附近没有安全通路", r.autoNext = r.time + 2);
  }
  function Kb(e, t, r = {}) {
    let i = e.d;
    if (!i.cityVersion || !i.autoSurvive || i.dead || e.hp <= 0) return;
    if (r.x || r.y || uf(e)) {
      Do(e);
      return;
    }
    if (i.panic) {
      i.autoAction = "暂时失控";
      return;
    }
    if (i.autoNext > i.time && !i.bites?.[e.controlId]) return;
    i.autoNext = i.time + 0.5;
    let n = Cx(e);
    if (n) {
      i.inside && (i.autoWatchAt = i.time + 4), i.autoAction = n;
      return;
    }
    if (i.ride || i.swimming || i.fishing) {
      i.autoAction = "等待回到陆地";
      return;
    }
    let o = i.autoTask, s = i.inside || e.p, l = i.inside && Xe(e);
    if (o?.room && o.room === l?.id && o.floor === l.floor && o.spot !== "door" && o.spot !== "down" && Zb(e, l)) return qb(e), $b(e, l, Vb(e));
    if (o && !l && !o.escape) {
      let c = i.enemies.find((u) => u.hp > 0 && Se(s, u) < 4);
      if (c && Yb(e, c)) return;
    }
    if (s.rest?.auto) {
      s.rest.active && (i.autoAction = s.rest.sleep ? "在床上睡觉" : "在沙发小息");
      return;
    }
    if (i.lesson?.id === e.controlId || i.entryWork || i.farmWork || i.manualJob || i.study || Yt(e, e.controlId) || i.inside?.decorWork) {
      i.autoAction = i.inside?.decorWork?.op === "rest" ? "在床上休息" : "完成当前工作";
      return;
    }
    if (e.work || e.follow || s.path?.length || s.focus) {
      i.autoAction = o?.action || "完成当前行动";
      return;
    }
    delete i.autoTask;
    let a = Vb(e);
    l ? $b(e, l, a) : jx(e, a);
  }
  function _x(e, t) {
    let r = e.d;
    if (!r.cityVersion || !df(t) || e.awayRunning) return null;
    let i = r.awayAt;
    return !df(i) || t <= i || r.dead ? (ff(e, t), null) : (r.inside?.rest && !r.inside.rest.auto && Ot(e), r.autoSurvive && uf(e) && Do(e), $x(e, i, t));
  }
  var Lx = () => globalThis.scheduler?.yield?.() ?? new Promise((e) => setTimeout(e, 0));
  async function ec(e, { now: t = Date.now(), onProgress: r, cancelled: i, yieldControl: n } = {}) {
    let o = _x(e, t);
    if (!o) return null;
    let s = performance.now() + 8;
    try {
      for (; !i?.(); ) {
        let l = o.next();
        if (l.done) return r?.(1), l.value;
        performance.now() >= s && (r?.(l.value), await Lx(), n && await n(), s = performance.now() + 8);
      }
      return null;
    } finally {
      o.return();
    }
  }
  function Px(e) {
    let t = e.d, r = e.controlId, i = t.bites?.[r], n = t.senses?.[r], o = e.hp, s = e.w.entities[r]?.stats.health, l = {}, a = ["p", "inside", "ride", "swimming", "farmWork", "entryWork", "manualJob"];
    for (let f of a) Object.hasOwn(t, f) && (l[f] = t[f]);
    let { work: c, follow: u } = e;
    e.work = e.follow = null;
    let d = Yt(e, r);
    return d && d.team.splice(d.team.indexOf(r), 1), i && delete t.bites[r], n && (t.senses[r] = { ...n }), t.p = { ...t.p, moving: false, path: [], working: false }, t.inside = { id: "@away", floor: 0, moving: false }, t.ride = "@away", t.swimming = false, t.entryWork = t.farmWork = t.manualJob = null, { room: l.inside?.id, restore(f) {
      for (let y of a) delete t[y];
      Object.assign(t, l), Object.assign(e, { work: c, follow: u }), d && t.crews.includes(d) && d.team.length < d.count && d.team.push(r), n && (n.until > t.time - f && (n.until += f), t.senses[r] = n), i && (i.end += f, t.bites[r] = i), l.manualJob?.plan && e.refresh(), e.hp = o, r !== "bo" && e.w.entities[r] && xi(s) && (e.w.entities[r].stats.health = s), t.awayPaused += f;
    } };
  }
  function Fx(e, t, r, i) {
    let n = e.d, o = Math.min(0.5, i);
    if (n.time += t, e.s.playTime = n.time, Ms(e, t), Td(e, t), tc(e, t), sa(e, t), !i) return;
    yf(e, o), lf(e, o), e.updateWorkers(o), Hd(e, i, false), e.updateEnemies(o);
    let s = n.thresholds?.[r], l = s?.collapsed;
    s && (s.collapsed = true);
    try {
      mf(e, o);
    } finally {
      s && (l == null ? delete s.collapsed : s.collapsed = l);
    }
    Q1(e, o), nf(e, i);
  }
  function dh(e, t, r, i) {
    let n = Math.min(Math.floor(e.availableOf(r)), Math.ceil(i));
    if (!(n > 0) || !e.pay({ [r]: n })) return 0;
    let o = "消耗" + He[r];
    return t.set(o, (t.get(o) || 0) + n), n;
  }
  function Dx(e, t, r, i) {
    let n = e.d;
    if (t > 0) {
      let { foodRate: o, waterRate: s } = i, l = t, a = n.hunger, c = n.thirst;
      if (!n.panic) {
        let d = a + 42 * e.availableOf("food") + 20 * e.availableOf("grain"), f = c + 45 * e.availableOf("water");
        l = Math.min(l, Math.min(d / o, f / s) + 100 / 0.62);
        let y = dh(e, r, "food", (l * o - a) / 42);
        a += 42 * y;
        let g = dh(e, r, "grain", (l * o - a) / 20), M = dh(e, r, "water", (l * s - c) / 45);
        a += 20 * g, c += 45 * M, n.stamina = Math.min(100, n.stamina + 32 * y + 14 * g + 26 * M), e.hp += 8 * y + 2 * g;
      }
      let u = Math.min(a / o, c / s);
      if (l = Math.min(l, u + e.hp / 0.62), n.hunger = Math.max(0, a - l * o), n.thirst = Math.max(0, c - l * s), e.hp -= 0.62 * Math.max(0, l - u), e.hp < 1e-8 && (e.hp = 0), n.time += l, Ms(e, l), n.farmWork || Td(e, l), tc(e, l), sa(e, l), !e.hp) return e.step(0), false;
    }
    return true;
  }
  function Jb(e) {
    let t = e.d;
    return { hp: Math.ceil(e.hp), food: e.bag.food || 0, water: e.bag.water || 0, serum: e.bag.serum || 0, day: e.day, ticks: e.w.tick, time: t.time, npc: Object.values(t.society?.persons || {}).filter((r) => !r.dead).length, climate: t.climate?.season || "", weather: t.climate?.weather || "", collapsed: t.collapses || 0, built: t.built || 0, repairs: t.fixed || 0, children: t.society?.children?.length || 0, foodStore: e.stock.food || 0, waterStore: e.stock.water || 0, loot: t.gathered || 0 };
  }
  var uh = (e) => e >= 3600 ? (e / 3600).toFixed(1) + " 小时" : e >= 60 ? Math.floor(e / 60) + " 分 " + Math.floor(e % 60) + " 秒" : Math.floor(e) + " 秒";
  function Hx(e, t, r, i, n, o, s, l) {
    let a = e.d, c = Jb(e), u = Math.round((c.time - i.time) * 1e3) / 1e3, d = (r - t) / 1e3, f = [], y = (p, m) => {
      c[m] !== i[m] && f.push(p + " " + i[m] + " → " + c[m]);
    };
    if (s) {
      for (let [p, m] of n) f.push(p + (m > 1 ? " ×" + m : ""));
      y("生命", "hp"), y("背包口粮", "food"), y("背包饮水", "water"), y("背包血清", "serum");
    } else f.push("主控角色暂停，状态与感染剩余时间保留，离线时长不计入生存纪录。");
    (i.climate || c.climate) && f.push(i.climate + " · " + i.weather + " → " + c.climate + " · " + c.weather), y("在世居民", "npc"), y("出生人数", "children"), y("倒塌房屋", "collapsed"), y("累计建造", "built"), y("累计维修", "repairs"), y("搜刮次数", "loot"), y("库存口粮", "foodStore"), y("库存饮水", "waterStore"), f.push(...o.slice(-7)), l && f.push("首个游戏日后分段估算生产、移动和遭遇。日历推进至第 " + c.day + " 天。"), a.dead && f.push(a.deathCause || "未能生还");
    let g = (d > u + 1 ? "离开 " + uh(d) + " · " : "") + (s ? "自主求生" : "世界演变") + " " + uh(u) + (a.dead ? " · 已遇难" : ""), M = { from: t, to: r, elapsed: d, seconds: u, capped: false, macro: l, auto: s, dead: !!a.dead, day0: i.day, day1: c.day, ticks: c.ticks - i.ticks, events: f, summary: g };
    return (u >= 1 || a.dead || f.some((p) => p.includes("使用"))) && (a.awayLog.unshift(M), a.awayLog.length = Math.min(12, a.awayLog.length)), M;
  }
  function pf(e, t, r = false) {
    if (!t) return e;
    if (!e && !r || (e || (e = { ...t, to: t.from, elapsed: 0, seconds: 0, ticks: 0, events: [] }), e.to !== t.from || e.auto !== t.auto)) return t;
    let i = Math.round((e.seconds + t.seconds) * 1e3) / 1e3, n = (t.to - e.from) / 1e3, o = !!(e.macro || t.macro), s = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), a = [];
    for (let d of [...e.events, ...t.events]) {
      if (typeof d != "string" || d.includes("分段估算")) continue;
      let f = /^((?:消耗|补充|使用|处理|搜寻|撤离|绕开|暂时失控)[^×]+?)(?: ×(\d+))?$/.exec(d);
      if (f) {
        s.set(f[1], (s.get(f[1]) || 0) + Number(f[2] || 1));
        continue;
      }
      let [y, g] = d.split(" → ");
      if (g) {
        let M = y.replace(/ [\d.]+$/, ""), p = M === y ? "weather" : M;
        l.set(p, { start: l.get(p)?.start || y, end: g });
        continue;
      }
      !d.includes("主控角色暂停") && !a.includes(d) && a.push(d);
    }
    let c = [];
    t.auto || c.push("主控角色暂停，状态与感染剩余时间保留，离线时长不计入生存纪录。");
    for (let [d, f] of s) c.push(d + (f > 1 ? " ×" + f : ""));
    for (let { start: d, end: f } of l.values()) d !== f && c.push(d + " → " + f);
    c.push(...a.slice(-7)), o && c.push("首个游戏日后分段估算生产、移动和遭遇。日历推进至第 " + t.day1 + " 天。");
    let u = (r ? "网页值守 · " : "") + (t.auto ? "自主求生" : "世界演变") + " " + uh(i) + (t.dead ? " · 已遇难" : "");
    return { ...t, from: e.from, day0: e.day0, ticks: e.ticks + t.ticks, elapsed: n, seconds: i, events: c, summary: u, macro: o, watch: r };
  }
  var $i = 1e-8;
  function Wx(e, t) {
    let r = e.d, i = r.awayClock;
    if (i?.v === 1 && i.auto === t && i.id === e.controlId && xi(i.age) && i.age < 9e12 && xi(i.at) && Math.abs(i.at - r.time) < 1e-5 && xi(i.phase) && i.phase < zn && Number.isSafeInteger(i.decisions) && i.decisions >= 0 && i.decisions < 200 && xi(i.period) && i.period === zn * 2 ** Math.floor(i.decisions / 3) && i.period <= 2e13 && xi(i.credit) && i.credit < i.period && xi(i.duration) && xi(i.offset) && (i.duration === 0 ? i.offset === 0 : i.offset < i.duration) && i.duration <= i.period - i.credit + $i && (i.duration === 0 || xi(i.foodRate) && i.foodRate >= 0.2 && i.foodRate <= 0.4 && xi(i.waterRate) && i.waterRate >= 0.3 && i.waterRate <= 0.5)) return i;
    let n = xi(r.timer) ? r.timer % zn : 0;
    return r.awayClock = { v: 1, id: e.controlId, auto: t, at: r.time, age: 0, phase: n, period: zn, decisions: 0, credit: n, offset: 0, duration: 0 };
  }
  function Bx(e, t) {
    let r = e.d, i = t.age + $i < Je, n = !i && t.auto && Ss(e);
    t.foodRate = n?.hunger * 0.21 || 0.21, t.waterRate = n?.thirst * 0.32 || 0.32;
    let o = !i && t.auto && (r.autoTask || e.danger || r.hunger < 45 || r.thirst < 45 || e.hp < 60), s = i ? Math.min(t.auto ? 0.25 : 0.5, Je - t.age) : t.auto ? t.age < Je * 3 || o && t.age < Je * 8 ? 1 : o ? Math.max(2, t.period / 4) : Math.max(18, t.period / 2) : Math.max(t.period / 2, Je / 2), l = Math.min(s, t.period - t.credit);
    if (t.age < Je * 60) for (let a of r.society?.families || []) (a.active || a.child) && a.check > r.time + $i && (l = Math.min(l, a.check - r.time));
    for (let a of Object.values(r.bites || {})) a.end > r.time + $i && (l = Math.min(l, a.end - r.time));
    t.auto && r.panic > $i && (l = Math.min(l, r.panic)), t.duration = l;
  }
  function Vx(e, t, r, i, n) {
    let o = e.d, s = Math.min(t.duration, 0.25), l = t.duration - s, a = Math.min(r, Math.max(0, l - t.offset));
    if (a && !Dx(e, a, n, t)) return;
    let c = Math.max(0, t.offset - l);
    if (!i) {
      o.time += r - a, Ms(e, r - a), tc(e, r), sa(e, r);
      return;
    }
    c && (o.time -= c, Ms(e, 0)), l > $i && (bf(e, l), Hd(e, l, false)), o.timer = 0, e.step(s);
  }
  function* $x(e, t, r) {
    let i = e.d, n = !!i.autoSurvive, o = Jb(e), s = (r - t) / 1e3, l = o.time + s, a = Wx(e, n), c = [], u = /* @__PURE__ */ new Map(), d = e.pending, f = e.started, y = i.log[0], g = i.autoAction, M = false, p = n ? null : Px(e);
    e.awayRunning = true, e.pending = [];
    try {
      for (; i.time + $i < l && !i.dead; ) {
        let m = i.time;
        a.duration || Bx(e, a);
        let T = Math.min(l - m, a.duration - a.offset), A = T + a.offset + $i >= a.duration;
        if (n ? Vx(e, a, T, A, u) : Fx(e, T, p.room, A ? a.duration : 0), i.time <= m && !i.dead) throw Error("离线进度未能推进");
        if (i.dead || (i.time = Math.min(l, m + T)), e.s.playTime = i.time, A ? (a.credit += a.duration, a.duration = a.offset = 0, a.credit + $i >= a.period && !i.dead && (a.credit = 0, e.tick(), a.age + $i >= Je && ++a.decisions % 3 === 0 && (a.period *= 2))) : a.offset += T, a.age += i.time - m, a.at = i.time, i.timer = (a.phase + a.age) % zn, (i.timer + $i >= zn || i.timer < $i) && (i.timer = 0), n && g !== i.autoAction && (g = i.autoAction, g && /补充|使用|处理|搜寻|撤离|绕开|失控/.test(g) && u.set(g, (u.get(g) || 0) + 1)), y !== i.log[0]) {
          for (let S of i.log) {
            if (S === y) break;
            /使用了|进入|离开|夜幕降临|压抑过高|已恢复冷静|暂时失控/.test(S.text) || c.push(S.stamp + " · " + S.text);
          }
          y = i.log[0], c.length > 12 && c.splice(0, c.length - 12);
        }
        e.pending.length = 0, yield Math.min(1, (i.time - o.time) / s);
      }
      !i.dead && i.society && a.offset > $i && K2(e, i.society), e.w.calendar.day = e.day, e.w.calendar.phase = e.night ? "night" : "day", M = true;
    } finally {
      e.pending = d, e.awayRunning = false, e.started = f || n, p?.restore(i.time - o.time), Ox(e, a), ff(e, M ? r : Math.min(r, t + Math.round(1e3 * (i.time - o.time))));
    }
    return Hx(e, t, r, o, u, c, n, a.age > Je);
  }
  var gf = /* @__PURE__ */ new Set(["tree", "rock", "scrap", "crate", "cache", "barrel", "herb", "file", "survivor"]), zx = (e) => ({ ...e, path: [], moving: false }), Wd = (e, t) => ({ x: e, y: t, facing: 1.45, path: [], moving: false }), Mt = (e) => e ? e.collapsed ? "倒塌的" + (e.name || T1[e.style] || Ge[e.kind]?.[0] || "房屋") : e.doc != null ? mn[e.doc].name : e.npc ? Lt[e.npc] || e.name || "行商" : e.name || T1[e.style] || (Ge[e.kind] || Sr[e.kind])?.[0] || e.kind : "";
  var hh = 1.83, qx = 0, di = class {
    constructor(t = null, r = true, i = true, n = null) {
      let { terrain: o, objects: s } = $u(31);
      if (this.terrain = o, this.objects = [...s, ...S5], this.nav = new Fi(o), this.def = M5(o), r && (this.def.saveKey = i ? rr : zu), i && n?.saveKey && (this.def.saveKey = n.saveKey), this.pending = [], this.work = null, this.follow = null, this.lastSave = 0, this.flash = 0, this.visited = /* @__PURE__ */ new Set(), this.hot = 0, this.revision = 0, this.started = false, t !== null) {
        if (this.s = v5(this.def, t), !this.s?.world?.harbor?.v) throw Error("尚无可读取的营地存档");
        if (this.d = this.s.world.harbor, delete this.s.world.harbor, this.d.v !== 2) throw Error("存档版本不兼容");
        this.d.p = zx(this.d.p);
        for (let l of [this.d.p, this.d.inside, ...Object.values(this.d.workers || {})]) l?.swing && (l.swing = 0);
      } else {
        if (this.s = new bp(), this.s.map = "home", this.s.party = [b5(this.def, "bo")], this.s.bind(this.def), this.w.simulation.options.autoNatural = false, this.d = { v: 2, time: 0, timer: 0, p: Wd(qt.x, qt.y), workers: { lin: Wd(45, 49), ye: Wd(48, 45) }, enemies: [], gone: {}, files: [], log: [], fog: [], lastRest: -100, start: 0, signal: false, evacuated: false, gathered: 0, built: 0, fixed: 0, rescued: 0, repelled: 0, waves: 0, stamina: 100, hunger: 98, thirst: 95, infect: 0, home: true, seed: 87123, fast: 0, dead: false }, r) {
          if (i && (this.d.cityVersion = 1), n6(this), i && n?.region) {
            let { region: l, seed: a, starterId: c = "haven", zoning: u = {} } = n;
            Object.assign(this.d, { region: l, layoutSeed: a, starterId: c, zoning: { ...u } });
          }
        } else {
          for (let l of this.site.buildings) l.level = 1, l.hp = Pt(l.kind);
          this.site.buildings.find((l) => l.kind === "water").hp = 0, this.site.buildings.find((l) => l.kind === "wall").hp = 76, this.notify("防波堤营地 · 集水站受损，附近有一箱补给。", "story");
        }
        this.w.calendar.phase = "night", this.s.elapse();
      }
      for (let l of ["container", "crane", "pen", "ruin", "factory", "hospital", "tower", "cargo"]) this.site.rules.buildings[l] ??= structuredClone(this.def.world.colonies.home.rules.buildings[l]);
      if (o6(this), kf(this), Qy(this), r7(this), e7(this), yh(this), k6(this), q1(this), this.visited = new Set(this.d.fog), t === null && this.d.region) {
        let l = this.objects.find((a) => a.id === this.d.starterId);
        l && Object.assign(this.p, { x: l.x + Math.min(2, l.w - 1), y: l.y + l.h });
      }
      if (s4(this, t === null ? n?.creator : null), cb(this), bh(this), Q2(this), this.d.cityVersion && (t === null && (this.bag.serum = 10), G4(this)), this.refresh(), Bd(this), Db(this), this.d.cityVersion && vf(this, void 0, t === null ? n?.openingWeather : null), t === null) {
        for (let l = 0; l < 52; l++) this.spawn(false);
        if (this.d.cityVersion) {
          let l = this.d.kit;
          for (let c of ["shirt", "boots", "club"]) {
            let u = { id: "e" + l.next++, k: c, hp: Qe[c].life, stored: false };
            l.items.push(u), l.wear[Qe[c].slot] = u.id;
          }
          let a = this.byId.get(this.d.starterId);
          Object.assign(this.p, { x: a.x + Math.min(2, a.w - 1), y: a.y + a.h }), this.nav.free(this.p.x, this.p.y) || Object.assign(this.p, this.safeHome()), mh(this, a), this.started = false;
        }
        this.reveal();
      } else {
        let l = this.d.inside, a = this.byId.get(l?.id);
        l && (l.worksite ? xd(a) !== l.worksite : !ar(a)) && (this.d.inside = null), !this.d.ride && !this.d.swimming && !this.nav.free(this.p.x, this.p.y) && this.returnHome();
      }
      this.d.cityVersion && zb(this);
    }
    get controlId() {
      return this.d.control || "bo";
    }
    get actionPose() {
      let t = this.d.inside || this.p;
      return this.d.dead ? "" : this.flash > 0 ? "hurt" : t.swing > 0 && !t.moving ? "push" : "";
    }
    get people() {
      return this.d.boDead ? [...this.residents] : ["bo", ...this.residents];
    }
    personPos(t) {
      return t === this.controlId ? this.p : this.d.workers[t];
    }
    personNeeds(t) {
      return t === this.controlId ? this.d : this.d.needs[t];
    }
    personHp(t) {
      return t === this.controlId ? this.hp : t === "bo" ? this.d.personal.bo?.hp ?? 100 : this.w.entities[t]?.stats.health || 0;
    }
    unavailable(t) {
      return this.personNeeds(t)?.panic > 0;
    }
    takeControl(t) {
      return this.d.manualJob || this.d.farmWork || this.d.fishing || this.d.entryWork ? "请先完成或停止当前工作" : i7(this, t);
    }
    claim() {
      return a6(this);
    }
    dismantle(t, r = false) {
      return c6(this, t, r);
    }
    abortAction() {
      this.d.fishing && Aa(this), this.d.manualJob && $r(this, true), this.d.farmWork && vs(this), this.d.entryWork && rc(this);
    }
    get home() {
      return this.d.anchor || qt;
    }
    get hasLocker() {
      return !this.d.sandbox || !!this.d.baseId && !!this.d.furniture?.pieces?.some((t) => t.type === "cabinet" && !t.packed);
    }
    get vault() {
      return this.isHome && this.hasLocker;
    }
    atHome(t) {
      return this.d.sandbox ? !!this.d.baseId && Se(t, this.home) < 11 : il(t);
    }
    get p() {
      return this.d.p;
    }
    get w() {
      return this.s.world;
    }
    get site() {
      return this.w.colonies.home;
    }
    get stock() {
      return this.w.locations.home.resources;
    }
    get hero() {
      return Mr.heroOf(this.w, "observer");
    }
    get bag() {
      return this.hero.resources;
    }
    get hp() {
      return this.s.party[0].hp;
    }
    set hp(t) {
      this.s.party[0].hp = Math.min(100, Math.max(0, t));
    }
    rank(t) {
      return this.d.skills?.[t] || 0;
    }
    get points() {
      let t = this.d;
      return Math.min(12, t.rescued + t.files.length + Math.floor(t.gathered / 8) + Math.floor((t.built + t.fixed) / 5) + Math.floor(t.cityVersion ? Tn(this) / Je : t.repelled / 10));
    }
    get available() {
      return this.points - Object.values(this.d.skills || {}).reduce((t, r) => t + r, 0);
    }
    train(t) {
      return !["haul", "run", "craft", "scout"].includes(t) || this.rank(t) >= 3 || this.available <= 0 ? false : (this.d.skills ??= {}, this.d.skills[t] = this.rank(t) + 1, this.lastTile = null, this.reveal(), true);
    }
    get capacity() {
      return this.d.cityVersion ? vl(this) : 42 + this.rank("haul") * 8 + this.site.buildings.filter((t) => t.kind === "store" && t.hp > 0).reduce((t, r) => t + 12 * r.level, 0);
    }
    get outfit() {
      return o7(this);
    }
    personOutfit(t) {
      let r = t === this.controlId ? this.d.kit : this.d.personal[t]?.kit, i = r && Object.fromEntries(Object.entries(r.wear).map(([s, l]) => [s, r.items.find((a) => a.id === l && a.hp > 0 && !a.stored)?.k]));
      if (!this.d.cityVersion) return i;
      let { sex: n, age: o } = Lo(this, t);
      return { ...i, age: o, sex: n, ...a4(this, t), pack: Un(this, t) };
    }
    get used() {
      return fd(this);
    }
    get load() {
      return wl(this);
    }
    get limit() {
      return kl(this);
    }
    get day() {
      return 1 + Math.floor((this.d.time + (this.d.linkSkyOffset || 0) + Je * 0.3) / Je);
    }
    get hour() {
      return (7.2 + (this.d.time + (this.d.linkSkyOffset || 0)) * 24 / Je) % 24;
    }
    get night() {
      return this.hour < 6 || this.hour >= 19;
    }
    get clock() {
      return String(Math.floor(this.hour)).padStart(2, "0") + ":" + String(Math.floor(this.hour % 1 * 60)).padStart(2, "0");
    }
    get residents() {
      return this.site.residents.filter((t) => this.w.entities[t].stats.health > 0);
    }
    get buildings() {
      return this.site.buildings;
    }
    get zone() {
      return Ur.reduce((t, r) => Se(r, this.p) < Se(t, this.p) ? r : t);
    }
    get core() {
      return this.buildings.find((t) => t.kind === "shelter" || t.base);
    }
    get danger() {
      return this.d.inside ? !!Xe(this)?.enemies?.some((t) => t.hp > 0) : this.d.enemies.some((t) => Se(this.p, t) < 5);
    }
    get isHome() {
      return this.d.sandbox ? this.d.baseId ? this.d.inside ? this.d.inside.id === this.d.baseId : this.atHome(this.p) || this.buildings.some((t) => t.kind === "store" && t.hp > 0 && Ve(this.p, t) <= 7) : false : il(this.p) || this.buildings.some((t) => t.kind === "store" && t.hp > 0 && Ve(this.p, t) <= 7);
    }
    random() {
      let t = this.d;
      return (t.seed = Math.imul(t.seed, 1664525) + 1013904223 >>> 0) / 4294967296;
    }
    notify(t, r = "note", i = null) {
      ["quiet", "save"].includes(r) || (this.d.log.unshift({ text: t, stamp: "第 " + this.day + " 天 " + this.clock }), this.d.log.length = Math.min(60, this.d.log.length)), this.pending.push({ text: t, kind: r, where: i ? { x: i.x, y: i.y } : null });
    }
    log(t) {
      Mr.record(this.w, this.hero, "harbor.field", { text: t }), this.notify(t, "story");
    }
    refresh() {
      this.plans = this.site.jobs.filter((r) => r.type === "build").map((r) => ({ ...r.building, plan: r.seq, worker: r.worker, progress: r.progress }));
      let t = this.d.waitingSite || this.d.manualJob;
      t?.plan && this.plans.push({ ...t.plan, progress: t.progress * Ge[t.plan.kind][4] }), this.props = I6(this, this.objects.filter((r) => !this.d.removed[r.id] && (!this.d.sandbox || r.id !== this.d.baseId) && (!this.d.gone[r.id] || !gf.has(r.kind)))), this.all = [...this.props, ...this.buildings, ...this.plans], this.byId = new Map(this.all.map((r) => [r.id, r])), this.resetSolids();
      for (let r of [...this.buildings, ...this.plans]) r.kind === "wall" && (r.links = this.wallLinks(r));
      this.revision++;
    }
    resetSolids() {
      this.nav.reset(this.d.cityVersion ? this.all.filter((t) => t.kind !== "survivor") : this.all);
    }
    crowded(t) {
      return this.d.cityVersion && this.props.some((r) => r.kind === "survivor" && !r.indoorId && Ve(r, t) < 0.76);
    }
    reveal() {
      let t = Math.round(this.p.x), r = Math.round(this.p.y), i = Ye(t, r);
      if (i === this.lastTile) return;
      if (this.lastTile = i, this.d.cityVersion) {
        let o = 6 + this.rank("scout");
        for (let s = -o; s <= o; s++) for (let l = -o; l <= o; l++) s * s + l * l <= o * o && en(t + s, r + l) && this.visited.add(Ye(t + s, r + l));
        return;
      }
      let n = 9 + 2 * this.rank("scout");
      for (let o = t - n; o <= t + n; o++) for (let s = r - n; s <= r + n; s++) en(o, s) && (o - t) ** 2 + (s - r) ** 2 <= n * (n + 1) && this.visited.add(Ye(o, s));
    }
    known(t) {
      if (!t || !this.d.cityVersion) return !!t;
      let r = Ft(t);
      return this.visited.has(Ye(r.x, r.y));
    }
    active(t) {
      return !!t && t.hp > 0 && (!this.site.rules.buildings[t.kind].power?.demand || !!this.site.power?.powered.includes(t.id));
    }
    trade(t, r) {
      let i = this.s.beginEncounter();
      return Mr.settle(this.w, this.hero, { ticket: i, ...t, text: r }) ? true : (this.s.cancelEncounter(i), false);
    }
    deposit() {
      if (!this.vault || this.s.map !== "home" || !As(this)) return;
      let t = Object.fromEntries(Object.keys(He).filter((i) => this.bag[i]).map((i) => [i, this.bag[i]])), r = As(this);
      this.trade({ toLocation: t }, "物资入库") && this.notify("已入库 " + r + " 份物资", "gain", this.p);
    }
    location() {
      let t = this.isHome;
      t !== (this.s.map === "home") && (Mr.move(this.w, this.hero.id, t ? "home" : "wild"), this.d.home = t, t ? this.deposit() : this.d.inside || this.notify(this.hasLocker ? "离开基地 · 返营自动入库" : "离开基地 · 物资随身携带", "quiet"));
    }
    take(t, r = 1) {
      let i = this.vault && this.stock[t] >= r ? this.stock : this.bag;
      return (i[t] || 0) < r ? false : (i[t] -= r, true);
    }
    use(t, r) {
      if (!["food", "grain", "water", "meds"].includes(t)) return;
      if (r === "auto") {
        if (!fogTakeSupply(this, t)) return;
      } else if (r) {
        let n = r === "bag" ? this.bag : this.vault && this.stock;
        if (!n || !(n[t] >= 1)) return this.notify("缺少" + He[t], "quiet");
        n[t]--;
      } else if (!this.take(t)) {
        this.notify((this.isHome ? "仓库" : "背包") + "缺少" + He[t], "quiet");
        return;
      }
      let i = this.d;
      if ((t === "food" || t === "grain") && (i.hunger = Math.min(100, i.hunger + (t === "food" ? 42 : 20)), this.hp += t === "food" ? 8 : 2, i.stamina = Math.min(100, i.stamina + (t === "food" ? 32 : 14))), t === "water" && (i.thirst = Math.min(100, i.thirst + 45), i.stamina = Math.min(100, i.stamina + 26)), t === "meds") {
        let n = yt(this, "medical") + (this.isHome ? Vd(this, "medical") : 0);
        this.hp += (this.buildings.some((o) => o.kind === "clinic" && this.active(o)) ? 60 : 38) + 5 * n, i.sandbox || (i.infect = Math.max(0, i.infect - 45 - 4 * n));
      }
      this.notify("使用了" + He[t], "gain", this.p);
    }
    provision() {
      if (!this.vault) return false;
      let t = { food: 2, water: 2, meds: 1 }, r = wt(this, t);
      return r ? this.notify(r, "quiet") : this.trade({ fromLocation: t }, "外出补给") ? (this.notify("已装入随身补给，离营后可用", "gain", this.p), true) : this.notify("仓库需 2 口粮、2 饮水、1 药品", "quiet");
    }
    availableOf(t) {
      return this.d.sandbox ? (this.bag[t] || 0) + (this.vault && this.stock[t] || 0) : this.stock[t] || 0;
    }
    materialCount(t) {
      return Xb(this, t);
    }
    canCraft(t) {
      return !!Ao(this, t);
    }
    payMaterials(t, r) {
      return wf(this, t, r);
    }
    canPay(t) {
      return Object.entries(t).every(([r, i]) => this.availableOf(r) >= i);
    }
    pay(t) {
      if (!this.canPay(t)) return false;
      for (let [r, i] of Object.entries(t)) {
        let n = this.d.sandbox && !this.vault ? 0 : Math.min(this.stock[r] || 0, i);
        n && (this.stock[r] -= n), n < i && (this.bag[r] -= i - n);
      }
      return true;
    }
    has(t) {
      return this.buildings.some((r) => (r.kind === t || t === "shelter" && r.base) && r.hp > 0);
    }
    addLoot(t, r) {
      let i = Object.values(t).reduce((o, s) => o + s, 0), n = !this.vault && wt(this, t);
      return n ? (this.notify(n + (this.hasLocker ? " · 按 H 回营交付" : " · 清理背包或建造储物柜"), "quiet"), false) : i && !this.trade({ resources: t }, "采集 · " + Mt(r)) ? false : (this.vault && i && this.trade({ toLocation: t }, "营地收纳"), i && this.notify(Gt(t), "gain", r), true);
    }
    interact(t, r = "auto", i = 3) {
      if (this.unavailable(this.controlId) || this.d.ride || this.d.swimming) return;
      if (this.started = true, !t) {
        this.notify("附近没有目标 · 点击地图上的物资可自动走近", "quiet");
        return;
      }
      if (this.d.inside) return;
      if (t.collapsed && r !== "worksite" || r === "enter" && this.d.sandbox && !Si(this, t)) {
        this.pending.push({ kind: "threshold", id: t.id });
        return;
      }
      if (r === "enter" && !ar(t)) return;
      if (r === "auto" && (Ge[t.kind] || t.base) && (r = "inspect"), r === "inspect") {
        this.pending.push({ kind: "inspect", id: t.id });
        return;
      }
      if (this.abortAction(), ["repair", "upgrade", "stack"].includes(r)) {
        let l = t7(this, t, r, i);
        l && this.notify(l, "quiet");
        return;
      }
      if (r !== "enter" && r !== "worksite" && !r.startsWith("vehicle:") && this.d.gone[t.id] && !t.base) return this.notify("这里已经搜过了", "quiet");
      if (Xt(this, this.controlId), this.cancelMotion(), Ve(this.p, t) > hh) {
        let l = this.nav.route(this.p, t, 1.45);
        if (!l) return this.notify("没有可通行的路线", "quiet");
        this.p.path = l, this.follow = { id: t.id, op: r };
        return;
      }
      let n = Ft(t), o = this.p;
      o.facing = Math.atan2((n.x - o.x + n.y - o.y) * 0.5, n.x - o.x - n.y + o.y);
      let s = r === "enter" ? 0.23 : r === "vehicle:mend" ? 3 : r.startsWith("vehicle:") ? 0.3 : Sr[t.kind]?.[3] || 0.65;
      this.work = { id: t.id, op: r, duration: s * (1 - this.rank("craft") * 0.15) / (Sr[t.kind] ? e1(this) : 1), t: 0 };
    }
    finishWork(t, r) {
      if (!t || Ve(this.p, t) > hh + 0.05) return;
      if (r === "enter") {
        ar(t) && mh(this, t);
        return;
      }
      if (r === "worksite") {
        h6(this, t);
        return;
      }
      if (r.startsWith("vehicle:")) return this.notify(P1(this, r.slice(8), t), "quiet");
      if (this.d.gone[t.id] && !t.base) return;
      let i = this.d;
      if (Ge[t.kind] || t.base) {
        if (r === "signal") {
          let n = this.signalReason(t);
          if (n) return this.notify(n, "quiet");
          i.signal = true, this.s.flags.signal = true, this.s.updateObjectives(), Mr.settle(this.w, this.hero, { quest: "rescue", text: "救援频道接通" }), this.log("收到回音！前往三号码头南端的应急船。");
        } else if (r === "rest" && (t.kind === "shelter" || t.base)) {
          if (this.danger) return this.notify("附近有丧尸，无法休整", "quiet");
          if (!this.pay({ food: 1, water: 1 })) return this.notify("休整需要 1 口粮和 1 饮水", "quiet");
          this.hp += 36, i.stamina = 100, i.stress = Math.max(0, i.stress - 38), i.hunger = Math.min(100, i.hunger + 30), i.thirst = Math.min(100, i.thirst + 30), this.notify("休整完毕 · 恢复生命和体力，压抑 −38", "gain", this.p);
        }
        this.revision++;
        return;
      }
      if (t.kind === "boat") {
        if (i.sandbox) return this.notify("航道已经中断，可使用随身折叠艇离岸。", "story");
        if (!i.signal) return this.notify("船载电台没有响应，请先从营地发出信号。", "story");
        if (i.evacuated) return this.notify("救援船已建立往返航线。", "quiet");
        i.evacuated = true, this.log("最后电波 · 救援航线已开通"), this.pending.push({ kind: "win" });
        return;
      }
      if (t.kind === "file") i.files.push(t.doc), this.log("找到档案 · " + mn[t.doc].name), this.pending.push({ kind: "file", doc: t.doc });
      else if (t.kind === "survivor") {
        if (i.sandbox) return db(this, t);
        Mr.move(this.w, t.npc, "home"), dr.setResidents(this.w, "home", [...this.site.residents, t.npc]);
        let n = this.safeHome(t.npc);
        i.workers[t.npc] = Wd(n.x, n.y), i.rescued++, this.log(Lt[t.npc] + " 已加入营地，开始参与生产与施工。");
      } else {
        let n = { ...Sr[t.kind][2] };
        if (i.cityVersion && t.kind === "barrel" && (n.petrol = 1), t.kind === "cargo" && t.seed % 3 === 0 && (n.chip = 1), !this.addLoot(n, t)) return;
        i.sandbox && gf.has(t.kind) && (i.removed[t.id] = true), i.gathered++, i.stamina = Math.max(0, i.stamina - 3 * Ei(this));
      }
      i.gone[t.id] = i.time || 0.01, this.refresh();
    }
    signalReason(t) {
      return t?.kind !== "radio" || t.plan ? "请使用建成的海事电台" : this.d.signal ? "已接通救援频道" : this.d.files.length < 5 || this.d.rescued < 2 ? "需要 5 份档案和 2 名获救居民" : this.active(t) ? "" : "电台需要 3 格供电，请邻接光伏板并等待一次结算";
    }
    nearest(t = false) {
      let r = null, i = 99;
      for (let n of this.all) {
        if (n.indoorId || this.d.gone[n.id] && !ar(n) || n.plan || t && (!Ge[n.kind] || n.hp >= Pt(n.kind, n.level))) continue;
        let o = Ve(this.p, n);
        if (o > (t ? 14 : 2.55)) continue;
        let s = o + (!t && Ge[n.kind] ? 1.1 : 0);
        s < i && (r = n, i = s);
      }
      return r;
    }
    go(t, r) {
      if (this.unavailable(this.controlId) || (this.abortAction(), Xt(this, this.controlId), this.started = true, this.cancelMotion(), t = Math.round(t), r = Math.round(r), !en(t, r))) return false;
      if (S6(this, t, r)) return true;
      let i = this.nav.route(this.p, { x: t, y: r }, this.nav.free(t, r) ? 0 : 1.46);
      return i ? (this.p.path = i, true) : (this.notify("无法抵达这里 · 请改选陆地", "quiet"), false);
    }
    cancelMotion() {
      this.p.path = [], this.p.moving = false, this.follow = null, this.work = null;
    }
    safeHome(t = this.controlId) {
      let r = Dt(this, t)?.anchor || this.home;
      for (let i = 0; i < 12; i++) for (let n = r.x - i; n <= r.x + i; n++) for (let o = r.y - i; o <= r.y + i; o++) if (this.nav.free(n, o)) return { x: n, y: o };
      return qt;
    }
    returnHome() {
      Xt(this, this.controlId), M6(this), this.d.inside && gr(this), Object.assign(this.p, this.safeHome()), this.cancelMotion(), this.location();
    }
    wallLinks({ x: t, y: r }) {
      return [[1, 0], [0, 1], [-1, 0], [0, -1]].reduce((i, [n, o], s) => this.nav.solid[Ye(t + n, r + o)]?.kind === "wall" ? i | 1 << s : i, 0);
    }
    foundation(t, r, i, n = 0) {
      let o = Ge[t], s = o[1 + n % 2], l = o[2 - n % 2], a = { kind: t, w: s, h: l, x: r - Math.floor((s - 1) / 2), y: i - Math.floor((l - 1) / 2), turn: n };
      return t === "wall" && (a.links = this.wallLinks(a)), a;
    }
    rotate(t) {
      if (!t || t.plan || !Ge[t.kind] || this.d.inside || this.unavailable(this.controlId)) return "当前不能转向";
      if (this.d.crews.some((i) => i.id === t.id)) return "请等待工程完成";
      let r = ((t.turn || 0) + 1) % 4;
      if (t.kind === "container") {
        let i = this.foundation(t.kind, t.x, t.y, r), n = "";
        Zr(t, (o, s) => this.nav.solid[Ye(o, s)] = null);
        try {
          Zr(i, (o, s) => {
            (!this.nav.free(o, s) || this.terrain[Ye(o, s)] === "pier") && (n = "相邻位置已占用");
          }), !n && (this.crowded(i) || [qt, ...this.people.map((o) => this.personPos(o)), ...this.d.enemies].some((o) => Ve(o, i) < 0.76)) && (n = "请避开人物和入口"), !n && !this.nav.connects(i) && (n = "请留一条通路");
        } finally {
          this.resetSolids();
        }
        if (n) return n;
        t.rotation = r % 2;
      }
      return t.turn = r, this.refresh(), "";
    }
    blocked(t, r = false) {
      if (!this.known(t)) return "请先探索这片街区";
      if (this.d.ride || this.d.swimming || this.unavailable(this.controlId)) return "当前无法施工";
      let i = t.kind, n = Ge[i];
      if (!n || i === "shelter") return "建筑类型不可用";
      if (this.d.cityVersion) {
        let s = Xl(this, i);
        if (s) return s;
      }
      if (!this.d.sandbox && this.d.files.length < n[5]) return "需要 " + n[5] + " 份档案";
      if (Ve(this.p, t) > 8) return "请走近至 8 格内";
      if (!this.d.sandbox && !this.isHome) return "请回到营地或仓库附近";
      if (!this.d.sandbox && !il(Ft(t)) && !this.buildings.some((s) => s.kind === "store" && s.hp > 0 && Ve(Ft(t), s) <= 7)) return "超出营区，先在边缘建仓库";
      if (!this.canCraft(n[3])) return "建材不足";
      let o = false;
      return Zr(t, (s, l) => {
        (!this.nav.free(s, l) || ["pier", "sea"].includes(this.terrain[Ye(s, l)])) && (o = true);
      }), o ? "地块已占用或临水" : this.crowded(t) || [this.p, qt, ...this.people.map((s) => this.personPos(s)), ...this.d.enemies].some((s) => Ve(s, t) < 0.76) ? "避开角色和营地入口" : this.d.inside ? "请先到室外" : this.d.stamina < ha(this, i, "build") ? "体力不足，请先休息或补给" : !this.d.sandbox && !this.worker() ? "居民忙碌或体力不足" : this.d.manualJob ? "已有工作在进行" : this.d.waitingSite ? "请先回到暂停的工地，复工或撤销蓝图" : r && !this.nav.connects(t) ? "请留一条通路" : "";
    }
    worker() {
      let t = this.residents.filter((r) => Xy(this, r) && !Sa(this, r));
      return t.find((r) => !this.site.jobs.some((i) => i.worker === r)) || t.find((r) => this.site.jobs.some((i) => i.automatic && i.worker === r));
    }
    place(t) {
      let r = this.blocked(t, true);
      if (r) return this.notify(r, "quiet"), false;
      if (this.d.sandbox) {
        let s = d6(this, t);
        return s && this.notify(s, "quiet"), !s;
      }
      let i = this.worker(), n = this.site.jobs.find((s) => s.worker === i);
      n && dr.cancel(this.w, "home", n.seq);
      let o = this.site.sequence + 1;
      return dr.order(this.w, "home", { type: "build", kind: t.kind, x: t.x, y: t.y, rotation: t.kind === "container" ? t.turn % 2 : 0, seq: o, worker: i }), this.site.jobs.find((s) => s.seq === o).building.turn = t.turn || 0, a7(this, ha(this, t.kind, "build")), this.started = true, Xt(this, this.controlId), this.cancelMotion(), this.d.workers[i].path = [], this.d.workers[i].wait = 0, this.notify(ot(i, this) + " 开始建造" + Mt(t), "build", Ft(t)), this.refresh(), true;
    }
    remove(t) {
      if (!(!t || this.d.inside || t.kind === "shelter" || this.byId.get(t.id) !== t) && !t.base) {
        if (t.plan === "self") {
          this.d.waitingSite?.id === t.id ? (this.d.waitingSite = null, this.refresh(), this.notify("已撤销蓝图，建材未扣除", "quiet")) : this.d.manualJob?.id === t.id && $r(this, true);
          return;
        }
        if (this.d.sandbox && !t.plan) {
          let r = this.dismantle(t.id);
          r && this.notify(r, "quiet");
          return;
        }
        if (t.plan) dr.cancel(this.w, "home", t.plan);
        else {
          Ea(this, t.id), this.disable(t), this.site.buildings = this.buildings.filter((r) => r.id !== t.id);
          for (let [r, i] of Object.entries(Ge[t.kind][3])) this.stock[r] = (this.stock[r] || 0) + Math.floor(i / 2);
        }
        this.refresh(), this.notify(t.plan ? "工单已取消，材料已退回" : "已拆除，回收部分建材", "note");
      }
    }
    disable(t) {
      for (let i of [...this.site.jobs]) i.station === t.id && dr.cancel(this.w, "home", i.seq);
      let r = this.site.power;
      r && (delete r.charge[t.id], r.powered = r.powered.filter((i) => i !== t.id));
    }
    setOrder(t, r) {
      let i = this.site.bills.map((n) => n.recipe === t ? { ...n, target: r ? id.find((o) => o[0] === t)[2] : 0 } : n);
      dr.setBills(this.w, "home", i);
    }
    tick() {
      let t = this.d, r = this.site, i = /* @__PURE__ */ new Map();
      try {
        for (let a of this.buildings) a.hp <= 0 && (this.disable(a), i.set(a.id, a.kind), a.kind = "offline"), (!t.sandbox || this.hasLocker) && a.kind === "water" && this.w.tick % 6 === 0 && (this.stock.water = (this.stock.water || 0) + 2 + a.level + (t.projects?.includes(0) ? 4 : 0)), !t.sandbox && a.kind === "farm" && this.w.tick % 8 === 0 && this.stock.water >= 1 && (this.stock.water--, this.stock.grain = (this.stock.grain || 0) + 2 + a.level);
        i.size === this.buildings.length && delete r.power;
        let n = this.residents;
        for (let a of [...r.jobs]) if (!n.includes(a.worker)) {
          let c = n.find((u) => !Sa(this, u) && !r.jobs.some((d) => d.worker === u));
          c ? dr.assign(this.w, "home", a.seq, c) : dr.cancel(this.w, "home", a.seq);
        }
        let o = this.w.calendar;
        o.phase = this.night ? "day" : "night", o.day = this.day;
        let s = [];
        for (let a of [...r.jobs]) if (a.type === "build" && Sa(this, a.worker)) {
          let c = this.worker();
          if (c) {
            let u = r.jobs.find((d) => d.worker === c);
            u && dr.cancel(this.w, "home", u.seq), dr.assign(this.w, "home", a.seq, c), this.personPos(c).wait = 0;
          }
        }
        for (let a of [...r.jobs]) a.type === "build" && (Sa(this, a.worker) || Ve(this.personPos(a.worker), a.building) > 1.7 ? (s.push(a), r.jobs.splice(r.jobs.indexOf(a), 1)) : (a.extra = (a.extra || 0) + yt(this, "build", a.worker) * 0.24, a.extra >= 1 && a.progress < Ge[a.building.kind][4] - 1 && (a.extra--, a.progress++)));
        this.controlId !== "bo" && (this.w.entities[this.controlId].stats.health = Math.max(1, Math.ceil(this.hp))), t6(this);
        let l = this.controlId !== "bo" ? this.w.entities[this.controlId].stats.health : 0;
        try {
          this.s.elapse();
        } finally {
          r6(this);
          for (let a of s) {
            let c = this.site.jobs.find((u) => u.worker === a.worker);
            c && dr.cancel(this.w, "home", c.seq), this.site.jobs.push(a);
          }
          s.length && this.site.jobs.sort((a, c) => a.seq - c.seq);
        }
        this.controlId !== "bo" && (this.hp += this.w.entities[this.controlId].stats.health - l), this.w.calendar.day = this.day;
      } finally {
        for (let n of this.buildings) i.has(n.id) && (n.kind = i.get(n.id));
      }
      for (let n of [...this.site.jobs].filter((o) => o.automatic && Sa(this, o.worker))) {
        let o = this.residents.find((s) => !Sa(this, s) && !this.site.jobs.some((l) => l.worker === s));
        o ? (dr.assign(this.w, "home", n.seq, o), n.automatic = true) : dr.cancel(this.w, "home", n.seq);
      }
      for (let n of this.buildings) n.level || (n.level = 1, n.hp = Pt(n.kind), n.kind === "container" && (n.stack = 1), t.built++, this.notify(Mt(n) + " 建造完成", "build", Ft(n)));
      if (this.w.tick % 8 === 0) for (let n of this.buildings) n.hp > 0 && n.kind !== "shelter" && !n.base && (n.hp = Math.max(0, n.hp - 1));
      for (let n of this.objects) !t.removed[n.id] && (!t.sandbox || n.kind === "herb") && t.gone[n.id] && ["tree", "rock", "scrap", "herb", "barrel", "crate", "cache", "cargo", "car", "ruin", "factory", "hospital", "tower"].includes(n.kind) && t.time - t.gone[n.id] > Je * (gf.has(n.kind) ? 1.4 : 2) && Se(n, this.p) > 14 && (!gf.has(n.kind) || this.nav.free(n.x, n.y) && !Object.values(t.workers).some((o) => Ve(o, n) < 1) && !t.enemies.some((o) => Ve(o, n) < 1)) && delete t.gone[n.id];
      if (this.night && this.hour >= 19 && t.waves < this.day) {
        t.waves = this.day;
        let n = Math.min(12, 3 + this.day);
        for (let o = 0; o < n; o++) this.spawn(true);
        this.log("夜幕降临 · 尸群加速，留意周围的声音。");
      }
      this.w.tick % 7 === 0 && t.enemies.length < 46 && this.spawn(false), this.refresh();
    }
    spawn(t) {
      if (this.d.enemies.length >= 96) return;
      let r = this.d.sandbox && !this.core ? this.p : this.home;
      for (let i = 0; i < 100; i++) {
        let n = this.random() * 6.28, o = t ? Math.round(r.x + Math.cos(n) * 15) : Math.floor(this.random() * 96), s = t ? Math.round(r.y + Math.sin(n) * 15) : Math.floor(this.random() * 96);
        if (!this.nav.free(o, s) || Se({ x: o, y: s }, this.p) < 8 || !t && this.atHome({ x: o, y: s })) continue;
        let l = Math.floor(this.random() * 99999), a = (t ? 18 : 12) + l % 5;
        this.d.enemies.push({ ...Wd(o, s), raid: t, seed: l, wait: 0.2 + this.random(), cd: 0, hp: a, maxHp: a, stun: 0 });
        break;
      }
    }
    updateWorkers(t) {
      let r = this.d;
      for (let i of this.people) {
        if (i === this.controlId || Yt(this, i)) continue;
        let n = r.workers[i], o = this.site.jobs.find((c) => c.worker === i);
        if (this.unavailable(i)) {
          n.working = false, _t(this.nav, n, t, 2.5);
          continue;
        }
        let s = Dt(this, i), l = s && this.byId.get(s.id);
        if (l ? n.returning = false : n7(this, i), r.lesson?.id === i) {
          n.path = [], n.moving = false, n.working = true;
          continue;
        }
        let a = o && (o.building || this.byId.get(o.station));
        if (n.wait = (n.wait || 0) - t, n.wait <= 0) if (a || (l ? Ve(n, l) > 4 : !this.atHome(n))) n.path = this.nav.route(n, a || l || this.home, 1.46) || [], n.wait = 1.6;
        else {
          let c = s?.anchor || this.home, u = c.x + Math.floor(this.random() * 11) - 5, d = c.y + Math.floor(this.random() * 11) - 5;
          n.path = this.nav.free(u, d) ? this.nav.route(n, { x: u, y: d }) || [] : [], n.wait = 4 + this.random() * 6;
        }
        n.working = !!a && Ve(n, a) < 1.7, _t(this.nav, n, t, 2.1);
      }
    }
    push(t = null) {
      this.started = true;
      let r = this.d;
      if (this.hot > 0 || r.ride || r.swimming || r.panic || r.dead) return;
      let i = Xe(this), n = i?.p || this.p, o = i?.enemies || r.enemies, l = s7(this, n, o, t, (a) => {
        if (i) return ls(this, n, a);
        let c = Math.ceil(5 * Se(n, a));
        for (let u = 1; u < c; u++) {
          let d = this.nav.solid[Ye(n.x + (a.x - n.x) * u / c, n.y + (a.y - n.y) * u / c)];
          if (d && !["file", "herb", "survivor"].includes(d.kind)) return false;
        }
        return true;
      });
      if (typeof l == "string") return this.notify(l, "quiet");
      this.abortAction(), Xt(this, this.controlId), i && Ot(this), r.lesson?.id === this.controlId && (r.lesson = null), an(this, this.p, l.ranged ? 19 : 4, l.ranged ? "枪响" : "近身搏斗", l.ranged ? 5 : 1.5);
      for (let a of l.targets) {
        let c = Se(n, a), u = l.ranged ? 0.44 : 0.38, d = l.miss ? "未命中" : l.critical ? "爆头" : "−" + Number(l.power.toFixed(1));
        if (r.fx.push({ x: n.x, y: n.y, tx: a.x, ty: a.y, room: i?.id || "", floor: i?.floor || 0, ranged: l.ranged, miss: l.miss, critical: l.critical, text: d, time: u, duration: u }), this.pending.push({ kind: "strike", ranged: l.ranged }), !l.miss) {
          if (a.maxHp ??= a.hp, a.hp = l.critical ? 0 : a.hp - l.power, a.stun = 0.52, a.path = [], a.wait = 0.1, !i && !l.ranged) {
            let f = (a.x - n.x) / (c || 1), y = (a.y - n.y) / (c || 1);
            for (let g = 0; g < 3; g++) Eo(this.nav, a, f * 0.14, y * 0.14);
          }
          a.hp <= 0 && (r.repelled++, this.notify(l.critical ? "爆头 · 击倒" : "已击倒", "gain"));
        }
      }
      for (let a = o.length - 1; a >= 0; a--) o[a].hp <= 0 && o.splice(a, 1);
    }
    updateEnemies(t) {
      c7(this, t);
    }
    revive() {
      let t = this.d;
      t.lesson = null, t.panic = 0, t.strain = 0, t.stress = 48, this.hp = 80, t.hunger = 65, t.thirst = 65, t.infect = 10, t.dead = false, t.stamina = 90, this.returnHome(), t.enemies = t.enemies.filter((r) => Se(r, this.p) > 6), this.log("居民将你带回营地。重新整备后可继续探索。");
    }
    step(t, r = {}) {
      let i = this.d, n = this.p;
      if (i.dead) return;
      !this.awayRunning && i.awayClock && delete i.awayClock, t = Math.min(this.awayRunning ? 0.25 : 0.08, Math.max(0, t)), i.autoSurvive && Kb(this, t, r), i.time += t, i.timer += t, this.s.playTime = i.time, this.hot = Math.max(0, this.hot - t), this.flash = Math.max(0, this.flash - t), bf(this, t), i.panic && (r = {});
      let { x: o = 0, y: s = 0, run: l = false } = r;
      (o || s || i.panic) && (this.abortAction(), Xt(this, this.controlId));
      let a = Yt(this, this.controlId), c = i.inside || n;
      i.lesson?.id === this.controlId && (o || s || this.work || this.follow || c.path?.length || c.decorWork || i.ride || i.swimming) && (i.lesson = null, this.notify("训练中断，已消耗的体力不返还", "quiet")), l7(this, t);
      let u = !!(o || s || c.path?.length);
      c.swing > 0 && (c.swing = u || i.panic ? 0 : Math.max(0, c.swing - t));
      let d = this.load, f = this.limit, y = d > f || i.stamina < 3, g = l && u && !y && i.stamina > 3, M = ic(this, g) * (i.hunger < 8 ? 0.8 : 1) * (y ? 0.6 : 1), p = u ? (g ? 13 - 2 * this.rank("run") : 0.24 + 0.22 * d / f) * Ei(this) : 0, m = this.hot > 0 || this.work || i.lesson?.id === this.controlId ? 0 : !i.hunger || !i.thirst ? 0.55 : 2.5;
      if (!i.ride && !i.swimming && !a && !this.linkWorld?.assisting?.() && !i.inside?.decorWork && !i.inside?.rest?.active && !i.manualJob && !i.farmWork && !i.fishing && !i.entryWork && (i.stamina = Math.min(100, Math.max(0, i.stamina + t * (u ? -p : m)))), i.inside) Qb(this, t, r, M), i.autoSurvive && Ub(this);
      else if (!(a || T6(this, t, r, M))) if (o || s) {
        this.cancelMotion();
        let T = o + 2 * s, A = 2 * s - o, S = Math.hypot(T, A);
        Eo(this.nav, n, T / S * M * t, A / S * M * t);
      } else if (this.follow) {
        let { id: T, op: A } = this.follow, S = this.byId.get(T);
        S ? Ve(n, S) <= hh ? this.interact(S, A) : _t(this.nav, n, t, M) || this.interact(S, A) : this.cancelMotion();
      } else _t(this.nav, n, t, M);
      yf(this, t), f6(this, t), Td(this, t), lf(this, t), tc(this, t);
      for (let T of i.fx) T.time -= t;
      if (i.fx.length && (i.fx = i.fx.filter((T) => T.time > 0)), this.location(), this.reveal(), this.work && (this.work.t += t, this.work.t >= this.work.duration)) {
        let { id: T, op: A } = this.work;
        this.work = null, this.finishWork(this.byId.get(T), A);
      }
      i.hunger = Math.max(0, i.hunger - 0.21 * t), i.thirst = Math.max(0, i.thirst - (g ? 0.64 : 0.32) * t), (!i.hunger || !i.thirst || !i.sandbox && i.infect >= 85) && (this.hp -= t * 0.62), this.updateWorkers(t), Hd(this, t, g), this.updateEnemies(t), i.sandbox && (mf(this, t), Q1(this, t), nf(this, t)), i.cityVersion && (sa(this, t), Rb(this, t), d7(this, t), _b(this, t)), i.timer >= zn && (i.timer -= zn, this.tick()), this.hp <= 0 || i.infect >= 100 ? (this.abortAction(), Xt(this, this.controlId), this.hp = 0, this.cancelMotion(), i.inside && Ot(this), i.dead = true, this.pending.push({ kind: "dead" })) : i.inside?.rest && Yy(this, t) === "slept" && !i.autoSurvive && i.firstSteps?.active && (i.firstSteps.slept = true);
    }
    save(t = qx, r = Date.now()) {
      if (this.awayRunning) return false;
      this.d.cityVersion && t === 0 && (ff(this, r), this.d.longAwayVersion = 1, this.d.harborRevision = 4), this.s.x = Math.round(this.p.x), this.s.y = Math.round(this.p.y), this.d.fog = Array.from(this.visited), this.w.harbor = this.d;
      try {
        let i = g5(this.def, this.s, t);
        return this.lastSave = this.d.time, i;
      } finally {
        delete this.w.harbor;
      }
    }
  };
  var u7 = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), Os = () => u7(crypto.getRandomValues(new Uint8Array(12))), ln = async (e, t) => u7(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e + t)))), Xr = (e) => typeof e == "string" && /^[a-f0-9]{24}$/.test(e), nc = (e) => typeof e == "string" && /^[a-f0-9]{64}$/.test(e);
  var qd = structuredClone, zd = (e, t) => Number.isInteger(e) && e >= 0 && e <= t, Gx = (e) => typeof e == "string" && /^room_[A-Za-z0-9_-]{1,75}$/.test(e), gh = "柜内物资已变化，请核对后再取放", $d = "无法保存此次取放，请检查浏览器存储", ei = (e) => e.items.map((t) => [t.k, t.n, t.hp ?? -1, +!!t.deposited, t.expires ?? -1]), Cn = (e, t) => JSON.stringify(e) === JSON.stringify(t), Ux = (e) => {
    if (!Array.isArray(e) || e.length !== 5) return false;
    let [t, r, i, n, o] = e;
    return typeof t != "string" || !zd(r, 288) || !r || !zd(n, 1) || !Number.isFinite(o) || o < -1 || o > 1e9 ? false : Object.hasOwn(Qe, t) ? r === 1 && (i === -1 || Number.isFinite(i) && i >= 0 && i <= Qe[t].life) : i === -1 && (t === "ammo" || Object.hasOwn(He, t));
  };
  function f7(e, t) {
    let r = ei(t);
    for (let i = 0; i < r.length; i++) {
      let n = t.items[i];
      n.expires != null && (r[i][4] = n.linkedExpiry ?? Math.max(0, n.expires + (e.d.linkSkyOffset || 0)));
    }
    return r;
  }
  function Oa(e, t = 24) {
    if (!Array.isArray(e) || e.length > t || !e.every(Ux)) return;
    let r = e.map(([i, n, o, s, l]) => ({ k: i, n, ...o >= 0 ? { hp: o } : {}, ...s ? { deposited: true } : {}, ...l >= 0 ? { expires: l } : {} }));
    if (zi(r) <= t) return r;
  }
  function p7(e, t, r) {
    let i = (o) => [o[0], ...o.slice(2)];
    if (r) {
      if (t.length < e.length || t.length > e.length + 1) return false;
      let o = 0;
      for (let s = 0; s < t.length; s++) {
        let l = e[s], a = t[s];
        if (!Cn(l, a)) {
          if (!a[3] || l && (a[1] <= l[1] || !Cn(i(l), i(a)))) return false;
          o++;
        }
      }
      return o === 1;
    }
    if (Cn(e, t)) return false;
    let n = 0;
    for (let o of t) {
      for (; n < e.length && (e[n][1] < o[1] || !Cn(i(e[n]), i(o))); ) n++;
      if (n++ >= e.length) return false;
    }
    return t.reduce((o, s) => o + s[1], 0) < e.reduce((o, s) => o + s[1], 0) && t.length <= e.length;
  }
  function vh(e, t) {
    return qd({ bag: e.bag, kit: e.d.kit, count: e.d.gathered, theft: e.d.nextTheft, box: t });
  }
  function oc(e, t) {
    for (let r of Object.keys(e)) Object.hasOwn(t, r) || delete e[r];
    Object.assign(e, qd(t));
  }
  function Ts(e, t, r) {
    oc(e.bag, r.bag), oc(e.d.kit, r.kit), e.d.gathered = r.count, e.d.nextTheft = r.theft, oc(t, r.box);
  }
  function Ho(e) {
    try {
      return !!e.save(0);
    } catch {
      return false;
    }
  }
  function h7(e, t) {
    let r = qd(e.items);
    for (let i of t.items) {
      let n = r.find((o) => o.n >= i.n && o.k === i.k && o.hp === i.hp && o.deposited === i.deposited && o.expires === i.expires);
      if (!n) throw Error("Inventory changed");
      n.n -= i.n;
    }
    return r.filter((i) => i.n > 0);
  }
  async function xf(e, t, r = true) {
    let i = e.d.cabinetPending;
    if (!i || !Xr(t) || e.linkWorld) return "请核对回执编号";
    let n;
    try {
      n = await ln(i.ticket, t);
    } catch {
      return "无法验证回执";
    }
    if (i !== e.d.cabinetPending || e.awayRunning) return "这笔取放已经处理或正在恢复";
    let o = i.yes === n;
    if (!o && n !== i.no) return "回执与这笔取放不符";
    if (e.controlId !== i.actor) return "请切换到原操作角色后结算";
    let s = vh(e, {}), l = qd(!o && i.refund ? i.refund : i.items);
    if (o !== i.put || !o && i.refund) for (; l.length; ) {
      let a = l.at(-1), c = a.n;
      if (Es(e, l, l.length - 1), c === a.n) return Ts(e, {}, s), "请先腾出背包空间和负重，再用同一回执领取";
    }
    return delete e.d.cabinetPending, r && !Ho(e) ? (Ts(e, {}, s), e.d.cabinetPending = i, $d) : i.refund ? o ? "已补发换来的物品" : "交换未完成，已退回原物资" : o ? i.put ? "房主已收到寄存品" : "柜中物资已补发至背包" : i.put ? "寄存未完成，已退回背包" : "本次取物未获确认，没有扣减背包";
  }
  var If = class {
    constructor(t) {
      this.w = t, this.g = t.g, this.queue = [], this.issued = 0, this.received = 0, this.versions = /* @__PURE__ */ new Map(), this.observed = /* @__PURE__ */ new Map(), this.latest = /* @__PURE__ */ new Map();
    }
    observe(t, r) {
      this.observed.set(t, ei(r));
    }
    protectionChanged(t) {
      let r = [];
      if (this.w.host) for (let [i, n] of this.latest) {
        let o = this.g.d.containers[i];
        o && t.has(o.roomId) !== this.w.secured.has(o.roomId) && Cn(ei(o), n) && r.push([i, o, n]);
      }
      xn(this.g);
      for (let [i, n, o] of r) {
        let s = ei(n);
        s.length === o.length && this.latest.set(i, s);
      }
    }
    find(t, r = false) {
      let { id: i, room: n, floor: o } = t, s = this.g;
      if (!Gx(i) || s.d.removed[i] || typeof n != "string") return;
      let l = this.w.peer();
      if (r && (!l || l.dead || l.room !== n || l.floor !== o || Ut(s, n))) return;
      let a = Wo(s, n, o, true), c = a?.plan.props.find((u) => u.id === i);
      if (!(!c || r && Se(l, c) > 1.25)) return s.d.containers[i];
    }
    packet(t, r) {
      return { id: t, room: r.roomId, floor: r.floor || 0, rows: this.w.host ? ei(r) : f7(this.g, r), counted: !!r.counted, revision: this.versions.get(t) || 0 };
    }
    broadcast(t, r, i = {}) {
      let n = { op: "box", ...this.packet(t, r), ...i };
      i.req && (this.lastReply = n), this.w.send(n);
    }
    changed(t, r) {
      this.versions.set(t, (this.versions.get(t) || 0) + 1), this.latest.set(t, ei(r));
    }
    act(t, r, i, n, o, s) {
      let l = this.w, a = this.g;
      if (this.pending || a.awayRunning || a.d.cabinetPending) return o("请先结算上一笔取放或换物");
      if (!l.peer()) return o("正在等候同伴连接，请稍后再试");
      if (l.lockedSpot(t)) return o("同伴正在拆除此处");
      if (this.observed.has(t) && !Cn(this.observed.get(t), ei(r))) return o(gh);
      if (l.exchangeBusy()) return o("请先完成同行换物");
      let c = vh(a, r), u = n(), d = vh(a, r), f = ei(c.box), y = ei(d.box);
      if (Cn(f, y)) return o(u);
      if (l.host && !s) return Ho(a) ? (this.changed(t, r), this.broadcast(t, r), o(u)) : (Ts(a, r, c), o($d));
      Ts(a, r, c);
      let g = i === "stashPut", M = ++this.issued, p = Os(), m = this.pending = { id: t, before: c, after: d, box: r, put: g, req: M, ticket: p, note: u, done: o, virtual: s, time: Date.now(), actor: a.controlId };
      if (m.msg = { op: "boxHello", req: M, ticket: p, kind: s?.kind }, !l.send(m.msg)) return this.pending = null, o("取放未发送，已撤销");
      a.notify("正在与房主确认柜内物资", "quiet");
    }
    async prepare({ req: t, ticket: r, kind: i }) {
      if (!this.w.host && i !== "chest" || !Xr(r) || !zd(t, 1e8) || t <= this.received) return;
      if (this.approval?.ticket === r) {
        this.approval.msg && this.w.send(this.approval.msg);
        return;
      }
      let n = this.approval = { req: t, ticket: r, kind: i, yes: Os() }, o = Os(), s, l;
      try {
        [s, l] = await Promise.all([ln(r, n.yes), ln(r, o)]);
      } catch {
      }
      this.w.closed || n !== this.approval || (s && l && (this.g.d.cabinetReceipt = { ticket: r, key: o, ok: false }, Ho(this.g) || (s = null)), n.msg = { op: "boxReady", req: t, ticket: r, yes: s, no: l }, this.w.send(n.msg));
    }
    ready({ req: t, ticket: r, yes: i, no: n }) {
      let o = this.pending, s = this.g;
      if (!o || o.msg.op !== "boxHello" || o.req !== t || o.ticket !== r) return;
      let { put: l, box: a, before: c, after: u, id: d, actor: f } = o;
      if (!nc(i) || !nc(n) || i === n || s.controlId !== f) return this.pending = null, o.done($d);
      let y = o.virtual?.kind === "deal";
      if (y) {
        let { give: M, pay: p } = o.virtual;
        if (!(s.bag[M] >= p)) return this.pending = null, o.done(gh);
        s.bag[M] -= p;
      } else l ? (Ts(s, a, u), oc(a, c.box)) : oc(a, u.box);
      let g = l ? h7(u.box, c.box) : h7(c.box, u.box);
      s.d.cabinetPending = { ticket: r, actor: f, put: l, yes: i, no: n, items: g }, y && (s.d.cabinetPending.refund = [{ k: o.virtual.give, n: o.virtual.pay }]), o.msg = { op: "boxRequest", req: t, ticket: r, put: l, ...this.packet(d, c.box), next: this.w.host ? ei(u.box) : f7(s, u.box), counted: !!u.box.counted, virtual: o.virtual }, (!Ho(s) || !this.w.send(o.msg)) && (Ts(s, a, c), delete s.d.cabinetPending, this.pending = null, Ho(s), o.done("取放未发送，已撤销"));
    }
    request(t) {
      if (!this.w.host && t.virtual?.kind !== "chest" || !zd(t.req, 1e8) || !t.req) return;
      if (t.req <= this.received) {
        this.lastReply?.req === t.req && this.w.send(this.lastReply);
        return;
      }
      let r = this.approval;
      if (!r?.msg?.yes || t.ticket !== r.ticket || t.req !== r.req || t.virtual?.kind !== r.kind) return;
      if (this.received = t.req, t.virtual) return this.requestVirtual(t, r);
      let { req: i, id: n } = t, o = this.find(t, true), s = Oa(t.next);
      if (!o) return this.lastReply = { op: "box", req: i, id: n, ok: false }, this.w.send(this.lastReply);
      let l = ei(o);
      if (this.w.lockedSpot(n) || typeof t.put != "boolean" || !s || !Cn(t.rows, l) || t.revision !== (this.versions.get(n) || 0) || !p7(l, t.next, t.put)) return this.broadcast(n, o, { req: i, ok: false });
      let a = qd(o);
      o.items = s, o.counted = o.counted || t.counted === true;
      for (let d of s) d.expires != null && (this.g.d.nextTheft = Math.min(this.g.d.nextTheft ?? 1 / 0, d.expires));
      let c = this.g.d, u = c.cabinetReceipt;
      if (c.cabinetReceipt = { ticket: r.ticket, key: r.yes, ok: true }, !Ho(this.g)) return c.cabinetReceipt = u, oc(o, a), this.broadcast(n, o, { req: i, ok: false });
      this.changed(n, o), this.broadcast(n, o, { req: i, ok: true });
    }
    requestVirtual(t, r) {
      let { req: i, id: n, put: o } = t, s = Oa(t.next, 60), l = (d) => {
        this.lastReply = { op: "box", req: i, id: n, ok: d, virtual: true, ticket: t.ticket, ...d ? { rows: t.next } : {} }, this.w.send(this.lastReply);
      };
      if (typeof n != "string" || n.length > 64 || !s || typeof o != "boolean") return l(false);
      let a = this.w.village.check(t, s, ei, p7);
      if (!a) return l(false);
      let c = this.g.d, u = c.cabinetReceipt;
      if (c.cabinetReceipt = { ticket: r.ticket, key: r.yes, ok: true }, !Ho(this.g)) return c.cabinetReceipt = u, a.undo(), l(false);
      this.w.village.publish(), l(true);
    }
    update(t) {
      let r = this.pending, i = this.g;
      if (t.req && r?.virtual) {
        if (!t.virtual || r.msg.op !== "boxRequest" || t.req !== r.req || t.ticket !== r.ticket || t.id !== r.id || r.actor !== i.controlId || t.ok !== false && (t.ok !== true || !Cn(t.rows, r.msg.next))) return;
        Ts(i, r.box, t.ok ? r.after : r.before), delete i.d.cabinetPending, this.pending = null;
        for (let l of this.queue.splice(0)) this.update(l);
        Ho(i) || this.w.fail($d), r.done(t.ok ? r.note : "物资已变化或离开交互范围，请重新核对");
        return;
      }
      if (this.w.host || t.req && (!r || t.req !== r.req || t.id !== r.id || r.msg.op !== "boxRequest")) return;
      if (!t.req && r && r.id === t.id) {
        this.queue.push(t);
        return;
      }
      let n = Oa(t.rows), o = zd(t.revision, 1e9) && t.revision >= (this.versions.get(t.id) || 0), s = n && o && this.find(t);
      if (t.req) {
        if (t.ok !== false && (!s || t.ok !== true || !Cn(t.rows, r.msg.next)) || r.actor !== i.controlId) return;
        Ts(i, r.box, t.ok ? r.after : r.before), delete i.d.cabinetPending, this.pending = null;
      }
      if (s) {
        for (let l of n) l.expires != null && (l.linkedExpiry = l.expires, l.expires = Math.max(0, l.expires - (i.d.linkSkyOffset || 0)));
        s.items = n, s.counted = t.counted === true, this.versions.set(t.id, t.revision);
        for (let l of n) l.expires != null && (i.d.nextTheft = Math.min(i.d.nextTheft ?? 1 / 0, l.expires));
      }
      if (t.req) {
        for (let l of this.queue.splice(0)) this.update(l);
        Ho(i) || this.w.fail($d), r.done(t.ok ? r.note : gh);
      }
    }
    tick() {
      let t = this.pending;
      if (t) {
        if (Date.now() - t.time > 2e4) return this.w.fail("柜内取放未获确认，已断开直连。");
        Date.now() - t.time > (t.retry || 0) + 2e3 && (t.retry = Date.now() - t.time, this.w.send(t.msg));
      }
      if (!(!this.w.host || performance.now() < (this.audit || 0))) {
        this.audit = performance.now() + 1e3;
        for (let [r, i] of this.latest) {
          let n = this.g.d.containers[r];
          n ? Cn(ei(n), i) || (this.changed(r, n), this.broadcast(r, n)) : this.latest.delete(r);
        }
      }
    }
    stop() {
      this.pending && (this.pending = null, this.g.log(this.g.d.cabinetPending ? "柜子取放尚未结算。请向同伴索取本局柜子回执，在「同行换物」核对。" : "柜子取放未发送，已撤销。"));
    }
  };
  var m7 = 1e9, Ai = (e, t, r) => Number.isInteger(e) && e >= t && e <= r, to = (e, t, r) => Number.isFinite(e) && e >= t && e <= r, Gd = (e) => typeof e == "string" && /^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,120}$/.test(e) && !Object.hasOwn(Object.prototype, e), ac = (e) => typeof e == "string" && /^built:[1-9]\d{0,8}$/.test(e), w7 = (e) => typeof e == "string" && /^room_[a-zA-Z0-9_-]{1,75}$/.test(e), nr = (e, t = "世界快照无效，已保留本机进度。") => {
    if (!e) throw Error(t);
  }, ro = (e, t) => (nr(Array.isArray(e) && e.length <= t), e), Cs = (e, t) => (nr(ro(e, t).length === t), e), Zx = (e, t) => {
    let r = ro(e, t);
    return nr(r.every(Gd)), r;
  }, wh = (e) => ["open", "broken", "locked"].includes(e), y7 = (e) => [e.id, e.kind, e.x, e.y, e.turn || 0, e.level || 1, e.hp || 0, e.stack || 1], b7 = (e) => e.filter((t) => t.hp > 0).map((t) => [t.x, t.y, t.hp, t.maxHp || t.hp, t.seed >>> 0, t.facing || 0, !!t.raid]);
  function g7(e) {
    return ro(e, 112).map((t) => {
      let [r, i, n, o, s, l, a] = Cs(t, 7);
      return nr(to(r, -1, 98) && to(i, -1, 98) && to(n, 1e-3, 1e3) && to(o, n, 1e3) && Ai(s, 0, 4294967295) && to(l, -40, 40)), { x: r, y: i, hp: n, maxHp: o, seed: s, facing: l, raid: a === true, cd: 0.7, wait: 0, path: [], stun: 0, moving: false };
    });
  }
  function v7(e, t) {
    let [r, i, n, o, s, l, a, c] = Cs(e, 8);
    nr(ac(r) && +r.slice(6) <= t && Gd(i) && Object.hasOwn(Ge, i) && i !== "shelter"), nr(Ai(n, 0, 95) && Ai(o, 0, 95) && Ai(s, 0, 3) && Ai(l, 1, 10) && to(a, 0, 3 * Pt(i, l)) && Ai(c, 1, 3));
    let u = { id: r, kind: i, x: n, y: o, turn: s, level: l, hp: a, rotation: i === "container" ? s % 2 : 0, w: Ge[i][1], h: Ge[i][2] };
    return i === "container" && (u.stack = c), Zr(u, (d, f) => nr(Ai(d, 0, 95) && Ai(f, 0, 95))), u;
  }
  var sc = (e = {}) => Object.entries(e);
  function Yx(e) {
    let { d: t } = e;
    return { layout: { seed: t.layoutSeed, region: t.region, starterId: t.starterId, zoning: t.zoning }, clock: [t.time, t.climate.startMonth], sequence: e.site.sequence, buildings: e.buildings.filter((r) => ac(r.id)).map(y7), removed: Object.keys(t.removed).filter((r) => t.removed[r]), shells: sc(t.thresholds).filter(([r]) => !t.removed[r]).map(([r, i]) => [r, i.hp, i.max, i.door, i.window, sc(i.upperWindows), sc(i.frames), i.collapsed ? ac(r) && i.footprint ? y7(i.footprint) : true : false]), cabinets: sc(t.containers).filter(([r]) => w7(r) && !t.removed[r]).map(([r, i]) => [r, i.roomId, i.floor || 0, !!i.counted, ei(i)]), rooms: sc(t.interiors).filter(([r, i]) => !t.removed[r] && i.floors).map(([r, i]) => [r, i.cycle || 0, Number.isFinite(i.left) ? Math.max(0, t.time - i.left) : null, i.floors.map((n) => b7(n.enemies || []))]), street: b7(t.enemies) };
  }
  function Kx(e) {
    let t = e.d, r = e.p, i = t.inside;
    if (i && (!e.byId.has(i.id) || e.byId.get(i.id).collapsed || i.worksite) && (t.inside = null, t.entryWork = null, t.lesson = null, e.log("原地点已改变，回到附近的街道。")), t.ride || t.swimming || e.nav.free(r.x, r.y)) return;
    let n = 1 / 0, o;
    for (let s = 0; s < 9216; s++) {
      let l = s % 96, a = Math.floor(s / 96), c = (l - r.x) ** 2 + (a - r.y) ** 2;
      c < n && e.nav.free(l, a) && (o = { x: l, y: a }, n = c);
    }
    nr(o), Object.assign(r, o, { moving: false, path: [] }), t.inside && (t.inside.outside = o);
  }
  function Jx(e, t) {
    let r = e.d, i = t.sequence, n = Zx(t.removed, 25e3);
    nr(Ai(i, 0, 999999999));
    let o = [r.baseId, ...Object.values(r.personalHomes || {}).map((u) => u.id), ...Object.keys(r.inheritedHomes || {})].filter(Boolean), s = /* @__PURE__ */ new Map();
    for (let u of ro(t.buildings, 4096)) {
      let d = v7(u, i);
      nr(!s.has(d.id)), s.set(d.id, d);
    }
    for (let u of Object.keys(r.removed)) u.startsWith("flight:") && delete r.removed[u];
    for (let u of n) o.includes(u) || (r.removed[u] = true);
    for (let u of e.buildings) ac(u.id) && !s.has(u.id) && !o.includes(u.id) && e.disable(u);
    e.site.buildings = e.buildings.filter((u) => !ac(u.id) || o.includes(u.id));
    let l = /* @__PURE__ */ new Set();
    for (let u of s.values()) o.includes(u.id) || (Zr(u, (d, f) => {
      let y = Ye(d, f);
      nr(!l.has(y)), l.add(y);
    }), delete r.removed[u.id], e.site.buildings.push(u));
    e.site.sequence = Math.max(i, e.site.sequence);
    let a = r.manualJob;
    if (a && r.removed[a.id] && $r(e), a?.plan || r.waitingSite) {
      let u = a?.plan || r.waitingSite, d = false;
      Zr(u, (f, y) => {
        l.has(Ye(f, y)) && (d = true);
      }), d && (a?.plan ? $r(e) : r.waitingSite = null);
    }
    e.refresh();
    let c = new Map(e.objects.map((u) => [u.id, u]));
    for (let u of ro(t.shells, 5100)) {
      let [d, f, y, g, M, p, m, T] = Cs(u, 8);
      if (nr(Gd(d) && to(y, 1, 1e6) && to(f, 0, 1e6) && wh(g) && wh(M)), r.removed[d] || o.includes(d)) continue;
      let A = { hp: f, max: y, door: g, window: M, key: !!r.thresholds[d]?.key, quiet: 0 };
      if (T) {
        let S = ac(d) ? v7(T, i) : c.get(d);
        if (!S) continue;
        nr(S.id === d), S.collapsed = true, S.floors = 0, A.collapsed = true, A.footprint = { ...S }, delete r.interiors?.[d];
      } else if (!e.byId.has(d)) continue;
      for (let S of ro(p, 50)) {
        let [V, $] = Cs(S, 2);
        nr(typeof V == "string" && /^[1-9]\d?$/.test(V) && wh($)), (A.upperWindows ??= {})[V] = $;
      }
      for (let S of ro(m, 51)) {
        let [V, $] = Cs(S, 2);
        nr(typeof V == "string" && /^(door|window\d{1,2})$/.test(V) && ["gone", "rebuilt"].includes($)), (A.frames ??= {})[V] = $;
      }
      r.thresholds[d] = A;
    }
    for (let u of Object.keys(r.interiors || {})) r.removed[u] && delete r.interiors[u];
    for (let u of Object.keys(r.thresholds)) r.removed[u] && delete r.thresholds[u];
    for (let [u, d] of sc(r.containers)) (r.removed[u] || r.removed[d.roomId] || r.thresholds[d.roomId]?.collapsed) && delete r.containers[u];
    Bd(e), e.refresh(), Kx(e);
  }
  function k7(e, t, r) {
    let { d: i } = e;
    r && (nr(r.region === i.region && r.seed === i.layoutSeed && r.starterId === i.starterId), JSON.stringify(i.zoning) !== JSON.stringify(r.zoning) && (i.zoning = r.zoning, u1(e), e.refresh()));
    let [n, o] = Cs(t.clock, 2);
    nr(to(n, 0, m7) && Ai(o, 1, 12)), Jx(e, t), i.linkSkyOffset = n - i.time, i.climate.startMonth = o, i.climate.stamp = -1, i.enemies = g7(t.street);
    for (let l of ro(t.rooms, 5100)) {
      let [a, c, u, d] = Cs(l, 4);
      if (nr(Gd(a) && Ai(c, 0, 1e6) && (u == null || to(u, 0, m7))), !(!e.byId.has(a) || i.thresholds[a]?.collapsed)) for (let [f, y] of ro(d, 50).entries()) {
        let g = Wo(e, a, f);
        g && (g.state.enemies = g7(y), g.record.cycle = c, u != null && a !== i.inside?.id ? g.record.left = i.time - u : delete g.record.left);
      }
    }
    let s = /* @__PURE__ */ new Set();
    for (let l of ro(t.cabinets, 15e3)) {
      let [a, c, u, d, f] = Cs(l, 5);
      if (nr(w7(a) && Gd(c) && Ai(u, 0, 49)), i.removed[c] || i.removed[a] || !e.byId.has(c) || i.thresholds[c]?.collapsed) continue;
      let y = c + "#" + u;
      s.has(y) || (Wo(e, c, u, true), s.add(y));
      let g = i.containers[a];
      if (!g) continue;
      let M = Oa(f);
      nr(g.roomId === c && (g.floor || 0) === u && M);
      for (let p of M) p.expires != null && (p.linkedExpiry = p.expires, p.expires = Math.max(0, p.expires - n + i.time), i.nextTheft = Math.min(i.nextTheft ?? 1 / 0, p.expires));
      g.items = M, g.counted = d === true;
    }
    I7(e);
  }
  function I7(e) {
    for (let t of e.d.enemies) delete t.linkId;
    for (let t of Object.values(e.d.interiors || {})) for (let r of t.floors || []) for (let i of r.enemies || []) delete i.linkId;
  }
  var kh = (e) => {
    let t = e.d.cabinetReceipt;
    if (t && Xr(t.ticket) && Xr(t.key)) return [t.ticket, t.key];
  };
  async function Ih(e, t) {
    let r = e.d.cabinetPending;
    if (!r || !Array.isArray(t) || r.ticket !== t[0] || !Xr(t[1])) return;
    let i = await xf(e, t[1], false);
    i && e.log(i);
  }
  var Mf = (e) => e + ":2";
  function xh(e) {
    if (e?.role !== "guest" || !e.bond) return;
    let t = Mf(e.saveKey);
    if (localStorage.getItem(t)) return;
    let r = localStorage.getItem(e.saveKey + ":0");
    nr(r, "缺少同行者存档。"), localStorage.setItem(t, r);
  }
  function x7(e) {
    let r = e.role === "guest" && localStorage.getItem(Mf(e.saveKey)), i = new di(r ? 2 : 0, true, true, e), { d: n } = i, o = n.pairEpoch;
    return nr(o?.world === e.bond.world && !o.fork && o.role === e.role && Ai(o.seq, 0, 1e8) && n.layoutSeed === e.seed && n.region === e.region, "配对记录与本机存档不符，未覆盖原进度。"), i;
  }
  function Mh(e, t) {
    let { seq: r, confirmed: i = 0, role: n } = e.d.pairEpoch;
    nr(Ai(t, n === "host" ? i : r, n === "host" ? r : 1e8), "对方存档版本早于已确认的联机进度，已阻止回退。");
  }
  function M7(e) {
    let t = e.d.pairEpoch;
    !t || t.role !== "host" || t.confirmed === t.seq || e.awayRunning || (t.confirmed = t.seq, e.save(0) || e.notify("无法保存联机确认，请检查本机空间。", "quiet"));
  }
  async function S7(e, t) {
    return await ec(e, { now: Date.now(), cancelled: t }), nr(!t()), I7(e), Yx(e);
  }
  var Qx = { nyc: [40.75, -73.99], la: [34.05, -118.24], sanfrancisco: [37.77, -122.42], chicago: [41.88, -87.63], miami: [25.77, -80.19], seattle: [47.61, -122.33], boston: [42.36, -71.06], toronto: [43.65, -79.38], vancouver: [49.28, -123.12], mexicocity: [19.43, -99.13], havana: [23.13, -82.38], sg: [1.35, 103.82], tokyo: [35.68, 139.69], osaka: [34.69, 135.5], seoul: [37.57, 126.98], beijing: [39.9, 116.41], shanghai: [31.23, 121.47], guangzhou: [23.13, 113.26], shenzhen: [22.54, 114.06], hongkong: [22.32, 114.17], taipei: [25.04, 121.56], hangzhou: [30.27, 120.16], chengdu: [30.66, 104.07], chongqing: [29.56, 106.55], wuhan: [30.59, 114.31], xiamen: [24.48, 118.09], harbin: [45.76, 126.64], bangkok: [13.76, 100.5], kualalumpur: [3.14, 101.69], jakarta: [-6.21, 106.85], manila: [14.6, 120.98], hanoi: [21.03, 105.85], mumbai: [19.08, 72.88], delhi: [28.61, 77.21], dubai: [25.2, 55.27], istanbul: [41.01, 28.98], london: [51.51, -0.13], paris: [48.86, 2.35], berlin: [52.52, 13.41], amsterdam: [52.37, 4.9], venice: [45.44, 12.32], rome: [41.9, 12.5], barcelona: [41.39, 2.17], lisbon: [38.72, -9.14], stockholm: [59.33, 18.07], moscow: [55.75, 37.62], prague: [50.08, 14.44], rio: [-22.91, -43.17], saopaulo: [-23.55, -46.63], buenosaires: [-34.6, -58.38], santiago: [-33.45, -70.67], lima: [-12.05, -77.04], bogota: [4.71, -74.07], cairo: [30.04, 31.24], capetown: [-33.92, 18.42], nairobi: [-1.29, 36.82], lagos: [6.52, 3.38], casablanca: [33.57, -7.59], sydney: [-33.87, 151.21], melbourne: [-37.81, 144.96], brisbane: [-27.47, 153.03], auckland: [-36.85, 174.76], perth: [-31.95, 115.86] };
  function E7(e) {
    return Qx[dt[e]?.city];
  }
  var Xx = { 晴: [0, 1], 多云: [2, 3], 雾: [45, 48], 小雨: [51, 53, 55, 56, 57, 61, 63, 66, 80], 暴雨: [65, 67, 81, 82, 95, 96, 99], 小雪: [71, 73, 77, 85], 大雪: [75, 86] }, A7 = new Map(Object.entries(Xx).flatMap(([e, t]) => t.map((r) => [r, e])));
  function Sf(e) {
    return A7.get(e);
  }
  function lc(e, t) {
    return !!e && typeof e == "object" && !Array.isArray(e) && Object.keys(e).length === 4 && e.region === t && !!E7(t) && A7.has(e.code) && Number.isInteger(e.temp) && e.temp >= -90 && e.temp <= 65 && Number.isSafeInteger(e.time) && e.time >= 946684800 && e.time <= 4102444800;
  }
  function Ud(e, t = e?.stamp) {
    return !!e && t >= 7 && t < 12 && lc(e.openingWeather, e.region);
  }
  function Sh(e) {
    return new Intl.DateTimeFormat("zh-CN", { timeZone: Zu(e.region), month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(e.time * 1e3);
  }
  var Eh = '<a href="https://open-meteo.com/" rel="noreferrer" target="_blank">Open-Meteo</a> · <a href="https://creativecommons.org/licenses/by/4.0/" rel="noreferrer" target="_blank">CC BY 4.0</a> · 气温取整，天气代码已映射';
  function Zd(e) {
    return Ud(e) ? '<small class="source9">当地 ' + Sh(e.openingWeather) + " 模型快照，游戏内中午转回气候模拟。<br>" + Eh + "</small>" : "";
  }
  async function O7(e, t) {
    let [r, i] = E7(e), n = new URLSearchParams({ latitude: r, longitude: i, current: "temperature_2m,weather_code", timeformat: "unixtime", temperature_unit: "celsius" }), o = await fetch("https://api.open-meteo.com/v1/forecast?" + n, { signal: t, credentials: "omit", referrerPolicy: "no-referrer", redirect: "error", cache: "no-store" });
    if (!o.ok) throw Error("weather status");
    let { current: s } = await o.json();
    if (!Number.isFinite(s?.temperature_2m)) throw Error("temperature");
    let l = { region: e, time: s.time, code: s.weather_code, temp: Math.round(s.temperature_2m) };
    if (!lc(l, e) || Math.abs(Date.now() / 1e3 - l.time) > 7200) throw Error("weather age");
    return l;
  }
  var T7 = (e) => (e - 32) / 1.8, C7 = (e) => e * 25.4, cn = (e, t, r, i) => ({ range: e, swing: t, mean: r, rain: i }), eM = { nyc: { range: 5, swing: 5, mean: [33.7, 35.9, 42.8, 53.7, 63.2, 72, 77.5, 76.1, 69.2, 57.9, 48, 39.1].map(T7), rain: [3.64, 3.19, 4.29, 4.09, 3.96, 4.54, 4.6, 4.56, 4.31, 4.38, 3.58, 4.38].map(C7) }, la: { range: 6, swing: 3.5, mean: [58.4, 59, 61.1, 63.6, 65.9, 69.3, 73.3, 74.7, 73.6, 69.3, 63, 57.8].map(T7), rain: [3.29, 3.64, 2.23, 0.69, 0.32, 0.09, 0.02, 0, 0.13, 0.58, 0.78, 2.48].map(C7) }, tokyo: { range: 4, swing: 4, mean: [5.4, 6.1, 9.4, 14.3, 18.8, 21.9, 25.7, 26.9, 23.3, 18, 12.5, 7.7], rain: [59.7, 56.5, 116, 133.7, 139.7, 167.8, 156.2, 154.7, 224.9, 234.8, 96.3, 57.9] }, sg: { range: 3.2, swing: 1.4, mean: [26.8, 27.3, 27.8, 28.2, 28.6, 28.5, 28.2, 28.1, 28, 27.9, 27.2, 26.8], rain: [221.6, 105.1, 151.7, 164.3, 164.3, 135.3, 146.6, 146.9, 124.9, 168.3, 252.3, 331.9] }, ocean: cn(4, 3, [5, 6, 8, 11, 14, 17, 19, 19, 16, 12, 8, 6], [100, 80, 74, 65, 65, 60, 49, 50, 68, 92, 108, 110]), mild: cn(5, 3, [10, 11, 13, 16, 19, 22, 24, 24, 21, 17, 13, 11], [70, 65, 70, 65, 67, 82, 105, 87, 80, 90, 75, 70]), marine: cn(4, 2, [11, 12, 13, 14, 15, 16, 17, 18, 18, 17, 14, 11], [110, 95, 82, 45, 17, 7, 2, 4, 6, 29, 70, 98]), cold: cn(5, 5, [-6, -4, 1, 7, 13, 17, 20, 19, 14, 8, 2, -3], [52, 45, 48, 58, 67, 88, 93, 95, 82, 72, 60, 54]), continental: cn(7, 5, [-17, -12, -2, 7, 15, 21, 24, 22, 15, 6, -5, -15], [8, 8, 13, 26, 55, 90, 150, 125, 66, 30, 14, 10]), drywinter: cn(6, 5, [-3, 0, 6, 14, 20, 24, 27, 26, 21, 13, 6, -1], [7, 8, 16, 30, 55, 93, 212, 155, 64, 30, 15, 8]), desert: cn(8, 4, [18, 20, 23, 27, 31, 35, 37, 37, 34, 29, 24, 20], [14, 16, 12, 5, 2, 0, 0, 0, 0, 1, 4, 10]), coastaldesert: cn(3, 2, [17, 17, 18, 19, 20, 22, 24, 24, 23, 21, 19, 18], [3, 4, 2, 1, 1, 0, 0, 0, 0, 1, 2, 2]), highland: cn(7, 2, [14, 15, 16, 17, 18, 18, 17, 17, 17, 16, 15, 14], [45, 42, 77, 95, 81, 115, 123, 128, 150, 125, 94, 59]), tropical: cn(4, 2, [24, 25, 26, 28, 29, 29, 29, 28, 28, 27, 26, 25], [40, 35, 46, 75, 173, 245, 280, 257, 269, 175, 98, 58]), monsoon: cn(4, 3, [16, 17, 20, 23, 26, 28, 29, 29, 28, 25, 21, 17], [42, 62, 89, 150, 255, 310, 283, 277, 190, 87, 45, 34]), hotmonsoon: cn(7, 4, [14, 18, 23, 30, 34, 35, 31, 30, 29, 26, 20, 15], [20, 25, 19, 16, 30, 85, 221, 242, 126, 18, 9, 14]) }, cc = 4, N7 = (e) => Math.floor(7.2 + (e.time + (e.linkSkyOffset || 0)) * 24 / Je + 1e-9), Ah = (e, t, r) => Math.max(t, Math.min(r, e)), tM = (e) => nd(e.region) ? e.region : "nyc";
  function Bo(e, t) {
    let r = (e ^ Math.imul(t, 2654435761)) >>> 0;
    return r = Math.imul(r ^ r >>> 16, 2146121005), r = Math.imul(r ^ r >>> 15, 2221713035), ((r ^ r >>> 16) >>> 0) / 4294967296;
  }
  function dc(e, t) {
    let r = Uu(e.region), i = eM[r], n = r === "sg", o = Math.floor(t / 24), s = Math.floor(t / 6), l = t % 24, a = Math.max(0, o - e.startDay), c = 1 + (e.startMonth - 1 + Math.floor(a / cc)) % 12, u = T5(e.region) < 0, d = (c - 1 + (u ? 6 : 0)) % 12, f = u ? r === "ocean" ? 5 : r === "mild" ? 2 : 0 : 0, y = i.rain[d], g = i.mean[d] + f * (0.8 + 0.2 * Math.cos(d * Math.PI / 6)), M = n ? c === 12 || c <= 3 ? "东北季风" : c >= 6 && c <= 9 ? "西南季风" : "季风间期" : r === "tropical" ? y >= 140 ? "雨季" : "较干季" : ["冬", "春", "夏", "秋"][Math.floor((d + 1) % 12 / 3)];
    if (Ud(e, t)) return { stamp: t, month: c, season: M, monthDay: a % cc + 1, weather: Sf(e.openingWeather.code), temp: e.openingWeather.temp };
    let p = (Bo(e.seed, 5 * o + 1) * 2 - 1) * i.swing, m = s % 4, T = Bo(e.seed, 5 * s + 2), A = Ah(0.025 + y * 158e-5 + (n && m === 2 ? 0.13 : 0), 5e-3, 0.65), S = r === "marine" || r === "coastaldesert", V = m === 1 || m === 0 ? S ? 0.3 : r === "la" ? 0.15 : 0.08 : S ? 0.13 : 0.025, $ = T < A * (0.12 + y * 75e-5), N = (F) => g + p + i.range * Math.cos((F - 15) * Math.PI / 12) - (T < A ? $ ? 2 : 1 : 0), O = g < 10 && N(m * 6 + 3) <= 1.5, R = T < A ? O ? $ ? "大雪" : "小雪" : $ ? "暴雨" : "小雨" : T < A + V ? "雾" : T < A + V + 0.17 + A * 0.3 ? "多云" : "晴";
    return { stamp: t, month: c, season: M, monthDay: a % cc + 1, weather: R, temp: Math.round(N(l)) };
  }
  function vf(e, t = /* @__PURE__ */ new Date(), r = null) {
    let i = e.d;
    if (!i.cityVersion) return;
    let n = tM(i), o = N7(i), s = i.climate;
    if (!s || s.region !== n || !Number.isInteger(s.startMonth) || s.startMonth < 1 || s.startMonth > 12) {
      let l = lc(r, n), a = Number(new Intl.DateTimeFormat("en-US", { timeZone: Zu(n), month: "numeric" }).format(l ? r.time * 1e3 : t));
      i.climate = { region: n, startMonth: a, startDay: Math.floor(o / 24), seed: (i.layoutSeed ^ 1490435463) >>> 0, casts: 0, caught: 0, snagged: 0 }, l && (i.climate.openingWeather = { ...r });
    }
    Object.assign(i.climate, dc(i.climate, o)), i.fishing?.walking && (i.fishing.resume = true);
  }
  function Ms(e, t) {
    let r = e.d;
    if (!r.cityVersion) return;
    if (!r.climate) return vf(e);
    let i = N7(r);
    r.climate.stamp !== i && Object.assign(r.climate, dc(r.climate, i));
  }
  function Ss(e) {
    let t = e.d, r = t.cityVersion && t.climate;
    if (!r) return { thirst: 1, hunger: 1, noise: 1, scent: 1 };
    let i = r.weather, n = r.temp < 8 ? e.outfit?.body : "", o = t.inside ? 0.25 : t.ride && t.ride !== "kayak" ? 0.5 : 1, s = 1 + o * Ah((8 - r.temp) * 0.021, 0, 0.4) * (n === "coat" ? 0.15 : n === "jacket" ? 0.55 : 1);
    return { thirst: 1 + o * Ah((r.temp - 27) * 0.043, 0, 0.45), hunger: s, noise: i === "暴雨" ? 0.6 : i === "小雨" ? 0.8 : i === "大雪" ? 0.72 : i === "小雪" ? 0.88 : 1, scent: i === "暴雨" ? 0.42 : i === "小雨" ? 0.7 : i === "大雪" ? 0.68 : i === "小雪" ? 0.86 : 1 };
  }
  var R7 = (e) => typeof e == "string" && Object.hasOwn(He, e), j7 = (e) => Number.isInteger(e) && e > 0 && e <= 99, Oh = (e) => Xr(e.id) && R7(e.give) && R7(e.take) && e.give !== e.take && j7(e.qty) && j7(e.want), _7 = (e) => [e.from, e.to, e.give, e.qty, e.take, e.want].join("/"), Ef = (e) => ({ ...e, give: e.take, take: e.give, qty: e.want, want: e.qty, from: e.to, to: e.from }), Th = (e) => He[e.give] + " × " + e.qty + "　换　" + He[e.take] + " × " + e.want, Af = "写入存档失败，请检查浏览器的存储空间。", L7 = "本次换物尚未结算。若连接中断，请向同伴索取回执。";
  function Nh(e) {
    try {
      return !!e.save(0);
    } catch {
      return false;
    }
  }
  function Ch(e, t, r, i, n) {
    let o = Object.hasOwn(e.bag, t), s = e.bag[t], l = e.d[i];
    return e.bag[t] = (s || 0) + r, e.d[i] = n, Nh(e) ? true : (o ? e.bag[t] = s : delete e.bag[t], e.d[i] = l, false);
  }
  var Of = class {
    constructor(t, { send: r, here: i, peer: n, notify: o }) {
      this.g = t, this.send = r, this.here = i, this.peer = n, this.notify = o, this.live = null, this.message = "", this.panel = null;
    }
    get pending() {
      return this.g.d.swapPending;
    }
    get records() {
      return this.g.d.swapReceipts || [];
    }
    label() {
      return this.g.d.cabinetPending && !this.g.linkWorld ? "柜子待结算" : this.pending ? "换物待结算" : this.live ? this.live.stage === "in" ? "收到换物请求" : "换物中" : "";
    }
    reason(t) {
      let r = this.g, i = this.here(), n = this.peer(), o = r.d;
      if (!globalThis.crypto?.subtle) return "请在 HTTPS 网页中换物";
      if (r.linkWorld?.locked()) return "请先等待柜内物资确认";
      if (!i || !n) return "需要双方在线，且使用相同版本";
      if (i.dead || n.dead || o.panic || o.ride || o.swimming || r.awayRunning || r.unavailable(r.controlId)) return "请在两人都能步行时换物";
      if (i.room !== n.room || i.floor !== n.floor || Math.hypot(i.x - n.x, i.y - n.y) > 2.25) return "靠近同伴再交易，室内须在同一楼层";
      if (i.room) {
        if (!ls(r, i, n)) return "请走到同伴面前，不能隔墙交易";
      } else for (let s = 1; s < 8; s++) if (!r.nav.free(i.x + (n.x - i.x) * s / 8, i.y + (n.y - i.y) * s / 8)) return "请绕过障碍再交易";
      return t ? t.from !== i.id || t.to !== n.id ? "换人后请重新发起" : Oh(t) ? r.bag[t.give] >= t.qty ? wt(r, { [t.give]: -t.qty, [t.take]: t.want }) : He[t.give] + "不足" : "请选择两种不同物资，数量为 1 至 99 的整数" : "";
    }
    status(t) {
      this.message = t, this.panel?.open ? this.render() : t && this.notify(t);
    }
    finish(t) {
      this.live = null, this.status(t);
    }
    cancel(t = "换物已取消") {
      let r = this.live;
      r && (r.stage === "ready" ? this.send(this.receipt(r.id)) : this.send({ op: "cancel", id: r.id }), this.finish(t));
    }
    disconnect() {
      this.live && this.cancel("同伴已离开，换物已取消"), this.pending && !this.pending.key ? this.status(L7) : this.panel?.open && this.render();
    }
    destroy() {
      this.panel?.remove(), this.panel = null, this.closed = true;
    }
    receipt(t) {
      let r = this.records.find((i) => i.id === t);
      if (r) return { op: "receipt", id: t, key: r.key };
    }
    tick() {
      let t = this.live;
      if (t) {
        let r = Date.now() > t.until ? "换物请求已超时" : this.reason(t.stage === "out" ? t : Ef(t));
        r && this.cancel(r);
      } else this.pending && !this.pending.key && this.peer() && Date.now() > (this.retry || 0) && (this.retry = Date.now() + 3e3, this.send({ op: "query", id: this.pending.id }));
    }
    offer(t, r, i, n) {
      if (this.live || this.pending) return;
      let o = { op: "offer", id: Os(), give: t, qty: r, take: i, want: n, from: this.here()?.id, to: this.peer()?.id }, s = this.reason(o);
      if (s) return this.status(s);
      if (this.live = { ...o, stage: "out", until: Date.now() + 45e3 }, !this.send(o)) return this.finish("未连接到同伴");
      this.status("");
    }
    async accept() {
      let t = this.live;
      if (t?.stage !== "in") return;
      t.stage = "sign", this.status("");
      let r = Os(), i = Os(), n, o;
      try {
        [n, o] = await Promise.all([ln(t.id, r), ln(t.id, i)]);
      } catch {
        this.live === t && this.cancel("无法生成换物回执");
        return;
      }
      if (this.tick(), this.live !== t) return;
      let s = this.g.d, l = this.records;
      if (s.swapReceipts = [{ id: t.id, key: i, ok: false }, ...l].slice(0, 20), !Nh(this.g)) return s.swapReceipts = l, this.cancel(Af);
      t.stage = "ready", t.key = r, this.send({ op: "ready", id: t.id, terms: _7(t), yes: n, no: o }) || this.cancel("未连接到同伴");
    }
    receive(t) {
      if (!t || !Xr(t.id) || this.closed) return;
      let { id: r, op: i } = t;
      this.tick();
      let n = this.live, o = this.pending;
      if (i === "receipt" && o?.id === r && Xr(t.key)) return this.claim(t.key);
      if ((i === "query" || i === "commit") && n?.id !== r) {
        let s = this.receipt(r);
        s && this.send(s);
        return;
      }
      if (i === "offer") {
        if (n?.id === r) return;
        if (n || o || this.receipt(r) || !Oh(t) || this.reason() || t.to !== this.here().id || t.from !== this.peer().id) {
          this.send({ op: "cancel", id: r });
          return;
        }
        let { from: s, to: l, give: a, qty: c, take: u, want: d } = t;
        return this.live = { id: r, from: s, to: l, give: a, qty: c, take: u, want: d, stage: "in", until: Date.now() + 45e3 }, this.status("收到换物请求 · " + Th(Ef(t)));
      }
      if (!(!n || n.id !== r)) {
        if (i === "cancel") return this.finish("对方未接受或已取消换物");
        if (i === "ready" && n.stage === "out" && t.terms === _7(n) && nc(t.yes) && nc(t.no) && t.yes !== t.no) {
          let s = { id: r, from: n.from, give: n.give, qty: n.qty, take: n.take, want: n.want, yes: t.yes, no: t.no };
          return Ch(this.g, n.give, -n.qty, "swapPending", s) ? (this.retry = Date.now() + 3e3, this.live = null, this.send({ op: "commit", id: r }), this.status("")) : this.cancel(Af);
        }
        if (i === "commit" && n.stage === "ready") {
          let s = this.g, l = s.bag[n.take];
          s.bag[n.take] -= n.want;
          let a = this.records.map((c) => c.id === r ? { id: r, key: n.key, ok: true } : c);
          if (!Ch(s, n.give, n.qty, "swapReceipts", a)) return s.bag[n.take] = l, this.cancel(Af);
          this.send(this.receipt(r)), this.complete(Ef(n));
        }
      }
    }
    complete(t) {
      let r = "已换得" + He[t.take] + " × " + t.want + "，交出" + He[t.give] + " × " + t.qty;
      this.finish(r), this.g.log(r);
    }
    async claim(t) {
      let r = this.pending, i = this.g;
      if (!r || !Oh(r)) return;
      if (!Xr(t)) return this.status("请输入完整回执");
      let n;
      try {
        n = await ln(r.id, t);
      } catch {
        return this.status("无法验证回执");
      }
      if (this.closed || this.pending !== r || i.awayRunning) return;
      let o = n === r.yes;
      if (!o && n !== r.no) return this.status("回执与这笔换物不符");
      let s = o ? r.take : r.give, l = o ? r.want : r.qty;
      r.key = t;
      let a = i.controlId === r.from ? wt(i, { [s]: l }) : "请切回发起换物的角色";
      if (a) return Nh(i), this.status(a + "，物资已保留，稍后可领取。");
      if (!Ch(i, s, l, "swapPending", null)) return this.status(Af);
      o ? this.complete(r) : this.finish("换物取消，已退回" + He[s] + " × " + l);
    }
    open() {
      if (this.tick(), !this.panel) {
        let t = this.panel = document.createElement("dialog");
        t.id = "linkTradeDialog", t.lang = "zh-CN", t.setAttribute("aria-label", "同行换物"), document.body.append(t), t.onkeydown = (r) => r.stopPropagation(), t.oncancel = (r) => {
          r.preventDefault(), this.close();
        }, t.onclick = (r) => {
          let i = r.target.closest("[data-swap]")?.dataset.swap;
          if (i === "close") return this.close();
          if (i === "cancel") return this.cancel();
          if (i === "accept") return this.accept();
          let n = (o) => t.querySelector('[name="' + o + '"]').value;
          if (i === "claim") return this.claim(this.pending?.key || n("code").trim());
          if (i === "cabinetClaim") return xf(this.g, n("cabinetCode").trim()).then((o) => this.status(o));
          i === "offer" && this.offer(n("give"), Number(n("qty")), n("take"), Number(n("want")));
        };
      }
      this.render(), this.panel.open || this.panel.showModal();
    }
    close() {
      this.live && this.cancel(), this.panel?.close(), this.message = "";
    }
    render() {
      let t = this.live, r = this.pending, i = this.panel, n = this.g.bag;
      if (!i) return;
      let o = (u, d, f = "lkMain") => '<button type="button" class="' + f + '" data-swap="' + u + '">' + d + "</button>", s = "";
      if (r) s = '<p class="lkMap">待结算　#' + r.id.slice(-6) + "<b>" + Th(r) + "</b></p>" + (r.key ? o("claim", "领取物资") : "<p>" + L7 + ' 同伴可在本局「同行换物」下方找到对应编号。</p><input name="code" autocomplete="off" aria-label="回执" maxlength="24" placeholder="在此粘贴同伴提供的 24 位回执">' + o("claim", "验证回执"));
      else if (t) {
        let u = t.stage === "out", d = u ? t : Ef(t), f = this.reason(d);
        s = '<p class="lkMap">' + (u ? "等候同伴确认" : t.stage === "in" ? "同伴希望与你换物" : "正在结算") + "<b>" + Th(d) + "</b></p><p>背包里有" + He[d.give] + " × " + (n[d.give] || 0) + "，" + He[d.take] + " × " + (n[d.take] || 0) + "。</p>" + (f ? '<p class="lkNote bad">' + f + "</p>" : "") + '<div class="lkPair">' + o("cancel", t.stage === "in" ? "谢绝" : "取消", "lkSecondary") + (t.stage === "in" && !f ? o("accept", "同意换物") : "") + "</div>";
      } else {
        let u = this.reason();
        if (u) s = "<p>" + u + "。</p>";
        else {
          let d = Object.keys(He), f = d.filter((g) => n[g] >= 1), y = (g, M, p, m, T) => '<div class="swapLine"><label for="sw-' + M + '">' + g + '</label><select name="' + M + '" id="sw-' + M + '">' + m.map((A) => '<option value="' + A + '"' + (A === T ? " selected" : "") + ">" + He[A] + (M === "give" ? " × " + Math.floor(n[A]) : "") + " · " + Lr(Yr(A)) + " kg</option>").join("") + '</select><input type="number" name="' + p + '" aria-label="' + g + '数量" min="1" max="99" step="1" value="1"></div>';
          s = f.length ? y("交出", "give", "qty", f, f[0]) + y("换取", "take", "want", d, f[0] === "water" ? "food" : "water") + o("offer", "发起换物") + '<p class="lkIntro">双方同意后交换背包里的物资。请求 45 秒内有效，关窗或走远会取消。仅与可信任的同伴交易。</p>' : "<p>背包里没有可以交换的物资。</p>";
        }
      }
      let l = this.records.filter((u) => u.id !== t?.id && Xr(u.id) && Xr(u.key)), { cabinetPending: a, cabinetReceipt: c } = this.g.d;
      !this.g.linkWorld && a && Xr(a.ticket) && (s = '<p class="lkMap">柜子待结算　#' + a.ticket.slice(-6) + "<b>" + a.items.map((u) => He[u.k] || "装备或弹药").join("、") + '</b></p><p>请房主打开本局离线存档，在「同行换物」找到柜子回执。</p><input name="cabinetCode" autocomplete="off" aria-label="柜子回执" maxlength="24" placeholder="粘贴房主的 24 位柜子回执">' + o("cabinetClaim", "核对柜子取放")), !this.g.linkWorld && c && Xr(c.ticket) && Xr(c.key) && (s += '<details class="lkSaves"><summary>给同伴的柜子回执</summary><label>#' + c.ticket.slice(-6) + " · " + (c.ok ? "已完成" : "未完成") + '<input aria-label="柜子回执" readonly value="' + c.key + '"></label></details>'), l.length && (s += '<details class="lkSaves"><summary>给同伴的换物回执</summary><p>对方断线后仍显示待结算时，将对应编号的回执发给对方。</p>' + l.map((u) => "<label>#" + u.id.slice(-6) + " · " + (u.ok ? "成交" : "已取消") + '<input aria-label="回执 ' + u.id.slice(-6) + '" readonly value="' + u.key + '"></label>').join("") + "</details>"), i.innerHTML = '<div class="lkHead"><div><small>FOG HARBOR　/　02</small><h2>同行换物</h2></div>' + o("close", "关闭", "lkClose") + '</div><div class="lkBody"><div class="lkNote" role="status" aria-live="polite"></div>' + s + "</div>", i.querySelector(".lkNote").textContent = this.message, i.querySelectorAll("input[readonly]").forEach((u) => u.onclick = () => u.select());
    }
  };
  var Nn = (e, t) => Number.isInteger(e) && e >= 0 && e <= t, Yd = (e) => typeof e == "string" && /^[a-zA-Z0-9][a-zA-Z0-9_:-]{0,95}$/.test(e) && !Object.hasOwn(Object.prototype, e), Rh = (e) => Yd(e?.kind) && Object.hasOwn(Ge, e.kind) && e.kind !== "shelter" && Nn(e.turn, 3) && Nn(e.x, 95) && Nn(e.y, 95), rM = (e, t) => e.x < t.x + t.w && t.x < e.x + e.w && e.y < t.y + t.h && t.y < e.y + e.h, _h = (e) => ({ kind: e.kind, x: e.x, y: e.y, turn: e.turn || 0 }), uc = (e) => ({ ..._h(e), w: Ge[e.kind][1 + e.turn % 2], h: Ge[e.kind][2 - e.turn % 2] }), Tf = (e) => [e.id, e.level, e.hp, e.turn || 0, e.stack || 1], F7 = (e) => [e.door, e.window, ...Array.from({ length: 6 }, (t, r) => e.upperWindows?.[r + 1] || "locked")], Nf = ["door", ...Array.from({ length: 7 }, (e, t) => "window" + t)], D7 = (e) => Nf.map((t) => e.frames?.[t] || ""), P7 = (e) => F7(e).join() + "|" + D7(e).join(), iM = (e) => ["open", "locked", "broken"].includes(e), Cf = (e, t) => t.plan ? { op: "build", ..._h(t.plan) } : { op: t.op, id: t.id, room: t.room || e.d.inside?.id || "", floor: e.d.inside?.floor || 0 };
  function jh(e, t) {
    return !e || !t ? false : e.op === "build" && t.op === "build" ? rM(uc(e), uc(t)) : e.id && t.id && (e.id === t.id || e.room === t.id || t.room === e.id);
  }
  var Rf = class {
    constructor(t) {
      this.w = t, this.g = t.g, this.serial = 0, this.seen = 0, this.conditions = /* @__PURE__ */ new Map(), this.latches = /* @__PURE__ */ new Map();
    }
    blockedByWork(t) {
      let r = this.reserved?.job;
      return !!r && (r.id === t || r.id === this.g.d.containers[t]?.roomId);
    }
    valid(t) {
      let r = this.g, i = this.w.peer(), n = r.d;
      if (!t || !i || i.dead) return false;
      if (t.op === "build") {
        if (!Rh(t) || i.room) return false;
        let a = uc(t);
        if (Ve(i, a) > 2.3 || Ve(qt, a) < 0.76 || !n.inside && Ve(r.p, a) < 0.76) return false;
        let c = true;
        return Zr(a, (u, d) => {
          (!r.nav.free(u, d) || r.terrain[Ye(u, d)] === "pier") && (c = false);
        }), c && r.nav.connects(a);
      }
      if (!Yd(t.id) || t.id === n.baseId || t.id === n.inside?.id || Object.values(n.personalHomes || {}).some((a) => a?.id === t.id)) return false;
      if (t.op === "dismantle") {
        let a = r.byId.get(t.id);
        return !i.room && Mn(r, a) && Ve(i, a) <= 2.3 && !n.crews.some((c) => c.id === t.id);
      }
      if (!Yd(t.room) || !Nn(t.floor, 50) || t.room !== i.room || t.floor !== i.floor || Ut(r, t.room) || ut(r, t.room)) return false;
      if (t.id === "beam:" + t.room) return t.op === "scrapSpot" && !!n.thresholds?.[t.room]?.collapsed && !n.removed[t.id];
      let o = Wo(r, t.room, t.floor, true);
      if (!o) return false;
      let s = "flight:" + t.room + ":";
      if (t.id.startsWith(s)) {
        let a = Number(t.id.slice(s.length));
        return !Nn(a, o.record.floors.length - 2) || a !== t.floor || t.id !== s + a || !n.removed[t.id] && (n.inside?.id === t.room && n.inside.floor > a || n.drops?.some((c) => c.room === t.room && c.floor > a) || Object.values(n.containers || {}).some((c) => c.roomId === t.room && c.floor > a && c.items.some((u) => u.deposited))) ? false : t.op === (n.removed[t.id] ? "rebuildStairs" : "scrapSpot");
      }
      let l = [...o.plan.props, ...o.plan.walls, ...o.plan.trims || []].find((a) => a.id === t.id);
      return t.op === "scrapSpot" && !!l && !n.removed[t.id] && !n.containers[t.id]?.items.length;
    }
    refuse(t) {
      return $r(this.g), this.g.notify(t, "quiet"), this.abandon(), false;
    }
    finish(t) {
      let r = Cf(this.g, t), i = this.w.peer();
      if (!i) return this.refuse("等待同伴重新连接，未结算本次工程");
      if (r.op === "dismantle" && (i.room === r.id || this.w.peerHomes.has(r.id))) return this.refuse("同伴在屋内或已将这里设为住处");
      if (r.room && this.w.peerHomes.has(r.room)) return this.refuse("不能拆除同伴住处的物品");
      if (r.op === "build" && !i.room && Ve(i, uc(r)) < 0.76) return this.blocked !== t && (this.blocked = t, this.g.notify("等待同伴让出施工位置，工程进度已保留", "quiet"), this.w.send({ op: "standBack", t: r })), false;
      if (this.blocked = null, this.w.host) return !jh(r, this.reserved?.job) || this.refuse("同伴已先行完成此处工程");
      if (this.wait?.j === t) return this.wait.denied ? this.refuse("施工位置有冲突，本次未结算") : this.wait.ready;
      this.abandon();
      let n = ++this.serial;
      return this.wait = { j: t, seq: n, ready: false, at: Date.now() }, this.w.send({ op: "work", seq: n, t: r }), false;
    }
    publish(t) {
      let r = this.g, i = Cf(r, t), n = this.w.host ? ++this.serial : this.wait?.seq, o = t.plan ? r.buildings.at(-1)?.id : i.id;
      t.plan && (r.site.sequence = Math.max(r.site.sequence, Number(o.slice(6)))), this.wait = null, this.w.send({ op: "done", seq: n, t: i, id: o }), this.saveDue = true, t.plan && this.conditions.set(o, JSON.stringify(Tf(r.buildings.at(-1))));
    }
    abandon() {
      this.wait && this.w.send({ op: "release", seq: this.wait.seq }), this.wait = null;
    }
    apply(t, r) {
      let i = this.g, n = i.d;
      if (!Yd(r) || !t) return;
      let o = n.manualJob;
      if (t.op === "build") {
        if (!Rh(t) || !/^built:[1-9]\d{0,8}$/.test(r) || i.byId.has(r) || n.removed[r]) return;
        let s = Number(r.slice(6));
        if (s % 2 === 0 !== this.w.host || !s || s > i.site.sequence + 1e4) return;
        let l = uc(t);
        o && jh(t, Cf(i, o)) && $r(i);
        let a = true;
        if (Zr(l, (u, d) => {
          i.nav.free(u, d) || (a = false);
        }), !a) return;
        let c = { ..._h(l), id: r, rotation: l.kind === "container" ? l.turn % 2 : 0, w: Ge[l.kind][1], h: Ge[l.kind][2], hp: Pt(l.kind), level: 1 };
        l.kind === "container" && (c.stack = 1), i.site.sequence = Math.max(i.site.sequence, s), i.site.buildings.push(c), this.conditions.set(r, JSON.stringify(Tf(c)));
      } else {
        if (r !== t.id || !["dismantle", "scrapSpot", "rebuildStairs"].includes(t.op)) return;
        if (t.op === "rebuildStairs") {
          if (!r.startsWith("flight:") || !n.removed[r]) return;
          delete n.removed[r];
        } else {
          if (n.removed[r] || t.op === "scrapSpot" && !/^(room_|divider_|flight:|beam:)/.test(r)) return;
          let s = i.byId.get(r);
          if (t.op === "dismantle" && (!Mn(i, s) || n.inside?.id === r || n.baseId === r)) return;
          o && jh(t, Cf(i, o)) && $r(i), s?.kind === "file" && Number.isInteger(s.doc) && !n.files.includes(s.doc) && n.files.push(s.doc), i.buildings.includes(s) && (i.disable(s), i.site.buildings = i.buildings.filter((l) => l.id !== r)), n.removed[r] = true, delete n.containers[r];
          for (let [l, a] of Object.entries(n.containers)) a.roomId === r && delete n.containers[l];
          n.interiors && delete n.interiors[r], n.thresholds && delete n.thresholds[r], n.drops && (n.drops = n.drops.filter((l) => l.room !== r));
        }
        n.razed = (n.razed || 0) + 1;
      }
      i.refresh(), i.notify(t.op === "build" ? "同伴建成" + Ge[t.kind][0] : t.op === "rebuildStairs" ? "同伴已修复楼梯" : "同伴完成拆除", "story"), i.save(0);
    }
    receive(t) {
      let r = this.w, i = this.g;
      if (t.op === "standBack") {
        Rh(t.t) && !i.d.inside && Ve(i.p, uc(t.t)) < 0.76 && i.notify("你正站在同伴的工地上，请退开一步让工程完工", "quiet");
        return;
      }
      if (t.op === "structure") {
        if (!Array.isArray(t.value)) return;
        let [s, l, a, c, u] = t.value, d = i.byId.get(s);
        if (!d || !i.buildings.includes(d) || !s.startsWith("built:") || !Nn(l, 10) || l < 1 || !Nn(c, 3) || !Number.isFinite(a) || a < 0 || a > Pt(d.kind, l) * 3 || !Nn(u, 3) || u === 0) return;
        let f = d.turn !== c || l !== d.level;
        if (f && d.kind === "container") {
          let y = true;
          if (Zr({ ...d, rotation: c % 2 }, (g, M) => {
            let p = i.nav.solid[Ye(g, M)];
            (!Nn(g, 95) || !Nn(M, 95) || p && p.id !== s) && (y = false);
          }), !y) return;
        }
        d.level = l, d.hp = a, d.turn = c, d.kind === "container" && (d.stack = u, d.rotation = c % 2), this.conditions.set(s, JSON.stringify(Tf(d))), f && i.refresh();
        return;
      }
      if (t.op === "door") {
        let s = Yd(t.id) && i.d.thresholds?.[t.id];
        if (!s || s.collapsed || !Array.isArray(t.value) || t.value.length !== 8 || !t.value.every(iM)) return;
        let [l, a, ...c] = t.value;
        s.door = l, s.window = a;
        for (let [u, d] of c.entries()) (d !== "locked" || s.upperWindows?.[u + 1]) && ((s.upperWindows ??= {})[u + 1] = d);
        if (!r.host && Array.isArray(t.frames) && t.frames.length === Nf.length) for (let [u, d] of t.frames.entries()) (d === "gone" || d === "rebuilt") && ((s.frames ??= {})[Nf[u]] = d === "gone" && t.value[u] !== "broken" ? "rebuilt" : d);
        for (let [u, d] of Nf.entries()) s.frames?.[d] === "gone" && t.value[u] !== "broken" && (s.frames[d] = "rebuilt");
        this.latches.set(t.id, P7(s));
        return;
      }
      let { seq: n, t: o } = t;
      if (!(!Nn(n, 1e8) || !n)) {
        if (r.host && t.op === "work") {
          if (n <= this.seen) return;
          this.seen = n;
          let s = !this.reserved && this.valid(o);
          s && (this.reserved = { seq: n, job: o, at: Date.now() }), r.send({ op: "grant", seq: n, ok: s });
          return;
        }
        if (!r.host && t.op === "grant" && this.wait?.seq === n) {
          this.wait.ready = t.ok === true, this.wait.denied = !this.wait.ready;
          return;
        }
        if (r.host && t.op === "release" && this.reserved?.seq === n) {
          this.reserved = null;
          return;
        }
        if (t.op === "done") {
          if (r.host) {
            if (this.reserved?.seq !== n || JSON.stringify(this.reserved.job) !== JSON.stringify(o)) return;
            this.reserved = null;
          } else {
            if (n <= this.seen) return;
            this.seen = n;
          }
          this.apply(o, t.id);
        }
      }
    }
    tick() {
      let t = this.g;
      if (this.saveDue && !t.d.manualJob && (this.saveDue = false, t.save(0) || t.notify("工程已完成，但存档写入失败", "quiet")), this.wait && t.d.manualJob !== this.wait.j && this.abandon(), this.wait && Date.now() - this.wait.at > 12e3 && this.refuse("同伴未能确认，工程暂缓"), this.reserved && Date.now() - this.reserved.at > 2e4 && (this.reserved = null), !(performance.now() < (this.next || 0))) {
        this.next = performance.now() + 350;
        for (let r of t.buildings) if (r.id.startsWith("built:")) {
          let i = Tf(r), n = JSON.stringify(i), o = this.conditions.get(r.id);
          o && o !== n && this.w.send({ op: "structure", value: i }), this.conditions.set(r.id, n);
        }
        for (let [r, i] of Object.entries(t.d.thresholds || {})) {
          if (i.collapsed) continue;
          let n = F7(i), o = P7(i), s = this.latches.get(r);
          s && s !== o && this.w.send({ op: "door", id: r, value: n, ...this.w.host && i.frames ? { frames: D7(i) } : {} }), this.latches.set(r, o);
        }
      }
    }
  };
  var qi = (e, t, r) => Number.isInteger(e) && e >= t && e <= r, Ph = (e) => qi(e, 1, 1e9), jf = (e, t, r) => e?.room === t && e.floor === r, _f = (e) => Math.round(e * 100), fc = (e) => Math.max(1, Math.round(e.hp * 1e3)), H7 = (e) => qi(e[2], -100, 9800) && qi(e[3], -100, 9800) && qi(e[4], -3e3, 3e3) && qi(e[5], 0, 1), nM = (e) => Array.isArray(e) && e.length === 10 && Ph(e[0]) && qi(e[1], 1, 1e6) && H7(e) && qi(e[6], e[1], 1e6) && qi(e[7], 0, 4294967295) && qi(e[8], 0, 1) && qi(e[9], 0, 1e3), W7 = (e) => [_f(e.x), _f(e.y), _f(e.facing || 0), +!!e.moving], Lh = (e) => ({ x: e[2] / 100, y: e[3] / 100, facing: e[4] / 100, moving: !!e[5] });
  function oM(e) {
    return [e.linkId, fc(e), ...W7(e), Math.max(fc(e), fc({ hp: e.maxHp || e.hp })), e.seed >>> 0, +!!e.raid, _f(Math.max(0, Math.min(10, e.stun || 0)))];
  }
  var Lf = class {
    constructor(t) {
      this.w = t, this.g = t.g, this.serial = t.host ? 1 : 2, this.lanes = /* @__PURE__ */ new Map();
    }
    lane(t, r) {
      let i = t + "#" + r;
      return this.lanes.has(i) || this.lanes.set(i, { room: t, floor: r, known: /* @__PURE__ */ new Map(), dead: /* @__PURE__ */ new Set() }), this.lanes.get(i);
    }
    area(t, r) {
      if (t === "") return r === 0 ? { state: this.g.d } : null;
      if (!(typeof t != "string" || t.length > 48 || !qi(r, 0, 49))) return Wo(this.g, t, r);
    }
    mine(t, r) {
      let i = this.g.d.inside;
      return t ? !!i && i.id === t && (i.floor || 0) === r : !i;
    }
    owns(t, r) {
      if (!t) return this.w.host;
      let i = this.mine(t, r), n = jf(this.w.peer(), t, r);
      return i && !n || this.w.host && i;
    }
    closer(t) {
      let r = this.g, i = this.w.peer(), n = this.w.host ? i : !r.d.inside && r.p, o = this.w.host ? !r.d.inside && r.p : i;
      if (!n || n.room) return false;
      let s = Se(t, n);
      return s < 16 && (!o || o.room || Se(t, o) > s + 2);
    }
    prepare(t) {
      for (let r of t) Ph(r.linkId) || (r.linkId = this.serial, this.serial += 2);
    }
    delta(t, r, i = false, n = false) {
      if (!t.known.size) return;
      let o = new Map(r.enemies.map((l) => [l.linkId, l])), s = [];
      for (let [l, a] of t.known) {
        let c = o.get(l), u = c && c.hp > 0 ? fc(c) : 0;
        (u < a || i && u > 0 && this.closer(c)) && (s.push(i && u && this.closer(c) ? [l, u, ...W7(c)] : [l, u]), u ? t.known.set(l, u) : (t.dead.add(l), t.known.delete(l)));
      }
      s.length && this.w.send({ op: "wounds", room: t.room, floor: t.floor, changes: s, leaving: n });
    }
    flush(t, r, i = false) {
      let n = this.area(t, r);
      if (!n) return;
      let o = this.lane(t, r), s = n.state;
      if (!this.owns(t, r) && !(i && o.owner)) {
        o.owner = false, this.delta(o, s, !t, i);
        return;
      }
      o.owner = true;
      let l = s.enemies.filter((d) => d.hp > 0).slice(0, 112);
      this.prepare(l);
      let a = l.map(oM), c = JSON.stringify(a);
      if (!i && o.sig === c && performance.now() - o.sent < 1300) return;
      this.w.send({ op: "horde", room: t, floor: r, list: a, leaving: i, cycle: n.record?.cycle || 0 }) && (o.sent = performance.now(), o.sig = c);
    }
    tick() {
      let t = this.g.d.inside, r = t?.id || "", i = t?.floor || 0;
      this.last?.room && !jf(this.last, r, i) && this.flush(this.last.room, this.last.floor, true), !(jf(this.last, r, i) && performance.now() < (this.next || 0)) && (this.last = { room: r, floor: i }, this.next = performance.now() + 155, this.flush("", 0), r && this.flush(r, i));
    }
    receive(t) {
      let { room: r, floor: i } = t, n = this.w.peer();
      if (!n || r && !(jf(n, r, i) || t.leaving === true && this.w.lastRoom === r && this.w.lastFloor === i)) return;
      let o = this.area(r, i);
      if (!o) return;
      let s = o.state, l = this.lane(r, i), a = new Map(s.enemies.map((f) => [f.linkId, f]));
      if (t.op === "wounds") {
        if (!this.w.host || !Array.isArray(t.changes) || t.changes.length > 112) return;
        for (let f of t.changes) {
          if (!Array.isArray(f) || ![2, 6].includes(f.length) || !Ph(f[0]) || !qi(f[1], 0, 1e6)) continue;
          let y = a.get(f[0]);
          y && (f[1] < fc(y) && (y.hp = f[1] / 1e3, y.stun = 0.5, y.wait = 0.1, y.path = []), !r && f.length === 6 && H7(f) && this.closer(y) && Se(y, Lh(f)) < 2 && (Object.assign(y, Lh(f)), y.path = []));
        }
        s.enemies = s.enemies.filter((f) => f.hp > 0), l.sig = null;
        return;
      }
      if (this.w.host && (!r || this.mine(r, i))) return;
      let c = t.list;
      if (!Array.isArray(c) || c.length > 112 || !c.every(nM) || new Set(c.map((f) => f[0])).size !== c.length) return;
      !this.w.host && !l.owner && this.delta(l, s), o.record && (qi(t.cycle, 0, 1e6) && (o.record.cycle = Math.max(o.record.cycle || 0, t.cycle)), t.leaving && !this.mine(r, i) ? o.record.left = this.g.d.time : delete o.record.left);
      let u = [], d = /* @__PURE__ */ new Map();
      for (let f of c) {
        let y = f[0], g = a.get(y);
        if (l.dead.has(y)) continue;
        let M = g || { linkId: y, cd: 0.8, wait: 0, path: [] };
        (!g || r || !this.closer(M)) && Object.assign(M, Lh(f)), M.maxHp = f[6] / 1e3, M.seed = f[7], M.raid = !!f[8], M.hp = g ? Math.min(g.hp, f[1] / 1e3) : f[1] / 1e3, M.stun = Math.max(M.stun || 0, f[9] / 100), M.hp > 0 && (d.set(y, fc(M)), u.push(M));
      }
      for (let f of l.dead) c.some((y) => y[0] === f) || l.dead.delete(f);
      s.enemies = u, l.known = d, l.owner = false;
    }
  };
  var B7 = structuredClone, V7 = (e, t) => JSON.stringify(e) === JSON.stringify(t), Vo = (e, t) => Number.isFinite(e) && e >= 0 && e <= t, Kd = (e, t) => Number.isInteger(e) && Vo(e, t), pc = (e) => (e.type === "cabinet" ? 20 : e.type === "fridge" ? 12 : 0) * e.level, $7 = (e) => typeof e == "string" && /^(?:decor|privateDecor)\d{1,12}$/.test(e), sM = ["fridge", "tv", "cabinet", "bed", "brace"], Ff = (e) => [...Object.entries(e.contents || {}).filter(([t, r]) => r > 0 && Object.hasOwn(He, t)).map(([t, r]) => ({ k: t, n: r, deposited: true })), ...B7(e.items || [])], aM = (e) => Object.entries(e.stock || {}).filter(([t]) => Object.hasOwn(He, t));
  function z7(e, t) {
    return (oi(e, t) || t === e.d.baseId && e.d)?.furniture?.pieces || [];
  }
  function lM(e, t, r) {
    return !r || r.dead || !t?.walk || t.joined || t.dead || t.hostile ? false : t.atHome ? t.home === r.room && (t.indoor?.floor || 0) === r.floor : !r.room && Ve(r, t.walk) <= 2.4;
  }
  function cM(e, t, r) {
    let { give: i, pay: n, want: o, take: s } = r.virtual;
    if (r.put || !lM(e, t, e.linkWorld?.peer()) || typeof i != "string" || typeof o != "string" || !Array.isArray(r.next) || r.next.length) return;
    let l = Ld(e, t, o, i, true);
    if (!l || l.why || l.take !== s || l.pay !== n || !V7(r.rows, [[o, s, -1, 0, -1]])) return;
    let a = B7(t.stock), c = t.trust, u = t.traded;
    return t.stock[o] -= s, t.stock[i] = (t.stock[i] || 0) + n, t.traded !== e.day && (t.trust = Math.min(100, t.trust + 7), t.traded = e.day), { undo() {
      Object.hasOwn(a, i) || delete t.stock[i], Object.assign(t.stock, a), t.trust = c, t.traded = u;
    } };
  }
  function dM(e, t, r, i, n) {
    let { room: o, id: s, floor: l, virtual: a } = t, c = e.g, u = e.peer();
    if (!$7(s) || !u || u.dead || u.room !== o || u.floor !== l || !Ut(c, o)) return;
    let d = z7(c, o).find((M) => M.id === s && !M.packed && M.floor === l);
    if (!d || !e.village.open.has(d) || !Kr(c, o) || Se(u, d) > 1.3 || d.x !== a.x || d.y !== a.y || !pc(d) || zi(r) > pc(d) || r.some((M) => M.expires != null || !M.deposited)) return;
    let f = i({ items: Ff(d) });
    if (!V7(f, t.rows) || !n(f, t.next, t.put)) return;
    let { contents: y, items: g } = d;
    d.contents = {}, d.items = [];
    for (let M of r) Object.hasOwn(He, M.k) ? d.contents[M.k] = (d.contents[M.k] || 0) + M.n : d.items.push(M);
    return { undo() {
      d.contents = y, d.items = g;
    } };
  }
  var Df = ["merchant", "yan", "tao", "xu", "lin", "ye"], Pf = (e) => Math.round(e * 100) / 100;
  function uM(e) {
    let t = [];
    for (let r of Df) {
      let i = e.d.society?.persons?.[r];
      if (!i) continue;
      if (i.dead || i.joined) {
        t.push({ id: r, out: i.dead ? "dead" : "crew" });
        continue;
      }
      let n = i.walk;
      if (!n) continue;
      let o = Vi(e, i), s = i.atHome && i.indoor;
      t.push({ id: r, x: Pf(n.x), y: Pf(n.y), f: n.facing || 0, moving: !!n.moving, running: !!n.running, home: i.home || "", at: s ? [Pf(s.x), Pf(s.y), s.floor || 0, s.facing || 0, !!s.moving] : null, stock: aM(i), trust: i.trust, hostile: !!i.hostile, hp: r === "merchant" ? i.hp : e.personHp(r), needs: [o.hunger, o.thirst, o.stamina, o.stress || 0].map(Math.floor), arrival: i.nextDelivery ? Math.max(0, Math.ceil(i.nextDelivery - e.d.time)) : null });
    }
    return t;
  }
  function fM(e, t) {
    if (!t || !Df.includes(t.id)) return;
    let { id: r, x: i, y: n, f: o, moving: s, running: l, at: a, home: c, needs: u, stock: d, trust: f, hp: y, arrival: g } = t, M = e.d.society?.persons?.[r];
    if (!M?.walk || M.joined || r === e.controlId || M.dead) return;
    if (t.out === "dead") {
      sn(e, r, "同伴发现其已遇难");
      return;
    }
    let p = e.objects.find((S) => S.npc === r);
    if (!p) return;
    if (t.out === "crew") {
      M.inOtherCrew || (wn(e, M), M.inOtherCrew = true, e.d.gone[p.id] = e.d.time || 0.01, M.walk.action = "随同伴行动", e.refresh());
      return;
    }
    if (typeof c != "string" || c && (!e.byId.has(c) || e.byId.get(c).kind !== "ruin" || Ut(e, c)) || !Vo(i, 96) || !Vo(n, 96) || !Number.isFinite(o) || Math.abs(o) > 32 || typeof s != "boolean" || typeof l != "boolean" || !Vo(f, 100) || !Vo(y, 100) || typeof t.hostile != "boolean" || !Array.isArray(d) || d.length > 48 || !d.every((S) => Array.isArray(S) && S.length === 2 && typeof S[0] == "string" && Object.hasOwn(He, S[0]) && Kd(S[1], 1e6)) || !Array.isArray(u) || u.length !== 4 || !u.every((S) => Vo(S, 100)) || a && (!c || !Array.isArray(a) || !Vo(a[0], 9) || !Vo(a[1], 7) || !Kd(a[2], 30) || !Number.isFinite(a[3]) || Math.abs(a[3]) > 32 || typeof a[4] != "boolean")) return;
    let m = M.walk;
    if (M.inOtherCrew && (delete M.inOtherCrew, delete e.d.gone[p.id], e.refresh()), M.home !== c && wn(e, M), c && (M.home = c, e.d.society.homes[c] = r), a) {
      M.atHome = true, p.indoorId = c;
      let S = M.indoor ??= { resident: r };
      Object.assign(S, { x: a[0], y: a[1], floor: a[2], facing: a[3], moving: a[4], path: [] });
    } else delete M.atHome, delete M.indoor, delete p.indoorId;
    let T = { x: i, y: n, facing: o, moving: s, running: l, hiding: !!a };
    Object.assign(p, T), Object.assign(m, T, { path: [], goal: null, tick: e.w.tick, wait: e.d.time + 1, action: a ? r === "merchant" ? "店内换物" : "在家休息" : l ? "避险" : s ? "外出" : "观察街道" }), M.trust = f, M.hostile = t.hostile;
    for (let S of Object.keys(M.stock)) Object.hasOwn(He, S) && delete M.stock[S];
    Object.assign(M.stock, Object.fromEntries(d)), r === "merchant" ? (M.hp = y, Vo(g, 1e6) && (M.nextDelivery = e.d.time + g)) : e.w.entities[r] && (e.w.entities[r].stats.health = y);
    let A = Vi(e, M);
    [A.hunger, A.thirst, A.stamina, A.stress] = u;
  }
  var Hf = class {
    constructor(t) {
      this.w = t, this.g = t.g, this.open = /* @__PURE__ */ new WeakSet(), this.viewed = /* @__PURE__ */ new WeakMap(), this.lists = /* @__PURE__ */ new Map(), this.flat = null, this.boxes = /* @__PURE__ */ new Map();
    }
    inspect(t) {
      this.viewed.set(t, JSON.stringify(Ff(t)));
    }
    stale(t) {
      return this.viewed.has(t) && this.viewed.get(t) !== JSON.stringify(Ff(t));
    }
    check(t, r, i, n) {
      let o = t.virtual.kind;
      if (o === "deal" && this.w.host && Df.includes(t.id)) return cM(this.g, this.g.d.society.persons[t.id], t);
      if (o === "chest") return dM(this.w, t, r, i, n);
    }
    pieces() {
      let t = this.g.d.inside;
      return t && this.flat?.room === t.id && this.flat.floor === t.floor && this.w.peerHomes?.has(t.id) ? this.flat.pieces : [];
    }
    publish() {
      this.next = 0, this.tick();
    }
    tick() {
      let t = performance.now();
      if (t < this.next) return;
      this.next = t + 210;
      let r = this.w.peer(), i = this.g;
      if (!r) return;
      let n = !(this.beat > t);
      if (n && (this.beat = t + 3100), this.w.host && i.d.society) {
        let f = uM(i), y = JSON.stringify(f);
        (n || y !== this.locals) && this.w.send({ op: "locals", data: f }) && (this.locals = y);
      }
      let o = r.room, s = r.floor;
      if (!o || !Ut(i, o)) {
        this.last = "", this.lists.clear();
        return;
      }
      let l = z7(i, o).filter((f) => !f.packed && f.floor === s), a = Kr(i, o), c = l.map((f) => [f.id, f.type, f.level, f.x, f.y, !!f.on, !!(a && pc(f) && this.open.has(f))]), u = JSON.stringify([o, s, c]);
      if (this.last !== u || n) {
        if (!this.w.send({ op: "flat", room: o, floor: s, data: c })) return;
        this.last = u, this.lists.clear();
      }
      for (let f of l) {
        if (!a || !this.open.has(f) || !pc(f)) continue;
        let y = ei({ items: Ff(f) }), g = JSON.stringify(y);
        this.lists.get(f.id) !== g && this.w.send({ op: "chest", room: o, floor: s, id: f.id, rows: y }) && this.lists.set(f.id, g);
      }
    }
    receive(t) {
      if (t.op === "locals") {
        if (!this.w.host && Array.isArray(t.data) && t.data.length <= Df.length) for (let l of t.data) fM(this.g, l);
        return;
      }
      let { room: r, floor: i } = t, n = this.g.d.inside;
      if (!n || n.id !== r || n.floor !== i || !this.w.peerHomes.has(r) || Ut(this.g, r)) return;
      if (t.op === "flat") {
        if (!Array.isArray(t.data) || t.data.length > 80) return;
        let l = [], a = /* @__PURE__ */ new Set();
        for (let c of t.data) {
          if (!Array.isArray(c) || c.length !== 7) return;
          let [u, d, f, y, g, M, p] = c;
          if (!$7(u) || !sM.includes(d) || !Kd(f, 3) || !f || !Kd(y, 9) || !Kd(g, 7) || typeof M != "boolean" || typeof p != "boolean" || a.has(u)) return;
          a.add(u), l.push({ id: u, type: d, level: f, x: y, y: g, on: M, shared: p, peer: true, floor: i });
        }
        this.flat = { room: r, floor: i, pieces: l };
        for (let [c, u] of this.boxes) (u.roomId !== r || u.floor !== i || !l.some((d) => d.id === c && d.shared)) && this.boxes.delete(c);
        return;
      }
      let o = this.pieces().find((l) => l.id === t.id && l.shared);
      if (!o || !pc(o)) return;
      let s = Oa(t.rows, pc(o));
      s && this.boxes.set(t.id, { floor: i, roomId: r, items: s });
    }
  };
  var Vf = { build: ["协助建造", "build"], dismantle: ["协助拆除", "salvage"], repair: ["协助维修", "repair"], upgrade: ["协助升级", "build"], stack: ["协助加层", "build"], scrapSpot: ["协助拆除", "salvage"], rebuildStairs: ["协修楼梯", "build"] }, $o = (e, t, r) => Number.isFinite(e) && e >= t && e <= r, Wf = (e) => Number.isSafeInteger(e) && e > 0 && e <= 1e9, Fh = (e, t) => !!e && !e.dead && e.room === t.room && e.floor === t.floor, Dh = (e, t) => Ve(e, t) <= (t.room ? 1.25 : 1.8) && (t.task !== "build" || Ve(e, t) >= 0.76), Ta = (e) => e.d.inside || e.p, Jd = (e) => Vf[e][1], pM = /* @__PURE__ */ new Set([1, ...Object.values(ji.trait).map((e) => e.factors?.work ?? 1)]);
  function q7(e) {
    let t = e.d;
    if (t.dead || t.panic || t.ride || t.swimming || e.awayRunning) return;
    let r = t.manualJob || Yt(e, e.controlId);
    if (!r || r.entryAid || !r.working || r.progress >= 0.999999 || !Object.hasOwn(Vf, r.op) || t.manualJob && r.actor !== e.controlId) return;
    let i = t.inside ? Ro(e, r.id) : r.plan || e.byId.get(r.id);
    if (!i || Ve(Ta(e), i) > (t.inside ? 1.25 : 1.8)) return;
    let n = r.op === "build" ? Ge[i.kind][4] * 3 : r.op === "rebuildStairs" ? 10 : Jd(r.op) === "salvage" ? r.seconds * (1 + 0.2 * (r.level || 0)) : r.seconds;
    return { j: r, base: n, site: { room: t.inside?.id || "", floor: t.inside?.floor || 0, x: i.x, y: i.y, w: ur(i), h: fr(i), kind: Object.hasOwn(Ge, i.kind) ? i.kind : "", task: r.op, required: r.required || 0 } };
  }
  function hM(e) {
    let t = e.d, r = Ta(e);
    return !e.awayRunning && !t.dead && !t.panic && !t.ride && !t.swimming && !e.work && !e.follow && !r.moving && !r.path?.length && !t.manualJob && !t.entryWork && !t.farmWork && !t.fishing && !t.inside?.decorWork && !t.inside?.focus && !Yt(e, e.controlId) && t.lesson?.id !== e.controlId && !(e.hot > 0) && !e.unavailable(e.controlId);
  }
  function mM(e) {
    return Wf(e.serial) && Wf(e.frame) && typeof e.room == "string" && e.room.length <= 48 && Number.isInteger(e.floor) && $o(e.floor, 0, 50) && $o(e.x, 0, 96) && $o(e.y, 0, 96) && $o(e.w, 1, 20) && $o(e.h, 1, 20) && $o(e.progress, 0, 1) && $o(e.required, 0, 5) && typeof e.task == "string" && Object.hasOwn(Vf, e.task) && typeof e.kind == "string" && (!e.kind || Object.hasOwn(Ge, e.kind));
  }
  var Bf = class {
    constructor(t) {
      this.w = t, this.g = t.g, this.serial = 0, this.last = 0;
    }
    eligible() {
      let t = this.g, r = this.w.peer(), i = this.offer;
      if (!i || performance.now() - i.at > 1150 || !Fh(r, i) || !Dh(r, i) || !hM(t) || this.w.locked() || this.w.exchangeBusy()) return false;
      let n = t.d.inside;
      return !((n?.id || "") !== i.room || (n?.floor || 0) !== i.floor || !Dh(Ta(t), i) || n && !ls(t, n, r));
    }
    label() {
      if (this.active) return "停止协作";
      let t = this.offer;
      return this.eligible() ? Vf[t.task][0] + (t.kind ? Ge[t.kind][0] : "") : "";
    }
    toggle() {
      let t = this.g, r = this.offer;
      if (this.active) return this.stop("已停止协作");
      if (!this.eligible()) return t.notify("请站到同伴正在施工的位置旁", "quiet");
      if (t.d.stamina < 5 || !t.d.hunger || !t.d.thirst) return t.notify("先补充食物、饮水和体力", "quiet");
      if (yt(t, Jd(r.task)) < r.required) return t.notify("当前技能等级不足", "quiet");
      let i = Ta(t);
      this.active = { serial: r.serial, actor: t.controlId, time: t.d.time, x: i.x, y: i.y, frame: 0 }, t.started = true, i.working = true, t.notify("开始协作 · 移动即可停止，材料和回收物由发起人结算", "build");
    }
    stop(t) {
      if (!this.active) return;
      let r = this.g;
      this.active.actor === r.controlId && !r.d.manualJob && !Yt(r, r.controlId) && (Ta(r).working = false), this.active = null, t && r.notify(t, "quiet");
    }
    receive(t) {
      if (t.op === "labor") {
        if (!Wf(t.serial) || t.serial < this.last) return;
        if (t.ended === true) {
          this.last = t.serial, this.offer = null, this.stop("同伴工单已结束");
          return;
        }
        if (!mM(t) || !Fh(this.w.peer(), t) || this.offer?.serial === t.serial && t.frame <= this.offer.frame) return;
        this.last = t.serial, this.offer = { ...t, at: performance.now() };
        return;
      }
      let r = this.lead, i = this.w.peer();
      if (!r || t.op !== "aid" || t.serial !== r.serial || !Wf(t.frame) || t.frame <= r.used || t.frame > r.frame || !$o(t.seconds, 1e-5, 0.4) || !Number.isInteger(t.rank) || !$o(t.rank, 0, 5)) return;
      let n = q7(this.g);
      if (!n || n.j !== r.j || !Fh(i, n.site) || !Dh(i, n.site) || t.rank < n.site.required) return;
      let o = Jd(n.site.task) === "salvage", s = t.factor === void 0 ? 1 : t.factor;
      if (!pM.has(s) || s !== 1 && (o || i.id !== "bo")) return;
      r.used = t.frame;
      let l = Math.min(t.seconds, this.g.d.time - r.lastCredit);
      if (l <= 0) return;
      r.lastCredit = this.g.d.time;
      let a = (1 + (o ? 0.2 : 0.22) * t.rank) * s;
      n.j.progress = Math.min(0.999999, n.j.progress + l * a / n.base), r.joined || (r.joined = true, this.g.notify("同行者正在帮忙，工程进度加快", "build"));
    }
    tick() {
      let t = this.w, r = this.g, i = r.d.time, n = q7(r);
      this.lead?.j !== n?.j && (this.lead && t.send({ op: "labor", serial: this.lead.serial, ended: true }), this.lead = n ? { j: n.j, serial: ++this.serial, frame: 0, used: 0, lastCredit: i, sent: -1 / 0 } : null);
      let o = this.lead;
      o && i - o.sent >= 0.11 && (o.sent = i, t.send({ op: "labor", serial: o.serial, frame: ++o.frame, ...n.site, progress: o.j.progress }));
      let s = this.active, l = this.offer;
      if (!s) return;
      if (!this.eligible() || s.serial !== l.serial || r.controlId !== s.actor || Se(s, Ta(r)) > 0.15 || !r.d.hunger || !r.d.thirst || r.d.stamina <= 0.01) return this.stop("协作结束");
      if (l.frame <= s.frame || i <= s.time) return;
      let a = Math.min(5, yt(r, Jd(l.task))), c = (l.task === "repair" ? 2.2 : 1.85) * Ei(r) * (1 - 0.05 * a), u = Math.min(0.4, i - s.time, r.d.stamina / c);
      s.time = i, s.frame = l.frame;
      let d = Jd(l.task) === "salvage" ? 1 : _i(r, "work", s.actor);
      u < 1e-5 || !t.send({ op: "aid", serial: l.serial, frame: s.frame, seconds: u, rank: a, ...d === 1 ? {} : { factor: d } }) || (r.d.stamina = Math.max(0, r.d.stamina - u * c), Ta(r).working = true, i >= (s.noise || 0) && (an(r, r.p, 6, "协助施工", 1.1), s.noise = i + 0.85));
    }
  };
