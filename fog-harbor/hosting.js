  var Zo = rr + ":0", Fc = rr + ".hosting.v1", X9 = "https://fog-harbor-watch-sg.onrender.com", XS = new TextEncoder(), hu = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), qa = async (e) => hu(new Uint8Array(await crypto.subtle.digest("SHA-256", XS.encode(e))));
  function H0() {
    try {
      let e = localStorage.getItem(Fc);
      if (!e) return null;
      let t = JSON.parse(e);
      if (t?.server && t?.id) return t;
    } catch {
    }
    return { invalid: true };
  }
  var o3 = (e) => localStorage.setItem(Fc, JSON.stringify(e));
  function Tt(e, t) {
    if (!e) throw Error(t);
  }
  var D0 = null, Dc = () => !!D0;
  function co() {
    try {
      return !!localStorage.getItem(Fc);
    } catch {
      return false;
    }
  }
  function Pc(e) {
    let t;
    try {
      t = new URL(e);
    } catch {
      throw Error("请填写有效的服务地址。");
    }
    let r = t.protocol === "http:" && ["127.0.0.1", "localhost", "[::1]"].includes(t.hostname);
    return Tt((r || t.protocol === "https:") && !t.username && !t.password && t.pathname === "/" && !t.search && !t.hash, "请填写 HTTPS 服务根地址。本机可用 http://127.0.0.1:8787。"), t.origin;
  }
  function eE(e) {
    return e?.v === 1 && Number.isSafeInteger(e.generation) && e.generation > 0 && ["idle", "running", "ready"].includes(e.mode);
  }
  async function lo(e, t, r, i, n, o = false) {
    Tt(/^[A-Za-z0-9_-]{32,128}$/.test(t), "请填写服务的访问令牌。");
    let s = { Authorization: "Bearer " + t }, l = new AbortController();
    o && (s["X-Fog-Park"] = "1");
    let a = () => l.abort(), c = setTimeout(a, 9e4);
    n?.addEventListener("abort", a, { once: true });
    let u, d;
    try {
      if (n?.aborted || (i && (s["Content-Type"] = "application/json"), u = await fetch(Pc(e) + "/v1/" + r, { method: i ? "POST" : "GET", headers: s, body: i ? JSON.stringify({ v: 1, ...i }) : void 0, signal: l.signal, credentials: "omit", referrerPolicy: "no-referrer", redirect: "error", cache: "no-store" }), Number(u.headers.get("Content-Length")) > 4 * 1024 * 1024)) throw Error();
      d = await u.json();
    } catch {
      throw Error(n?.aborted ? "已停止等待。已发出的请求可能仍会完成，可先查询状态。" : "服务连接失败，请稍后重试。本地存档仍保留。");
    } finally {
      clearTimeout(c), n?.removeEventListener("abort", a);
    }
    return Tt(u.ok, { 401: "访问令牌不正确。", 403: "此网页不在服务允许的来源内。", 409: "托管记录不匹配，已停止操作。", 413: "存档过大。", 422: "存档无法通过服务校验。", 503: "服务满员或暂时不可用，本机存档仍保留。" }[u.status] || "服务未能完成操作，请稍后重试。"), Tt(eE(d), "服务版本不兼容。"), d;
  }
  function tg(e, t) {
    return !!t && e.id === t.id && e.generation === t.generation;
  }
  function za(e) {
    Tt(tg(e, H0()), "另一标签页已更新托管记录。");
  }
  function n3(e) {
    return { id: e.id, generation: e.generation };
  }
  function mu(e, t) {
    Tt(tg(e, t) && e.source === t.source && t.mode !== "idle", "该服务没有匹配的交接记录。请核实服务地址。");
  }
  async function eg(e, t, r) {
    let i = localStorage.getItem(Zo);
    Tt(i && await qa(i) === e.source, "本机存档已经改变，无法再次转交。"), za(e);
    let n = await lo(e.server, t, "start", { ...n3(e), hash: e.source, save: i }, r);
    return mu(e, n), za(e), e.cloud && !e.confirmed && (e.confirmed = true, o3(e)), n;
  }
  function rg(e, t) {
    let r = 16 + parseInt(t.id.slice(0, 10), 16), i = rr + ":" + r;
    Tt(!localStorage.getItem(i), "暂存位置已被占用，请稍后重试。");
    try {
      localStorage.setItem(i, e);
      let n = new di(r);
      Tt(n.d.cityVersion === 1 && n.d.hostReceipt === t.id && n.d.time >= t.start, "托管回执与存档不符。");
    } finally {
      localStorage.getItem(i) === e && localStorage.removeItem(i);
    }
  }
  async function tE(e, t, r) {
    let i = localStorage.getItem(Zo), n = i && await qa(i);
    if (Tt(n === e.source || n === e.incoming, "本机自动档已变化，已阻止覆盖。"), za(e), !e.incoming || n !== e.incoming) {
      let s = await lo(e.server, t, "claim", n3(e), r);
      mu(e, s), Tt(s.mode === "ready" && typeof s.save == "string" && await qa(s.save) === s.hash, "存档校验失败，服务副本仍保留。"), za(e), rg(s.save, e), Tt(localStorage.getItem(Zo) === i, "本机自动档已变化，已阻止覆盖。"), e.incoming = s.hash, o3(e), localStorage.setItem(Zo, s.save), Tt(localStorage.getItem(Zo) === s.save, "本机保存失败，服务副本仍保留。");
    }
    za(e);
    let o = await lo(e.server, t, "finish", { ...n3(e), hash: e.incoming }, r);
    return Tt(o.mode === "idle" && o.generation === e.generation + 1, "尚未收到服务确认，请重试取回。"), za(e), localStorage.removeItem(Fc), o;
  }
  async function rE(e, { server: t, token: r, game: i, save: n, leave: o, cloud: s = false, signal: l } = {}) {
    let a = H0();
    if (e === "detach") {
      a && localStorage.removeItem(Fc);
      return;
    }
    if (Tt(!a?.invalid, "本机交接记录损坏，可恢复本机存档。"), a?.cloud || !a && s) {
      let g = Pc(a?.cloud && a.server === X9 ? X9 : kn);
      Tt(!a || a.server === g, "云端地址已变化。未发送交接凭据，可恢复本机存档。"), t = g, r = a ? a.token : hu(crypto.getRandomValues(new Uint8Array(32))), Tt(typeof r == "string" && /^[a-f0-9]{64}$/.test(r), "云端交接记录损坏，可恢复本机存档。");
    }
    if (a) {
      if (Tt(Pc(t) === a.server, "请使用交接时的同一服务地址。"), e === "retry") return Tt(!a.confirmed, "已收到云端回执，请查询状态或恢复本机存档。"), eg(a, r, l);
      if (e === "recover") {
        if (a.cloud) {
          let g = await lo(a.server, r, "status", void 0, l);
          if (g.mode === "idle") {
            let M = localStorage.getItem(Zo), p = M && await qa(M);
            return Tt(p && [a.source, a.incoming].includes(p), "本机自动档已变化，已阻止覆盖。"), za(a), Tt(M === localStorage.getItem(Zo), "本机进度已变化，已停止取回。"), localStorage.removeItem(Fc), { ...g, local: true, already: p === a.incoming };
          }
        }
        return tE(a, r, l);
      }
    }
    Tt(e === "status" || e === "start" && !a, "交接状态已变化，请重新打开面板。");
    let c = Pc(t), u = await lo(c, r, "status", void 0, l);
    if (e === "status") return a?.cloud && u.mode !== "idle" && mu(a, u), u;
    Tt(!l?.aborted, "已停止等待，未转交。"), Tt(u.mode === "idle", "服务正在保存另一局游戏，无法覆盖。"), Tt(i?.def.saveKey === rr && i.d.cityVersion === 1 && !i.d.dead && !i.awayRunning, "仅支持正在进行的单机城市存档。"), Tt(!co() && n?.(), "本机存档失败，未转交。");
    let d = localStorage.getItem(Zo);
    Tt(d, "未找到自动档。");
    let f = await qa(d);
    Tt(!co() && localStorage.getItem(Zo) === d, "进度已变化，请重新确认。");
    let y = { id: hu(crypto.getRandomValues(new Uint8Array(16))), server: c, source: f, start: i.d.time, generation: u.generation };
    return s && (y.cloud = true, y.token = r, y.sent = Date.now(), y.keep = u.retention || 7200), o3(y), o?.(), eg(y, r, l);
  }
  function ig(e, { save: t, leave: r, recovered: i } = {}) {
    if (D0) return;
    let n = document.createElement("dialog");
    D0 = n, n.style.cssText = "width:min(490px,94vw);padding:22px;max-height:90dvh;overflow:auto;line-height:1.55", n.setAttribute("aria-label", "持续托管"), n.innerHTML = '<small style="color:var(--teal)">雾港 · 单机城市</small><h2 style="margin:4px 0">持续托管</h2><section data-cloud style="background:#1b4341;border:1px solid #41726b;padding:14px;border-radius:12px;margin:12px 0"><b>云端值守 · 加密暂存最多 7 天</b><p style="margin:6px 0">自愿将完整单机自动档上传至新加坡 Render。只可在同一浏览器取回，请保留网站数据。空闲 15 分钟后服务可能休眠，恢复时按离开时长补算。免费缓存重启可能提前清空，原档留在本机。</p><button type="button" class="btn good" data-cloud-pick>云端值守</button></section><p data-help></p><section data-private><b>私人服务</b><label style="display:block;margin-top:6px">服务地址<input type="url" autocomplete="off" placeholder="http://127.0.0.1:8787"></label><label>访问令牌<input type="password" autocomplete="off" spellcheck="false" placeholder="仅本次使用"></label></section><p role="status" aria-live="polite"></p><div class="actions"></div>';
    let [o, s] = n.querySelectorAll("input"), l = n.querySelector("[role=status]"), a = n.querySelector(".actions"), c = n.querySelector("[data-cloud-pick]");
    c.onclick = () => m("cloud");
    for (let T of [o, s]) T.style.cssText = "display:block;width:100%;box-sizing:border-box;padding:10px;margin:4px 0 12px;border-radius:8px;border:1px solid #537671;background:#112928;color:inherit";
    let u = false, d = "", f = false, y;
    function g() {
      u || (s.value = "", n.close(), n.remove(), D0 = null, f && i?.());
    }
    function M(T, A, S = false) {
      let V = document.createElement("button");
      V.type = "button", V.className = "btn" + (S ? " good" : ""), V.textContent = A, V.onclick = () => m(T), a.append(V);
    }
    function p() {
      let T = H0(), A = !!T?.cloud || d === "cloud", S = !f && !A && !T?.invalid;
      o.readOnly = !!T, T && S && (o.value = T.server), n.querySelector("[data-cloud]").hidden = f || !A && (!kn || !!T || !e), c.hidden = f || !!T || A, n.querySelector("[data-private]").hidden = !S;
      let V = e?.d.autoSurvive ? "角色自主求生，可能死亡。" : "主控状态冻结，世界继续推进。";
      n.querySelector("[data-help]").textContent = f ? "返回首页后选择继续游戏。" : T?.invalid ? "交接记录已损坏。可解除锁定，继续使用本机自动档。" : A ? (T ? T.sent ? "请在 " + new Date(T.sent + T.keep * 1e3).toLocaleString("zh-CN") + " 前取回。" : "旧版临时托管最多 2 小时。" : V) + "本机保留原自动档。若云端失效，可恢复本机存档，继续游戏时会补算离线时长。" : T ? "本机保留交接存档。断线后可查进度或重试原请求。取回时会暂停服务，校验并写入本机后释放托管。" : V + "也可自行运行私人服务。确认交接后，完整城市自动档会发往填写的地址。", a.replaceChildren(), f || (!T?.invalid && d !== "cloud" && M("status", "查询状态"), T ? (T.invalid || M("recover", "取回存档", true), !T.invalid && !T.incoming && !T.confirmed && M("retry", "重试交接"), M("detach", d === "detach" ? "确认只用本机进度" : A ? "恢复本机存档" : "解除本机锁定")) : d === "cloud" ? (M("cloud", "确认上传至云端", true), M("back", "返回")) : e && M("start", d === "start" ? "确认上传并交接" : "转交当前进度", true)), M("close", f ? "返回首页" : "关闭");
    }
    async function m(T) {
      if (T === "stop") {
        y?.abort();
        return;
      }
      if (u) return;
      if (T === "close") return g();
      if (T === "back") {
        d = "", l.textContent = "", p();
        return;
      }
      if (["cloud", "start", "detach"].includes(T) && d !== T) {
        d = T;
        try {
          l.textContent = T === "cloud" ? "确认后本机暂停，存档交给新加坡 Render 值守。" : T === "start" ? "完整自动档将发送至 " + Pc(o.value) + "，本机停止推进。" : "将放弃交接凭据，无法再取回服务进度。继续游戏时会从本机自动档补算。";
        } catch (S) {
          d = "", l.textContent = S.message;
        }
        p();
        return;
      }
      let A = T === "cloud" || !!H0()?.cloud;
      d = "", u = true, y = new AbortController(), l.textContent = A ? "正在连接新加坡服务，唤醒可能需要 90 秒…" : "正在处理，请稍候…";
      for (let S of n.querySelectorAll("button,input")) S.disabled = true;
      M("stop", "停止等待");
      try {
        let S = await rE(T === "cloud" ? "start" : T, { server: o.value, token: s.value.trim(), game: e, save: t, leave: r, cloud: A, signal: y.signal });
        T === "recover" || T === "detach" ? (f = true, l.textContent = T === "recover" ? S?.local ? S.already ? "上次已完成取回，已解锁。" : "云端已过期，继续游戏将从原档补算。" : "取回完成。" : "已解除本机锁定。") : S.mode === "idle" ? l.textContent = A ? "未找到云端进度，可能已过期或清空。可选择恢复本机存档。" : "服务空闲，可接收新的进度。" : l.textContent = (S.fault ? "服务保存中断 · " : S.dead ? "已遇难 · " : S.mode === "ready" ? "等待取回 · " : "正在运行 · ") + "第 " + S.day + " 天 · 已推进 " + Math.floor(S.elapsed) + " 秒 · " + (S.auto ? S.action || "自主求生" : "主控暂停");
      } catch (S) {
        l.textContent = S.message + (A && co() ? " 若值守已失效，可恢复本机存档。" : "");
      } finally {
        u = false, c.disabled = o.disabled = s.disabled = false, p();
      }
    }
    o.oninput = () => {
      d = "", l.textContent = "", p();
    }, n.oncancel = (T) => {
      T.preventDefault(), g();
    }, p(), document.body.append(n), n.showModal();
  }
  var i3 = false;
  async function ng(e) {
    if (i3 || !kn) return;
    let t = e.nextElementSibling;
    i3 = true, e.disabled = true;
    try {
      let r = Pc(kn), i = hu(crypto.getRandomValues(new Uint8Array(32))), n = hu(crypto.getRandomValues(new Uint8Array(16)));
      t.textContent = "正在唤醒新加坡服务，首次连接可能需要 90 秒…";
      let o = await lo(r, i, "status");
      Tt(o.mode === "idle", "当前无法建立试用会话。");
      let s = 16 + parseInt(n.slice(0, 10), 16), l = rr + ":" + s, a = new di(null, true, true, { region: "sg-4", seed: 6205 });
      a.d.awayAt = Date.now(), a.d.harborRevision = 4, Tt(!localStorage.getItem(l), "临时位置占用，请稍后重试。");
      let c;
      try {
        Tt(a.save(s), "浏览器空间不足，无法生成样本。"), c = localStorage.getItem(l), Tt(c, "无法生成样本。");
      } finally {
        localStorage.removeItem(l);
      }
      let u = { id: n, generation: o.generation }, d = await qa(c), f = await lo(r, i, "start", { ...u, save: c, hash: d });
      mu({ ...u, source: d }, f), t.textContent = "示例街区已交接，等待服务器独立推进…", await new Promise((p) => setTimeout(p, 6700));
      let y = await lo(r, i, "status", void 0, void 0, !!o.retention), g = await lo(r, i, "claim", u);
      mu({ ...u, source: d }, g), Tt(g.mode === "ready" && await qa(g.save) === g.hash, "示例存档校验失败。"), rg(g.save, { id: n, start: a.d.time });
      let M = await lo(r, i, "finish", { ...u, hash: g.hash });
      Tt(M.mode === "idle", "未确认释放示例街区。"), Tt(y.elapsed > 0 && g.elapsed >= y.elapsed, "取回成功，未能确认独立推进。"), t.textContent = "连接正常。服务器已独立推进 " + Math.floor(y.elapsed) + " 秒，" + (o.retention ? "已从加密缓存重建街区，" : "") + "示例取回、校验及释放均成功。";
    } catch (r) {
      t.textContent = r.message || "连接未完成，请稍后再试。";
    } finally {
      i3 = false, e.disabled = false;
    }
  }
  var s3 = 2 * Math.PI, { sin: wr, cos: og, round: ht, floor: Hc, ceil: B0, max: dn, min: uo, abs: Yo } = Math;
  function W0(e, t = 1) {
    let r = (d) => ht(d * t) / t, i = 1 / t, n = (d) => d < 0 ? uo(-i, r(d)) : dn(i, r(d));
    function o(d, f, y, g = 1, M = 1) {
      e.fillStyle = d, e.fillRect(r(f), r(y), n(g), n(M));
    }
    function s(d, f, y, g, M, p = 1) {
      let m = dn(1, B0(dn(Yo(g - f), Yo(M - y)) * t));
      for (let T = 0; T <= m; T++) o(d, f + (g - f) * T / m, y + (M - y) * T / m, p, p);
    }
    function l(d, ...f) {
      let y = f.filter((M, p) => p % 2), g = dn(...y) * t;
      for (let M = B0(uo(...y) * t); M < g; M++) {
        let p = M / t, m = [];
        for (let T = 0; T < f.length; T += 2) {
          let A = (T + 2) % f.length, S = f[T + 1], V = f[A + 1];
          (S <= p && V > p || V <= p && S > p) && m.push(f[T] + (f[A] - f[T]) * (p - S) / (V - S));
        }
        m.sort((T, A) => T - A);
        for (let T = 0; T + 1 < m.length; T += 2) o(d, r(m[T]), p, r(m[T + 1]) - r(m[T]), i);
      }
    }
    function a(d, f, y, g, M = g) {
      let p = dn(1, ht(M * t));
      for (let m = -p; m <= p; m++) {
        let T = r(g * Math.sqrt(1 - m * m / (p * p)));
        o(d, f - T, y + m / t, i + 2 * T, i);
      }
    }
    function c(d, f, y, g) {
      let M = e.createRadialGradient(f, y, 0, f, y, g);
      M.addColorStop(0, d), M.addColorStop(1, d.slice(0, 7) + "00"), o(M, f - g, y - g, g * 2, g * 2);
    }
    function u(d, f, ...y) {
      let g = e.createLinearGradient(0, d, 0, d + f);
      return y.forEach((M, p) => g.addColorStop(p / (y.length - 1), M)), g;
    }
    return { box: o, line: s, shape: l, oval: a, glow: c, ramp: u };
  }
  function iE(e, t, r, i) {
    let n = r < 0.81, o = r < 1.21, s = ht(t * (n ? 0.443 : 0.553)), l = ht(e * (n ? 0.832 : 0.834)), a = s - (n ? 89 : 90), c = ht(e * (n ? 0.445 : o ? 0.489 : 0.608)), u = s - (n ? 48 : 51), d = uo(32, ht(e * 0.089)), f = ht(e * (n ? 0.779 : o ? 0.703 : 0.679)), y = ht(t * (n ? 0.704 : 0.82)), g = 73853, M = () => (g = Math.imul(g, 1664525) + 1013904223 >>> 0) / 4294967296, p = (te, se) => Hc(te + (se - te + 1) * M()), m = (te) => te[p(0, te.length - 1)], T = () => {
      let te = document.createElement("canvas");
      return te.width = e * i, te.height = t * i, te;
    }, A = T(), S = T(), V = A.getContext("2d"), $ = S.getContext("2d");
    V.scale(i, i), $.scale(i, i);
    let { box: N, line: O, shape: R, oval: F, glow: W, ramp: H } = W0(V, i), D = "#11232c", v = "#182d35", b = "#415056", k = "#0b1b26";
    N(H(0, s, "#173142", "#285364", "#577b82", "#b99c8c", "#f5bb8a"), 0, 0, e, s), W("#ff9b59dd", c, u, s * 0.95), W("#ffc177dd", c, u, s * 0.58);
    function h(te, se, pe, _e, Ae, Oe) {
      for (let Le = 0; Le < pe; Le += p(5, 11)) {
        let ue = dn(2, ht(_e * (0.3 + wr(Le / pe * Math.PI)) * (0.3 + 0.62 * M()))), he = se + ht(3 * wr(Le * 0.125) + wr(Le * 0.076) * 3), ae = p(7, 22);
        F(Oe, te + Le, he - ue + 2, ae, ue), N(Oe, te + Le - ae - 4, he + 2, p(7, 28)), F(Ae, te + Le, he - ue, ae + 1, ue), N(Ae, te + Le - ae, he - 7, ae * 2 + 1, 6);
      }
    }
    for (let te = 0; te < 60; te++) {
      let se = p(-50, e), pe = p(0, s - 12);
      N(pe < s * 0.45 ? "#9bcfc51e" : "#ffd7963c", se, pe, p(6, 68), p(1, 2));
    }
    for (let te = 0; te < 13; te++) {
      let se = p(-100, e), pe = p(0, u - 47);
      h(se, pe, p(15, 68), p(2, 9), "#37556454", "#ffcf9436");
    }
    h(-30, ht(s * 0.6), ht(e * 0.39), 24, "#425866", "#c98e76"), h(-30, ht(s * 0.46), ht(e * 0.47), 24, "#304b5c", "#937477"), h(-25, ht(s * 0.29), ht(e * 0.36), 32, "#223f50", "#5e626b"), h(e * 0.7, ht(s * 0.36), ht(e * 0.44), 32, "#304958", "#d3936e"), h(e * 0.79, ht(s * 0.26), ht(e * 0.32), 38, "#213b49", "#7f7373");
    for (let [te, se, pe] of [[-48, -91, -55], [-31, -31, -17], [30, 42, 68], [46, 89, 111]]) {
      let _e = ht(s * 0.32);
      R(H(_e, u - _e, "#ffcf8300", "#ffd79422", "#ffba6e00"), c + te, _e, c + se, u, c + pe, u);
    }
    for (let te = 0; te < 33; te++) {
      let se = p(0, e), pe = p(ht(s * 0.41), s - 14), _e = p(10, 54);
      N("#ffc2855b", se, pe, _e), N("#89596946", se + 4, pe - p(1, 6), _e + 15, p(1, 3));
    }
    W("#ffb056ad", c, u, 100), W("#ffdc85ee", c, u, 51), F(H(u - d, d * 2, "#fffae2", "#ffe7a3", "#ffb566"), c, u, d);
    for (let te of [-8, 3, 8, 11, 18, 22]) {
      let se = u + te, pe = c + p(-50, 5);
      N("#ff99534b", pe, se, p(24, 61), te > 17 ? 2 : 1), N("#ffe8b46e", pe - 12, se + 2, 26);
    }
    function x(te, se, pe) {
      let _e = 0;
      for (let Ae = 0; Ae < e; Ae++) {
        _e = 0.85 * _e + M() * 2.5 - 1.2;
        let Oe = 1 - uo(1, Yo(c - Ae) / (e * 0.42)), Le = te + ht(se * (Oe * 0.6 + 0.12 * wr(0.072 * Ae) + 0.23 * wr(0.042 * Ae + 9) + 0.16 * wr(0.16 * Ae)) + _e);
        N(pe, Ae, Le, 1, s - Le);
      }
    }
    x(s - 42, 22, "#946f705b"), x(s - 35, 22, "#725c6770");
    function E(te, se, pe, _e, Ae, Oe, Le) {
      if (N(Ae, te, se, pe, _e), N(Oe, te + pe - 3, se, 3, _e), N(Ae, te + 1, se - 1, pe - 3), pe > 8 && N(Ae, te + 3, se - 3, p(2, pe - 4), 2), M() < 0.6 && N(Ae, te + 3, se - p(4, 8), 1, 7), Le) for (let ue = 4; ue < _e - 1; ue += 4) for (let he = 2; he < pe - 4; he += 3) M() < 0.38 && N(M() < 0.092 ? "#f7b477" : "#3b434c99", te + he, se + ue, p(1, 2), 2);
    }
    for (let te = 0; te < 2; te++) for (let se = -2; se < e; ) {
      let pe = p(4, 11 + te * 6), _e = p(8, 29 + te * 10) + (M() < 0.14 ? p(16, 33) : 0), Ae = uo(1, Yo(c - se) / (e * 0.2)), Oe = ht(_e * (0.33 + 0.65 * Ae));
      E(se, s - Oe, pe, Oe, te ? "#5d6167" : "#8b7572", te ? "#6b6467" : "#967772", te), se += pe + p(-2, 3);
    }
    W("#ffb36aa3", c, u + 5, 103), N(H(s - 65, 65, "#ffc68c00", "#efab7570"), 0, s - 65, e, 65);
    function j(te, se, pe, _e = 1) {
      let Ae = "#36434d", Oe = "#744f4c", Le = se - pe, ue = (he, ae, fe, me, ke = 1) => O(Ae, te + _e * he, se + ae, te + _e * fe, se + me, ke);
      if (ue(-10, 0, -3, -pe * 0.49, 2), ue(10, 0, 4, -pe * 0.49, 2), ue(-4, -pe * 0.49, -4, -pe * 0.74, 2), ue(4, -pe * 0.48, 4, -pe * 0.74, 2), ue(-5, -pe * 0.48, 6, -pe * 0.48, 2), ue(0, -pe * 0.73, -2, -pe, 2), ue(-pe * 0.3, -pe * 0.72, pe * 0.54, -pe * 0.8, 2), ue(-pe * 0.3, -pe * 0.66, pe * 0.54, -pe * 0.76), ue(-pe * 0.28, -pe * 0.72, -2, -pe), ue(-2, -pe, pe * 0.51, -pe * 0.8), ue(-2, -pe, pe * 0.26, -pe * 0.78), ue(pe * 0.45, -pe * 0.76, pe * 0.45, -pe * 0.33), i > 1) {
        for (let he = 0; he < 11; he++) {
          let ae = -0.29 + 0.074 * he;
          ue(ae * pe, -pe * (0.69 + 0.1 * ae), (ae + 0.037) * pe, -pe * (0.74 + 0.1 * ae), 0.5), ue((ae + 0.037) * pe, -pe * (0.74 + 0.1 * ae), (ae + 0.074) * pe, -pe * (0.69 + 0.1 * ae), 0.5);
        }
        for (let he = 0; he < 3; he++) {
          let ae = he % 2 ? 1 : -1;
          ue(ae * (9 - 2 * he), -pe * 0.16 * he, -ae * (7 - 2 * he), -pe * 0.16 * (he + 1), 0.75);
        }
      }
      N(Ae, te + _e * pe * 0.45 - 1, se - pe * 0.33, 3, 2), N(Oe, te - 4, se - pe * 0.75, 9, 5), N("#dfa675", te + 1, se - pe * 0.73, 3, 2), N("#ff8856", te - 2, Le - 2, 2, 2);
    }
    let w = ht(e * (o ? 0.247 : 0.407));
    j(w, s - 3, 57), j(w - 39, s - 3, 44), o || j(w - 102, s - 2, 73, -1);
    for (let te = 0; te < 32; te++) {
      let se = p(0, w), pe = p(5, 14);
      E(se, s - pe, 13, pe, "#37434d", "#494f55", true);
    }
    for (let te = 0; te < 4; te++) {
      let se = w - p(35, 65), pe = s - p(28, 43);
      N("#35434d", se, pe, 4, s - pe), N("#c48867", se + 3, pe, 1, s - pe), N("#a8705c", se, pe + 6, 4, 4);
      for (let _e = 0; _e < 23; _e++) F("#35424e30", se - _e * 2, pe - 2 - _e + p(-4, 1), 3 + Hc(_e / 3), p(2, 6));
    }
    N("#34404a", 0, s - 3, w + 14, 3), N(H(s - 22, 22, "#ffdfb000", "#efb88a70"), 0, s - 22, e, 22);
    for (let te = 0; te < 17; te++) {
      let se = ht((0.08 + 0.044 * te) * e);
      Yo(se - c) < d * 0.77 || (N("#fff1b6", se, s - 3, 1.6, 0.7), W("#ffb562a6", se, s - 3, 4));
    }
    N(H(s, t - s, "#c2937c", "#55717b", "#244858", "#163440", "#11252e"), 0, s, e, t - s);
    let Y = [];
    for (let te = 0; te < e * 4; te++) {
      let se = p(0, e), pe = M() ** 1.6, _e = s + ht((t - s) * pe), Ae = m(["#ffdab247", "#1a344666", "#3b475561", "#c6e4e145"]);
      N(Ae, se, _e, 3 + pe * 23 * M(), p(1, 1 + Hc(pe * 1.75)));
    }
    for (let te = 0; te < 480; te++) {
      let se = M() ** 1.42, pe = s + ht((t - s) * se), _e = 0.5 + se, Ae = c + ht((M() + M() - 1) * 89 * _e), Oe = m(["#ffeb9d", "#ffc27c", "#f39b62", "#fb824c"]);
      V.globalAlpha = (1 - se) * (0.36 + M() * 0.63), N(Oe, Ae, pe, p(2, 13) * _e), te % 3 === 1 && Y.push([Ae, pe, M() * s3, p(2, 11), 1 - se]);
    }
    V.globalAlpha = 1;
    for (let te = 0; te < 42; te++) N("#e9e0ba50", p(0, e), s + p(0, 5), p(3, 45));
    for (let te = 0; te < 66; te++) {
      let se = te / 66, pe = (8 + 19 * se) * wr(te * 42.12);
      N("#ffedab8f", c + pe, s + se ** 1.5 * (y - s), 3 + 4 * og(te) ** 2, 0.5);
    }
    function U(te, se) {
      R("#293943", te - 34, se - 10, te + 22, se - 8, te + 35, se - 12, te + 29, se - 1, te + 25, se + 1, te - 30, se), N("#6d4d48", te - 30, se - 2, 57, 2), N("#3c454d", te - 28, se - 22, 10, 14), N("#8e766b", te - 18, se - 21, 2, 12), N("#42424a", te - 30, se - 24, 14, 5), N("#d88f5f", te - 24, se - 22, 2), N("#37444d", te - 23, se - 31, 1, 9), N("#37444d", te - 26, se - 28, 7);
      for (let pe = 0; pe < 3; pe++) {
        let _e = te - 13 + 12 * pe;
        N(pe === 1 ? "#484b50" : "#7b514c", _e, se - 15, 11, 6), N("#cb8961", _e, se - 15, 11);
        for (let Ae = 1; Ae < 10; Ae += 2) N("#282b3677", _e + Ae, se - 14, 0.5, 5);
      }
      for (let pe = 0; pe < 5; pe++) N(pe === 3 ? "#ffdd96" : "#162938", te - 29 + 2.5 * pe, se - 23, 1.5, 2);
      for (let pe = 0; pe < 11; pe++) N("#a18b74", te - 24 + 5 * pe, se - 7, 1.5, 0.7);
      O("#b67250", te - 32, se - 3, te + 28, se - 3, 0.5), O("#43404a", te - 23, se - 29, te + 20, se - 18, 0.5), O("#3a3f47", te - 23, se - 26, te - 31, se - 10, 0.5), N("#35404a", te - 10, se - 22, 6, 7), N("#b55e42", te - 10, se - 20, 6, 2), O("#344249", te + 20, se - 18, te + 20, se - 6), O("#4b484a", te + 20, se - 19, te + 29, se - 10);
      for (let pe = 0; pe < 37; pe++) N("#26384577", p(te - 34, te + 25), se + p(0, 8), p(2, 11));
      N("#ffd688", te + 20, se - 20, 1, 2);
    }
    U(w + 14, s + 12);
    let q = s + 19, B = dn(l - 78, c + d + 4);
    R("#233841", B - 7, q, B, q - 4, B + 13, q - 7, l - 36, s - 11, l - 11, s - 25, l + 38, s - 20, e, s - 36, e, q + 4);
    for (let te = 2; te >= 0; te--) for (let se = B + te * 13; se < e; ) {
      let pe = q - te * 10 + p(-1, 2), _e = se + p(2, 10), Ae = _e + p(3, 10), Oe = pe - p(5, 12);
      R(m(["#32444c", "#21333d", "#162e39"]), se, pe, _e, Oe, Ae, Oe + 2, Ae + 3, pe), R("#495051", se, pe, _e, Oe, _e + p(1, 4), Oe + 1, se + 5, pe - 2), M() > 0.35 && O("#a3745a", _e, Oe, _e + p(1, 5), Oe), M() > 0.55 && N("#d6875a", se + 3, pe - 2, 3), se = Ae - 2;
    }
    for (let te = 0; te < 100; te++) N(m(["#28374577", "#172e3c88"]), p(B, e), q + p(0, 16), p(3, 13));
    for (let te = 0; te < 19; te++) N("#d2ad867f", p(B, e), q + p(1, 5), p(3, 9));
    for (let te = 0; te < 45; te++) {
      let se = q + 4 + te * 0.85;
      N(te % 4 ? "#ffd69b63" : "#f59e6099", l + wr(te * 8.3) * (3 + te * 0.36), se, 2 + te % 6, 0.5);
    }
    function _(te, se, pe) {
      N(v, te - 1, se - pe, 2, pe);
      for (let _e = 0; _e < 5; _e++) {
        let Ae = se - pe + _e * pe * 0.15, Oe = 2 + _e * 1.6;
        R(_e > 3 ? v : "#243944", te - Oe, Ae + Oe, te, Ae - 3, te + Oe, Ae + Oe, te, Ae + Oe - 2);
      }
    }
    for (let te = 0; te < 22; te++) _(p(l + 18, e + 5), s - p(10, 17), p(13, 41));
    for (let te = 0; te < 6; te++) _(l - p(22, 35), s - p(0, 7), p(15, 29));
    function Q(te, se) {
      N("#684f4c", te, se - 14, 22, 14), N("#d18e66", te, se - 14, 9, 14);
      for (let pe = 1; pe < 7; pe++) N("#48263665", te, se - 14 + pe * 2, 22, 0.5);
      R("#ad6f55", te, se - 14, te + 5, se - 20, te + 10, se - 14), N(v, te + 15, se - 24, 3, 9), R(v, te - 3, se - 13, te + 4, se - 22, te + 17, se - 22, te + 25, se - 13, te + 9, se - 13, te + 4, se - 19, te - 1, se - 13), O("#fdba72", te - 3, se - 14, te + 4, se - 22, 0.75), N("#bc8364", te + 4, se - 22, 13, 0.6);
      for (let pe = 0; pe < 3; pe++) N("#49606b", te + 7 + pe * 2, se - 20 + pe * 2, 10, 0.5);
      N("#ffe9a0", te + 2, se - 10, 2, 3), N("#4c3e42", te + 5, se - 9, 3, 9), N("#f8a461", te + 12, se - 10, 2, 4), N("#ffeaa5", te + 16, se - 10, 2, 4), W("#ff9c4f6b", te + 15, se - 8, 10), N("#293642", te - 3, se, 29, 2);
    }
    Q(l + 9, s - 17);
    let K = l, Z = s - 18;
    R("#39414a", K - 13, Z, K - 7, a + 9, K + 6, a + 9, K + 13, Z), R("#daab82", K - 12, Z, K - 7, a + 9, K + 3, a + 9, K + 5, Z), R("#ffdb95", K - 11, Z, K - 7, a + 10, K - 3, a + 10, K - 6, Z);
    for (let te = 0; te < 2; te++) {
      let se = a + 16 + 27 * te, pe = 7 + 2 * te;
      R("#7d413d", K - pe, se, K + pe, se, K + pe + 1, se + 11, K - pe - 1, se + 11), N("#b84933", K - pe, se, pe + 2, 11), N("#ed773e", K - pe, se, 3, 11);
    }
    for (let te = 0; te < 13; te++) {
      let se = a + 12 + 4 * te, pe = 6 + te * 0.37;
      N("#6e3c3647", K - pe, se, 2 * pe, 0.5), N("#71453957", K - (te % 2 ? 1 : 4), se, 0.5, 4);
    }
    O("#ffdc8d", K - 7, a + 10, K - 12, Z, 0.75), O("#1e303c", K + 6, a + 10, K + 13, Z, 0.75), N("#1c2a34", K - 7, Z - 11, 5, 10), N("#664943", K - 6, Z - 10, 3, 8), N("#ffde89", K - 6, Z - 10, 3, 1), N("#d9aa65", K - 4, Z - 7, 0.5, 1), N("#263746", K - 14, Z - 4, 28, 5);
    for (let te = 0; te < 3; te++) N(D, K - 1, a + 19 + 18 * te, 3, 5), N("#ffb969", K - 1, a + 20 + 18 * te);
    N(D, K - 10, a + 6, 20, 4), N("#26333d", K - 13, a + 6, 26, 2), N("#4e3b3b", K - 6, a - 7, 12, 13), N("#ffe68f", K - 5, a - 5, 10, 10);
    for (let te = -11; te <= 11; te += 3) N(v, K + te, a + 1, 1, 5);
    N(v, K - 12, a + 1, 24);
    for (let te of [-9, 9]) O(v, K + te, a + 8, K + te * 0.63, a + 13, 0.8);
    N("#f4ac65", K - 13, a + 6, 12, 0.6), R("#172833", K - 11, a - 6, K, a - 14, K + 11, a - 6), R("#b74f3b", K - 10, a - 7, K, a - 13, K - 2, a - 7), O("#ffb863", K - 10, a - 7, K, a - 14, 0.6), N(v, K, a - 21, 1, 10), N("#e77a57", K, a - 22, 2, 2);
    function P(te, se, pe, _e, Ae, Oe, Le, ue = 1) {
      let he = B0(Yo(_e - se)), ae = pe;
      for (let fe = 1; fe <= he; fe++) {
        let me = fe / he, ke = pe + (Ae - pe) * me + 4 * Oe * me * (1 - me);
        te(Le, se + (_e - se) * (fe - 1) / he, ae, se + (_e - se) * me, ke, ue), ae = ke;
      }
    }
    let C = W0($, i);
    function I(te, se, pe) {
      let { box: _e, line: Ae } = C;
      _e(k, te - 3, se, 7, pe), _e("#33434a", te + 3, se, 1, pe);
      for (let Oe of [8, 24]) {
        _e(k, te - 19, se + Oe, 40, 3), Ae(k, te - 13, se + Oe, te, se + Oe + 17, 2), Ae(k, te + 14, se + Oe, te, se + Oe + 17, 2);
        for (let Le of [-15, -9, 10, 16]) _e(k, te + Le - 1, se + Oe - 5, 3, 6);
      }
      _e(D, te - 7, se + 45, 7, 17), _e(k, te - 10, se + 44, 8, 16);
    }
    if (r > 1.21) {
      let te = ht(e * 0.046);
      I(te, 27, s + 92);
      for (let se = 0; se < 3; se++) P(C.line, -5, 9 + se * 9, te + 9, 31 + se * 7, 6, D), P(C.line, te + 10, 31 + se * 7, e * 0.54, -29 - se * 21, 38 + se * 2, D);
      for (let se = 0; se < 2; se++) P(C.line, te + 15, 49 - se * 13, e * 0.37, s - 19 - se * 11, 37, D);
    }
    let L = ht(e * 0.95), z = ht(t * (n ? 0.58 : 0.62));
    I(L, z, y - z + 80);
    for (let te = 0; te < 2; te++) P(C.line, e + 5, z - 55 - te * 8, L + 16, z + 4 + te * 16, 12, k, 2), P(C.line, L - 12, z + 3 + te * 16, e * 0.73, y + 36 + te * 14, 38, k);
    let G = f - uo(98, e * 0.25), J = f + uo(42, e * 0.119), X = y - 12, le = f + 46, de = s + 5, ce = (te, se) => ht(le + (te - le) * (se - de) / (X - de)), re = (te, se) => [ce(te, se), se], { box: ee, shape: ie, line: oe } = C;
    ie(D, G, X, J, X, J + 9, t, ce(G, t), t), ie("#132731", G, X, G, X + 16, ce(G, t), t + 12, ce(G, t), t);
    for (let te = X, se = 0; te < t; se++) {
      let pe = p(-2, 2) + G, _e = p(-1, 2) + J, Ae = ht((te - de) / (X - de) * 6) + 1;
      ie(m(["#38454a", "#2b3f45", "#3e4749", "#243740"]), ...re(pe, te), ...re(_e, te), ...re(_e, te + Ae - 1), ...re(pe, te + Ae - 1));
      let Oe = ce(pe, te), Le = ce(_e, te) - Oe;
      ee("#b57c57", Oe, te, Le * 0.34), ee("#98715a", Oe + Le * 0.34, te, Le * 0.24), ee("#748384", Oe + Le * 0.58, te, Le * 0.37, 0.5);
      for (let ue = 0; ue < Le / 5; ue++) {
        let he = Oe + p(0, Le - 12);
        ee(he < f - 12 ? m(["#755c50", "#bf7750", "#614e46", "#172d37"]) : m(["#192c35", "#344951", "#172a34"]), he, te + p(1, Ae - 2), p(2, 11));
      }
      for (let ue = 0; ue < 4; ue++) {
        let he = ce(G + 4 + (J - G - 8) * ue / 3, te);
        ee("#0c212b", he, te + 2, 2, 1.5), ee("#cba67b", he, te + 2, 0.7, 0.5);
      }
      for (let ue = 0; ue < 7; ue++) {
        let he = Oe + (ue + 0.5) * Le / 8;
        ee(ue % 4 ? "#111e295e" : "#ffae685c", he, te + 1 + (ue * 7 + se) % 4 * (Ae - 2) / 4, Le * 0.09, 0.5);
      }
      se % 3 === 2 && oe(D, ...re(f - 47, te), ...re(f - 47, te + Ae - 1)), te += Ae;
    }
    function ge(te, se, pe) {
      ee(k, te - 4, se - pe, 9, pe + 2), ee("#344049", te - 3, se - pe, 2, pe), ee("#c98255", te - 4, se - pe, 1, pe * 0.67), ee("#856049", te - 4, se - pe, 9, 2), ee("#f5a668", te - 4, se - pe, 5);
      for (let _e = 0; _e < 3; _e++) ee(_e === 1 ? v : "#574a41", te - 5, se - pe + 5 + _e * 2, 11);
    }
    let we = ht(G + 6), xe = ht(ce(G, y + 17) + 4);
    ge(we, X + 3, 24), ge(xe, y + 18, 36), ge(J - 3, X, 20), P(oe, we, X - 12, xe, y - 8, 15, k, 2), P(oe, we, X - 12, xe, y - 8, 15, "#886451", 0.5), P(oe, we, X - 14, f - 25, X + 1, 4, D);
    function Ne(te, se, pe, _e, Ae) {
      for (let Oe = te; Oe < se; Oe += 2) {
        let Le = ht(pe + _e * (Oe - te) * 0.36 + wr(Oe * 0.16) * 3);
        ee(Ae, Oe, Le, 3, t - Le);
        for (let ue = 0; ue < 4; ue++) {
          let he = p(3, 24);
          oe(Ae, Oe, Le + 2, Oe + p(-9, 4), Le - he, p(1, 2)), he > 20 && ee("#4e4c44", Oe - 4, Le - he, 1, 3);
        }
      }
    }
    Ne(0, G - 1, X - 8, 1, k), Ne(J, e, y, -1, k), ie(k, 0, y + 12, f * 0.41, y - 9, G, y + 29, G + 24, t, 0, t);
    for (let te = 0; te < 24; te++) {
      let se = p(J + 4, e), pe = p(y, y + 38);
      oe("#132b34", se, pe, se - p(2, 14), pe - p(5, 25), 2);
    }
    oe(k, J - 6, y + 54, e + 5, y - 18, 7), oe("#455052", J - 6, y + 53, e + 5, y - 19, 1), oe(k, J - 13, t, e + 8, y + 2, 9), C.oval("#0d212c99", f + 6, y + 2, 27, 4), ie("#0c2229ca", f - 14, y - 3, f + 9, y - 4, f + 41, t, f + 11, t), nE($, f, y, i);
    let Ce = Array.from({ length: 9 }, () => [p(0, e), p(32, s - 72), M() * s3, p(2, 5)]), ye = Array.from({ length: 52 }, () => [M() * e, M() * t, M() * s3]);
    function be(te, se) {
      let pe = W0(te, i), { box: _e, line: Ae, shape: Oe, glow: Le } = pe;
      te.drawImage(A, 0, 0, e, t);
      for (let [fe, me, ke, Me] of Ce) {
        let Re = ((fe - se * (7 + Me)) % (e + 18) + (e + 18)) % (e + 18) - 9, Ee = me + 6 * wr(ke + se * 0.37), Ie = wr(se * 4 + ke);
        Ae(D, Re, Ee, Re - Me * 0.5, Ee - 2), Ae(D, Re - Me * 0.5, Ee - 2, Re - Me, Ee - 2 + Ie * 2), Ae(D, Re, Ee, Re + Me * 0.5, Ee - 2), Ae(D, Re + Me * 0.5, Ee - 2, Re + Me, Ee - 2 - Ie * 2);
      }
      for (let [fe, me, ke, Me, Re] of Y) {
        let Ee = 0.5 + 0.5 * wr(ke + se * 2);
        te.globalAlpha = Ee * Re, _e("#fff1b5", fe + ht(3 * wr(ke + se * 0.7)), me, dn(1, Me * Ee));
      }
      te.globalAlpha = 1;
      let ue = og(0.69 * se), he = ue * uo(e * 0.51, 295);
      if (Yo(ue) > 0.14) {
        let fe = 0.19 * Yo(ue), me = te.createLinearGradient(l, a, l - he, a);
        me.addColorStop(0, "#fff5ba"), me.addColorStop(1, "#ffe3a500");
        for (let ke = 1; ke <= 3; ke++) {
          te.globalAlpha = fe;
          let Me = ke * 14 * Yo(ue);
          Oe(me, l, a - 2, l - he, a - Me + 5, l - he, a + Me + 5, l, a + 2);
        }
        te.globalAlpha = 1;
      }
      let ae = dn(0, wr(0.69 * se)) ** 20;
      Le("#ffad49ae", l, a, 18 + ae * 26), Le("#fff497bf", l, a, 8 + ae * 16), _e("#fff8c0", l - 4, a - 2, 8, 5), ae > 0.2 && _e("#fff6caa9", l - 22 * ae, a, 44 * ae), wr(se * 3) > 0.2 && Le("#e75d3aaa", l, a - 22, 5);
      for (let fe = 1; fe <= 13; fe++) {
        let me = ht(fe * 0.09 * wr(fe * 0.65 - se * 5));
        _e("#b44732", l - fe, a - 21 + me, 1, 5 - Hc(fe * 0.32)), _e("#ef7739", l - fe, a - 21 + me);
      }
      for (let fe = 0; fe < 36; fe++) {
        let me = y - 61 + ht(fe * 0.23 + (1 + fe / 11) * wr(fe * 0.27 - se * 4) + 2 * wr(se * 2 + fe * 0.09));
        _e("#711e22", f - 5 - fe, me, 1, 4), _e("#ce4528", f - 5 - fe, me, 1, 3), _e("#ff7940", f - 5 - fe, me);
      }
      te.drawImage(S, 0, 0, e, t), Le("#ff9f489b", f + 18, y - 17, 16 + wr(se * 4)), Le("#ffce6eaf", f + 18, y - 17, 6), _e("#fffbd7", f + 17, y - 19, 2, 4);
      for (let fe of [15, 20]) _e("#81402f", f + fe, y - 20, 0.5, 6);
      _e("#ffc16aa3", f + 16, y + 2, 6, 0.5), _e("#ffbc6359", f + 18, y + 4, 8, 0.5);
      for (let [fe, me, ke] of ye) {
        let Me = (fe - se * (4 + ke) + e * 1e5) % e, Re = (me + t * 1e5 - se * 4 + 4 * wr(se * 2 + ke)) % t;
        Re < s * 0.74 || (te.globalAlpha = 0.33 * (1 + wr(se * 1.4 + ke)), _e("#ffcc81", Me, Re, ke > 5 ? 2 : 1));
      }
      te.globalAlpha = 1;
    }
    return { frame: be, beacon: l, lamp: a, w: e, h: t, density: i };
  }
  function nE(e, t, r, i) {
    e.save(), e.translate(t, r);
    let { box: n, shape: o, line: s, oval: l } = W0(e, i), a = "#0d1921", c = "#162732", u = "#28404b", d = "#996444", f = "#86412c", y = "#ce682b", g = "#f39a35", M = "#ffdb79";
    o(a, -11, -36, 11, -36, 13, -6, 16, -3, 16, 0, 6, 0, 3, -13, 1, -26, -4, -20, -8, -5, -7, 0, -19, 0, -19, -4, -15, -7), o(u, -10, -33, -3, -31, -7, -21, -10, -10, -14, -10), o(c, -4, -31, 1, -26, -5, -16, -8, -10, -11, -10), o(u, 5, -28, 10, -33, 12, -11, 8, -10), o(c, 4, -29, 8, -25, 7, -21, 12, -19, 8, -18, 9, -9, 6, -11), s(d, -11, -28, -15, -7), n("#3f3c3a", 6, -11, 7, 2), n("#735043", -15, -10, 7, 2), n("#845840", -19, -4, 5), n("#60503f", -18, -5, 4), n("#3d4341", 6, -3, 8), s(u, -8, -23, -4, -21), s("#41525a", 6, -19, 9, -17), o(a, -10, -61, 6, -62, 14, -56, 18, -42, 18, -35, 13, -33, 14, -28, 2, -26, -14, -31, -13, -36, -20, -37, -17, -53), o(f, -11, -58, 4, -61, 14, -51, 11, -39, 12, -29, 2, -28, -13, -32, -10, -42, -18, -42, -16, -53), o(y, -16, -53, -10, -58, -8, -49, -14, -34, -18, -40), o(g, -16, -53, -8, -59, -13, -49, -15, -45, -18, -43), s(M, -18, -44, -16, -53), s(M, -16, -53, -10, -58), n(a, -18, -40, 6, 3), s("#eb8d34", -18, -42, -14, -41, 2), o(y, 6, -59, 12, -55, 16, -44, 14, -45, 17, -40, 17, -36, 12, -36, 9, -44), o(f, 8, -53, 13, -43, 10, -45, 14, -41, 12, -36, 9, -37, 7, -47), n("#f4c66c", 12, -43, 4, 2), n(c, 13, -37, 5, 3), n(a, 13, -34, 4, 3), o("#aa4c2b", -9, -39, 6, -38, 11, -29, 1, -31, -10, -33), s(y, -12, -33, -6, -31), n(a, -16, -37, 4, 3), o(a, -10, -58, -11, -68, -7, -76, 1, -78, 7, -76, 10, -66, 8, -61, 11, -58), o(y, -10, -64, -9, -69, -6, -75, 1, -76, 7, -73, 9, -64, 6, -61, -3, -59), o(g, -10, -66, -6, -75, 1, -76, 5, -74, -3, -72, -6, -65, -9, -61), s(M, -10, -67, -6, -75), s(M, -6, -75, 0, -76), o("#a04b2d", 0, -74, 5, -73, 8, -67, 6, -62, -3, -61, 3, -66), s("#6c3830", 0, -74, 2, -68), s("#e59537", 0, -74, -3, -68), o("#762927", -12, -61, 6, -64, 10, -61, 4, -58, -9, -56), s("#ed5831", -11, -61, -5, -58, 2), s("#b03d2b", -10, -62, 6, -63), s(a, -9, -53, -12, -74), n(a, -13, -75, 2, 4), n(a, -12, -57, 20, 19), n(a, -10, -59, 15, 23), n("#36403e", -10, -55, 16, 17), n("#272f33", -7, -54, 13, 12), n("#51544a", -9, -56, 14, 5), n("#796345", -9, -56, 13), n("#172526", -11, -51, 17, 2), n("#545445", -8, -48, 12, 7), n("#363e3d", -8, -46, 12, 6), n("#262e31", -7, -42, 11);
    for (let p of [-8, 2]) n("#142329", p, -56, 2, 17), n("#947558", p, -49, 2, 2), n("#5f5340", p, -47, 2, 3);
    n("#977149", -4, -54, 4, 3), n("#e7b26e", -3, -54, 2, 2), n(a, -12, -41, 19, 7), n("#394344", -11, -40, 17, 4), n("#77614b", -10, -40, 15), n(a, -8, -40, 2, 5), n(a, 2, -40, 2, 5), n("#996347", -12, -52, 1, 10), s("#ffd394", -12, -74, -11, -63, 0.5), s("#fee999", -17, -51, -13, -53, 0.7), s("#ffa04a", 12, -53, 15, -45, 0.7), n("#b78756", -10, -55, 1, 11), n("#766c55", -5, -47, 6, 3), n("#353938", -4.5, -46.5, 5, 2), n("#e6924a", -3, -46, 2, 1);
    for (let p of [-8, 2]) n("#e5b36a", p, -49, 2, 0.6), n("#b2976c", p, -39, 2, 1), n("#261f23", p + 0.5, -38.5, 1, 0.5);
    for (let p = -8; p < 6; p += 2) n("#f1934f", p, -32 + (p + 8) * 0.21, 1, 0.5);
    l("#745347", -10, -38, 1.8, 2), l("#292e30", -10, -38, 1), s(a, 15, -32, 14, -23), s(a, 16, -32, 22, -23), n(a, 13, -23, 10, 3), n(a, 14, -21, 8, 10), n("#c3703b", 15, -20, 6, 6), n("#ffdf80", 16, -19, 4, 5), n("#fffbd3", 17, -19, 2, 4), n("#645341", 14, -13, 8), e.restore();
  }
