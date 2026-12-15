  var pn = (e) => Math.max(0, Math.floor(e)), EE = (e, t = 36) => Object.hasOwn(He, e) ? Ze(e, t) : At(e, t), Fg = (e) => e < 25 ? "#ff9376" : e < 50 ? "#ffcd77" : "#89dcb7", K0 = (e, t = Fg(e)) => '<span class="dur"><i style="width:' + Math.min(100, Math.max(0, e)) + "%;background:" + t + '"></i></span>', AE = (e) => e.panic > 0 ? "失控 · " + Math.ceil(e.panic) + " 秒" : "压抑 " + pn(e.stress || 0), J0 = (e) => '<span class="' + (e.panic > 0 || e.stress >= 75 ? "warn" : "") + '">' + AE(e) + "</span>";
  function Y0(e, t) {
    let r = e.personNeeds(t), i = e.d.lesson, n = Yt(e, t), o = e.site.jobs.find((s) => s.worker === t);
    return e.unavailable(t) ? J0(r) : i?.id === t ? "训练 · " + ci[i.k][0] + " · " + Math.ceil(i.duration - i.time) + " 秒" : n ? ({ build: "建造", upgrade: "升级", repair: "维修", stack: "吊装" }[n.op] || "施工") + Mt(e.byId.get(n.id)) + " · " + n.team.length + " 人 · " + pn(n.progress * 100) + "%" : o ? o.type === "build" ? "建造" + Mt(o.building) : "生产 · " + Mt(e.byId.get(o.station)) : t === e.controlId ? e.d.inside ? "室内探索" : e.d.ride ? "驾驶中" : e.d.swimming ? "游泳中" : "自由行动" : e.atHome(e.personPos(t)) ? r.stamina < 20 ? "休息" : "营地巡查" : "返回营地";
  }
  var Dg = (e) => {
    let t = e.d.sandbox && !e.core && e.byId.get(e.d.starterId);
    return ar(t) && Ve(e.p, t) < 4 ? t : e.core && Ve(e.p, e.core) <= 3.5 && !e.d.containers["room_" + e.core.id + "_4"] ? e.core : e.all.filter((r) => ar(r) && Ve(e.p, r) < 7.5 && (!e.d.cityVersion || e.known(r))).sort((r, i) => Ve(e.p, r) - Ve(e.p, i))[0];
  };
  function Hg(e, t) {
    let r = Pn(e, "main"), i = Qe[r?.k], n = e.d.lesson, o = !e.d.inside && Dg(e);
    return '<div class="fieldActions">' + t(e.d.inside ? "exit" : "door", At("door", 20) + "<span>" + (e.d.inside ? "离开" : o?.base ? "回家" : o?.kind === "shelter" ? "避难所" : "进屋") + "</span><kbd>F</kbd>") + t("camp", Ze("camp", 21) + "<span>营地</span><kbd>C</kbd>") + t("drill", At("training", 20) + "<span>训练</span><kbd>T</kbd>") + '</div><div class="fieldInfo">' + t("gear", r ? At(r.k, 22) + (i.ranged ? (e.d.kit.ammo ? "弹 " + e.d.kit.ammo : "挥击") + " · 耐久 " + r.hp : i.name + " " + r.hp) : "空手") + t("pack", '<span class="' + (e.load > e.limit ? "warn" : "") + '">' + Lr(e.load) + " / " + Lr(e.limit) + " kg</span>") + "</div>" + (n ? '<div class="lessonBar">' + ot(n.id, e) + " · " + ci[n.k][0] + " " + Math.ceil(n.duration - n.time) + "s" + K0(100 * n.time / n.duration) + "</div>" : "");
  }
  function I3(e, t) {
    let r = Tm(e), i = Xe(e);
    if (!i || i.p.placing || i.p.decorWork) return "";
    let n = z8(e, i, t);
    return n && !i.focus && !i.floor ? n + (r && r.id !== "door" ? t("interact", "<kbd>E</kbd> " + r.name) : "") : i.focus && i.spots.some((o) => o.furniture && o.id === i.focus) ? t("cancel", "走向家具　取消 ×") : i.focus ? t("cancel", (i.focus === "door" ? "正在离开" : i.p.cutTarget ? "前往拆解" : i.progress ? "搜寻中…" : "走向容器") + "　取消 ×") : r?.furniture ? t("interact", "<kbd>E</kbd> 使用 · <b>" + r.name + "</b>") : r && r.id !== "door" ? t("interact", "<kbd>E</kbd> " + (r.empty ? "存放" : r.id === "up" || r.id === "down" ? "楼梯" : "搜寻") + " · <b>" + r.name + "</b>") : "点选柜子或背包搜寻物资";
  }
  function Wg({ get: e, show: t, close: r, cmd: i, wrap: n, row: o, save: s, goto: l, toast: a, begin: c }) {
    let u = (R) => R ? '<div class="msg">' + R + "</div>" : "", d = (R) => '<div class="cargoLine"><span>' + At("slots", 20) + "格数 <b>" + R.used + " / " + R.capacity + '</b></span><span class="' + (R.load > R.limit ? "warn" : "") + '">' + At("weight", 20) + "负重 <b>" + Lr(R.load) + " / " + Lr(R.limit) + " kg</b></span><span>" + At("endurance", 20) + "体力 <b>" + pn(R.personNeeds(R.controlId).stamina) + "</b></span>" + J0(R.personNeeds(R.controlId)) + "</div>", f = (R) => '<nav class="subtab">' + [["gear", "装备"], ["pack", "背包"], ["skills", "属性"], ["drill", "训练"], ["crew", "居民"]].map(([F, W]) => i(F, W, R === F ? "selected" : "")).join("") + "</nav>", y = (R) => {
      let F = Qe[R];
      return F ? (F.both ? "双手" : F.slot === "main" ? "单手" : Cc[F.slot]) + " · " + (F.power ? "效果 +" + F.power + (F.ranged ? " · 空弹时自动挥击" : "") : "防御 +" + F.guard + "% · 体耗 " + (F.effort > 0 ? "+" : "") + F.effort + "%") : R === "ammo" ? "每 12 枚占 1 格" : He[R] ? "营地资源" : "";
    };
    function g(R = "", F = false) {
      let W = e(), H = W.d.kit, D = Pn(W, "main"), v = qm(W), b = Object.entries(Cc).map(([x, E]) => {
        let j = Pn(W, x), w = x === "off" && Qe[D?.k]?.both;
        return '<button class="socket ' + (j ? "filled" : "") + '" ' + (j ? 'data-cmd="wear:' + j.id + '" title="点击卸下"' : "disabled") + "><small>" + E + "</small>" + (j ? At(j.k, 42) + "<b>" + Er(j.k) + "</b>" + K0(100 * j.hp / Qe[j.k].life) + "<small>" + j.hp + " / " + Qe[j.k].life + " · 卸下</small>" : At(w ? D.k : "wardrobe", 36) + "<small>" + (w ? "双手占用" : "未装备") + "</small>") + "</button>";
      }).join(""), h = H.items.filter((x) => !!x.stored === F && H.wear[Qe[x.k].slot] !== x.id).sort((x, E) => E.hp - x.hp).map((x) => {
        let E = x.k, j = Qe[E];
        return '<article class="piece">' + At(E, 40) + "<div><b>" + j.name + "</b> <small>" + Lr(j.mass) + " kg · 耐久 " + x.hp + "/" + j.life + "</small><small>" + y(E) + "</small></div><aside>" + (!F && x.hp ? i("wear:" + x.id, "装备", "good") : "") + (W.isHome && !W.d.sandbox ? x.hp ? i("store:" + x.id, F ? "取回" : "存放") : i("recycle:" + x.id, "回收") : "") + "</aside></article>";
      }).join("");
      t("随身装备", f("gear") + d(W) + u(R) + '<div class="sockets">' + b + '</div><div class="cargoLine">' + At("shield", 20) + "防御 " + cu(W) + "%　体耗 ×" + Ei(W).toFixed(2) + "　" + At("ammo", 20) + "随身 " + H.ammo + " 枚</div>" + (v.ranged ? o("命中率 " + Math.round(100 * v.accuracy) + "%", "命中后爆头概率 " + Math.round(100 * v.critChance) + "%") : v.swing ? o("当前 · 近身挥击", "拾到子弹后自动恢复远程攻击") : "") + (W.d.sandbox ? o("咬破概率 " + Math.round(100 * Yl(W)) + "%", Kl(W, i)) : "") + '<div class="switcher">' + i("gear", "随身物品", F ? "" : "good") + (W.d.sandbox ? i("home", Rr(W) ? "回家" : "寻找住处") : i("locker", "营地装备柜 · " + H.items.filter((x) => x.stored).length, F ? "good" : "", !W.isHome)) + (W.isHome && !W.d.sandbox ? i(F ? "ammoTake" : "ammoStore", F ? "取子弹 · 库存 " + H.reserve : "寄存子弹", "", !(F ? H.reserve : H.ammo)) : "") + "</div>" + (h || "<p>" + (F ? "装备柜里还没有物品。" : "没有备用装备。可以进屋搜寻柜子和背包。") + "</p>") + '<p class="explain">已穿戴物品也占格并计重。双手装备会自动腾空副手。耐久归零后自动卸下。可在室内的柜子中寄存物品。</p>' + n((!W.d.inside && !H.items.length && W.core ? i("visit:" + W.core.id, "前往基地", "good") : "") + i("close", "继续探索")), ot(W.controlId, W) + "　/　装备管理", "widePanel");
    }
    function M(R = "") {
      let F = e(), W = F.personNeeds(F.controlId), H = F.vault ? F.stock : F.bag, D = Object.entries(He).map(([b, k]) => '<div class="item">' + Ze(b, 23) + k + "<strong>" + pn(H[b] || 0) + "</strong><small>" + Lr(Yr(b)) + " kg / 份</small></div>").join(""), v = [["food", "体力 +32"], ["water", "体力 +26"], ["grain", "体力 +14"], ["meds", "治疗"]].map(([b, k]) => i("use:" + b, He[b] + " · " + k, "", !H[b] && !F.bag[b])).join("");
      t(F.vault ? "营地仓库" : "随身背包", f("pack") + d(F) + u(R) + o("饱食 · 水分 · 感染", [W.hunger, W.thirst, W.infect ?? F.d.infect].map((b) => pn(b) + "%").join(" · ")) + n(v + Kl(F, i)) + "<h3>" + (F.vault ? "仓库物资" : "背包物资") + '</h3><div class="stats">' + D + "</div>" + (F.vault ? "<h3>随身补给</h3><p>" + (Object.keys(He).filter((b) => F.bag[b]).map((b) => He[b] + " ×" + F.bag[b]).join("　") || "背包里没有补给。") + "</p>" + n(i("provision", "装入外出补给", "good") + i("deposit", "物资入库", "", !As(F))) + '<p class="explain">每份含 2 口粮、2 饮水、1 药品。营地内物资直接入仓，装备和子弹随身保留。</p>' : n(i("home", Rr(F) ? Kr(F, Rr(F).id) ? Dt(F) ? "回家存放" : "返营交付" : "回家建储物柜" : "寻找房屋", "good"))) + '<p class="explain">体力低于 55 时可承受的重量下降。超重后只能慢走，原有物品不会丢失。休息、进食和补水都能恢复体力。</p>', ot(F.controlId, F) + "　/　物资管理", "widePanel");
    }
    function p(R, F = "") {
      if (e().linkWorld) return Wa(e(), R, { cmd: i, wrap: n, show: t, save: s }, F);
      let W = e(), H = hs(W, R);
      if (!H) return;
      let D = H.items.map(({ k: v, n: b }, k) => {
        let h = W.isHome && Object.hasOwn(He, v), x = !h && wt(W, { [v]: 1 });
        return '<article class="piece">' + EE(v, 44) + "<div><b>" + Er(v) + (b > 1 ? " ×" + b : "") + "</b> <small>" + Lr(Yr(v) * b) + " kg</small><small>" + y(v) + "</small></div>" + i("loot:" + R + ":" + k, x ? "超限" : h ? "入库" : "拾取", "good", !!x) + "</article>";
      }).join("");
      t(H.name, d(W) + u(F) + (D || "<p>这里已经搜空了。</p>") + '<p class="explain">没有拿走的物品会留在这里。空间或重量不够时，可以吃喝恢复体力，或者回营寄存装备。</p>' + n((D ? i("sweep:" + R, "全部拾取", "good") : "") + i("gear", "查看装备") + i("close", "继续搜寻")), "室内搜寻　/　" + Xe(W).name, "widePanel");
    }
    function m(R = e().controlId) {
      let F = e(), { strength: W, endurance: H, dex: D, focus: v } = Nc(F, R);
      return '<div class="attributes">' + [["strength", "力量", W], ["endurance", "耐力", H], ["repair", "灵巧", D], ["aim", "专注", v]].map(([b, k, h]) => "<div>" + At(b, 25) + k + " <b>" + h + "</b></div>").join("") + "</div>";
    }
    function T(R = e().controlId, F = "") {
      let W = e(), H = R === W.controlId, D = W.d.lesson;
      if (!W.people.includes(R)) return;
      let v = W.personNeeds(R), b = Yt(W, R) || W.site.jobs.some((x) => x.worker === R), k = W.people.map((x) => i("drill:" + x, ot(x, W) + (x === W.controlId ? " · 当前" : ""), R === x ? "good" : "")).join(""), h = Object.entries(ci).map(([x, [E, j]]) => {
        let w = yt(W, x, R), Y = du(W, x, R), U = w >= 5 ? "满级" : W.unavailable(R) ? "失控中" : W.isHome ? !H && !W.atHome(W.personPos(R)) ? "尚未返营" : W.has("shelter") ? D ? "训练中" : b ? "工作中" : v.stamina < Y ? "体力不足" : Math.min(v.hunger, v.thirst) < 18 ? "需补给" : "" : "修避难所" : "请返营", q = x === "medical" && !W.d.sandbox ? "药品额外恢复 5 生命，抑制感染" : j;
        return '<article class="piece">' + At(x, 38) + "<div><b>" + E + " · " + w + "/5</b><small>" + q + "</small></div>" + i("learn:" + R + ":" + x, U || Y + " 体力 · " + (6 + 3 * w) + " 秒", "good", !!U) + "</article>";
      }).join("");
      t("营地训练", f("drill") + '<div class="switcher">' + k + "</div>" + m(R) + o(ot(R, W), "体力 " + pn(v.stamina) + "　饱食 " + pn(v.hunger) + "　水分 " + pn(v.thirst) + "　" + J0(v)) + u(F || (D ? ot(D.id, W) + " · " + Y0(W, D.id) + K0(100 * D.time / D.duration, "#ffcf77") + "关闭面板后继续计时。" : b ? Y0(W, R) : "")) + '<p class="explain">' + (H ? "选择项目后开始训练。移动会中断训练，已消耗的体力不返还。" : "可以为回到营地的空闲居民安排训练，所学专长由本人保留。") + "</p>" + h, "训练场　/　" + ot(R, W), "widePanel");
    }
    let A = (R) => R.d.inside ? "先到室外" : R.d.ride ? "先离开载具" : R.d.swimming ? "先上岸" : "", S = (R, F) => {
      if (F === R.controlId) return '<b class="onDuty">当前操控</b>';
      let W = A(R) || (R.unavailable(F) ? "失控中" : "");
      return i("control:" + F, W || "接管" + ot(F, R), "good", !!W);
    };
    function V() {
      let R = e();
      return "<h3>居民动态</h3>" + R.people.map((F) => '<div class="dutyLine"><b>' + ot(F, R) + "</b><div>" + Y0(R, F) + "<small>生命 " + pn(R.personHp(F)) + "　" + J0(R.personNeeds(F)) + "</small></div>" + S(R, F) + "</div>").join("");
    }
    function $(R = "") {
      let F = e(), W = A(F), H = F.people.map((D) => {
        let v = F.personNeeds(D), b = F.personPos(D), k = D === F.controlId, h = Ur.reduce((w, Y) => Se(b, w) < Se(b, Y) ? w : Y), E = [["生命", F.personHp(D)], ["体力", v.stamina], ["饱食", v.hunger], ["水分", v.thirst], ["压抑", v.stress || 0]].map(([w, Y]) => {
          let U = Fg(w === "压抑" ? 100 - Y : Y);
          return "<div>" + w + ' <b style="color:' + U + '">' + pn(Y) + "</b>" + K0(Y, U) + "</div>";
        }).join(""), j = k ? F.isHome : F.atHome(b);
        return '<article class="crewCard' + (k ? " selected" : "") + '"><div class="dutyLine"><canvas aria-hidden="true" width="110" height="110" data-person="' + D + '"></canvas><div><strong>' + ot(D, F) + "</strong> <span>" + h.name + " · " + pn(b.x) + ", " + pn(b.y) + "</span><small>" + (k ? "" : "自主 · ") + Y0(F, D) + "</small>" + (Zl(F, D) ? i("serum", Zl(F, D), "warn") : "") + "</div>" + S(F, D) + '</div><div class="gauges">' + E + '</div><div class="rations">' + i("give:" + D + ":food", Ze("food", 16) + "给口粮", "", !F.isHome || !j) + i("give:" + D + ":water", Ze("water", 16) + "给饮水", "", !F.isHome || !j) + i("drill:" + D, "属性与训练") + "</div></article>";
      }).join("");
      if (t("营地居民", f("crew") + u(R || (W ? "换人前，请" + W + "。" : "")) + '<p class="explain">换人后，原角色保留背包，自主返营、巡查和工作。压抑积累过久会暂时失控，可回避难所看电视放松。</p>' + H + n(Kl(F, i) + i("camp", "管理营地") + i("close", "继续行动", "good")), ot(F.controlId, F) + "　/　共 " + F.people.length + " 人", "widePanel"), !(typeof document > "u")) for (let D of document.querySelectorAll("#body canvas[data-person]")) {
        let v = D.dataset.person, b = D.getContext("2d");
        b.translate(55, 157), b.scale(3.25, 3.25), ni(b, v, 1.44, 0, false, "", F.personOutfit(v));
      }
    }
    function N(R) {
      let F = e();
      if (!ar(R) && !R?.collapsed) return;
      let W = !!F.d.gone[R.id], H = R.kind === "boat", D = H || R.kind === "car" ? C6(F, R, i) : "", v = F.d.sandbox ? f0(F, R) : "", b = F.d.sandbox && !Si(F, R), k = F.d.sandbox ? p0(F, R, i) : "", h = ut(F, R);
      t(Mt(R), $8(F, R, i) + (v ? "<p><b>" + v + "</b></p>" : "") + (R.collapsed ? n(k) : "<p>" + (h ? "有主住宅，不能占用或拆除。" : R.floors ? R.floors + " 层 · 检查每层房间并清除丧尸后可设为基地。" : "进入内部可搜寻物资。") + "野外寄存物可能丢失，拿走的物资不会再出现。</p>" + (D ? n(D) : "") + n(i("visit:" + R.id, b ? "入口上锁" : h ? "直接闯入" : "进入搜寻", h ? "warn" : D ? "" : "good", b) + k + (F.d.sandbox && !h ? i("scrap:" + R.id, "拆除回收", "warn") : "") + i("outside:" + R.id, H ? F.d.sandbox ? "查看航道" : "检查航线" : W ? "外围已搜过" : "搜集外围物资", "", W))), "半岛探索");
    }
    function O(R, F = "") {
      let W = e(), [H, D] = F.split(":"), v = W.d, b = () => {
        W.started = true, s(0, true);
      };
      if (R === "gear" || R === "locker") g("", R === "locker");
      else if (R === "crew") $();
      else if (R === "control") {
        let k = W.takeControl(H);
        k ? $(k) : (r(), c(), b());
      } else if (R === "drill") T(H || W.controlId);
      else if (R === "learn") {
        let k = N0(W, D, H);
        k ? T(H, k) : (r(), c(), b());
      } else if (R === "give") {
        let k = e6(W, H, D);
        b(), $(k);
      } else if (R === "pack") M();
      else if (["use", "deposit", "provision"].includes(R)) {
        let k = W.pending.length;
        R === "use" ? W.use(F) : R === "deposit" ? W.deposit() : W.provision(), b(), M(W.pending[k]?.text || "物资已更新");
      } else if (R === "wear" || R === "store" || R === "recycle") {
        let k = v.kit.items.find((x) => x.id === H)?.stored, h = C0(W, R, H);
        b(), g(h, k);
      } else if (R === "ammoStore" || R === "ammoTake") {
        let k = O9(W, R === "ammoStore");
        b(), g(k, R === "ammoTake");
      } else if (R === "loot" || R === "sweep") {
        if (W.linkWorld) return I0(W, R === "loot" ? "stashTake" : "stashSweep", F, { cmd: i, wrap: n, show: t, save: s });
        let k = hs(W, H);
        if (!k) return true;
        let h = [];
        if (R === "loot") h.push(zm(W, k, +D));
        else for (let x = k.items.length - 1; x >= 0; x--) h.unshift(zm(W, k, x));
        b(), p(H, [...new Set(h)].join("　"));
      } else if (R === "exit") r(), c(), W.abortAction(), gr(W);
      else if (R === "door") if (v.inside) W.abortAction(), gr(W);
      else {
        let k = Dg(W);
        k ? v.sandbox && (!Si(W, k) || ut(W, k)) ? N(k) : l(k, "enter") : a("附近没有入口，点击建筑可前往");
      }
      else if (R === "visit" || R === "outside") {
        let k = W.byId.get(F);
        ar(k) && l(k, R === "visit" ? "enter" : "auto");
      } else return false;
      return true;
    }
    return { handle: O, place: N, gear: g, pack: M, search: p, attributes: m, nav: f, peopleSummary: V };
  }
  var Vs = (e) => document.getElementById(e), Q0 = (e, t) => e?.querySelector('[data-cmd="' + CSS.escape(t) + '"]:not(:disabled)'), OE = (e, t) => e?.querySelector('[data-cmd^="' + CSS.escape(t) + '"]:not(:disabled)'), $t = (e, t, r, i = null, n = null, o = null) => ({ n: e, title: t, detail: r, button: i, spot: n, tile: o });
  function X0(e) {
    e.d.cityVersion && (e.d.firstSteps = { active: true });
  }
  function Ya(e) {
    return Q0(Vs("hint"), e) || Q0(Vs("indoor"), e) || Q0(Vs("tools"), e);
  }
  var TE = (e, t) => t?.spots.filter((r) => r.type === "bed" || r.type === "sofa").sort((r, i) => (r.type === "sofa") - (i.type === "sofa")).find((r) => !jl(e, r.id)?.why), $g = (e, t) => t?.spots.find((r) => !r.furniture && e.d.containers?.[r.id]?.items.some((i) => i.k === "wood" && e.materialCount("wood") < 3 || i.k === "parts" && e.materialCount("parts") < 1)), Bg = (e) => e?.spots.find((t) => t.furniture && t.type === "cabinet"), x3 = (e) => e.canCraft({ wood: 3, parts: 1 }), CE = "点地面可改道，移动会中断当前动作";
  function NE(e) {
    let t = [];
    for (let [r, i] of e.p.placing.tiles.entries()) if (i) {
      let n = r % 10, o = r / 10 | 0;
      t.push({ x: n, y: o, score: Math.abs(n - 4) + Math.abs(o - 4) + 0.3 * Math.hypot(n - e.p.x, o - e.p.y) });
    }
    return t.sort((r, i) => r.score - i.score)[0];
  }
  function RE(e, t, r, i) {
    let n = (u) => Q0(i, u), o = (u) => OE(i, u), s = () => n("close"), l = o("stashSweep:");
    if (i.classList.contains("stashPanel")) {
      let u = $g(e, t);
      return !Kr(e, t?.id) && !x3(e) && l && (!u || l.dataset.cmd === "stashSweep:" + u.id) ? i.querySelector(".msg") && e.used >= e.capacity ? $t(2, "背包空间不足", "打开背包，腾出空间再来拾取", n("pack") || s()) : $t(2, "把材料装进背包", "点「全部拾取」，留意格数和负重", l) : x3(e) && !Kr(e, t?.id) ? $t(2, "建柜材料已齐", "已备好 3 木材和 1 零件，关闭柜子", s()) : null;
    }
    if (n("claim")) return $t(3, "确认安家", "确认后，这座房子就是你的基地", n("claim"));
    if (n("furnPlace:cabinet") && !Kr(e, t?.id)) return $t(4, "选储物柜", "制作需要 3 木材和 1 零件", n("furnPlace:cabinet"));
    let a = t?.spots.find((u) => u.type === "cabinet" && u.furniture && n("furnView:" + u.id + ":out")), c = a && "furnView:" + a.id + ":";
    if (a && n(c + "out")) {
      if (r.retrieved) return $t(5, "已取回物资", "以后点柜子就能存取，关闭试试休息", s());
      if (r.deposit && r.deposit.id === a.id && a.contents[r.deposit.key] > 0) {
        let g = r.deposit.key, M = n("furnTransfer:" + a.id + ":" + g + ":bagOut");
        return M ? $t(5, "取回一份" + He[g], "点「取 1」，把物资放回背包", M) : n(c + "out").classList.contains("selected") ? $t(5, "已安全存放", "背包装不下时可以留在柜里", s()) : $t(5, "刚存进了柜子", "点「从柜取出」查看刚才存入的物资", n(c + "out"));
      }
      let d = [...i.querySelectorAll('[data-cmd^="furnTransfer:"]:not(:disabled)')].find((g) => /:(bagIn|stockIn)$/.test(g.dataset.cmd));
      if (d) {
        let [, , g, M] = d.dataset.cmd.split(":");
        return $t(5, "试存一份" + He[g], (M === "stockIn" ? "从库存" : "从背包") + "点「存 1」，观察柜内数量", d);
      }
      let f = Object.keys(e.bag).some((g) => e.bag[g] > 0) ? "bag" : "stock", y = n(c + f);
      if (y && !y.classList.contains("selected")) return $t(5, "把物资放进柜子", f === "bag" ? "切换到背包存入" : "切换到库存转存", y);
    }
    return null;
  }
  function jE(e, t, r, i) {
    let n = e.d, o = t?.p;
    if (i.open) return RE(e, t, r, i);
    let s = Rr(e), l = s && s.id === t?.id;
    if (r.slept && r.retrieved || r.retrieved && !o?.rest && l && !t.spots.some((c) => c.type === "bed" || c.type === "sofa")) return { ...$t(6, "安家完成", "你已学会搜寻、安家、建造和存取"), done: true };
    if (n.panic || n.dead || n.ride || n.swimming || n.manualJob || n.entryWork || n.study || n.lesson || n.fishing || n.farmWork) return null;
    if (!t || s && !l) return { ...$t(s ? 4 : 1, s ? "返回自己的基地" : "回出生屋继续", "点带路，途中仍需注意安全"), travel: true };
    if (o.rest) return $t(6, o.rest.active ? o.rest.sleep ? "正在睡觉" : "正在小息" : "走向休息处", "休息能补体力、减压，点起身可以中断");
    if (t.enemies.some((c) => c.hp > 0)) return null;
    if (o.decorWork) return o.decorWork.type === "cabinet" ? $t(4, "正在制作储物柜", "等完工再走动，施工会消耗体力") : null;
    if (o.placing) {
      if (o.placing.type !== "cabinet") return null;
      let c = NE(t);
      return c ? $t(4, "找一块空地", "点金圈摆放，也可以选别的绿色地格", null, null, c) : $t(4, "这里没有合适的位置", "先取消，换一层再试", Ya("furnCancel"));
    }
    if (o.focus) return $t(o.focus === Bg(t)?.id ? 5 : 1, o.path?.length ? "正在走近" : "正在查看", CE);
    if (!Kr(e, t?.id) && !x3(e)) {
      let c = $g(e, t);
      return c ? $t(1, "搜寻" + c.name, "点金圈自动走近，点地面自由移动", null, c) : t.floor > 0 && t.id === n.starterId ? $t(1, "去一楼找材料", "点下楼，出生屋的书桌有建材", Ya("stairs:down")) : t.id !== n.starterId && !s ? { ...$t(1, "回出生屋找材料", "出生屋的书桌有建材"), travel: true } : $t(1, "找齐建柜材料", "还缺 " + Math.max(0, 3 - e.materialCount("wood")) + " 木材、" + Math.max(0, 1 - e.materialCount("parts")) + " 零件，点手记找物资", Ya("notes"));
    }
    if (!s) {
      let c = ps(e);
      if (c.unseen || c.remaining) {
        let u = n.interiors[t.id].floors, d = u.findIndex((y) => !y.seen || y.enemies.some((g) => g.hp > 0)), f = Ya("stairs:" + (d > t.floor ? "up" : "down"));
        return f ? $t(3, "先检查其他楼层", "确认整栋楼安全才能安家", f) : null;
      }
      return $t(3, "把房子设为基地", "点「设为基地」，也可以另找住处", Ya("residence"));
    }
    if (!Kr(e, t?.id)) return $t(4, "亲手造个储物柜", "点「布置家具」，解锁长期存放", Ya("furnMenu"));
    if (!r.retrieved) {
      let c = Bg(t);
      if (c) return $t(5, "打开你的储物柜", "点金圈，试试存入再取回", null, c);
      const locker = t0(e).find((piece) => piece.type === "cabinet");
      if (!locker || M8(e, locker) === t.floor) return null;
      const dir = M8(e, locker) > t.floor ? "up" : "down";
      if (!t.stairs.some((stair) => stair.id === dir)) return null;
      return $t(5, "去存放物资的楼层", "回到储物柜旁练习存取", Ya("stairs:" + dir));
    }
    let a = TE(e, t);
    return a ? $t(6, a.type === "bed" ? "最后，睡一觉" : "最后，坐下小息", "点床睡觉、点沙发小息，遇险会起身", null, a) : null;
  }
  var Vg = '<svg viewBox="0 0 32 36" width="27" height="31" fill="#ffe3a0" stroke="#362815" stroke-linejoin="round" stroke-width="1.6" aria-hidden="true"><path d="M10 17V4a3 3 0 0 1 6 0v9c2-2 5-1 5 2q5-2 5 3c4-1 5 2 4 6l-3 9H12L2 21q-1-5 4-3l4 4z"/><path d="M16 13v6m5-4v5m5-2v4" fill="none"/></svg>';
  function zg() {
    let e = Vs("world"), t = Vs("modal"), r = document.createElement("aside"), i = document.createElementNS("http://www.w3.org/2000/svg", "svg"), n = document.createElement("button"), o = document.createElement("span");
    r.id = "firstSteps", r.setAttribute("aria-live", "polite"), i.id = "stepPath", i.setAttribute("aria-hidden", "true"), i.innerHTML = "<path/><path/>", n.id = "stepPin", n.type = "button", n.innerHTML = "<i></i>" + Vg, o.id = "stepPoint", o.innerHTML = Vg;
    let s, l = "", a = false;
    function c() {
      s && s.classList.remove("lessonTarget"), s = null, n.remove(), i.remove(), o.remove(), r.remove(), l = "", a = false;
    }
    function u(p, m, T) {
      p.style.left = Math.round(m) + "px", p.style.top = Math.round(T) + "px";
    }
    function d(p) {
      if (s !== p) {
        if (s?.classList.remove("lessonTarget"), s = p, !p) return;
        if (p.classList.add("lessonTarget"), t.open) {
          let m = p.getBoundingClientRect(), T = t.querySelector(".dialogTop").getBoundingClientRect();
          (m.top < T.bottom + 4 || m.bottom > t.getBoundingClientRect().bottom - 6) && p.scrollIntoView({ block: "center", behavior: "instant" });
        }
      }
    }
    function f(p, m) {
      return [m.ox + (p.x - p.y) * 32 * m.z, m.oy + (p.x + p.y) * 16 * m.z];
    }
    function y(p, m, T) {
      let A = m.spot || m.tile, [S, V] = f(A, T), $ = m.spot && T.hits.find((v) => !v.badge && v.spot?.id === A.id), N = $ ? $.y - $.h * 0.41 : V, O = S, R = (v, b) => v > 20 && v < innerWidth - 20 && b > 28 && b < innerHeight - 27, F = [...e.querySelectorAll("#indoor,#fieldkit,#tools,#hint,#firstSteps,#joystick,#stock,#time,#rail,.identity,#touch")].map((v) => v.getBoundingClientRect()).filter((v) => v.width && v.height), W = (v, b) => R(v, b) && !F.some((k) => v > k.left - 21 && v < k.right + 21 && b > k.top - 21 && b < k.bottom + 21);
      if (!W(O, N)) {
        let v, b = 1 / 0;
        for (let k = 34; k < innerHeight - 28; k += 24) for (let h = 27; h < innerWidth - 24; h += 24) {
          let x = (h - O) ** 2 + (k - N) ** 2;
          x < b && W(h, k) && (v = [h, k], b = x);
        }
        v && ([O, N] = v);
      }
      let H = [p.p, ...ki(p).route(p.p, A, 1) || [], A].map((v) => f(v, T));
      H.push([S, $ ? $.y - $.h * 0.41 : V], [O, N]);
      let D = "M" + H.map(([v, b]) => Math.round(v) + "," + Math.round(b)).join(" L");
      for (let v of i.children) v.getAttribute("d") !== D && v.setAttribute("d", D);
      n.dataset.cmd = m.spot ? "lessonSpot:" + m.spot.id : "lessonTile:" + A.x + ":" + A.y, n.setAttribute("aria-label", m.title), u(n, O, N), n.isConnected || e.append(i, n), d(n);
    }
    function g() {
      let p = Vs("fieldkit").getBoundingClientRect(), m = Vs("indoor").getBoundingClientRect(), T = innerWidth <= 720, A = innerHeight < 550, S = p.left, V = p.bottom + 12;
      A ? (S = Math.min(innerWidth - 9, Vs("rail").getBoundingClientRect().left - 8) - r.offsetWidth, V = Math.max(55, m.bottom + 6), V + r.offsetHeight > innerHeight - 100 && (V = 64)) : T && (S = (innerWidth - r.offsetWidth) / 2, V = Math.max(p.bottom, m.bottom) + 7), !A && V + r.offsetHeight > innerHeight - 145 && (V = innerHeight - 151 - r.offsetHeight), u(r, Math.max(6, Math.min(S, innerWidth - r.offsetWidth - 6)), V);
    }
    function M(p, m, T) {
      let A = p?.d.firstSteps;
      if (!A?.active || T || p.d.autoSurvive || p.d.dead || p.d.panic || m.peek) {
        a && c();
        return;
      }
      let S = Xe(p), V = jE(p, S, A, t);
      if (!V) {
        a && c();
        return;
      }
      let { done: $, travel: N } = V, O = [V.title, V.detail, V.n, $, N, t.open].join("|");
      if (a = true, O !== l && (l = O, r.innerHTML = '<span class="stepNo"></span><div class="stepWords"><b></b><small></small><div class="stepSegments">' + Array.from({ length: 6 }, (v, b) => '<i class="' + (b < V.n ? "on" : "") + '"></i>').join("") + "</div></div>" + (N && !$ ? '<button type="button" data-cmd="home">带路</button>' : "") + ($ ? '<button type="button" data-cmd="lessonDone">完成</button>' : '<button type="button" data-cmd="lessonSkip" title="跳过指引">跳过</button>'), r.querySelector(".stepNo").textContent = $ ? "✓" : "0" + V.n, r.querySelector("b").textContent = V.title, r.querySelector("small").textContent = V.detail, (t.open ? t.querySelector(".dialogTop") : e).append(r)), t.open || g(), (V.spot || V.tile) && m.roomPick) {
        o.remove(), y(S, V, m.roomPick);
        return;
      }
      n.remove(), i.remove();
      let R = V.button || N && r.querySelector("[data-cmd=home]") || $ && r.querySelector("[data-cmd=lessonDone]") || null;
      if (d(R), !R || $) {
        o.remove();
        return;
      }
      let F = t.open ? t : e;
      o.parentNode !== F && F.append(o);
      let W = R.getBoundingClientRect(), H = F.getBoundingClientRect(), D = W.right + 44 < H.left + F.clientWidth;
      if (!D && W.left < H.left + 44) {
        o.remove();
        return;
      }
      if (W.bottom < H.top || W.top > H.bottom) {
        o.remove();
        return;
      }
      o.className = D ? "pointLeft" : "pointRight", u(o, (D ? W.right + 10 : W.left - 39) - H.left, W.top + W.height / 2 - 14 - H.top + F.scrollTop);
    }
    return { draw: M, reset: c };
  }
  var Ug = (e) => Math.max(0, Math.min(100, Math.round(e))), wu = (e, t = "var(--teal)") => '<i class="range8"><i style="width:' + Ug(e) + "%;background:" + t + '"></i></i>', Zg = { drill: "营地训练", pack: "随身背包", gear: "装备", skills: "人物属性", bags: "更换背包", ground: "地上物品", reserve: "基地库存", profile: "主角身份" }, _E = [["gear", "装备"], ["pack", "背包"], ["skills", "属性"], ["drill", "训练"], ["crew", "居民"]], LE = { gear: "gear", pack: "pack", skills: "skills", drill: "training", crew: "people" }, Yg = (e, t) => '<i class="pips8" role="img" aria-label="' + e + " / " + t + ' 级">' + Array.from({ length: t }, (r, i) => "<i" + (i < e ? ' class="lit8"' : "") + "></i>").join("") + "</i>", qg = ["food", "meds", "water", "grain"], PE = { wood: "建造与生火", parts: "建造、制作与研究", stone: "建材与加固", food: "饱食 +42 · 体力 +32", grain: "饱食 +20 · 体力 +14", water: "水分 +45 · 体力 +26", meds: "恢复生命", fiber: "制作血清与背包", serum: "解除咬伤感染", chip: "精密建造", petrol: "车辆燃料", meat: "可以烹饪", book: "研读解锁建造技术", toy: "陪伴孩子", ammo: "游戏装备消耗品" }, Gg = (e) => Di(e, vn), FE = { main: "主手", off: "副手", body: "上衣", feet: "鞋靴" }, DE = (e) => Qe[e] ? "gear8" : e === "meds" || e === "serum" || e === "fiber" ? "med8" : ["water", "food", "grain", "meat"].includes(e) ? "food8" : "raw8";
  function HE(e, t, r) {
    if (!e) return '<span class="tile8 empty8" aria-hidden="true"></span>';
    let { k: i, n, max: o, hp: s, worn: l } = e, a = Qe[i];
    return '<button class="tile8 ' + DE(i) + (t ? " picked8" : "") + '" data-cmd="' + r + '" title="' + Er(i) + '" aria-label="' + Er(i) + (a ? (l ? " 已穿戴" : "") + " 耐久 " + s : " ×" + n) + '" aria-pressed="' + t + '">' + pa(i, 48) + "<span>" + Er(i) + "</span>" + (l ? '<i class="on8">' + Ze("check", 11) + "</i>" : "") + (a ? wu(100 * s / a.life, s <= a.life * 0.25 ? "#fd9375" : "#99e5c4") : "<strong>×" + n + "</strong>") + "</button>";
  }
  function WE(e, t, r, i, n) {
    let o = t === "reserve", s = t === "ground", l = t === "gear", a = n.cmd, c = Un(e), u = tn[c], d = o ? Object.entries(He).filter(([M]) => e.stock[M] > 0).map(([M]) => ({ k: M, n: e.stock[M], id: M })) : s ? Gg(e) : l ? r.filter((M) => M.item) : r, f = d.find((M) => M.id === i) || (l ? d.find((M) => !M.worn) : d.find((M) => M.k === "food")) || d[0], y = o || s ? d.length : l ? Math.max(6, Math.ceil(d.length / 6) * 6) : Math.max(d.length, e.capacity), g = "";
    if (l ? g += '<div class="rail8"><b>随身装备</b><small>已穿戴的装备会显示勾号</small></div>' : (g += '<div class="packTop8">' + pa(c, 64) + "<div><b>" + u.name + "</b><small>" + e.used + " / " + e.capacity + " 格　·　" + Lr(e.load) + " / " + Lr(e.limit) + " kg</small>" + wu(e.load / e.limit * 100, e.load > e.limit ? "#ff8867" : "#7ccebc") + "</div>" + a("bags", "更换 / 制作", "mini8") + "</div>", g += '<div class="rail8">' + a("pack", "随身", t === "pack" ? "chosen8" : "") + a("ground", "地面 " + Gg(e).length, s ? "chosen8" : "") + (e.vault ? a("reserve", "基地库存", o ? "chosen8" : "") : "") + (e.d.inside && t === "pack" ? a("stashList", At("stash", 20) + "找柜子", "stashLink") : "<small>" + (s ? "一天后消失" : o ? "仅在基地可用" : "点物品查看详情") + "</small>") + "</div>"), !d.length && (s || o)) return g + '<div class="no8">' + Ze(s ? "loc" : "home", 31) + (s ? "附近没有掉落物<br>放下的物品会保留一个游戏日。" : "库存是空的，先把随身物资入库。") + "</div>" + (o ? a("deposit", "物资入库", "good", !As(e)) : "");
    if (g += '<div class="tiles8">' + Array.from({ length: y }, (M, p) => HE(d[p], d[p] === f, "select8:" + t + ":" + (d[p]?.id || ""))).join("") + "</div>", f) {
      let { k: M, n: p, id: m, hp: T, item: A, worn: S, max: V } = f, $ = Qe[M], N = $ ? ($.both ? "双手" : Cc[$.slot]) + " · 耐久 " + T + "/" + $.life + ($.guard ? " · 防御 +" + $.guard + "%" : " · 强度 " + $.power) + ($.effort ? " · 体耗 " + ($.effort > 0 ? "+" : "") + $.effort + "%" : "") : (PE[M] || "") + (V ? " · 每格 " + V : ""), O = "";
      if (s) {
        let R = Math.max(1, Math.ceil((f.expires - e.d.time) * 24 / Je));
        O = a("take8:" + m, "捡回", "good") + (p > 1 ? a("take8:" + m + ":1", "捡 1 件") : "") + "<small>还剩 " + R + " 游戏小时</small>";
      } else if (o) O = a("stock8:" + M, "取 1 份", "good") + (qg.includes(M) ? a("consume8:reserve:" + M, "使用") : "");
      else {
        A && (O += a("equip8:" + t + ":" + m, S ? "卸下" : T ? "装备" : "已损坏", "good", !T)), qg.includes(M) && (O += a("consume8:pack:" + m, { water: "喝水", meds: "治疗" }[M] || "食用", "good")), (M === "serum" || M === "fiber") && (O += a("serum", "血清", "good")), M === "book" && (O += a("fieldbook:research", "研读", "good")), M === "meat" && (O += a("grow", "烹饪", "good")), M === "toy" && (O += a("society", "家庭", "good")), e.d.inside && (O += a("stashList:" + (A?.id || M), At("stash", 19) + "存放", "stashLink"));
        let R = "discard8:" + t + ":" + m;
        O += (p > 1 ? a(R + ":1", "丢 1 件", "warn") : "") + a(R, p === 1 ? "丢弃" : "丢整格", "warn");
      }
      g += '<div class="detail8"><div>' + pa(M, 56) + "<div><b>" + Er(M) + ($ ? S ? " · 已穿戴" : "" : " ×" + p) + "</b><small>" + N + "</small></div><strong>" + Lr(Yr(M) * p) + ' kg</strong></div><div class="ops8">' + O + "</div></div>";
    } else g += '<div class="no8">搜寻房间里的柜子，找到装备后在这里穿戴。</div>';
    return e.vault && !s && !l && (g += '<div class="ops8">' + a("provision", "取外出补给") + a("deposit", "物资入库", "", !As(e)) + "</div>"), g;
  }
  function BE(e, t) {
    return '<div class="material8">' + At("stash", 26) + '<div><b>制作材料</b><small>背包与已连通仓库合计可用量 / 所需量</small></div></div><div class="bags8">' + Object.entries(tn).map(([r, i]) => {
      let n = Un(e) === r, o = f1(e, r), s = !o && !e.canCraft(i.cost) ? "制作材料不足" : Bp(e, r), l = Object.entries(i.cost).map(([a, c]) => {
        let u = e.materialCount(a);
        return '<small data-material="' + a + '" class="' + (u < c ? "warn" : "") + '">' + pa(a, 20) + He[a] + " " + u + "/" + c + "</small>";
      }).join("");
      return '<section class="' + (n ? "carried8" : "") + '">' + pa(r, 116) + "<div><b>" + i.name + "</b><strong>" + vl(e, r) + " 格</strong><small>自重 " + Lr(i.mass) + " kg</small></div><div>" + (o ? "<small>" + Ze("check", 16) + (n ? "正在使用" : "已拥有") + "</small>" : l) + "</div>" + t("change8:" + r, n ? "已装备" : o ? "换上" : "制作并换上", s ? "" : "good", !!s) + (s && !n ? '<small class="reason8">' + s + "</small>" : "") + "</section>";
    }).join("") + '</div><div class="foot8">换包会保留物品。搬运专长每升一级增加 2 格。</div>' + t("pack", "返回背包");
  }
  function Kg(e, t) {
    let r = Nc(e, t), i = { strength: "strength", endurance: "endurance", dex: "repair", focus: "aim" };
    return '<div class="props8">' + Object.entries(ea).map(([n, [o, s]]) => '<span title="' + s + '">' + At(i[n], 30) + "<span>" + o + "</span><b>" + r[n] + "</b></span>").join("") + "</div>";
  }
  var yo = (e, t, r, i) => "<span>" + Ze(i, 17) + e + wu(t, r) + "<b>" + Ug(t) + "</b></span>";
  function VE(e, t) {
    let r = e.d, i = [["haul", "搬运", "容量 +2 格", "haul"], ["run", "长跑", "跑步体耗 −2", "endurance"], ["craft", "巧手", "采集用时 −15%", "repair"], ["scout", "勘察", "视野 +1 格", "search"]], n = e.controlId === "bo" && r.creator, o = n ? '<details class="founderBio"><summary><b>' + Object.entries(ji).map(([s, l]) => l[n[s]].name).join(" · ") + "</b><span>" + xo[n.passion] + "训练速度 +35%</span></summary><small>" + Object.entries(ji).map(([s, l]) => l[n[s]].text).join("。") + "。</small></details>" : "";
    return Kg(e, e.controlId) + o + '<div class="vitals8">' + yo("生命", e.hp, "#ff997e", "hp") + yo("体力", r.stamina, "#80d9bb", "energy") + yo("饱食", r.hunger, "#efc572", "hunger") + yo("水分", r.thirst, "#82cef6", "water") + yo("压抑", r.stress, "#d8a6ea", "moon") + yo("气味", r.senses?.[e.controlId]?.grime || 0, "#ccabf6", "alert") + '</div><div class="rail8"><b>生存专长</b><small>可用 ' + e.available + " 点　累计 " + e.points + ' / 12</small></div><div class="ranks8">' + i.map(([s, l, a, c]) => {
      let u = e.rank(s);
      return t("point8:" + s, At(c, 32) + "<span><b>" + l + "</b>" + Yg(u, 3) + "<small>" + a + '</small></span><i aria-label="' + u + ' / 3">' + (u === 3 ? "满" : "＋") + "</i>", "", !e.available || u >= 3);
    }).join("") + '</div><details class="foot8"><summary>如何获得专长点</summary>每存活 1 天、搜集 8 次、营建或修复 5 次、发现 1 份档案或招募 1 人，各得 1 点。</details><div class="rail8"><b>个人技能</b>' + t("drill", "去训练 ›", "link8") + '</div><div class="profs8">' + Object.entries(ci).map(([s, [l]]) => "<span>" + At(s, 21) + l + " <b>" + yt(e, s) + "</b></span>").join("") + "</div>";
  }
  function $E(e, t, r) {
    let i = r === e.controlId, n = e.d.lesson, o = e.personNeeds(r), s = Yt(e, r) || e.site.jobs.some((d) => d.worker === r), l = e.unavailable(r) ? "失控中" : e.isHome ? !i && !e.atHome(e.personPos(r)) ? "尚未返营" : e.has("shelter") ? n ? "训练中" : s ? "工作中" : Math.min(o.hunger, o.thirst) < 18 ? "先补充食物和饮水" : e.danger && !e.d.inside ? "先离开危险区域" : "" : "先修好避难所" : e.d.baseId ? "请先返回基地" : "请先把住所设为基地", a = e.people.map((d) => t("drill:" + d, ot(d, e) + (d === e.controlId ? " · 当前" : ""), r === d ? "chosen8" : "")).join(""), c = Object.entries(ci).map(([d, [f, y]]) => {
      let g = yt(e, d, r), M = du(e, d, r), p = +((6 + 3 * g) / t1(e, r, d)).toFixed(1), m = g >= 5 ? "满级" : l || (o.stamina < M ? "体力不足" : "");
      return '<article class="' + (r === "bo" && e.d.creator?.passion === d ? "favorite8" : "") + '">' + At(d, 38) + "<div><b>" + f + "</b>" + Yg(g, 5) + "<small>" + y + "</small></div><div><small>" + (g === 5 ? "已满级" : M + " 体力 · " + p + " 秒") + "</small>" + t("learn:" + r + ":" + d, g === 5 ? "已满级" : m && !l ? m : "训练", "good", !!m) + "</div></article>";
    }).join(""), u = n ? '<div class="lesson8">' + ot(n.id, e) + "正在训练" + ci[n.k][0] + " · 关闭面板后继续" + wu(100 * n.time / n.duration, "#ffcf77") + "</div>" : "";
    return '<div class="switcher8">' + a + "</div>" + Kg(e, r) + '<div class="drillInfo8">' + (n ? u : l || "选择技能开始训练。" + (i ? "移动会中断训练，消耗的体力不会返还。" : "学到的技能归本人所有。")) + '</div><div class="lessons8">' + c + "</div>";
  }
  function zE(e, t) {
    let r = Lo(e);
    return '<div class="profile8"><b>设置主角身份</b><small>身份会保存在当前世界里。同住后固定身份。</small><div><label>性别<select id="sex8"><option>男</option><option ' + (r.sex === "女" ? "selected" : "") + '>女</option></select></label><label>年龄<input id="age8" type="number" min="18" max="90" step="1" value="' + r.age + '"></label></div><small>年龄范围为 18 至 90 岁。</small><div>' + t("saveIdentity8", "确认身份", "good") + t("skills", "取消") + "</div></div>";
  }
  var qE = `<svg class="shore8" viewBox="0 0 320 300" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="beam8" x2="1" y2="0"><stop stop-color="#fff2bf" stop-opacity=".6"/><stop offset="1" stop-color="#fbd193" stop-opacity="0"/></linearGradient></defs>
 <path fill="#d5dfc5" opacity=".34" d="M0 60l36 2 23-9 31 5 17 8 54 6L0 69Zm197 46 42-9 18 2 27-13 14 7 22 1v12z"/>
 <path fill="none" stroke="#244551" stroke-width="1.75" d="M218 52q7-2 9 5 3-8 10-6M269 36q4-1 6 4 2-6 6-5M254 44q6-2 7 3 2-6 9-5"/>
 <path fill="#4e7975" d="M0 136l27-11 41 21 29-5 65 30 56-22 15-15 36-6 51-15v75H0z"/>
 <path fill="#37595b" d="M0 146l30 9 33-5 43 15 83 6 24-9 32-3 34-21 41-3v57H0z"/>
 <path fill="#193e45" d="M0 169l24-14h30l18 14 33 13h97l52-8 25-15v-9h17v-11h24v57H0zM36 163l7-66h13l7 66zM39 96v-5h20v5zm2-16 8-9 9 9z"/>
 <path fill="#f5d692" d="M44 81h11v10H44zM49 110h3v6h-3zm0 21h3v6h-3zm235 23h4v4h-4zm16-9h8v5h-8z"/>
 <path fill="url(#beam8)" d="M55 81 237 39v85L55 91z"/>
 <path fill="#397977" d="M0 187h320v83H0z"/>
 <path stroke="#aacfb2" opacity=".6" fill="none" stroke-width="2" d="M0 195h99m-83 6h42m124-10h138m-86 11h54m-15 5h37M0 220h64m-53 9h26m152-13h111m-43 9h63m-84 10h44M78 214h26"/>
 <path stroke="#ffce8c" stroke-width="2" d="M220 194h43m-37 4h27m-24 5h18m-5 6h22m-26 5h10"/>
 <path fill="#183b40" d="M0 219h320v4H0zM0 226h320v2H0zM18 206h9v51h-9zm62 8h6v41h-6zm154 0h6v41h-6zm59-8h9v51h-9z"/>
 <path fill="#294442" d="M0 254h320v46H0z"/>
 <path stroke="#132f31" stroke-width="2" fill="none" d="M0 262h320M0 276h320M0 295h320M16 254l-33 46m82-46-23 46m75-46-10 46m94-46 9 46m42-46 23 46m25-46 33 46"/>
 <ellipse fill="#081d24" opacity=".6" cx="160" cy="270" rx="69" ry="11"/>
</svg>`;
  function GE(e, t, r, i, n) {
    let o = Lo(e, n), s = n === "bo" && n === e.controlId && !e.d.society?.families.some((g) => g.parents.includes("bo")), l = t === "gear", a = (g) => {
      let M = i.find((p) => p.worn && Qe[p.k].slot === g);
      return '<button class="worn8" ' + (M ? 'data-cmd="select8:gear:' + M.id + '"' : "disabled") + "><small>" + FE[g] + "</small>" + (M ? pa(M.k, 35) + wu(100 * M.hp / Qe[M.k].life) : "<b>—</b>") + "</button>";
    }, c = Zl(e, e.controlId), u = e.load > e.limit || e.d.stamina < 3, d = ic(e, false) * (e.d.hunger < 8 ? 0.8 : 1) * (u ? 0.6 : 1), f = e.personNeeds(n), y = t === "drill" ? '<div class="vitals8">' + yo("体力", f.stamina, "#80d9bb", "energy") + yo("饱食", f.hunger, "#efc572", "hunger") + yo("水分", f.thirst, "#82cef6", "water") + yo("压抑", f.stress || 0, "#d8a6ea", "moon") + "</div>" : '<div class="metrics8">' + (l ? "防御 <b>" + cu(e) + "%</b><span>体耗 <b>×" + Ei(e).toFixed(2) + "</b></span>" : "步速 <b>" + d.toFixed(1) + ' 格/秒</b><span class="' + (u ? "warn" : "") + '">负重 <b>' + Math.round(e.load / e.limit * 100) + "%</b></span>") + '</div><div class="metrics8">咬破概率 <b>' + Math.round(Yl(e) * 100) + "%</b>" + r("serum", c || "血清 " + e.materialCount("serum"), c ? "warn link8" : "link8") + "</div>";
    return '<section class="figure8"><div class="who8"><b>' + o.name + "</b><span>" + o.sex + " · " + o.age + " 岁</span>" + (s && t !== "profile" && t !== "drill" ? r("profile", "改身份", "link8") : "") + '</div><div class="model8">' + qE + '<canvas id="body8" width="340" height="420" aria-label="' + o.name + '的穿戴形象"></canvas>' + (l ? "<aside>" + a("main") + a("off") + "</aside><aside>" + a("body") + a("feet") + "</aside>" : "") + "</div>" + y + "</section>";
  }
  function UE(e, t, r, i = "", n = "") {
    t === "reserve" && !e.vault && (t = "pack");
    let o = t === "drill" && e.people.includes(i) ? i : e.controlId, s = r.cmd, l = ud(e), a = document.querySelector("dialog.loadout[open]"), c = a?.querySelector('[data-page="' + t + '"]') ? a.scrollTop : 0, u = t === "profile" ? "skills" : t === "gear" || t === "skills" || t === "drill" ? t : "pack", d = t === "drill" ? $E(e, s, o) : t === "bags" ? BE(e, s) : t === "skills" ? VE(e, s) : t === "profile" ? zE(e, s) : WE(e, t, l, i, r), f = '<div class="nav8" data-page="' + t + '">' + _E.map(([p, m]) => s(p, (p === "drill" ? At("training", 20) : Ze(LE[p], 19)) + m, p === u ? "chosen8" : "")).join("") + '</div><div class="sheet8 sheet-' + t + '">' + GE(e, t, s, l, o) + '<section class="content8">' + d + '</section></div><div class="bottom8"><span role="status">' + (n || (t === "gear" ? "穿戴中的装备也占背包格数。" : e.load > e.limit ? "当前超重，移动速度降低。" : t === "pack" ? "地面物品保留一个游戏日。" : t === "drill" ? "每项技能最高 5 级。" : "可随时返回游戏。")) + "</span>" + s("close", "继续探索") + "</div>";
    r.show(Zg[t], f, "雾港　/　时间已暂停", "loadout");
    let y = document.getElementById("body8"), g = e.personOutfit(o);
    Qu(y, o, g);
    let M = y.closest("dialog");
    if (M.scrollTop = c, t === "profile") {
      let p = document.getElementById("sex8"), m = document.getElementById("age8");
      p.onchange = m.oninput = () => Qu(y, e.controlId, { ...g, sex: p.value, age: +m.value || g.age });
    }
  }
  function Jg(e, t, r, i) {
    if (!e.d.cityVersion) return false;
    let [n, o, s] = r.split(":"), l = (c, u, d) => UE(e, c, i, u, d), a = (c, u, d) => {
      i.save(0, true), l(c, u, d);
    };
    if (t === "drill") l("drill", r);
    else if (t === "learn") {
      let c = N0(e, o, n);
      c ? l("drill", n, c) : (i.close(), i.begin(), i.save(0, true));
    } else if (Object.hasOwn(Zg, t)) l(t);
    else if (t === "select8") l(n, o);
    else if (t === "saveIdentity8") {
      let c = ob(e, document.getElementById("sex8").value, document.getElementById("age8").value);
      a(c ? "profile" : "skills", "", c || "身份已更新");
    } else if (t === "change8") a("bags", "", U4(e, r));
    else if (t === "equip8") {
      let c = ud(e).find((u) => u.id === o);
      c?.item && a(n, o, C0(e, "wear", c.item.id));
    } else if (t === "discard8") a(n, o, K4(e, o, s ? +s : void 0));
    else if (t === "take8") a("ground", "", J4(e, n, o ? +o : void 0));
    else if (t === "point8") e.train(r) && a("skills", "", "专长已提升");
    else if (t === "stock8" && e.vault && Object.hasOwn(He, r)) {
      let c = wt(e, { [r]: 1 });
      a("reserve", r, c || (e.stock[r] && e.trade({ fromLocation: { [r]: 1 } }, "从仓库取出") ? "已放入背包 · " + He[r] : "库存不足"));
    } else if (t === "consume8" || t === "use" || t === "deposit" || t === "provision") {
      let c = e.pending.length;
      t === "deposit" ? e.deposit() : t === "provision" ? e.provision() : t === "use" ? e.use(r) : n === "reserve" && e.vault ? e.use(o, "stock") : e.use(ud(e).find((u) => u.id === o)?.k, "bag"), a(n === "reserve" ? "reserve" : "pack", o, e.pending[c]?.text || "物资已更新");
    } else return false;
    return true;
  }
