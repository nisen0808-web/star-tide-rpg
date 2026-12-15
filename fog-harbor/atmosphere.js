  var Fs = Math.PI * 2, Rc = (e, t) => e - Math.floor(e / t) * t, R0 = Array.from({ length: 252 }, (e, t) => [Bo(225, t), Bo(913, t), Bo(541, t), Bo(307, t)]);
  function RS(e, t, r, i, n, o) {
    for (let s = 0; s < 2; s++) {
      e.strokeStyle = s ? "#c6edff9e" : "#b0e4fa65", e.lineWidth = s ? 1.35 : 0.9, e.beginPath();
      for (let l = s; l < n; l += 2) {
        let [a, c, u] = R0[l], d = (o ? 530 : 345) * (1 + u * 0.36 + s * 0.28), f = o ? 0.34 : 0.17, y = (o ? 11 : 6) + s * 3 + u * 5, g = Rc(a * r - t * d * f, r + 20), M = Rc(c * i + t * d, i + 30) - 22;
        e.moveTo(g, M), e.lineTo(g - y * f, M + y);
      }
      e.stroke();
    }
    e.strokeStyle = "#d4f4ff76", e.lineWidth = 1, e.beginPath();
    for (let s = 0; s < n / 5; s++) {
      let [l, a, c] = R0[s], u = Rc(t * 1.8 + c, 1);
      if (u > 0.32) continue;
      let d = Rc(l * r + Math.floor(t * 1.8 + c) * 71, r), f = a * i, y = 1 + u * 19;
      e.moveTo(d + y, f), e.ellipse(d, f, y, y * 0.46, 0, 0, Fs);
    }
    e.stroke();
  }
  function _9(e, t, r, i, n, o, s) {
    let l = o ? ["#cde9f0a6", "#f4fdffd5", "#ffffffea"] : s ? ["#ffb4b5c4", "#ffc5cdeb", "#fff1e4db"] : ["#da7537e2", "#ffc16deb", "#e98c49ef"];
    for (let a = 0; a < 3; a++) {
      e.fillStyle = l[a], e.beginPath();
      for (let c = a; c < n; c += 3) {
        let [u, d, f, y] = R0[c], g = y * Fs + t * (0.8 + f), M = 10 + 20 * y + 7 * a, p = Rc(u * r + t * M + Math.cos(g) * 14, r + 16) - 8, m = Rc(d * i + t * (12 + 25 * f + 6 * a) + Math.sin(g) * 5, i + 16) - 8, T = 0.85 + 0.34 * a + f * 0.9;
        o ? (e.moveTo(p + T, m), e.arc(p, m, T, 0, Fs)) : (e.moveTo(p, m), e.ellipse(p, m, T * 1.85, T * (0.3 + 0.46 * Math.abs(Math.cos(g))), g, 0, Fs));
      }
      e.fill();
    }
  }
  function jS(e, t, r, i) {
    for (let n = 0; n < 4; n++) {
      let o = r * (0.2 + 0.23 * n + 0.18 * Math.sin(t * 0.17 + n)), s = i * (0.19 + 0.2 * n), l = Math.max(r, i) * 0.49, a = e.createRadialGradient(o, s, 0, o, s, l);
      a.addColorStop(0, "#dcecef32"), a.addColorStop(1, "#dcecef00"), e.fillStyle = a, e.fillRect(o - l, s - l, 2 * l, 2 * l);
    }
  }
  function Ym(e, t, r, i, n) {
    let o = t.d.cityVersion && t.d.climate;
    if (!o || !i || !n) return;
    let s = o.weather, l = s.endsWith("雨"), a = s.endsWith("雪"), c = s === "雾", u = Math.min(R0.length, Math.max(72, Math.round(i * n / 5100))), d = dt[o.region]?.city, f = (d === "tokyo" || d === "osaka") && (o.month === 3 || o.month === 4), y = o.season === "秋" && !["la", "coastaldesert", "desert", "hotmonsoon", "monsoon"].includes(Uu(o.region));
    e.save();
    let g = l ? s === "暴雨" ? "#13384c3d" : "#2d58681f" : a ? "#b2def123" : c ? "#bdcfd520" : s === "多云" ? "#47597116" : t.night ? "" : o.temp < 6 ? "#91bdcb16" : o.temp >= 28 ? "#ffb24813" : "";
    g && (e.fillStyle = g, e.fillRect(0, 0, i, n)), l ? RS(e, r, i, n, s === "暴雨" ? u : u * 0.5, s === "暴雨") : a ? _9(e, r, i, n, s === "大雪" ? u * 0.8 : u * 0.36, true, false) : c ? jS(e, r, i, n) : (f || y) && _9(e, r, i, n, u * 0.085, false, f), e.restore();
  }
  function Km(e, t, r, i, n) {
    let o = t.d.cityVersion && t.d.fishing;
    if (!o || o.walking || t.d.inside) return;
    let s = t.p, l = i(s.x, s.y), a = n(s.x, s.y), c = Math.sign(i(o.water.x, o.water.y) - l) || 1, u = Math.max(0, (o.progress - 0.8) * 5), d = i(o.water.x, o.water.y) + Math.cos(r * 2.2) * 2, f = n(o.water.x, o.water.y) + Math.sin(r * 4) * 1.3 + u * Math.sin(r * 14) * 2.5, y = o.afloat ? Math.sin(r * 3) * 0.85 + 8 : 0, g = l + c * 7.5, M = a - 21.5 + y, p = l + c * 30, m = a - 48 + Math.sin(r * 2) * 1.2 + u * 5 + y;
    e.save(), e.lineCap = "round", e.lineJoin = "round", u > 0 && o.roll < o.zombie && (e.save(), e.translate(d, f), e.beginPath(), e.rect(-30, -54, 60, 54), e.clip(), e.translate(0, 48 - 28 * Math.sin(u * Math.PI)), Io(e, "zombie", c < 0 ? 0 : Math.PI, r, true, "", Math.floor(o.roll * 1e6)), e.restore());
    for (let T = 0; T < 2; T++) {
      let A = (r * 0.82 + 0.5 * T) % 1, S = 3 + A * (11 + 6 * u);
      e.lineWidth = 1.25, e.strokeStyle = "rgba(194,250,246," + (0.92 - A * 0.9) + ")", e.beginPath(), e.ellipse(d, f, S, S * 0.48, 0, 0, Fs), e.stroke();
    }
    e.beginPath(), e.moveTo(g, M), e.quadraticCurveTo(l + c * 22, m - 2, p, m), e.strokeStyle = "#2b211e", e.lineWidth = 3.2, e.stroke(), e.strokeStyle = "#f1bc72", e.lineWidth = 1.45, e.stroke(), e.beginPath(), e.moveTo(g, M), e.lineTo(g + c * 4, M - 7), e.lineWidth = 4, e.strokeStyle = "#2b211e", e.stroke(), e.strokeStyle = "#b96f39", e.lineWidth = 1.9, e.stroke(), e.fillStyle = "#b5ced3", e.strokeStyle = "#22363e", e.lineWidth = 1.2, e.beginPath(), e.arc(g + c * 4.8, M - 3, 2.15, 0, Fs), e.fill(), e.stroke(), e.strokeStyle = "#ecfdedce", e.lineWidth = 1, e.beginPath(), e.moveTo(p, m), e.quadraticCurveTo(p + c * 7, m + (f - m) * 0.7, d, f - 3), e.stroke(), e.fillStyle = "#fff7ca", e.strokeStyle = "#4f3025", e.lineWidth = 1.3, e.beginPath(), e.ellipse(d, f - 2, 3.1, 4, 0, 0, Fs), e.fill(), e.stroke(), e.fillStyle = "#f05d3d", e.beginPath(), e.arc(d, f - 2, 2.8, Math.PI, Fs), e.fill(), e.restore();
  }
  var j0 = [[1, 0], [0, 1], [-1, 0], [0, -1]], uu = 7, P9 = 8, $a = (e, t, r) => en(t, r) && e.terrain[Ye(t, r)] === "sea" && !e.nav.solid[Ye(t, r)], jc = (e) => Math.round(e * 100) + "%";
  function _c(e, t = false) {
    let r = e.d.cityVersion && e.d.climate;
    return r ? t && Ud(r) ? "开局天气" : (t ? r.weather.slice(-1) : r.season + " · " + r.weather) + " " + r.temp + (t ? "°" : "°C") : "";
  }
  function L9(e, t) {
    let r = e.endsWith("雪"), i = e.endsWith("雨"), n = e === "暴雨" || e === "大雪", o = '<circle fill="#ffcf78" cx="28" cy="23" r="14"/><path stroke="#ffd992" stroke-width="3" d="M28 2v3m0 36v3M7 23h3m36 0h3M13 8l2 2m26 26 2 2m0-30-2 2M15 36l-2 2"/>', s = '<path fill="#ffeab4" d="M35 8a16 16 0 1 0 8 25A18 18 0 0 1 35 8"/><path fill="#fff8d3" d="m48 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/>', l = '<path fill="' + (n ? "#89a4be" : "#d2e6e6") + '" stroke="#426372" stroke-width="1.3" d="M17 40C4 40 6 22 17 22c4-14 24-15 28 1 14-2 16 17 3 17Z"/><path stroke-width="3" d="M22 22q10-13 19 1" stroke="#fffcdb" fill="none"/>', a = r ? '<path d="M23 45v10m-5-5h10m13-5v10m-5-5h10" stroke="#c6ffff" stroke-width="3"/>' : i ? '<path stroke="#74d3ed" stroke-width="3.5" d="M22 46l-4 8m17-8-4 8m17-8-4 8"/>' : e === "雾" ? '<path stroke="#a1c6c9" stroke-width="3" d="M8 44h32m-19 6h33"/>' : "";
    return '<svg viewBox="0 0 64 60" aria-hidden="true" stroke-linecap="round">' + (e === "晴" ? '<g transform="translate(3 5)">' + (t ? s : o) + "</g>" : (e === "多云" ? '<g transform="translate(0 -1) scale(.84)">' + (t ? s : o) + "</g>" : "") + l + a) + "</svg>";
  }
  function _S(e, t) {
    let { show: r, wrap: i, cmd: n } = t, o = e.d.climate, s = Ss(e), l = [1, 2, 3].map((c) => {
      let u = 6 * (Math.floor(o.stamp / 6) + c), d = dc(o, u);
      return "<div><span>" + (Math.floor(u / 24) > Math.floor(o.stamp / 24) ? "明日" : "今日") + " " + String(u % 24).padStart(2, "0") + ":00</span>" + L9(d.weather, u % 24 >= 18 || u % 24 < 6) + "<strong>" + d.weather + " " + d.temp + "°C</strong></div>";
    }).join(""), a = [["当前饱食消耗", s.hunger], ["当前水分消耗", s.thirst], ["室外声音传播半径", s.noise], ["室外气味传播半径", s.scent]].map(([c, u]) => "<div><span>" + c + "</span><strong>" + jc(u) + '</strong><i style="--value:' + jc(Math.min(u / 2, 1)) + ";--effect:" + (u > 1 ? "#f1ba7c" : "#92dabd") + '"></i></div>').join("");
    r(sl(o.region) + "　" + _c(e), '<section class="forecastNow">' + L9(o.weather, e.night) + "<div><strong>" + o.temp + "°C · " + o.weather + "</strong><span>模拟月份　" + o.month + " 月　第 " + o.monthDay + " / " + cc + " 天</span></div></section>" + Zd(o) + '<h3>未来 18 小时</h3><div class="forecastNext">' + l + '</div><h3>生存影响</h3><div class="weatherEffects">' + a + "</div><p>炎热时更容易渴，寒冷时更容易饿。雨雪能掩盖户外的声音和气味。每 " + cc + " 个游戏日换月，天气随进度保存。</p>" + i(n("fish", "去钓鱼", "good") + n("close", "返回")), "天气　/　生存环境", "forecastSheet");
  }
  function LS(e) {
    let r = [Ye(e.p.x, e.p.y)], i = new Set(r);
    for (let n = 0; n < r.length; n++) {
      let o = ts(r[n]);
      for (let [s, l] of j0) {
        let a = o.x + s, c = o.y + l, u = Ye(a, c);
        if ($a(e, a, c) && e.nav.free(o.x, o.y)) {
          let d = e.nav.route(e.p, o);
          if (!d) continue;
          return !d.length && Se(e.p, o) > 0.1 && d.push(o), { shore: o, water: { x: a, y: c }, path: d };
        }
        !i.has(u) && e.nav.free(a, c) && (r.push(u), i.add(u));
      }
    }
    return null;
  }
  function F9(e) {
    if (e.d.ride !== "kayak") return LS(e);
    let { x: t, y: r } = e.p, i = Math.round(t), n = Math.round(r);
    if (!$a(e, i, n)) return null;
    for (let o of [2, 1]) for (let [s, l] of j0) {
      let a = i + s * o, c = n + l * o;
      if ($a(e, i + s, n + l) && $a(e, a, c)) return { shore: { x: t, y: r }, water: { x: a, y: c }, path: [] };
    }
    return null;
  }
  function D9(e) {
    let t = e.d;
    return t.inside ? "离开房间后才能去岸边" : t.swimming ? "游泳时体力持续消耗，请先上岸或放下折叠艇" : t.ride && t.ride !== "kayak" ? "请先停车下车" : t.dead || t.panic || e.hot > 0 || t.manualJob || t.entryWork || t.farmWork || t.study || t.lesson?.id === e.controlId || t.crews?.some((r) => r.team.includes(e.controlId)) ? "请先结束当前行动" : "";
  }
  function H9(e) {
    let t = e.d.climate.weather, r = t === "小雨" || t === "暴雨";
    return { zombie: (e.night ? 0.12 : 0.06) + (t === "暴雨" ? 0.03 : 0), fish: r ? 0.68 : t.endsWith("雪") ? 0.46 : 0.57 };
  }
  function PS(e, t) {
    let { cmd: r, wrap: i, show: n, row: o } = t, s = e.d, l = s.climate, a = s.fishing, c = s.ride === "kayak", u = W9(e), d = !a && !u && F9(e), { zombie: f, fish: y } = a || H9(e), g = a ? a.walking ? "正前往钓点" : "正在等鱼咬钩 · " + jc(a.progress) : u || (d ? d.path.length ? "自动步行至最近的岸边 · " + d.path.length + " 步" : "就在这里抛竿" : c ? "请划到开阔水面" : "没有能步行到达的水岸");
    n(c ? "船上垂钓" : "岸边垂钓", o("当前天气", _c(e)) + Zd(e.d.climate) + o("钓到鱼肉", jc(y)) + o("钓起丧尸", jc(f)) + o("空竿", jc(1 - f - y)) + "<p>用随身钓线等 " + P9 + " 秒，消耗 " + uu + " 点体力。每次可得一份鱼肉，按鲜肉收纳。带上一份饮水，回基地炖汤。</p><p>雨天鱼更容易咬钩。夜间和暴雨时更容易钩到丧尸。收线的水声也会引来附近的丧尸。</p>" + (c ? "<p>抛竿后船会停下，划船会收竿。近岸的丧尸可能爬上岸，深水中的会挣扎后沉底，额外消耗 4 点体力。</p>" : "") + o("累计收获", l.caught + " 条鱼　·　" + l.snagged + " 只丧尸") + "<p>" + g + "</p>" + i((a ? r("fishStop", "收竿", "warn") : s.inside ? r("exit", "离开房间", "good") : r("fishCast", c ? "停船抛竿" : "前往并抛竿", "good", !d)) + r("grow:cook", "做饭") + r("climate", "天气") + r("close", "返回")), "野外　/　食物");
  }
  function W9(e) {
    let t = D9(e) || (e.d.stamina < uu ? "体力不足，至少需要 " + uu + " 点体力" : "");
    if (t || e.d.ride !== "kayak" || e.vault) return t;
    let r = wt(e, { meat: 1 });
    return r ? r + "，请为鱼肉留出空间" : "";
  }
  function FS(e, t) {
    let r = e.d, i = r.climate, n = r.ride === "kayak";
    if (r.fishing) return t.toast("已经在钓鱼");
    let o = W9(e);
    if (o) return t.toast(o);
    let s = F9(e);
    if (!s) return t.toast(n ? "请划到开阔水面" : "附近没有可达的岸边");
    t.close(), t.begin(), e.abortAction(), e.cancelMotion();
    let { shore: l, water: a, path: c } = s;
    e.p.path = c, e.started = true, r.fishing = { shore: l, water: a, worker: e.controlId, walking: !!c.length, progress: 0, seconds: P9, afloat: n, label: n ? "船上钓鱼" : "岸边钓鱼", roll: Bo(i.seed ^ 1640233861, ++i.casts), ...H9(e) }, t.save(0, true);
  }
  function Aa(e) {
    let t = e.d.fishing;
    t && (t.worker === e.controlId && (t.walking && e.p.path?.length && Se(e.p.path.at(-1), t.shore) < 0.1 && (e.p.path = []), e.p.working = false), e.d.fishing = null);
  }
  function B9(e, t, r, i) {
    if (!e.d.cityVersion) return false;
    if (t === "climate") _S(e, i);
    else if (t === "fish") PS(e, i);
    else if (t === "fishCast") FS(e, i);
    else if (t === "fishStop") Aa(e), i.close(), i.save(0, true);
    else return false;
    return true;
  }
  function DS(e, t) {
    let r = e.d, i = r.enemies, n = i.length < 96 ? -1 : i.findIndex((a) => !a.raid && !a.heard && !a.vault && Se(a, e.p) > 30);
    if (i.length >= 96 && n < 0) return false;
    let o = [];
    for (let a = -3; a <= 3; a++) for (let c = -3; c <= 3; c++) {
      let u = Math.round(t.shore.x) + a, d = Math.round(t.shore.y) + c, f = Se(t.shore, { x: u, y: d });
      if (f < 1.5 || f > 3.3 || !e.nav.free(u, d) || i.some((g) => Se(g, { x: u, y: d }) < 0.8)) continue;
      let y = j0.some(([g, M]) => $a(e, u + g, d + M));
      t.afloat && !y || o.push({ x: u, y: d, score: f + (y ? 0 : 3) + Se(t.water, { x: u, y: d }) * 0.3 });
    }
    let s = o.sort((a, c) => a.score - c.score).find((a) => t.afloat ? j0.some(([c, u]) => $a(e, a.x + c, a.y + u) && e.channel.route(e.p, { x: a.x + c, y: a.y + u }, 0, 100)?.length <= 3) : e.nav.route(e.p, a, 0, 100)?.length <= 4);
    if (!s) return false;
    let l = { x: s.x, y: s.y, path: [], moving: false, facing: Math.PI / 2, seed: Math.floor(t.roll * 1e6), raid: false, maxHp: 13, hp: 13, wait: 0.5, cd: 1.4, stun: 0.9, heard: { x: e.p.x, y: e.p.y, until: r.time + 7 } };
    return n < 0 ? i.push(l) : i[n] = l, true;
  }
  function HS(e, t) {
    let r = e.d, i = r.climate;
    if (Aa(e), an(e, t.water, t.roll < t.zombie ? 11 : 5, "收线水声", 3.5), t.roll < t.zombie) return DS(e, t) ? (i.snagged++, e.notify("钓起一只丧尸！它正在爬上岸", "story", e.p)) : t.afloat ? (i.snagged++, r.stamina = Math.max(0, r.stamina - 4), e.notify("丧尸在船边挣扎后沉底 · 额外消耗 4 点体力", "story", e.p)) : e.notify("钓线被扯断，水下的丧尸又沉了下去", "story", e.p);
    if (t.roll >= t.zombie + t.fish) return e.notify("浮漂一沉，鱼却跑了 · 空竿", "quiet", e.p);
    if (i.caught++, e.addLoot({ meat: 1 }, { ...e.p, kind: "鱼肉" })) return e.notify("钓到鱼肉 ×1 · 已按鲜肉" + (e.vault ? "入库" : "装入背包") + "，可回基地炖汤", "build", e.p);
    if (t.afloat) return e.notify("背包装不下，已将鱼放回水里", "story", e.p);
    let n = r.time + Je;
    r.dropSerial = (r.dropSerial || 0) + 1, (r.drops ??= []).push({ id: "drop" + r.dropSerial, k: "meat", n: 1, room: "", floor: 0, x: e.p.x, y: e.p.y, expires: n }), r.nextDropExpiry = Math.min(r.nextDropExpiry ?? 1 / 0, n), e.notify("背包已满 · 鱼肉 ×1 放在脚边，一天内拾取", "story", e.p);
  }
  function WS(e, t) {
    let r = e.d, i = r.fishing, n = e.p, o = r.ride === "kayak";
    if (i.worker !== e.controlId || D9(e) || e.work || e.follow || !!i.afloat !== o || !(o ? e.channel : e.nav).free(i.shore.x, i.shore.y) || !$a(e, i.water.x, i.water.y)) return Aa(e), e.notify("垂钓中断", "quiet");
    if (i.resume && (delete i.resume, n.path = e.nav.route(n, i.shore) || []), i.walking && n.path.length && Se(n.path.at(-1), i.shore) < 0.1) return;
    if (n.path.length || Se(n, i.shore) > 0.15) return Aa(e), e.notify("离开了钓点，已收竿", "quiet");
    if (i.progress === 0) {
      if (r.stamina < uu) return Aa(e), e.notify("体力不足，已收竿", "quiet");
      let l = i.water.x - i.shore.x, a = i.water.y - i.shore.y;
      n.facing = Math.atan2((l + a) * 0.5, l - a), an(e, i.water, 3, "抛竿水声", 1.5);
    }
    i.walking = false, n.working = true;
    let s = i.progress;
    i.progress = Math.min(1, i.progress + t / i.seconds), r.stamina = Math.max(0, r.stamina - (i.progress - s) * uu), i.progress >= 1 && HS(e, i);
  }
  function d7(e, t) {
    let r = e.d;
    if (!r.cityVersion) return;
    Ms(e, t);
    let i = Ss(e);
    r.hunger = Math.max(0, r.hunger - 0.21 * t * (i.hunger - 1)), r.thirst = Math.max(0, r.thirst - 0.32 * t * (i.thirst - 1)), r.fishing && WS(e, t);
  }
  function Jm(e) {
    let t = e?.properties || {};
    return (t.highway || !t.waterway && !t.railway && !t.boundary && !t.power) && !["river", "rail", "stream", "canal"].includes(t.kind);
  }
  function BS(e) {
    let t = e?.type === "FeatureCollection" ? e.features : [e];
    if (!Array.isArray(t) || t.length > 15e3) throw Error("请缩小街区或减少地物。");
    let r = 180, i = -180, n = -90, o = 90, s = 0;
    function l(d, f) {
      if (!Array.isArray(d)) throw Error("地物格式不正确。");
      if (f) {
        for (let M of d) l(M, f - 1);
        return;
      }
      let [y, g] = d;
      if (!Number.isFinite(y) || !Number.isFinite(g) || Math.abs(y) > 180 || Math.abs(g) > 89) throw Error("请使用 WGS84 经纬度。");
      if (++s > 18e4) throw Error("点位过多，请缩小街区。");
      r = Math.min(r, y), i = Math.max(i, y), n = Math.max(n, g), o = Math.min(o, g);
    }
    for (let d of t) {
      let f = d?.type === "Feature" ? d.geometry : d;
      f?.type === "LineString" && Jm(d) && l(f.coordinates, 1), (f?.type === "MultiLineString" && Jm(d) || f?.type === "Polygon") && l(f.coordinates, 2), f?.type === "MultiPolygon" && l(f.coordinates, 3);
    }
    if (!s) throw Error("请选择含道路折线或建筑多边形的 GeoJSON。");
    let a = (n + o) / 2, c = (r + i) / 2, u = Math.max(n - o, (i - r) * Math.cos(a * Math.PI / 180)) * 111320;
    if (u < 1 || u > 3e4) throw Error("请选取跨度不超过 30 公里的单个街区。");
    return { lat: a, lon: c, metres: u };
  }
  function Qm(e, t) {
    let r = t || BS(e), n = (e?.type === "FeatureCollection" ? e.features : [e]).filter((l) => {
      let a = l?.type === "Feature" ? l.geometry : l;
      return (a?.type === "LineString" || a?.type === "MultiLineString") && Jm(l);
    }), o = {};
    if (n.length) {
      let l = () => Mp({ type: "FeatureCollection", features: n }, r, t ? "A" : "G");
      try {
        o._roads = l();
      } catch (a) {
        if (!t || !a.message.includes("太密")) throw a;
        n = n.filter((c) => !["service", "pedestrian"].includes(c.properties?.kind)), o._roads = l();
      }
    } else if (t) throw Error("当前范围没有已绘制的道路，请换个方向或放大范围。");
    let s = w4(e, r);
    if (s && (o._buildings = s), !o._roads && !o._buildings) throw Error("没有可映射的地物，请检查文件。");
    return o;
  }
  function V9(e, t) {
    let r = document.createElement("canvas");
    r.width = r.height = 768;
    let i = r.getContext("2d");
    i.fillStyle = "#10292c", i.fillRect(0, 0, 768, 768);
    let n = 111320 * 768 / t.metres, o = n * Math.cos(t.lat * Math.PI / 180);
    for (let s of ["Polygon", "LineString"]) {
      let l = s === "LineString";
      i.lineJoin = "round", i.lineCap = "round";
      for (let a of e.features) {
        if (a.geometry.type !== s) continue;
        let c = l ? a.geometry.coordinates : a.geometry.coordinates[0];
        i.beginPath();
        for (let [u, d] of c) i.lineTo((u - t.lon) * o + 384, (t.lat - d) * n + 384);
        l ? (i.lineWidth = ["motorway", "primary", "secondary", "trunk"].includes(a.properties.kind) ? 7 : a.properties.kind === "service" ? 1.7 : 4, i.strokeStyle = "#88b1a8", i.stroke()) : (i.fillStyle = a.properties.amenity ? "#e9b067" : "#47716f", i.strokeStyle = "#152f30", i.lineWidth = 0.8, i.fill(), i.stroke());
      }
    }
    return r;
  }
  var fu = 16384, P0 = Math.PI / 180, e3 = 111320, z9 = 6 * 1024 * 1024, Xm = new TextDecoder(), VS = /* @__PURE__ */ new Set(["motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "busway", "residential", "living_street", "road", "pedestrian", "service"]), $9 = /* @__PURE__ */ new Set(["hospital", "pharmacy", "clinic", "school", "library", "university", "restaurant", "cafe", "supermarket", "fuel", "kindergarten", "college", "books", "toys", "convenience", "bakery"]), zr = () => {
    throw Error("地图数据无法解析，保留原地图。");
  };
  function Lc(e) {
    let t = 0;
    function r() {
      let o = 0;
      for (let s = 1; s <= 2 ** 63; s *= 128) {
        t >= e.length && zr();
        let l = e[t++];
        if (o += (l & 127) * s, l < 128) return o;
      }
      zr();
    }
    function i(o) {
      (!Number.isSafeInteger(o) || o < 0 || o > e.length - t) && zr(), t += o;
    }
    function n(o) {
      for (; t < e.length; ) {
        let s = r(), l = s % 8, a = Math.floor(s / 8);
        if ((!a || a > 536870911) && zr(), l === 0) o(a, r());
        else if (l === 2) {
          let c = r(), u = t;
          i(c), o(a, e.subarray(u, t));
        } else l === 1 ? i(8) : l === 5 ? i(4) : zr();
      }
    }
    return { uint: r, each: n, more: () => t < e.length };
  }
  function $S(e, t, r, i, n) {
    let o = Lc(e), s = 0, l = 0, a = [], c, u, d, f;
    function y() {
      if (!(a.length < (t ? 3 : 1) || c > r.right || u < r.left || d > r.bottom || f < r.top)) {
        if (t) {
          let M = 0;
          for (let p = 0, m = a.length - 1; p < a.length; m = p++) M += a[m][0] * a[p][1] - a[p][0] * a[m][1];
          if (M <= 0) return;
          a.push(a[0]);
        }
        n(a.map(i));
      }
    }
    let g = () => {
      let M = o.uint();
      return M > 4294967295 && zr(), M >>> 1 ^ -(M & 1);
    };
    for (; o.more(); ) {
      let M = o.uint(), p = M & 7, m = Math.floor(M / 8);
      if ((!m || m > 12e4) && zr(), p === 7) {
        m !== 1 && zr();
        continue;
      }
      p !== 1 && p !== 2 && zr();
      for (let T = 0; T < m; T++) p === 1 ? (y(), a = [], c = d = 1 / 0, u = f = -1 / 0) : a.length || zr(), s += g(), l += g(), (Math.abs(s) > 2e6 || Math.abs(l) > 2e6) && zr(), c = Math.min(s, c), u = Math.max(s, u), d = Math.min(l, d), f = Math.max(l, f), a.push([s, l]);
    }
    y();
  }
  function q9({ lon: e, lat: t, metres: r }) {
    let i = r / (2 * e3), n = i / Math.cos(t * P0);
    return { west: e - n, east: e + n, south: t - i, north: t + i };
  }
  var _0 = (e) => (e + 180) / 360 * fu, L0 = (e) => (1 - Math.asinh(Math.tan(e * P0)) / Math.PI) * 0.5 * fu;
  function zS(e) {
    let { west: t, east: r, north: i, south: n } = q9(e), o = [], s = Math.floor(_0(t)), l = Math.floor(_0(r)), a = Math.floor(L0(i)), c = Math.floor(L0(n));
    (![s, l, a, c].every((u) => Number.isInteger(u) && u >= 0 && u < fu) || l - s > 1 || c - a > 1) && zr();
    for (let u = s; u <= l; u++) for (let d = a; d <= c; d++) o.push({ x: u, y: d });
    return o;
  }
  function qS(e, t, r, i) {
    let n, o = 4096, s = [], l = [], a = [];
    Lc(e).each((T, A) => {
      T === 1 && (n = Xm.decode(A)), T === 2 && s.push(A), T === 3 && l.push(Xm.decode(A)), T === 4 && a.push(A), T === 5 && (o = A), (s.length > 15e4 || l.length > 8192 || a.length > 15e4) && zr();
    });
    let c = n === "buildings", u = n === "streets";
    if (!c && !u && n !== "pois") return;
    (!Number.isInteger(o) || o < 1 || o > 65536) && zr();
    let { west: d, east: f, north: y, south: g } = q9(t), M = { left: (_0(d) - r.x) * o, right: (_0(f) - r.x) * o, top: (L0(y) - r.y) * o, bottom: (L0(g) - r.y) * o }, p = ([T, A]) => [(r.x + T / o) / fu * 360 - 180, Math.atan(Math.sinh(Math.PI * (1 - 2 * (r.y + A / o) / fu))) / P0];
    function m(T) {
      let A = a[T];
      if (!A) return;
      if (typeof A == "string") return A;
      let S = "";
      return Lc(A).each((V, $) => {
        V === 1 && $.length < 64 && (S = Xm.decode($)), V === 7 && (S = $ ? "yes" : "no");
      }), a[T] = S;
    }
    for (let T of s) {
      let A, S, V, $ = "", N = false;
      if (Lc(T).each((O, R) => {
        O === 3 && (A = R), O === 4 && (S = R), O === 2 && (V = R);
      }), !(A !== (c ? 3 : u ? 2 : 1) || !S)) {
        if (!c && V) {
          let O = Lc(V);
          for (; O.more(); ) {
            let R = l[O.uint()], F = O.uint();
            R === "kind" && ($ = m(F)), R === "tunnel" && (N = m(F) === "yes");
          }
          if (N || u && !VS.has($) || !u && !$9.has($)) continue;
        }
        $S(S, c, M, p, (O) => {
          if (((i.points += O.length) > 18e4 || i.features.length > 14990) && zr(), c) {
            let R = O.reduce(([k, h, x, E], [j, w]) => [Math.min(k, j), Math.min(h, w), Math.max(x, j), Math.max(E, w)], [180, 90, -180, -90]), [F, W, H, D] = R;
            if ((F + H) / 2 < d || (F + H) / 2 > f || (W + D) / 2 < g || (W + D) / 2 > y) return;
            let v = R.map((k) => Math.round(k * 1e5)).join(":");
            if (i.known.has(v)) return;
            i.known.add(v);
            let b = { type: "Feature", geometry: { type: "Polygon", coordinates: [O] }, properties: { building: "yes" } };
            i.buildings.push({ box: R, building: b }), i.features.push(b);
          } else u ? O.length > 1 && i.features.push({ type: "Feature", geometry: { type: "LineString", coordinates: O }, properties: { kind: $ } }) : $9.has($) && i.pois.length < 800 && i.pois.push({ kind: $, point: O[0] });
        });
      }
    }
  }
  function GS(e, t, r) {
    let i = false;
    for (let n = 0, o = r.length - 1; n < r.length; o = n++) {
      let [s, l] = r[n], [a, c] = r[o];
      l > t != c > t && e < (a - s) * (t - l) / (c - l) + s && (i = !i);
    }
    return i;
  }
  function US(e, t) {
    let r = { points: 0, features: [], pois: [], buildings: [], known: /* @__PURE__ */ new Set() };
    for (let { tile: i, bytes: n } of t) (!n.length || n.length > z9) && zr(), Lc(n).each((o, s) => {
      o === 3 && qS(s, e, i, r);
    });
    for (let { kind: i, point: [n, o] } of r.pois) {
      let s = r.buildings.find(({ box: [l, a, c, u], building: d }) => n >= l && n <= c && o >= a && o <= u && GS(n, o, d.geometry.coordinates[0]));
      s && !s.building.properties.amenity && (s.building.properties.amenity = i);
    }
    return { type: "FeatureCollection", features: r.features };
  }
  async function ZS(e, t) {
    let r = "https://vector.openstreetmap.org/shortbread_v1/14/" + e.x + "/" + e.y + ".mvt", i = await fetch(r, { signal: t, credentials: "omit", referrerPolicy: "origin", redirect: "error" });
    if (!i.ok || Number(i.headers.get("content-length")) > z9) throw Error("实景图暂时不可用，可离线开始。");
    let n = new Uint8Array(await i.arrayBuffer());
    return { tile: e, bytes: n };
  }
  function G9(e, t = 520, r = 0, i = 0) {
    (![360, 520, 680].includes(t) || ![r, i].every((o) => Number.isInteger(o) && Math.abs(o) <= 1)) && zr();
    let n = ll(e, t);
    return n || zr(), n.lon += r * 320 / (e3 * Math.cos(n.lat * P0)), n.lat += i * 320 / e3, n;
  }
  async function U9(e, t) {
    let r = await Promise.all(zS(e).map((i) => ZS(i, t)));
    return US(e, r);
  }
  var F0 = '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap</a>', Z9 = ["街区中心", "北移", "东移", "南移", "西移", "东北", "东南", "西南", "西北"], YS = [[0, 0], [0, 1], [1, 0], [0, -1], [-1, 0], [1, 1], [1, -1], [-1, -1], [-1, 1]], Y9 = '<details class="geo9" id="conditions9"><summary id="geoSummary9">道路与开局天气</summary><div class="seed9"><select id="pan9" aria-label="取景方向">' + Z9.map((e, t) => '<option value="' + t + '">' + e + "</option>").join("") + '</select><select aria-label="取景范围" id="span9"><option value="360">360 米</option><option value="520" selected>520 米</option><option value="680">680 米</option></select><button id="real9" class="btn good">取实景街区</button></div><small class="source9" id="view9"></small><small>点击后才联网。只取预览范围内的道路与楼宇，不定位，不上传存档或导入文件。每次换图会重排建筑并清除本轮手绘，可撤销。</small><small id="roadStatus9" role="status"></small><div id="sourceView9" hidden><div class="cap9"><b id="sourceTitle9"></b><span class="source9">' + F0 + '</span></div><div id="sourceMap9"></div><small>上北下南。亮线为道路，蓝绿为楼宇，金色含已识别的公共设施。实际游戏会简化轮廓、推断用途，保留海岸与出入口。</small></div><div class="pair9"><button class="btn" id="pullWeather9">取当地天气</button><button class="btn" id="climate9">恢复气候模拟</button></div><small role="status" id="weatherStatus9"></small><small class="source9">' + Eh + '</small><div class="seed9"><select id="boston9" aria-label="波士顿实景道路样本">' + Object.entries(Ks).map(([e, t]) => '<option value="' + e + '">波士顿 · ' + dt[e].district + " " + t.metres + " 米</option>").join("") + '</select><button id="sample9" class="btn">用离线路网</button></div><small class="source9">' + R5 + '</small><div class="pair9"><button class="btn" id="pullRoads9">取街区道路</button><button class="btn" id="fileRoads9">本地 GeoJSON</button><input hidden multiple type="file" id="roadFile9" accept=".geojson,.json,application/geo+json,application/json"></div><small class="source9" id="census9">' + _5 + '</small><small>可同时选道路与建筑两个 WGS84 文件，或一个混合文件。合计最多 3 MB。支持折线、多边形及其多部件形式，联机仅同步转换后的游戏布局。</small><button class="btn" id="natural9">恢复生成地图</button></details>';
  async function KS(e) {
    if (e.length > 2 || e.reduce((i, n) => i + n.size, 0) > Yu) throw Error("可选 1 至 2 份文件，合计最多 3 MB。");
    let r = (await Promise.all(e.map(async (i) => JSON.parse(await i.text())))).flatMap((i) => i.type === "FeatureCollection" ? i.features : [i]);
    return Qm({ type: "FeatureCollection", features: r });
  }
  function K9({ by: e, current: t, replace: r, choose: i }) {
    let n = e("conditions9"), o = e("weatherStatus9"), s = e("roadStatus9"), l, a, c, u, d, f, y = () => t().plan._roads, g = () => y()?.startsWith("A") ? "实景街区" : y()?.startsWith("T") ? "美国普查局路网" : y()?.startsWith("B") ? "波士顿实景路网" : y() ? "本地路网" : t().plan._buildings ? "本地楼宇" : "实景街区与离线样本", M = () => G9(t().region, Number(e("span9").value), ...YS[Number(e("pan9").value)]);
    function p() {
      let { lat: S, lon: V } = M();
      e("view9").innerHTML = dt[t().region].district + "附近 · " + S.toFixed(4) + ", " + V.toFixed(4) + " · " + F0;
    }
    e("span9").onchange = e("pan9").onchange = p;
    function m() {
      let { region: S, plan: V } = t();
      u !== S && (u = S, l = d = null, e("pan9").value = "0", p(), Ks[S] && (e("boston9").value = S), a?.abort(), c?.abort(), a = c = null, o.textContent = "默认按所选城市的季节和气候模拟。");
      let $ = d && d._roads === y() && d._buildings === V._buildings;
      e("sourceView9").hidden = !$, f !== V && (f = V, s.textContent = y() || V._buildings ? "当前采用" + g() + "。" : "手动选择取景方向，每个方向平移约 320 米。"), e("geoSummary9").textContent = "道路与天气 · " + g() + " / " + (l ? "当地快照" : "气候模拟"), e("pullWeather9").disabled = !!a, e("pullRoads9").hidden = !al(S), e("census9").hidden = !al(S) && !y()?.startsWith("T");
      for (let N of ["pullRoads9", "fileRoads9", "real9", "pan9", "span9", "natural9", "sample9"]) e(N).disabled = !!c;
      e("climate9").disabled = !l && !a, e("natural9").hidden = !y() && !V._buildings;
    }
    e("pullWeather9").onclick = async () => {
      let { region: S } = t(), V = a = new AbortController(), $ = setTimeout(() => V.abort(), 7e3);
      l = null, m(), o.textContent = "正在查询" + dt[S].name + "的当前天气…";
      try {
        let N = await O7(S, V.signal);
        if (V !== a || !n.isConnected) return;
        l = N, o.textContent = dt[S].name + "当地 " + Sh(N) + " · " + Sf(N.code) + " " + N.temp + "°C · 模型快照，游戏内中午转回气候模拟。";
      } catch {
        V === a && (o.textContent = "未取到近期天气，已保留地区气候模拟。可以离线开始。");
      } finally {
        clearTimeout($), V === a && n.isConnected && (a = null, m());
      }
    }, e("climate9").onclick = () => {
      a?.abort(), a = null, l = null, o.textContent = "已选择地区气候模拟。", m();
    };
    async function T(S, V) {
      let { region: $, number: N, plan: O } = t(), R = c = new AbortController(), F = setTimeout(() => R.abort(), 14e3);
      m(), s.textContent = V ? "正在处理本地地图…" : S === "atlas" ? "正在加载实景街区…" : "正在获取街区道路…";
      try {
        let W, H, D;
        if (V) W = await KS(V);
        else if (S === "atlas") {
          let b = M(), k = await U9(b, R.signal);
          if (R !== c || !n.isConnected) return;
          W = Qm(k, b), H = V9(k, b), D = dt[$].district + " · " + Z9[Number(e("pan9").value)] + " " + b.metres + " 米";
        } else W = { _roads: await H5($, R.signal) };
        if (R !== c || !n.isConnected) return;
        if (N !== t().number || O !== t().plan) throw Error("地图已更改，请重新载入。");
        let v = r(W);
        H && (d = W, H.setAttribute("aria-label", D + "的道路与建筑原图"), e("sourceTitle9").textContent = D, e("sourceMap9").replaceChildren(H)), s.textContent = v ? "原图 " + v.source + " 处轮廓，映射 " + v.placed + " 栋，其中 " + v.shifted + " 栋调整位置或大小。其余因空间及通行限制省略。" : S === "atlas" ? "本范围仅采用道路，未匹配到可用建筑。" : "已沿路网重新布置建筑。海岸、码头与出生点周边会适配游戏地形。";
      } catch (W) {
        R === c && (s.textContent = W instanceof SyntaxError ? "文件格式无效，请使用 GeoJSON 折线或多边形。" : /^[\u4e00-\u9fff]/.test(W.message) ? W.message : "暂时无法获取地图，保留原地图。可使用本地 GeoJSON 或离线开始。");
      } finally {
        clearTimeout(F), R === c && n.isConnected && (c = null, m());
      }
    }
    let A = e("roadFile9");
    return e("fileRoads9").onclick = () => A.click(), A.onchange = () => {
      let S = [...A.files];
      A.value = "", S.length && T("files", S);
    }, e("pullRoads9").onclick = () => T("census"), e("real9").onclick = () => T("atlas"), e("sample9").onclick = () => {
      let S = e("boston9").value;
      i(S);
      try {
        r({ _roads: Ks[S].mask }), s.textContent = "已使用波士顿" + dt[S].district + "的道路形状。海岸与建筑由游戏生成。";
      } catch (V) {
        s.textContent = V.message;
      }
    }, e("natural9").onclick = () => {
      r({}), s.textContent = "已恢复生成地图。";
    }, { render: m, finish() {
      return a?.abort(), c?.abort(), a = c = null, l;
    } };
  }
  var JS = { nyc: "纵横长街", la: "宽阔干道", tokyo: "密集街巷", sg: "组团绿地", canal: "运河桥岛", old: "旧城巷道", coast: "海岸街区", radial: "放射大道" }, pu = { house: "民宅", villa: "别墅", office: "写字楼", school: "学校", fuel: "加油站", market: "超市", books: "书店", diner: "饭店", toys: "玩具店" }, J9 = () => crypto.getRandomValues(new Uint32Array(1))[0] % 2147483646 + 1, Ke = (e) => document.getElementById(e), QS = (e, t) => '<option value="' + e + '">' + t + "</option>", t3 = (e) => "(" + e.x + ", " + e.y + ")";
  function r3({ show: e, close: t, hasSave: r, online: i, begin: n, challenge: o = "" }) {
    let s = "nyc", l = J9(), a = {}, c, u, d, f, y = 0, g = false, M = false, p = [], m = 0, T = (E) => Ke("body").querySelector(E);
    function A(E, j = c) {
      p.push({ plan: a, home: d, selected: f, base: c }), p.length > 50 && p.shift(), a = E, c = j, V(false);
    }
    function S() {
      h.render(), F4(Ke("atlas9"), u, d.id, y === 1 ? f?.id : void 0, y === 0), Ke("atlas9").classList.toggle("painting9", y === 2), Ke("res9").textContent = [d.quarter, d.name || pu[d.style] || "民宅", t3(d), u.homes.length + " 处可选"].filter(Boolean).join(" · "), Ke("walk9").textContent = B4(u, d);
      let E = dt[s];
      Ke("mapLabel9").textContent = E.name + " · " + E.district + "　" + JS[od(s)];
      let j = u.footprints;
      Ke("mapSource9").innerHTML = a._roads?.startsWith("A") ? F0 + (j ? " · " + j.placed + " 栋映射" : " · 生成建筑") : j ? "本地轮廓 · " + j.placed + " 栋映射" : ["T", "B"].includes(a._roads?.[0]) ? "U.S. Census Bureau 路网 · 虚构建筑" : a._roads ? "导入路网 · 虚构建筑与地标" : "虚构街区与地标，按编号生成", N.sync(s), Ke("where9").textContent = E.name + " · " + E.district, Ke("address9").textContent = (d.name || pu[d.style] || "民宅") + " " + t3(d), Ke("mapSeed9").value = l;
      let w = (a._terrain?.length || 0) / 3;
      Ke("edits9").textContent = Object.keys(a).filter((Y) => !Y.startsWith("_")).length + " 处改建 · " + w + " 格自绘", Ke("pick9").hidden = y !== 0, Ke("edit9").hidden = y !== 1, Ke("paint9").hidden = y !== 2, Ke("undo9").disabled = !p.length, Ke("clear9").disabled = !w, Ke("tip9").textContent = "按住拖绘 · 空地可画，植树每次一格 · " + w + " / " + So + " 格", Ke("lot9").textContent = f ? (f.name || "地块") + " " + t3(f) : "请点建筑", Ke("use9").value = f?.style || "house", Ke("use9").disabled = !f, Ke("set9").disabled = !f;
      for (let Y of Ke("body").querySelectorAll("[data-edit]")) Y.classList.toggle("sel9", Y.dataset.edit === String(+y));
      v();
    }
    function V(E) {
      M = false, E && (a = {}, d = f = null, p.length = 0, c = oa(s, l)), u = Object.keys(a).length ? oa(s, l, a) : c, d = u.homes.find((j) => j.id === d?.id) || u.homes.find((j) => j.id === u.starterId) || u.homes[0], f = u.objects.find((j) => j.id === f?.id) || d, Ke("warn9").textContent = "", S();
    }
    let $ = (E, j, w, Y) => '<button type="button" id="' + E + '"><i>0' + j + "</i><span>" + w + '<small id="' + Y + '"></small></span></button>';
    e(o ? o + " · 挑战地图" : i ? "创建你的联机角色" : "新的生存旅程", '<nav id="startTabs9" aria-label="开局设置">' + $("worldTab9", 1, "世界地图", "where9") + (o ? "" : $("createTab9", 2, "创建角色", "who9")) + $("houseTab9", o ? 2 : 3, "选择住所", "address9") + '</nav><div id="pages9"><section class="startPage9">' + q5() + "</section>" + (o ? "" : '<section class="startPage9">' + c4() + "</section>") + '<section class="startPage9"><div class="atlas9"><div><div class="cap9"><b id="mapLabel9"></b><span id="edits9"></span></div><canvas width="1152" height="1152" id="atlas9" aria-label="在地图上选择住宅、改建地块或绘制地形"></canvas><div class="key9"><span>◆ 出生地</span><span id="mapSource9"></span></div></div><div class="plan9"><div class="seed9"><label for="mapSeed9">地图编号</label><input id="mapSeed9" inputmode="numeric" maxlength="10"><button class="btn" id="regen9">换一张</button></div>' + Y9 + '<div class="tabs9"><button class="btn" data-edit="0">选出生点</button><button class="btn" data-edit="1">编辑建筑</button><button class="btn" data-edit="2">绘制地形</button><button class="btn" id="undo9">撤销</button></div><div><b id="res9"></b><small id="walk9"></small></div><div id="pick9">点地图选最近的住宅，或用左右按钮切换。<div class="pair9"><button class="btn" id="prev9">‹ 上一间</button><button class="btn" id="next9">下一间 ›</button></div></div><div id="edit9" hidden>点地图上的建筑，更改这块地的用途。<div class="seed9"><label id="lot9" for="use9"></label><select id="use9">' + Object.entries(pu).map(([E, j]) => QS(E, j)).join("") + '</select><button class="btn" id="set9">改建</button></div><div class="seed9"><label for="theme9">出生点周边</label><select id="theme9"><option value="shops">商业街</option><option value="school">校园街区</option><option value="garden">别墅区</option></select><button id="apply9" class="btn">成片改建</button></div></div>' + D4 + (i ? '<div class="card9">房主决定地图和出生地。加入时同步房主的街区、建筑和手绘地形。</div>' : '<label class="card9"><input type="checkbox" id="auto9"> 开启角色托管 · 可能死亡<small>关闭时，离线只推进世界，人物状态保持不变。重返时分段补算，首个游戏日之后抽样估算，角色遇难后停止。</small></label>') + (o ? '<div class="card9">挑战只记录最高分，不更改求生存档</div>' : "") + '</div></div></section></div><div class="start9"><div id="warn9" role="status"></div><button id="prevStep9" hidden>‹ 上一步</button><button class="btn" id="go9"></button><button class="btn good" id="nextStep9"></button></div>', o ? "港区挑战" : i ? "联机游玩　/　地图由房主决定" : "雾港　/　单机生存", "land9");
    let N = G5({ choose: x, current: () => s }), O = o ? null : d4((E, j) => {
      M = false, Ke("warn9").textContent = j, R(E), v();
    });
    function R(E) {
      Ke("who9").textContent = (E.name || "未命名") + " · " + E.sex + " · " + (Number.isInteger(E.age) ? E.age : "—") + " 岁";
    }
    O && R(O.read());
    let F = Ke("pages9"), W = Array.from(Ke("startTabs9").children), H = W.length - 1, D = Array.from(F.children);
    function v() {
      let E = m === H, j = Ke("go9");
      Ke("prevStep9").hidden = m === 0, Ke("nextStep9").hidden = E || M, Ke("nextStep9").textContent = O && m === 0 ? "下一步 · 创建角色　›" : "下一步 · 选择住所　›", j.textContent = i ? "创建或加入房间　›" : M ? "确认替换自动档并开始" : E ? "从这里开始　›" : "直接开始", j.classList.toggle("good", E && !M), j.classList.toggle("warn", M), W.forEach((w, Y) => {
        Y === m ? w.setAttribute("aria-current", "step") : w.removeAttribute("aria-current");
      });
    }
    function b(E) {
      m = Math.max(0, Math.min(E, H)), F.scrollTop += D[m].getBoundingClientRect().top - F.getBoundingClientRect().top, v(), m || N.refresh();
    }
    function k() {
      let E = O?.issue();
      return E ? (b(1), Ke("warn9").textContent = E, O.focus(), false) : true;
    }
    W.forEach((E, j) => E.onclick = () => b(j)), Ke("prevStep9").onclick = () => b(m - 1), Ke("nextStep9").onclick = () => {
      (m !== 1 || k()) && b(m + 1);
    }, F.onscroll = () => {
      let E = F.getBoundingClientRect().top + Math.min(132, F.clientHeight * 0.32), j = D.reduce((w, Y, U) => Y.getBoundingClientRect().top <= E ? U : w, 0);
      j !== m && (m = j, v());
    }, o && !i && (Ke("auto9").hidden = true, Ke("auto9").disabled = true, Ke("auto9").closest("label").hidden = true);
    let h = K9({ by: Ke, choose: x, current: () => ({ region: s, number: l, plan: a }), replace: (E) => {
      let j;
      try {
        j = oa(s, l, E);
      } catch {
        throw Error("该路网无法放置必要建筑，请选择其他街区。");
      }
      return A(E, j), j.footprints;
    } });
    function x(E) {
      E && dt[E] && E !== s && (s = E, V(true)), Ke("find9").value = "";
    }
    Ke("regen9").onclick = () => {
      l = J9(), V(true);
    }, Ke("mapSeed9").onchange = (E) => {
      let j = Number(E.target.value);
      Number.isInteger(j) && j > 0 && j < 2147483647 && l !== j ? (l = j, V(true)) : E.target.value = l;
    }, T(".tabs9").onclick = (E) => {
      E.target.dataset.edit && (y = Number(E.target.dataset.edit), M = false, Ke("warn9").textContent = "", S());
    }, H4({ by: Ke, redraw: S, current: () => ({ active: y === 2, base: c, value: a._terrain || "" }), commit: (E) => {
      let j = { ...a };
      E ? j._terrain = E : delete j._terrain, A(j);
    } }), Ke("undo9").onclick = () => {
      p.length && ({ plan: a, home: d, selected: f, base: c } = p.pop(), V(false));
    }, Ke("apply9").onclick = () => {
      let E = W4(c, d, a, Ke("theme9").value), j = Object.keys(E).length;
      if (!j) {
        Ke("warn9").textContent = "周边没有可调整的普通地块。";
        return;
      }
      A({ ...a, ...E }), Ke("warn9").textContent = "已改建 " + j + " 处，保留出生点和之前手动修改的建筑。";
    }, Ke("atlas9").onclick = (E) => {
      if (y === 2) return;
      let j = E.currentTarget.getBoundingClientRect(), w = Math.floor((E.clientX - j.left) / j.width * 96), Y = Math.floor((E.clientY - j.top) / j.height * 96);
      M = false, Ke("warn9").textContent = "", y ? (f = L4(u, w, Y), f || (Ke("warn9").textContent = "这里无法改建，请选择住宅或店铺。")) : d = P4(u, w, Y) || d, S();
    };
    for (let [E, j] of [["prev9", -1], ["next9", 1]]) Ke(E).onclick = () => {
      let w = u.homes;
      d = w[(w.indexOf(d) + w.length + j) % w.length], f = d, M = false, Ke("warn9").textContent = "", S();
    };
    Ke("set9").onclick = () => {
      let E = Ke("use9").value;
      if (!f || !Object.hasOwn(pu, E)) return;
      if (u.homes.length === 1 && f.id === d.id && !["villa", "house"].includes(E)) {
        Ke("warn9").textContent = "请保留至少一间住宅";
        return;
      }
      let j = f.id;
      if (f.style === E) return;
      let w = { ...a };
      c.objects.find((U) => U.id === j)?.style === E ? delete w[j] : w[j] = E, A(w);
      let Y = u.objects.find((U) => U.id === j);
      Ke("warn9").textContent = Y?.style === E ? "已改建为" + pu[E] + (Y.id !== d.id ? "" : " · 出生点") : "这块地无法改建";
    }, i || (Ke("auto9").onchange = (E) => {
      g = E.target.checked;
    }), Ke("go9").onclick = () => {
      if (!k()) return;
      if (!i && r && !M) {
        M = true, Ke("warn9").textContent = "会替换当前单机自动档，保留手动档。再点一次确认。", S();
        return;
      }
      let E = { region: s, seed: l, starterId: d.id, zoning: a, auto: g };
      O && (E.creator = O.read());
      let j = h.finish();
      j && (E.openingWeather = j), i && t(), n(E);
    }, V(true);
  }
  function Q9(e, t, r = false, i = 0) {
    let { show: n, cmd: o, wrap: s, row: l, esc: a } = t, c = e.d, u = c.awayLog || [], d = u[i], f = c.dead ? "这段旅程已经结束" : c.autoSurvive ? "托管中 · " + (c.autoAction || "观察周围") : "手动控制", y = d ? "<h3>第 " + d.day0 + " 天 → 第 " + d.day1 + " 天　" + (d.auto ? "角色托管" : "世界推进") + "</h3><p>" + a(d.summary) + '</p><ol class="events9">' + d.events.map((g) => "<li>" + a(g) + "</li>").join("") + "</ol>" + (d.capped ? "<p>这是限制在 24 小时内的旧版日志。</p>" : "") + (u.length > 1 ? s(o("log9:" + (i + 1), "更早", "", i + 1 >= u.length) + o("log9:" + (i - 1), "较新", "", i === 0)) : "") : "<p>离开游戏并回来后，这里会记录世界和角色发生的变化。</p>";
    n("生存日志", rs(a(sl(c.region)), "第 " + e.day + " 天 · " + e.clock + "　" + _c(e), e.night) + Zd(c.climate) + "<h3>" + a(f) + "</h3>" + (r || c.dead ? "" : s(o("auto9", c.autoSurvive ? "收回控制" : "开启托管", "good"))) + y + '<p class="limit9">离线后再进入时按存档时间分段补算，首个游戏日之后抽样估算，角色遇难后停止。' + (r ? "联机断开后不再同步位置。" : "托管会自主行动，可能受伤或死亡。关闭时仅推进世界。") + "</p>" + s(o("close", c.dead ? "查看结局" : "返回游戏", "good") + o("lobby9", "保存并返回首页")), "雾港　/　离线记录与角色托管", "away9");
  }
