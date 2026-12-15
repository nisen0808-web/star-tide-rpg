  var $f = class {
    constructor(t, r, { peer: i, send: n, exchangeBusy: o, fail: s }) {
      this.g = t, this.host = r, this.peer = i, this.fail = s, this.exchangeBusy = o, this.write = n, this.out = [], this.in = [], this.peerHomes = /* @__PURE__ */ new Set(), this.secured = /* @__PURE__ */ new Set(), this.boxes = new If(this), this.build = new Rf(this), this.horde = new Lf(this), this.labor = new Bf(this), this.village = new Hf(this);
    }
    status(t, r, i) {
      if (this.remoteRoom && (t.room !== this.remoteRoom || t.floor !== this.remoteFloor) && (this.lastRoom = this.remoteRoom, this.lastFloor = this.remoteFloor), this.remoteRoom = t.room, this.remoteFloor = t.floor, !Array.isArray(r) || r.length > 16 || !r.every((s) => typeof s == "string" && s.length <= 48)) return;
      this.peerHomes = new Set(r.filter((s) => s && !Ut(this.g, s)));
      let n = this.secured, o = new Set(Array.isArray(i) && i.length <= 16 ? i.filter((s) => this.peerHomes.has(s)) : []);
      o.size === n.size && [...o].every((s) => n.has(s)) || (this.secured = o, this.boxes.protectionChanged(n));
    }
    occupied(t) {
      return this.peer()?.room === t;
    }
    get idOffset() {
      return +((this.g.site.sequence + 1) % 2 === 1 !== this.host);
    }
    locked() {
      return !!this.boxes.pending;
    }
    assisting() {
      return !!this.labor.active;
    }
    assistLabel() {
      return this.labor.label();
    }
    toggleAssist() {
      this.labor.toggle();
    }
    lockedSpot(t) {
      return this.build.blockedByWork(t);
    }
    observeBox(t, r) {
      this.boxes.observe(t, r);
    }
    cabinet(...t) {
      this.boxes.act(...t);
    }
    finishJob(t) {
      return this.build.finish(t);
    }
    publishJob(t) {
      this.build.publish(t);
    }
    send(t) {
      return this.closed ? false : !this.out.length && this.write(t) ? true : t.op === "horde" && !t.leaving || this.out.length >= 64 ? false : (this.out.push({ data: t, at: Date.now() }), true);
    }
    receive(t) {
      if (!(!t || typeof t.op != "string" || this.closed)) {
        if (this.g.awayRunning) {
          if (t.op === "horde" && !t.leaving) return;
          if (this.in.length >= 100) return this.fail("同伴离线时间过长。");
          this.in.push(t);
          return;
        }
        t.op === "flat" || t.op === "chest" || t.op === "locals" ? this.village.receive(t) : t.op === "box" ? this.boxes.update(t) : t.op === "boxHello" ? this.boxes.prepare(t) : t.op === "boxReady" ? this.boxes.ready(t) : t.op === "boxRequest" ? this.boxes.request(t) : t.op === "horde" || t.op === "wounds" ? this.horde.receive(t) : t.op === "labor" || t.op === "aid" ? this.labor.receive(t) : this.build.receive(t);
      }
    }
    tick() {
      if (!(this.g.awayRunning || this.closed)) {
        for (let t of this.in.splice(0)) this.receive(t);
        for (; this.out.length && this.write(this.out[0].data); ) this.out.shift();
        if (this.out.length && Date.now() - this.out[0].at > 15e3) return this.fail("世界同步超时。");
        this.boxes.tick(), this.closed || (this.build.tick(), this.horde.tick(), this.labor.tick(), this.village.tick());
      }
    }
    stop() {
      this.closed = true, this.boxes.stop(), this.labor.stop(), this.g.linkWorld === this && delete this.g.linkWorld;
    }
  };
  var X7 = /* @__PURE__ */ new WeakMap(), G7 = /^(?:haven|o\d{1,6}|lot\d{1,6}|shop[0-4]-[01])$/, yM = ["house", "villa", "office", "school", "fuel", "books", "diner", "toys", "market"], Wh = "fogharbor.pair.v9.", bc = /^[a-f0-9]{24}$/, Qd = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (e) => e.toString(16).padStart(2, "0")).join(""), Zf = (e, t, r) => Number.isInteger(e) && e >= t && e <= r, U7 = (e) => Number.isFinite(e) && e >= -1 && e <= 98, zf = (e) => sl(e) + " · " + dt[e].district, Yf = (e) => e === "host" ? "房主" : "同行者", e8 = (e) => Zf(e, 1, 2147483646), vr = null;
  function Vh(e, t = false) {
    let { seed: r, region: i, starterId: n, zoning: o = {}, openingWeather: s } = e || {};
    if (s !== void 0 && !lc(s, i) || !e8(r) || !nd(i) || typeof n != "string" || !G7.test(n) || !o || typeof o != "object" || Array.isArray(o)) return null;
    let l = Object.entries(o), a = ["_terrain", "_roads", "_buildings"];
    if (l.length > 320 + a.filter((c) => Object.hasOwn(o, c)).length || l.some(([c, u]) => c === "_terrain" ? !f4(u) : c === "_roads" ? !D5(u, i) : c === "_buildings" ? !k4(u) : !G7.test(c) || !yM.includes(u))) return null;
    if (t) {
      let c = oa(i, r, o);
      if (c.warning) return null;
      let u = new Set(c.objects.filter((d) => d.kind === "ruin").map((d) => d.id));
      if (l.some(([d]) => !a.includes(d) && !u.has(d)) || !c.homes.some((d) => d.id === n)) return null;
    }
    return { seed: r, region: i, starterId: n, zoning: Object.fromEntries(l), ...s ? { openingWeather: s } : {} };
  }
  var bM = { sex: ["女", "男"], pack: ["sling", "trail", "frame"], body: ["shirt", "jacket", "coat"], feet: ["boots"], off: ["shield"], main: ["club", "pipe", "dagger", "staff", "gun"], hairStyle: Object.keys(hl), hairColor: Object.keys(ns.hairColor), skinTone: Object.keys(ns.skinTone), shirtColor: Object.keys(ns.shirtColor) };
  function t8(e) {
    if (!e || !U7(e.x) || !U7(e.y) || !Number.isFinite(e.facing) || Math.abs(e.facing) > 30 || typeof e.room != "string" || !/^[a-z0-9_:.\-]{0,48}$/i.test(e.room) || !Zf(e.floor, -10, 50)) return null;
    let t = {}, r = e.outfit || {};
    for (let [n, o] of Object.entries(bM)) o.includes(r[n]) && (t[n] = r[n]);
    ss(r.age) && (t.age = r.age);
    let i = e.id === "bo" && os(e.name) ? e.name : "";
    return { x: e.x, y: e.y, facing: e.facing, moving: e.moving === true, dead: e.dead === true, id: ["bo", "lin", "ye", "tao", "xu", "yan"].includes(e.id) ? e.id : "bo", ...i ? { name: i } : {}, outfit: t, room: e.room, floor: e.floor };
  }
  function r8(e) {
    let t = e.d.inside, r = t || e.p, i = e.controlId;
    return t8({ id: i, name: e.d.creator?.name, x: r.x, y: r.y, facing: r.facing ?? 1.2, moving: r.moving, dead: e.d.dead, room: t?.id || "", floor: t?.floor || 0, outfit: e.personOutfit(i) });
  }
  function gM(e, t) {
    return e.room === t.room && e.floor === t.floor;
  }
  function i8(e, t) {
    let r = e.peer;
    if (!r || !e.from) return r;
    let i = Math.min(1, (t - e.seen) / 85);
    return { ...r, x: e.from.x + (r.x - e.from.x) * i, y: e.from.y + (r.y - e.from.y) * i };
  }
  function no(e) {
    return vr?.entering && e?.def?.saveKey === vr.entering.saveKey ? vr.entering : X7.get(e) || null;
  }
  function gc(e) {
    let t = vr, r = t?.peer;
    if (!e || t?.game !== e || !r || r.dead || performance.now() - t.seen > 12e3) return null;
    let i = e.d.inside;
    return r.room !== (i?.id || "") || r.floor !== (i?.floor || 0) ? null : i8(t, performance.now());
  }
  function $h(e) {
    if (!e || vr?.game !== e) return no(e) ? "联机存档 · 离线" : "";
    let t = vr, r = t.peer;
    return t.offline ? t.link.resume ? "联机存档 · 离线" : "同伴离线" : r ? performance.now() - t.seen > 12e3 ? "等待重连" : r.dead ? "同伴遇难" : gc(e) ? "双人同行" : r.room && r.room === e.d.inside?.id ? r.floor > e.d.inside.floor ? "同伴在楼上" : "同伴在楼下" : r.room ? "同伴在室内" : "同伴在街上" : "等待同伴";
  }
  function n8(e, t = {}) {
    !e || e.awayRunning || vr?.game !== e || (t.close?.(), vr.barter.open());
  }
  function o8(e) {
    if (!e || vr?.game !== e) return "";
    let t = vr;
    return t.barter.label() || (t.compatible && gc(e) ? "双人 · 换物" : "");
  }
  function s8(e, t) {
    let r = e.climate;
    e.linkSkyOffset = t.time - e.time;
    let i = Math.floor(7.2 + t.time * 24 / Je + 1e-9);
    (r.stamp !== i || r.startMonth !== t.month) && (r.startMonth = t.month, Object.assign(r, dc(r, i)));
  }
  function vM(e, t, r) {
    if (e.link.role !== "guest" || !t || !Zf(t.month, 1, 12) || !Number.isFinite(t.time) || t.time < 0 || t.time > 1e8) return;
    let i = e.game.d, n = e.sky;
    !i.climate || n && (t.time < n.time || t.month !== n.month || t.time - n.time > 12 + (r - n.advanced) * 0.015) || (e.sky = { time: t.time, month: t.month, at: r, advanced: n?.time === t.time ? n.advanced : r }, s8(i, e.sky));
  }
  function Xd(e) {
    let t = vr, r = performance.now();
    if (!e || e.awayRunning || t?.game !== e || t.offline || r - t.last < 65) return;
    t.last = r, t.sky && r - t.sky.at < 4e3 && s8(e.d, t.sky), t.barter.tick();
    let i = r8(e);
    if (!i) return;
    i.exchange = 1, i.world = 2, i.assisting = !!t.world?.assisting(), i.homes = [e.d.baseId, ...Object.values(e.d.personalHomes || {}).map((o) => o?.id), ...Object.keys(e.d.inheritedHomes || {})].filter(Boolean).slice(0, 16), i.secured = i.homes.filter((o) => Kr(e, o)), t.link.role === "host" && e.d.climate && (i.sky = { time: Math.floor(e.d.time * 4) / 4, month: e.d.climate.startMonth });
    let n = JSON.stringify(i);
    (n !== t.prev || r - t.sent >= 1700) && jn(t, "pos", i) && (t.prev = n, t.sent = r), t.world?.tick();
  }
  function yc() {
    let e = vr;
    e && (vr = null, Jf(e), e.barter?.destroy(), e.unlock?.(), e.panel?.remove());
  }
  var ui = (e, t, r = "") => '<button type="button" class="' + r + '" data-link="' + e + '">' + t + "</button>", zo = ui("back", "‹ 返回联机选项", "lkBack");
  function io(e, t) {
    e.panel.innerHTML = '<div class="lkHead"><div><small>FOG HARBOR　/　02</small><h2>双人联机</h2></div>' + ui("close", "关闭", "lkClose") + '</div><div class="lkBody">' + t + '<div class="lkNote" role="status" aria-live="polite"></div></div>', e.panel.scrollTop = 0;
  }
  function Ns(e, t, r = false) {
    if (!e.panel) return;
    let i = e.panel.querySelector(".lkNote");
    i.textContent = t, i.classList.toggle("bad", r);
  }
  function wM() {
    let e = [];
    try {
      for (let t = 0; t < localStorage.length; t++) {
        let r = localStorage.key(t);
        if (!r?.startsWith(Wh) || !r.endsWith(".info")) continue;
        let i = r.slice(0, -5);
        if (!(!bc.test(i.slice(Wh.length)) || !localStorage.getItem(i + ":0"))) try {
          let { role: n, seed: o, region: s, ts: l, bond: a } = JSON.parse(localStorage.getItem(r));
          ["host", "guest"].includes(n) && nd(s) && e8(o) && Zf(l, 1, 9e15) && e.push({ saveKey: i, role: n, seed: o, region: s, ts: l, resume: true, ...zh(a) ? { bond: a } : {} });
        } catch {
        }
      }
    } catch {
    }
    return e.sort((t, r) => r.ts - t.ts);
  }
  var Kf = (e) => e.world.slice(0, 6).toUpperCase(), zh = (e) => typeof e?.world == "string" && bc.test(e.world) && typeof e.secret == "string" && bc.test(e.secret);
  function kM(e, t) {
    let r = e.history[t];
    if (!zh(r?.bond)) return;
    e.returning = r;
    let i = r.role === "host";
    io(e, zo + '<p class="lkMap"><b>继续联机 · ' + Kf(r.bond) + "</b>" + zf(r.region) + " · " + Yf(r.role) + '</p><p class="lkIntro">两个人分别选择同一编号的联机存档。房主提供街区进度，双方带回上次联机的个人物资。新邀请只能由原同行者接受。</p>' + (i ? "<p>房主离线期间的世界会补算，未托管角色保持原状。请选择连接方式，再把新邀请码发给原同行者。</p>" + ui("relay", "互联网邀请 · 加密中继", "lkMain") + '<div class="lkPair">' + ui("host", "局域网直连", "lkSecondary") + ui("loop", "同电脑跨浏览器", "lkSecondary") + "</div>" + ui("tabs", "同浏览器 · 双标签页", "lkTabs") : "<p>重新加入时，从断线前的背包和位置继续。离线支线的物品不会带回，重新联机成功后会替换这份支线。</p>" + qh("原房主的新邀请码", "accept", "确认继续联机")));
  }
  function Z7(e) {
    Jf(e), e.returning = null, e.history = wM();
    let t = e.history.map(({ ts: r, role: i, region: n, seed: o, bond: s }, l) => '<section class="lkRecord">' + ui("load-" + l, "<span>" + zf(n) + " · " + Yf(i) + "<small>" + new Date(r).toLocaleString("zh-CN", { dateStyle: "short", timeStyle: "short" }) + "　#" + o + "</small></span><span>" + (s && i === "guest" ? "离线支线" : "离线续玩") + "</span>", "lkSlot") + (s ? ui("pair-" + l, "继续联机 · " + Kf(s), "lkSecondary lkReconnect") : "") + "</section>").join("");
    io(e, '<p class="lkMap"><b>' + zf(e.layout.region) + "</b>　#" + e.layout.seed + '<small>加入后使用房主的地图和出生点。双方各用自己的角色，同伴能看到你的角色名和外观。</small></p><div class="lkPair">' + ui("relay", "<b>互联网邀请</b><small>跨网络 · 加密中继</small>", "lkMain") + ui("join", "<b>加入房间</b><small>粘贴对方的邀请码</small>", "lkSecondary") + '</div><div class="lkLocal">' + ui("host", "局域网直连", "lkTabs") + ui("loop", "同电脑 · 跨浏览器", "lkTabs") + "</div>" + ui("tabs", "同浏览器 · 双标签页", "lkTabs") + '<p class="lkIntro">共享街区、昼夜天气、尸群、原有柜子和建筑变化。走到工地旁点「协助建造」一起干活，移动可停止，发起人负责材料与回收。靠近同伴点「双人 · 换物」即可交易。重新联机时，双方在下方选择同一编号。房主保留世界进度，同行者离线支线独立。</p><p class="lkIntro">互联网邀请通过加密中继连接，需双方保持页面开启。局域网直连使用 WebRTC，建议连同一 Wi-Fi。直连代码可能包含网络地址，请仅私下分享。</p>' + (t ? '<details class="lkSaves"><summary>继续联机与离线存档 · ' + e.history.length + "</summary><div>" + t + "</div></details>" : ""));
  }
  function qh(e, t, r) {
    return '<label for="lkIn">' + e + '</label><textarea id="lkIn" spellcheck="false" autocomplete="off" autocapitalize="off" maxlength="32768" placeholder="在这里粘贴完整代码"></textarea>' + ui(t, r, "lkMain");
  }
  function qf(e, t, r, i, n = "") {
    io(e, zo + "<h3>" + t + "</h3><p>" + r + '</p><div class="lkCode"><textarea id="lkOut" spellcheck="false" aria-label="' + t + '" readonly></textarea>' + ui("copy", "复制", "lkSecondary") + "</div>" + n), e.panel.querySelector("#lkOut").value = i;
  }
  async function IM(e) {
    let t = e.panel.querySelector("#lkOut");
    try {
      await navigator.clipboard.writeText(t.value), Ns(e, "已复制，请私下发送给同行者。");
    } catch {
      t.focus(), t.select(), Ns(e, "已选中代码，请手动复制。");
    }
  }
  function a8(e, t = () => {
  }, r = {}) {
    yc();
    let i = { seed: crypto.getRandomValues(new Uint32Array(1))[0] % 2147483646 + 1, region: "nyc", starterId: "haven", zoning: {} }, n = document.createElement("dialog"), o = vr = { start: e, toast: t, layout: Vh({ ...i, ...r }) || i, creator: r?.creator, panel: n };
    n.id = "linkupDialog", n.setAttribute("aria-label", "双人联机"), n.lang = "zh-CN", document.body.append(n), n.oncancel = (s) => {
      s.preventDefault(), yc();
    }, n.onkeydown = (s) => s.stopPropagation(), n.onclick = (s) => {
      let l = s.target.closest("[data-link]")?.dataset.link;
      if (!(!l || vr !== o || !o.panel)) {
        if (l === "close") return yc();
        if (l === "back") return Z7(o);
        if (l === "copy") return IM(o);
        if (l === "join") {
          io(o, zo + "<h3>加入房间</h3><p>直连请把答复码发回房主。互联网或标签页房间只需输入一次邀请码。</p>" + qh("房主的邀请码", "accept", "加入")), n.querySelector("#lkIn").focus();
          return;
        }
        if (l.startsWith("pair-")) return kM(o, Number(l.slice(5)));
        if (l.startsWith("load-")) return Bh(o, o.history[Number(l.slice(5))]);
        if (l === "relay") return Y7(o);
        if (l === "tabs") return K7(o);
        if (l === "host") return Hh(o);
        if (l === "loop") return Hh(o, null, true);
        if (l === "accept" || l === "answer") {
          let a = n.querySelector("#lkIn").value.replace(/\s/g, "");
          if (l === "accept" && /^FH9-R-[0-9a-f]{32}$/i.test(a)) return Y7(o, a.slice(6).toLowerCase());
          if (l === "accept" && a.startsWith("FH9-L-") && bc.test(a.slice(6))) return K7(o, a.slice(6));
          let c = AM(a, l === "accept" ? "O" : "A");
          return c ? l === "answer" ? TM(o, c) : Hh(o, c, c.loop) : Ns(o, "代码不完整或类型不符，请重新复制。", true);
        }
      }
    }, Z7(o), n.showModal();
  }
  globalThis.addEventListener?.("pagehide", yc);
  function l8(e) {
    return navigator.locks ? new Promise((t, r) => {
      navigator.locks.request(e, { ifAvailable: true }, (i) => {
        if (!i) {
          t(null);
          return;
        }
        return new Promise((n) => t(n));
      }).catch(r);
    }) : Promise.resolve(() => {
    });
  }
  function c8(e) {
    let { role: t, seed: r, region: i, bond: n } = e;
    localStorage.setItem(e.saveKey + ".info", JSON.stringify({ role: t, seed: r, region: i, bond: n, ts: Date.now() }));
  }
  async function Bh(e, t = null) {
    let r = e.wire;
    if (e.game || e.pending || !t && !r) return;
    let i = t || e.returning || { ...r.layout, ...e.creator ? { creator: e.creator } : {}, role: r.role, saveKey: Wh + Qd(), bond: r.bond }, n = e.pending = {};
    try {
      let o = r?.unlock || await l8(i.saveKey);
      if (vr !== e || e.pending !== n) {
        o?.();
        return;
      }
      if (!o) return Ns(e, "该存档正在另一标签页使用，请先退出那一局。", true);
      if (e.unlock = o, e.entering = i, r && (r.unlock = null), t && xh(i), r?.prepared) {
        let a = r.prepared;
        if (localStorage.getItem(i.saveKey + ":0") !== r.original) throw Error("stale save");
        if (a.d.pairEpoch.seq = r.round, !a.save(0)) throw Error("storage");
        localStorage.removeItem(Mf(i.saveKey)), r.prepared = null, r.original = null;
      }
      let s = e.start(i);
      if (!s || s.def?.saveKey !== i.saveKey) throw Error("save namespace");
      t && i.role === "guest" && s.d.pairEpoch && (s.d.pairEpoch.fork = true), e.link = i, e.game = s, X7.set(s, i), e.barter = new Of(s, { send: (a) => jn(e, "swap", a), here: () => r8(s), notify: e.toast, peer: () => e.compatible && performance.now() - e.seen < 6e3 ? e.peer : null }), e.panel?.remove(), e.panel = null;
      let l = true;
      try {
        i.bond && !i.resume && (s.d.pairEpoch = { world: i.bond.world, role: i.role, seq: 0 }, l = s.save(0)), c8(i);
      } catch {
        l = false;
      }
      r && (clearTimeout(r.expire), clearTimeout(r.wait), r.role === "host" && jn(e, "go"), r.tick = setInterval(() => Xd(s), 2e3), Xd(s)), e.toast(l ? t ? "离线续玩 · " + (i.bond && i.role === "guest" ? "同行者支线不会并入联机" : "使用独立存档") : (i.bond ? (i.resume ? "已重返" : "已联机") + " · " + Kf(i.bond) : "已联机") + " · " + Yf(i.role) + " · " + zf(i.region) : "本机保存失败，请检查浏览器可用空间");
    } catch {
      e.unlock?.(), e.unlock = null, t ? Ns(e, "无法读取或备份此存档，原存档已保留。", true) : lr(e, r, "无法读写联机存档，请检查可用空间后重试。");
    } finally {
      e.entering = null, e.pending === n && (e.pending = null);
    }
  }
  var Rn = (e, t = "联机记录不匹配，请双方选择同一编号的存档。") => {
    if (!e) throw Error(t);
  }, Gf = (e, t, r, i) => ln(e.world + "|" + t.key + "|" + r + "|" + i + "|", e.secret), qo = (e, t) => vr === e && e.wire === t, hc = 2900, d8 = 650, eu = async (e, t, r, i) => {
    for (let n = 0; n < 400; n++) {
      if (Rn(qo(e, t)), jn(e, r, i)) return;
      await new Promise((o) => setTimeout(o, 25));
    }
    throw Error("世界同步发送超时。");
  };
  function mc(e, t, r) {
    r.catch((i) => {
      qo(e, t) && lr(e, t, /^[\u4e00-\u9fa5]/.test(i.message) ? i.message : "联机记录校验失败，请保留原存档并重试。");
    });
  }
  async function Gh(e, t) {
    let r = e.returning?.bond, i = r ? { world: r.world, auth: await Gf(r, t, "guest", t.id) } : { paired: true };
    qo(e, t) && jn(e, "hello", i);
  }
  async function u8(e, t) {
    let r = e.returning;
    Rn(t.role === r.role);
    let i = await l8(r.saveKey);
    if (!qo(e, t)) {
      i?.();
      return;
    }
    return Rn(i, "该存档正在另一标签页使用，请先退出那一局。"), t.unlock = i, t.original = localStorage.getItem(r.saveKey + ":0"), t.prepared = x7(r), clearTimeout(t.wait), clearTimeout(t.expire), t.expire = setTimeout(() => lr(e, t, "等待联机存档同步超时，请重新创建房间。"), 1e5), io(e, zo + "<h3>正在恢复街区 · " + Kf(r.bond) + "</h3><p>房主正在核对时间、建筑和物资。请双方保持页面打开。</p>"), t.prepared;
  }
  async function xM(e, t, r) {
    let i = e.returning?.bond;
    if (!i && !r.data?.world) {
      r.data?.paired === true && (t.bond = { world: Qd(), secret: Qd() }), jn(e, "map", { ...t.layout, bond: t.bond });
      return;
    }
    if (!i || r.data?.world !== i.world || r.data.auth !== await Gf(i, t, "guest", r.from)) {
      qo(e, t) && (jn(e, "mismatch"), lr(e, t, "联机记录不匹配，双方须选择同一编号。"));
      return;
    }
    let n = await u8(e, t);
    n && (t.phase = "waiting", await eu(e, t, "rejoin", { world: i.world, auth: await Gf(i, t, "host", t.id), seq: n.d.pairEpoch.seq, receipt: kh(n) }));
  }
  async function MM(e, t, r) {
    let i = e.returning?.bond;
    Rn(i && i.world === r.data?.world && r.data.auth === await Gf(i, t, "host", r.from));
    let n = await u8(e, t);
    n && (Mh(n, r.data.seq), t.round = r.data.seq + 1, t.phase = "receiving", t.parts = [], await Ih(n, r.data.receipt), await eu(e, t, "confirmRecord", { seq: n.d.pairEpoch.seq, receipt: kh(n) }));
  }
  async function SM(e, t, r) {
    let i = t.prepared;
    Rn(i && t.phase === "waiting"), Mh(i, r?.seq), t.phase = "sending", t.round = i.d.pairEpoch.seq + 1, await Ih(i, r.receipt);
    let n = await S7(i, () => !qo(e, t)), o = JSON.stringify(n);
    Rn(o.length <= d8 * hc, "街区存档过大，可先用房主离线模式继续。");
    let s = await ln(t.key, o);
    for (let l = 0; l < o.length; l += hc) await eu(e, t, "part", { index: l / hc, text: o.slice(l, l + hc) });
    t.phase = "sent", await eu(e, t, "seal", { digest: s, parts: Math.ceil(o.length / hc), round: t.round });
  }
  async function EM(e, t, r) {
    if (Rn(t.role === "guest" && t.prepared && t.phase === "receiving"), r.type === "part") {
      let s = r.data;
      Rn(s?.index === t.parts.length && t.parts.length < d8 && typeof s.text == "string" && s.text.length <= hc), t.parts.push(s.text);
      return;
    }
    Rn(r.data?.parts === t.parts.length && r.data.round === t.round), t.phase = "verifying";
    let i = t.parts.join("");
    if (t.parts = null, Rn(await ln(t.key, i) === r.data.digest), !qo(e, t)) return;
    let n = JSON.parse(i), o = Vh(n?.layout, true);
    Rn(o, "房主与同行者的地图版本不同，请刷新后重试。"), k7(t.prepared, n, o), t.phase = "verified", await eu(e, t, "ready", { round: t.round });
  }
  function jn(e, t, r, i = e.wire?.remote) {
    let n = e.wire;
    if (!n) return false;
    let o = JSON.stringify({ v: 9, from: n.id, to: i, type: t, data: r });
    try {
      if (n.tabs) n.tabs.postMessage(o);
      else if (n.channel?.readyState === "open" && n.channel.bufferedAmount < 65536) n.channel.send(o);
      else return false;
      return true;
    } catch {
      return false;
    }
  }
  function Jf(e) {
    e.world?.stop(), e.world = null, e.compatible = false, e.barter?.disconnect();
    let t = e.wire;
    if (t) {
      if (t.remote && jn(e, "bye"), t.unlock?.(), t.unlock = null, e.game && e.link?.bond && !e.game.awayRunning) {
        try {
          if (!e.game.save(0)) throw Error();
          c8(e.link), xh(e.link);
        } catch {
          e.toast("未能保护联机存档，请检查浏览器空间。");
        }
        e.link.role === "guest" && e.game.d.pairEpoch && (e.game.d.pairEpoch.fork = true);
      }
      e.wire = null, clearInterval(t.tick), clearTimeout(t.expire), clearTimeout(t.wait), t.tabs?.close(), t.channel?.close(), t.controller?.abort(), t.pc?.close();
    }
    e.pending = null, e.offline = true, e.peer = e.from = null;
  }
  function lr(e, t, r) {
    vr !== e || e.wire !== t || (Jf(e), e.game ? e.toast(r + " 可继续本地游戏。") : Ns(e, r, true));
  }
  function Uh(e, t, r) {
    if (vr !== e || e.wire !== t || typeof r != "string" || r.length > (t.remote ? 8192 : 32768)) return;
    let i;
    try {
      i = JSON.parse(r);
    } catch {
      return;
    }
    if (!(!i || i.v !== 9 || typeof i.from != "string" || !bc.test(i.from) || i.from === t.id)) {
      if (i.type === "hello" && t.role === "host" && i.to === "") {
        if (t.remote) {
          i.from !== t.remote && jn(e, "busy", null, i.from);
          return;
        }
        t.remote = i.from, mc(e, t, xM(e, t, i));
        return;
      }
      if (!(i.to !== t.id || t.remote && i.from !== t.remote)) {
        if (!t.remote && t.role === "guest") {
          if (i.type === "busy") return lr(e, t, "房间已满，请另建房间。");
          if (i.type === "mismatch") return lr(e, t, "编号或身份不匹配。请双方从「继续联机」选择同一编号。");
          if (i.type === "rejoin") {
            t.remote = i.from, mc(e, t, MM(e, t, i));
            return;
          }
          if (i.type !== "map") return;
          if (e.returning) return t.remote = i.from, lr(e, t, "这是新世界的邀请码，已保留原存档。");
          zh(i.data?.bond) && (t.bond = { world: i.data.bond.world, secret: i.data.bond.secret });
          try {
            t.layout = Vh(i.data, true);
          } catch {
            t.layout = null;
          }
          if (t.remote = i.from, !t.layout) return lr(e, t, "双方地图版本不一致，请刷新游戏后重试。");
          jn(e, "ready");
          return;
        }
        if (t.remote) {
          if (i.type === "bye") return lr(e, t, "同伴已离开。");
          if (e.returning && !e.game) return t.role === "host" && i.type === "confirmRecord" && t.phase === "waiting" ? mc(e, t, SM(e, t, i.data)) : t.role === "guest" && ["part", "seal"].includes(i.type) ? mc(e, t, EM(e, t, i)) : t.role === "host" && i.type === "ready" && t.phase === "sent" && i.data?.round === t.round || t.role === "guest" && i.type === "go" && t.phase === "verified" ? Bh(e) : void 0;
          if (i.type === "ready" && t.role === "host" || i.type === "go" && t.role === "guest") return Bh(e);
          if (i.type === "city" && e.world) return e.world.receive(i.data);
          if (!e.game?.awayRunning) {
            if (i.type === "swap" && e.game && e.compatible) return e.barter.receive(i.data);
            if (i.type === "pos" && e.game) {
              let n = t8(i.data);
              if (!n) return;
              let o = performance.now(), s = i8(e, o);
              e.compatible = i.data.exchange === 1, e.compatible && vM(e, i.data.sky, o), e.from = s && gM(s, n) && Math.hypot(s.x - n.x, s.y - n.y) < 2 ? s : null;
              let l = i.data.assisting === true, a = l ? "协作施工" : Yf(t.role === "host" ? "guest" : "host");
              if (e.seen = o, e.peer = { ...n, working: l, label: n.name ? n.name + " · " + a : a }, i.data.world === 2) t.role === "host" && e.returning && M7(e.game), e.world ??= e.game.linkWorld = new $f(e.game, t.role === "host", { peer: () => performance.now() - e.seen < 12e3 ? e.peer : null, send: (c) => jn(e, "city", c), exchangeBusy: () => !!e.barter.live || !!e.barter.pending, fail: (c) => lr(e, t, c) }), e.world.status(n, i.data.homes, i.data.secured);
              else {
                if (e.world) return lr(e, t, "联机版本已变化。");
                s || e.toast("同伴使用旧版，柜子、建筑与尸群各自结算。");
              }
              s || (e.prev = null, e.last = -1 / 0, Xd(e.game));
            }
          }
        }
      }
    }
  }
  function Zh(e, t) {
    Jf(e);
    let r = e.wire = { role: t ? "guest" : "host", key: t || Qd(), id: Qd(), remote: "", layout: t ? null : e.layout };
    return e.last = e.sent = -1 / 0, e.offline = false, e.prev = null, r.expire = setTimeout(() => lr(e, r, "邀请码已过期，请重新创建房间。"), 6e5), r;
  }
  async function Y7(e, t) {
    let r = Zh(e, t);
    r.key = t || Array.from(crypto.getRandomValues(new Uint8Array(16)), (i) => i.toString(16).padStart(2, "0")).join(""), r.controller = new AbortController(), io(e, zo + "<h3>正在连接互联网中继…</h3><p>首次唤醒最多约 90 秒。双方需要保持页面开启。</p>" + ui("back", "取消连接", "lkSecondary"));
    try {
      let i = await S1(r.key, r.role, { packet: (n) => Uh(e, r, n), fail: (n) => lr(e, r, n), signal: r.controller.signal });
      if (!qo(e, r)) {
        i.close();
        return;
      }
      r.channel = i, t ? (io(e, zo + "<h3>已连接中继，正在核对房间…</h3>"), r.wait = setTimeout(() => {
        e.game || lr(e, r, "房主没有回应，请核对邀请码。");
      }, 3e4), await Gh(e, r)) : qf(e, "互联网邀请码", "不同网络也可加入。中继传输加密，双方都需保持页面开启。请仅把这段一次性代码私下发给信任的同伴，10 分钟内有效。" + (e.returning ? "对方需先选择原来的联机存档。" : "对方点「加入房间」粘贴即可。"), "FH9-R-" + r.key);
    } catch (i) {
      qo(e, r) && lr(e, r, typeof i?.message == "string" && /^[\u4e00-\u9fa5]/.test(i.message) ? i.message : "互联网中继连接失败，请稍后重试或改用直连。");
    }
  }
  function K7(e, t) {
    let r = Zh(e, t);
    try {
      if (r.tabs = new BroadcastChannel("fog.pair." + r.key), r.tabs.onmessage = (i) => Uh(e, r, i.data), !t) return qf(e, "标签页邀请码", "保持本页打开。在同一浏览器的另一标签页打开游戏，选择「联机 → 加入房间」，粘贴以下代码。", "FH9-L-" + r.key);
      io(e, zo + "<h3>正在加入标签页房间…</h3>"), r.wait = setTimeout(() => {
        e.game || lr(e, r, "未找到房间，请确认两页来自同一网址、同一浏览器窗口组。");
      }, 1e4), mc(e, r, Gh(e, r));
    } catch {
      lr(e, r, "当前浏览器不支持标签页连接。");
    }
  }
  function J7(e) {
    let { type: t } = e.pc.localDescription, r = e.loop ? f8(e.pc.localDescription.sdp) : e.pc.localDescription.sdp;
    if (!r.includes("a=candidate:")) throw Error("no ICE");
    let i = JSON.stringify({ key: e.key, sdp: r, loop: e.loop }), n = new TextEncoder().encode(i);
    return "FH9-" + (t === "offer" ? "O" : "A") + "-" + btoa(String.fromCharCode(...n)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function f8(e) {
    return e.split(`\r
`).map((t) => {
      if (t.startsWith("c=IN ")) return "c=IN IP4 127.0.0.1";
      if (!t.startsWith("a=candidate:")) return t;
      let r = t.split(" ");
      return r[2]?.toLowerCase() !== "udp" || r[7] !== "host" ? null : (r[4] = "127.0.0.1", r.join(" "));
    }).filter((t) => t !== null).join(`\r
`);
  }
  function AM(e, t) {
    if (!e.startsWith("FH9-" + t + "-") || e.length > 32768) return null;
    try {
      let r = atob(e.slice(6).replace(/-/g, "+").replace(/_/g, "/")), { key: i, sdp: n, loop: o } = JSON.parse(new TextDecoder().decode(Uint8Array.from(r, (s) => s.charCodeAt(0))));
      return typeof i != "string" || !bc.test(i) || typeof n != "string" || !n.startsWith("v=0") || !n.includes("a=candidate:") || (n.match(/^m=/gm) || []).length !== 1 || !/^m=application \d+ (?:UDP\/)?DTLS\/SCTP webrtc-datachannel\r?$/m.test(n) || typeof o != "boolean" || o && f8(n) !== n ? null : { key: i, sdp: n, loop: o };
    } catch {
      return null;
    }
  }
  async function OM(e) {
    await e.setLocalDescription(), e.iceGatheringState !== "complete" && await new Promise((t) => {
      let r = () => {
        clearTimeout(i), e.removeEventListener("icegatheringstatechange", n), t();
      }, i = setTimeout(r, 6500), n = () => {
        e.iceGatheringState === "complete" && r();
      };
      e.addEventListener("icegatheringstatechange", n), n();
    });
  }
  function Q7(e, t, r) {
    if (vr !== e || e.wire !== t || t.channel || r.label !== "fog-harbor-9") {
      r.close();
      return;
    }
    t.channel = r, r.onclose = () => lr(e, t, "直连已断开。"), r.onerror = () => lr(e, t, "数据通道已断开。"), r.onmessage = (n) => Uh(e, t, n.data);
    let i = () => {
      e.wire === t && t.role === "guest" && !t.remote && mc(e, t, Gh(e, t));
    };
    r.onopen = i, r.readyState === "open" && i();
  }
  var Uf = "无法直连，请确认双方在同一局域网并允许设备互访，或使用标签页房间。";
  async function Hh(e, t, r = false) {
    if (!globalThis.RTCPeerConnection) return Ns(e, "当前浏览器无法直连，可改用标签页房间。", true);
    let i = Zh(e, t?.key);
    i.loop = r, io(e, zo + "<h3>正在生成" + (t ? "答复码" : "邀请码") + "…</h3>");
    try {
      let n = i.pc = new RTCPeerConnection({ iceServers: [] });
      if (n.onconnectionstatechange = () => {
        (n.connectionState === "failed" || n.connectionState === "closed") && lr(e, i, Uf);
      }, t ? (n.ondatachannel = (o) => Q7(e, i, o.channel), await n.setRemoteDescription({ type: "offer", sdp: t.sdp })) : Q7(e, i, n.createDataChannel("fog-harbor-9")), await OM(n), vr !== e || e.wire !== i || e.game) return;
      t ? qf(e, "返回答复码", (r ? "仅限同一台电脑。" : "") + "把答复码发给房主，保留本页。房主确认后，你们会自动进入同一座城市。", J7(i)) : qf(e, r ? "本机直连邀请码" : "一次性邀请码", (r ? "用同一台电脑的另一个浏览器" : "请一名同伴") + "打开「联机 → 加入房间」并发回答复码。双方保持页面打开，10 分钟内有效。", J7(i), qh("同伴的答复码", "answer", "确认并出发"));
    } catch {
      lr(e, i, Uf);
    }
  }
  async function TM(e, t) {
    let r = e.wire;
    if (!r || t.key !== r.key || r.loop !== t.loop) return Ns(e, "答复码与本次邀请不匹配。", true);
    io(e, zo + "<h3>正在建立直连…</h3><p>连接成功后双方将自动进入游戏。</p>");
    try {
      r.wait = setTimeout(() => {
        e.game || lr(e, r, Uf);
      }, 22e3), await r.pc.setRemoteDescription({ type: "answer", sdp: t.sdp });
    } catch {
      lr(e, r, Uf);
    }
  }
  var Rs = Math.PI * 2, gt = "#172832", oo = (e, t, r) => Math.max(t, Math.min(r, e)), ti = (e) => 32 * (e.x - e.y), pr = (e) => 16 * (e.x + e.y);
  function ve(e, t, r, i, n, o) {
    e.fillStyle = o, e.fillRect(t, r, i, n);
  }
  function et(e, t, r, i, n, o, s = 1) {
    e.beginPath(), e.moveTo(t, r), e.lineTo(i, n), e.strokeStyle = o, e.lineWidth = s, e.stroke();
  }
  function tr(e, t, ...r) {
    e.beginPath(), e.moveTo(r[0], r[1]);
    for (let i = 2; i < r.length; i += 2) e.lineTo(r[i], r[i + 1]);
    e.closePath(), e.fillStyle = t, e.fill();
  }
  function Ue(e, t, r, i, n, o = 1) {
    e.beginPath(), e.ellipse(t, r, i, i * o, 0, 0, Rs), e.fillStyle = n, e.fill();
  }
  function Pr(e, t, r, i, n, o = 1) {
    e.save(), e.translate(t, r), e.scale(1, o);
    let s = e.createRadialGradient(0, 0, 0, 0, 0, i);
    s.addColorStop(0, n), s.addColorStop(1, n.substring(0, 7) + "00"), ve(e, -i, -i, 2 * i, 2 * i, s), e.restore();
  }
  var p8 = { shelter: ["#956441", "#998361", "#566453", "#e2b96d", "cabin"], kitchen: ["#895942", "#bb9164", "#756259", "#f9bb6b", "cook"], ruin: ["#776452", "#837a6c", "#665d51", "#bc8c5e", "ruin"], hospital: ["#728489", "#95b1ac", "#437077", "#ed9d81", "med"], clinic: ["#809a95", "#aec9bd", "#337879", "#f49f76", "med"], farm: ["#795739", "#749486", "#4c6552", "#c1d16b", "garden"], boat: ["#956948", "#62808d", "#334654", "#ffc768", "boat"], water: ["#576f79", "#6c9d9d", "#345b65", "#6dd2d7", "pipe"], cell: ["#56636a", "#778897", "#414657", "#78dad1", "grid"], solar: ["#526b78", "#6a8897", "#354e61", "#7acccc", "grid"], workshop: ["#645c57", "#9d8069", "#4f5e65", "#ffad50", "shop"], factory: ["#666565", "#8f8773", "#4e5a5d", "#f3ad52", "shop"], radio: ["#77584a", "#65736e", "#434f5e", "#90ddba", "radio"], tower: ["#526169", "#606c7f", "#3a495e", "#77d5b6", "radio"], watch: ["#765740", "#7f8463", "#4c5045", "#d3bd70", "watch"], lamp: ["#5c625b", "#8e7863", "#5a5349", "#f6c65d", "grid"], store: ["#85674b", "#a58e6f", "#505a53", "#e7b064", "store"], cargo: ["#546165", "#8b6b56", "#664d48", "#efae56", "store"], container: ["#68514a", "#9e6152", "#644440", "#f7b64a", "store"], crane: ["#515960", "#8a886b", "#374e5d", "#ffd05c", "grid"], car: ["#48464a", "#6f767c", "#384754", "#ef9952", "car"], wall: ["#766554", "#997456", "#554b49", "#fbbc64", "shop"] };
  function CM(e, t, r, i) {
    let n = t[4], o = ["cabin", "cook", "ruin", "boat", "garden", "watch", "store"].includes(n);
    e.save(), e.transform(1, 0.5, -1, 0.5, 0, -16), ve(e, 0, 0, 320, 256, t[0]);
    for (let s = 0; s < 256; s += o ? 10 : 32) {
      let l = Math.min(256 - s, o ? 10 : 32);
      for (let a = o ? -Math.floor(65 * r()) : 0; a < 320; a += o ? 74 : 32) {
        let c = Math.max(0, a), u = Math.min(320, a + (o ? 74 : 32)) - c;
        if (ve(e, c, s, u, l, r() < 0.5 ? "#1916221c" : "#ffcf921c"), ve(e, c, s, u, 1.4, "#22172069"), ve(e, c, s + 1.4, u, 0.7, "#ffefbb46"), ve(e, c, s, 1, l, "#0a18235a"), u > 10 && l > 5) {
          ve(e, c + 3, s + 3, 1.4, 1.4, "#2d292c77");
          for (let d = 0; d < 5; d++) ve(e, c + 2 + (u - 9) * r(), s + 2 + (l - 3) * r(), 3 + 4 * r(), 1, r() < 0.5 ? "#15192126" : "#ffe0b02a");
        }
      }
    }
    if (i?.deck) ve(e, 5, 5, 310, 246, "#42342a39");
    else if (["cabin", "watch", "boat", "ruin"].includes(n)) {
      let s = n === "boat" ? "#435e72" : "#8c4438";
      for (let a = 0; a < 110; a += 4) ve(e, 79, 74 + a, 161, 2, "#c2b08978");
      ve(e, 84, 72, 151, 113, "#2c3434"), ve(e, 85, 73, 149, 111, s);
      let l = (a, c) => {
        e.strokeStyle = c, e.lineWidth = 1.2, e.strokeRect(85 + a, 73 + a, 149 - 2 * a, 111 - 2 * a);
      };
      l(3, "#dfae69"), l(12, "#d99a5d"), l(15, "#392c2b");
      for (let a = 0; a < 12; a++) for (let c of [81, 176]) tr(e, "#ecc382ae", 92 + a * 12, c, 95 + a * 12, c - 3, 98 + a * 12, c, 95 + a * 12, c + 3);
      for (let a = 0; a < 8; a++) for (let c of [93, 226]) tr(e, "#ecc382ae", c, 86 + a * 12, c + 3, 89 + a * 12, c, 92 + a * 12, c - 3, 89 + a * 12);
      for (let [a, c] of [[38, "#d6a566"], [35, "#434f50"], [25, "#e2a564"], [21, s], [10, "#e2a564"]]) tr(e, c, 160 - a, 129, 160, 129 - a, 160 + a, 129, 160, 129 + a);
      for (let a = 0; a < 180; a++) ve(e, 88 + 136 * r(), 78 + 100 * r(), 2 + r() * 4, 1, "#ede0a41f");
    } else {
      ve(e, 67, 0, 2, 256, t[3] + "a0"), ve(e, 251, 0, 2, 256, t[3] + "a0");
      for (let s of [21, 222]) for (let l = 0; l < 18; l++) ve(e, 73 + l * 10, s, 5, 2, t[3] + "af");
      for (let s of [55, 255]) for (let l of [91, 147]) {
        ve(e, s, l, 11, 30, "#383f43");
        for (let a = 0; a < 8; a++) ve(e, s + 2, l + 3 + a * 3, 7, 1.6, "#151e25");
      }
    }
    for (let s = 0; s < 155; s++) {
      let l = 5 + r() * 302, a = 6 + r() * 239;
      (Math.min(l, a, 320 - l, 256 - a) < 32 || n === "ruin") && (ve(e, l, a, 2 + r() * 4, 1 + r() * 2, "#2b242652"), ve(e, l, a - 0.6, 2, 1, "#efd9aa62"));
    }
    for (let [s, l] of [[25, 90], [213, 42], [73, 172]]) {
      e.save(), e.translate(s, l), e.rotate((r() - 0.5) * 0.7), ve(e, 0, 1, 9, 12, "#261c2283"), ve(e, 0, 0, 9, 12, "#d5bc92");
      for (let a = 0; a < 3; a++) ve(e, 1, 2 + 2 * a, 4 + 2 * r(), 1, "#776557a8");
      e.restore();
    }
    for (let s of [0, 1]) {
      let l = e.createLinearGradient(0, 0, s * 65, (1 - s) * 65);
      l.addColorStop(0, "#11141cbb"), l.addColorStop(1, "#11141c00"), ve(e, 0, 0, 320, 256, l);
    }
    e.restore();
  }
  function m8(e, t) {
    let r = e.createLinearGradient(0, 0, 0, 42);
    r.addColorStop(0, t ? "#07162985" : "#1a405074"), r.addColorStop(0.35, "#b3e3ed0d"), r.addColorStop(1, "#c2e7de27"), ve(e, 0, 0, 68, 42, r);
    for (let i of [12, 39, 57]) tr(e, t ? "#ddfcff11" : "#efffff28", i, 2, i + 6, 2, i - 4, 40, i - 10, 40), et(e, i + 8, 3, i - 2, 39, "#edffff50", 0.85);
    ve(e, 0, 0, 68, 2, "#10222f73"), ve(e, 0, 0, 2, 42, "#1e2a3375");
  }
  function y8(e, t, r, i, n) {
    e.save(), e.translate(t, -76), e.panes && e.panes.push(e.getTransform()), ve(e, -6, -6, 80, 55, "#201f26a6"), ve(e, -4, -5, 76, 53, "#3b4042"), ve(e, -3, -4, 74, 51, "#a88a63"), ve(e, -1, -2, 70, 46, gt);
    let o = e.createLinearGradient(0, 0, 0, 36);
    o.addColorStop(0, r ? "#1b3555" : "#82c5d4"), o.addColorStop(1, r ? "#586a79" : "#ffdf97"), ve(e, 0, 0, 68, 42, o), Ue(e, 48, 11, 6, r ? "#fff5c7" : "#ffefb9"), tr(e, "#537787", 0, 31, 0, 20, 10, 15, 17, 19, 29, 14, 44, 20, 55, 16, 67, 21, 67, 31), ve(e, 0, 27, 68, 15, r ? "#335362" : "#539593");
    for (let s = 0; s < 20; s++) ve(e, 59 * n(), 28 + 12 * n(), 3 + 5 * n(), 1, "#e0ebd869");
    if (["cabin", "watch", "ruin", "garden"].includes(i)) for (let s of [7, 17, 26, 60]) {
      let l = 8 + n() * 16;
      ve(e, s, l, 2, 42 - l, "#203d40");
      for (let a = 0; a < 4; a++) tr(e, a % 2 ? "#17474b" : "#2e5e59", s + 1, l - 2 + a * 4, s - 3 - a, l + 8 + a * 4, s + 5 + a, l + 8 + a * 4);
    }
    else {
      for (let s = 0; s < 4; s++) {
        let l = 7 + 11 * n();
        ve(e, s * 7, 28 - l, 8, l, "#36505c"), ve(e, 2 + s * 7, 31 - l, 2, 3, "#ffbb52");
      }
      ve(e, 36, 30, 21, 4, "#283f4e"), ve(e, 41, 25, 9, 5, "#ded2a8"), ve(e, 44, 17, 1, 9, "#30394a");
    }
    m8(e, r);
    for (let s of [20, 45]) ve(e, s, 0, 3, 43, "#30404d"), ve(e, s, 0, 0.8, 43, "#d7bc96");
    ve(e, 0, 17, 68, 3, "#29363d"), ve(e, -7, 45, 82, 5, "#533d32"), ve(e, -7, 43, 82, 3, "#d0a06d"), et(e, -6, 43, 74, 43, "#ffdea1", 1.3);
    for (let s of [-3, 71]) {
      ve(e, s, -4, 1.2, 47, "#f3d49f90");
      for (let l of [1, 38]) Ue(e, s + 0.3, l, 1, "#45362d");
    }
    e.restore();
  }
  function h8(e, t, r, i, n, o, s) {
    let l = e.panes?.length || 0, a = !s?.["lamp" + t], c = i[4], u = ["cabin", "garden", "watch", "boat", "cook", "ruin", "store"].includes(c);
    e.save(), e.transform(t, 0.5, 0, 1, 0, -16), ve(e, 0, -99, r, 99, i[1]);
    for (let g = 0; g < r; g += 16) ve(e, g, -99, 16, 99, "#2d2826" + (o() < 0.45 ? "15" : "06")), ve(e, g, -97, 1, 97, "#251a243d"), ve(e, g + 1, -97, 0.8, 97, "#fff5bc1f");
    for (let g = 0; g < 150; g++) ve(e, o() * (r - 8), -92 + 80 * o(), 2 + 4 * o(), 1 + o() * 2, "#211d2c1c");
    ve(e, 0, -28, r, 28, i[2]), ve(e, 0, -30, r, 3, gt), ve(e, 0, -30, r, 1, i[3]), ve(e, 0, -10, r, 10, "#303c3f"), ve(e, 0, -9, r, 2, "#b19b78");
    for (let g = 0; g < r; g += 16) ve(e, g, -26, 1, 16, "#0e17194c"), ve(e, g + 4, -23, 2, 2, "#09182459");
    t < 0 && ve(e, 0, -99, r, 99, "#10283939");
    for (let g = 0; g <= r; g += 128) ve(e, g - 5, -100, 10, 100, "#10202cab"), ve(e, g - 3, -100, 6, 98, u ? "#664b39" : "#465967"), ve(e, g - 3, -99, 1.5, 96, "#ffe9af65"), ve(e, g - 5, -17, 10, 15, "#394549"), ve(e, g - 3, -14, 2, 2, "#adab98");
    ve(e, -5, -100, r + 10, 9, gt), ve(e, -4, -99, r + 8, 5, "#685645"), ve(e, 0, -94, r, 1, "#e0ae6d");
    let d = t === -1 ? 34 : 156;
    y8(e, d, n, c, o);
    let f = t === -1 ? 150 : 22;
    if (e.save(), e.translate(f, -76), ve(e, -6, -5, 92, 47, "#151b22a1"), ve(e, -5, -5, 90, 44, u ? "#815e43" : "#485e62"), ve(e, -2, -2, 84, 38, gt), t < 0 && c === "car") {
      ve(e, 0, 0, 80, 34, "#35414c"), ve(e, 2, 2, 76, 31, "#1b252f");
      for (let g of [21, 58]) {
        Ue(e, g, 17, 14, "#6b7c7c"), Ue(e, g, 17, 12, "#18202a");
        for (let M = -4; M < 5; M++) Ue(e, g + 10 * Math.sin(M * 0.51), 17 - 10 * Math.cos(M * 0.51), 0.9, M === 4 ? "#ff7752" : "#e6deba");
        et(e, g, 17, g - 8, 21, "#fc7748", 1.6), Ue(e, g, 17, 2, "#ffd682");
      }
    } else if (t < 0 && c === "boat") {
      ve(e, -5, -5, 90, 47, "#394754"), ve(e, -2, -2, 84, 41, "#506472");
      for (let g of [18, 60]) Ue(e, g, 17, 18, gt), Ue(e, g, 17, 15, "#dcb973"), Ue(e, g, 17, 13, "#405d70"), Ue(e, g, 17, 11, n ? "#183751" : "#a0d4dd"), ve(e, g - 10, 18, 20, 5, "#448693"), ve(e, g - 7, 23, 14, 3, "#397280"), et(e, g - 4, 14, g, 9, "#eeffffba", 2);
    } else if (t < 0 && c === "garden") {
      ve(e, 0, 0, 80, 34, "#384644"), ve(e, 3, 2, 74, 3, "#f5eab3"), ve(e, 4, 26, 72, 5, "#d59558");
      for (let g = 0; g < 6; g++) {
        let M = 12 + 11 * g;
        et(e, M, 28, M, 12, "#77aa55", 2);
        for (let p = 0; p < 3; p++) tr(e, p % 2 ? "#72b458" : "#adcd65", M, 24 - 5 * p, M + (p % 2 ? -6 : 6), 19 - 5 * p, M, 19 - 5 * p);
      }
    } else if (t < 0 && ["pipe", "grid", "shop", "radio"].includes(c)) {
      ve(e, 1, 1, 78, 32, "#38525a");
      for (let g = 0; g < 5; g++) {
        let M = 7 + 14 * g;
        ve(e, M, 4, 10, 25, "#192d39"), ve(e, M + 1, 6, 8, 6, g > 2 ? "#ffc062" : "#7ee4ca"), ve(e, M + 2, 15, 6, 12, "#8a9790"), ve(e, M, 16 + g % 2 * 5, 10, 4, "#cec9b9");
      }
    } else if (t < 0 && !["ruin", "med"].includes(c)) {
      ve(e, 0, 0, 80, 34, "#473833"), Ue(e, 18, 17, 15, "#b69256"), Ue(e, 18, 17, 13, gt), Ue(e, 18, 17, 11, "#efdeb7");
      for (let g = 0; g < 12; g++) Ue(e, 18 + 9 * Math.cos(g * Rs / 12), 17 + 9 * Math.sin(g * Rs / 12), 0.8, gt);
      et(e, 18, 17, 13, 14, gt, 2), et(e, 18, 17, 19, 9, gt, 1.5), ve(e, 42, 3, 31, 27, "#e2cda4"), ve(e, 42, 3, 31, 6, "#b45742");
      for (let g = 0; g < 6; g++) for (let M = 0; M < 4; M++) ve(e, 45 + g * 4.5, 12 + M * 4, 2, 2, g < 1 ? "#bf5036" : "#79664d");
    } else if (["grid", "pipe", "shop", "radio"].includes(c)) {
      for (let g = 0; g < 34; g++) ve(e, 3 + g * 2, 2, 1, 29, "#70baa319");
      for (let g = 8; g < 34; g += 8) ve(e, 1, g, 77, 1, "#63bd9d23");
      for (let g = 0; g < 22; g++) et(e, 4 + g * 2.3, 15 + 7 * Math.sin(g), 6 + g * 2.3, 15 + 7 * Math.sin(g + 1), "#79e5b1", 1.4);
      for (let g = 0; g < 4; g++) ve(e, 59, 4 + g * 7, 17, 4, "#365957"), ve(e, 59, 4 + g * 7, 5 + o() * 11, 4, g === 0 ? "#ffb753" : "#83ebae");
    } else if (c === "med") {
      ve(e, 0, 0, 80, 34, "#d4d3ba"), ve(e, 8, 13, 23, 8, "#b94237"), ve(e, 16, 6, 7, 22, "#b94237");
      for (let g = 0; g < 6; g++) ve(e, 41, 6 + g * 4, 17 + 15 * o(), 2, "#637369");
    } else {
      ve(e, 0, 0, 80, 34, "#716451"), ve(e, 3, 2, 43, 29, "#b6b788"), tr(e, "#5a8792", 3, 2, 14, 2, 26, 9, 16, 18, 25, 26, 38, 31, 3, 31);
      for (let g = 0; g < 5; g++) et(e, 21 + g * 4, 6 + g * 4, 29 + g * 3, 8 + g * 4, "#896542", 1.4);
      Ue(e, 22, 14, 2, "#c04436"), Ue(e, 32, 26, 2, "#c04436");
      for (let g = 0; g < 3; g++) {
        let M = 49 + 10 * g, p = g % 2 ? 10 : 3;
        ve(e, M, p, 9, 16, g === 1 ? "#edb160" : "#dccaa8"), ve(e, M + 4, p, 2, 2, "#ac483b");
        for (let m = 0; m < 3; m++) ve(e, M + 1, p + 4 + 3 * m, 6, 1, "#8e7857");
      }
    }
    if (e.restore(), t > 0) {
      if (ve(e, 263, -88, 52, 85, "#16222aaa"), ve(e, 264, -87, 50, 83, i[2]), ve(e, 267, -82, 44, 54, "#1a3039"), c === "cook" || c === "cabin" || c === "store" || c === "garden" || c === "med") {
        for (let g = 0; g < 8; g++) {
          let M = 12 + 8 * o();
          ve(e, 269 + 5 * g, -58 - M, 4.5, M, ["#e1ae65", "#a86440", "#627f76"][g % 3]);
        }
        ve(e, 268, -57, 43, 3, "#ac7948");
        for (let g = 0; g < 4; g++) ve(e, 271 + g * 10, -44, 7, 14, "#8caba0"), ve(e, 272 + g * 10, -49, 5, 5, "#5d8b82"), ve(e, 270 + g * 10, -40, 9, 5, "#d9b471");
      } else {
        Ue(e, 289, -55, 19, "#53616b"), Ue(e, 289, -55, 16, "#192d34");
        for (let g = 0; g < 4; g++) e.save(), e.translate(289, -55), e.rotate(g * Rs / 4), tr(e, "#9ba998", 2, 2, 12, -6, 14, 0, 12, 7, 3, 5), e.restore();
        Ue(e, 289, -55, 4, "#46525c");
        for (let g = -72; g < -36; g += 5) ve(e, 270, g, 38, 1.2, "#233138bc");
      }
      for (let g = 0; g < 4; g++) ve(e, 271 + 9 * g, -20, 5, 5, g === 2 ? "#ffb54c" : "#293f4c");
    }
    if (c === "shop" || c === "car") for (let g = 0; g < 4; g++) for (let M = 0; M < 8; M++) {
      let p = 10 + g * 64 + M * 6;
      tr(e, M % 2 ? "#f7b14e" : "#222c32", p, -26, p + 6, -26, p + 1, -17, p - 5, -17);
    }
    if (c === "garden" || c === "ruin" || c === "cabin") for (let g = 0; g < 5; g++) {
      let M = d - 14 + g * 4;
      for (let p = 0; p < 3 + 8 * o(); p++) M += o() * 5 - 2.5, ve(e, M, -96 + 5 * p, 1, 7, "#4e6334"), tr(e, p % 2 ? "#516433" : "#80a451", M, -91 + 5 * p, M + (p % 2 ? 7 : -7), -95 + 5 * p, M, -86 + 5 * p);
    }
    if (c === "ruin") {
      for (let g = 0; g < 22; g++) {
        let M = o() * (r - 14);
        ve(e, M, -91, 3 + o() * 11, 6 + 36 * o(), "#0e202a29");
      }
      et(e, d - 4, -73, d + 36, -27, "#533b31", 7), et(e, d - 4, -75, d + 36, -29, "#b68455", 3);
    }
    if (s?.["wall" + t] && I1(e, l, r, i[1], i[2]), a) {
      for (let g = 0; g < r - 4; g += 4) et(e, g, -88 + 8 * Math.abs(Math.sin(g * Math.PI / 128)), g + 4, -88 + 8 * Math.abs(Math.sin((g + 4) * Math.PI / 128)), "#101b24", 1.6);
      ve(e, 119, -79, 18, 20, gt), ve(e, 121, -77, 14, 14, "#ffbc5c"), ve(e, 123, -76, 10, 12, "#fff0b1");
      for (let g = 0; g < 3; g++) ve(e, 122 + g * 5, -77, 1, 15, "#392521");
      ve(e, 116, -82, 24, 5, "#212831");
    }
    e.restore();
    let y = t * r;
    tr(e, "#273b3d", y, -16 + r / 2, y + t * 7, -12 + r / 2, y + t * 7, -112 + r / 2, y, -116 + r / 2), tr(e, "#a89068", 0, -116, t * r, -116 + r / 2, t * (r + 7), -120 + r / 2, t * 7, -120), et(e, 0, -116, y, -116 + r / 2, "#edcf92", 1.4), a && (Pr(e, 128 * t, -21, 66, "#ffad457e"), Pr(e, 128 * t, 54, 98, "#ffb3483b", 0.53));
  }
  var Ca = Hy({ box: ve, line: et, poly: tr, disk: Ue, glow: Pr, block: Rt, windowPane: y8 });
  function NM(e, t, r) {
    let i = t.worksite === "rubble";
    for (let n = 2; n < 8; n++) for (let o = 2; o < 9; o++) {
      let s = r() > 0.5 ? i ? "#736459" : "#77786a" : i ? "#685e56" : "#707164";
      Rt(e, 32 * o - 16, 32 * n - 16, -9, 32, 32, 9, s, "#423832", "#344246");
      let l = (o - n) * 32, a = (o + n) * 16;
      for (let c = 0; c < (i ? 13 : 5); c++) Ue(e, l + r() * 26 - 13, a + r() * 10 - 5, r() * 2 + 0.6, r() > 0.5 ? "#342e2c66" : "#d7cb9d66", 0.5);
    }
    for (let n of [-1, 1]) {
      e.save(), e.transform(n, 0.5, 0, 1, 0, 48);
      for (let o = 0; o < (n < 0 ? 6 : 7); o++) {
        let s = o * 32, l = i ? 8 + r() * 40 : 68;
        if (ve(e, s, -l, 6, l, "#302f2a"), ve(e, s + 1, -l, 3, l, "#ba8052"), !i) ve(e, s, -l, 32, 5, "#d29e63"), ve(e, s, -22, 32, 5, "#89684e"), et(e, s + 2, -60, s + 32, -5, "#f2c88a", 3), et(e, s + 32, -60, s + 2, -5, "#bd8c5c", 2);
        else for (let a = 0; a < 3; a++) {
          let c = s + 10 * a, u = r() * 14;
          ve(e, c, -u, 11, u, "#58443e"), ve(e, c, -u, 11, 2, "#a1917a");
        }
      }
      e.restore();
    }
  }
  function RM(e, t, r, i) {
    let n = t.bounds || { x: 0, y: 0, w: 10, h: 8 }, o = n.w * 32, s = n.h * 32;
    e.save(), e.translate(ti(n), pr(n) - 16), e.save(), e.transform(1, 0.5, -1, 0.5, 0, 0), e.beginPath(), e.rect(0, 0, o, s), e.clip();
    for (let l of e.panes) {
      if (!l) continue;
      let a = Math.sign(l.a), c = a * (l.e / i - 304 - ti(n));
      e.save(), a < 0 && e.transform(0, 1, 1, 0, 0, 0), e.transform(1, 0, 0.18, 1, c, 0);
      let u = e.createLinearGradient(0, 10, 0, 123);
      u.addColorStop(0, "#f2faff00"), u.addColorStop(0.43, r ? "#8bd9ff1e" : "#ffe7ae43"), u.addColorStop(1, "#e1efff00");
      for (let d of [0, 23, 46]) ve(e, d, 23, 20, 34, u), ve(e, d, 62, 20, 56, u);
      e.restore();
    }
    for (let l of [-1, 1]) {
      e.save(), l < 0 && e.transform(0, 1, 1, 0, 0, 0);
      let a = l < 0 ? s : o, c = l < 0 ? o : s, u = e.createLinearGradient(0, 0, 0, 22);
      u.addColorStop(0, "#07141d92"), u.addColorStop(0.25, "#0d15242c"), u.addColorStop(1, "#09142000"), ve(e, 0, 0, a, 22, u), ve(e, 0, c - 5, a, 4, "#251e2560"), ve(e, 0, c - 4, a, 1.75, "#ffd194a8"), ve(e, 0, c - 1, a, 1, gt);
      for (let d = 9; d < a; d += 32) Ue(e, d, c - 3, 1.1, "#281e27be");
      e.restore();
    }
    r && ve(e, 0, 0, o, s, "#13244532"), e.restore();
    for (let l of [-1, 1]) {
      let a = l < 0 ? s : o;
      e.save(), e.transform(l, 0.5, 0, 1, 0, 0);
      let c = e.createLinearGradient(0, -94, 0, -65);
      c.addColorStop(0, "#1a14234d"), c.addColorStop(1, "#27293600"), ve(e, 0, -93, a, 28, c);
      let u = e.createLinearGradient(0, 0, 26, 0);
      u.addColorStop(0, "#07182372"), u.addColorStop(1, "#1b273400"), ve(e, 0, -98, 26, 98, u), ve(e, 1, -99, a - 2, 1, "#fff0bf6e"), e.restore();
    }
    e.restore();
  }
  function jM(e, t, r) {
    let { kind: i, id: n, floor: o } = e, s = p8[i] || p8.ruin, l = document.createElement("canvas");
    l.width = 672 * r, l.height = 460 * r;
    let a = l.getContext("2d");
    a.panes = [], a.setTransform(r, 0, 0, r, 304 * r, 143 * r);
    let c = 5221;
    for (let d of String(n) + "|" + (o || 0)) c = Math.imul(c, 33) + d.charCodeAt(0);
    let u = () => (c = Math.imul(1664525, c) + 1013904223 >>> 0) / 4294967296;
    if (e.worksite) NM(a, e, u);
    else if (Ca.supports(e)) Ca.environment(a, e, u, t);
    else {
      for (let d of [-1, 1]) {
        a.save(), a.transform(d, 0.5, 0, 1, d < 0 ? 320 : -256, d < 0 ? 144 : 112);
        let f = d < 0 ? 256 : 320;
        ve(a, 0, -1, f, 22, "#17272f"), ve(a, 0, 2, f, 11, d < 0 ? "#403d38" : "#57493c"), ve(a, 0, 0, f, 2, "#b39468");
        for (let y = 0; y < f; y += 16) y % 64 === 0 ? (ve(a, y, 0, 13, 19, "#283b40"), ve(a, y + 3, 3, 4, 5, "#809195")) : (ve(a, y, 2, 1, 11, "#181f24"), ve(a, y + 3, 6, 2, 2, "#b99359"));
        a.restore();
      }
      CM(a, s, u, e.stripped), h8(a, -1, 256, s, t, u, e.stripped), h8(a, 1, 320, s, t, u, e.stripped);
    }
    !e.worksite && !e.service && RM(a, e, t, r), a.save(), a.transform(1, 0.5, -1, 0.5, ti(e.door), pr(e.door)), ve(a, -20, -9, 40, 25, "#122a32c9"), ve(a, -18, -7, 36, 23, "#22665c");
    for (let d of [-19, 17]) ve(a, d, -8, 2, 25, "#97e9c3");
    for (let d = 0; d < 2; d++) {
      let f = 14 + 12 * d;
      ve(a, -23, f, 46, 13, "#142734"), ve(a, -22, f, 44, 9, "#6d6a51"), ve(a, -22, f, 44, 2, "#f7cd7e");
      for (let y = -19; y < 20; y += 4) ve(a, y, f + 3, 2, 5, "#394341");
    }
    return a.restore(), { pic: l, kind: i, id: n, night: t, level: o, scale: r, walls: e.walls, panes: a.panes, objects: /* @__PURE__ */ new Map() };
  }
  function Qf(e, t, r, i, n) {
    let o = [r.type, r.level, r.empty, r.on, r.name, r.fixture, n && JSON.stringify(n)].join("|"), s = t.objects.get(r.id);
    if (!s || s.variant !== o) {
      let l = document.createElement("canvas"), a = t.scale;
      l.width = 80 * a, l.height = 104 * a;
      let c = l.getContext("2d");
      c.setTransform(a, 0, 0, a, 40 * a, 80 * a), i(c), n && Ca.rest.person(c, r, n.style, n.id, n.gear), t.objects.set(r.id, s = { pic: l, variant: o });
    }
    e.drawImage(s.pic, -40, -80, 80, 104);
  }
  function Rt(e, t, r, i, n, o, s, l, a, c) {
    let u = t - r, d = (t + r) / 2 - i, f = n >= 7 && o >= 5 && s >= 3;
    if (f && (tr(e, "#12202a", u, d - s, u + n, d - s + n / 2, u + n, d + n / 2, u + n - o, d + (n + o) / 2, u - o, d + o / 2, u - o, d - s + o / 2), e.lineJoin = "round", e.lineWidth = 1.5, e.strokeStyle = "#101c29d6", e.stroke()), e.save(), e.transform(1, 0.5, -1, 0.5, u, d - s), ve(e, 0, 0, n, o, l), ve(e, 0, 0, n, 1, "#ffecd277"), ve(e, 0, 0, 1, o, "#fff2c955"), f && (ve(e, 0, o - 1.4, n, 1.4, "#fff7d69f"), ve(e, n - 1.2, 0, 1.2, o, "#35293751"), n > 18 && o >= 12)) {
      let y = e.createLinearGradient(0, 0, n, o);
      y.addColorStop(0, "#fff8d637"), y.addColorStop(0.58, "#fff4d000"), y.addColorStop(1, "#1a273724"), ve(e, 1, 1, n - 2, o - 2, y);
    }
    if (e.restore(), e.save(), e.transform(1, 0.5, 0, 1, u - o, d + o / 2 - s), ve(e, 0, 0, n, s, a), ve(e, 0, 0, n, 1, "#fbe7bc52"), ve(e, 0, s - 1, n, 1, "#1b242788"), f && (ve(e, 0, 0, 1, s, "#ffdbac77"), ve(e, n - 1, 0, 1, s, "#2a202357")), e.restore(), e.save(), e.transform(-1, 0.5, 0, 1, u + n, d + n / 2 - s), ve(e, 0, 0, o, s, c), ve(e, 0, s - 1, o, 1, "#1b242788"), f && (ve(e, 0, 0, o, 1.2, "#ffebcd45"), ve(e, o - 1.4, 0, 1.4, s, "#ffe6b936"), s >= 13 && o >= 12)) {
      let y = e.createLinearGradient(0, 0, 0, s);
      y.addColorStop(0, "#abdbed23"), y.addColorStop(0.6, "#1e263400"), y.addColorStop(1, "#08182650"), ve(e, 0, 1, o, s - 1, y), s >= 38 && (e.strokeStyle = "#071a2880", e.lineWidth = 1, e.strokeRect(2, 3, o - 4, s - 7), ve(e, 3, 4, 1, s - 9, "#a5d1bf3e"), ve(e, 3, 4, o - 5, 1, "#fce3af4c"));
    }
    e.restore();
  }
  function _M(e, t) {
    if (!t) {
      Ca.steps(e, false);
      for (let r = 0; r < 7; r++) {
        let i = -10 + 4 * r, n = 30 - 4 * r;
        et(e, -13 - i, (-13 + i) * 0.5 - n, 13 - i, (13 + i) * 0.5 - n, "#ffe2a5", 1.55);
      }
      for (let r of [-13, 13]) for (let [i, n] of [[-13, 42], [11, 18]]) {
        let o = r - i, s = (r + i) * 0.5 - n;
        Ue(e, o, s, 2.2, gt), Ue(e, o, s - 1, 1.7, "#ffe0a1");
      }
      return;
    }
    Rt(e, -15, -15, 0, 30, 30, 2, "#102632", "#183c45", "#102431"), e.save(), e.transform(1, 0.5, -1, 0.5, 0, -2);
    for (let r = 0; r < 6; r++) ve(e, -12, -12 + 4 * r, 24, 2.6, ["#24353f", "#365059", "#48676a", "#658c8c", "#8ca99c", "#b9d9bc"][r]);
    for (let r of [-15, 12]) {
      ve(e, r, -15, 3, 30, "#83bcaa");
      for (let i = -12; i <= 12; i += 8) ve(e, r, i, 3, 4, "#275359");
    }
    e.restore();
    for (let r of [-14, 14]) {
      for (let i of [-11, 11]) et(e, r - i, (r + i) / 2 - 2, r - i, (r + i) / 2 - 15, "#384d53", 3);
      et(e, r + 11, (r - 11) / 2 - 15, r - 11, (r + 11) / 2 - 15, gt, 4.2), et(e, r + 11, (r - 11) / 2 - 15, r - 11, (r + 11) / 2 - 15, "#a6efd1", 2);
    }
  }
  function LM(e, t, r) {
    r.style !== "car" && (t.type === "nightstand" ? (Pr(e, -4, -31, 18, "#ffd66c62"), Ue(e, -4, -31, 2, "#fff6c2", 0.54)) : t.type === "record" && (e.strokeStyle = "#d8e1da78", e.lineWidth = 0.85, e.beginPath(), e.ellipse(-3, -25, 6.5, 3, 0, 0, Rs), e.stroke(), Ue(e, -3, -25, 1, gt)));
  }
  var e0 = { med: 24, chest: 25, desk: 32, bench: 40, shelf: 54, fridge: 56, locker: 58, bag: 19, tv: 43, cabinet: 48, bed: 25, brace: 44, sofa: 24, machine: 38, cart: 32, rack: 38, nightstand: 36, record: 35, copier: 40 };
  function Xf(e, t, r) {
    if (t.type === "bed" || t.type === "sofa") return Ca.rest.furnish(e, t);
    let { type: i, level: n } = t, o = ["", "#9fdbca", "#75d2e9", "#ffcb72"][n], s = ["#8ba8a5", "#446773", "#233b4b"], l = ["#ddab6b", "#9d623e", "#693d32"], a = ["#ffe2a4", "#cf9046", "#956034"], c = (u, d, f, y) => {
      e.save(), e.transform(1, 0.5, 0, 1, -(u + d) / 2, (d - u) / 4 - f), y(), e.restore();
    };
    if (Ue(e, 1, 3, 26, "#18182180", 0.48), i === "fridge") g8(e, i, false, "shelter"), c(26, 18, 56, () => {
      ve(e, 4, 4, 18, 5, "#236074"), ve(e, 5, 5, 6, 3, o);
      for (let u = 0; u < n; u++) ve(e, 14 + u * 3, 5, 2, 3, o);
      n >= 2 && (ve(e, 12, 20, 10, 16, "#547983"), ve(e, 13, 23, 8, 10, gt), ve(e, 15, 24, 4, 5, "#94cfe0"), ve(e, 14, 31, 6, 2, "#9cd0c7")), n === 3 && (ve(e, 2, 40, 22, 2, "#4b636a"), ve(e, 4, 44, 17, 2, "#67888f"));
    }), n > 1 && Rt(e, -10, -7, 56, 20, 14, 4, ...n === 3 ? a : s);
    else if (i === "cabinet") Rt(e, -14, -9, 0, 28, 18, 46, ...l), c(28, 18, 46, () => {
      for (let u = 0; u < 4; u++) {
        let d = 2 + u * 11;
        ve(e, 2, d, 24, 10, "#422d29"), ve(e, 3, d, 22, 9, u % 2 ? "#ad7244" : "#c18a54"), ve(e, 10, d + 3, 8, 4, gt), ve(e, 11, d + 3, 6, 2, o);
      }
      if (n > 1) for (let u of [1, 25]) ve(e, u, 0, 2, 46, o);
    }), n === 3 && Rt(e, -15, -10, 46, 30, 20, 3, ...a);
    else if (i === "tv") {
      Rt(e, -14, -8, 0, 28, 16, 13, ...l), c(28, 16, 13, () => {
        ve(e, 2, 2, 24, 8, gt), ve(e, 4, 4, 9, 4, "#496270"), ve(e, 20, 5, 3, 2, o);
      }), Rt(e, -5, -3, 13, 10, 6, 5, ...s);
      let u = 24 + n * 4, d = 16 + n * 3;
      Rt(e, -u / 2, -3, 17, u, 6, d, ...s), c(u, 6, 17 + d, () => {
        if (ve(e, 0, 0, u, d, gt), ve(e, 1, d - 2, u - 2, 1, o), t.on) {
          ve(e, 2, 2, u - 4, d - 5, "#f0ad7e"), Ue(e, u - 9, 7, 3, "#fff4bb"), tr(e, "#93646a", 2, d - 7, 8, d - 12, 15, d - 8, u - 3, d - 6, u - 3, d - 5, 2, d - 5), ve(e, 2, d - 7, u - 4, 4, "#55a5ac");
          for (let f = 0; f < 6; f++) ve(e, 3 + (f * 7 + r * 4) % (u - 10), d - 7 + f % 3, 4, 1, "#c9f8da");
          ve(e, 2, 2 + Math.floor(r * 9) % (d - 5), u - 4, 1, "#ffffff3d");
        } else ve(e, u - 4, d - 4, 2, 2, "#ff8068");
      }), t.on && Pr(e, -7, -28, 38, "#ffe19845");
    } else if (i === "brace") {
      for (let u of [-14, 9]) Rt(e, u - 1, -8, 0, 7, 16, 4, ...s), Rt(e, u, -4, 4, 5, 8, 36, ...s);
      for (let u = 0; u < n; u++) Rt(e, -13, -2, 8 + u * 10, 26, 5, 8, ...s);
      c(28, 8, 40, () => {
        for (let u of [true, false]) {
          let d = u ? 2 : 26;
          et(e, d, 1, 28 - d, 33, gt, 5), et(e, d, 1, 28 - d, 33, o, 3);
          for (let f of [2, 33]) Ue(e, d, f, 1.5, "#f9efc2");
        }
      }), Rt(e, -15, -6, 40, 30, 12, 4, ...n === 3 ? a : l);
    }
  }
  function b8(e, t, r, i) {
    let n = e.getContext("2d");
    n.save(), n.scale(2, 2), n.translate(37, 42 + e0[t] * 0.42), Pr(n, 0, -18, 38, "#83e6c328"), Xf(n, { type: t, level: r, on: i }, 0), n.restore();
  }
  function g8(e, t, r, i) {
    Ue(e, 3, 3, 29, "#19111e3e", 0.48), Ue(e, 1, 1, 23, "#13142574", 0.5);
    let n = ["#a9bfba", "#5f827c", "#354a54"], o = ["#d79e56", "#985836", "#6b3b2a"], s = (l, a, c, u) => {
      e.save(), e.transform(1, 0.5, 0, 1, -(l + a) / 2, (a - l) / 4 - c), u(), e.restore();
    };
    if (["fridge", "locker", "shelf"].includes(t)) {
      let l = e0[t], a = t !== "shelf";
      Rt(e, -13, -9, 0, 26, 18, l, ...a ? n : o), s(26, 18, l, () => {
        if (ve(e, 1, 2, 24, l - 5, "#1d3034"), a) if (t === "locker") for (let c = 0; c < 2; c++) {
          let u = 2 + 12 * c;
          if (!(r && c === 0)) {
            ve(e, u, 3, 10, l - 7, c ? "#79928a" : "#8aa79a"), ve(e, u, 3, 1, l - 7, "#c6ddc4"), ve(e, u, 3, 10, 1.4, "#d7e7cb");
            for (let d = 0; d < 3; d++) ve(e, u + 2, 7 + d * 3, 6, 1.4, gt), ve(e, u + 2, 8.4 + d * 3, 6, 0.65, "#d9e5cc"), ve(e, u + 2, l - 10 + d * 1.8, 6, 0.9, "#354952");
            ve(e, u + 1, 24, 4, 10, "#304450"), ve(e, u + 2, 26, 1.8, 6, "#f2c47a"), ve(e, u + 1, 18, 8, 4, gt), ve(e, u + 2, 19, 6, 2, "#f0db9e");
          }
        }
        else if (ve(e, 2, 3, 22, 14, "#dae1d4"), ve(e, 5, 12, 12, 3, gt), ve(e, 5, 12, 12, 1, "#6d8587"), ve(e, 3, 4, 19, 1, "#fff8eb"), Ue(e, 20, 8, 1.5, "#3b8d81"), r) for (let c of [27, 37, 47]) ve(e, 3, c, 20, 1.8, "#68898d"), ve(e, 3, c, 20, 0.7, "#c5e1d4");
        else {
          ve(e, 2, 19, 22, 33, "#c6d3c6"), ve(e, 3, 19, 20, 1.6, "#fffde2"), ve(e, 5, 22, 3, 10, "#485565"), ve(e, 13, 23, 7, 8, "#efaf59"), Ue(e, 16, 23, 1.5, "#bf5841");
          for (let c = 0; c < 2; c++) ve(e, 14, 26 + 2 * c, 4, 1, "#945231");
          for (let c = 0; c < 7; c++) ve(e, 5 + 2.4 * c, 46, 1.3, 4, "#5b767b");
        }
        else for (let c = 0; c < 3; c++) {
          let u = 16 + c * 16;
          if (ve(e, 1, u, 24, 2, "#c3945e"), ve(e, 2, u, 22, 0.9, "#ffe5aa"), ve(e, 2, u + 2, 22, 1.5, "#060f19"), !r) if (c) for (let d = 0; d < 3; d++) {
            let f = 3 + d * 7;
            ve(e, f, u - 9, 6, 9, c === 1 ? "#81a8a0" : "#ba7c4a"), ve(e, f + 1, u - 6, 4, 3, "#f6d58e"), ve(e, f, u - 10, 6, 1.5, c === 1 ? "#e0ede2" : "#dba564"), ve(e, f, u - 9, 0.7, 8, "#ffefc07c");
          }
          else for (let d = 0; d < 5; d++) {
            let f = 3 + d * 4;
            ve(e, f, u - 11 + d % 3, 3.6, 11 - d % 3, ["#d5ae67", "#bc5643", "#529897"][d % 3]), ve(e, f, u - 9 + d % 3, 3.6, 1, "#f8edc9c7"), ve(e, f, u - 3, 3.6, 1, "#462922ac");
          }
        }
      });
    } else if (t === "desk" || t === "bench") {
      for (let l of [-15, 11]) for (let a of [-8, 5]) Rt(e, l, a, 0, 4, 4, 20, ...o);
      if (Rt(e, -17, -10, 18, 34, 20, 5, ...t === "desk" ? o : n), !r) {
        Rt(e, -12, -6, 23, 13, 12, 2, "#eee2b3", "#bfb599", "#988b75"), e.save(), e.transform(1, 0.5, -1, 0.5, 0, -25);
        for (let l = 0; l < 4; l++) ve(e, -10, -4 + l * 2, l === 3 ? 5 : 9, 0.85, l === 0 ? "#b66245" : "#555454");
        et(e, -3, 5, 6, -6, gt, 2), et(e, -2, 4, 6, -6, "#ebb15e", 1), e.restore(), Ue(e, 10, -15, 5, "#3b22245c", 0.48), t === "desk" ? (e.beginPath(), e.ellipse(14, -20, 2.6, 3, 0, 0, Rs), e.strokeStyle = "#efd4a1", e.lineWidth = 1.6, e.stroke(), ve(e, 6, -24, 8, 8, "#b45236"), Ue(e, 10, -16, 4, "#973e2c", 0.45), ve(e, 7, -23, 1.3, 7, "#f29a5d"), Ue(e, 10, -24, 4.3, "#fff0ce", 0.54), Ue(e, 10, -24, 3, "#51362f", 0.47)) : Rt(e, 10, 1, 23, 5, 5, 8, "#fff1ae", "#ba5439", "#79342a");
      }
      if (t === "bench" && i === "farm") {
        Rt(e, -12, -7, 23, 24, 13, 6, ...o);
        for (let l = -8; l < 12; l += 6) {
          let a = -29 + l * 0.5;
          ve(e, l, a - 9, 2, 9, "#6ba958"), tr(e, "#92ca68", l, a - 4, l - 7, a - 10, l + 1, a - 8), tr(e, "#c8e68c", l, a - 5, l + 6, a - 13, l, a - 10);
        }
      } else if (t === "bench" && i === "kitchen") {
        Rt(e, -12, -7, 23, 21, 14, 3, ...o);
        for (let l = 0; l < 6; l++) Ue(e, l * 7 % 11 - 6, -29 - l * 7 % 6, 3, l % 2 ? "#8abd64" : "#c65437");
        Ue(e, 13, -31, 6, "#d8dfd0", 0.52), Ue(e, 13, -31, 4, "#332e2d", 0.45);
      } else if (t === "bench") {
        if (Rt(e, 0, -9, 23, 15, 4, 14, ...n), e.save(), e.transform(1, 0.5, 0, 1, 5, -39.5), ve(e, 1, 1, 13, 11, gt), !r) for (let l = 0; l < 3; l++) ve(e, 3, 3 + l * 2.7, 7 + l, 1.3, "#8ae1b5");
        e.restore();
      }
    } else if (t === "bag") {
      Rt(e, -12, -8, 0, 24, 17, 13, "#909b5d", "#54624e", "#364839"), Rt(e, -10, -6, 13, 20, 13, 4, "#a3af6a", "#68794d", "#414b39"), e.save(), e.transform(1, 0.5, -1, 0.5, 0, -17);
      for (let l of [-8, 4]) ve(e, l, -6, 3.5, 13, "#504733"), ve(e, l, -5, 1, 11, "#947548");
      ve(e, -10, -1, 20, 1.4, "#374436"), e.restore();
      for (let l of [-4, 4]) et(e, l, -17 + l / 2, l, -21 + l / 2, gt, 2.5);
      et(e, -4, -23, 4, -19, gt, 3), et(e, -4, -24, 4, -20, "#ccab6c", 1), s(24, 17, 14, () => {
        for (let l of [4, 16]) ve(e, l, 0, 4, 13, "#483d2b"), ve(e, l, 6, 4, 3, "#eec77b");
      });
    } else {
      let l = t === "med", a = l ? ["#f4eed6", "#e3dbbd", "#999f93"] : o;
      if (Rt(e, -13, -9, 0, 26, 18, 16, ...a), Rt(e, -14, -10, 15, 28, 20, 3, ...n), r) Rt(e, -11, -7, 18, 22, 14, 0.7, gt, gt, gt), Rt(e, -13, -10, 18, 26, 3, 13, ...a);
      else {
        if (Rt(e, -13, -9, 18, 26, 18, 5, ...a), e.save(), e.transform(1, 0.5, -1, 0.5, 0, -23), l) ve(e, -2, -7, 4, 14, "#c94337"), ve(e, -7, -2, 14, 4, "#c94337");
        else {
          for (let c of [-4, 3]) ve(e, -13, c, 26, 1, "#80502e");
          for (let c of [-10, 6]) {
            ve(e, c, -9, 4, 18, "#39434b");
            for (let u of [-6, 6]) Ue(e, c + 2, u, 1, "#e6bc76");
          }
        }
        e.restore();
      }
      s(26, 18, 18, () => {
        if (l) ve(e, 10, 3, 6, 13, "#ba4032"), ve(e, 6, 7, 14, 5, "#ba4032");
        else {
          for (let c of [3, 19]) ve(e, c, -1, 4, 18, "#354045"), ve(e, c, 3, 4, 3, "#8e8671"), ve(e, c, 13, 4, 2, "#c4b092");
          ve(e, 10, 0, 6, 6, "#462d24"), ve(e, 11, 1, 4, 4, "#ffce63");
        }
      });
    }
  }
  var v8 = 'bold 13px system-ui,"Microsoft YaHei",sans-serif';
  function PM(e, t, r, i, n = "#ffdb80") {
    e.font = v8, e.textAlign = "center", e.textBaseline = "middle", t = Math.round(t), r = Math.round(r);
    let o = Math.ceil(e.measureText(i).width) + 18;
    return e.fillStyle = "#07141b8a", e.beginPath(), e.roundRect(t - o / 2 - 1, r - 10, o + 2, 24, 6), e.fill(), e.fillStyle = "#0d2428f7", e.beginPath(), e.roundRect(t - o / 2, r - 11, o, 22, 5), e.fill(), e.strokeStyle = n + "ac", e.lineWidth = 1, e.stroke(), e.fillStyle = n, e.fillText(i, t, r + 0.5), o;
  }
  function FM(e, t, r) {
    let i = Math.max(t, r), n = e.createRadialGradient(t * 0.46, r * 0.42, 0, t * 0.5, r * 0.46, 0.7 * i);
    n.addColorStop(0, "#425449"), n.addColorStop(0.63, "#142b30"), n.addColorStop(1, "#07181f"), ve(e, 0, 0, t, r, n);
    for (let o = -t / 2; o < r + t / 2; o += 34) et(e, 0, o, t, o + t / 2, "#99c4b109"), et(e, 0, o, t, o - t / 2, "#99c4b109");
  }
  function DM(e, t, r, i) {
    let n = r.growth < 180, o = t.task === "安睡" || t.task === "打盹", s = o || Math.sin(i * 1.8 + t.child) > 0.973, l = Math.sin(i * (o ? 1.4 : 3) + t.child), a = ["#ffbf65", "#8bdacb", "#f7a2a1"][t.child % 3];
    if (Ue(e, 0, 0, 16, "#071c2177", 0.44), n) {
      for (let c of [-11, 10]) et(e, c, -9, c, 2, "#644732", 3);
      tr(e, "#714e37", -16, -11, 7, -19, 17, -12, 14, -5, -5, 0, -16, -4), tr(e, "#dae6dc", -14, -11, 7, -17, 15, -12, -5, -5), e.translate(-3, -7 + l * 0.5), e.rotate(-0.25), Ue(e, 4, -4, 10, a, 0.64), et(e, 1, -8, 6, -2, "#ffecd0", 2), e.translate(-4, 0);
    } else {
      let c = t.moving ? Math.sin(i * 12) * 3 : 0;
      for (let u of [-1, 1]) et(e, u * 3, -9, u * (3 + c), -2, "#324954", 4), Ue(e, u * (3 + c), -2, 3, "#222e38", 0.6);
      e.translate(0, -7 + (t.moving ? Math.abs(c) * -0.45 : l * 0.55)), tr(e, a, -7, 0, -5, -11, 5, -11, 7, 0), et(e, -5, -8, -8, -3 + l, "#ffcc92", 3), et(e, 5, -8, 9, -5 - l, "#ffcc92", 3), et(e, -5, -4, 5, -4, "#fff1c4", 2), e.translate(0, -5);
    }
    Ue(e, 0, -12, 8.8, "#734832", 1.02), Ue(e, 0, -11, 7.8, "#f5c28b"), Ue(e, 0, -16, 8.5, a, 0.6), ve(e, -8, -16, 16, 2, "#fff0c7"), Ue(e, 0, -21, 2.5, "#ffebc0");
    for (let c of [-3, 3]) s ? et(e, c - 1, -11, c + 1, -11, gt, 1) : Ue(e, c, -11, 1, gt, 1.28);
    Ue(e, 0, -7.6, 1.5, "#a25747", 0.48), o || (et(e, 8, -4, 13, -8 + l * 2, "#92653c", 2.5), Ue(e, 13, -10 + l * 2, 3, "#47bdb2"), Ue(e, 13, -11 + l * 2, 1.6, "#fdf5c2"));
  }
  function Yh(e) {
    let { w: t, h: r } = e, i = Date.now(), n = e.roomHud;
    if (n && n.w === t && n.h === r && i - n.now < 250) return n;
    let o = [];
    for (let s of ["fieldkit", "indoor", "rail", "touch", "joystick", "hint", "tools", "stock", "time", "quests", "radar"]) {
      let l = document.getElementById?.(s)?.getBoundingClientRect?.();
      l?.width && l.height && o.push({ id: s, x: l.x + l.width / 2, y: l.y + l.height / 2, r: l.width / 2 + 4, v: l.height / 2 + 4 });
    }
    return e.roomHud = { w: t, h: r, rects: o, now: i };
  }
  function w8(e, t) {
    let { c: r, w: i, h: n, dpr: o } = e, s = e.time || 0, l = t.p, a = !!e.g?.night, c = i < 610, u = n < 555, d = Yh(e), f = c && !u, y = f ? Math.min(n * 0.38, Math.max(136, ...d.rects.filter((I) => I.id === "fieldkit" || I.id === "indoor").map((I) => I.y + I.v))) : 0, g = u ? 74 : c ? y : 90, M = u ? 95 : c ? Math.min(182, n * 0.23) : 150, p = n - g - M, m = l.placing, T = t.bounds || { x: 0, y: 0, w: 10, h: 8 }, A = (T.w + T.h) * 32, S = A * 0.5 + 134, V = (T.x - T.y + (T.w - T.h) * 0.5) * 32, $ = (T.x + T.y + (T.w + T.h - 2) * 0.5) * 16, N = e.zoom / e.base, O = m ? oo(Math.min((i - 16) / (A + 32), p / (S - 58)), 0.46, 1.95) : oo(Math.min(f ? (i - 4) / (A - 20) : 1.88, Math.max(f ? 0.83 : 0.94, p / (S + 10))) * N, f ? 0.53 : 0.63, 2.7), R = oo(Math.ceil(O * o), 2, 4), F = e.roomStamp;
    (!F || F.kind !== t.kind || F.id !== t.id || F.night !== a || F.level !== t.floor || F.walls !== t.walls || F.scale < R) && (F = e.roomStamp = jM(t, a, R));
    let W = m || f && N <= 1 ? 0 : Math.max(0, A * 0.5 + 44 - i * 0.48 / O), H = m ? 0 : Math.max(0, S * 0.5 + 9 - p * 0.5 / O), D = V + oo(ti(l) - V, -W, W), v = m ? $ - 8 : $ - (f ? 14 : 39) + oo(pr(l) - $, -H, H), b = Math.round(i / 2 - D * O), k = Math.round(g + p / 2 - v * O), h = [];
    if (e.roomPick = { ox: b, oy: k, z: O, hits: h, placing: m }, r.save(), r.setTransform(o, 0, 0, o, 0, 0), FM(r, i, n), r.translate(b, k), r.scale(O, O), r.imageSmoothingEnabled = true, r.imageSmoothingQuality = "medium", Pr(r, 30, 123, 388, "#040d13f5", 0.52), r.drawImage(F.pic, -304, -143, 672, 460), e.g.d.sandbox && e.street) for (let I of F.panes) {
      let L = I, z = L.a < 0 ? 0 : 1, G = e.street(t, z);
      if (r.save(), r.translate(-304, -143), r.scale(1 / F.scale, 1 / F.scale), r.transform(L.a, L.b, L.c, L.d, L.e, L.f), r.beginPath(), r.rect(1, 0, 66, 42), r.clip(), r.drawImage(G, 0, 0, 68, 42), Jh(e.g, t.id, t.floor)) {
        et(r, 1, 40, 66, 40, "#9b6e45", 3);
        for (let le of [1, 19, 43, 61]) et(r, le, 41, le + 4, 36, "#f4c087", 1.5);
        r.restore();
        continue;
      }
      let J = Mi(e.g, t.id, t.floor), X = J === "open";
      if (X) for (let le of [0, 57]) ve(r, le, 0, 11, 42, a ? "#17314088" : "#a5f0fa66"), ve(r, le, 17, 11, 2.6, "#263838");
      else m8(r, a), ve(r, 0, 17, 68, 2.6, "#263838"), et(r, 14, 0, 1, 31, "#eeffff55", 1.3);
      for (let le of X ? [10, 55] : [20, 45]) ve(r, le, 0, 2.8, 43, "#2b383b"), ve(r, le, 0, 0.7, 43, "#debf91");
      if (X || (ve(r, 41, 19, 8, 5, gt), ve(r, 42, 20, 6, 2, "#e7bd78")), J === "broken") for (let [le, de] of [[4, 0], [25, 2], [55, 32], [1, 40]]) et(r, 17, 22, le, de, "#ddffffce", 1.2);
      r.restore();
    }
    a && Pr(r, 0, 63, 312, "#24345930", 0.64), e.g?.d?.showNoise && !m && wy(r, e.g, t);
    let x = ti(t.door), E = pr(t.door);
    Pr(r, x, E, 46, "#66efbf66", 0.55);
    let j = e.g.d.baseId === t.id ? e.g.d.baseRoom : oi(e.g, t.id)?.room;
    if (j && j.floor === t.floor) {
      let I = ti(j), L = pr(j);
      Pr(r, I, L - 2, 34, "#52ffd88a", 0.55), tr(r, "#80fbd5bb", I - 11, L, I, L - 7, I + 11, L, I + 7, L, I + 7, L + 5, I + 2, L + 5, I + 2, L, I - 2, L, I - 2, L + 5, I - 7, L + 5, I - 7, L);
    }
    r.save(), r.transform(1, 0.5, -1, 0.5, x, E);
    for (let I = 0; I < 2; I++) {
      let L = -3 + I * 7;
      et(r, -9, L, 0, L + 5, "#80ffd3", 3), et(r, 0, L + 5, 9, L, "#80ffd3", 3);
    }
    if (r.restore(), m) for (let I = 0; I < 80; I++) {
      let L = I % 10, z = Math.floor(I / 10), G = 32 * (L - z), J = 16 * (L + z), X = m.tiles[I];
      L < T.x || z < T.y || L >= T.x + T.w || z >= T.y + T.h || (tr(r, X ? "#49e6b654" : "#50293166", G, J - 15, G + 30, J, G, J + 15, G - 30, J), X && (et(r, G - 5, J, G + 5, J, "#d5ffddce", 1.6), et(r, G, J - 4, G, J + 4, "#d5ffddce", 1.6)));
    }
    for (let I of l.path || []) Ue(r, ti(I), pr(I), 3, "#ffd072");
    if (!m && e.g?.d.drops?.length) {
      let I = /* @__PURE__ */ new Set();
      for (let L of Di(e.g)) {
        let z = Math.round(L.x) + 10 * Math.round(L.y);
        if (I.has(z)) continue;
        I.add(z);
        let G = Math.hypot(L.x - l.x, L.y - l.y) <= vn, J = ti(L) + (G ? 22 : 0), X = pr(L) + (G ? 8 : 0);
        k1(r, J, X, s, G), h.push({ x: J * O + b, y: X * O + k, w: 18 * O, h: 32 * O, parcel: L.id });
      }
    }
    let w = Fy(t), Y = [], U = t.enemies || [], q = [w || l, ...U, ...Po(e.g, t), ...i2(e.g, t)], B = gc(e.g);
    B && q.push(B);
    let _ = t.walls || [], Q = t.stairs || [], K = [...t.hatches || [], ...t.markers || []], Z = w ? q.slice(1) : q;
    for (let I of [..._, ...t.spots, ...Q, ...K, ...Z].sort((L, z) => pr(L) - pr(z))) {
      let L = ti(I), z = pr(I);
      if (r.save(), r.translate(L, z), _.includes(I)) {
        if ((m || q.some((G) => pr(G) < z && Math.abs(ti(G) - L) < 38 && z - pr(G) < 38)) && (r.globalAlpha = 0.4), I.type === "beam") for (let G = 0; G < 3; G++) Rt(r, -19, -9 + G * 6, G * 3, 38, 6, 5, "#cb9560", "#615042", "#442f27");
        else Qf(r, F, I, (G) => Ca.barrier(G, I, t));
        e.cutting && (Ue(r, 0, -15, 6, "#612d27"), et(r, -3, -15, 3, -15, "#ffc18e", 2), h.push({ x: L * O + b, y: z * O + k, w: 16 * O, h: 24 * O, spot: I }));
      } else if (U.includes(I)) {
        let G = oo(I.hp / (I.maxHp || 15), 0, 1);
        Ue(r, 0, 1, 18, "#df634778", 0.48), r.save(), r.scale(1.12, 1.12), Io(r, "zombie", I.facing || 0, s + (I.seed || 0) % 5, !!I.moving, I.stun > 0 ? "hurt" : "", I.seed || 0), r.restore(), ve(r, -18, -57, 36, 6, "#241b22"), ve(r, -17, -56, 34 * G, 4, "#f57155"), ve(r, -17, -56, 34 * G, 1, "#ffd6a7"), h.push({ x: L * O + b, y: z * O + k, w: Math.max(15, 18 * O), h: 58 * O, enemy: I });
      } else if (K.includes(I)) {
        if (I.type === "hatch") {
          Rt(r, -15, -15, 0, 30, 30, 2, "#302a25", "#1d2121", "#23393b");
          for (let G = 0; G < 4; G++) Rt(r, -14, -14 + G * 7, 2, 28, 6, 2, "#a96f42", "#5b4439", "#5e3d2d");
          et(r, -21, -2, 21, -2, "#edb658", 4);
        } else {
          Rt(r, -12, -9, 0, 24, 18, 14, "#ddae6b", "#855e43", "#664834"), Rt(r, -10, -8, 14, 20, 15, 1, t.worksite === "rubble" ? "#c9b79f" : "#639da9", "#33403a", "#35505d");
          for (let G of [-4, 0, 4]) et(r, G - 6, -18 + G * 0.5, G + 5, -12 + G * 0.5, "#eee6cf", 1.3);
        }
        h.push({ x: L * O + b, y: z * O + k, w: 24 * O, h: 22 * O, spot: I }), Y.push({ s: I, x: L * O + b, y: (z - 38) * O + k, stair: true });
      } else if (Q.includes(I)) {
        let G = I.id === "up" ? 45 : 20;
        (m || q.some((J) => pr(J) < z && Math.abs(ti(J) - L) < 30 && z - pr(J) < G + 6)) && (r.globalAlpha = 0.53), Pr(r, 0, -5, 40, "#69dbc58e", 0.53), Qf(r, F, I, (J) => _M(J, I.id === "down")), e.cutting && I.id === "up" && (Ue(r, 0, -26, 8, "#612d27"), et(r, -4, -26, 4, -26, "#ffc18e", 2)), h.push({ x: L * O + b, y: z * O + k, w: Math.max(18, 25 * O), h: (G + 4) * O, spot: I }), Y.push({ s: I, x: L * O + b, y: (z - G - 18) * O + k, stair: true });
      } else if (I.child != null) {
        let G = e.g.d.society.families[I.child].child, J = "child" + I.child, X = Math.hypot(I.x - l.x, I.y - l.y) < 0.65 ? 22 : 0, le = "#ffdb91";
        r.translate(X, 0), Pr(r, 0, -5, 21, le + "77", 0.5), DM(r, I, G, s), Y.push({ s: { ...I, name: G.name + " · " + I.task, resident: J, person: true, tint: le }, x: (L + X) * O + b, y: (z - 45) * O + k }), h.push({ x: (L + X) * O + b, y: z * O + k, w: Math.max(16, 17 * O), h: 38 * O, resident: J });
      } else if (I === B || I.resident) {
        let G = I === B, J = G ? I.id : I.resident, X = !G && e.g.d.society.persons[J].hostile, le = Math.hypot(I.x - l.x, I.y - l.y) < 0.6 ? G ? 22 : -22 : 0, de = X ? "#ff9276" : G ? "#58f2db" : J === "merchant" ? "#ffda7d" : "#9ff7bd";
        r.translate(le, 0), Ue(r, 0, 1, 18, de + "50", 0.5), r.strokeStyle = de, r.lineWidth = 1.8, r.stroke(), r.scale(1.15, 1.15), ni(r, J, I.facing, s, !!I.moving, "", G ? I.outfit : e.g.personOutfit(J));
        let ce = G ? I.label : X ? "敌对 · " + (Lt[J] || "陆小满") : J === "merchant" ? "行商 · 换物" : Lt[J] + " · 交谈";
        Y.push({ s: { ...I, name: ce, person: true, tint: de }, x: (L + le) * O + b, y: (z - 68) * O + k }), G || h.push({ x: (L + le) * O + b, y: z * O + k, w: Math.max(16, 18 * O), h: 58 * O, resident: J });
      } else if (I === l) {
        let G = e.g?.d?.panic > 0, J = e.g?.d?.lesson?.id === (e.g?.controlId || "bo");
        Ue(r, 0, 0, 20, "#0619269a", 0.51), Ue(r, 0, 0, 19, G ? "#ff6c5780" : "#ffc94550", 0.5), r.strokeStyle = G ? "#ff947c" : "#ffd16a", r.lineWidth = 1.6, r.beginPath(), r.ellipse(0, 0, 18, 9, 0, 0, Rs), r.stroke(), r.scale(f ? 1.44 : 1.23, f ? 1.44 : 1.23), ni(r, e.g?.controlId || "bo", l.facing ?? 1.3, s, !!l.moving, e.g?.actionPose || (t.progress > 0 || J ? "work" : ""), e.g?.personOutfit?.(e.g.controlId) || e.g?.outfit);
      } else {
        let G = t.style === "car" ? 37 : t.style === "hospital" && I.type === "bed" ? 39 : I.type === "desk" ? 44 : e0[I.type] || 24, J = q.some((ce) => pr(ce) < z && Math.abs(ti(ce) - L) < (ce === w ? 48 : 32) && z - pr(ce) < G + (G <= 25 ? 5 : 10));
        (J || m) && I !== w && (r.globalAlpha = J ? 0.32 : 0.44);
        let X = r2(I, t), le = e.g.controlId || "bo", de = I === w ? { id: le, style: t.style, gear: e.g.personOutfit?.(le) || e.g.outfit || {} } : null;
        if (de && (Pr(r, 0, -9, 48, "#ffda7666", 0.63), r.beginPath(), r.ellipse(0, 1, 31, 16, 0, 0, Rs), r.lineWidth = 1.4, r.strokeStyle = "#ffcd75", r.stroke()), X && r.scale(-1, 1), I.furniture) {
          Pr(r, 0, -4, 32, "#67e4c558", 0.58), I.type === "tv" && I.on ? Xf(r, I, s) : Qf(r, F, I, (ce) => Xf(ce, I, s), de);
          for (let ce = 0; ce < I.level; ce++) {
            let re = 6 * ce - 3 * (I.level - 1);
            Ue(r, re, 11, 3, gt), Ue(r, re, 11, 1.9, I.level === 3 ? "#ffce74" : "#9ff7da");
          }
        } else I.empty || (Pr(r, 0, -6, 42, "#ffad4563", 0.58), Pr(r, 0, -G, 34, "#ffe67140")), Qf(r, F, I, (ce) => {
          Ca.prop(ce, I, t) ? LM(ce, I, t) : g8(ce, I.type, I.empty, t.kind);
        }, de);
        if (X && r.scale(-1, 1), de && I.type === "bed") {
          let ce = X ? 24 : -24, re = -43 + Math.sin(s * 2) * 1.25;
          for (let ee of [0, 1]) {
            let ie = ce + (X ? 7 : -7) * ee, oe = re - 7 * ee, ge = 3 + ee;
            for (let [we, xe] of [[gt, 3.1], ["#fff1be", 1.45]]) et(r, ie, oe, ie + ge, oe, we, xe), et(r, ie + ge, oe, ie, oe + ge, we, xe), et(r, ie, oe + ge, ie + ge, oe + ge, we, xe);
          }
        }
        h.push({ x: L * O + b, y: z * O + k, w: Math.max(20, 24 * O), h: (G + 12) * O, spot: I }), Y.push({ s: I, x: L * O + b, y: (z - (de ? 56 : G + 21)) * O + k });
      }
      r.restore();
    }
    for (let I of e.g?.d?.fx || []) I.room === t.id && I.time > 0 && HM(r, I);
    for (let I = 0; I < 36; I++) {
      let L = I * 47 + s * 0.5, z = V + A * 0.31 * Math.cos(I * 65) + 10 * Math.sin(L), G = $ - 31 + A * 0.105 * Math.sin(I * 12) + 7 * Math.cos(L);
      r.globalAlpha = 0.27 + 0.24 * Math.sin(L * 2), ve(r, z, G, 1.5, 1.5, "#ffef9b");
    }
    if (r.globalAlpha = 1, r.setTransform(o, 0, 0, o, 0, 0), m) {
      let I = e.roomHover;
      if (I?.plan === m) {
        let { x: L, y: z } = I;
        if (L >= T.x && z >= T.y && L < T.x + T.w && z < T.y + T.h) {
          r.translate(ti(I) * O + b, pr(I) * O + k), r.scale(O, O);
          let G = m.tiles[z * 10 + L];
          if (tr(r, G ? "#7affb1ca" : "#ff816ba6", 0, -16, 32, 0, 0, 16, -32, 0), G) {
            r.globalAlpha = 0.86;
            let J = { x: L, y: z, type: m.type, level: m.level || 1, on: true };
            r2(J, t) && r.scale(-1, 1), Xf(r, J, s);
          }
        }
      }
      r.restore();
      return;
    }
    if (l.decorWork) {
      let I = l.decorWork, L = ti(I) * O + b, z = (pr(I) - (I.op === "make" || I.op === "move" ? 18 : e0[I.type] + 14)) * O + k;
      ve(r, L - 26, z - 4, 52, 8, gt), ve(r, L - 24, z - 2, 48 * t.progress, 4, "#8df4c5");
    }
    Y.push({ s: { ...t.door, id: "door", name: t.floor ? "安全梯" : "出口" }, x: x * O + b - 30 * O, y: (E + 25) * O + k }), h.push({ x: x * O + b, y: E * O + k + 14 * O, w: 26 * O, h: 27 * O, spot: { ...t.door, id: "door" } });
    let P = d.rects.slice(), C = h.filter((I) => I.spot && !I.badge && I.spot.id !== "door");
    for (let { s: I, x: L, y: z, stair: G } of Y.sort((J, X) => +!!X.stair - +!!J.stair)) {
      let J = I.empty, X = I.id === "door", le = t.focus === I.id, de = Math.hypot(l.x - I.x, l.y - I.y);
      if (I.furniture && !le && de > 1.2) continue;
      let ce = u ? 68 : c ? Math.max(112, y - 62) : 94, re = Math.max(ce + 30, n - (u ? 88 : c ? 137 : 130)), ee = L < 13 || L > i - 13 || z < ce - 15 || z > re + 15, ie = !e.cutting && (I.type === "bed" || I.type === "sofa"), oe = I.person || X || G || le || de < 3.4 || ie && de < 5;
      if (J && (ee || !oe)) continue;
      let ge = I.person ? I.tint : X || I.furniture || G ? "#87f3c8" : J ? "#d4cbb2" : "#ffdc87", we = L < 13 ? "‹" : L > i - 13 ? "›" : z < ce ? "⌃" : "⌄", xe = ie ? I === w ? I.name : I.type === "bed" ? "床 · 睡觉" : "沙发 · 小息" : G ? I.id === "up" ? e.cutting ? "拆除上行楼梯" : "↑ 上楼" : I.id === "down" ? "↓ 下楼" : I.name : J ? I.fixture ? I.name + " · 空" : "空 · 可存" : I.furniture ? I.name + " Lv." + I.level : I.name, Ne = ee ? G || X || le || I.person ? we + " " + I.name : we : oe ? xe : "";
      r.font = v8;
      let Ce = Ne ? Math.ceil(r.measureText(Ne).width / 2) + 12 : 14, ye = oo(L, Ce + 3, i - Ce - 3), be = oo(z, ce, re), te = ye, se = be, pe = 1 / 0, _e = ee ? [0] : [0, -Ce - 18, Ce + 18];
      for (let Ae = 0; Ae < 26; Ae++) {
        let Oe = Math.ceil(Ae / 2) * (Ae % 2 ? -26 : 26);
        if (Math.abs(Oe) >= pe) break;
        let Le = be + Oe;
        if (!(Le < ce || Le > re)) for (let ue of _e) {
          let he = ye + ue;
          if (he < Ce + 3 || he > i - Ce - 3 || P.some((me) => Math.abs(he - me.x) < Ce + me.r && Math.abs(Le - me.y) < 13 + me.v) || q.some((me) => Math.abs(he - ti(me) * O - b) < Ce + (me === w ? 28 : 18) * O && Le > pr(me) * O + k - (me === w ? 50 : 65) * O - 13 && Le < pr(me) * O + k + 13)) continue;
          let ae = C.some((me) => (I !== me.spot || Le > z + 1) && Math.abs(he - me.x) < Ce + me.w * 0.74 && Le > me.y - me.h - 7 && Le < me.y + 11), fe = Math.hypot(ue, Oe) + (ae ? 76 : 0) + (Oe > 0 && !X ? 7 : 0);
          fe < pe && (te = he, se = Le, pe = fe);
        }
      }
      if (I !== w && !ee && (Math.abs(z - se) > 18 || Math.abs(L - te) > Ce)) {
        let Ae = z + 8 * O;
        et(r, L, Ae, te, se, "#0e2026b8", 2.6), et(r, L, Ae, te, se, ge + "e0", 1.2), Ue(r, L, Ae, 2.7, gt), Ue(r, L, Ae, 1.8, ge);
      }
      if (Ne) PM(r, te, se, Ne, ge), le && t.progress > 0 && (ve(r, te - 22, se + 14, 44, 5, gt), ve(r, te - 21, se + 15, 42 * oo(t.progress, 0, 1), 3, ge));
      else {
        let Ae = se + Math.sin(s * 2 + L) * 2;
        Pr(r, te, Ae, 21, "#ffca6999"), Ue(r, te, Ae, 9, gt), tr(r, "#ffe994", te, Ae - 7, te + 2, Ae - 2, te + 6, Ae, te + 2, Ae + 2, te, Ae + 7, te - 2, Ae + 2, te - 6, Ae, te - 2, Ae - 2);
      }
      P.push({ x: te, y: se, r: Ce, v: 13 }), I.resident ? h.push({ x: te, y: se + 4, w: Ce, h: 17, resident: I.resident, badge: true }) : I.person || h.push({ x: te, y: se + 4, w: Ce, h: 17, spot: I, badge: true });
    }
    if (e.cutting) for (let I of t.trims || []) {
      let L = ti(I.pixel) * O + b, z = (pr(I.pixel) - I.height) * O + k;
      Ue(r, L, z, 10, "#142c30"), Ue(r, L, z, 8, "#ae472e"), et(r, L - 4, z, L + 4, z, "#ffe5a9", 2.6), h.push({ x: L, y: z + 2, w: 11, h: 13, spot: I });
    }
    r.restore();
  }
  function HM(e, t) {
    let r = 1 - oo(t.time / (t.duration || 0.42), 0, 1), i = ti(t), n = pr(t) - 29, o = (t.tx - t.ty) * 32, s = (t.tx + t.ty) * 16 - 26, l = t.critical ? "#ff987a" : t.miss ? "#c3dbda" : "#ffda84";
    if (e.save(), r < 0.52) {
      if (e.globalAlpha = 1 - r * 1.9, t.ranged) et(e, i, n, o, s, "#f6a74966", 5), et(e, i, n, o, s, "#fff3b3", 1.5), Pr(e, i, n, 26, "#ffb84acc");
      else {
        let a = Math.atan2(s - n, o - i);
        e.beginPath(), e.arc(i, n, 24 + r * 14, a - 1.3, a + 1.1), e.strokeStyle = "#fff6cb", e.lineWidth = 3, e.stroke();
      }
      t.miss || Pr(e, o, s, 25, "#ff8559ed");
    }
    e.globalAlpha = Math.min(1, (1 - r) * 4), e.font = 'bold 16px system-ui,"Microsoft YaHei",sans-serif', e.textAlign = "center", e.lineWidth = 3, e.strokeStyle = gt, e.fillStyle = l, e.strokeText(t.text || "", o, s - 40 - r * 27), e.fillText(t.text || "", o, s - 40 - r * 27), e.restore();
  }
  function Kh(e, t, r) {
    let i = e.roomPick;
    if (!i) return { x: -1, y: -1 };
    let { ox: n, oy: o, z: s, hits: l } = i;
    if (!i.placing) for (let d = l.length - 1; d >= 0; d--) {
      let f = l[d];
      if (f.enemy && Math.abs(t - f.x) < f.w * 0.84 && r >= f.y - f.h * 0.91 && r <= f.y + 3) return { x: f.enemy.x, y: f.enemy.y, enemy: f.enemy };
      if (f.resident && Math.abs(t - f.x) <= f.w && r >= f.y - f.h && r <= f.y + 10) return { resident: f.resident };
    }
    for (let d = l.length - 1; !i.placing && d >= 0; d--) {
      let f = l[d];
      if (Math.abs(t - f.x) <= f.w && r >= f.y - f.h && r <= f.y + 10) return f.parcel ? { parcel: f.parcel } : f.enemy ? { x: f.enemy.x, y: f.enemy.y, enemy: f.enemy } : { x: f.spot.x, y: f.spot.y, spot: f.spot.id };
    }
    let a = (t - n) / s, c = (r - o) / s, u = { x: Math.round(a / 64 + c / 32), y: Math.round(c / 32 - a / 64) };
    return i.placing && (e.roomHover = { ...u, plan: i.placing }), u;
  }
  var hr = { fridge: { name: "冰箱", cost: { parts: 3, wood: 1 }, capacity: 12, keys: ["food", "water", "grain", "meat"] }, tv: { name: "电视", cost: { parts: 2, wood: 2 } }, cabinet: { name: "储物柜", cost: { wood: 3, parts: 1 }, capacity: 20, keys: Object.keys(He) }, bed: { name: "休息床", cost: { wood: 4 } }, brace: { name: "加固支架", cost: { stone: 3, parts: 1 } } }, js = (e) => zi(e.items) + Object.values(e.contents).reduce((t, r) => t + r, 0), _s = (e) => hr[e.type].capacity * e.level, WM = ({ type: e, level: t }) => {
    switch (e) {
      case "fridge":
        return 12 * t + " 格，单独存放食物和随身物品";
      case "cabinet":
        return 20 * t + " 格，开启基地仓库并保护本楼寄存品";
      case "tv":
        return "每秒减压 " + (0.4 * t).toFixed(1) + "，多台取最高值";
      case "bed":
        return "恢复 " + (25 + t * 15) + " 体力，压抑减少 " + (5 + t * 5);
      case "brace":
        return "整栋减伤 " + 10 * t + "%，上限 65%";
    }
  };
  function yh(e) {
    e.d.furniture ??= { next: 1, pieces: [] };
    for (let t of e.d.furniture.pieces) t.floor ??= e.d.baseFloor || 0;
  }
  var Go = (e) => oi(e, e.d.inside?.id), x8 = (e) => Go(e)?.furniture || e.d.furniture, vc = (e) => Kr(e, e.d.inside?.id), wc = (e) => x8(e)?.pieces || [], ru = (e, t) => wc(e).find((r) => r.id === t), t0 = (e) => wc(e).filter((t) => !t.packed), M8 = (e, t) => t.floor ?? e.d.baseFloor ?? 0, r0 = (e, t) => !t.packed && M8(e, t) === (e.d.inside?.floor || 0), im = (e) => wc(e).filter((t) => r0(e, t));
  function S8(e) {
    return (e.linkWorld?.peerHomes?.has(e.d.inside?.id) ? e.linkWorld.village?.pieces() || [] : im(e)).map((r) => ({ ...r, furniture: true, empty: false, name: hr[r.type].name }));
  }
  var Ic = (e) => !!e.d.inside && (e.d.sandbox ? Ut(e, e.d.inside.id) && !Jt(e) : e.byId.get(e.d.inside.id)?.kind === "shelter");
  function nm(e, t) {
    return !e.d.sandbox || t.type !== "cabinet" || t0(e).some((r) => r !== t && r.type === "cabinet") ? false : t0(e).some((r) => r !== t && hr[r.type].capacity && js(r)) || !Go(e) && Object.keys(He).some((r) => e.stock[r] > 0) || Object.values(e.d.containers).some((r) => r.roomId === e.d.inside.id && r.items.some((i) => i.deposited));
  }
  function Ls(e, t = e.d.baseId) {
    let r = t === e.d.baseId ? e.d.furniture : oi(e, t)?.furniture;
    return Math.min(0.65, (r?.pieces || []).reduce((i, n) => i + (!n.packed && n.type === "brace" ? n.level : 0), 0) / 10);
  }
  function om(e) {
    return Ic(e) ? 0.4 * Math.max(0, ...im(e).map((t) => t.type === "tv" && t.on ? t.level : 0)) : 0;
  }
  function k8(e) {
    let t = [];
    return e % 10 && t.push(e - 1), e % 10 < 9 && t.push(e + 1), e >= 10 && t.push(e - 10), e < 70 && t.push(e + 10), t;
  }
  var Na = (e) => Math.round(e.y) * 10 + Math.round(e.x);
  function sm(e, t, r, i) {
    if (!Number.isInteger(t) || !Number.isInteger(r) || t < 0 || r < 0 || t > 9 || r > 7) return false;
    let n = r * 10 + t, o = Na(e.door), s = e.bounds || { x: 0, y: 0, w: 10, h: 8 };
    if (n === o || n === 65 || n === Na(e.p) || e.spots.some((u) => Na(u) === n) || e.gaps?.some((u) => Na(u) === n) || e.enemies?.some((u) => Na(u) === n)) return false;
    let l = new Set([...e.spots.filter((u) => u.id !== i), ...e.stairs || [], ...e.hatches || [], ...e.markers || []].map(Na)), a = /* @__PURE__ */ new Set([...l, ...(e.walls || []).map(Na)]);
    for (let u = 0; u < 80; u++) (u % 10 < s.x || u % 10 >= s.x + s.w || Math.floor(u / 10) < s.y || Math.floor(u / 10) >= s.y + s.h) && a.add(u);
    if (a.has(n)) return false;
    a.add(n), l.add(n);
    let c = /* @__PURE__ */ new Set([o]);
    for (let u of c) for (let d of k8(u)) a.has(d) || c.add(d);
    return c.size + a.size === 80 && [...l].every((u) => k8(u).some((d) => c.has(d)));
  }
  var E8 = { make: "制作", move: "摆放", upgrade: "升级", pack: "收回", rest: "休息", scrap: "拆除" };
  function Qh(e, t) {
    let r = yt(e, "salvage", e.controlId), i = {};
    for (let [n, o] of Object.entries(hr[t.type].cost)) {
      let s = o * t.level + (t.level - 1) * (t.level - 2) / 2;
      i[n] = Math.max(1, Math.floor(s * (0.5 + 0.06 * r)));
    }
    return i;
  }
  function Xh(e, t) {
    return !e.d.sandbox || !Go(e) && e.hasLocker && (t.type !== "cabinet" || t0(e).some((r) => r !== t && r.type === "cabinet"));
  }
  function BM(e, t, r = 1) {
    let i = hr[t].cost;
    return e === "make" ? i : e === "upgrade" ? Object.fromEntries(Object.entries(i).map(([n, o]) => [n, o + r - 1])) : {};
  }
  function am(e, t, r, i) {
    let n = yt(e, t === "scrap" ? "salvage" : "build", e.controlId), o = { make: 4, move: 2, upgrade: 4 + i * 2, pack: 2, rest: 7, scrap: 3 + i }[t];
    return { cost: BM(t, r, i), seconds: t === "rest" ? o : o / ((1 + 0.18 * n) * _i(e, "work")), energy: t === "rest" ? 0 : Math.max(1, Math.ceil(o * 0.9 - n)) };
  }
  function I8(e, t, r, i = "") {
    let n = Xe(e), o = n.p;
    Ot(e), o.placing = { type: r, id: i, level: ru(e, i)?.level || 1, tiles: Array.from({ length: 80 }, (s, l) => sm(n, l % 10, Math.floor(l / 10), i)) }, t.close(), t.begin();
  }
  function A8(e, t, r, i, n, o, s) {
    if (e.d.manualJob || e.d.farmWork) return t.toast("请先完成或取消当前工作");
    let l = ru(e, n), a = e.d.inside, { cost: c, seconds: u, energy: d } = am(e, r, i, l?.level || 1);
    if (!e.canCraft(c)) return t.toast("需要 " + Gt(c));
    if (e.d.stamina < d) return t.toast("需要 " + d + " 体力");
    if (!Ht(e, { x: o, y: s }, true)) return t.toast("这里无法靠近");
    a.decorWork = { op: r, type: i, id: n, x: o, y: s, floor: a.floor || 0, seconds: u, energy: d, cost: c, level: l?.level }, t.close(), t.begin();
  }
  function O8(e, t, r) {
    let i = t.p, n = i.decorWork, { op: o, type: s, id: l, x: a, y: c, cost: u, seconds: d, energy: f } = n, y = (p) => {
      Ot(e), e.notify(p, "quiet");
    }, g = ru(e, l);
    if (!Ic(e) || (n.floor ?? i.floor) !== i.floor || Se(i, n) > 1.1 || l && (!g || g.level !== n.level || !g.packed && !r0(e, g) || o !== "move" && (g.packed || g.x !== a || g.y !== c))) return y("家具位置变化，工作已中断");
    if (i.facing = Math.atan2((a - i.x + c - i.y) * 0.5, a - i.x - c + i.y), i.progress = Math.min(1, i.progress + r / d), i.progress < 1 - 1e-8) return;
    let M = e.linkWorld?.peer?.();
    if ((o === "make" || o === "move") && M?.room === i.id && M.floor === i.floor && Se(M, { x: a, y: c }) < 0.95) return y("同伴在摆放位置，请让出空地后重试");
    if ((o === "make" || o === "move") && !sm(t, a, c, l)) return y("此处已被占用或会堵住通道");
    if (o === "upgrade" && g.level >= 3 || ["pack", "scrap"].includes(o) && (js(g) || nm(e, g)) || o === "rest" && g.ready > e.d.time) return y("家具状态已变化，请重新选择");
    if (e.d.stamina < f) return y("体力不足，工作已中断");
    if (o === "scrap" && !Xh(e, g) && wt(e, Qh(e, g))) return y("背包装不下回收材料，请先腾出空间");
    if (!e.payMaterials(u)) return y("材料不足，工作已中断");
    if (e.d.stamina -= f, o === "make") {
      let p = x8(e), m = Go(e) ? "privateDecor" + (e.d.privateDecorNext = (e.d.privateDecorNext || 0) + 1) : "decor" + p.next++;
      p.pieces.push({ id: m, type: s, x: a, y: c, floor: i.floor || 0, level: 1, contents: {}, on: s === "tv" });
    } else if (o === "move") Object.assign(g, { x: a, y: c, floor: i.floor || 0, packed: false });
    else if (o === "upgrade") g.level++;
    else if (o === "pack") e.linkWorld?.village?.open.delete(g), g.packed = true;
    else if (o === "scrap") {
      let p = Qh(e, g), m = Xh(e, g), T = m ? e.stock : e.bag;
      for (let [A, S] of Object.entries(p)) T[A] = (T[A] || 0) + S;
      wc(e).splice(wc(e).indexOf(g), 1), m2(e), Ot(e), e.notify("拆除" + hr[s].name + " · " + (m ? "入库 " : "放入背包 ") + Gt(p), "build");
      return;
    } else o === "rest" && (g.ready = e.d.time + 45, e.d.stamina = Math.min(100, e.d.stamina + 25 + g.level * 15), e.d.stress = Math.max(0, (e.d.stress || 0) - 5 - g.level * 5));
    s === "cabinet" && (o === "make" || o === "move") && xn(e), Ot(e), e.notify(o === "rest" ? "休息完毕，体力恢复，压抑下降" : E8[o] + hr[s].name + "完成", "story");
  }
  function lm(e, t) {
    if (!Ic(e) || e.d.panic > 0) return "";
    let { placing: r, decorWork: i, progress: n, path: o } = e.d.inside;
    return !r && !i ? t("furnMenu", "布置家具", "good") : "<b>" + (r ? "点绿色地格放置" + hr[r.type].name : o.length ? "走近中" : E8[i.op] + " · " + Math.floor(n * 100) + "%") + "</b> " + t("furnCancel", "取消");
  }
  function cm(e, { x: t, y: r }, i) {
    if (!Ic(e)) return false;
    let n = e.d.inside.placing;
    return n ? (sm(Xe(e), t, r, n.id) ? A8(e, i, n.id ? "move" : "make", n.type, n.id, t, r) : i.toast("请点绿色地格，预留入口、通道和容器空间"), true) : false;
  }
  function kc(e, t = 1, r = true) {
    return '<canvas width="148" height="160" data-furn="' + e + '" data-level="' + t + '" data-on="' + +r + '" aria-hidden="true" class="furnThumb"></canvas>';
  }
  function dm() {
    if (!(typeof document > "u")) for (let e of document.querySelectorAll("canvas[data-furn]")) b8(e, e.dataset.furn, +e.dataset.level, !!+e.dataset.on);
  }
  function T8(e) {
    if (!e.d.sandbox) return "制作和升级从基地库存扣料。";
    let t = e.linkWorld || e.d.pairEpoch || e.def?.saveKey?.startsWith("fogharbor.pair."), r = e.vault ? "基地库存、" : "", i = t ? "在线时可用本楼自建且未共用的柜子和冰箱。联机时不取原有容器的寄存品。" : "本楼自建柜、冰箱和原有容器中的有效寄存品都能供料。未拾取的物品不计入。";
    return "可直接使用" + r + "背包材料。" + i;
  }
  function C8(e, t, r, i) {
    let n = i?.level || 0, o = hr[r], s = !!i, { cost: l, seconds: a, energy: c } = am(e, s ? "upgrade" : "make", r, n || 1), u = !e.canCraft(l) || e.d.stamina < c, d = Object.entries(l).map(([y, g]) => {
      let M = e.materialCount(y);
      return '<span class="' + (M < g ? "warn" : "") + '">' + Ze(y, 19) + He[y] + " <b>" + M + "/" + g + "</b></span>";
    }).join(""), f = s ? "升级至 Lv." + (n + 1) : o.name;
    return '<article class="furnPlan' + (u ? " limited" : "") + '"><div class="furnModel">' + kc(r, n + 1) + "<strong>" + f + "</strong></div><p>" + N8(e, { type: r, level: n + 1 }) + '</p><div class="furnBill">' + d + '</div><div class="furnTerms">' + Ze("clock", 15) + a.toFixed(1) + ' 秒<span class="' + (e.d.stamina < c ? "warn" : "") + '">' + Ze("energy", 16) + c + " 体力</span></div>" + t(s ? "furnUpgrade:" + i.id : "furnPlace:" + r, (s ? "升级" : "摆放") + o.name, "good", u) + "</article>";
  }
  function VM(e, { show: t, cmd: r }) {
    let i = wc(e).filter((d) => d.packed), n = Math.round(Ls(e, e.d.inside.id) * 100), o = im(e), s = e.d.inside.floor || 0, l = (d, f, y) => d.length ? "<h3>" + f + '</h3><div class="furnOwned">' + d.map((g) => r(y + ":" + g.id, kc(g.type, g.level, g.on) + "<span>" + hr[g.type].name + " <small>Lv." + g.level + "</small></span>")).join("") + "</div>" : "", a = '<div class="furnStats"><span>' + Ze("shield", 19) + "整栋减伤 <b>" + n + "%</b></span><span>" + Ze("clock", 18) + "每秒减压 <b>" + om(e).toFixed(1) + "</b></span><span>" + Ze("energy", 18) + "体力 <b>" + Math.floor(e.d.stamina) + "</b></span></div>";
    a += l(o, "本层 · 走近使用", "furnVisit") + l(i, "已收回 · 重新摆放", "furnMove");
    let c = Object.keys(hr);
    e.d.sandbox && !vc(e) && c.unshift(...c.splice(c.indexOf("cabinet"), 1)), a += '<div class="storeHeading"><h3>制作家具</h3><small>材料 · 可用 / 所需</small></div><p class="explain">点绿色地格选位置，完工时扣除材料。' + T8(e) + '</p><div class="furnPlans">' + c.map((d) => C8(e, r, d)).join("") + "</div>";
    let u = Xe(e).floors;
    if (u > 1) {
      a += '<p class="explain">跨层移动家具时，先在原处收回，再到目标楼层摆放。</p>';
      for (let d = 0; d < u; d++) if (d !== s) {
        let f = t0(e).filter((y) => M8(e, y) === d);
        f.length && (a += '<p class="explain">' + (d + 1) + " 楼" + f.map((y) => hr[y.type].name + " Lv." + y.level).join("、") + "</p>");
      }
    }
    t("布置家具", a, (Go(e) ? "个人住处" : "团队基地") + " · " + (s + 1) + " 楼 · 室内施工", "widePanel storeRoom"), dm();
  }
  var N8 = (e, t) => t.type === "cabinet" && Go(e) ? "保护本楼寄存品，可存装备和物资，共 " + _s(t) + " 格" : WM(t);
  function em(e, t, r, i) {
    let n = i.endsWith("In"), o = i.startsWith("bag"), l = (n ? o ? e.bag : e.stock : t.contents)[r] || 0;
    return !Number.isSafeInteger(l) || l < 1 ? 0 : n ? Math.max(0, Math.min(l, _s(t) - js(t))) : o ? Oo(e, r, l) : l;
  }
  function $M(e, t, r, i, n, o) {
    let s = i === "out", l = i === "stock", a = s ? "取" : "存", c = s ? t.contents : l ? e.stock : e.bag, u = s ? n ? ["bagOut", "stockOut"] : ["bagOut"] : [l ? "stockIn" : "bagIn"], d = e.d.sandbox ? Object.keys(He) : [...hr[t.type].keys], f = d.indexOf(o);
    f > 0 && d.unshift(...d.splice(f, 1));
    let y = "";
    for (let g of d) {
      let M = c[g] || 0;
      if (!M) continue;
      let p = u.map((A) => {
        let S = em(e, t, g, A), V = "furnTransfer:" + t.id + ":" + g + ":" + A, $ = A === "stockOut" ? "转库存" : a, N = r.cmd(V, $ + " 1", A === "stockOut" ? "" : "good", !S), O = S > 1 ? r.cmd(V + ":all", $ + (S < M ? " " + S : "整组")) : "";
        return N + O;
      }).join(""), m = ["柜内 " + (t.contents[g] || 0), "背包 " + (e.bag[g] || 0)];
      n && m.push("库存 " + (e.stock[g] || 0));
      let T = s && !em(e, t, g, "bagOut") ? wt(e, { [g]: 1 }) : "";
      y += um(g, He[g] + " ×" + M, m, p, T ? '<small class="warn">' + T + "</small>" : "");
    }
    return y;
  }
  function zM(e, t, r, i, n, o) {
    let { cmd: s, wrap: l } = r, a = vc(e), c = a && !Go(e), u = js(t), d = _s(t) - u;
    a ? o ? i = "bag" : i || (i = c && !Object.keys(He).some((m) => e.bag[m] > 0) && Object.keys(He).some((m) => e.stock[m] > 0) ? "stock" : "bag") : i = "out", i === "stock" && !c && (i = "bag");
    let f = (m, T) => s("furnView:" + t.id + ":" + m, T, m === i ? "selected" : ""), y = n0(e, u, _s(t), kc(t.type, t.level, t.on));
    a ? y += '<div class="subtab storeTabs">' + f("bag", "背包存入") + (c ? f("stock", "库存转存") : "") + f("out", "从柜取出") + "</div>" : y += '<p class="explain">先布置储物柜，才能存入冰箱。可先用房间原有的柜子临时寄存，保留 1 个游戏日。</p>' + l(s("furnMenu", "布置家具", "good")), n && (y += '<div role="status" class="msg">' + n + "</div>"), i !== "out" && d <= 0 && (y += '<p class="warn">柜子已满，可取出物品腾出空间，或补齐已有的同批堆叠。</p>'), c && i !== "out" && (y += '<p class="explain">返营物资自动入库。点「库存转存」可移到柜内。</p>'), i === "out" && c && (y += '<p class="explain">「取」放进背包，「转库存」交给基地。</p>');
    let g = Ra($M(e, t, r, i, c, o), i === "out" ? "柜内物资" : i === "stock" ? "基地库存" : "随身物资"), M = i === "bag" ? s0(e, r, t.id, "furnPut", d, true, t.items || [], false, o) : i === "out" ? o0(e, r, t.items || [], t.id, "furnTake") : "", p = Ra(M, i === "out" ? "柜内装备和弹药" : "随身装备和弹药");
    return y += o && !Object.hasOwn(He, o) ? p + g : g + p, !g && !M && (y += '<p class="storeEmpty">' + (i === "bag" ? "背包里暂无可存入的物品。" : i === "stock" ? "基地库存为空。" : "柜内已空。") + "</p>"), y;
  }
  function tu(e, t, r, i = "", n = "", o = "") {
    let { show: s, cmd: l, wrap: a } = r, c = hr[t.type], u = '<div class="furnCurrent">' + kc(t.type, t.level, t.on) + "<div><strong>" + c.name + " · Lv." + t.level + "</strong><p>" + N8(e, t) + "</p></div></div>", d = "";
    if (c.capacity && (e.linkWorld?.village && vc(e) && e.linkWorld.village.inspect(t), d += zM(e, t, r, n, i, o), d += "<h3>家具管理</h3>", e.linkWorld?.village && vc(e))) {
      let T = e.linkWorld.village.open.has(t);
      d += a(l("furnShare:" + t.id, T ? "停止共用" : "与同伴共用", T ? "warn" : "good")) + '<p class="explain">' + (T ? "同伴可以存取这里的物品。断线后自动停止共用。" : "柜内物品仅你可见。允许共用后，同伴可以取走柜内物品。") + "</p>";
    }
    d += '<section class="furnManage"><div>' + u, t.type === "tv" ? d += '<div class="furnUse">当前压抑 ' + Math.round(e.d.stress || 0) + " / 100" + l("furnPower:" + t.id, t.on ? "关闭电视" : "打开电视", "good") + "</div>" : t.type === "bed" ? d += '<div class="furnUse">当前体力 ' + Math.round(e.d.stamina) + " / 100" + E1(e, t.id, l) + "</div>" : t.type === "brace" && (d += '<div class="furnUse">当前避难所减伤 ' + Math.round(Ls(e, e.d.inside.id) * 100) + "%</div>");
    let f = nm(e, t), y = !!js(t) || f, { seconds: g, energy: M } = am(e, "scrap", t.type, t.level), p = Qh(e, t), m = Xh(e, t) || !wt(e, p);
    d += a(l("furnMove:" + t.id, "搬动") + l("furnPack:" + t.id, "收回", "", y) + l("furnMenu", "布置家具")) + '<p class="explain">拆解 Lv.' + yt(e, "salvage") + " · 回收 " + Gt(p) + "</p>" + l("furnScrap:" + t.id, "拆除 · " + g.toFixed(1) + " 秒 · " + M + " 体力", "warn", y || !m || e.d.stamina < M), f ? d += '<p class="warn">仓库或室内寄存仍在使用，请先清空或增建一个储物柜。</p>' : js(t) ? d += '<p class="explain">清空存货后才可收回或拆除。</p>' : m || (d += '<p class="warn">背包装不下回收材料。</p>'), d += "</div>" + (t.level < 3 ? C8(e, l, t.type, t) : "") + "</section>", (t.level < 3 || c.capacity) && (d += '<p class="explain">' + (t.level < 3 ? "升级材料 · 可用 / 所需。" : "") + T8(e) + "</p>"), s(c.name + " · Lv." + t.level, d, i || (Go(e) ? "个人住处" : "团队基地") + " · 室内", "widePanel storeRoom"), dm();
  }
  function qM(e, t, r, i, n) {
    if (!hr[t.type].capacity || !Object.hasOwn(He, r) || !e.d.sandbox && !hr[t.type].keys.includes(r) || !["bagIn", "stockIn", "bagOut", "stockOut"].includes(i)) return "无效物资";
    if (Go(e) && i.startsWith("stock")) return "公共仓库在团队基地";
    if (!vc(e) && i !== "bagOut") return "请先建造储物柜";
    let o = i.startsWith("bag") ? e.bag : e.stock, s = i.endsWith("In"), [l, a] = s ? [o, t.contents] : [t.contents, o];
    if (!(l[r] >= 1)) return "物资不足";
    let c = em(e, t, r, i);
    if (!c) return s ? "容量已满" : wt(e, { [r]: 1 }) || "背包放不下";
    let u = n ? c : 1;
    l[r] -= u, a[r] = (a[r] || 0) + u;
    let d = e.d.firstSteps;
    return d?.active && t.type === "cabinet" && (s ? d.deposit = { id: t.id, key: r } : d.deposit?.id === t.id && d.deposit.key === r && (d.retrieved = true)), (s ? "已存入" : i === "stockOut" ? "已转至基地库存" : "已取到背包") + " " + He[r] + " ×" + u + (n && l[r] > 0 ? "，其余留在原处" : "");
  }
  function tm(e, t, r, i = "", n = "", o = "") {
    let { cmd: s, wrap: l, show: a } = r, c = hr[t.type], u = e.linkWorld.village.boxes.get(t.id), d = "";
    if (i && (d += '<div class="msg">' + i + "</div>"), t.shared && c.capacity && u) {
      e.linkWorld.observeBox(t.id, u);
      let f = zi(u.items), y = o || n === "in" || !n && !f, g = Ra(s0(e, r, t.id, "furnCoPut", _s(t) - f, false, u.items, false, o), "从背包存入"), M = Ra(o0(e, r, u.items, t.id, "furnCoTake"), "柜内物品") || '<p class="storeEmpty">柜内已空。</p>';
      d += n0(e, f, _s(t), kc(t.type, t.level, t.on)) + '<p class="explain">同伴允许存取。物资由屋主保管，取放确认前请保持连接。</p><div class="subtab storeTabs">' + s("furnCoView:" + t.id + ":in", "存入物品", y ? "selected" : "") + s("furnCoView:" + t.id + ":out", "取出物品", y ? "" : "selected") + "</div>" + (y ? g + M : M + g);
    } else d += '<div class="furnCurrent">' + kc(t.type, t.level, t.on) + "<p>" + (t.shared ? "等待屋主同步柜内物品，请稍后重新打开。" : c.capacity ? "柜子暂未开放。屋主可以在家具面板中选择「与同伴共用」。" : "这件家具由屋主管理。") + "</p></div>";
    a(c.name + " · Lv." + t.level, d + l(s("close", "返回")), i || "同伴住处　/　室内", "widePanel storeRoom"), dm();
  }
  function GM(e, t, r, i) {
    if (t !== "furnCoTake" && t !== "furnCoPut" && t !== "furnCoView") return true;
    let [n, o, s] = r.split(":"), l = e.linkWorld, a = l.village.pieces().find((y) => y.id === n), c = l.village.boxes.get(n);
    if (!a?.shared || !c || !hr[a.type].capacity) return i.toast("同伴已停止共用"), true;
    if (e.d.panic || e.d.dead || Se(e.d.inside, a) > 1.1) return true;
    if (t === "furnCoView") return tm(e, a, i, "", o), true;
    let u = t === "furnCoPut", d = () => u ? i0(e, c.items, o, _s(a) - zi(c.items), s === "all", false, false) : Es(e, c.items, o, s === "one"), f = (y) => {
      let g = l.village.pieces().find((M) => M.id === n);
      g && e.linkWorld === l && !l.closed ? tm(e, g, i, y, u ? "in" : "out") : i.toast(y);
    };
    return l.boxes.act(n, c, u ? "stashPut" : "stashTake", d, f, { kind: "chest", x: a.x, y: a.y }), true;
  }
