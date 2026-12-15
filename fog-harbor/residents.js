  function gI(e, t, r, i) {
    let n = t.p.moving, o = Math.sin(i * 7) * (n ? 1 : 0.04);
    g6(e, r, i, 31, n), e.translate(0, Math.sin(i * 3) * 0.85);
    let s = [[-27, -8], [-12, -12], [13, -11], [33, 0], [13, 11], [-12, 12], [-27, 8]];
    for (let [l, a, c] of [[0, "#184456", 1], [4, "#ab4723", 1], [8, "#feb445", 1], [8, "#ffe09a", 0.87], [8, "#493930", 0.77]]) Kn(e, s.map(([u, d]) => r(u * c, d * c, l)), a, l === 8 && c !== 1 ? null : ma);
    for (let l of [-18, 12]) mi(e, [r(l, -8, 8), r(l, 8, 8)], "#b88259", 4);
    Kn(e, [r(17, -7, 9), r(31, 0, 9), r(17, 7, 9)], "#eb7330", null), b6(e, t, i, 7), mi(e, [r(-7 * o, -28, 15 - o * 14), r(7 * o, 28, 15 + o * 14)], ma, 3.5);
    for (let l of [-1, 1]) {
      let a = (c) => r(l * 7 * o * c, l * 28 * c, 15 + l * o * 14 * c);
      mi(e, [a(0.1), a(0.77)], "#e0ded1", 1.8), mi(e, [a(0.8), a(1.15)], "#ffae33", 4.5);
    }
  }
  function vI(e, t, r, i, n, o) {
    let s = t.d.fleet[t.d.ride], l = o >= 0 ? 1 : -1, a = n >= 0 ? 1 : -1, c = s.hp < 30 ? "#ad5a43" : "#437f87", u = s.hp < 30 ? "#dc9160" : "#99c7bc", d = (M, p, m, T) => [r(M, -m, T), r(p, -m, T), r(p, m, T), r(M, m, T)];
    Kn(e, d(-33, 33, 17, -1), "#0f202467", null), t.night && s.fuel && s.hp && Kn(e, [r(29, -9, 0), r(88, -27, 0), r(88, 27, 0), r(29, 9, 0)], "#ffeb8844", null);
    let f = (M, p) => {
      let [m, T] = r(M, p, 5.5);
      Md(e, m, T, 3 + 3.3 * Math.abs(o), 6.4, "#111d28"), Md(e, m, T, 1.8 + 1.9 * Math.abs(o), 3.9, "#9daad1"), Md(e, m, T, 1.5, 1.8, "#263440");
    };
    for (let M of [-20, 19]) f(M, -l * 12);
    t.p.moving && e.translate(0, Math.sin(i * 30) * 0.42), Kn(e, [r(-31, 13 * l, 5), r(31, 13 * l, 5), r(31, 13 * l, 17), r(-31, 13 * l, 17)], c), Kn(e, [r(31 * a, -13, 5), r(31 * a, 13, 5), r(31 * a, 13, 17), r(31 * a, -13, 17)], "#285560"), Kn(e, d(-31, 31, 13, 17), u), mi(e, [r(-30, 13 * l, 13), r(29, 13 * l, 13)], "#ffca79", 2.2), mi(e, [r(-31, 13 * l, 7), r(31, 13 * l, 7)], ma, 3.4);
    for (let M of [-20, 19]) f(M, l * 13);
    mi(e, [r(31 * a, -13, 6), r(31 * a, 13, 6)], "#1d2f3b", 4), mi(e, [r(31 * a, -5, 11), r(31 * a, 5, 11)], ma, 4);
    for (let M of [-9, 9]) mi(e, [r(a * 31, M - 2, 13), r(a * 31, M + 2, 13)], a > 0 ? "#ffec9a" : "#f95d44", 4);
    Kn(e, [r(-24, 12 * l, 17), r(15, 12 * l, 17), r(6, 10 * l, 30), r(-18, 10 * l, 30)], "#224353"), mi(e, [r(-22, 12 * l, 19), r(10, 12 * l, 19)], "#588599", 2.5), mi(e, [r(-5, 12 * l, 17), r(-7, 10 * l, 30)], ma, 3);
    let [y, g] = a > 0 ? [15, 6] : [-24, -18];
    Kn(e, [r(y, -12, 17), r(y, 12, 17), r(g, 10, 30), r(g, -10, 30)], "#346378"), mi(e, [r(g, -9, 28), r(g, 9, 28)], "#a0d3cd", 2.2), Kn(e, d(-18, 6, 10, 30), u);
    for (let M of [-15, 3]) mi(e, [r(M, -9, 31), r(M, 9, 31)], ma, 2);
    if (s.hp < 30) for (let M = 0; M < 4; M++) {
      let p = (i + M / 4) % 1, [m, T] = r(20, 0, 19 + p * 25);
      Md(e, m + p * 7, T, 2 + 5 * p, 2 + 5 * p, "#3e4045aa");
    }
  }
  function g2(e, t, r, i, n) {
    if (!t.d.ride && !t.d.swimming) return false;
    let o = Math.atan2(Math.sin(t.p.facing || 0) * 2, Math.cos(t.p.facing || 0)), s = Math.sin(o), l = Math.cos(o), a = (c, u, d = 0) => [c * l - u * s, (c * s + u * l) * 0.5 - d];
    return e.save(), e.translate(i, n), e.lineJoin = "round", e.lineCap = "round", t.d.swimming ? (g6(e, a, r, 16, t.p.moving), Md(e, 0, 1, 16, 5, "#1d516880"), b6(e, t, r, Math.sin(r * 4) * 1.2), mi(e, [[-13, 1], [-6, 3], [7, 3], [14, 1]], "#adede9", 1.8)) : t.d.ride === "kayak" ? gI(e, t, a, r) : vI(e, t, a, r, s, l), e.restore(), true;
  }
  var ms = "kayak", li = Math.round, M2 = (e) => ({ x: li(e.x), y: li(e.y) }), Sn = (e, t) => e.terrain[Ye(t.x, t.y)] === "sea", v2 = (e) => e.hp > 0 && e.fuel > 0, L1 = (e) => "耐久 " + Math.ceil(e.hp) + " · 汽油 " + Math.ceil(e.fuel), w6 = (e) => (e.d.cityVersion ? 0 : e.d.petrol) + (e.d.sandbox ? e.availableOf("petrol") : 0);
  function v6(e, t) {
    let r = new Fi(e.terrain);
    return r.free = (i, n) => (i = li(i), n = li(n), en(i, n) && !e.nav.solid[Ye(i, n)] && (!t || e.terrain[Ye(i, n)] === "sea")), r;
  }
  function k6(e) {
    let t = e.d;
    t.fleet ??= {}, t.cityVersion ? (t.petrol > 0 && (e.bag.petrol = (e.bag.petrol || 0) + t.petrol), delete t.petrol, delete t.fuelPickups) : (t.petrol ??= 1, t.fuelPickups ??= {}), e.coast = v6(e, false), e.channel = v6(e, true), e.road = t.sandbox ? new Fi(e.terrain) : e.nav, t.sandbox && (e.road.free = (r, i) => (r = li(r), i = li(i), e.nav.free(r, i) && (e.nav.free(r - 1, i) || e.nav.free(r + 1, i)) && (e.nav.free(r, i - 1) || e.nav.free(r, i + 1)))), e.barrels = t.cityVersion ? [] : e.objects.filter((r) => r.kind === "barrel");
    for (let r of e.objects) if (r.kind === "car") {
      let i = r.id === "i19";
      t.fleet[r.id] ??= { x: r.x, y: r.y, w: r.w, h: r.h, hp: i ? 100 : r.seed % 4 === 0 ? 0 : 40 + r.seed % 61, fuel: i ? t.cityVersion ? 100 : 90 : r.seed % 3 === 0 ? 0 : 22 + r.seed % 54 };
    }
    (t.ride === ms ? !Sn(e, e.p) : !t.fleet[t.ride] || Sn(e, e.p)) && (t.ride = null), t.swimming = !t.ride && !t.inside && Sn(e, e.p);
  }
  function I6(e, t) {
    let r = e.d;
    for (let i of e.barrels) {
      let n = r.gone[i.id];
      n && r.fuelPickups[i.id] !== n && (r.fuelPickups[i.id] = n, r.petrol++, e.notify("汽油 +1 桶 · 储备 " + r.petrol + " 桶", "gain", i));
    }
    return t.filter((i) => i.id !== r.ride).map((i) => {
      if (i.kind !== "car") return i;
      let { x: n, y: o, w: s, h: l } = r.fleet[i.id];
      return { ...i, x: n, y: o, w: s, h: l };
    });
  }
  function w2(e, t, r) {
    let i = M2(e), n = Math.ceil(t), o = [];
    for (let s = i.x - n; s <= i.x + n; s++) for (let l = i.y - n; l <= i.y + n; l++) {
      let a = { x: s, y: l };
      en(s, l) && Se(a, e) <= t && r(s, l) && o.push(a);
    }
    return o.sort((s, l) => Se(s, e) - Se(l, e));
  }
  function k2(e, t, r = 1.6) {
    let i = t ? e.channel : e.nav;
    return w2(e.p, r, (n, o) => i.free(n, o) && (n === li(e.p.x) || o === li(e.p.y) || e.coast.free(n, e.p.y) || e.coast.free(e.p.x, o)))[0];
  }
  function wI(e) {
    let t = e.d.shore;
    if (t && e.nav.free(t.x, t.y)) return t;
    let r = null;
    for (let i = 0; i < 9216; i++) {
      let n = ts(i);
      e.nav.free(n.x, n.y) && (!r || Se(n, e.p) < Se(r, e.p)) && (r = n);
    }
    return r || e.safeHome();
  }
  function x6(e, t = false) {
    let r = e.d, i = r.fleet[r.ride], n = [qt, ...Object.values(r.workers), ...r.enemies], o = (s, l) => e.nav.free(s, l) && !n.some((a) => li(a.x) === s && li(a.y) === l);
    for (let s of w2(e.p, t ? 6 : 1.8, o)) if (!(r.sandbox && !t && (!e.road.free(s.x, s.y) || x2(e, e.p, s) || A6(e, e.p, s)))) for (let l of [2, 1]) {
      let a = { ...s, w: l, h: 1 };
      if (l === 2 && !o(s.x + 1, s.y)) continue;
      let c = w2(e.p, 2, (u, d) => o(u, d) && Ve({ x: u, y: d }, a) > 0 && Ve({ x: u, y: d }, a) <= 1.5 && (!r.sandbox || t || !x2(e, e.p, { x: u, y: d })))[0];
      if (!(!c && !t || !e.nav.connects(a))) return Object.assign(i, a), c && Object.assign(e.p, c), true;
    }
    return t && Object.assign(i, M2(e.p), { w: 1, h: 1 }), t;
  }
  function M6(e) {
    let t = e.d;
    t.ride && t.ride !== ms && x6(e, true), t.ride = null, t.swimming = false, t.shore = null, e.cancelMotion(), e.refresh();
  }
  function P1(e, t, r) {
    let i = e.d, n = e.p;
    if (t = t.replace(/^vehicle:/, ""), i.inside || i.dead) return "请先回到室外";
    if (r && Ve(n, r) > 1.84) return "请靠近目标";
    if (e.started = true, t === "leave") {
      if (!i.ride) return "当前未驾驶";
      let l = i.ride === ms;
      if (l) {
        let a = k2(e, false);
        if (!a) return "请靠近岸边的空地再停靠";
        Object.assign(n, a);
      } else if (!x6(e)) return "这里无法停车，请挪到开阔处";
      return i.fishing && e.abortAction(), i.ride = null, i.shore = null, i.swimming = false, e.cancelMotion(), e.refresh(), l ? "已靠岸 · 折叠艇已收起" : "已停车 · 可点击车辆再次驾驶";
    }
    if (t === "sail" || t === "launch") {
      if (i.ride) return "请先离开当前载具";
      let l = k2(e, true, r?.kind === "boat" ? 3 : 1.6);
      return l ? (i.fishing && e.abortAction(), e.cancelMotion(), Object.assign(n, l), i.ride = ms, i.swimming = false, "折叠艇已下水 · 点击水面航行，靠岸收艇") : "请靠近水边放下折叠艇";
    }
    let o = r?.id || i.ride, s = i.fleet[o];
    if (!s || i.swimming || i.ride && i.ride !== o) return "请先靠近车辆";
    if (t === "fuel") {
      if (s.fuel >= 100) return "油箱已满";
      if (!i.cityVersion && i.petrol > 0) i.petrol--;
      else if (!i.sandbox || !e.take("petrol")) return "缺少汽油 · 搜集补给桶或寻找加油站";
      return s.fuel = Math.min(100, s.fuel + 60), "已加油 · " + L1(s);
    }
    return t === "mend" ? i.ride ? "请停车后检修" : s.hp >= 100 ? "这辆车完好无损" : i.stamina < 8 ? "检修需要 8 体力" : (i.sandbox ? e.payMaterials({ parts: 2 }) : e.take("parts", 2)) ? (i.stamina -= 8, s.hp = Math.min(100, s.hp + 50), "检修完成 · " + L1(s)) : "检修需要 2 零件" : t === "drive" && !i.ride ? s.hp ? s.fuel ? (e.cancelMotion(), i.ride = o, n.x = s.x, n.y = s.y, n.facing = Math.atan(0.5), e.refresh(), "开始驾驶 · 点击道路或用方向键移动") : "油箱已空 · 请先加油" : "车辆损坏 · 请先检修" : "无法执行此操作";
  }
  function S6(e, t, r) {
    let i = e.d, n = e.p;
    if (t = li(t), r = li(r), !en(t, r) || !i.ride && !i.swimming && !Sn(e, { x: t, y: r })) return false;
    e.started = true, e.cancelMotion();
    let o = i.ride === ms, s = o ? e.channel : i.ride ? e.road : e.coast, l = s.route(n, { x: t, y: r }, s.free(t, r) ? 0 : 1.46);
    return l ? n.path = l : e.notify(o ? "请点可连通的水面，靠岸后再下船" : i.ride ? "车辆无法通过，请改选陆地" : "此处无法抵达", "quiet"), true;
  }
  function I2(e, t, r, i, n) {
    let { x: o = 0, y: s = 0 } = r, l = e.p;
    if (o || s) {
      e.cancelMotion();
      let a = o + 2 * s, c = 2 * s - o, u = t * n / Math.hypot(a, c);
      Eo(i, l, a * u, c * u);
    } else {
      let a = l.path?.[0];
      a && (l.facing = Math.atan2((a.x - l.x + a.y - l.y) * 0.5, a.x - l.x - a.y + l.y)), _t(i, l, t, n);
    }
  }
  function x2(e, t, r) {
    let i = r.x - t.x, n = r.y - t.y, o = Math.ceil(Math.hypot(i, n) * 8);
    for (let s = 1; s <= o; s++) {
      let l = t.x + s * i / o, a = t.y + s * n / o;
      if (!e.nav.free(l, a)) return true;
      for (let c = li(a) - 1; c <= li(a) + 1; c++) for (let u = li(l) - 1; u <= li(l) + 1; u++) {
        if (e.nav.free(u, c)) continue;
        let d = Math.max(0, Math.abs(l - u) - 0.5), f = Math.max(0, Math.abs(a - c) - 0.5);
        if (d * d + f * f < 0.37 * 0.37) return true;
      }
    }
    return false;
  }
  function E6(e, t) {
    let r = 0;
    for (let i of e.d.enemies) if (i.hp > 0 && Se(i, t) <= 2.25 && ++r >= 3) return true;
    return false;
  }
  function A6(e, t, r) {
    for (let i of e.d.enemies) if (!(i.hp <= 0 || Se(r, i) > 1.2 || Se(r, i) >= Se(t, i)) && E6(e, i)) return true;
    return false;
  }
  function kI(e, t, r) {
    let { d: i, p: n } = e, o = i.fleet[i.ride], s = { x: n.x, y: n.y };
    if (!v2(o)) {
      e.cancelMotion();
      return;
    }
    I2(e, t, r, e.road, r.run ? 8.5 : 6.8);
    let l = Se(s, n);
    if (!l) return;
    if (i.sandbox) {
      let u = x2(e, s, n);
      if (u || A6(e, s, n)) {
        Object.assign(n, s), e.cancelMotion(), i.time - (e.lastRoadWarning ?? -10) > 1.8 && (e.notify(u ? "前方有障碍，换条路行驶" : "尸群挡住车辆，请倒退或绕行", "quiet"), e.lastRoadWarning = i.time);
        return;
      }
    }
    o.fuel = Math.max(0, o.fuel - l * 0.46);
    let a = n.x - s.x, c = n.y - s.y;
    for (let u of i.enemies) {
      let d = Math.max(0, Math.min(1, ((u.x - s.x) * a + (u.y - s.y) * c) / (l * l)));
      if (!(u.hp <= 0 || Math.hypot(u.x - s.x - d * a, u.y - s.y - d * c) > 0.85 || i.sandbox && E6(e, u)) && (u.hp = 0, i.repelled++, o.hp = Math.max(0, o.hp - 12), e.flash = 0.1, e.notify("撞倒丧尸 · 耐久 −12", "gain", u), !o.hp)) break;
    }
    i.enemies = i.enemies.filter((u) => u.hp > 0), v2(o) || (e.cancelMotion(), e.notify(o.hp ? "汽油耗尽，请加油" : "车辆损坏，停车后检修", "story"));
  }
  function O6(e, t, r, i = true) {
    let { p: n, d: o } = e;
    if (!Sn(e, t)) {
      if (!i || !(o.swimming || o.ride === ms) || Se(t, n) > (e.night ? 8 : 5.5)) return false;
      if (t.waterWait = (t.waterWait || 0) - r, (t.waterWait <= 0 || !t.path?.length) && (t.waterWait = 0.5, t.target = "player", t.path = e.coast.route(t, n, 0, 420) || []), _t(e.coast, t, r, e.night ? 1.4 : 0.94), !Sn(e, t)) return true;
    }
    return t.hp = 0, o.repelled++, e.notify("丧尸沉入水中", "gain", t), true;
  }
  function T6(e, t, r, i) {
    let { p: n, d: o } = e;
    if (o.ride === ms) return I2(e, t, r, e.channel, 4.65), true;
    if (o.ride) return kI(e, t, r), true;
    let { x: s = 0, y: l = 0 } = r;
    if (!o.swimming) {
      if (s || l) {
        let c = s + 2 * l, u = 2 * l - s, d = t * i / Math.hypot(c, u);
        if (!Sn(e, { x: n.x + c * d, y: n.y + u * d }) && !Sn(e, { x: n.x + c * d, y: n.y }) && !Sn(e, { x: n.x, y: n.y + u * d })) return false;
      } else if (!n.path?.length || !Sn(e, n.path[0])) return false;
      if (o.stamina < 4) return e.cancelMotion(), o.time - (e.lastSwimWarning ?? -10) > 2 && (e.lastSwimWarning = o.time, e.notify("体力太低，稍作休息或在岸边放艇", "quiet")), true;
      o.shore = M2(n);
    }
    I2(e, t, r, e.coast, o.swimming ? 1.9 : i);
    let a = o.swimming;
    if (o.swimming = Sn(e, n), o.swimming) {
      a || e.notify("正在游泳 · 持续消耗体力，可放下折叠艇", "quiet");
      let c = o.stamina;
      if (o.stamina = Math.max(0, o.stamina - t * (n.moving ? 6.5 : 4.5)), c > 20 && o.stamina <= 20 && e.notify("体力告急，尽快上岸或放艇", "quiet"), o.stamina <= 0) {
        e.cancelMotion(), Object.assign(n, wI(e)), o.swimming = false, o.shore = null;
        let u = Math.min(12, Math.max(0, e.hp - 1));
        e.hp -= u, e.notify("体力耗尽 · 被救回岸边，生命 −" + Math.ceil(u), "story");
      }
    } else a && (o.shore = null, e.notify("已上岸", "quiet"));
    return true;
  }
  function C6(e, t, r) {
    let i = e.d, n = i.fleet[t.id];
    if (t.kind === "boat") return r("vehicle:sail:" + t.id, "放下折叠艇", "good");
    if (t.kind !== "car" || !n) return "";
    let o = (s, l, a = "") => r("vehicle:" + s + ":" + t.id, l, a);
    return o("drive", "驾驶 · " + L1(n), v2(n) ? "good" : "") + (n.fuel < 100 ? o("fuel", "加油 +60 · 剩 " + w6(e) + " 桶") : "") + (n.hp < 100 ? o("mend", "检修 +50 · 2 零件 / 8 体力") : "");
  }
  function N6(e, t) {
    let r = e.d;
    if (r.inside || r.dead) return "";
    if (r.ride === ms) return "<b>折叠艇</b> " + (r.cityVersion ? t("fish", "船钓") : "") + t("vehicle:leave", "靠岸收艇", "good");
    if (r.ride) {
      let i = r.fleet[r.ride];
      return "<b>" + L1(i) + "</b> " + (i.fuel <= 40 ? t("vehicle:fuel", "加油 ×" + w6(e)) : "") + t("vehicle:leave", "停车下车", "good");
    }
    return r.swimming ? "<b>游泳 · 体力 " + Math.ceil(r.stamina) + "</b> " + t("vehicle:launch", "放下折叠艇", "good") : !e.follow && !e.work && k2(e, true) ? t("vehicle:launch", "放下折叠艇", "good") : "";
  }
  var _r = "#223331", R6 = 2 * Math.PI;
  function Ii(e, t, r, i = _r, n = 1) {
    e.beginPath(), e.moveTo(...t), e.lineTo(...r), e.strokeStyle = i, e.lineWidth = n, e.stroke();
  }
  function Pl(e, t, r, i = _r, n = 1) {
    e.beginPath();
    for (let o of t) e.lineTo(...o);
    e.closePath(), e.fillStyle = r, e.fill(), i && (e.strokeStyle = i, e.lineWidth = n, e.stroke());
  }
  function bt(e, t, r, i, n, o, s = null, l = 0) {
    e.beginPath(), e.ellipse(t, r, i, n, l, 0, R6), e.fillStyle = o, e.fill(), s && (e.strokeStyle = s, e.lineWidth = 1, e.stroke());
  }
  var er = (e, t, r = 0) => [e - t, (e + t) * 0.5 - r];
  function Or(e, t, r, i, n, o, s, l) {
    let [a, c, u] = l;
    Pl(e, [er(t, n, o), er(i, n, o), er(i, n, s), er(t, n, s)], c), Pl(e, [er(i, n, o), er(i, r, o), er(i, r, s), er(i, n, s)], u), Pl(e, [er(t, r, s), er(t, n, s), er(i, n, s), er(i, r, s)], a);
  }
  var Sd = ["#e3af6f", "#a26e43", "#704530"], S2 = ["#b6d3b9", "#41675d", "#335653"];
  function E2(e, t) {
    e.save(), e.lineCap = e.lineJoin = "round", t % 2 && e.scale(-1, 1);
  }
  function j6(e, t, r, i, n = 0, o = 0) {
    let s = Math.sin(r * 2.1) * 0.8 + o * 5;
    for (let a of [-3, 3]) {
      let c = a + Math.sign(a) * n * 2.4, u = 2 - Math.max(0, n * Math.sign(a)) * 2;
      Ii(e, [a, -3], [c + 1, u], "#ad5434", 1.5), Ii(e, [c, u], [c + 3, u - 1], "#e9a648", 1.2);
    }
    let l = i ? "#f9cc65" : t ? "#aab7ac" : "#fff0c8";
    Pl(e, [[-4, -4], [-11, -11], [-7, -11], [-5, -8], [-4, -12], [1, -7]], t ? "#4b5c51" : "#823f2c"), bt(e, -1, -5, 8, 5.6, l, _r), bt(e, -3, -5, 5, 3.1, t ? "#52686f" : i ? "#ffd76d" : "#d8a456", "#82543b", -0.24), Ii(e, [-6, -5], [-3, -6], "#fff3be", 0.9), e.translate(o * 2, 0), bt(e, 4, -8 + s, 3.2, 4, t && !i ? "#774b30" : l), !t && !i && (bt(e, 4, -15 + s, 2, 3, "#d95736", _r, -0.55), bt(e, 7, -15 + s, 2, 2.4, "#e7603c", _r), bt(e, 8, -8 + s, 1.5, 2.5, "#b04028", _r)), bt(e, 5, -11 + s, 4.4, 4.2, t && !i ? "#286258" : l, _r), bt(e, 6.6, -12 + s, 1.1, 1.2, "#162a2c"), bt(e, 6.8, -12.2 + s, 0.36, 0.4, "#fff"), Pl(e, [[8, -11 + s], [t ? 14 : 12, -9.5 + s], [8, -9 + s]], "#f6ab36", "#6b492a", 0.8);
  }
  function _6(e, t, r, i = 0, n = 0) {
    let o = Math.sin(r * 1.6) * 0.7 + n * 4;
    for (let l of [-9, -5, 5, 9]) {
      let a = (Math.abs(l) === 9 ? 1 : -1) * i, c = l + a * 3, u = 1 - Math.max(0, a) * 1.6;
      Ii(e, [l, -8], [c, u], _r, 3.4), Ii(e, [l, -7], [c, u - 2], "#f8e3b8", 2.4);
    }
    let s = -16 + 1.3 * Math.sin(r * 2.4);
    if (Ii(e, [-10, -12], [s, -5 + Math.sin(r)], "#513c31", 1.6), bt(e, s, -5 + Math.sin(r), 1, 2, "#342e2e"), bt(e, -1, -10, 13, 7.7, "#fff2d8", _r), t) bt(e, -7, -10, 4.4, 6, "#554a3c", null, 0.27), bt(e, 1, -14, 4.5, 3.5, "#493e35"), bt(e, 3, -9, 2.7, 3.5, "#574437"), bt(e, 0, -4, 3, 1.7, "#da9584");
    else {
      for (let l = 0; l < 12; l++) {
        let a = l * R6 / 12;
        bt(e, -1 + Math.cos(a) * 10, -11 + Math.sin(a) * 5.5, 3.6, 3.7, "#e6d7b3", "#6b6653");
      }
      bt(e, -2, -11, 10, 6, "#ecdfc3");
      for (let l = 0; l < 6; l++) bt(e, -8 + l * 2.4, -12 + Math.sin(l * 3) * 2, 2.4, 2.2, "#fff5d7");
    }
    e.translate(9 + n * 3, -12 + o), e.rotate(n * 0.26);
    for (let l of [-1, 1]) t && Pl(e, [[l * 2, -3], [l * 6, -9], [l * 6, -3]], "#f3d6a7"), bt(e, l * 6, -1, 3.5, 1.7, "#704837", _r, l * 0.26);
    bt(e, 1, 1, 6, 6.8, t ? "#faf0cd" : "#65513c", _r), t || bt(e, 1, -4, 5, 2.6, "#ece3be", _r), t && bt(e, -1, 0, 2.4, 3.6, "#594939");
    for (let l of [-1, 4]) bt(e, l, 0, 1.15, 1.4, _r);
    bt(e, 2, 5, 4.9, 3.2, t ? "#e6a98d" : "#a78a6a", _r);
    for (let l of [0, 4]) bt(e, l, 5, 0.8, 0.6, _r);
  }
  function L6(e, t, r, i = false) {
    e.save(), i && e.scale(0.7, 0.7), bt(e, 0, 1, 10, 4, "#201c245b"), t === "hen" || t === "duck" ? j6(e, t === "duck", r, i) : _6(e, t === "cow", r), e.restore();
  }
  function A2(e, t, r, i, n, o = false) {
    let s = t.species === "hen" || t.species === "duck", l = s ? 1.14 : t.species === "cow" ? 1.26 : 1.11, a = r + t.seed % 67, c = t.moving ? Math.sin(a * (s ? 13 : 8)) : 0, u = t.moving ? 0 : Math.max(0, Math.sin(a * 1.3)) ** 7;
    e.save(), e.translate(Math.round(i), Math.round(n)), e.lineJoin = e.lineCap = "round", o && bt(e, 0, 1, s ? 16 : 23, s ? 7 : 10, "#fbd76755", "#ffd677"), bt(e, -1, 1, s ? 12 : 19, s ? 5 : 7, "#19221f63"), e.translate(0, -1 - Math.abs(c) * 1.3), e.scale(Math.cos(t.facing || 0) < 0 ? -l : l, l), s ? j6(e, t.species === "duck", a, false, c, u) : _6(e, t.species === "cow", a, c, u), e.restore();
  }
  function P6(e, t, r, i = true) {
    bt(e, 0, 0, 5, 2.7, "#341f178c");
    let n = t ? 3 + r * 14 : 2 + r * 6;
    Ii(e, [0, 0], [0, -n], i ? "#609847" : "#ad993e", 1.6);
    for (let o = 0; o < 6; o++) {
      let s = o % 2 ? 1 : -1, l = (1 - o / 8) * (1 + r * 4), a = -n * (o + 1) / 7;
      bt(e, l * s * 0.67, a, l + 0.9, l * 0.52 + 0.6, i ? o % 3 ? "#629844" : "#9db94c" : "#c4a144", "#39512a", -s * 0.47), Ii(e, [0, a + 0.4], [l * s, a - l * 0.35], "#d7de86", 0.65);
    }
    if (t && r > 0.55) for (let o of [-1, 1]) bt(e, 3 * o, -n * 0.65 + o * 2, 2.45, 2.5, r >= 1 ? "#f26937" : "#ecb040", "#61392c"), bt(e, 3 * o - 0.6, -n * 0.65 + o * 2 - 0.5, 0.8, 0.65, "#ffd596");
  }
  function D1(e, t) {
    if (e.lineCap = e.lineJoin = "round", ["hen", "duck", "sheep", "cow"].includes(t)) {
      e.translate(-2, 9), e.scale(1.32, 1.32), L6(e, t, 0.2);
      return;
    }
    if (t === "tomato" || t === "lettuce") {
      e.translate(0, 12), e.scale(t === "lettuce" ? 2.35 : 1.64, 1.65), P6(e, t === "tomato", 1);
      return;
    }
    bt(e, 0, 10, 18, 5, "#001d227d"), bt(e, 0, 0, 17, 13, "#69aea5", _r), bt(e, 0, -4, 21, 10, "#eddbb0", _r);
    let r = t === "milk";
    if (bt(e, 0, -4, 18, 7.8, r ? "#fff2c9" : t === "omelet" ? "#ffbc53" : t === "stew" ? "#904631" : "#c67936", _r), !r) for (let i = 0; i < 14; i++) {
      let n = i * 2.38, o = 4 + i * 0.7;
      bt(e, Math.cos(n) * o, -4 + Math.sin(n) * o * 0.42, 3, 1.9, i % 3 === 0 ? "#f6c669" : i % 3 === 1 ? "#5f8f46" : t === "stew" ? "#d8875a" : "#a6c557", null, n);
    }
    t === "omelet" && (bt(e, 0, -4, 9, 5, "#faf0cd"), bt(e, 0, -4, 4.8, 3.4, "#f49b29"));
    for (let i of [-6, 3]) Ii(e, [i, -10], [i + 2, -18], "#f2f5d78f", 1.6);
  }
  function O2(e, t = 2, r = 2, i = 1, n = 0) {
    E2(e, n);
    let o = i >= 2 ? S2 : Sd;
    Or(e, -30, -30, 30, 30, 0, 1, ["#877b4c", "#6d493b", "#49382e"]);
    for (let l = 0; l < 90; l++) {
      let a = l * 23 % 55 - 27, c = l * 17 % 56 - 28;
      Ii(e, er(a, c, 1), er(a + 1, c + 2, 1), l % 2 ? "#ac974f" : "#6b5a3a", 1.3);
    }
    for (let l of [-30, -10, 10, 30]) Or(e, l - 1, -31, l + 1, -29, 0, 15, o), Or(e, -31, l - 1, -29, l + 1, 0, 15, o);
    for (let l of [4, 10]) Or(e, -30, -30, 30, -29, l, l + 2, o), Or(e, -30, -30, -29, 30, l, l + 2, o);
    let s = n >= 2 ? -25 : -9;
    Or(e, s, -26, s + 24, -8, 1, 19, Sd);
    for (let l = 0; l < 4; l++) Ii(e, er(s + l * 6, -8, 2), er(s + l * 6, -8, 18), "#684634", 1);
    Or(e, s + 7, -8, s + 17, -7, 2, 13, ["#735533", "#332c2a", "#54382e"]), Or(e, s - 3, -29, s + 27, -6, 19, 22, i >= 3 ? ["#9bc4ae", "#42716c", "#31575c"] : ["#b55e40", "#873e2a", "#63392d"]);
    for (let l = 0; l < 6; l++) Ii(e, er(s - 2 + l * 5, -28, 22), er(s - 2 + l * 5, -6, 22), i >= 3 ? "#d9e7c9" : "#dc8b61", 1.2);
    i >= 2 && Or(e, -26, 4, -18, 21, 1, 5, ["#64b4b8", "#7b644d", "#664833"]), i >= 3 && (Or(e, 22, -29, 26, -25, 1, 26, o), bt(e, ...er(24, -27, 27), 4, 4, "#f0d67f", _r)), F6(e, i), e.restore();
  }
  function F6(e, t) {
    let r = t >= 2 ? S2 : Sd;
    for (let i of [-30, -10, 10, 30]) Or(e, i - 1, 29, i + 1, 31, 0, 10, r), Or(e, 29, i - 1, 31, i + 1, 0, 10, r);
    for (let i of [3, 7]) Or(e, -30, 29, 30, 30, i, i + 1.4, r), Or(e, 29, -30, 30, 30, i, i + 1.4, r);
    Ii(e, er(-10, 29, 2), er(10, 29, 9), "#dfb37a", 1.8);
  }
  function T2(e, t = 2, r = 2, i = 1, n = 0) {
    E2(e, n), Or(e, -31, -31, 31, 31, 0, 2, Sd);
    for (let s = 0; s < 4; s++) {
      let l = -29 + s * 15;
      Or(e, -30, l, 30, l + 12, 2, 4, ["#744c33", "#53372c", "#58372b"]);
      for (let a = 0; a < 22; a++) {
        let c = a * 13 % 51 - 27, u = l + a * 5 % 10;
        Ii(e, er(c, u, 4), er(c + 2, u, 4), a % 2 ? "#9a6847" : "#50352b", 1.1);
      }
    }
    let o = n >= 2 ? -25 : 24;
    if (Or(e, o, -27, o + 2, -25, 3, 17, Sd), Or(e, o - 4, -24, o + 7, -22, 13, 20, ["#d5c786", "#cf9954", "#704736"]), i >= 2) for (let s of [-25, 0, 25]) Or(e, s - 1, -30, s + 1, -28, 2, 22, S2);
    i >= 3 && Or(e, -30, -30, 30, -27, 21, 23, ["#8db3a6", "#60807a", "#213d40"]), e.restore();
  }
  function F1(e, t, r) {
    let i = t.length * 11 + 12;
    e.fillStyle = "#0c2728ec", e.beginPath(), e.roundRect(-i / 2, -57, i, 18, 5), e.fill(), e.fillStyle = r ? "#ffc084" : "#abe4b8", e.font = "bold 11px system-ui", e.textBaseline = "middle", e.textAlign = "center", e.fillText(t, 0, -48);
  }
  function C2(e, t, r, i, n, o) {
    if (r.plan || r.hp <= 0 || !t.d.homestead || !["farm", "pen"].includes(r.kind)) return;
    e.save(), e.translate(n, o), E2(e, r.turn || 0);
    let { pens: s, beds: l } = t.d.homestead, a = l[r.id], c = s[r.id]?.herd || [];
    if (r.kind === "pen" && c.length) {
      let u = [[-19, -2], [0, -1], [19, -1], [-15, 16], [0, 16], [15, 16]];
      for (let d = 0; d < c.length; d++) {
        let f = c[d], [y, g] = u[d], M = 1.8 * i + d * 4;
        e.save(), e.translate(...er(y + Math.sin(M) * 1.9, g + Math.cos(M * 0.8) * 1.4, 1));
        let p = c.length > 4 ? 0.65 : c.length > 2 ? 0.79 : 0.94;
        e.scale(Math.sin(M * 0.18) < 0 ? -p : p, p), L6(e, f.kind, M, !f.adult), e.restore();
      }
      F6(e, r.level);
    } else if (r.kind === "farm" && (a || !t.d.sandbox)) for (let u = 0; u < 4; u++) for (let d = 0; d < 5; d++) e.save(), e.translate(...er(-23 + d * 11, -23 + u * 15, 4)), P6(e, a ? a.crop === "tomato" : u < 2, a ? a.growth : 1, !a?.dry), e.restore();
    e.restore(), t.d.crews?.some((u) => u.id === r.id) || (a?.ripe ? F1(e, "可采收") : a?.dry ? F1(e, "待浇水", true) : c.some((u) => u.ready) ? F1(e, "可收取") : c.some((u) => !u.feed) && F1(e, "待喂养", true)), e.restore();
  }
  var ys = { lettuce: { name: "青菜", time: 28, yield: 4 }, tomato: { name: "番茄", time: 48, yield: 8 } }, on = { hen: { name: "鸡", baby: "鸡雏", time: 22, product: "egg", yield: 1, meat: 1 }, duck: { name: "鸭", baby: "雏鸭", time: 28, product: "egg", yield: 2, meat: 1 }, cow: { name: "牛", baby: "牛犊", time: 47, product: "milk", yield: 3, meat: 4 }, sheep: { name: "羊", baby: "羊羔", time: 37, product: "milk", yield: 2, meat: 3 } }, bs = { egg: "禽蛋", milk: "鲜奶", meat: "鲜肉" }, H1 = { soup: ["蔬菜汤", { grain: 1, water: 1 }, {}, 3, 4], stir: ["炒时蔬", { grain: 2 }, {}, 4, 5], omelet: ["菜叶煎蛋", { grain: 1 }, { egg: 1 }, 5, 5], milk: ["热牛奶", {}, { milk: 1 }, 2, 3], stew: ["炖肉汤", { water: 1 }, { meat: 1 }, 5, 6], pie: ["牧场焗菜", { grain: 1 }, { meat: 1, milk: 1, egg: 1 }, 10, 8] }, R2 = { farm: "菜圃", pen: "畜栏", kitchen: "厨房" }, j2 = (e) => e.level + 3, Hl = (e) => 1 + 0.18 * (e.level - 1), II = (e) => ({ egg: 0, milk: 0, meat: 0, ...e }), N2 = (e) => R2[e.kind] + " · " + e.x + ", " + e.y, V1 = (e, t) => e.buildings.filter((i) => i.kind === t && !i.plan).sort((i, n) => +!i.hp - +!n.hp || Ve(e.p, i) - Ve(e.p, n)), Jn = (e) => e.d.homestead, ba = (e, t) => e.byId.get(t), gs = (e) => e && !e.plan && e.hp > 0, $1 = (e, t) => Jn(e).pens[t] ??= { herd: [], bin: II() };
  function z1(e, t) {
    return !gs(t) || t.kind !== "pen" || !_2(e) ? 0 : Math.max(0, j2(t) - (Jn(e).pens[t.id]?.herd?.length || 0));
  }
  function D6(e, t, r) {
    return !z1(e, t) || !Object.hasOwn(on, r) ? false : ($1(e, t.id).herd.push({ key: "a" + ++Jn(e).serial, kind: r, adult: true, feed: 0, growth: 0, ready: false }), true);
  }
  var Dl = (e, t) => V1(e, "pen").reduce((r, i) => r + (gs(i) && Jn(e).pens[i.id]?.bin[t] || 0), 0), xI = (e) => Object.entries(e).map(([t, r]) => bs[t] + " ×" + r).join("　"), MI = (e, t) => Jn(e).beds[t.id], _2 = (e) => e.d.sandbox ? !!e.d.baseId : !!e.core, W1 = Math.ceil;
  function q1(e) {
    e.d.homestead ??= { beds: {}, pens: {}, serial: 0, harvests: 0, meals: 0 }, e.d.farmWork && e.d.farmWork.walking && (e.d.farmWork.resume = true);
  }
  function SI(e, t) {
    let r = Jn(e);
    for (let [i, n] of Object.entries(r.beds)) {
      let o = ba(e, i);
      if (!o) {
        delete r.beds[i];
        continue;
      }
      if (!gs(o) || n.ripe || n.dry) continue;
      let s = n.watered ? 1 : 0.5;
      n.growth = Math.min(s, n.growth + t * Hl(o) / ys[n.crop].time), n.growth >= s && (n.watered ? (n.ripe = true, e.notify(ys[n.crop].name + "已成熟，去菜圃采收", "note")) : (n.dry = true, e.notify("菜圃需要浇水，生长暂停", "quiet")));
    }
    for (let [i, n] of Object.entries(r.pens)) {
      let o = ba(e, i);
      if (!o) {
        delete r.pens[i];
        continue;
      }
      if (gs(o)) for (let s of n.herd) {
        if (!s.feed || s.ready) continue;
        let l = on[s.kind];
        s.growth = Math.min(1, s.growth + t * Hl(o) / l.time), !(s.growth < 1) && (s.feed--, s.growth = 0, s.adult ? (s.ready = true, e.notify(l.name + "有产出，可去畜栏收取" + bs[l.product], "note")) : (s.adult = true, e.notify(l.baby + "长大了，可继续饲养或收取肉食", "quiet")));
      }
    }
  }
  function H6(e, t) {
    return e.herd.find((r) => r.key === t);
  }
  function EI(e, t) {
    return Object.entries(t).every(([r, i]) => Dl(e, r) >= i);
  }
  function AI(e, t) {
    for (let [r, i] of Object.entries(t)) {
      let n = i;
      for (let o of V1(e, "pen")) {
        if (!gs(o)) continue;
        let s = Jn(e).pens[o.id]?.bin;
        if (!s) continue;
        let l = Math.min(n, s[r]);
        if (s[r] -= l, n -= l, !n) break;
      }
    }
  }
  function G1(e, t, r, i) {
    let n = ba(e, r);
    if (r && !gs(n)) return "设施已损坏，请先修复";
    if (!_2(e)) return "先清理房屋并安家，再开始农牧与烹饪";
    let o = (l, a, c, u, d, f, y = {}) => ({ label: l, seconds: a, energy: c, bill: u, done: d, award: f, extra: y }), s = Jn(e);
    if (t === "cook" && Object.hasOwn(H1, i)) {
      if (n && n.kind !== "kitchen") return "厨房已不可用";
      if (!n && !e.isHome) return "回到基地附近才能生火";
      let [l, a, c, u, d] = H1[i], f = n && e.active(n), y = { ...c }, g = { ...a, ...f ? {} : { wood: 1 } };
      y.meat && Dl(e, "meat") < y.meat && (g.meat = y.meat - Dl(e, "meat"), y.meat -= g.meat, y.meat || delete y.meat);
      let M = u + (n ? n.level : 0);
      return o("制作" + l, Math.max(2, d - (n ? n.level : 0)), 3, g, () => {
        AI(e, y), s.meals++, e.d.stress = Math.max(0, (e.d.stress || 0) - 2);
      }, { food: M }, y);
    }
    if (n?.kind === "farm") {
      let l = s.beds[r];
      if (!l && t === "sow" && Object.hasOwn(ys, i)) return o("播种" + ys[i].name, 4, 6, { water: 1 }, () => {
        s.beds[r] = { crop: i, growth: 0, watered: i === "lettuce", ripe: false, dry: false };
      });
      if (t === "water" && l?.dry) return o("浇灌菜圃", 2.5, 3, { water: 1 }, () => {
        l.dry = false, l.watered = true;
      });
      if (t === "pick" && l?.ripe) return o("采收" + ys[l.crop].name, 3, 5, {}, () => {
        delete s.beds[r], s.harvests++;
      }, { grain: ys[l.crop].yield + n.level - 1 });
    }
    if (n?.kind === "pen") {
      let l = $1(e, r);
      if (t === "raise" && Object.hasOwn(on, i)) {
        if (l.herd.length >= j2(n)) return "畜栏已满，可升级扩大空间";
        let c = on[i];
        return o("用鲜蔬引来" + c.baby, 6, 6, { grain: 1, water: 1 }, () => {
          l.herd.push({ kind: i, key: "a" + ++s.serial, adult: false, ready: false, feed: 2, growth: 0 });
        });
      }
      let a = H6(l, i);
      if (a) {
        let c = on[a.kind], u = c.product;
        if (t === "feed" && a.feed < 2) return o("喂养" + c.name, 2.5, 3, { grain: 1, water: 1 }, () => {
          a.feed = 2;
        });
        if (t === "gather" && a.ready) return o("收取" + bs[u], 2.5, 3, {}, () => {
          a.ready = false, l.bin[u] += c.yield, s.harvests++;
        });
        if (t === "butcher" && a.adult && !a.ready) return o("收取肉食", 5, 6, {}, () => {
          l.bin.meat += c.meat, l.herd = l.herd.filter((d) => d !== a);
        });
      }
    }
    return "设施状态已变化，请重新选择";
  }
  function W6(e, t) {
    if (!t || Ve(e.p, t) <= 1.75) return [];
    let r = e.nav.route(e.p, t, 1.44);
    return r || null;
  }
  function vs(e) {
    let t = e.d.farmWork;
    if (t) {
      if (t.wild) {
        let r = e.d.wildlife?.animals.find((i) => i.id === t.id);
        r && (r.path = [], r.moving = false, r.wait = 2);
      }
      t.walking && (e.p.path = []), e.p.working = false, e.d.farmWork = null;
    }
  }
  function Fl(e, t = "农务中断，未扣材料") {
    vs(e), e.notify(t, "quiet");
  }
  function L2(e, t) {
    return typeof t == "string" ? t : e.d.stamina < t.energy ? "体力不足，至少需要 " + t.energy + " 点" : !e.canCraft(t.bill) || !EI(e, t.extra) ? "材料不足，请核对食材和用水" : "";
  }
  function OI(e, t, r, i, n) {
    let o = e.d;
    if (o.ride || o.swimming || o.inside) return t.toast("请先回到室外陆地");
    if (o.manualJob || o.lesson?.id === e.controlId || o.crews?.some((c) => c.team.includes(e.controlId)) || o.panic || o.dead) return t.toast("当前人物正忙，请先结束当前行动");
    if (o.farmWork) return t.toast("已有农务进行中");
    let s = G1(e, r, i, n), l = L2(e, s);
    if (l) return t.toast(l);
    let a = W6(e, ba(e, i));
    if (!a) return t.toast("没有可通行的路线");
    t.close(), t.begin(), e.cancelMotion(), e.p.path = a, e.started = true, o.farmWork = { op: r, id: i, arg: n, worker: e.controlId, walking: a.length > 0, progress: 0, label: s.label, seconds: s.seconds }, t.save(0, true);
  }
  function Td(e, t) {
    Jn(e) || q1(e), SI(e, t);
    let r = e.d, i = r.farmWork;
    if (!i || i.wild) return;
    if (i.worker !== e.controlId || r.dead || r.panic || r.ride || r.swimming || r.inside || r.manualJob || e.work || e.follow || r.lesson?.id === e.controlId || r.crews?.some((a) => a.team.includes(e.controlId))) return Fl(e);
    let n = ba(e, i.id);
    if (i.id && !gs(n)) return Fl(e, "设施已停用，农务中断");
    if (i.walking) {
      if (i.resume && (i.resume = false, e.p.path = W6(e, n) || []), e.p.path?.length) return;
      if (Ve(e.p, n) > 1.75) return Fl(e, "没能抵达目标，农务中断");
      i.walking = false;
    }
    if (e.p.path?.length || (n ? Ve(e.p, n) > 1.75 : !e.isHome)) return Fl(e);
    if (e.p.working = true, i.progress = Math.min(1, i.progress + t / i.seconds), i.progress < 1) return;
    let o = G1(e, i.op, i.id, i.arg), s = L2(e, o);
    if (s) return Fl(e, s);
    let l = () => !o.award || e.addLoot(o.award, n || e.core || { ...e.p, kind: "kitchen" });
    if (!e.payMaterials(o.bill, l)) return Fl(e, "背包放不下，材料与产出都已保留");
    o.done(), e.d.stamina = Math.max(0, e.d.stamina - o.energy), vs(e), e.notify(o.label + "完成" + (o.award ? " · " + Gt(o.award) : ""), "build", e.p);
  }
  var P2 = { grain: "鲜蔬", water: "饮水", wood: "木材", ...bs };
  function TI(e) {
    return { grain: e.materialCount("grain"), water: e.materialCount("water"), wood: e.materialCount("wood"), egg: Dl(e, "egg"), milk: Dl(e, "milk"), meat: Dl(e, "meat") + e.materialCount("meat") };
  }
  function B1(e, t) {
    if (e !== "egg" && e !== "milk") return Ze(e, t);
    let r = e === "egg" ? '<path fill="#ce8046" d="M3 14C4 7 11 2 14 9Q21 21 9 22Q1 22 3 14Z"/><path fill="#ffdf9e" d="M9 14Q6 3 13 2Q18 1 21 11Q24 20 17 21Q11 22 9 14Z"/><path fill="#ffefcf" d="M10 11Q9 4 13 3Q16 3 18 8Q19 14 16 16Q11 17 10 11Z" stroke="none"/><path d="M12 8L13 6" stroke="#fff"/>' : '<path fill="#a3c8c9" d="M8 4H16V8L19 12V20Q19 23 5 21V12L8 8Z"/><path fill="#fff4d9" d="M6 12H18V20Q13 22 6 20Z" stroke="none"/><rect x="7" y="2" width="10" height="4" rx="1.5" fill="#f08859"/><path d="M9 10L8 12V17" stroke="#fff"/><path d="M13 13Q8 19 13 19Q18 19 13 13" fill="#5598aa" stroke="none"/>';
    return '<svg aria-hidden="true" width="' + t + '" height="' + t + '" viewBox="0 0 24 24" stroke="#303b38" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">' + r + "</svg>";
  }
  var B6 = (e, t) => "<span>" + B1(e, 28) + P2[e] + "<b>" + t + "</b></span>", V6 = (e) => '<canvas width="240" height="176" data-farm="' + e + '" aria-hidden="true"></canvas>', Ad = (e) => '<div class="growCards">' + e + "</div>", Od = (e, t, r, i, n = "") => '<article class="growCard ' + e + '"><div class="growArt">' + V6(e) + '</div><div class="growInfo"><b>' + t + "</b><small>" + r + "</small></div>" + n + (i ? "<aside>" + i + "</aside>" : "") + "</article>", jo = (e) => '<p class="growNote">' + e + "</p>";
  function Ed(e, t, r, i = "") {
    return '<div class="growGuide"><div>' + { kitchen: ["stir", "soup"], farm: ["lettuce", "tomato"], pen: ["hen", "cow"] }[e].map(V6).join("") + "</div><div><h3>" + t + "</h3>" + jo(r) + i + "</div></div>";
  }
  var CI = { sow: "播种", water: "浇水", pick: "采收", raise: "引养", feed: "喂养", gather: "收取", cook: "烹饪" };
  function ya(e, t, r, i, n = "", o = G1(e, r, i, n), s = []) {
    if (typeof o == "string") return "<small>" + o + "</small>";
    let l = L2(e, o), a = CI[r] + " · " + o.seconds + " 秒";
    return l && (e.d.stamina < o.energy ? a = "需 " + o.energy + " 体力" : (s.length || (s = Object.keys(o.bill).filter((c) => e.materialCount(c) < o.bill[c])), a = s.length ? "缺" + s.map((c) => P2[c]).join("、") : "材料不足")), t.cmd("growDo:" + r + ":" + n + ":" + i, a, l ? "growLack" : "good", !!l);
  }
  function $6(e) {
    return '<div class="growMeter"><i style="width:' + Math.floor(e * 100) + '%"></i></div>';
  }
  function NI(e, t, r) {
    let i = MI(e, t), n = t.id;
    if (!i) return jo("播种消耗 1 饮水、6 体力。番茄长到一半时还需浇水一次。") + Ad(Object.entries(ys).map(([l, a]) => Od(l, a.name, "鲜蔬 ×" + (a.yield + t.level - 1), ya(e, r, "sow", n, l), '<div class="growDetails">' + Ze("clock", 16) + W1(a.time / Hl(t)) + " 秒成熟　" + Ze("water", 18) + "共需 " + (l === "tomato" ? 2 : 1) + " 饮水</div>")).join(""));
    let o = ys[i.crop], s = W1((1 - i.growth) * o.time / Hl(t));
    return Ad(Od(i.crop, o.name, i.ripe ? "可采收" : i.dry ? "缺水，暂停生长" : "生长中 · " + Math.floor(i.growth * 100) + "%", i.ripe ? ya(e, r, "pick", n) : i.dry ? ya(e, r, "water", n) : "", $6(i.growth) + jo(i.ripe ? "鲜蔬 ×" + (o.yield + t.level - 1) + " · 消耗 5 体力" : i.dry ? "再浇 1 饮水 · 消耗 3 体力" : "生长还需约 " + s + " 秒" + (i.watered ? "" : " · 过半需浇水")))) + jo("离开菜圃后仍会生长，成熟后请回来采收。");
  }
  function RI(e, t, r) {
    let { herd: i, bin: n } = $1(e, t.id), o = i.map((l) => {
      let a = on[l.kind], c = l.adult ? a.name : a.baby, u = l.ready ? "可收" + bs[a.product] + " ×" + a.yield : l.feed ? W1((1 - l.growth) * a.time / Hl(t)) + " 秒后" + (l.adult ? "产" + bs[a.product] : "成年") : "缺饲料，暂停成长";
      return Od(l.kind, c, u, (l.ready ? ya(e, r, "gather", t.id, l.key) : l.feed < 2 ? ya(e, r, "feed", t.id, l.key) : "") + (l.adult && !l.ready ? r.cmd("growMeat:" + l.key + ":" + t.id, "肉食 ×" + a.meat, "warn") : ""), '<div class="growDetails">' + Ze("grain", 18) + "饲料 " + l.feed + " / 2" + (l.ready ? "" : $6(l.growth)) + "</div>");
    }).join(""), s = j2(t);
    return '<div class="growBasket" title="' + xI(n) + '"><b>饲养中 ' + i.length + " / " + s + "</b>本栏食材" + Object.keys(bs).map((l) => B6(l, n[l])).join("") + "</div>" + (o ? Ad(o) + jo("喂养、收取各耗 3 体力。1 鲜蔬和 1 饮水可补满饲料，每次成长或产出消耗 1 格。收取后可再次产出。") : "") + (i.length < s ? "<h3>引养幼畜</h3>" + jo("每只需要 1 鲜蔬、1 饮水和 6 体力，带两格饲料。升级畜栏可提高容量与成长速度。") + Ad(Object.entries(on).map(([l, a]) => Od(l, a.baby, W1(a.time / Hl(t)) + " 秒成年", ya(e, r, "raise", t.id, l), '<div class="growDetails">' + B1(a.product, 20) + "每轮" + bs[a.product] + " ×" + a.yield + "　" + B1("meat", 20) + "肉食 ×" + a.meat + "</div>")).join("")) : "") + (i.length || Object.values(n).some(Boolean) ? jo("拆除畜栏会失去栏内的动物和食材。") : "");
  }
  function jI(e, t, r, i) {
    let n = t?.id || "";
    return '<div class="growIntro"><b>' + (t ? (e.active(t) ? "通电免木材" : "断电用木材") + " · 每锅多得 " + t.level + " 份口粮" : "简易自炊") + "</b>" + (t ? "" : "<span>木材生火，建厨房可提高产量</span>") + "<span>" + Ze("energy", 18) + "每锅 3 体力</span></div>" + Ad(Object.entries(H1).map(([o, [s]]) => {
      let l = G1(e, "cook", n, o);
      if (typeof l == "string") return jo(l);
      let a = { ...l.bill }, c = [];
      for (let [d, f] of Object.entries(l.extra)) a[d] = (a[d] || 0) + f;
      let u = Object.entries(a).map(([d, f]) => {
        let y = i[d] < f;
        y && c.push(d);
        let g = P2[d] + " ×" + f + "，可用 " + i[d];
        return '<span class="' + (y ? "short" : "") + '" title="' + g + '" aria-label="' + g + '">' + B1(d, 22) + "×" + f + "</span>";
      }).join("");
      return Od(o, s, "口粮 ×" + l.award.food, ya(e, r, "cook", n, o, l, c), '<div class="growRecipe">' + u + "</div>");
    }).join(""));
  }
  function _I(e, t) {
    let r = "#152d2b", i = "#ffefc5", n = "#bd5339";
    e.lineJoin = e.lineCap = "round";
    function o(g, M, p, m = 2) {
      M && (e.fillStyle = M, e.fill(g)), p && (e.strokeStyle = p, e.lineWidth = m, e.stroke(g));
    }
    let s = (g, ...M) => o(new Path2D(g), ...M);
    function l(g, M, p, m, T, A, S = 0) {
      let V = new Path2D();
      V.ellipse(g, M, p, m, S, 0, 2 * Math.PI), o(V, T, A);
    }
    function a(g, M, p) {
      let m = e.createLinearGradient(23, 40, 96, 55);
      return m.addColorStop(0, g), m.addColorStop(0.42, M), m.addColorStop(1, p), m;
    }
    function c(g, M, p = 0) {
      e.save(), e.translate(g, M), e.rotate(p), s("M0 2Q-15 4 -14 -4Q-3 -7 0 2Q-2 -9 10 -8Q13 0 0 2Z", "#86c249", "#315231", 1.4), s("M-10 -2L0 2L6 -5", null, "#d8ee77", 1.5), e.restore();
    }
    l(59, 74, 41, 8, "#03181766");
    for (let g of [46, 61, 74]) e.save(), e.translate(g, g === 61 ? 3 : 9), s("M0 18C-9 9 5 8 0 0", null, "#fff6dc88", 2.6), e.restore();
    if (t === "milk") {
      l(57, 65, 44, 11, "#529792", r), l(57, 62, 45, 11, "#d8e3d4", r), s("M72 30Q110 19 97 47Q89 59 76 57", null, r, 11), s("M72 30Q110 19 97 47Q89 59 76 57", null, "#eba45b", 7), s("M29 28L34 59C36 71 76 70 81 58L85 28Z", a("#83c9c4", "#519b9f", "#17454f"), r), s("M35 41L37 55M34 37L34 36", null, "#c5e9de", 3), s("M48 47Q47 38 56 43Q65 38 64 47L56 56Z", i), l(57, 28, 28, 11, "#f6be75", r), l(57, 28, 24, 8, "#c39567"), l(57, 30, 23, 6, "#fffbdf"), l(47, 27, 3, 2, "#ecd8ac"), l(53, 26, 1.7, 1.3, "#ecd8ac");
      return;
    }
    let u = t === "pie", d = t === "stew", f = t === "omelet" || t === "stir";
    if (f) s("M74 43L108 18Q114 15 117 22Q118 26 113 29L82 47Z", "#b56d3f", r), s("M97 29L109 21", null, "#f8b967", 2.6), e.translate(-8, 5);
    else if (u || d) for (let g of [16, 104]) l(g, 43, 12, 6, u ? i : "#d98249", r);
    let y = f ? a("#8d9994", "#51686b", "#192d36") : d || u ? a("#f09350", n, "#612930") : a("#9cdfc2", "#599e95", "#18484c");
    if (s(f ? "M14 40Q15 65 60 66Q105 65 106 40Z" : u || d ? "M16 40L22 62C28 81 92 81 98 62L104 40Z" : "M15 40Q22 77 60 77Q98 77 105 40Z", y, r), f || s("M30 61Q36 67 46 68M25 55L26 56", null, "#fff3bf99", 3), l(60, 40, f ? 46 : 45, 20, f ? "#899995" : u || d ? "#e49764" : i, r), l(60, 40, 41, 16, f ? "#263831" : d ? "#863c30" : u ? "#ab532d" : "#db7b30", "#5a4435"), u) {
      l(60, 38, 39, 15, "#f3ac44");
      for (let g = 0; g < 12; g++) {
        let M = g * 2.4, p = 6 + 2.5 * g;
        l(60 + p * Math.cos(M), 38 + p * 0.34 * Math.sin(M), 3.6, 2, g % 3 ? "#bf6131" : "#578644");
      }
      s("M25 38L52 26M34 46L78 27M52 51L91 34M75 50L96 40", null, "#ffdc7c", 4), s("M30 35L55 49M44 28L82 47M66 26L94 40", null, "#fff1a2", 3), c(57, 34);
      return;
    }
    if (t === "omelet") {
      s("M29 40Q31 29 45 29Q59 20 70 29C91 28 97 45 79 48Q72 57 55 52Q33 56 29 40Z", "#fff3c4", "#e69c36"), l(59, 39, 14, 10, "#eb8931", "#bb5e1b"), l(57, 36, 11, 7, "#ffbc23"), l(52, 34, 4, 2, i), c(36, 47, 0.55), c(82, 34, -0.3);
      return;
    }
    for (let g = 0; g < 17; g++) {
      let M = g * 2.4, p = 8 + 1.76 * g;
      l(60 + p * Math.cos(M), 39 + p * 0.35 * Math.sin(M), t === "stir" ? 7 : 4, 2.6, ["#ffe27a", "#e65536", "#b5d566", "#77a346"][g % 4], null, 0.6 * Math.sin(M));
    }
    if (d) for (let [g, M] of [[41, 37], [73, 32], [61, 44], [85, 43]]) e.save(), e.translate(g, M), s("M-9 -2L1 -7L10 -4L8 4L-5 6Z", "#ae4d31", "#713027", 1.4), s("M-8 -2L1 -6L9 -4L0 1Z", "#f39356"), s("M-2 -4L5 -2", null, i), e.restore();
    else c(48, 38, 0.38), c(74, 40, -0.5), f && (c(58, 30), c(90, 44, 0.5), c(58, 49));
    c(42, 47, 0.3), c(64, 33, -0.15);
  }
  function LI() {
    if (!(typeof document > "u")) for (let e of document.querySelectorAll("#body canvas[data-farm]")) {
      let t = e.getContext("2d"), r = e.dataset.farm;
      Object.hasOwn(H1, r) ? (t.scale(2, 2), _I(t, r)) : (t.translate(120, 102), t.scale(4, 4), D1(t, r));
    }
  }
  function PI(e, t, r, i, n) {
    let o = V1(e, r), s = ba(e, i), l = "", a = r === "kitchen";
    if (!o.length && !a) return Ed(r, "先在基地附近建造" + R2[r], r === "farm" ? "种下青菜或番茄，收获的鲜蔬可以做饭，也能喂养家畜。" : "养鸡鸭收禽蛋，养牛羊收鲜奶。也可以从附近带回动物。", t.wrap(t.cmd("build", "选择建筑", "good")));
    if ((o.length > 1 || a && o.length) && (l += t.wrap((a ? t.cmd("grow:cook", "简易自炊", s ? "" : "good") : "") + o.map((c) => t.cmd("grow:" + c.id, N2(c), c === s ? "good" : "")).join(""))), s) {
      if (!gs(s)) return l + Ed(r, N2(s), "设施受损，修复后才能继续使用。", t.wrap(t.cmd("inspect:" + s.id, "查看并维修", "good")));
      l += "<h3>" + Ze("loc", 17) + N2(s) + "　Lv." + s.level + "　" + (Ve(e.p, s) > 1.75 ? "自动走近" : "就在旁边") + "</h3>";
    }
    return r === "farm" ? l + NI(e, s, t) : r === "pen" ? l + RI(e, s, t) : l + jI(e, s, t, n);
  }
  function FI(e, t, r = "") {
    Jn(e) || q1(e);
    let { cmd: i, show: n, wrap: o } = t, s = e.d.farmWork, l = ba(e, r), a = l && Object.hasOwn(R2, l.kind) ? l.kind : r === "farm" || r === "pen" ? r : "kitchen", c = l?.kind === a ? r : r === "cook" ? "" : V1(e, a)[0]?.id || "", u = '<nav class="subtab">' + [["kitchen", "做饭"], ["farm", "种菜"], ["pen", "养殖"]].map(([d, f]) => i("grow:" + d, f, a === d ? "selected" : "")).join("") + (e.d.sandbox ? i("wildlife", "附近动物") : "") + "</nav>";
    if (!_2(e)) u += Ed(a, "安家后开启农牧与烹饪", "在地图上找一栋房子，清理完各层后设为基地。安家后就能生火做饭、开垦菜圃、饲养家畜。");
    else if (e.d.inside || e.d.swimming || e.d.ride) u += Ed(a, "先回到室外陆地", "在基地附近做饭，或前往菜圃和畜栏干活。", e.d.inside ? o(i("exit", "离开建筑", "good")) : "");
    else {
      let d = TI(e);
      u += '<div class="growStats">' + Object.entries(d).map(([f, y]) => B6(f, y)).join("") + "</div>" + jo("可从" + (e.d.sandbox ? "背包和" : "") + "仓库取材。禽蛋、鲜奶来自畜栏，鲜肉优先取自畜栏。"), s ? u += o(i("close", s.label + " · " + (s.walking ? "走近中" : Math.floor(s.progress * 100) + "%") + "　继续", "good") + i("growCancel", "中断农务")) : !e.isHome && !c && a === "kitchen" ? u += Ed(a, "返回基地附近", "在基地附近即可用木材生火做饭。", o(i("home", "返回基地", "good"))) : u += PI(e, t, a, c, d);
    }
    n("农牧与烹饪", '<section class="growPanel grow-' + a + '">' + u + "</section>", "基地生活　/　体力 " + Math.floor(e.d.stamina), "widePanel growDialog"), LI();
  }
  function z6(e, t, r, i) {
    if (t === "grow") FI(e, i, r);
    else if (t === "growCancel") vs(e), e.cancelMotion(), i.close(), i.save(0, true);
    else if (t === "growMeat") {
      let [n, ...o] = r.split(":"), s = o.join(":"), l = H6($1(e, s), n);
      if (!l?.adult) return true;
      let a = on[l.kind];
      i.show("收取肉食", "<p>这只" + a.name + "将从畜栏中移除，得到 " + a.meat + " 份鲜肉。消耗 6 体力，此操作不可撤销。</p>" + i.wrap(i.cmd("grow:" + s, "返回畜栏") + i.cmd("growDo:butcher:" + n + ":" + s, "确认收取 · 5 秒", "warn", e.d.stamina < 6)), "畜栏管理");
    } else if (t === "growDo") {
      let [n, o, ...s] = r.split(":");
      OI(e, i, n, s.join(":"), o);
    } else return false;
    return true;
  }
  var Vi = (e, t) => t.id === "merchant" ? t.walk.needs : e.d.needs[t.id], U1 = { water: 12, food: 10, wood: 9, stone: 8, parts: 6, grain: 6, meds: 4, petrol: 4, book: 3, toy: 3 }, DI = { lin: "wood", ye: "parts", yan: "fiber", tao: "stone", xu: "petrol", bo: "book" };
  function HI(e, t, r) {
    if (t.id === "merchant") return (U1[r] || 2) * 2;
    let i = Vi(e, t);
    return r === "water" ? i.thirst < 55 ? 5 : 4 : r === "food" ? i.hunger < 55 ? 5 : 4 : r === "grain" || r === "meat" ? i.hunger < 55 ? 3 : 1 : r === "meds" ? e.personHp(t.id) < 75 ? 3 : 1 : r === "book" || r === "toy" ? i.stress >= 50 ? 2 : r === "book" ? 1 : 0 : r === "serum" ? i.infect ? 2 : 1 : r === DI[t.id] ? 4 : ["parts", "wood"].includes(r) ? 1 : 0;
  }
  var va = (e, t, r) => Math.max(0, HI(e, t, r) - (t.stock[r] || 0));
  function Cd(e, t, r) {
    let i = t.stock[r] || 0;
    if (t.id === "merchant") return i;
    let n = Vi(e, t);
    return r === "water" || r === "food" ? Math.max(0, i - ((r === "water" ? n.thirst : n.hunger) < 40 ? 2 : 1)) : r === "meds" && e.personHp(t.id) < 75 || r === "serum" && e.d.bites?.[t.id] ? Math.max(0, i - 1) : i;
  }
  function WI(e, t) {
    if (!t.atHome || !t.home || !(e.d.time >= t.nextDelivery)) return;
    let r = Je / 2;
    t.nextDelivery += r * (1 + Math.floor((e.d.time - t.nextDelivery) / r));
    for (let [i, n] of Object.entries(U1)) t.stock[i] = Math.max(t.stock[i] || 0, n);
    Tr(e, t, "新一批货刚送到店里。");
  }
  function U6(e) {
    let t = e.d.society;
    for (let r of e.objects) {
      if (r.kind !== "survivor" || !r.npc) continue;
      let i = t.persons[r.npc];
      if (!i || i.dead || i.joined) continue;
      let n = i.walk ??= { oid: r.id, x: r.x, y: r.y, origin: { x: r.x, y: r.y }, path: [], action: i.id === "merchant" ? "摆摊" : "观察街道", last: "还在观察附近的动静。", wait: e.d.time + (i.id === "merchant" ? 6 : 0.3 + r.seed % 8 * 0.2), tick: e.w.tick, check: 0, seed: r.seed + e.d.layoutSeed >>> 0, needs: { hunger: 94, thirst: 86, stamina: 98 } };
      Object.assign(r, { x: n.x, y: n.y, facing: n.facing ?? 1, moving: !!n.moving, running: !!n.running, hiding: !!n.hiding, working: !!n.working }), e.w.entities[i.id] && (e.w.entities[i.id].resources = i.stock);
    }
  }
  var D2 = { market: { food: 10, water: 12, grain: 6 }, diner: { food: 8, water: 5, grain: 3 }, fuel: { water: 8, parts: 4 }, hospital: { meds: 7, water: 6, serum: 4 }, books: { book: 4, water: 2 }, toys: { toy: 4, food: 2 }, school: { water: 7, food: 6 }, villa: { water: 3, food: 3 }, house: { water: 3, food: 2 }, office: { water: 5, food: 2 }, factory: { water: 5, parts: 4 } }, H2 = (e) => e.style || e.kind, Z6 = (e, t) => t && D2[H2(t)] && !t.base && !t.collapsed && !t.plan && t.id !== e.d.starterId && !e.d.gone[t.id] && !e.d.removed[t.id] && !Ut(e, t.id) && !ut(e, t), Y6 = (e) => e.w.locations.wild.meta.streetSupplies ??= {}, Qn = (e) => (e.seed = Math.imul(1664525, e.seed) + 1013904223 >>> 0) / 4294967296, ws = (e) => Math.max(0, Math.min(100, e)), K6 = (e, t) => e.w.entities[t.id], J6 = (e, t) => K6(e, t)?.stats || t;
  function Q6(e, t, r, i) {
    let n = J6(e, t), o = t.id === "merchant" ? "hp" : "health";
    return (n[o] -= r) <= 0 ? i(e, t.id, "没能在街区生存下来") : false;
  }
  function Wl(e, t, r, i) {
    if (e.linkWorld?.village && !e.linkWorld.host && !t.joined) return false;
    let n = e.d.time;
    if (t.dead || t.joined || r.hp <= 0 || r.stun > 0 || r.cd > 0 || t.walk.hit > n) return false;
    r.cd = e.night ? 1.45 : 1.85, t.walk.hit = n + 2.4;
    let o = Vi(e, t);
    o.stress = ws((o.stress || 0) + 8);
    let s = e.d.personal?.[t.id]?.kit, l = Object.values(e.personOutfit(t.id) || {}).reduce((a, c) => a + (Qe[c]?.guard || 0), 0);
    if (Q6(e, t, 7 * (1 - l / 100), i)) return true;
    if (Tr(e, t, (t.atHome ? "在家中 " + ((t.indoor?.floor || 0) + 1) + " 楼" : "在街上") + "被丧尸抓伤。"), wa(e, t.id), s) for (let a of ["body", "feet"]) {
      let c = s.items.find((u) => u.id === s.wear[a] && u.hp > 0 && !u.stored);
      c && --c.hp === 0 && delete s.wear[a];
    }
    return o.stamina >= 14 && (o.stamina -= 7, r.stun = Math.max(r.stun || 0, 0.85), t.walk.shoutUntil = n + 0.6), true;
  }
  function q6(e, t, r, i, n) {
    r[n] > 63 || !(t.stock[i] > 0) || (t.stock[i]--, r[n] = ws(r[n] + (i === "grain" ? 25 : 41)), r.stamina = ws(r.stamina + 8), Tr(e, t, "用随身的" + He[i] + " ×1 补充体力。"));
  }
  function BI(e, t, r) {
    let i = t.walk, n = Vi(e, t), o = e.w.tick, s = K6(e, t);
    if (i.tick === o) return true;
    let l = Math.max(1, o - i.tick);
    i.tick = o, s && (s.resources = t.stock, s.meta.harborActivity = { x: i.x, y: i.y, task: i.action, tick: o }), n.hunger = ws(n.hunger - l * 0.93), n.thirst = ws(n.thirst - l * 1.18), q6(e, t, n, "water", "thirst"), q6(e, t, n, t.stock.food ? "food" : "grain", "hunger");
    let a = (n.hunger < 40 ? 2 : 0) + (n.thirst < 40 ? 2 : 0) + (i.running ? 2 : 0) - (t.atHome && !t.hostile ? 0.65 : i.hiding ? 0.35 : 0);
    if (n.stress = ws((n.stress || 0) + a * l), (n.hunger <= 0 || n.thirst <= 0) && Q6(e, t, 2, r)) return false;
    let c = J6(e, t), u = t.id === "merchant" ? "hp" : "health";
    c[u] < 70 && t.stock.meds > 0 && (t.stock.meds--, c[u] = Math.min(100, c[u] + 32), Tr(e, t, "用随身药品 ×1 处理伤势。")), s && (s.stats.energy = Math.round(n.stamina));
    let d = e.d.senses?.[t.id];
    return d?.grime > 48 && t.stock.water >= 3 && n.thirst > 60 && !i.running && (t.stock.water--, d.grime = 2, Tr(e, t, "用饮水 ×1 洗去气味。")), true;
  }
  function Bi(e, t, r, i) {
    e.path = [], e.goal = null, e.action = r, e.wait = t + i, e.hiding = r === "隐蔽" || r === "休息", e.working = r === "搜寻" || r === "换物", e.running = false;
  }
  function ga(e, t, r, i, n, o, s = 1800) {
    let l = e.nav.route(t, r, i, s);
    return l ? (t.path = l, t.goal = n, t.action = o, t.wait = 0, t.hiding = t.working = false, t.running = n.kind === "escape", true) : false;
  }
  function VI(e, t, r, i) {
    if (!Z6(e, r) || Ve(t.walk, r) > 1.55) return false;
    let n = Y6(e)[r.id] ??= { ...D2[H2(r)] };
    if (!(n[i] > 0)) return false;
    let o = Math.min(i === "food" || i === "water" ? 2 : 1, n[i]);
    for (; o && rn(e, t, { [i]: o }); ) o--;
    return o ? (n[i] -= o, t.stock[i] = (t.stock[i] || 0) + o, Tr(e, t, "在街边找到" + He[i] + " ×" + o + "。"), t.walk.finds = (t.walk.finds || 0) + 1, true) : false;
  }
  var Z1 = (e) => e && !e.joined && !e.dead && e.walk;
  function $I(e, t, r) {
    if (!Z1(r) || Se(t.walk, r.walk) > 2.2 || pd(e.d.society, t, r)) return false;
    let i = ["water", "food", "grain", "meds", "parts", "book", "toy", "wood", "stone", "petrol", "fiber", "chip", "meat", "serum"], n = (l) => i.filter((a) => va(e, l, a) > 0).sort((a, c) => e.d.bites?.[l.id] && (a === "serum" || c === "serum") ? a === "serum" ? -1 : 1 : va(e, l, c) - va(e, l, a)), o = n(t).find((l) => Cd(e, r, l) > 0), s = n(r).find((l) => l !== o && Cd(e, t, l) > 0);
    return !o || !s || rn(e, t, { [s]: -1, [o]: 1 }) || rn(e, r, { [o]: -1, [s]: 1 }) ? false : (t.stock[s]--, r.stock[s] = (r.stock[s] || 0) + 1, r.stock[o]--, t.stock[o] = (t.stock[o] || 0) + 1, Tr(e, t, "用" + He[s] + "和同路人换了" + He[o] + "。"), Tr(e, r, "用" + He[o] + "和同路人换了" + He[s] + "。"), t.walk.swaps = (t.walk.swaps || 0) + 1, r.walk.swaps = (r.walk.swaps || 0) + 1, ty(e, t, r), true);
  }
  function zI(e, t, r) {
    let i = t.walk, n = i.goal;
    if (n.kind === "loot") {
      if (VI(e, t, e.byId.get(n.id), n.k)) return Bi(i, r, "搜寻", 3);
    } else if (n.kind === "peer") {
      let o = e.d.society.persons[n.id];
      if (Z1(o) && !pd(e.d.society, t, o) && Se(o.walk, i) <= 2.2) {
        let s = $I(e, t, o);
        return s || (i.last = "和同路人交流了附近的路况。"), i.peerUntil = o.walk.peerUntil = r + 24, !o.walk.running && !o.atHome && Bi(o.walk, r, s ? "换物" : "结伴", 3), Bi(i, r, s ? "换物" : "结伴", 3);
      }
    } else {
      if (n.kind === "escape") return Tr(e, t, "刚刚绕开了附近的尸群。"), Bi(i, r, "隐蔽", 4);
      if (n.kind === "home" && t.home && Ve(i, e.byId.get(t.home)) <= 1.6) {
        W2(e, t, e.byId.get(i.oid)), i.headingHome = false, e.d.inside?.id === t.home && Nd(e, e.byId.get(t.home));
        return;
      } else if (n.kind === "stall") return Bi(i, r, "摆摊", 10);
    }
    Bi(i, r, "观察街道", 1.8 + Qn(i) * 2);
  }
  function F2(e, t, r) {
    if (rn(e, t, { [r]: 1 })) return false;
    let i = t.walk, n = [], o = Y6(e);
    for (let s of e.props) {
      if (!Z6(e, s)) continue;
      ((o[s.id] || D2[H2(s)])[r] || 0) > 0 && n.push({ o: s, d: Ve(i, s) + Qn(i) * 3 + Se(i.origin, s) * 0.3 });
    }
    n.sort((s, l) => s.d - l.d);
    for (let { o: s } of n.slice(0, 5)) if (ga(e, i, s, 1.45, { kind: "loot", k: r, id: s.id }, r === "water" ? "找水" : r === "food" ? "找吃的" : "找物资")) return true;
    return false;
  }
  function G6(e, t, r) {
    let i = t.walk;
    if (i.peerUntil > r) return false;
    let n = Object.values(e.d.society.persons).filter((s) => Z1(s) && s !== t && !pd(e.d.society, t, s) && !s.walk.running && s.walk.goal?.kind !== "peer" && !(s.walk.peerUntil > r) && Se(i, s.walk) < (Ml(t, s) ? 30 : 18)), o = (s) => Se(i, s.walk) - (Ml(t, s) ? 16 : 0) - (s.id === "merchant" ? 2 : 0) - (e.d.bites?.[t.id] && s.stock.serum ? 30 : 0);
    n.sort((s, l) => o(s) - o(l));
    for (let s of n) if (ga(e, i, s.walk, 1.45, { kind: "peer", id: s.id }, s.id === "merchant" ? "找行商" : "找同伴")) return s.walk.meetUntil = r + Math.min(6, 1 + i.path.length / 1.7), true;
    return false;
  }
  function qI(e, t, r) {
    let i = t.walk, n = Vi(e, t);
    if (e.d.bites?.[t.id] && !t.stock.serum && t.id !== "merchant" && !(i.triedAid > r)) {
      if (i.triedAid = r + 6, F2(e, t, "serum")) {
        i.action = "寻找血清";
        return;
      }
      if (G6(e, t, r)) {
        i.action = "求助换药";
        return;
      }
    }
    if (t.home && (i.headingHome || t.id === "merchant" || e.night || r > i.returnBy || n.stamina < 35) && ga(e, i, e.byId.get(t.home), 1.45, { kind: "home" }, "回家", 9e3)) return;
    if (n.stamina < 27) return Bi(i, r, "休息", 9);
    let o = [];
    if (t.stock.water || o.push("water"), !t.stock.food && !t.stock.grain && (n.hunger < n.thirst ? o.unshift("food", "grain") : o.push("food", "grain")), o.some((l) => F2(e, t, l))) return;
    if (e.night && Qn(i) < 0.68) return Bi(i, r, "休息", 8 + Qn(i) * 7);
    if (i.meetUntil > r) return Bi(i, r, "等同伴", i.meetUntil - r);
    if (t.id === "merchant" && Se(i, i.origin) > 1.5 && ga(e, i, i.origin, 1.2, { kind: "stall" }, "回摊位", 5e3) || Qn(i) < 0.38 && G6(e, t, r)) return;
    if (t.id !== "merchant" && (i.starts || 0) > 0 && Qn(i) < 0.46) {
      let l = ["water", "food", "grain", "meds", "parts", "book"].find((a) => (t.stock[a] || 0) < (a === "food" || a === "water" ? 3 : 1));
      if (l && F2(e, t, l)) return;
    }
    i.starts = (i.starts || 0) + 1;
    let s = t.id === "merchant" ? 4 : 7;
    for (let l = 0; l < 9; l++) {
      let a = Qn(i) * Math.PI * 2, c = 2 + Qn(i) * s, u = { x: Math.round(i.x + Math.cos(a) * c), y: Math.round(i.y + Math.sin(a) * c) };
      if (!(!e.nav.free(u.x, u.y) || Se(u, i.origin) > (t.id === "merchant" ? 6 : 15)) && ga(e, i, u, 0, { kind: "walk" }, "探路", 360)) return;
    }
    Se(i, i.origin) > 10 && ga(e, i, i.origin, 1, { kind: "walk" }, "返回街区") || Bi(i, r, "休息", 3);
  }
  function X6(e, t, r, i) {
    if (Math.abs(r.x - t.x) > i || Math.abs(r.y - t.y) > i) return false;
    let n = Se(r, t);
    if (n > i) return false;
    let o = Math.ceil(n * 4);
    for (let s = 1; s < o; s++) {
      let l = e.nav.solid[Ye(t.x + (r.x - t.x) * s / o, t.y + (r.y - t.y) * s / o)];
      if (l && !["herb", "file", "lampPost", "barrel", "crate", "cache", "rock", "tree"].includes(l.kind)) return false;
    }
    return true;
  }
  function GI(e, t, r, i) {
    let n = t.walk, o = e.d.enemies.filter((d) => d.hp > 0 && X6(e, n, d, e.night ? 4.7 : 3.5));
    if (!o.length) return false;
    let s = o.reduce((d, f) => Se(d, n) < Se(f, n) ? d : f), l = Se(s, n);
    if (l < 1.08 && Wl(e, t, s, i) && t.dead || n.running && n.path.length && Se(n.path.at(-1), s) > l + 1) return true;
    if (n.hiding && l > 2.5) return false;
    let a = [], c = Math.atan2(n.y - s.y, n.x - s.x);
    for (let d = 0; d < 12; d++) {
      let f = c + d * Math.PI / 6, y = 4 + d % 3, g = { x: Math.round(n.x + Math.cos(f) * y), y: Math.round(n.y + Math.sin(f) * y) };
      if (!e.nav.free(g.x, g.y)) continue;
      let M = 1 / 0;
      for (let p of o) M = Math.min(M, Se(g, p));
      M > 2.5 && a.push({ v: g, safe: M - (t.id === "merchant" ? 0.48 : 0.18) * Se(n.origin, g) });
    }
    a.sort((d, f) => f.safe - d.safe);
    for (let { v: d } of a.slice(0, 4)) if (ga(e, n, d, 0, { kind: "escape" }, "避险", 220) && n.path.length <= 10 && Se(n.path[0], s) >= l - 0.45) return true;
    let u = ka(e.nav, n, o);
    return u.length ? (n.goal = { kind: "escape" }, n.path = u, n.running = true, n.action = "脱困", n.hiding = n.working = false, n.wait = 0, true) : (Bi(n, r, "隐蔽", 1.5), true);
  }
  function UI(e, t, r, i, n, o) {
    let s = t.walk, l = Vi(e, t);
    if (t.home && ut(e, t.home) !== t && wn(e, t), t.id === "merchant" && !t.home && !(s.rehouse > n) && (s.rehouse = n + Je / 2, Y1(e)), !t.sighted && !t.atHome && e.visited.has(Ye(s.x, s.y)) && (t.sighted = true), t.id === "merchant" && WI(e, t), !BI(e, t, o)) return;
    if (t.atHome) {
      let c = e.d.bites?.[t.id] && !t.stock.serum;
      l.stamina = ws(l.stamina + i * 3);
      let u = t.id !== "merchant" && (c || !e.night && n >= s.wait) && e.d.inside?.id !== t.home && e.d.society.invitation?.id !== t.id;
      if (!tb(e, t, i, u, Wl, o)) return;
      if (!e.nav.free(s.x, s.y)) {
        s.wait = n + 5, s.action = "出口受阻";
        return;
      }
      delete t.atHome, delete t.indoor, delete r.indoorId, Object.assign(s, { hiding: false, returnBy: n + 42 + Qn(s) * 30, wait: n }), Tr(e, t, c ? "离家寻找血清。" : "出门寻找补给。");
    }
    if (s.check <= n && (s.check = n + 0.35 + Qn(s) * 0.12, GI(e, t, n, o), t.dead)) return;
    if ((e.work?.id === r.id || e.follow?.id === r.id || s.talk > n) && (!s.running || e.work?.id === r.id || !e.d.enemies.some((c) => c.hp > 0 && X6(e, s, c, 2.1))) && Bi(s, n, e.follow?.id === r.id ? "等你" : "交谈", 1), !s.goal && n >= s.wait && qI(e, t, n), s.moving = false, s.goal) {
      let c = s.running ? l.stamina < 8 ? 2 : 3.7 : 1.76;
      if (s.path.length) {
        let u = s.path[0], d = Se(s, u);
        _t(e.nav, s, i, c), s.stuck = Se(s, u) >= d - 1e-4 ? (s.stuck || 0) + i : 0, (s.stuck > 0.9 || !s.path.length && Se(s, u) > 0.08) && (s.stuck = 0, Bi(s, n, "绕行", 0.4));
      }
      s.goal && !s.path.length && zI(e, t, n);
    }
    l.stamina = ws(l.stamina + i * (s.moving ? s.running ? -3.2 : -0.78 : s.working ? -0.18 : s.hiding ? 4 : 1)), Object.assign(r, { x: s.x, y: s.y, facing: s.facing || 0, moving: s.moving, running: s.running, working: s.working, hiding: s.hiding });
  }
  function eb(e, t, r) {
    if (!e.d.cityVersion) return;
    let i = e.d.society, n = e.d.time, o = Math.min(t, e.awayRunning ? 0.5 : 0.08), s = Math.max(1, Math.ceil(o / 0.16));
    for (let l of Object.values(i.persons)) {
      if (!Z1(l) || l.inOtherCrew || e.linkWorld?.village && !e.linkWorld.host) continue;
      let a = e.byId.get(l.walk.oid);
      if (a) for (let c = 1; c <= s && !l.dead; c++) UI(e, l, a, o / s, n - o * (s - c) / s, r);
    }
  }
  var V2 = ["bo", ...Object.keys(Lt), "merchant"], sr = (e, t) => t === "bo" ? ot(t, e) : t === "merchant" ? "陆小满" : Lt[t] || "幸存者";
  function sn(e, t, r = "遇难") {
    let i = e.d;
    if (!i.sandbox || t === e.controlId || !V2.includes(t)) return false;
    let n = i.society?.persons[t];
    if (n?.dead || t === "bo" && i.boDead) return false;
    oy(e, t), n && (n.walk && Tr(e, n, r), m1(e, n, "遇难"), wn(e, n), n.dead = true, n.gang = false, n.joined = false), i.bites && delete i.bites[t], i.lesson?.id === t && (i.lesson = null), Xt(e, t);
    for (let o of [...e.site.jobs]) o.worker === t && dr.cancel(e.w, "home", o.seq);
    if (t === "bo") i.boDead = true;
    else {
      let o = e.w.entities[t];
      e.site.residents.includes(t) && dr.setResidents(e.w, "home", e.site.residents.filter((l) => l !== t)), o && (o.stats.health = 0, o.status = "dead");
      let s = e.objects.find((l) => l.npc === t);
      s && (i.gone[s.id] = i.time || 0.01);
    }
    if (delete i.workers[t], delete i.personal[t], i.society) for (let o of i.society.families) o.parents.includes(t) && (o.active = false, o.planning = false);
    return e.refresh(), e.notify(sr(e, t) + " · " + r, "story"), true;
  }
  function ib(e, t, r) {
    if (!e.d.sandbox || t === e.controlId || !e.people.includes(t) || !(r > 0)) return false;
    let i = e.personHp(t) - r;
    return i <= 0 ? sn(e, t, "在街区遇难") : (t === "bo" ? e.d.personal.bo.hp = i : e.w.entities[t].stats.health = i, false);
  }
  var ZI = { bo: 30, lin: 29, ye: 33, tao: 36, yan: 31, xu: 26, merchant: 42 }, YI = { bo: "行者", lin: "建筑师", ye: "维修员", tao: "搬运工", yan: "医护员", xu: "巡护员", merchant: "物资商人" }, KI = (e) => ["bo", "ye", "tao"].includes(e);
  function Lo(e, t = e.controlId) {
    let r = t === "bo" && (e.d.identity || e.d.creator), i = r?.sex === "女" || r?.sex === "男" ? r.sex : KI(t) ? "男" : "女", n = ss(r?.age) ? r.age : ZI[t] ?? 30;
    return { sex: i, age: n, name: sr(e, t) };
  }
  function nb(e, t) {
    let r = t === "bo" ? e.hero : e.w.entities[t];
    if (!r?.demographics || !r.meta?.manualControl) return;
    let i = Lo(e, t), n = r.meta.harborIdentity;
    if (t === "bo") {
      r.name = i.name;
      let s = e.def?.actors?.bo;
      s && s.name !== i.name && (e.def.actors.bo = { ...s, name: i.name });
    }
    if (r.meta.harborIdentity = i, n?.age === i.age && n.sex === i.sex) return;
    let o = e.w.population.options.ticksPerYear;
    Object.assign(r.demographics, { age: i.age, sex: i.sex === "男" ? "male" : "female", birthTick: e.w.tick - i.age * o, ageGroup: i.age >= 60 ? "elder" : "adult", fertility: 0 });
  }
  function ob(e, t, r) {
    return !e.d.sandbox || e.controlId !== "bo" || e.d.boDead ? "只能设置主角身份" : e.d.society?.families.some((i) => i.parents.includes("bo")) ? "已有同住记录，身份已固定" : ["男", "女"].includes(t) ? (typeof r == "string" && /^\d+$/.test(r) && (r = Number(r)), ss(r) ? (e.d.identity = { sex: t, age: r }, e.d.creator && (e.d.creator = { ...e.d.creator, sex: t, age: r }), nb(e, "bo"), "") : "年龄请输入 18 至 90 岁的整数") : "请选择男或女";
  }
  var sb = (e, t) => {
    let r = Lo(e, t);
    return r.name + " · " + r.sex + " " + r.age + " 岁";
  }, Xn = (e, t) => e.d.society.persons[t], $l = (e, t) => e.props.find((r) => r.npc === t), ab = (e, t) => t === "merchant" ? Xn(e, t).hp : e.personHp(t), Rd = (e, t) => e.families.find((r) => r.active && r.parents.includes(t)), JI = (e, t) => e.parents.find((r) => r !== t), yi = (e) => Math.max(0, Math.min(100, e)), K1 = (e, t) => {
    if (e.d.ride || e.d.swimming) return false;
    if (e.people.includes(t)) return t !== e.controlId && (e.isHome && e.atHome(e.p) && e.atHome(e.personPos(t)) || !e.d.inside && Se(e.p, e.personPos(t)) <= 2);
    let r = $l(e, t);
    return Xn(e, t).atHome ? zl(e, Xn(e, t)) : !!r && !e.d.inside && Ve(e.p, r) <= 2;
  }, lb = (e, t) => {
    let r = $l(e, t), i = Xn(e, t);
    return r ? i.met || i.sighted || (i.atHome ? e.known(e.byId.get(i.home)) : e.visited.has(Ye(r.x, r.y))) : false;
  };
  function QI(e) {
    let t = new Fi(e.terrain), r = e.d, i = [...e.objects, ...e.buildings, ...e.site.jobs.map((o) => o.building).filter(Boolean), r.manualJob?.plan].filter(Boolean);
    t.reset(i);
    let n = { x: 47, y: 48 };
    for (let o = 4; o <= 17; o++) for (let s = n.y - o; s <= n.y + o; s++) for (let l = n.x + o; l >= n.x - o; l--) {
      if (Math.max(Math.abs(l - n.x), Math.abs(s - n.y)) !== o || !t.free(l, s) || i.some((c) => (c.kind === "ruin" || c.footprint) && c.x + Math.min(2, c.w - 1) === l && c.y + c.h === s)) continue;
      let a = { x: l, y: s, w: 1, h: 1 };
      if (![e.p, ...Object.values(r.workers), ...r.enemies].some((c) => Se(a, c) < 1.2) && t.route(n, a, 1.45) && t.connects(a)) return { x: l, y: s };
    }
  }
  function cb(e) {
    let t = e.d;
    if (!t.sandbox) return;
    if (!t.society) {
      let i = t.society = { persons: {}, families: [], children: [], market: QI(e), next: e.d.time + 1, day: e.day }, n = ["ye", "tao", "xu", "yan"], o = t.layoutSeed || 1, s = [n[o % 4], n[(o + 1 + (o >>> 5) % 3) % 4]];
      for (let [l, a] of V2.entries()) {
        let c = a === "merchant", u = e.w.entities[a], d = e.people.includes(a), f = c ? { ...U1 } : { water: 2, food: 2, [["grain", "wood", "parts", "meds", "fiber", "book"][l % 6]]: 2 }, y = u?.status === "dead" || a === "bo" && !!t.boDead;
        if (t.cityVersion && !d && !y && a !== "bo") {
          f.serum = a === "yan" ? 2 : 1;
          let g = { items: [], wear: {}, next: 1, ammo: 0, reserve: 0 };
          for (let M of [a === "xu" || a === "tao" ? "jacket" : "shirt", "boots"]) {
            let p = { id: "e" + g.next++, k: M, hp: Qe[M].life, stored: false };
            g.items.push(p), g.wear[Qe[M].slot] = p.id;
          }
          t.personal[a] = { kit: g, hp: 100, hot: 0 };
        }
        i.persons[a] = { id: a, joined: d, dead: y, stock: f, hp: 100, trust: d ? 68 : a === "lin" ? 56 : 24 + (o + l * 7) % 22, rogue: s.includes(a), met: d, ready: 0, watch: 0, coerced: false, privateLife: !["bo", "lin"].includes(a) && ((o >>> 4) + l) % 6 === 0, willing: ["bo", "lin"].includes(a) || (o + l) % 5 !== 0 };
      }
    }
    for (let i of t.society.families) Number.isFinite(i.check) || (i.check = t.time + Je / 2), i.child && fb(i, t.time);
    let r = t.society.market;
    if (r && !e.objects.some((i) => i.npc === "merchant") && e.objects.push({ ...r, id: "trader7", name: sr(e, "merchant"), w: 1, h: 1, npc: "merchant", kind: "survivor", seed: 775 }), t.cityVersion) {
      for (let i of V2) (i === "bo" || !e.w.entities[i]?.meta?.harborIdentity) && nb(e, i);
      for (let i of Object.values(t.society.persons)) J2(e, i);
      U6(e), Y1(e), ey(e);
    }
  }
  var q2 = (e, t) => Zn(e.d.society, t)?.name || "海鸥帮";
  function G2(e, t) {
    let r = e.d.society?.persons[t.npc];
    return r?.walk ? (r.hostile ? "敌对 · " : "") + (r.gang ? q2(e, r) + " · " : "") + (r.id === "merchant" ? "行商" : sr(e, r.id)) + " · " + r.walk.action : r ? r.id === "merchant" ? "行商 · 以物易物" : r.hostile ? "敌对 · " + sr(e, r.id) : r.gang ? "海鸥帮 · " + sr(e, r.id) : sr(e, r.id) + " · 交谈" : "救援";
  }
  function db(e, t) {
    if (!e.d.society || !t.npc || Xn(e, t.npc)?.dead || !K1(e, t.npc)) return;
    let r = Xn(e, t.npc)?.walk;
    r && (r.talk = e.d.time + 2), e.pending.push({ kind: "meet", id: t.id });
  }
  function XI(e, t) {
    let r = ["food", "water", "parts", "meds", "book", "wood", "toy", "grain", "petrol"].filter((o) => e.bag[o] > 0);
    if (!r.length) return;
    let i = r[Math.floor(e.random() * r.length)], n = Math.min(e.bag[i], t.gang ? 2 : 1);
    rn(e, t, { [i]: n }) || (e.bag[i] -= n, t.stock[i] = (t.stock[i] || 0) + n, t.exposed = true, t.trust = Math.max(0, t.trust - 10), e.notify((t.gang ? q2(e, t) + "的" : "") + sr(e, t.id) + "抢走了背包里的" + He[i] + " ×" + n, "story"));
  }
  function jd(e, t) {
    if (e.d.cityVersion) return ry(e);
    let r = Object.values(t.persons).filter((i) => i.rogue && !i.joined && !i.dead);
    if (r.length < 2) {
      for (let i of r) i.gang = false;
      return;
    }
    if (!(e.day < 2 && !r.some((i) => i.hostile))) {
      for (let i of r) i.gang = true;
      t.formed || (t.formed = true, e.notify("两名幸存者结成了海鸥帮，接近帮派成员时留意背包。", "story"));
    }
  }
  function U2(e, t) {
    e.hp = Math.max(0, e.hp - t), e.flash = 0.4, e.hp <= 0 && !e.d.dead && (e.abortAction(), e.cancelMotion(), Xt(e, e.controlId), e.d.dead = true, e.pending.push({ kind: "dead" }));
  }
  function Q1(e, t) {
    let r = e.d, i = r.society;
    if (!r.sandbox || !i || r.dead || (r.cityVersion && (bb(e), eb(e, t, sn)), K2(e, i), By(e, t), r.time < i.next)) return;
    i.next = r.time + 0.75;
    let n = i.persons.merchant;
    if (e.day > i.day && (i.day = e.day, !r.cityVersion && !n.dead)) for (let o of ["food", "water", "grain", "meds", "petrol", "toy", "book"]) n.stock[o] < 4 && n.stock[o]++;
    jd(e, i);
    for (let o of Object.values(i.persons)) {
      if (o.dead || o.id === e.controlId || o.inOtherCrew) continue;
      if (o.joined && o.id !== "bo" && e.w.entities[o.id]?.status === "dead") {
        sn(e, o.id, "病逝");
        continue;
      }
      if (!o.rogue && !o.hostile || o.atHome || e.awayRunning && !r.autoSurvive || r.inside || r.swimming || r.ride || o.watch > r.time) continue;
      let s = o.joined ? e.personPos(o.id) : $l(e, o.id);
      if (!(!s || Se(e.p, s) > (o.gang ? 3.5 : 2.1))) {
        if (!o.met && !o.ambush) {
          o.ambush = true, o.watch = r.time + 4;
          continue;
        }
        if (o.watch = r.time + (o.hostile ? 5 : o.joined ? Je : 45), o.hostile && (U2(e, 7), e.notify(sr(e, o.id) + "向你发起袭击 · 生命 −7", "hurt", e.p), r.dead)) return;
        !o.joined && e.linkWorld?.village && !e.linkWorld.host || o.rogue && !(Zn(i, o)?.rep >= 30) && e.random() < (o.gang ? 0.82 : o.coerced ? 0.65 : o.joined ? 0.18 : 0.36) && XI(e, o);
      }
    }
  }
  var Ia = (e, t) => !!e.linkWorld?.village && !e.linkWorld.host && !t.joined, _o = { food: 1, water: 1, wood: 1, stone: 1, parts: 2, grain: 1, meds: 3, fiber: 1, petrol: 3, book: 2, toy: 2, chip: 4, meat: 2, serum: 5 };
  function Ld(e, t, r, i, n = false) {
    if (!Object.hasOwn(_o, r) || !Object.hasOwn(_o, i) || i === r) return;
    let o = 1;
    for (; o * _o[r] % _o[i]; ) o++;
    let s = o * _o[r] / _o[i], l = Math.max(0, s - (e.vault && e.stock[i] || 0)), a = t.stock[r] >= o ? e.d.cityVersion && Cd(e, t, r) < o ? "对方需要保留应急物资" : e.d.cityVersion && va(e, t, i) < s ? "对方暂时不需要这么多" + He[i] : n ? rn(e, t, { [r]: -o, [i]: s }) : Ia(e, t) && !(e.bag[i] >= s) ? "背包物资不足" : e.canPay({ [i]: s }) ? wt(e, { [i]: -l, [r]: o }) || rn(e, t, { [r]: -o, [i]: s }) : "你的物资不足" : "对方存货不足";
    return { take: o, pay: s, why: a, offer: He[i] + " ×" + s + " 换 " + He[r] + " ×" + o };
  }
  function ex(e, t, r, i, n) {
    let o = e.linkWorld, s = Ld(e, t, r, i);
    if (!s || s.why) return z2(e, t, n, r, s?.why || "这笔交换无法进行");
    let l = { items: [{ k: r, n: s.take }], roomId: e.d.inside?.id || "", floor: e.d.inside?.floor || 0 }, a = () => (e.bag[i] -= s.pay, e.bag[r] = (e.bag[r] || 0) + s.take, l.items = [], "成交 · " + s.offer);
    o.boxes.act(t.id, l, "barter", a, (c) => {
      e.linkWorld === o && !o.closed && !e.d.dead && z2(e, t, n, r, c);
    }, { kind: "deal", want: r, give: i, take: s.take, pay: s.pay });
  }
  function tx(e, t, r, i) {
    let n = Ld(e, t, r, i);
    return !n || n.why ? n?.why || "这笔交换无法进行" : e.pay({ [i]: n.pay }) ? (t.stock[r] -= n.take, t.stock[i] = (t.stock[i] || 0) + n.pay, e.bag[r] = (e.bag[r] || 0) + n.take, t.traded !== e.day && (t.traded = e.day, t.trust = yi(t.trust + 7), To(e, t, 6)), "成交 · " + n.offer) : "你的物资不足";
  }
  function rx(e, t, r) {
    let i = $l(e, t.id);
    if (!i || !e.core || t.joined || t.dead || t.id === "merchant") return "当前无法加入";
    Mr.move(e.w, t.id, "home"), dr.setResidents(e.w, "home", [...e.site.residents, t.id]), e.d.workers[t.id] = { x: i.x, y: i.y, facing: 1.45, path: [], moving: false, returning: true }, e.d.gone[i.id] = e.d.time || 0.01, e.d.rescued++, m1(e, t, r ? "被迫跟随你" : "选择到营地生活"), wn(e, t), t.joined = true, t.coerced = r, t.hostile = false, t.gang = false, t.trust = r ? 0 : yi(t.trust + 15), J2(e, t), jd(e, e.d.society), e.refresh();
    let n = sr(e, t.id) + (r ? "被迫跟随，不能建立家庭关系。" : "自愿加入了营地。");
    return e.log(n), n;
  }
  var $2 = (e, t) => t ? e.gang ? 20 : e.rogue ? 35 : 54 : Math.min(100, 35 + e.trust + (e.rogue ? -18 : 10));
  function ix(e, t, r) {
    return e.core ? t.ready > e.d.time ? "对方还没平静下来" : (r && To(e, t, -28), e.random() * 100 < $2(t, r) ? rx(e, t, r) : (t.ready = e.d.time + 36, r ? (t.trust = 0, e.random() < 0.75 ? (delete t.feud, t.hostile = true, t.watch = e.d.time + 5, jd(e, e.d.society), U2(e, 12), "威胁失败，对方反击 · 生命 −12") : "威胁失败，对方拒绝加入。") : (t.trust = yi(t.trust + 4), "对方暂时婉拒，稍后再谈。"))) : "请先找一间房安家";
  }
  function nx(e, t) {
    if (e.d.stamina < 10) return "体力不足";
    e.d.stamina -= 10, t.hostile = true, t.trust = 0, t.watch = e.d.time + 5, delete t.feud, To(e, t, -40);
    let r = ab(e, t.id) - 25;
    return r <= 0 ? (sn(e, t.id, "在冲突中死亡"), jd(e, e.d.society), sr(e, t.id) + "已死亡，无法再次相遇。") : (t.id === "merchant" ? t.hp = r : e.w.entities[t.id].stats.health = r, jd(e, e.d.society), U2(e, 8), "发生冲突 · 体力 −10 · 对方反击，生命 −8");
  }
  var ox = (e, t) => e.people.includes(t) && !!e.core && e.isHome && e.atHome(e.p) && e.atHome(e.personPos(t));
  function sx(e, t) {
    return t !== e.controlId && ox(e, t) && !e.unavailable(t) && !e.d.panic && e.core.hp > 0;
  }
  function J1(e, t, r) {
    let i = e.d.society, n = Xn(e, e.controlId), o = Xn(e, t);
    if (!o || !sx(e, t)) return "请两人一起回到完好的基地";
    if (n.coerced || o.coerced) return "被胁迫加入的人不能参与家庭计划";
    if (n.privateLife || o.privateLife) return "有人更希望独居，双方继续做队友。";
    if (!r && (Rd(i, n.id) || Rd(i, o.id))) return "已有同住伙伴";
    if (Math.min(n.trust, o.trust) < 60) return "彼此信任达到 60 后再商量";
    if (r) {
      let s = Rd(i, n.id);
      if (!s || !s.parents.includes(t)) return "需要先自愿同住";
      if (Lo(e, t).sex === Lo(e, n.id).sex) return "这对伙伴只计划共同生活";
      if (!n.willing || !o.willing) return "双方生育意愿不一致，继续共同生活";
      if (s.child || s.due) return "已有育儿计划";
    }
    return "";
  }
  var Z2 = { food: 1, water: 1, grain: 1 }, Vl = Je / 2, ub = [{ field: "hunger", key: "food", loss: 18, label: "口粮" }, { field: "thirst", key: "water", loss: 22, label: "饮水" }, { field: "nutrition", key: "grain", loss: 19, label: "鲜蔬" }], ks = (e) => e.isHome && e.atHome(e.p) && e.core?.hp > 0;
  function fb(e, t) {
    let r = e.child;
    e.nutrition ??= 0, e.autoCare ??= false, r.hunger ??= 100, r.thirst ??= 100, r.health ??= 100;
    let i = Math.min(t, e.check - Vl);
    r.growth ??= Math.max(0, Math.floor((i - r.born) / Vl) / 2);
  }
  function pb(e, t) {
    if (!(!Rl(e) || !e.hasLocker)) return t.parents.find((r) => {
      if (!e.people.includes(r) || e.unavailable(r)) return false;
      let i = e.personPos(r);
      return r === e.controlId && (!e.isHome || e.awayRunning && !e.d.autoSurvive) ? false : i && e.atHome(i) && !i.working;
    });
  }
  function Y2(e) {
    let t = e.child, r = [];
    return t.hunger < 25 && r.push("缺口粮"), t.thirst < 25 && r.push("缺饮水"), e.nutrition < 25 && r.push("缺营养"), r.length ? r.join("、") : t.health < 50 ? "恢复中" : "成长正常";
  }
  function ax(e, t, r) {
    let i = t.child, n = t.autoCare && pb(e, t), o = [], s = 1, l = r;
    for (let { field: f, key: y, loss: g, label: M } of ub) {
      let p = f === "nutrition" ? t : i, m = p[f], T = n ? Math.max(0, Math.floor(e.stock[y] || 0)) : 0, A = Math.floor((100 - m + r * g) / (2 * g)), S = Math.min(r, T, A);
      S && (e.stock[y] -= S, o.push(M + " ×" + S)), p[f] = yi(m + (2 * S - r) * g), s = Math.max(s, Math.ceil((25 - m) / g)), l = Math.min(l, Math.floor((m + 2 * g * T - 25) / g));
    }
    let a = Math.max(0, l - s + 1), c = Math.min(r, s - 1), u = yi(yi(i.health - 12 * c) + 4 * a);
    i.health = yi(u - 12 * (r - c - a)), i.growth += a / 2, o.length && (t.lastCare = sr(e, n) + "从储物柜取出" + o.join("、") + "照顾" + i.name + "。", e.notify(t.lastCare, "gain"));
    let d = Y2(t);
    d !== "成长正常" && d !== i.alert && e.notify(i.name + " · " + d + "，请查看家庭照料。", "story"), i.alert = d;
  }
  function lx(e, t) {
    if (!ks(e)) return "先修好住宅并回家";
    if (t.nutrition > 85) return "家里还有充足的营养餐";
    if (!e.pay(Z2)) return "需要口粮、饮水、鲜蔬各 1 份";
    if (t.nutrition = yi(t.nutrition + 45), t.child) {
      let r = t.child;
      r.health = yi(r.health + 10), r.hunger = yi(r.hunger + 36), r.thirst = yi(r.thirst + 44);
    }
    return "已备好营养餐，家庭营养 +45" + (t.child ? "，孩子已进食、喝水。" : "");
  }
  function cx(e, t, r) {
    if (r === "famMeal") return lx(e, t);
    let i = t.child;
    if (!i) return "还没有孩子需要照料";
    if (r === "famAuto") return t.parents.includes(e.controlId) ? t.autoCare ? (t.autoCare = false, "已停止自动照料。") : !ks(e) || !e.hasLocker ? "请回到完好的基地并放置储物柜" : (t.autoCare = true, "已开启自动照料。家长在基地空闲时会按需从储物柜取用物资。") : "只有家长可以更改自动照料";
    if (!ks(e)) return "先修好住宅并回家";
    if (r === "famToy") return i.health >= 100 ? "孩子目前状态良好" : e.pay({ toy: 1 }) ? (i.health = yi(i.health + 10), "孩子收到了玩具，状态改善。") : "缺少玩具";
    let { key: n, label: o, field: s, loss: l } = ub[r === "famFood" ? 0 : 1];
    return i[s] >= 100 ? "孩子暂时不需要" + o : e.pay({ [n]: 1 }) ? (i[s] = yi(i[s] + 2 * l), "已给" + i.name + "一份" + o + "。") : "缺少" + o;
  }
  function K2(e, t) {
    for (let r of t.families) {
      if (!r.active && !r.child || e.d.time + 1e-8 < r.check) continue;
      let i = r.check, n = 1 + Math.floor((e.d.time + 1e-8 - i) / Vl);
      for (r.check += n * Vl; n > 0 && r.planning && !r.child; ) {
        if (!r.parents.every((l) => e.people.includes(l) && e.personNeeds(l).hunger > 28 && e.personNeeds(l).thirst > 28) || !e.core?.hp || r.nutrition < 35) {
          r.due && (r.due += n * Vl), e.notify("家庭计划暂停 · 回家补充营养和饮水", "quiet");
          break;
        }
        let s = 0.15 + 5e-3 * r.nutrition;
        if (r.nutrition -= 16, !r.due) e.random() < s && (r.due = i + 2 * Je, e.log("家里即将迎来新成员，请持续准备营养餐。"));
        else if (i + 1e-8 >= r.due) {
          let l = t.children.length;
          r.child = { name: ["小满月", "小禾", "星星"][l] || "新生儿 " + (l + 1), born: i, health: 100, sex: e.random() < 0.5 ? "女" : "男" }, fb(r, i), t.children.push({ parents: [...r.parents], born: i, name: r.child.name }), r.planning = false, r.due = 0, e.log(r.child.name + "出生了。家人会共同照料孩子。");
        }
        n--, i += Vl;
      }
      r.child && n > 0 && ax(e, r, n);
    }
  }
  function dx(e, t, r) {
    let i = e.d.society, n = e.controlId;
    if (r === "live") {
      let s = J1(e, t.id, false);
      return s || (i.families.push({ parents: [n, t.id], active: true, planning: false, nutrition: 0, due: 0, check: e.d.time + Je / 2 }), sr(e, n) + "与" + sr(e, t.id) + "双方同意，开始共同生活。");
    }
    let o = Rd(i, n);
    if (!o || !o.parents.includes(t.id)) return "没有同住安排";
    if (r === "plan") {
      let s = J1(e, t.id, true);
      return s || (o.planning ? "已有计划" : (o.planning = true, o.check = e.d.time + Je / 2, "双方同意养育孩子。营养充足后，每半个游戏日判定一次。"));
    }
    return r === "stop" && !o.child && !o.due ? (o.planning = false, "已取消家庭计划") : r === "part" && !o.due ? (o.active = false, o.planning = false, "已结束同住，双方仍是队友。") : "当前无法修改计划";
  }
  var _d = (e) => e ? '<div class="msg">' + e + "</div>" : "", hb = (e, t) => t.dead ? "已故" : t.coerced ? "被迫跟随" : t.hostile ? "敌对" : t.gang ? q2(e, t) : t.exposed ? "曾偷窃" : t.joined ? "同行者" : t.id === "merchant" ? "行商" : "幸存者", ux = (e) => Math.max(0, Math.ceil(e));
  function fx(e, t) {
    let { row: r, wrap: i, cmd: n } = t;
    return e.d.society.families.map((s, l) => {
      if (!s.active && !s.child) return "";
      let a = s.parents.includes(e.controlId), c = s.child, u = "<h3>" + s.parents.map((d) => sr(e, d)).join(" 与 ") + "</h3>";
      if (u += r(s.active ? "共同生活" : "共同照料", "营养 " + s.nutrition + " / 100"), c) {
        let d = Math.max(0, Math.floor((e.d.time - c.born) / Je)), f = c.growth < 28 ? "新生儿" : c.growth < 365 ? "婴儿" : c.growth < 1095 ? "幼儿" : "儿童", y = s.autoCare && pb(e, s);
        u += r(c.name + " · " + c.sex + "孩 · " + d + " 天", f + " · 健康 " + c.health) + r("基地 " + ((e.d.baseFloor || 0) + 1) + " 楼", Rl(e) ? c.actor?.task || "安睡" : "暂避危险") + r("饱腹 " + c.hunger + " / 100", "水分 " + c.thirst + " / 100") + r(Y2(s), "健康成长 " + c.growth + " 天") + "<p>每半天消耗 18 点饱腹、22 点水分、19 点营养。任何一项低于 25，成长暂停，健康下降。营养餐能同时补足三项。</p>" + i(n("famFood:" + l, "喂食 · 口粮 ×1", "", !ks(e) || c.hunger >= 100 || !e.canPay({ food: 1 })) + n("famWater:" + l, "给水 · 饮水 ×1", "", !ks(e) || c.thirst >= 100 || !e.canPay({ water: 1 }))) + r("自动照料", s.autoCare ? !e.core?.hp || !e.hasLocker ? "等待住宅与储物柜" : y ? sr(e, y) + "在家" : "等待家长回家或空闲" : "已关闭") + (e.hasLocker ? r("储物柜", "口粮 " + (e.stock.food || 0) + " · 饮水 " + (e.stock.water || 0) + " · 鲜蔬 " + (e.stock.grain || 0)) : "") + "<p>家长可在基地开启照料。每半天按需从储物柜补给，口粮、饮水和鲜蔬各最多 1 份。缺货时其余两项照常补给。</p>" + (s.lastCare ? "<p>" + s.lastCare + "</p>" : "") + (a ? i(n("famAuto:" + l, s.autoCare ? "停止自动照料" : "开启自动照料", "", !s.autoCare && (!ks(e) || !e.hasLocker))) : "");
      } else if (s.planning) {
        let d = e.core?.hp && s.nutrition >= 35 && s.parents.every((f) => e.people.includes(f) && e.personNeeds(f).hunger > 28 && e.personNeeds(f).thirst > 28);
        u += r(s.due ? "等待新成员" : "双方同意 · 每半天判定", d ? s.due ? "约 " + Math.ceil(Math.max(0, s.due - e.d.time) / (Je / 24)) + " 小时" : Math.round(15 + s.nutrition * 0.5) + "%" : "暂停中"), u += "<p>营养至少 35，双方饱腹和水分均高于 28，住宅完好时才有进展。每次消耗 16 点营养。</p>";
      } else u += "<p>和伙伴交谈，可以商量家庭计划。</p>";
      return u += i(n("famMeal:" + l, "备餐 · 口粮、鲜蔬、饮水各 1", "good", !ks(e) || s.nutrition > 85 || !e.canPay(Z2)) + (c ? n("famToy:" + l, "送玩具 ×1", "", !ks(e) || !e.canPay({ toy: 1 }) || c.health >= 100) : "") + (a && s.active ? n("social:" + JI(s, e.controlId), "与伙伴交谈") : "")), u;
    }).join("");
  }
  function rb(e, t, r, i = "") {
    let n = n2(e, t);
    if (!n) {
      Bl(e, r, "请先回到安全的基地房间。");
      return;
    }
    let { show: o, row: s, wrap: l, cmd: a } = r, c = e.d.society.families[t], u = c.child;
    o(u.name + " · " + n.task, _d(i) + s("饱腹 " + u.hunger, "水分 " + u.thirst) + s("营养 " + c.nutrition, "健康 " + u.health) + s("成长 " + u.growth + " 天", Y2(c)) + l(a("famPlay:" + t, Se(e.d.inside, n) > 2.1 ? "走近孩子" : "陪孩子玩", "good", u.comfortUntil > e.d.time) + a("famFood:" + t, "喂食 · 口粮 ×1", "", u.hunger >= 100 || !e.canPay({ food: 1 })) + a("famWater:" + t, "给水 · 饮水 ×1", "", u.thirst >= 100 || !e.canPay({ water: 1 })) + a("famMeal:" + t, "备营养餐", "", c.nutrition > 85 || !e.canPay(Z2)) + a("society", "家庭照料") + a("close", "回到房间")), "基地 · " + (n.floor + 1) + " 楼");
  }
  function px(e, t, r) {
    let { show: i, row: n, wrap: o, cmd: s } = r, l = t.walk, a = t.dead ? "已故" : t.atHome ? "住宅 " + ((t.indoor?.floor || 0) + 1) + " 楼" : "街区", c = (l.events || []).map((y) => n("第 " + y.day + " 天 " + y.clock, y.text)).join(""), u = Vi(e, t), d = t.stock, f = t.dead ? "" : n(a, l.action) + n("饱腹 " + Math.ceil(u.hunger), "水分 " + Math.ceil(u.thirst)) + n("口粮 " + (d.food || 0) + " · 饮水 " + (d.water || 0), "药品 " + (d.meds || 0) + " · 血清 " + (d.serum || 0));
    i(sr(e, t.id) + " · 生存记录", f + "<h3>最近活动</h3>" + (c || "<p>" + l.last + "</p>") + o(s("society", "返回家庭") + s("close", "继续行动")), a);
  }
  function Bl(e, t, r = "") {
    let { cmd: i, row: n, show: o, wrap: s } = t, l = e.d.society, a = "", c = "", u = "";
    for (let d of Object.values(l.persons)) {
      let f = d.id;
      if (d.dead) {
        u += n(sr(e, f), d.walk && d.met ? i("npcLog:" + f, "已故 · 记录") : "已故");
        continue;
      }
      if (f !== e.controlId) {
        if (d.joined) a += n(sr(e, f) + " · " + hb(e, d), i("social:" + f, "交谈 · 信任 " + d.trust, "", !K1(e, f)));
        else if (lb(e, f)) {
          let y = $l(e, f), g = K1(e, f);
          c += n(G2(e, y), i((g ? "social:" : "socialGo:") + f, g ? "交谈" : (d.atHome ? "前往住宅" : "前往") + " · " + Math.ceil(Se(y, e.p)) + " 格", f === "merchant" ? "good" : "") + (d.walk && d.met ? i("npcLog:" + f, "记录") : ""));
        }
      }
    }
    o("相遇与家庭", _d(r) + n(sb(e, e.controlId), "信任 " + Xn(e, e.controlId).trust) + "<h3>街区来客</h3>" + (c || "<p>走出房间，探索附近街区寻找幸存者和行商。</p>") + "<p>" + (e.d.cityVersion ? "幸存者会外出找水、结伴和躲避尸群。行商在自己的据点里做生意。拜访有主住宅时先敲门，压抑越高，闯入越容易引发冲突。" : "") + "靠近后可以交谈或交换物资。先安家再邀请同行，谨防有人趁机行窃。</p><h3>营地伙伴</h3>" + (a || "<p>还没有伙伴。安家后可以邀请志愿者。</p>") + (a ? "<p>双方回到基地，信任达到 60 后可以商量同住。</p>" : "") + fx(e, t) + iy(e, n) + (u ? "<h3>故人</h3>" + u : "") + s(i("crew", "居民与补给") + i("close", "返回街区", "good")), "雾港 · " + e.people.length + " 名成人 / " + l.children.length + " 名孩子");
  }
  function z2(e, t, r, i = "", n = "") {
    let o = t.id, { cmd: s, row: l, wrap: a, show: c } = r, u = (M) => e.d.cityVersion ? Cd(e, t, M) : t.stock[M], d = Object.keys(_o).filter((M) => He[M] && u(M) > 0), f = e.d.cityVersion ? Object.keys(_o).filter((M) => va(e, t, M) > 0).map((M) => He[M] + " ×" + va(e, t, M)).join("、") : "", y = o === "merchant" && t.nextDelivery ? "距下批到货约 " + Math.ceil((t.nextDelivery - e.d.time) * 24 / Je) + " 小时" : "随身物资有限，留有应急储备。", g = _d(n) + (e.d.cityVersion ? "<p><b>对方需要</b>　" + (f || "暂时不缺物资") + "</p><p>" + y + "</p>" : "") + (Ia(e, t) ? "<p>双方共用这份存货。交易从背包支付，收到确认后到账。</p>" : "<p>选择想换的物品，成交后放入背包。在基地优先用仓库物资支付。</p>") + a(d.map((M) => s("barterFor:" + o + ":" + M, He[M] + " ×" + u(M), i === M ? "good" : "")).join("") || "暂时没有存货");
    if (d.includes(i)) {
      let M = Object.keys(_o).filter((p) => He[p] && e.availableOf(p) > 0 && p !== i).map((p) => {
        let m = Ld(e, t, i, p);
        return l(He[p] + " ×" + e.availableOf(p), s("barter:" + o + ":" + i + ":" + p, m.offer + (m.why ? " · " + m.why : ""), "", !!m.why));
      });
      g += "<h3>换取" + He[i] + "</h3>" + (M.join("") || "<p>没有其他可交换的物资。</p>");
    }
    c(sr(e, o) + " · 以物易物", g + a(s("social:" + o, "继续交谈") + s("close", "离开")), "交换 · 背包 " + e.used + " / " + e.capacity);
  }
  function B2(e, t, r, i = "", n = false) {
    let { cmd: o, row: s, wrap: l, show: a } = r, c = t.id, u = e.d.society, d = c === "merchant", f = Rd(u, e.controlId), y = f && f.parents.includes(c), g = ux(t.ready - e.d.time), M = t.walk && !t.joined ? Vi(e, t) : null, p = zl(e, t) && e.d.inside.visit, m = Zn(u, t), T = _d(i) + s(sb(e, c), hb(e, t)) + s("信任 " + t.trust + " / 100", "生命 " + Math.ceil(ab(e, c))) + (m ? s(m.name, "声望 " + m.rep) : "") + (p ? _d(p.msg) + (t.hostile ? l(o("exit", "退出住宅", "warn")) : "") : "") + (M ? s(t.walk.action + " · 压抑 " + Math.floor(M.stress || 0), "饱腹 " + Math.ceil(M.hunger) + " · 水分 " + Math.ceil(M.thirst) + " · 体力 " + Math.ceil(M.stamina)) + "<p>" + t.walk.last + "</p>" : "") + l(o("barterFor:" + c, t.hostile ? "敌对中 · 不能交易" : "以物易物", "good", !!t.hostile) + (!Ia(e, t) && (!d || t.hostile) ? o("socialGift:" + c, "送书 · 信任 +20", "", !e.canPay({ book: 1 })) + o("socialShare:" + c, "分享口粮 · 信任 +12", "", !e.canPay({ food: 1 })) : ""));
    if (t.joined) if (y) {
      let S = J1(e, c, true);
      T += "<h3>共同生活</h3>", !f.child && !f.due && (T += f.planning ? l(o("famStop:" + c, "暂停家庭计划")) : "<p>" + (S || "对方愿意养育孩子。你也同意后，双方才开始准备。") + "</p>" + l(o("famPlan:" + c, "我也同意 · 准备养育", "good", !!S))), T += l(o("society", "查看家庭与营养") + (f.due ? "" : o("famPart:" + c, "结束同住", "warn")));
    } else {
      let S = J1(e, c, false);
      T += "<h3>共同生活</h3><p>" + (S || sr(e, c) + "愿意与你共同生活。双方同意后，可以一起照料家庭。") + "</p>" + l(o("famLive:" + c, "我也同意 · 一起生活", "good", !!S));
    }
    else Ia(e, t) ? T += "<p>你可以直接换物。赠礼、邀请和冲突由房主决定。</p>" : d || (T += "<h3>邀请同行</h3><p>" + (e.core ? g ? "下次交谈还需 " + g + " 秒。" : "威胁失败可能遭到反击。被迫跟随的人不能建立家庭关系。" : "先找房安家，才能接纳新成员。") + "</p>" + l(o("persuade:" + c, "说服 · " + $2(t, false) + "%", "good", !e.core || !!g) + o("coerce:" + c, "威胁 · " + $2(t, true) + "%", "warn", !e.core || !!g))), Ia(e, t) || (T += n ? '<p class="warn">冲突可能导致对方死亡，无法复活。你也可能受伤。</p>' + l(o("clash:" + c, "确认冲突 · 体力 10", "warn", e.d.stamina < 10) + o("social:" + c, "放弃")) : l(o("challenge:" + c, "发生冲突", "warn")));
    let A = c === "bo" && ji.career[e.d.creator?.career];
    a(sr(e, c) + " · " + (A?.name || YI[c]), T + l(o("society", "相遇与家庭") + o("close", "离开")), "人际关系 · " + sr(e, e.controlId));
  }
  var mb = /* @__PURE__ */ new Set(["famMeal", "famToy", "famFood", "famWater", "famAuto"]), hx = /* @__PURE__ */ new Set(["society", "talk", "social", "socialGo", "knock", "socialGift", "socialShare", "barterFor", "barter", "coerce", "persuade", "challenge", "clash", "famLive", "famPlan", "famStop", "famPart", "famPlay", "npcLog", ...mb]);
  function X1(e, t, r, i) {
    let n = e.d.society;
    if (!e.d.sandbox || !n || !hx.has(t)) return false;
    if (e.d.dead || e.d.panic) return true;
    if (t === "society") return Bl(e, i), true;
    let o = () => {
      e.started = true, i.save(0, true);
    };
    if (t === "social" && /^child\d+$/.test(r)) return rb(e, Number(r.slice(5)), i), true;
    if (t === "famPlay") {
      let f = Vy(e, +r);
      return o(), f ? rb(e, +r, i, f) : i.close(), true;
    }
    if (t === "npcLog") {
      let f = n.persons[r];
      return f?.walk && f.met && px(e, f, i), true;
    }
    if (mb.has(t)) {
      let f = n.families[+r], y = "";
      return f && (f.active || f.child) && (y = cx(e, f, t), o()), Bl(e, i, y), true;
    }
    let [s, l, a] = String(r).split(":"), c = t === "talk" ? e.byId.get(r)?.npc : s, u = Object.hasOwn(n.persons, c) && Xn(e, c);
    if (!u || u.dead || u.inOtherCrew || c === e.controlId) return Bl(e, i, "对方已不在这里。"), true;
    if (t === "knock") return yb(e, u, i), true;
    if (t === "socialGo" && lb(e, c)) return u.atHome ? (i.goto({ x: u.walk.x, y: u.walk.y }), e.notify("到达后点住宅敲门，屋主在 " + ((u.indoor?.floor || 0) + 1) + " 楼。", "quiet")) : i.goto($l(e, c)), true;
    if (!K1(e, c)) return Bl(e, i, "需要走近对方或与队友一起回家。"), true;
    u.met || (u.met = true, u.watch = e.d.time + 5, o());
    let d = "";
    if (t === "barterFor" || t === "barter") return u.hostile ? (B2(e, u, i, "敌对时不能交换。信任达到 60 可以和解。"), true) : t === "barter" && Ia(e, u) ? (ex(e, u, l, a, i), true) : (t === "barter" && (d = tx(e, u, l, a), o(), e.linkWorld?.village?.publish()), z2(e, u, i, l, d), true);
    if (Ia(e, u)) return B2(e, u, i), true;
    if (t === "socialGift" || t === "socialShare") {
      let f = t === "socialGift" ? "book" : "food", y = f === "book" ? 20 : 12;
      if (d = rn(e, u, { [f]: 1 }), !d && (c !== "merchant" || u.hostile) && e.pay({ [f]: 1 })) {
        if (u.stock[f] = (u.stock[f] || 0) + 1, u.trust = yi(u.trust + y), To(e, u, f === "book" ? 15 : 10), e.d.cityVersion) {
          let g = Vi(e, u);
          g.stress = yi((g.stress || 0) - (f === "book" ? 12 : 6));
        }
        u.hostile && u.trust >= 60 ? (u.hostile = false, d = "双方和解，可以重新进行交易。", zl(e, u) && e.d.inside.visit && (e.d.inside.visit.msg = d)) : d = "对方收下了" + He[f] + "，信任提升。";
      }
    } else t.startsWith("fam") && u.joined ? d = dx(e, u, t.slice(3).toLowerCase()) : !u.joined && c !== "merchant" && (t === "coerce" || t === "persuade") ? d = ix(e, u, t === "coerce") : t === "clash" && !u.joined && (d = nx(e, u));
    return d && o(), e.d.dead ? (i.close(), true) : (u.dead ? Bl(e, i, d) : B2(e, u, i, d, t === "challenge"), true);
  }
  var ef = 180, eo = (e, t) => t === "merchant" ? "行商" : ot(t, e), ql = (e, t) => Math.max(0, (e.d.bites?.[t]?.end ?? 0) - e.d.time), tf = (e) => String(Math.floor(Math.ceil(e) / 60)).padStart(2, "0") + ":" + String(Math.ceil(e) % 60).padStart(2, "0"), rf = (e, t) => t === e.controlId ? e.d : t === "merchant" ? e.d.society?.persons.merchant.walk?.needs : e.d.needs?.[t];
  function Ul(e, t) {
    let r = e.d.cityVersion && e.d.society?.persons?.[t];
    return r?.walk && !r.dead && !r.joined && !e.people.includes(t) ? r : null;
  }
  function Gl(e, t) {
    if (t.atHome) {
      let r = Xe(e);
      if (!r || r.id !== t.home || r.floor !== (t.indoor?.floor || 0)) return false;
      let [i] = Po(e, r);
      return !!i && Se(i, r.p) <= 2.5 && ai(r, i, r.p);
    }
    return !e.d.inside && !e.d.ride && !e.d.swimming && Se(t.walk, e.p) <= 2.5 && !xa(e, e.p, t.walk);
  }
  function gb(e) {
    let t = [...e.people];
    for (let r of Object.keys(e.d.bites || {})) {
      let i = Ul(e, r);
      i && Gl(e, i) && t.push(r);
    }
    return t;
  }
  var Zl = (e, t) => e.d.bites?.[t] ? "尸变 " + tf(ql(e, t)) : "";
  function Q2(e) {
    let t = e.d;
    if (!(!t.sandbox || t.bites) && (t.bites = {}, !t.dead)) for (let r of e.people || []) {
      let i = rf(e, r)?.infect || 0;
      i > 0 && (t.bites[r] = { end: t.time + ef * Math.max(0.01, 1 - i / 100) });
    }
  }
  function Yl(e, t = e.controlId) {
    let r = e.personOutfit?.(t) || (t === e.controlId ? e.outfit : null) || {}, i = Qe[r.body]?.guard || 0, n = i ? 0.48 - (i - 6) / 130 : 1;
    return Math.max(0.04, n * (r.feet ? 0.55 : 1) * (r.off ? 0.55 : 1));
  }
  function wa(e, t = e.controlId) {
    let r = e.d;
    if (!r.sandbox || r.dead) return false;
    let i = rf(e, t), n = Ul(e, t);
    if (!i || e.people && !e.people.includes(t) && !n) return false;
    if (Q2(e), r.bites[t]) return true;
    let o = Yl(e, t);
    return o < 1 && e.random() >= o ? ((!n || Gl(e, n)) && e.notify(eo(e, t) + " · 衣物挡住了咬伤", "quiet"), false) : (r.bites[t] = { end: r.time + ef }, i.infect = 1, n && Tr(e, n, "咬伤感染，正在寻找血清。"), (!n || Gl(e, n)) && e.notify(eo(e, t) + " 被咬伤 · " + tf(ef) + " 内使用血清，点击血清查看", "story"), true);
  }
  function mx(e, t) {
    let r = e.d, i = t === e.controlId, n = i && r.inside, o = Ul(e, t), s = n || o?.walk || e.personPos(t), l = n && r.interiors?.[n.id]?.floors?.[n.floor || 0]?.enemies || r.enemies;
    if (o?.atHome) {
      let a = e.byId.get(o.home);
      if (ar(a)) {
        let c = o.indoor || r.inside?.id === o.home && r.inside.visit?.actor, u = Is(e, a).floors;
        s = c || { x: 5, y: 6 }, l = (u[c?.floor || 0] || u[0]).enemies;
      }
    }
    if (i) r.infect = 100, r.deathCause = "尸变", e.notify(eo(e, t) + " 感染倒计时结束，已尸变", "story");
    else if (!sn(e, t, "感染倒计时结束，已尸变")) return;
    s && l.push({ x: s.x, y: s.y, path: [], moving: false, facing: s.facing || 0, seed: Math.floor(e.random() * 99999), turnedFrom: t, raid: false, wait: 0.5, cd: 1, stun: 0, hp: 14, maxHp: 14 });
  }
  function nf(e, t) {
    let r = e.d;
    if (!(!r.sandbox || !r.bites || r.dead)) for (let i in r.bites) {
      let n = rf(e, i), o = Ul(e, i);
      if (!n || !e.people.includes(i) && !o) {
        delete r.bites[i];
        continue;
      }
      let s = ql(e, i);
      if (!s) {
        delete r.bites[i], mx(e, i);
        continue;
      }
      if (o?.stock.serum > 0) {
        o.stock.serum--, delete r.bites[i], n.infect = 0, Tr(e, o, "已使用随身血清 ×1 解除感染。"), Gl(e, o) && e.notify(eo(e, i) + " 已使用自己的血清", "gain");
        continue;
      }
      n.infect = Math.min(99, Math.max(1, Math.floor(100 * (1 - s / ef)))), s <= 30 && !r.bites[i].warned && (!o || Gl(e, o)) && (r.bites[i].warned = true, e.notify(eo(e, i) + " 即将尸变 · 剩余 " + tf(s), "story"));
    }
  }
  var vb = { meds: 1, fiber: 1, parts: 1 }, X2 = (e) => 8 - yt(e, "medical");
  function wb(e) {
    if (e.d.dead || e.d.panic) return "当前无法制作";
    if (e.d.stamina < X2(e)) return "体力不足";
    let t = Ao(e, vb);
    if (!t) return "材料不足";
    let r = { serum: 1 };
    for (let [i, n] of Object.entries(t.bag)) r[i] = -n;
    return e.vault ? "" : wt(e, r);
  }
  function eh(e) {
    let t = wb(e);
    if (t) return t;
    if (!e.payMaterials(vb)) return "材料不足";
    e.d.stamina -= X2(e);
    let r = e.vault ? e.stock : e.bag;
    return r.serum = (r.serum || 0) + 1, "血清 ×1 已放入" + (e.vault ? "仓库" : "背包") + "。有咬伤时选择下方角色使用。";
  }
  function kb(e, t) {
    let r = Ul(e, t);
    if (e.d.dead || e.d.panic || !e.people.includes(t) && !r) return "无法使用";
    if (!e.d.bites?.[t]) return "没有咬伤";
    if (!ql(e, t)) return "已经尸变";
    if (r) {
      if (!Gl(e, r)) return "请靠近伤者";
    } else if (t !== e.controlId) {
      let i = e.personPos(t);
      if (!i || (e.d.inside ? !(e.isHome && e.atHome(i)) : Se(e.p, i) > 2.5)) return "请靠近或接管";
    }
    return e.materialCount("serum") > 0 ? "" : "缺少血清";
  }
  function th(e, t) {
    let r = kb(e, t);
    if (r) return r;
    if (!fogTakeSupply(e, "serum")) return "缺少血清";
    delete e.d.bites[t], rf(e, t).infect = 0;
    let i = Ul(e, t);
    return i && (i.trust = Math.min(100, i.trust + 20), To(e, i, 20), Tr(e, i, "接受他人提供的血清，感染解除。")), e.notify(eo(e, t) + " 已使用血清，感染解除", "gain"), "已解除" + eo(e, t) + "的感染";
  }
  function yx(e) {
    if (!e.vault || !(e.stock.serum > 0)) return "仓库中没有可携带的血清";
    let t = wt(e, { serum: 1 });
    return t || (e.trade({ fromLocation: { serum: 1 } }, "携带血清") ? "血清 ×1 已放入背包" : "无法从仓库取出");
  }
  function Kl(e, t) {
    if (!e.d.sandbox) return "";
    let i = gb(e).filter((n) => e.d.bites?.[n]).sort((n, o) => ql(e, n) - ql(e, o))[0];
    return t("serum", i ? (i === e.controlId ? "尸变" : eo(e, i)) + " " + tf(ql(e, i)) : "血清 " + e.materialCount("serum"), i ? "warn" : "");
  }
  function Ib(e, t, r, i) {
    if (!e.d.sandbox || !["serum", "craftSerum", "treatBite", "carrySerum"].includes(t)) return false;
    let { show: n, wrap: o, cmd: s, row: l, save: a } = i, c = "";
    t !== "serum" && (c = t === "craftSerum" ? eh(e) : t === "carrySerum" ? yx(e) : th(e, r), e.started = true, a(0, true));
    let u = wb(e), d = gb(e).map((f) => {
      let y = Zl(e, f), g = kb(e, f);
      return l(eo(e, f) + " · " + (y ? '<strong class="warn">' + y + "</strong>" : "未感染"), y ? s("treatBite:" + f, g || "使用血清", "good", !!g) : "咬破概率 " + Math.round(100 * Yl(e, f)) + "%");
    }).join("");
    return n("咬伤与血清", (c ? '<div class="msg">' + c + "</div>" : "") + '<section class="medLocker">' + Ze("serum", 58) + "<div><b>背包血清 " + (e.bag.serum || 0) + " 份</b><small>当前可用共 " + e.materialCount("serum") + " 份</small>" + (e.vault ? "<small>仓库血清 " + (e.stock.serum || 0) + " 份</small></div>" + s("carrySerum", "携带 1 份", "", !e.stock.serum) : "</div>") + "</section>" + d + "<p>被咬破后有 3 分钟行动时间。换人后倒计时继续。靠近受伤的路人或屋主也能帮忙。</p><h3>制作血清　<small>消耗 " + X2(e) + ' 体力</small></h3><p class="supplyNote">每样需要 1 份，优先取用库存。</p>' + E5(e, { meds: 1, fiber: 1, parts: 1 }) + o(s("craftSerum", u || "制作 1 份", "good", !!u) + s("gear", "查看防护") + s("close", "继续行动")) + "<p>医院可寻找药品，野外采药草，废铁堆有零件。装备衣服、鞋靴和副手防具可降低咬破概率。留意耐久。</p>", "生存　/　" + eo(e, e.controlId)), true;
  }
  var Jl = /* @__PURE__ */ new Set([6, 16, 17, 20, 26, 38, 42, 45, 66, 69]), Pd = [["第一天", 1, "开场与模式", "片头共八幕，约一分钟。空格暂停，左右键切换，Esc 跳过。减少动态效果时可在主菜单重播。可继续单机存档、新开单机或联机。进游戏后按 J 打开档案，可以点亮引航灯回应片头。"], ["第一天", 1, "独自醒来", "「创建角色」可取名，选择性别、年龄（18 至 90 岁）、发型和配色。点左右箭头查看八个方向。点「保留」锁住喜欢的部分，再随机生成其余部分。单机新档从一间没有丧尸的住宅起步。只有你一个人，还没建立基地。已穿上衬衣和靴子，随身有木棒、口粮、饮水、药品和 10 瓶血清。读档不会补发。"], ["第一天", 1, "走动与互动", "斜 45° 视角。点地面前往，或用方向键、WASD 移动，Shift 跑步。E 与附近目标互动，F 查看出入口。手机可用摇杆移动、双指缩放画面。左侧点「收起」让出视野，点「展开」找回快捷操作。电脑可用滚轮缩放。"], ["第一天", 1, "第一件装备", "点衣橱或架子，角色会靠近搜寻。点拾取或全部拾取。在 G 装备里穿戴，在 I 背包里查看格子与重量。"], ["第一天", 1, "第一处住址", "逐层检查一栋无主建筑，清掉所有丧尸。站在想住的房间，点「设为基地」再确认。出生屋也可以直接检查。"], ["第一天", 1, "第一件家具", "搜柜子或出门采集。备好 3 木材、1 零件，回到基地的任一楼层，选「布置家具」建储物柜，建成前，原来的柜子也能临时寄存 1 个游戏日。"], ["第一天", 1, "第一道路障", "再准备 3 木材。出门按 B 选路障，按 Q 调整方向，选绿色空地开工。点已有设施查看维修和升级。"], ["第一天", 1, "手记与暂停", "手动开新局时，跟着金色路径点家具和亮起的按钮。实操从搜寻、安家、建柜、存取到休息，随时能跳过。在手记（J）的指引页点「开启实操指引」可再次练习。单机打开背包、装备或属性会暂停，关窗继续。"], ["第一天", 1, "生存纪录", "目标是活得更久。结束时查看本轮和本机最长生存时间。不以击杀数决定胜负。"], ["出生地与探索", 1, "全球街区", "6 大洲、63 座城市、288 个可选街区。在世界地图上点城市，再选街区。点数字可放大聚在一起的城市，也可以搜索地名。选好角色后到「选择住所」指定出生屋。纽约、洛杉矶、东京各有 8 处，新加坡有 27 处。每次开局选其中一张地图。"], ["出生地与探索", 1, "真实城市、道路与建筑", "单机新游戏 → 道路与天气 → 取实景街区。288 个取景点可选方向和范围。手动加载 OpenStreetMap 道路和建筑轮廓，按用途、大小和楼层放进游戏。建筑拥挤或挡住出入口时会移动或省略。游戏地形、室内和补给独立生成。"], ["出生地与探索", 1, "出生地编辑器", "可取 360、520 或 680 米范围，或用波士顿 4 份离线路网、美国 36 处在线道路、自己的 GeoJSON 道路和建筑数据。选出生屋、改建、成片规划、手绘地形、撤销，开局前检查出入口。手机竖屏时，开始按钮固定在选项下方。"], ["出生地与探索", 1, "逐格探索", "M 打开附近地图，点「街区」或「全城」扩大到 48 × 48 或 96 × 96 格。点已知建筑的名称可查看目的地。每个区块 12 × 12 格，靠近才会揭开黑色地带。全部探明才计作一个完整区块。旧档已点亮的范围保留。"], ["出生地与探索", 1, "固定已探索地段", "同一存档沿用街区、种子和地块改动，返回后保留搜刮、拆除和损坏记录。未主动更换存档时不会每次进屋重置。"], ["出生地与探索", 1, "城市商铺与地标", "加油站、书店、饭店、玩具店和超市各有陈设和物资。街道、店铺招牌、室内陈设和随身物品适配高清屏。地图随探索显示分区地标，店名也能在招牌和室内看到。纽约、洛杉矶、东京和新加坡有专用名称，其余街区按风格命名。地标与店名均为虚构。"], ["出生地与探索", 1, "地区气候与季节", "点天气看未来 18 小时。按月份、气候类型和南北半球模拟，每 4 个游戏日换月。新加坡有季风，纽约有冬季。新档可选取当地天气作为开局快照，之后由游戏演算。"], ["角色与负重", 1, "身份和外观", "开局可选成长经历、职业、特长和兴趣，另有 4 个属性点和 3 个技能点。点「重新分配」可收回自选点数。力量增加负重，耐力减少消耗，灵巧加快搜寻，专注加快训练。按 K 查看人物属性和经历。主角可调整性别和年龄，建立家庭后身份受限。新版人物细化了五官、发型、衣褶和步态。打开属性或装备能看到当前穿戴。"], ["角色与负重", 1, "饱食、水分与体力", "角色各自消耗饱食和水分。吃东西、喝水、休息能恢复体力。房间安全就可以点床睡觉（7 秒）或点沙发小息（3 秒），完成后恢复体力、缓解压抑。移动、起身或遇险会中断。休息时点「查看」仍能搜刮和存物。跑步、游泳、建造、修理等会消耗体力。"], ["角色与负重", 1, "压抑与短暂失控", "高压持续时角色会暂时失控，无法按平时的方式指挥。休整和看电视可以缓解压力，留意电器带来的声音。"], ["角色与负重", 1, "背包格子与重量", "I 打开背包。换包时可直接用仓库材料制作。单肩挎包、帆布背包和登山背包分别有 12、20、30 格。制作后可切换，装不下时不能换小包。在室内点「找柜子」，或选中单件物品点「存放」。选择容器后，角色会自动走过去，确认数量后才存入。"], ["角色与负重", 1, "负重和移动", "力量影响承重，重物会拖慢行走并放大脚步声。格子未满也可能超重。轻装跑出追踪范围后，找地方安静躲藏。"], ["角色与负重", 1, "丢弃与拾回", "在背包中丢弃后，物品留在当前地点。室内要回同一楼层。经过一个游戏日仍未拾回就会消失。"], ["角色与负重", 1, "个人训练", "在基地按 T 安排空闲成员训练负重、格斗、枪法、医疗、维修、建筑或拆解。主角训练所选兴趣技能时加快 35%。每个人单独积累技能。训练消耗时间和体力，移动会中断。"], ["装备与感染", 1, "装备栏与耐久", "G 有主手、副手、衣服和鞋靴。可拾取木棒、铁管、匕首、长杖、信号枪和巡护盾等游戏道具。双手物品占用副手，使用和受击会消耗对应耐久。"], ["装备与感染", 1, "厚衣与防护", "轻便衬衣、巡护夹克、加厚防寒服的防护和活动消耗逐步增加。穿戴齐全能降低咬伤风险，仍有可能感染。"], ["装备与感染", 1, "距离与命中", "空手伤害较低，近身和远程有不同判定。远程消耗弹药，枪法属性影响命中和爆头概率。无弹药时会自动按近身动作处理。室内外动作都会自动结束，移动时立即恢复行走。"], ["装备与感染", 1, "感染倒计时", "咬破防护会启动 180 秒游戏倒计时。及时用血清能阻止尸变，普通药品只能恢复生命。可在感染面板查看制作条件。"], ["装备与感染", 1, "同伴与路人感染", "同行者和未入队的居民也会被咬。未入队者优先消耗自己的血清，用完还会寻找医院补给或找人换药。靠近伤者也可帮助。入队和读档保留剩余时间。"], ["房屋、搜刮与防守", 1, "工地、废墟与设施", "住宅、商铺、学校、医院、工厂、避难所和货柜等都有内部场景。施工中的建筑可以暂停后进入工地，查看进度、续建或撤销。坍塌后能进入废墟搜救和清场。路障、光伏板等露天设施使用检修区。"], ["房屋、搜刮与防守", 1, "室内布局", "用途和种子决定各层房间、家具与物资。医院有药房和病房，货柜是狭长空间，出生屋为单层安全住宅。新探索的室内会有对应场所的额外陈设，可以搜寻、存物和拆解。"], ["房屋、搜刮与防守", 1, "透窗查看", "室内用「望窗」查看当前街道和屋外活动。露天检修区可看周边。"], ["房屋、搜刮与防守", 1, "楼内丧尸", "有的房屋空着，有的楼层有丧尸。清掉后，只要没离开整栋楼，换层、等待、存读档都不会凭空补刷。离楼后非基地才可能重新出现。"], ["房屋、搜刮与防守", 1, "门窗与入侵", "首层门窗完好并上锁后，街上丧尸无法闯入。各层窗户独立传出声音和气味。破损时需要修好才能上锁。门板和窗框能拆下再装，拆掉的门会留下缺口。"], ["房屋、搜刮与防守", 1, "躲藏和声响", "进屋后有些丧尸会散去，也可能聚集。安静得越久，越有机会脱身。翻找、家电和施工可能重新吸引它们。"], ["房屋、搜刮与防守", 1, "结构损坏", "房屋有结构耐久，状况危急时损坏会加速。迟迟不修会倒塌成废墟，失去原有使用功能。"], ["房屋、搜刮与防守", 1, "每人一处住址", "清理无主建筑，在选好的房间设基地。队友默认同住，可切换角色在另一栋楼「单独安家」。H 返回当前角色的住处。个人住宅的储物和家具分开管理，搬家前清空原址。屋主去世后队友可以接管。"], ["房屋、搜刮与防守", 1, "容器不会补货", "柜子里的初始物资拿走多少就少多少，换层、进出和读档都不会补回。没拿完的东西可以以后再取。已搜空的写字桌和柜子仍可存放道具。"], ["房屋、搜刮与防守", 1, "寄存与搬家",
  "在基地制作会优先取用公共仓库、自建柜和冰箱里的材料，再用背包。单机也可用家中普通柜里亲手存入的材料。联机不动用共用柜和同伴的物品。打开柜子点「存入物品」，可存 1 件或整组。野外和未建储物柜的基地都能寄存 1 个游戏日。在本楼建好储物柜后，尚未到期的寄存品会自动获得长期保护。搬离后旧址重新计时。与同伴共用的柜子可双向存取，物品耐久一并保存。柜子满格后仍可补齐同批的半叠物品，到期时间不同的物品分开存放。"], ["房屋、搜刮与防守", 1, "家具与加固", "家中各层可布置和升级储物柜、冰箱、电视、床和支架。队友可看到布置，柜内物品默认保密。屋主可逐件选择「与同伴共用」，同伴能取走该柜物品，断线自动收回权限。"], ["房屋、搜刮与防守", 1, "永久拆除", "按 X 点选，或从「本层拆解」拆掉地毯、铺装、门槛、壁灯、墙饰和隔墙。柜子先清空，门窗从结构面板拆装，楼梯在下层拆。保留逃生缺口，档案保留抄录。有人住的房屋需先获邀入内，协商搬迁并等居民搬走。自建房附带配件清理时不重复返料。"], ["建造与劳作", 1, "图纸与经验", "基础建造自动掌握。J 查看进阶图纸，靠建设和维修积累经验，或在安全室内研读书籍提前解锁。城市生存模式没有撤离电台任务。"], ["建造与劳作", 1, "旋转与连接", "在基地或运转中的仓库周边 7 格内可直接取用基地建材。建造预览按 Q 每次旋转 90°。可连续布置路障、调整货柜长边方向。即使街区已有孤立角落，也会检查新建筑会不会堵断通路。升级后外观和耐久会变化，部分设施的生产效能也提高。"], ["建造与劳作", 1, "工程进度", "点击设施安排维修或升级。需要材料、人手、时间和体力，技能影响效率，工人到场后才动工。设施工程可安排多名工人。"], ["建造与劳作", 1, "协修房屋", "在门窗与结构面板选择人数上限，含自己最多 6 人。12 格内有空的队友到场后协修。修门、修窗、抢修结构可以协作，完工扣料。"], ["建造与劳作", 1, "协同建造与拆除", "安排队友一起干活。技能影响工时，按每人实际工作时间扣体力，提前完工会少扣，帮手耗尽体力后停止出力。联机时靠近同伴工地，点「协助建造」或协助维修、拆除，走开即停。材料和回收物由发起人结算。取消工程后已预留的材料优先退回原处。"], ["建造与劳作", 1, "集装箱防御", "可在地面布置防御集装箱。叠加第二层和第三层需要吊车，最多三层，堆高能提高耐久。"], ["建造与劳作", 1, "电力与生产", "通过相邻设施连接电网，使用光伏和电池维持用电。生产和电器会发出声音，设备运转时留意周围动静。"], ["声音、气味与追踪", 1, "声波与气味图", "按 N 查看监测范围和声波。越红代表该处强度越大，更容易吸引丧尸。脚步、奔跑、施工、生产和家电都会贡献噪音。"], ["声音、气味与追踪", 1, "个人气味", "气味随时间、活动积累。到安全室内或集水站旁，消耗 1 份饮水洗澡。门窗关闭能减少向外传播。"], ["声音、气味与追踪", 1, "夜间与缺口", "入夜后丧尸更活跃，会循声和气味追踪、从缺口绕入或翻越低矮障碍。街上还会出现新的丧尸，无法永久清空全城。"], ["声音、气味与追踪", 1, "远处的居民", "居民会换层、外出、觅食和避险。感染者会自救，失救后在所在楼层转化。双人世界里的未入队居民由房主推进，双方都能看见位置、库存和在家状态。"], ["车辆、水域与食物", 1, "汽车与油料", "有耐久和油的汽车可以开动。撞到丧尸会损伤车辆，实体障碍和密集尸群会阻挡通行。搜到的汽油要占用背包重量和空间。"], ["车辆、水域与食物", 1, "游泳与船", "人能下水，停留和游动都会消耗体力。丧尸入水会沉底。在水面可使用折叠艇航行。"], ["车辆、水域与食物", 1, "钓鱼", "从天气与垂钓入口到岸边，或在水面上停船抛竿。有时会钓到丧尸。靠岸的可能爬上岸，深水处会沉底。划船会收竿。"], ["车辆、水域与食物", 1, "种地", "安家后按 L 管理农牧。建菜圃后可种青菜和番茄。记得浇水，离开后仍会生长，成熟后回来采收。"], ["车辆、水域与食物", 1, "野生动物与畜栏", "街区会出现鸡、鸭、牛和羊，丧尸不追这些动物。带回畜栏喂养，可收取禽蛋、鲜奶或获得肉食。"], ["车辆、水域与食物", 1, "做饭", "在厨房用收集的食材烹饪。可做蔬菜汤、炒时蔬、菜叶煎蛋、热牛奶、炖肉汤和牧场焗菜，成品按口粮结算。"], ["幸存者与家庭", 1, "自主生存", "路人自行找补给、进食、避险和交易。有人有自己的住处，会出门也会回家。点居民或按 Y 查看交往选项。"], ["幸存者与家庭", 1, "拜访和冲突", "部分建筑有屋主，先敲门再进入。擅闯可能遭到驱赶甚至发生冲突，屋主的压力和彼此关系会影响结果。"], ["幸存者与家庭", 1, "以物换物", "双方都能和行商、居民以物换物。物资、需要和背包容量决定能否成交。行商在住所经营，按期进货。联机中最后一份货只会售出一次。招募与冲突由房主决定。"], ["幸存者与家庭", 1, "邀请与敌对", "可以说服、邀请或威胁其他幸存者。对方可能拒绝、反击甚至死亡。强迫加入的角色不能直接建立家庭关系。"], ["幸存者与家庭", 1, "偷窃与帮派", "有些人会抢走物资。未加入队伍的居民还可能结成不同团体，分享补给、相互支援。压力过高会退帮，人数不足会解散。"], ["幸存者与家庭", 1, "接管队友", "到室外陆地按 V 接管可用队友。放手后其他人会自主行动。个人装备和背包跟随本人，交易和切换角色使用同一份物资。"], ["幸存者与家庭", 1, "同住与养育", "成年男女双方同意后可同住。健康与营养影响生育机会。在家点击孩子或在「相遇与家庭」喂食、给水、陪伴。可开启自动照料。缺少补给会暂停成长，健康成长的孩子会学爬、学走，在家活动，遇险躲藏。"], ["离线与联机", 1, "单机托管", "在开局或设置中开启托管，角色会走到容器旁补充食物、饮水和药品，物资充足时在屋里巡查、短暂停留，遇险时尝试撤离。移动或点「收回控制」即可接手。托管可能遇难。关闭时主控需求和感染倒计时暂停，世界仍演变，停留时间不计入生存纪录。回到游戏可查生存日志。"], ["离线与联机", 2, "离开后的世界", "默认用本机存档，重返时补算。「网页值守」可让当前页维持模拟。选择「持续托管 → 云端值守」后，临时服务每 5 秒推进，闲置后休眠，重返时从加密缓存补算。缓存最多保留 7 天，可能提前清空，原档留在本机。首个游戏日后采用分段演算。多人施工按队员可用体力与完工时刻结算。"], ["离线与联机", 1, "回归日志与旧档", "每次离开的活动合并为一条日志。旧城市自动档首次升级时，若空间允许，在设置保留升级前备份，手动档不受影响。云端取回请用原浏览器。无缓存时可从本机自动档续接。"], ["离线与联机", 1, "双人同行", "「联机游戏」选好地图后，房主点「互联网邀请」，同伴点「加入房间」粘贴邀请码，双方保持页面开启。加密中继有共享流量上限，也可用局域网直连或同浏览器双标签页。只将邀请发给信任的人。"], ["离线与联机", 1, "玩家换物与共享进度", "走近同伴可换物。重连时双方展开「继续联机与离线存档」，选相同编号，用新邀请继续。房主保留街区、工事、门窗、物资、居民与尸群，双方保留个人背包，访客的离线支线不会带回。共用柜子满格后也可以补齐同批堆叠。旧版无配对凭据的房间只能离线续玩。"], ["离线与联机", 1, "港区挑战", "从首页选「港区挑战」。在「最后一班渡轮」守住五波尸潮，或在「雾中的另一边」扮演感染者，90 秒内转化 6 人。挑战使用固定角色规则，仅保留最高分，不改动主线存档。"]];
  var Ql = [{ id: "power", name: "电力与照明", kinds: ["solar", "cell", "lamp"], goal: 3 }, { id: "industry", name: "回收与起重", kinds: ["workshop", "crane"], goal: 6 }, { id: "care", name: "营地医疗", kinds: ["clinic"], goal: 9 }, { id: "watch", name: "营地警戒", kinds: ["watch"], goal: 12 }], Eb = (e) => e === "radio", sf = (e) => Ql.find((t) => t.kinds.includes(e)), Ab = (e) => "fogPlan_" + e.id, Ob = (e) => (e.built || 0) * 3 + (e.fixed || 0) * 2, Dd = (e) => Ob(e.d) + (e.d.fieldbook?.bonus ?? Tb(e)), Fd = (e, t) => !e.d.cityVersion || Dd(e) >= t.goal || !!e.hero.meta.rpg.field?.quests?.[Ab(t)]?.paid;
  function Tb(e) {
    let t = e.buildings.reduce((r, i) => i.plan ? r : Math.max(r, sf(i.kind)?.goal || 0), 0);
    return Math.max(0, t - Ob(e.d));
  }
  function Xl(e, t) {
    if (e.d.cityVersion && Eb(t)) return "海事电台仅在撤离剧情中开放";
    let r = sf(t);
    return !r || Fd(e, r) ? "" : r.name + " · 建造经验 " + Dd(e) + "/" + r.goal + " 或在手记研读 1 本书";
  }
  function rh(e, t) {
    let r = e.d.fieldbook.history;
    r.unshift({ stamp: "第 " + e.day + " 天 " + e.clock, text: t }), r.length > 24 && r.pop();
  }
  function Cb(e, t, r, i = false, n = false) {
    let o = Ab(t), s = Mr.objective(e.hero, o, t.goal);
    if (s.paid || (r > s.count && Mr.progress(e.hero, o, r - s.count), s.count < s.goal)) return;
    let l = (i ? "研读" : "经验") + "解锁 · " + t.name;
    Mr.settle(e.w, e.hero, { quest: o, flags: { [o]: true }, text: l }) && (rh(e, l), n || e.notify(l, "story"));
  }
  function Nb(e) {
    let t = e.d;
    if (!t.cityVersion) return;
    t.study?.id === "watch" && t.study.label === "研读 · 警戒与通信" && (t.study.label = "研读 · " + sf("watch").name);
    let r = !t.fieldbook, i = t.fieldbook ??= { bonus: Tb(e), history: [], xp: -1 }, n = Dd(e);
    if (n !== i.xp) {
      r && i.bonus && rh(e, "原有设施折算经验 +" + i.bonus), !r && n > i.xp && rh(e, "工程完工 · 建造经验 +" + (n - i.xp) + "，累计 " + n), i.xp = n;
      for (let o of Ql) Cb(e, o, n, false, r);
    }
  }
  function oh(e, t) {
    let r = e.d, i = r.inside;
    return i ? t && (t.actor !== e.controlId || t.room !== i.id || t.floor !== i.floor) ? "已离开研读位置" : e.danger || r.dead || e.hp <= 0 || r.infect >= 100 || e.unavailable(e.controlId) ? "先脱离危险，再安心研读" : i.focus || i.path.length || i.moving || i.decorWork || i.placing || r.entryWork || r.manualJob || r.farmWork || r.lesson?.id === e.controlId || r.crews?.some((n) => n.team.includes(e.controlId)) ? "请先停下手头的工作" : e.canPay({ book: 1 }) ? "" : "缺 1 本书，去潮声书店找找，超市也可能有。" : "请先进入安全的房间";
  }
  function ih(e, t) {
    e.d.study = null, e.notify("研读中止 · " + t + "，未消耗书籍");
  }
  function Rb(e, t) {
    if (!e.d.cityVersion) return;
    Nb(e);
    let r = e.d.study;
    if (!r) return;
    let i = Ql.find((o) => o.id === r.id);
    if (!i || Fd(e, i)) return ih(e, "无需继续研读");
    let n = oh(e, r);
    if (n) return ih(e, n);
    r.progress = Math.min(1, r.progress + t / r.seconds), r.progress >= 1 - 1e-8 && (e.d.study = null, e.pay({ book: 1 }), Cb(e, i, i.goal, true));
  }
  function jb(e, t, r, i) {
    if (!e.d.sandbox || !["notes", "fieldbook", "study", "fieldSearch"].includes(t)) return false;
    if (Nb(e), t === "study" && e.d.cityVersion) {
      if (r === "stop") return e.d.study && ih(e, "主动停止"), i.close(), i.save(0, true), true;
      let n = Ql.find((l) => l.id === r), o = oh(e);
      if (!n || Fd(e, n) || e.d.study || o) return i.toast(o || "当前无需研读"), true;
      let s = e.d.inside;
      return e.d.study = { id: n.id, actor: e.controlId, room: s.id, floor: s.floor, progress: 0, seconds: 8, label: "研读 · " + n.name }, e.started = true, i.close(), i.begin(), i.save(0, true), true;
    }
    if (t === "fieldSearch") {
      let n = ah(e, r);
      return n ? (e.abortAction(), Ht(e, { spot: n.id }) ? (i.close(), i.begin()) : i.toast("这里走不通，先检查室内的通道"), true) : (i.toast("这里没有可搜索的目标"), true);
    }
    return kx(e, r, i), true;
  }
  var An = (e) => String(e ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;"), of = (e) => Math.floor(Math.max(0, Math.min(1, e || 0)) * 100), sh = (e, t) => '<div class="fbMeter" role="progressbar" aria-label="' + t + '" aria-valuenow="' + of(e) + '"><i style="width:' + of(e) + '%"></i></div>', xb = (e) => e.map((t) => Ge[t][0]).join("、"), xs = (e, t = "") => '<div class="fbHead"><b>' + e + "</b><span>" + t + "</span></div>", En = (e, t, r = "") => '<section class="fbCard"><b>' + e + "</b><p>" + t + "</p>" + (r ? '<div class="fbButtons">' + r + "</div>" : "") + "</section>", nh = (e) => e.length ? e.map((t) => '<div class="fbRow"><time>' + An(t.stamp) + "</time><span>" + An(t.text) + "</span></div>").join("") : "<p>还没有记录。</p>";
  function ah(e, t) {
    let r = Xe(e);
    if (!r) return;
    if (t === "up" || t === "down") return r.stairs.find((n) => n.id === t);
    let i = t === "gear" ? (n) => Object.hasOwn(Qe, n) : t === "book" ? (n) => n === "book" : (n) => ["wood", "parts", "stone"].includes(n);
    return r.spots.find((n) => !n.furniture && !n.empty && e.d.containers[n.id]?.items.some((o) => !o.deposited && i(o.k)));
  }
  function bx(e, t, r) {
    let i = e.d, n = i.inside, o = i.entryWork || i.manualJob || i.farmWork || i.fishing, s = i.study, l = i.crews.find((T) => T.team.includes(e.controlId)), a = i.lesson, c = e.work, u = e.byId.get((c || e.follow)?.id), d = Sr[u?.kind], f = "原地休息", y, g = "", M = "";
    if (i.panic) f = "暂时失控";
    else if (s) f = s.label, y = s.progress, g = "剩余 " + Math.ceil(s.seconds * (1 - y)) + " 秒", M = r("study:stop", "停止研读");
    else if (o) f = o.label, y = o.progress, g = o.walking || o.working === false ? "正在走近" : "作业中";
    else if (n?.rest) {
      let T = n.rest;
      f = T.active ? T.sleep ? "睡觉" : "小息" : "走向休息处", y = T.elapsed / T.seconds;
    } else if (n?.decorWork) f = "布置家具", y = n.progress;
    else if (l) f = l.status, y = l.progress, g = l.working + "/" + l.team.length + " 人动工";
    else if (a?.id === e.controlId) f = "训练 · " + ci[a.k][0], y = a.time / a.duration;
    else if (n?.focus) {
      let T = t.spots.concat(t.stairs, [t.door]).find((A) => A.id === n.focus);
      f = (n.path.length ? "走向" : n.cutTarget ? "拆除" : "查看") + " · " + (T?.name || "目标"), y = n.progress;
    } else c ? (f = c.op === "enter" ? "进入建筑" : d?.[1] || "互动", y = c.t / c.duration) : i.ride ? f = "驾驶中" : i.swimming ? f = "游泳中" : e.follow ? f = "走向 · " + (d?.[0] || "目的地") : ((n || e.p).moving || (n || e.p).path.length) && (f = "移动中");
    i.autoSurvive && (g = "托管 · " + (i.autoAction || "观察周围"));
    let p = dt[i.region], m = t ? t.name + " · " + (t.floor + 1) + " 楼" : p ? p.name + " · " + p.district : e.zone.name;
    return '<section class="fbNow">' + rs(An(m), (e.danger ? "附近有丧尸　" : "") + "第 " + e.day + " 天　" + e.clock, e.night) + '<div class="fbAction"><strong>' + An(f) + "</strong><span>" + An(g) + (y != null ? "　" + of(y) + "%" : "") + "</span>" + M + "</div>" + (y != null ? sh(y, "动作进度") : "") + '<div class="fbStats">体力 ' + Math.floor(i.stamina) + "　背包 " + e.used + "/" + e.capacity + "　建造经验 " + Dd(e) + "</div></section>";
  }
  function gx(e, t, r) {
    let i = e.d, n = e.materialCount("wood"), o = e.materialCount("parts"), s = (m, T) => {
      let A = ah(e, m);
      return A ? r("fieldSearch:" + m, T || "搜" + An(A.name), "good") : "";
    }, l = Rr(e), a = t && t.id === l?.id, c = Dt(e)?.floor ?? i.baseFloor ?? 0, u = Kr(e, l?.id), d = t && ps(e), f = t?.id === i.starterId, y = a ? r("residence", "基地房间") : r("home", l ? "回家 · H" : "寻找住处 · H"), g = t ? s("build") : r("wood", "找木材") + r("parts", "找零件"), M = e.canCraft({ wood: 3, parts: 1 });
    return [[i.kit.items.some((m) => !["shirt", "boots", "club"].includes(m.k)) || !!i.containers?.["room_" + i.starterId.replaceAll(":", "-") + "_0"]?.counted, "拿到装备", f ? "点击衣橱，选择「拾取」或「全部拾取」。打开装备 G，点新衣物穿上。" : "在室内搜索衣橱或柜子，点「拾取」。打开装备 G，选择要穿戴的物品。", s("gear") + r("gear", "装备 · G") + r("pack", "背包 · I")], [!!l, "选择一间房安家", "进入房屋后逐层检查，清空整栋楼的丧尸。站在喜欢的房间点「设为基地」，再点「确认安家」。队友默认合住。切换角色后可去另一栋空房点「单独安家」，每人只有一个回家地址。" + (t && !l ? " 本楼已检查 " + (d.floors - d.unseen) + "/" + d.floors + " 层，尚有 " + d.remaining + " 只丧尸。" : ""), !l && t ? s("up", "上楼") + s("down", "下楼") + r("residence", "设为基地", "good") : y], [u || M, "收集建材", "储物柜需要 3 木材、1 零件。" + (f ? "出生房的写字桌有一套建材。" : "在室外点树木和废铁堆，走近后自动采集。") + " 可用木材 " + n + "，零件 " + o + "。", g + r("pack", "清点物资")], [u, "建储物柜", "在基地任一楼层点「布置家具」，选储物柜，点空地施工。个人住处要另建储物柜。屋外寄存有丢失风险。" + (l ? " 标记在 " + (c + 1) + " 楼。" : ""), a ? r("furnMenu", "布置家具", "good") : y], [i.built > 0, "建第一座室外设施", "再准备 3 木材。到室外按 B 选路障，按 Q 旋转，点 8 格内的空地。人到场后开始施工，完成时才扣建材。", r("build", "建造 · B", "good") + r("fieldbook:research", "查看研究")]];
  }
  function Mb(e, t, r, i) {
    let n = gx(e, t, r), o = n.filter((c) => c[0]).length, s = n.find((c) => !c[0]), l = xs("安家进度", o + " / " + n.length) + sh(o / n.length, "安家进度"), a = n.map(([c, u, d, f], y) => En(c ? Ze("check", 18) + " " + u : "0" + (y + 1) + "　" + u, d, f));
    return i ? l + a.join("") + En("修好门窗，降低声响", "室内点门窗上锁或维修。室外点受损建筑派人维修。按 N 看声音和气味范围，安静待在室内有助于摆脱追踪。", r("soundMap", "声音与气味") + (t ? r("threshold:" + t.id, "检查门窗") : "")) + En("背包与训练", (e.d.cityVersion ? "单肩挎包、帆布背包和登山背包分别有 12、20、30 格。在背包里制作或更换，搬运专长每级增加 2 格。" : "") + "格子还有空余时也可能超重。到基地按 T 进行负重训练，提高承重。", r("pack", "背包 · I") + r("skills", "属性 · K") + r("drill", "训练 · T")) : l + (s ? a[n.indexOf(s)] : En("家已安顿好", "去探索陌生街区，或者在家种菜、照料动物。", r("grow", "做饭与农牧") + r("map", "地图 · M"))) + '<div class="fbButtons">' + r("fieldbook:guide", "全部新手指引") + r("fieldbook:research", "建造研究") + r("close", "继续游戏", "good") + "</div>";
  }
  function vx(e, t) {
    let r = e.d;
    if (!r.cityVersion) return En("原有建造图纸", "这份旧地图可直接使用全部图纸。", t("build", "打开建造"));
    let i = Dd(e), n = r.study, o = Ql.every((c) => Fd(e, c)), s = Gu.filter((c) => !Eb(c) && !sf(c)), l = o ? "" : oh(e), a = !o && !n && !e.availableOf("book") && ah(e, "book");
    return xs("建造经验 " + i, Ze("book", 18) + " 可用书籍 " + e.availableOf("book")) + (o ? "<p>已掌握全部建造图纸。</p>" : "<p>每建成一座室外设施 +3，修复建筑或门窗每次 +2。经验达标自动学会。也可在安全室内研读 8 秒，任选一组提前学会，完成时消耗 1 本书。移动或遇险会中断。</p>") + (n ? En(n.label, of(n.progress) + "% · 关闭手记继续研读", t("study:stop", "停止研读")) : l ? '<p class="fbHint">' + l + "</p>" : "") + (a ? t("fieldSearch:book", "在" + An(a.name) + "找书", "good") : "") + En("基础建造 · 已掌握", xb(s), t("build", "查看造价 · B")) + '<div class="fbPlans">' + Ql.map((c) => {
      let u = Fd(e, c);
      return '<section class="fbCard folioStudy">' + Ze({ power: "parts", industry: "build", care: "meds", watch: "shield" }[c.id], 32) + xs(c.name, u ? "已掌握" : i + " / " + c.goal) + "<p>" + xb(c.kinds) + "</p>" + sh(u ? 1 : i / c.goal, c.name) + (u ? "" : t("study:" + c.id, "研读 · 1 本书", "", !!n || !!l)) + "</section>";
    }).join("") + "</div>" + xs("经验记录") + nh(r.fieldbook.history);
  }
  function _b(e, t) {
    let r = e.d;
    if (r.broadcast?.answered || !r.cityVersion || r.dead || !(t > 0) || !e.core || !e.night || !e.buildings.some((n) => n.kind === "lamp" && e.active(n))) return;
    let i = r.broadcast ??= { seconds: 0 };
    i.seconds || e.log("引航灯亮了。海岸电台传来微弱的敲击声。"), i.seconds = Math.min(42, i.seconds + t), i.seconds >= 42 - 1e-7 && (i.seconds = 42, i.answered = "第 " + e.day + " 天 " + e.clock, e.log("电台回音　「看到灯了。你那边有人活着，我们这边也有。」"));
  }
  function Sb(e, t) {
    let r = e.d;
    if (!r.cityVersion) return "";
    let i = r.broadcast;
    if (i?.answered) return En("收到回音　·　" + An(i.answered), "第四十二秒，雾里的那个人终于回答了。<br>「看到灯了。你那边有人活着，我们这边也有。」<br>录音在这里停了。窗外，天还没亮。");
    let n = e.buildings.find((s) => s.kind === "lamp" && e.active(s)) || e.buildings.find((s) => s.kind === "lamp"), o = e.core ? n ? e.active(n) ? e.night ? "灯光穿过了雾，海面有了动静。" : "入夜后保持供电。" : "检查引航灯的耐久和供电，需要 1 格电力。" : Xl(e, "lamp") ? "先建好一处室外设施，或在手记研读「电力与照明」。" : "搜集 2 个零件和 1 份木材，到室外按 B 建引航灯。" : "先找一处安全的房子安家。";
    return En("可选　·　给渡轮的回信", "「岸上还有人吗？」<br>" + o + "入夜后累计亮灯 42 秒，就能听完一个广播周期。<br>已亮灯 " + Math.floor(i?.seconds || 0) + " / 42 秒", !e.core || r.inside ? "" : t("build", "查看建造"));
  }
  function wx(e, t) {
    let r = ["手绘图", "夜班簿", "录音带", "节目单", "返修单", "收听记录", "船票"], i = ["map", "meds", "sound", "notes", "repair", "camp", "loc"];
    return '<div class="folioFiles">' + mn.map((n, o) => {
      let s = e.files.includes(o);
      return t((s ? "doc:" : "find:") + o, Ze(i[o] || "notes", 31) + "<span><small>0" + (o + 1) + "　" + (s ? "已收录" : "前往搜索") + "</small><b>" + An(s ? n.name : r[o] || "档案线索") + "</b></span>", s ? "discovered" : "");
    }).join("") + "</div>";
  }
  function kx(e, t, { show: r, cmd: i }) {
    let n = e.d, o = Xe(e), l = '<nav class="fbTabs">' + [["", "当前"], ["guide", "指引"], ["research", "研究"], ["log", "历程"], ["files", "档案"]].map(([c, u]) => i("fieldbook:" + c, u, c === (t || "") ? "good" : "")).join("") + "</nav>", a;
    t === "research" ? a = vx(e, i) : t === "files" ? a = Sb(e, i) + xs("海港档案", n.files.length + " / " + mn.length) + wx(n, i) : t === "log" ? a = (n.cityVersion ? i("log9", "离线生存日志", "entry") : "") + xs("营地记录", "建造 " + n.built + "　维修 " + n.fixed + "　采集 " + n.gathered) + nh(n.log) : t === "updates" && n.cityVersion ? a = xs("本次更新", Jl.size + " 项") + Array.from(Jl, (c) => {
      let [, u, d, f] = Pd[c - 1];
      return En(An(d) + (u === 2 ? " · 部分开放" : ""), An(f));
    }).join("") + i("fieldbook:guide", "返回指引", "entry") : t === "guide" ? a = (n.cityVersion ? i("lessonStart", Ze("loc", 20) + "开启实操指引 · 跟着金圈安家", "entry good") + i("fieldbook:updates", "本次更新 · " + Jl.size + " 项", "entry") : "") + Mb(e, o, i, true) + (n.cityVersion ? En("独自生存与托管", "点击天气查看季节与预报。点「日志」启用托管，角色会自行搜寻物资，移动即可接管。拜访有住户的楼先敲门，带上对方需要的物品。清完室内丧尸后，在离开整栋楼前不会刷新。", i("log9", "托管与日志") + i("fish", "岸边或船上钓鱼") + i("climate", "天气")) : "") : a = bx(e, o, i) + Mb(e, o, i, false) + (e.core && !n.broadcast?.answered ? Sb(e, i) : "") + xs("最近发生") + nh(n.log.slice(0, 3)), r("生存手记", l + a, "雾港　/　生存记录", "fieldBook");
  }
  var Ix = 36, On = (e) => (e.seed = Math.imul(1664525, e.seed) + 1013904223 >>> 0) / 4294967296, Pb = (e, t) => e.d.wildlife.animals.find((r) => r.id === t), af = (e, t, r) => e.nav.free(t, r) && e.terrain[Ye(t, r)] !== "pier", Fb = (e, t) => Se(e.p, t) <= 14 && e.visited.has(Ye(t.x, t.y));
  function Ma(e, t, r, i = 0, n = 0) {
    for (let o = 0; o < 90; o++) {
      let s = On(t) * 2 * Math.PI, l = i + On(t) * (n - i), a = n ? Math.round(e.p.x + Math.cos(s) * l) : Math.floor(On(t) * 96), c = n ? Math.round(e.p.y + Math.sin(s) * l) : Math.floor(On(t) * 96);
      if (!af(e, a, c)) continue;
      let u = { x: a, y: c }, d = e.terrain[Ye(a, c)];
      if (!n && Se(u, e.p) < 9 || o < 45 && d !== "grass" && d !== "dirt" || t.animals.some((y) => Se(y, u) < 2.1) || !e.nav.route(e.p, u)) continue;
      let f = r || ["hen", "hen", "sheep", "duck", "cow", "sheep"][Math.floor(On(t) * 6)];
      return t.animals.push({ id: "wild" + ++t.serial, wildlife: true, name: on[f].name, species: f, x: a, y: c, seed: Math.floor(On(t) * 9999), path: [], moving: false, facing: s, wait: 3 + On(t) * 6 }), true;
    }
    return false;
  }
  function Db(e) {
    let t = e.d;
    if (!t.sandbox || t.wildlife) return;
    let r = t.wildlife = { seed: (t.layoutSeed ^ 2362851407) >>> 0, animals: [], serial: 0, next: t.time + 14 };
    Ma(e, r, "hen", 2.7, 4.4), Ma(e, r, "sheep", 3.5, 5.8), Ma(e, r, "duck", 7, 14), Ma(e, r, "cow", 9, 16);
    for (let i = 0; i < 15; i++) Ma(e, r);
  }
