  function V0(e) {
    let t = e.getContext("2d", { alpha: false }), r = matchMedia("(prefers-reduced-motion: reduce)"), i, n, o = 0, s = performance.now(), l = null, a = false;
    function c(y) {
      if (!i) return;
      let g = (y - s) / 1e3;
      if (l) {
        l(t, i.w, i.h, i, y);
        return;
      }
      i.frame(t, r.matches ? 0 : g);
    }
    function u(y) {
      a || (y - o > 40 && !document.hidden && !document.querySelector("dialog[open]") && (c(y), o = y), (!r.matches || l) && (n = requestAnimationFrame(u)));
    }
    function d() {
      if (a || !e.clientWidth || !e.clientHeight) return;
      let y = e.clientWidth / dn(1, e.clientHeight), g = y < 0.81 ? 500 : y < 1.21 ? 395 : 360, M = uo(1600, dn(1, ht(g * y))), p = navigator.deviceMemory <= 4 ? 22e5 : 38e5, m = dn(1, uo(4, Hc(Math.sqrt(p / (M * g))), Hc(4096 / M), B0(e.clientHeight * (window.devicePixelRatio || 1) / g)));
      i && i.density === m && i.w === M && i.h === g || (e.height = g * m, e.width = M * m, t.setTransform(m, 0, 0, m, 0, 0), t.imageSmoothingEnabled = false, i = iE(M, g, y, m), e.style.transformOrigin = i.beacon / M * 100 + "% " + i.lamp / g * 100 + "%", c(performance.now()));
    }
    let f = new ResizeObserver(d);
    return f.observe(e), window.addEventListener("resize", d), d(), { play(y) {
      l = y || null, o = 0, cancelAnimationFrame(n), c(performance.now()), n = requestAnimationFrame(u);
    }, destroy() {
      a = true, f.disconnect(), window.removeEventListener("resize", d), cancelAnimationFrame(n), i = null;
    } };
  }
  var a3 = [["三天前", "三号码头", "海雾封了港。最后一班渡轮没能靠岸。", "傍晚，电台里传来船长的声音。「全员平安，原地等候。」"], ["两天前　02:00", "西湾疗养院", "病房突然停了电。值夜护士举起手电，", "看见刚刚咽气的病人坐了起来，一口咬住了护工的手。"], ["两天前　06:20", "出城公路", "天刚亮，被咬的护工也开始扑人。", "救护车一响笛，整条街的丧尸都追了上去。"], ["昨夜　21:04", "海岸电台", "「全员平安，原地等候。」你听见了第七声鸟叫。", "每隔四十二秒，船长的停顿、鸟叫，连杂音都一模一样。"], ["昨夜　23:10", "最后一扇亮着的窗", "电台一直在放录音。码头上，等船的人越来越少。", "你带着急救包独自离开，找了间空屋，锁上了门。"], ["今晨　05:50", "急救包", "盒子里整整十瓶血清。护士在盖子上写了两行字。", "「被咬后，赶在倒计时结束前用。过了那个时候就晚了。」"], ["今晨　06:10", "临时住处", "窗外，一个人影蹲在街角。你把呼吸放轻，等它走远。", "先翻翻柜子，找点吃的和水。确认整栋楼安全，才好在这里安家。"], ["第 1 天", "雾港", "第四十二秒，熟悉的鸟叫声没来。一个陌生人接上了话。", "「岸上还有人吗？听得到的话，天黑以后，点一盏灯。」"]];
  function sg(e, t, r, i, n) {
    let { sin: o, cos: s, round: l, min: a, max: c, floor: u } = Math, d = (N, O, R, F = 1, W = 1) => {
      e.fillStyle = N, e.fillRect(O, R, F, W);
    }, f = (N, O, R, F) => {
      let W = e.createLinearGradient(0, N, 0, N + O);
      return W.addColorStop(0, R), W.addColorStop(1, F), W;
    }, y = (N, O, R, F) => {
      let W = e.createRadialGradient(N, O, 0, N, O, R);
      W.addColorStop(0, F), W.addColorStop(1, "transparent"), d(W, N - R, O - R, 2 * R, 2 * R);
    }, g = (N, O, R, F) => {
      e.fillStyle = F, e.beginPath(), e.arc(N, O, R, 0, 2 * Math.PI), e.fill();
    }, M = i < 5, p = i === 5, m = M ? "#23394a" : "#faab75", T = M ? "#08161f" : "#241f29";
    d("#0c171f", 0, 0, t, r);
    let A = a(r / 285, t / 268) * (i === 3 || p ? 1.14 : 0.96) * (1 + n * 8e-3);
    e.save(), e.translate(t * 0.5 + o(n * 0.35) * 3 * A, r * 0.407), e.scale(A, A);
    let S = Math.ceil(t / A) + 60, V = Math.ceil(r / A) + 60;
    d(f(-V / 2, V, "#152934", "#071821"), -S, -V, S * 2, V * 2), d(f(-153, 195, M ? "#0b2136" : "#35536a", m), -221, -171, 432, 216);
    let $ = 63 - n * 0.6;
    g($, -61, 19, M ? "#bec7bc" : "#ffefbd"), y($, -60, 85, M ? "#b1cccc4f" : "#ffaf5a94");
    for (let N = 0; N < 3; N++) for (let O = 0; O < 38; O++) {
      let R = -238 + 13 * O + N * 8, F = 29 + u((1 + o(O * 85 + N * 36)) * 24) - N * 15, W = -F - 9;
      d((M ? ["#233848", "#162b38", "#0b1d2a"] : ["#b77c67", "#815761", "#3b3e51"])[N], R, W, 15, 78 - W), O % 4 === 0 && d("#273a45", R + 3, W - 8, 1, 10);
      for (let H = 0; H < 6; H++) for (let D = 0; D < 3; D++) o(6 * O + D * 21 + N - H * 4) > 0.42 && d(M ? O % 5 ? "#67838c" : "#fbad61" : "#efad72", R + 3 + 4 * D, W + 4 + 6 * H, 2, 2);
    }
    if (M) for (let N = 0; N < 112; N++) {
      let O = (N * 151 - n * 18 + 500) % 412 - 207, R = (N * 47 + n * 91) % 190 - 166;
      d("#abc8d34d", O, R, 1, 4), d("#77929c77", O - 1, R + 4, 1, 3);
    }
    else for (let N = 0; N < 7; N++) {
      let O = 31 * N - 140 + n * 6, R = o(N * 11) * 6 - 84 + N, F = l(o(n * 5 + N));
      d("#36424b", O, R, 3, 1), d("#36424b", O - 2, R + F, 2, 1), d("#36424b", O + 3, R + F, 2, 1);
    }
    for (let N of [-211, -123, -37, 48, 132, 204]) d("#20323a", N, -177, 9, 218), d(T, N, -177, 7, 221), d(M ? "#304151" : "#cf8b53", N + 7, -152, 1, 188);
    d(T, -230, -96, 460, 7), d(T, -225, 5, 451, 17);
    for (let N of [-117, -31, 54]) {
      d(M ? "#6d93a9" : "#efbb79", N, -88, 0.7, 93);
      for (let O = 0; O < 3; O++) d(M ? "#8bd1e50f" : "#fff3c215", N + 3 + O * 4, -89, 1 + O, 93);
    }
    d(M ? "#64768c" : "#e7ac6d", -211, 5, 416, 1);
    for (let N of [-1, 1]) {
      let O = N < 0 ? -S : 195;
      d(T, O, -V, S - 195, V * 2);
      for (let R = 0; R < 10; R++) d(R % 2 ? "#11202b" : "#172933", N * (148 + R * 7), -210, 7, 241);
    }
    d(f(18, 157, M ? "#413337" : "#c88253", "#1b1d27"), -S, 18, 2 * S, V);
    for (let N = 0; N < 18; N++) {
      d("#221b254d", -S, 28 + N * N * 1.6, 2 * S, 2);
      for (let O = 0; O < 20; O++) d("#fcc99019", o(O * 2 - N * 7) * 207, 22 + N * N * 0.87 + O % 6, 22 + 9 * s(N + O), 1);
    }
    if (!M) {
      y(84, 0, 141, "#ffca7759");
      for (let N = 0; N < 120; N++) for (let O of [-2, -1, 0, 1]) d("#ffdb8127", 80 * O + N * 0.51, 18 + N, 69, 1);
    }
    if (d("#141a23", -188, 24, 66, 12), d("#935843", -187, 24, 62, 3), d("#ac8562", -179, 28, 55, 6), d("#122330", -194, 13, 65, 11), d("#978369", -185, 16, 55, 5), i === 3) {
      for (let N = 0; N < 94; N++) d(N % 3 ? "#686d6c" : "#cfb892", 59 - N * 1.12, -50 - N, 3, 2);
      d("#0e151ae0", -89, 31, 196, 10), d("#0d161d", -93, -53, 181, 89), d("#774432", -91, -55, 174, 86), d("#e69354", -89, -55, 171, 3), d("#24232a", -85, -48, 163, 74), d("#4c3e39", -82, -45, 81, 68);
      for (let N = 0; N < 22; N++) {
        d("#161b20", -81, -44 + 3 * N, 80, 2);
        for (let O = 0; O < 25; O++) d("#95674c", -81 + 3 * O + 1, -44 + 3 * N);
      }
      d("#171f22", 4, -43, 70, 25), d("#e6a156", 6, -41, 66, 20);
      for (let N = 0; N < 21; N++) d("#643523", 8 + 3 * N, -41, 1, N % 5 ? 4 : 8);
      for (let N = 0; N < 61; N++) {
        let O = l(o(N * 1.3 + n * 4.1) * o(N * 0.09 + n) * 4 * (o(n * 5) * 0.35 + 0.65));
        d("#683128", 8 + N, -27 + O, 1, 1);
      }
      d("#ffeaaa", 41 + o(n * 1.7) * 5, -42, 1, 21), y(39, -29, 54, "#ffb05454");
      for (let N of [17, 58]) g(N, 5, 15, "#0d1619"), g(N, 3, 14, "#936344"), g(N, 2, 12, "#253036"), g(N, -1, 9, "#374348"), d("#faebbc", N - 5, -8, 2, 5);
      g(38, 5, 2, "#ffac61"), y(38, 5, 12 + 3 * o(n * 6), "#ff762cee");
      for (let N of [17, 58]) {
        for (let O = 0; O < 17; O++) {
          let R = O * 0.28 - 3.8;
          d(O % 4 ? "#967861" : "#e6bb80", N + 15 * s(R), 2 + 15 * o(R), 0.7, O % 4 ? 1 : 2);
        }
        d("#39312e", N - 3, -9, 1.5, 7), d("#efc68b", N - 3, -9, 0.6, 6);
      }
      for (let N of [-79, 72]) for (let O of [-43, 19]) g(N, O, 1.5, "#ad8a61"), d("#31292a", N - 1, O, 2, 0.5);
      for (let N = 0; N < 8; N++) d("#753c25", 9 + N * 8, -37, 1, 0.6);
    } else if (p) {
      d("#171b26", -101, 36, 205, 18), d("#4c382a", -100, -68, 197, 111), d("#bd8359", -101, -68, 198, 5), d("#172729", -95, -62, 186, 100);
      for (let N = 0; N < 2; N++) for (let O = 0; O < 5; O++) {
        let R = -84 + 36 * O, F = -58 + N * 48;
        d("#0b1b1e", R - 3, F + 6, 28, 38), d("#578488", R + 5, F, 10, 9), d("#ce6048", R + 3, F, 14, 5), d("#f8b271", R + 3, F, 13, 1), d("#49737c", R + 2, F + 7, 16, 35), d("#92bdb4", R, F + 10, 20, 30), d("#114450", R + 1, F + 12, 18, 27), d("#43acaa", R + 1, F + 15 + o(O + n), 18, 22), d("#adf0c9", R + 1, F + 15 + o(O + n), 18, 2), d("#edd3a2", R, F + 21, 20, 11), d("#bb503b", R + 9, F + 23, 3, 7), d("#bb503b", R + 7, F + 25, 7, 3), d("#fffed794", R + 2, F + 9, 2, 29), d("#caebe2", R + 4, F + 8, 10, 0.75), d("#753d36", R + 3, F + 4, 14, 0.8);
        for (let W = 0; W < 6; W++) d("#fca969", R + 4 + W * 2, F + 1, 0.55, 2);
        d("#ecffcf8f", R + 16, F + 13, 1, 19), d("#8bd7c4", R + 5, F + 36, 9, 0.7);
        for (let W = 0; W < 3; W++) d("#7c513c", R + 14, F + 23 + W * 2, 3, 0.5);
        g(R + 6 + O % 3, F + 18 + o(O + n) * 0.8, 0.7, "#edfff4b3");
      }
      d("#624334", -104, 41, 204, 10), d("#d28a54", -104, 42, 204, 2);
      for (let N of [-71, 53]) d("#d4b982", N, 38, 14, 12);
      for (let N of [-71, 53]) d("#584439", N + 2, 40, 10, 7), d("#efc577", N + 3, 43, 8, 3), d("#fff0a7", N + 3, 43, 8, 0.6);
      y(-82 + n * 22, -52, 76, "#f2d99832");
    } else {
      let N = -104;
      d("#1a1c24", N - 54, -148, 107, 186), d("#533932", N - 73, -148, 112, 189);
      for (let O = 0; O < 2; O++) {
        let R = N - 69 + O * 52;
        d("#85513c", R, -142, 49, 175), d("#4e3430", R + 4, -137, 41, 161), d("#704333", R + 6, -134, 38, 157), d("#ffb965", R + 43, -132, 1, 155), d("#e0b171", R + (O ? 7 : 40), -49, 3, 14);
        for (let F = 0; F < 24; F++) d(F % 3 ? "#2f1d232e" : "#ffbb7136", R + 8 + F * 1.34, -130 + F * 37 % 115, 0.65, 12 + F * 7 % 24);
        for (let F of [-119, -5]) d("#40282a", R + (O ? 45 : 1), F, 3, 12), d("#c88855", R + (O ? 46 : 2), F + 1, 0.7, 10);
      }
      d("#261e26", N - 77, -150, 121, 7), d("#b98055", N - 76, -150, 119, 2), d("#1f232b", 7, 24, 69, 9), d(M ? "#77544c" : "#aa6241", 10, -19, 60, 46), d("#1b2731", 25, -23, 34, 6), d("#c28c51", 12, -16, 56, 4), d("#242830", 13, 4, 54, 17);
      for (let O of [18, 56]) d("#b77947", O, -12, 6, 38), d("#ebc579", O, 3, 6, 5);
      d("#17242d", 97, 20, 21, 8), d("#2e3332", 100, -46, 14, 67), d("#e6a25b", 97, -50, 21, 7), d("#764637", 96, -42, 22, 47), d("#fcbd58", 99, -40, 16, 40), d("#ffffc6", 104, -31, 6, 27), y(107, -20, 85 + o(n * 4) * 4, "#ff88397e");
      for (let O of [98, 114]) d("#573733", O, -42, 1.5, 46);
      d("#754a30", 97, -34, 20, 1), d("#76452e", 97, -8, 20, 1), d("#f9c48c", 96, -50, 18, 1), d("#d58a4d", 99, 5, 17, 1);
      for (let O = 0; O < 12; O++) d("#ffe6a56a", 92 + o(O * 4) * 12, 32 + O * 1.5, 14 + O * 0.4, 0.6);
      for (let O of [18, 56]) d("#523839", O + 1, 5, 4, 2), d("#e3b973", O + 1, 6, 4, 0.7);
      d("#734332", 34, 3, 12, 12), d("#c79559", 35, 4, 10, 10), g(40, 8, 1.5, "#322729"), d("#322729", 39.5, 8, 1, 4);
      for (let O = 0; O < 3; O++) d("#14222b", 118, 1 + 6 * O, 17, 4);
      if (M) {
        for (let O = 0; O < 100; O++) d("#301f23", -65 + O * 1.87, -75 + O * 0.39, 3, 15), d("#70432e", -65 + O * 1.87, -75 + O * 0.39, 3, 11);
        for (let O of [-33, 53, 108]) g(O, -69 + (O + 65) * 0.21, 2, "#2c2729");
        d("#06213a4d", -S, -V, 2 * S, V * 2);
      }
    }
    for (let N = 0; N < 45; N++) d("#fcd17855", o(2.31 * N + n * 0.073) * 180, -79 + (N * 27 + n * 1.26) % 126);
    e.restore();
  }
  var ag = /* @__PURE__ */ new WeakMap(), { sin: Fn, cos: oE, abs: Wc, max: Dr, min: fo, floor: lg, round: Ct } = Math;
  function l3(e, t = 1) {
    let r = (c) => Ct(c * t) / t;
    function i(c, u, d, f = 1, y = 1) {
      e.fillStyle = c, e.fillRect(r(u), r(d), r(f), r(y));
    }
    function n(c, u, d, f, y, g = 1) {
      let M = Dr(1, Wc(Ct((f - u) * t)), Wc(Ct((y - d) * t)));
      for (let p = 0; p <= M; p++) i(c, u + (f - u) * p / M, d + (y - d) * p / M, g, g);
    }
    function o(c, u, d, f, y, g) {
      let M = Dr(1, Wc(Ct((f - u) * t)));
      for (let p = 0; p <= M; p++) {
        let m = p / M;
        i(c, u + (f - u) * m, d + (y - d) * m + g * 4 * m * (1 - m));
      }
    }
    function s(c, u, d, f, y = f) {
      let g = Dr(1, Ct(y * t));
      for (let M = -g; M <= g; M++) {
        let p = r(Math.sqrt(Dr(0, 1 - M * M / (g * g))) * f);
        i(c, u - p, d + M / t, 2 * p + 1 / t, 1 / t);
      }
    }
    function l(c, u, d, f) {
      let y = e.createRadialGradient(u, d, 0, u, d, f);
      y.addColorStop(0, c), y.addColorStop(1, c.slice(0, 7) + "00"), i(y, u - f, d - f, 2 * f, 2 * f);
    }
    function a(c, u, ...d) {
      let f = e.createLinearGradient(0, c, 0, c + u);
      return d.forEach((y, g) => f.addColorStop(g / (d.length - 1), y)), f;
    }
    return { rect: i, line: n, arc: o, disc: s, glow: l, ramp: a };
  }
  var Fr = "#0b1822", sE = "#19303d";
  function aE(e, t, r, i) {
    let n = r ? 92316 : 83271, o = () => (n = Math.imul(n, 1664525) + 1013904223 >>> 0) / 4294967296, s = (j, w) => j + lg(o() * (w - j + 1)), l = (j) => j[s(0, j.length - 1)];
    function a(j = 1) {
      let w = document.createElement("canvas");
      w.width = e * j, w.height = t * j;
      let Y = w.getContext("2d");
      return Y.scale(j, j), { pic: w, ...l3(Y, j) };
    }
    let c = fo(2, i), u = a(c), d = a(c), { rect: f, line: y, disc: g, ramp: M, glow: p } = u, m = Ct(e * (r ? 0.51 : 0.5)), T = e < 355, A = Ct(t * (r ? 0.576 : 0.441)), S = r ? A + 11 : A;
    f(r ? M(0, A, "#091628", "#193954", "#607d87", "#28516b") : M(0, A, "#364e63", "#b18c82", "#ffcc92", "#f1c399"), 0, 0, e, A + 8);
    let V = m + Ct(fo(27, e * 0.08)), $ = A - 61;
    if (!r) {
      p("#ffbb76ea", V, $, 98), g(M($ - 18, 37, "#fffbca", "#ffdc8c"), V, $, 18);
      for (let j = 0; j < 16; j++) f("#ffb06b6b", V + s(-67, 0), $ + s(-21, 19), s(23, 95));
    }
    for (let j = 0; j < e * 0.38; j++) {
      let w = s(-50, e), Y = s(2, A - 23);
      f(r ? "#71aabd1b" : "#ffdcad28", w, Y, s(4, 79), s(1, 3)), j % 7 === 0 && g(r ? "#0a213320" : "#846f761f", w, Y, s(15, 62), s(3, 14));
    }
    for (let j = 0; j < 3; j++) {
      let w = (r ? ["#385965", "#294656", "#1b3141"] : ["#bb8b79", "#94727a", "#765f6b"])[j];
      for (let Y = -15; Y < e; ) {
        let U = s(9, 23), q = r ? s(27, 151 - j * 24) : Ct((0.23 + fo(0.77, Wc(Y - V) / 130)) * s(19, 109 - j * 18)), B = A - q;
        f(w, Y, B, U, q), f(w, Y + 2, B - s(1, 6), U - 6, 6), o() < 0.43 && (f(w, Y + 4, B - 14, 1, 14), f(r ? "#ea7d6d" : "#863e48", Y + 4, B - 15)), f(r ? "#0d223143" : "#74595f54", Y + U - 4, B, 4, q);
        for (let _ = 3; _ < q; _ += 5) for (let Q = 2; Q < U - 3; Q += 4) o() < 0.34 && f(r ? o() < 0.28 ? "#ffc772c2" : "#a4d7e239" : "#72596398", Y + Q, B + _, 2, 2);
        Y += U + s(-3, 3);
      }
      f(M(A - 117, 120, r ? "#7797a000" : "#ffd49400", r ? "#90c6c449" : "#ffdba9c4"), 0, A - 117, e, 118);
    }
    f(r ? M(S, t - S, "#416374", "#234050", "#132536", "#09171f") : M(S, t - S, "#efbe95", "#a28479", "#515663", "#1e303b"), 0, S, e, t - S);
    for (let j = 0; j < e * 2; j++) {
      let w = S + Ct(o() ** 1.3 * (t - S));
      f(l(r ? ["#78959526", "#a8d9e416", "#0815213c"] : ["#46383832", "#f6d19636", "#29384a3e"]), s(-24, e), w, s(2, 32));
    }
    let { rect: N, line: O, arc: R, disc: F, glow: W } = d;
    function H(j, w, Y, U, q) {
      let B = w - U;
      return N(Fr, j - 2, w - 15, 5, 15), N(Fr, j - 1, B, 3, U), N("#485461", j - 1, B, 1, U - 18), N("#172332", j - 3, w - 4, 7, 4), O(Fr, j - 1, B + 19, j + Y, B, 2), O(Fr, j - 1, B + 7, j + Y, B), O(Fr, j + Y, B, j + Y + Math.sign(Y) * 10, B, 2), N(Fr, j + Y - 6, B - 2, 17, 5), N("#52606a", j + Y - 5, B - 2, 14), N(q, j + Y - 5, B + 3, 14, 2), [j + Y + 1, B + 4];
    }
    function D(j, w, Y, U) {
      let q = w - Y;
      N("#091622", j - 3, q, 6, Y), N("#374655", j - 2, q + 1, 1, Y - 1), N("#142937", j - 1, q, 3, Y);
      for (let B of [9, 29]) {
        N(Fr, j - 17, q + B, 35, 3);
        for (let _ of [-15, -9, 12, 16]) N("#132736", j + _ - 1, q + B - 5, 3, 4), N(Fr, j + _, q + B - 4, 1, 5);
        O(Fr, j - 14, q + B + 3, j, q + B + 14), O(Fr, j + 13, q + B + 3, j, q + B + 14);
      }
      N("#13212b", j - 10, q + 43, 14, 21), N("#0c1721", j - 8, q + 45, 14, 18), N("#374855", j - 8, q + 45, 2, 18), N(Fr, j - 11, q + 42, 18, 3), N(Fr, j - 11, q + 56, 18, 2);
      for (let B = 0; B < 3; B++) R(Fr, j - 14, q + 6 + B * 8, j + U * e * 0.96, q - 42 + B * 7, r ? 38 + B * 2 : 57 - B * 2), R(Fr, j + 8, q + 6 + B * 9, j - U * 160, q - 30 + B * 4, 22);
    }
    let v = r ? Array.from({ length: 6 }, () => a()) : [], b = [], k = [], h;
    if (r) {
      let j = m - (T ? 4 : 18), w = j - 99, Y = j + 99, U = A - 145;
      for (let _ of [w - 68, Y - 4]) {
        f(Fr, _ - 2, U + 43, 78, 104), f("#344959", _, U + 45, 74, 100), f("#52626b", _, U + 45, 74, 2);
        for (let Q = 0; Q < 4; Q++) {
          let K = U + 52 + Q * 21;
          f("#152739", _ + 2, K - 2, 70, 17);
          for (let Z = 0; Z < 6; Z++) f("#2a4352", _ + 4 + Z * 11, K, 9, 12), o() < 0.5 && v[0].rect("#78bed2", _ + 4 + Z * 11, K, 9, 12), f("#3b505c", _ + 13 + Z * 11, K - 3, 2, 18);
        }
      }
      for (let _ = 0; _ < 6; _++) {
        let Q = w + s(4, 159), K = s(6, 16);
        f(sE, Q, U - K, s(15, 33), K), f("#395263", Q, U - K, 12, 2);
        for (let Z = 0; Z < 3; Z++) f("#0b2031", Q + 2, U - K + 4 + Z * 2, 9);
      }
      for (let _ of [w + 29, Y - 23]) f("#13283c", _, U - 27, 2, 29), y("#13283c", _ - 5, U - 21, _ + 6, U - 21), y("#283845", _ - 11, U, _, U - 16), f("#a85b5c", _ - 1, U - 29, 3, 2), p("#ff534e57", _, U - 27, 9);
      f("#111e2d", w - 2, U, 202, 145), f(M(U, 144, "#53707a", "#2a414d", "#243b49"), w, U + 4, 198, 141);
      for (let _ = 0; _ < 23; _++) {
        let Q = U + Ct(_ * 0.63);
        f("#142432", Y + _, Q, 1, A - Q), f("#2d3a44", Y + _, Q, 1, 4);
        for (let K = 0; K < 4; K++) f("#213546", Y + _, Q * (1 - _ * 7e-3) + (K * 20 + 12) * (1 - _ * 0.011) + A * _ * 7e-3, 1, 10);
      }
      f("#263a48", w - 4, U - 3, 206, 6), f("#628293", w - 4, U - 3, 206);
      for (let _ = 0; _ < 5; _++) {
        let Q = U + 9 + _ * 20, K = v[1 + _ % 4];
        f("#192b3d", w + 4, Q - 2, 190, 17), f("#6f8183", w + 4, Q + 15, 190, 1);
        for (let Z = 0; Z < 12; Z++) {
          let P = w + 6 + Z * 16;
          if (f("#2d4759", P, Q, 12, 12), f("#192e3b", P, Q + 9, 12, 3), o() < 0.84 && Z !== 5 && Z !== 6) {
            let C = l(["#bfecee", "#e8f2dc", "#ffce88", "#ecb171", "#b4e0e2", "#79c5d8"]);
            if (K.rect(C, P, Q, 12, 12), K.rect("#fffae5", P, Q, 11), K.rect("#28485768", P, Q + 7, 12, 5), o() < 0.48 && K.rect("#29434a70", P + s(1, 7), Q, s(2, 4), 12), o() < 0.29) for (let I = 0; I < 4; I++) K.rect("#223951aa", P, Q + 1 + I * 2, 12);
            if (o() < 0.28) {
              let I = P + s(3, 9);
              K.disc("#273c47", I, Q + 7, 1, 2), K.rect("#273c47", I - 2, Q + 9, 5, 3);
            }
            K.rect("#163542", P + 6, Q + 1, 1, 11), K.glow(C + "50", P + 6, Q + 5, 18);
            for (let I = 0; I < 7; I++) K.rect(C + "47", P + s(-3, 12), S + s(6, 72), s(2, 11));
          }
          f("#1c3244", P + 13, Q - 3, 3, 19), f("#718087", P + 13, Q - 4, 1, 19);
        }
      }
      f("#142636", j - 21, U - 6, 42, 127), f("#253a49", j - 18, U - 7, 36, 123), f("#607986", j - 20, U - 8, 40, 2);
      for (let _ = -14; _ <= 14; _ += 4) f("#334a59", j + _, U - 4, 1, 109);
      for (let _ = 0; _ < 3; _++) f("#243b4a", j - 15, U + 50 + _ * 19, 31, 14), f("#142637", j - 15, U + 50 + _ * 19, 30, 11), v[3].rect("#6fbece", j - 13, U + 50 + _ * 19, 26, 2);
      let q = U + 24;
      f("#721e2b", j - 6, q - 16, 13, 33), f("#721e2b", j - 16, q - 6, 33, 13), f("#ff5347", j - 5, q - 15, 11, 31), f("#ff5347", j - 15, q - 5, 31, 11), f("#ffd9af", j - 4, q - 15, 9), f("#ffc29e", j - 15, q - 5, 10), f("#ffc29e", j + 5, q - 5, 11), p("#ff3935a5", j, q, 41), p("#ff805463", j, q, 22), f("#172736", w, A - 32, 198, 32);
      for (let _ = 0; _ < 12; _++) {
        let Q = w + 6 + _ * 16;
        f("#355364", Q, A - 22, 13, 21), v[5].rect("#f7ca85", Q, A - 22, 13, 19), v[5].rect("#825555", Q, A - 14, 13, 2), v[5].rect("#442f36", Q + 4, A - 22, 1, 19);
      }
      let B = A - 33;
      f("#091929", j - 61, B, 123, 13), f("#9a4a48", j - 60, B, 121, 7), f("#de6954", j - 60, B, 121, 2), f("#d54531", j - 56, B + 10, 113, 2);
      for (let _ of [j - 55, j - 20, j + 20, j + 55]) f("#24313c", _ - 2, B + 12, 5, 23), f("#8b544f", _ - 2, B + 13, 1, 19), f("#ff8860", _ - 6, B + 10, 12, 2), p("#fb443995", _, B + 11, 25);
      f("#452634", j - 17, A - 19, 35, 19);
      for (let _ of [j - 16, j + 1]) f("#a64540", _, A - 17, 15, 17), f("#6d373d", _ + 1, A - 16, 13, 16), f("#ff5b49", _ + 2, A - 14, 11, 1), f("#2a2935", _ + 1, A - 13, 13, 7), f("#9d5151", _ + 2, A - 12, 11, 5), f("#fdc588", _ < j ? 12 + _ : _ + 2, A - 10, 1, 6);
      for (let _ = 0; _ < 15; _++) f("#ff9465", j - 56 + _ * 8, B + 8, 4, 0.7);
      for (let _ of [-1, 1]) {
        let Q = j + 30 * _;
        y("#253240", Q, A - 4, Q + 9 * _, A + 5, 1.5), y("#a96a61", Q, A - 4, Q + 9 * _, A + 5, 0.5);
      }
      for (let _ = 0; _ < 4; _++) f("#111f2e", j - 36 - _ * 3, A + _ * 2, 73 + 6 * _, 2), f("#9d6060", j - 36 - _ * 3, A + _ * 2, 73 + 6 * _);
      f("#435567", 0, A + 8, e, 3), f("#132633", 0, S, e, 2);
      for (let _ = 0; _ < e; _ += 15) f("#132633", _, A + 8, 2, 3);
      for (let _ = 0; _ < 14; _++) {
        let Q = S + 7 + _ * 3 + _ * _ * 0.55;
        f("#87a4a54a", j - 42 - _ * 5, Q, 81 + _ * 10, Dr(1, _ * 0.62));
      }
      h = [j, q];
      for (let _ = 0; _ < 172; _++) f(l(["#ff525263", "#cf54503c", "#e65d4760"]), j + s(-42, 41), S + s(4, 92), s(1, 14));
      for (let _ = -1; _ <= 1; _ += 2) {
        let Q = j + _ * (T ? 82 : 143);
        N("#0c1a23", Q, A - 5, 74 * _, 2), N("#132331", Q, A - 12, 74 * _, 2);
        for (let C = 0; C < 11; C++) N("#132331", Q + C * 7 * _, A - 13, 2, 22);
        for (let C = 0; C < 3; C++) {
          let I = j + _ * (48 + 14 * C);
          N("#102331", I - 2, A - 6, 5, 20), N("#ac5945", I - 1, A - 4, 3, 7), N("#d7bc8a", I - 1, A - 2, 3, 2);
        }
        let [K, Z] = H(Q, A + 12, -20 * _, 124, "#475c64"), P = v[0];
        P.rect("#fff4ca", K - 7, Z - 1, 14, 2), P.glow("#ffd493ab", K, Z, 46), P.glow("#ffedbdd9", K, Z, 11);
        for (let C = 0; C < 110; C++) P.rect("#ffd28c62", K + s(-11, 11), S + s(4, 119), s(2, 13));
        for (let C = 0; C < 108; C++) P.rect("#ffdb8f0b", K - C * 0.32, Z + C + 2, 1 + 0.64 * C);
      }
      D(j - Ct(fo(e * 0.46, 205)), S + 28, S + 41, 1), D(j + Ct(fo(e * 0.46, 246)), S + 41, S + 23, -1);
      for (let _ = 0; _ < e * 0.6; _++) b.push([o() * (e + 45), o() * t, o()]);
      for (let _ = 0; _ < e * 0.35; _++) k.push([s(0, e), s(S + 4, t), o()]);
    } else {
      let U = function(_, Q) {
        F("#172435c2", _ + 4, Q, 63, 7);
        for (let K of [-29, 15, 44]) N("#121b27", _ + K, Q - 16, 11, 20), F("#101e28", _ + K + 5, Q + 1, 5, 4);
        for (let K = 0; K < 28; K++) N("#5b565c", _ - 10 + K, Q - 62 + Ct(K * 0.46), 1, 48), N("#ac6554", _ - 10 + K, Q - 31 + Ct(K * 0.46), 1, 6);
        N("#232937", _ - 27, Q - 61, 58, 56), N("#a39788", _ - 26, Q - 60, 54, 51), N("#dbc2a1", _ - 26, Q - 59, 54, 5), N("#5e5652", _ - 24, Q - 51, 46, 43), N("#192535", _ - 22, Q - 49, 43, 41), N("#302e35", _ - 21, Q - 47, 19, 28), N("#875249", _ - 20, Q - 21, 18, 4), N("#574049", _ - 17, Q - 16, 11, 8), N("#8a837c", _ + 1, Q - 50, 22, 43), N("#353541", _ + 3, Q - 47, 18, 16), N("#585862", _ + 4, Q - 46, 8, 9), N("#7b726c", _ + 1, Q - 27, 22, 20), N("#973e37", _ + 1, Q - 28, 22, 5), N("#a5453a", _ + 10, Q - 20, 5, 11), N("#a5453a", _ + 7, Q - 17, 11, 5), N("#1a2530", _ - 32, Q - 9, 63, 6), N("#b59177", _ - 24, Q - 8, 47, 2), N("#293345", _ + 28, Q - 57, 21, 45), N("#655d5f", _ + 29, Q - 48, 19, 34), N("#3c3c4b", _ + 29, Q - 31, 19, 4);
        for (let K = 0; K < 20; K++) N("#977565", _ - 26 - K, Q - 51 + Ct(K * 0.3), 1, 42), N("#32323a", _ - 26 - K, Q - 48 + Ct(K * 0.3), 1, 13), N("#8e413c", _ - 26 - K, Q - 28 + Ct(K * 0.3), 1, 4);
        N("#2c2c37", _ - 47, Q - 47, 3, 46), N("#272e3b", _ - 23, Q - 65, 39, 5), N("#d7654c", _ - 19, Q - 67, 14, 5), N("#c8795c", _ + 8, Q - 67, 10, 5), N("#ca6658", _ + 23, Q - 31, 4, 6), N("#dcac75", _ - 19, Q - 67, 14, 0.7), N("#f7d6a1", _ - 23, Q - 54, 48, 1), N("#222836", _ + 3, Q - 30, 6, 2), N("#bfb597", _ + 4, Q - 30, 5, 0.7);
        for (let K of [-24, 24]) {
          N("#2a2531", _ + K - 1, Q - 23, 4, 13), N("#d35d43", _ + K, Q - 22, 2, 6), N("#e5ab6b", _ + K, Q - 15, 2, 3);
          for (let Z = 0; Z < 4; Z++) N("#cfb592", _ + K, Q - 46 + 6 * Z, 1, 2);
        }
        O("#b6987b", _ - 44, Q - 46, _ - 26, Q - 51, 0.8);
        for (let K of [-16, 7, 15]) N("#ffe0a1", _ + K, Q - 57, 2, 1);
      };
      for (let _ = 0; _ < 440; _++) f(l(["#ffd98f7e", "#fff6cb77", "#cf996646"]), V + s(-50, 50), S + s(0, 99), s(1, 17));
      for (let _ of [-1, 1]) {
        for (let K = 0; K < t - S; K++) f("#394553", m + _ * K * 2.12, S + K, _ * K * 0.82), f("#a59282", m + _ * K * 2.12, S + K, _ * 4), f("#273746", m + _ * K * 2.4, S + K, _ * e);
        for (let K = 0; K < 28; K++) f("#e7cea341", m + _ * s(41, 132), S + s(21, 168), s(6, 37), 2);
        for (let K = 0; K < 7; K++) {
          let Z = Ct(18 * 1.54 ** K), P = m + _ * Z, C = Ct(Z * 0.77), I = Ct(Z * (o() + 0.65));
          if (Z > e * 0.55) break;
          let L = S - I, z = S + Z * 0.3, G = l(["#384559", "#3f414f", "#2d3c4b", "#423b44"]);
          f(G, P, L, C * _, z - L), f("#1a2a3b", P + _ * (C - 4), L, _ * 4, z - L), f("#ae7866", P, L, _ * 3, z - L), f("#273341", P - _ * 2, L - 3, (C + 3) * _, 4), f("#414355", P + 4 * _, L - 9, C * _ * 0.47, 6), f("#293646", P + 9 * _, L - 21, 1, 21);
          let J = Dr(5, lg(I * 0.18));
          for (let X = L + 5; X < z - J; X += J) {
            f("#162636", P + 3 * _, X, C * _ * 0.76, J * 0.64);
            for (let le = 0; le < C * 0.7; le += Dr(5, Ct(J * 0.74))) {
              let de = P + _ * (4 + le);
              f(o() < 0.1 ? "#b88160" : "#54606b", de, X + 1, _ * (J * 0.44), J * 0.45), f("#293343", de, X + 2, _ * (J * 0.32), J * 0.41);
            }
            f("#0e2331", P - 2 * _, X + J * 0.7, C * _, 2);
          }
          if (f("#1d2b39", P, z - J, C * _, J), f("#824e44", P - 3 * _, z - J, _ * C, 5), K < 4 && f(["#ffd69ebf", "#fac38eb6", "#efb98880", "#ffa9673b"][K], P - _ * 2, L - 21, _ * (C + 2), z - L + 21), K === 4) for (let X = 0; X < 26; X++) g("#152531", P + _ * s(-14, 39), z - s(0, 81), s(6, 22), s(3, 15));
        }
        for (let K = 0; K < 6; K++) {
          let Z = Ct(6 * 1.8 ** K);
          for (let P = 0; P < Z * 0.48; P++) f("#e5cb9f8f", m + _ * (Z + P) * 0.47, A + Z + P, _ * Dr(1, Z * 0.115));
        }
        let Q = m + _ * fo(204, e * 0.48);
        D(Q, S + 90, S + 87, -_), H(m + _ * fo(145, e * 0.39), S + 35, -_ * 33, 116, "#6a6c68"), N("#192532", m + _ * 77, S - 34, 2, 55), O("#192532", m + _ * 77, S - 34, m + _ * 59, S - 51, 2), N("#192532", m + _ * 59 - 5, S - 51, 12, 2);
      }
      f(M(S - 36, 66, "#ffd9a300", "#ffdfa6b0", "#ffd5a000"), 0, A - 36, e, 66);
      let j = m - Ct(fo(221, e * 0.46));
      N(Fr, j - 4, A - 110, 6, 187), N("#46515b", j - 2, A - 110, 2, 183), N(Fr, j, A - 100, m - j + 57, 5), N("#775959", j, A - 100, m - j + 57), O(Fr, j, A - 109, m + 47, A - 100);
      for (let _ of [m - 43, m + 24]) {
        N(Fr, _, A - 100, 3, 9), N("#302d34", _ - 5, A - 92, 13, 32), N("#775347", _ - 5, A - 90, 2, 29);
        for (let Q = 0; Q < 3; Q++) F("#131e27", _ + 1, A - 86 + Q * 10, 4), N("#574548", _ - 1, A - 83 + Q * 10, 4);
      }
      for (let _ = 0; _ < 5; _++) {
        let Q = m + (_ % 2 ? 1 : -1) * (s(4, 14) + 10 * _), K = A + 9 + _ * 4;
        f("#5c5153", Q - 7 - _ * 2, K - 8 - _, 14 + _ * 4, 9 + _), f("#685862", Q - 5 - _, K - 11 - _ * 2, 9 + _ * 2, 6 + _), f("#b49179", Q - 3 - _, K - 10 - _ * 2, 6 + _ * 2, 3 + _), f("#de7557", Q - 5 - _ * 2, K - 6, 2 + _);
      }
      let w = m + Ct(fo(e * 0.32, 107)), Y = S + 69;
      h = [w, Y - 67], U(w, Y);
      let q = m - Ct(fo(e * 0.395, 142)), B = A + 77;
      F("#182231a6", q, B, 74, 7);
      for (let _ of [-44, 23]) F("#13212c", q + _, B - 7, 10), F("#3d434d", q + _, B - 7, 6);
      N("#222932", q - 56, B - 29, 105, 19), N("#36414d", q - 61, B - 23, 114, 9), N("#8a6956", q - 51, B - 30, 89, 2), N("#93544a", q - 25, B - 46, 42, 4);
      for (let _ = 0; _ < 15; _++) N("#182535", q - 26 - _, B - 42 + _, 46 + _ * 2, 1), N("#9b684f", q + 18 + _, B - 42 + _, 4, 1), N("#837069", q + 8 + _, B - 42 + _, 7, 1);
      N("#263343", q + 1, B - 43, 4, 23), N("#55454a", q + 35, B - 23, 15, 8), N("#c89974", q + 41, B - 24, 9, 5), N("#182531", q - 63, B - 14, 121, 5), O("#172334", q + 26, B - 27, q + 47, B - 47, 3), O("#836252", q + 28, B - 27, q + 48, B - 47);
      for (let _ = 0; _ < 99; _++) {
        let Q = s(0, e), K = s(S + 58, t);
        N(l(["#14243396", "#1c2a3687", "#c793619f"]), Q, K, s(1, 11), s(1, 3));
      }
      for (let _ = 0; _ < 8; _++) {
        let Q = m + s(-46, 46) * 3, K = A + s(68, 94);
        N("#532f32", Q - 5, K - 3, 11, 2), N("#b76248", Q - 2, K - 13, 5, 11), N("#e8af79", Q - 2, K - 8, 5, 2);
      }
    }
    let x = [[-8, 15, 2, 1], [3, 21, 3, 6], [-32, 26, 3, 2.5], [19, 31, 4, 3], [-23, 36, 5, 4.7], [-6, 48, 7, 2.1], [T ? -44 : -80, 64, 9, 5.8]];
    function E(j, w) {
      let { rect: Y, line: U, glow: q, disc: B } = l3(j, i);
      j.drawImage(u.pic, 0, 0, e, t);
      let [_, Q] = h;
      if (r) {
        for (let K = 0; K < v.length; K++) {
          let Z = w - [3.8, 2.94, 3.1, 3.24, 3.47, 4.32][K];
          Z > 0.18 || (j.globalAlpha = Z >= 0 ? Z < 0.08 ? 0.14 : 0.61 : 1, j.drawImage(v[K].pic, 0, 0));
        }
        j.globalAlpha = 1, j.drawImage(d.pic, 0, 0, e, t), q("#ff321e56", _, Q, Ct(47 + 10 * Fn(w * 3))), q("#fb4d3e68", _, A - 20, Ct(38 + 19 * oE(w * 3)));
        for (let [K, Z, P] of b) {
          let C = 1 + 2 * P, I = (Z + w * 87 * C) % (t + 8), L = (K + 100 * (e + 45) - w * 27 * C) % (e + 45) - 5;
          U(P > 0.85 ? "#b3d8dd55" : "#a3b5c32d", L, I, L - C, I + 2.65 * C, P > 0.85 ? 1 : 0.65);
        }
        for (let [K, Z, P] of k) {
          let C = (w * 1.6 + P) % 1;
          C < 0.27 && Y("#a6ccd153", K - C * 10, Z, 1 + 20 * C);
        }
      } else {
        for (let [Z, P, C, I] of x) {
          let L = P + w * C * 0.58, z = m + Z + C * w * 0.56 + Fn(w * 3 + I) * 2, G = A + L;
          P < 46 && cg(j, z, G, L * 0.76, w, I, 0.7);
        }
        q("#ffd6a974", V, S, 102), j.drawImage(d.pic, 0, 0, e, t);
        let K = (0.5 + 0.5 * Fn(w * 5.5)) ** 3;
        j.globalAlpha = K, q("#ff4431c9", _ - 8, Q, 51), Y("#fff1bc", _ - 17, Q + 1, 9, 2), q("#ff523498", _ + 16, Q + 3, 33), B("#fc503638", _ - 18, Q + 1, 66, 2);
        for (let Z = 0; Z < 36; Z++) Y("#fb65443c", _ - 34 + 19 * Fn(Z * 8.2), A + 80 + Z * 2, 6 + Z % 9);
        j.globalAlpha = 1;
        for (let [Z, P, C, I] of x) {
          let L = P + w * C * 0.58, z = m + Z + C * w * 0.56 + Fn(w * 3 + I) * 2, G = A + L;
          P >= 46 && cg(j, z, G, L * 0.76, w, I, 1);
        }
        for (let Z = 0; Z < 28; Z++) {
          let P = (Z * 137 + w * (6 + Z % 5)) % (e + 200) - 100;
          q("#ffe0b319", P, S + 18 * Fn(Z * 2.6 + w * 0.4) + Z % 5 * 6, 48 + Z % 3 * 12);
        }
        for (let Z = 0; Z < 75; Z++) Y("#fff0b98b", (Z * 33 + w * 4) % e, S - 56 + 47 * Fn(Z * 27 + w * 0.27), Z % 2 + 1, 1);
      }
    }
    return E;
  }
  function cg(e, t, r, i, n, o, s) {
    let { rect: l, line: a, disc: c } = l3(e), u = i / 60, d = n * 3 + o, f = Fn(d), y = Math.sign(f), g = "#182633", M = o > 4 ? "#353338" : "#27303b", p = "#a37762", m = (O) => t + O * u, T = (O) => r + O * u, A = Fn(d * 0.5) * 2.8, S = A * 0.64, V = A + 2.5, $ = Wc(f);
    e.globalAlpha = s, c("#1b222c57", t, r, Ct(i * 0.27), Dr(1, Ct(i * 0.07)));
    for (let O of [-1, 1]) {
      let R = O * f, F = S + O * 3 + R * 3, W = O * 5 + R * 3, H = R > 0 ? 0 : -1.6 * Wc(f), D = (k, h, x, E, j, w) => a(k, m(h), T(x), m(E), T(j), Dr(1, Ct(w * u)));
      D(g, S + O * 2 - 2, -28 + $, F - 2, -15 + R * 2, 5), D(g, F - 2, -15 + R * 2, W - 2, -4 + H, 4), D(g, W - 2, -3 + H, W + 1, -3 + H, 3);
      let v = V + O * 10 - R * 2, b = v + O * 1.8 + 4 * Fn(d * 1.2);
      D(g, V + O * 4, -44 + $, v, -33 + R * 4, 4), D(g, v, -33 + R * 4, b, -19 + R * 5, 3), D("#433b3c", b, -19 + R * 5, b - 2, -16 + R * 5, 2);
    }
    for (let O = 0; O < 23; O++) {
      let R = m(V - 6 + (S - V) * O / 22);
      l(g, R, T(O - 47 + $), Dr(1, u * (14 - O * 0.11)), Dr(1, Ct(u))), l(M, R + 1, T(O - 47 + $), Dr(1, u * (8 - O * 0.05)), Dr(1, Ct(u)));
    }
    a(p, m(V - 6), T(-46 + $), m(V - 2), T(-48 + $));
    let N = V + 2 + 1.8 * Fn(d * 0.8);
    c(g, m(N), T(-51 + $), Dr(2, Ct(5 * u)), Dr(2, Ct(7 * u))), l("#453f42", m(N + 3), T(-52 + $), Dr(1, u * 2), Dr(1, u * 5)), e.globalAlpha = 1;
  }
  function dg(e, t, r, i, n, o = 1) {
    if (t < 1 || r < 1) return;
    let s = t + "|" + r + "|" + i + "|" + o, l = ag.get(e);
    l?.id !== s && (l = { id: s, frame: aE(t, r, i === 1, o) }, ag.set(e, l)), e.save(), l.frame(e, Dr(0, n)), e.restore();
  }
  var lE = `<svg viewBox="0 0 261 121" role="img" aria-label="雾港" fill="currentColor">
 <g transform="translate(10 2) skewX(-6)">
 <path d="M19 5L91 3 101 10 96 13 20 15ZM12 16L19 21 102 18 114 26 101 41 96 40 98 27 18 29 13 42 3 38ZM51 11L64 10 62 44 52 47Z"/>
 <path d="M25 31L44 31 46 36 24 37ZM21 40L44 39 47 45 20 46ZM70 30L89 29 93 35 70 36ZM70 39L91 38 95 44 69 45Z"/>
 <path d="M34 45L50 49Q36 62 8 67L2 65Q24 56 34 45ZM35 51L83 48 94 54Q63 78 1 81L1 78Q53 67 70 56L34 59Z"/>
 <path d="M29 57Q63 65 113 67L104 79Q60 76 27 60ZM13 85L79 82 88 79 97 86 88 110 78 117 57 109 59 106 76 106 82 91 15 94Z"/>
 <path d="M43 74L58 74Q50 111 2 117L0 114Q38 101 43 74Z"/>
 <path d="M138 8L160 15 157 28 151 29 136 12ZM127 38L150 42 150 54 144 56 126 42ZM128 92L138 91 158 61 161 62 146 112 132 108Z"/>
 <path d="M163 22L232 18 240 25 240 29 164 32ZM154 48L236 45 244 41 252 50 251 54 157 57Z"/>
 <path d="M177 7L192 9 190 49 179 51ZM212 4L227 7 223 48 211 48Z"/>
 <path d="M179 53L194 55Q179 77 147 83L146 81Q165 71 179 53ZM211 54L219 51Q230 62 252 66L245 78Q224 72 211 54Z"/>
 <path d="M178 69L214 67 221 64 230 71 226 94 214 95 215 91 188 93 188 102 192 105 226 104 235 90 239 91 238 110 231 115 184 116 175 109 176 84 215 82 216 76 179 78Z"/>
 </g></svg>`, cE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8.3 8.3 0 1 1 1.4 7M4 3v7h7" stroke="currentColor" stroke-width="1.7" fill="none"/></svg>', dE = [["continue", "继续游戏"], ["solo", "单机新游戏"], ["online", "联机游戏"], ["challenges", "港区挑战"]];
  function ug({ hasSave: e = false, saveLabel: t = "", intro: r = true, onSelect: i } = {}) {
    let n = document.createElement("section");
    n.id = "prologue", n.setAttribute("aria-label", "雾港主菜单"), n.innerHTML = `<canvas aria-hidden="true"></canvas>
 <div class="harborMenu"><h1>${lE}</h1>
 <div class="harborName" lang="en"><i></i>FOG HARBOR<i></i></div>
 <nav aria-label="开始游戏">${dE.map(([de, ce]) => `<button type="button" data-mode="${de}"><i></i><span>${ce}</span></button>`).join("")}</nav></div>
 <div class="fhMenuLinks" hidden><button type="button" class="fhManageSaves">存档管理</button><button type="button" class="fhGuideOpen">生存手册</button><button type="button" class="harborReplay">${cE}重播片头</button></div>
 <div class="fhBroadcast" hidden>
 <div class="fhStation"><i></i>雾港　/　最后的广播</div>
 <div class="fhStory" aria-live="polite" aria-atomic="true"><div></div><p></p><p></p></div>
 <div class="fhFilmBar"><div class="fhTrack"></div>
 <div class="fhFilmKeys"><button type="button" aria-label="上一幕" data-film="prev">‹</button>
 <button type="button" data-film="pause">暂停</button>
 <button type="button" aria-label="下一幕" data-film="next">›</button>
 <small></small><button type="button" data-film="sound" aria-pressed="false">开启声音</button>
 <button type="button" class="harborSkip" data-film="skip">跳过片头 <span>››</span></button></div></div>
 </div>
 <dialog class="fhGuide" aria-labelledby="fhGuideTitle">
 <div class="fhGuideTop"><div class="row"><div><small>FOG HARBOR　/　街区生存版</small><h2 id="fhGuideTitle">生存手册</h2></div>
 <button type="button" data-closeguide>返回首页</button></div>
 <input type="search" aria-label="搜索玩法" placeholder="搜索玩法、设施或按键">
 <div class="fhStatus">${["全部", "已开放", "部分开放", "暂未开放", "本次更新"].map((de, ce) => `<button type="button" data-fhfilter="${ce}" aria-pressed="${ce === 0}">${de}</button>`).join("")}</div></div>
 <div class="fhEntries"></div></dialog>`;
    let o = (de) => n.querySelector(de), s = (de) => [...n.querySelectorAll(de)], l = o(".harborMenu"), a = o(".fhMenuLinks"), c = o(".fhGuide"), u = o(".harborReplay"), d = s("nav button"), f = o(".fhBroadcast"), y = o(".fhStory div"), [g, M] = s(".fhStory p"), p = o(".fhFilmKeys small"), m = o('[data-film="pause"]'), T = o('[data-film="sound"]'), A = o(".fhTrack"), S = s("[data-fhfilter]"), V = o(".fhGuide input"), $ = o(".fhEntries");
    d[0].disabled = !e;
    let N = document.createElement("small");
    N.textContent = e ? t : "暂无存档", N.textContent && d[0].append(N);
    let O = document.getElementById("world"), R = O?.inert;
    O && (O.inert = true), document.body.append(n);
    let F = V0(o("canvas")), W = matchMedia("(prefers-reduced-motion: reduce)"), H = new AbortController(), D = { signal: H.signal }, v = false, b = false, k = false, h = 0, x = null, E = -1, j = 0, w = null, Y = -1, U = null, q = (de) => de.focus({ preventScroll: true });
    function B() {
      let de = V.value.trim().toLowerCase(), ce = "", re = "", ee = 0;
      Pd.forEach(([ie, oe, ge, we], xe) => {
        let Ne = String(xe + 1).padStart(2, "0");
        (j === 4 ? !Jl.has(xe + 1) : j && j !== oe) || de && !(Ne + ie + ge + we).toLowerCase().includes(de) || (ie !== re && (re = ie, ce += "<h3>" + ie + "</h3>"), ce += `<article><small class="s${oe}">${["", "已开放", "部分开放", "暂未开放"][oe]}</small><h4><b>${Ne}</b>${ge}</h4><p>${we}</p>${Ne === "66" && kn ? '<button type="button" class="btn" data-cloud-probe>试运行云端值守</button><p aria-live="polite">仅上传临时生成的示例街区，不读取你的游戏存档。</p>' : ""}${Ne === "68" && kn ? '<button type="button" class="btn" data-relay-probe>测试互联网中继</button><p aria-live="polite">在本机模拟两人连线，不读取或修改游戏存档。</p>' : ""}</article>`, ee++);
      }), $.innerHTML = `<div class="fhFound">${ee} / ${Pd.length} 项　·　${ee ? "按当前可玩范围标记" : "请换个词试试"}</div>` + ce, c.scrollTop = 0;
    }
    V.addEventListener("input", B, D);
    function _() {
      c.open || (B(), c.showModal(), q(o("[data-closeguide]")));
    }
    function Q() {
      w && (w.close().catch(() => {
      }), w = null), T.setAttribute("aria-pressed", "false"), T.textContent = "开启声音", Y = -1;
    }
    function K(de) {
      if (!w || Y === de || k || document.hidden) return;
      Y = de;
      let ce = [[110, 164.81, 220, 196], [146.83, 146.83, 130.81, 98], [110, 116.54, 110, 98], [196, 164.81, 146.83, 130.81], [98, 110, 98, 82.41], [130.81, 146.83, 164.81, 196], [164.81, 196, 220, 246.94], [196, 164.81, 146.83, 130.81, 220]], re = w;
      function ee(ie, oe, ge, we, xe) {
        let Ne = re.createOscillator(), Ce = re.createGain(), ye = re.currentTime + oe;
        Ne.type = xe, Ne.frequency.value = ie, Ne.connect(Ce), Ce.connect(re.destination), Ce.gain.setValueAtTime(0, ye), Ce.gain.linearRampToValueAtTime(we, ye + 0.23), Ce.gain.exponentialRampToValueAtTime(1e-4, ye + ge), Ne.start(ye), Ne.stop(ye + ge + 0.02);
      }
      ee(ce[de][0] / 2, 0, 6.8, 0.088, "sine"), ce[de].forEach((ie, oe) => ee(ie * 2, oe * 1.19 + 0.14, 2.48, 0.026, "triangle")), (de === 0 || de === 7) && (ee(130.81, 0.7, 4, 0.048, "sine"), ee(132, 0.73, 3.7, 0.03, "sine"));
    }
    let Z = 7.5, P = Z * a3.length;
    function C(de, ce, re, ee, ie) {
      if (!v || b) return;
      if (!k && !document.hidden && x !== null && (h += Math.max(0, ie - x) / 1e3), x = ie, h >= P) {
        queueMicrotask(() => {
          v && h >= P && L();
        });
        return;
      }
      let oe = Math.floor(h / Z), ge = h - oe * Z, we = W.matches ? 3.3 : ge;
      if (oe !== E) {
        E = oe;
        let [xe, Ne, Ce, ye] = a3[oe];
        y.textContent = xe + "　·　" + Ne, g.textContent = Ce, M.textContent = ye, p.textContent = String(oe + 1).padStart(2, "0") + " / 08";
      }
      if (K(oe), !(k && U === ee && I === h)) {
        if (U = k ? ee : null, I = h, A.style.transform = "scaleX(" + h / P + ")", de.save(), de.imageSmoothingEnabled = false, oe === 0 || oe === 7) {
          let xe = oe === 0 ? 1.24 - 0.028 * we : 1 + 0.016 * we;
          de.translate(ee.beacon * (1 - xe), ee.lamp * (1 - xe)), de.scale(xe, xe), ee.frame(de, oe === 0 ? we : we + 21);
        } else oe < 3 ? dg(de, ce, re, oe, we, ee.density) : sg(de, ce, re, oe, we);
        if (de.restore(), !W.matches && !k) {
          let xe = Math.max(0, 1 - Math.min(ge, Z - ge) / 0.42);
          xe > 0 && (de.fillStyle = "rgba(6,17,25," + xe + ")", de.fillRect(0, 0, ce, re));
        }
      }
    }
    let I = -1;
    function L() {
      b || (v = false, U = null, l.inert = false, f.hidden = true, a.hidden = false, n.classList.remove("isIntro"), Q(), F.play(null), document.querySelector("dialog[open]") || q(d[+!e]));
    }
    function z() {
      b || (v = true, k = false, h = 0, x = null, E = -1, m.textContent = "暂停", l.inert = true, f.hidden = false, a.hidden = true, n.classList.add("isIntro"), F.play(C), q(m));
    }
    function G() {
      x = null, w && (k || document.hidden ? w.suspend().catch(Q) : w.resume().catch(Q));
    }
    function J(de) {
      if (de === "skip") {
        L();
        return;
      }
      if (de === "pause") {
        k = !k, m.textContent = k ? "继续" : "暂停", G();
        return;
      }
      if (de === "sound") {
        if (w) {
          Q();
          return;
        }
        try {
          w = new (window.AudioContext || window.webkitAudioContext)(), T.textContent = "关闭声音", T.setAttribute("aria-pressed", "true"), G();
        } catch {
          Q(), T.textContent = "声音不可用", T.disabled = true;
        }
        return;
      }
      if (!(de !== "prev" && de !== "next")) {
        if (h = Math.max(0, (E + (de === "prev" ? -1 : 1)) * Z), x = null, h >= P) {
          L();
          return;
        }
        w && (Q(), J("sound")), F.play(C);
      }
    }
    n.addEventListener("click", (de) => {
      let ce = de.target.closest("button");
      if (!(!ce || ce.disabled)) {
        if (c.open) {
          ce.hasAttribute("data-relay-probe") && Gy(ce), ce.hasAttribute("data-cloud-probe") && ng(ce), ce.hasAttribute("data-closeguide") && c.close(), ce.hasAttribute("data-fhfilter") && (j = Number(ce.dataset.fhfilter), S.forEach((re, ee) => re.setAttribute("aria-pressed", String(ee === j))), B());
          return;
        }
        if (v) {
          J(ce.dataset.film);
          return;
        }
        ce === u ? z() : ce === o(".fhManageSaves") ? presentSaveManager() : ce === o(".fhGuideOpen") ? _() : ce.dataset.mode && i?.(ce.dataset.mode);
      }
    }, D), window.addEventListener("keydown", (de) => {
      if (!(document.querySelector("dialog[open]") || de.ctrlKey || de.altKey || de.metaKey)) {
        if (de.stopImmediatePropagation(), v) {
          let ce = { Escape: "skip", ArrowLeft: "prev", ArrowRight: "next", " ": "pause" }[de.key];
          ce && (de.preventDefault(), de.repeat || J(ce));
          return;
        }
        if (["ArrowUp", "ArrowDown", "Tab"].includes(de.key)) {
          de.preventDefault();
          let ce = d.filter((ie) => !ie.disabled);
          de.key === "Tab" && ce.push(o(".fhManageSaves"), o(".fhGuideOpen"), u);
          let re = de.key === "ArrowUp" || de.key === "Tab" && de.shiftKey ? -1 : 1, ee = ce.indexOf(document.activeElement);
          q(ce[ee < 0 ? 0 : (ee + re + ce.length) % ce.length]);
        } else de.repeat && ["Enter", " "].includes(de.key) && de.preventDefault();
      }
    }, { capture: true, ...D }), document.addEventListener("visibilitychange", G, D);
    function X() {
      b || (b = true, H.abort(), Q(), F.destroy(), n.remove(), O && (O.inert = R));
    }
    let le = window.location?.hash;
    return r && (le === "#guide" || le === "#updates") ? (L(), _(), le === "#updates" && S[4].click()) : r && (!W.matches || le === "#story") ? z() : L(), { element: n, skip: L, destroy: X };
  }
  var d3 = rr + ":0", uE = (e) => Math.floor(e / 3600) + " 时 " + Math.floor(e % 3600 / 60) + " 分 " + Math.floor(e % 60) + " 秒";
  function c3() {
    try {
      return localStorage.getItem(d3);
    } catch {
      return null;
    }
  }
  function fg(e, { show: t, cmd: r, wrap: i }) {
    let n = e.d.autoSurvive;
    t("网页值守", "<p>离开人物视角，保留这张网页。每隔几秒推进街区并保存到本机，返回时可看值守日志。切到后台被浏览器暂停或整页关闭的时间，下次会补算。</p><p>" + (n ? "角色托管已开启。人物会找食物、饮水和庇护所，也可能遇难。" : "角色托管已关闭。人物和感染倒计时保持原状，世界继续运转。") + "</p>" + i(r("watchStart", "开始值守", "good") + r("settings", "返回设置")), "雾港　/　离场");
  }
  function pg(e, { resume: t, menu: r }) {
    let i = e.d, n = i.time, o = i.autoSurvive, s = i.awayLog.slice(), l = document.createElement("section");
    l.id = "harborWatch", l.innerHTML = '<canvas aria-hidden="true"></canvas><section><small>雾港　/　网页值守</small><h2></h2><strong></strong><p></p><ol aria-live="polite"></ol><div class="actions"><button data-watch="resume" class="btn good">返回角色</button><button data-watch="menu" class="btn">回首页</button></div><footer>本机自动保存。网页休眠或关闭后，再次进入时补算。</footer></section>';
    let a = (b) => l.querySelector(b), c = l.querySelectorAll("button"), u = document.getElementById("world");
    u.inert = true, document.body.append(l);
    let d = V0(a("canvas")), f = [], y = dt[i.region], g = (b, k) => a(b).textContent = k;
    g("h2", (y ? y.name + " · " + y.district : "雾港") + "　" + (o ? "自主求生" : "世界运行"));
    let M = c3(), p = null, m = false, T = false, A = false, S = false, V = null;
    function $() {
      g("strong", "第 " + e.day + " 天　" + e.clock), g("p", T ? "已暂停。其他页面已更新进度，或本机无法保存。请返回首页重新读取。" : (i.dead ? "角色已遇难" : o ? i.autoAction || "观察四周" : "主控角色暂停") + "　·　" + uE(i.time - n));
      let b = a("ol");
      b.replaceChildren();
      for (let k of f.slice(-4).reverse()) {
        let h = document.createElement("li");
        h.textContent = k, b.append(h);
      }
      if (!f.length) {
        let k = document.createElement("li");
        k.textContent = "等待街区消息", b.append(k);
      }
      T ? c[0].disabled = true : i.dead && (c[0].textContent = "查看结局");
    }
    function N() {
      return M && c3() === M && !co();
    }
    let O = () => {
      T = true, clearInterval(v), $();
    };
    async function R() {
      if (!N()) return O();
      let b = Date.now(), k = await ec(e, { now: b, cancelled: () => !N() });
      if (!N()) return O();
      if (!k) {
        b < i.awayAt && g("p", "设备时钟早于上次存档，已暂停值守以避免重复结算。");
        return;
      }
      let h = (x) => {
        if (T || !x || !N()) return O();
        V = pf(V, k, true), f.length = 0;
        for (let E of V.events) !E.includes("主控角色暂停") && !E.includes("分段估算") && f.push(E);
        if (i.awayLog = [V, ...s].slice(0, 12), !e.save(0, b) || (M = c3(), !M)) return O();
        m = true, i.dead && clearInterval(v), $();
      };
      return navigator.locks ? navigator.locks.request("fog-harbor:resume:" + d3, { ifAvailable: true }, h) : h(true);
    }
    function F() {
      if (!(T || A || i.dead)) return p || (p = Promise.resolve().then(R).catch(O).finally(() => {
        p = null;
      }), p);
    }
    function W() {
      document.hidden || F();
    }
    function H(b) {
      (b.key === d3 || b.key === rr + ".hosting.v1") && !N() && O();
    }
    async function D(b) {
      if (!(A || S)) {
        S = true;
        for (let k of c) k.disabled = true;
        clearInterval(v), document.removeEventListener("visibilitychange", W), await p, !T && !i.dead && await F(), A = true, window.removeEventListener("storage", H), d.destroy(), l.remove(), u.inert = false, b && !T && N() ? t(e, m) : r();
      }
    }
    c[0].onclick = () => D(true), c[1].onclick = () => D(false);
    let v = setInterval(F, 5e3);
    document.addEventListener("visibilitychange", W), window.addEventListener("storage", H), $();
  }
