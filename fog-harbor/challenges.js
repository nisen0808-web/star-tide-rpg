  var Ds = { dusk: { name: "最后一班渡轮", tag: "守夜人", goal: "顶住五波尸潮", detail: "渡轮正在接人。你留在码头外的街区，最后一波结束前不能倒下。每波之间会收到补给。", action: "攻击", bonus: "急救", seconds: 150 }, echo: { name: "雾中的另一边", tag: "感染者", goal: "让 6 名幸存者转化", detail: "你已经失去人类的记忆。循着脚步追赶逃离的幸存者，靠近后撕咬。被咬的人经过 3 秒才会转化，随后跟着你。", action: "撕咬", bonus: "疾行", seconds: 90 } }, yg = (e) => "fogport.trial.v1." + e;
  function z0(e) {
    try {
      return Math.max(0, Math.min(99999, Number(localStorage.getItem(yg(e))) || 0));
    } catch {
      return 0;
    }
  }
  function bg(e) {
    if (harborSavesStale()) return 0;
    let t = Math.max(z0(e.id), e.score);
    try {
      localStorage.setItem(yg(e.id), String(t));
    } catch {
    }
    return t;
  }
  var hg = (e, t) => t.reduce((r, i) => !r || Se(e, i) < Se(e, r) ? i : r, null), mg = ["lin", "ye", "yan", "tao", "xu", "bo"];
  function u3(e, t, r) {
    let i = Math.ceil(Se(t, r) * 6);
    for (let n = 1; n < i; n++) if (!e.nav.free(t.x + (r.x - t.x) * n / i, t.y + (r.y - t.y) * n / i)) return false;
    return true;
  }
  var $0 = class {
    constructor(t, r) {
      if (!Object.hasOwn(Ds, t)) throw Error("Unknown trial");
      this.id = t, this.spec = Ds[t], this.infected = t === "echo", this.elapsed = 0, this.wave = 0, this.cool = 0, this.rush = 0, this.meds = 3, this.score = 0, this.converted = 0, this.done = false, this.won = false, this.target = null;
      let i = this.g = new di(null, true, true, r), n = i.d;
      if (gr(i), i.trial = this, i.started = true, i.pending.length = 0, i.all = i.all.filter((o) => o.kind !== "survivor"), i.resetSolids(), n.enemies = [], n.wildlife.animals = [], this.runners = [], n.time = this.infected ? 85 : 100, this.origin = { x: i.p.x, y: i.p.y }, this.notice = "", this.hideAt = 0, this.infected) for (let o = 0; o < 9; o++) this.summon(o);
      else this.nextWave();
      this.reveal();
    }
    get left() {
      return Math.max(0, this.spec.seconds - this.elapsed);
    }
    get units() {
      return this.infected ? this.runners.filter((t) => t.state === "alive") : this.g.d.enemies;
    }
    get mark() {
      return this.units.includes(this.target) ? this.target : hg(this.g.p, this.units);
    }
    message(t, r = 2) {
      this.notice = t, this.hideAt = this.elapsed + r;
    }
    summon(t) {
      let r = this.g, i = r.p, n = this.infected ? this.runners : r.d.enemies, o = this.infected && t === 0 ? 3 : 5, s = this.infected ? o + Math.min(10, t * 1.2) : 6 + r.random() * 2, l;
      for (let d = 0; d < 70 && !l; d++) {
        let f = r.random() * Math.PI * 2, y = d < 45 ? s : o, g = Math.round(i.x + y * Math.cos(f)), M = Math.round(i.y + y * Math.sin(f));
        if (!r.nav.free(g, M) || n.some((m) => m.x === g && m.y === M)) continue;
        let p = r.nav.route({ x: g, y: M }, i, 0.9, 680);
        p?.length && p.length <= s * 2 + 7 && (l = { x: g, y: M, path: p });
      }
      if (!l) {
        let d = this.origin;
        for (let f = 4; f < 22 && !l; f++) for (let y = -f; y <= f && !l; y++) for (let g of [-1, 1]) {
          let M = { x: d.x + y, y: d.y + f * g };
          if (r.nav.free(M.x, M.y) && Se(M, i) > 2 && !n.some((p) => Se(M, p) < 1)) {
            let p = r.nav.route(M, i, 0.9);
            if (p?.length) {
              l = { ...M, path: p };
              break;
            }
          }
        }
      }
      if (!l) return false;
      let a = Math.floor(r.random() * 1e6), c = 5 + (this.wave - 1) * 1.25, u = { ...l, seed: a, facing: 2, wait: 0, cd: 0.3, hp: c, maxHp: c, stun: 0 };
      return this.infected ? this.runners.push({ ...u, state: "alive", path: [], model: mg[t % mg.length] }) : n.push(u), true;
    }
    reveal() {
      let t = this.g, r = Math.round(t.p.x), i = Math.round(t.p.y);
      if (this.tile !== Ye(r, i)) {
        this.tile = Ye(r, i);
        for (let n = -28; n <= 28; n++) for (let o = -28; o <= 28; o++) n * n + o * o < 785 && r + n >= 0 && r + n < 96 && i + o >= 0 && i + o < 96 && t.visited.add(Ye(r + n, i + o));
      }
    }
    nextWave() {
      let t = this.g;
      this.wave++, this.breakUntil = 0, t.d.stamina = 100;
      let r = t.d.kit, i = Pn(t, "main");
      (!i || i.k !== "gun") && (i = { id: "e" + r.next++, k: "gun", hp: Qe.gun.life, stored: false }, r.items.push(i), r.wear.main = i.id), r.ammo = 24, i.hp = Qe.gun.life, t.d.lessons.bo.aim = 3, t.d.lessons.bo.melee = 2;
      for (let n = 0; n < 3 + this.wave; n++) this.summon(n);
      this.message("第 " + this.wave + " 波  ·  收到补给");
    }
    moveTo(t, r) {
      if (this.done) return;
      let i = this.g;
      if (this.target = r && this.units.includes(r) ? r : null, this.reroute = 0, this.target && (i.p.path = []), !this.target) {
        if (!i.nav.free(t.x, t.y)) {
          this.message("请选择能走到的空地", 1);
          return;
        }
        i.p.path = i.nav.route(i.p, t) || [];
      }
    }
    bonus() {
      this.done || this.cool > 0 || (this.infected ? (this.cool = 7, this.rush = 1.8, this.message("疾行", 0.9)) : this.meds && this.g.hp < 100 ? (this.meds--, this.g.hp += 38, this.cool = 2, this.message("体力与生命恢复"), this.g.d.stamina = 100) : this.message(this.meds ? "生命已满" : "已用完急救包", 1));
    }
    attack() {
      let t = this.g, r = t.p;
      if (this.done || t.hot > 0) return;
      if (!this.infected) {
        let n = t.d.repelled;
        t.push(this.units.includes(this.target) ? this.target : null), t.d.repelled > n && (this.score += 100);
        return;
      }
      let i = hg(r, this.units.filter((n) => Se(n, r) <= 1.55 && u3(t, r, n)));
      if (!i) {
        this.message("靠近发出脚步声的幸存者", 0.75);
        return;
      }
      i.state = "bitten", i.until = this.elapsed + 3, t.hot = 0.7, r.swing = 0.4, this.target = null, r.path = [], this.message("转化中  ·  3 秒");
    }
    runner(t, r) {
      let i = this.g, n = i.p;
      t.wait -= r, t.state === "bitten" && this.elapsed >= t.until && (t.state = "turned", t.wait = 0, this.converted++, this.score += 150, this.message("已有 " + this.converted + " 名同类跟随"));
      let o = t.state === "turned", s = Se(n, t);
      if (t.wait <= 0) {
        if (t.wait = 0.55 + i.random() * 0.55, o) t.path = s > 2 ? i.nav.route(t, n, 1.65) || [] : [];
        else if (s < 6.5 || !t.path.length) {
          let l = -1 / 0;
          for (let a = 0; a < 10; a++) {
            let c = i.random() * Math.PI * 2, u = 3 + 4 * i.random(), d = { x: Math.round(t.x + u * Math.cos(c)), y: Math.round(t.y + u * Math.sin(c)) };
            if (!i.nav.free(d.x, d.y) || Se(d, this.origin) > 25) continue;
            let f = Se(d, n) * (s < 6.5 ? 1 : 0.12) + i.random() * 2;
            if (f <= l) continue;
            let y = i.nav.route(t, d, 0, 175);
            y?.length && y.length <= 10 && (l = f, t.path = y);
          }
        }
      }
      _t(i.nav, t, r, o ? 3.35 : t.state === "bitten" ? 1.25 : s < 7 ? 2.28 : 1.05);
    }
    attacker(t, r) {
      let i = this.g, n = i.p;
      if (t.stun -= r, t.cd -= r, t.wait -= r, t.stun > 0) {
        t.moving = false;
        return;
      }
      if (Se(t, n) < 1.12 && u3(i, n, t)) {
        t.moving = false, t.cd <= 0 && (t.cd = 1.08, i.hp -= 6, i.flash = 0.4);
        return;
      }
      t.wait <= 0 && (t.wait = 0.44 + i.random() * 0.24, t.path = i.nav.route(t, n, 0.7) || []), _t(i.nav, t, r, 1.05 + this.wave * 0.18);
    }
    finish(t) {
      this.done || (this.done = true, this.won = t, t && (this.score += Math.ceil(this.left) * 5));
    }
    step(t, { x: r = 0, y: i = 0, run: n = false, attack: o = false } = {}) {
      if (this.done || !Number.isFinite(t) || t <= 0) return;
      t = Math.min(t, 0.08);
      let s = this.g, l = s.d, a = s.p;
      this.elapsed += t, l.time += t, this.cool = Math.max(0, this.cool - t), this.rush = Math.max(0, this.rush - t), this.elapsed > this.hideAt && (this.notice = ""), s.hot = Math.max(0, s.hot - t), s.flash = Math.max(0, s.flash - t), a.swing = Math.max(0, (a.swing || 0) - t), l.fx = l.fx.filter((d) => (d.time -= t) > 0), this.target && !this.units.includes(this.target) && (this.target = null, a.path = []);
      let c = n && l.stamina > 4 && (r || i || a.path.length);
      l.stamina = Math.min(100, Math.max(0, l.stamina + t * (c ? -12 : 10)));
      let u = this.rush > 0 ? 6 : c ? 4.2 : 3.16;
      if (r || i) {
        this.target = null, a.path = [];
        let d = r + 2 * i, f = i * 2 - r, y = Math.hypot(d, f);
        Eo(s.nav, a, d * u * t / y, f * u * t / y);
      } else this.target && (Se(a, this.target) < (this.infected ? 1.45 : l.kit.ammo ? 8.75 : 1.6) && u3(s, a, this.target) ? (a.path = [], o = true) : (this.reroute -= t) <= 0 && (a.path = s.nav.route(a, this.target, 1) || [], this.reroute = 0.25)), _t(s.nav, a, t, u);
      if (this.reveal(), o && this.attack(), this.infected) {
        for (let d of this.runners) this.runner(d, t);
        this.converted >= 6 && this.finish(true);
      } else {
        for (let d of l.enemies) this.attacker(d, t);
        l.enemies.length || (this.wave === 5 ? this.finish(true) : this.breakUntil ? this.breakUntil <= this.elapsed && this.nextWave() : (this.breakUntil = this.elapsed + 3, this.message("街道暂时清空  ·  3 秒后下一波", 3)));
      }
      (!this.left || s.hp <= 0) && this.finish(false);
    }
  };
  var gg = /* @__PURE__ */ new WeakMap();
  function q0(e) {
    let t = gg.get(e.visited);
    if (t?.size === e.visited.size) return t;
    let r = new Uint16Array(64), i = [], n = [];
    for (let s of e.visited) r[Math.floor(s / 1152) * 8 + Math.floor(s % 96 / 12)]++;
    for (let s = 0; s < 64; s++) {
      let l = s % 8 * 12, a = Math.floor(s / 8) * 12;
      if (!r[s]) i.push([l, a, 12]);
      else if (r[s] < 144) for (let c = a; c < a + 12; c++) {
        let u = -1;
        for (let d = l; d <= l + 12; d++) d < l + 12 && !e.visited.has(c * 96 + d) ? u < 0 && (u = d) : u >= 0 && (n.push([u, c, d - u]), u = -1);
      }
    }
    let o = { size: e.visited.size, grid: i, strips: n, full: r.filter((s) => s === 144).length };
    return gg.set(e.visited, o), o;
  }
  function vg(e, t, r, i, n, o) {
    let { grid: s, strips: l } = q0(e);
    t.fillStyle = "#04080b";
    for (let [a, c, u] of s) t.fillRect(r + a * n - 0.3, i + c * n - 0.3, u * n + 0.6, u * n + 0.6);
    for (let [a, c, u] of l) t.fillRect(r + a * n - 0.3, i + c * n - 0.3, u * n + 0.6, n + 0.6);
    if (o) {
      t.strokeStyle = "#ffefc820";
      for (let a = 0; a < 96; a += 12) for (let c = 0; c < 96; c += 12) t.strokeRect(r + a * n, i + c * n, n * 12, n * 12);
    }
  }
  function wg(e, t, r, i, n, o) {
    let { grid: s, strips: l } = q0(e);
    t.beginPath();
    function a([c, u, d], f) {
      let y = (c - u) * 32, g = (c + u) * 16 - 16;
      y - 32 * f > i + 1 || y + d * 32 < r - 1 || g > o + 1 || g + (d + f) * 16 < n - 1 || (t.moveTo(y, g), t.lineTo(y + d * 32, g + d * 16), t.lineTo(y + (d - f) * 32, g + (d + f) * 16), t.lineTo(y - f * 32, g + f * 16), t.closePath());
    }
    for (let c of s) a(c, 12);
    for (let c of l) a(c, 1);
    t.fillStyle = "#04080b", t.fill();
  }
  var m3 = { grass: ["#587249", "#64804e", "#728e54", "#7c9756", "#87a05a", "#93a85b", "#a3b463", "#b4bc6b"], dirt: ["#956e48", "#a27c51", "#af895a", "#bc9562", "#c59f69", "#d0aa74", "#d9b580", "#e3c492"], sand: ["#ad905d", "#c1a770", "#c9b27e", "#d1bb87", "#d7c492", "#e3cd9b", "#e9d4a3", "#f3e4b0"], road: ["#293941", "#32444b", "#394c53", "#40535b", "#445860", "#4b5f67", "#52666b", "#5b7172"], concrete: ["#727771", "#7f857f", "#898e86", "#91978e", "#999e96", "#a2a79c", "#afb0a1", "#b9b9a8"], sea: ["#0b4051", "#0e4e60", "#165d6e", "#196b77", "#1e7880", "#298588", "#3d9993", "#61b8a7"], pier: ["#694e3e", "#795b45", "#86664c", "#927050", "#9f7956", "#aa875f", "#b89069", "#c49d76"] }, Hs = 1024, Ga = 512, f3 = /* @__PURE__ */ new Map(), kg = /* @__PURE__ */ new WeakMap(), fE, pE;
  function hE(e, t) {
    let r = Math.imul(e, 521288629) ^ Math.imul(t, 1597334677) ^ 2170731845;
    return r = Math.imul(r ^ r >>> 16, 2146121005), r = Math.imul(r ^ r >>> 15, 2221713035), (r ^ r >>> 16) >>> 0;
  }
  function y3(e, t) {
    let r = hE(e, t) || 1;
    return () => (r ^= r << 13, r ^= r >>> 17, r ^= r << 5, (r >>> 0) / 4294967296);
  }
  function p3(e, t, r) {
    let i = e - 1, n = t - 1, o = y3(r, 841), s = Float32Array.from({ length: e * t }, () => o() * 2 - 1), l = e / Hs, a = t / Ga;
    return (c, u) => {
      c *= l, u *= a;
      let d = Math.floor(c), f = Math.floor(u), y = d & i, g = d + 1 & i, M = (f & n) * e, p = (f + 1 & n) * e, m = c - d, T = u - f;
      return m *= m * (3 - 2 * m), T *= T * (3 - 2 * T), (1 - T) * ((1 - m) * s[M + y] + m * s[M + g]) + T * ((1 - m) * s[p + y] + m * s[p + g]);
    };
  }
  function Ig(e) {
    let t = p3(8, 8, 32), r = p3(32, e ? 64 : 32, 71), i = p3(128, e ? 256 : 128, 90), n = y3(710, 136), o = new Uint8Array(Hs * Ga);
    for (let s = 0; s < Ga; s++) for (let l = 0; l < Hs; l += 2) {
      let a = t(l, s), c = r(l + a * 9, s + a * 4), u = i(l + c * 4, s + c * (e ? 1 : 3)), d = (n() - 0.5) * (e ? 0.38 : 1.06), f = 4 + 2.36 * a + 1.65 * c + u * (e ? 1.23 : 0.96), y = s * Hs + l;
      o[y] = Math.max(0, Math.min(7, f + d | 0)), o[y + 1] = e ? o[y] : Math.max(0, Math.min(7, f - d * 0.7 | 0));
    }
    return o;
  }
  function mE(e) {
    if (f3.has(e)) return f3.get(e);
    let t = typeof OffscreenCanvas == "function" ? new OffscreenCanvas(Hs, Ga) : typeof document < "u" ? document.createElement("canvas") : null;
    if (!t) return null;
    t.width = Hs, t.height = Ga;
    let r = t.getContext("2d", { alpha: false }), i = r.createImageData(Hs, Ga), n = i.data, o = m3[e].map((l) => Number.parseInt(l.slice(1), 16)), s = e === "sea" ? pE ??= Ig(true) : fE ??= Ig(false);
    for (let l = 0, a = 0; l < s.length; l++, a += 4) {
      let c = o[s[l]];
      n[a] = c >>> 16, n[a + 1] = c >>> 8 & 255, n[a + 2] = c & 255, n[a + 3] = 255;
    }
    return r.putImageData(i, 0, 0), f3.set(e, t), t;
  }
  function yE(e, t, r, i) {
    let n = kg.get(e);
    n || (n = {}, kg.set(e, n));
    let o = n[t];
    if (!o) {
      let a = mE(t);
      o = n[t] = a && e.createPattern(a, "repeat") || m3[t][4];
    }
    let s = (r - i) * 32 & Hs - 1, l = (r + i) * 16 & Ga - 1;
    e.save(), e.translate(-s, -l), e.beginPath(), e.moveTo(s, l - 16.6), e.lineTo(s + 33.2, l), e.lineTo(s, l + 16.6), e.lineTo(s - 33.2, l), e.closePath(), e.fillStyle = o, e.fill(), e.restore();
  }
  var Mg = [0, 32, 0, -32], Sg = [-16, 0, 16, 0], Bc = [1, -1, -1, 1], Vc = [0.5, 0.5, -0.5, -0.5];
  function Ua(e, t, r) {
    let i = e + 1 & 3;
    return [Mg[e] + Bc[e] * t + Bc[i] * r, Sg[e] + Vc[e] * t + Vc[i] * r];
  }
  function ft(e, t, r, i, n, o, s) {
    let l = t + 1 & 3, a = Mg[t] + Bc[t] * r + Bc[l] * i, c = Sg[t] + Vc[t] * r + Vc[l] * i, u = Bc[t] * n, d = Vc[t] * n, f = Bc[l] * o, y = Vc[l] * o;
    e.beginPath(), e.moveTo(a, c), e.lineTo(a + u, c + d), e.lineTo(a + u + f, c + d + y), e.lineTo(a + f, c + y), e.closePath(), e.fillStyle = s, e.fill();
  }
  function Nt(e, t, r, i, n, o) {
    e.fillStyle = o, e.fillRect(Math.round(t), Math.round(r), i, n);
  }
  function $c(e, t = 25) {
    let r = (e() - 0.5) * t, i = (e() - 0.5) * t;
    return [Math.round(r - i), Math.round((r + i) * 0.5)];
  }
  function xg(e, t, r, i, n) {
    let o = i() < 0.73 ? 2 : 4;
    Nt(e, t + 1, r, o + 1, 1, "#24333561"), Nt(e, t, r - 1, o, 2, n ? "#937253" : "#61744d"), Nt(e, t, r - 1, o - 1, 1, n ? "#efd6a2" : "#d0ce8e");
  }
  function h3(e, t, r, i, n = false) {
    let o = i() > 0.5, s = i() < 0.48, l = s ? "#506d37" : "#697c38", a = s ? "#bad577" : "#d5d174";
    if (!n && !o && i() < 0.55) {
      Nt(e, t - 1, r, 5, 1, "#3448384d"), Nt(e, t - 1, r - 1, 3, 1, l), Nt(e, t + 1, r - 2, 2, 1, a), Nt(e, t - 2, r - 2, 1, 1, a);
      return;
    }
    if (Nt(e, t - 3, r, 8, 1, "#243b355c"), Nt(e, t - 2, r - 1, 5, 1, l), Nt(e, t - 3, r - 2, 2, 1, "#42683d"), Nt(e, t - 4, r - 3, 2, 1, a), Nt(e, t, r - (o ? 4 : 3), 1, o ? 4 : 3, "#425c32"), Nt(e, t - 1, r - (o ? 5 : 4), 1, 3, a), i() < 0.78 && (Nt(e, t + 2, r - 3, 1, 3, l), Nt(e, t + 3, r - 4, 1, 2, a)), o && (e.beginPath(), e.moveTo(t - 1, r), e.lineTo(t + 2, r - 7), e.lineTo(t + 1, r - 1), e.lineTo(t + 5, r - 3), e.lineTo(t + 2, r), e.closePath(), e.fillStyle = a, e.fill()), n) {
      let c = i() < 0.56 ? "#ffe897" : i() < 0.42 ? "#fa9361" : "#fff4d6";
      Nt(e, t - 2, r - 5, 3, 2, c), Nt(e, t + 2, r - 4, 2, 1, c);
    }
  }
  function bE(e, t, r) {
    let i = r === "grass", n = r === "sand", o = i ? "#324e3948" : "#573f3047", s = i ? "#f7eb8e68" : "#fff1bf87";
    for (let l = 0; l < (i ? 12 : 9); l++) {
      let [a, c] = $c(t, 29);
      Nt(e, a, c, 1 + (t() * 4 | 0), 1, t() < 0.57 ? o : s), t() < 0.35 && Nt(e, a - 1, c - 1, 2, 1, s);
    }
    if (i) {
      let l = t() < 0.29 ? 0 : t() < 0.25 ? 4 : t() < 0.5 ? 2 : 1, a = t() < 0.135;
      for (let c = 0; c < l; c++) {
        let [u, d] = $c(t);
        h3(e, u, d, t, a && t() < 0.7);
      }
    }
    if (t() < (i ? 0.08 : n ? 0.17 : 0.38)) {
      let [l, a] = $c(t, 21);
      xg(e, l, a, t, !i), t() > 0.34 && xg(e, l + 5, a + 1, t, !i);
    }
  }
  function gE(e, t, r, i, n) {
    if (i === "grass" && r !== "road" && r !== "pier") {
      let o = r === "concrete";
      for (let s = 0; s < 32; s += 4) {
        let l = 1 + n() * (o ? 3 : 7);
        if (ft(e, t, s, 0, 4, l, "#7f88433f"), ft(e, t, s, 0, 4, l * 0.56, n() < 0.5 ? "#748c47aa" : "#8b9b4ea6"), n() < 0.2) {
          let [a, c] = Ua(t, s + 2, l * 0.5);
          h3(e, a, c, n);
        }
      }
    } else if (r === "grass" && (i === "sand" || i === "dirt")) {
      let o = i === "sand" ? "#dfc9878f" : "#c6a05a7a";
      for (let s = 0; s < 32; s += 4) if (ft(e, t, s, 0, 4, 1 + n() * 5, o), n() < 0.38) {
        let [l, a] = Ua(t, s + 1, 5);
        Nt(e, l, a, 3, 1, "#edce8698");
      }
    } else if (r === "sand" && i === "sea") {
      ft(e, t, 0, 0, 32, 5, "#947c5561");
      for (let o = 0; o < 32; o += 4) ft(e, t, o, 0, 4, n() * 4, "#607b6759");
    } else if (r === "dirt" && i === "sand") for (let o = 0; o < 32; o += 4) ft(e, t, o, 0, 4, n() * 6, "#e2c8809b");
    else if (i === "road" && r !== "pier" && (ft(e, t, 0, 0, 32, 2, t === 3 || t === 0 ? "#23382d5a" : "#eeeaca33"), n() < 0.18)) {
      let [o, s] = Ua(t, 12 * n() + 10, 2);
      h3(e, o, s, n);
    }
  }
  function vE(e, t) {
    let [r, i] = $c(t, 14), n = t() < 0.5 ? -1 : 1;
    e.beginPath(), e.moveTo(r, i);
    for (let o = 0; o < 5; o++) r += n * (t() * 5 - 1), i += t() * 3 - 1, e.lineTo(r, i), o === 2 && (e.lineTo(r - 1, i - 2), e.lineTo(r + n * 3, i - 3), e.moveTo(r, i));
    e.lineWidth = 1, e.strokeStyle = "#18313b80", e.stroke();
  }
  function wE(e, t, r, i, n, o, s) {
    let l = t === "road";
    if (l) {
      let a = n.map((c) => c === "road");
      if (a.every(Boolean)) {
        let c = o(r, i - 2) !== "road" && o(r, i + 2) !== "road", u = o(r - 2, i) !== "road" && o(r + 2, i) !== "road";
        if (c !== u) {
          let d = c ? 0 : 1, f = s() < 0.2 ? "#f7d177b5" : "#ffd162f2";
          ft(e, d, 4, 14.4, 21, 3.2, f), ft(e, d, 4, 14.4, 21, 0.85, "#fff1be9c");
          for (let y = 0; y < 3; y++) ft(e, d, 4 + s() * 19, 14.7, 1 + s() * 2, 1 + s() * 1.65, "#4551599d");
        }
      }
      for (let c = 0; c < 4; c++) if (!a[c] && n[c] !== "pier") {
        let u = c === 1 || c === 2;
        ft(e, c, 0, 0, 32, 5, "#142833c7");
        for (let d = 0; d < 32; d += 8) s() < 0.055 || (ft(e, c, d, 0, 7.4, 3.1, u ? "#aca891" : "#808c89"), ft(e, c, d, 0, 7.4, 1.3, u ? "#f6e6b8" : "#c7c4b3"));
        ft(e, c, 0, 5.7, 32, 1.45, "#f2edcbad"), s() < 0.48 && ft(e, c, s() * 21, 5.5, 3 + s() * 8, 1.6, "#46585ab3");
      }
      for (let c = 0; c < 2; c++) {
        let u = c ? i : r, d = c ? r : i, f = (p, m) => c ? o(m, p) : o(p, m), y = d, g = d;
        for (; y > d - 3 && f(u, y - 1) === "road"; ) y--;
        for (; g < d + 3 && f(u, g + 1) === "road"; ) g++;
        if (g - y < 1 || g - y > 2) continue;
        let M = (p) => {
          for (let m = y - 2; m <= g + 2; m++) if (f(u + p, m) !== "road") return false;
          for (let m = y; m <= g; m++) if (f(u - p, m) !== "road") return false;
          return true;
        };
        if (!M(1) && !M(-1)) {
          g - y === 1 && d === g && f(u - 1, y) === "road" && f(u - 1, g) === "road" && f(u + 1, y) === "road" && f(u + 1, g) === "road" && f(u - 1, y - 1) !== "road" && f(u + 1, y - 1) !== "road" && f(u - 1, g + 1) !== "road" && f(u + 1, g + 1) !== "road" && ft(e, c, 5, c ? 30.4 : -1.6, 21, 3.2, "#efc467e6");
          continue;
        }
        for (let p = 0; p < 3; p++) {
          let m = 5 + p * 8.2;
          ft(e, c, 5, m, 22, 5.6, s() < 0.22 ? "#e0dbb398" : "#fff3d4ce"), ft(e, c, 5, m, 22, 0.92, "#fffce8ae"), ft(e, c, 7 + 12 * s(), m, 1 + 4 * s(), 2, "#46585990");
        }
      }
      if (s() < 0.045) {
        let c = s() < 0.5 ? 0 : 1;
        ft(e, c, 5, 6, 9, 6, "#26373e"), ft(e, c, 5, 6, 9, 1, "#9c9d8a");
        for (let u = 0; u < 4; u++) ft(e, c, 6 + u * 2, 7, 1, 5, "#657276");
      }
    } else {
      for (let a of [0, 3]) ft(e, a, 0, 0, 32, 1.25, "#26383d95"), ft(e, a, 0, 1.25, 32, 1, "#fcf0d085");
      if (s() < 0.19 && (ft(e, 0, 1, 1, 15, 15, s() < 0.5 ? "#253d4330" : "#e3c99e2b"), ft(e, 0, 15, 1, 1, 15, "#3b4d4b53"), ft(e, 0, 1, 15, 14, 1, "#3b4d4b53")), s() < 0.28) for (let a of [0, 1, 2, 3]) {
        let [c, u] = Ua(a, 3, 3);
        Nt(e, c, u, 2, 1, "#26363a74");
      }
    }
    for (let a = 0; a < 9; a++) {
      let [c, u] = $c(s, 27);
      Nt(e, c, u, s() < 0.24 ? 3 : 1, 1, s() < 0.5 ? "#0f252942" : "#e6dbb74b");
    }
    s() < (l ? 0.29 : 0.21) && vE(e, s);
  }
  function kE(e, t, r, i) {
    let n = t === 0 || t === 3;
    if (r === "pier") {
      ft(e, t, 0, 0, 32, n ? 11 : 5, "#0a3043a5"), n && (ft(e, t, 0, 0, 32, 5, "#302b27"), ft(e, t, 0, 0, 32, 2, t === 3 ? "#765035" : "#624532"));
      return;
    }
    let s = r === "concrete" || r === "road";
    ft(e, t, 0, 0, 32, 15, "#68c3ac40"), ft(e, t, 0, 0, 32, 8, "#79d5b562");
    let l = s && n ? 6 : r === "grass" && n ? 3 : 0;
    if (l) {
      ft(e, t, 0, 0, 32, l, "#324d48"), ft(e, t, 0, 0, 32, l * 0.5, t === 3 ? "#666e58" : "#535d4d");
      for (let a = 1; a < 32; a += 8) ft(e, t, a, 0, 1, l, "#1733399e");
    }
    for (let a = 0; a < 32; a += 4) {
      let c = i() * 2;
      if (ft(e, t, a, l, 4, c + 1, "#d1f6d9c8"), i() < 0.76 && ft(e, t, a, l + c + 1, 4, 1 + i() * 1.2, "#ecf7d9c7"), i() < 0.47) {
        let [u, d] = Ua(t, a, l + 5 + i() * 6);
        Nt(e, u, d, 2 + (i() * 4 | 0), 1, "#b6f1db83");
      }
    }
  }
  function IE(e, t, r) {
    let i = r() < 0.12 ? 6 : 3;
    for (let n = 0; n < i; n++) {
      let [o, s] = $c(r, 22), l = 3 + r() * 9 | 0;
      Nt(e, o - l / 2, s, l, 1, r() < 0.4 ? "#07475e73" : "#71e2c98d"), l > 9 && (Nt(e, o - l / 2 + 3, s + 1, l - 3, 1, "#033c5594"), Nt(e, o - l / 2 + 1, s - 1, l - 6, 1, "#c0ffdc88")), r() < 0.37 && (Nt(e, o - l / 2 - 2, s + 1, 4, 1, "#c2f8d783"), Nt(e, o + l / 2 + 1, s - 1, 2, 1, "#a5daca8c"));
    }
    for (let n = 0; n < 4; n++) t[n] !== "sea" && kE(e, n, t[n], r);
  }
  function xE(e, t, r, i, n, o) {
    let s = (a, c) => {
      let u = 0;
      for (; u < 10 && o(i + a * (u + 1), n + c * (u + 1)) === "pier"; ) u++;
      return u;
    }, l = s(0, -1) + s(0, 1) > s(-1, 0) + s(1, 0) ? 0 : 1;
    for (let a = 0; a < 6; a++) {
      let c = a * 32 / 6;
      ft(e, l, 0, c, 32, 5.4, r() < 0.53 ? "#5c372c38" : "#ffcc7b28"), ft(e, l, 0, c, 32, 1, "#3f352a"), ft(e, l, 0.4, c + 1, 31.2, 0.85, "#f7c985bd"), ft(e, l, r() * 14, c + 3, 6 + r() * 12, 0.54, "#5a41337a");
      for (let u of [3, 29]) {
        let [d, f] = Ua(l, u, c + 2.7);
        Nt(e, d, f, 1.4, 1.4, "#2d3734e6"), Nt(e, d, f - 1, 1, 1, "#ffe5a98a");
      }
    }
    for (let a = 0; a < 4; a++) if (t[a] === "sea") {
      ft(e, a, 0, 0, 32, 1.4, "#523d30"), ft(e, a, 0, 1, 32, 1, "#ebbb77");
      let [c, u] = Ua(a, 6, 2);
      Nt(e, c - 2, u, 7, 2, "#26363496"), Nt(e, c - 2, u - 4, 5, 5, "#4e3630"), Nt(e, c - 2, u - 4, 2, 4, "#8a5e3c"), Nt(e, c - 2, u - 5, 5, 2, "#d1a165"), Nt(e, c - 1, u - 5, 3, 1, "#f5cd8d");
    }
  }
  function Eg(e, t, r, i, n) {
    Object.hasOwn(m3, t) || (t = "grass");
    let o = y3(r, i), s = [n(r, i - 1), n(r + 1, i), n(r, i + 1), n(r - 1, i)];
    if (e.save(), yE(e, t, r, i), t === "sea") IE(e, s, o);
    else if (t === "pier") xE(e, s, o, r, i, n);
    else {
      t === "road" || t === "concrete" ? wE(e, t, r, i, s, n, o) : bE(e, o, t);
      for (let l = 0; l < 4; l++) t !== s[l] && gE(e, l, t, s[l], o);
    }
    e.restore();
  }
  function Ag(e, t, r, i, n = 0, o = {}) {
    e.save(), e.lineJoin = "round", e.lineCap = "round";
    let s = Math.min(3, Math.max(1, o.level | 0)), l = (o.turn | 0) & 3, a = l >= 2, c = (o.links | 0) & 15, u = Math.min(3, Math.max(1, o.stack | 0));
    l & 1 && t !== "container" && t !== "wall" && e.scale(-1, 1);
    let d = "#162b2e", f = "#203838", y = "#fae6b2", g = "#0b242c65", M = "#f4e5ba56", p = ["#668784", "#3c5d60", "#9cb4a7"], m = ["#b97a46", "#794b36", "#d99f60"], T = ["#405559", "#253a42", "#6e8783"], A = ["#45827e", "#2b5156", "#7ba49a"], S = ["#d4c3a1", "#8c9384", "#f5e6be"], V = ["#d06638", "#8d3c2b", "#f49d52"], $ = ["#e8a03f", "#a66530", "#ffd575"], N = ["#c74737", "#802f30", "#ef7750"], O = ["#50aca1", "#276666", "#a3dbc2"], R = ["#4b7392", "#294565", "#8eb4ca"], F = ["#dfa448", "#926035", "#ffdc89"], W = ["#83cee56f", "#497da97e", "#bde3df70"], H = 16 * r, D = 16 * i, v = (ue, he, ae = 0) => [ue - he, (ue + he) * 0.5 - ae], b = (n | 0) ^ 15863211, k = () => (b = Math.imul(1664525, b) + 1013904223 >>> 0) / 4294967296, h = (ue) => ue[Math.floor(k() * ue.length)];
    function x(ue, he, ae, fe = 1) {
      e.beginPath(), e.moveTo(...ue[0]);
      for (let me = 1; me < ue.length; me++) e.lineTo(...ue[me]);
      he && (e.closePath(), e.fillStyle = he, e.fill()), ae && (e.strokeStyle = ae, e.lineWidth = fe, e.stroke());
    }
    let E = (ue, he, ae = d, fe = 1) => x([ue, he], null, ae, fe), j = (ue, he, ae = d, fe = 1) => x(ue.map((me) => v(...me)), he, ae, fe), w = (ue, he, ae = d, fe = 1) => E(v(...ue), v(...he), ae, fe);
    function Y([ue, he], ae, fe, me, ke = null, Me = 1, Re = 0) {
      e.beginPath(), e.ellipse(ue, he, ae, fe, Re, 0, 2 * Math.PI), me && (e.fillStyle = me, e.fill()), ke && (e.strokeStyle = ke, e.lineWidth = Me, e.stroke());
    }
    function U([ue, he], ae, fe = 0.6) {
      let me = e.createRadialGradient(ue, he, 0, ue, he, ae);
      me.addColorStop(0, "rgba(255,206,95," + fe + ")"), me.addColorStop(0.42, "rgba(255,174,67," + fe * 0.35 + ")"), me.addColorStop(1, "rgba(255,167,41,0)"), Y([ue, he], ae, ae, me);
    }
    function q(ue, he, ae, fe = d, me = 1) {
      let [ke, Me] = v(...ue), [Re, Ee] = v(...he);
      e.beginPath(), e.moveTo(ke, Me), e.quadraticCurveTo((ke + Re) / 2, (Me + Ee) / 2 + ae, Re, Ee), e.strokeStyle = fe, e.lineWidth = me, e.stroke();
    }
    function B(ue, he, ae, fe, me, ke, Me = d, Re = 1) {
      j([[ue, he, ae], [fe, he, ae], [fe, me, ae], [ue, me, ae]], ke, Me, Re);
    }
    function _(ue, he, ae, fe, me, ke, Me = T, Re = d, Ee = 1) {
      let [Ie, Te, We] = Me;
      j([[ue, me, ae], [fe, me, ae], [fe, me, ke], [ue, me, ke]], Ie, Re, Ee), j([[fe, me, ae], [fe, he, ae], [fe, he, ke], [fe, me, ke]], Te, Re, Ee), B(ue, he, ke, fe, me, We, Re, Ee), Re && fe - ue >= 7 && me - he >= 7 && (w([ue + 0.6, me, ke - 0.6], [fe - 0.6, me, ke - 0.6], "#fff2cdad", 1), w([fe, he + 0.6, ke - 0.6], [fe, me - 0.6, ke - 0.6], "#d5eadc85", 0.9), ke - ae > 5 && (w([fe, me, ae + 0.5], [fe, me, ke - 0.5], "#0f2633ad", 1.4), w([fe - 0.9, me, ae + 0.5], [fe - 0.9, me, ke - 0.5], "#fff0af80", 0.85)));
    }
    function Q(ue, he, ae, fe, me = 1.5, ke = m) {
      _(ue - me, he - me, ae, ue + me, he + me, fe, ke, d, 0.8);
    }
    function K(ue, he, ae, fe, me, ke = A) {
      let [Me, Re] = v(ue, he, ae), [, Ee] = v(ue, he, fe), Ie = me * 0.52, Te = e.createLinearGradient(Me - me, Ee, Me + me, Ee);
      for (let [We, Be] of [[0, ke[0]], [0.28, ke[2]], [0.42, ke[0]], [0.72, ke[1]], [1, ke[1]]]) Te.addColorStop(We, Be);
      e.beginPath(), e.moveTo(Me - me, Ee), e.ellipse(Me, Re, me, Ie, 0, Math.PI, 0, true), e.lineTo(Me + me, Ee), e.fillStyle = Te, e.fill(), e.strokeStyle = d, e.lineWidth = 1, e.stroke(), Y([Me, Ee], me, Ie, ke[2], d), E([Me - me * 0.65, Ee + Ie], [Me - me * 0.65, Re + Ie * 0.6], M, 0.9);
    }
    function Z(ue, he, ae, fe, me = d, ke = 1.2) {
      let [Me, Re] = v(ue, he, ae);
      e.beginPath(), e.ellipse(Me, Re, fe, fe * 0.52, 0, 0, Math.PI), e.strokeStyle = me, e.lineWidth = ke, e.stroke();
    }
    function P(ue, he, ae, fe = 2.7) {
      let me = v(ue, he, ae);
      Y(me, fe, fe * 1.28, "#ffb54a", d, 1.5), U(me, fe * 4.5, 0.72), Y(me, fe * 0.65, fe * 0.87, "#fff6b6");
    }
    function C(ue, he) {
      let ae = (Ie, Te) => ue ? v(he, Ie, Te) : v(Ie, he, Te);
      function fe(Ie, Te, We, Be, tt, lt = null, kt = 1) {
        x([ae(Ie, Te), ae(We, Te), ae(We, Be), ae(Ie, Be)], tt, lt, kt);
      }
      function me(Ie, Te, We, Be, tt, lt = 1) {
        E(ae(Ie, Te), ae(We, Be), tt, lt);
      }
      function ke(Ie, Te, We, Be, tt = false) {
        fe(Ie - 1, Te - 3, We + 1, Be + 1, "#0b233855"), fe(Ie - 1, Te - 1, We + 1, Be + 1, ue ? "#546764" : "#ead3a3", d), fe(Ie, Te, We, Be, tt ? "#e59642" : ue ? "#183444" : "#256278", d, 1.7), fe(Ie + 1, Te + 1, We - 1, Te + (Be - Te) * 0.58, tt ? "#ffe690" : ue ? "#476470" : "#62a7a8"), We - Ie > 5 && (x([ae(Ie + 1, Be - 1), ae((Ie + We) / 2, Be - 1), ae(We - 1, Te + 1), ae(We - 3, Te + 1)], tt ? "#fff6bf8c" : "#caece355"), me(Ie + 1, Te + 1, We - 1, Te + 1, tt ? "#ffb354" : "#1d4354", 1.2)), tt || me(Ie + 1, Be - 3, We - 2, Be - 3, ue ? "#4b727f" : "#bbe1d2"), We - Ie >= 10 && me((Ie + We) / 2, Te, (Ie + We) / 2, Be, d, 1.6), me(Ie, Te + (Be - Te) * 0.58, We, Te + (Be - Te) * 0.58, d, 1.3), me(Ie - 2, Te - 2, We + 2, Te - 2, d, 1.8), me(Ie - 2, Te - 1, We + 2, Te - 1, ue ? "#97aea1" : y), tt && U(ae((Ie + We) / 2, (Te + Be) * 0.5), We - Ie, 0.22);
      }
      function Me(Ie, Te, We, Be, tt = true) {
        fe(Ie - 2, Te, We + 2, Be + 2, ue ? "#80938a" : "#e2ca97", d), fe(Ie, Te, We, Be, "#142a2e", d, 1.6), fe(Ie + 1, Te, We - 2, Be - 3, ue ? "#3b4944" : "#85503c", f);
        for (let lt = Ie + 3; lt < We - 2; lt += 3) me(lt, Te + 1, lt, Be - 4, "#482d25a8", 0.9);
        fe(Ie + 1, Te + 2, We - 2, Te + 5, "#4d544d", d, 0.8);
        for (let lt of [Te + 7, Be - 5]) fe(Ie + 1, lt, Ie + 4, lt + 1.8, T[0], d, 0.65), Y(ae(Ie + 2, lt + 0.9), 0.56, 0.56, y);
        tt && ke(Ie + 3, Be - 16, We - 4, Be - 6, true), fe(We - 5.4, Te + 7, We - 2.6, Te + 13, T[1], d, 0.6), Y(ae(We - 4, Te + 11), 1.4, 1.4, "#f3c05b", d, 0.7);
      }
      function Re(Ie, Te, We, Be, tt) {
        let lt = (We - Ie) / 3, kt = (Be - Te) / 3;
        fe(Ie + lt, Te, We - lt, Be, tt), fe(Ie, Te + kt, We, Be - kt, tt);
      }
      function Ee(Ie, Te, We, Be, tt = 13) {
        for (let lt = 0; lt < tt; lt++) {
          let kt = Ie + k() * (We - Ie - 4), or = Te + k() * (Be - Te - 1);
          me(kt, or, kt + 1 + k() * 3, or, lt % 2 ? g : M, 0.5 + k());
        }
      }
      return { F: ae, rect: fe, stripe: me, pane: ke, door: Me, cross: Re, scratch: Ee };
    }
    function I(ue = H - 2, he = D - 2, ae = 5) {
      _(-ue, -he, 0, ue, he, ae, p);
      for (let fe = -he; fe < he; fe += 6) {
        if (B(-ue, fe, ae, ue, Math.min(he, fe + 6), h(["#ac8459", "#987451", "#ad895e", "#a8805a"]), d, 0.55), w([-ue + 1, fe + 0.7, ae], [ue - 1, fe + 0.7, ae], M, 0.9), fe + 3 < he) for (let me of [2 - ue, ue - 2]) Y(v(me, fe + 3, ae), 0.9, 0.62, f);
        for (let me = 0; me < 3; me++) {
          let ke = k() * (2 * ue - 8) - ue, Me = Math.min(he - 0.5, fe + 1 + k() * 4);
          w([ke, Me, ae], [ke + k() * 7, Me, ae], g, 0.6);
        }
      }
      for (let fe of [0, 1]) {
        let me = fe ? he : ue, ke = C(fe, fe ? ue : he);
        for (let Me = -me + 1; Me < me; Me += 12) ke.rect(Me, 0, Me + 2, ae, T[fe], d, 0.6);
      }
    }
    function L(ue, he, ae, fe = 9) {
      let me = fe / 2, ke = ae + fe * 0.94;
      _(ue - me, he - me, ae, ue + me, he + me, ke, m);
      for (let Me of [0, 1]) {
        let Re = Me ? he : ue, Ee = C(Me, (Me ? ue : he) + me);
        Ee.rect(Re - me + 1, ae + 1, Re + me - 1, ke - 1, Me ? "#543d33" : "#815034", d, 0.55), Ee.stripe(Re - me + 1, ae + 1, Re + me - 1, ke - 1, Me ? "#ac7141" : "#ebae6b", 1.7), Ee.stripe(Re - me + 1, ke - 1, Re + me - 1, ae + 1, Me ? "#97603a" : "#cf8d51", 1.25);
      }
      w([ue - me, he, ae + fe * 0.94], [ue + me, he, ae + fe * 0.94], "#8e5937"), B(ue - 1.5, he - 3, ke, ue + 1.5, he, y, null);
    }
    function z(ue, he, ae, fe = V, me = 5, ke = 13) {
      K(ue, he, ae, ae + ke, me, fe);
      for (let Me of [0.22, 0.76]) Z(ue, he, ae + ke * Me, me, d, 1.8), Z(ue, he, ae + ke * Me + 0.7, me, M, 0.7);
      Y(v(ue + 1, he, ae + ke), me * 0.34, me * 0.18, f);
    }
    function G(ue, he, ae, fe) {
      let me = C(fe, fe ? ue : he), ke = fe ? he : ue;
      me.rect(ke - 7, ae - 7, ke + 7, ae + 7, fe ? "#7d9690" : "#acc1af", d);
      let Me = me.F(ke, ae);
      Y(Me, 5, 6, d, "#c5c3a1", 0.75, fe ? 0.44 : -0.44);
      for (let Re = 0; Re < 4; Re++) {
        let Ee = Re * Math.PI / 2 + 0.4;
        Y(me.F(ke + Math.cos(Ee) * 2.7, ae + Math.sin(Ee) * 2.7), 1.3, 2.3, "#647e7d", null, 1, Ee);
      }
      Y(Me, 1.2, 1.2, "#d6c194");
    }
    function J(ue, he, ae, fe, me = false, ke = 7) {
      let Me = C(me, me ? ue : he), Re = me ? he : ue;
      for (let Ee = ae + 3; Ee < fe; Ee += 5) Me.stripe(Re, Ee, Re + ke, Ee, d, 2.3), Me.stripe(Re, Ee + 0.6, Re + ke, Ee + 0.6, "#bac2a8", 0.9);
      for (let Ee of [Re, Re + ke]) Me.stripe(Ee, ae, Ee, fe, d, 3.2), Me.stripe(Ee - 0.3, ae, Ee - 0.3, fe, "#ce8952", 1.6);
    }
    function X(ue, he, ae, fe, me = false) {
      let ke = C(me, me ? ue : he), Me = me ? he : ue, Re = Math.ceil(fe / 15);
      for (let Ee = 0; Ee <= Re; Ee++) {
        let Ie = Me + Ee * fe / Re;
        ke.stripe(Ie, ae, Ie, ae + 10, d, 2.4), ke.stripe(Ie, ae + 1, Ie, ae + 10, "#8bada2", 0.85);
      }
      for (let Ee of [ae + 5, ae + 10]) ke.stripe(Me, Ee, Me + fe, Ee, d, 2.3), ke.stripe(Me, Ee + 0.55, Me + fe, Ee + 0.55, Ee === ae + 10 ? "#dfb26c" : "#85a19a", 0.95);
    }
    function le(ue, he, ae, fe, me = false) {
      if (w([ue, he, ae], [ue, he, fe], d, 3.5), w([ue - 0.6, he, ae], [ue - 0.6, he, fe], "#a6b8ab", 1.35), me) {
        let [ke, Me] = v(ue, he, fe - 2);
        x([[ke, Me], [ke + 9, Me - 2], [ke + 17, Me + 1], [ke + 25, Me], [ke + 19, Me + 5], [ke + 22, Me + 9], [ke + 9, Me + 6], [ke, Me + 8]], "#dc4d2f", d, 0.9), x([[ke + 1, Me + 0.5], [ke + 9, Me - 1], [ke + 16, Me + 1], [ke + 9, Me + 1], [ke + 1, Me + 3]], "#ffad64"), E([ke + 5, Me], [ke + 5, Me + 6], "#f4d99a", 2);
      } else for (let ke = 0; ke < 3; ke++) {
        let Me = 5 + ke * 2;
        w([ue - Me, he, fe - ke * 4], [ue + Me, he, fe - ke * 4], d, 1.6), w([ue - Me, he, fe - ke * 4 + 0.7], [ue + Me, he, fe - ke * 4 + 0.7], "#bdc9af", 0.7);
      }
    }
    function de(ue, he, ae, fe, me, ke, Me) {
      _(ue, he, me, ae, fe, ke, Me, d, 1.5);
      for (let Re of [0, 1]) {
        let Ee = Re ? he : ue, Ie = Re ? fe : ae, Te = C(Re, Re ? ae : fe), [We, Be] = Te.F(Ee, me), tt = Re ? -0.5 : 0.5, lt = (ke - me) / 1.25, kt = e.createLinearGradient(We, Be, We + tt * lt, Be - lt);
        kt.addColorStop(0, "#0d24386b"), kt.addColorStop(0.35, "#0b284518"), kt.addColorStop(0.73, Re ? "#07213414" : "#ffefbd35"), kt.addColorStop(1, "#11273778"), Te.rect(Ee, me, Ie, ke, kt);
        for (let or = me + 5; or < ke; or += 5) Te.stripe(Ee, or, Ie, or, "#0a1f2442", 1), Te.stripe(Ee, or - 0.85, Ie, or - 0.85, "#fff1ac22", 0.65);
        Te.scratch(Ee, me, Ie, ke, Math.round((Ie - Ee) * (ke - me) / 68)), Te.rect(Ee, me, Ie, me + 4, T[Re], d, 0.75), Te.rect(Ee, ke - 5, Ie, ke, g), Te.stripe(Ee, ke - 5, Ie, ke - 5, "#16273463", 1.2);
        for (let or of [Ee, Ie - 2]) Te.rect(or, me, or + 2, ke, Re ? T[0] : T[2], d, 0.7);
      }
    }
    function ce(ue, he, ae, fe, me, ke, Me, Re = 6) {
      let Ee = (he + me) * 0.5, Ie = ae + ke, Te = (Be, tt, lt) => {
        let kt = lt ? me : he, or = Me[Math.round((Be - ue) / Re) % Me.length];
        if (j([[Be, Ee, Ie], [tt, Ee, Ie], [tt, kt, ae], [Be, kt, ae]], or[lt ? 0 : 1], d, 0.5), w([Be + 0.8, Ee, Ie], [Be + 0.8, kt, ae], lt ? M : g, 1.05), lt && tt - Be > 2) {
          w([tt - 0.8, Ee, Ie], [tt - 0.8, kt, ae], "#12293780", 1.2), w([Be + 0.75, Ee, Ie], [Be + 0.75, kt, ae], "#fff3bca3", 0.86);
          for (let Ji of [0.14, 0.87]) {
            let Qa = Ee + (kt - Ee) * Ji, Jc = Ie - ke * Ji;
            w([Be + 0.4, Qa, Jc], [tt - 0.4, Qa, Jc], "#122d364d", 0.9), Y(v(Be + 1, Qa, Jc), 0.78, 0.63, T[1]);
          }
        }
        for (let Ji = 0; Ji < 3; Ji++) {
          let Qa = k() * 0.86, Jc = Be + k() * (tt - Be), L3 = (P3) => [Jc, Ee + (kt - Ee) * P3, Ie - ke * P3];
          w(L3(Qa), L3(Qa + 0.08), h([g, M]), 0.7);
        }
      };
      for (let Be = ue; Be < fe; Be += Re) Te(Be, Math.min(fe, Be + Re), false);
      j([[fe, he, ae], [fe, me, ae], [fe, Ee, Ie]], Me[0][1], d, 1.25);
      for (let Be = ue; Be < fe; Be += Re) Te(Be, Math.min(fe, Be + Re), true);
      for (let Be of [me, he]) w([fe, Be, ae], [fe, Ee, Ie], d, 1.6);
      w([fe, me, ae], [fe, Ee, Ie], Me[0][2], 0.8), _(ue - 1, Ee - 1, Ie - 1, fe + 1, Ee + 1, Ie + 1, Me[0], d, 0.9), _(ue, me - 1, ae - 2, fe, me + 1, ae, T, d, 0.8), w([ue, me, ae], [fe, me, ae], Me[0][2], 1.5);
      let We = C(true, fe);
      for (let Be = 0; Be < 3; Be++) We.stripe(Ee - 4 + Be, ae + 2 + 2 * Be, Ee + 4 - Be, ae + 2 + 2 * Be, d, 1.4), We.stripe(Ee - 4 + Be, ae + 2.7 + 2 * Be, Ee + 4 - Be, ae + 2.7 + 2 * Be, M, 0.65);
    }
    function re(ue, he, ae, fe, me, ke) {
      let Me = Math.ceil((fe - ue) / 4), Re = (fe - ue) / Me;
      for (let Ee = 0; Ee < Me; Ee++) {
        let Ie = ue + Re * Ee, Te = Ie + Re, We = ke[Ee % ke.length];
        j([[Ie, he, ae], [Te, he, ae], [Te, me, ae - 4], [Ie, me, ae - 4]], We[0], d, 0.45), w([Ie + 0.6, he, ae], [Ie + 0.6, me, ae - 4], "#fce8ab9c", 0.75);
        let Be = C(false, me);
        Be.rect(Ie, ae - 7, Te, ae - 4, We[1], d, 0.5), Be.stripe(Ie, ae - 4, Te, ae - 4, We[2], 1.1), Be.stripe(Ie, ae - 6.8, Te, ae - 6.8, d, 0.86);
      }
    }
    function ee(ue, he, ae) {
      let [fe, me] = v(ue, he, ae);
      for (let ke = 0; ke < 9; ke++) Y([fe + ke * 0.8 + Math.sin(ke) * 1.4, me - ke * 3], 1 + ke * 0.62, 2 + ke * 0.38, "rgba(243,240,211," + (0.48 - ke * 0.05) + ")");
    }
    function ie(ue, he, ae, fe, me, ke) {
      _(ue - 2, he - 2, me - 2, ae + 2, fe + 2, me + 2, T), de(ue, he, ae, fe, me + 2, me + 25, ke);
      for (let Me of [0, 1]) {
        let Re = C(Me, Me ? ae : fe), Ee = Me ? he : ue, Ie = Me ? fe : ae, Te = Math.max(2, Math.floor((Ie - Ee) / 14)), We = (Ie - Ee - 6) / Te;
        for (let Be = 0; Be < Te; Be++) {
          let tt = Ee + 3 + Be * We;
          Re.pane(tt + 1, me + 8, tt + We - 1, me + 20, !!((Be + Me + l) % 2));
        }
        Re.rect(Ee, me + 3, Ie, me + 6, F[Me], d, 0.7), Re.stripe(Ee, me + 24, Ie, me + 24, y, 1.1);
      }
      _(ue - 2, he - 2, me + 24, ae + 2, fe + 2, me + 27, p);
    }
    function oe(ue, he, ae, fe, me, ke) {
      for (let Me of [0, 1]) {
        let Re = C(Me, Me ? ae : fe), Ee = Me ? he : ue, Ie = Me ? fe : ae;
        Re.rect(Ee, me, Ie, me + 6, T[Me], d), Re.stripe(Ee, me + 6, Ie, me + 6, p[2], 1.1);
        for (let Te of [Ee, Ie - 3]) {
          Re.rect(Te, me + 1, Te + 3, ke, p[Me], d), Re.stripe(Te + 0.7, me + 1, Te + 0.7, ke - 1, y, 0.65);
          for (let We = me + 4; We < ke; We += 8) Y(Re.F(Te + 1.5, We), 0.8, 0.8, d);
        }
      }
    }
    function ge(ue, he, ae, fe, me) {
      let ke = C(false, he);
      ke.rect(ue, fe, ue + ae, fe + me, p[0], d, 1.4), ke.rect(ue + 1, fe + 1, ue + ae - 1, fe + me - 1, T[0], d, 0.7);
      for (let Me = fe + 3; Me < fe + me - 3; Me += 3) ke.stripe(ue + 3, Me, ue + ae - 3, Me, d, 1.4), ke.stripe(ue + 3, Me + 0.8, ue + ae - 3, Me + 0.8, p[2], 1);
      ke.rect(ue, fe + me - 3, ue + ae, fe + me, F[0], d, 0.6);
    }
    function we(ue, he, ae) {
      _(ue - 5, he - 5, ae, ue + 5, he + 5, ae + 5, T), K(ue, he, ae + 5, ae + 12, 4.5, F), P(ue + 2, he + 2, ae + 8, 3.2), K(ue, he, ae + 12, ae + 14, 6, T), le(ue, he, ae + 14, ae + 37, true);
    }
    function xe() {
      I(45, 44, 6), le(-30, -24, 5, 124), q([-30, -24, 120], [27, -19, 95], 17), de(-36, -33, 32, 28, 6, 48, A);
      let ue = C(false, 28), he = C(true, 32);
      ue.rect(-34, 13, 30, 16, "#eccf9c"), he.rect(-31, 13, 26, 16, "#a79872"), he.pane(-25, 22, -5, 38), he.pane(-4, 22, 7, 38, true), he.rect(12, 12, 24, 38, T[1], d);
      for (let ke = 17; ke < 35; ke += 3) he.stripe(14, ke, 22, ke, "#758175", 1.25);
      a ? (ge(-29, 28, 28, 13, 26), G(15, 28, 27, false)) : (ue.pane(-31, 21, -16, 38, true), ue.door(-9, 6, 8, 41), ue.pane(13, 22, 27, 38)), s > 1 && oe(-36, -33, 32, 28, 6, 48), _(-38, -35, 47, 38, 36, 52, T, d, 1.25);
      for (let ke = -33; ke < 32; ke += 13) w([ke, 28, 39], [ke, 36, 47], d, 2.8);
      B(-33, -28, 52, 26, 30, g, null);
      for (let ke = -32; ke < 36; ke += 8) w([ke, -34, 52], [ke, 35, 52], "#263d47aa", 1.4);
      Q(-25, 34, 6, 48, 1.35, m), Q(23, 34, 6, 48, 1.35, m);
      for (let ke of [-25, 23]) w([ke, 34, 38], [ke + (ke < 0 ? 9 : -9), 34, 47], f, 3), w([ke, 34, 38], [ke + (ke < 0 ? 9 : -9), 34, 47], m[0], 1.5);
      a ? (z(4, 36, 6, p, 6, 24), z(14, 37, 6, T, 6, 20), L(-12, 38, 6, 12)) : (re(-14, 31, 46, 13, 40, [V, $, $, S]), P(10, 33, 30, 2.7), _(-12, 37, 5, 9, 43, 8, m), _(-12, 43, 1, 9, 47, 5, m)), z(-32, 37, 6, A, 5, 14), L(31, 35, 6, 11), L(19, 39, 6, 8), z(39, 13, 6, V, 5.5, 15), K(37, -25, 6, 33, 6.3, p), Z(37, -25, 18, 6.3, $[0], 3), de(-32, -27, 19, 23, 52, 84, S);
      let ae = C(false, 23), fe = C(true, 19);
      ae.rect(-30, 57, 17, 61, "#376461"), ae.pane(-27, 64, -10, 78), ae.pane(-9, 64, 7, 78, true), ae.rect(9, 63, 15, 79, A[0], d);
      for (let ke = 64; ke < 79; ke += 3) ae.stripe(9, ke, 15, ke, f);
      fe.pane(-22, 63, -6, 77, true), fe.door(0, 52, 14, 79, false), le(30, -25, 52, 97), q([30, -25, 94], [20, 15, 83], 9), _(25, -18, 52, 36, 0, 68, p), G(36, -9, 60, true), Q(30, -8, 68, 88, 2.7, T), _(26, -12, 86, 34, -4, 89, p), X(-37, 35, 52, 53), X(29, 35, 52, 8), X(37, -24, 52, 58, true), J(17, 38, 7, 57, false, 10);
      let me = v(3, 36, 57);
      Y(me, 6.8, 8, d, d, 1, -0.41), Y(me, 5, 6.4, null, "#ed6a34", 3, -0.41), Y(me, 3.1, 4.2, "#3d5453");
      for (let [ke, Me] of [[-5, 0], [5, 0], [-1, -6], [1, 6]]) Y([me[0] + ke, me[1] + Me], 1.5, 1.5, y);
      e.save(), s >= 2 && (oe(-32, -27, 19, 23, 52, 84), ie(-31, -25, 18, 22, 85, s === 2 ? R : O), e.translate(0, -26)), s === 3 ? (_(-36, -31, 83, 23, 27, 88, T), X(-35, 26, 88, 57), X(22, -30, 88, 56, true), ie(-27, -22, 8, 11, 88, R), ce(-29, -24, 115, 12, 14, 13, [F, F, V, F], 6), we(-12, -5, 128), K(15, -15, 88, 103, 6, p)) : (ce(-36, -31, 85, 23, 27, 17, s === 2 ? [O, O, R, R, S] : [V, V, $, $, S, V, $, $, V, S], 6), K(-24, 4, 96, 112, 4.4, T), K(-24, 4, 109, 112, 5.6, p), le(-7, -1, 102, 132, true)), q([-36, 28, 82], [16, 28, 82], 10, d, 1.15);
      for (let ke = 0; ke <= 6; ke++) P(-34 + ke * 8, 28, 81 - 5 * Math.sin(ke * Math.PI / 6), 1.4);
      e.restore(), q([-26, 35, 45], [23, 35, 44], 8, d, 1.1);
    }
    function Ne(ue) {
      let he = ue === "clinic", ae = ue === "kitchen", fe = ue === "workshop", me = he ? S : ae ? m : fe ? A : V, ke = he ? [A, A, p, A] : ae ? [V, V, $, V] : fe ? [p, A, A, A] : [T, p, T];
      if (I(30, 30, 4), ae) {
        let Ie = 76 + (s - 1) * 26;
        Q(-15, -16, 4, Ie, 4, T), _(-20, -21, Ie - 2, -10, -11, Ie + 1, V), ee(-15, -16, Ie + 2);
      }
      de(-25, -24, 21, 19, 4, 42, me);
      let Me = C(false, 19), Re = C(true, 21);
      if (a) ge(-21, 19, 24, 8, 28), G(11, 19, 24, false), Re.pane(-18, 19, -1, 34, ae), he && Re.cross(1, 18, 14, 31, "#b6332e"), z(19, 25, 4, p, 6, 13), z(6, 25, 4, me, 5, 12), L(-14, 25, 4, 10), J(24, 4, 5, 43, true);
      else if (he) Re.rect(-22, 12, 17, 16, "#963934"), Me.rect(-23, 12, 19, 16, "#d94d3b"), Me.door(-20, 4, -3, 37, true), Me.pane(0, 19, 16, 34), Re.pane(-20, 20, -7, 34), Re.rect(-3, 16, 14, 35, "#e4dcbd", d), Re.cross(-1, 18, 12, 33, "#b6332e"), z(26, -13, 4, A, 5, 21), z(26, -4, 4, p, 4, 17), L(24, 12, 4, 10), _(-22, 20, 2, -1, 26, 6, p), re(-23, 19, 39, -1, 27, [N, N, S]), P(0, 21, 24, 2);
      else if (ae) {
        Re.pane(-19, 21, -3, 35, true), Re.rect(1, 10, 15, 34, "#784835", d);
        for (let Ie = 10; Ie < 33; Ie += 4) Re.stripe(1, Ie, 15, Ie, "#9d6749");
        K(25, 8, 5, 47, 3.8, T), K(25, 8, 44, 47, 5.5, p), Me.rect(-20, 12, 15, 36, "#392d2a", d, 1.6), Me.rect(-19, 14, 14, 24, "#975531");
        for (let Ie = -16; Ie < 14; Ie += 5) Me.rect(Ie, 23, Ie + 3, 27 + k() * 4, h(["#ece2a2", "#bd683a", "#679d75"]));
        Me.stripe(-19, 23, 14, 23, y, 1.6), _(-20, 20, 4, 15, 26, 17, m), _(-22, 19, 16, 17, 27, 18, S), P(-13, 21, 28, 3.4), re(-24, 19, 39, 19, 29, [$, S, V, S]), K(-9, 24, 18, 22, 5.5, T), K(-9, 24, 22, 23, 6, p), Y(v(-9, 24, 24), 1.8, 1.3, f);
        for (let Ie of [3, 8]) K(Ie, 24, 18, 21, 2.7, S);
        z(24, 23, 4, A, 6, 13), z(25, -17, 4, m, 5, 14);
      } else if (fe) {
        Me.rect(-22, 4, 13, 38, "#142831", d, 2), Me.rect(-21, 5, 12, 18, "#483d34"), Me.stripe(-20, 16, 10, 16, "#c68a4a", 3);
        for (let We = -17; We < 11; We += 5) Me.stripe(We, 24, We + k() * 3, 19, h(["#edaa58", "#89b9c2", "#a56c43"]), 1.5), Me.stripe(We - 1, 25, We + 1, 25, "#dae5bd", 2);
        Me.rect(-21, 28, 13, 38, "#68827a", d);
        for (let We = 29; We < 38; We += 3) Me.stripe(-21, We, 13, We, f);
        Me.stripe(-21, 28, 13, 28, $[0], 2), Re.pane(-20, 23, 3, 34), _(21, 0, 5, 29, 16, 22, p), G(29, 8, 14, true), K(25, -12, 4, 32, 4.4, V), Z(25, -12, 16, 4.4, y, 3), le(25, -12, 31, 40), L(-18, 24, 4, 11), z(15, 24, 4, $, 5, 12), re(-24, 19, 40, 15, 24, [T, T, p]), P(-6, 22, 26, 2.2);
        let [Ie, Te] = v(24, 22, 11);
        Y([Ie, Te], 6, 8, f, d, 1.5, 0.37), Y([Ie, Te], 3, 4.3, "#778784", d, 1, 0.37), Y([Ie, Te], 1.3, 1.7, T[1]);
      } else {
        for (let Ie = -21; Ie <= 16; Ie += 4) Re.stripe(Ie, 9, Ie, 39, "#522e29", 1.4);
        Re.rect(-22, 24, 17, 29, "#bdaf86"), Me.rect(-22, 4, 12, 36, "#392f28", d), Me.rect(-22, 19, 12, 36, "#997d53", d);
        for (let Ie = 20; Ie <= 36; Ie += 3) Me.stripe(-22, Ie, 12, Ie, "#514837");
        for (let Ie = -16; Ie <= 6; Ie += 11) L(Ie, 19, 4, 10);
        _(-25, 20, 37, 15, 24, 40, T), L(23, -16, 4, 12), L(24, -5, 4, 12), L(24, -13, 16, 10), L(20, 19, 4, 16), L(19, 19, 20, 11), L(6, 24, 4, 10);
      }
      e.save(), s >= 2 && (oe(-25, -24, 21, 19, 4, 42), ie(-24, -23, 20, 18, 42, me), e.translate(0, -26)), s === 3 && (_(-28, -27, 41, 24, 22, 46, T), ie(-22, -22, 18, 14, 46, he ? O : ae ? V : R), X(-27, 21, 46, 50), X(23, -26, 46, 46, true), e.translate(0, -29));
      let Ee = s === 3 ? [ke[0], ke[0], F, F] : s === 2 ? [...ke, S, R] : ke;
      if (ce(-28, -27, 43, 24, 22, ae ? 14 : fe ? 8 : 12, Ee, 5), s === 3 && we(11, -2, fe ? 51 : 55), he) {
        let Be = function(tt, lt, kt, or, Ji) {
          x([We(tt, lt), We(kt, lt), We(kt, or), We(tt, or)], Ji);
        }, [Ie, Te] = v(-1, 12, 49), We = (tt, lt) => [Ie + tt - lt, Te + tt * 0.5 + lt];
        Be(-10, -9, 10, 9, "#fff2ce"), Be(-2.6, -7, 2.6, 7, "#d94938"), Be(-8, -2.5, 8, 2.5, "#d94938");
      } else if (fe) {
        _(-18, 0, 49, -2, 10, 55, p);
        for (let Ie = -15; Ie < -4; Ie += 3) w([Ie, 2, 55], [Ie, 8, 55], f, 1.5);
      }
      e.restore();
    }
    function Ce() {
      if (B(-23, -23, 0, 25, 24, "#102a3096", null), s >= 2) {
        for (let ae of [-19, 19]) Q(ae, -25, 2, 56, 1.5, p);
        for (let ae of [-24, 1]) {
          let fe = (me, ke) => [ae + me, -29 + ke * 0.33, 58 - ke];
          j([fe(0, 0), fe(24, 0), fe(24, 22), fe(0, 22)], R[1], d, 1.8);
          for (let me = 0; me <= 24; me += 6) w(fe(me, 0), fe(me, 22), R[2], 0.9);
          for (let me = 0; me <= 22; me += 5.5) w(fe(0, me), fe(24, me), R[2], 0.9);
          w(fe(0, 0), fe(24, 0), y, 1.6);
        }
      }
      s === 3 && (Q(24, -21, 0, 59, 2, T), we(24, -21, 59), _(20, -19, 0, 30, 0, 29, F), G(30, -9, 17, true));
      for (let ae of [-17, 15]) {
        for (let fe of [-19, 19]) Q(fe, ae, 1, 22 - ae * 0.4, 1.5, p);
        w([-19, ae, 3], [19, ae, 20 - ae * 0.4], d, 2), w([19, ae, 3], [-19, ae, 20 - ae * 0.4], d, 2);
      }
      q([-16, -18, 30], [22, 19, 12], 35, d, 1.8);
      let ue = (ae, fe) => v(ae, fe, 23 - fe * 0.44), he = (ae, fe, me, ke, Me, Re, Ee) => x([ue(ae, fe), ue(ae, ke), ue(me, ke), ue(me, fe)], Me, Re, Ee);
      _(-26, 18, 11.5, 26, 20, 14, p), he(-27, -26, 27, 20, p[2], d, 1.8);
      for (let ae of [-25, 1]) for (let fe of [-24, -2]) {
        he(ae, fe, ae + 24, fe + 20, "#214167", "#273537", 0.9);
        for (let me = 0; me < 4; me++) for (let ke = 0; ke < 4; ke++) {
          let Me = ae + me * 6, Re = fe + ke * 5;
          he(Me, Re, Me + 6, Re + 5, h(["#29547c", "#2b577c", "#2b6286", "#214870", "#284477"]), "#80abbc", 0.45);
        }
        x([ue(ae + 8, fe), ue(ae + 17, fe), ue(ae + 7, fe + 20), ue(ae, fe + 20), ue(ae, fe + 16)], "#a3dfed36"), he(ae, fe, ae + 24, fe + 20, null, d, 1.1), E(ue(ae, fe), ue(ae + 24, fe), "#cbdece", 1.4);
      }
      w([-27, 20, 14], [27, 20, 14], "#d8ded0", 1.4), _(5, 19, 0, 23, 28, 11, p), C(false, 28).rect(8, 4, 21, 9, d);
      for (let ae = 10; ae < 17; ae += 3) Y(v(ae, 28, 6), 0.9, 0.9, "#a6f598");
      a && (ge(-24, 26, 20, 1, 14), q([-16, 26, 12], [10, 26, 9], 9, f, 2), w([-26, 19, 15], [25, 19, 15], $[0], 3));
    }
    function ye() {
      _(-14, -13, 0, 14, 13, 3, p), e.save();
      for (let he = 1; he < s; he++) _(-12, -11, 3, 12, 11, 23, he === 1 ? R : F), ge(-10, 11, 20, 5, 16), _(-14, -13, 21, 14, 13, 24, p), e.translate(0, -21);
      _(-12, -11, 3, 12, 11, 20, A);
      for (let he = -11; he <= 7; he += 6) _(he, -10, 19, he + 4, 10, 21, T, d, 0.7), C(false, 11).rect(he, 5, he + 4, 18, "#30555c", d, 0.7);
      for (let he of [-8, 8]) K(he, 0, 21, 24, 2.3, he < 0 ? N : p), q([he, 0, 25], [12, he, 14], -13, he < 0 ? "#a44131" : d, 2.4);
      _(-10, 10, 6, 10, 13, 16, T);
      let ue = C(false, 13);
      ue.rect(-9, 7, 9, 15, d);
      for (let he = -7; he < 8; he += 4) ue.rect(he, 8, he + 2, 13, he < 4 ? "#75e8aa" : "#455853");
      for (let he = 6; he < 18; he += 3) C(true, 12).stripe(-6, he, 6, he, d, 1.3);
      a && ge(-10, 13, 20, 6, 10), s === 3 && P(0, 0, 25, 2.6), e.restore();
    }
    function be() {
      B(-30, -30, 0, 30, 30, "#685438", d);
      let ue = ["#649239", "#6fa244", "#88ad49", "#57803a", "#7d9839", "#9dbc52"];
      for (let ae = 0; ae < 4; ae++) {
        let fe = -28 + ae * 14;
        _(-29, fe, 0, 29, fe + 12, 4, m), B(-27, fe + 1, 4, 27, fe + 11, "#593b2c", d, 0.7);
        for (let me = 0; me < 30; me++) {
          let ke = k() * 51 - 26, Me = fe + k() * 9 + 1;
          w([ke, Me, 4], [ke + k() * 2, Me, 4], h(["#92653d", "#412f27", "#be9251"]), 1.4);
        }
        if (ae === 0 || ae === 2) {
          for (let me of [-26, 0, 26]) Q(me, fe + 2, 4, 19, 0.8);
          w([-26, fe + 2, 16], [26, fe + 2, 16], "#cab587", 0.9);
        }
        for (let me = 0; me < 6; me++) {
          let ke = me * 9 - 22, [Me, Re] = v(ke, fe + 6, 5);
          if (Y([Me, Re], 6, 3, "#301f16ad"), ae === 0 || ae === 1) for (let Ee = 0; Ee < 6; Ee++) {
            let Ie = (k() - 0.5) * 8, Te = 6 + k() * 8;
            E([Me, Re], [Me + Ie, Re - Te], "#91aa49", 0.95), Y([Me + Ie, Re - Te], 1.4, 3.5, ae ? "#d89a34" : "#bac048", "#5c662d", 0.65, Ie * 0.13), E([Me + Ie, Re - Te - 2], [Me + Ie + 0.3, Re - Te + 1], "#ffe672", 0.9);
          }
          else {
            let Ee = ae === 2 ? 12 : 6;
            E([Me, Re], [Me, Re - Ee], "#679139", 2.3);
            for (let Ie = 0; Ie < 6; Ie++) {
              let Te = Ie % 2 ? 1 : -1, We = Me + Te * (2 + k() * 1.8), Be = Re - 2 - Ie * Ee / 6;
              Y([We, Be], 4, 2.6, h(ue), "#2c502d", 0.8, -Te * 0.6), E([We - Te * 2, Be + 1], [We + Te * 2, Be - 0.8], "#c6e166", 0.8);
            }
            if (ae === 2) for (let Ie of [-1, 1]) {
              let Te = [Me + Ie * 2, Re - Ee * 0.58 + Ie * 1.7];
              Y(Te, 2, 2, "#ee5829", "#68392c", 0.6), Y([Te[0] - 0.55, Te[1] - 1], 0.65, 0.65, "#ffcd58");
            }
          }
        }
      }
      if (s >= 2) {
        for (let ae of [-28, -9, 10, 28]) {
          let fe = [[ae, -28, 4], [ae, -28, 22], [ae, 0, 36], [ae, 28, 22], [ae, 28, 4]];
          x(fe.map((me) => v(...me)), null, f, 3.2), x(fe.map((me) => v(...me)), null, y, 1.4);
        }
        for (let ae of [-28, 0, 28]) {
          let fe = ae ? 22 : 36;
          w([-28, ae, fe], [28, ae, fe], d, 2.8), w([-28, ae, fe], [28, ae, fe], p[2], 1.4);
        }
        if (s === 3) {
          _(-28, -28, 4, 28, 28, 22, W), ce(-28, -28, 22, 28, 28, 14, [W], 14);
          let ae = C(0, 28);
          ae.rect(-7, 4, 7, 23, W[1], d, 1.5), ae.stripe(0, 5, 0, 23, f, 2), P(0, 28, 24, 2.4);
        }
      }
      let he = a ? -23 : 25;
      z(he, 26, 0, A, 5.7, 13), Y(v(he, 26, 13), 4, 1.9, "#74b3bc", d, 0.7), a && X(-27, 29, 4, 54);
    }
    function te() {
      I(26, 26, 4);
      for (let ue = 0; ue < 2; ue++) {
        let he = C(ue, 14);
        for (let ae = 0; ae < 2; ae++) he.stripe(-19, ae ? 4 : 24, 13, ae ? 24 : 4, d, 4), he.stripe(-19, ae ? 4 : 24, 13, ae ? 24 : 4, m[0], 2);
      }
      for (let ue of [-18, 13]) for (let he of [-18, 13]) Q(ue, he, 4, 26, 2.5);
      _(-22, -22, 24, 17, 17, 28, T), K(-3, -3, 28, 66, 26, A), Z(-3, -3, 34, 26, T[1], 3), Z(-3, -3, 35, 26, p[2]), Z(-3, -3, 59, 26, T[1], 3), Z(-3, -3, 60, 26, p[2]), Z(-3, -3, 49, 24.5, "#ebca86", 3.5);
      for (let ue = 0; ue < 15; ue++) {
        let he = k() * Math.PI, ae = Math.cos(he) * 25, fe = Math.sin(he) * 13;
        E([ae, fe - 58], [ae, fe - 52 + k() * 9], "#6b3e2585", 1.2);
      }
      if (K(-3, -3, 65, 68, 27, p), Y(v(-3, -3, 68), 24, 11.5, "#659e9a", "#35727a"), K(-5, -5, 68, 72, 9, T), K(-5, -5, 71, 73, 10, $), x([[-11, -41], [-16, -33], [-21, -24], [-16, -21], [-9, -23], [-6, -29]], "#e0e6cc", "#203d40", 1.2), Y([-15, -28], 1.6, 3, "#fff6c8"), J(23, 5, 6, 68, true, 7), x([[-12, -60], [-22, -52], [-29, -49], [-29, -7], [-15, 0]], null, d, 5.5), x([[-12, -61], [-22, -53], [-30, -50], [-30, -7], [-15, -1]], null, "#aeb9a2", 2.5), Y([-30, -17], 4.5, 4, null, "#c34c31", 2.2), z(6, 23, 4, A, 7, 15), z(17, 22, 4, p, 5, 11), s >= 2 && (K(-3, -3, 68, 96, 22, R), Z(-3, -3, 75, 22, y, 3), Z(-3, -3, 87, 22, p[1], 3), K(-3, -3, 94, 98, 23, p), K(-3, -3, 98, 101, 7, F), J(20, 3, 66, 97, true)), s === 3) {
        _(-24, -24, 99, 18, 18, 102, T);
        for (let ue of [-21, 15]) for (let he of [-21, 15]) Q(ue, he, 102, 123, 1, p);
        ce(-25, -25, 123, 19, 19, 12, [O, F, O], 6), X(-22, 17, 102, 39), X(17, -22, 102, 39, true), le(-4, -3, 135, 156, true);
      }
      a && (J(-14, 18, 5, s > 1 ? 98 : 68), z(-18, 21, 4, F, 8, 28));
    }
    function se() {
      I(25, 25, 4);
      let ue = (ae, fe) => {
        let me = 12 - (fe - 4) * 0.092;
        return [ae === 0 || ae === 3 ? -me : me, ae < 2 ? -me : me, fe];
      };
      for (let ae = 0; ae < 4; ae++) {
        let fe = (ae + 1) % 4;
        for (let me = 4; me < 104; me += 20) {
          for (let [ke, Me] of [[ae, fe], [fe, ae]]) w(ue(ke, me), ue(Me, me + 20), d, 2.6), w(ue(ke, me), ue(Me, me + 20), me % 40 === 4 ? "#dda04a" : "#a2b2a2", 1.2);
          w(ue(ae, me), ue(fe, me), d, 2.8), w(ue(ae, me), ue(fe, me), "#ce7b4a", 1.2);
        }
        w(ue(ae, 4), ue(ae, 104), d, 4), w(ue(ae, 4), ue(ae, 104), ae > 1 ? "#bd5538" : "#82352b", 2.2);
      }
      for (let ae of [43, 75, 102]) {
        let fe = 18 - ae / 10;
        _(-fe / 2, -fe / 2, ae, fe / 2, fe / 2, ae + 3, p);
      }
      le(0, 0, 104, 126), P(0, 0, 129, 3);
      for (let [ae, fe] of [[-19, 19], [19, -19]]) w([0, 0, 89], [ae, fe, 6], f, 0.9), Q(ae, fe, 4, 10, 2, p);
      w([-8, 7, 57], [1, 6, 41], f, 3), Y([-13, -59], 9, 14, S[1], d, 1.2, -0.6), Y([-16, -61], 8.5, 13, "#dcddc3", d, 1.1, -0.6), Y([-16, -61], 6, 10, "#a7b1a8", null, 1, -0.6);
      for (let ae of [[-11, -52], [-12, -66], [-22, -62]]) E(ae, [-27, -70], f, 1);
      Y([-27, -70], 2.6, 2.6, V[0], d), _(4, 11, 4, 24, 22, 22, A), G(13, 22, 12, false), _(-13, 14, 4, 2, 23, 16, T);
      let he = C(false, 23);
      if (he.rect(-12, 8, -2, 14, d), he.rect(-11, 9, -5, 13, "#65d6ae"), P(0, 22, 11, 1.45), a && (Y([-15, -60], 9, 14, p[0], d, 1.4, -0.6), Y([-13, -59], 5, 8, T[0], d, 1, -0.6), ge(4, 22, 20, 5, 16)), s >= 2) {
        w([7, -2, 74], [18, -5, 85], d, 4), Y([21, -87], 12, 16, p[0], d, 1, 0.62), Y([24, -88], 11, 15, S[2], d, 1, 0.62), Y([24, -88], 9, 12, R[2], p[1], 1, 0.62);
        for (let ae of [[20, -80], [27, -85], [20, -96]]) E(ae, [37, -95], f, 1.3);
        Y([37, -95], 3, 3, V[0], d);
      }
      if (s === 3) {
        ie(-15, -16, 13, 13, 23, R);
        for (let ae of [-1, 1]) w([0, 0, 104], [ae * 22, 0, 104], f, 3), le(ae * 21, 0, 103, 142), P(ae * 21, 0, 144, 2);
      }
    }
    function pe() {
      for (let he = 0; he < 2; he++) {
        let ae = C(he, 10);
        for (let fe = 0; fe < 2; fe++) ae.stripe(-10, fe ? 1 : 41, 10, fe ? 41 : 1, d, 4), ae.stripe(-10, fe ? 1 : 41, 10, fe ? 41 : 1, m[he], 2.1);
      }
      for (let he of [-10, 10]) for (let ae of [-10, 10]) Q(he, ae, 0, 42, 1.8), Q(he, ae, 0, 6, 2.3, p);
      _(-14, -14, 41, 14, 14, 45, m), J(-6, 15, 0, 45, false, 9);
      for (let he of [-10, 10]) for (let ae of [-10, 10]) Q(he, ae, 45, 79, 1.1);
      if (_(-13, -13, 45, 13, 13, 54, A), X(-13, 13, 46, 26), X(13, -13, 46, 26, true), w([10, 10, 55], [10, 10, 69], d, 2.7), Y([0, -60], 6.5, 5.6, T[0], d), a && J(15, -6, 1, 55, true, 9), s >= 2 && ie(-11, -11, 11, 11, 53, R), s === 3) {
        ie(-11, -11, 11, 11, 79, O), J(-6, 15, 45, 103, false, 9);
        for (let he of [-1, 1]) P(he * 11, 11, 99, 3.1);
      }
      let ue = s === 3 ? 106 : s === 2 ? 80 : 78;
      a ? ge(-10, 13, 20, 45, 10) : P(-2, 12, 62, 4), ce(-17, -17, ue, 17, 17, 10, s === 1 ? [V, V, $, V] : [T, R, F], 4), le(1, 0, ue + 11, ue + 30, true);
    }
    function _e() {
      _(-6, -6, 0, 6, 6, 5, p), K(0, 0, 5, 15, 5, T), Z(0, 0, 10, 5, $[0], 3), w([0, 0, 12], [0, 0, 62], d, 5), w([-1, 0, 12], [-1, 0, 62], p[0], 2), w([0, 0, 49], [-11, 0, 61], d, 2.8), _(-16, -1, 60, 1, 1, 63, T), _(-18, -4, 51, -12, 3, 59, $), P(-14, 1, 54, 4.4), K(-15, 0, 58, 60, 8, T), q([0, 0, 23], [-15, 0, 50], 8), _(-4, 0, 17, 3, 5, 28, A), Y(v(0, 5, 23), 1.4, 1.4, "#a8efa2"), s >= 2 && (w([0, 0, 49], [11, 0, 61], d, 2.8), _(0, -1, 60, 16, 1, 63, T), _(12, -4, 51, 18, 3, 59, $), P(14, 1, 54, 4.4), K(15, 0, 58, 60, 8, T)), s === 3 && we(0, 0, 63), a && (_(-18, -4, 51, -12, 3, 59, p), _(-9, 0, 16, 4, 6, 34, T), ge(-9, 6, 13, 16, 18), P(-18, -4, 53, 3));
    }
    function Ae() {
      let ue = c || (l & 1 ? 10 : 5);
      ue & ue - 1 || (ue |= ue < 4 ? ue << 2 : ue >> 2);
      let he = s === 1 ? 20 : s === 2 ? 29 : 39, ae = s === 1 ? m : s === 2 ? p : R;
      for (let ke of [4, 8, 1, 2]) {
        if (!(ue & ke)) continue;
        let Me = !!(ke & 10), Re = ke > 2 ? -1 : 1, Ee = Re < 0 ? -16.4 : 0, Ie = Re < 0 ? 0 : 16.4, Te = (lt, kt, or, Ji = 3) => Me ? _(-Ji, Ee, lt, Ji, Ie, kt, or) : _(Ee, -Ji, lt, Ie, Ji, kt, or);
        Me ? B(-4, Ee, 0, 5, Ie, g, null) : B(Ee, -4, 0, Ie, 5, g, null);
        let We = Me ? 0 : 12 * Re, Be = Me ? 12 * Re : 0;
        if (Me ? _(-8, Be - 2, 0, 8, Be + 2, 4, T) : _(We - 2, -8, 0, We + 2, 8, 4, T), Q(We, Be, 3, he + 3, 2, ae), Te(4, 11, ae), s > 1) {
          Te(11, he - 8, s === 2 ? T : p);
          let lt = C(Me, 3);
          for (let kt = Ee + 2; kt < Ie; kt += 4) lt.stripe(kt, 12, kt, he - 9, g, 1.2);
          lt.stripe(Ee, 12, Ie, he - 9, ae[2], 2);
        }
        Te(he - 8, he, s < 3 ? $ : V);
        let tt = C(Me, 3);
        for (let lt = Ee; lt < Ie - 1; lt += 8) {
          let kt = lt + (a ? 4 : 0), or = a ? -4 : 4;
          x([tt.F(kt, he - 8), tt.F(kt + 4, he - 8), tt.F(kt + 4 + or, he), tt.F(kt + or, he)], T[1]);
        }
        tt.stripe(Ee, 7, Ie, 7, ae[1]);
        for (let lt of [7, he - 4]) Y(tt.F(Re * 12, lt), 1, 1, S[2], d, 0.5);
        s === 3 && Te(he + 1, he + 4, T, 2);
      }
      Q(0, 0, 0, he + 3, 2.8, s === 1 ? m : T), _(-3.2, -3.2, he + 2, 3.2, 3.2, he + 5, s === 3 ? F : p);
      let fe = [2, 0, -2, 0][l], me = [0, 2, 0, -2][l];
      P(fe, me, he + 6, s === 1 ? 1.5 : 2.4);
    }
    function Oe() {
      let ue = H - 0.7, he = D - 0.7;
      for (let ae = 0; ae < u; ae++) {
        let fe = ae * 33, me = fe + 32, ke = [V, R, O][ae];
        _(-ue, -he, fe, ue, he, me, ke, d, 1.35);
        for (let Me of [0, 1]) {
          let Re = Me ? he : ue, Ee = C(Me, Me ? ue : he);
          if (Re > 20) {
            for (let Te = -Re + 4; Te < Re - 3; Te += 4.5) Ee.stripe(Te, fe + 4, Te, me - 4, g, 2.1), Ee.stripe(Te + 1.2, fe + 4, Te + 1.2, me - 4, M, 0.87);
            let Ie = a ? 12 : -12;
            Ee.rect(Ie - 8, fe + 10, Ie + 8, fe + 24, Me ? "#e9d8ae" : "#fff1cc", d, 0.7);
            for (let Te = 14; Te <= 18; Te += 4) Ee.stripe(Ie - 5, fe + Te, Ie, fe + Te + 2, ke[1], 1.7), Ee.stripe(Ie, fe + Te + 2, Ie + 5, fe + Te, ke[1], 1.7);
            if (Ee.scratch(-Re + 4, fe + 4, Re - 3, me - 4, 22), s >= 2) for (let Te of [-1, 1]) Ee.stripe(0, fe + 3, Te * (Re - 3), me - 3, d, 4.7), Ee.stripe(0, fe + 3, Te * (Re - 3), me - 3, s === 2 ? p[2] : F[0], 2.7);
          } else if (a) {
            for (let Ie = -Re + 5; Ie < Re - 3; Ie += 4) Ee.stripe(Ie, fe + 4, Ie, me - 4, g, 2.6);
            Ee.rect(-10, fe + 11, 9, fe + 20, T[0], d);
            for (let Ie = -10; Ie < 6; Ie += 6) Ee.stripe(Ie, fe + 12, Ie + 4, fe + 19, $[0], 2.6);
          } else for (let Ie of [-1, 1]) {
            let Te = Ie * 6;
            Ee.rect(Te - 5, fe + 3, Te + 5, me - 3, ke[Me], d);
            for (let We = 7; We < 28; We += 5) Ee.stripe(Te - 4, fe + We, Te + 4, fe + We, g, 2.3);
            Ee.stripe(Te, fe + 2, Te, me - 2, d, 3.4), Ee.stripe(Te, fe + 2, Te, me - 2, p[2], 1.6), Ee.stripe(Te - 2, fe + 11, Te + 3, fe + 11, y, 1.4);
          }
          for (let Ie of [fe, fe + 30]) Ee.rect(-Re, Ie, Re, Ie + 2, s > 1 ? T[Me] : ke[Me], d, 0.7);
          for (let Ie of [-1, 1]) {
            let Te = Ie * (Re - 1.6);
            Ee.rect(Te - 1.6, fe, Te + 1.6, me, s === 3 ? F[Me] : p[Me], d, 0.75);
            for (let We of [fe + 2, me - 2]) Y(Ee.F(Te, We), 1, 1, d);
          }
        }
        if (ae === u - 1) {
          for (let Me = -27; Me <= 27; Me += 5) {
            let Re = (Ie) => ue > he ? [Me, Ie, me] : [Ie, Me, me];
            w(Re(-13), Re(13), g, 1.8);
            let Ee = (Ie) => ue > he ? [Me + 0.95, Ie, me] : [Ie, Me + 0.95, me];
            w(Ee(-13), Ee(13), "#ffe3ab97", 0.8);
          }
          s >= 2 && (X(-ue, he, me, ue * 2), X(ue, -he, me, he * 2, true), s === 3 && we(ue - 6, he - 6, me));
        }
      }
    }
    function Le() {
      let ue = 71 + s * 11, he = a ? -1 : 1, ae = he * 55;
      I(29, 29, 5);
      for (let Te of [-21, 17]) {
        _(Te - 6, -23, 5, Te + 6, 23, 14, T);
        for (let We = -21; We < 21; We += 5) _(Te - 7, We, 13, Te + 7, We + 3, 16, p, d, 0.7);
      }
      _(-21, -14, 14, 21, 14, 21, $), K(0, 0, 21, 27, 19, T), _(-17, -14, 26, 17, 14, 30, F);
      function fe(Te, We, Be = 4) {
        w(Te, We, d, Be + 2), w(Te, We, $[0], Be), w(Te.map((tt, lt) => lt === 2 ? tt + 1 : tt), We.map((tt, lt) => lt === 2 ? tt + 1 : tt), y, 0.85);
      }
      for (let Te of [-9, 9]) for (let We of [-9, 9]) Q(Te, We, 30, ue, 2, F);
      for (let Te of [0, 1]) {
        let We = (Be, tt) => Te ? [9, Be, tt] : [Be, 9, tt];
        for (let Be = 0; Be < 4; Be++) {
          let tt = Be % 2 ? 9 : -9;
          fe(We(tt, 30 + Be * (ue - 30) / 4), We(-tt, 30 + (Be + 1) * (ue - 30) / 4), 2);
        }
      }
      J(-6, 11, 31, ue, false, 6), _(-15, -14, ue - 6, 16, 14, ue, T);
      let me = a ? -13 : 6;
      _(me, 7, ue - 25, me + 16, 21, ue - 6, $), C(false, 21).pane(me + 3, ue - 20, me + 13, ue - 10), C(true, me + 16).pane(10, ue - 20, 18, ue - 10, true), _(me - 1, 6, ue - 7, me + 17, 22, ue - 4, F);
      let ke = a ? -58 : -34, Me = a ? 34 : 58;
      _(ke, -5, ue, Me, 5, ue + 5, F), _(ke, -5, ue + 13, Me, 5, ue + 16, $);
      for (let Te = ke; Te < Me; Te += 10) fe([Te, 5, ue + 4], [Math.min(Te + 10, Me), 5, ue + 13], 2.5), fe([Te, 5, ue + 13], [Te, 5, ue + 4], 1.5);
      let Re = -he * 27;
      _(Re - 8, -9, ue - 13, Re + 8, 9, ue + 4, T);
      for (let Te = 0; Te < 3; Te++) C(false, 9).stripe(Re - 7 + Te * 5, ue - 10, Re - 3 + Te * 5, ue, F[0], 2);
      fe([-10, 0, ue + 16], [0, 0, ue + 38]), fe([0, 0, ue + 38], [10, 0, ue + 16]);
      for (let Te of [ke, Me]) w([0, 0, ue + 38], [Te, 0, ue + 16], f, 1.7);
      for (let Te of [-2, 2]) w([ae + Te, 0, ue], [ae + Te, 0, ue - 39], d, 1.45);
      _(ae - 4, -3, ue - 45, ae + 4, 3, ue - 38, V);
      let [Ee, Ie] = v(ae, 0, ue - 45);
      if (x([[Ee, Ie], [Ee, Ie + 4], [Ee - 3, Ie + 7], [Ee - 2, Ie + 10], [Ee + 2, Ie + 10], [Ee + 4, Ie + 7]], null, d, 2.8), P(0, 0, ue + 40, 2.6), s >= 2 && (X(-16, 14, 30, 32), z(-11, 19, 5, A, 5, 15), fe([-14, 0, 31], [-9, 0, ue - 12]), fe([14, 0, 31], [9, 0, ue - 12])), s === 3) {
        le(0, 0, ue + 41, ue + 64, true);
        for (let Te of [-22, 22]) P(Te, 6, ue + 12, 2.3);
      }
    }
    if (t === "lamp") Y([2, 1], 15, 8, "#091a2155"), Y([0, 0], 11, 6, g), E([1, 1], [23, 8], g, 2.8), Y([18, 7], 5, 3, g);
    else if (t !== "wall") {
      let ue = t === "watch" || t === "cell" ? 3 : t === "water" || t === "radio" ? 4 : t === "solar" ? 8 : 1;
      for (let he = 4; he > 0; he--) {
        let ae = H - ue + he, fe = D - ue + he;
        e.save(), e.translate(3 + he * 0.7, 2), B(-ae, -fe, 0, ae, fe, "#091a2124", null), e.restore();
      }
    }
    switch (t) {
      case "shelter":
        xe();
        break;
      case "kitchen":
      case "clinic":
      case "store":
      case "workshop":
        Ne(t);
        break;
      case "solar":
        Ce();
        break;
      case "cell":
        ye();
        break;
      case "water":
        te();
        break;
      case "farm":
        be();
        break;
      case "radio":
        se();
        break;
      case "watch":
        pe();
        break;
      case "lamp":
        _e();
        break;
      case "wall":
        Ae();
        break;
      case "container":
        Oe();
        break;
      case "crane":
        Le();
        break;
      default:
        I(), L(0, 0, 5);
    }
    e.restore();
  }
  var $e = "#162e35", ri = "#ffedbd", Gi = Math.PI * 2, Fe = (e, t, r = 0) => [e - t, (e + t) * 0.5 - r], Vt = (e, t, r) => [e[0] + (t[0] - e[0]) * r, e[1] + (t[1] - e[1]) * r], It = ["#81928e", "#425863", "#b5c3b3"], Hr = ["#bb5536", "#733528", "#ed8550"], kr = ["#d8d1b7", "#84948d", "#fff0cd"], qr = ["#37666e", "#21404c", "#789791"], po = ["#374248", "#172931", "#53605e"], Za = ["#318c9b", "#1d5265", "#60c0c5"], un = ["#d4892c", "#824529", "#ffbf42"], yu = ["#c93f32", "#823933", "#f76742"], ho = ["#48606a", "#253e4b", "#829c9b"], Dn = ["#996444", "#5c4436", "#d4995e"];
  function Og(e, t, r = 1, i = 1, n = 1, o = "", s = 0, l = 0, a = "") {
    let c = Math.imul((n | 0) ^ 5721, 1293570427), u = () => (c = Math.imul(c, 1664525) + 1013904223 >>> 0, c / 4294967296), d = (L, z) => L + u() * (z - L), f = (L) => L[Math.floor(u() * L.length)];
    e.save(), e.lineJoin = "round", e.lineCap = "round";
    function y(L, z = $e, G = 1) {
      e.beginPath();
      for (let J of L) e.lineTo(...J);
      e.strokeStyle = z, e.lineWidth = G, e.stroke();
    }
    function g(L, z, G = $e, J = 1) {
      e.beginPath();
      for (let X of L) e.lineTo(...X);
      e.closePath(), e.fillStyle = z, e.fill(), G && (e.strokeStyle = G, e.lineWidth = J, e.stroke());
    }
    function M(L, z, G, J, X) {
      e.fillStyle = X, e.fillRect(Math.round(L), Math.round(z), G, J);
    }
    function p(L, z, G, J, X, le = null, de = 1) {
      e.beginPath(), e.ellipse(L, z, G, J, 0, 0, Gi), e.fillStyle = X, e.fill(), le && (e.strokeStyle = le, e.lineWidth = de, e.stroke());
    }
    function m(L, z, G, J) {
      for (let X = 0; X < 4; X++) p(L + G * 0.3, z + J * 0.1, G * (1.14 - X * 0.12), J * (1.25 - X * 0.13), "#0b1f2830");
    }
    function T(L, z, G, J, X) {
      return J *= 0.5, X *= 0.5, [Fe(L - J, z - X, G), Fe(L + J, z - X, G), Fe(L + J, z + X, G), Fe(L - J, z + X, G)];
    }
    function A(L, z, G) {
      let J = T(0, 0, 0, L, z);
      for (let X of [0.8, 0.92, 1, 1.12]) {
        let le = J.map(([de, ce]) => [de + G * X, ce + G * X * 0.21]);
        g([J[3], J[0], J[1], le[1], le[2], J[2]], "#0c263022", null);
      }
      g(J, "#0c26304b", null);
    }
    function S(L, z, G, J, X, le, de, ce = $e) {
      let re = T(L, z, G, J, X), ee = T(L, z, G + le, J, X);
      return g([re[3], re[2], ee[2], ee[3]], de[0], ce), g([re[2], re[1], ee[1], ee[2]], de[1], ce), g(ee, de[2], ce), J + X >= 9 && y([ee[3], ee[2], ee[1]], "#fff2c57c", 0.85), [V(L + J / 2, z + X / 2, -1, G), V(L + J / 2, z + X / 2, 1, G)];
    }
    function V(L, z, G, J = 0) {
      return (X, le, de = 0) => G < 0 ? Fe(L - X, z + de, le + J) : Fe(L + de, z - X, le + J);
    }
    function $(L, z, G, J, X, le, de = $e, ce = 1, re = 0) {
      g([L(z, G, re), L(z + J, G, re), L(z + J, G + X, re), L(z, G + X, re)], le, de, ce);
    }
    function N(L, z, G, J) {
      let X = e.createLinearGradient(...z, ...G);
      for (let [le, de] of J) X.addColorStop(le, de);
      g(L, X, null);
    }
    function O(L, z, G, J) {
      let [X, le] = L(0, 0), de = L(1, 0)[1] - le, ce = G / (1 + de * de);
      N([L(0, 0), L(z, 0), L(z, G), L(0, G)], [X, le], [X + de * ce, le - ce], [[0, "#10263566"], [0.19, "#132e4217"], [0.75, J ? "#19364818" : "#ffedb52d"], [0.9, "#192e3b12"], [1, "#12243087"]]), y([L(0, 1), L(z, 1)], "#162b36a1", 2), y([L(1, 2), L(1, G - 1)], J ? "#0c233685" : "#ffefd686", 1.3);
    }
    function R(L, z, G, J, X) {
      let le = T(L, z, G, J, X);
      g(le, "#aa9e83", $e, 0.9);
      let [de, ce] = [L - J / 2, z - X / 2];
      for (let re = de + 13; re < de + J; re += 13) y([Fe(re, ce, G), Fe(re, ce + X, G)], "#2e404850", 0.95);
      for (let re = ce + 11; re < ce + X; re += 11) y([Fe(de, re, G), Fe(de + J, re, G)], "#2e404850", 0.95);
      y([le[3], le[2], le[1]], "#ffe2ad", 1.2);
    }
    function F(L, z, G, J, X) {
      let le = J / 3;
      $(L, z - J * 0.5, G - le * 0.5, J, le, X, null), $(L, z - le * 0.5, G - J * 0.5, le, J, X, null);
    }
    function W(L, z, G, J, X, le) {
      let [de, ce] = Fe(L, z, G);
      p(de, ce, J, 0.46 * J, le[1], $e);
      let re = e.createLinearGradient(de - J, ce, de + J, ce);
      re.addColorStop(0, le[0]), re.addColorStop(0.28, le[2]), re.addColorStop(0.45, le[0]), re.addColorStop(0.76, le[1]), re.addColorStop(0.95, le[1]), re.addColorStop(1, $e), M(de - J, ce - X, J * 2, X + 0.7, re);
      for (let ee of [-J, J]) y([[de + ee, ce], [de + ee, ce - X]]);
      for (let ee of [0.15, 0.72]) e.beginPath(), e.ellipse(de, ce - X * ee, J, J * 0.45, 0, 0, Math.PI), e.strokeStyle = $e, e.lineWidth = 1.8, e.stroke(), e.beginPath(), e.ellipse(de, ce - X * ee - 1.3, J, J * 0.45, 0, 1, 2.9), e.strokeStyle = "#fff4ca9e", e.lineWidth = 1, e.stroke();
      p(de, ce - X, J, J * 0.46, le[2], $e), p(de + J * 0.47, ce - X, J * 0.16, J * 0.11, $e);
    }
    function H(L, z, G, J) {
      let X = G, le = [[L - X, z - 1], [L - X * 0.4, z - X * 0.83], [L + X * 0.55, z - X * 0.64], [L + X, z], [L + 0.1 * X, z + 0.42 * X]];
      g(le, J[1]);
      let de = [L - 0.23 * X, z - 0.18 * X];
      g([le[0], le[1], le[2], de], J[2], null), g([le[0], de, le[4]], J[0], null), y([le[0], le[1], le[2]], "#ffffe060");
    }
    function D(L, z, G, J, X) {
      let le = [];
      for (let de = 0; de < 20; de++) {
        let ce = de * Gi / 20, re = d(0.76, 1.23);
        le.push([L + Math.cos(ce) * G * re, z + Math.sin(ce) * J * re]);
      }
      g(le, X[0], $e, 0.8);
      for (let de = 1; de <= 3; de++) {
        let ce = 1 - de * 0.185, re = L - G * 0.1 * de, ee = z - J * 0.165 * de;
        g(le.map(([ie, oe]) => [re + (ie - L) * ce, ee + (oe - z) * ce]), X[de], null);
        for (let ie = 0; ie < 17; ie++) {
          let oe = d(0, Gi), ge = d(0.52, 1.32) * ce, we = re + Math.cos(oe) * ge * G, xe = ee + Math.sin(oe) * ge * J, Ne = d(2, 4), Ce = d(1, 3), ye = u() < 0.24;
          g([[we - Ne * 0.5, xe], [we, xe - Ce], [we + Ne, xe - Ce * 0.7], [we + Ne * 0.46, xe + 0.2]], X[de + (ye ? 1 : 0)], null), ye && y([[we - Ne * 0.4, xe], [we, xe - Ce], [we + Ne * 0.6, xe - Ce * 0.9]], X[Math.min(4, de + 2)], 0.84);
        }
      }
    }
    function v() {
      let L = u() < 0.48, z = f(L ? [["#153634", "#205048", "#347362", "#4e9273", "#8bbf88"], ["#183439", "#264b4c", "#38645e", "#52866b", "#81ad78"], ["#18322f", "#2b5042", "#3e715a", "#69975e", "#b3c175"]] : [["#1a3930", "#31573b", "#4a804b", "#7da859", "#c3cc6e"], ["#1d3c33", "#346044", "#51845d", "#77ab66", "#bdd363"], ["#1a3a36", "#295e4b", "#458269", "#71ab79", "#afd376"], ["#453a2d", "#75452c", "#ad6936", "#da9444", "#f3bd60"], ["#283e2f", "#435e37", "#62803f", "#96a94b", "#d8d679"]]), G = L ? d(17, 29) : d(22, 30), J = L ? d(72, 112) : d(56, 85);
      m(4, 3, G * 1.25, G * 0.41);
      for (let le = 0; le < 22; le++) M(d(-16, 18), d(-5, 8), d(1, 3), 1, f([z[2], z[3], "#d6c77c"]));
      let X = d(-4, 4);
      for (let le of [-1, 1]) {
        let de = le * d(7, 12);
        g([[le * 2, -14], [le * 4, -4], [de, 3], [le * 1, 2]], le < 0 ? "#7c6545" : "#4c432e");
      }
      if (g([[-5, 0], [-2, -J * 0.34], [X, -J * 0.87], [X + 2, -J * 0.69], [4, 1], [1, 3]], "#443935"), y([[-3, -1], [-1, -J * 0.3], [X, -J * 0.71]], "#8d6b43", 2), L) for (let le = 0; le < 6; le++) {
        let de = (1 - le * 0.125) * G, ce = -(J - 20) * (0.42 + 0.116 * le) - 6, re = ce + de * 0.9, ee = [X * le / 6, ce - 13], ie = [];
        for (let oe = 0; oe <= 20; oe++) {
          let ge = oe / 10 - 1;
          ie.push([ge * de + X * le / 6, re - Math.abs(ge) * de * 0.24 + (oe % 2 ? 0 : d(3, 6))]);
        }
        g([ee, ...ie], z[0], $e, 1.3);
        for (let [oe, ge] of ie.slice(1, 19)) {
          let we = oe < 0 ? 2 : 1;
          g([ee, [oe - d(1, 5), ge - d(2, 8)], [oe - 2, ge + 1], [oe + 3, ge - 4]], z[we], null), y([[oe - 3, ge - 4], [oe, ge - d(6, 11)]], z[we + 1], d(1, 2.4));
        }
        for (let oe = 0; oe < 17; oe++) {
          let ge = d(0.16, 0.92), [we, xe] = Vt(ee, f(ie.slice(0, 11)), ge);
          M(we, xe, d(1, 3), d(1, 2), z[f([2, 3, 3, 4])]);
        }
      }
      else {
        let le = -J * 0.63, ce = [[-0.5, -0.2], [0, -0.6], [0.53, -0.19], [-0.68, 0.25], [0.53, 0.39], [0, 0.34], [-0.08, -0.17], [-0.34, -0.56]].map(([re, ee]) => [X + (re + d(-0.12, 0.12)) * G, le + (ee + d(-0.16, 0.16)) * G]);
        for (let [re, ee] of ce) y([[0, -J * 0.26], [re * 0.7, ee + 12], [re, ee]], "#352e24", 4), y([[-1, -J * 0.26], [re * 0.7 - 1, ee + 12], [re - 1, ee]], "#825e3f", 1.3);
        for (let [re, ee] of ce) D(re, ee, G * d(0.45, 0.65), G * d(0.39, 0.6), z);
      }
    }
    function b() {
      if (m(1, 2, 18, 7), t === "crate") {
        let L = S(0, 0, 0, 20, 16, 14, un);
        for (let [z, G] of L.entries()) {
          let J = z ? 16 : 20;
          $(G, 2, 2, J - 4, 10, z ? "#8c512b" : "#bc641e", "#6e3e26");
          for (let X = 4; X < J - 3; X += 4) y([G(X, 3), G(X, 11)], "#55322488");
          y([G(2, 2), G(J - 2, 12)], "#552f22", 4), y([G(2, 2), G(J - 2, 12)], z ? "#c57932" : "#ffae37", 2.5);
          for (let X of [1.4, J - 1.4]) $(G, X - 1, 0, 2, 14, "#5a5241", $e, 0.5);
        }
        S(0, 0, 14, 21, 17, 2, un);
        for (let z of [-7, 7]) g(T(z, 0, 16, 2, 17), "#534e42", null);
        g(T(1, 1, 16.3, 7, 6), ri, null);
        return;
      }
      if (t === "cache") {
        S(0, 0, 0, 19, 13, 4, yu), S(0, 0, 4, 19, 13, 9, kr);
        let [L] = S(0, 0, 13, 20, 14, 3, yu);
        g(T(0, 0, 16.2, 11, 3), "#fff4dd", null), g(T(0, 0, 16.2, 3, 11), "#fff4dd", null), F(V(9.5, 6.5, -1), 9.5, 8, 8, "#c44630");
        for (let z of [2, 16]) $(L, z, -5, 2, 8, "#435460");
        return;
      }
      if (t === "file") {
        for (let z of [-3, 2, 0]) g(T(8 + z, 4, z * 0.3 + 1, 9, 12), "#e4dbc2", "#625e53", 0.6);
        let [L] = S(-2, -1, 0, 17, 12, 14, ["#408cbd", "#274a65", "#7ccbf6"]);
        $(L, 1, 4, 15, 8, "#3475a3"), $(L, 5, 7, 7, 3, "#fff5c7", null), g(T(-2, -1, 14, 13, 4), "#254962", null);
        for (let z of [0, 3, 6]) {
          let G = V(3 - z / 2, -2 + z * 0.45, -1);
          $(G, 0, 12, 10 - z * 0.35, 11 - z * 0.45, f(["#faf6d7", "#edd999", "#fff4c8"]), "#574e3f", 0.75);
          for (let J of [17, 19]) y([G(2, J), G(7, J)], "#8e8466");
        }
        M(-4, -24, 3, 4, "#db6640");
      }
    }
    function k() {
      let L = f([Hr, qr, kr, un, ["#82a3ae", "#455c6c", "#b4d3d3"], ["#984d39", "#56332d", "#c8653b"]]);
      A(58, 26, 8), S(0, 0, 2, 56, 23, 5, po);
      let [z, G] = S(0, 0, 6, 61, 25, 11, L), J = (ce, re, ee) => Fe(ce, re, ee), X = "#142933";
      g([[-20, 12, 17], [15, 12, 17], [7, 10, 29], [-15, 10, 29]].map((ce) => J(...ce)), "#426b79", X, 2.5), y([Fe(-18, 12, 19), Fe(12, 12, 19), Fe(6, 10, 28)], "#a5d1d4", 1.3), y([Fe(-4, 12, 17), Fe(-4, 10, 29)], X, 3.5), y([Fe(-18, 12, 20), Fe(-14, 10, 26), Fe(-10, 10, 28)], "#9fc1c3", 1.1), g([Fe(15, 12, 17), Fe(15, -12, 17), Fe(7, -10, 29), Fe(7, 10, 29)], "#233f50", X, 2.4), g([Fe(8, -8, 28), Fe(14, -7, 19), Fe(14, -3, 19), Fe(8, 3, 28)], "#577881", null), y([Fe(8, 6, 28), Fe(11, 4, 24), Fe(10, 0, 25), Fe(13, -2, 19)], "#b7cec8"), S(-4, 0, 29, 23, 21, 1.5, L), g(T(22, 0, 17.35, 13, 21), L[2], L[1]);
      for (let ce of [15, 33, 50]) y([z(ce, 2), z(ce, 11)], L[1]);
      for (let ce of [28, 43]) y([z(ce, 8), z(ce + 3, 8)], X, 1.5);
      for (let ce = 0; ce < 25; ce++) {
        let re = d(3, 55), ee = d(0, 5);
        $(z, re, ee, d(1, 3), d(0.6, 2.4), f(["#5d442e87", "#94472a98", "#38434499"]), null);
      }
      for (let ce of [10, 50]) {
        let [re, ee] = z(ce, 0.4);
        p(re, ee, 6, 7, X, $e, 1.8), p(re, ee, 3.5, 4, "#7e8170", "#28353a"), p(re, ee, 1.9, 2.2, "#374345");
        for (let ie = 0; ie < 5; ie++) p(re + 2.6 * Math.cos(ie * Gi / 5), ee + 3 * Math.sin(ie * Gi / 5), 0.55, 0.65, "#ede1ba");
        y([[re - 6, ee - 4], [re - 4, ee - 7], [re + 2, ee - 8], [re + 6, ee - 5]], L[2], 1.1);
      }
      for (let ce of [1, 19]) $(G, ce, 5, 5, 3.5, ce < 5 ? "#e3d490" : "#758e82");
      $(G, 7, 4, 11, 5, "#16282f");
      for (let ce of [5, 7]) y([G(8, ce), G(17, ce)], "#707977");
      $(G, 0, -1, 25, 3, "#727b73"), $(G, 10, 0, 6, 2, "#eee2ae");
      for (let ce of [1.4, 19.4]) $(G, ce, 5.3, 2.9, 2.7, "#ffe5a4", null), $(G, ce + 3.1, 5.3, 1, 2.7, "#e8823b", null);
      if (y([Fe(15, 9, 18), Fe(29, 9, 18), Fe(29, -7, 18)], "#fff1cba1", 1.1), y([z(15, 11), z(13, 12, 2)], $e, 3.5), $(z, 57, 5, 4, 4, "#c6402b"), u() < 0.48) {
        for (let ce of [-12, 4]) y([Fe(ce, -10, 32), Fe(ce, 10, 32)], $e, 2);
        for (let ce of [-9, 9]) y([Fe(-15, ce, 32), Fe(7, ce, 32)], "#60655d", 1.5);
      }
    }
    function h() {
      let L = f([Hr, Za, qr, un, ["#7b8780", "#414e4e", "#a7ad99"]]);
      A(92, 30, 13);
      let [z, G] = S(0, 0, 0, 92, 30, 33, L);
      for (let J = 4; J < 91; J += 4) y([z(J, 2), z(J, 31)], "#12232d7b", 1.65), y([z(J - 1, 2), z(J - 1, 31)], "#ffecbb64", 0.85), y([Fe(46 - J, 14, 33), Fe(46 - J, -14, 33)], "#17303345", 1), u() < 0.6 && y([z(J, 31), z(J, d(18, 30))], "#7c321d6b", 2);
      for (let J of [2, 31]) y([z(0, J), z(92, J)], $e, 1.8), y([G(0, J), G(30, J)], $e, 2);
      for (let J of [2, 15, 28]) y([G(J, 1), G(J, 32)], $e, 1.75);
      for (let J of [5, 11, 19, 25]) y([G(J, 2), G(J, 31)], "#182530", 2.5), y([G(J, 3), G(J, 30)], "#c0bea2", 1.35), y([G(J, 11), G(J + 3, 11)], "#b2b6a0", 1.2);
      $(z, 5, 20, 12, 8, "#d9dbbe");
      for (let J of [22, 25]) y([z(7, J), z(15, J)], "#565f5b");
    }
    function x(L, z, G, J) {
      for (let X = 0; X < 48; X++) {
        let le = d(-1, 1), de = G - J * u() * (1 - Math.abs(le)), [ce, re] = L(z + 8 * le, de);
        M(ce, re, d(2, 4), d(1, 4), f(["#2d4637", "#4b6d41", "#678247", "#7b9353"]));
      }
    }
    function E(L, z, G, J, X, le, de) {
      $(L, z - 1, G - 3, J + 2, X + 5, "#11233065", null), $(L, z - 1, G - 1.5, J + 2, X + 3, le ? "#ddc196" : "#708486", null), $(L, z, G, J, X, f(["#172d33", "#284453", "#253b41", "#182d37"]), $e, 1.5);
      let ce = (re, ee) => L(z + 1 + (J - 2) * re, G + 1 + (X - 2) * ee);
      if (N([ce(0, 0), ce(0, 1), ce(1, 1), ce(1, 0)], ce(0.5, 0), ce(0.5, 1), [[0, "#10283494"], [0.73, le ? "#7fbcc5b0" : "#648ea38a"], [1, "#19485896"]]), g([ce(0, 1), ce(0.49, 1), ce(0.93, 0), ce(0.73, 0)], le ? "#d5fff849" : "#adbfbf33", null), y([ce(0, 0.96), ce(1, 0.96)], le ? "#c5e6db" : "#8ca6a3", 0.86), y([L(z + J * 0.5, G), L(z + J * 0.5, G + X)], $e, 1.8), y([L(z, G + X * 0.7), L(z + J, G + X * 0.7)], $e, 1.3), y([L(z - 1, G - 1), L(z + J + 1, G - 1)], le ? "#f6d8a7" : "#8a9b91", 1.6), de) {
        let re = L(z - 1, G + 1), ee = L(z + J + 1, G + X - 1);
        y([re, ee], "#382b24", 4), y([re, ee], "#ad7c4e", 2.5);
        for (let ie of [0.09, 0.91]) p(...Vt(re, ee, ie), 0.75, 0.75, $e);
        u() < 0.65 && y([L(z, G + X * 0.65), L(z + J, G + 2)], "#88603d", 2.7);
      } else if (u() < 0.36) {
        let re = z + J * 0.72, ee = G + X * 0.43;
        y([L(z + J * 0.5, G + X * 0.3), L(re, ee), L(z + J * 0.83, G + X * 0.6)], "#b6d7d0bf", 0.85), y([L(re, ee), L(re + 0.2, ee - 3)], "#b6d7d0bf", 0.85);
      }
    }
    function j(L, z, G) {
      g(T(L + 2, z - 1, G, 21, 16), "#13293670", null);
      let [J] = S(L, z, G, 19, 14, 10, It);
      for (let de = 3; de < 18; de += 2) y([J(de, 2), J(de, 8)], "#2c424a", 1.1);
      let [X, le] = Fe(L, z, G + 10);
      p(X, le, 7, 3.5, "#293f45", $e);
      for (let de = 0; de < 6; de++) {
        let ce = de * Gi / 6;
        y([[X, le], [X + 6 * Math.cos(ce), le + 3 * Math.sin(ce)]], "#667975", 1.5);
      }
      p(X, le, 2, 1, "#a1a794"), p(X, le, 6.4, 3, "#b4c5ae17", "#dcdbbc", 0.72);
      for (let de of [1, 18]) y([J(de, 1), J(de, 9)], "#d1d6ba", 0.8);
    }
    function w(L, z, G) {
      if (!s) return;
      let [J, X] = Fe(L, z, G);
      y([[J, X], [J, X - 31]], $e, 3.4), y([[J - 1, X], [J - 1, X - 31]], "#ffd998", 1.2), p(J, X - 31, 2.3, 2.3, ri, $e), g([[J, X - 29], [J + 11, X - 30], [J + 22, X - 26], [J + 17, X - 22], [J + 22, X - 16], [J + 12, X - 19], [J, X - 17]], "#299989", $e, 1.4), y([[J + 3, X - 23], [J + 8, X - 27], [J + 13, X - 23]], ri, 1.8), g([[J + 5, X - 23], [J + 8, X - 25], [J + 11, X - 23], [J + 11, X - 21], [J + 5, X - 21]], ri, null);
    }
    function Y(L, z, G) {
      if (s < 3) return;
      S(L, z, G, 20, 16, 5, ho), W(L, z, G + 4, 12, 22, Za);
      let J = Fe(L, z, G + 26), X = Fe(L + 10, z - 1, G + 26);
      y([J, X, Fe(L + 13, z - 1, G + 26), Fe(L + 13, z - 1, G + 1)], $e, 3.3), y([J, X, Fe(L + 13, z - 1, G + 26), Fe(L + 13, z - 1, G + 1)], "#cca568", 1.35);
    }
    function U(L, z, G) {
      if (s < 3) return;
      for (let X of [-16, 16]) S(L + X, z - 6, G, 2, 2, 12, It);
      let J = (X, le) => Fe(L + X, z + le, G + 8 - le * 0.6);
      g([J(-21, -9), J(-21, 9), J(21, 9), J(21, -9)], "#24538a", $e, 3);
      for (let X = -21; X <= 21; X += 7) y([J(X, -9), J(X, 9)], "#9fcadb", 0.8);
      for (let X = -9; X <= 9; X += 6) y([J(-21, X), J(21, X)], "#b5e2f0", 0.8);
      y([J(-21, -9), J(21, -9)], "#e5f5ee", 1.8);
    }
    function q() {
      if (!(s < 2)) for (let L of [-41, 41]) {
        let [z] = S(L, 43, 2, 38, 4, 13, s > 2 ? qr : Dn);
        for (let G = 3; G < 37; G += 4) y([z(G, 0), z(G, 13)], "#15213288", 1.2);
        for (let G of [-18, 0, 18]) S(L + G, 43, 2, 3, 5, 17, It);
        if (y([z(1, 2), z(18, 11), z(36, 2)], "#e3bc77", 1.8), s >= 3) for (let G of [4, 22]) $(z, G, 5, 10, 4, un[2], $e, 0.7);
      }
    }
    function B() {
      if (s) {
        if (t === "tower") {
          if (w(-12, 12, 66), s >= 2) for (let L of [-13, 13]) {
            let [z] = S(L, 23, 4, 19, 3, 11, qr);
            for (let G of [3, 9, 15]) y([z(G, 1), z(G, 10)], "#192633", 2);
            $(z, 1, 5, 17, 3, "#e2b26a", $e, 0.5);
          }
          U(2, 17, 28);
        } else if (t === "factory") w(-42, 60, 52), _(), U(-10, 60, 52), Y(49, 7, l === 2 ? 96 : 73);
        else if (t === "hospital") {
          let L = l === 2 ? 71 : 102;
          w(-36, 28, L), q(), U(0, 42, 49), Y(-30, -18, L);
        }
      }
    }
    function _() {
      if (!(s < 2)) for (let L of [-50, 42]) {
        let [z] = S(L, 61, 1, 19, 5, 15, It);
        for (let G = 2; G < 18; G += 5) y([z(G, 3), z(G - 2, 12)], "#344746", 2);
        $(z, 1, 5, 17, 3, "#ebae5a", $e, 0.5);
      }
    }
    function Q() {
      let L = ["#dbc49e", "#857968", "#ffedbd"], z = ["#b9694c", "#754636", "#de976c"], G = ["#1c3931", "#315b3e", "#5a8449", "#7c9b53", "#bfbd70"], J = s > 0, X = s > 1;
      function le(oe, ge, we, xe, Ne, Ce, ye, be = 0) {
        let [te, se, pe, _e] = T(oe, ge, we, xe, Ne), Ae = Fe(oe - xe / 2 + be, ge, we + Ce), Oe = Fe(oe + xe / 2 - be, ge, we + Ce);
        g([te, se, Oe, Ae], ye[1]), g([te, Ae, _e], ye[0]);
        for (let ae = 0; ae < xe; ae += 5) y([Vt(te, se, ae / xe), Vt(Ae, Oe, ae / xe)], "#fff6be28", 1.1);
        if (be) {
          g([se, pe, Oe], ye[1]);
          for (let ae = 2; ae < Ne; ae += 6) y([Vt(se, pe, ae / Ne), Oe], "#112a394d");
          y([Oe, se], ye[2], 1.6);
        } else {
          g([se, pe, Oe], ye[1]);
          for (let ae = 1; ae < 4; ae++) {
            let fe = ae / 4;
            y([Vt(se, Oe, fe), Vt(pe, Oe, fe)], "#f8d39945", 1);
          }
          y([Oe, Vt(se, pe, 0.5)], $e, 2);
        }
        g([_e, pe, Oe, Ae], ye[0]);
        let Le = Vt(_e, pe, 0.5), ue = (Le[1] - Vt(Ae, Oe, 0.5)[1] + Ne * 0.25) / 1.25;
        N([_e, pe, Oe, Ae], Le, [Le[0] + ue * 0.5, Le[1] - ue], [[0, "#0f21385e"], [0.25, "#171e3312"], [0.8, "#ffda8c40"], [1, "#ffedb022"]]);
        for (let ae = 0; ae <= xe; ae += 5) {
          let fe = Vt(_e, pe, ae / xe), me = Vt(Ae, Oe, ae / xe);
          y([fe, me], "#1727356c", 1.5), y([[fe[0] + 1, fe[1]], [me[0] + 1, me[1]]], "#fcedbd50", 0.85);
        }
        let he = Math.max(2, Math.round((Ne * 0.5 + Ce) / 8));
        for (let ae = 1; ae < he; ae++) {
          let fe = ae / he;
          y([Vt(_e, Ae, fe), Vt(pe, Oe, fe)], "#1b2c3d84", 1.2), y([Vt(_e, Ae, fe + 0.017), Vt(pe, Oe, fe + 0.017)], "#ffe9b36e", 0.84);
        }
        for (let ae = 0; ae < 32; ae++) {
          let fe = d(0.02, 0.95), me = d(0.07, 0.92);
          y([Vt(Vt(_e, pe, fe), Vt(Ae, Oe, fe), me), Vt(Vt(_e, pe, fe + 0.03), Vt(Ae, Oe, fe + 0.03), me)], f(["#ffd17a66", "#1b2d3a5b"]), 1.5);
        }
        y([_e, pe, se], $e, 3.7), y([_e, pe], ye[2], 1.6), y([Ae, Oe, se], $e, 3.8), y([Ae, Oe, se], ye[2], 1.7), y([Oe, pe], $e, 2), y([Oe, pe], ye[2], 0.8);
        for (let ae = 5; ae < xe - be * 2; ae += 9) {
          let [fe, me] = Vt(Ae, Oe, ae / (xe - be * 2));
          y([[fe - 1, me + 1], [fe + 1, me - 1]], $e, 1.1);
        }
      }
      function de(oe, ge, we, xe, Ne, Ce, ye, be) {
        let te = S(oe, ge, we, xe, Ne, Ce, ye);
        for (let [se, pe] of te.entries()) {
          let _e = se ? Ne : xe;
          $(pe, 0, 0, _e, 4, be[se], null), $(pe, 0, Ce - 6, _e, 6, "#16283544", null), O(pe, _e, Ce, se);
          for (let Ae = 0; Ae < 45; Ae++) {
            let Oe = d(2, _e - 6), Le = d(4, Ce - 5);
            $(pe, Oe, Le, d(1, 4), d(0.6, 2.1), f(["#26374135", "#f7e6ac42", "#60352830"]), null);
          }
          for (let Ae of [1, _e - 2]) {
            $(pe, Ae - 1, 0, 2, Ce, be[se], $e, 0.65);
            for (let Oe = 7; Oe < Ce; Oe += 14) y([pe(Ae - 2, Oe), pe(Ae + 1, Oe)], "#201e2040", 1.2);
          }
          if (!J) {
            let Ae = d(8, _e - 9);
            y([pe(Ae, Ce), pe(Ae - 3, Ce - 9), pe(Ae, Ce - 11), pe(Ae - 2, Ce - 17)], "#212c3090");
          }
        }
        return te;
      }
      function ce(oe, ge, we, xe, Ne, Ce) {
        E(oe, ge, we, xe, Ne, Ce, !J && u() < 0.21), J && Ce && ($(oe, ge + 1, we + 1, xe * 0.5 - 2, Ne * 0.67 - 1, "#efb760", null), $(oe, ge + xe * 0.5 + 1, we + 1, xe * 0.5 - 2, Ne * 0.67 - 1, "#ffe19a", null), $(oe, ge + 1, we + Ne * 0.7 + 1, xe - 2, Ne * 0.3 - 2, "#c58043", null));
      }
      function re(oe, ge, we, xe, Ne, Ce) {
        for (let ye = 0; ye <= xe; ye += 4) y([Fe(oe + ye, ge, we), Fe(oe + ye, ge, we + Ne)], $e, ye % 16 ? 1.2 : 2.4);
        y([Fe(oe, ge, we + Ne), Fe(oe + xe, ge, we + Ne)], $e, 3.4), y([Fe(oe, ge, we + Ne + 0.5), Fe(oe + xe, ge, we + Ne + 0.5)], Ce[2], 1.5);
      }
      function ee(oe, ge, we, xe) {
        S(oe, ge, we, xe * 9 + 4, 9, 5, Dn);
        for (let Ne = 0; Ne < xe; Ne++) {
          let [Ce, ye] = Fe(oe + 9 * (Ne - (xe - 1) / 2), ge, we + 7);
          D(Ce, ye, 7, d(4, 9), G);
        }
      }
      function ie(oe, ge, we, xe, Ne, Ce = false) {
        let ye = Ce ? 28 : 18, be = V(oe + ye / 2, ge, -1, we);
        $(be, -2, 0, ye + 4, 25, Ne[0]), $(be, 0, 0, ye, 23, "#192e35");
        for (let te of [1, ye / 2 + 1]) $(be, te, 1, ye / 2 - 2, 20, J ? "#497971" : "#2e4444"), $(be, te + 1, 9, ye / 2 - 4, 10, J ? "#e4ac59" : "#182e36"), y([be(te + 1, 17), be(te + ye / 2 - 3, 19)], J ? "#ffdfa1" : "#8caaae");
        for (let te of [-1, 1]) y([be(ye / 2 + te * 2, 7), be(ye / 2 + te * 2, 10)], ri, 1.4);
        S(oe, ge + 8, 0, ye + 12, 15, 2, It), S(oe, ge + 6, 2, ye + 10, 12, 2, It);
        for (let te of [-1, 1]) {
          let se = oe + te * (ye / 2 + 4);
          S(se, ge + 8, 4, 3, 3, xe - 4, Ne), S(se, ge + 8, 4, 5, 5, 6, It), S(se, ge + 8, xe - 5, 5, 5, 5, Ne);
        }
        if (S(oe, ge + 5, xe, ye + 17, 14, 3, Ne), !J) $(be, 2, 12, 5, 5, "#ebe1ba", "#534d3c", 0.5), y([be(3, 15), be(6, 15)], "#aa5240", 1.5);
        else {
          let [te, se] = Fe(oe, ge + 11, xe - 2);
          p(te, se, 9, 7, "#ffbd523d"), p(te, se, 3, 2, "#ffea95", $e);
        }
      }
      A(122, 88, 18), S(0, 0, 0, 124, 90, 2, It), R(0, 0, 2, 122, 88), g(T(4, -5, 2, 108, 72), "#1c2d3892", null);
      for (let oe = 0; oe < 48; oe++) M(...Fe(d(-59, 59), d(23, 44), 2), d(1, 4), 1, f(["#2432306b", "#ffd38852"]));
      if (o === "house") {
        let oe = f([Hr, ["#9e5434", "#643936", "#ec9863"], ["#467076", "#34434d", "#8ab9b2"]]), ge = f([L, ["#bdac83", "#74665f", "#e2cd99"], ["#bdcebd", "#608083", "#ebdec1"]]), [we, xe] = de(-5, -6, 3, 96, 66, 42, ge, Dn);
        for (let Ce = 6; Ce < 41; Ce += 4) y([we(2, Ce), we(94, Ce)], "#6646373c"), y([xe(2, Ce), xe(64, Ce)], "#25303850");
        for (let Ce of [7, 64]) {
          ce(we, Ce, 10, 22, 20, true);
          for (let ye of [Ce - 4, Ce + 22]) $(we, ye, 9, 4, 22, oe[0]);
        }
        for (let Ce of [7, 35]) ce(xe, Ce, 11, 20, 17, false);
        if (x(we, 90, 40, 31), x(xe, 42, 40, 23), e.save(), l === 2) {
          S(-5, -6, 43, 100, 69, 3, Dn);
          let [Ce, ye] = de(-5, -6, 46, 96, 66, 32, ge, Dn);
          for (let be of [7, 31, 55, 76]) ce(Ce, be, 7, 14, 17, true);
          for (let be of [8, 28, 48]) ce(ye, be, 7, 12, 17, false);
          S(-8, 31, 47, 45, 10, 2, Dn), re(-30, 36, 49, 44, 8, oe), x(Ce, 69, 29, 19), e.translate(0, -33);
        }
        le(-5, -6, 44, 106, 74, 28, oe);
        let Ne = S(17, 4, 62, 10, 9, 29, z);
        for (let [Ce, ye] of Ne.entries()) for (let be = 4; be < 24; be += 4) {
          y([ye(0, be), ye(Ce ? 9 : 10, be)], "#442a2a87", 0.95);
          let te = be % 8 ? 3 : 7;
          y([ye(te, be), ye(te, be + 4)], "#49252275", 0.9);
        }
        S(17, 4, 86, 13, 12, 4, It), g(T(17, 4, 90, 8, 7), $e, null);
        for (let Ce of l === 2 ? [] : [-32, -4]) {
          let [ye] = S(Ce, 12, 55, 15, 14, 12, ge);
          ce(ye, 3, 1, 9, 9, false), le(Ce, 12, 67, 19, 17, 6, oe, 4);
        }
        e.restore(), ie(-3, 27, 3, 30, oe), ee(-38, 34, 2, 3), ee(31, 33, 2, 2), X || D(...Fe(49, 20, 13), 12, 14, G), J || x(we, 25, 33, 17), w(-21, 35, 33), U(-4, 33, 33), Y(50, 12, 2);
      } else if (o === "villa") {
        let oe = f([qr, ["#3d7984", "#2d4d5a", "#74b2ad"], ["#467b68", "#314d49", "#91bd96"]]), [ge, we] = de(-2, -9, 3, 104, 60, 34, kr, L);
        for (let be of [6, 31, 80]) ce(ge, be, 6, 17, 23, true);
        for (let be of [6, 24, 42]) ce(we, be, 6, 12, 22, false);
        if (S(-2, -5, 36, 108, 73, 4, L), e.save(), l === 3) {
          let [be, te] = de(-2, -9, 40, 104, 60, 33, L, kr);
          for (let se of [7, 31, 55, 79]) ce(be, se, 6, 16, 20, true);
          for (let se of [7, 27, 44]) ce(te, se, 6, 11, 20, false);
          S(-2, -5, 71, 108, 73, 3, kr), re(-53, 30, 40, 104, 10, oe);
          for (let se of [-49, -28, 1, 22, 46]) S(se, 28, 40, 4, 4, 31, kr);
          e.translate(0, -34);
        }
        let [xe, Ne] = de(-2, -12, 40, 100, 53, 32, L, kr);
        for (let be of [7, 27, 47, 67, 83]) ce(xe, be, 5, 11, 21, true);
        for (let be of [6, 24, 40]) ce(Ne, be, 6, 10, 18, false);
        le(-2, -12, 72, 110, 63, 21, oe, 20), re(-53, 30, 40, 104, 9, oe);
        let [Ce, ye] = de(31, 9, 39, 31, 35, 42, kr, L);
        ce(Ce, 6, 9, 19, 23, true), ce(ye, 7, 8, 19, 21, false), le(31, 9, 81, 40, 45, 20, oe, 19), S(31, 9, 100, 4, 4, 6, un), x(Ce, 5, 39, 19), w(32, 9, 106), e.restore(), ie(-14, 21, 3, 31, oe);
        for (let be of [-49, -28, 1, 22, 46]) S(be, 28, 2, 5, 5, 34, kr), S(be, 28, 2, 8, 8, 7, It), S(be, 28, 32, 8, 8, 4, kr);
        ee(27, 39, 2, 4), ee(-41, 37, 2, 3);
        for (let [be, te] of [[-54, 22], [53, 21]]) s === 3 && be > 0 || (S(be, te, 2, 9, 9, 7, Hr), D(...Fe(be, te, 23), 9, 18, G));
        Y(53, 19, 2), U(-18, 19, 40);
      } else if (o === "school") {
        let [oe, ge] = de(-2, -9, 3, 112, 60, 66, z, L);
        for (let [te, se] of [oe, ge].entries()) {
          let pe = te ? 60 : 112;
          for (let _e = 3; _e < pe; _e += 18) if ($(se, _e, 3, 3, 62, te ? "#967053" : "#e2ac77", "#624839", 0.68), !(_e + 15 > pe || !te && _e >= 39 && _e <= 57)) for (let Ae of [8, 39]) ce(se, _e + 5, Ae, 11, 19, !te);
          for (let _e of [4, 31, 62]) $(se, 0, _e, pe, 3, L[te], $e, 0.55);
        }
        x(oe, 91, 63, 29), x(ge, 14, 63, 33), le(-2, -9, 69, 118, 67, 13, ho, 16);
        let [we] = de(-1, 15, 3, 34, 30, 90, L, z);
        $(we, 3, 44, 28, 3, "#985138"), $(we, 3, 80, 28, 3, "#985138");
        let xe = (te, se) => we(17 - te, 64 + se), Ne = (te) => Array.from({ length: 32 }, (se, pe) => xe(te * Math.cos(pe * Gi / 32), te * Math.sin(pe * Gi / 32)));
        g(Ne(13), "#6f4d36", $e, 1.6), g(Ne(11), ri);
        for (let te = 0; te < 12; te++) y([8.8, 10].map((se) => xe(se * Math.cos(te * Gi / 12), se * Math.sin(te * Gi / 12))), $e, 1.3);
        y([xe(-4, 4), xe(0, 0), xe(4, -7)], $e, 2), le(-1, 15, 93, 41, 36, 19, ho, 18), S(-1, 15, 111, 5, 5, 5, un);
        for (let te of [-1, 1]) g([we(17, 33), we(17 + 10 * te, 36), we(17 + 10 * te, 44), we(17, 41)], te === 1 ? "#fff1c6" : "#edbf73");
        ie(-1, 30, 3, 29, yu, true);
        let Ce = Fe(-45, -8, 73);
        y([Ce, Fe(-45, -8, 110)], $e, 2.6);
        let [ye, be] = Fe(-45, -8, 108);
        if (g([[ye, be], [ye - 13, be - 4], [ye - 24, be], [ye - 17, be + 6], [ye - 21, be + 11], [ye - 10, be + 8], [ye, be + 12]], "#c65033"), y([[ye - 1, be + 5], [ye - 14, be + 2], [ye - 21, be + 4]], "#eca344", 2), ee(-40, 30, 2, 3), ee(38, 30, 2, 3), !J) {
          let te = Fe(49, 21, 3), se = Fe(49, 21, 31);
          y([te, se], $e, 3.5), $(V(59, 21, -1), 0, 24, 20, 14, "#e7ddc5"), $(V(59, 21, -1), 6, 26, 8, 6, "#c65b41"), p(...Fe(49, 26, 26), 5, 2.8, "#402f2899", "#ff713f", 1.8);
        }
        w(-1, 15, 116), Y(47, 5, 3), U(-34, -2, 83);
      } else {
        let oe = f([["#467989", "#244151"], ["#56837f", "#294851"], ["#55788a", "#32485a"]]), ge = f([un, Hr, L]), we = l === 3 ? 3 : 4, xe = we * 30, [Ne, Ce] = de(-2, -8, 3, 98, 60, xe, ho, It);
        for (let [te, se] of [Ne, Ce].entries()) {
          let pe = te ? 60 : 98, _e = te ? 5 : 8;
          for (let Ae = 0; Ae < we; Ae++) {
            let Oe = Ae * 30;
            $(se, 1, Oe + 3, pe - 2, 24, "#122f3d", $e, 0.85);
            for (let Le = 0; Le < _e; Le++) {
              let ue = (pe - 6) / _e, he = 3 + ue * Le;
              $(se, he, Oe + 4, ue - 1, 21, oe[te], $e, 0.65), g([se(he + 0.5, Oe + 24), se(he + ue - 1, Oe + 24), se(he + ue - 1, Oe + 18), se(he + 0.5, Oe + 8)], f(["#9edadd33", "#b8edf36a", "#091e3270"]), null), J && u() < 0.22 && $(se, he, Oe + 5, ue - 1, 13, "#ffd382", null), !J && u() < 0.09 && ($(se, he, Oe + 5, ue - 1, 19, "#112735", null), y([se(he, Oe + 22), se(he + 4, Oe + 18), se(he + 5, Oe + 22), se(he + ue - 1, Oe + 17)], "#86aaac", 1.1));
            }
            y([se(1, Oe + 19), se(pe - 1, Oe + 19)], $e, 1.4), $(se, 0, Oe + 26, pe, 3, It[te], $e, 0.75);
          }
          for (let Ae of [0, pe - 3]) $(se, Ae, 0, 3, xe, It[te], $e, 0.8);
          for (let Ae = 0; Ae < 3; Ae++) $(se, pe - 16 + Ae * 5, 0, 3, xe, ge[te], $e, 0.8);
        }
        e.save(), e.translate(0, 120 - xe), S(-2, -8, 123, 102, 64, 4, ho), g(T(-2, -8, 127, 93, 55), "#405458"), S(-18, -11, 127, 43, 28, 15, ho), S(-18, -11, 142, 46, 30, 3, It);
        for (let te = 0; te < 3; te++) $(V(3, 3, -1), 4 + te * 11, 131, 8, 6, "#21303b");
        j(21, -18, 127), j(21, -1, 127);
        let [ye, be] = Fe(-26, -7, 145);
        y([[ye, be], [ye, be - 37]], $e, 3), y([[ye - 7, be], [ye, be - 22], [ye + 8, be]], $e, 1.6);
        for (let te = 10; te <= 25; te += 5) y([[ye - 11, be - te], [ye + 9, be - te + 2]], "#809997", 1.8);
        p(ye, be - 37, 3, 3, "#eb603e", $e), w(24, 21, 127), Y(-10, -11, 145), e.restore(), x(Ne, 83, 88, 39), x(Ce, 49, 31, 25), ie(2, 22, 3, 30, It, true);
        for (let [te, se] of [2, 9, 16].entries()) $(Ne, se + 34, 33, 5, 4 + te * 4, "#ffd582", $e, 0.8);
        ee(-36, 33, 2, 3), ee(39, 33, 2, 2), U(1, 26, 33);
      }
      q();
    }
    function K() {
      let [L, z] = { books: ["潮声书店", ["#855338", "#523d32", "#ba8459"]], diner: ["港湾饭店", yu], market: ["邻里超市", ["#3e8666", "#295550", "#88bc85"]], toys: ["鲸鱼玩具店", ["#5676b0", "#424479", "#7cbad0"]], fuel: ["海湾石油", Za] }[o], G = (re, ee, ie, oe, ge, we, xe) => {
        let [Ne] = S(re, ee, ie, oe, 4, xe, z), Ce = oe >= 60, ye = Ce ? 6 : 2;
        if ($(Ne, 0.6, 0.65, oe - 1.2, xe - 1.3, z[1], $e, 0.75), $(Ne, 1, xe - 2, oe - 2, 1, z[2], null), Ce) for (let be of [3, oe - 4]) {
          $(Ne, be, 2, 1, xe - 4, z[2], null);
          for (let te of [3, xe - 3]) p(...Ne(be + 0.5, te), 0.79, 0.79, ri);
        }
        e.save(), e.translate(...Fe(re, ee + 2, ie + xe * 0.5 + (Ce ? 0.6 : 0))), e.transform(1, 0.5, 0, 1, 0, 0), e.font = "700 " + (xe - (Ce ? 4 : 2)) + 'px "Microsoft YaHei","PingFang SC",system-ui,sans-serif', e.textAlign = "center", e.textBaseline = "middle", e.fillStyle = "#102434", e.fillText(ge, 0.5, 1.1, oe - ye * 2), e.fillStyle = we, e.fillText(ge, 0, 0, oe - ye * 2), e.restore();
      };
      if (A(118, 83, 17), S(0, 0, 0, 119, 88, 2, It), S(-1, -2, 2, 115, 80, 1, kr), R(-1, -2, 3, 115, 80), o === "fuel") {
        let [re, ee] = S(-2, -24, 3, 107, 26, 34, kr);
        O(re, 107, 34, 0), O(ee, 26, 34, 1);
        for (let ie of [5, 21, 73]) E(re, ie, 6, 14, 17, true, u() < 0.18);
        $(re, 45, 0, 18, 25, qr[1]), $(re, 47, 10, 14, 12, "#78a5a9"), E(ee, 4, 7, 17, 18, false, false), S(-2, -24, 37, 111, 29, 4, qr), j(27, -25, 41), Y(-18, -22, 41);
        for (let ie of [-27, 13, 47]) {
          g(T(ie + 2, 19, 3, 21, 14), "#15334467", null), S(ie, 11, 3, 4, 4, 45, It), S(ie, 20, 3, 17, 10, 3, ho), S(ie, 20, 6, 11, 8, 10, ie === 13 ? yu : Za);
          let [ge] = S(ie, 20, 16, 12, 9, 13, kr);
          $(ge, 2, 4, 8, 6, "#213740"), y([ge(3, 7), ge(8, 7)], "#c2dfab", 1.4), y([ge(10, 3), ge(14, 1), ge(14, -6), ge(10, -7), ge(9, 0)], $e, 1.7);
        }
        S(6, 13, 47, 104, 40, 5, Za), S(6, 13, 52, 105, 41, 3, un), S(6, 13, 55, 105, 41, 2, kr);
        for (let ie = -35; ie < 55; ie += 12) y([Fe(ie, -7, 57), Fe(ie, 33, 57)], "#82795865", 1);
        g(T(6, 13, 57, 54, 26), Za[0], $e, 1.3), g([Fe(5, 2, 57), Fe(10, 11, 57), Fe(16, 15, 57), Fe(14, 21, 57), Fe(7, 24, 57), Fe(0, 22, 57), Fe(-3, 16, 57)], ri), G(7, 32, 44, 99, a || L, "#fff4d7", 15), S(-50, 29, 2, 4, 4, 64, qr), G(-49, 29, 53, 24, "油", ri, 17);
        for (let ie = 0; ie < 2; ie++) G(-49, 30, 39 - ie * 14, 24, ie ? "95" : "92", ie ? "#fffbc5" : "#ffd96e", 11);
        w(-34, -24, 43), U(14, 11, 58), q();
        return;
      }
      g(T(2, -7, 3, 108, 66), "#11283bb3", null);
      let [J, X] = S(-2, -8, 3, 105, 59, 51, o === "books" ? Dn : kr);
      O(J, 105, 51, 0), O(X, 59, 51, 1);
      for (let re of [J, X]) {
        let ee = re === J ? 105 : 59;
        $(re, 0, 1, ee, 4, z[re === J ? 0 : 1], $e, 0.7), y([re(0, 6), re(ee, 6)], ri, 1.2);
      }
      for (let re = 9; re < 48; re += 5) y([X(1, re), X(58, re)], "#11263032", 0.9);
      for (let re of [3, 56]) {
        y([X(re, 2), X(re, 50)], $e, 3.1), y([X(re, 2), X(re, 50)], "#748d88", 1.5);
        for (let ee of [7, 24, 42]) y([X(re - 1.4, ee), X(re + 1.4, ee)], $e, 1.2);
      }
      let [le] = S(-2, -8, 54, 109, 63, 4, z);
      S(-2, -8, 58, 104, 58, 1, ho);
      let de = o === "diner" ? "#814a3d" : o === "toys" ? "#417994" : o === "market" ? "#708d80" : "#765941";
      g(T(-2, -8, 59, 100, 54), de);
      let ce = T(-2, -8, 59, 100, 54);
      N(ce, ce[3], ce[1], [[0, "#ffcf8440"], [0.7, "#10324800"], [1, "#10213478"]]), y([ce[3], ce[0], ce[1]], "#142b3980", 3.8), y([ce[3], ce[2], ce[1]], "#fff3c2bb", 1.2);
      for (let re = -48; re < 48; re += 7) y([Fe(re, -34, 59), Fe(re, 18, 59)], "#12253364", 1.55), y([Fe(re + 1, -34, 59), Fe(re + 1, 18, 59)], "#e2dbb94a", 0.85);
      for (let re = 0; re < 38; re++) M(...Fe(d(-48, 45), d(-30, 13), 59), d(1, 4), d(0.5, 1.3), f(["#f8e7b345", "#1f2f3885"]));
      for (let re of [6, 23, 40]) E(X, re, 11, 13, 20, false, u() < 0.24);
      for (let re of [5, 67]) {
        $(J, re - 1, 3, 35, 27, "#183342", $e, 1.3);
        for (let ee of [6, 15, 24]) {
          for (let ie = re; ie < re + 31; ie += 4) {
            let oe = J(ie, ee), ge = d(3, 7);
            o === "books" && $(J, ie, ee, 3.5, ge, f(["#bf7055", "#6e937c", "#c8a86d", "#7597a8"]), null), o === "market" && $(J, ie, ee, 3, ge * 0.8, f(["#cf8c3c", "#a8b770", "#dedbb0"]), null), o === "toys" && p(oe[0], oe[1] - 3, 2.3, 2.5, f(["#ffd564", "#eb8772", "#67cabc", "#ada6df"])), o === "diner" && ie % 4 === 1 && $(J, ie, ee, 2, ge * 0.4, "#cc8872", null);
          }
          $(J, re, ee - 1, 33, 1.5, o === "books" ? "#e7ac67" : "#70857d", null);
        }
        g([J(re, 27), J(re + 32, 27), J(re + 32, 20), J(re + 1, 5)], "#a7dce136", null), $(J, re + 16, 4, 1, 25, $e, null), y([J(re - 1, 3), J(re + 34, 3)], "#ffe7bc", 1.65), y([J(re + 3, 27), J(re + 10, 19)], "#dbefe292", 1.3);
      }
      $(J, 42, 0, 20, 29, $e), $(J, 44, 1, 16, 26, z[1]), $(J, 45, 8, 14, 16, s ? "#efbe77" : "#486b6a", $e, 1.3), y([J(57, 10), J(57, 15)], ri, 1.4), S(-2, 25, 1, 28, 13, 3, It), $(J, 0, 24, 105, 16, "#13293c64", null), G(-2, 23, 42, 98, a || L, "#fff4d7", 19);
      for (let re = 0; re < 12; re++) {
        let ee = -56 + 9 * re, ie = re % 2 ? z[0] : o === "toys" ? un[2] : kr[2];
        g([Fe(ee, 22, 42), Fe(ee + 9, 22, 42), Fe(ee + 9, 36, 36), Fe(ee, 36, 36)], ie, z[1], 0.65), g([Fe(ee, 36, 36), Fe(ee + 9, 36, 36), Fe(ee + 9, 36, 32), Fe(ee + 4.5, 36, 31), Fe(ee, 36, 32)], ie, z[1], 0.65), y([Fe(ee + 1, 22, 42), Fe(ee + 1, 36, 36), Fe(ee + 8, 36, 36)], "#fff1bda3", 1.1), y([Fe(ee + 0.6, 36, 32), Fe(ee + 4.5, 36, 31), Fe(ee + 8.4, 36, 32)], "#152634b0", 1.3);
      }
      if (o === "diner") {
        for (let re of [-37, -24, 22, 35]) {
          let [ee, ie] = Fe(re, 35, 24);
          y([[ee, ie - 12], [ee, ie + 10]], $e, 2.8), p(ee, ie, 5, 7, "#cb5235", $e, 1.3), p(ee - 1.5, ie, 2.5, 6, "#fa8337"), p(ee - 2, ie - 1, 1, 3, "#ffd87c");
          for (let oe of [-4, 0, 4]) y([[ee - 4, ie + oe], [ee + 4, ie + oe]], "#ffc373", 0.85);
        }
        W(23, -21, 59, 9, 21, It), W(23, -21, 78, 11, 4, It);
      } else if (o === "books") {
        for (let re = 0; re < 3; re++) {
          let ee = -22 + re * 6, ie = 14 + re * 5, oe = f([Hr, un, qr]), [ge, we] = S(ee, -6, 59, 5, 21, ie, oe);
          for (let xe of [3, ie - 4]) $(ge, 0.4, xe, 4, 1, ri, null);
          $(we, 1, 1, 19, ie - 2, oe[0], $e, 0.65), g(T(ee, -6, 59 + ie, 3, 19), "#ffe7a4", null);
        }
        j(23, -16, 59);
      } else if (o === "toys") {
        let [re, ee] = Fe(-15, -13, 71);
        p(re + 4, ee + 13, 18, 7, "#0d203256"), p(re, ee, 18, 14, "#568ab4", $e, 2), p(re - 5, ee + 6, 11, 6, "#b8ecdf"), g([[re + 14, ee - 6], [re + 22, ee - 18], [re + 29, ee - 18], [re + 27, ee - 10], [re + 34, ee - 7], [re + 27, ee - 2], [re + 15, ee + 5]], "#568ab4"), p(re - 8, ee - 1, 2, 2, $e), p(re - 9, ee - 2, 1, 1, ri);
        for (let ie = 0; ie < 3; ie++) p(re - 2 + ie * 4, ee - 18 - ie % 2 * 4, 1.8, 2.7, "#93dee5");
      } else {
        j(15, -17, 59), j(-10, -17, 59);
        let re = (ee, ie) => Fe(ee - 25, ie + 6, 59.3);
        g([re(-16, -10), re(16, -10), re(16, 10), re(-16, 10)], z[1], ri, 1.3), g([re(-10, -3), re(10, -3), re(7, 6), re(-7, 6)], ri, null);
        for (let ee of [-1, 1]) y([re(ee * 3, -8), re(ee * 8, -3)], ri, 2.4);
        for (let ee of [-4, 0, 4]) y([re(ee, -1), re(ee, 4)], z[1], 1.3);
        for (let ee of [-44, 30]) {
          S(ee, 32, 3, 18, 14, 9, Dn);
          for (let ie = 0; ie < 10; ie++) p(...Fe(ee + d(-5, 5), d(28, 36), 13), 2.6, 2.5, f(["#ebbd54", "#b36f35", "#8da054"]), $e, 0.45);
        }
      }
      x(X, 15, 49, 15), w(-41, 8, 59), Y(37, 7, 59), U(-6, 15, 59), q();
    }
    function Z() {
      let L = r * 32 - 8, z = i * 32 - 8;
      A(L, z, 7), S(0, 0, 0, L, z, 2, ho);
      for (let J = -L / 2 + 5; J < L / 2 - 4; J += 10) {
        let X = d(4, 22);
        S(J, -z / 2 + 4, 2, 10, 8, X, f([Dn, It, Hr])), u() < 0.4 && y([Fe(J, -z / 2 + 4, X), Fe(J - 1, -z / 2 + 3, X + 10)], $e, 1.5);
      }
      for (let J = 0; J < 48; J++) {
        let X = d(-L * 0.4, L * 0.4), le = d(-z * 0.4, z * 0.4);
        H(...Fe(X, le, 3), d(4, 14), f([Hr, Dn, kr, po, It, ho]));
      }
      for (let J = 0; J < 3; J++) {
        let X = Fe(d(0, L * 0.46), d(0, z * 0.46), 4), le = Fe(d(-L * 0.46, 0), d(-z * 0.46, 0), d(11, 25));
        y([le, X], $e, 5), y([le, X], f([Dn, It])[0], 3);
      }
      let [G] = S(-L * 0.25, z * 0.39, 1, 23, 4, 12, un);
      for (let J = 2; J <= 18; J += 6) y([G(J, 1), G(J + 4, 11)], $e, 2.6);
    }
    function P() {
      let L = t === "factory", z = t === "hospital", G = 32 * r - 12, J = 32 * i - 12, X = L ? 1 : z ? l === 2 ? 2 : 3 : f([2, 2, 3, 3, 3, 4]), le = z ? Za : f([Hr, qr, It]), de = z ? kr : L ? ["#a75c46", "#5d4842", "#bb8060"] : f([["#b28163", "#765a4a", "#dcac85"], ["#b4aa88", "#726d5e", "#d7bd96"], ["#939b8a", "#506568", "#bec2a3"], ["#b1937b", "#6e6561", "#d9c8a3"]]), ce = L ? 59 : 31, re = X * ce + 4 + (L && l === 2 ? 23 : 0), ee = L ? 4 : 5;
      A(G + 4, J + 4, 24), S(0, 0, 0, G + 7, J + 7, 4, It);
      let ie = S(0, 0, 4, G, J, re - 4, de);
      for (let [we, xe] of ie.entries()) {
        let Ne = we ? J : G, Ce = we ? Math.max(3, Math.floor(J / 22)) : ee, ye = Ne / Ce;
        O(xe, Ne, re - 4, we), $(xe, 0, 0, Ne, 5, le[we], $e, 0.9);
        for (let be = 0; be < 65; be++) {
          let te = d(1, Ne - 6), se = d(4, re - 10);
          $(xe, te, se, d(1, 5), d(1, 3), f(["#292e2d24", "#ffd69933", "#773f2b30"]), null);
        }
        for (let be = 0; be < X; be++) {
          let te = be * ce;
          $(xe, 0, te + ce - 5, Ne, 4, z ? le[we] : we ? "#425755" : "#78695a", null), y([xe(0, te + ce), xe(Ne, te + ce)], we ? "#a0afa5" : "#ffe0ae", 1.1);
          for (let se = 0; se < Ce; se++) {
            let pe = se * ye;
            !we && !be && se === 2 || !we && L && se > 0 || (y([xe(pe + 1, te + 2), xe(pe + 1, te + ce - 2)], "#17252833", 1.6), E(xe, pe + ye * 0.18, te + ce * 0.26, ye * 0.64, ce * 0.5, !we, u() < (z ? 0.12 : 0.29)));
          }
        }
        for (let be = 0; be < (z ? 2 : 4); be++) {
          let te = d(7, Ne - 10), se = d(ce * 0.65, re - 5), pe = [xe(te, se)];
          for (let _e = 0; _e < 5; _e++) pe.push(xe(te += d(-3, 3), se -= d(1, 4)));
          y(pe, "#262f2c99", 1.1);
        }
        if (L && l === 2) {
          $(xe, 0, 60, Ne, 3, le[we], $e, 0.8);
          for (let be = 8; be < Ne - 14; be += 20) E(xe, be, 66, 14, 10, !we, false);
        }
        for (let be of [3, Ne - 3]) {
          y([xe(be, 1), xe(be, re - 5)], $e, 3.8), y([xe(be, 1), xe(be, re - 5)], we ? "#657477" : "#ab8c67", 2.05);
          for (let te = 16; te < re - 5; te += 24) y([xe(be - 2, te), xe(be + 2, te)], $e, 1.5);
        }
        if (!L) for (let be = 0; be < 3; be++) x(xe, d(6, Ne - 6), re - 6, d(16, 43));
      }
      let oe = ie[0], ge = G * 0.5;
      if (L) {
        $(oe, 34, 0, 73, 45, $e), $(oe, 37, 0, 67, 42, "#182e30");
        for (let xe = 21; xe < 43; xe += 3) $(oe, 37, xe, 67, 3, "#697e78", "#394947", 0.8);
        for (let xe of [31, 107]) {
          $(oe, xe, 0, 5, 38, "#c49345");
          for (let Ne = 1; Ne < 36; Ne += 8) y([oe(xe, Ne), oe(xe + 5, Ne + 4)], $e, 3);
        }
        S(G * 0.5 - 70, J * 0.5 + 3, 49, 82, 10, 3, qr);
        let we = ["#465e60", "#243d42", "#7d938d"];
        S(0, 0, re, G + 5, J + 4, 4, we);
        for (let xe = 0; xe < 3; xe++) {
          let Ne = -J / 2 + xe * J / 3, Ce = G / 2 + 3, ye = (be, te) => Fe(be, Ne + J / 3 * te, re + (te ? 4 : 21));
          g([ye(-Ce, 0), ye(Ce, 0), ye(Ce, 1), ye(-Ce, 1)], xe === 1 ? "#438282" : "#6c827c"), g([ye(Ce, 0), ye(Ce, 1), Fe(Ce, Ne, re + 3)], "#304e52");
          for (let be = -Ce; be < Ce; be += 5) y([ye(be, 0), ye(be, 1)], "#263e4490", 1.1), y([ye(be + 0.9, 0), ye(be + 0.9, 1)], "#e5e6bc77", 0.9);
          y([ye(-Ce, 0), ye(Ce, 0)], "#c4ceb1", 1.8);
        }
        for (let xe of [-35, -3]) {
          let Ne = xe < 0 ? 68 : 49;
          W(xe, -31, re + 14, 10, Ne, Hr), W(xe, -31, re + Ne - 7, 10.4, 12, kr), W(xe, -31, re + Ne + 10, 11.5, 6, po), p(...Fe(xe, -31, re + Ne + 16), 8, 3.8, $e);
        }
        W(18, J * 0.5 + 5, 0, 8, 19, Hr), W(31, J * 0.5 + 4, 0, 7, 16, qr);
      } else {
        $(oe, ge - 10, 0, 20, 23, "#16303a");
        for (let xe of [-1, 1]) $(oe, ge + xe * 5 - 4, 6, 8, 15, "#305660");
        y([oe(ge, 0), oe(ge, 23)], "#d0cbaf", 1.4), S(0, J / 2 + 3, 0, 27, 7, 5, It), S(0, J / 2 + 5, 26, 39, 13, 3, le);
        for (let xe of [-16, 16]) y([Fe(xe, J / 2 + 10, 4), Fe(xe, J / 2 + 10, 26)], $e, 1.8);
        if (z) S(0, J / 2 + 3, 32, 18, 4, 18, kr), F(V(9, J / 2 + 5, -1), 9, 41, 13, "#d6392d");
        else {
          for (let Ne = -18; Ne < 18; Ne += 8) g(T(Ne, J / 2 + 5, 29.5, 4, 13), "#ddd2ab", null);
          let xe = ie[1];
          $(xe, 13, 0, 14, 20, "#303c39"), y([xe(12, 3), xe(28, 17)], "#b18256", 3), y([xe(13, 17), xe(27, 4)], "#815833", 4);
          for (let Ne = 1; Ne < X; Ne++) {
            let Ce = ce * Ne + 9;
            S(G / 2 + 3, -5, Ce, 11, 34, 2, po);
            for (let ye = 0; ye <= 34; ye += 4) y([Fe(G / 2 + 8, -22 + ye, Ce + 1), Fe(G / 2 + 8, -22 + ye, Ce + 11)], $e, 1.3);
            y([Fe(G / 2 + 8, -22, Ce + 11), Fe(G / 2 + 8, 12, Ce + 11)], "#7b614b", 2);
          }
        }
        S(0, 0, re, G + 4, J + 4, 3, de), S(0, 0, re + 3, G - 3, J - 3, 2, It);
        let we = re + 5;
        g(T(0, 0, we, G - 10, J - 10), z ? "#4e7d7c" : "#465b5b", $e);
        for (let xe = 13 - G / 2; xe < G / 2 - 5; xe += 12) y([Fe(xe, 5 - J / 2, we), Fe(xe, J / 2 - 5, we)], "#0f283c80", 1.6), y([Fe(xe + 1, 5 - J / 2, we), Fe(xe + 1, J / 2 - 5, we)], "#d8d9b46e", 0.9);
        for (let xe = 0; xe < 60; xe++) {
          let Ne = Fe(d(6 - G / 2, G / 2 - 6), d(6 - J / 2, J / 2 - 6), we);
          M(...Ne, d(1, 4), d(1, 2), "#23282946");
        }
        if (z) {
          p(1, 1 - we, 37, 18, "#597370", "#ebc271", 2.4), g(T(0, 0, we + 0.1, 25, 8), "#ffeece", null), g(T(0, 0, we + 0.1, 8, 25), "#ffeece", null);
          for (let xe of [-1, 1]) for (let Ne of [-1, 1]) {
            let Ce = Fe(xe * (G / 2 - 4), Ne * (J / 2 - 4), we);
            y([Ce, [Ce[0], Ce[1] - 6]], $e, 2), p(Ce[0], Ce[1] - 7, 2, 2, "#ff5a3d");
          }
        } else {
          let xe = f(["breach", "utility", "tanks", "garden"]);
          if (xe === "breach") {
            let Ne = [];
            for (let Ce = 0; Ce < 24; Ce++) {
              let ye = Ce * Gi / 24, be = d(0.75, 1.19);
              Ne.push(Fe(-13 + Math.cos(ye) * 27 * be, -4 + Math.sin(ye) * 21 * be, we));
            }
            g(Ne, "#0c2127", "#81857c", 3), y(Ne.slice(9, 23), "#131c20", 2);
            for (let Ce = 0; Ce < 3; Ce++) {
              let ye = -28 + Ce * 11;
              y([Fe(ye, -24, we + 1), Fe(ye, d(-6, 8), we - 2)], "#302e28", 4.5), y([Fe(ye, -24, we + 2), Fe(ye, d(-8, 5), we - 1)], "#a06b48", 2);
            }
            for (let Ce = 0; Ce < 7; Ce++) {
              let [ye, be] = f(Ne);
              y([[ye, be], [ye + 3, be - d(6, 15)], [ye + d(2, 9), be - d(8, 15)]], "#342e25", 1.1), H(ye, be, d(2, 6), f([It, po]));
            }
          } else if (xe === "utility") {
            S(-17, -11, we, 31, 20, 18, de), S(-17, -11, we + 18, 33, 22, 2, It), $(V(-1, -1, -1, we), 6, 0, 12, 14, "#455150");
            let [Ne, Ce] = Fe(-19, -11, we + 20);
            y([[Ne, Ce], [Ne + 4, Ce - 26]], $e, 1.7);
            for (let ye = 0; ye < 3; ye++) y([[Ne - 4, Ce - 11 - 4 * ye], [Ne + 12, Ce - 18 - 4 * ye]], $e);
          } else if (xe === "tanks") for (let Ne of [-31, -8]) S(Ne, -12, we, 19, 18, 6, po), W(Ne, -12, we + 6, 14, Ne === -31 ? 31 : 20, Ne === -31 ? Hr : qr), y([Fe(Ne, -12, we + 6), Fe(Ne, 8, we + 4), Fe(Ne + 12, 8, we + 4)], $e, 3.5), y([Fe(Ne, -12, we + 7), Fe(Ne, 8, we + 5), Fe(Ne + 12, 8, we + 5)], "#ad966d", 1.6);
          else for (let Ne of [-20, -2, 17]) {
            S(-14, Ne, we, 52, 11, 5, Hr);
            for (let Ce = 0; Ce < 7; Ce++) {
              let [ye, be] = Fe(-36 + Ce * 7, Ne, we + 6);
              D(ye, be, 7, d(5, 10), ["#24392c", "#39563a", "#597742", "#76984e", "#b9b960"]);
            }
          }
          if (xe !== "garden") for (let Ne = 0; Ne < 7; Ne++) H(...Fe(d(-24, 16), d(9, 20), we), d(3, 8), f([It, Hr, po]));
        }
        j(32, -19, we), j(32, 2, we), z || x(oe, ge + 29, re + 1, 34);
      }
    }
    function C() {
      A(50, 50, 22), S(0, 0, 0, 50, 50, 6, It), S(0, 0, 6, 36, 36, 5, po);
      let L = (z, G, J) => Fe(z * (17 - J * 0.111), G * (17 - J * 0.111), 10 + J);
      for (let z of [-1, 1]) for (let G of [-1, 1]) {
        y([L(z, G, 0), L(z, G, 114)], $e, 4.2), y([L(z, G, 0), L(z, G, 114)], "#bf5a3b", 2);
        for (let J = 0; J < 6; J++) {
          let X = J * 19, le = X + 19;
          y([L(z, G, X), L(-z, G, le)], "#23343a", 2), y([L(z, G, X), L(z, -G, le)], "#657773", 1.6), y([L(z, G, X), L(z, -G, X), L(-z, -G, X)], J % 2 ? "#ccc6ac" : "#903f2d", 2);
        }
      }
      for (let z of [63, 117]) {
        let G = z < 70 ? 27 : 17;
        S(0, 0, z, G, G, 3, qr);
        for (let J of [-1, 1]) {
          let X = V(G / 2, G / 2, J, z);
          y([X(0, 3), X(0, 10), X(G, 10), X(G, 3)], $e, 1.6);
          for (let le = 5; le < G; le += 5) y([X(le, 3), X(le, 10)], $e);
        }
      }
      for (let [z, G, J] of [[-16, -91, -1], [10, -112, 1]]) e.save(), e.translate(z, G), e.rotate(-J * 0.44), p(0, 0, 8, 13, "#7c8c8d", $e), p(J * 3, 0, 6, 12, "#d8d6be", $e), y([[J * 3, 8], [J * 15, 0], [J * 3, -8]], "#637473", 1.3), p(J * 15, 0, 2, 2, $e), e.restore();
      y([[0, -119], [0, -156]], $e, 3), y([[0, -122], [0, -154]], "#cbd0be", 1.2), p(0, -156, 9, 9, "#ff543431"), p(0, -156, 3.3, 3.3, "#ff4835", $e), M(-1, -158, 2, 2, ri), S(13, 10, 6, 10, 13, 18, qr);
    }
    function I() {
      let L = [[-39, -16], [19, -16], [43, 0], [19, 16], [-39, 16]], z = L.map(([ce, re]) => Fe(ce * 0.9, re * 0.87)), G = L.map(([ce, re]) => Fe(ce, re, 19));
      for (let ce = 0; ce < 48; ce++) M(d(-50, 50), d(-13, 16), d(1, 7), 1, "#b7f5db50");
      g(z, "#1b4853", "#b8ead798", 4);
      for (let ce of [1, 2, 3]) {
        let re = z[ce], ee = z[ce + 1], ie = G[ce], oe = G[ce + 1];
        g([re, ee, oe, ie], ce === 3 ? "#bd5934" : "#813d2d"), g([Vt(re, ie, 0.25), Vt(ee, oe, 0.25), oe, ie], ce === 3 ? "#e0d5ac" : "#859695"), y([Vt(re, ie, 0.5), Vt(ee, oe, 0.5)], "#163c4b", 3);
      }
      g(G, "#918977", $e, 2);
      let [J, X] = S(-8, 0, 19, 31, 23, 19, kr);
      for (let ce of [3, 12, 21]) $(J, ce, 7, 7, 9, "#295067");
      $(X, 2, 7, 19, 9, "#143744"), y([X(11, 7), X(11, 16)], "#b5b7a6", 2), S(-8, 0, 38, 35, 26, 4, Hr), W(-12, -2, 42, 5, 9, po);
      let [le, de] = Fe(-13, 0, 42);
      y([[le, de], [le, de - 21]], $e, 1.8), y([[le - 7, de - 14], [le + 6, de - 20]], "#ffdd9b", 2);
      for (let ce of [24, 8, -10, -26]) {
        let re = Fe(ce, 16, 17);
        p(...re, 3.6, 5.5, "#555d57", $e, 3.1);
      }
      for (let ce of [2, 3]) {
        let re = G[ce], ee = G[ce + 1];
        y([[re[0], re[1] - 8], [ee[0], ee[1] - 8]], "#d0ddce", 1.5);
        for (let ie = 0; ie <= 4; ie++) {
          let oe = Vt(re, ee, ie / 4);
          y([oe, [oe[0], oe[1] - 8]], "#3a5257", 1.3);
        }
      }
    }
    if (o === "rubble") {
      Z(), e.restore();
      return;
    }
    switch (t) {
      case "tree":
        v();
        break;
      case "rock":
        m(1, 0, 20, 8), H(-3, -1, 17, It), H(9, 3, 10, qr), H(-12, 5, 7, It);
        for (let L = 0; L < 7; L++) H(d(-18, 17), d(4, 8), d(1, 4), It);
        break;
      case "herb":
        m(1, 1, 16, 5);
        for (let L = 0; L < 20; L++) {
          let z = d(-10, 9), G = d(-2, 6), J = z + d(-6, 5), X = G - d(7, 19);
          g([[z, G], [J - 3, X + 7], [J, X], [J + 3, X + 5]], f(["#72a240", "#9fc845", "#37a26d"]), "#294f31", 0.75), L % 3 === 0 && (p(J, X, 3, 2.5, "#fff3ca", "#875540"), M(J - 1, X - 1, 2, 2, "#ff812a"));
        }
        break;
      case "scrap":
        m(1, 1, 20, 7);
        for (let L = 0; L < 12; L++) H(d(-13, 14), d(-5, 4), d(3, 10), f([It, Hr, po]));
        for (let L of [-6, -1, 4]) S(-1, L, 7, 21, 4, 3, L < 0 ? Hr : It);
        p(8, -9, 8, 8, "#586765", $e, 2), p(8, -9, 3.5, 3.5, $e, "#b4c8bf", 2);
        for (let L = 0; L < 8; L++) M(7 + 8 * Math.cos(L * Gi / 8), -10 + 8 * Math.sin(L * Gi / 8), 3, 3, "#788482");
        break;
      case "crate":
      case "cache":
      case "file":
        b();
        break;
      case "car":
        k();
        break;
      case "cargo":
        h();
        break;
      case "ruin":
        ["house", "villa", "school", "office"].includes(o) ? Q() : ["books", "toys", "fuel", "diner", "market"].includes(o) ? K() : P();
        break;
      case "factory":
      case "hospital":
        P(), B();
        break;
      case "tower":
        C(), B();
        break;
      case "boat":
        I();
        break;
      case "lampPost":
        m(2, 0, 10, 4), S(0, 0, 0, 6, 6, 13, qr), y([[0, -10], [0, -67], [-4, -72], [-18, -77]], $e, 4), y([[-1, -13], [-1, -68], [-4, -73], [-17, -77]], "#95a69b", 1.6), y([[0, -61], [-11, -74]], $e, 1.5), y([[-17, -76], [-25, -80]], $e, 6), y([[-17, -74], [-26, -78]], "#feda88", 3), p(-21, -75, 10, 7, "#fbc76533");
        break;
      case "barrel":
        m(1, 0, 15, 6), W(0, 0, 0, 11, 23, f([Hr, Hr, qr, It])), M(-3, -15, 6, 6, "#d2cba6"), M(-2, -13, 4, 1, "#713a2d");
        break;
    }
    e.restore();
  }
  function Tg(e, t) {
    let r = (x, E, j = 1) => {
      e.beginPath();
      for (let w of x) e.lineTo(...w);
      e.strokeStyle = E, e.lineWidth = j, e.stroke();
    }, i = (x, E, j = "#19323a", w = 1) => {
      e.beginPath();
      for (let Y of x) e.lineTo(...Y);
      e.closePath(), e.fillStyle = E, e.fill(), j && (e.strokeStyle = j, e.lineWidth = w, e.stroke());
    }, n = (x, E, j = 0) => [x - E, (x + E) * 0.5 - j], o = t.seed || 19, s = () => (o = Math.imul(o, 1664525) + 1013904223 >>> 0) / 4294967296, l = { house: ["#c09778", "#815d51", "#5d7673", ""], villa: ["#f0d9a4", "#af9370", "#356d74", ""], school: ["#d6b27b", "#936f54", "#428687", "学校"], office: ["#74909a", "#465766", "#b1b392", ""], hospital: ["#d9dfc6", "#8ba59a", "#b64b3d", "医院"], factory: ["#aa725a", "#6d5450", "#d79844", "厂"], books: ["#b6a28b", "#796359", "#996047", "书店"], diner: ["#e5c797", "#9d795b", "#c55736", "餐厅"], toys: ["#bba4bf", "#735875", "#5b7cad", "玩具"], market: ["#d9cbab", "#8e8671", "#398463", "超市"], fuel: ["#b7cdca", "#778b84", "#2b9296", "加油"] }, a = [["#c88b6d", "#895949", "#79382e", ""], ["#dcc8a1", "#a5826c", "#487377", ""], ["#b3baa4", "#698885", "#3b665f", ""], ["#ba967d", "#755d5b", "#b86b3a", ""], ["#a96250", "#673e3b", "#598c90", ""], ["#e2d7c0", "#87837b", "#41638a", ""]], c = t.style || t.kind, [u, d, f, y] = c === "house" ? a[t.seed % a.length] : l[c] || l.house, g = c === "house" ? ["#56686d", "#6c837e", "#955338", "#938e7d", "#6c5041", "#495763"][(t.seed >> 3) % 6] : c === "factory" ? "#6a7975" : "#75898b", M = t.w * 32, p = t.h * 32, m = c === "factory" ? 36 : 30, T = Math.max(1, Math.min(4, t.floors || t.surveyLevels || 1)), A = T * m + 6, S = !!t.level, V = "#182f39", $ = "#ffde92", O = (t.outline?.length ? t.outline : [[0, 0], [7, 0], [7, 7], [0, 7]]).map(([x, E]) => [(x / 7 - 0.5) * (M - 10), (E / 7 - 0.5) * (p - 10)]), R = (x) => O.map(([E, j]) => n(E, j, x));
    e.save(), e.lineJoin = "round", e.lineCap = "round", i([n(-M / 2, -p / 2), n(M / 2, -p / 2), n(M / 2, p / 2), n(-M / 2, p / 2)], "#837f6e", "#445b58", 1.5), i(O.map(([x, E]) => n(x + 5, E + 2)), "#142a3780", null);
    let F = [];
    for (let x = 0; x < O.length; x++) {
      let [E, j] = O[x], [w, Y] = O[(x + 1) % O.length], U = w - E, q = Y - j;
      if (q - U <= 0) continue;
      let B = q - U, _ = (Q, K) => n(E + U * Q / B, j + q * Q / B, K);
      F.push({ span: B, q: _, near: (w + Y + E + j) / 2, light: -U >= q, priority: (-U > 0 ? 1e3 : 0) + B });
    }
    if (!F.length) {
      e.restore();
      return;
    }
    F.sort((x, E) => x.near - E.near);
    let W = F.reduce((x, E) => x.priority > E.priority ? x : E);
    for (let x of F) {
      let { span: E, q: j, light: w } = x, Y = x === W, U = (_, Q, K, Z, P, C = null) => i([j(_, Q), j(_ + K, Q), j(_ + K, Q + Z), j(_, Q + Z)], P, C);
      U(0, 0, E, A, w ? u : d, V), U(0, 0, E, 3, "#405059"), U(0, 3, E, 4, "#10263a33"), U(0, A - 7, E, 6, "#1b344b58"), E > 3 && (U(0.6, 3, 1.2, A - 7, w ? "#ffefc791" : "#aac6c255"), U(E - 2, 3, 1.4, A - 7, "#101f3370"));
      for (let _ = 0; _ < E * 0.2; _++) {
        let Q = s() * Math.max(0, E - 3), K = s() * (A - 2);
        r([j(Q, K), j(Q + 2, K)], s() < 0.5 ? "#fff3c94d" : "#442d2338", 1.3);
      }
      if (E < 9) continue;
      let q = Math.max(1, Math.floor(E / (c === "office" ? 15 : 23))), B = E / q;
      for (let _ = 0; _ < T; _++) {
        let Q = _ * m;
        U(0, Q + m - 4, E, 3, "#1529323d"), U(0, Q + m - 1, E, 3, w ? "#f5d8ac" : "#b8bca9"), r([j(0, Q + m - 2), j(E, Q + m - 2)], "#344644", 1.4);
        for (let K = 0; K < q; K++) {
          let Z = (K + 0.5) * B, P = B * (c === "office" ? 0.82 : 0.64);
          if (Y && !_ && Math.abs(Z - E / 2) < P * 0.5 + 8) continue;
          let C = c === "office" ? 18 : 14;
          U(Z - P / 2, Q + 7, P, C, V, V);
          let I = S && s() < 0.65 ? $ : w ? "#40616e" : "#2a434f";
          U(Z - P / 2 + 1, Q + 9, P - 2, C - 3, I);
          let L = Z - P / 2 + 1, z = Z + P / 2 - 1, G = Q + C + 6;
          if (I !== $ ? (U(L, Q + 9, P - 2, 4, "#10223469"), i([j(L, G), j(Z, G), j(z, Q + 10), j(Z + 1, Q + 10)], w ? "#b4edf86b" : "#95cad64d", null), r([j(L, G - 0.5), j(z, G - 0.5)], "#caeee89c", 0.97)) : U(L, Q + 9, P - 2, 3, "#f4945599"), I !== $ && s() < 0.32 && U(Z - P / 2 + 1, Q + C - 2, P - 2, 6, s() < 0.5 ? "#8e9083" : "#a69072"), r([j(Z, Q + 7), j(Z, Q + 7 + C)], "#172d3a", 1.25), r([j(Z - P * 0.45, Q + 9 + C / 2), j(Z + P * 0.45, Q + 9 + C / 2)], "#223c43"), s() < 0.3 && !S && r([j(Z - P * 0.45, Q + 8), j(Z + P * 0.45, Q + C + 6)], "#996941", 2.5), U(Z - P / 2 - 1, Q + 5, P + 2, 2, "#142c3b85"), U(Z - P / 2 - 1, Q + 6, P + 2, 2, w ? "#f1dab2" : "#95a3a0"), _ && w && (c === "house" || c === "villa") && (K + t.seed) % 3 === 0) {
            let J = (de, ce) => {
              let [re, ee] = j(de, ce);
              return [re - 4, ee + 2];
            }, X = Z - P / 2 - 1, le = Z + P / 2 + 1;
            i([j(X, Q + 4), j(le, Q + 4), J(le, Q + 4), J(X, Q + 4)], "#99856f");
            for (let de = X; de <= le; de += 4) r([J(de, Q + 4), J(de, Q + 11)], V, 1.1);
            r([j(X, Q + 11), J(X, Q + 11), J(le, Q + 11), j(le, Q + 11)], "#354246", 1.5), r([J(X, Q + 4), J(le, Q + 4)], f, 2.1);
          }
        }
      }
      if (Y) {
        let _ = Math.min(18, E - 2), Q = (E - _) / 2;
        U(Q, 0, _, 20, V, V), U(Q + 1, 1, _ - 2, 18, S ? "#715339" : "#213844"), E > 15 && (U(Q + 3, 8, _ - 6, 9, S ? $ : "#476473"), r([j(Q + 3, 14), j(Q + _ * 0.62, 17)], "#b3ddcf", 1.2), r([j(Q + _ - 2, 7), j(Q + _ - 2, 10)], $, 1.35)), U(Q + 1, 0, _ - 2, 2, "#e1d9c3");
        let K = Math.min(E - 1, y ? 66 : 26), Z = (E - K) / 2;
        if (U(Z, 17, K, 4, "#142d3978"), U(Z, 19, K, 12, f, V), y && K > 19) {
          U(Z + 0.75, 19.7, K - 1.5, 10.5, "#13253188");
          let [P, C] = j(E / 2, 25), [I, L] = j(0, 25), [z, G] = j(E, 25), J = t.sign && t.sign.length * 8 <= K - 4 ? t.sign : y;
          e.save(), e.translate(P, C), e.transform(1, (G - L) / (z - I), 0, 1, 0, 0), e.textAlign = "center", e.textBaseline = "middle", e.font = 'bold 10px "Microsoft YaHei","PingFang SC",sans-serif', e.fillStyle = "#fff7d6", e.fillText(J, 0, 0, K - 4), e.restore();
        } else for (let P = 1; P < K - 3; P += 6) U(Z + P, 19, 2, 3, "#ffe6a8");
        if (t.level >= 2) for (let P of [3, E - 10]) Math.abs(P - E / 2) > 9 && U(P, 1, 7, 14, t.level === 2 ? "#ad7d53" : "#669091", V);
      }
      r([j(0, 1), j(0, A)], V, 1.35), r([j(E, 2), j(E, A)], V, 1.35), U(0.1, A - 4, E - 0.2, 3, f);
    }
    let H = R(A);
    i(H, g, V, 1.5), e.save(), e.clip(), r([...H, H[0]], "#1427367d", 8);
    for (let x = -p; x < p; x += 25) r([n(-M, x, A), n(M, x, A)], "#18344752", 1.2);
    for (let x = -M; x < M; x += 9) r([n(x, -p, A), n(x, p, A)], "#1f37475c", 1.6), r([n(x + 1, -p, A), n(x + 1, p, A)], "#ffeda94f", 0.85);
    for (let x = -p / 2 + 14; x < p / 2; x += 41) for (let E = -M / 2 + 14; E < M / 2; E += 46) if (!(s() < 0.55)) {
      i([n(E - 8, x - 6, A), n(E + 8, x - 6, A), n(E + 8, x + 6, A), n(E - 8, x + 6, A)], t.level >= 3 ? "#214963" : "#83aeb6", V, 1.4), r([n(E - 8, x + 6, A), n(E - 8, x - 6, A), n(E + 8, x - 6, A)], "#f1e5bd", 1.3);
      for (let j = -4; j <= 4; j += 4) r([n(E + j, x - 5, A), n(E + j, x + 5, A)], "#4a6c74", 1.5);
    }
    e.restore(), r([...H, H[0]], V, 3.2), r([...H, H[0]], "#eadbbd", 1.35);
    function D(x, E) {
      let j = false;
      for (let w = 0, Y = O.length - 1; w < O.length; Y = w++) {
        let [U, q] = O[w], [B, _] = O[Y];
        q > E != _ > E && x < (B - U) * (E - q) / (_ - q) + U && (j = !j);
      }
      return j;
    }
    function v(x, E, j, w, Y, U, q) {
      let B = (K) => [[x - j, E - w], [x + j, E - w], [x + j, E + w], [x - j, E + w]].map(([Z, P]) => n(Z, P, K)), _ = B(Y), Q = B(Y + U);
      i(_.map(([K, Z]) => [K + 3, Z + 1]), "#122c397a", null), i([_[3], _[2], Q[2], Q[3]], q[0]), i([_[1], _[2], Q[2], Q[1]], q[1]), i(Q, q[2]), r([Q[3], Q[2], Q[1]], "#ffebbc", 0.9);
    }
    let b = ["#899d98", "#455459", "#c6ccbb"], k = [];
    for (let x = -M / 2 + 18; x <= M / 2 - 13; x += 33) for (let E = -p / 2 + 18; E <= p / 2 - 13; E += 32) [-11, 0, 11].every((j) => [-10, 0, 10].every((w) => D(x + j, E + w))) && k.push({ x, y: E });
    k.sort((x, E) => x.x + x.y - E.x - E.y);
    let h = t.seed % Math.max(k.length, 1);
    for (let [x, { x: E, y: j }] of k.entries()) if (!(x !== h && s() < 0.77)) if (x === h && t.seed % 4 <= 1) {
      let w = 10 + t.seed % 5;
      v(E, j, 10, 9, A, w, [u, d, "#bac4b7"]), v(E, j, 11, 10, A + w, 2, b), i([n(E - 6, j + 9, A), n(E + 1, j + 9, A), n(E + 1, j + 9, A + w - 2), n(E - 6, j + 9, A + w - 2)], V), t.seed % 2 && (r([n(E, j, A + w), n(E, j, A + w + 13)], V, 1.6), r([n(E - 5, j, A + w + 12), n(E + 5, j, A + w + 12)], "#d2d5c8", 1.5));
    } else {
      v(E, j, 7, 6, A, 6, b);
      for (let w = -4; w <= 4; w += 2) r([n(E + w, j + 6, A + 1), n(E + w, j + 6, A + 5)], V, 0.8);
      for (let w = -4; w <= 4; w += 2) r([n(E + w, j - 4, A + 6), n(E + w, j + 4, A + 6)], V, 1.2);
      s() < 0.6 && r([n(E - 6, j, A + 3), n(E - 10, j, A + 3), n(E - 10, j + 9, A + 3)], "#c49f74", 2.3);
    }
    if (S) {
      let x = O.reduce((w, Y) => w[1] + w[0] > Y[1] + Y[0] ? w : Y), [E, j] = n(...x, A);
      r([[E, j], [E, j - 22]], V, 2.5), r([[E, j], [E, j - 22]], $, 1), i([[E, j - 21], [E + 13, j - 18], [E, j - 14]], "#f1b853", V);
    }
    e.restore();
  }
  var g3 = Math.PI * 2, Wr = 640, bu = (e, t, r) => Math.max(t, Math.min(e, r)), U0 = (e, t) => {
    let r = document.createElement("canvas");
    return r.width = e, r.height = t, r;
  }, Z0 = 'system-ui,"Microsoft Yahei",sans-serif', fi = (e, t) => (e - t) * 32, pi = (e, t) => (e + t) * 16, zc = (e, t, r, i, n, o, s) => {
    e.beginPath(), e.roundRect(t, r, i, n, o), e.fillStyle = s, e.fill();
  }, fn = (e, t, r, i, n, o, s = 1) => {
    e.beginPath(), e.moveTo(t, r), e.lineTo(i, n), e.strokeStyle = o, e.lineWidth = s, e.stroke();
  };
  function Br(e, t, r, i, n) {
    e.fillStyle = n, e.beginPath(), e.arc(t, r, i, 0, g3), e.fill();
  }
  function G0(e, t, r, i, n, o, s, l = 1) {
    e.beginPath(), e.moveTo(t - i, r), e.lineTo(t, r - n), e.lineTo(t + i, r), e.lineTo(t, r + n), e.closePath(), o && (e.fillStyle = o, e.fill()), s && (e.strokeStyle = s, e.lineWidth = l, e.stroke());
  }
  function Ng(e, t, r, i, n = 13, o = "#fff") {
    e.font = "bold " + n + "px " + Z0, e.fillStyle = o, e.textAlign = "center", e.textBaseline = "middle", e.fillText(t, r, i);
  }
  function Ws(e, t, r, i, n = "#fff6da", o = 12) {
    e.font = "bold " + o + "px " + Z0;
    let s = Math.ceil(e.measureText(t).width) + 18;
    zc(e, r - s / 2, i - 11, s, 22, 5, "#0a2123e6"), Ng(e, t, r, i, o, n);
  }
  function Cg(e, t, r, i, n = "255,183,84", o = 0.55) {
    let s = e.createRadialGradient(t, r, 1, t, r, i);
    s.addColorStop(0, "rgba(" + n + "," + o + ")"), s.addColorStop(1, "rgba(" + n + ",0)"), e.fillStyle = s, e.fillRect(t - i, r - i, i * 2, i * 2);
  }
  var mo = /* @__PURE__ */ new Map(), ME = 48 * 1024 * 1024, b3 = 0;
  function v3(e, t = 2) {
    e.collapsed && (e = { ...e, kind: "ruin", style: "rubble", level: 0 });
    let r = !!Ge[e.kind], i = ur(e), n = fr(e), o = [t, e.kind, i, n, r ? 1 : e.seed % 7, e.level || 0, !!e.id, e.style || "", e.floors || 0, e.turn || 0, e.links || 0, e.stack || 1, e.sign || "", e.footprint && !e.collapsed ? "survey" + e.outline : ""].join(":");
    if (mo.has(o)) {
      let T = mo.get(o);
      return mo.delete(o), mo.set(o, T), T;
    }
    let s = 16 * (i + n) + 34, l = 8 * (i + n) + 178, a = s * 2, c = l + 8 * (i + n) + 31, u = U0(a * t, c * t), d = u.getContext("2d", { willReadFrequently: true });
    d.scale(t, t), d.translate(s, l), e.kind === "pen" ? O2(d, i, n, e.level || 1, e.turn || 0) : e.kind === "farm" && e.id ? T2(d, i, n, e.level || 1, e.turn || 0) : r ? Ag(d, e.kind, i, n, 1, e) : e.footprint && !e.collapsed ? Tg(d, e) : Og(d, e.kind, i, n, e.seed % 7, e.style, e.level || 0, e.floors || 0, e.sign);
    let f = d.getImageData(0, 0, u.width, u.height).data, y = new Uint8Array(a * c), g = u.width * 4, M = c;
    for (let T = 0; T < c; T++) {
      let A = T * t * g + 3;
      for (let S = 0; S < a; S++, A += t * 4) {
        let V = t === 1 ? f[A] : f[A] + f[A + 4] + f[A + g] + f[A + g + 4] + 2 >> 2;
        y[T * a + S] = V, V > 120 && T < M && (M = T);
      }
    }
    let p = u.width * u.height * 4 + y.byteLength;
    for (; mo.size && (mo.size >= 180 || b3 + p > ME); ) {
      let T = mo.keys().next().value;
      b3 -= mo.get(T).bytes, mo.delete(T);
    }
    let m = { pic: u, u: s, v: l, lift: l - Math.min(M, l), alpha: y, width: a, height: c, scale: t, bytes: p };
    return mo.set(o, m), b3 += p, m;
  }
  function Rg(e, t) {
    let r = { kind: t, w: Ge[t][1], h: Ge[t][2] }, i = v3(r), n = e.getContext("2d"), o = i.width - 30, s = i.lift + 8 * (r.w + r.h) + 12, l = Math.min(e.width / o, e.height / s);
    n.clearRect(0, 0, e.width, e.height), n.imageSmoothingQuality = "high", n.drawImage(i.pic, 15 * i.scale, (i.v - i.lift - 2) * i.scale, o * i.scale, s * i.scale, (e.width - o * l) / 2, (e.height - s * l) / 2, o * l, s * l);
  }
  var qc = class {
    constructor(t, r) {
      this.cv = t, this.c = t.getContext("2d", { alpha: false }), this.g = r, this.tiles = /* @__PURE__ */ new Map(), this.usage = { tiles: 0 }, this.hits = [], this.fx = [], this.time = 0, this.pointer = null, this.hover = null, this.base = window.innerWidth < 620 ? 0.88 : innerWidth < 1100 ? 0.96 : 1.19, this.zoom = this.base, this.cam = { x: r.p.x, y: r.p.y }, this.resize(), this.at = (i, n) => i < 0 || n < 0 || i >= 96 || n >= 96 ? "sea" : r.terrain[n * 96 + i], this.mini = U0(768, 768), this.makeAtlas();
    }
    resize() {
      let t = this.cv.getBoundingClientRect();
      if (!t.width || !t.height) return;
      this.w = t.width, this.h = t.height;
      let r = navigator.deviceMemory <= 4, i = r ? 42e5 : 86e5;
      this.dpr = Math.min(r ? 2 : 3, Math.max(1.25, devicePixelRatio || 1), Math.sqrt(i / this.w / this.h)), this.tileBudget = r ? 36 : 74, this.windows?.clear(), this.cv.width = Math.round(this.w * this.dpr), this.cv.height = Math.round(this.h * this.dpr), this.c.imageSmoothingEnabled = true, this.c.imageSmoothingQuality = "medium";
    }
    makeAtlas() {
      let t = this.mini.getContext("2d"), r = { sea: "#1e4652", grass: "#69845d", concrete: "#9a9483", road: "#5c6662", sand: "#cfb482", dirt: "#a88758", pier: "#a1825d" };
      for (let i = 0; i < 9216; i++) t.fillStyle = r[this.g.terrain[i]], t.fillRect(i % 96 * 8, Math.floor(i / 96) * 8, 8, 8);
      this.removedCount = (this.g.d.razed || 0) + (this.g.d.collapses || 0);
      for (let i of this.g.objects) this.g.d.removed[i.id] || (i.kind === "tree" ? Br(t, i.x * 8 + 4, i.y * 8 + 4, 5, "#385e4f") : i.kind !== "car" && (ur(i) > 1 || fr(i) > 1) && (t.fillStyle = "#444340", t.fillRect(i.x * 8, i.y * 8, ur(i) * 8, fr(i) * 8), t.fillStyle = i.collapsed ? "#746264" : "#ba9161", t.fillRect(i.x * 8 + 1, i.y * 8 + 1, ur(i) * 8 - 3, fr(i) * 8 - 3)));
    }
    atlas(t, r = false, i = 96) {
      let n = this.g, o = t.getContext("2d"), s = r ? t.width / Math.max(288, t.clientWidth || 640) : 1, l = t.width / s, a = t.height / s, c = l / (r ? i : 33), u = (R) => r ? bu(Math.floor(R + 0.5 - i / 2), 0, 96 - i) : R + 0.5, d = u(n.p.x), f = u(n.p.y), y = r ? { x: -d * c, y: -f * c } : { x: l / 2 - d * c, y: a / 2 - f * c };
      o.setTransform(s, 0, 0, s, 0, 0), o.imageSmoothingEnabled = !r;
      let g = [], M = [], p = [], m = (R) => y.x + (R + 0.5) * c, T = (R) => y.y + (R + 0.5) * c;
      o.fillStyle = "#173b46", o.fillRect(0, 0, l, a);
      let A = (R, F, W, H, D, v) => {
        F < 0 || F > l || W < 0 || W > a || (g.push({ txt: R, x: F, y: W, color: H, priority: D, o: v }), M.push({ x: F, y: W }));
      };
      (n.d.razed || 0) + (n.d.collapses || 0) !== this.removedCount && this.makeAtlas(), o.drawImage(this.mini, y.x, y.y, 96 * c, 96 * c);
      for (let R of n.buildings) o.fillStyle = R.hp > 0 ? R.base ? "#7df6c8" : "#e6c69a" : "#d35943", o.fillRect(m(R.x) - c / 2, T(R.y) - c / 2, c * ur(R), c * fr(R));
      for (let R of n.props) if (R.kind === "car") {
        let F = n.d.fleet?.[R.id];
        o.fillStyle = F?.hp && F?.fuel ? "#91dae4" : "#807560", o.fillRect(m(R.x) - c / 2, T(R.y) - c / 2, c * ur(R), c * fr(R));
      }
      if (n.d.cityVersion) {
        if (vg(n, o, y.x, y.y, c, r), r) {
          for (let R of n.props) if (Qr(R) && n.known(R)) {
            let F = Ft(R), W = ["market", "books", "diner", "fuel", "toys"].includes(R.style), H = m(F.x), D = T(F.y), v = i === 96 ? 3 : 5;
            Br(o, H, D, v + 2, "#102323"), Br(o, H, D, v, W ? "#5cdfd3" : "#f4c369"), n.d.society?.homes?.[R.id] === "merchant" ? A("换物据点", H, D, "#ffcf79", 1, R) : W ? A(R.sign || Mt(R).replace(/海湾|潮声|港湾|鲸鱼|邻里/, ""), H, D, "#b7ffe2", 2, R) : R.sector ? A(R.sector, H, D, "#ffde9e", 3, R) : i <= 24 && !R.base && A(Mt(R), H, D, "#ffe5b6", 4, R);
          }
        }
      } else if (r) {
        o.fillStyle = "#0e292e5e";
        for (let R = 0; R < 9216; R++) n.visited.has(R) || o.fillRect(R % 96 * c, Math.floor(R / 96) * c, c + 0.6, c + 0.6);
        for (let R of Ur) Ws(o, n.d.sandbox && R === Ur[0] ? "防波堤" : R.name, m(R.x), T(R.y) - c * 2.1, "#fff5d5", 18);
      }
      if (!n.d.cityVersion && n.d.sandbox && r) for (let R of n.props.filter(Qr)) {
        let F = Ft(R);
        Br(o, m(F.x), T(F.y), 8, "#1c3539"), Br(o, m(F.x), T(F.y), 5, "#e4ba7c");
      }
      let S = Dt(n), V = S && n.byId.get(S.id);
      for (let [R, F, W] of [[n.d.sandbox && n.core, S ? "团队基地" : "家", "#84ffd0"], [V, "家", "#ffd881"]]) {
        if (!R) continue;
        let H = Ft(R);
        r ? A(F, m(H.x), T(H.y), W, 0, R) : Ws(o, F, m(H.x), T(H.y) - 9, W, 12);
      }
      for (let R of n.props) if (!R.indoorId && ["survivor", "file", "boat"].includes(R.kind)) {
        if (!n.known(R)) continue;
        let F = m(R.x), W = T(R.y), H = r ? i === 96 ? 6 : 9 : 8;
        r && M.push({ x: F, y: W }), Br(o, F, W, H + 2, "#102834"), Br(o, F, W, H, R.kind === "survivor" ? "#71efbd" : R.kind === "file" ? "#8bd8fd" : "#ffe18f"), Ng(o, R.kind === "survivor" ? "+" : R.kind === "file" ? String(R.doc + 1) : "港", F, W, r ? H * 1.55 : 12, "#142d34");
      }
      for (let R of n.d.enemies) if (Se(R, n.p) < 11 || n.atHome(R)) {
        if (!n.known(R)) continue;
        Br(o, m(R.x), T(R.y), r ? 5 : 4, "#6c2624"), Br(o, m(R.x), T(R.y), r ? 3.5 : 3, "#ff8063");
      }
      for (let R of n.people) if (R !== n.controlId) {
        let F = n.d.workers[R];
        if (!F || !n.known(F)) continue;
        Br(o, m(F.x), T(F.y), r ? 7 : 5, "#13383d"), Br(o, m(F.x), T(F.y), r ? 5 : 3.5, n.unavailable(R) ? "#ff9877" : "#85e6d5");
      }
      let $ = m(n.p.x), N = T(n.p.y);
      if (n.p.path.length) {
        o.lineWidth = 3, o.strokeStyle = "#ffe89e", o.beginPath(), o.moveTo($, N);
        for (let R of n.p.path) {
          if (!n.known(R)) break;
          o.lineTo(m(R.x), T(R.y));
        }
        o.stroke();
      }
      if (r) {
        M.push({ x: $, y: N });
        let R = [], F = l < 410 ? 12 : 14;
        g.sort((W, H) => W.priority - H.priority || Math.hypot(W.x - $, W.y - N) - Math.hypot(H.x - $, H.y - N)), o.font = "bold " + F + "px " + Z0;
        for (let W of g) {
          let { txt: H, x: D, y: v, color: b, o: k } = W, h = Math.ceil(o.measureText(H).width / 2) + 10, x = bu(D, h + 2, l - h - 2), E = [-25, 25, -52, 52].map((j) => v + j).find((j) => j >= 13 && j <= a - 13 && !R.some((w) => Math.abs(x - w.x) < h + w.hw + 3 && Math.abs(j - w.y) < 25) && !M.some((w) => Math.abs(x - w.x) < h + 6 && Math.abs(j - w.y) < 21));
          E !== void 0 && (R.push({ x, y: E, hw: h }), p.push({ left: (x - h) / l, top: (E - 12) / a, right: (x + h) / l, bottom: (E + 12) / a, o: k }), fn(o, D, v, x, E, b + "bd", 1.35), Ws(o, H, x, E, b, F));
        }
      }
      let O = r && i === 96 ? 6 : r ? 9 : 7;
      if (Br(o, $, N, O + 3, "#13383d"), Br(o, $, N, O, "#ffba52"), Br(o, $, N, O * 0.44, "white"), r) return { x0: d, y0: f, span: i, targets: p };
    }
    chunk(t, r) {
      let i = this.tileScale, n = i + ":" + t + ":" + r;
      if (this.tiles.has(n)) {
        let d = this.tiles.get(n);
        return this.tiles.delete(n), this.tiles.set(n, d), d;
      }
      let o = U0((Wr + 4) * i, (Wr + 4) * i), s = o.getContext("2d", { alpha: false });
      s.scale(i, i);
      let l = Wr * t - 2, a = Wr * r - 2, c = l / 64 + a / 32, u = a / 32 - l / 64;
      s.fillStyle = "#316476", s.fillRect(0, 0, Wr + 4, Wr + 4);
      for (let d = Math.floor(a / 16) - 2; d <= (a + Wr) / 16 + 2; d++) for (let f = Math.floor(c) - 2; f < c + 34; f++) {
        let y = d - f, g = fi(f, y) - l, M = pi(f, y) - a;
        g < -42 || g > Wr + 44 || (s.save(), s.translate(g, M), Eg(s, this.at(f, y), f, y, this.at), s.restore());
      }
      for (this.tiles.set(n, o), this.usage.tiles += o.width * o.height * 4; this.tiles.size > 1 && this.usage.tiles > this.tileBudget * 1048576; ) {
        let d = this.tiles.keys().next().value, f = this.tiles.get(d);
        this.tiles.delete(d), this.usage.tiles -= f.width * f.height * 4;
      }
      return o;
    }
    unproject(t, r) {
      let i = (t - this.ox) / this.zoom, n = (r - this.oy) / this.zoom;
      return { x: Math.round(i / 64 + n / 32), y: Math.round(n / 32 - i / 64) };
    }
    project(t) {
      let r = Ft(t);
      return { x: fi(r.x, r.y) * this.zoom + this.ox, y: pi(r.x, r.y) * this.zoom + this.oy };
    }
    pick(t, r) {
      let i = (t - this.ox) / this.zoom, n = (r - this.oy) / this.zoom;
      for (let l = this.hits.length - 1; l >= 0; l--) {
        let a = this.hits[l], c = Math.round(i - a.x), u = Math.round(n - a.y), d = a.sp;
        if (!d) {
          if (a.o.parcel ? Math.abs(c) <= 18 && u >= -33 && u <= 7 : a.o.wildlife ? Math.abs(c) <= 21 && u >= -30 && u < 6 : Math.abs(c) < 17 && u >= -58 && u < 6) return a.o;
          continue;
        }
        if (!(c < 0 || u < 0 || c >= d.width || u >= d.height) && d.alpha[u * d.width + c] > 108) return a.o;
      }
      let o = this.unproject(t, r), s = this.g.nav.solid[Ye(o.x, o.y)];
      return this.g.known(s) ? s : null;
    }
    add(t) {
      t.where && this.fx.push({ text: t.text, kind: t.kind, t: 0, ...Ft(t.where) });
    }
    street(t, r) {
      let i = this.g, n = i.byId.get(t.id), o = Ft(n), [s, l] = [[-1, 0], [0, -1], [1, 0], [0, 1]][r], a = this.windows ??= /* @__PURE__ */ new Map(), c = a.get(r), u = this.peek ? Math.max(1, Math.min(3, Math.ceil(Math.max(this.w / 760, this.h / 450) * this.dpr))) : 1;
      if (!c || c.dpr !== u || c.enlarged !== !!this.peek) {
        let d = U0(760 * u, 450 * u);
        c = Object.assign(Object.create(this), { windowPass: true, cv: d, c: d.getContext("2d", { alpha: false }), hits: [], fx: [], hover: null, pointer: null, w: 760, h: 450, dpr: u, enlarged: !!this.peek, cam: {}, time: -1 }), a.set(r, c);
      }
      return (c.loc !== t.id + "#" + t.floor || this.time - c.time >= (this.peek ? 0.044 : 0.16)) && (c.loc = t.id + "#" + t.floor, c.time = this.time, c.zoom = (this.peek ? 1.39 : 1.8) / (1 + t.floor * 0.12), c.cam.x = o.x + s * (3.2 + ur(n) * 0.47 + t.floor * 0.34), c.cam.y = o.y + l * (3.2 + fr(n) * 0.47 + t.floor * 0.34), c.draw(0)), c.cv;
    }
    lookout(t) {
      let { c: r, dpr: i, w: n, h: o } = this, s = this.peekDir ?? 3, l = this.street(t, s), a = Math.max(n / l.width, o / l.height), c = l.width * a, u = l.height * a;
      r.setTransform(i, 0, 0, i, 0, 0), r.drawImage(l, (n - c) / 2, (o - u) / 2, c, u);
      let d = r.createRadialGradient(n / 2, o / 2, 0, n / 2, o / 2, Math.max(n, o) * 0.59);
      d.addColorStop(0, "#8ceaff05"), d.addColorStop(0.62, "#0b26311d"), d.addColorStop(1, "#061415ed"), r.fillStyle = d, r.fillRect(0, 0, n, o);
      let f = n > 650 ? [0.18, 0.82] : [0.055, 0.945];
      for (let y of f) {
        let g = n * y;
        zc(r, g - 9, 0, 18, o, 0, "#0b1b20"), zc(r, g - 8, 0, 10, o, 0, "#304246"), zc(r, g - 6, 0, 2, o, 0, "#708689");
      }
      for (let y of [o * 0.165, o * 0.79]) fn(r, 0, y, n, y, "#112025", 13), fn(r, 0, y - 4, n, y - 4, "#655b49", 3);
      r.save(), r.globalAlpha = 0.07;
      for (let y of [0.12, 0.15, 0.73]) fn(r, y * n, 0, y * n - 0.28 * o, o, "#bdf9ff", y === 0.12 ? 36 : 11);
      r.restore();
    }
    draw(t, r = null) {
      let i = this.c, n = this.g, o = n.d, s = n.p, l = this.zoom, a = this.w, c = this.h;
      this.time += t;
      let u = this.time;
      if (o.inside && !this.windowPass) {
        let h = Xe(n);
        if (h) {
          this.fx = [], this.peek ? this.lookout(h) : w8(this, h);
          return;
        }
      }
      let d = 1 - Math.exp(-t * 11);
      this.cam.x += (s.x - this.cam.x) * d, this.cam.y += (s.y - this.cam.y) * d, this.ox = Math.round(a * 0.5 - fi(this.cam.x, this.cam.y) * l), this.oy = Math.round(c * 0.525 - pi(this.cam.x, this.cam.y) * l);
      let f = -this.ox / l, y = f + a / l, g = -this.oy / l, M = g + c / l;
      i.setTransform(this.dpr * l, 0, 0, this.dpr * l, this.ox * this.dpr, this.oy * this.dpr);
      let p = (Math.ceil(a / (Wr * l)) + 1) * (Math.ceil(c / (Wr * l)) + 1), m = this.tileBudget * 1048576 / ((Wr + 4) ** 2 * 4), T = [2, 1.5, 1.25, 1, 0.75, 0.5, 0.25].find((h) => h <= Math.max(1, this.dpr * l + 0.32) && h * h * (p + 2) <= m) || 0.25;
      this.tileScale = T;
      for (let h = Math.floor(g / Wr); h <= Math.floor(M / Wr); h++) for (let x = Math.floor(f / Wr); x <= Math.floor(y / Wr); x++) i.drawImage(this.chunk(x, h), x * Wr - 2, h * Wr - 2, Wr + 4, Wr + 4);
      for (let h = 0; h < 210; h++) {
        let x = Math.floor(s.x / 12) * 12 + h * 17 % 41 - 14, E = Math.floor(s.y / 12) * 12 + h * 13 % 37 - 13;
        if (this.at(x, E) !== "sea") continue;
        let j = fi(x, E) + Math.sin(u * 0.45 + h) * 8, w = pi(x, E) + h % 7;
        fn(i, j, w, j + 7 + Math.sin(u + h) * 6, w - 1, "rgba(225,255,238," + (0.24 + 0.21 * Math.sin(1.6 * u + h)) + ")", 1.5);
      }
      if (n.d.showNoise && Gp(i, n, fi, pi), o.cityVersion && wg(n, i, f, y, g, M), !this.windowPass && s.path?.length) {
        let h = 0;
        for (let x of s.path) {
          if (!n.known(x)) break;
          let E = fi(x.x, x.y), j = pi(x.x, x.y);
          Br(i, E, j, 4, "#25352a80"), Br(i, E, j, h++ % 3 === Math.floor(u * 6) % 3 ? 3.6 : 2.6, "#f8e19c"), x === s.path.at(-1) && G0(i, E, j, 18, 9, "#ffc16477", "#fff1b5", 2);
        }
      }
      let A = [], S = [], V = [], $ = [], N = (h, x, E, j = 0, w) => {
        if (!n.known(h)) return;
        let { x: Y, y: U } = Ft(h), q = fi(Y, U), B = pi(Y, U);
        q < f - 170 || q > y + 170 || B < g - 85 || B > M + 248 || A.push({ o: h, x: q, y: B, depth: B + (ur(h) + fr(h) - 2) * 6, kind: x, action: E, seed: j, id: w });
      }, O = gc(n);
      O && !this.windowPass && N(O, "peer", "");
      for (let h of n.all) h.indoorId || N(h, h.kind === "survivor" ? "survivor" : "", h.working ? "work" : "", h.seed);
      if (o.drops?.length && !this.windowPass) {
        let h = /* @__PURE__ */ new Set();
        for (let x of Di(n)) {
          let E = Ye(x.x, x.y);
          h.has(E) || (h.add(E), N(x, "parcel", ""));
        }
      }
      for (let h of n.people) if (h !== n.controlId) {
        let x = o.workers[h];
        if (!x) continue;
        N(x, h === "yan" ? "medic" : "worker", x.working || o.lesson?.id === h ? "work" : "", h.charCodeAt(0), h);
      }
      for (let h of o.enemies) N(h, "zombie", h.stun > 0 ? "hurt" : "", h.seed);
      if (n.trial) for (let h of n.trial.runners) N(h, "runner", "", h.seed);
      for (let h of o.wildlife?.animals || []) N(h, "animal", "", h.seed);
      this.windowPass || N(s, "player", n.actionPose || (n.work || s.working || o.lesson?.id === n.controlId ? "work" : ""), 0, n.controlId), A.sort((h, x) => h.depth - x.depth);
      let R = r ? null : this.hover, F = fi(s.x, s.y), W = pi(s.x, s.y);
      if (r) {
        let h = Math.round(s.x), x = Math.round(s.y);
        for (let E = h - 9; E <= h + 9; E++) for (let j = x - 9; j <= x + 9; j++) n.nav.free(E, j) && G0(i, fi(E, j), pi(E, j), 32, 16, "#113f3740", "#f1ffdb55", 0.8);
      }
      this.windowPass || (i.save(), i.translate(F, W), i.scale(1, 0.5), Br(i, 0, 0, 18, "#ffcc5c50"), i.beginPath(), i.arc(0, 0, 17, 0, g3), i.strokeStyle = "#ffe792", i.lineWidth = 2.6, i.stroke(), i.restore()), this.hits = [];
      for (let { o: h, x, y: E, kind: j, action: w, seed: Y, id: U } of A) {
        if (j === "parcel") {
          let C = Math.hypot(h.x - s.x, h.y - s.y) <= vn, I = x + (C ? 19 : 0), L = E + (C ? 7 : 0);
          k1(i, I, L, u, C), this.hits.push({ x: I, y: L, o: { parcel: h.id } });
          continue;
        }
        if (j === "animal") {
          A2(i, h, u, x, E, R === h), this.hits.push({ x, y: E, o: h });
          continue;
        }
        if (j) {
          if (U) {
            let I = n.unavailable(U), L = o.lesson?.id === U, z = U === n.controlId, G = z && n.trial ? n.trial.spec.tag : ot(U, n), J = { x, y: E - (z ? 88 : 64), t: G + (I ? " · 失控" : L ? " · 训练" : ""), color: I ? "#ff9277" : z ? "#ffdc86" : "#a6f3d4" };
            L ? J.bar = o.lesson.time / o.lesson.duration : z && n.work && (J.bar = n.work.t / n.work.duration), z ? $.unshift(J) : ($.push(J), this.hits.push({ x, y: E, o: { person: U } }));
          }
          if (j === "player" && g2(i, n, u, x, E)) continue;
          i.save(), i.translate(Math.round(x), Math.round(E) - (h.vault ? Math.sin(Math.PI * h.vault.time / h.vault.span) * 15 : 0));
          let C = j === "player" ? 1.22 : j === "zombie" ? 1.02 : 1.08;
          if (i.scale(C, C), j === "runner") {
            h.state === "turned" ? Io(i, "zombie", h.facing, u, h.moving, "", Y) : ni(i, h.model, h.facing, u + Y % 7, h.moving, "", { body: "shirt", feet: "boots" });
            let I = h.state === "turned" ? "同类" : h.state === "bitten" ? "转化 " + Math.ceil(h.until - n.trial.elapsed) : "幸存者";
            $.push({ x, y: E - 65, t: I, color: h.state === "alive" ? "#ffcf80" : "#8bffd5" }), this.hits.push({ x, y: E, o: h });
          } else if (j === "player" && n.trial?.infected) Io(i, "zombie", h.facing, u, h.moving, w, 41);
          else if (j === "peer") ni(i, h.id || "bo", h.facing ?? 1.2, u, !!h.moving, "", h.outfit), $.push({ x, y: E - 78, t: h.label, color: "#7ae2ff" });
          else if (U) {
            let I = n.personOutfit(U), L = j === "player" && o.fishing && !o.fishing.walking;
            ni(i, U, h.facing ?? 1.2, u, !!h.moving, L ? "" : w, L ? { ...I, main: null, off: null } : I);
          } else j === "survivor" && o.cityVersion && h.npc ? ni(i, h.npc, h.facing ?? 1.2, u + Y % 7, !!h.moving, w, n.personOutfit(h.npc)) : Io(i, j, h.facing ?? 1.2, u + Y % 7, !!h.moving, w, Y);
          i.restore(), j === "survivor" ? (this.hits.push({ x, y: E, o: h }), S.push({ x, y: E - 68, t: G2(n, h), color: "#75ffd2", o: h })) : j === "zombie" && (h.hp < h.maxHp ? S.push({ x, y: E - 52, bar: h.hp / h.maxHp, color: "#ff816a", width: 32, enemy: true }) : Se(h, s) < 5.5 && S.push({ x, y: E - 52, t: "!", color: "#ff8c70", o: h }), this.hits.push({ x, y: E, o: h }));
          continue;
        }
        let q = v3(h, this.dpr * l > 0.98 ? 2 : 1), B = h.base ? Ge.shelter : Ge[h.kind], _ = x - q.u, Q = E - q.v, K = !this.windowPass && E > W && E - W < q.lift && Math.abs(F - x) < q.u && [10, 25, 40].some((C) => {
          let I = Math.floor(W - Q - C);
          return I >= 0 && I < q.height && q.alpha[I * q.width + Math.floor(F - _)] > 95;
        });
        if ((R === h || h.id === n.work?.id || h.id === n.follow?.id) && (Zr(h, (C, I) => G0(i, fi(C, I), pi(C, I), 31, 15, "#fdcb602e", "#ffd274", 1.4)), i.shadowBlur = 9, i.shadowColor = "#ffe0a5"), h.plan ? i.globalAlpha = 0.5 : K ? i.globalAlpha = 0.33 : n.d.gone[h.id] && (i.globalAlpha = 0.74), B && h.hp <= 0 && (i.filter = "grayscale(80%) brightness(70%)"), i.drawImage(q.pic, _, Q, q.width, q.height), i.shadowBlur = 0, !h.collapsed && !h.plan && (h.kind === "farm" || h.kind === "pen") && C2(i, n, h, u, x, E), i.globalAlpha = 1, i.filter !== "none" && (i.filter = "none"), h.plan) {
          for (let C = -24; C <= 24; C += 16) fn(i, x + C, E + 4, x + C, E - 42, "#e8b56a", 3);
          for (let C = 0; C <= 36; C += 18) fn(i, x - 24, E - C, x + 24, E - C, "#ffdf96", 2);
        }
        this.hits.push({ x: _, y: Q, sp: q, o: h });
        let Z = o.manualJob?.id === h.id ? o.manualJob : o.entryWork?.id === h.id ? o.entryWork : null, P = Z || B && o.crews?.find((C) => C.id === h.id);
        if (P) {
          let C = Math.floor(P.progress * 100) + "%", I = Z ? Z.working ? Z.label + " · " + (Z.onSite || 1) + " 人" : "前往工地" : P.status + (P.working ? " · " + P.working + " 人" : "");
          S.push({ x, y: E - q.lift - 22, t: I + " · " + C, color: P.working ? "#8af1c8" : "#ffcf77", bar: P.progress, width: 96 });
        } else B && (h.plan || h.hp < Pt(h.kind, h.level) * 0.75) && S.push({ x, y: E - q.lift - 17, o: h, t: h.plan ? "施工 " + Math.floor(h.progress / B[4] * 100) + "%" : h.hp <= 0 ? "待维修" : "", color: h.plan ? "#ffe3a3" : "#ffae78", bar: h.plan ? h.progress / B[4] : h.hp / Pt(h.kind, h.level) });
        if (!n.trial) {
          if (!P && h.collapsed) S.push({ x, y: E - q.lift - 16, t: "废墟", color: "#fca17c", o: h });
          else if (!P && o.sandbox && Qr(h) && (!Ge[h.kind] || h.base) && Se(s, h) < 11) {
            let C = n.d.society?.homes?.[h.id], I = h.base ? "我的家" : Mt(h) + " · " + (C === "merchant" ? "换物据点" : C ? "有住户" : (h.floors || 1) + " 层"), L = o.thresholds?.[h.id], z = L && L.hp <= L.max * 0.3;
            S.push({ x, y: E - q.lift - 14, t: I + (z ? " · 危房" : ""), color: z ? "#ff8d71" : h.base ? "#85f7ca" : "#ffdc90", o: h });
          }
          if (h.kind === "file" && S.push({ x, y: E - 44, t: "档案 " + (h.doc + 1), color: "#86e6ff", o: h }), h.kind === "boat" && S.push({ x, y: E - q.lift - 16, t: "应急船", color: "#ffdc89", o: h }), h.kind === "crate" && Ve(s, h) < 3 && S.push({ x, y: E - q.lift - 14, t: "补给", color: "#ffdc89", o: h }), B && !h.collapsed && !h.plan && n.active(h) && ((h.base || ["shelter", "lamp", "radio", "kitchen", "clinic"].includes(h.kind)) && V.push({ x, y: E - 23, r: h.kind === "lamp" ? 170 : h.kind === "shelter" ? 122 : 66 }), h.kind === "kitchen" || h.kind === "shelter")) for (let C = 0; C < 6; C++) {
            let I = (u * 0.29 + C / 6) % 1;
            Br(i, x - 13 + I * 26 + 3 * Math.sin(I * 8), E - q.lift + 16 - I * 48, 3 + I * 8, "rgba(238,230,193," + (0.36 - I * 0.36) + ")");
          }
        }
      }
      let H = bu(Math.abs(n.hour - 12.5) - 4.2, 0, 3.6) / 3.6;
      if (H > 0) {
        i.fillStyle = "rgba(8,22,57," + 0.53 * H + ")", i.fillRect(f, g, y - f, M - g), i.globalCompositeOperation = "lighter", Cg(i, F, W - 16, 145, "180,210,184", H * 0.26);
        for (let h of V) Cg(i, h.x, h.y, h.r, "246,163,58", H * 0.48);
        i.globalCompositeOperation = "source-over";
      }
      if (o.fishing && !this.windowPass && Km(i, n, u, fi, pi), o.cityVersion && (i.save(), i.setTransform(this.dpr, 0, 0, this.dpr, 0, 0), Ym(i, n, u, a, c), i.restore()), this.windowPass && !this.peek) return;
      let D = S.filter((h) => h.enemy);
      for (let h of S) h.o && !h.bar && h.t && h.t !== "!" && D.some((x) => Math.abs(x.x - h.x) < 40 && Math.abs(x.y - h.y) < 16) && (h.y -= 24);
      for (let h of $) {
        let x = h.y;
        for (; S.some((E) => (E.t || E.enemy) && Math.abs(E.y - h.y) < 30 && Math.abs(E.x - h.x) < ((E.t?.length || 2) + h.t.length) * 6 + 18); ) h.y -= 31;
        x !== h.y && fn(i, h.x, h.y + 10, h.x, x + 8, "#bcecdc88", 1.3), S.push(h);
      }
      let v = !this.windowPass && !n.trial && (a < 820 || l < 1), b = v ? Yh(this).rects.slice() : [], k = bu(12 * l, 12, 16);
      for (let h of S) {
        if (v && h.t && h.bar === void 0 && h.t !== "!") {
          let x = h.x * l + this.ox, E = h.y * l + this.oy;
          if (x < 0 || x > a || E < -10 || E > c + 6) continue;
          i.save(), i.setTransform(this.dpr, 0, 0, this.dpr, 0, 0), i.font = "bold " + k + "px " + Z0;
          let j = i.measureText(h.t).width / 2 + 10, w = bu(x, j + 3, a - j - 3), Y = [0, -26, 26, -52, 52].map((U) => E + U).find((U) => U > 12 && U < c - 12 && !b.some((q) => Math.abs(q.x - w) < j + q.r && Math.abs(q.y - U) < 13 + q.v));
          Y != null && ((Math.abs(w - x) > 10 || Math.abs(Y - E) > 15) && fn(i, x, E, w, Y, "#f4f2d699", 1), Ws(i, h.t, Math.round(w), Math.round(Y), h.color, k), b.push({ x: w, y: Y, r: j, v: 12 })), i.restore();
          continue;
        }
        if (h.t && Ws(i, h.t, h.x, h.y + (h.bar === void 0 ? 2 * Math.sin(u * 2 + h.x) : 0), h.color, 12), h.bar !== void 0) {
          let x = h.y + (h.t ? 12 : 0), E = h.width || 46, j = E > 60 ? 7 : 5;
          zc(i, h.x - E / 2, x, E, j, 3, "#102528ee"), h.bar > 0 && zc(i, h.x - E / 2 + 1, x + 1, (E - 2) * Math.min(1, h.bar), j - 2, 2, h.color);
        }
      }
      if (!this.windowPass) {
        if (r) {
          let h = n.blocked(r), x = h ? "#ff8063" : "#80ffc0", E = v3(r), j = Ft(r), w = fi(j.x, j.y), Y = pi(j.x, j.y);
          Zr(r, (U, q) => G0(i, fi(U, q), pi(U, q), 32, 16, x + "80", x, 2)), i.globalAlpha = 0.76, i.drawImage(E.pic, w - E.u, Y - E.v, E.width, E.height), i.globalAlpha = 1, Ws(i, h || "可建造 · " + Mt(r), w, Y - E.lift - 15, x);
        } else {
          let h = W - 69 + 2 * Math.sin(3 * u);
          i.beginPath(), i.moveTo(F - 7, h), i.lineTo(F + 7, h), i.lineTo(F, h + 8), i.closePath(), i.fillStyle = "#ffcc62", i.fill(), i.strokeStyle = "#413020", i.lineWidth = 1.5, i.stroke();
        }
        for (let h of o.fx) if (!h.room) {
          let x = fi(h.x, h.y), E = pi(h.x, h.y) - 27, j = fi(h.tx, h.ty), w = pi(h.tx, h.ty) - 24, Y = h.time / h.duration;
          if (i.save(), i.globalAlpha = Math.min(1, Y * 2), h.ranged) Y > 0.52 && (fn(i, x, E, j, w, h.miss ? "#cecbb5a0" : "#ffc355a0", 5), fn(i, x, E, j, w, "#fff9d8", 1.35), Br(i, x, E, 4.5, "#ffe27d"));
          else {
            let U = Math.atan2(w - E, j - x);
            i.beginPath(), i.arc(x, E, 23 + (1 - Y) * 12, U - 0.85, U + 0.85), i.lineWidth = 3, i.strokeStyle = "#fff5c9", i.stroke();
          }
          if (!h.miss) for (let U = 0; U < 6; U++) {
            let q = U * Math.PI / 3, B = Math.cos(q), _ = Math.sin(q);
            fn(i, j + B * 4, w + _ * 4, j + B * (5 + 14 * (1 - Y)), w + _ * (5 + 14 * (1 - Y)), "#ffbd6d", 2);
          }
          Ws(i, h.text, j, w - 35 - (1 - Y) * 26, h.critical ? "#ff946d" : "#ffefae", 15), i.restore();
        }
        for (let h of this.fx) {
          h.t += t;
          let x = fi(h.x, h.y), E = pi(h.x, h.y);
          i.globalAlpha = Math.min(1, (1.4 - h.t) * 2), h.kind === "pulse" ? (i.save(), i.translate(x, E), i.scale(1, 0.5), i.strokeStyle = "#efeed9", i.lineWidth = 3, i.globalAlpha = Math.max(0, 1 - h.t * 2.7), i.beginPath(), i.arc(0, 0, 15 + Math.min(1, h.t * 3) * 90, 0, g3), i.stroke(), i.restore()) : h.text && Ws(i, h.text, x, E - 47 - h.t * 36, h.kind === "hurt" ? "#ff8973" : "#ffe2a3"), i.globalAlpha = 1;
        }
        this.fx = this.fx.filter((h) => h.t < 1.35), i.setTransform(this.dpr, 0, 0, this.dpr, 0, 0), n.flash > 0 && (i.fillStyle = "rgba(212,52,38," + n.flash * 0.38 + ")", i.fillRect(0, 0, a, c));
      }
    }
  };
  function w3(e) {
    let t = e?._roads?.[0];
    return t === "A" || e?._buildings?.[0] === "A" ? '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors · ODbL</a>' : t === "B" || t === "T" ? '<a href="https://www.census.gov/geographies/mapping-files/time-series/geo/tiger-line-file.html" target="_blank" rel="noopener noreferrer">U.S. Census Bureau · TIGER</a>' : "";
  }
  function gu(e, t) {
    let r = e.querySelector(".geoCredit"), i = w3(t);
    if (!i) {
      r?.remove();
      return;
    }
    let n = r || document.createElement("div");
    n.className = "geoCredit", n.innerHTML = i, r || e.append(n);
  }
  function jg({ show: e, cmd: t }) {
    let r = "";
    for (let [i, n] of Object.entries(Ds)) {
      let o = z0(i);
      r += '<section class="portEntry ' + i + '"><small>' + n.tag + "　/　" + n.seconds + " 秒" + (o ? "　·　最高 " + o + " 分" : "") + "</small><h3>" + n.name + "</h3><b>" + n.goal + "</b><p>" + n.detail + "</p>" + t("trial:" + i, "选择街区") + "</section>";
    }
    e("港区挑战", '<div class="portEntries">' + r + "</div><p>挑战只保存本机最高分，独立于单机和联机存档。按住空格行动，按 E 用特殊能力。也可以点击目标追赶，点击地面移动。</p>", "雾港　/　平行故事", "portSelect");
  }
  function _g(e, t, r) {
    let i = document.createElement("section"), n = Ds[e];
    i.id = "portRun", i.setAttribute("aria-label", n.name);
    let o = dt[t.region];
    i.innerHTML = '<canvas tabindex="0" aria-label="挑战街区"></canvas><div class="portTop"><div class="portCard"><small></small><strong></strong><div class="portTrack"><i></i></div><span></span></div><div class="portCard portCounter"><strong></strong><span></span></div><button data-op="pause">暂停</button><button data-op="exit">离开</button></div><div class="portTip"></div><button class="portPointer" aria-label="追踪最近目标"><b>➤</b><span></span></button><div class="portKeys"><span>WASD 移动　Shift 跑步　空格 ' + n.action + "　E " + n.bonus + '</span><button data-op="bonus"></button><button data-op="hit">' + n.action + '</button></div><div class="portMask"><div class="portCard"><small></small><h2></h2><p></p><button data-op="resume"></button> <button data-op="back">回首页</button></div></div>';
    let s = document.getElementById("world"), l = s.inert;
    s.inert = true, document.body.append(i), gu(i, t.zoning);
    let a = (U) => i.querySelector(U), c = a("canvas"), u = a(".portMask"), d = a(".portCounter strong"), f = a(".portTip"), y = a(".portPointer"), g = a(".portCard"), M = g.querySelector("span"), p = a(".portTrack i"), m = g.querySelector("strong"), T = a(".portCounter span"), A = a("[data-op=bonus]"), S = a("[data-op=resume]"), V = new AbortController(), $ = (U, q, B) => U.addEventListener(q, B, { signal: V.signal });
    g.querySelector("small").textContent = (o ? o.name + " · " + o.district : "雾港") + "　/　" + n.tag;
    let N = /* @__PURE__ */ new Set(), O, R, F = false, W = 0, H = false, D = 0, v = false, b = (U, q) => {
      U.textContent !== q && (U.textContent = q);
    };
    function k(U) {
      H = false, F = false, N.clear(), v = U === "exit", u.hidden = false;
      let q = U === "end", B = U === "start", _ = q ? bg(O) : z0(e);
      b(a(".portMask small"), n.tag + "　·　" + (_ ? "最佳 " + _ + " 分" : "首次挑战")), b(a(".portMask h2"), q ? O.won ? "挑战成功" : O.g.hp <= 0 ? "街区失守" : "时间到了" : B ? n.name : v ? "离开本次挑战？" : "已暂停"), b(a(".portMask p"), q ? "本轮 " + O.score + " 分　·　" + (O.infected ? "转化 " + O.converted + " 人" : "击退 " + O.g.d.repelled + " 名丧尸") + "　·　用时 " + (n.seconds - Math.ceil(O.left)) + "\u00a0秒" : B ? n.goal + "。" + n.detail + " 点金色方向标可追踪目标，按住空格或屏幕按钮行动。" : v ? "本轮进度不会保留，求生存档不受影响。" : n.goal + "。点地面移动，点人物追踪，按 E " + n.bonus + "。"), b(S, q ? "再来一局" : B ? "开始挑战" : "继续"), S.focus({ preventScroll: true });
    }
    function h() {
      O = new $0(e, t), R = new qc(c, O.g), R.zoom = Math.min(1.1, Math.max(0.66, innerWidth / 1040)), R.draw(0), j(), k("start");
    }
    function x() {
      O.done && h(), u.hidden = true, W = performance.now(), H = true, c.focus({ preventScroll: true });
    }
    function E() {
      V.abort(), cancelAnimationFrame(D), i.remove(), s.inert = l, r();
    }
    function j() {
      let U = O.g;
      b(d, Math.floor(Math.ceil(O.left) / 60) + ":" + String(Math.ceil(O.left) % 60).padStart(2, "0")), b(T, O.score + " 分"), b(m, O.infected ? "转化 " + O.converted + " / 6" : "第 " + O.wave + " / 5 波　剩 " + U.d.enemies.length), b(M, (O.infected ? "疾行 " + (O.rush > 0 ? "加速中" : O.cool > 0 ? Math.ceil(O.cool) + " 秒" : "就绪") : "生命 " + Math.ceil(U.hp) + "　弹药 " + U.d.kit.ammo) + "　体力 " + Math.floor(U.d.stamina)), p.style.width = (O.infected ? O.converted / 6 * 100 : U.hp) + "%", b(A, O.cool > 0 ? Math.ceil(O.cool) + " 秒" : n.bonus + (O.infected ? "" : " ×" + O.meds)), A.disabled = O.cool > 0 || !O.infected && !O.meds, b(f, O.notice);
      let q = O.mark;
      if (y.hidden = !q, !q) return;
      let B = R.project(q), _ = R.project(U.p), Q = Math.atan2(B.y - _.y, B.x - _.x), K = Math.max(42, Math.min(R.w * 0.33, R.h * 0.24, Math.hypot(B.x - _.x, B.y - _.y) + 50)), Z = R.h <= 555 && R.w > R.h, P = Z ? R.h - 93 : R.h * 0.82 - 74, C = Z ? 108 : Math.min(148, R.h * 0.29);
      y.style.left = Math.max(44, Math.min(R.w - 44, _.x + Math.cos(Q) * K)) + "px", y.style.top = Math.max(C, Math.min(P, _.y + Math.sin(Q) * K)) + "px", y.querySelector("b").style.transform = "rotate(" + Q + "rad)", b(y.querySelector("span"), Math.ceil(Se(U.p, q)) + " 格"), y.hidden = Se(U.p, q) < 3.2;
    }
    function w(U) {
      let q = Math.min(1, Math.max(0, (U - W) / 1e3));
      if (W = U, H) {
        let B = (Q, K) => Number(N.has(Q) || N.has(K)), _ = { x: B("KeyD", "ArrowRight") - B("KeyA", "ArrowLeft"), y: B("KeyS", "ArrowDown") - B("KeyW", "ArrowUp"), run: B("ShiftLeft", "ShiftRight"), attack: F || N.has("Space") };
        for (let Q = q; Q > 1e-6 && !O.done; Q -= 1 / 30) O.step(Math.min(Q, 1 / 30), _);
        for (let Q of O.g.pending.splice(0)) Q.where && R.add(Q), Q.kind === "quiet" && Q.text && O.elapsed >= O.hideAt && O.message(Q.text, 1);
        R.draw(q), j(), O.done && k("end");
      }
      D = requestAnimationFrame(w);
    }
    $(window, "resize", () => {
      R.resize(), R.zoom = Math.min(1.1, Math.max(0.66, R.w / 1040)), R.draw(0), j();
    }), $(window, "blur", () => {
      H && k("pause");
    }), $(document, "visibilitychange", () => {
      document.hidden && H && k("pause");
    }), $(window, "keydown", (U) => {
      if (!(U.ctrlKey || U.altKey || U.metaKey)) {
        if (["Escape", "KeyP"].includes(U.code)) {
          U.preventDefault(), !U.repeat && !O.done && (H ? k("pause") : x());
          return;
        }
        H && (U.code === "KeyE" && !U.repeat && O.bonus(), (U.code === "Space" || U.code.startsWith("Arrow")) && U.preventDefault(), N.add(U.code));
      }
    }), $(window, "keyup", (U) => N.delete(U.code)), $(c, "pointerdown", (U) => {
      if (!H || U.button !== 0) return;
      let q = R.pick(U.clientX, U.clientY), B = O.units.filter((_) => {
        let Q = R.project(_);
        return Math.hypot(Q.x - U.clientX, Q.y - U.clientY - 21 * R.zoom) < 30 * R.zoom;
      });
      O.moveTo(R.unproject(U.clientX, U.clientY), O.units.includes(q) ? q : B[0]);
    }), $(y, "click", () => {
      H && O.mark && O.moveTo(null, O.mark);
    });
    let Y = a("[data-op=hit]");
    $(Y, "pointerdown", (U) => {
      H && (F = true, Y.setPointerCapture(U.pointerId), O.attack());
    });
    for (let U of ["pointerup", "lostpointercapture", "pointercancel"]) $(Y, U, () => F = false);
    $(i, "click", (U) => {
      let q = U.target.closest("button")?.dataset.op;
      if (q === "back") return E();
      if (q === "resume") return x();
      H && ((q === "pause" || q === "exit") && k(q), q === "bonus" && O.bonus(), q === "hit" && !U.detail && O.attack());
    });
    try {
      h(), D = requestAnimationFrame(w);
    } catch (U) {
      throw E(), U;
    }
  }
  var vu = /* @__PURE__ */ new WeakMap(), Bs = (e) => vu.has(e);
  function k3(e) {
    try {
      return window.localStorage.getItem(e);
    } catch {
      return;
    }
  }
  function SE(e) {
    let t = document.createElement("dialog");
    return t.setAttribute("aria-label", "恢复离线进度"), t.style.cssText = "width:min(365px,90vw);padding:22px", t.innerHTML = '<small style="color:var(--teal)">雾港 · 生存日志</small><h3>' + (e ? "回顾角色的求生经历" : "更新街区近况") + '</h3><progress aria-label="恢复进度" style="width:100%;accent-color:var(--teal)"></progress><p style="margin-bottom:0"></p>', t.oncancel = (r) => r.preventDefault(), document.body.append(t), t.showModal(), t;
  }
  function Lg() {
    if (document.hidden) return new Promise((e) => {
      function t() {
        document.hidden || (document.removeEventListener("visibilitychange", t), e());
      }
      document.addEventListener("visibilitychange", t);
    });
  }
  function Pg(e, { active: t, stale: r, finish: i, fail: n }) {
    let o = vu.get(e);
    if (o) return o.wake = Math.max(o.wake ?? 0, Date.now()), o.task;
    let s = e.def.saveKey + ":0", l = k3(s), a = performance.now(), c = { wake: Date.now() };
    vu.set(e, c);
    let u;
    function d() {
      u?.close(), u?.remove(), u = null, vu.delete(e);
    }
    function f(p) {
      !t() || performance.now() - a < 120 || (u ??= SE(e.d.autoSurvive), u.querySelector("progress").value = p, u.querySelector("p").textContent = "第 " + e.day + " 天 · 已恢复 " + Math.floor(p * 100) + "%");
    }
    let y = globalThis.navigator?.locks;
    function g(p) {
      let m = (T) => t() ? !T || l !== k3(s) ? (r(), false) : (p?.(), true) : false;
      return y ? y.request("fog-harbor:resume:" + s, { ifAvailable: true }, m) : m(true);
    }
    async function M() {
      try {
        if (!await g()) return;
        let p = e.d, m = p.awayLog.slice(), T = !!(p.awayClock && !p.hostReceipt && m[0]?.watch && m[0].auto === p.autoSurvive && m[0].to === p.awayAt), A = T ? m[0] : null, S = 0;
        do {
          let V = c.wake;
          c.wake = null;
          let $ = await ec(e, { now: V, onProgress: f, cancelled: () => !t(), yieldControl: Lg });
          if (!t() || ($ && (A = pf(A, $, T), S++), document.hidden && await Lg(), !t())) return;
          if (l !== k3(s)) return r();
          if (c.wake !== null && !p.dead) continue;
          let N = false;
          if (!await g(() => {
            c.wake !== null && !p.dead || ((S > 1 || T && S) && (p.awayLog = [A, ...m.slice(T ? 1 : 0)].slice(0, 12)), N = true, d(), i(S ? A : null));
          }) || N) return;
        } while (c.wake !== null);
      } catch (p) {
        t() && (d(), n(p));
      } finally {
        vu.get(e) === c && d();
      }
    }
    return c.task = M(), c.task;
  }
