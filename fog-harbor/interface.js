  var Ko = (e) => Math.floor(e / Je) + " 天 " + Math.floor(e % Je * 24 / Je) + " 时", Qg = "fogport.survival.best";
  function tp(e) {
    if (harborSavesStale()) return 0;
    let t = Tn(e);
    try {
      let r = Number(localStorage.getItem(Qg) || 0);
      t > r ? localStorage.setItem(Qg, String(t)) : t = r;
    } catch {
    }
    return t;
  }
  function Xg(e) {
    let t = e.d, r = Rr(e);
    return r ? Kr(e, r.id) ? ["生存 · " + Ko(Tn(e)), [["开辟菜圃", +e.has("farm"), 1, "build"], ["建造畜栏", +e.has("pen"), 1, "build"], ["招募伙伴", t.rescued, 5, "trackPerson"]]] : ["我的家 · " + Ko(Tn(e)), [["搜集木材", e.materialCount("wood"), 3, "wood"], ["搜集零件", e.materialCount("parts"), 1, "parts"], ["屋内建储物柜", 0, 1, "home"]]] : ["生存 · " + Ko(Tn(e)), [["寻找落脚点", 0, 1, "home"], ["清空楼层后安家", 0, 1, "residence"], ["搜索物资", Math.min(t.gathered, 1), 1, "first"]]];
  }
  function ev(e, t, r) {
    if (t.worksite) return "<b>" + t.name + "</b>" + (t.worksite === "rubble" ? r("threshold:" + t.id, "搜救与清场") : r("siteCheck:" + t.id, "蓝图与复工")) + r("exit", "返回街道");
    let i = e.d, n = Hi(e, t.id), o = i.baseId === t.id || n === e.controlId, s = e.byId.get(t.id), l = t.floors > 1 ? " · " + (t.floor + 1) + "/" + t.floors + "F" : "", a = Qr(s) ? Mt(s) : t.name, c = Ll(t), u = n ? oi(e, t.id).room : i.baseRoom, d = o && c.floor === (u?.floor ?? i.baseFloor ?? 0) && (!u || u.name === c.name), f = n ? El(n, e) + " · " : o ? Dt(e) ? "团队 · " : "家 · " : "", y = t.enemies.filter((g) => g.hp > 0).length;
    return "<b>" + f + a + l + (i.sandbox && c.name !== t.name ? " · " + c.name : "") + "</b>" + (y ? '<strong class="warn">丧尸 ' + y + "</strong>" : "<span>可搜 " + t.spots.filter((g) => !g.furniture && !g.empty).length + "</span>") + t.stairs.map((g) => r("stairs:" + g.id, g.id === "up" ? "↑ 上楼" : "↓ 下楼")).join("") + (t.hatches || []).filter((g) => g.direction === "up").map((g) => r("stairs:" + g.id, "复建楼梯", "good")).join("") + (i.sandbox ? F8(e, t, r) + r("peek", t.service ? "看周边" : "望窗", "peekBtn") : "") + (o && i.sandbox ? r("residence", d ? "基地房间" : "标记房间", "good") : Qr(s) && i.sandbox ? r("residence", ut(e, s) ? "协商搬迁" : n === "legacy" ? "接管住宅" : n ? "查看住宅" : e.core ? e.people.length > 1 && !Dt(e) ? "单独安家" : "查看房屋" : "设为基地", "good") : "") + r("exit", "离开 ×");
  }
  function M3(e, t) {
    let { row: r, show: i, wrap: n, cmd: o } = t, s = e.d;
    i("生存记录", r("本轮生存", Ko(Tn(e))) + r("本机最长", Ko(tp(e))) + r("定居地点", Rr(e) ? Mt(Rr(e)) : "还没安家") + r("建造 / 拆除 / 击倒", s.built + " / " + (s.razed || 0) + " / " + s.repelled) + "<p>队员默认住在团队基地。接管角色后，进入清空的另一栋楼点「单独安家」。每人只保留一个回家地址，按 H 返回当前角色的住处。个人储物与公共仓库分开。</p><p>先检查门窗。丧尸能穿过未锁或破损的入口，安静躲藏会让它们逐渐散去。点「望窗」或按 Z 查看屋外实况，F 出入房屋。</p><p>检查每层并清除屋内丧尸，站在喜欢的房间点「设为基地」。你只能拥有一个基地。搜海港民宅的写字桌，用 3 木材和 1 零件在基地任一楼层建储物柜。低于三成耐久的房屋会加速倒塌。</p><p>轻装跑得快，奔跑比走路响。N 显示声味热图，红色区域最容易引起注意。洗澡可去除气味。受咬破伤后，在倒计时结束前制作并使用血清。</p><p>按 M 探索黑色街区，点居民交谈、交换物品，或按 L 找野生动物。点击丧尸指定目标，空格自动攻击，弹药耗尽后自动改用近击。按 P 暂停，F2 手动保存。</p>" + n((s.cityVersion ? o("fieldbook:guide", "新手指引") : "") + o("society", "相遇与家庭", "good") + o("grow", "做饭与农牧") + o("soundMap", "声音与气味") + o("serum", "血清") + o("settings", "设置和存档")), "雾港　/　城市求生");
  }
  function ep(e, t, r, i) {
    let n = e.d, { show: o, cmd: s, row: l, wrap: a, save: c, close: u, begin: d, toast: f, goto: y } = i;
    if (t === "siteClear" && n.inside?.id === r && n.inside.worksite === "rubble") return e.abortAction(), gr(e), ep(e, "scrap", r, i);
    if (y6(e, t, r, i)) return true;
    function g() {
      u(), d(), c(0, true);
    }
    if (t === "rehouse" || t === "rehouseStart") return gm(e, t, r, i);
    if (t === "trimMenu") {
      let M = Xe(e);
      if (!n.sandbox || !M || M.worksite) return f("请在室内查看可拆物件"), true;
      let m = [...M.trims || [], ...M.walls, ...M.spots.filter((T) => !T.furniture), ...M.stairs.filter((T) => T.direction === "up")].map((T) => {
        let A = kd(e, T, true), S = T.type === "partition" ? T.name + " " + (T.x + 1) + " / " + (T.y + 1) : T.name;
        return s("trimPick:" + T.id, S + " · " + (T.empty === false ? "先清空" : Gt(A.items) || "清理"), "", !Mn(e, T));
      });
      return o("拆解 · " + (M.floor + 1) + " 楼", "<p>选择目标后自动靠近，再确认施工。拆下门槛保留通道。清空柜子可拆，装饰物拆下后不会再生。自建房屋自带的配件只清理，不重复返料。</p>" + (m.length ? a(m.join("")) : "<p>本层装饰已清理。</p>") + a((e.d.thresholds?.[M.id] ? s("threshold:" + M.id, "门窗与结构") : "") + s("close", "取消")), "室内改建"), true;
    }
    if (t === "trimPick") {
      let M = Ro(e, r);
      return !M || !Mn(e, M) ? (f("物件不可用，请重新查看"), true) : (e.abortAction(), u(), d(), Ht(e, { spot: M.id, cut: true }) || f("无法靠近，请先拆除挡路的物品"), true);
    }
    if (t === "starterDesk") {
      let M = Xe(e), p = M?.spots.find((m) => m.index === 1);
      return n.sandbox && M?.id === n.starterId && p && (e.abortAction(), d(), Ht(e, { spot: p.id })), true;
    }
    if (t === "stairs") return e.abortAction(), d(), Ht(e, { spot: r }) || f("没有可通行的楼梯"), true;
    if (t === "residence") {
      let M = e.byId.get(n.inside?.id);
      if (!Qr(M)) {
        let O = Rr(e) || e.byId.get(n.starterId) || e.props.find(Qr);
        return y(O, "enter"), true;
      }
      let p = ps(e, M), m = Hi(e, M.id), T = m === e.controlId, A = m === "legacy" || !!e.core || !!n.packedHomes?.[e.controlId], S = C1(e, M, A), V = Ll(Xe(e)), $ = V.floor + 1 + " 楼 · " + V.name;
      if (ut(e, M)) return gm(e, "rehouse", "", i);
      if (M.id === n.baseId || T) {
        let O = T ? Dt(e).room : n.baseRoom, R = T || e.controlId === hd(e);
        return o(T ? "个人住处" : "团队基地", l("现在位于", $) + l("已标记", (O?.floor ?? n.baseFloor ?? 0) + 1 + " 楼 · " + (O?.name || Mt(M))) + "<p>" + (T ? "家具和寄存品仅供本人使用。搬离后回到团队合住，收起的个人家具可以带到下一处个人住宅。" : "公共仓库与家具由全队共用。队员可在其他房屋单独安家，搬离公共基地需由负责人操作。") + "</p><p>标记房间时家具保留原位。每层都能布置家具，建好一个储物柜后整栋楼都能安全寄存。门窗破损或未锁时，外面的丧尸仍能闯入。</p>" + a(s("furnMenu", "布置家具", "good") + (R ? s("markRoom", "标记当前房间") + s("moveHome", T ? "搬离个人住处" : "搬离团队基地") : "") + s("close", "返回")), "定居 · " + Mt(M)), true;
      }
      let N = A ? "以当前角色单独入住，按 H 将返回这里。团队基地继续运转。私人住宅单独建柜，做东西可直接用家中的存货。" : "屋内已清空。将当前房间标记为团队基地，完好的门窗会自动上锁，破损处需要维修。";
      return o(Mt(M), rs($, "准备定居", e.night) + '<div class="flatReview"><span>已查看楼层 <strong>' + (p.floors - p.unseen) + " / " + p.floors + '</strong></span><span>尚存丧尸 <strong class="' + (p.remaining ? "warn" : "") + '">' + p.remaining + " 只</strong></span></div><p>" + (S || N) + "</p>" + a((S ? "" : s(A ? "claimPrivate" : "claim", A ? m === "legacy" ? "接管遗留住宅" : "确认单独安家" : "确认安家", "good")) + s("close", "继续探索")), "选择住处　/　" + M.x + " , " + M.y), true;
    }
    if (t === "claimPrivate") {
      let M = s6(e);
      return g(), M && f(M), true;
    }
    if (t === "markRoom") {
      let M = i6(e);
      return g(), M && f(M), true;
    }
    if (t === "claim") {
      let M = e.claim();
      return g(), M && f(M), true;
    }
    if (t === "moveHome") {
      let M = p2(e);
      return o("搬离基地", "<p>" + (M || "此处将恢复为普通房屋，失去防止丧尸刷新的保护。收回的家具可带到新家。") + "</p>" + a(s("unclaim", "确认搬离", "warn", !!M) + s("close", "保留")), "房屋管理"), true;
    }
    if (t === "unclaim") {
      let M = l6(e);
      return g(), M && f(M), true;
    }
    if (t === "scrapLimit") {
      let M = r.indexOf(":");
      return n.workLimit = No(e, r.slice(0, M)), ep(e, n.inside ? "scrapSpot" : "scrap", r.slice(M + 1), i);
    }
    if (t === "scrap" || t === "scrapSpot") {
      let M = t === "scrapSpot", p = M ? Ro(e, r) : e.byId.get(r);
      if (!Mn(e, p)) return f("此处不能拆除，基地需先搬离"), true;
      let m = p.type === "hatch", T = kd(e, p, M), A = yt(e, m ? "build" : "salvage"), S = N1(e, p) || (A < T.required ? "拆解等级不足，先拆小物件，每拆 3 件升一级。" : m && !e.canCraft(T.cost) ? "需要木材和零件。" : n.stamina < T.energy ? "需要恢复体力。" : ""), V = p.kind === "file" ? "内容抄录至手记，原件回收为纤维。" : m ? "完成后重新打通上下两层。" : p.changeId ? "封住通往上一层的楼梯。日后可在此用 3 木材、1 零件复建。" : "完工后永久消失，里面没有拿走的物品也会一同失去。";
      return o(m ? "复建楼梯" : "拆除" + (p.changeId ? "上行楼梯" : M ? p.name : Mt(p)), l(m ? "所需材料" : "回收材料", Gt(T.items || T.cost) || "自建房配件只清理，不重复返料") + l("单人耗时和体力", Number(T.seconds.toFixed(1)) + " 秒 · " + T.energy + " 体力") + l(m ? "建造等级" : "拆解等级", A + " 级 · 需要 " + T.required + " 级") + T0(e, s, a, r, m) + '<p class="warn">' + (S || V) + "</p>" + a(s((m ? "restoreStairs:" : M ? "doScrapSpot:" : "doScrap:") + r, m ? "确认复建" : "确认拆除", m ? "good" : "warn", !!S) + s("close", "保留")), m ? "楼梯施工" : "拆解与回收"), true;
    }
    if (t === "doScrapSpot" || t === "doScrap" || t === "restoreStairs") {
      let M = t !== "doScrap";
      if (M && t === "restoreStairs" != (Ro(e, r)?.type === "hatch")) return f("楼梯状态已变化，请重新查看"), true;
      let p = e.dismantle(r, M);
      return g(), p && f(p), true;
    }
    return false;
  }
  var nt = (e) => document.getElementById(e), Kt = nt("modal"), Ki = nt("field"), Su = zg(), Oi = (e) => String(e).replace(/[&<>"']/g, (t) => "&#" + t.charCodeAt(0) + ";"), Pe = (e, t, r = "", i = false) => '<button class="btn ' + r + '" data-cmd="' + e + '" ' + (i ? "disabled" : "") + ">" + t + "</button>", zt = (e, t) => '<div class="line"><span>' + e + "</span><span>" + t + "</span></div>", mt = (e) => '<div class="actions">' + e + "</div>", Ka = (e) => Math.max(0, Math.ceil(e || 0)), ii = (e, t) => {
    e._s !== t && (e.innerHTML = t, e._s = t);
  }, av = [["build", "建造", "B"], ["gear", "装备", "G"], ["pack", "背包", "I"], ["skills", "属性", "K"], ["notes", "手记", "J"], ["map", "地图", "M"]], ZE = av.map(([e, t, r]) => '<button data-cmd="' + e + '" title="' + t + " (" + r + ')"><kbd>' + r + "</kbd>" + Ze(e, 25) + t + "</button>").join("");
  nt("tools").innerHTML = ZE;
  nt("shortcuts").innerHTML = "<div><kbd>W A S D</kbd> 移动　<kbd>Shift</kbd> 跑步</div><div><kbd>E</kbd> 交互　<kbd>Space</kbd> 攻击</div><div>左键前往或采集　滚轮缩放</div>";
  nt("touch").innerHTML = Pe("interact", Ze("hand") + "互动") + Pe("push", Ze("shield") + "驱离");
  nt("close").innerHTML = Ze("close", 23);
  var ip = nt("avatar").getContext("2d");
  ip.translate(55, 159);
  ip.scale(3.1, 3.1);
  var tv = "", Jo = "";
  function YE() {
    let e = ne.personOutfit(ne.controlId), t = ne.controlId + JSON.stringify(e);
    tv !== t && (tv = t, ip.clearRect(-20, -55, 42, 60), ni(ip, ne.controlId, 1.44, 0, false, "", e));
  }
  var ne, rt, vi = false, yr = "", Ja = 0, N3 = 3, lv = "", gi = null, Ir = null, Uc = 1, mr = false, qs = matchMedia("(pointer:coarse)").matches, Eu = /* @__PURE__ */ new Set(), Mu = { x: 0, y: 0 }, Au = performance.now(), Cr = true, KE = 0, rp = 0, Zc = false, Gc, A3 = false, Kc = false, Ou = Wg({ get: () => ne, cmd: Pe, show: jt, close: St, wrap: mt, row: zt, save: Wt, goto: bi, toast: vt, begin: () => {
    mr = false, Ti();
  } }), Qt = { goto: bi, cmd: Pe, show: jt, close: St, wrap: mt, row: zt, save: Wt, toast: vt, begin: () => {
    ne.started = true, mr = false, Ti();
  } };
  function np(e) {
    if (!e) return ne.interact(e);
    if (e.collapsed) return Gr("threshold:" + e.id);
    if (ar(e) && !e.base && !Ge[e.kind]) return Ou.place(e);
    ne.interact(e);
  }
  function O3() {
    ne.d.inside && (gr(ne), Ir = null, rt.hover = null);
  }
  var Zi = (e, t = ne?.d.sandbox ?? true, r = !!ne?.d.cityVersion) => {
    try {
      return !!localStorage.getItem((t ? r ? rr : zu : vp) + ":" + e);
    } catch {
      return false;
    }
  };
  function $s(e = 520) {
    if (Zc) try {
      Gc ??= new AudioContext(), Gc.resume();
      let t = Gc.createOscillator(), r = Gc.createGain(), i = Gc.currentTime;
      t.type = "sine", t.frequency.value = e, t.frequency.exponentialRampToValueAtTime(e * 1.25, i + 0.11), r.gain.setValueAtTime(0.035, i), r.gain.exponentialRampToValueAtTime(1e-4, i + 0.17), t.connect(r).connect(Gc.destination), t.start(), t.stop(i + 0.18);
    } catch {
    }
  }
  function vt(e) {
    if (!e) return;
    let t = document.createElement("span");
    t.textContent = e, /^睡醒了|^小息结束/.test(e) && (t.className = "restNote");
    let r = nt("ticker");
    r.append(t), r.children.length > 3 && r.firstChild.remove(), t.onanimationend = () => t.remove();
  }
  function Wt(e = 0, t = false) {
    if (harborSavesStale()) return false;
    if (!(!ne || Bs(ne) || Yi || Kc && e === 0)) return e === 0 && ne.def.saveKey === rr && co() ? false : (ne.d.sandbox && tp(ne), ne.save(e) ? (t || vt(e ? "手动存档已保存" : "进度已保存"), true) : ((!t || !A3) && vt("浏览器存储已满或不可用，当前进度未保存"), A3 = true, false));
  }
  function Xo() {
    sp(), Eu.clear(), Mu = { x: 0, y: 0 }, nt("joystick").firstChild.style.transform = "none";
  }
  function Ti() {
    yr = "", vi = false, gi = null, Ir = null, rt.hover = null, nt("tip").textContent = "", Ki.style.cursor = "default", Cr = true;
  }
  function St() {
    Kt.open && Kt.close(), lv = "", Xo(), Cr = true;
  }
  function jt(e, t, r = "雾港 · 最后电波", i = "") {
    Xo(), rt && Ti(), Kt.className = i, nt("head").textContent = e, nt("kicker").textContent = r, nt("body").innerHTML = t, Kt.open || Kt.showModal(), Kt.scrollTop = 0;
  }
  function cv(e, t = false) {
    Su.reset(), gu(nt("world"), e.d.zoning), Kt.open && St();
    let r = rt?.zoom;
    ne = e, rt = new qc(Ki, ne), r && (rt.zoom = r), Xo(), Ti(), Jo = "", Uc = 1, mr = false, ne.pending = [], rp = 0, t && (Kc = false, ne.started = true, Wt(0, true)), nt("brand").innerHTML = ne.d.sandbox ? "雾港 <b>" + (ne.d.cityVersion ? "城市求生" : "自由生存") + "</b><small>FOG HARBOR</small>" : "雾港 <b>最后电波</b><small>FOG HARBOR</small>", ne.d.dead ? Cu() : (ne.d.fishing || ne.d.study || ne.d.entryWork || ne.d.manualJob || ne.d.farmWork || ne.d.panic || ne.d.crews.length || ne.d.inside?.decorWork || ne.d.inside?.rest || ne.d.lesson || ne.plans.length) && (ne.started = true);
  }
  var Ui = null, Gs = false, Yi = false, Ci = () => !!ne && !Ui && !Yi;
  function op(e = 0) {
    Q9(ne, { show: jt, cmd: Pe, wrap: mt, row: zt, esc: Oi }, !!no(ne), e);
  }
  function dv() {
    if (ne.linkWorld?.locked() || !ne.d.cityVersion || ne.d.dead) return;
    Xo();
    let e = ne;
    return Pg(e, { active: () => Ci() && ne === e, stale: hv, fail: () => {
      Kc = true, jt("恢复进度失败", "<p>原存档已保留，请返回首页重试。</p>" + mt(Pe("lobby9", "返回首页")));
    }, finish(t) {
      t && (ne.pending = [], ne.started = true, Au = performance.now(), Cr = true);
      let r = ne.d.hostReceipt, i = r ? ne.d.awayLog?.findIndex((n) => n.hostReceipt === r) : -1;
      delete ne.d.hostReceipt, delete ne.d.hostNotes, Wt(0, true), i >= 0 && !t?.dead ? op(i) : t && (t.elapsed >= 4 || t.dead) && op();
    } });
  }
  function Yc(e, { resume: t = false, auto: r = false } = {}) {
    if (e.def.saveKey === rr && co()) return j3();
    St(), Ui?.destroy(), Ui = null, Yi = false, Kc = false, Gs = false, cv(e), ne.started = !ne.d.dead, r && fh(ne, true), t ? dv() : Wt(0, true), Au = performance.now(), Cr = true;
  }
  function uv(e) {
    r3({ show: jt, close: St, online: e, hasSave: Zi(0, true, true), begin: (t) => {
      if (e) return a8((i) => {
        let n = new di(i.resume ? 0 : null, true, true, i);
        return i.resume || X0(n), Yc(n, { resume: !!i.resume }), n;
      }, vt, t);
      let r = new di(null, true, true, t);
      t.auto || X0(r), Yc(r, { auto: t.auto });
    } });
  }
  function JE(e) {
    if (!e.d.cityVersion || e.d.harborRevision >= 4) return;
    let t = e.d.harborRevision === 3 ? 4 : e.d.longAwayVersion ? 3 : 2;
    if (!Zi(t, true, true)) try {
      let r = localStorage.getItem(rr + ":0");
      r && localStorage.setItem(rr + ":" + t, r);
    } catch {
      vt("浏览器空间不足，未能创建升级备份");
    }
  }
  function R3() {
    return (Zi(4, true, true) ? Pe("backupV4", "升级前 · 48c56e0") : "") + (Zi(3, true, true) ? Pe("backupV3", "升级前备份") : "") + (Zi(2, true, true) ? Pe("backup9", Zi(3, true, true) ? "更早的升级备份" : "升级前备份") : "");
  }
  function QE(e) {
    let t = e.endsWith("V4") ? 4 : e.endsWith("V3") ? 3 : 2;
    if (e === "backup9" || e === "backupV3" || e === "backupV4") {
      let i = "";
      try {
        i = new Date(JSON.parse(localStorage.getItem(rr + ":" + t)).savedAt).toLocaleString("zh-CN");
      } catch {
      }
      return jt("恢复升级前进度？", "<p>" + Oi(i) + "　·　恢复后将替换当前单机自动档，保留手动档和这份备份。此次不补算离线时间，托管将关闭。</p>" + mt(Pe(t === 4 ? "restoreBackupV4" : t === 3 ? "restoreBackupV3" : "restoreBackup9", "确认恢复", "good") + Pe("backBackup9", "取消")));
    }
    if (e === "backBackup9") return Ui ? St() : ne.d.dead ? Cu() : xu();
    let r;
    try {
      r = new di(t);
    } catch {
      return jt("升级备份无法读取", "<p>原有进度未改变。</p>" + mt(Pe("backBackup9", "返回")));
    }
    r.d.autoSurvive && Do(r), Yc(r);
  }
  function j3() {
    let e = ne?.def.saveKey === rr ? ne : null;
    ig(e, { save: () => e && e === ne && Ci() && Wt(0, true), leave: () => {
      Yi = true, Qo();
    }, recovered: () => {
      Ui?.destroy(), Ui = null, Qo();
    } });
  }
  function Qo(e = false) {
    if (Su.reset(), ne && !Yi && !Kc && ne.d.cityVersion && !Wt(0, true)) return jt("保存失败", "<p>当前进度未能保存，请检查浏览器存储空间。</p>" + mt(Pe("close", "返回")));
    ne && !Yi && !ne.d.cityVersion && Wt(0, true), St(), yc(), gu(nt("world")), ne = null, rt = null, Yi = false, Gs = false;
    let t = co(), r = t || Zi(0, true, true);
    Ui = ug({ hasSave: r, saveLabel: t ? "持续托管 · 取回存档" : r ? "单机自动存档" : "", intro: e, onSelect: (i) => {
      if ((i === "solo" || i === "continue") && co()) return j3();
      if (i === "challenges") return jg({ show: jt, cmd: Pe });
      if (i !== "continue") return uv(i === "online");
      let n;
      try {
        n = new di(0);
      } catch {
        return jt("自动存档暂时无法读取", "<p>旧进度已保留，请返回首页或读取手动档。</p>" + mt(Pe("restore9", "读取手动档", "", !Zi(1, true, true)) + R3() + Pe("close", "返回")));
      }
      JE(n), Yc(n, { resume: true });
    } });
  }
  function fv() {
    Xo(), !(!Ci() || Gs || Dc()) && (Gs = true, Wt(0, true));
  }
  function pv() {
    Au = performance.now(), !(!Gs || !Ci()) && (Gs = false, dv());
  }
  function hv() {
    Ci() && (Yi = true, jt("进度已在另一标签页更新", "<p>这一页停止写入存档，以保留其他页面的进度。</p>" + mt(Pe("lobby9", "返回首页", "good"))));
  }
  function bi(e, t = "auto") {
    if (ne.d.autoSurvive && Do(ne), !e) {
      vt("暂时没有目标");
      return;
    }
    St(), Ti(), mr = false, O3(), e.kind ? ne.interact(e, t, N3) : ne.go(e.x, e.y);
  }
  function mv() {
    return ne.buildings.filter((e) => e.hp < Pt(e.kind, e.level)).sort((e, t) => e.hp / Pt(e.kind, e.level) - t.hp / Pt(t.kind, t.level));
  }
  function XE() {
    let e = ne.d;
    return e.sandbox ? Xg(ne) : !e.gathered || !e.fixed || !e.built ? ["重建防波堤", [["搜集一处物资", +!!e.gathered, 1, "first"], ["修复受损设施", +!!e.fixed, 1, "repair"], ["建造一座新设施", +!!e.built, 1, "build"]]] : e.signal ? e.evacuated ? ["海港重生", [["找齐半岛档案", e.files.length, 7, "trackFile"], ["找到所有幸存者", e.rescued, 3, "trackPerson"], ["完成海港工程", e.projects?.length || 0, 3, "projects"]]] : ["前往三号码头", [["登上应急船", 0, 1, "boat"]]] : ["寻找最后电波", [["收集散落的档案", e.files.length, 5, "trackFile"], ["营救幸存者", e.rescued, 2, "trackPerson"], [ne.has("radio") ? "电台发出信号" : "架设海事电台", 0, 1, "radio"]]];
  }
  function eA() {
    let e = ne.d, t = ne.vault ? ne.stock : ne.bag;
    ii(nt("health"), Ze("hp", 15) + Ka(ne.hp)), ii(nt("energy"), At("endurance", 15) + Math.floor(e.stamina)), ii(nt("heroName"), ot(ne.controlId, ne) + (ne.available ? ' <small style="color:var(--gold)">+' + ne.available + "</small>" : "")), document.querySelector(".hp i").style.width = ne.hp + "%", document.querySelector(".sta i").style.width = e.stamina + "%", ii(nt("condition"), [["hunger", e.hunger], ["water", e.thirst], ["alert", e.infect]].map(([u, d]) => '<span title="' + { hunger: "饱食度", water: "水分", alert: "感染度" }[u] + '">' + Ze(u, 14) + Ka(d) + "%</span>").join("")), ii(nt("stock"), (ne.vault ? "" : "<span>" + Ze("pack", 18) + ne.used + "/" + ne.capacity + "</span>") + ["wood", "stone", "parts", "food", "water", "meds"].map((u) => '<span title="' + He[u] + '">' + Ze(u, 23) + Ka(t[u]) + "</span>").join("")), ii(document.querySelector(".when"), Ze(ne.night ? "moon" : "sun", 22) + "<b>第 " + ne.day + " 天</b><span>" + ne.clock + "</span>"), ii(document.querySelector(".speed"), '<button title="暂停或继续 (P)" data-cmd="pause">' + Ze(mr ? "play" : "pause", 18) + '</button><button data-cmd="speed" title="切换时间速度">' + Uc + "×</button>"), ii(nt("rail"), [["settings", "设置和存档"], [Zc ? "sound" : "mute", "音效"], ["in", "放大"], ["out", "缩小"], ["help", "操作说明"]].map(([u, d]) => '<button class="box" data-cmd="' + u + '" title="' + d + '" aria-label="' + d + '">' + (u === "help" ? "<b>?</b>" : Ze(u === "in" ? "plus" : u === "out" ? "minus" : u)) + "</button>").join("")), YE(), nt("world").classList.toggle("indoors", !!e.inside), ii(nt("fieldkit"), Hg(ne, Pe) + '<div class="kitLine">' + Pe("crew", '<span>换人 <kbd>V</kbd></span><i><em style="width:' + Math.floor(e.stress) + '%"></em></i><span>' + (e.panic ? "失控 " + Ka(e.panic) + "s" : "压抑 " + Math.floor(e.stress)) + "</span>", "switchHero" + (e.stress >= 80 ? " tense" : "")) + '<button id="foldKit" aria-controls="quick" aria-expanded="' + !nt("world").classList.contains("kitClosed") + '" title="展开或收起快捷操作"></button></div><div id="quick"></div><div id="waveKey"></div>'), ii(nt("waveKey"), gy(ne, Pe));
    let r = Xe(ne);
    rt.cutting = vi, (!r || r.enemies?.some((u) => u.hp > 0 && Se(r.p, u) < 1.6) || e.panic) && (rt.peek = false), nt("world").classList.toggle("looking", !!rt.peek), ii(nt("indoor"), r ? ev(ne, r, Pe) : ""), ii(nt("quick"), (e.sandbox ? J8(ne, Pe) + Kl(ne, Pe) + Pe("society", "人际 <kbd>Y</kbd>") : "") + (r && !e.sandbox ? "" : Pe("grow", "农牧 <kbd>L</kbd>") + Pe("cut", "拆解 <kbd>X</kbd>", vi ? "lit" : "") + Pe("noise", "热图 <kbd>N</kbd>", e.showNoise ? "lit" : "")) + (e.cityVersion ? Pe("climate", _c(ne, true), "wx9") + Pe("log9", e.autoSurvive ? "托管中" : "日志", e.autoSurvive ? "lit" : "") + (r ? Pe("fieldbook:guide", "指引") : Pe("fish", "钓鱼")) : "")), nt("world").classList.toggle("noisy", !!e.showNoise), ii(nt("touch"), Pe("interact", Ze("hand") + (r ? "搜寻" : "互动")) + Pe("push", Ze("shield") + (ne.outfit.main === "gun" && e.kit.ammo > 0 ? "射击" : "近击")));
    let [i, n] = XE();
    ii(nt("questBtn"), Ze("target", 18) + i + "<span>" + (e.sandbox ? ne.night ? "入夜" : "白昼" : n.filter((u) => u[1] >= u[2]).length + " / " + n.length) + "</span>"), ii(nt("mission"), n.map(([u, d, f, y]) => '<button data-cmd="' + (d >= f ? "tasks" : y) + '" class="' + (d >= f ? "ok" : "") + '">' + (d >= f ? Ze("check", 14) : "<i></i>") + u + "<strong>" + Math.min(d, f) + "/" + f + "</strong></button>").join("")), ii(nt("zone"), Ze("loc", 15) + (ne.isHome ? e.sandbox ? "我的基地" : "防波堤营地" : dt[e.region]?.district || (e.sandbox && ne.zone === Ur[0] ? "防波堤" : ne.zone.name)) + "　M"), rt.atlas(nt("mini"));
    let o = ne.work ? ne.byId.get(ne.work.id) : ne.follow ? ne.byId.get(ne.follow.id) : ne.nearest(), s = "";
    if (yr) {
      let u = Mt({ kind: yr }), d = gi ? ne.blocked(gi) : "";
      s = (qs && gi ? Pe("commitBuild", d || "确认建造 · " + u, "good", !!d) : "<b>" + u + " · " + (qs ? "点空地预览" : "点击空地放置") + "</b>") + " " + Pe("rotate", "↻ " + Ja * 90 + "° <kbd>Q</kbd>", "rotateBtn") + " " + Pe("cancel", "取消 ×");
    } else ne.work && o ? s = "正在" + ({ repair: "维修", upgrade: "升级", signal: "呼叫", rest: "休整" }[ne.work.op] || "查看") + " · " + Mt(o) : ne.follow && o ? s = Pe("cancel", "正前往 " + Oi(Mt(o)) + "　取消 ×") : ne.danger ? s = Pe("push", "<b>附近有丧尸</b>　空格攻击") : o ? s = Pe("interact", "<kbd>E</kbd> " + (Sr[o.kind]?.[1] || "查看") + " · <b>" + Oi(Mt(o)) + "</b>") : ne.started || (s = "点击空地移动，点击物资自动走近搜集");
    ne.work && o && Sr[o.kind] && (s = "正在" + Sr[o.kind][1] + " · " + Oi(Mt(o))), ne.work?.op === "enter" && (s = "进入 · " + Oi(Mt(o))), ne.work?.op.startsWith("vehicle:") && (s = "正在检查载具…");
    let l = Yt(ne, ne.controlId);
    l && !yr && (s = Pe("inspect:" + l.id, "<b>" + l.status + " · " + Math.floor(l.progress * 100) + "%</b>　" + l.working + " 人在岗" + (l.remaining ? " · 约 " + Ka(l.remaining) + " 秒" : "")) + " " + Pe("release", "离队"));
    let a = N6(ne, Pe);
    if (a && !yr && !l && (s = (e.swimming || e.ride ? "" : s + " ") + a), r) {
      let u = r.enemies.some((d) => d.hp > 0);
      s = (u ? Pe("push", ne.outfit.main === "gun" && e.kit.ammo > 0 ? "射击 · 空格" : "近击 · 空格", "warn") + " " : "") + I3(ne, Pe) + " " + lm(ne, Pe), !u && e.sandbox && r.id === e.starterId && !r.focus && !r.p.placing && !r.p.decorWork && !Kr(ne, r.id) && r.spots.some((d) => d.index === 1 && !d.empty) && (s = Pe("starterDesk", "搜写字桌 · 建柜材料", "good") + " " + (e.time < 90 && e.cityVersion && !ne.core ? Pe("fieldbook:guide", "新手指引 <kbd>J</kbd>") : ne.core ? lm(ne, Pe) : I3(ne, Pe)));
    }
    if (r?.p.rest) {
      let u = r.spots.find((d) => d.id === r.p.rest.spot);
      s = '<span class="restControls">' + Zy(ne, Pe) + " " + Pe("restBox", u?.furniture ? "管理家具" : "查看" + Oi(u?.name || "储物")) + "</span>";
    }
    if (e.study && (s = "<b>" + e.study.label + " · " + Math.floor(e.study.progress * 100) + "%</b> " + Pe("study:stop", "停止研读")), e.drops?.length && !yr && !vi && !rt.peek && !e.manualJob && !e.entryWork && !e.study && !e.ride && !e.swimming && !e.inside?.placing && !e.inside?.decorWork) {
      let u = Di(ne, vn);
      u.length && (s = Pe("ground", "地上物品 · " + u.length + " 堆", "good groundPrompt") + " " + s);
    }
    if (e.entryWork) {
      let u = e.entryWork;
      s = "<b>" + u.label + " · " + (u.working ? Math.floor(100 * u.progress) + "%" : "走近中") + "</b> " + Vm(u) + Pe("cancel", "停止");
    }
    if (e.manualJob) {
      let u = e.manualJob;
      s = "<b>" + u.label + " · " + (u.working ? Math.floor(100 * u.progress) + "%" : "走近中") + "</b> " + Vm(u) + Pe("cancel", "停止");
    }
    if (e.farmWork) {
      let u = e.farmWork;
      s = "<b>" + u.label + " · " + (u.walking ? "走近中" : Math.floor(100 * u.progress) + "%") + "</b> " + Pe("growCancel", "停止");
    }
    if (e.fishing) {
      let u = e.fishing;
      s = "<b>" + u.label + " · " + (u.walking ? "走近中" : Math.floor(u.progress * 100) + "%") + "</b> " + Pe("fishStop", "收竿");
    }
    vi && (s = "<b>" + (r ? "点家具、隔墙、楼梯、地毯或壁饰" : "点要拆除的物件") + "</b> " + (r ? Pe("trimMenu", "本层拆解") : "") + Pe("cancel", "取消 ×")), rt.peek && (s = Pe("peekLeft", "‹") + " <b>" + ["西侧", "北侧", "东侧", "南侧"][rt.peekDir || 0] + "窗外实况</b> " + Pe("peekRight", "›") + " " + Pe("peek", "返回屋内 · Z", "good")), !r && !ne.started && e.sandbox && !yr && !vi && !ne.core && !e.time && (s = Pe("home", "<kbd>H</kbd> 进附近民宅", "good") + " " + Pe("tasks", "生存指南")), e.lesson?.id === ne.controlId && (s = "训练中 · " + ci[e.lesson.k][0] + "　" + Math.ceil(e.lesson.duration - e.lesson.time) + " 秒　移动会中断"), e.panic && (yr && Ti(), s = "<b>" + ot(ne.controlId, ne) + "失控 · " + Ka(e.panic) + " 秒</b> " + (!e.inside && !e.ride && !e.swimming ? Pe("crew", "换人", "good") : "暂时无法操控")), e.autoSurvive && !e.panic && (s = "<b>托管 · " + Oi(e.autoAction || "观察周围") + "</b> " + Pe("auto9", "收回控制", "good")), no(ne) && (s = Pe("linkTrade", o8(ne) || Oi($h(ne) || "联机"), "peer9") + " " + s);
    let c = ne.linkWorld?.assistLabel?.();
    c && (s = Pe("coBuild", c, "good") + " " + s), ii(nt("hint"), s), nt("pauseTag").hidden = !mr || Kt.open;
    for (let u of nt("tools").children) u.classList.toggle("active", u.dataset.cmd === (yr === "repair" ? "repair" : yr ? "build" : ""));
  }
  function yv(e) {
    return ne.d.cityVersion && e === "store" ? "建好家中储物柜后，仓库周边 7 格也能交付物资。" : ne.d.sandbox && e === "farm" ? "亲自种菜、浇水和收获。青菜 28 秒成熟，番茄 48 秒，中途需浇水。" : ne.d.sandbox && e === "kitchen" ? "用木材生火做饭。接入电网后可省下燃料。" : ne.d.sandbox && e === "water" ? "建好储物柜后，每 18 秒收集饮水入库。" : Ge[e][6];
  }
  function S3() {
    let e = [["安家与防守", ["wall", "store", "container", "watch", "crane"]], ["食物与照料", ["farm", "water", "kitchen", "pen", "clinic"]], ["电力与生产", ["solar", "cell", "lamp", "workshop", "radio"]]], t = Gu.filter((c) => !ne.d.sandbox || c !== "radio"), r = [...new Set(t.flatMap((c) => Object.keys(Ge[c][3])))], i = Object.fromEntries(r.map((c) => [c, ne.materialCount(c)])), n = '<div class="supplyRack"><b>可用建材</b>' + r.map((c) => '<span title="' + He[c] + " · 库存 " + Math.max(0, i[c] - (ne.bag[c] || 0)) + " · 随身 " + (ne.bag[c] || 0) + '">' + Ze(c, 24) + He[c] + " <strong>" + i[c] + "</strong></span>").join("") + "</div>";
    function o(c) {
      let [u, d, f, y, , g] = Ge[c], M = ne.d.cityVersion ? Xl(ne, c) : "", p = !ne.d.sandbox && ne.d.files.length < g, m = yv(c), T = Object.entries(y).map(([A, S]) => '<em class="' + (i[A] < S ? "warn" : "") + '" title="' + He[A] + " " + i[A] + " / " + S + '">' + Ze(A, 18) + S + "</em>").join("");
      return '<button class="blueprint' + (M ? " techGate" : "") + '" data-cmd="' + (M ? "fieldbook:research" : "place:" + c) + '" title="' + (M || m) + '" ' + (p ? "disabled" : "") + '><div class="modelView"><small>' + d + "×" + f + '</small><canvas data-kind="' + c + '" width="260" height="160"></canvas></div><div class="planText"><b>' + u + "</b><span>" + (M || (p ? "收集 " + g + " 份档案后解锁" : m.split("。")[0])) + '</span><div class="planCost">' + T + "<em>体力 " + ha(ne, c, "build") + "</em></div></div></button>";
    }
    let s = e.map(([c, u]) => [c, u.filter((d) => t.includes(d))]), l = t.filter((c) => !e.some(([, u]) => u.includes(c)));
    l.length && s.push(["其他设施", l]);
    let a = s.filter(([, c]) => c.length).map(([c, u]) => "<h3>" + c + '</h3><div class="grid">' + u.map(o).join("") + "</div>").join("");
    jt("选择建筑", n + '<p class="supplyNote">已合计随身和附近可取用的库存。按 Q 或点 ↻ 转向，点空地放置。' + (ne.d.sandbox ? "完工时扣除建材。" : "居民会接手施工。") + "</p>" + mt((ne.d.cityVersion ? nl(Pe, "fieldbook:research", "建造研究", "book", "good") : "") + nl(Pe, "cut", "拆解回收 · X", "repair") + nl(Pe, "grow", "农牧与做饭", "grain") + (Rr(ne) ? nl(Pe, "home", "回家布置家具", "home") : "") + (Dt(ne) && ne.core ? Pe("visit:" + ne.core.id, "去团队基地") : "")) + T0(ne, Pe, mt) + a, "营地　/　建造", "catalog");
    for (let c of Kt.querySelectorAll("canvas[data-kind]")) Rg(c, c.dataset.kind);
  }
  function tA(e) {
    let t = e.id, r = ne.d.crews.find((a) => a.id === t), i = e.kind === "container";
    if (r?.entryAid) return zt(r.manualAid ? "施工队" : "房屋协修", r.status + " · " + Math.floor(r.progress * 100) + "%") + mt(Pe(r.manualAid ? "cancel" : "threshold:" + t, r.manualAid ? "停止施工" : "查看工单", "warn"));
    if (r) return zt(r.status, Math.floor(r.progress * 100) + "% · " + r.working + " 人到场" + (r.remaining ? " · 约 " + Ka(r.remaining) + " 秒" : "")) + '<div class="crewTrack"><i style="width:' + r.progress * 100 + '%"></i></div>' + zt("施工队", r.team.map((a) => ot(a, ne)).join("、") || "等待人手") + mt((r.team.includes(ne.controlId) ? Pe("release", "离开施工队") : Pe("join:" + t, "加入施工", "good", r.team.length >= r.count)) + Pe("stopJob:" + t, "取消工程并退料", "warn"));
    let n = i ? "stack" : "upgrade", o = e.level < 3 && e.hp > 0, s = e.hp < Pt(e.kind, e.level), l = (a, c) => Pe(a + ":" + t, c + " · " + S0(e, a) + " 秒　" + Gt(Hm(e, a)), a === "repair" ? "good" : "", a === "stack" && !ne.has("crane"));
    return (s || o ? "<h3>施工人数上限</h3>" + mt([...Array(ne.people.length)].map((a, c) => Pe("headcount:" + (c + 1) + ":" + t, c + 1 + " 人", Math.min(ne.people.length, N3) === c + 1 ? "good" : "")).join("")) + "<p>按空闲人手派工，到场才消耗体力。下方为普通单人用时，熟练工和多人协作更快。</p>" + mt((s ? l("repair", "维修") : "") + (o ? l(n, i ? "加至 " + (e.level + 1) + " 层" : "升级") : "")) + (i && o && !ne.has("crane") ? '<p class="warn">需要先建好或修复港口吊车。</p>' : "") : "") + (e.base ? mt(Pe("moveHome", "搬离基地", "warn")) : mt(Pe("rotate:" + t, "↻ 旋转 90°") + (e.kind === "shelter" ? "" : Pe("remove:" + t, "拆除", "warn"))));
  }
  function Iu(e) {
    if (!e || !e.base && !Ge[e.kind]) return;
    if (e.collapsed) return Gr("threshold:" + e.id);
    let [t, r, i, n, o, s] = e.base ? Ge.shelter : Ge[e.kind], l = e.base ? "你的基地。休整、维修，或在任一楼层布置家具。" : yv(e.kind), a = e.id, c = ne.site.rules.buildings[e.kind].power || {}, u = c.demand ? zt("电力", ne.active(e) ? "已供电 · " + c.demand : "断电 · 需 " + c.demand) : c.generation ? zt("当步发电", ne.night ? c.nightGeneration : c.generation) : "", d = "";
    (e.base || e.kind === "shelter") && (d = Pe("rest:" + a, "休整 · 1 口粮 + 1 饮水")), ["pen", "farm", "kitchen"].includes(e.kind) && (d = Pe("grow:" + a, { pen: "照料牲畜", farm: "种植与采收", kitchen: "亲自做饭" }[e.kind], "good")), e.kind === "radio" && (d = Pe("signal:" + a, ne.signalReason(e) || "发送求救信号", "good", !!ne.signalReason(e)));
    let f = ne.site.jobs.find((g) => g.station === a), y = ne.d.sandbox && e.plan === "self" ? b2(ne, e, Pe, mt) : e.plan ? zt("施工人员", ot(e.worker, ne)) + zt("已完成", Math.floor(e.progress / o * 100) + "%") + mt(Pe("remove:" + a, "取消施工并退回用料", "warn")) : zt("耐久", e.hp + " / " + Pt(e.kind, e.level) + (e.hp <= 0 ? " · 停用" : "")) + u + (c.capacity ? zt("蓄电", (ne.site.power?.charge[a] || 0) + " / " + c.capacity) : "") + (f ? zt("生产中", ot(f.worker, ne) + " · " + f.progress + " / " + ne.site.rules.recipes[f.recipe].work) : "") + (e.base || e.kind === "shelter" ? zt("室内加固", "伤害减免 " + Math.round(Ls(ne) * 100) + "%") : "") + (e.hp > 0 && d ? mt(d) : "") + (ne.d.sandbox ? mt(p0(ne, e, Pe)) : "") + tA(e);
    jt((e.base ? "家 · " + Mt(e) : t) + (e.plan ? " · 施工中" : e.kind === "container" ? " · " + e.level + " 层" : " · Lv." + e.level), "<p>" + l + "</p>" + (e.plan ? "" : mt(Pe("visit:" + e.id, At("door", 23) + (e.base ? "进入基地" : e.kind === "shelter" ? "进入避难所" : "进入搜寻"), "good") + (e.kind === "shelter" || e.base ? Pe("drill", "营地训练") : ""))) + y, "设施管理　/　朝向 " + (e.turn || 0) * 90 + "°　/　" + e.x + " , " + e.y), lv = a;
  }
  function rv() {
    let e = [["haul", "搬运", "背包容量", ne.capacity + " 格", "每级增加 8 格"], ["run", "长跑", "每秒基础体力消耗", 13 - 2 * ne.rank("run") + " 点", "每级少消耗 2 点"], ["craft", "巧手", "采集用时", 100 - 15 * ne.rank("craft") + "%", "每级缩短 15%"], ["scout", "勘察", "地图探索半径", 9 + 2 * ne.rank("scout") + " 格", "每级扩大 2 格"]];
    jt(ot(ne.controlId, ne) + " · 属性与专长", Ou.nav("skills") + Ou.attributes() + "<p>找回一份档案或救出一人可得 1 点。每搜集 8 次、建造或修复 5 次、" + (ne.d.cityVersion ? "存活满一天" : "驱离 10 名丧尸") + "也能各得 1 点，累计上限 12 点。</p>" + e.map(([t, r, i, n, o]) => zt("<b>" + r + " " + ne.rank(t) + "/3</b>", Pe("train:" + t, ne.rank(t) < 3 ? "提升 · 1 点" : "已满级", "good", !ne.available || ne.rank(t) >= 3)) + "<p>" + i + " " + n + "　" + o + "</p>").join("") + mt(Pe("pack", "查看物资") + Pe("close", "继续探索", "good")), "可用 " + ne.available + " 点　/　累计 " + ne.points + " 点");
  }
  function iv() {
    let e = ne.site, t = mv();
    jt(ne.d.sandbox ? Rr(ne) ? (Dt(ne) ? "个人住处 · " : "我的基地 · ") + Mt(Rr(ne)) : "独自生存" : "防波堤营地", (ne.d.sandbox ? mt(Pe("home", Rr(ne) ? "回家" : "去找住处", "good") + (Dt(ne) && ne.core ? Pe("visit:" + ne.core.id, "去团队基地") : "") + Pe("society", "相遇与家庭") + Pe("wildlife", "附近动物") + Pe("grow", "做饭与农牧") + Pe("soundMap", "声味热图") + Pe("cut", "拆解")) + zt("本轮生存", Ko(Tn(ne))) : "") + zt("营地居民", ne.people.length + " 人") + zt("已建成 / 施工中", e.buildings.length + " / " + (ne.plans.length + ne.d.crews.filter((r) => !r.manualAid || r.op !== "build").length)) + zt("连接的负载 / 总蓄电", (e.power?.powered.length || 0) + " / " + Object.values(e.power?.charge || {}).reduce((r, i) => r + i, 0)) + mt(Pe("crew", "居民与补给", "good") + Pe("drill", "营地训练")) + Ou.peopleSummary() + (ne.d.crews.length ? "<h3>施工队</h3>" + ne.d.crews.map((r) => Pe("inspect:" + (ne.byId.has(r.id) ? r.id : ne.d.manualJob?.room || r.id), (ne.byId.has(r.id) ? Mt(ne.byId.get(r.id)) : "室内施工") + " · " + r.status + "　" + Math.floor(r.progress * 100) + "%", "entry")).join("") : "") + "<h3>自动生产</h3><p>居民按各自需求自动补给，日常约每 72 秒消耗一份口粮" + (ne.d.projects?.includes(0) ? "" : "和饮水") + "。断粮会导致居民死亡，只有林岚能靠海边觅食维生。受伤会自动使用库存药品。关闭生产计划后，已有工单会继续完工。</p>" + e.bills.map((r) => zt(He[r.resource] + " · " + (ne.stock[r.resource] || 0) + " / " + id.find((i) => i[0] === r.recipe)[2], Pe("bill:" + r.recipe, r.target ? "已启用" : "已暂停", r.target ? "good" : ""))).join("") + "<h3>设施维护</h3>" + t.slice(0, 10).map((r) => Pe("inspect:" + r.id, Mt(r) + "　" + r.hp + " / " + Pt(r.kind, r.level) + "　查看", "entry")).join("") + (t.length ? "" : "<p>所有建筑状况良好。</p>") + mt(Pe("build", "建造设施") + (ne.d.sandbox ? Pe("tasks", "生存记录") : Pe("projects", "海港工程")) + Pe("history", "营地记录")), "聚落管理");
  }
  function rA() {
    let e = dt[ne.d.region];
    jt(e ? e.name + " · " + e.district : "雾港半岛", (ne.d.cityVersion ? "<p>已完整探索 " + q0(ne).full + " / 64 个区块。黑色区域尚未探索，靠近后逐格揭开。黄点是房屋，青点是商铺，绿色加号是人物，红点是丧尸。点地名可查看目的地。</p>" : "<p>点击地图选定目的地。黄点为房屋，绿色加号为幸存者，红点为附近的丧尸。</p>") + (ne.d.cityVersion ? '<div class="atlasLevels" role="group" aria-label="地图范围">' + [[24, "附近"], [48, "街区"], [96, "全城"]].map(([o, s]) => '<button data-span="' + o + '">' + s + "</button>").join("") + "</div>" : "") + '<canvas id="atlas" width="1280" height="1280" aria-label="探索地图，点击已知建筑或地点前往"></canvas>' + w3(ne.d.zoning) + mt(Pe("home", "营地") + Pe("trackFile", "最近档案") + Pe("trackPerson", "幸存者") + Pe("chip", "旧信号塔") + Pe("boat", "码头") + (ne.d.projects?.includes(1) ? Pe("ferry", "乘船往返", "good") : "")), "探索 · " + ne.visited.size + " / 9216 格", "mapDialog");
    let t = nt("atlas"), r = Kt.querySelectorAll("[data-span]"), i;
    function n(o) {
      i = rt.atlas(t, true, o);
      for (let s of r) s.setAttribute("aria-pressed", Number(s.dataset.span) === o);
    }
    for (let o of r) o.onclick = () => n(Number(o.dataset.span));
    n(ne.d.cityVersion ? 24 : 96), t.onclick = (o) => {
      let s = t.getBoundingClientRect(), l = (o.clientX - s.left) / s.width, a = (o.clientY - s.top) / s.height, c = i.targets.find((g) => l >= g.left && l <= g.right && a >= g.top && a <= g.bottom);
      if (c && !ne.d.ride && !ne.d.swimming) return c.o.base ? Gr("home") : np(c.o);
      let u = (g) => Math.max(0, Math.min(i.span - 1, Math.floor(g * i.span))), d = i.x0 + u(l), f = i.y0 + u(a);
      if (ne.d.cityVersion && !ne.known({ x: d, y: f })) return bi({ x: d, y: f });
      let y = ne.props.find((g) => ne.d.sandbox && ne.known(g) && Qr(g) && Ve({ x: d, y: f }, g) < 1) || ne.props.filter((g) => !g.indoorId && ["file", "survivor", "boat"].includes(g.kind)).find((g) => Ve({ x: d, y: f }, g) < 1.8);
      if (!ne.d.ride && !ne.d.swimming && Qr(y)) return np(y);
      bi(ne.d.ride || ne.d.swimming ? { x: d, y: f } : y || { x: d, y: f });
    };
  }
  function T3(e) {
    let t = mn.map((r, i) => ne.d.files.includes(i) ? Pe("doc:" + i, "0" + (i + 1) + "　" + r.name, "entry") : Pe("find:" + i, "0" + (i + 1) + "　未收集　·　前往搜索", "entry")).join("");
    jt(e != null ? mn[e].name : "海港档案", e != null ? "<p>" + mn[e].body + "</p>" + mt(Pe(ne.d.sandbox ? "fieldbook:files" : "notes", "所有档案") + Pe("close", "继续探索", "good")) : "<p>1 份解锁工坊、仓库和引航灯，2 份解锁医务站与瞭望台，3 份解锁海事电台。</p>" + t, "资料收集　" + ne.d.files.length + " / " + mn.length);
  }
  function iA() {
    let e = ne.d;
    if (e.sandbox) return M3(ne, Qt);
    jt("最后电波", "<p>先修复集水站，建起能维持居民生活的营地。穿过旧城找回广播档案，接通海上的救援频道。</p>" + zt("补给搜集 / 修复 / 建造", e.gathered + " / " + e.fixed + " / " + e.built) + zt("档案收集", e.files.length + " / 7") + zt("营救幸存者", e.rescued + " / 3") + zt("夜间尸潮 / 已驱离", e.waves + " / " + e.repelled) + mt(Pe("trackFile", "追踪档案") + Pe("trackPerson", "寻找幸存者") + Pe("home", "返回营地")) + "<h3>海上救援</h3><p>在旧信号塔或机厂拆取芯片。在光伏板旁建好电台，收集至少 5 份档案并救出 2 人，点击电台发送求救信号，再前往三号码头。完成后可以继续经营半岛。</p>" + mt(Pe("chip", "寻找芯片") + Pe("radio", "海事电台") + Pe("boat", "应急船") + Pe("projects", "海港工程")), "探索与生存");
  }
  var bv = [["净水管网", { stone: 24, parts: 14, wood: 15 }, "water", "至少 2 座集水站。每轮额外生产 4 份饮水，居民饮水改由管网供应。"], ["安全航道", { wood: 32, stone: 14, parts: 22 }, "watch", "至少 2 座瞭望台。往返营地与码头可通过地图快速通行。"], ["半岛电网", { parts: 32, stone: 20, chip: 2 }, "solar", "至少 2 组光伏板。避难所夜间发电提升到 8 格。"]];
  function nv() {
    let e = ne.d;
    jt("重建海港", "<p>开通救援航线后，在营地内提交材料完成永久工程。工程会保留在当前世界中。</p>" + bv.map(([t, r, i, n], o) => "<h3>" + t + "</h3><p>" + n + "</p>" + ((e.projects || []).includes(o) ? "<p>工程已完成</p>" : Pe("project:" + o, "交付 · " + Gt(r), "", !e.evacuated || !ne.isHome || !ne.canPay(r) || ne.buildings.filter((s) => s.kind === i && s.hp > 0).length < 2))).join(""), "长期经营　" + (e.projects?.length || 0) + " / 3");
  }
  function nA() {
    if (ne.d.cityVersion) return Gr("fieldbook:guide");
    if (ne.d.sandbox) return M3(ne, Qt);
    jt("在半岛上生存", "<p><b>共同生活</b>　按 V 换人，其余居民会自行生产、施工和返营。压抑达到 95 并持续 6 秒会失控 12 秒。去避难所休整，或入内布置电视、冰箱、储物柜和防御设施。</p><p><b>工地</b>　按 B 选建筑，Q 旋转。点击已建成的建筑可换方向、维修、升级。工人到场后才开始施工，点击进度可查看人手。</p><p><b>出行</b>　点击营地东面的车查看油量和耐久，搜集补给桶可得到汽油。走入水中持续消耗体力，点「放下折叠艇」即可航行。</p><p><b>初次探索</b>　点「进屋」或按 F 进入附近建筑，点柜子和背包搜寻。按 E 与身边的容器互动，F 回到室外。营地外按 H 可以走回家。</p><p><b>装备和训练</b>　G 查看装备与耐久，T 选择营地课程。背包有格数与负重限制，厚衣防御更高，体力消耗也更快。按 I 吃饭、喝水，恢复施工和探索所需体力。</p><p>用 WASD、方向键或左下摇杆移动。按住 Shift 跑步。点击地面自动寻路，点击树木、石堆、物资箱、旧车和废楼，会走近并搜集。按 E 与身边物件互动。</p><p>按 B 选建筑，再点营地空地施工。绿色可放置，红色有阻挡。点击建筑可维修、拆除或升级。升级增加耐久，集水站、菜圃、仓库和瞭望台还会提升效能。按 R 修复附近受损设施。</p><p>电网沿建筑的共用边连接。白天光伏供电，夜晚依靠蓄电池。停电后生产会暂停。通过营地面板管理居民的生产目标。</p><p>按 M 打开地图，按 H 步行回营。按 I 吃东西、补水或使用药品。空格键推开周围的丧尸。夜间尸群会破坏设施。可以在避难所内休整。</p><p>点击左上角人物头像或按 K 分配专长点。找档案、救人、搜集、营建和守夜都能获得专长点。</p><p>按 P 暂停，Esc 取消操作。单机打开面板会暂停。切换标签页再回来时，按托管设置补算离开期间的进度。自动进度与手动存档各有一份，仅保存在当前浏览器。</p>" + mt(Pe("close", "继续探索", "good")), "操作手册");
  }
  function xu() {
    let e = dt[ne.d.region], t = e ? Oi(e.name) + " · " + Oi(e.district) : "雾港", r = (...a) => nl(Pe, ...a), i = rs(t, "第 " + ne.day + " 天　" + ne.clock, ne.night);
    if (no(ne)) return jt("联机与存档", i + "<h3>" + Ze("people") + Oi($h(ne)) + "</h3><p>靠近同伴可以换物或帮工。自家储物柜可单独授权。</p>" + mt(r("linkTrade", "同行与换物", "people", "good") + r("log9", "生存日志", "notes") + r("climate", "天气", "map")) + "<p>重连时选择同一编号，由房主提供世界进度。访客离线获得的物品不会带回。</p>" + mt(r("lobby9", "保存并返回首页", "home", "good")), "雾港 · 双人同行", "harborOptions");
    let n = ne.d.autoSurvive, o = ne.def.saveKey === rr && !ne.d.dead, s = Kc ? "读取失败 · 已保护" : A3 ? "存储受限" : Zi(0) ? "当前浏览器" : "等待首次行动", l = R3();
    jt("游戏设置", i + '<section class="folioSave"><div class="saveGroup">' + r("save", "手动存档", "save", "good") + r("load", "读取手动档", "clock", "", !Zi(1)) + r("lobby9", "保存并返回首页", "home") + '</div><div class="autoStore">' + Ze("save", 15) + " 自动存档 · " + s + "</div>" + (l ? '<div class="saveHistory">' + l + "</div>" : "") + '</section><div class="pilotCard"><div><strong>' + Ze(n ? "play" : "hand", 20) + (n ? "自主行动中" : "手动控制") + "</strong><p>" + (n ? "角色会自行寻找补给，遇险可能死亡。" : "离线时世界继续运转，人物留在原地。开启托管后会自行求生，也可能死亡。") + "</p></div>" + r("auto9", n ? "收回控制" : "开启托管", n ? "hand" : "play", "pilot") + '</div><nav class="toolShelf">' + r("log9", "生存日志", "notes") + r("climate", "天气与垂钓", "map") + r("help", "操作手册", "book") + (o ? r("watch9", "网页值守", "clock") + r("host9", "持续托管", "camp") : "") + '<a class="btn" href="./editor/" target="_blank" rel="noopener">' + Ze("build", 19) + '<span>聚落编辑器</span></a></nav><footer class="optionFoot">' + r("sound", "音效 " + (Zc ? "开" : "关"), Zc ? "sound" : "mute") + r("resetZoom", "重置视角", "target") + Pe("restart", "重新求生", "warn") + "</footer>", "雾港　/　城市求生", "harborOptions");
  }
  function Cu() {
    if (no(ne)) return jt("本轮生存结束", mt((ne.d.swapReceipts?.length || ne.d.swapPending || ne.d.cabinetPending || ne.d.cabinetReceipt ? Pe("linkTrade", "物资回执") : "") + Pe("log9", "生存日志") + Pe("lobby9", "返回首页", "good")));
    if (ne.d.sandbox) return jt(ne.d.deathCause === "尸变" ? "感染倒计时结束 · 已尸变" : "本轮生存结束", zt("坚持了", Ko(Tn(ne))) + zt("本机最长生存", Ko(tp(ne))) + zt("击倒丧尸 / 建成设施", ne.d.repelled + " / " + ne.d.built) + mt(Pe("lobby9", "首页") + (ne.d.cityVersion ? Pe("log9", "生存日志") : "") + Pe("restart", "重新求生", "good") + Pe("load", "读取手动档", "", !Zi(1)) + (ne.d.cityVersion ? R3() : "")), "雾港 · 生存记录");
    jt("居民找到了你", "<p>幸存者赶来接应。营地、建造和探索记录都保留，回营后记得补充口粮与药品。</p>" + mt(Pe("revive", "回到营地", "good") + Pe("load", "读取手动档", "", !Zi(1))), "救援");
  }
  function Tu() {
    let e = ne.pending.splice(0);
    for (let t of e) t.kind === "search" ? R8(ne, t.id, Qt) || Wa(ne, t.id, Qt) : t.kind === "scrapReady" ? Gr("scrapSpot:" + t.id) : t.kind === "threshold" ? vm(ne, "threshold", t.id, Qt) : t.kind === "meet" ? X1(ne, "talk", t.id, Qt) : t.kind === "strike" ? $s(t.ranged ? 160 : 96) : t.kind === "inspect" ? Iu(ne.byId.get(t.id)) : t.kind === "file" ? ($s(830), T3(t.doc)) : t.kind === "win" ? ($s(990), jt("救援航线开通", "<p>船只在雾中亮起了灯。获救的 " + ne.d.rescued + " 名幸存者把新人带回防波堤，你可以继续搜寻遗失档案、扩建营区，或参与三项海港重建工程。</p>" + mt(Pe("projects", "查看海港工程") + Pe("close", "继续经营", "good")), "最后电波 · 航路重开")) : t.kind === "dead" ? Cu() : (t.where && rt.add(t), t.kind === "pulse" || t.kind === "hurt" ? $s(112) : (t.kind === "build" || t.kind === "gain") && $s(660), (t.text && !t.where || t.kind === "build") && vt(t.text));
    e.length && (Cr = true, e.some((t) => ["build", "gain", "file", "dead", "win", "story"].includes(t.kind)) && Wt(0, true));
  }
  function ku(e) {
    return ne.props.filter((t) => !t.indoorId && ne.known(t) && !t.collapsed && !ne.d.gone[t.id] && e(t)).sort((t, r) => Ve(ne.p, t) - Ve(ne.p, r))[0];
  }
  function _3(e) {
    rt.zoom = Math.max(0.62, Math.min(2.1, e)), Cr = true;
  }
  function ov(e) {
    let t = Di(ne).find((i) => i.id === e);
    if (!t) return;
    if (Di(ne, vn).includes(t)) return Gr("ground");
    ne.abortAction(), mr = false, (ne.d.inside ? Ht(ne, { x: Math.round(t.x), y: Math.round(t.y) }, true) : ne.go(t.x, t.y)) ? Jo = e : vt("无法走到物品旁");
  }
  function Gr(e) {
    if (Dc() || ne && Bs(ne)) return;
    if (!Yi && (Ui || ne?.d.cityVersion && !no(ne)) && ["backup9", "restoreBackup9", "backBackup9", "backupV3", "restoreBackupV3", "backupV4", "restoreBackupV4"].includes(e)) return QE(e);
    if (Ui && e.startsWith("trial:")) {
      let o = e.slice(6);
      return Object.hasOwn(Ds, o) ? r3({ show: jt, close: St, online: false, hasSave: false, challenge: Ds[o].name, begin: (s) => {
        St(), Ui.destroy(), Ui = null, _g(o, s, () => Qo());
      } }) : void 0;
    }
    if (Ui || Yi) {
      if (e === "restore9") try {
        Yc(new di(1));
      } catch {
        St();
      }
      else Yi ? Qo() : e === "close" && St();
      return;
    }
    Jo = "";
    let [t, ...r] = e.split(":"), i = r.join(":"), n = ne.byId.get(i);
    if (ne.linkWorld?.locked() && !["close", "lobby9"].includes(t)) return vt("正在与房主确认物资，请稍候");
    if (Cr = true, t === "lessonSkip" || t === "lessonDone" || t === "lessonStart") {
      if (t === "lessonStart") {
        if (ne.d.autoSurvive) {
          vt("收回控制后再开始实操");
          return;
        }
        X0(ne), St(), Qt.begin();
      } else ne.d.firstSteps && (ne.d.firstSteps.active = false, vt(t === "lessonSkip" ? "已跳过。可在手记的指引页重新开启" : "已安顿好。按 J 查看生存手记"));
      Su.reset(), Wt(0, true);
      return;
    }
    if (t === "lobby9") return Qo();
    if (t === "host9" && ne.def.saveKey === rr && !ne.d.dead) return j3();
    if ((t === "watch9" || t === "watchStart") && ne.def.saveKey === rr && !ne.d.dead) {
      if (t === "watch9") return fg(ne, { show: jt, cmd: Pe, wrap: mt });
      if (!Wt(0, true)) return vt("未能写入本机存档，已取消值守");
      let o = ne;
      return Su.reset(), St(), ne = null, rt = null, pg(o, { resume: (s, l) => {
        Yc(s), l && op();
      }, menu: () => Qo() });
    }
    if (t === "coBuild") return Xo(), St(), ne.started = true, mr = false, ne.linkWorld?.toggleAssist();
    if (t === "linkTrade") return Xo(), ne.d.dead || St(), n8(ne);
    if (t === "log9") return op(Number(i) || 0);
    if (t === "auto9" && !ne.d.dead && !no(ne)) {
      let o = !ne.d.autoSurvive;
      fh(ne, o), Wt(0, true), St(), mr = false, vt(o ? "角色开始自主生存，移动即可收回控制" : "已收回控制");
      return;
    }
    if (no(ne) && ["load", "save", "restart", "confirm"].includes(t)) return xu();
    if (ne.d.autoSurvive && ["door", "exit", "interact", "push", "use", "cancel", "control", "starterDesk", "fieldSearch", "door", "fishCast", "place", "furnPlace", "learn", "study", "stairs", "entry", "scrap", "go", "claim", "home", "stashSearch", "stashWalk", "peek", "rest", "restAt", "furnRest", "join", "vehicle", "cut"].includes(t) && (Do(ne), Wt(0, true)), ["exit", "door", "interact", "push", "stairs"].includes(t) && (ne.started = true), t === "close") {
      if (ne.d.dead) return Cu();
      St();
      return;
    }
    if (ne.d.panic && !["crew", "control", "camp", "settings", "help", "save", "load", "restart", "confirm", "revive", "pause", "speed", "mute", "sound", "in", "out", "resetZoom", "history", "tasks", "notes", "doc"].includes(t)) return vt("暂时失控，请等待恢复或换人");
    if ((ne.d.ride || ne.d.swimming) && ["build", "place", "door", "visit", "ferry", "repair", "upgrade", "stack", "rest", "learn", "interact", "rotate", "join", "remove", "cut", "scrap", "growDo"].includes(t)) return vt("请先安全停靠或上岸");
    if (!(rt.peek && t !== "peekLeft" && t !== "peekRight" && (rt.peek = false, Cr = true, t === "peek" || t === "cancel"))) {
      if (t === "peek" || t === "peekLeft" || t === "peekRight") {
        if (!ne.d.inside || !ne.d.sandbox || ne.d.dead || ne.d.panic) return;
        if (t === "peek") {
          if (Xe(ne)?.enemies.some((o) => o.hp > 0 && Se(ne.d.inside, o) < 1.6)) return vt("先拉开与丧尸的距离");
          ne.abortAction(), Ot(ne), Ti(), St(), rt.peek = true, rt.peekDir = 3, mr = false, ne.started = true;
        } else rt.peekDir = (rt.peekDir + (t === "peekLeft" ? 3 : 1)) % 4;
        return;
      }
      if (t === "lessonSpot" || t === "lessonTile") {
        if (!ne.d.firstSteps?.active || ne.d.autoSurvive || !ne.d.inside || Kt.open) return;
        if (t === "lessonTile") {
          ne.d.inside.placing?.type === "cabinet" && cm(ne, { x: Number(r[0]), y: Number(r[1]) }, Qt);
          return;
        }
        if (jl(ne, i)) return Gr("restAt:" + i);
        Qt.begin(), ne.abortAction(), Ht(ne, { spot: i }) || vt("这里走不过去，换个方向试试");
        return;
      }
      if (t === "restBox") {
        let o = ne.d.inside?.rest?.spot;
        o && (fs(ne), Qt.begin(), Ht(ne, { spot: o }) || vt("无法靠近"));
        return;
      }
      if (t === "restAt" || t === "furnRest") {
        let o = vd(ne, i);
        if (o) {
          vt(o);
          return;
        }
        St(), Qt.begin();
        return;
      }
      if (ne.d.inside?.rest && ["push", "door", "exit", "interact", "cut", "stairs", "learn", "claim", "control", "furnPlace", "furnMove", "stashWalk"].includes(t) && fs(ne), t === "cancel") {
        !yr && !vi && (Xt(ne, ne.controlId), ne.abortAction()), ne.cancelMotion(), Ot(ne), Ti();
        return;
      }
      if (!B9(ne, t, i, Qt) && !(Jg(ne, t, i, Qt) || vy(ne, t, i, Qt) || jb(ne, t, i, Qt)) && !(Ib(ne, t, i, Qt) || Q8(ne, t, i, Qt) || vm(ne, t, i, Qt) || X1(ne, t, i, Qt) || Bb(ne, t, i, Qt))) {
        if (t === "cut") {
          if (ne.d.inside && !ne.d.sandbox) {
            St(), vt("点房里的柜子，在物品列表下方选择拆除。");
            return;
          }
          let o = vi;
          St(), Ti(), vi = !o;
          return;
        }
        if (t.startsWith("stash")) {
          I0(ne, t, i, Qt);
          return;
        }
        if (t.startsWith("grow")) {
          t === "growDo" && ne.abortAction(), z6(ne, t, i, Qt);
          return;
        }
        if (!ep(ne, t, i, Qt)) {
          if (t === "wood" || t === "parts") return bi(ku((o) => (t === "wood" ? ["tree", "crate"] : ["scrap", "crate"]).includes(o.kind)));
          if (t.startsWith("furn")) {
            t !== "furnCancel" && ne.abortAction(), hf(ne, t, i, Qt);
            return;
          }
          if (t === "vehicle") {
            if (r[1]) return bi(ne.byId.get(r.slice(1).join(":")), "vehicle:" + r[0]);
            Xt(ne, ne.controlId), mr = false, Ti(), vt(P1(ne, r[0])), Wt(0, true);
            return;
          }
          if (t === "release") {
            Xt(ne, ne.controlId), St(), Wt(0, true);
            return;
          }
          if (t === "stopJob") {
            Ea(ne, i), St(), Wt(0, true);
            return;
          }
          if (t === "join") {
            let o = I9(ne, i);
            if (o) return vt(o);
            St(), mr = false, Wt(0, true);
            return;
          }
          if (t === "headcount") return N3 = Number(r[0]), Iu(ne.byId.get(r.slice(1).join(":")));
          if (t === "rotate") {
            if (n) {
              let o = ne.rotate(n);
              St(), o ? vt(o) : (vt(Mt(n) + "已转向 " + n.turn * 90 + "°"), Wt(0, true));
            } else yr ? (Ja = (Ja + 1) % 4, gi && (gi = ne.foundation(yr, gi.x + (gi.w - 1 >> 1), gi.y + (gi.h - 1 >> 1), Ja))) : vt("先按 B 选择建筑，或点建筑查看朝向");
            return;
          }
          if (!Ou.handle(t, i)) {
            if (t === "settings") return xu();
            if (t === "help") return nA();
            if (t === "tasks") return iA();
            if (t === "skills") return rv();
            if (t === "train") return ne.train(i) && ($s(670), Wt(0, true)), rv();
            if (t === "notes") return T3();
            if (t === "doc") return T3(Number(i));
            if (t === "map") return rA();
            if (t === "camp") return iv();
            if (t === "workLimit") return ne.d.workLimit = Math.max(1, Math.min(6, Number(i) || 1)), S3();
            if (t === "build") return ne.d.manualJob || ne.d.farmWork || ne.d.fishing || ne.d.entryWork ? vt("请先完成或停止当前工作") : S3();
            if (t === "projects") return nv();
            if (t === "history") return jt("营地记录", ne.d.log.map((o) => zt("<small>" + Oi(o.stamp) + "</small>", Oi(o.text))).join(""), "防波堤");
            if (t === "pause") {
              mr = !mr, ne.started = true;
              return;
            }
            if (t === "speed") {
              Uc = Uc === 1 ? 2 : Uc === 2 ? 4 : 1, mr = false, ne.started = true;
              return;
            }
            if (t === "sound" || t === "mute") {
              Zc = !Zc, $s(), Kt.open && xu();
              return;
            }
            if (t === "in" || t === "out" || t === "resetZoom") {
              _3(t === "resetZoom" ? rt.base : rt.zoom * (t === "in" ? 1.15 : 1 / 1.15)), Kt.open && St();
              return;
            }
            if (t === "save") return St(), Wt(1);
            if (t === "restart" && ne.d.cityVersion) {
              Qo(), Ui && uv(false);
              return;
            }
            if (t === "load" || t === "restart") {
              if (t === "load" && !Zi(1)) {
                vt("没有手动档");
                return;
              }
              return jt(t === "load" ? "读取手动档？" : "开始新营地？", "<p>确认后会替换当前自动进度，手动档保留。</p>" + mt(Pe("confirm:" + t, "确认", "good") + Pe("close", "取消")), "存档管理");
            }
            if (t === "confirm") {
              try {
                cv(new di(i === "load" ? 1 : null, !!ne.d.sandbox, !!ne.d.cityVersion), true), vt("营地已就绪");
              } catch {
                vt("存档读取失败，保留当前进度"), xu();
              }
              return;
            }
            if (t === "revive") {
              St(), ne.revive(), Wt(0, true);
              return;
            }
            if (t === "project") {
              let [o, s, l] = bv[+i], a = ne.d;
              return a.projects ??= [], !a.projects.includes(+i) && a.evacuated && ne.isHome && ne.buildings.filter((c) => c.kind === l && c.hp > 0).length >= 2 && ne.pay(s) && (a.projects.push(+i), +i == 0 && delete ne.site.rules.care.rations.cost.water, +i == 2 && (ne.site.rules.buildings.shelter.power.nightGeneration = 8), ne.log("落成 · " + o), Wt(0, true)), nv();
            }
            if (t === "bill") return ne.setOrder(i, !ne.site.bills.find((o) => o.recipe === i).target), Wt(0, true), iv();
            if (t === "inspect") return Iu(n);
            if (t === "remove" && ne.d.inside) return jt("请先离开建筑", mt(Pe("exit", "离开室内", "good")));
            if (t === "remove" && !n.plan) return Gr("scrap:" + i);
            if (t === "remove") return jt("确认" + (n.plan ? "取消施工" : "拆除") + "？", "<p>" + (n.plan ? "全额退还这份工单的用料。" : "只回收一半初始用料，向下取整。升级投入不返还，拆除后可能影响相邻设备的供电。") + "</p>" + mt(Pe("demolish:" + i, "确认", "warn") + Pe("close", "保留")), "设施管理");
            if (t === "demolish") {
              St(), ne.remove(n), Wt(0, true);
              return;
            }
            if (t === "place") {
              if (ne.d.cityVersion && Xl(ne, i)) return Gr("fieldbook:research");
              O3(), St(), ne.cancelMotion(), Ja = 0, yr = i, Ir = qs ? null : { x: rt.w / 2 + 85, y: rt.h / 2 + 12 }, mr = false, ne.started = true;
              return;
            }
            if (t === "commitBuild" && yr && gi) {
              ne.place(gi) && Ti();
              return;
            }
            if (t === "repair" && !i) {
              let o = mv().filter((s) => Ve(ne.p, s) < 14);
              return o.length ? o.length === 1 ? Iu(o[0]) : jt("选择要维修的设施", "<p>选择设施，再安排施工人数。</p>" + o.map((s) => Pe("inspect:" + s.id, Mt(s) + " · " + s.hp + "/" + Pt(s.kind, s.level) + "　" + S0(s, "repair") + " 秒　" + Gt(qu(s)), "entry")).join(""), "维修") : vt("附近暂时没有受损设施");
            }
            if (["upgrade", "repair", "stack", "signal", "rest"].includes(t)) return bi(n, t);
            if (t === "first") return bi(ku((o) => ["tree", "crate", "scrap", "rock"].includes(o.kind)));
            if (t === "trackFile" || t === "find") return bi(ku((o) => o.kind === "file" && (!i || o.doc === +i)));
            if (t === "trackPerson") return bi(ku((o) => o.kind === "survivor"));
            if (t === "chip") return bi(ku((o) => o.kind === "tower" || o.kind === "factory"));
            if (t === "radio") {
              let o = ne.buildings.find((s) => s.kind === "radio");
              return o ? Iu(o) : S3();
            }
            if (t === "boat") return bi(ne.props.find((o) => o.kind === "boat"));
            if (t === "home") {
              if (!ne.d.sandbox) return bi(qt);
              let o = Rr(ne);
              if (o && ne.d.inside?.id === o.id) {
                St();
                return;
              }
              let s = ne.byId.get(ne.d.starterId), l = o || Qr(s) && s || ne.props.filter((a) => Qr(a) && ne.known(a)).sort((a, c) => Ve(ne.p, a) - Ve(ne.p, c))[0];
              return l ? ne.d.ride || ne.d.swimming ? bi(o ? Dt(ne)?.anchor || ne.home : Ft(l)) : bi(l, "enter") : vt("尚未发现可入住的建筑");
            }
            if (t === "ferry" && ne.d.projects?.includes(1)) {
              O3();
              let o = ne.props.find((s) => s.kind === "boat");
              if (ne.isHome) {
                let s = ne.nav.route(ne.p, o, 1.45);
                if (!s?.length) return vt("码头无法到达");
                ne.cancelMotion(), Object.assign(ne.p, s.at(-1)), ne.location();
              } else if (Ve(ne.p, o) < 4) ne.returnHome();
              else return vt("请先到营地或应急船旁");
              St(), Wt(0, true);
              return;
            }
            if (t === "interact") {
              ne.abortAction(), Ti(), mr = false, ne.d.inside ? o9(ne) : np(ne.nearest());
              return;
            }
            if (t === "push") {
              mr = false, ne.push();
              return;
            }
          }
        }
      }
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("#foldKit")) {
      let r = nt("world").classList.toggle("kitClosed");
      nt("foldKit").setAttribute("aria-expanded", !r), Cr = true;
      return;
    }
    let t = e.target.closest("[data-cmd]")?.dataset.cmd;
    t && (Kt.open && !Kt.contains(e.target) || ($s(360), Gr(t), Ci() && Tu()));
  });
  Kt.oncancel = (e) => {
    e.preventDefault(), Yi ? Qo() : ne?.d.dead ? Cu() : St();
  };
  Kt.addEventListener("click", (e) => {
    if (e.target !== Kt || Yi || ne?.d.dead) return;
    let t = Kt.getBoundingClientRect();
    (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) && St();
  });
  var E3 = { ...Object.fromEntries(av.map(([e, t, r]) => ["Key" + r, e])), KeyH: "home", KeyC: "camp", KeyR: "repair", KeyZ: "peek", KeyY: "society", KeyX: "cut", KeyN: "noise", KeyL: "grow", KeyQ: "rotate", KeyV: "crew", KeyF: "door", KeyG: "gear", KeyT: "drill", KeyK: "skills", KeyP: "pause", Space: "push", KeyE: "interact", F2: "save", F4: "load" }, sv = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "KeyW", "KeyA", "KeyS", "KeyD"];
  addEventListener("keydown", (e) => {
    if (!(!Ci() || ne.linkWorld?.locked() || Bs(ne) || Dc() || nt("linkTradeDialog")?.open || e.metaKey || e.ctrlKey || e.altKey)) {
      if (Kt.open) {
        if (!e.repeat && !e.target.matches("input,select,textarea") && Kt.classList.contains("loadout")) {
          let t = E3[e.code];
          ["pack", "skills", "gear"].includes(t) && (e.preventDefault(), Kt.querySelector('[data-page="' + t + '"]') ? St() : Gr(t));
        }
        return;
      }
      if (e.code === "Escape") {
        Gr("cancel");
        return;
      }
      if (sv.includes(e.code) || e.code === "ShiftLeft" || e.code === "ShiftRight") {
        e.preventDefault(), rt.peek && (rt.peek = false), Eu.add(e.code), sv.includes(e.code) && (ne.started = true, mr = false);
        return;
      }
      E3[e.code] && (e.preventDefault(), e.repeat || (Gr(E3[e.code]), Tu()));
    }
  });
  addEventListener("keyup", (e) => Eu.delete(e.code));
  addEventListener("blur", () => {
    Xo(), Ci() && !Gs && !Dc() && ne.started && Wt(0, true);
  });
  document.addEventListener("visibilitychange", () => {
    document.hidden ? fv() : pv();
  });
  addEventListener("pagehide", fv);
  addEventListener("pageshow", () => {
    document.hidden || pv();
  });
  addEventListener("storage", (e) => {
    Ci() && e.newValue && (e.key === ne.def.saveKey + ":0" || ne.def.saveKey === rr && e.key === rr + ".hosting.v1") && hv();
  });
  var bo = null, zs = null, Hn = /* @__PURE__ */ new Map(), gv = () => {
    let [e, t] = Hn.values();
    return Math.hypot(e.x - t.x, e.y - t.y);
  };
  function sp() {
    bo = null, zs = null, Hn.clear();
  }
  Ki.addEventListener("pointercancel", sp);
  Ki.addEventListener("lostpointercapture", (e) => {
    Hn.has(e.pointerId) && sp();
  });
  Ki.addEventListener("contextmenu", (e) => {
    e.preventDefault(), Gr("cancel");
  });
  Ki.addEventListener("wheel", (e) => {
    !rt || !Ci() || rt.peek || (e.preventDefault(), _3(rt.zoom * Math.exp(-e.deltaY * 12e-4)));
  }, { passive: false });
  Ki.addEventListener("pointerleave", () => {
    rt && !yr && (Ir = null, rt.hover = null, nt("tip").textContent = "");
  });
  Ki.addEventListener("pointermove", (e) => {
    if (Hn.has(e.pointerId) && Hn.set(e.pointerId, { x: e.clientX, y: e.clientY }), zs) {
      Hn.size === 2 && rt && !rt.peek && !ne.d.inside?.placing && _3(zs.zoom * gv() / zs.start);
      return;
    }
    Ir = { x: e.clientX, y: e.clientY }, Cr = true;
  });
  Ki.addEventListener("pointerdown", (e) => {
    if (!(!Ci() || ne.linkWorld?.locked() || Bs(ne) || e.button !== 0)) {
      if (qs = e.pointerType === "touch", qs && (Ki.setPointerCapture(e.pointerId), Hn.set(e.pointerId, { x: e.clientX, y: e.clientY }), Hn.size > 1 || zs)) {
        Hn.size === 2 && (zs = { start: Math.max(8, gv()), zoom: rt.zoom }), Ir = bo = null, rt.hover = null, Cr = true;
        return;
      }
      bo = { x: e.clientX, y: e.clientY, id: e.pointerId }, Ir = bo, Cr = true;
    }
  });
  Ki.addEventListener("pointerup", (e) => {
    if (Hn.delete(e.pointerId), zs) {
      Hn.size || (zs = null), bo = null;
      return;
    }
    if (!Ci() || ne.linkWorld?.locked() || Bs(ne)) {
      bo = null;
      return;
    }
    if (!bo || e.pointerId !== bo.id || e.button !== 0) return;
    let t = bo;
    if (bo = null, Jo = "", Ir = { x: e.clientX, y: e.clientY }, Se(Ir, t) > 16 && !yr) return;
    let r = rt.unproject(Ir.x, Ir.y);
    if (ne.started = true, mr = false, ne.d.autoSurvive && (Do(ne), Wt(0, true)), !ne.d.panic) {
      if (ne.d.inside) {
        if (rt.peek) return;
        let i = Kh(rt, Ir.x, Ir.y);
        if (i.resident && !vi) return X1(ne, "social", i.resident, Qt);
        if (i.parcel && !vi) return ov(i.parcel);
        if (vi) {
          let n = Xe(ne), o = [...n.spots, ...n.walls, ...n.stairs, ...n.trims || []].find((s) => i.spot ? s.id === i.spot : s.x === i.x && s.y === i.y);
          if (!o) return vt("选择家具、柜子、隔墙、楼梯、地毯或壁饰");
          ne.abortAction(), Ti(), Ht(ne, { spot: o.id, cut: true }) || vt("无法靠近，请先拆除挡路的物品");
        } else if (i.enemy) ne.push(i.enemy);
        else if (ne.abortAction(), !cm(ne, i, Qt)) {
          let n = i.spot && jl(ne, i.spot);
          if (n && ne.d.inside.rest?.spot !== i.spot && !n.why) {
            let o = vd(ne, i.spot);
            o && vt(o);
          } else n?.why && vt(n.why), Ht(ne, i);
        }
        Cr = true, Tu();
        return;
      }
      if (vi) {
        let i = rt.pick(Ir.x, Ir.y);
        if (!Mn(ne, i) || !i.id) return vt("点可拆除的物件，已有基地须先搬离");
        Gr("scrap:" + i.id);
        return;
      }
      if (ne.d.ride || ne.d.swimming) {
        ne.go(r.x, r.y), Cr = true;
        return;
      }
      if (yr) {
        let i = ne.foundation(yr, r.x, r.y, Ja);
        if (qs) {
          gi = i, Ir = null, Cr = true;
          return;
        }
        ne.place(i) && (!e.shiftKey || qs) && Ti();
      } else {
        let i = rt.pick(Ir.x, Ir.y);
        i?.parcel ? ov(i.parcel) : i?.wildlife ? Gr("animal:" + i.id) : i?.person ? Gr("crew") : i && i.kind ? np(i) : i && i.hp ? ne.push(i) : ne.go(r.x, r.y);
      }
      Cr = true, Tu();
    }
  });
  nt("joystick").onpointerdown = (e) => {
    nt("joystick").setPointerCapture(e.pointerId), vv(e);
  };
  function vv(e) {
    if (!Ci() || Bs(ne)) return;
    let t = nt("joystick"), r = t.getBoundingClientRect();
    if (!t.hasPointerCapture(e.pointerId)) return;
    let i = e.clientX - r.left - r.width / 2, n = e.clientY - r.top - r.height / 2, o = Math.hypot(i, n) || 1, s = Math.min(32, o);
    Mu = { x: i / o, y: n / o, run: o > 50 }, ne.started = true, mr = false, t.firstChild.style.transform = "translate(" + i / o * s + "px," + n / o * s + "px)";
  }
  nt("joystick").onpointermove = vv;
  nt("joystick").onpointercancel = nt("joystick").onlostpointercapture = Xo;
  function oA() {
    let e = (t, r) => Number(Eu.has(t) || Eu.has(r));
    return { x: Mu.x + e("KeyD", "ArrowRight") - e("KeyA", "ArrowLeft"), y: Mu.y + e("KeyS", "ArrowDown") - e("KeyW", "ArrowUp"), run: Mu.run || e("ShiftLeft", "ShiftRight") };
  }
  function sA() {
    let e = nt("tip");
    if (!Ir || Kt.open) {
      rt.hover = null, e.textContent = "";
      return;
    }
    let { x: t, y: r } = Ir;
    if (ne.d.inside) {
      e.textContent = "", rt.hover = null;
      let n = Kh(rt, t, r);
      Ki.style.cursor = n.enemy ? "crosshair" : n.spot ? "pointer" : "default";
      return;
    }
    if (yr) {
      let n = rt.unproject(t, r);
      gi = ne.foundation(yr, n.x, n.y, Ja);
      return;
    }
    let i = rt.pick(t, r);
    if (rt.hover = i, Ki.style.cursor = i ? "pointer" : "crosshair", !i || qs) {
      e.textContent = "";
      return;
    }
    e.textContent = i.parcel ? "地上物品 · 走近拾回" : i.wildlife ? i.name + " · 野生动物" : i.person ? ot(i.person, ne) + " · 查看与接管" : i.kind ? Mt(i) + (i.plan ? " · 施工中" : Ge[i.kind] ? " · " + i.hp + "/" + Pt(i.kind, i.level) : ne.d.gone[i.id] ? " · 已搜过" : " · " + Sr[i.kind][1]) : "丧尸 · 点击攻击", (i.collapsed || ar(i)) && (e.textContent = Mt(i) + " · " + (f0(ne, i) || "点击查看入口")), vi && i.kind && (e.textContent = "拆除预览 · " + Mt(i)), e.style.left = Math.max(6, Math.min(t + 14, rt.w - e.offsetWidth - 6)) + "px", e.style.top = Math.max(8, r - 45) + "px";
  }
  function C3(e) {
    let t = Math.max(0, Math.min(0.09, (e - Au) / 1e3));
    if (Au = e, !Ci() || Bs(ne) || Dc() || document.hidden || Gs) {
      requestAnimationFrame(C3);
      return;
    }
    no(ne) && Xd(ne);
    let r = !ne.linkWorld?.locked() && !Kt.open && !mr && !nt("linkTradeDialog")?.open;
    if (r && ne.started) {
      let i = t * Uc, n = oA();
      for (; i > 1e-5; ) {
        let o = Math.min(0.03333333333333333, i);
        if (ne.step(o, n), i -= o, ne.d.dead) break;
      }
      Jo && (n.x || n.y || ne.d.dead || ne.d.panic || !Di(ne).some((o) => o.id === Jo) ? Jo = "" : Di(ne, vn).some((o) => o.id === Jo) ? (ne.cancelMotion(), Ot(ne), Gr("ground")) : (ne.d.inside || ne.p).path.length || (Jo = "")), ne.d.time - ne.lastSave >= 15 && Wt(0, true), Tu();
    }
    (r || Cr) && ((Cr || e - rp > 175) && (eA(), rp = e, Cr = false), Ir && sA(), rt.draw(t, gi), KE++, e === rp && Su.draw(ne, rt, vi || yr || !!nt("linkTradeDialog")?.open || ne.linkWorld?.locked())), requestAnimationFrame(C3);
  }
  addEventListener("resize", () => {
    sp(), rt?.resize(), Cr = true, Kt.open && Kt.classList.contains("mapDialog") && Kt.querySelector("[data-span][aria-pressed=true]")?.click();
  });
  Qo(true);
  requestAnimationFrame(C3);
