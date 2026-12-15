  var vp = "fogport.field.v2", zu = "fogport.free.v1", rr = "fogport.city.v1", He = { wood: "木材", stone: "石料", parts: "零件", food: "口粮", water: "饮水", meds: "药品", fiber: "药草", grain: "鲜蔬", chip: "芯片", book: "书籍", toy: "玩具", petrol: "汽油", meat: "鲜肉", serum: "血清" }, Lt = { lin: "林岚", ye: "叶舟", yan: "严晴", tao: "陶远", xu: "许澄" }, Sr = { tree: ["杉木", "伐木", { wood: 6 }, 1.05], rock: ["岩堆", "采石", { stone: 5 }, 1.22], crate: ["物资箱", "开箱", { parts: 3, food: 2, wood: 2, water: 1 }, 0.8], scrap: ["废铁堆", "拆取", { parts: 4, stone: 1 }, 1], herb: ["药草", "采摘", { fiber: 3, meds: 1 }, 0.48], cache: ["医疗箱", "搜集", { meds: 3, water: 2 }, 0.75], car: ["车辆", "搜车", { parts: 5, food: 1 }, 1.35], cargo: ["货柜", "搜集", { parts: 7, wood: 4 }, 1.3], barrel: ["补给桶", "搜集", { water: 4, parts: 1 }, 0.72], ruin: ["旧城废墟", "翻找", { wood: 6, stone: 5, food: 2 }, 1.6], factory: ["潮汐机厂", "回收", { parts: 12, chip: 1 }, 2], hospital: ["西湾疗养院", "搜集", { meds: 5, food: 3 }, 1.6], tower: ["旧信号塔", "拆取元件", { chip: 2, parts: 6 }, 2], file: ["遗失档案", "收集", {}, 0.56], survivor: ["幸存者", "邀请入营", {}, 0.85], boat: ["应急船", "检查航线", {}, 0.38], lampPost: ["旧路灯", "拆解", { parts: 2 }, 1] }, Ge = { shelter: ["避难所", 3, 3, {}, 0, 0, "营地核心。附近物资自动入库，休整恢复体力与健康。能给相邻设施提供 3 格电力。"], container: ["防御集装箱", 2, 1, { wood: 2, stone: 2, parts: 5 }, 3, 0, "占两格，可以旋转。建成吊车后可再叠两层，每层增加耐久。"], crane: ["港口吊车", 2, 2, { wood: 5, stone: 4, parts: 6 }, 4, 0, "营地有完好的吊车，才可为防御集装箱加层。"], wall: ["路障", 1, 1, { wood: 3 }, 1, 0, "阻挡尸群前进，优先承受冲击，耐久较高。也可作为电网连接点。"], pen: ["畜栏", 2, 2, { wood: 6, parts: 2 }, 2, 0, "饲养鸡、鸭、牛和羊，照料后可收获食材。"], farm: ["菜圃", 2, 2, { wood: 5, stone: 2 }, 2, 0, "每 24 秒消耗 1 份饮水，收获 3 份鲜蔬。可直接吃或送入厨房。"], water: ["集水站", 2, 2, { wood: 5, parts: 2 }, 2, 0, "过滤海雾，每 18 秒补充 3 份饮水。"], kitchen: ["厨房", 2, 2, { stone: 5, wood: 4, parts: 2 }, 3, 0, "消耗 1 格电力，居民将 2 份鲜蔬加工成 5 份口粮。"], solar: ["光伏板", 2, 2, { parts: 6, stone: 3 }, 3, 0, "白天发电 8 格。与设施、路障或其他电力设备共边连接。"], cell: ["蓄电池", 1, 1, { parts: 5, stone: 2 }, 2, 0, "在同一电网内储存 60 格剩余电量，夜晚自动放电。"], workshop: ["回收工坊", 2, 2, { wood: 8, stone: 6, parts: 3 }, 3, 1, "消耗 1 格电力。居民用 2 木材、1 石料打磨出 3 个零件。"], store: ["仓库", 2, 2, { wood: 9, parts: 2 }, 3, 1, "扩充营区和物资交付范围。每座运行中的仓库增加 12 格背包容量。"], lamp: ["引航灯", 1, 1, { parts: 2, wood: 1 }, 1, 1, "消耗 1 格电力，夜里照亮较大范围，阻止游荡者靠近。"], clinic: ["医务站", 2, 2, { wood: 7, stone: 6, parts: 6 }, 4, 2, "消耗 2 格电力，居民用 2 份药草制成 2 份药品。治疗效果增强。"], watch: ["瞭望台", 1, 1, { wood: 9, stone: 5, parts: 4 }, 3, 2, "持续驱散周围 6 格内的丧尸，升级后范围更大。"], radio: ["海事电台", 2, 2, { parts: 12, stone: 5, wood: 8, chip: 1 }, 4, 3, "消耗 3 格电力。收集至少 5 份档案并救出 2 人后，在此发出撤离信号。"] }, Gt = (e) => Object.entries(e).map(([t, r]) => He[t] + " ×" + r).join("　"), Pt = (e, t = 1) => Math.round((["shelter", "ruin", "hospital", "tower", "factory"].includes(e) ? 420 : e === "wall" ? 235 : e === "container" ? 345 : 135) * (1 + (t - 1) * 0.55)), I5 = (e) => ({ wood: 4 * e.level, stone: 3 * e.level, parts: 2 * e.level }), qu = (e) => e.kind === "wall" ? { wood: 1 } : { wood: 2, stone: 1 }, Je = 216, zn = 3, Gu = Object.keys(Ge).slice(1), x5 = { generation: 3, nightGeneration: 1, capacity: 22 }, Ww = { shelter: x5, solar: { generation: 8, nightGeneration: 0 }, cell: { capacity: 60 }, kitchen: { demand: 1, priority: 2 }, workshop: { demand: 1, priority: 4 }, clinic: { demand: 2, priority: 1 }, radio: { demand: 3, priority: 0 }, lamp: { demand: 1, priority: 3 } }, wp = Object.fromEntries(Object.entries(Ge).map(([e, [t, r, i, n, o]]) => [e, { w: r, h: i, cost: n, work: o || 1, power: Ww[e] || {} }]));
  for (let [e, t, r] of [["ruin", 4, 3], ["hospital", 4, 3], ["tower", 2, 2], ["factory", 4, 4], ["cargo", 3, 1]]) wp[e] = { w: t, h: r, work: 5, cost: {}, power: x5 };
  wp.offline = { w: 1, h: 1, cost: {}, work: 1 };
  var gp = (e, t, r, i) => ({ station: e, work: t, cost: r, output: i }), Bw = { cook: gp("kitchen", 3, { grain: 2 }, { food: 5 }), sort: gp("workshop", 4, { wood: 2, stone: 1 }, { parts: 3 }), heal: gp("clinic", 4, { fiber: 2 }, { meds: 2 }) }, id = [["cook", "food", 28], ["heal", "meds", 10], ["sort", "parts", 12]], Vw = { id: "bo", name: "许泊", base: { hp: 100, mp: 100, atk: 4, def: 6, mag: 2, res: 3, spd: 5 }, growth: { hp: 0, mp: 0, atk: 0, def: 0, mag: 0, res: 0, spd: 0 }, learn: [], equip: {} }, k5 = Array(96).fill(".".repeat(96));
  function M5(e = []) {
    let r = [["shelter", 43, 44], ["solar", 46, 44], ["cell", 46, 46], ["kitchen", 43, 47], ["farm", 49, 44], ["water", 43, 50], ["wall", 41, 45], ["wall", 41, 46], ["wall", 41, 47], ["wall", 41, 48], ["wall", 41, 49], ["lamp", 45, 47], ["wall", 44, 53], ["wall", 45, 53], ["wall", 46, 53], ["wall", 47, 53], ["wall", 48, 53]].map(([i, n, o], s) => ({ kind: i, x: n, y: o, id: "base" + s, w: Ge[i][1], h: Ge[i][2], rotation: 0 }));
    return { actors: { bo: Vw }, items: {}, maps: { home: { id: "home", name: "防波堤营地", grid: k5 }, wild: { id: "wild", name: "雾港半岛", grid: k5 } }, kernel: Mr, saveKey: vp, world: { seed: 31, locations: { home: { type: "location", resources: { wood: 22, parts: 12, stone: 12, food: 14, water: 12, meds: 3, grain: 2 } }, wild: { type: "location", resources: {} } }, links: [["home", "wild"]], residents: Object.entries(Lt).map(([i, n], o) => ({ id: i, name: n, locationId: o < 2 ? "home" : "wild", role: "居民", stats: { health: 100, maxHealth: 100 }, meta: { manualControl: true } })), objectives: { rescue: { name: "最后电波", steps: ["signal"] } }, colonies: { home: { width: 96, height: 96, terrain: e, rules: { buildings: wp, recipes: Bw, care: { rations: { every: 24, cost: { food: 1, water: 1 }, damage: 7 }, treatment: { every: 16, cost: { meds: 1 }, heal: 20 } } }, buildings: r, residents: ["lin", "ye"], bills: id.map(([i, n, o], s) => ({ recipe: i, resource: n, target: o, priority: s })) } } } };
  }
  var S5 = [["crate", 49, 48], ["tree", 43, 53], ["tree", 51, 51], ["tree", 51, 52], ["tree", 52, 52], ["herb", 49, 51], ["rock", 50, 53], ["scrap", 52, 46], ["rock", 53, 46], ["tree", 41, 42], ["tree", 42, 42], ["tree", 42, 43], ["tree", 47, 41], ["tree", 49, 41], ["herb", 42, 50], ["barrel", 46, 43], ["crate", 41, 51], ["scrap", 51, 43], ["tree", 53, 43], ["car", 52, 49], ["rock", 40, 44], ["lampPost", 54, 51], ["cargo", 44, 41], ["tree", 40, 54]].map(([e, t, r], i) => ({ kind: e, x: t, y: r, id: "i" + i, w: e === "car" ? 2 : e === "cargo" ? 3 : 1, h: 1, seed: 22 + i })), Se = (e, t) => Math.hypot(e.x - t.x, e.y - t.y), ur = (e) => (e.rotation % 2 ? e.h : e.w) || 1, fr = (e) => (e.rotation % 2 ? e.w : e.h) || 1, Ft = (e) => ({ x: e.x + (ur(e) - 1) / 2, y: e.y + (fr(e) - 1) / 2 }), Ve = (e, t) => Math.hypot(Math.max(t.x - e.x, 0, e.x - t.x - ur(t) + 1), Math.max(t.y - e.y, 0, e.y - t.y - fr(t) + 1)), Ye = (e, t) => Math.round(t) * 96 + Math.round(e), ts = (e) => ({ x: e % 96, y: Math.floor(e / 96) });
  function Zr(e, t) {
    for (let r = e.x; r < e.x + ur(e); r++) for (let i = e.y; i < e.y + fr(e); i++) t(r, i);
  }
  var il = (e) => Se(e, qt) < 11;
  function $w(e = false) {
    let t = e ? "#ffc771" : "#eecca2";
    return `<svg class="harborSky" aria-hidden="true" viewBox="0 0 424 144" preserveAspectRatio="xMaxYMid slice">
 <defs>
 <linearGradient id="cove" x2="0" y2="1">
 <stop stop-color="${e ? "#20334e" : "#347e86"}"/><stop offset=".7" stop-color="${e ? "#516b86" : "#e6b883"}"/>
 <stop offset=".71" stop-color="#508c91"/><stop offset="1" stop-color="#10353e"/></linearGradient>
 <linearGradient id="ray"><stop stop-color="#ffd98b" stop-opacity="0"/><stop offset="1" stop-color="#fff6bb" stop-opacity=".8"/></linearGradient>
 </defs>
 <path fill="url(#cove)" d="M0 0h424v144H0z"/>
 <circle fill="#ffdfac" opacity=".14" cx="280" cy="54" r="44"/><circle fill="#ffdfac" opacity=".14" cx="280" cy="54" r="34"/>
 <circle fill="${e ? "#fff2ca" : "#ffe4af"}" cx="280" cy="54" r="24"/>
 <path fill="${t}" opacity=".42" d="M130 43l52-1 16-4 35 5-42 2zM222 64l38-5 16 3 46 1-51 3zM378 28l24-4 22 2v2z"/>
 <path fill="#366370" opacity=".7" d="M0 70l70-28 48 21 45-9 51 28 29-6 43 14 37-20 49 12 52-20v41H0z"/>
 <path fill="#2a535d" d="M37 107V40h42v5h14v45h28V57h14V38h12v17h15v13h8V42h8V32h2v10h6v9h9v40h9V72h15v6h7v16h4V61h5v31h10V79h17v15h12v5h30v7z"/>
 <path fill="#193d47" d="M100 103V77h37v10h30V68h15v19h14l6-6 7 6h10v10h29v6z"/>
 <path fill="none" stroke="${t}" stroke-width="2" stroke-dasharray="3 5" d="M146 61h15M175 58h15M175 64h11M207 78h8M171 76h8M247 87h12"/>
 <path fill="none" stroke="${e ? "#659fa4" : "#b2e3cc"}" opacity=".54" d="M137 109h98m3 0h45m-77 5h66m13 0h28m-37 6h49m-150 3h64m24 4h18m-39 6h87m-117 4h36"/>
 <path fill="${t}" opacity=".72" d="M259 107h43l-9 2h-28zm-3 6h36l-3 2h-24zm18 6h31l-27 1zm-10 7h28l-14 2z"/>
 <path fill="#122e38" d="M312 105l17-15 29-8 36 4 30-17v75H284l33-13 28-5 15-9-38-5h-26z"/>
 <path fill="url(#ray)" d="M141 10l207 24v4L160 66z"/>
 <path fill="#16313a" d="M331 95l9-54-3-3v-2h3v-8l8-6v-5h2v5l8 6v8h3v2l-3 3 7 54z"/>
 <path fill="#fff1bb" d="M342 29h13v7h-13z"/><path fill="#ce7150" d="M340 28l9-6 8 6z"/>
 <path fill="#f4ca93" d="M335 90l7-49h10l4 45z"/><path fill="#bd6040" d="M339 60l2-11h12l1 10zm-3 21l2-11 17-1 1 10z"/>
 <path fill="#21343d" d="M344 43h2v4h-2zm-2 21h3v4h-3zM372 91V73l10-9 16 9v18z"/><path fill="#f9c483" d="M377 75h4v5h-4zm9 0h4v5h-4z"/>
 <path fill="none" stroke="#1b3b42" stroke-width="1.8" stroke-linecap="round" d="M229 31q6 0 8 4 1-5 8-6m1-9q4 0 6 3 1-4 5-5M258 37q4-1 7 3 1-4 5-4"/>
 </svg>`;
  }
  function rs(e, t, r = false) {
    return '<div class="folioVista">' + $w(r) + "<div><span>" + t + "</span><strong>" + e + "</strong></div></div>";
  }
  function nl(e, t, r, i, n = "", o = false) {
    return e(t, Ze(i, 19) + "<span>" + r + "</span>", n, o);
  }
  function E5(e, t) {
    return '<div class="recipeStrip">' + Object.entries(t).map(([r, i]) => {
      let n = e.materialCount(r), o = e.bag[r] || 0;
      return '<div class="' + (n < i ? "short" : "") + '">' + Ze(r, 30) + "<strong>" + He[r] + "</strong><b>" + n + " <small>/ " + i + "</small></b><span>库存 " + Math.max(0, n - o) + " · 随身 " + o + "</span></div>";
    }).join("") + "</div>";
  }
  var dt = /* @__PURE__ */ Object.create(null), yn = [], O5 = ["nyc", "sg", "la", "tokyo", "canal", "old", "coast", "radial"], A5 = { nyc: "America/New_York", la: "America/Los_Angeles", sanfrancisco: "America/Los_Angeles", chicago: "America/Chicago", miami: "America/New_York", seattle: "America/Los_Angeles", boston: "America/New_York", toronto: "America/Toronto", vancouver: "America/Vancouver", mexicocity: "America/Mexico_City", havana: "America/Havana", sg: "Asia/Singapore", tokyo: "Asia/Tokyo", osaka: "Asia/Tokyo", seoul: "Asia/Seoul", beijing: "Asia/Shanghai", shanghai: "Asia/Shanghai", guangzhou: "Asia/Shanghai", shenzhen: "Asia/Shanghai", hongkong: "Asia/Hong_Kong", taipei: "Asia/Taipei", hangzhou: "Asia/Shanghai", chengdu: "Asia/Shanghai", chongqing: "Asia/Shanghai", wuhan: "Asia/Shanghai", xiamen: "Asia/Shanghai", harbin: "Asia/Shanghai", bangkok: "Asia/Bangkok", kualalumpur: "Asia/Kuala_Lumpur", jakarta: "Asia/Jakarta", manila: "Asia/Manila", hanoi: "Asia/Ho_Chi_Minh", mumbai: "Asia/Kolkata", delhi: "Asia/Kolkata", dubai: "Asia/Dubai", istanbul: "Europe/Istanbul", london: "Europe/London", paris: "Europe/Paris", berlin: "Europe/Berlin", amsterdam: "Europe/Amsterdam", venice: "Europe/Rome", rome: "Europe/Rome", barcelona: "Europe/Madrid", lisbon: "Europe/Lisbon", stockholm: "Europe/Stockholm", moscow: "Europe/Moscow", prague: "Europe/Prague", rio: "America/Sao_Paulo", saopaulo: "America/Sao_Paulo", buenosaires: "America/Argentina/Buenos_Aires", santiago: "America/Santiago", lima: "America/Lima", bogota: "America/Bogota", cairo: "Africa/Cairo", capetown: "Africa/Johannesburg", nairobi: "Africa/Nairobi", lagos: "Africa/Lagos", casablanca: "Africa/Casablanca", sydney: "Australia/Sydney", melbourne: "Australia/Melbourne", brisbane: "Australia/Brisbane", auckland: "Pacific/Auckland", perth: "Australia/Perth" };
  function ol(e, t) {
    for (let r of t.trim().split(`
`)) {
      let [i, n, o, ...s] = r.trim().split(/\s+/), l = { id: i, name: n, area: e, places: [] };
      yn.push(l);
      for (let [a, c] of s.entries()) {
        let [u, d] = c.split("/");
        if (!u || !O5.includes(d)) throw Error("街区定义无效 " + r);
        let f = i + (a ? "-" + (a + 1) : "");
        dt[f] = { id: f, city: i, area: e, name: n, street: d, district: u, climate: o.replace("-", ""), hemisphere: o.startsWith("-") ? -1 : 1 }, l.places.push(f);
      }
    }
  }
  ol("北美洲", `
nyc 纽约 nyc 曼哈顿/nyc 布鲁克林/coast 皇后区/la 斯塔滕岛/coast 布朗克斯/nyc 哈莱姆/nyc 西村/old 长岛市/coast
la 洛杉矶 la 好莱坞/la 市中心/nyc 威尼斯海滩/canal 比弗利山庄/la 圣莫尼卡/coast 韩国城/nyc 回声公园/sg 小东京/tokyo
sanfrancisco 旧金山 marine 码头区/coast 使命区/nyc 日落区/la 唐人街/old
chicago 芝加哥 cold 洛普区/nyc 北河区/canal 海德公园/coast 西环区/nyc
miami 迈阿密 tropical 南海滩/coast 小哈瓦那/nyc 布里克尔/canal 温伍德/nyc
seattle 西雅图 ocean 派克市场/coast 国会山/nyc 弗里蒙特/canal 巴拉德/coast
boston 波士顿 nyc 北端/old 后湾/nyc 滨水区/coast 灯塔山/old
toronto 多伦多 cold 港湾区/coast 市中心/nyc 北约克/la 肯辛顿市场/old
vancouver 温哥华 ocean 煤港/coast 盖士镇/nyc 基斯兰奴/la 耶鲁镇/nyc
mexicocity 墨西哥城 highland 历史中心/old 罗马区/nyc 霍奇米尔科/canal 科约阿坎/old
havana 哈瓦那 tropical 旧城/old 海滨大道/coast 维达多/nyc 中央区/nyc
`);
  ol("亚洲", `
sg 新加坡 sg 大巴窑/sg 牛车水/old 滨海湾/coast 榜鹅/canal 乌节路/radial 东海岸/coast 芽笼/tokyo 女皇镇/sg 加冷/canal 武吉知马/sg 淡滨尼/sg 圣淘沙/coast 裕廊东/nyc 小印度/old 荷兰村/old 巴西立/coast 红山/sg 樟宜/coast 勿洛/sg 武吉士/tokyo 义顺/sg 三巴旺/coast 宏茂桥/sg 榜鹅水道/canal 杜佛/sg 兀兰/sg 盛港/canal
tokyo 东京 tokyo 新宿/tokyo 银座/nyc 浅草/old 台场/coast 涩谷/radial 上野/old 秋叶原/tokyo 池袋/radial 品川/coast
osaka 大阪 tokyo 道顿堀/canal 梅田/radial 天王寺/tokyo 中之岛/canal
seoul 首尔 drywinter 弘大/tokyo 江南/nyc 钟路/old 明洞/tokyo
beijing 北京 drywinter 东城胡同/old 朝阳/nyc 海淀/sg 西城/old
shanghai 上海 tokyo 外滩/coast 静安/nyc 朱家角/canal 浦东/sg
guangzhou 广州 monsoon 荔湾/old 珠江新城/nyc 海珠/canal 天河/nyc
shenzhen 深圳 monsoon 福田/nyc 南山/sg 盐田/coast 罗湖/tokyo
hongkong 香港 monsoon 旺角/tokyo 中环/coast 沙田/sg 深水埗/tokyo
taipei 台北 monsoon 大稻埕/old 信义区/nyc 万华/tokyo 北投/sg
hangzhou 杭州 tokyo 西湖/coast 拱宸桥/canal 钱江新城/nyc 滨江/coast
chengdu 成都 tokyo 锦江/canal 青羊/old 高新区/sg 武侯/radial
chongqing 重庆 tokyo 渝中/coast 江北/radial 渝北/sg 南岸/coast
wuhan 武汉 tokyo 汉口/nyc 武昌/coast 汉阳/canal 江岸/coast
xiamen 厦门 monsoon 鼓浪屿/old 思明/coast 湖里/sg 曾厝垵/old
harbin 哈尔滨 continental 道里/nyc 南岗/radial 松北/sg 中央大街/old
bangkok 曼谷 tropical 耀华力/old 吞武里/canal 素坤逸/tokyo 是隆/nyc
kualalumpur 吉隆坡 sg 武吉免登/radial 茨厂街/old 满家乐/sg 双子塔区/nyc
jakarta 雅加达 -tropical 北雅加达/coast 老城/canal 南雅加达/sg 中雅加达/radial
manila 马尼拉 tropical 王城区/old 马卡蒂/nyc 马尼拉湾/coast 岷伦洛/old
hanoi 河内 monsoon 老城区/old 西湖/coast 巴亭/radial 还剑湖/old
mumbai 孟买 tropical 科拉巴/coast 达拉维/tokyo 班德拉/la 堡垒区/old
delhi 新德里 hotmonsoon 老德里/old 康诺特广场/radial 南德里/sg 月光集市/old
dubai 迪拜 desert 码头区/canal 德伊勒/old 朱美拉/coast 商务湾/canal
istanbul 伊斯坦布尔 mild 法提赫/old 贝伊奥卢/radial 卡德柯伊/coast 于斯屈达尔/coast
`);
  ol("欧洲", `
london 伦敦 ocean 伦敦城/old 金丝雀码头/canal 威斯敏斯特/radial 苏豪区/old
paris 巴黎 ocean 星形广场/radial 玛黑区/old 圣马丁运河/canal 拉丁区/old
berlin 柏林 ocean 米特/radial 克罗伊茨贝格/nyc 施潘道/canal 夏洛滕堡/nyc
amsterdam 阿姆斯特丹 ocean 运河带/canal 约旦区/old 北区/coast 博物馆区/radial
venice 威尼斯 mild 圣马可/canal 卡纳雷吉欧/old 丽都/coast 多尔索杜罗/canal
rome 罗马 la 古城/old 普拉蒂/nyc 奥斯蒂亚/coast 特拉斯提弗列/old
barcelona 巴塞罗那 la 扩展区/nyc 哥特区/old 巴塞罗内塔/coast 格拉西亚/old
lisbon 里斯本 la 阿尔法玛/old 下城/nyc 贝伦/coast 上城区/old
stockholm 斯德哥尔摩 cold 老城/old 南岛/coast 国王岛/canal 东城/nyc
moscow 莫斯科 cold 花园环路/radial 阿尔巴特/old 莫斯科城/nyc 特维尔区/radial
prague 布拉格 ocean 老城/old 新城/radial 小城/canal 维诺赫拉迪/nyc
`);
  ol("南美洲", `
rio 里约热内卢 -tropical 科帕卡巴纳/coast 拉帕/old 巴拉/la 伊帕内玛/coast
saopaulo 圣保罗 -mild 保利斯塔/nyc 自由区/tokyo 皮涅罗斯/radial 维拉马达莱纳/old
buenosaires 布宜诺斯艾利斯 -mild 巴勒莫/nyc 博卡/coast 马德罗港/canal 圣特尔莫/old
santiago 圣地亚哥 -la 中央区/nyc 普罗维登西亚/radial 拉斯孔德斯/la 贝拉维斯塔/old
lima 利马 -coastaldesert 米拉弗洛雷斯/coast 老城/nyc 巴兰科/old 圣伊西德罗/sg
bogota 波哥大 highland 坎德拉里亚/old 查皮内罗/nyc 北区/la 乌萨肯/old
`);
  ol("非洲", `
cairo 开罗 desert 老开罗/old 扎马雷克/canal 新开罗/la 纳赛尔城/nyc
capetown 开普敦 -la 维多利亚港/coast 城市碗/nyc 海角/la 绿点/coast
nairobi 内罗毕 -highland 中央商务区/nyc 西区/radial 卡伦/la 基利马尼/sg
lagos 拉各斯 tropical 拉各斯岛/tokyo 维多利亚岛/coast 莱基/canal 伊科伊/sg
casablanca 卡萨布兰卡 la 麦地那/old 市中心/radial 海滨/coast 哈布斯/old
`);
  ol("大洋洲", `
sydney 悉尼 -mild 岩石区/old 达令港/coast 中央区/nyc 邦迪海滩/coast
melbourne 墨尔本 -ocean 中央区/nyc 港区/canal 圣基尔达/coast 菲茨罗伊/nyc
brisbane 布里斯班 -monsoon 南岸/coast 河谷区/nyc 新农场/la 袋鼠角/coast
auckland 奥克兰 -ocean 高架港/coast 市中心/nyc 庞森比/la 帕内尔/old
perth 珀斯 -la 码头/coast 北桥/nyc 西郊/la 弗里曼特尔/coast
`);
  var nd = (e) => typeof e == "string" && Object.hasOwn(dt, e), sl = (e) => dt[e]?.name || "雾港", Uu = (e) => dt[e]?.climate || "nyc", T5 = (e) => dt[e]?.hemisphere || 1, Zu = (e) => A5[dt[e]?.city] || A5.nyc, od = (e) => dt[e]?.street || (O5.includes(e) ? e : "nyc"), zw = Object.assign(/* @__PURE__ */ Object.create(null), { newyork: "nyc", newyorkcity: "nyc", losangeles: "la", singapore: "sg", ny: "nyc", hk: "hongkong", sf: "sanfrancisco", 狮城: "sg", 新加坡市: "sg", 紐約: "nyc", 東京: "tokyo", 洛杉磯: "la", 臺北: "taipei" });
  function C5(e) {
    let t = e.toLowerCase().replace(/[\s·]+/g, "");
    if (!t) return;
    let r = zw[t] || t;
    if (dt[r]) return dt[r];
    let i = Object.values(dt);
    return i.find((n) => n.name + n.district === t || n.district === t || n.name === t) || i.find((n) => (n.name + n.district).includes(t));
  }
  var qw = { nyc: { stems: "铜钟 红栈 青轨 桥岛 铁榆 纸巷 棕石 河灯", buildings: ["砖楼公寓", "联排别墅", "金融大厦", "公立学校", "街角饭店", "印刷厂", "广播塔"], quarters: ["医学院街", "货运仓街", "天台区", "印厂巷"] }, la: { stems: "影灯 橙坡 浪影 棕谷 沙帆 月幕 松湖 晴丘", buildings: ["庭院公寓", "山景别墅", "制片大厦", "艺术学校", "公路饭店", "道具厂", "中继塔"], quarters: ["康复园", "摄影棚区", "山脊道", "车库街"] }, tokyo: { stems: "铃坂 金折 纸灯 潮羽 星岔 松池 电萤 雾台 白汀", buildings: ["町屋", "庭院别墅", "商社大楼", "学园", "定食屋", "精工厂", "电波塔"], quarters: ["医大前", "工房町", "塔下通", "机修横丁"] }, sg: { stems: "雨树 朱瓦 帆影 藤堤 兰庭 椰岸 竹灯 绿阁 螺湾 榕岭 海棠 沙洲 星埠 香叶 雨廊 松浦 丹坡 风桐 蓝井 花屿 银叶 鹭湾 木棉 晴渡 青荫 林钟 荷堤", buildings: ["组屋", "排屋别墅", "商厦", "邻里学校", "茶餐室", "装配厂", "通讯塔"], quarters: ["诊疗园", "工业苑", "高架廊", "旧埠区"] } }, Gw = { nyc: "铜表 横轨 灰楼 老钟 云廊 雁街 栎桥 星窗", la: "白岩 暖丘 金坡 长桥 枫谷 南杉 风亭 晴山", tokyo: "灯巷 板桥 棋盘 雾井 桐门 石街 西泉 银铃", sg: "林亭 叶廊 苔园 青塘 森庭 南苑 水榭 风荫", canal: "船闸 环堤 芦湾 白桥 灯汀 短渡 沉帆 长渠", old: "风琴 旧钟 砖拱 石院 铁门 窄巷 木窗 铜匠", coast: "浪桥 白帆 海雀 灯礁 汐湾 云汀 南港 风屿", radial: "弧门 星环 月心 望塔 石梭 银轴 车轮 铜盘" };
  function N5(e) {
    let t = dt[e];
    if (!t) return null;
    let r = qw[t.city], i = (r?.stems || Gw[t.street]).split(" "), n = Number(e.split("-")[1] || 1) - 1, o = r ? n : [...t.city].reduce((y, g) => y + g.charCodeAt(0), n), [s, l, a, c, u, d, f] = r?.buildings || ["民宅", "别墅", "写字楼", "学校", "饭店", "工厂", "信号塔"];
    return { stem: (y) => i[(o + y) % i.length], types: { house: s, villa: l, office: a, school: c, diner: u, factory: d, tower: f, hospital: "医院", books: "书店", market: "超市", toys: "玩具店", fuel: "加油站" }, quarters: r?.quarters || ["医院街", "工厂区", "塔下街", "仓库巷"] };
  }
  var Ks = { boston: { metres: 360, mask: "B0O00cW00F00u10uW006m0830WH005008C00NOWC008m009WG8008W3WO09G01O0E040EG03e1O0406m0486W1203m188Om360181O8mHC9W04Ym80Rmnm00YW90CWXP00a0A0CW0B00i3C04m1400u6O06G2800mCm02G4O00GOW318Oi00GmO618y410OW8e0CY3s0u05m0431S0803W1606O08W10220Cm0u-10620OW14110810m024010m10W14S010W10028o010W3006mJ716W400EWH01y_O00HW8010Wm00Wm8010WW100H8010W0200U003uX0C00CG020_0O00SG020W0W00Y972OW00303F02W_002WXT010W0GCWWWu_3m08OGW0F1-J0CWOm0010U060BG0010G0306G0023GW10EG002-GWm0p8002WNGW1X9W0U0u90Z0Em0Y3OE0K04O02S8O0O04C02m9m0y046yF0F01c1c77u040230oD0W340C10Q800E22e00FG00m36G007G_001Cu003WW301Oe1W1W06W0W51m0m0Om0072ymV0mG0026MEW" }, "boston-2": { metres: 600, mask: "B14u1W70E3E04F0W0m1o30u1001E0U00E000n3W70WR000V0u4mSG00W307CE7G00S2m1e30G0W36E0S00W0S0a3WR00WW70S0uGu0Wv00C07GF007008m1m10u1008E0k007300m3mX0m1200U0E0vE020Wpm30F1070SWU0m30u4W7W30E2074u0y1m12u187W31U0-F0u0y0n30710V070U0u50mHu0W30EC0EGF0y6m1em1m1074S0uS0k0u0a30O7mZ070S00G1S0v1WF00GX30F0u800WV0m307G00u30E2u0G00d2m3270G0u04S0-10W0F0a30E00Wm10S0m500WE0080E800m3008m1800U100OU080m3100m30G0E030WS00Gm7020up00GS4020tW00W3406uOW10u0C04Fi0107080q1M01u008080A03F00O08050o100G08W60E000G0Gm3m1000m0Gu1E0000W0my030000W0WUW00000W1WEy00000010d70000001WT00000003W300000002G100000002e000000004y000000004E000000004E00" }, "boston-3": { metres: 680, mask: "B03e10000000Cm00000000ym1000000_dP300000000F20000000044000000008C00000000G800000000WO00002000WG000y10000n00u300000X0W7000000Y0V0000mV0Yz10000_00w310000W0mF110000WXV4110000W_24110000V224Z10000G664U30000G44E2w3000WC_BoF0000W-18V80000Wp0-68000001xR480000017G4800000ZPG4G0000mpmG4G0000OSGJCG0000ECOi8y00003S8qud0000DovbFW1000m37dG01000X3VUH02000JknBX00000EO0B1100006m07210000BuXS2Y3000HOnc3-0000WmE3660000WXc142000002RC4200000qG8_300000SWy5200000-074200000Zm0420000n1H0420000R0A042000060C042000070E042000090Q0230000O0n0210000mWX1310000WX031300000R061F00000A0aWP0000140OW000001E0uW000002A0iZ300006H06NC0000" }, "boston-4": { metres: 480, mask: "B28ZW04WG4W28YW04WG4_28YW04WG40240W04WG40249Y04WG4024PY04WG4024HY04WG4024HY04mV4024_____G40__1W04WG40241W0CWm40243W0u____c4-__F0W00a800180W00a800180-004900___30049000800004H00080000__________4I0o0000004o0Y0000004c0Y0000004a0c0000004a1a000000841a1000W_8814100u_WO82410Wl0WG8281WVW0WmG68XV0W1WXG4uV0001WXGyF20001W2vF020001W2l80200u2WyY9060072W72Hm70y12W86HF4Wd06W84p14yW04WOCY0i7W04WU8Y0U1W04Wp8av12i08WWG4F0Yd180WGy10U018m0nF0m331OF0z00Uy00u1Wd1m140W70y21F040y0032v104m30004E008U00004200u30000C200E00000840u100000F40F00000uH8y000000FGe70000001mU00000000WJ00000000UG0000000m3G0000000U0W000000030W0000000" } }, R5 = '来源 <a href="https://www.census.gov/geographies/mapping-files/time-series/geo/tiger-line-file.html" target="_blank" rel="noreferrer">U.S. Census Bureau · TIGER/Line 2025</a>，经 <a href="https://github.com/algoistha/ma-every-road" target="_blank" rel="noreferrer">ma-every-road</a> 数据裁切为游戏格。';
  var Uw = { nyc: [[40.7485, -73.9857], [40.693, -73.989], [40.759, -73.83], [40.639, -74.078], [40.827, -73.924], [40.808, -73.946], [40.735, -74.004], [40.745, -73.948]], la: [[34.101, -118.326], [34.046, -118.251], [33.989, -118.469], [34.067, -118.401], [34.018, -118.492], [34.062, -118.302], [34.077, -118.259], [34.05, -118.24]], sanfrancisco: [[37.806, -122.415], [37.759, -122.418], [37.754, -122.492], [37.794, -122.407]], chicago: [[41.881, -87.63], [41.892, -87.634], [41.796, -87.589], [41.883, -87.649]], miami: [[25.784, -80.132], [25.766, -80.219], [25.762, -80.193], [25.801, -80.199]], seattle: [[47.609, -122.34], [47.623, -122.32], [47.652, -122.35], [47.669, -122.387]], boston: [[42.365, -71.055], [42.35, -71.081], [42.358, -71.051], [42.358, -71.068]] };
  function al(e) {
    let t = Uw[dt[e]?.city];
    if (!t) return;
    let [r, i] = t[Number(e.split("-")[1] || 1) - 1];
    return { lat: r, lon: i, metres: 680 };
  }
  var j5 = "https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Transportation/MapServer", _5 = '<a href="' + j5 + '" target="_blank" rel="noreferrer">U.S. Census Bureau · TIGERweb</a>，道路已裁切并转为游戏格。', L5 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_", Ri = 60, kp = 18, Ip = 14, P5 = 1120, Yu = 3 * 1024 * 1024;
  function Zw(e, t) {
    let r = t;
    for (let i = 0; i < e.length; i += 6) {
      let n = 0;
      for (let o = 0; o < 6; o++) n |= e[i + o] << o;
      r += L5[n];
    }
    return r;
  }
  function F5(e) {
    if (typeof e != "string" || e.length !== 601 || !["T", "G", "B", "A"].includes(e[0]) || e[0] === "B" && !Object.values(Ks).some((r) => r.mask === e)) return null;
    let t = [];
    for (let r = 1; r < e.length; r++) {
      let i = L5.indexOf(e[r]);
      if (i < 0) return null;
      for (let n = 0; n < 6; n++) if (i & 1 << n) {
        let o = 6 * (r - 1) + n;
        if (t.push(kp + o % Ri + 96 * (Ip + Math.floor(o / Ri))), t.length > P5) return null;
      }
    }
    return t.length >= 6 ? t : null;
  }
  var D5 = (e, t) => !!F5(e) && (!t || e[0] !== "B" || Ks[t]?.mask === e), xp = 111320;
  function Mp(e, t = null, r = t ? "T" : "G") {
    let i = e?.type === "FeatureCollection" ? e.features : [e];
    if (!Array.isArray(i) || i.length > 15e3) throw Error("请使用更小的街区文件。");
    let n = 180, o = -180, s = -90, l = 90, a = 0, c = [];
    for (let S of i) {
      let V = S?.type === "Feature" ? S.geometry : S, $ = V?.type === "LineString" ? [V.coordinates] : V?.type === "MultiLineString" ? V.coordinates : [];
      if (!Array.isArray($)) throw Error("道路格式不正确。");
      for (let N of $) if (!(!Array.isArray(N) || N.length < 2)) {
        for (let O of N) {
          if (!Array.isArray(O) || !Number.isFinite(O[0]) || !Number.isFinite(O[1]) || Math.abs(O[0]) > 180 || Math.abs(O[1]) > 89) throw Error("请使用 WGS84 经纬度。");
          if (++a > 6e4) throw Error("道路点过多，请缩小街区。");
          n = Math.min(n, O[0]), o = Math.max(o, O[0]), s = Math.max(s, O[1]), l = Math.min(l, O[1]);
        }
        c.push(N);
      }
    }
    if (!a) throw Error("未发现可用的道路折线。");
    let u = t?.lat ?? (s + l) / 2, d = t?.lon ?? (o + n) / 2, f = Math.cos(u * Math.PI / 180), y = t?.metres ?? Math.max(s - l, (o - n) * f) * xp;
    if (y < 1 || y > 3e4) throw Error("请选取跨度不超过 30 公里的单个街区。");
    let g = (Ri - 1) * xp / y, M = (Ri - 1) / 2, p = ([S, V]) => [(S - d) * f * g + M, (u - V) * g + M], m = new Uint8Array(Ri * Ri);
    function T([S, V], [$, N]) {
      let O = $ - S, R = N - V, F = 0, W = 1;
      for (let [D, v] of [[-O, S], [O, Ri - 1 - S], [-R, V], [R, Ri - 1 - V]]) {
        if (D === 0) {
          if (v < 0) return;
          continue;
        }
        if (D < 0 ? F = Math.max(F, v / D) : W = Math.min(W, v / D), F > W) return;
      }
      let H = Math.max(1, Math.ceil(Math.max(Math.abs(O), Math.abs(R)) * (W - F)));
      for (let D = 0; D <= H; D++) {
        let v = F + (W - F) * D / H, b = Math.round(S + O * v), k = Math.round(V + R * v);
        b >= 0 && b < Ri && k >= 0 && k < Ri && (m[b + k * Ri] = 1);
      }
    }
    for (let S of c) {
      let V = p(S[0]);
      for (let $ = 1; $ < S.length; $++) {
        let N = p(S[$]);
        T(V, N), V = N;
      }
    }
    let A = m.reduce((S, V) => S + V, 0);
    if (A < 6) throw Error("窗口内道路过少，已保留原地图。");
    if (A > P5) throw Error("路网太密，无法安置房屋。请选择更小范围。");
    return Zw(m, r);
  }
  async function H5(e, t) {
    let r = al(e);
    if (!r) throw Error("这里可导入本地道路文件。");
    let { lat: i, lon: n } = r, o = r.metres / (2 * xp), s = o / Math.cos(i * Math.PI / 180), l = new URLSearchParams({ where: "1=1", geometry: [n - s, i - o, n + s, i + o].map((u) => u.toFixed(6)).join(","), geometryType: "esriGeometryEnvelope", inSR: "4326", outSR: "4326", spatialRel: "esriSpatialRelIntersects", returnGeometry: "true", geometryPrecision: "6", f: "geojson" }), a = await fetch(j5 + "/8/query?" + l, { signal: t, credentials: "omit", referrerPolicy: "no-referrer", redirect: "error" });
    if (!a.ok || Number(a.headers.get("content-length")) > Yu) throw Error("暂时无法获取路网。");
    let c = await a.text();
    if (c.length > Yu) throw Error("路网超出大小限制。");
    return Mp(JSON.parse(c), r);
  }
  function W5(e, t, r) {
    let i = F5(e);
    if (!i) throw Error("无效路网");
    let n = i.filter((o) => !["sea", "pier"].includes(t[o]));
    if (n.length < 6) throw Error("路网落在水面上，请切换地图。");
    if (n.length >= 150) for (let o = Ip; o < Ip + Ri; o++) for (let s = kp; s < kp + Ri; s++) {
      let l = s + o * 96;
      t[l] === "road" && (t[l] = "grass");
    }
    for (let o of n) t[o] = "road", r[o] = 0;
  }
  var Yw = { toronto: [[43.639, -79.383], [43.653, -79.382], [43.769, -79.413], [43.654, -79.401]], vancouver: [[49.289, -123.126], [49.283, -123.105], [49.268, -123.156], [49.275, -123.122]], mexicocity: [[19.434, -99.139], [19.418, -99.16], [19.263, -99.1], [19.349, -99.162]], havana: [[23.137, -82.351], [23.142, -82.371], [23.133, -82.391], [23.136, -82.366]], sg: [[1.334, 103.849], [1.283, 103.844], [1.28, 103.851], [1.4, 103.909], [1.304, 103.833], [1.306, 103.905], [1.314, 103.885], [1.295, 103.806], [1.312, 103.873], [1.338, 103.776], [1.353, 103.944], [1.256, 103.82], [1.333, 103.742], [1.307, 103.852], [1.311, 103.796], [1.373, 103.95], [1.284, 103.817], [1.388, 103.987], [1.324, 103.931], [1.3, 103.856], [1.43, 103.836], [1.449, 103.82], [1.369, 103.847], [1.406, 103.904], [1.306, 103.783], [1.437, 103.787], [1.391, 103.895]], tokyo: [[35.693, 139.703], [35.671, 139.765], [35.712, 139.796], [35.629, 139.776], [35.66, 139.699], [35.709, 139.776], [35.701, 139.771], [35.731, 139.713], [35.627, 139.74]], osaka: [[34.668, 135.502], [34.703, 135.5], [34.648, 135.515], [34.692, 135.49]], seoul: [[37.555, 126.924], [37.499, 127.028], [37.571, 126.986], [37.563, 126.984]], beijing: [[39.936, 116.403], [39.913, 116.462], [39.982, 116.31], [39.916, 116.369]], shanghai: [[31.239, 121.487], [31.225, 121.447], [31.112, 121.053], [31.232, 121.514]], guangzhou: [[23.122, 113.238], [23.121, 113.32], [23.089, 113.279], [23.134, 113.334]], shenzhen: [[22.539, 114.055], [22.527, 113.932], [22.553, 114.229], [22.544, 114.116]], hongkong: [[22.319, 114.169], [22.282, 114.156], [22.382, 114.188], [22.33, 114.161]], taipei: [[25.056, 121.51], [25.035, 121.566], [25.037, 121.499], [25.136, 121.504]], hangzhou: [[30.255, 120.161], [30.318, 120.142], [30.249, 120.209], [30.203, 120.2]], chengdu: [[30.654, 104.079], [30.668, 104.05], [30.576, 104.065], [30.643, 104.043]], chongqing: [[29.558, 106.575], [29.577, 106.531], [29.719, 106.626], [29.524, 106.565]], wuhan: [[30.58, 114.287], [30.545, 114.303], [30.551, 114.268], [30.602, 114.301]], xiamen: [[24.445, 118.069], [24.454, 118.079], [24.518, 118.109], [24.43, 118.12]], harbin: [[45.751, 126.615], [45.751, 126.65], [45.806, 126.564], [45.77, 126.617]], bangkok: [[13.74, 100.51], [13.724, 100.486], [13.737, 100.561], [13.728, 100.529]], kualalumpur: [[3.147, 101.711], [3.144, 101.698], [3.168, 101.65], [3.158, 101.714]], jakarta: [[-6.129, 106.875], [-6.135, 106.813], [-6.245, 106.8], [-6.186, 106.83]], manila: [[14.592, 120.974], [14.555, 121.024], [14.572, 120.984], [14.601, 120.975]], hanoi: [[21.035, 105.849], [21.056, 105.827], [21.035, 105.82], [21.027, 105.85]], mumbai: [[18.92, 72.829], [19.043, 72.855], [19.06, 72.835], [18.933, 72.835]], delhi: [[28.656, 77.232], [28.631, 77.217], [28.549, 77.207], [28.657, 77.226]], dubai: [[25.077, 55.137], [25.269, 55.309], [25.207, 55.251], [25.186, 55.264]], istanbul: [[41.018, 28.947], [41.032, 28.976], [40.989, 29.027], [41.024, 29.017]], london: [[51.514, -0.092], [51.504, -0.02], [51.497, -0.133], [51.513, -0.134]], paris: [[48.874, 2.297], [48.858, 2.36], [48.871, 2.365], [48.849, 2.345]], berlin: [[52.523, 13.395], [52.499, 13.423], [52.536, 13.204], [52.509, 13.304]], amsterdam: [[52.367, 4.885], [52.377, 4.881], [52.393, 4.922], [52.358, 4.878]], venice: [[45.435, 12.337], [45.444, 12.327], [45.417, 12.37], [45.431, 12.325]], rome: [[41.898, 12.476], [41.908, 12.462], [41.731, 12.279], [41.889, 12.468]], barcelona: [[41.391, 2.164], [41.383, 2.176], [41.38, 2.189], [41.403, 2.156]], lisbon: [[38.711, -9.129], [38.712, -9.138], [38.699, -9.202], [38.713, -9.146]], stockholm: [[59.325, 18.071], [59.315, 18.068], [59.332, 18.035], [59.337, 18.084]], moscow: [[55.77, 37.603], [55.749, 37.593], [55.75, 37.54], [55.765, 37.605]], prague: [[50.087, 14.421], [50.079, 14.424], [50.089, 14.404], [50.076, 14.447]], rio: [[-22.968, -43.185], [-22.914, -43.182], [-23.009, -43.326], [-22.984, -43.206]], saopaulo: [[-23.563, -46.654], [-23.556, -46.635], [-23.568, -46.69], [-23.555, -46.691]], buenosaires: [[-34.588, -58.428], [-34.637, -58.364], [-34.608, -58.364], [-34.62, -58.372]], santiago: [[-33.438, -70.651], [-33.424, -70.611], [-33.41, -70.575], [-33.433, -70.636]], lima: [[-12.122, -77.031], [-12.047, -77.031], [-12.148, -77.021], [-12.098, -77.036]], bogota: [[4.598, -74.072], [4.647, -74.062], [4.681, -74.051], [4.696, -74.031]], cairo: [[30.008, 31.232], [30.06, 31.221], [30.022, 31.47], [30.058, 31.346]], capetown: [[-33.905, 18.421], [-33.925, 18.42], [-33.917, 18.39], [-33.909, 18.404]], nairobi: [[-1.284, 36.823], [-1.266, 36.805], [-1.319, 36.706], [-1.292, 36.787]], lagos: [[6.454, 3.39], [6.431, 3.424], [6.442, 3.475], [6.451, 3.435]], casablanca: [[33.599, -7.619], [33.591, -7.615], [33.594, -7.672], [33.576, -7.607]], sydney: [[-33.858, 151.208], [-33.874, 151.201], [-33.876, 151.207], [-33.891, 151.273]], melbourne: [[-37.814, 144.963], [-37.816, 144.946], [-37.865, 144.976], [-37.799, 144.978]], brisbane: [[-27.477, 153.02], [-27.458, 153.034], [-27.468, 153.047], [-27.474, 153.036]], auckland: [[-36.844, 174.761], [-36.85, 174.764], [-36.85, 174.745], [-36.855, 174.782]], perth: [[-31.955, 115.857], [-31.946, 115.858], [-31.949, 115.819], [-32.055, 115.746]] };
  function ll(e, t = 520) {
    let r = al(e), i = Yw[dt[e]?.city]?.[+(e.split("-")[1] || 1) - 1];
    if (!r && !i) return;
    let [n, o] = r ? [r.lat, r.lon] : i;
    return { lat: n, lon: o, metres: t };
  }
  var B5 = [[-5957, -8004, -5987, -8055, -6016, -8100, -6225, -8086, -6449, -8092, -6574, -8059, -6574, -8055, -6629, -8026, -6404, -8029, -6188, -8039, -6114, -7998, -6061, -7963, -5957, -8004], [-15921, -7950, -16113, -7963, -16244, -7928, -16303, -7893, -16307, -7887, -16371, -7860, -16311, -7822, -16124, -7838, -16025, -7869, -15948, -7905, -15921, -7950], [-4515, -7805, -4392, -7848, -4349, -7909, -4337, -7952, -4333, -8003, -4488, -8034, -4651, -8059, -4839, -8083, -5048, -8103, -5285, -8097, -5416, -8063, -5399, -8022, -5185, -7995, -5099, -7961, -5037, -7918, -4991, -7881, -4931, -7846, -4866, -7805, -4815, -7805, -4666, -7783, -4515, -7805], [-12121, -7350, -11992, -7366, -11872, -7348, -11929, -7383, -12023, -7409, -12162, -7401, -12262, -7366, -12241, -7332, -12121, -7350], [-12556, -7348, -12403, -7387, -12462, -7383, -12591, -7374, -12728, -7346, -12656, -7325, -12556, -7348], [-9898, -7193, -9788, -7207, -9679, -7195, -9620, -7252, -9698, -7244, -9820, -7248, -9943, -7244, -10078, -7250, -10180, -7231, -10233, -7189, -10170, -7172, -10043, -7186, -9898, -7193], [-6845, -7096, -6833, -7141, -6851, -7180, -6878, -7217, -6996, -7231, -7108, -7250, -7239, -7248, -7190, -7209, -7308, -7223, -7419, -7237, -7495, -7207, -7501, -7166, -7391, -7127, -7323, -7115, -7207, -7119, -7178, -7068, -7172, -7031, -7174, -6951, -7117, -6904, -7025, -6888, -6972, -6925, -6949, -6962, -6906, -7007, -6873, -7050, -6845, -7096], [-18e3, -8471, -17994, -8472, -17906, -8414, -17726, -8445, -17714, -8442, -17686, -8433, -17652, -8423, -17623, -8414, -17608, -8410, -17594, -8410, -17583, -8412, -17438, -8453, -17312, -8412, -17289, -8406, -16995, -8388, -16900, -8412, -16853, -8424, -16702, -8457, -16418, -8483, -16193, -8514, -15807, -8537, -15519, -8510, -15094, -8530, -14853, -8561, -14589, -8531, -14311, -8504, -14289, -8457, -14683, -8453, -15006, -8430, -15090, -8390, -15359, -8369, -15341, -8324, -15304, -8283, -15266, -8245, -15286, -8204, -15453, -8177, -15529, -8141, -15684, -8110, -15441, -8116, -15210, -8100, -15065, -8134, -14887, -8104, -14722, -8067, -14642, -8034, -14677, -7993, -14806, -7965, -14953, -7936, -15159, -7930, -15339, -7916, -15533, -7906, -15598, -7869, -15727, -7838, -15805, -7803, -15836, -7689, -15787, -7699, -15697, -7730, -15533, -7720, -15374, -7707, -15292, -7750, -15133, -7740, -15e3, -7718, -14875, -7691, -14761, -7658, -14611, -7648, -14615, -7611, -14649, -7573, -14620, -7538, -14491, -7520, -14432, -7554, -14279, -7534, -14164, -7509, -14021, -7507, -13886, -7497, -13751, -7473, -13643, -7452, -13522, -7430, -13443, -7436, -13375, -7444, -13226, -7430, -13092, -7448, -12955, -7446, -12824, -7432, -12689, -7442, -12540, -7452, -12401, -7448, -12256, -7450, -12107, -7452, -11970, -7448, -11868, -7418, -11747, -7403, -11621, -7424, -11502, -7407, -11394, -7372, -11330, -7403, -11295, -7438, -11230, -7471, -11126, -7442, -11007, -7479, -10872, -7491, -10756, -7518, -10615, -7513, -10487, -7495, -10337, -7499, -10202, -7513, -10064, -7530, -10012, -7487, -10076, -7454, -10125, -7418, -10255, -7411, -10311, -7373, -10333, -7336, -10368, -7262, -10292, -7275, -10161, -7281, -10031, -7275, -9914, -7291, -9812, -7321, -9769, -7356, -9634, -7362, -9504, -7348, -9367, -7328, -9244, -7317, -9142, -7340, -9009, -7332, -8923, -7256, -8842, -7301, -8727, -7319, -8601, -7309, -8519, -7348, -8388, -7352, -8267, -7364, -8147, -7385, -8069, -7348, -8030, -7313, -7930, -7352, -7792, -7342, -7691, -7364, -7622, -7397, -7489, -7387, -7385, -7366, -7283, -7340, -7162, -7326, -7021, -7315, -6894, -7301, -6796, -7279, -6737, -7248, -6714, -7205, -6725, -7164, -6756, -7125, -6792, -7085, -6823, -7046, -6849, -7011, -6854, -6972, -6845, -6932, -6798, -6895, -6759, -6854, -6743, -6815, -6762, -6772, -6774, -6733, -6725, -6688, -6670, -6658, -6606, -6621, -6537, -6590, -6457, -6560, -6418, -6517, -6363, -6490, -6300, -6464, -6204, -6458, -6141, -6427, -6071, -6407, -5989, -6396, -5916, -6370, -5860, -6339, -5781, -6327, -5722, -6353, -5760, -6386, -5861, -6415, -5905, -6437, -5979, -6421, -6061, -6431, -6130, -6455, -6202, -6480, -6251, -6509, -6265, -6548, -6259, -6586, -6212, -6619, -6280, -6643, -6374, -6650, -6429, -6684, -6488, -6715, -6551, -6758, -6567, -6795, -6531, -6837, -6478, -6868, -6396, -6891, -6320, -6923, -6279, -6962, -6257, -6999, -6228, -7038, -6181, -7072, -6151, -7109, -6138, -7201, -6108, -7238, -6100, -7277, -6069, -7317, -6083, -7370, -6138, -7411, -6196, -7444, -6329, -7458, -6374, -7493, -6435, -7526, -6586, -7563, -6719, -7579, -6845, -7601, -6980, -7622, -7060, -7664, -7221, -7667, -7397, -7664, -7556, -7671, -7724, -7671, -7693, -7711, -7540, -7728, -7428, -7756, -7365, -7791, -7477, -7822, -7650, -7812, -7792, -7838, -7799, -7879, -7803, -7918, -7685, -7951, -7663, -7989, -7536, -8026, -7324, -8042, -7144, -8069, -7001, -8100, -6819, -8132, -6571, -8147, -6325, -8175, -6155, -8204, -5969, -8238, -5871, -8285, -5822, -8322, -5701, -8287, -5536, -8257, -5362, -8226, -5154, -8200, -4976, -8173, -4727, -8171, -4483, -8185, -4281, -8208, -4216, -8165, -4077, -8136, -3824, -8134, -3626, -8112, -3439, -8091, -3231, -8077, -3010, -8059, -2855, -8034, -2926, -7998, -2968, -7963, -2968, -7926, -3162, -7930, -3368, -7946, -3564, -7946, -3592, -7908, -3578, -7834, -3533, -7812, -3390, -7789, -3221, -7765, -3100, -7736, -2978, -7707, -2888, -7667, -2751, -7650, -2616, -7636, -2548, -7628, -2393, -7624, -2246, -7611, -2122, -7591, -2001, -7567, -1891, -7544, -1752, -7513, -1664, -7479, -1570, -7450, -1541, -7411, -1646, -7387, -1611, -7346, -1545, -7315, -1441, -7295, -1331, -7272, -1229, -7240, -1151, -7201, -1102, -7154, -1029, -7126, -910, -7132, -861, -7166, -742, -7170, -738, -7132, -687, -7093, -579, -7103, -554, -7140, -434, -7146, -305, -7128, -179, -7117, -66, -7123, -23, -7164, 87, -7131, 189, -7113, 302, -7099, 414, -7085, 516, -7062, 627, -7046, 714, -7025, 774, -6989, 849, -7015, 952, -7001, 1025, -7048, 1082, -7083, 1195, -7064, 1240, -7025, 1342, -6997, 1474, -7003, 1513, -7040, 1595, -7003, 1703, -6991, 1820, -6988, 1926, -6989, 2037, -7001, 2145, -7007, 2192, -7040, 2257, -7070, 2366, -7052, 2484, -7048, 2598, -7048, 2709, -7046, 2809, -7033, 2915, -7021, 3003, -6993, 3097, -6976, 3199, -6966, 3275, -6938, 3330, -6884, 3387, -6850, 3491, -6866, 3530, -6901, 3616, -6925, 3720, -6917, 3791, -6952, 3865, -6978, 3967, -6954, 4002, -6911, 4092, -6893, 4196, -6860, 4294, -6846, 4411, -6827, 4490, -6805, 4572, -6782, 4650, -6760, 4744, -6772, 4834, -6737, 4899, -6709, 4993, -6711, 5076, -6688, 5095, -6652, 5179, -6625, 5261, -6605, 5361, -6590, 5454, -6582, 5541, -6588, 5636, -6598, 5716, -6625, 5726, -6668, 5814, -6701, 5874, -6729, 5994, -6741, 6060, -6768, 6143, -6795, 6239, -6801, 6319, -6782, 6405, -6741, 6499, -6762, 6597, -6774, 6691, -6786, 6789, -6793, 6889, -6793, 6971, -6897, 6967, -6923, 6955, -6968, 6860, -6993, 6781, -7030, 6795, -7070, 6906, -7068, 6893, -7107, 6842, -7144, 6795, -7185, 6871, -7217, 6987, -7226, 7102, -7209, 7157, -7170, 7191, -7132, 7246, -7101, 7308, -7072, 7333, -7036, 7386, -6988, 7449, -6978, 7563, -6974, 7662, -6962, 7764, -6946, 7813, -6907, 7843, -6870, 7911, -6833, 8009, -6807, 8093, -6788, 8149, -6754, 8205, -6737, 8278, -6721, 8377, -6731, 8467, -6721, 8565, -6709, 8675, -6715, 8748, -6688, 8799, -6621, 8836, -6648, 8883, -6696, 8967, -6715, 9063, -6723, 9159, -6711, 9261, -6719, 9355, -6721, 9418, -6711, 9502, -6717, 9578, -6739, 9668, -6725, 9776, -6725, 9868, -6711, 9972, -6725, 10039, -6691, 10089, -6658, 10158, -6631, 10283, -6556, 10348, -6570, 10424, -6598, 10491, -6633, 10618, -6694, 10716, -6696, 10808, -6696, 10916, -6684, 11023, -6670, 11106, -6643, 11174, -6613, 11286, -6609, 11360, -6588, 11439, -6607, 11490, -6639, 11560, -6670, 11670, -6666, 11738, -6691, 11858, -6717, 11983, -6727, 12087, -6719, 12165, -6688, 12232, -6656, 12322, -6648, 12412, -6662, 12516, -6672, 12610, -6656, 12700, -6656, 12788, -6666, 12880, -6676, 12970, -6658, 13078, -6643, 13180, -6639, 13294, -6639, 13385, -6629, 13476, -6621, 13503, -6572, 13507, -6531, 13570, -6558, 13587, -6603, 13621, -6645, 13662, -6678, 13746, -6696, 13860, -6690, 13991, -6688, 14081, -6682, 14212, -6682, 14306, -6680, 14437, -6684, 14549, -6691, 14620, -6723, 14600, -6760, 14665, -6789, 14772, -6813, 14884, -6839, 15013, -6856, 15148, -6872, 15250, -6887, 15364, -6890, 15428, -6856, 15517, -6884, 15593, -6915, 15681, -6938, 15803, -6948, 15918, -6960, 15967, -6999, 16081, -7023, 16157, -7058, 16269, -7074, 16384, -7072, 16492, -7078, 16611, -7076, 16731, -7083, 16843, -7097, 16946, -7121, 17050, -7140, 17121, -7170, 17109, -7209, 17056, -7244, 17011, -7289, 16976, -7324, 16929, -7366, 16798, -7381, 16739, -7417, 16609, -7438, 16564, -7477, 16496, -7515, 16424, -7546, 16382, -7587, 16357, -7624, 16347, -7669, 16349, -7707, 16406, -7746, 16428, -7783, 16474, -7818, 16660, -7832, 16700, -7875, 16519, -7891, 16367, -7912, 16177, -7916, 16092, -7973, 16075, -8020, 16032, -8057, 15979, -8095, 16112, -8128, 16163, -8169, 16249, -8206, 16371, -8239, 16510, -8271, 16660, -8302, 16889, -8334, 16941, -8383, 17229, -8404, 17248, -8412, 17322, -8441, 17599, -8416, 17828, -8447, 18e3, -8471, 18e3, -9e3, -18e3, -9e3], [-6775, -5385, -6645, -5445, -6505, -5470, -6550, -5520, -6645, -5525, -6696, -5490, -6729, -5530, -6815, -5561, -6923, -5550, -6996, -5520, -7101, -5505, -7227, -5449, -7328, -5396, -7466, -5284, -7384, -5305, -7243, -5372, -7111, -5407, -7059, -5362, -7027, -5293, -6935, -5252, -6863, -5264, -6825, -5310, -6775, -5385], [-5855, -5110, -5775, -5155, -5805, -5190, -5940, -5220, -5985, -5185, -6070, -5230, -6120, -5185, -6e3, -5125, -5915, -5150, -5855, -5110], [7028, -4971, 6874, -4977, 6872, -4924, 6887, -4883, 6894, -4862, 6958, -4894, 7053, -4907, 7056, -4925, 7028, -4971], [14540, -4079, 14636, -4114, 14691, -4100, 14769, -4081, 14829, -4087, 14836, -4206, 14802, -4241, 14791, -4321, 14756, -4294, 14687, -4364, 14666, -4358, 14605, -4355, 14543, -4269, 14530, -4203, 14472, -4116,
  14474, -4070, 14540, -4079], [17302, -4092, 17325, -4133, 17396, -4093, 17425, -4135, 17425, -4177, 17388, -4223, 17322, -4297, 17271, -4337, 17308, -4385, 17231, -4387, 17145, -4424, 17118, -4490, 17062, -4591, 16983, -4636, 16933, -4664, 16841, -4662, 16776, -4629, 16668, -4622, 16651, -4585, 16705, -4511, 16830, -4412, 16895, -4394, 16967, -4356, 17052, -4303, 17113, -4251, 17157, -4177, 17195, -4151, 17210, -4096, 17280, -4049, 17302, -4092], [17461, -3616, 17534, -3721, 17536, -3653, 17581, -3680, 17596, -3756, 17676, -3788, 17744, -3796, 17801, -3758, 17852, -3770, 17828, -3858, 17797, -3917, 17721, -3915, 17694, -3945, 17703, -3988, 17689, -4007, 17651, -4061, 17601, -4129, 17524, -4169, 17507, -4143, 17465, -4128, 17523, -4046, 17490, -3991, 17382, -3951, 17385, -3915, 17457, -3880, 17474, -3803, 17470, -3738, 17429, -3671, 17432, -3653, 17384, -3612, 17306, -3524, 17263, -3453, 17301, -3445, 17355, -3501, 17433, -3527, 17461, -3616], [16712, -2216, 16674, -2240, 16619, -2213, 16547, -2168, 16483, -2115, 16417, -2045, 16403, -2011, 16446, -2012, 16502, -2046, 16546, -2080, 16578, -2108, 16660, -2170, 16712, -2216], [17837, -1734, 17872, -1763, 17855, -1815, 17793, -1829, 17738, -1816, 17729, -1772, 17767, -1738, 17812, -1751, 17837, -1734], [18e3, -1656, 17936, -1680, 17873, -1701, 17860, -1664, 17910, -1643, 17941, -1638, 18e3, -1607], [-18e3, -1607, -17979, -1602, -17992, -1650, -18e3, -1656], [16785, -1647, 16752, -1660, 16718, -1616, 16722, -1589, 16785, -1647], [16711, -1493, 16727, -1574, 16700, -1561, 16679, -1567, 16665, -1539, 16663, -1463, 16711, -1493], [5006, -1356, 5022, -1476, 5048, -1523, 5038, -1571, 5020, -1600, 4986, -1541, 4967, -1571, 4986, -1645, 4978, -1687, 4950, -1711, 4943, -1795, 4904, -1912, 4855, -2050, 4793, -2239, 4755, -2378, 4710, -2494, 4628, -2518, 4541, -2560, 4483, -2535, 4404, -2499, 4376, -2446, 4370, -2357, 4335, -2278, 4325, -2206, 4343, -2134, 4389, -2116, 4390, -2083, 4438, -2007, 4447, -1944, 4423, -1896, 4404, -1833, 4396, -1741, 4431, -1685, 4445, -1622, 4494, -1618, 4550, -1597, 4587, -1579, 4631, -1578, 4688, -1521, 4771, -1459, 4800, -1409, 4787, -1366, 4829, -1378, 4884, -1309, 4887, -1249, 4920, -1204, 4954, -1247, 4981, -1290, 5006, -1356], [14356, -1376, 14392, -1455, 14456, -1417, 14490, -1459, 14537, -1499, 14527, -1543, 14549, -1629, 14564, -1678, 14589, -1691, 14616, -1776, 14606, -1828, 14639, -1896, 14747, -1948, 14818, -1996, 14885, -2039, 14872, -2063, 14929, -2126, 14968, -2234, 15008, -2212, 15048, -2256, 15073, -2240, 15090, -2346, 15161, -2408, 15207, -2446, 15286, -2527, 15314, -2607, 15316, -2664, 15309, -2726, 15357, -2811, 15351, -2899, 15334, -2946, 15307, -3035, 15309, -3092, 15289, -3164, 15245, -3255, 15171, -3304, 15134, -3382, 15101, -3431, 15071, -3517, 15033, -3567, 15008, -3642, 14995, -3711, 15e3, -3743, 14942, -3777, 14831, -3781, 14738, -3822, 14692, -3861, 14632, -3904, 14549, -3859, 14488, -3842, 14503, -3790, 14449, -3809, 14361, -3881, 14275, -3854, 14218, -3838, 14161, -3831, 14064, -3802, 13999, -3740, 13981, -3664, 13958, -3614, 13908, -3573, 13812, -3561, 13845, -3513, 13821, -3439, 13772, -3508, 13683, -3526, 13735, -3471, 13751, -3413, 13789, -3364, 13781, -3290, 13700, -3375, 13637, -3409, 13599, -3489, 13521, -3448, 13524, -3395, 13461, -3322, 13409, -3285, 13427, -3262, 13299, -3201, 13229, -3198, 13133, -3150, 12953, -3159, 12824, -3195, 12710, -3228, 12615, -3222, 12509, -3273, 12422, -3296, 12403, -3348, 12366, -3389, 12281, -3391, 12218, -3400, 12130, -3382, 12058, -3393, 11989, -3398, 11930, -3451, 11901, -3446, 11850, -3475, 11803, -3506, 11729, -3503, 11662, -3503, 11556, -3439, 11503, -3420, 11505, -3362, 11554, -3349, 11571, -3326, 11568, -3290, 11580, -3221, 11569, -3161, 11516, -3060, 11500, -3003, 11504, -2946, 11464, -2881, 11462, -2852, 11417, -2812, 11405, -2733, 11348, -2654, 11334, -2612, 11378, -2655, 11344, -2562, 11394, -2591, 11423, -2630, 11422, -2579, 11372, -2500, 11363, -2468, 11339, -2438, 11350, -2381, 11371, -2356, 11384, -2306, 11374, -2247, 11415, -2176, 11422, -2252, 11465, -2183, 11546, -2149, 11595, -2107, 11671, -2070, 11716, -2062, 11744, -2075, 11823, -2037, 11884, -2026, 11899, -2004, 11925, -1995, 11980, -1998, 12086, -1968, 12140, -1924, 12165, -1871, 12224, -1820, 12229, -1780, 12231, -1726, 12301, -1641, 12343, -1727, 12386, -1707, 12350, -1660, 12382, -1611, 12426, -1633, 12438, -1557, 12493, -1508, 12517, -1468, 12567, -1451, 12569, -1423, 12613, -1435, 12614, -1410, 12658, -1395, 12707, -1382, 12780, -1428, 12836, -1487, 12898, -1488, 12962, -1497, 12941, -1442, 12989, -1362, 13034, -1336, 13018, -1311, 13062, -1254, 13122, -1218, 13173, -1230, 13258, -1211, 13256, -1160, 13182, -1127, 13236, -1113, 13302, -1138, 13355, -1179, 13439, -1204, 13468, -1194, 13530, -1225, 13588, -1196, 13626, -1205, 13649, -1186, 13695, -1235, 13668, -1289, 13631, -1329, 13596, -1332, 13608, -1372, 13578, -1422, 13543, -1472, 13550, -1500, 13630, -1555, 13707, -1587, 13758, -1622, 13830, -1681, 13859, -1681, 13911, -1706, 13926, -1737, 14022, -1771, 14087, -1737, 14107, -1683, 14127, -1639, 14140, -1584, 14170, -1504, 14156, -1456, 14163, -1427, 14152, -1370, 14165, -1294, 14184, -1274, 14169, -1241, 14193, -1188, 14212, -1133, 14214, -1104, 14252, -1067, 14280, -1116, 14287, -1178, 14312, -1190, 14316, -1233, 14352, -1283, 14360, -1340, 14356, -1376], [16212, -1048, 16240, -1083, 16170, -1082, 16132, -1021, 16192, -1045, 16212, -1048], [12071, -1024, 12029, -1026, 11897, -956, 11990, -936, 12043, -967, 12078, -997, 12071, -1024], [16085, -987, 16046, -990, 15985, -979, 15964, -964, 15970, -924, 16036, -940, 16069, -961, 16085, -987], [16168, -960, 16153, -978, 16079, -892, 16058, -832, 16092, -832, 16128, -912, 16168, -960], [12444, -1014, 12358, -1036, 12346, -1024, 12355, -990, 12398, -929, 12497, -889, 12509, -866, 12595, -843, 12664, -840, 12696, -827, 12734, -840, 12697, -867, 12593, -911, 12509, -939, 12444, -1014], [11790, -809, 11826, -836, 11888, -828, 11913, -871, 11797, -891, 11728, -904, 11674, -903, 11708, -846, 11763, -845, 11790, -809], [12290, -809, 12276, -865, 12125, -893, 11992, -881, 11992, -845, 12071, -824, 12134, -854, 12201, -846, 12290, -809], [15988, -834, 15992, -854, 15913, -811, 15859, -775, 15821, -742, 15836, -732, 15882, -756, 15964, -802, 15988, -834], [15754, -735, 15734, -740, 15690, -718, 15649, -677, 15654, -660, 15714, -702, 15754, -735], [10862, -678, 11054, -688, 11076, -646, 11261, -695, 11298, -759, 11448, -778, 11571, -837, 11457, -875, 11346, -835, 11256, -838, 11152, -830, 11059, -812, 10943, -774, 10869, -764, 10828, -777, 10645, -736, 10628, -693, 10536, -685, 10605, -590, 10726, -596, 10807, -635, 10849, -642, 10862, -678], [13473, -621, 13421, -689, 13411, -614, 13429, -578, 13450, -544, 13473, -574, 13473, -621], [15588, -682, 15560, -692, 15517, -654, 15473, -590, 15452, -514, 15465, -504, 15476, -534, 15506, -557, 15555, -620, 15602, -654, 15588, -682], [15198, -548, 15146, -556, 15130, -584, 15075, -608, 15024, -632, 14971, -632, 14889, -603, 14832, -575, 14840, -544, 14930, -558, 14985, -551, 15e3, -503, 15014, -500, 15024, -553, 15081, -546, 15109, -511, 15165, -476, 15154, -417, 15214, -415, 15234, -431, 15232, -487, 15198, -548], [12725, -346, 12687, -379, 12618, -361, 12599, -318, 12700, -313, 12725, -346], [13047, -309, 13083, -386, 12999, -345, 12916, -336, 12859, -343, 12790, -339, 12813, -284, 12937, -280, 13047, -309], [15314, -450, 15283, -477, 15264, -418, 15241, -379, 15195, -346, 15138, -304, 15066, -274, 15094, -250, 15148, -278, 15182, -300, 15224, -324, 15264, -366, 15302, -398, 15314, -450], [13414, -115, 13442, -277, 13546, -337, 13629, -231, 13744, -170, 13833, -170, 13919, -205, 13993, -241, 14100, -260, 14274, -329, 14458, -386, 14527, -437, 14583, -488, 14598, -547, 14765, -608, 14789, -661, 14697, -672, 14719, -739, 14809, -804, 14873, -911, 14931, -907, 14927, -951, 15004, -968, 14974, -987, 15080, -1029, 15069, -1058, 15003, -1065, 14978, -1039, 14892, -1028, 14791, -1013, 14714, -949, 14657, -894, 14605, -807, 14474, -763, 14390, -792, 14329, -825, 14341, -898, 14263, -933, 14207, -916, 14103, -912, 14014, -830, 13913, -810, 13888, -838, 13761, -841, 13804, -760, 13867, -732, 13841, -623, 13793, -539, 13599, -455, 13517, -446, 13366, -354, 13337, -402, 13298, -411, 13276, -375, 13275, -331, 13199, -282, 13307, -246, 13378, -248, 13370, -221, 13223, -221, 13184, -162, 13094, -143, 13052, -94, 13187, -70, 13238, -37, 13398, -78, 13414, -115], [12524, 142, 12444, 43, 12368, 24, 12272, 43, 12106, 38, 12018, 24, 12004, -52, 12093, -141, 12147, -96, 12334, -62, 12326, -108, 12282, -93, 12239, -152, 12151, -191, 12245, -319, 12227, -353, 12317, -468, 12316, -534, 12263, -563, 12224, -528, 12272, -446, 12174, -485, 12149, -457, 12162, -419, 12090, -360, 12097, -263, 12030, -293, 12039, -410, 12043, -553, 11980, -567, 11937, -538, 11965, -446, 11950, -349, 11908, -349, 11877, -280, 11918, -215, 11932, -135, 11983, 15, 12003, 57, 12089, 131, 12167, 101, 12293, 88, 12408, 92, 12507, 164, 12524, 142], [12869, 113, 12863, 26, 12812, 36, 12797, -25, 12838, -78, 12810, -90, 12770, -27, 12740, 101, 12760, 181, 12793, 217, 12800, 163, 12860, 154, 12869, 113], [10582, -585, 10471, -587, 10387, -504, 10258, -422, 10216, -361, 10140, -280, 10090, -205, 10014, -65, 9926, 18, 9897, 104, 9860, 182, 9770, 245, 9718, 331, 9643, 387, 9538, 497, 9529, 548, 9594, 544, 9748, 525, 9837, 427, 9914, 359, 9969, 317, 10064, 210, 10166, 208, 10250, 140, 10308, 56, 10384, 10, 10344, -71, 10401, -106, 10437, -108, 10454, -178, 10489, -234, 10562, -243, 10611, -306, 10586, -431, 10582, -585], [11787, 183, 11900, 90, 11781, 78, 11748, 10, 11752, -80, 11656, -149, 11653, -248, 11615, -401, 11600, -366, 11486, -411, 11447, -350, 11376, -344, 11326, -312, 11207, -348, 11170, -300, 11105, -305, 11022, -293, 11007, -159, 10957, -131, 10909, -46, 10895, 42, 10907, 134, 10966, 201, 11040, 166, 11117, 185, 11137, 270, 11180, 289, 11300, 310, 11371, 389,
  11421, 453, 11460, 490, 11545, 545, 11622, 614, 11673, 692, 11713, 693, 11764, 642, 11769, 599, 11835, 571, 11918, 541, 11911, 502, 11844, 497, 11862, 448, 11788, 414, 11731, 324, 11805, 229, 11787, 183], [12638, 841, 12648, 775, 12654, 719, 12620, 627, 12583, 729, 12536, 679, 12568, 605, 12540, 558, 12422, 616, 12394, 689, 12424, 736, 12361, 783, 12330, 742, 12282, 746, 12209, 690, 12192, 719, 12231, 804, 12294, 832, 12349, 869, 12384, 824, 12460, 851, 12476, 896, 12547, 899, 12541, 976, 12622, 929, 12631, 878, 12638, 841], [8122, 620, 8035, 597, 7987, 676, 7970, 820, 8015, 982, 8084, 927, 8131, 856, 8179, 752, 8164, 648, 8122, 620], [-6094, 1011, -6177, 1e3, -6195, 1009, -6166, 1037, -6168, 1076, -6111, 1089, -6090, 1085, -6094, 1011], [12398, 1028, 12362, 995, 12331, 932, 12300, 902, 12238, 971, 12259, 998, 12284, 1026, 12295, 1088, 12350, 1094, 12334, 1027, 12408, 1123, 12398, 1028], [11850, 932, 11718, 837, 11767, 907, 11839, 968, 11899, 1038, 11951, 1137, 11969, 1055, 11903, 1e3, 11850, 932], [12188, 1189, 12248, 1158, 12312, 1158, 12310, 1117, 12264, 1074, 12200, 1044, 12197, 1091, 12204, 1142, 12188, 1189], [12550, 1216, 12578, 1105, 12501, 1131, 12503, 1098, 12528, 1036, 12480, 1013, 12476, 1084, 12446, 1089, 12430, 1149, 12489, 1142, 12488, 1179, 12427, 1256, 12523, 1254, 12550, 1216], [12153, 1307, 12126, 1221, 12083, 1270, 12032, 1347, 12118, 1343, 12153, 1307], [12132, 1850, 12194, 1822, 12224, 1848, 12234, 1822, 12217, 1781, 12251, 1709, 12225, 1626, 12166, 1593, 12151, 1513, 12173, 1433, 12226, 1422, 12270, 1434, 12395, 1378, 12385, 1324, 12418, 1300, 12408, 1254, 12330, 1303, 12293, 1355, 12267, 1319, 12204, 1378, 12113, 1364, 12063, 1386, 12068, 1427, 12099, 1453, 12069, 1476, 12056, 1440, 12007, 1497, 11992, 1541, 11988, 1636, 12029, 1603, 12039, 1760, 12071, 1851, 12132, 1850], [-6559, 1823, -6585, 1798, -6660, 1798, -6719, 1795, -6724, 1837, -6710, 1852, -6628, 1852, -6577, 1843, -6559, 1823], [-7690, 1787, -7720, 1770, -7777, 1786, -7834, 1823, -7822, 1845, -7780, 1852, -7757, 1849, -7689, 1840, -7637, 1816, -7620, 1789, -7690, 1787], [-7258, 1987, -7171, 1971, -7159, 1988, -7081, 1988, -7021, 1962, -6995, 1965, -6977, 1929, -6922, 1931, -6926, 1901, -6881, 1898, -6832, 1861, -6869, 1821, -6917, 1842, -6962, 1838, -6995, 1843, -7013, 1825, -7052, 1818, -7067, 1843, -7100, 1828, -7140, 1760, -7166, 1776, -7171, 1804, -7237, 1821, -7284, 1814, -7345, 1822, -7392, 1803, -7446, 1834, -7437, 1866, -7345, 1853, -7269, 1845, -7233, 1867, -7279, 1910, -7278, 1948, -7341, 1964, -7319, 1992, -7258, 1987], [11034, 1868, 10948, 1820, 10865, 1851, 10863, 1937, 10912, 1982, 11021, 2010, 11079, 2008, 11101, 1970, 11057, 1926, 11034, 1868], [-15554, 1908, -15569, 1892, -15594, 1906, -15591, 1934, -15607, 1970, -15602, 1981, -15585, 1998, -15592, 2017, -15586, 2027, -15579, 2025, -15540, 2008, -15522, 1999, -15506, 1986, -15481, 1951, -15483, 1945, -15522, 1924, -15554, 1908], [-15608, 2064, -15642, 2057, -15659, 2078, -15670, 2086, -15671, 2093, -15661, 2101, -15626, 2092, -15599, 2076, -15608, 2064], [-15676, 2118, -15679, 2107, -15733, 2110, -15725, 2122, -15676, 2118], [-15765, 2132, -15771, 2126, -15778, 2128, -15813, 2131, -15825, 2154, -15829, 2158, -15803, 2172, -15794, 2165, -15765, 2132], [-15935, 2198, -15947, 2188, -15980, 2206, -15975, 2214, -15959, 2224, -15936, 2222, -15935, 2198], [-7968, 2277, -7928, 2240, -7835, 2251, -7799, 2228, -7715, 2166, -7652, 2121, -7619, 2122, -7560, 2102, -7567, 2073, -7493, 2069, -7418, 2028, -7430, 2005, -7496, 1992, -7563, 1987, -7632, 1995, -7776, 1986, -7709, 2041, -7749, 2067, -7814, 2074, -7848, 2103, -7872, 2160, -7929, 2156, -8022, 2183, -8052, 2204, -8182, 2219, -8217, 2239, -8179, 2264, -8278, 2269, -8349, 2217, -8391, 2215, -8405, 2191, -8455, 2180, -8497, 2190, -8445, 2221, -8423, 2257, -8378, 2279, -8327, 2298, -8251, 2308, -8227, 2319, -8141, 2312, -8062, 2311, -7968, 2277], [-7754, 2376, -7778, 2371, -7803, 2429, -7841, 2457, -7819, 2521, -7789, 2517, -7754, 2434, -7754, 2376], [12118, 2279, 12075, 2197, 12022, 2281, 12011, 2356, 12069, 2454, 12150, 2530, 12195, 2500, 12178, 2439, 12118, 2279], [-7782, 2658, -7891, 2642, -7898, 2679, -7851, 2687, -7785, 2684, -7782, 2658], [-7700, 2659, -7717, 2588, -7736, 2601, -7734, 2653, -7779, 2693, -7779, 2704, -7700, 2659], [13464, 3415, 13477, 3381, 13420, 3320, 13379, 3352, 13328, 3329, 13302, 3270, 13236, 3299, 13237, 3346, 13293, 3406, 13349, 3394, 13391, 3436, 13464, 3415], [3458, 3567, 3390, 3525, 3398, 3506, 3400, 3498, 3298, 3457, 3249, 3470, 3226, 3510, 3273, 3514, 3280, 3514, 3295, 3539, 3367, 3537, 3458, 3567], [2370, 3571, 2425, 3537, 2503, 3543, 2577, 3535, 2575, 3518, 2629, 3530, 2616, 3500, 2472, 3492, 2473, 3509, 2351, 3528, 2370, 3571], [1552, 3823, 1516, 3744, 1531, 3713, 1510, 3662, 1433, 3700, 1383, 3710, 1243, 3761, 1257, 3813, 1374, 3804, 1476, 3814, 1552, 3823], [921, 4121, 981, 4050, 967, 3918, 921, 3924, 881, 3891, 843, 3917, 839, 4038, 816, 4095, 871, 4090, 921, 4121], [14098, 3714, 14060, 3634, 14077, 3584, 14025, 3514, 13897, 3467, 13722, 3461, 13579, 3346, 13512, 3385, 13508, 3460, 13334, 3438, 13216, 3390, 13099, 3389, 13200, 3315, 13133, 3145, 13069, 3103, 13020, 3142, 13045, 3232, 12982, 3261, 12941, 3330, 13036, 3360, 13088, 3423, 13189, 3475, 13262, 3543, 13461, 3573, 13568, 3553, 13672, 3730, 13739, 3683, 13886, 3783, 13943, 3822, 14005, 3944, 13988, 4056, 14031, 4120, 14137, 4138, 14192, 3999, 14188, 3918, 14096, 3817, 14098, 3714], [956, 4215, 923, 4138, 878, 4158, 854, 4226, 875, 4263, 939, 4301, 956, 4215], [14391, 4417, 14461, 4396, 14532, 4438, 14554, 4326, 14406, 4299, 14318, 4199, 14161, 4268, 14107, 4159, 13996, 4157, 13982, 4256, 14031, 4333, 14138, 4339, 14167, 4477, 14197, 4555, 14314, 4451, 14391, 4417], [-6366, 4655, -6294, 4642, -6201, 4644, -6251, 4603, -6287, 4597, -6414, 4639, -6439, 4673, -6401, 4704, -6366, 4655], [-6181, 4911, -6229, 4909, -6359, 4940, -6452, 4987, -6417, 4996, -6286, 4971, -6184, 4929, -6181, 4911], [-12351, 4851, -12401, 4837, -12565, 4883, -12596, 4918, -12685, 4953, -12703, 4981, -12806, 5e3, -12844, 5054, -12836, 5077, -12731, 5055, -12669, 5040, -12575, 5029, -12542, 4995, -12492, 4948, -12392, 4906, -12351, 4851], [-5613, 5069, -5680, 4981, -5614, 5015, -5547, 4994, -5582, 4959, -5493, 4931, -5447, 4956, -5348, 4925, -5379, 4852, -5309, 4869, -5296, 4816, -5265, 4754, -5307, 4666, -5352, 4662, -5418, 4681, -5396, 4763, -5424, 4775, -5540, 4688, -5600, 4692, -5529, 4739, -5625, 4763, -5733, 4757, -5927, 4760, -5942, 4790, -5880, 4825, -5923, 4852, -5839, 4913, -5736, 5072, -5674, 5129, -5587, 5163, -5541, 5159, -5560, 5132, -5613, 5069], [-13271, 5404, -13175, 5412, -13205, 5298, -13118, 5218, -13158, 5218, -13218, 5264, -13255, 5310, -13306, 5341, -13324, 5385, -13318, 5417, -13271, 5404], [14365, 5075, 14465, 4898, 14318, 4931, 14256, 4786, 14354, 4684, 14351, 4614, 14275, 4674, 14209, 4597, 14191, 4681, 14202, 4778, 14190, 4886, 14213, 4961, 14218, 5095, 14159, 5194, 14168, 5330, 14261, 5376, 14221, 5423, 14265, 5437, 14292, 5370, 14326, 5274, 14324, 5176, 14365, 5075], [-679, 5226, -856, 5167, -998, 5182, -917, 5286, -969, 5388, -833, 5467, -757, 5513, -673, 5517, -566, 5456, -620, 5387, -603, 5315, -679, 5226], [1269, 5561, 1209, 5480, 1104, 5536, 1090, 5578, 1237, 5611, 1269, 5561], [-15301, 5712, -15400, 5674, -15452, 5699, -15467, 5746, -15376, 5782, -15323, 5797, -15256, 5790, -15214, 5759, -15301, 5712], [-300, 5863, -407, 5755, -305, 5769, -196, 5768, -222, 5687, -312, 5597, -209, 5591, -111, 5462, -43, 5446, 19, 5332, 47, 5293, 168, 5274, 156, 5210, 105, 5181, 145, 5129, 55, 5077, -79, 5078, -249, 5050, -296, 5070, -362, 5023, -454, 5034, -524, 4996, -578, 5016, -431, 5121, -341, 5143, -498, 5159, -527, 5199, -422, 5230, -477, 5284, -458, 5350, -309, 5340, -295, 5398, -363, 5461, -484, 5479, -508, 5506, -472, 5551, -505, 5578, -559, 5531, -565, 5627, -615, 5678, -579, 5782, -501, 5863, -421, 5855, -300, 5863], [-16558, 5991, -16619, 5975, -16685, 5994, -16745, 6021, -16647, 6038, -16568, 6029, -16558, 5991], [-7927, 6216, -7966, 6163, -8010, 6172, -8036, 6202, -8032, 6209, -7993, 6238, -7952, 6236, -7927, 6216], [-8190, 6271, -8307, 6216, -8377, 6218, -8399, 6245, -8325, 6291, -8188, 6290, -8190, 6271], [-17173, 6378, -17112, 6359, -17049, 6369, -16968, 6343, -16869, 6330, -16877, 6319, -16953, 6298, -17029, 6319, -17067, 6338, -17155, 6332, -17179, 6341, -17173, 6378], [-8516, 6566, -8498, 6522, -8446, 6537, -8388, 6511, -8279, 6477, -8164, 6445, -8155, 6398, -8082, 6406, -8010, 6373, -8099, 6341, -8255, 6365, -8311, 6410, -8410, 6357, -8552, 6305, -8587, 6364, -8722, 6354, -8635, 6404, -8623, 6482, -8588, 6574, -8516, 6566], [-1451, 6646, -1474, 6581, -1361, 6513, -1491, 6436, -1779, 6368, -1866, 6350, -1997, 6364, -2276, 6396, -2178, 6440, -2396, 6489, -2219, 6508, -2223, 6538, -2433, 6561, -2365, 6626, -2213, 6641, -2058, 6573, -1906, 6628, -1780, 6599, -1617, 6653, -1451, 6646], [-7587, 6715, -7699, 6710, -7724, 6759, -7681, 6815, -7589, 6829, -7511, 6801, -7510, 6758, -7522, 6744, -7587, 6715], [-18e3, 6896, -17755, 6820, -17493, 6721, -17501, 6658, -17434, 6634, -17457, 6706, -17186, 6691, -16990, 6598, -17089, 6554, -17253, 6544, -17256, 6446, -17295, 6425, -17389, 6428, -17465, 6463, -17598, 6492, -17621, 6536, -17722, 6552, -17836, 6539, -17890, 6574, -17869, 6611, -17988, 6587, -17943, 6540, -18e3, 6498], [-9565, 6911, -9627, 6876, -9762, 6906, -9843, 6895, -9980, 6940, -9892, 6971, -9822, 7014, -9716, 6986, -9656, 6968, -9626, 6949, -9565, 6911], [18e3, 7152, 18e3, 7083, 17890, 7078, 17873, 7110, 18e3, 7152], [-18e3, 7152, -17987, 7156, -17902, 7156, -17758, 7127, -17766, 7113, -17869, 7089, -18e3, 7083, -18e3, 7152], [-9055, 6950, -9055, 6847, -8921, 6926, -8802, 6862, -8832, 6787, -8735, 6720, -8631, 6792, -8558, 6878, -8552, 6988, -8410, 6981, -8262, 6966, -8128, 6916, -8122, 6867, -8196, 6813, -8126, 6760, -8139, 6711, -8335, 6641, -8474, 6626, -8577, 6656, -8607, 6606, -8703, 6521, -8732, 6478, -8848,
  6410, -8991, 6403, -9070, 6361, -9077, 6296, -9193, 6284, -9316, 6202, -9424, 6090, -9463, 6011, -9468, 5895, -9321, 5878, -9276, 5785, -9230, 5709, -9090, 5729, -8904, 5685, -8804, 5647, -8732, 5600, -8607, 5572, -8501, 5530, -8336, 5525, -8227, 5515, -8244, 5428, -8213, 5328, -8140, 5216, -7991, 5121, -7914, 5153, -7860, 5256, -7912, 5414, -7983, 5467, -7823, 5514, -7710, 5584, -7654, 5653, -7662, 5720, -7730, 5805, -7852, 5881, -7734, 5985, -7777, 6076, -7811, 6232, -7741, 6255, -7570, 6228, -7467, 6218, -7384, 6244, -7291, 6211, -7168, 6153, -7137, 6114, -6959, 6106, -6962, 6022, -6929, 5896, -6837, 5880, -6765, 5821, -6620, 5877, -6525, 5987, -6458, 6034, -6381, 5944, -6250, 5817, -6140, 5697, -6180, 5634, -6047, 5578, -5957, 5520, -5798, 5495, -5733, 5463, -5694, 5378, -5616, 5365, -5576, 5327, -5568, 5215, -5641, 5177, -5713, 5142, -5878, 5107, -6003, 5024, -6172, 5008, -6386, 5029, -6536, 5030, -6640, 5023, -6724, 4951, -6851, 4907, -6995, 4774, -7111, 4682, -7026, 4699, -6865, 4830, -6655, 4913, -6505, 4923, -6417, 4874, -6512, 4807, -6480, 4699, -6447, 4624, -6317, 4574, -6152, 4588, -6052, 4701, -6045, 4628, -5980, 4592, -6104, 4526, -6325, 4467, -6425, 4427, -6536, 4355, -6612, 4362, -6616, 4447, -6442, 4529, -6603, 4526, -6714, 4514, -6697, 4481, -6803, 4433, -6906, 4398, -7012, 4368, -7069, 4303, -7081, 4286, -7083, 4233, -7049, 4181, -7008, 4178, -7018, 4215, -6989, 4192, -6996, 4164, -7064, 4148, -7112, 4150, -7186, 4132, -7229, 4127, -7288, 4122, -7371, 4093, -7224, 4112, -7194, 4093, -7335, 4063, -7398, 4063, -7395, 4075, -7426, 4047, -7396, 4043, -7418, 3971, -7491, 3894, -7498, 3920, -7520, 3925, -7553, 3950, -7532, 3896, -7508, 3878, -7506, 3840, -7538, 3802, -7594, 3722, -7603, 3726, -7572, 3794, -7623, 3832, -7635, 3915, -7654, 3872, -7633, 3808, -7696, 3823, -7630, 3792, -7626, 3697, -7597, 3690, -7587, 3655, -7573, 3555, -7636, 3481, -7740, 3451, -7805, 3393, -7855, 3386, -7906, 3349, -7920, 3316, -8030, 3251, -8087, 3203, -8134, 3144, -8149, 3073, -8131, 3004, -8098, 2918, -8053, 2847, -8053, 2804, -8006, 2688, -8009, 2621, -8013, 2582, -8038, 2521, -8068, 2508, -8117, 2520, -8133, 2564, -8171, 2587, -8224, 2673, -8271, 2749, -8286, 2789, -8265, 2855, -8293, 2910, -8371, 2994, -8410, 3009, -8511, 2964, -8529, 2969, -8577, 3015, -8640, 3040, -8753, 3027, -8842, 3039, -8918, 3032, -8961, 3018, -8941, 2989, -8943, 2949, -8922, 2929, -8941, 2916, -8978, 2931, -9015, 2912, -9088, 2915, -9163, 2968, -9250, 2955, -9322, 2978, -9385, 2971, -9469, 2948, -9560, 2874, -9659, 2831, -9714, 2783, -9737, 2738, -9738, 2669, -9733, 2621, -9714, 2587, -9714, 2587, -9714, 2587, -9753, 2499, -9770, 2427, -9778, 2293, -9787, 2244, -9770, 2190, -9739, 2141, -9719, 2064, -9653, 1989, -9629, 1932, -9590, 1883, -9484, 1856, -9443, 1814, -9355, 1842, -9279, 1853, -9204, 1871, -9141, 1888, -9077, 1928, -9053, 1987, -9045, 2071, -9028, 2100, -8960, 2126, -8854, 2149, -8766, 2146, -8705, 2154, -8681, 2133, -8685, 2085, -8738, 2026, -8762, 1965, -8744, 1947, -8759, 1904, -8784, 1826, -8809, 1852, -8830, 1850, -8830, 1835, -8811, 1835, -8812, 1808, -8829, 1764, -8820, 1749, -8830, 1713, -8824, 1704, -8835, 1653, -8855, 1627, -8873, 1623, -8893, 1589, -8861, 1571, -8852, 1585, -8822, 1573, -8812, 1569, -8790, 1586, -8762, 1588, -8752, 1580, -8737, 1585, -8690, 1576, -8644, 1578, -8612, 1589, -8600, 1601, -8568, 1595, -8545, 1589, -8518, 1591, -8498, 1600, -8453, 1586, -8437, 1583, -8406, 1565, -8377, 1542, -8341, 1527, -8315, 1500, -8323, 1490, -8329, 1468, -8318, 1431, -8341, 1397, -8352, 1357, -8355, 1313, -8350, 1287, -8347, 1242, -8363, 1232, -8372, 1189, -8365, 1163, -8385, 1137, -8381, 1110, -8366, 1094, -8340, 1040, -8302, 999, -8255, 957, -8219, 921, -8221, 900, -8181, 895, -8172, 903, -8144, 879, -8095, 886, -8052, 911, -7992, 931, -7957, 961, -7902, 955, -7906, 946, -7850, 942, -7805, 925, -7773, 895, -7735, 867, -7684, 864, -7608, 934, -7567, 944, -7566, 977, -7548, 1062, -7491, 1108, -7428, 1110, -7420, 1131, -7341, 1123, -7263, 1173, -7224, 1196, -7175, 1244, -7140, 1238, -7114, 1211, -7133, 1178, -7136, 1154, -7195, 1142, -7162, 1097, -7163, 1045, -7207, 987, -7170, 907, -7126, 914, -7104, 986, -7135, 1021, -7140, 1097, -7016, 1138, -7029, 1185, -6994, 1216, -6958, 1146, -6888, 1144, -6823, 1089, -6819, 1056, -6730, 1055, -6623, 1065, -6566, 1020, -6489, 1008, -6433, 1039, -6432, 1064, -6308, 1070, -6188, 1072, -6273, 1042, -6239, 995, -6159, 987, -6083, 938, -6067, 858, -6015, 860, -5976, 837, -5910, 800, -5848, 735, -5846, 683, -5808, 681, -5754, 632, -5715, 597, -5595, 577, -5584, 595, -5503, 603, -5396, 576, -5362, 565, -5288, 541, -5182, 457, -5166, 416, -5132, 420, -5107, 365, -5051, 190, -4997, 174, -4995, 105, -5070, 22, -5039, -8, -4862, -23, -4858, -124, -4782, -58, -4657, -94, -4491, -155, -4442, -214, -4458, -269, -4342, -238, -4147, -291, -3998, -287, -3850, -370, -3722, -482, -3645, -511, -3560, -515, -3524, -546, -3490, -674, -3473, -734, -3513, -900, -3564, -965, -3705, -1104, -3768, -1217, -3842, -1304, -3867, -1306, -3895, -1379, -3888, -1567, -3916, -1721, -3927, -1787, -3958, -1826, -3976, -1960, -4078, -2090, -4095, -2194, -4176, -2237, -4199, -2297, -4308, -2297, -4465, -2335, -4535, -2380, -4647, -2409, -4765, -2489, -4849, -2588, -4864, -2662, -4848, -2718, -4866, -2819, -4889, -2867, -4959, -2922, -5070, -3099, -5158, -3178, -5226, -3225, -5271, -3320, -5337, -3377, -5381, -3440, -5493, -3495, -5567, -3475, -5622, -3486, -5714, -3443, -5782, -3446, -5843, -3391, -5850, -3443, -5722, -3529, -5736, -3598, -5674, -3641, -5679, -3690, -5775, -3818, -5923, -3872, -6124, -3893, -6234, -3883, -6212, -3942, -6233, -4017, -6215, -4068, -6275, -4103, -6377, -4117, -6473, -4080, -6512, -4106, -6498, -4206, -6430, -4236, -6375, -4204, -6346, -4256, -6438, -4287, -6518, -4349, -6533, -4450, -6557, -4504, -6651, -4504, -6729, -4555, -6758, -4630, -6660, -4703, -6564, -4724, -6599, -4813, -6717, -4870, -6782, -4987, -6873, -5027, -6914, -5073, -6882, -5177, -6815, -5235, -6857, -5230, -6946, -5229, -6994, -5254, -7084, -5290, -7101, -5383, -7143, -5386, -7256, -5353, -7370, -5283, -7495, -5226, -7526, -5163, -7498, -5104, -7548, -5038, -7561, -4867, -7518, -4771, -7413, -4694, -7565, -4665, -7469, -4576, -7435, -4410, -7324, -4445, -7272, -4238, -7339, -4212, -7370, -4337, -7433, -4323, -7402, -4180, -7368, -3994, -7322, -3926, -7350, -3828, -7359, -3716, -7317, -3712, -7255, -3551, -7186, -3391, -7144, -3242, -7167, -3092, -7137, -3010, -7149, -2886, -7090, -2764, -7072, -2571, -7040, -2363, -7009, -2139, -7016, -1976, -7037, -1835, -7138, -1777, -7146, -1736, -7345, -1636, -7524, -1527, -7601, -1465, -7642, -1382, -7626, -1353, -7711, -1222, -7809, -1038, -7904, -839, -7945, -793, -7976, -719, -8054, -654, -8125, -614, -8093, -569, -8141, -474, -8110, -404, -8030, -340, -7977, -266, -7999, -222, -8037, -269, -8097, -225, -8077, -196, -8093, -106, -8059, -91, -8040, -28, -8002, 36, -8009, 77, -7954, 98, -7886, 138, -7899, 169, -7862, 177, -7866, 227, -7843, 263, -7793, 270, -7751, 332, -7713, 385, -7750, 409, -7731, 467, -7753, 558, -7732, 584, -7748, 669, -7788, 722, -7822, 751, -7843, 805, -7818, 832, -7844, 839, -7862, 872, -7912, 900, -7956, 893, -7976, 859, -8016, 833, -8038, 830, -8048, 809, -8001, 755, -8028, 742, -8042, 727, -8089, 722, -8106, 782, -8119, 765, -8152, 771, -8172, 811, -8213, 818, -8239, 829, -8282, 829, -8285, 807, -8296, 822, -8351, 845, -8371, 866, -8359, 883, -8363, 905, -8391, 929, -8430, 949, -8465, 962, -8471, 991, -8498, 1009, -8491, 980, -8511, 956, -8534, 983, -8566, 993, -8580, 1014, -8579, 1044, -8566, 1076, -8594, 1090, -8571, 1109, -8606, 1140, -8653, 1181, -8674, 1214, -8717, 1246, -8767, 1291, -8756, 1307, -8739, 1291, -8732, 1298, -8749, 1330, -8779, 1339, -8790, 1315, -8848, 1316, -8884, 1326, -8926, 1346, -8981, 1352, -9010, 1374, -9061, 1391, -9123, 1393, -9169, 1413, -9223, 1454, -9336, 1562, -9388, 1594, -9469, 1620, -9525, 1613, -9605, 1575, -9656, 1565, -9726, 1592, -9801, 1611, -9895, 1657, -9970, 1671, -10083, 1717, -10167, 1765, -10192, 1792, -10248, 1798, -10350, 1829, -10392, 1875, -10499, 1932, -10549, 1995, -10573, 2043, -10540, 2053, -10550, 2082, -10527, 2108, -10527, 2142, -10560, 2187, -10569, 2227, -10603, 2277, -10691, 2377, -10792, 2455, -10840, 2517, -10926, 2558, -10944, 2583, -10929, 2644, -10980, 2668, -11039, 2716, -11064, 2786, -11118, 2794, -11176, 2847, -11223, 2896, -11227, 2927, -11281, 3002, -11317, 3079, -11315, 3117, -11387, 3157, -11421, 3152, -11478, 3180, -11494, 3139, -11477, 3091, -11467, 3016, -11433, 2975, -11359, 2906, -11342, 2883, -11327, 2876, -11314, 2841, -11296, 2843, -11276, 2778, -11246, 2753, -11224, 2717, -11162, 2666, -11129, 2573, -11099, 2529, -11071, 2483, -11066, 2430, -11017, 2427, -10977, 2381, -10941, 2336, -10943, 2319, -10985, 2282, -11003, 2282, -11030, 2343, -11095, 2400, -11167, 2449, -11218, 2474, -11215, 2547, -11230, 2601, -11278, 2632, -11346, 2677, -11360, 2664, -11385, 2690, -11446, 2714, -11506, 2772, -11498, 2780, -11457, 2774, -11420, 2812, -11416, 2857, -11493, 2928, -11552, 2956, -11589, 3018, -11626, 3084, -11672, 3164, -11713, 3253, -11729, 3305, -11794, 3362, -11841, 3374, -11852, 3403, -11908, 3408, -11944, 3435, -12037, 3445, -12062, 3461, -12074, 3516, -12172, 3616, -12255, 3755, -12251, 3778, -12295, 3811, -12373, 3895, -12386, 3977, -12440, 4031, -12418, 4114, -12421, 4200, -12453, 4277, -12414, 4371, -12390, 4552, -12408, 4686, -12440, 4772, -12469, 4818, -12457, 4838, -12312, 4804, -12259, 4710, -12234, 4736, -12250, 4818, -12284, 4900, -12298, 4900, -12491, 4999, -12563, 5042, -12744, 5083, -12799, 5172, -12785, 5233, -12913, 5276, -12930, 5356, -13051, 5429, -13054, 5480, -13109, 5518, -13197, 5550, -13225, 5637, -13354, 5718, -13408, 5812, -13504, 5819, -13663, 5821, -13780, 5850, -13987, 5954, -14082, 5973, -14257, 6008, -14396, 6e3, -14593, 6046, -14711, 6089, -14823, 6067, -14802, 5998, -14857, 5991, -14973, 5971, -15061, 5937, -15171, 5916, -15186, 5974, -15141,
  6073, -15035, 6103, -15062, 6128, -15189, 6073, -15258, 6006, -15402, 5935, -15329, 5886, -15423, 5815, -15531, 5773, -15631, 5742, -15656, 5698, -15812, 5646, -15843, 5599, -15960, 5557, -16029, 5564, -16122, 5536, -16224, 5502, -16307, 5469, -16479, 5440, -16494, 5457, -16385, 5504, -16287, 5535, -16181, 5590, -16056, 5601, -16007, 5642, -15868, 5702, -15846, 5722, -15772, 5757, -15755, 5833, -15704, 5892, -15819, 5862, -15852, 5879, -15906, 5842, -15971, 5893, -15998, 5857, -16035, 5907, -16136, 5867, -16197, 5867, -16205, 5927, -16187, 5963, -16252, 5999, -16382, 5980, -16466, 6027, -16535, 6051, -16535, 6107, -16612, 6150, -16573, 6208, -16492, 6263, -16456, 6315, -16375, 6322, -16307, 6306, -16226, 6354, -16154, 6346, -16077, 6377, -16096, 6422, -16152, 6440, -16078, 6479, -16139, 6478, -16245, 6456, -16276, 6434, -16355, 6456, -16496, 6445, -16642, 6469, -16685, 6509, -16811, 6567, -16671, 6609, -16447, 6658, -16365, 6658, -16379, 6608, -16168, 6612, -16249, 6673, -16372, 6712, -16443, 6762, -16539, 6804, -16676, 6836, -16620, 6888, -16443, 6891, -16317, 6937, -16293, 6986, -16191, 7033, -16093, 7045, -15904, 7089, -15812, 7082, -15658, 7136, -15507, 7115, -15434, 7070, -15390, 7089, -15221, 7083, -15227, 7060, -15074, 7043, -14972, 7053, -14761, 7021, -14569, 7012, -14492, 6999, -14359, 7015, -14207, 6985, -14099, 6971, -13912, 6947, -13754, 6899, -13650, 6890, -13563, 6932, -13442, 6963, -13293, 6951, -13143, 6994, -12979, 7019, -12911, 6978, -12836, 7001, -12814, 7048, -12745, 7038, -12575, 6948, -12443, 7016, -12429, 6940, -12306, 6956, -12268, 6986, -12147, 6980, -11994, 6938, -11760, 6901, -11623, 6884, -11525, 6891, -11390, 6840, -11530, 6790, -11350, 6769, -11080, 6781, -10995, 6798, -10888, 6738, -10779, 6789, -10881, 6831, -10817, 6865, -10695, 6870, -10615, 6880, -10534, 6856, -10434, 6802, -10322, 6810, -10145, 6765, -9990, 6781, -9844, 6778, -9856, 6840, -9767, 6858, -9612, 6824, -9613, 6729, -9549, 6809, -9469, 6806, -9423, 6907, -9531, 6968, -9647, 7009, -9639, 7119, -9521, 7192, -9389, 7176, -9288, 7132, -9152, 7019, -9241, 6970, -9055, 6950], [-11417, 7312, -11467, 7265, -11244, 7295, -11105, 7245, -10992, 7296, -10901, 7263, -10819, 7165, -10769, 7206, -10840, 7309, -10752, 7324, -10652, 7308, -10540, 7267, -10477, 7170, -10446, 7099, -10279, 7050, -10098, 7003, -10109, 6959, -10273, 6950, -10209, 6912, -10243, 6875, -10424, 6891, -10596, 6918, -10712, 6912, -10900, 6878, -11197, 6861, -11331, 6854, -11386, 6901, -11522, 6928, -11611, 6917, -11734, 6996, -11668, 7007, -11513, 7024, -11372, 7019, -11242, 7037, -11435, 7060, -11649, 7052, -11791, 7054, -11843, 7091, -11611, 7131, -11765, 7129, -11940, 7156, -11856, 7231, -11787, 7271, -11519, 7331, -11417, 7312], [-10450, 7342, -10538, 7276, -10694, 7346, -10660, 7360, -10526, 7364, -10450, 7342], [-7634, 7310, -7625, 7283, -7732, 7286, -7839, 7288, -7949, 7274, -7977, 7280, -8088, 7333, -8083, 7369, -8035, 7376, -7806, 7365, -7634, 7310], [-8656, 7316, -8577, 7253, -8485, 7334, -8232, 7375, -8060, 7272, -8075, 7206, -7877, 7235, -7782, 7275, -7561, 7224, -7423, 7177, -7410, 7133, -7224, 7156, -7120, 7092, -6879, 7052, -6792, 7012, -6697, 6919, -6881, 6872, -6645, 6807, -6486, 6785, -6342, 6693, -6185, 6686, -6216, 6616, -6392, 6500, -6515, 6543, -6672, 6639, -6801, 6626, -6814, 6569, -6709, 6511, -6573, 6465, -6532, 6438, -6467, 6339, -6501, 6267, -6627, 6295, -6878, 6375, -6737, 6288, -6633, 6228, -6617, 6193, -6888, 6233, -7102, 6291, -7224, 6340, -7189, 6368, -7338, 6419, -7484, 6468, -7482, 6439, -7771, 6423, -7855, 6457, -7790, 6531, -7602, 6533, -7396, 6546, -7429, 6581, -7395, 6631, -7265, 6728, -7293, 6773, -7331, 6807, -7484, 6855, -7687, 6889, -7623, 6915, -7729, 6977, -7817, 6983, -7896, 7017, -7949, 6987, -8131, 6974, -8494, 6997, -8706, 7026, -8868, 7041, -8951, 7076, -8847, 7122, -8989, 7122, -9020, 7224, -8944, 7313, -8841, 7354, -8583, 7380, -8656, 7316], [-10036, 7384, -9916, 7363, -9738, 7376, -9712, 7347, -9805, 7299, -9654, 7256, -9672, 7166, -9836, 7127, -9932, 7136, -10001, 7174, -10250, 7251, -10248, 7283, -10044, 7271, -10154, 7336, -10036, 7384], [14360, 7321, 14209, 7321, 14004, 7332, 13986, 7337, 14081, 7377, 14206, 7386, 14348, 7347, 14360, 7321], [-9320, 7277, -9427, 7202, -9541, 7206, -9603, 7294, -9602, 7344, -9550, 7386, -9450, 7413, -9242, 7410, -9051, 7386, -9200, 7297, -9320, 7277], [-12046, 7140, -12309, 7090, -12362, 7134, -12593, 7187, -12559, 7219, -12481, 7302, -12394, 7368, -12492, 7429, -12154, 7445, -12011, 7424, -11756, 7419, -11659, 7390, -11551, 7347, -11677, 7322, -11922, 7252, -12046, 7182, -12046, 7140], [15073, 7508, 14958, 7469, 14798, 7478, 14612, 7517, 14636, 7550, 14822, 7535, 15073, 7508], [-9361, 7498, -9416, 7459, -9561, 7467, -9682, 7493, -9629, 7538, -9485, 7565, -9398, 7530, -9361, 7498], [14509, 7556, 14430, 7482, 14062, 7485, 13896, 7461, 13698, 7526, 13751, 7595, 13883, 7614, 14147, 7609, 14509, 7556], [-9850, 7672, -9774, 7626, -9770, 7574, -9816, 7500, -9981, 7490, -10088, 7506, -10086, 7564, -10250, 7556, -10257, 7634, -10149, 7631, -9998, 7665, -9858, 7659, -9850, 7672], [-10821, 7620, -10782, 7585, -10693, 7601, -10588, 7597, -10571, 7548, -10631, 7500, -10970, 7485, -11222, 7442, -11374, 7439, -11387, 7472, -11179, 7516, -11631, 7504, -11771, 7522, -11635, 7620, -11540, 7648, -11259, 7614, -11081, 7555, -10907, 7547, -11050, 7643, -10958, 7679, -10855, 7668, -10821, 7620], [5753, 7072, 5694, 7063, 5368, 7076, 5341, 7121, 5160, 7147, 5146, 7202, 5248, 7223, 5244, 7278, 5443, 7363, 5351, 7375, 5590, 7463, 5563, 7508, 5787, 7561, 6117, 7625, 6450, 7644, 6621, 7681, 6816, 7694, 6885, 7654, 6818, 7623, 6464, 7574, 6158, 7526, 5848, 7431, 5699, 7333, 5542, 7237, 5562, 7154, 5753, 7072], [-9468, 7710, -9357, 7678, -9160, 7678, -9074, 7645, -9097, 7607, -8982, 7585, -8919, 7561, -8784, 7557, -8638, 7548, -8479, 7570, -8275, 7578, -8113, 7571, -8006, 7534, -7983, 7492, -8046, 7466, -8195, 7444, -8323, 7456, -8610, 7441, -8815, 7439, -8977, 7452, -9242, 7484, -9277, 7539, -9289, 7588, -9389, 7632, -9596, 7644, -9712, 7675, -9675, 7716, -9468, 7710], [-11620, 7765, -11634, 7688, -11711, 7653, -11804, 7648, -11990, 7605, -12150, 7590, -12286, 7612, -12116, 7686, -11911, 7751, -11757, 7750, -11620, 7765], [4911, 4128, 4962, 4057, 5009, 4053, 5039, 4026, 4957, 4018, 4939, 3940, 4923, 3905, 4886, 3882, 4888, 3832, 4920, 3758, 5015, 3737, 5084, 3687, 5226, 3670, 5383, 3696, 5392, 3720, 5374, 3791, 5388, 3895, 5310, 3929, 5336, 3998, 5270, 4003, 5292, 4088, 5386, 4063, 5474, 4095, 5401, 4155, 5372, 4212, 5292, 4187, 5281, 4113, 5250, 4178, 5245, 4203, 5269, 4244, 5250, 4279, 5134, 4313, 5089, 4403, 5034, 4428, 5031, 4461, 5128, 4451, 5132, 4525, 5217, 4541, 5304, 4526, 5322, 4623, 5304, 4685, 5204, 4680, 5119, 4705, 5004, 4661, 4910, 4640, 4865, 4581, 4768, 4564, 4668, 4461, 4759, 4366, 4749, 4299, 4858, 4181, 4911, 4128], [18e3, 6498, 17999, 6497, 17871, 6453, 17741, 6461, 17831, 6408, 17891, 6325, 17937, 6298, 17949, 6257, 17923, 6230, 17736, 6252, 17457, 6177, 17368, 6165, 17215, 6095, 17070, 6034, 17033, 5988, 16890, 6057, 16629, 5979, 16584, 6016, 16488, 5973, 16354, 5987, 16322, 5921, 16202, 5824, 16205, 5784, 16319, 5762, 16306, 5616, 16213, 5612, 16170, 5529, 16212, 5485, 16037, 5435, 16002, 5320, 15853, 5296, 15823, 5194, 15679, 5101, 15642, 5170, 15599, 5316, 15543, 5538, 15592, 5677, 15676, 5736, 15681, 5783, 15836, 5806, 16015, 5931, 16187, 6034, 16367, 6114, 16447, 6255, 16326, 6247, 16266, 6164, 16012, 6055, 15930, 6177, 15672, 6143, 15422, 5976, 15504, 5915, 15281, 5888, 15126, 5878, 15134, 5950, 14978, 5966, 14855, 5916, 14549, 5934, 14220, 5904, 13896, 5709, 13513, 5473, 13670, 5460, 13719, 5398, 13816, 5375, 13880, 5426, 13990, 5419, 14135, 5309, 14138, 5224, 14060, 5124, 14051, 5005, 14006, 4845, 13856, 4700, 13822, 4631, 13686, 4514, 13551, 4399, 13487, 4340, 13354, 4281, 13291, 4280, 13228, 4328, 13094, 4255, 13078, 4222, 13040, 4228, 12997, 4194, 12967, 4160, 12970, 4088, 12919, 4066, 12901, 4048, 12863, 4019, 12797, 4003, 12753, 3976, 12750, 3932, 12739, 3921, 12779, 3905, 12835, 3861, 12921, 3743, 12946, 3678, 12947, 3563, 12909, 3508, 12818, 3489, 12739, 3448, 12649, 3439, 12637, 3493, 12656, 3568, 12612, 3673, 12686, 3689, 12618, 3775, 12569, 3794, 12557, 3775, 12528, 3767, 12524, 3786, 12498, 3795, 12471, 3811, 12499, 3855, 12522, 3867, 12513, 3885, 12539, 3939, 12532, 3955, 12474, 3966, 12426, 3993, 12287, 3964, 12213, 3917, 12105, 3890, 12159, 3936, 12138, 3975, 12217, 4042, 12164, 4095, 12077, 4059, 11964, 3990, 11902, 3925, 11804, 3920, 11753, 3874, 11806, 3806, 11888, 3790, 11891, 3745, 11970, 3716, 12082, 3787, 12171, 3748, 12236, 3746, 12252, 3693, 12110, 3665, 12064, 3611, 11966, 3561, 11915, 3491, 12023, 3436, 12062, 3338, 12123, 3246, 12191, 3169, 12189, 3095, 12127, 3068, 12150, 3014, 12209, 2983, 12194, 2902, 12168, 2823, 12113, 2814, 12039, 2705, 11958, 2574, 11866, 2455, 11728, 2363, 11589, 2278, 11476, 2267, 11415, 2222, 11381, 2255, 11324, 2205, 11184, 2155, 11079, 2140, 11044, 2034, 10989, 2028, 10963, 2101, 10986, 2139, 10852, 2172, 10805, 2155, 10671, 2070, 10588, 1975, 10566, 1906, 10643, 1800, 10736, 1670, 10827, 1608, 10888, 1528, 10933, 1343, 10920, 1167, 10837, 1101, 10722, 1036, 10640, 953, 10516, 860, 10480, 924, 10508, 992, 10433, 1049, 10350, 1063, 10309, 1115, 10258, 1219, 10169, 1265, 10083, 1263, 10098, 1341, 10010, 1341, 10002, 1231, 9948, 1085, 9915, 996, 9922, 924, 9987, 921, 10028, 830, 10046, 743, 10102, 686, 10162, 674, 10214, 622, 10237, 613, 10296, 553, 10338, 485, 10344, 418, 10333, 373, 10343, 338, 10350, 279, 10386, 252, 10425, 163, 10423, 129, 10352, 123, 10257, 197, 10139, 276, 10127, 327, 10069, 394, 10056, 477, 10020, 531, 10031, 604, 10009, 646, 9969, 685, 9952, 734, 9899, 791, 9850, 838, 9834, 779, 9815, 835, 9826, 897, 9855, 993, 9846, 1068, 9877, 1144, 9843, 1203, 9851, 1312, 9810, 1364, 9778, 1484, 9760, 1610, 9716, 1693, 9650, 1643, 9537, 1571, 9481, 1580, 9419, 1604, 9454, 1728, 9433, 1821, 9354, 1937, 9366,
  1973, 9308, 1986, 9237, 2067, 9208, 2119, 9203, 2170, 9184, 2218, 9142, 2277, 9050, 2280, 9059, 2239, 9027, 2184, 8985, 2204, 8970, 2186, 8942, 2197, 8903, 2206, 8889, 2169, 8821, 2170, 8698, 2150, 8703, 2074, 8650, 2015, 8506, 1948, 8394, 1830, 8319, 1767, 8219, 1702, 8219, 1656, 8169, 1631, 8079, 1595, 8033, 1590, 8002, 1514, 8023, 1384, 8029, 1301, 7986, 1206, 7986, 1036, 7934, 1031, 7889, 955, 7919, 922, 7828, 893, 7794, 825, 7754, 797, 7659, 890, 7613, 1030, 7575, 1131, 7540, 1178, 7486, 1274, 7462, 1399, 7444, 1462, 7353, 1599, 7312, 1793, 7282, 1921, 7282, 2042, 7263, 2136, 7117, 2076, 7047, 2088, 6917, 2209, 6964, 2245, 6935, 2284, 6818, 2369, 6744, 2395, 6715, 2466, 6637, 2542, 6453, 2524, 6291, 2522, 6150, 2508, 5961, 2538, 5853, 2561, 5740, 2574, 5697, 2697, 5649, 2714, 5572, 2696, 5472, 2648, 5349, 2681, 5248, 2758, 5152, 2787, 5085, 2881, 5011, 3015, 4958, 2999, 4894, 3032, 4857, 2993, 4798, 2998, 4818, 2953, 4809, 2931, 4842, 2855, 4881, 2769, 4930, 2746, 4947, 2711, 5015, 2669, 5021, 2628, 5011, 2594, 5024, 2561, 5053, 2533, 5066, 2500, 5081, 2475, 5074, 2548, 5101, 2601, 5129, 2612, 5159, 2580, 5161, 2522, 5139, 2463, 5158, 2424, 5176, 2429, 5180, 2402, 5258, 2418, 5340, 2415, 5401, 2412, 5469, 2480, 5544, 2544, 5607, 2606, 5636, 2640, 5649, 2631, 5639, 2590, 5626, 2571, 5640, 2493, 5685, 2424, 5740, 2388, 5814, 2375, 5873, 2357, 5918, 2299, 5945, 2266, 5981, 2253, 5981, 2231, 5944, 2171, 5928, 2143, 5886, 2111, 5849, 2043, 5803, 2048, 5783, 2024, 5767, 1974, 5779, 1907, 5770, 1895, 5724, 1895, 5661, 1857, 5651, 1809, 5628, 1788, 5566, 1788, 5527, 1763, 5527, 1723, 5479, 1695, 5424, 1704, 5357, 1671, 5311, 1665, 5239, 1638, 5219, 1594, 5217, 1560, 5117, 1518, 4957, 1471, 4868, 1400, 4824, 1395, 4794, 1401, 4735, 1359, 4672, 1340, 4588, 1335, 4563, 1329, 4541, 1303, 4514, 1295, 4499, 1270, 4449, 1272, 4417, 1259, 4348, 1264, 4322, 1322, 4325, 1377, 4309, 1406, 4289, 1480, 4260, 1521, 4281, 1526, 4270, 1572, 4282, 1591, 4278, 1635, 4265, 1678, 4235, 1708, 4227, 1747, 4176, 1783, 4122, 1867, 4094, 1949, 4025, 2017, 3980, 2034, 3914, 2129, 3902, 2199, 3907, 2258, 3849, 2369, 3803, 2408, 3749, 2429, 3715, 2486, 3721, 2508, 3693, 2560, 3664, 2583, 3625, 2657, 3564, 2738, 3513, 2806, 3463, 2806, 3479, 2861, 3483, 2896, 3495, 2936, 3492, 2950, 3464, 2910, 3443, 2834, 3416, 2782, 3392, 2765, 3359, 2797, 3314, 2842, 3242, 2985, 3232, 2976, 3273, 2870, 3335, 2770, 3410, 2614, 3447, 2560, 3480, 2503, 3569, 2393, 3549, 2375, 3553, 2310, 3669, 2221, 3687, 2200, 3719, 2102, 3697, 2084, 3711, 1981, 3748, 1861, 3786, 1837, 3841, 1800, 3899, 1684, 3927, 1592, 3981, 1544, 4118, 1449, 4173, 1392, 4228, 1334, 4259, 1300, 4308, 1270, 4332, 1239, 4329, 1198, 4272, 1174, 4314, 1146, 4347, 1128, 4367, 1087, 4412, 1045, 4461, 1044, 4556, 1070, 4664, 1082, 4753, 1113, 4802, 1119, 4838, 1138, 4895, 1141, 4927, 1143, 4973, 1158, 5026, 1168, 5073, 1202, 5111, 1202, 5113, 1175, 5104, 1117, 5105, 1064, 5083, 1028, 5055, 920, 5007, 808, 4945, 680, 4860, 534, 4774, 422, 4656, 286, 4556, 205, 4407, 105, 4314, 29, 4204, -92, 4181, -145, 4159, -168, 4088, -208, 4064, -250, 4026, -257, 4012, -328, 3980, -368, 3961, -435, 3920, -468, 3874, -591, 3880, -648, 3944, -684, 3947, -710, 3920, -770, 3925, -801, 3919, -849, 3954, -911, 3995, -1010, 4032, -1032, 4048, -1077, 4044, -1176, 4056, -1264, 4060, -1420, 4078, -1469, 4048, -1541, 4009, -1610, 3945, -1672, 3854, -1710, 3741, -1759, 3628, -1866, 3590, -1884, 3520, -1955, 3479, -1978, 3470, -2050, 3518, -2125, 3537, -2184, 3539, -2214, 3556, -2209, 3553, -2307, 3537, -2353, 3561, -2371, 3546, -2412, 3504, -2448, 3422, -2482, 3301, -2536, 3257, -2573, 3266, -2615, 3292, -2622, 3283, -2674, 3258, -2747, 3246, -2830, 3220, -2875, 3152, -2926, 3133, -2940, 3090, -2991, 3062, -3042, 3005, -3114, 2892, -3217, 2822, -3277, 2747, -3323, 2642, -3362, 2591, -3367, 2578, -3395, 2517, -3380, 2468, -3399, 2359, -3379, 2299, -3392, 2257, -3386, 2154, -3426, 2069, -3442, 2007, -3480, 1961, -3482, 1919, -3446, 1886, -3444, 1842, -3400, 1838, -3414, 1824, -3387, 1825, -3328, 1793, -3261, 1825, -3243, 1822, -3166, 1757, -3073, 1707, -2988, 1706, -2988, 1635, -2858, 1560, -2782, 1521, -2709, 1499, -2612, 1474, -2539, 1441, -2385, 1438, -2266, 1426, -2211, 1387, -2170, 1335, -2087, 1283, -1967, 1261, -1905, 1180, -1807, 1173, -1730, 1164, -1667, 1178, -1579, 1212, -1488, 1218, -1445, 1250, -1355, 1274, -1314, 1331, -1248, 1364, -1204, 1374, -1130, 1369, -1073, 1339, -1037, 1312, -977, 1288, -917, 1293, -896, 1324, -856, 1293, -760, 1273, -693, 1223, -629, 1232, -610, 1218, -579, 1191, -504, 1109, -398, 1007, -297, 941, -214, 880, -111, 883, -78, 905, -46, 929, 27, 949, 101, 930, 116, 965, 228, 979, 307, 941, 373, 895, 390, 875, 435, 849, 450, 850, 477, 746, 441, 708, 447, 670, 424, 590, 426, 536, 489, 503, 561, 433, 627, 357, 626, 269, 626, 187, 614, 106, 593, -51, 534, -106, 500, -196, 471, -286, 500, -331, 498, -401, 518, -465, 517, -583, 499, -653, 471, -752, 434, -771, 436, -798, 436, -901, 483, -991, 559, -1077, 614, -1144, 679, -1171, 686, -1243, 726, -1295, 780, -1312, 816, -1325, 890, -1369, 949, -1407, 989, -1433, 1002, -1458, 1022, -1469, 1066, -1484, 1088, -1513, 1104, -1567, 1146, -1609, 1153, -1631, 1181, -1631, 1196, -1661, 1217, -1668, 1239, -1684, 1315, -1671, 1360, -1713, 1437, -1762, 1473, -1718, 1492, -1670, 1562, -1646, 1614, -1655, 1667, -1627, 1717, -1615, 1811, -1626, 1910, -1638, 1959, -1628, 2009, -1654, 2057, -1706, 2100, -1702, 2142, -1697, 2189, -1659, 2216, -1626, 2268, -1633, 2302, -1598, 2372, -1542, 2436, -1509, 2452, -1482, 2510, -1480, 2564, -1444, 2625, -1378, 2662, -1314, 2764, -1262, 2804, -1169, 2815, -1090, 2883, -1040, 2910, -956, 2993, -982, 3118, -943, 3204, -930, 3257, -866, 3324, -766, 3370, -691, 3411, -624, 3515, -593, 3576, -519, 3576, -459, 3533, -364, 3540, -260, 3518, -217, 3517, -121, 3572, -13, 3589, 50, 3630, 147, 3661, 316, 3678, 482, 3686, 532, 3672, 626, 3711, 733, 3712, 774, 3689, 842, 3695, 951, 3735, 1021, 3723, 1018, 3672, 1103, 3709, 1110, 3690, 1060, 3641, 1059, 3595, 1094, 3570, 1081, 3483, 1015, 3433, 1034, 3379, 1086, 3377, 1111, 3329, 1149, 3314, 1266, 3279, 1308, 3288, 1392, 3271, 1524, 3227, 1571, 3138, 1661, 3118, 1802, 3076, 1909, 3027, 1958, 3053, 2005, 3099, 1982, 3175, 2013, 3224, 2085, 3271, 2154, 3284, 2289, 3264, 2324, 3219, 2361, 3219, 2393, 3202, 2492, 3190, 2517, 3157, 2649, 3159, 2746, 3132, 2845, 3103, 2891, 3087, 2968, 3119, 3009, 3147, 3098, 3156, 3169, 3143, 3196, 3093, 3219, 3126, 3299, 3102, 3377, 3097, 3427, 3122, 3455, 3155, 3449, 3161, 3475, 3207, 3495, 3283, 3510, 3308, 3513, 3309, 3548, 3391, 3598, 3461, 3600, 3465, 3590, 3541, 3615, 3582, 3578, 3628, 3616, 3665, 3555, 3656, 3471, 3680, 3403, 3622, 3251, 3611, 3170, 3664, 3062, 3668, 3039, 3626, 2970, 3614, 2873, 3668, 2764, 3666, 2705, 3765, 2632, 3821, 2680, 3899, 2617, 3946, 2728, 4042, 2882, 4046, 2924, 4122, 3115, 4109, 3235, 4174, 3351, 4202, 3517, 4204, 3691, 4134, 3835, 4095, 3951, 4110, 4037, 4101, 4155, 4154, 4170, 4196, 4145, 4264, 4088, 4301, 4032, 4313, 3995, 4344, 3868, 4428, 3754, 4466, 3668, 4524, 3740, 4541, 3823, 4624, 3767, 4664, 3915, 4705, 3912, 4726, 3822, 4710, 3742, 4702, 3676, 4670, 3582, 4665, 3496, 4627, 3502, 4565, 3551, 4541, 3653, 4547, 3633, 4511, 3524, 4494, 3388, 4436, 3333, 4457, 3355, 4503, 3245, 4533, 3263, 4552, 3359, 4585, 3330, 4608, 3174, 4633, 3167, 4671, 3075, 4658, 3038, 4603, 2960, 4529, 2963, 4504, 2914, 4482, 2884, 4491, 2856, 4371, 2804, 4329, 2768, 4258, 2800, 4201, 2811, 4162, 2899, 4130, 2881, 4106, 2762, 4100, 2719, 4069, 2636, 4015, 2604, 4062, 2606, 4082, 2545, 4085, 2492, 4095, 2372, 4069, 2441, 4012, 2390, 3996, 2334, 3996, 2282, 4048, 2263, 4026, 2285, 3966, 2335, 3919, 2297, 3897, 2353, 3851, 2402, 3822, 2404, 3765, 2311, 3792, 2341, 3741, 2278, 3730, 2315, 3642, 2249, 3641, 2167, 3685, 2130, 3764, 2112, 3831, 2073, 3877, 2022, 3934, 2015, 3963, 1998, 3969, 1996, 3991, 1941, 4025, 1932, 4073, 1940, 4141, 1954, 4172, 1937, 4188, 1916, 4196, 1888, 4228, 1845, 4248, 1751, 4285, 1693, 4321, 1601, 4351, 1518, 4424, 1538, 4432, 1492, 4474, 1490, 4508, 1426, 4523, 1395, 4480, 1366, 4514, 1368, 4548, 1371, 4550, 1394, 4559, 1314, 4574, 1233, 4538, 1238, 4489, 1226, 4460, 1259, 4409, 1353, 4359, 1403, 4276, 1514, 4196, 1592, 4196, 1617, 4174, 1589, 4154, 1679, 4118, 1752, 4088, 1838, 4036, 1848, 4017, 1829, 3981, 1774, 4028, 1687, 4044, 1645, 3980, 1717, 3943, 1705, 3890, 1663, 3884, 1610, 3799, 1568, 3791, 1569, 3822, 1589, 3875, 1611, 3896, 1572, 3954, 1541, 4005, 1500, 4017, 1470, 4061, 1406, 4079, 1363, 4119, 1289, 4125, 1211, 4171, 1119, 4236, 1051, 4293, 1020, 4392, 970, 4404, 889, 4437, 843, 4423, 785, 4377, 744, 4369, 653, 4313, 456, 4340, 310, 4307, 299, 4247, 304, 4189, 209, 4123, 81, 4101, 72, 4068, 11, 4012, -28, 3931, 11, 3874, -47, 3829, -68, 3764, -144, 3744, -215, 3667, -341, 3666, -437, 3668, -500, 3632, -538, 3595, -587, 3603, -624, 3637, -652, 3694, -745, 3710, -786, 3684, -838, 3698, -890, 3687, -875, 3765, -884, 3827, -929, 3836, -953, 3874, -945, 3939, -905, 3976, -898, 4016, -877, 4076, -879, 4118, -899, 4154, -903, 4188, -898, 4259, -939, 4303, -798, 4375, -676, 4357, -541, 4357, -435, 4340, -352, 4346, -190, 4342, -138, 4402, -119, 4601, -223, 4706, -296, 4757, -449, 4796, -459, 4868, -330, 4890, -162, 4864, -194, 4978, -99, 4935, 134, 5013, 164, 5095, 251, 5115, 331, 5135, 383, 5162, 471, 5309, 608, 5351, 691, 5348, 710, 5369, 794, 5375, 812, 5353, 880, 5402, 857, 5440, 853, 5496, 812, 5552, 809, 5654, 826, 5681, 854, 5711, 942, 5717, 978, 5745, 1058, 5773, 1055, 5722, 1025, 5689, 1037, 5661, 1091, 5646, 1067, 5608, 1037, 5619, 965, 5547, 992, 5498, 994, 5460, 1095, 5436, 1094, 5401, 1196, 5420, 1252, 5447, 1365, 5408, 1412, 5376, 1480, 5405, 1636, 5451, 1762, 5485, 1862, 5468, 1870, 5444, 1966, 5443, 1989, 5487, 2127, 5519, 2105, 5603, 2109, 5678, 2158, 5741, 2252, 5775, 2332, 5701, 2412, 5703, 2431, 5779, 2443, 5838, 2406, 5826, 2343, 5861, 2334, 5919, 2460, 5947, 2586, 5961, 2695, 5945, 2798,
  5948, 2912, 6003, 2807, 6050, 2626, 6042, 2450, 6006, 2287, 5985, 2229, 6039, 2132, 6072, 2154, 6170, 2106, 6261, 2154, 6319, 2244, 6382, 2473, 6490, 2540, 6511, 2530, 6553, 2390, 6601, 2218, 6572, 2121, 6503, 2137, 6441, 1978, 6361, 1785, 6275, 1712, 6134, 1783, 6064, 1879, 6008, 1787, 5895, 1683, 5872, 1645, 5704, 1588, 5610, 1467, 5620, 1410, 5541, 1294, 5536, 1262, 5631, 1179, 5744, 1103, 5886, 1036, 5947, 838, 5831, 705, 5808, 566, 5859, 531, 5966, 499, 6197, 591, 6262, 855, 6345, 1053, 6449, 1236, 6588, 1476, 6781, 1644, 6856, 1918, 6982, 2138, 7026, 2302, 7020, 2455, 7103, 2637, 7099, 2816, 7119, 3129, 7045, 3e3, 7019, 3110, 6956, 3213, 6991, 3377, 6930, 3651, 6906, 4029, 6793, 4106, 6746, 4113, 6679, 4002, 6627, 3838, 6600, 3392, 6676, 3318, 6663, 3481, 6590, 3494, 6441, 3623, 6411, 3701, 6385, 3714, 6433, 3652, 6478, 3718, 6514, 3959, 6452, 4044, 6476, 3976, 6550, 4209, 6648, 4302, 6642, 4395, 6607, 4453, 6676, 4370, 6735, 4419, 6795, 4345, 6857, 4625, 6825, 4682, 6769, 4556, 6757, 4556, 6701, 4635, 6667, 4789, 6688, 4814, 6752, 5023, 6800, 5372, 6886, 5447, 6881, 5349, 6820, 5473, 6810, 5544, 6844, 5732, 6847, 5880, 6888, 5994, 6828, 6108, 6894, 6003, 6952, 6055, 6985, 6350, 6955, 6489, 6923, 6851, 6809, 6918, 6862, 6816, 6914, 6814, 6936, 6693, 6945, 6726, 6993, 6672, 7071, 6670, 7103, 6854, 7193, 6919, 7284, 6994, 7304, 7259, 7278, 7279, 7222, 7185, 7141, 7247, 7109, 7279, 7039, 7256, 6902, 7367, 6841, 7324, 6774, 7128, 6632, 7242, 6617, 7282, 6653, 7392, 6679, 7419, 6728, 7505, 6776, 7447, 6833, 7494, 6899, 7384, 6907, 7360, 6963, 7440, 7063, 7310, 7145, 7489, 7212, 7466, 7283, 7516, 7286, 7568, 7230, 7529, 7134, 7636, 7115, 7590, 7187, 7758, 7227, 7965, 7232, 8150, 7175, 8061, 7258, 8051, 7365, 8225, 7385, 8466, 7381, 8682, 7394, 8601, 7446, 8717, 7512, 8831, 7514, 9026, 7564, 9290, 7577, 9324, 7605, 9586, 7614, 9668, 7592, 9892, 7645, 10076, 7643, 10104, 7686, 10199, 7729, 10435, 7770, 10607, 7737, 10471, 7713, 10697, 7697, 10724, 7648, 10815, 7672, 11108, 7671, 11333, 7622, 11413, 7585, 11389, 7533, 11278, 7503, 11015, 7448, 10940, 7418, 11064, 7404, 11212, 7379, 11302, 7398, 11353, 7334, 11397, 7359, 11557, 7375, 11878, 7359, 11902, 7312, 12320, 7297, 12326, 7374, 12538, 7356, 12698, 7357, 12859, 7304, 12905, 7240, 12846, 7198, 12971, 7119, 13129, 7079, 13225, 7184, 13386, 7139, 13556, 7166, 13750, 7135, 13823, 7163, 13987, 7149, 13915, 7242, 14047, 7285, 14950, 7220, 15035, 7161, 15297, 7084, 15701, 7103, 15900, 7087, 15983, 7045, 15971, 6972, 16094, 6944, 16228, 6964, 16405, 6967, 16594, 6947, 16784, 6958, 16958, 6869, 17082, 6901, 17001, 6965, 17045, 7010, 17364, 6982, 17572, 6988, 17860, 6940, 18e3, 6896], [-9384, 7752, -9429, 7749, -9617, 7756, -9644, 7783, -9442, 7782, -9372, 7763, -9384, 7752], [-11019, 7770, -11205, 7741, -11353, 7773, -11273, 7805, -11126, 7815, -10985, 7800, -11019, 7770], [2472, 7785, 2249, 7745, 2073, 7768, 2141, 7793, 2081, 7825, 2288, 7846, 2328, 7808, 2472, 7785], [-10966, 7860, -11088, 7841, -11254, 7841, -11252, 7855, -11150, 7885, -11096, 7880, -10966, 7860], [-9583, 7806, -9731, 7785, -9812, 7808, -9855, 7846, -9863, 7887, -9734, 7883, -9675, 7877, -9556, 7842, -9583, 7806], [-10006, 7833, -9967, 7791, -10130, 7802, -10295, 7834, -10518, 7838, -10421, 7868, -10542, 7892, -10549, 7930, -10353, 7916, -10082, 7880, -10006, 7833], [10508, 7831, 9944, 7792, 10126, 7923, 10209, 7935, 10284, 7928, 10537, 7871, 10508, 7831], [1825, 7970, 2154, 7896, 1903, 7856, 1847, 7783, 1760, 7764, 1712, 7681, 1591, 7677, 1376, 7738, 1467, 7774, 1317, 7802, 1122, 7887, 1045, 7965, 1317, 8001, 1372, 7966, 1514, 7967, 1552, 8002, 1699, 8005, 1825, 7970], [2545, 8041, 2741, 8006, 2593, 7952, 2302, 7940, 2008, 7957, 1990, 7984, 1846, 7986, 1737, 8032, 2046, 8060, 2191, 8036, 2292, 8066, 2545, 8041], [5114, 8055, 4979, 8042, 4889, 8034, 4875, 8018, 4759, 8001, 4650, 8025, 4707, 8056, 4485, 8059, 4680, 8077, 4832, 8078, 4852, 8051, 4910, 8075, 5004, 8092, 5152, 8070, 5114, 8055], [9994, 7888, 9776, 7876, 9497, 7904, 9331, 7943, 9254, 8014, 9118, 8034, 9378, 8103, 9594, 8125, 9788, 8075, 10019, 7978, 9994, 7888], [-8702, 7966, -8582, 7934, -8719, 7904, -8903, 7829, -9081, 7822, -9288, 7834, -9395, 7875, -9394, 7911, -9315, 7938, -9497, 7937, -9608, 7970, -9671, 8016, -9601, 8060, -9532, 8091, -9430, 8098, -9474, 8121, -9241, 8126, -9113, 8072, -8945, 8051, -8781, 8032, -8702, 7966], [-6850, 8311, -6583, 8303, -6368, 8290, -6185, 8263, -6189, 8236, -6433, 8193, -6675, 8173, -6766, 8150, -6548, 8151, -6784, 8090, -6947, 8062, -7118, 7980, -7324, 7963, -7388, 7943, -7691, 7932, -7553, 7920, -7622, 7902, -7539, 7853, -7634, 7818, -7789, 7790, -7836, 7751, -7976, 7721, -7962, 7698, -7791, 7702, -7789, 7678, -8056, 7618, -8317, 7645, -8611, 7630, -8760, 7642, -8949, 7647, -8962, 7695, -8777, 7718, -8826, 7790, -8765, 7797, -8498, 7754, -8634, 7818, -8796, 7837, -8715, 7876, -8538, 7900, -8510, 7935, -8651, 7974, -8693, 8025, -8420, 8021, -8341, 8010, -8185, 8046, -8410, 8058, -8760, 8052, -8937, 8086, -9020, 8126, -9137, 8155, -9159, 8190, -9010, 8208, -8893, 8212, -8697, 8228, -8550, 8265, -8426, 8260, -8318, 8232, -8242, 8286, -8110, 8302, -7931, 8313, -7625, 8317, -7572, 8306, -7283, 8323, -7067, 8317, -6850, 8311], [-2710, 8352, -2085, 8273, -2269, 8234, -2652, 8230, -3190, 8220, -3140, 8202, -2786, 8213, -2485, 8179, -2290, 8209, -2207, 8173, -2317, 8115, -2062, 8152, -1577, 8191, -1277, 8172, -1221, 8129, -1628, 8058, -1685, 8035, -2005, 8018, -1773, 8013, -1890, 7940, -1970, 7875, -1967, 7764, -1847, 7698, -2004, 7694, -2168, 7663, -1983, 7610, -1960, 7525, -2067, 7516, -1937, 7430, -2159, 7422, -2044, 7382, -2076, 7346, -2217, 7331, -2357, 7331, -2231, 7263, -2230, 7218, -2428, 7260, -2479, 7233, -2344, 7208, -2213, 7147, -2175, 7066, -2354, 7047, -2431, 7086, -2554, 7143, -2520, 7075, -2636, 7023, -2373, 7018, -2235, 7013, -2503, 6926, -2775, 6847, -3067, 6812, -3178, 6812, -3281, 6774, -3420, 6668, -3635, 6598, -3704, 6594, -3837, 6569, -3981, 6546, -4067, 6484, -4068, 6414, -4119, 6348, -4282, 6268, -4242, 6190, -4287, 6107, -4338, 6010, -4479, 6004, -4626, 6085, -4826, 6086, -4923, 6141, -4990, 6238, -5163, 6363, -5214, 6428, -5228, 6518, -5366, 6610, -5330, 6684, -5397, 6719, -5298, 6836, -5148, 6873, -5108, 6915, -5087, 6993, -5202, 6957, -5256, 6943, -5346, 6928, -5468, 6961, -5475, 7029, -5436, 7082, -5343, 7084, -5139, 7057, -5311, 7120, -5401, 7155, -5500, 7141, -5583, 7166, -5472, 7259, -5533, 7296, -5612, 7365, -5733, 7471, -5860, 7510, -5859, 7552, -6127, 7610, -6339, 7618, -6607, 7614, -6850, 7606, -6967, 7638, -7140, 7701, -6878, 7732, -6676, 7738, -7104, 7764, -7330, 7804, -7316, 7843, -6937, 7891, -6571, 7940, -6532, 7976, -6802, 8012, -6715, 8052, -6369, 8121, -6224, 8132, -6265, 8177, -6028, 8203, -5721, 8219, -5414, 8220, -5304, 8189, -5039, 8244, -4800, 8206, -4660, 8199, -4452, 8166, -4690, 8220, -4676, 8263, -4341, 8323, -3990, 8318, -3862, 8355, -3509, 8365, -2710, 8352]];
  var V5 = new Map(yn.map((e) => [e.id, e])), z5 = Object.values(dt), Kw = [...new Set(yn.map((e) => e.area))], vo = (e, t, r) => Math.max(t, Math.min(r, e)), Sp = (e, t) => '<option value="' + e + '">' + t + "</option>", Jw = ({ lat: e, lon: t }) => Math.abs(e).toFixed(2) + "°" + (e < 0 ? "S" : "N") + "　" + Math.abs(t).toFixed(2) + "°" + (t < 0 ? "W" : "E"), Qw = { search: "M15 15l6 6M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z", home: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c6 5 6 15 0 20C6 17 6 7 12 2Z", target: "M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM12 2v5m0 10v5M2 12h5m10 0h5m-9 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z", close: "M6 6l12 12M18 6 6 18", plus: "M5 12h14M12 5v14", minus: "M5 12h14" }, cl = (e) => '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="' + Qw[e] + '"/></svg>';
  function q5() {
    return `<div id="world9">
  <div class="chartTop9">
   <div class="chartCount9"><b>世界海图</b><span>${yn.length} 城 · ${z5.length} 个街区</span></div>
   <div class="chartSearch9">${cl("search")}
    <input id="find9" type="search" aria-label="搜索城市或街区" placeholder="城市或街区，如东京、浅草" autocomplete="off" spellcheck="false" enterkeyhint="search" aria-controls="suggest9">
    <div id="suggest9" class="chartMenu9" hidden></div>
   </div>
  </div>
  <div class="chartFrame9">
   <div id="worldMap9" role="group" tabindex="0" aria-label="世界地图，选择城市。方向键平移，加减键缩放，Home 键显示全图">
    <canvas id="worldSea9" aria-hidden="true"></canvas>
    <div id="ports9"></div>
   </div>
   <div id="nearby9" class="chartMenu9" role="group" aria-label="相邻城市" hidden></div>
   <div class="chartKey9">
    <span>点数字选城市<span>　·　拖动平移，滚轮或双指缩放</span></span>
    <div class="chartTools9">
     <button type="button" id="worldZoomOut9" aria-label="缩小地图">${cl("minus")}</button>
     <span id="worldScale9"></span>
     <button type="button" id="worldZoomIn9" aria-label="放大地图">${cl("plus")}</button>
     <button type="button" id="worldHome9" title="查看全图">${cl("home")}全图</button>
     <button type="button" id="worldLocate9" title="定位到已选城市" aria-label="定位到已选城市">${cl("target")}<span>定位</span></button>
    </div>
   </div>
  </div>
  <div class="chartPlace9">
   <div id="worldPlace9" aria-live="polite"></div>
   <div id="worldDistricts9" role="group" aria-label="选择街区"></div>
  </div>
  <div class="chartLegacy9" aria-hidden="true">
   <select id="area9" tabindex="-1">${Kw.map((e) => Sp(e, e)).join("")}</select>
   <select id="city9" tabindex="-1"></select><select id="district9" tabindex="-1"></select>
  </div>
 </div>`;
  }
  function Ku(e, t) {
    let r = (t / 90) ** 2;
    return { x: e * (1 - 0.39 * r), y: -t * (1 - 0.105 * r * r) };
  }
  var Js;
  function Xw() {
    if (Js) return Js;
    Js = new Path2D();
    for (let e of B5) {
      for (let t = 0; t < e.length; t += 2) {
        let r = Ku(e[t] / 100, e[t + 1] / 100);
        t ? Js.lineTo(r.x, r.y) : Js.moveTo(r.x, r.y);
      }
      Js.closePath();
    }
    return Js;
  }
  var ek = [[-109, 61, "北 美 洲"], [-57, -7, "南 美 洲"], [17, 17, "非 洲"], [82, 54, "亚 洲"], [21, 70, "欧 洲"], [134, -21, "大 洋 洲"]], tk = [[-135, -6, "太  平  洋"], [-32, 11, "大 西 洋"], [76, -20, "印 度 洋"]];
  function rk(e, t, r, i, n) {
    let o = Math.min(2.5, window.devicePixelRatio || 1), s = Math.round(t * o), l = Math.round(r * o);
    (e.width !== s || e.height !== l) && (e.width = s, e.height = l);
    let a = e.getContext("2d"), c = t < 550, { x: u, y: d, sx: f, sy: y, z: g } = i;
    a.setTransform(s / t, 0, 0, l / r, 0, 0), a.clearRect(0, 0, t, r), a.save(), a.translate(u, d), a.scale(f, y), a.lineJoin = "round", a.lineCap = "round";
    let M = Xw();
    for (let [O, R] of [[14, "#51958b19"], [7, "#66cbb32c"], [3, "#75bfb570"]]) a.lineWidth = (c ? 0.7 : 1) * O / f, a.strokeStyle = R, a.stroke(M);
    let p = a.createLinearGradient(-115, -70, 60, 69);
    p.addColorStop(0, "#496e61"), p.addColorStop(0.45, "#638473"), p.addColorStop(0.82, "#577f72"), p.addColorStop(1, "#42685c"), a.fillStyle = p, a.fill(M, "evenodd"), a.save(), a.clip(M, "evenodd"), a.strokeStyle = "#abc9a745", a.lineWidth = 5 / f, a.stroke(M), a.beginPath();
    for (let O = -(t + r); O <= t + r; O += 5) {
      let R = (O - u) / f;
      a.moveTo(R, (0 - d) / y), a.lineTo(R - r / f, (r - d) / y);
    }
    a.strokeStyle = "#d4e4bf17", a.lineWidth = 0.72 / f, a.stroke(), a.restore(), a.strokeStyle = "#c6dbb7d1", a.lineWidth = (c ? 0.7 : 0.95) / f, a.stroke(M), a.restore();
    let m = (O, R) => {
      let F = Ku(O, R);
      return [u + F.x * f, d + F.y * y];
    }, T = f > 14 ? 5 : f > 6 ? 10 : f > 1.9 ? 15 : 30;
    a.save(), a.lineWidth = 0.7;
    for (let O of [false, true]) {
      a.beginPath();
      for (let R = -180; R <= 180; R += T) if (R === 0 === O) for (let F = -90; F <= 90; F += 3) {
        let [W, H] = m(R, F);
        F === -90 ? a.moveTo(W, H) : a.lineTo(W, H);
      }
      for (let R = -90; R <= 90; R += T) R === 0 === O && (a.moveTo(...m(-180, R)), a.lineTo(...m(180, R)));
      a.setLineDash(O ? [5, 4] : []), a.strokeStyle = O ? "#e1d29876" : "#accfbb38", a.stroke();
    }
    a.restore(), a.beginPath();
    for (let O = 10; O < t - 9; O += 10) {
      let R = O % 50 === 0 ? 5 : 2;
      a.moveTo(O, 0), a.lineTo(O, R), a.moveTo(O, r), a.lineTo(O, r - R);
    }
    for (let O = 10; O < r - 9; O += 10) {
      let R = O % 50 === 0 ? 5 : 2;
      a.moveTo(0, O), a.lineTo(R, O), a.moveTo(t, O), a.lineTo(t - R, O);
    }
    a.strokeStyle = "#bed7bb66", a.lineWidth = 1, a.stroke(), a.textAlign = "center", a.textBaseline = "middle";
    let A = n.find((O) => O.selected)?.label;
    function S(O, R, F, W) {
      return A && Math.abs(O - A.x) < F + A.half && Math.abs(R - A.y) < W + 12 ? false : O > F + 5 && O < t - F - 5 && R > W + 4 && R < r - W - 4 && !n.some((H) => Math.abs(H.x - O) < F + H.size && Math.abs(H.y - R) < W + H.size);
    }
    if (!c && g < 3.6) {
      a.font = "10px monospace", a.fillStyle = "#a5c8bdc4";
      for (let O = -60; O <= 60; O += 30) {
        let R = m(0, O)[1];
        S(t - 22, R, 15, 6) && a.fillText(Math.abs(O) + "°" + (O > 0 ? "N" : O < 0 ? "S" : ""), t - 22, R);
      }
    }
    for (let [O, R] of [[ek, false], [tk, true]]) {
      a.save(), a.font = (R ? "italic " : "600 ") + (c ? 10 : 12) + 'px "Songti SC", SimSun, serif', a.fillStyle = R ? "#a7ccc486" : "#e2ead5db", a.shadowColor = "#173b35", a.shadowBlur = 3;
      for (let [F, W, H] of O) {
        let [D, v] = m(F, W);
        S(D, v, a.measureText(H).width / 2, 8) && a.fillText(H, D, v);
      }
      a.restore();
    }
    let V = c ? 13 : 22, $ = V + 15, N = V + 23;
    if (S($, N, V, V + 10)) {
      a.save(), a.translate($, N), a.strokeStyle = "#ccb981af", a.lineWidth = 0.9, a.fillStyle = "#edd299", a.font = "bold 10px Georgia, serif", a.fillText("N", 0, -V - 9), a.beginPath(), a.arc(0, 0, V * 0.74, 0, Math.PI * 2), a.stroke();
      for (let O = 0; O < 8; O++) {
        let R = O % 2 ? V * 0.6 : V;
        a.beginPath(), a.moveTo(0, -R), a.lineTo(V * 0.12, 0), a.lineTo(0, 0), a.closePath(), a.fill(), a.beginPath(), a.moveTo(0, -R), a.lineTo(-V * 0.12, 0), a.stroke(), a.rotate(Math.PI / 4);
      }
      a.restore();
    }
    a.font = "10px Georgia,serif", a.fillStyle = "#b3cabbc9", a.textAlign = "left", S(46, r - 13, 36, 5) && a.fillText("Natural Earth", 11, r - 13);
  }
  function ik(e, t, r, i) {
    let { x: n, y: o, sx: s, sy: l } = e, c = t < 550 ? 13 : 15, u = [];
    for (let d of yn) {
      let f = i.city === d.id, { lat: y, lon: g } = ll(f ? i.id : d.id), M = Ku(g, y), p = n + M.x * s, m = o + M.y * l;
      if (p < 0 || p > t || m < 0 || m > r) continue;
      let T = { x: vo(p, c, t - c), y: vo(m, c, r - c), members: [d], selected: f, radius: c };
      for (; ; ) {
        let A = u.findIndex((V) => Math.hypot(T.x - V.x, T.y - V.y) < c * 2 + 1);
        if (A < 0) break;
        let S = u.splice(A, 1)[0];
        if (!T.selected) {
          let V = S.selected ? 1 : S.members.length / (S.members.length + T.members.length);
          T.x += (S.x - T.x) * V, T.y += (S.y - T.y) * V;
        }
        T.selected ||= S.selected, T.members.push(...S.members);
      }
      u.push(T);
    }
    return u;
  }
  function nk(e, t, r, i) {
    for (let n of e) n.size = n.members.length > 1 ? n.radius - 1 : n.selected ? 11 : 7;
    for (let n of e) {
      let o = n.selected ? t.name : n.members.length > 1 ? n.members.length + " 城" : n.members[0].name, s = o.length * 6 + 9, l = s + n.size + 5, a = n.size + 16, c = 1 / 0;
      for (let [u, d] of [[0, -a], [0, a], [l, 0], [-l, 0], [l, -a], [-l, -a], [l, a], [-l, a]]) {
        let f = vo(n.x + u, s + 4, r - s - 4), y = vo(n.y + d, 16, i - 16), g = 0;
        for (let M of e) {
          let p = Math.max(0, s + M.size - Math.abs(M.x - f)), m = Math.max(0, 13 + M.size - Math.abs(M.y - y));
          g += p * m * (M === n ? 10 : 1);
        }
        if (g < c && (n.label = { x: f, y, name: o, half: s }, c = g), !g) break;
      }
    }
  }
  var ok = { nyc: "newyorkcity", sg: "singapore", la: "losangeles", rio: "riodejaneiro", delhi: "newdelhi" };
  function $5(e) {
    let t = e.trim().toLowerCase().replace(/[\s·]+/g, "");
    if (!t) return [];
    let r = C5(t), i = new Set(r ? [r.id] : []);
    for (let n of yn) (n.name.includes(t) || n.id.includes(t) || ok[n.id]?.includes(t)) && i.add(n.id);
    for (let n of z5) ((n.name + n.district).includes(t) || n.id === t) && i.add(n.id);
    return [...i];
  }
  function G5({ choose: e, current: t }) {
    let r = (B) => document.getElementById(B), i = r("world9"), n = r("worldMap9"), o = r("worldSea9"), s = r("ports9"), l = r("find9"), a = r("suggest9"), c = r("nearby9"), u = r("worldDistricts9"), d = r("worldZoomIn9"), f = r("worldZoomOut9"), y = r("area9"), g = r("city9"), M = r("district9"), p, m = { x: 0, y: 0, z: 1, sx: 0, sy: 0 }, T = 0, A = 0, S = 0, V = /* @__PURE__ */ new Map(), $ = false, N = null, O = null, R, F = () => {
      S || (S = requestAnimationFrame(H));
    };
    function W(B = false) {
      c.hidden || (c.hidden = true, c.innerHTML = "", B && R?.isConnected && R.focus({ preventScroll: true }));
    }
    function H() {
      if (S && (cancelAnimationFrame(S), S = 0), !p || !T || !A || !n.isConnected) return;
      let B = m.z;
      m.sx = (T - 16) / 360 * B, m.sy = Math.min((A - 12) / 149, (T - 16) / 280) * B;
      let _ = Math.max(0, m.sx * 180 - T / 2 + 8), Q = Math.max(0, m.sy * 74.5 - A / 2 + 6);
      m.x = vo(m.x, T / 2 - _, T / 2 + _), m.y = vo(m.y, A / 2 - Q, A / 2 + Q), f.disabled = B <= 1, d.disabled = B >= 16, n.style.touchAction = B === 1 ? "pan-y" : "none", r("worldScale9").textContent = +B.toFixed(1) + "×";
      let K = ik(m, T, A, p);
      nk(K, p, T, A), rk(o, T, A, m, K);
      let Z = new Map([...s.children].map((P) => [P.dataset.port || P.dataset.cluster, P]));
      for (let P of K) {
        let C = P.members, I = C.length > 1, L = C.map((J) => J.id).join(" "), z = Z.get(L);
        if (!z) {
          z = document.createElement("button"), z.type = "button", z.className = "port9", z.dataset[I ? "cluster" : "port"] = L, z.innerHTML = "<span>" + (I ? C.length : "") + "</span><i></i>";
          let J = C.map((X) => X.name).join("、");
          z.title = J, z.setAttribute("aria-label", I ? "选择城市，" + J : J), s.append(z);
        }
        Z.delete(L), z.setAttribute("aria-pressed", String(P.selected)), z.style.left = P.x + "px", z.style.top = P.y + "px";
        let G = z.lastElementChild;
        G.textContent = P.label.name, G.style.left = P.radius + P.label.x - P.x + "px", G.style.top = P.radius + P.label.y - P.y + "px";
      }
      for (let P of Z.values()) P.remove();
    }
    function D() {
      let B = u.querySelector('[aria-pressed="true"]');
      if (!B) return;
      let _ = B.offsetTop, Q = _ + B.offsetHeight;
      (_ < u.scrollTop || Q > u.scrollTop + u.clientHeight) && (u.scrollTop = _);
    }
    function v() {
      let B = n.clientWidth, _ = n.clientHeight;
      !B || !_ || (l.placeholder = l.clientWidth < 236 ? "搜城市或街区" : "城市或街区，如东京、浅草", (B !== T || _ !== A) && (W(), D(), m.x = T ? m.x * B / T : B / 2, m.y = A ? m.y * _ / A : _ / 2, T = B, A = _), H());
    }
    function b(B, _ = T / 2, Q = A / 2, K = 0, Z = 0) {
      W(), B = vo(B, 1, 16);
      let P = B / m.z;
      m.x = _ + (m.x - _) * P + K, m.y = Q + (m.y - Q) * P + Z, m.z = B, F();
    }
    function k(B) {
      if (!T || !A) return;
      let { lon: _, lat: Q } = ll(p.id), K = Ku(_, Q), Z = m.sx * K.x, P = m.sy * K.y;
      if (B || Z + m.x < 10 || Z + m.x > T - 10 || P + m.y < 10 || P + m.y > A - 10) {
        let C = B ? Math.max(m.z, 4) : m.z;
        m.x = T / 2 - Z * C / m.z, m.y = A / 2 - P * C / m.z, m.z = C;
      }
    }
    function h(B) {
      let _ = dt[B];
      if (!_ || _ === p) return;
      W(), a.hidden = true, p = _;
      let Q = V5.get(_.city);
      y.value = _.area, g.innerHTML = yn.filter((Z) => Z.area === _.area).map((Z) => Sp(Z.id, Z.name)).join(""), g.value = _.city, M.innerHTML = Q.places.map((Z) => Sp(Z, dt[Z].district)).join(""), M.value = _.id, r("worldPlace9").innerHTML = "<div><b>" + _.name + "</b><span>" + _.area + " · " + Q.places.length + " 个街区</span></div><small>" + Jw(ll(_.id)) + "</small>", u.dataset.city !== _.city && (u.dataset.city = _.city, u.innerHTML = Q.places.map((Z) => '<button type="button" data-district-pick="' + Z + '">' + dt[Z].district + "</button>").join(""));
      for (let Z of u.children) Z.setAttribute("aria-pressed", String(Z.dataset.districtPick === _.id));
      D(), k(false), H();
    }
    function x(B) {
      dt[B] && (l.value = "", a.hidden = true, W(), e(B), h(t()));
    }
    function E(B) {
      if (!c.hidden && B === R) {
        W();
        return;
      }
      W(), a.hidden = true;
      let _ = B.dataset.cluster.split(" ").map((I) => V5.get(I));
      _.sort((I, L) => yn.indexOf(I) - yn.indexOf(L)), c.innerHTML = "<div><b>选择城市 · " + _.length + '</b><button aria-label="关闭相邻城市" type="button">' + cl("close") + "</button></div><div>" + _.map((I) => '<button type="button" data-city-pick="' + I.id + '" aria-pressed="' + (p.city === I.id) + '">' + I.name + "</button>").join("") + "</div>", c.hidden = false, R = B, c.style.maxHeight = A - 12 + "px";
      let Q = parseFloat(B.style.left), K = parseFloat(B.style.top), Z = c.offsetWidth, P = c.offsetHeight, C = Q + Z + 27 < T ? Q + 21 : Q - Z - 27 > 0 ? Q - Z - 21 : (T - Z) / 2;
      c.style.left = C + "px", c.style.top = vo(K - P / 2, 6, A - P - 6) + "px", c.querySelector("[data-city-pick]").focus({ preventScroll: true });
    }
    function j() {
      let B = $5(l.value);
      W(), a.hidden = !l.value.trim(), a.innerHTML = B.length ? B.map((_) => {
        let Q = dt[_];
        return '<button type="button" data-result="' + _ + '">' + Q.name + " · " + Q.district + "<small>" + Q.area + "</small></button>";
      }).join("") : '<div role="status">没有找到，请试试中文名或英文城市名。</div>', a.scrollTop = 0;
    }
    function w() {
      let [B] = $5(l.value);
      B ? (x(B), l.blur()) : j();
    }
    y.onchange = () => x(yn.find((B) => B.area === y.value)?.id), g.onchange = () => x(g.value), M.onchange = () => x(M.value), l.oninput = j, l.onfocus = j, l.onkeydown = (B) => {
      B.isComposing || (B.key === "Enter" && (B.preventDefault(), w()), B.key === "ArrowDown" && (B.preventDefault(), a.querySelector("button")?.focus()));
    }, a.onkeydown = (B) => {
      (B.key === "ArrowDown" || B.key === "ArrowUp") && (B.preventDefault(), (B.key === "ArrowDown" ? B.target.nextElementSibling : B.target.previousElementSibling || l)?.focus());
    }, a.onmousedown = (B) => B.preventDefault(), a.onclick = (B) => {
      x(B.target.closest("button")?.dataset.result), l.blur();
    }, l.parentElement.onfocusout = (B) => {
      l.parentElement.contains(B.relatedTarget) || (a.hidden = true);
    }, i.addEventListener("keydown", (B) => {
      B.key === "Escape" && (!c.hidden || !a.hidden) && (B.preventDefault(), B.stopPropagation(), c.hidden ? (l.focus(), a.hidden = true) : W(true));
    }), c.onclick = (B) => {
      let _ = B.target.closest("button");
      if (!_) return;
      let Q = _.dataset.cityPick;
      if (!Q) {
        W(true);
        return;
      }
      x(Q === p.city ? p.id : Q);
    }, u.onclick = (B) => x(B.target.closest("button")?.dataset.districtPick), d.onclick = () => b(m.z * 1.65), f.onclick = () => b(m.z / 1.65), r("worldHome9").onclick = () => b(1), r("worldLocate9").onclick = () => {
      W(), k(true), H();
    }, n.onkeydown = (B) => {
      let _ = { ArrowLeft: [42, 0], ArrowRight: [-42, 0], ArrowUp: [0, 42], ArrowDown: [0, -42] };
      if (Object.hasOwn(_, B.key)) b(m.z, T / 2, A / 2, ..._[B.key]);
      else if (B.key === "+" || B.key === "=") b(m.z * 1.65);
      else if (B.key === "-") b(m.z / 1.65);
      else if (B.key === "Home" || B.key === "0") b(1);
      else return;
      B.preventDefault();
    };
    function Y(B) {
      let _ = n.getBoundingClientRect();
      return { x: B.clientX - _.left, y: B.clientY - _.top };
    }
    function U() {
      let [B, _] = V.values();
      return _ ? { x: (B.x + _.x) / 2, y: (B.y + _.y) / 2, d: Math.hypot(_.x - B.x, _.y - B.y) } : { ...B, d: 0 };
    }
    n.onpointerdown = (B) => {
      B.button === 0 && (V.size ? $ = true : (O = B.target.closest(".port9"), $ = false, O || W()), V.set(B.pointerId, Y(B)), N = U(), n.setPointerCapture(B.pointerId));
    }, n.onpointermove = (B) => {
      if (!V.has(B.pointerId)) return;
      V.set(B.pointerId, Y(B));
      let _ = U(), Q = _.x - N.x, K = _.y - N.y;
      !$ && Math.hypot(Q, K) < 5 || ($ = true, n.classList.add("drag9"), b(m.z * (N.d && _.d ? _.d / N.d : 1), N.x, N.y, Q, K), N = _);
    };
    function q(B) {
      B?.isConnected && (B.dataset.cluster ? E(B) : x(B.dataset.port === p.city ? p.id : B.dataset.port));
    }
    if (n.onpointerup = n.onpointercancel = n.onlostpointercapture = (B) => {
      if (V.delete(B.pointerId)) {
        if (V.size) {
          N = U();
          return;
        }
        n.classList.remove("drag9"), ($ || B.type !== "pointerup") && (O = null);
      }
    }, n.onclick = (B) => {
      let _ = B.detail ? O : B.target.closest(".port9");
      O = null, q(_);
    }, n.ondblclick = (B) => {
      if (!B.target.closest(".port9")) {
        let _ = Y(B);
        b(m.z * 1.8, _.x, _.y);
      }
    }, n.addEventListener("wheel", (B) => {
      if (!B.deltaY || m.z === 1 && B.deltaY > 0 && !B.ctrlKey) return;
      B.preventDefault();
      let _ = Y(B);
      b(m.z * Math.exp(-vo(B.deltaY * (B.deltaMode ? 16 : 1), -180, 180) * 3e-3), _.x, _.y);
    }, { passive: false }), h(t()), v(), typeof ResizeObserver == "function") {
      let B = new ResizeObserver(() => {
        n.isConnected ? v() : B.disconnect();
      });
      B.observe(n);
    }
    return { sync: h, refresh: v };
  }
  var De = "#111e2c", Ap = ["#843e32", "#b85b43", "#e89368", "#ffbf8a", "#ffe0af"], qn = ["#162338", "#243952", "#34597a", "#5c819a", "#a2c1c5"], ze = ["#754332", "#aa6544", "#de975d", "#f9cc83", "#fff1b1"], pt = ["#244259", "#3b6281", "#6897ac", "#add2d6", "#e5ffff"], ul = { sling: ["#123e49", "#146368", "#238f86", "#3bbaab", "#abf6cd"], trail: ["#723b2e", "#a0542a", "#cc732f", "#ee9a3b", "#ffd368"], frame: ["#5f2730", "#8a3334", "#aa3c32", "#c94b3c", "#ff9460"] }, Ju = { shirt: ["#23505b", "#46827e", "#7db5a0", "#c1dfb5", "#fff9cd"], jacket: ["#6a322a", "#a24327", "#d56522", "#f69b39", "#ffde73"], coat: ["#1a344c", "#244c65", "#306d80", "#4b9598", "#9bc7b0"], bo: ["#662b29", "#963831", "#c75234", "#e77443", "#ffb450"], lin: ["#283352", "#445789", "#5d7fb0", "#83b4ce", "#c6ebdb"], ye: ["#23413d", "#40654c", "#668952", "#92b563", "#dce49f"], tao: ["#362b44", "#564060", "#895977", "#b97785", "#f8af98"], yan: ["#3f5a66", "#69878e", "#a5bebd", "#dae4cf", "#fffee1"], xu: ["#5e263a", "#8f3450", "#c04b54", "#ef7566", "#ffbf88"], merchant: ["#4b3150", "#7d4375", "#a7698b", "#db8397", "#efbdab"] }, U5 = ["#261f2d", "#412b33", "#6a3d37", "#9c6146", "#d99459"], Z5 = ["#121527", "#222339", "#35344f", "#5f5b78", "#ba8c7d"], sk = ["#282937", "#494652", "#79727a", "#afa69b", "#e1d1b6"], Op = ["#37414e", "#636c73", "#979a9b", "#cac8b7", "#fff5d1"], Ep = ["#5b6670", "#8c999f", "#bbc6c0", "#e2dfcf", "#fffbe1"], ak = { black: Z5, brown: U5, silver: Op, auburn: ["#401f29", "#6b2c2d", "#a24531", "#d77442", "#ffc072"], gold: ["#623c34", "#a3653b", "#d89342", "#ffca69", "#fff1a7"] }, lk = { warm: Ap, pale: ["#94443f", "#c77463", "#f2ab8c", "#ffcfaa", "#fff0d0"], tan: ["#632d2a", "#93402f", "#bd6647", "#e69560", "#ffbf80"], deep: ["#351d28", "#592733", "#864036", "#b76241", "#ec9560"] }, ck = { jade: ["#123e46", "#13635f", "#198e7d", "#50c1a0", "#b5ecb9"], navy: ["#182840", "#234670", "#356bad", "#699ad5", "#b5ddf3"], brick: Ju.bo, sand: ["#69412e", "#996638", "#c89956", "#efd083", "#fff3be"], plum: ["#3b2547", "#64335b", "#965384", "#c57ca5", "#fec4bb"] }, dk = ["tousled", "sweep", "crop", "bob", "tail", "bun"], dl = (e, t) => Object.hasOwn(e, t) ? e[t] : void 0, Y5 = (e) => e >= 75 ? 4 : e >= 58 ? 3 : e >= 42 ? 2 : e >= 26 ? 1 : 0;
  function Qs(e, t = {}) {
    let r = t.sex ? t.sex === "女" : ["lin", "yan", "xu", "merchant"].includes(e), i = Y5(t.age ?? 30), n = dl(ak, t.hairColor) ?? (i === 4 ? Ep : i === 3 ? Op : i === 2 ? sk : ["xu", "ye", "merchant"].includes(e) || r && e === "bo" ? U5 : Z5), o = dl(lk, t.skinTone) || Ap, s = dl(ck, t.shirtColor), a = (t.body === "coat" || t.body === "jacket" ? null : s) || dl(Ju, t.body) || dl(Ju, e) || Ju.lin, c = dl(ul, t.pack), u = dk.includes(t.hairStyle) ? t.hairStyle : e === "yan" ? "bun" : e === "xu" ? "bob" : e === "ye" ? "crop" : e === "tao" ? "sweep" : r ? "tail" : "tousled";
    return { female: r, age: i, hair: n, top: a, bag: c, style: u, skin: o, lining: s || qn, medic: e === "yan" };
  }
  function wo(e, t = 1, r = 0, i = 0, n = 1) {
    let o = t * n, s = r * t, l = i * t, a = typeof e.bezierCurveTo == "function" && typeof e.stroke == "function", c = a ? null : uk(e, t, r, i, n);
    function u(A, S, V, $ = 1, N = 1) {
      if (!a) return c.r(A, S, V, $, N);
      $ <= 0 || N <= 0 || (e.fillStyle = A, Math.min($, N) < 0.4 || !e.roundRect ? e.fillRect(s + o * S, l + o * V, $ * o, N * o) : (e.beginPath(), e.roundRect(s + o * S, l + o * V, $ * o, N * o, o * Math.min($ * 0.27, N * 0.27, 0.85)), e.fill()));
    }
    function d(A, ...S) {
      if (!a) return c.p(A, ...S);
      let V = S.length;
      e.beginPath(), e.moveTo(s + o * (S[0] + S[V - 2]) * 0.5, l + o * (S[1] + S[V - 1]) * 0.5);
      for (let $ = 0; $ < V; $ += 2) {
        let N = ($ + V - 2) % V, O = ($ + 2) % V, R = S[$], F = S[$ + 1], W = R - S[N], H = F - S[N + 1], D = S[O] - R, v = S[O + 1] - F, b = Math.min(0.36, 1.35 / (Math.abs(W) + Math.abs(H))), k = Math.min(0.36, 1.35 / (Math.abs(D) + Math.abs(v)));
        e.lineTo(s + o * (R - W * b), l + o * (F - H * b)), e.quadraticCurveTo(s + o * R, l + o * F, s + o * (R + D * k), l + o * (F + v * k));
      }
      e.closePath(), e.fillStyle = A, e.fill();
    }
    function f(A, S) {
      e.lineWidth = S * o, e.strokeStyle = A, e.lineCap = "round", e.lineJoin = "round", e.stroke();
    }
    function y(A, S, V, $, N, O = 1) {
      if (!a) return c.l(A, S, V, $, N, O);
      e.beginPath(), e.moveTo(s + o * S, l + o * V), e.lineTo(s + o * $, l + o * N), f(A, O);
    }
    function g(A, S, V, $, N = $) {
      if (!a) return c.p(A, S - $, V, S - $ * 0.7, V - N * 0.7, S, V - N, S + $ * 0.7, V - N * 0.7, S + $, V, S + $ * 0.7, V + N * 0.7, S, V + N, S - $ * 0.7, V + N * 0.7);
      e.beginPath(), e.ellipse(s + o * S, l + o * V, $ * o, N * o, 0, 0, Math.PI * 2), e.fillStyle = A, e.fill();
    }
    function M(A, S, V, $, N) {
      if (a) {
        e.beginPath(), e.moveTo(s + o * V, l + o * $);
        for (let R = 0; R < N.length; R += 6) e.bezierCurveTo(s + o * N[R], l + o * N[R + 1], s + o * N[R + 2], l + o * N[R + 3], s + o * N[R + 4], l + o * N[R + 5]);
        S ? f(A, S) : (e.closePath(), e.fillStyle = A, e.fill());
        return;
      }
      let O = [V, $];
      for (let R = 0; R < N.length; R += 6) {
        for (let F = 1; F <= 4; F++) {
          let W = F * 0.25, H = 1 - W, D = H ** 3, v = 3 * H * H * W, b = 3 * H * W * W, k = W * W * W, h = D * V + v * N[R] + b * N[R + 2] + k * N[R + 4], x = D * $ + v * N[R + 1] + b * N[R + 3] + k * N[R + 5];
          S && c.l(A, O.at(-2), O.at(-1), h, x, S), O.push(h, x);
        }
        V = N[R + 4], $ = N[R + 5];
      }
      S || c.p(A, ...O);
    }
    function p(A, S, V, ...$) {
      M(A, 0, S, V, $);
    }
    function m(A, S, V, $, ...N) {
      M(A, S, V, $, N);
    }
    function T(A, S, V, $, ...N) {
      if (!a) return N[N.length >> 1];
      let O = e.createLinearGradient?.(s + o * A, l + o * S, s + o * V, l + o * $);
      return O?.addColorStop ? (N.forEach((R, F) => O.addColorStop(F / (N.length - 1), R)), O) : N[N.length >> 1];
    }
    return { r: u, p: d, l: y, e: g, b: p, a: m, g: T };
  }
  function uk(e, t = 1, r = 0, i = 0, n = 1) {
    let o = t * n, s = (d) => Math.round(r * t + o * d), l = (d) => Math.round(i * t + o * d);
    function a(d, f, y, g = 1, M = 1) {
      let p = s(f), m = l(y), T = s(f + g) - p, A = l(y + M) - m;
      T > 0 && A > 0 && (e.fillStyle = d, e.fillRect(p, m, T, A));
    }
    function c(d, ...f) {
      let y = [], g = f.length, M = 1 / 0, p = -1 / 0;
      for (let m = 0; m < g; m += 2) f[m] = s(f[m]), f[m + 1] = l(f[m + 1]), M = Math.min(M, f[m + 1]), p = Math.max(p, f[m + 1]);
      e.fillStyle = d;
      for (let m = M; m < p; m++) {
        y.length = 0;
        for (let T = 0, A = g - 2; T < g; A = T, T += 2) {
          let S = f[A + 1], V = f[T + 1];
          S <= m != V <= m && y.push(Math.round(f[A] + (f[T] - f[A]) * (m + 0.5 - S) / (V - S)));
        }
        y.sort((T, A) => T - A);
        for (let T = 1; T < y.length; T += 2) y[T] > y[T - 1] && e.fillRect(y[T - 1], m, y[T] - y[T - 1], 1);
      }
    }
    function u(d, f, y, g, M, p = 1) {
      let m = Math.max(1, Math.ceil(Math.max(Math.abs(f - g), Math.abs(y - M)) * o)), T = (Math.round(o * p) >> 1) / o;
      for (let A = 0; A <= m; A++) a(d, f + (g - f) * A / m - T, y + (M - y) * A / m - T, p, p);
    }
    return { r: a, p: c, l: u };
  }
  function fl(e, t, r, i, n, o, s, { hurt: l = false, sway: a = 0, zombie: c = false, sleep: u = false } = {}) {
    let { p: d, l: f, r: y, e: g, b: M, a: p, g: m } = wo(e, t, r - 16 * n, i - 31 * n, n), { hair: T, skin: A, age: S, style: V, female: $, medic: N } = o, O = s === 0, R = s === 2, F = s >= 3, W = s === 4, H = O || W ? 0 : R ? 7 : 4, D = N && !c, v = V === "bob", b = V === "crop", k = V === "bun" || V === "tail", h = m(6, 5, 19, 23, T[2], T[1], T[0]);
    function x(w) {
      if (V === "bun") {
        g(De, w, 7, 7, 6.4), g(h, w, 7, 6, 5.5), p(T[2], 1.4, w - 5, 9, w - 5, 4, w + 2, 1, w + 4, 6), p(T[3], 0.8, w - 5, 8, w - 5, 5, w, 2, w + 2, 4), p(T[3], 0.75, w - 3, 11, w - 2, 6, w + 5, 4, w + 4, 6), f("#cf4934", w - 3, 12, w + 6, 6, 1.8), f(ze[4], w + 1, 9, w + 5.7, 6, 0.7);
        return;
      }
      let Y = w + a;
      M(De, w + 1, 11, w - 14, 12, Y - 4, 31, Y - 11, 36, Y - 9, 37, Y - 6, 36, Y - 4, 34, Y - 5, 37, Y - 5, 39, Y - 9, 41, Y + 2, 41, Y + 4, 30, w + 5, 16, w + 4, 12, w + 3, 11, w + 1, 11), M(h, w + 2, 12, w - 12, 13, Y - 4, 30, Y - 9, 35, Y - 4, 34, Y - 4, 28, Y - 2, 26, Y - 1, 32, Y - 4, 37, Y - 6, 40, Y + 1, 38, Y + 3, 30, w + 4, 16, w + 4, 14, w + 3, 12, w + 2, 12), p(T[2], 1.8, w, 15, w - 8, 17, Y - 3, 27, Y - 7, 33), p(T[3], 0.7, w - 2, 16, w - 5, 18, w - 5, 22, Y - 5, 24), p(T[2], 0.7, w + 2, 21, w + 1, 27, Y + 1, 33, Y - 3, 37), p("#d35331", 3, w - 5, 14, w - 1, 13, w + 1, 14, w + 3, 16), f(ze[3], w - 4, 13, w - 0.5, 13.8, 0.9);
    }
    if (!F && k && x(V === "bun" ? R ? 4 : O ? 10 : 6 : R ? 1 : O ? 4 : 2), v && (M(De, 2, 15, 1, 23, 3, 26, 0, 31, 11, 35, 23, 34, 32, 30, 27, 25, 33, 15, 26, 8, 17, 4, 7, 3, 2, 15), M(h, 3, 16, 3, 23, 4, 27, 2, 30, 11, 33, 20, 33, 30, 29, 27, 25, 32, 15, 26, 9, 16, 6, 7, 5, 3, 16)), !F) {
      let Q = function(K, Z, P) {
        let C = K + Z, I = K + Z * 0.5 + (O ? 0 : P ? 0.1 : 0.45);
        if (g(A[2] + "b5", K + Z * 0.5, 18.5, Z * 0.67, 2.5), c) {
          g(De, I, 19, Z * 0.7, 2.9), g("#ded76a", I, 19, Z * 0.36, 1.35), g("#ffffc8", I - 0.5, 18.8, 0.8, 0.7);
          return;
        }
        if (!u) {
          let z = P ? 1 : -1;
          p(T[0], $ ? 0.95 : 1.28, K - 0.3, 14.8 + z * 0.65, K + Z * 0.32, 13.8, K + Z * 0.6, 14.8, C + 0.1, 14.8 - z * 0.65);
        }
        if (u || l) {
          p(De, 0.98, K, 18.2, K + Z * 0.35, 20.4, K + Z * 0.75, 19.8, C, 18.3), p(A[4], 0.45, K + 0.7, 20, K + 2, 21, C - 1, 20.8, C, 20.1);
          return;
        }
        M("#fff6e4", K, 18.8, K + Z * 0.18, 16.5, K + Z * 0.74, 16.1, C, 18.2, C - 0.35, 21.6, K + 0.45, 21.8, K, 18.8);
        let L = Z > 5 ? 1.93 : 1.55;
        g("#302331", I, 18.75, L, 2.02), g($ ? "#558783" : "#97573e", I, 19.15, L * 0.85, 1.38), g(De, I, 18.5, L * 0.73, 1.44), p(De, $ ? 1.12 : 0.84, K - 0.25, 18.3, K + Z * 0.25, 16.1, K + Z * 0.78, 16.35, C + 0.15, 18), g("#fffcec", I - 0.63, 17.95, 0.63, 0.66), g("#f4daae", I + 0.73, 19.72, 0.29, 0.3), $ && p(De, 0.78, P ? C - 0.5 : K + 0.5, 17.9, P ? C + 0.1 : K - 0.1, 18, P ? C + 0.7 : K - 0.7, 17.4, P ? C + 1 : K - 1, 16.8), p(A[1], 0.45, K + 0.25, 20.2, K + 1, 21, K + Z * 0.7, 21.2, C - 0.5, 20.3), g(A[4] + "99", K + Z * 0.45, 21.6, Z * 0.33, 0.5), S || (g("#e4796160", K + Z * 0.38, 22.4, 2.55, 1.4), g(A[1], K + 0.4, 22, 0.36), g(A[1], K + 1.5, 22.45, 0.36), g(A[1], K + 2.6, 22, 0.3)), S >= 2 && p(A[1], 0.5, K - 0.6, 20, K, 21.6, K + 1, 22, K + 2.5, 22), S >= 3 && f(A[1], K - 0.2, 19.8, K - 1.4, 20.8, 0.55), S >= 4 && f(A[1], K, 22.8, K + 2.5, 23.3, 0.5);
      }, w = O ? 16 : R ? 23 : 20, Y = O ? 27.3 : 28.7, U = R ? [28.5, 16, 27, 18, 31.5, 21.7, 31.5, 22.8, 29.3, 22.5, 29, 23.4, 28.5, 26.4, 28, 30.8, 23.7, 30.8] : [Y, 16, Y, 21, Y - 0.8, 23.6, Y - 2, 27.1, w + 3, 30.7, w + 0.8, 31];
      M(De, Y, 12, ...U, w - 3, 31.8, 7, 27, 5, 22, 0, 8, 13, 2, Y, 12);
      let q = m(7 + H, 11, 23 + H * 0.4, 24, A[1], A[2], A[3], A[2]);
      M(q, Y - 0.9, 12, ...R ? [27, 17, 27, 19, 30.3, 21.6, 29, 22.4, 28, 22, 28, 23.2, 27.9, 26, 27, 30.2, 23, 30] : [Y - 0.4, 17, Y - 0.7, 22, Y - 2, 24, Y - 3, 26.8, w + 2.3, 29.8, w + 0.5, 30], w - 3, 30.8, 8, 26, 6.3, 21, 2, 8, 13, 5, Y - 0.9, 12), M(m(13, 11, 19, 29, A[2], A[3], A[3], A[2]), 8 + H, 14, 12 + H, 9, 20 + H * 0.55, 9, Y - 1.4, 14, Y - 1, 17, Y - 2, 20, Y - 2.4, 24, Y - 4, 27, w + 1, 29, w, 29.4, w - 4, 29, 8 + H, 25, 8 + H, 22);
      let B = O ? 16 : R ? 28 : 21, _ = R ? 25.4 : w;
      if (!c && !$ && S > 0) {
        let K = S > 1 ? T[1] : A[1];
        M(K + "9e", 6 + H, 20, 10 + H, 24, w - 4, 28, w, 28.3, w + 4, 28.5, Y - 3, 26, Y - 1.7, 25, Y - 4, 30, w + 1, 31, w - 0.5, 30.5, 10 + H, 28, 9 + H, 27, 6 + H, 20), p(S > 1 ? T[3] : A[2], 0.5, w - 4, 28.1, w - 3, 29, w - 1, 29.3, w, 29);
      }
      if (R || (p(A[2], 0.8, B - 0.7, 19, B - 0.5, 20.5, B + 0.4, 21.5, B + 0.9, 22.1), p(A[1], 0.7, B - 0.8, 22.6, B, 23.3, B + 1.1, 22.7, B + 1.3, 22.4), g(A[4], B + 0.1, 21.8, 1, 0.5)), c) g(De, _, 25.6, 3.4, 1.45), f(A[3], _ - 1, 25, _ + 0.5, 25, 0.75);
      else {
        let K = R ? 1.7 : 2.8;
        p($ ? "#a34547" : A[0], $ ? 1 : 0.8, _ - K, 25, _ - 1, 25.8, _ + 0.6, 25.9, _ + K, 24.8), p(A[4], 0.55, _ - 1, 26.6, _ - 0.6, 26.8, _ + 0.8, 26.8, _ + 1, 26.5), g(A[1], _ - K, 25, 0.4, 0.4);
      }
      O ? (Q(7.6, 5.8, false), Q(18.6, 5.8, true)) : R ? Q(21, 5, false) : (Q(11.6, 6.25, false), Q(22.8, 4.2, true));
    }
    F ? (g(De, 15.5, 16, 14, 14.6), g(h, 15.5, 15.5, 13, 13.8), M(T[1], 3, 12, 3, 18, 11, 24, 16, 27, 17, 23, 22, 28, 27, 19, 23, 23, 18, 18, 12, 19), p(T[2], 1.35, 5, 16, 6, 20, 9, 22, 13, 23), p(T[2], 0.85, 19, 23, 23, 22, 25, 18, 26, 16), s === 3 && M(A[2], 27, 16, 31, 18, 29, 25, 23.5, 27.2, 25, 22, 24, 19, 27, 16)) : (M(De, 1.8, 12, 1, 21, 4, 24, 5 + H * 0.3, 26, 8 + H, 23, 6 + H, 17, 11 + H, 10, 8 + H, 7, 4, 4, 1.8, 12), M(h, 3, 12, 2, 19, 4, 22, 5 + H * 0.3, 24.5, 6 + H, 21, 5 + H, 16, 10 + H, 10, 8 + H, 7, 4, 8, 3, 12), R || p(T[0], 1.3, 26, 11, 27.5, 11, 28.5, 15, 27, 18));
    function E(w) {
      g(De, w, 20.8, 2.55, 3.53), g(A[2], w + 0.2, 20.7, 2, 2.78), p(A[1], 0.9, w - 1.2, 20.2, w - 0.8, 18, w + 1.5, 19, w + 0.6, 22.2), p(A[4], 0.62, w - 1.5, 19.3, w - 0.6, 17.7, w + 0.6, 18, w + 1, 19), $ && !c && (g(De, w + 0.3, 23.9, 1, 1.23), g(ze[3], w + 0.3, 23.9, 0.73, 1), g(ze[4], w + 0.1, 23.5, 0.52));
    }
    if ((!F || W) && E(4.8 + H), (O || W) && E(27), s === 3 && E(22), v) if (F) {
      M(h, 2, 13, 4, 23, 2, 27, 1, 30, 10, 33, 19, 31, 27, 30, 25, 22, 29, 17, 26, 10);
      for (let w = 0; w < 4; w++) p(T[2], 1, 6 + w * 5, 14, 7 + w * 5, 19, 9 + w * 4, 25, 6 + w * 6, 29);
    } else {
      let w = 6 + H;
      M(De, 2, 11, 1, 20, 4, 25, 1, 30, 4, 31, 8, 30, w + 3, 28, w - 1, 26, w, 19, w + 4, 11), M(h, 3, 11, 2, 20, 5, 25, 2.5, 29.5, 5, 30, 8, 29, w + 1, 28, w - 1, 25, w - 1, 18, w + 2, 11), p(T[3], 0.9, 4.5, 12, 4, 16, 6, 23, 5, 27), p(T[2], 0.7, w, 14, w - 2, 17, w - 3, 22, w - 2, 25), O && M(h, 25, 9, 30, 12, 30, 23, 30, 29, 27, 30, 26, 30, 24, 31, 27, 25, 27, 15, 25, 9);
    }
    else if (b) for (let w = 0; w < 3; w++) f(T[2], 4, 14 + w * 1.7, 6 + H, 12 + w * 1.7, 0.75);
    if (S >= 2) {
      let w = s === 3 ? 22 : 5 + H;
      p(S > 2 ? Ep[3] : T[3], 1, w - 1, 17, w - 2, 15, w + 1, 13, w + 2, 11), S > 2 && f(Op[3], w, 17, w + 2, 14, 0.9), S > 3 && f(Ep[4], w + 1, 17, w + 2, 14, 0.9);
    }
    let j = b ? 2.5 : 0;
    if (M(De, 1.8, 16, 0, 5 + j, 8, 1 + j, 17, 1.8 + j, 27, 2.5 + j, 30, 10 + j, 29.4, 15, 24, 12, 22, 14, 19, 11.7, 14, 14, 10, 11.7, 6, 16, 6, 13, 4, 19, 3, 19), M(h, 2.8, 15, 1, 8 + j, 9, 2 + j, 16, 3 + j, 24, 3 + j, 28, 9 + j, 28.4, 13, 22, 11, 21, 12, 19, 10.5, 13, 14, 9, 10, 5, 15, 5, 13, 3, 17, 3, 17), p(T[2], 2.6, 4, 12 + j, 8, 4 + j, 18, 2 + j, 25, 8 + j), p(T[3], 1.3, 5, 11 + j, 9, 5 + j, 15, 4 + j, 19, 5 + j), p(T[4], 0.53, 7, 9 + j, 9, 7 + j, 12, 6 + j, 14, 6 + j), V === "tousled") M(De, 1, 13, 3, 8, 7, 7, 7.2, 3.5, 9, 5, 12, 3, 11, 1, 16, 5, 20, 1, 27, 1, 25, 4, 27, 6, 31, 5, 28, 8, 31, 10, 32, 13, 28, 12, 24, 10, 24, 14.2, 22, 12, 21, 11, 20, 12, 17, 12, 17, 15, 14, 15, 15, 11, 11, 12, 7, 16, 9, 14, 6, 12, 3, 17), M(h, 3, 12, 5, 9, 8, 8, 8, 5, 11, 7, 14, 4, 14, 3, 18, 5, 22, 2, 25, 2.5, 23, 5, 25, 7, 29, 6.8, 26, 8, 30, 9, 30, 11, 27, 11, 24, 8, 23, 12, 21, 10, 20, 11, 16, 13, 16, 9, 12, 11, 9, 14, 10, 10, 6, 12, 4, 15), p(T[2], 2.2, 5, 11, 10, 4, 15, 9, 24, 3), p(T[2], 1.2, 13, 12, 17, 8, 22, 8, 25, 6), p(T[3], 1.2, 6.5, 10, 11, 5, 15, 9, 22, 4.8), p(T[4], 0.65, 8.5, 8.6, 10, 7.4, 12, 7.4, 13, 7.5), p(T[2], 0.8, 20, 11, 22, 8, 26, 8, 28, 9);
    else if (V === "sweep") M(De, 4, 11, 13, -6, 25, 8, 31, 3, 31, 10, 25, 15, 19, 13, 13, 11, 12, 10, 6, 15), M(h, 5, 11, 14, -3, 24, 9, 30, 5, 28, 11, 24, 14, 19, 12, 13, 10, 12, 9, 6, 14), p(T[2], 2, 7, 8, 15, 0, 20, 11, 28, 7), p(T[3], 1.1, 8, 7, 14, 1, 22, 10, 26, 8), p(T[4], 0.45, 10, 6, 13, 4, 16, 5, 18, 6), p(T[2], 0.75, 14, 9, 17, 9, 22, 13, 25, 11);
    else if (v && !F) M(h, 5 + H, 12, 10 + H, 4, 24, 4, 27, 14, 25, 15, 22, 13, 21, 11, 20.5, 15, 14 + H, 14, 12 + H, 13, 11 + H, 15, 10 + H, 15, 7 + H, 16), p(T[2], 0.9, 14 + H, 8, 12 + H, 10, 13 + H, 12, 11 + H, 14), p(T[2], 1, 21, 8, 23, 8, 23, 12, 24, 13);
    else if (k && !F) {
      let w = 7 + H;
      M(T[0], w - 3, 11, w, 10, w + 7, 6, w + 10, 7, w + 8, 11, w - 0.5, 14, w, 21, w - 2, 18, w - 1, 15, w - 3, 11), p(T[2], 2, w - 2, 15, w, 11, w + 5, 12, w + 8, 6), p(T[3], 0.8, w - 1, 14, w + 1, 11, w + 4, 11, w + 7, 7), p(T[2], 1.3, 19, 7, 21, 10, 25, 9, 27, 12), p(T[3], 0.65, 14, 4, 21, 3, 22, 7, 25, 8);
    }
    F && k && x(W ? 16 : 7), D && (d(De, 4, 9, 7, 3, 22, 2, 27, 5, 29, 10), d("#fff6d8", 6, 8, 8, 4, 22, 3, 26, 6, 27, 9), F || (y("#bc392b", 16 + H * 0.5, 3, 2, 6), y("#bc392b", 14 + H * 0.5, 5, 6, 2))), c && (d(A[1], 9, 7, 14, 5, 20, 7, 16, 9, 17, 12, 11, 10), f(A[2], 10, 8, 14, 6, 2), g(A[0], 11, 10, 1.8, 0.8));
  }
  function fk({ p: e, l: t, r }, i, n) {
    let o = i === "frame", s = o ? 24 : 27, l = o ? 16 : 19;
    if (o && (r(De, 16, 20, 4, 36), r(pt[2], 17, 21, 2, 34), r(pt[4], 17, 22, 1, 29), r(De, 15, 52, 16, 4), r(pt[2], 16, 53, 12, 2)), e(De, l, s + 3, l + 4, s, 36, s, 36, 49, 27, 54, l + 3, 52, l, 49), r(n[1], l + 1, s + 4, 14, 48 - s), r(n[2], l + 2, s + 3, 10, 46 - s), r(n[3], l + 2, s + 3, 6, 43 - s), r(n[4], l + 1, s + 5, 2, 7), r(De, l, s + 9, 12, 3), r(ze[2], l + 2, s + 9, 4, 2), r(De, l - 2, 40, 9, 10), r(n[2], l - 1, 41, 7, 8), r(n[3], l, 42, 4, 6), r(n[4], l - 1, 41, 6, 1), r(De, l + 4, 41, 1, 6), o) {
      let a = ul.sling;
      e(De, 12, 22, 13, 18, 16, 16, 32, 16, 35, 19, 35, 26, 16, 28, 13, 26), r(a[1], 16, 17, 15, 9), r(a[3], 16, 18, 15, 6), r("#89d0bb", 15, 18, 16, 4), r(a[4], 16, 18, 15), r(a[1], 14, 20, 6, 5), r(a[4], 14, 20, 5, 4), r(a[2], 15, 21, 3, 3), r(a[4], 16, 22), r(De, 23, 17, 3, 9), r(ze[2], 24, 18, 1, 6);
    } else r(De, 15, 34, 6, 10), r(De, 16, 32, 4, 4), r(pt[3], 17, 33, 2, 2), r("#268789", 16, 35, 4, 8), r("#91e3cd", 16, 35, 3), r("#5ccec2", 16, 36, 1, 6), r(n[1], 15, 40, 7, 2), r(n[4], 16, 40, 5);
  }
  function pk({ p: e, l: t, r, b: i, a: n, g: o }, s) {
    let l = qn;
    i(De, 39, 48, 44, 47, 49, 47, 53, 48, 55, 55, 55.7, 65, 58, 69, 58.6, 74, 57, 75, 58.5, 78, 60, 83, 59, 87, 61, 93, 58, 94, 51, 94, 48, 94, 47, 86, 45, 80, 44, 72, 43, 68, 40, 61, 39, 58), e(l[1], 41, 50, 52, 50, 56, 68, 55, 74, 59, 92, 50, 92, 46, 71), e(o(46, 68, 55, 66, l[1], l[2], l[2], l[3]), 44, 53, 52, 53, 56, 70, 52, 69, 55, 73, 52, 73, 57, 89, 53, 90, 48, 72), e(l[3], 49, 57, 52, 58, 55, 69, 52, 67), t(l[3], 51, 74, 54, 81), t(l[0], 47, 66, 52, 70, 2), r(l[4], 52, 69, 3), r(l[3], 51, 72, 3), i(De, 30, 48, 35, 47, 44, 47, 48, 48, 47, 57, 45, 65, 42, 72, 43, 77, 42, 82, 40, 95, 38, 96, 29, 96, 26, 95, 28, 86, 26, 79, 27, 73, 28, 68, 27, 57, 30, 48), e(l[1], 31, 49, 46, 50, 45, 60, 40, 71, 41, 76, 38, 94, 28, 94, 30, 76, 29, 73), e(o(29, 68, 39, 70, l[2], l[3], l[2], l[1]), 31, 54, 44, 54, 40, 62, 37, 72, 40, 74, 34, 75, 38, 79, 34, 92, 28, 92, 31, 77, 29, 71), e(l[3], 31, 56, 38, 57, 37, 65, 32, 71, 37, 72, 32, 74, 29, 72), e(l[3], 31, 76, 34, 79, 31, 91, 28, 91), n(l[0], 1, 37, 71, 38, 71, 39, 70, 41, 69), n(l[0], 1, 35, 75, 36, 74, 37, 76, 40, 75), n(l[4], 0.85, 30, 71, 31, 70, 34, 72, 35, 72), n(l[3], 0.75, 39, 61, 38, 65, 35, 67, 34, 69), n(l[4], 0.48, 32, 77, 30, 81, 31, 81, 30, 84), r(l[0], 29, 60, 10, 8), r(l[2], 30, 61, 8, 6), r(l[3], 30, 61, 8, 2), r(l[4], 30, 61, 4), r(l[0], 34, 62), e(l[1], 30, 63, 38, 63, 34, 65), t(l[4], 30, 61, 35, 61, 0.5), r(ze[3], 33.5, 63, 1, 1), t(l[1], 31, 66, 37, 66, 0.5), t(l[0], 39, 58, 43, 56, 0.75), t(l[3], 45, 57, 49, 60, 0.5), t(l[1], 49, 61, 53, 63, 0.75), t(l[3], 36, 77, 39, 76, 0.5), t(l[0], 32, 81, 36, 83, 0.75), t(l[1], 28, 86, 35, 87), t(l[2], 29, 87, 32, 88, 0.75);
    for (let [a, c] of [[28, 94], [49, 91]]) {
      let u = s ? ze : pt;
      if (s) {
        r(De, a - 2, c - 11, 14, 12), r(ze[0], a - 1, c - 10, 12, 10), r(ze[1], a, c - 9, 7, 8), r(ze[2], a + 1, c - 8, 3, 7), r(ze[3], a - 1, c - 10, 12, 2), r(ze[4], a, c - 10, 5);
        for (let d of [-7, -5, -3]) r(ze[0], a + 4.5, c + d, 6, 1.5), t(ze[3], a + 5, c + d, a + 9, c + d + 1, 0.5), t(ze[4], a + 9, c + d, a + 5, c + d + 1, 0.5);
      } else r(De, a - 1, c - 4, 13, 4), r(l[3], a, c - 3, 11, 2), r(l[4], a, c - 3, 5);
      i(De, a - 2, c, a - 1, c - 2, a + 8, c - 4, a + 10, c - 1, a + 12, c + 1, a + 17, c, a + 17, c + 5, a + 16, c + 7, a + 4, c + 6, a - 2, c + 6, a - 3, c + 5, a - 3, c + 2, a - 2, c), i(o(a, c, a + 13, c + 2, u[1], u[0], u[2]), a - 1, c, a + 2, c - 2, a + 8, c - 2, a + 9, c, a + 11, c + 2, a + 16, c + 1, a + 16, c + 5, a + 11, c + 5.5, a + 5, c + 5, a - 1, c + 5), r(u[1], a + 1, c, 7, 4), r(u[2], a + 2, c, 3, 3), r(u[3], a + 9, c + 2, 5), r(u[4], a + 7, c, 3), r(u[4], a + 5, c + 1, 3), r(s ? u[2] : "#eff2d9", a - 1, c + 4, 16), r(u[3], a + 1, c + 3, 3), t(u[0], a + 4, c + 3, a + 6, c + 1, 0.5), t(u[3], a, c, a, c + 3, 0.5), t(u[2], a + 10, c + 1, a + 14, c + 3, 0.5), r(u[4], a + 10, c + 2, 2, 0.5);
      for (let d of [1, 4, 10, 13]) r(u[0], a + d, c + 4.5, 0.75, 0.5);
    }
  }
  function hk({ p: e, l: t, r, b: i, a: n, g: o }, s, { top: l, bag: a, female: c, skin: u, lining: d, medic: f }) {
    let y = s.body === "coat", g = s.body === "jacket", M = s.body === "shirt", p = c ? 2 : 0, m = y ? 60 : g ? 54 : 51;
    if (i(De, 37, 20, 37, 25, 38, 24, 34, 28, 36, 30, 42, 33, 49, 31, 50, 27, 47, 26, 47, 21), i(o(41, 23, 41, 32, u[0], u[1], u[2]), 38, 21, 38, 25, 38, 25, 36, 27, 38, 30, 42, 31, 48, 30, 47, 28, 46, 26, 46, 21), e(De, 33, 26, 37, 24, 43, 29, 48, 26, 55, 28, 57, 36, 54 - p, 45, 56, m, 48, m + 1, 45, m - 1, 43, m + 2, 28, m + 2, 30 + p, 43, 27, 31), e(l[1], 31, 29, 37, 26, 44, 31, 49, 28, 54, 29, 56, 36, 53 - p, 45, 55, m - 1, 47, m, 44, m - 2, 42, m + 1, 29, m + 1, 31 + p, 44), e(o(32, 35, 54, 38, l[1], l[2], l[3], l[2], l[1]), 32, 30, 37, 27, 44, 31, 49, 29, 52, 29, 54, 37, 50, 44, 52, m - 2, 46, m - 1, 44, m - 3, 42, m, 32, m, 35, 43), i(l[3] + "a0", 35, 29, 37, 30, 43, 33, 50, 30, 55, 36, 55, 39, 50, 39, 44, 40, 34, 43, 35, 29), i(l[3], 37, 40, 38, 42, 40, 42, 43, 42, 37, 43, 34, 45, 43, 45, 40, 45, 35, 48, 33, 49, 35, 45, 35, 41, 37, 40), t(l[0], 35, 46, 38, 44), t(l[4], 38, 42, 42, 41), !y && !g) {
      if (t(l[0], 36, 26, 43, 31, 2), t(l[0], 43, 31, 48, 27, 2), t(l[4], 35, 27, 43, 32), t(l[4], 44, 32, 49, 28), M) {
        t(l[0], 44, 31, 45, 51), t(l[4], 43, 32, 44, 50);
        for (let T = 35; T < 50; T += 5) r(l[0], 43, T);
        e(l[4], 34, 27, 37, 25, 44, 31, 39, 35), e(l[4], 44, 31, 48, 27, 51, 28, 48, 34), r(l[0], 46, 36, 6, 5), r(l[2], 47, 37, 4, 3), r(l[4], 46, 36, 6);
      } else f ? (r("#cf4837", 47, 34, 2, 6), r("#cf4837", 45, 36, 6, 2)) : (e(l[1], 38, 40, 45, 33, 51, 40), e(l[4], 38.5, 39.5, 44.5, 33, 44.5, 39.5), e(l[2], 45.5, 34, 50, 39.5, 45.5, 39.5), e(l[0], 37, 40.5, 51, 40.5, 48, 43, 40, 43), t(l[4], 39, 43, 44, 43.5, 0.75), t(l[4], 45, 43.5, 49, 43, 0.75), n(l[1], 0.92, 34, 49, 36, 47, 40, 46, 44, 46), n(l[3], 0.75, 47, 46, 49, 46, 51, 49, 52, 48));
      t(l[0], 32, 50, 52, 49.5, 0.75), t(l[3], 34, 49.5, 42, 49.5, 0.5), r(De, 30, 51, 24, 4.5), r(ze[0], 31, 51.5, 22, 3), r(ze[1], 32, 51.5, 17, 2);
      for (let T of [37, 49]) r(qn[0], T, 51, 2, 4), r(qn[2], T + 0.5, 51, 1, 3.5);
      r(De, 41, 50.5, 7, 5), r(ze[3], 41.5, 51, 6, 4), r(ze[0], 42.5, 52, 4, 2), r(ze[4], 41.5, 51, 4, 0.5), r(ze[2], 43.5, 52.5, 3, 0.5), a || (r(De, 29, 50, 8, 8), r(ze[0], 30, 51, 6, 6), r(ze[1], 30, 51, 6, 2), r(ze[2], 30, 51, 5, 0.75), r(ze[3], 32, 53, 2, 1.5), r(ze[4], 32, 53, 1, 0.5));
    } else {
      e(d[0], 37, 27, 44, 29, 48, 27, 46, 48, 45, 54, 41, 54), e(d[2], 39, 29, 44, 31, 47, 29, 44, 46), t(l[0], 38, 30, 42, m, 2), t(l[4], 37, 31, 41, m - 1), t(l[0], 48, 30, 46, m, 2), t(l[3], 49, 31, 47, m - 2);
      let T = y ? ze : l;
      e(T[1], 33, 24, 37, 24, 43, 34, 34, 31), e(T[3], 33, 25, 37, 24, 41, 32, 33, 29), e(T[3], 49, 25, 53, 29, 46, 34), t(T[4], 34, 25, 40, 31), t(T[4], 49, 26, 47, 31), r(l[0], 34, 36, 7, 6), r(l[2], 35, 37, 5, 4), r(l[4], 34, 36, 7), r(ze[4], 37, 38);
      for (let A = 39; A < m - 2; A += 5) r(ze[4], 46, A, 2, 1);
      t(l[0], 34, 50, 38, 46, 2), t(l[3], 34, 49, 38, 45), t(l[0], 50, 46, 53, 49), y && (r(ze[2], 30, 58, 11, 2), r(ze[3], 31, 58, 7), r(ze[2], 48, 57, 7, 2), r(l[1], 30, 54, 11), r(l[1], 48, 53, 6));
    }
    if (a) if (s.pack === "sling") t(De, 51, 29, 30, 51, 5), t(ze[1], 51, 29, 30, 51, 3), t(ze[3], 52, 29, 31, 51), r(ze[4], 43, 35, 4, 3), r(ze[0], 44, 36, 2), e(De, 26, 46, 38, 48, 37, 60, 23, 58), e(a[2], 27, 47, 37, 49, 36, 59, 25, 57), e(a[3], 27, 47, 37, 49, 36, 53, 26, 51), t(a[4], 27, 47, 36, 49), r(De, 30, 51, 4, 5), r(ze[1], 31, 51, 2, 4), r(ze[4], 31, 53, 2);
    else for (let [T, A] of [[32, 36], [51, 53]]) t(De, T, 28, A, 43, 5), t(a[1], T, 28, A, 43, 3), t(a[3], T - 1, 28, A - 1, 42), r(De, A - 3, 36, 5, 4), r(pt[3], A - 2, 37, 3, 2), r(De, A - 1, 38);
  }
  function K5({ p: e, l: t, r, b: i, a: n, g: o }, s, l, { top: a, skin: c, medic: u }) {
    let d = s ? 30 : 55, f = s ? -1 : 1, y = d + f * 4, g = s ? 24 : 62, M = !l.body || l.body === "shirt", p = l.body === "coat", m = M ? c : a, T = p ? 6 : 5, A = p ? 5 : 4;
    i(De, d - T, 33, d - T, 24, d + T, 24, d + T, 32, d + T, 36, y + T, 40, y + T, 43, y + 2, 44, y - 2, 44, y - T, 44, y - T, 40, d - T, 35, d - T, 33), e(a[1], d - T + 1, 33, d - 2, 28, d, 27, d + 3, 28, d + T - 1, 32, y + T - 1, 43, y - T + 1, 43), i(o(d - T, 32, d + 2, 34, a[2], a[3], a[2], a[1]), d - T + 1, 33, d - T + 1, 27, d + 2, 25, d + 3, 30, d + 3, 33, y + 2, 36, y + 2, 41, y, 41, y - 1, 42, y - T + 1, 42), e(a[3], d - T + 1, 33, d - 2, 29, d + 1, 27.5, d + 2, 30, y - 1, 39, y - T + 1, 40), t(a[4], d - 3, 30, d, 28), t(a[4], d - 4, 33, d - 4, 35, 0.75), e(a[2], d + 1, 32, y - 1, 39, y + 1, 37, y + 2, 40, y + 3, 41), t(a[1], y + 1, 38, y + (s ? 3 : 1.5), 36, 0.75), i(De, y - A - 1, 42, y - 2, 40, y + 3, 40, y + A + 1, 41, y + A + 2, 47, g + A - 1, 51, g + A - 1, 58, g + 1, 59, g - 3, 59, g - A, 58, g - A, 50, y - A - 2, 48, y - A - 1, 42), e(m[1], y - A, 42, y + A, 42, g + A - 1, 53, g + A - 2, 57, g - A + 1, 57, g - A, 51), i(o(y - A, 43, y + 1, 45, m[2], m[3], m[2]), y - A, 43, y - 2, 42, y, 42, y + 1, 43, y + 2, 49, g, 53, g, 57, g - 1, 57, g - 2, 57, g - A + 1, 57, g - A + 1, 54, y - A - 1, 48, y - A, 43), e(m[3], y - A, 43, y - 1, 43, g - 2, 52, g - 3, 54, g - A, 50), t(m[4], y - 3, 44, g - 3, 49, 0.5), M ? (e(a[0], y - 4.5, 39, y + 5, 38, y + 5, 42, y - 5, 43), e(a[3], y - 4, 39.5, y + 4, 38.5, y + 4, 41, y - 4, 42), t(a[4], y - 4, 39, y + 1, 38.5)) : (t(a[0], y - 3, 42, y + 4, 43, 1), t(a[1], y - 3, 46, y + 3, 44), t(a[3], y - 3, 45, y + 1, 44, 0.5), t(a[2], y, 47, y + 3, 46, 0.5), r(a[0], g - 4.5, 53, 9, 4), r(p ? ze[3] : a[2], g - 4, 54, 8, 2), r(p ? ze[4] : a[4], g - 4, 54, 4), r(a[0], g + 2, 55, 1, 1)), u ? (r("#fff6df", d - 4, 32, 7, 5), r("#cf4837", d - 1, 32, 1.5, 5), r("#cf4837", d - 3, 34, 5, 1.5)) : M || (e(a[0], d - 3, 32, d + 2, 32, d + 2, 36, d - 1, 38, d - 3, 36), t(a[4], d - 3, 32, d + 2, 32, 0.75), e(ze[3], d - 2, 35, d, 33, d + 1, 36)), s && !p && (r(De, g - 4, 52, 8, 4), r(ze[1], g - 4, 52.5, 7, 3), r(ze[2], g - 4, 52.5, 6, 0.5), r(De, g - 2.5, 51.5, 5, 5), r(pt[2], g - 2, 52, 4, 4), r(pt[0], g - 1.5, 52.5, 3, 3), r(pt[4], g - 1, 53, 1, 1.5), r(pt[4], g, 54, 1, 0.5));
  }
  function J5({ p: e, r: t, l: r, b: i, a: n, g: o }, s, l, a) {
    let c = a;
    if (l) {
      e(De, s - 4, 56, s + 2, 56, s + 4, 59, s + 3, 63, s, 65, s - 4, 63, s - 5, 60), e(c[1], s - 3.5, 57, s + 2, 57, s + 3, 60, s + 2, 63, s, 64, s - 3, 62, s - 4, 60);
      for (let u = 0; u < 3; u++) t(c[2], s - 3, 58 + u * 1.5, 4.5, 1), t(c[3], s - 3, 58 + u * 1.5, 2, 1);
      r(c[0], s, 57, s + 1, 61, 2), r(c[3], s + 1, 57, s + 2, 60, 2), t(c[4], s + 1, 58, 1, 1);
    } else {
      let u = s === 24 ? 1 : -1;
      i(De, s - 3.5 * u, 56, s - 2 * u, 55, s + 2 * u, 55, s + 3 * u, 56, s + 3 * u, 58, s + 6 * u, 60, s + 4 * u, 62, s + 3 * u, 62.5, s + 3 * u, 62, s + 2.5 * u, 62, s + 2 * u, 66, s - 1.5 * u, 66, s - 3 * u, 64, s - 4.5 * u, 62, s - 4.5 * u, 58, s - 3.5 * u, 56), e(c[1], s - 3 * u, 57, s + 2.5 * u, 57, s + 3.5 * u, 61, s + 2 * u, 60, s + 1.5 * u, 64, s - u, 64, s - 3 * u, 62), e(c[2], s - 3 * u, 57, s + 2 * u, 57, s + 1 * u, 61, s, 64, s - 2 * u, 63, s - 3 * u, 61), r(c[3], s - 2 * u, 57, s - 2 * u, 61, 1.5), t(c[4], s - 2, 58, 2, 0.5), r(c[3], s + u, 58, s + 3 * u, 60), r(c[1], s - u, 61, s, 63, 0.5), r(c[0], s + 1.5 * u, 60, s + u, 62, 0.5), t(c[2], s, 62, 1, 1);
    }
  }
  function mk({ l: e, p: t, r }, i) {
    if (i === "staff") e(De, 26, 91, 13, 20, 5), e(ze[1], 26, 91, 13, 20, 3), e(ze[3], 25, 91, 12, 20), e(ze[4], 26, 91, 26, 88, 3), t(De, 5, 14, 10, 6, 18, 10, 19, 19, 14, 25, 7, 21), t(ze[3], 6, 14, 10, 8, 17, 11, 18, 18, 14, 24, 8, 20), t(ul.sling[1], 8, 14, 11, 9, 16, 12, 17, 18, 13, 22, 9, 19), t(ul.sling[3], 8, 14, 11, 9, 13, 21), e("#caffe1", 11, 11, 10, 16, 2), r(ze[4], 12, 25, 5, 2), r("#df5735", 12, 28, 5, 2);
    else if (i === "gun") t(De, 8, 48, 21, 50, 26, 57, 22, 64, 8, 60, 4, 56), t(pt[1], 9, 49, 20, 51, 25, 57, 21, 62, 9, 59, 5, 56), t(pt[2], 9, 49, 20, 51, 23, 55, 7, 53), e(pt[4], 9, 49, 19, 51), t(De, 10, 47, 16, 47, 20, 52, 17, 60, 10, 60, 6, 55), t(pt[0], 10, 48, 16, 48, 19, 52, 16, 59, 10, 59, 7, 55), e("#50bbec", 10, 49, 8, 54), e("#50bbec", 16, 58, 18, 53), t("#ffb83b", 13, 49, 16, 49, 14, 52, 17, 52, 11, 58, 12, 54, 9, 54), r(ze[4], 13, 50, 2), e(ze[2], 19, 58, 22, 59, 2);
    else if (i === "dagger") t(De, 23, 58, 14, 55, 8, 42, 20, 49, 24, 55), t("#866bc2", 22, 57, 15, 54, 10, 44, 19, 50, 23, 55), t("#d3bafd", 10, 44, 19, 50, 21, 54), e("#fff8e6", 10, 44, 18, 52), e(De, 17, 59, 25, 52, 3), e(ze[3], 17, 59, 25, 52);
    else if (i === "club" || i === "pipe") {
      let n = i === "pipe" ? pt : ze;
      e(De, 27, 65, 9, 34, 5), e(n[1], 27, 65, 9, 34, 3), e(n[3], 26, 65, 8, 34), i === "club" ? (t(De, 5, 34, 8, 30, 13, 31, 20, 45, 15, 50), t(n[1], 6, 34, 9, 31, 12, 32, 19, 45, 15, 49), t(n[2], 6, 34, 9, 31, 11, 32, 17, 44, 14, 46), e(n[3], 7, 34, 12, 42, 2), r(n[4], 8, 32, 3)) : (e(De, 8, 32, 12, 39, 8), e(n[2], 8, 32, 12, 39, 6), r(De, 5, 29, 6, 5), r(n[3], 6, 30, 4, 3), r(n[0], 7, 31, 2), e(n[4], 7, 34, 10, 39)), e(De, 17, 54, 23, 51, 3), e("#f4a449", 17, 54, 23, 51);
    }
  }
  function yk({ p: e, l: t, r }) {
    e(De, 52, 48, 65, 44, 76, 48, 75, 62, 72, 68, 64, 74, 55, 68, 52, 61), e(ze[2], 53, 49, 65, 45, 75, 49, 74, 62, 71, 67, 64, 72, 56, 67, 53, 61), e(ze[4], 53, 49, 65, 45, 64, 72, 56, 67, 53, 61), e(De, 55, 51, 65, 47, 73, 51, 72, 61, 69, 66, 64, 70, 58, 65, 55, 60), e(pt[1], 56, 52, 65, 48, 72, 52, 71, 61, 68, 65, 64, 69, 59, 64, 56, 60), e(pt[2], 56, 52, 65, 48, 64, 69, 59, 64, 56, 60), e(ze[3], 64, 51, 66, 56, 71, 58, 66, 60, 64, 66, 62, 60, 57, 58, 62, 56), e(ze[4], 64, 51, 64, 58, 57, 58, 62, 56), r("#fff", 63, 57, 2, 2), t(pt[4], 56, 52, 62, 49);
  }
  function Qu(e, t, r = {}) {
    let i = e?.getContext?.("2d");
    if (!i) return;
    r = r || {};
    let n = Qs(t, r), o = Math.min(e.width / 85, e.height / 105);
    i.save(), i.resetTransform(), i.clearRect(0, 0, e.width, e.height);
    let s = 1;
    i.translate((e.width - 85 * o) / 2, (e.height - 105 * o) / 2), i.scale(o / s, o / s);
    let l = wo(i, s);
    n.bag && r.pack !== "sling" && fk(l, r.pack, n.bag), K5(l, false, r, n), J5(l, 62, false, n.skin), pk(l, r.feet === "boots"), hk(l, r, n), K5(l, true, r, n), fl(i, s, 42, 26, 0.766, n, 1), mk(l, r.main), J5(l, 24, !!r.main, n.skin), r.off === "shield" && yk(l), i.restore();
  }
  var Q5 = ["#38454b", "#587161", "#86a47a", "#bed795", "#eeffa9"], Tp = [["#28353a", "#3f5953", "#517362", "#758565", "#98aa79"], ["#372937", "#624148", "#8c5951", "#ad7358", "#cd9366"], ["#1d313b", "#2e4355", "#456378", "#678996", "#99b5ae"]], bk = ["lin", "tao", "xu"], r4 = globalThis.navigator?.deviceMemory <= 4, Xu = r4 ? 2 : 3, ko = 64 * Xu, Xs = r4 ? 16 : 12, X5 = Xs * Xs, e4 = {}, is, pl, Cp = 0;
  function t4(e, t, r, i, n, o, s, l, a, c, u, d = 1) {
    let f = t === "zombie", y = l === "yan", g = r < 2, M = r === 2, p = r > 2, m = [0, 0.72, 1, 0.72, 0][r], T = [1, 0.7, 0, -0.7, -1][r], { female: A, age: S, bag: V } = u, $ = f ? Q5 : u.skin, N = f ? Tp[s] : u.top, O = f ? Tp[(s + 1) % 3] : qn, R = a.body === "coat", F = a.body === "jacket", W = a.body === "shirt", H = !R && !F, D = (p ? 1 : -1) * (c ? -1 : 1), v = o === "work", b = o === "hurt", k = o === "push", h = Math.round, x = (ye) => h(ye * d) / d, E = n ? Math.sin(i) : 0, j = v ? (1 + Math.sin(i)) * 0.5 : k ? (1 + Math.cos(i)) * 0.5 : 0, w = (f ? 5 : S >= 3 ? 1 : 0) + (n ? 1 : 0) + (v ? 2 + 3 * j : 0) + (k ? 4 * j : 0) - (b ? 4 : 0), Y = Math.abs(E), U = n ? x(1.25 * Y) : 0, q = n || o ? 0 : h(0.7 * Math.sin(i)) * 0.36, B = -20 + U + (v ? 2 + x(j) : b ? 2 : f ? 1 : 0), _ = x(w * m * 0.4), Q = x(w * m), K = B - 14 + x(T * w * 0.4) + (f ? 2 : 0) + q, Z = Q + (f ? x(1.4 * Math.sin(i)) : 0) + (M ? 1 : 0), P = K + 0.87 + (b ? 1 : 0), C = r === 1 || p || M ? -1 : 1, { r: I, p: L, l: z, a: G, b: J, e: X, g: le } = wo(e, d);
    function de(ye, be, te, se, pe) {
      I(ye, be, te, se, pe);
    }
    function ce(ye, be, te, se, pe, _e, Ae) {
      let Oe = se - be, Le = pe - te, ue = Math.hypot(Oe, Le) || 1, he = Le / ue, ae = -Oe / ue, fe = be - he * _e, me = te - ae * _e, ke = se - he * Ae, Me = pe - ae * Ae, Re = be + he * _e, Ee = te + ae * _e, Ie = se + he * Ae, Te = pe + ae * Ae, We = 0.7 * Ae, Be = 0.95 * _e;
      J(ye, fe, me, fe + Oe * 0.4 - he * 0.28, me + Le * 0.4 - ae * 0.28, ke - Oe * 0.24, Me - Le * 0.24, ke, Me, ke - ae * We, Me + he * We, Ie - ae * We, Te + he * We, Ie, Te, Ie - Oe * 0.25, Te - Le * 0.25, Re + Oe * 0.25 + he * 0.2, Ee + Le * 0.25 + ae * 0.2, Re, Ee, Re + ae * Be, Ee - he * Be, fe + ae * Be, me - he * Be, fe, me);
    }
    function re(ye) {
      let be = ye * E * (f ? 4.5 : 6.5), te = n ? Math.max(0, ye * Math.cos(i)) : 0, se = x(te * (f ? 1.5 : 3.5)), pe = M && ye !== C, _e = ye * (M ? 1 : 3), Ae = x(_e + be * m + (!n || v ? ye * (M ? 1.5 : 1) : ye * 0.25)), Oe = -3 + x(be * T * 0.5) + x(ye * (p ? 1 : -1) * m) - se, Le = x((_e + Ae) * 0.5 + m * (0.5 + se * 0.9)), ue = x((B + Oe) * 0.5) - 0.5, he = A && !f ? 0.24 : 0, ae = pe ? O[2] : O[3], fe = pe ? O[3] : O[4];
      if (ce(De, _e, B, Le, ue, 3.24 - he, 2.79 - he), ce(De, Le, ue - 0.44, Ae, Oe, 2.65 - he, 2.22 - he), ce(le(_e - 2.3, B, _e + 2.3, B, O[2], ae, O[2], O[1]), _e, B, Le, ue, 2.6 - he, 2.12 - he), ce(le(Le - 2, ue, Le + 2, ue, O[2], ae, O[2], O[1]), Le, ue, Ae, Oe, 2.04 - he, 1.65 - he), J(O[1] + "b0", _e + 1.7, B, _e + 0.8, B + 3, Le + 1.5, ue - 2, Le - 0.65, ue - 0.5, Le + 1, ue, Le + 1.75, ue - 1, _e + 2.1, B), G(O[0], 0.55, Le - 1, ue + 0.8, Le + 0.2, ue + 1, Le + 0.9, ue + 0.25, Le + 1.9, ue - 0.55), G(fe, 0.4, Le - 1.3, ue - 0.5, Le - 0.8, ue - 1, Le, ue - 0.9, Le + 0.75, ue - 1.45), G(O[1], 0.55, Le - 0.75, ue + 1, Le, ue + 1.3, Le, ue + 2, Le + 0.9, ue + 2.2), ye === C && !f) {
        let Ie = (_e + Le) * 0.5 - 2.1, Te = B + 1.8;
        L(O[0], Ie, Te, Ie + 3.5, Te + 0.4, Ie + 3.1, Te + 4, Ie + 1.5, Te + 4.3, Ie - 0.55, Te + 3.65), L(O[2], Ie + 0.3, Te + 0.35, Ie + 3, Te + 0.74, Ie + 2.7, Te + 3.4, Ie + 1.2, Te + 3.85, Ie, Te + 3.25), L(ae, Ie, Te + 0.2, Ie + 3.2, Te + 0.4, Ie + 3, Te + 1.5, Ie + 1.1, Te + 1.8, Ie, Te + 1), z(fe, Ie + 0.3, Te + 0.45, Ie + 1.8, Te + 0.54, 0.4), X(ze[3], Ie + 1.6, Te + 1.4, 0.32);
      }
      f && I($[1], Le - 1, ue - 2, 3, 2);
      let me = a.feet === "boots", ke = me ? ze : f ? O : pt;
      if (me) {
        ce(De, Le, ue + 2, Ae, Oe, 2.85, 2.5), ce(le(Le - 2, ue, Le + 2, ue, ke[1], ke[2], ke[1], ke[0]), Le, ue + 2, Ae, Oe, 2.2, 1.93), G(ke[0], 1.62, Le - 2.15, ue + 1.6, Le - 1, ue + 2.3, Le + 1, ue + 2.3, Le + 2.1, ue + 1.7), G(ke[3], 0.85, Le - 2.15, ue + 1.3, Le - 1, ue + 2, Le + 1, ue + 2, Le + 2.1, ue + 1.4), z(ke[4], Le - 2, ue + 1.4, Le - 0.5, ue + 1.7, 0.36);
        for (let Ie of [2.2, 3.45]) {
          let Te = Ae + (Le - Ae) * 0.45;
          z(ke[3], Te - 0.6, Oe - Ie, Te + 1.2, Oe - Ie + 0.45, 0.44);
        }
      } else {
        let Ie = Ae + (Le - Ae) * 0.25;
        G(O[0], 1.4, Ie - 1.82, Oe - 2.4, Ie - 1, Oe - 1.8, Ie + 0.9, Oe - 1.8, Ie + 1.82, Oe - 2.1), G(ae, 0.75, Ie - 1.8, Oe - 2.4, Ie - 1, Oe - 2, Ie + 1, Oe - 2, Ie + 1.8, Oe - 2.4);
      }
      let Me = Ae - 2.65 + (m ? 0 : ye * 0.35), Re = M ? 8.6 : r % 2 ? 7 : 5.7, Ee = Me + Re;
      J(De, Me, Oe - 0.9, Me, Oe - 3, Me + 3.5, Oe - 2.2, Me + 4, Oe - 1.95, Me + 5, Oe - 0.85, Ee + 0.25, Oe - 1, Ee, Oe + 1.65, Ee, Oe + 3, Me - 0.7, Oe + 3, Me - 0.25, Oe + 1.4), J(le(Me, Oe - 2, Me, Oe + 2, ke[2], ke[1], ke[0]), Me + 0.6, Oe - 0.9, Me + 1, Oe - 2.2, Me + 3, Oe - 1.8, Me + 3.8, Oe - 1.3, Me + 4, Oe - 0.75, Ee - 0.3, Oe - 0.5, Ee - 0.6, Oe + 1.3, Ee - 0.5, Oe + 2, Me + 0.1, Oe + 2, Me + 0.5, Oe + 0.83), p ? z(ke[3], Me + 1, Oe - 0.7, Me + 3, Oe - 0.75, 0.58) : (G(ke[3], 0.64, Ee - 2.6, Oe + 0.1, Ee - 1.9, Oe - 0.16, Ee - 0.9, Oe + 0.15, Ee - 0.82, Oe + 0.65), z(ke[4], Me + 2.3, Oe - 1.38, Me + 3.7, Oe - 1.28, 0.43), z(ke[3], Me + 2.8, Oe - 0.54, Me + 4.4, Oe - 0.5, 0.52)), G(me ? ke[2] : ke[3], 0.83, Me + 0.48, Oe + 1.25, Me + 1, Oe + 1.7, Ee - 1, Oe + 1.7, Ee - 0.6, Oe + 1.17), z(ke[4], Ee - 2.2, Oe + 1.28, Ee - 0.8, Oe + 1.19, 0.26);
    }
    function ee() {
      let ye = _, be = B, te = K + 1.56, se = (M ? 4 : 5.15) + (R ? 0.5 : 0), pe = Q, _e = ye + x(m * (p ? -3 : 3)), Ae = pe + x(m * 2.5), Oe = se - (A && !f ? 1.5 : 0.5), Le = be - 5;
      if (J(De, pe - se - 1, te + 3, pe - se - 1, te - 2, pe + se + 1, te - 2, pe + se + 1, te + 3, pe + se + 1, te + 6, ye + Oe, Le, ye + se + 0.25, be, ye + 2, be + 1, ye - 2, be + 1, ye - se - 0.25, be, ye - Oe, Le, pe - se - 1, te + 5, pe - se - 1, te + 3), J(le(pe - se, te, pe + se, te + 2, N[1], N[2], N[3], N[2], N[1]), pe - se, te + 3, pe - se, te - 1.3, pe + se, te - 1.3, pe + se, te + 3, pe + se, te + 6, ye + Oe - 0.5, Le, ye + se - 0.5, be - 1, ye + 2, be, ye - 2, be, ye - se + 0.5, be - 1, ye - Oe + 0.5, Le, pe - se, te + 5, pe - se, te + 3), J(N[1] + "b3", ye - se + 0.65, be - 2, ye - 3, be - 4, ye - 1, be - 5, ye + 3, be - 5, ye - 1, be - 4, ye - 2, be - 3, ye, be - 2), G(N[2], 0.75, ye - Oe, Le - 1, ye - 1, Le + 0.2, ye, Le - 2, ye + 2, Le - 1.6), G(N[3], 0.58, ye - Oe + 0.36, Le - 0.54, ye - 2, Le + 0.2, ye - 0.2, Le - 1.6, ye + 1.5, Le - 1.75), G(N[1], 0.6, ye + 1, be - 4, ye + 3, be - 4, ye + 4, be - 3, ye + se - 1, be - 3.1), p && !f && (z(N[1], pe - 4, te + 3, pe, te + 5), z(N[1], pe, te + 5, pe + 4, te + 3), z(N[4], pe - 4, te + 2.5, pe, te + 4.5, 0.5), z(N[3], pe, te + 4.5, pe + 4, te + 2.5, 0.5), I(N[1], pe - 1, te + 2, 2, 1.5), I(N[3], pe - 1, te + 2, 1.5, 0.5)), I(N[0], ye - se, be - 3, se * 2, 1), I(N[3], ye - se + 0.5, be - 3, se, 0.5), f) I(N[1], ye - 4, be - 1, 3, 3), I(N[1], ye + 2, be - 1, 2, 2), I(N[0], ye - 4, be - 7, 3, 2), I(N[3], ye - 4, be - 5, 2);
      else {
        I(ze[0], ye - se, be - 2, se * 2, 2), I(ze[1], ye - se + 0.5, be - 2, se * 2 - 1, 1);
        for (let ae of [-1, 1]) I(O[1], ye + 3.5 * ae, be - 2, 1, 2);
        if (g && (I(De, _e - 2, be - 2, 4, 2.5), I(ze[3], _e - 1.5, be - 2, 3, 2), I(ze[4], _e - 1.5, be - 2, 2, 0.5), I(ze[0], _e - 0.5, be - 1.5, 1.5, 1)), !R && !V && !M) {
          let ae = ye + (p ? 1 : -1) * 4.5;
          de(De, ae - 2, be - 2.5, 4, 4), I(ze[0], ae - 1.5, be - 2, 3, 2.5), I(ze[1], ae - 1.5, be - 2, 3, 1), I(ze[2], ae - 1.5, be - 2, 2, 0.5), I(ze[4], ae - 0.5, be - 1, 0.5, 0.5);
        }
      }
      if (R && (J(De, ye - se, be - 3, ye - se - 0.3, be, ye - se - 1, be + 2, ye - se - 1, be + 4, ye - 2, be + 5, ye + 2, be + 5, ye + se + 1, be + 4, ye + se, be, ye + se, be - 2, ye + se, be - 3), J(le(ye - se, be, ye + se, be, N[2], N[3], N[2], N[1]), ye - se + 0.6, be - 3, ye - se + 0.3, be, ye - se, be + 1, ye - se, be + 3, ye - 2, be + 4, ye + 2, be + 4, ye + se, be + 3, ye + se - 0.3, be, ye + se - 0.6, be - 2, ye + se - 0.6, be - 3), G(ze[3], 0.86, ye - se, be + 2, ye - 2, be + 3, ye + 2, be + 3, ye + se, be + 2), z(N[0], ye - 4, be - 1, ye - 2, be - 2), z(N[4], ye - 4, be - 1.5, ye - 2, be - 2.5, 0.5), z(ze[4], ye - se, be + 2, ye - 2, be + 2.54, 0.44)), g) if (W || F || R) {
        let ae = be + (R ? 3 : -2);
        if (F || R) {
          let fe = u.lining;
          L(fe[0], Ae - 3, te, Ae + 2.5, te, _e + 0.5, ae, _e - 1, ae), L(fe[2], Ae - 2, te, Ae + 1.5, te, _e - 0.5, ae - 2), z(N[0], Ae - 3, te, _e - 1, ae, 1), z(N[4], Ae - 3.5, te + 2, _e - 1.5, ae - 1, 0.5), z(N[0], Ae + 2, te, _e + 0.5, ae, 1);
        } else z(N[0], Ae, te + 2, _e, ae, 1), z(N[4], Ae - 0.5, te + 2, _e - 0.5, ae - 1, 0.5);
        I(N[0], Ae - 5, te + 4, 3.5, 3), I(N[2], Ae - 4.5, te + 4.5, 2.5, 2), I(N[4], Ae - 5, te + 4, 3.5, 0.5), I(ze[4], Ae - 3.5, te + 5, 0.5, 0.5);
        for (let fe = te + 4; fe < ae; fe += 2.5) I(W ? N[0] : ze[4], _e + 1, fe, 0.75, 0.75);
      } else y ? (I("#c04234", Ae - 1, te + 3, 2, 5), I("#c04234", Ae - 2.5, te + 4.5, 5, 2)) : f || (L(N[1], Ae - 3.5, te + 6, Ae, te + 2, Ae + 3, te + 6), L(N[4], Ae - 3, te + 5.5, Ae - 0.5, te + 2, Ae - 0.5, te + 5.5), L(N[2], Ae + 0.5, te + 3, Ae + 2.5, te + 5.5, Ae + 0.5, te + 5.5), I(N[0], Ae - 3.5, te + 6, 6.5, 0.5), I(N[4], Ae - 2.5, te + 6.5, 4, 0.5));
      let ue = R ? ze : N, he = pe + (M ? 0.5 : 0);
      if (J(De, he - 2.7, K - 2.5, he - 2.5, K - 1, he - 2.6, te - 0.5, pe - 3.5, te + 0.5, pe - 2, te + 3, pe + 1, te + 3.7, pe + 3.5, te + 0.5, he + 2.6, te, he + 2.4, K - 0.5, he + 2.6, K - 2.5), J(le(he, K - 1, he, te + 2, $[0], $[1], $[2]), he - 2.1, K - 2.4, he - 2, K - 1, he - 2, te - 0.1, pe - 2.8, te + 0.3, pe - 1.8, te + 2.4, pe + 1, te + 3, pe + 2.8, te + 0.4, he + 2, te, he + 1.9, K - 0.5, he + 2, K - 2.4), g ? (G(N[0], 1.5, pe - 3, te - 0.3, pe - 1, te + 2.5, Ae + 1, te + 4, pe + 3.25, te), G(ue[3], 0.94, pe - 3.5, te + 0.1, pe - 1, te + 3, Ae + 1, te + 4.5, pe + 3.6, te + 0.3), G(ue[4], 0.42, pe - 3.5, te + 0.4, pe - 3, te + 1, pe - 2, te + 1.9, Ae - 0.5, te + 2.9), (F || R || W) && (L(ue[4], pe - 4, te - 0.2, pe - 2.5, te - 0.5, Ae, te + 2.5, pe - 3, te + 3.25), L(ue[3], pe + 4, te - 0.2, pe + 2.5, te - 0.5, Ae, te + 2.5, pe + 3, te + 3.25))) : (G(N[0], 1.8, pe - 3.5, te, pe - 2, te - 1, pe + 1, te, pe + 3.6, te + 0.3), G(ue[3], 1.2, pe - 3.5, te + 0.1, pe - 2, te - 0.5, pe + 1, te + 0.2, pe + 3.6, te + 0.7), G(ue[4], 0.4, pe - 3.5, te, pe - 2, te - 0.5, pe + 1, te + 0.2, pe + 2, te + 0.4)), !!V) {
        if (a.pack === "sling") {
          let ae = ye + (p ? -1 : 1) * (c ? -1 : 1) * 4;
          z(De, 2 * ye - ae, te, ae, be - 1, 2), z(ze[2], 2 * ye - ae, te, ae, be - 1), de(De, ae - 4, be - 4, 8, 7), I(V[2], ae - 3, be - 3, 6, 5), I(V[3], ae - 3, be - 3, 6, 2), I(V[4], ae - 3, be - 3, 5, 0.5), I(V[0], ae - 3, be - 0.5, 6, 0.5), I(V[1], ae - 2.5, be, 1, 1.5), I(De, ae - 1.5, be - 1.5, 3, 3), I(ze[2], ae - 1, be - 1, 2, 2), I(ze[4], ae - 1, be - 1, 2, 0.5), I(ze[0], ae - 0.5, be - 0.5, 1, 1);
        } else if (!p) for (let ae of M ? [-1] : [-1, 1]) z(De, Q + ae * 4, te - 1, ye + ae * 3, be - 5, 3), z(V[2], Q + ae * 4, te - 1, ye + ae * 3, be - 5), I(De, ye + ae * 3 - 1.5, be - 7, 3, 2.5), I(pt[3], ye + ae * 3 - 1, be - 6.5, 2, 1.5), I(V[0], ye + ae * 3 - 0.5, be - 6, 1, 0.5), I(V[3], ye + ae * 3 - 0.5, be - 5, 1, 1);
      }
    }
    function ie() {
      let ye = a.pack === "frame", be = (M ? 6 : g ? 7 : 10) + (ye ? 2 : 0), te = _ - h(be / 2) - h(m * (g ? 9 : M ? 8 : 6)), se = K + (ye ? 0 : 2), pe = ye ? 16 : 13;
      de(De, te, se, be, pe), de(V[1], te + 1, se + 1, be - 2, pe - 2), I(V[2], te + 1, se + 2, be - 3, pe - 5), I(V[3], te + 1, se + 2, be - 3, 3), I(V[4], te + 2, se + 1, be - 4), I(De, te + 1, se + 5, be - 2), I(V[3], te + 2, se + 7, be - 4, 4), I(V[4], te + 2, se + 7, be - 4), z(V[0], te + 1, se + 7, te + 1, se + pe - 3, 0.5), I(V[0], te + 2, se + 8.5, be - 4, 0.5), I(pt[4], te + be - 3.5, se + 8.5, 1, 1.5), M || (I(De, te + be - 4, se + 2, 2.5, 2.5), L("#fff6cf", te + be - 4, se + 4, te + be - 3, se + 2.5, te + be - 1.5, se + 4)), I(ze[0], te + (be >> 1) - 1, se + 3, 2, 4), I(ze[3], te + (be >> 1) - 1, se + 5, 2), ye ? (I(pt[3], te + 1, se + 3, 1, pe - 5), de(De, te - 1, se - 3, be + 2, 6), I("#488e86", te, se - 2, be, 4), I("#89d0bb", te, se - 2, be - 1, 2), I("#c8ffd9", te + 1, se - 2, be - 3), I(ze[0], te + 2, se - 2, 1, 4), I(ze[0], te + be - 3, se - 2, 1, 4)) : (de(De, te - 2, se + 5, 5, 8), I("#278382", te - 1, se + 6, 3, 6), I("#8ff5d1", te - 1, se + 6, 1, 4), I(pt[3], te, se + 5, 1, 2), I(De, te - 1, se + 9, 3));
    }
    function oe(ye, be, te, se) {
      let pe = M ? 1 : se, _e = k ? h(3 * j) : 0;
      if (ye === "club" || ye === "pipe" || ye === "staff") {
        let Ae = ye === "staff", Oe = ye === "pipe" ? pt : ze, Le = be + pe * ((Ae ? 4 : 6) + _e), ue = Math.max(-46, te - (Ae ? 18 : 12) + _e), he = be - pe * (Ae ? 2 : 1), ae = te + (Ae ? 10 : 3);
        z(De, he, ae, Le, ue, 4), z(Oe[1], he, ae, Le, ue, 2), z(Oe[3], he - 1, ae, Le - 1, ue), Ae ? (de(De, Le - 4, ue - 5, 8, 10), de(ze[3], Le - 3, ue - 4, 6, 8), de("#146368", Le - 2, ue - 3, 4, 6), I("#37ddbb", Le - 1, ue - 2, 2, 4), I("#caffdd", Le - 1, ue - 2, 1, 2), I("#f97539", Le - 2, ue + 4, 4, 2)) : ye === "club" ? (z(De, Le, ue, be + pe * 4, te - 7, 6), z(Oe[2], Le, ue, be + pe * 4, te - 7, 4), I(Oe[4], Le - 2, ue - 2, 3), I(Oe[3], Le - 2, ue - 1, 2, 3)) : (de(De, Le - 3, ue - 3, 6, 6), I(Oe[3], Le - 2, ue - 2, 4, 4), I(De, Le - 1, ue - 1, 2, 2)), I(ze[3], be + 2 * pe - 2, te - 4, 4, 2);
      } else if (ye === "dagger") {
        let Ae = be + pe * (6 + _e), Oe = te - 9 + _e;
        z(De, be, te, Ae, Oe, 4), z("#b59bea", be, te, Ae, Oe, 2), z("#fffada", be - 1, te, Ae - 1, Oe), z(De, be - pe, te - 5, be + pe * 5, te - 1, 3), z(ze[3], be - pe, te - 5, be + pe * 5, te - 1);
      } else if (ye === "gun") {
        let Ae = be + pe * 6, Oe = te - 4;
        z(De, be, te - 1, Ae, Oe, 6), de(De, Ae - 5, Oe - 4, 11, 9), de(pt[0], Ae - 4, Oe - 3, 9, 7), I(pt[2], Ae - 3, Oe - 3, 7, 2), I(pt[4], Ae - 3, Oe - 3, 5), I("#ffcb4e", Ae - 2, Oe, 4), z("#ffe67a", Ae + 1, Oe - 2, Ae - 1, Oe), z("#ffb33d", Ae + 1, Oe, Ae - 1, Oe + 2), I("#53c2f2", Ae + pe * 4, Oe - 1, 1, 3);
      }
    }
    function ge(ye, be, te) {
      let se = ye + (M ? a.main ? -5 : 4 : te * 3), pe = be - 2, _e = M ? 4 : 6;
      for (let [Ae, Oe] of [[0, De], [0.78, ze[3]], [1.82, pt[0]], [2.4, le(se - _e, pe, se + _e, pe, pt[3], pt[2], pt[1])]]) {
        let Le = _e + 1 - Ae, ue = pe - 8 + Ae, he = pe + 9 - Ae;
        J(Oe, se, ue, se + 1, ue, se + Le - 1, ue + 2, se + Le, ue + 2, se + Le, he - 6, se + Le - 1, he - 3, se, he, se - Le + 1, he - 3, se - Le, he - 6, se - Le, ue + 2, se - Le + 1, ue + 2, se - 1, ue, se, ue);
      }
      L(ze[3], se, pe - 5, se + 1, pe - 1, se + _e - 1, pe, se + 1, pe + 1, se, pe + 5, se - 1, pe + 1, se - _e + 1, pe, se - 1, pe - 1), L(ze[4], se, pe - 5, se, pe, se - _e + 1, pe, se - 1, pe - 1), I("#fffbe0", se - 0.5, pe - 0.5, 1, 1), z(pt[4], se - _e + 2, pe - 4, se - 1, pe - 5, 0.5);
    }
    function we(ye) {
      let be = (M ? 0.75 : r % 2 ? 4.2 : 5.3) - (A && !f ? 0.5 : 0), te = Q + ye * be, se = K + 3.65 + x(ye * m * (p ? 1 : -1)), pe = ye === D && a.main, _e = ye !== D && a.off === "shield", Ae = -ye * E * 6, Oe = se + 11.5;
      f && (Ae += ye === -1 ? 10 : 7, Oe -= ye === -1 ? 10 : 7), v && (Ae = 5 + j * 7, Oe = se + 2 + j * 8), k && (Ae = 6 + j * 7, Oe = se + 2), b && (Ae = -4, Oe = se), (pe || _e) && !v && !k && !b && (Ae = Ae * 0.42 + (M ? _e && a.main ? -2 : 7 : 2), Oe -= _e ? 3 : pe === "gun" ? 4 : 1);
      let Le = Math.min(19.5, x(te + ye * (M ? 0 : 2) + m * Ae)), ue = x(Oe + T * Ae * 0.45 - Math.abs(Ae) * 0.2), he = x((Le + te) * 0.5 + ye * (M ? 0 : 1) - 2 * m), ae = x((ue + se) * 0.5 + 1), fe = (R ? 2.95 : 2.47) - (A && !f ? 0.2 : 0), me = H ? $ : N;
      if (ce(De, te, se, he, ae, fe, fe - 0.25), ce(De, he, ae, Le, ue, fe - 0.2, fe - 0.74), ce(le(te - 2, se, te + 2, se, N[3], N[2], N[1]), te, se, he, ae, fe - 0.65, fe - 0.82), ce(le(he - 1.7, ae, he + 1.7, ae, me[3], me[2], me[1]), he, ae, Le, ue, fe - 0.92, fe - 1.26), X(N[2], te, se, fe - 0.73, fe - 0.68), G(N[3], 1, te - 1.45, se + 0.35, te - 1.64, se - 1, te - 0.1, se - 1.9, te + 0.8, se - 1.12), G(N[4], 0.48, te - 1.46, se - 0.39, te - 1.3, se - 1, te - 0.67, se - 1.54, te + 0.28, se - 1.5), G(me[3], 0.5, he - 1.27, ae, he - 1.65, ae + 1, Le - 1.05, ue - 2, Le - 1.13, ue - 1.35), H) {
        let Re = he * 0.77 + te * 0.23, Ee = ae * 0.77 + se * 0.23;
        G(N[0], 1.45, Re - 1.61, Ee - 0.26, Re - 0.5, Ee + 0.51, Re + 0.34, Ee + 0.4, Re + 1.62, Ee - 0.14), G(N[3], 0.84, Re - 1.65, Ee - 0.53, Re - 0.7, Ee + 0.26, Re + 0.5, Ee + 0.12, Re + 1.61, Ee - 0.32), z(N[4], Re - 1.54, Ee - 0.55, Re - 0.27, Ee - 0.22, 0.38);
      } else z(N[0], he - 1.5, ae, he + 1.5, ae - 0.5, 0.65), z(N[3], he - 1, ae + 1, he + 1.5, ae, 0.38);
      F && (I(N[0], te - 2, se + 1, 4, 2), I(N[4], te - 2, se + 1, 4)), y && !f && (I("#faf3da", te - 2, se, 4, 3), I("#c0382a", te - 0.5, se, 1, 3), I("#c0382a", te - 1.5, se + 1, 3));
      let ke = x(Le * 0.7 + he * 0.3), Me = x(ue * 0.7 + ae * 0.3);
      if (R ? (I(ze[0], ke - 2.5, Me - 1, 5, 2), I(ze[3], ke - 2.5, Me - 1, 5, 1.5), I(ze[4], ke - 2.5, Me - 1, 2, 0.5)) : !f && ye === C && (I(De, ke - 2, Me - 1, 4, 2), I(ze[1], ke - 2, Me - 0.5, 3.5, 1), I(pt[0], ke - 1, Me - 1, 2, 2), I(pt[4], ke - 0.5, Me - 0.5, 1, 1)), pe && oe(pe, Le, ue, ye), _e) ge(Le, ue, ye);
      else {
        let Re = Le, Ee = ue;
        J(De, Re - 1.94, Ee - 0.32, Re - 1.26, Ee - 2.25, Re + 0.86, Ee - 2.4, Re + 1.62, Ee - 0.73, Re + 2.63, Ee + 0.25, Re + 1.58, Ee + 2, Re + 0.54, Ee + 2.7, Re - 0.68, Ee + 3.15, Re - 2.5, Ee + 1.2, Re - 1.94, Ee - 0.32), J(le(Re - 1.5, Ee, Re + 1, Ee, $[3], $[2], $[1]), Re - 1.4, Ee - 0.32, Re - 1, Ee - 1.9, Re + 0.75, Ee - 1.9, Re + 1.15, Ee - 0.34, Re + 1.9, Ee + 0.45, Re + 1, Ee + 1.6, Re + 0.35, Ee + 2.1, Re - 0.65, Ee + 2.35, Re - 1.86, Ee + 0.86, Re - 1.4, Ee - 0.32), G($[4], 0.39, Re - 1.12, Ee - 0.2, Re - 1, Ee - 0.65, Re - 0.68, Ee - 1, Re - 0.2, Ee - 1), z($[1], Re - 0.5, Ee + 0.41, Re - 0.33, Ee + 1.47, 0.4), z($[3], Re + 0.84, Ee - 0.08, Re + 1.28, Ee + 0.49, 0.65);
      }
    }
    let xe = T * E < 0 ? -1 : T * E > 0 ? 1 : C;
    re(-xe), re(xe);
    let Ne = V && a.pack !== "sling";
    g && Ne && ie(), g || we(-C), ee(), !g && Ne && ie(), g && we(-C), we(C);
    let Ce = f ? { skin: Q5, hair: Tp[2], style: "crop", female: false, age: 0 } : u;
    fl(e, d, Z, P, 0.45, Ce, r, { hurt: b, zombie: f, sway: n ? 2 * Math.cos(i) : 0 });
  }
  function ni(e, t, r, i, n, o, s) {
    Io(e, t === "bo" ? "player" : t === "yan" ? "medic" : t === "xu" ? "survivor" : "worker", r, i, n, o, t === "bo" ? 0 : t.charCodeAt(0), s, t);
  }
  function Io(e, t, r = 0, i = 0, n = false, o = "", s = 0, l = e4, a) {
    let c = t === "zombie", u = Math.abs(s | 0) % 3;
    a ??= t === "player" ? "bo" : t === "medic" ? "yan" : t === "survivor" ? "xu" : bk[u];
    let d = Math.round(r / (Math.PI / 4)) & 7, f = l || e4, y = Qs(a, f), g = d >= 3 && d <= 5, M = d === 7 ? 3 : Math.abs(d - 2), p = n || o ? 12 : 8, T = i * (o === "work" ? 2.5 : o === "push" ? 3 : n ? c ? 1.15 : 2.18 : 0.52) + (t === "player" ? 0 : s % 31 * 0.417), A = Math.floor((T - Math.floor(T)) * p), S = A * 2 * Math.PI / p;
    if (e.save(), e.fillStyle = "#101e2855", e.beginPath(), e.ellipse(1, 0, 11, 4, 0, 0, Math.PI * 2), e.fill(), e.fillStyle = "#141e2770", e.beginPath(), e.ellipse(0, 0, 7, 2, 0, 0, Math.PI * 2), e.fill(), g && e.scale(-1, 1), !is && typeof document < "u") {
      let V = document.createElement("canvas");
      V.width = V.height = Xs * ko, is = V.getContext("2d"), pl = /* @__PURE__ */ new Map();
    }
    if (is) {
      let V = c ? "" : [a, y.female, y.age, y.style, f.hairColor, f.skinTone, f.shirtColor, f.body, f.feet, f.main, f.off, f.pack, (f.main || f.off || f.pack === "sling") && g].join("/"), $ = !c && !n && !o ? Math.round(0.7 * Math.sin(S)) : A, N = t + "|" + u + "|" + M + "|" + $ + "|" + +!!n + "|" + o + "|" + V, O = pl.get(N);
      if (O === void 0) {
        pl.size === X5 && pl.delete(pl.keys().next().value), O = Cp, Cp = (Cp + 1) % X5, pl.set(N, O);
        let R = O % Xs * ko, F = Math.floor(O / Xs) * ko;
        is.clearRect(R, F, ko, ko), is.setTransform(1, 0, 0, 1, R + 32 * Xu, F + 52 * Xu), t4(is, t, M, S, n, o, u, a, f, g, y, Xu), is.resetTransform();
      }
      e.imageSmoothingEnabled = true, e.drawImage(is.canvas, O % Xs * ko, Math.floor(O / Xs) * ko, ko, ko, -32, -52, 64, 64);
    } else t4(e, t, M, S, n, o, u, a, f, g, y);
    e.restore();
  }
  var ea = { strength: ["力量", "每点增加 1.5 kg 基础负重"], endurance: ["耐力", "降低奔跑和劳作的体力消耗"], dex: ["灵巧", "每点提高 5% 搜寻速度"], focus: ["专注", "每点提高 5% 训练速度"] }, xo = { haul: "负重", build: "建筑", repair: "维修", medical: "医疗", salvage: "拆解", melee: "格斗", aim: "枪法" }, gk = Object.keys(ea), i4 = Object.keys(xo), hl = { tousled: "碎发", sweep: "侧分", crop: "短寸", bob: "齐耳", tail: "马尾", bun: "盘发" }, ns = { hairColor: { black: ["墨黑", "#282737"], brown: ["栗棕", "#714839"], auburn: ["赤褐", "#ad553e"], gold: ["浅金", "#e8bf75"], silver: ["银灰", "#c3cacd"] }, skinTone: { pale: ["浅色", "#ffdab6"], warm: ["暖色", "#e9ab77"], tan: ["小麦", "#b97b55"], deep: ["深色", "#7e4c39"] }, shirtColor: { jade: ["松绿", "#439e89"], navy: ["海蓝", "#476792"], brick: ["砖红", "#ad5842"], sand: ["沙黄", "#d4af6c"], plum: ["梅紫", "#946489"] } }, ji = { childhood: { coast: { name: "码头长大", text: "常在货堆里找东西，搜寻速度 +10%", factors: { search: 1.1 } }, yard: { name: "工坊学徒", text: "小时候在修理铺帮忙，维修 +1", skills: { repair: 1 } }, farm: { name: "农家孩子", text: "从小习惯搬运收成，负重 +1", skills: { haul: 1 } }, city: { name: "旧城街童", text: "早早学会变废为宝，拆解 +1", skills: { salvage: 1 } } }, career: { courier: { name: "快递员", text: "熟悉街巷，步行和奔跑速度 +6%", factors: { move: 1.06 } }, builder: { name: "营造师", text: "参与过住宅修建，建筑 +1", skills: { build: 1 } }, medic: { name: "急救员", text: "接受过救护训练，医疗 +1", skills: { medical: 1 } }, mechanic: { name: "机修工", text: "善于排查故障，维修 +1", skills: { repair: 1 } }, coach: { name: "体校教练", text: "有对练经验，格斗 +1", skills: { melee: 1 } }, scout: { name: "巡护员", text: "受过巡护训练，枪法 +1", skills: { aim: 1 } } }, trait: { steady: { name: "好学", text: "所有技能训练速度 +12%", factors: { learn: 1.12 } }, swift: { name: "轻快", text: "移动速度 +12%，建造速度 −5%", factors: { move: 1.12, work: 0.95 } }, diligent: { name: "勤勉", text: "建筑与家具施工速度 +20%，移动速度 −5%", factors: { work: 1.2, move: 0.95 } }, keen: { name: "眼尖", text: "搜寻速度 +25%，训练速度 −5%", factors: { search: 1.25, learn: 0.95 } } } }, Np = { name: "许泊", sex: "男", age: 30, hairStyle: "tousled", hairColor: "black", skinTone: "warm", shirtColor: "jade", childhood: "coast", career: "courier", trait: "steady", passion: "medical", points: { strength: 1, endurance: 1, dex: 1, focus: 1 }, skills: { medical: 1, repair: 1, build: 1 } }, ml = { points: [gk, 4, 3], skills: [i4, 3, 2] };
  function os(e) {
    return typeof e == "string" && /^[\u3400-\u9fffA-Za-z0-9·]{1,8}$/.test(e) && e.replaceAll("·", "").length > 0;
  }
  var ss = (e) => Number.isInteger(e) && e >= 18 && e <= 90;
  function ta(e = {}) {
    let t = e && typeof e == "object" ? e : {}, r = Np, i = { name: os(t.name) ? t.name : r.name, sex: t.sex === "女" ? "女" : "男", age: ss(t.age) ? t.age : r.age };
    for (let [n, o] of Object.entries({ hairStyle: hl, ...ns, ...ji, passion: xo })) i[n] = typeof t[n] == "string" && Object.hasOwn(o, t[n]) ? t[n] : r[n];
    for (let [n, o] of Object.entries(ml)) i[n] = xr.allocatePoints(t[n] ?? r[n], ...o).values;
    return i;
  }
  function Rp(e) {
    let t = Object.entries(ji).map(([r, i]) => i[e[r]]);
    return xr.composeOrigins([...t, { skills: e.skills }], i4, 4);
  }
  function yl(e = {}, t = {}, r = 0) {
    return { strength: 6 + (e.strength || 0) + 2 * (t.haul || 0) + (t.melee || 0), endurance: 6 + (e.endurance || 0) + (t.haul || 0) + (t.build || 0) + r, dex: 5 + (e.dex || 0) + (t.repair || 0) + (t.melee || 0) + (t.salvage || 0), focus: 5 + (e.focus || 0) + (t.medical || 0) + (t.aim || 0) };
  }
  function n4(e, t) {
    return xr.allocatePoints(e[t], ...ml[t]).remaining;
  }
  function o4(e, t = {}, r = Math.random) {
    let i = (s) => s[Math.floor(r() * s.length)], n = (s) => i(Object.keys(s)), o = ta(e);
    if (t.identity || (o.sex = i(["男", "女"]), o.age = 18 + Math.floor(r() * 51), o.name = i([..."江方陈张路杜陆苏谢林沈唐温周黎"]) + i(["一舟", "寻", "星河", "青岚", "遥", "南", "秋野", "听澜", "川", "予安", "溪", "小满", "海宁", "晴", "安然", "禾"])), !t.look) for (let [s, l] of Object.entries({ hairStyle: hl, ...ns })) o[s] = n(l);
    if (!t.story) for (let [s, l] of Object.entries({ ...ji, passion: xo })) o[s] = n(l);
    if (!t.values) for (let [s, [l, a, c]] of Object.entries(ml)) {
      o[s] = Object.fromEntries(l.map((u) => [u, 0]));
      for (let u = 0; u < a; u++) o[s][i(l.filter((d) => o[s][d] < c))]++;
    }
    return o;
  }
  function s4(e, t) {
    let r = e.d;
    if (!r.cityVersion || !t && !r.creator) return;
    let i = r.creator = ta(t || r.creator), n = Rp(i);
    t && (r.identity = { age: i.age, sex: i.sex }, r.lessons.bo = { ...n.skills }), e.originFactors = n.factors;
  }
  var _i = (e, t, r = e.controlId) => r === "bo" ? e.originFactors?.[t] ?? 1 : 1;
  function e1(e) {
    return e.controlId !== "bo" || !e.d.creator ? 1 : _i(e, "search") * (1 + 0.05 * (yl(e.d.creator.points, e.d.lessons?.bo).dex - 5));
  }
  function t1(e, t, r) {
    if (t !== "bo" || !e.d.creator) return 1;
    let { points: i, passion: n } = e.d.creator;
    return _i(e, "learn", t) * (1 + 0.05 * (yl(i, e.d.lessons?.bo).focus - 5)) * (n === r ? 1.35 : 1);
  }
  function a4(e, t) {
    if (t !== "bo" || !e.d.creator) return {};
    let { hairStyle: r, hairColor: i, skinTone: n, shirtColor: o } = e.d.creator;
    return { hairStyle: r, hairColor: i, skinTone: n, shirtColor: o };
  }
  var i1 = (e, t = 16) => '<svg aria-hidden="true" width="' + t + '" height="' + t + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="' + e + '"/></svg>', vk = i1("M6 10h12v10H6zM8 10V7a4 4 0 0 1 8 0V10M12 14v2", 14), wk = i1("M4 3h16v18H4zM8 7h.4M16 7h.4M12 12h.4M8 17h.4M16 17h.4", 19), r1 = (e, t) => '<header class="cTitle"><b>' + t + '</b><button type="button" aria-pressed="false" data-lock="' + e + '" aria-label="随机时保留' + t + '">' + vk + "<span>保留</span></button></header>", l4 = (e, t, r = false) => '<div class="cRow" title="' + (r ? "投入点数和经历加成" : ea[e][1]) + '"><span>' + t + '<small id="baseC_' + e + '"></small></span><div><button type="button" data-minus="' + e + '" aria-label="降低' + t + '">−</button><b data-stat-value="' + e + '"></b><button type="button" data-plus="' + e + '" aria-label="提高' + t + '">＋</button></div></div>', kk = { childhood: "成长经历", career: "原职业", trait: "特长", passion: "兴趣" }, Ik = { skinTone: "肤色", hairColor: "发色", shirtColor: "衣色" };
  function c4() {
    return `<div class="createSheet" id="creation9">
 <div class="createTop"><div><b>创建幸存者</b><small>点亮「保留」后，随机时不改这部分。</small></div>
 <button id="revertC">还原</button><button id="rollC">${wk}随机角色</button></div>
 <div class="createGrid">
  <section class="cLeft">
   <div class="identityC">${r1("identity", "身份")}
   <label class="nameC"><span>姓名</span><input type="text" spellcheck="false" id="creatorName" aria-label="姓名" autocomplete="off" maxlength="8" placeholder="1 至 8 字"></label>
   <div class="sexC"><button data-sex="男">男</button><button data-sex="女">女</button><label>年龄<input type="number" inputmode="numeric" min="18" max="90" id="creatorAge" aria-label="年龄，18 至 90 岁"></label></div>
   </div>
   <div class="previewC">
    <canvas id="heroTurn9" width="496" height="506" aria-label="游戏人物预览"></canvas>
    <button data-spin="-1" aria-label="向左旋转">${i1("m15 5-7 7 7 7", 21)}</button><button data-spin="1" aria-label="向右旋转">${i1("m9 5 7 7-7 7", 21)}</button>
    <span id="viewLabel9">正面</span>
   </div>
   <div class="metricsC"><span>满体力负重<b id="massC"></b></span><span>初始技能合计<b id="ranksC"></b></span></div>
  </section>
  <section class="cCenter">
    ${r1("look", "外观")}
    <div class="hairC">${Object.entries(hl).map(([e, t]) => '<button data-hair-style="' + e + '">' + t + "</button>").join("")}</div>
    ${Object.entries(Ik).map(([e, t]) => '<div class="shadesC"><span>' + t + "</span>" + Object.entries(ns[e]).map(([r, [i, n]]) => '<button aria-label="' + t + " · " + i + '" title="' + i + '" data-shade="' + e + '" data-value="' + r + '" style="--swatch:' + n + '"></button>').join("") + "</div>").join("")}
    ${r1("story", "人生经历")}
    ${Object.entries(kk).map(([e, t]) => '<label class="storyC">' + t + '<select data-story="' + e + '">' + Object.entries(ji[e] || xo).map(([r, i]) => '<option value="' + r + '">' + (i.name || i) + "</option>").join("") + '</select></label><small id="effectC_' + e + '"></small>').join("")}
  </section>
  <section class="cRight">
    ${r1("values", "能力分配")}
    <div class="pointsC"><b>属性</b><button data-free="points" aria-label="收回所有属性点">重新分配</button><span id="ptsC"></span></div>
    ${Object.entries(ea).map(([e, [t]]) => l4(e, t)).join("")}
    <div class="pointsC"><b>技能</b><button data-free="skills" aria-label="收回所有自选技能点">重新分配</button><span id="skillC"></span></div>
    ${Object.entries(xo).map(([e, t]) => l4(e, t, true)).join("")}
    <small>点「−」收回点数，「＋」加点。数值含经历和技能加成。</small>
  </section>
 </div></div>`;
  }
  var xk = ["正面", "左前", "左侧", "左后", "背面", "右后", "右侧", "右前"];
  function Mk(e, t, r) {
    let i = e.getContext("2d"), n = e.width, o = e.height;
    i.setTransform(1, 0, 0, 1, 0, 0), i.clearRect(0, 0, n, o);
    let s = i.createRadialGradient(n / 2, o * 0.44, 4, n / 2, o * 0.44, o * 0.53);
    s.addColorStop(0, "#cdecb34a"), s.addColorStop(1, "#83e3bf00"), i.fillStyle = s, i.fillRect(0, 0, n, o);
    for (let l = 0; l < 3; l++) i.beginPath(), i.ellipse(n * 0.5, o * 0.84, 114 + l * 26, 24 + l * 7, 0, 0, Math.PI * 2), l === 0 && (i.fillStyle = "#0a1f22bb", i.fill()), i.lineWidth = 2, i.strokeStyle = ["#ffe1a4", "#b0dcb368", "#99caae26"][l], i.stroke();
    i.translate(n / 2, 423), i.scale(7.25, 7.25), ni(i, "bo", Math.PI / 2 + r * Math.PI / 4, 0, false, "", { ...t, body: "shirt", feet: "boots", main: "club", pack: "sling" });
  }
  function d4(e) {
    let t = document.getElementById("creation9"), r = (f) => t.querySelector(f), i = (f) => t.querySelectorAll(f), n = ta(), o = 0, s = {}, l = r("#creatorName"), a = r("#creatorAge"), c = () => os(l.value.trim()) ? ss(a.valueAsNumber) ? "" : "年龄请输入 18 至 90 岁的整数。" : "姓名请输入 1 至 8 个汉字、英文字母或数字，可用间隔号。";
    function u(f = false) {
      let y = n;
      f && (l.value = y.name, a.value = y.age);
      let g = Rp(y), M = yl(y.points, g.skills);
      for (let p of i("[data-sex]")) p.setAttribute("aria-pressed", p.dataset.sex === y.sex);
      for (let p of i("[data-hair-style]")) p.setAttribute("aria-pressed", p.dataset.hairStyle === y.hairStyle);
      for (let p of i("[data-shade]")) p.setAttribute("aria-pressed", y[p.dataset.shade] === p.dataset.value);
      for (let p of i("[data-lock]")) {
        let m = !!s[p.dataset.lock];
        p.setAttribute("aria-pressed", m), p.querySelector("span").textContent = m ? "已保留" : "保留";
      }
      for (let p of i("[data-story]")) {
        let m = p.dataset.story;
        p.value = y[m], r("#effectC_" + m).textContent = m === "passion" ? xo[y[m]] + "训练速度 +35%" : ji[m][p.value].text;
      }
      for (let [p, [m, T, A]] of Object.entries(ml)) {
        let S = n4(y, p), V = p === "points";
        r('[data-free="' + p + '"]').disabled = S === T, r(V ? "#ptsC" : "#skillC").textContent = "剩余 " + S + " / " + T + " 点";
        for (let $ of m) {
          let N = y[p][$], O = V ? M[$] : g.skills[$], R = V ? 0 : O - N;
          r("#baseC_" + $).textContent = V ? "投入 " + N : R ? "经历 +" + R : "", r('[data-stat-value="' + $ + '"]').textContent = O, r('[data-minus="' + $ + '"]').disabled = N === 0, r('[data-plus="' + $ + '"]').disabled = S === 0 || N >= A;
        }
      }
      r("#massC").textContent = (15 + 1.5 * M.strength).toFixed(1) + " kg", r("#ranksC").textContent = Object.values(g.skills).reduce((p, m) => p + m, 0) + " 级", r("#viewLabel9").textContent = xk[o], Mk(r("#heroTurn9"), y, o);
    }
    function d(f = false) {
      u(f), e(n, c());
    }
    l.oninput = () => {
      n.name = l.value.trim(), e(n, c());
    }, a.oninput = () => {
      n.age = a.valueAsNumber, d();
    };
    for (let f of i("[data-story]")) f.onchange = () => {
      n[f.dataset.story] = f.value, d();
    };
    return t.addEventListener("click", (f) => {
      let y = f.target.closest("button");
      if (!y || y.disabled) return;
      let g = y.dataset;
      if (g.spin) {
        o = (o + Number(g.spin) + 8) % 8, u();
        return;
      }
      if (g.lock) {
        s[g.lock] = !s[g.lock], u();
        return;
      }
      if (y.id === "revertC") {
        n = ta(), o = 0;
        for (let M of Object.keys(s)) delete s[M];
        d(true);
        return;
      }
      if (y.id === "rollC") {
        if (s.identity && c()) return e(n, c());
        n = o4(n, s), d(true);
        return;
      }
      if (g.free) {
        for (let M of ml[g.free][0]) n[g.free][M] = 0;
        d();
        return;
      }
      if (g.sex && (n.sex = g.sex), g.hairStyle && (n.hairStyle = g.hairStyle), g.shade && (n[g.shade] = g.value), g.plus || g.minus) {
        let M = g.plus || g.minus, p = Object.hasOwn(ea, M) ? "points" : "skills";
        n[p][M] += g.plus ? 1 : -1, n = ta({ ...n, name: void 0, age: void 0 }), n.name = l.value.trim(), n.age = a.valueAsNumber;
      }
      d();
    }), u(true), { read: () => ta(n), issue: c, focus: () => {
      (os(l.value.trim()) ? a : l).focus();
    } };
  }
  var jp = { road: "公路", grass: "草地", dirt: "土路", concrete: "广场", sand: "沙地", sea: "水域", tree: "植树" }, u4 = Object.keys(jp), bl = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_", So = 800, Mo = 9216, ra = (e, t) => e + t * 96;
  function o1(e) {
    if (typeof e != "string" || e.length % 3 || e.length > So * 3) return null;
    let t = /* @__PURE__ */ new Map(), r = -1;
    for (let i = 0; i < e.length; i += 3) {
      let n = bl.indexOf(e[i]), o = bl.indexOf(e[i + 1]), s = bl.indexOf(e[i + 2]);
      if (n < 0 || o < 0 || s < 0) return null;
      let l = n << 12 | o << 6 | s, a = l >> 4, c = u4[l & 15];
      if (!c || a >= Mo || a <= r) return null;
      t.set(a, c), r = a;
    }
    return t;
  }
  function f4(e) {
    return !!e && !!o1(e);
  }
  function p4(e) {
    if (e.size > So) throw RangeError("最多绘制 " + So + " 格");
    let t = "";
    for (let [r, i] of [...e].sort(([n], [o]) => n - o)) {
      let n = u4.indexOf(i);
      if (!Number.isInteger(r) || r < 0 || r >= Mo || n < 0) throw RangeError("无效地形");
      let o = r * 16 + n;
      t += bl[o >> 12] + bl[o >> 6 & 63] + bl[o & 63];
    }
    return t;
  }
  function n1(e, t) {
    for (let r = e.y; r < e.y + e.h; r++) for (let i = e.x; i < e.x + e.w; i++) t(ra(i, r));
  }
  function h4(e) {
    return e.kind === "tree" && e.id.startsWith("street");
  }
  function _p({ objects: e, terrain: t }) {
    let r = new Uint8Array(Mo);
    for (let i = 0; i < Mo; i++) {
      let n = i % 96, o = i / 96 | 0;
      (n < 2 || o < 2 || n >= 94 || o >= 94 || t[i] === "pier") && (r[i] = 1);
    }
    for (let i of Ur) r[ra(i.x, i.y)] = 1;
    for (let i of e) h4(i) || (n1(i, (n) => r[n] = 1), (i.kind === "ruin" || i.footprint) && (r[ra(i.x + Math.min(2, i.w - 1), i.y + i.h)] = 1), i.kind === "boat" && n1(i, (n) => {
      for (let o = -2; o <= 2; o++) r.fill(1, n + o * 96 - 2, n + o * 96 + 3);
    }));
    return r;
  }
  function Sk(e, t) {
    let r = new Uint8Array(Mo), i = new Uint8Array(Mo), n = new Uint16Array(Mo);
    for (let c of t) n1(c, (u) => r[u] = 1);
    let o = ra(qt.x, qt.y);
    if (r[o] || e[o] === "sea") return false;
    let s = 0, l = 1;
    n[0] = o, i[o] = 1;
    let a = [-1, 1, -96, 96];
    for (; s < l; ) {
      let c = n[s++];
      for (let u of a) {
        let d = c + u;
        e[d] && e[d] !== "sea" && !i[d] && !r[d] && (i[d] = 1, n[l++] = d);
      }
    }
    for (let c = 0; c < Mo; c++) if (!i[c] && !r[c] && e[c] !== "sea") return false;
    for (let c of t) {
      let u = false;
      if (n1(c, (d) => {
        !u && a.some((f) => i[d + f]) && (u = true);
      }), !u) return false;
    }
    return true;
  }
  function Ek(e, t) {
    let r = /* @__PURE__ */ new Set([ra(t.x, t.y)]);
    for (let i of r) {
      if (i < 96 || i >= Mo - 96 || i % 96 === 0 || i % 96 === 95) return true;
      for (let n of [-1, 1, -96, 96]) e[i + n] === "sea" && r.add(i + n);
    }
    return false;
  }
  function s1(e, t) {
    let r = o1(t);
    if (!r) return "无法读取自绘地形。";
    if (!r.size) return "";
    let i = _p(e), n = e.terrain.slice(), o = e.objects.filter((s) => !h4(s) || !r.has(ra(s.x, s.y)));
    for (let [s, l] of r) {
      if (i[s]) return "建筑、入口、码头和已有物资需要保留。";
      l === "tree" ? (n[s] = "grass", o.push({ kind: "tree", id: "sapling" + s, x: s % 96, y: s / 96 | 0, w: 1, h: 1, seed: s * 101 })) : n[s] = l;
    }
    return Sk(n, o) ? o.some((s) => s.kind === "boat" && !Ek(n, s)) ? "这笔会封住航道。请给码头留一条通往外海的水路。" : (e.terrain = n, e.objects = o, "") : "这笔会阻断通路。请留出陆路，让所有建筑和物资都能到达。";
  }
  function m4(e, t, r = 1) {
    let i = /* @__PURE__ */ new Set(), n = r === 3 ? 1 : 0, o = t.x - e.x, s = t.y - e.y, l = Math.max(1, Math.abs(o), Math.abs(s));
    for (let a = 0; a <= l; a++) {
      let c = Math.round(e.x + a / l * o), u = Math.round(e.y + a / l * s);
      for (let d = u - n; d <= u + n; d++) for (let f = c - n; f <= c + n; f++) f >= 0 && f < 96 && d >= 0 && d < 96 && i.add(ra(f, d));
    }
    return i;
  }
  var a1 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_", v4 = ["house", "villa", "office", "school", "hospital", "factory", "market", "books", "toys", "diner", "fuel"];
  var Ak = [["hospital", /hospital|clinic|medical|pharmacy|healthcare|医院|诊所/], ["school", /school|university|college|kindergarten|学校|大学/], ["factory", /industrial|factory|warehouse|workshop|manufactur|工厂|仓库/], ["fuel", /\bfuel\b|petrol|gas_station|加油站/], ["books", /book|library|书店|图书馆/], ["toys", /toy|玩具/], ["diner", /restaurant|diner|food|cafe|bakery|bar\b|餐|咖啡/], ["market", /retail|supermarket|market|mall|convenience|shop|商店|超市/], ["villa", /villa|bungalow|detached|别墅/], ["office", /office|commercial|business|办公|写字楼/], ["house", /house|residen|apartment|home|domestic|flat|dormitory|住宅|居住/]];
  function Ok(e, t) {
    let r = (c) => typeof e[c] == "string" || typeof e[c] == "number" ? String(e[c]).slice(0, 64) : "", i = ["amenity", "shop", "office", "use", "building:use", "class", "kind", "building", "type", "landuse", "usage"].map(r).join(" ").toLowerCase();
    if ((!e.building || e.building === "no") && (/water|park\b|plaza|grass|forest|road|garden|landscape|cemetery|farmland|pedestrian/.test(i) || e.natural || e.waterway || e.highway || e.leisure || e.boundary || e.building === "no")) return;
    let n = Number(r("building:levels") || r("levels") || r("floors") || r("num_floors")), o = parseFloat(r("height") || r("building:height")), s = Number.isFinite(n) && n > 0 ? n : Number.isFinite(o) && o > 0 ? o / 3.3 : 0, l = Ak.find(([, c]) => c.test(i))?.[0], a = l || (e.office && e.office !== "no" || s >= 5 || t >= 28 ? "office" : "house");
    return { use: a, level: s > 0 ? Math.min(4, Math.max(1, Math.round(s))) : 0, priority: l && !["house", "villa", "office"].includes(a) ? 2 : l ? 1 : 0 };
  }
  var Lp = (e) => e.reduce((t, [r, i], n) => {
    let [o, s] = e[(n + 1) % e.length];
    return t + r * s - i * o;
  }, 0), y4 = (e) => Math.max(0, Math.min(7, Math.round(e * 7)));
  function Tk(e, t, r, i, n) {
    let o = [];
    for (let [l, a] of e) {
      let c = y4((l - t) / i), u = y4((a - r) / n);
      (!o.length || o.at(-1)[0] !== c || o.at(-1)[1] !== u) && o.push([c, u]);
    }
    if (o.pop(), o.length < 3 || o.length > 192) return "";
    for (; o.length > 3; ) {
      let l = 1 / 0, a = -1;
      for (let c = 0; c < o.length; c++) {
        let [u, d] = o[(c + o.length - 1) % o.length], [f, y] = o[c], [g, M] = o[(c + 1) % o.length], p = Math.abs((f - u) * (M - d) - (y - d) * (g - u));
        p < l && (l = p, a = c);
      }
      if (l && o.length <= 8) break;
      o.splice(a, 1);
    }
    let s = Lp(o);
    return Math.abs(s) < 9 || Math.abs(s) === 98 ? "" : (s < 0 && o.reverse(), o.map(([l, a]) => a1[l * 8 + a]).join(""));
  }
  function b4(e, t) {
    let r = "";
    for (let i = 0; i < t; i++) r = a1[e & 63] + r, e >>>= 6;
    return r;
  }
  function g4(e, t, r) {
    let i = 0;
    for (let n = 0; n < r; n++) {
      let o = a1.indexOf(e[t + n]);
      if (o < 0) return -1;
      i = i * 64 + o;
    }
    return i;
  }
  function w4(e, t) {
    let r = e?.type === "FeatureCollection" ? e.features : [e];
    if (!Array.isArray(r) || r.length > 15e3) throw Error("请使用较小的建筑文件。");
    let i = [], n = 0;
    for (let a of r) {
      let c = a?.type === "Feature" ? a.geometry : a, u = c?.type === "Polygon" ? [c.coordinates] : c?.type === "MultiPolygon" ? c.coordinates : [];
      if (!Array.isArray(u)) throw Error("建筑轮廓格式不正确。");
      for (let d of u) {
        let f = d?.[0];
        if (!Array.isArray(f) || f.length < 4 || f[0]?.[0] !== f.at(-1)?.[0] || f[0]?.[1] !== f.at(-1)?.[1]) throw Error("建筑外轮廓需要闭合。");
        if ((n += f.length) > 12e4) throw Error("建筑点位过多，请缩小街区。");
        if (!t || !Number.isFinite(t.metres) || t.metres < 1 || t.metres > 3e4 || !Number.isFinite(t.lat) || Math.abs(t.lat) > 89 || !Number.isFinite(t.lon) || Math.abs(t.lon) > 180) throw Error("请使用跨度 30 公里以内的 WGS84 街区。");
        let y = 59 * 111320 / t.metres, g = Math.cos(t.lat * Math.PI / 180), M = 1 / 0, p = 1 / 0, m = -1 / 0, T = -1 / 0, A = f.map((v) => {
          if (!Array.isArray(v) || !Number.isFinite(v[0]) || !Number.isFinite(v[1]) || Math.abs(v[0]) > 180 || Math.abs(v[1]) > 89) throw Error("请使用 WGS84 经纬度。");
          let b = (v[0] - t.lon) * g * y + 29.5, k = (t.lat - v[1]) * y + 29.5;
          return M = Math.min(M, b), m = Math.max(m, b), p = Math.min(p, k), T = Math.max(T, k), [b, k];
        }), S = Math.round((M + m) / 2), V = Math.round((p + T) / 2), $ = m - M, N = T - p, O = Math.abs(Lp(A)) / 2;
        if (S < 0 || S >= 60 || V < 0 || V >= 60 || O < 1e-6 || $ > 60 || N > 60) continue;
        let R = Ok(a?.properties || {}, O);
        if (!R) continue;
        let F = (v) => Math.min(9, Math.max(2, Math.round(v))), W = F($), H = F(N), D = Tk(A, M, p, $, N);
        i.push({ ...R, x: S, y: V, w: W, h: H, shape: D, area: O });
      }
    }
    if (!i.length) return;
    i.sort((a, c) => c.priority - a.priority || c.area - a.area || a.y - c.y || a.x - c.x);
    let o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
    for (let a of i) {
      let c = a.x + ":" + a.y + ":" + a.w + ":" + a.h;
      if (s.has(c)) {
        a.skip = true;
        continue;
      }
      s.add(c);
      let u = Math.floor(a.x / 6) + 10 * Math.floor(a.y / 6);
      a.rank = o.get(u) || 0, o.set(u, a.rank + 1);
    }
    i.sort((a, c) => (a.rank ?? 1 / 0) - (c.rank ?? 1 / 0));
    let l = "F" + b4(i.length, 3);
    for (let a of i) {
      if (a.skip) continue;
      let c = a.x << 24 | a.y << 18 | a.w - 2 << 15 | a.h - 2 << 12 | v4.indexOf(a.use) << 8 | a.level << 5 | a.shape.length, u = b4(c, 5) + a.shape;
      if (l.length + u.length <= 1550 && (l += u), l.length + 5 > 1550) break;
    }
    return l;
  }
  function Pp(e) {
    if (typeof e != "string" || e[0] !== "F" || e.length < 9 || e.length > 1550) return;
    let t = g4(e, 1, 3);
    if (t < 1 || t > 3e4) return;
    let r = [];
    for (let i = 4; i < e.length; ) {
      let n = g4(e, i, 5);
      i += 5;
      let o = n >>> 24, s = n >>> 18 & 63, l = 2 + (n >>> 15 & 7), a = 2 + (n >>> 12 & 7), c = v4[n >>> 8 & 15], u = n >>> 5 & 7, d = n & 31;
      if (n < 0 || o >= 60 || s >= 60 || !c || u > 4 || d > 8 || d > 0 && d < 3 || i + d > e.length) return;
      let f = [];
      for (let y = 0; y < d; y++) {
        let g = a1.indexOf(e[i++]);
        if (g < 0) return;
        f.push([g >> 3, g & 7]);
      }
      if (f.length && Lp(f) < 9) return;
      r.push({ x: o + 18, y: s + 14, w: l, h: a, use: c, level: u, shape: f });
    }
    if (!(!r.length || r.length > t)) return { source: t, lots: r };
  }
  var k4 = (e) => !!Pp(e);
  function I4(e, t, r, i) {
    let n = { source: e.source, placed: 0, shifted: 0, ignored: 0 }, o = e.lots.length <= 8, s = o ? 14 : 2;
    for (let l of e.lots) {
      if (n.placed >= i) break;
      let a, c = 1 / 0;
      for (let f = 0; f <= (o ? 7 : 2); f++) {
        let y = Math.max(2, l.w - f), g = Math.max(2, l.h - f);
        if (f && y === 2 && g === 2 && Math.max(l.w, l.h) < f + 2) break;
        let M = Math.round(l.x - (y - 1) / 2), p = Math.round(l.y - (g - 1) / 2);
        for (let m = -s; m <= s; m++) for (let T = -s; T <= s; T++) {
          let A = T * T + m * m + f * 3;
          if (A >= c || T * T + m * m > s * s) continue;
          let S = M + T, V = p + m;
          S < 3 || V < 3 || S + y > 92 || V + g > 92 || t(S, V, y, g, true) && (c = A, a = { x: S, y: V, w: y, h: g });
        }
        if (c <= 3) break;
      }
      if (!a) continue;
      let u = ["hospital", "factory"].includes(l.use) ? l.use : "ruin", d = { kind: u, footprint: true, surveyLevels: l.level, outline: l.shape };
      r(a, d, u === "ruin" ? l.use : void 0), n.placed++, c && n.shifted++;
    }
    return n.ignored = n.source - n.placed, n;
  }
  function Li(e, t, r = "") {
    let i = (e.d.layoutSeed ?? 31) >>> 0;
    for (let n of t.id + "|" + r) i = Math.imul(i ^ n.charCodeAt(0), 16777619) >>> 0;
    return i = Math.imul(i ^ i >>> 16, 2146121005), i = Math.imul(i ^ i >>> 15, 2221713035), (i ^ i >>> 16) >>> 0;
  }
  function ia(e) {
    return (t) => (e = Math.imul(e, 1664525) + 1013904223 >>> 0, Math.floor(e / 4294967296 * t));
  }
  var na = (e) => e.kind === "ruin" ? e.style || "house" : e.kind;
  function Gn(e, t) {
    if (e.d.sandbox && t.footprint && t.surveyLevels) return t.surveyLevels;
    if (!e.d.sandbox || t.id === e.d.starterId) return 1;
    let r = Li(e, t, "floors") % 2;
    return { villa: 2 + r, house: 1 + r, hospital: 2 + r, school: 2, office: 3 + r, factory: 1 + r, tower: 2 }[na(t)] || 1;
  }
  var Ck = { cargo: [3, 0, 4, 8], container: [3, 0, 4, 8], car: [4, 3, 3, 5], boat: [2, 1, 6, 7] }, sd = { fuel: ["维修间", "便利店"], books: ["阅览室", "书架区"], diner: ["厨房", "餐厅"], toys: ["体验区", "展厅"], market: ["仓库", "卖场"], office: ["办公室", "会议室", "档案室", "茶水间"], school: ["教室", "图书室", "医务室", "教研室"], hospital: ["病房", "药房", "诊室", "护士站"], house: ["卧室", "客厅", "厨房", "书房"], villa: ["卧室", "客厅", "厨房", "书房"], tower: ["信号室", "值班室"], factory: ["车间", "库房"] }, Nk = { fuel: [["chest", "备用油桶", "维修间"], ["bench", "检修台", "维修间"], ["shelf", "饮料架", "便利店"], ["locker", "制服柜", "维修间"], ["fridge", "便当柜", "便利店"], ["machine", "配件箱", "维修间"]], books: [["shelf", "工具书架", "书架区"], ["shelf", "文学书架", "书架区"], ["desk", "收银桌", "书架区"], ["fridge", "冷饮柜", "阅览室"], ["sofa", "读者沙发", "阅览室"], ["desk", "检索台", "阅览室"]], diner: [["fridge", "保鲜柜", "厨房"], ["shelf", "蔬菜架", "厨房"], ["shelf", "饮料架", "餐厅"], ["bench", "炉灶台", "厨房"], ["bench", "餐桌", "餐厅"], ["med", "急救箱", "厨房"]], toys: [["shelf", "模型柜", "展厅"], ["shelf", "玩偶架", "展厅"], ["bag", "礼品袋", "展厅"], ["bench", "手工桌", "体验区"], ["machine", "游戏机", "体验区"], ["desk", "收银台", "展厅"]], market: [["shelf", "罐头架", "卖场"], ["shelf", "饮料架", "卖场"], ["fridge", "生鲜柜", "卖场"], ["med", "药品柜", "卖场"], ["locker", "更衣柜", "仓库"], ["chest", "到货箱", "仓库"], ["desk", "收银台", "卖场"]], house: [["locker", "衣橱", "卧室"], ["desk", "写字桌", "书房"], ["shelf", "杂物架", "客厅"], ["bag", "旅行包", "卧室"], ["bed", "床头箱", "卧室"], ["fridge", "家用冰箱", "厨房"], ["sofa", "沙发夹层", "客厅"]], school: [["locker", "书包柜", "教室"], ["desk", "讲台", "教室"], ["shelf", "图书架", "图书室"], ["desk", "教师办公桌", "教研室"], ["desk", "课桌", "教室"], ["shelf", "教具架", "教研室"], ["med", "医务药箱", "医务室"]], office: [["locker", "文件柜", "档案室"], ["desk", "办公桌", "办公室"], ["shelf", "茶水架", "茶水间"], ["bag", "公文包", "会议室"], ["desk", "会议桌", "会议室"], ["desk", "电脑桌", "办公室"], ["shelf", "档案架", "档案室"]], hospital: [["med", "药品柜", "药房"], ["desk", "护士台", "护士站"], ["fridge", "冷藏柜", "药房"], ["med", "急救箱", "诊室"], ["bag", "随身包", "病房"], ["bed", "病床抽屉", "病房"], ["bed", "诊疗床", "诊室"]], factory: [["chest", "料箱", "库房"], ["bench", "装配台", "车间"], ["shelf", "零件架", "库房"], ["locker", "工衣柜", "库房"], ["bag", "工具包", "车间"], ["machine", "车床工具屉", "车间"]] }, as = ({ x: e, y: t }) => 10 * t + e, x4 = (e, t) => e.x >= t.x && e.x < t.x + t.w && e.y >= t.y && e.y < t.y + t.h;
  function M4(e, t) {
    for (let r = e.length - 1; r > 0; r--) {
      let i = t(r + 1);
      [e[r], e[i]] = [e[i], e[r]];
    }
    return e;
  }
  function S4(e) {
    return [e - 10, e + 10, e % 10 ? e - 1 : -1, e % 10 < 9 ? e + 1 : -1];
  }
  function E4(e, t, r, i, n = []) {
    let o = na(t), s = Gn(e, t), l = ia(Li(e, t, "floor" + r)), [a, c, u, d] = Ck[o] || [0, 0, 10, 8], f = { x: a, y: c, w: u, h: d }, y = [], g = [], M = [], p = [], m = [], T = (H, D, v) => {
      (v ? p : y).push({ x: H, y: D });
    }, A = (H, D, v, b, k) => M.push({ x: H, y: D, w: v, h: b, name: k }), S = M4([...sd[o] || []], l);
    if (["hospital", "school", "office"].includes(o)) {
      let H = 3 + l(2), D = 6;
      for (let v = 0; v < 2; v++) {
        let b = v ? D + 1 : 0, k = v ? 9 - D : H, h = 3 + l(2), x = l(h), E = h + 1 + l(7 - h);
        for (let j = 0; j < 8; j++) T(v ? D : H, j, j === x || j === E);
        for (let j = b; j < b + k; j++) T(j, h, false);
        A(b, 0, k, h, S[v * 2]), A(b, h + 1, k, 7 - h, S[v * 2 + 1]);
      }
      A(H + 1, 0, D - H - 1, 8, "走廊");
    } else if (o === "house" || o === "villa") {
      let H = 3 + l(2), D = 3 + l(2), v = 1 + l(D - 1), b = D + 1 + l(7 - D), k = l(H), h = H + 1 + l(9 - H);
      for (let x = 0; x < 8; x++) T(H, x, x === v || x === b);
      for (let x = 0; x < 10; x++) x !== H && T(x, D, x === k || x === h);
      A(0, 0, H, D, S[0]), A(H + 1, 0, 9 - H, D, S[1]), A(0, D + 1, H, 7 - D, S[2]), A(H + 1, D + 1, 9 - H, 7 - D, S[3]);
    } else if (o === "market" || o === "diner" || o === "fuel") {
      let H = 2 + l(2), D = 1 + l(7);
      for (let v = 0; v < 10; v++) T(v, H, v === D || v === D + 1);
      A(0, 0, 10, H, sd[o][0]), A(0, H + 1, 10, 7 - H, sd[o][1]);
    } else if (o === "books" || o === "toys") {
      let H = l(2), D = H ? 3 : 6, v = 1 + l(5);
      for (let b = 0; b < 8; b++) T(D, b, b === v || b === v + 1);
      A(0, 0, D, 8, sd[o][H ? 0 : 1]), A(D + 1, 0, 9 - D, 8, sd[o][H ? 1 : 0]);
    } else if (o === "factory" || o === "tower") {
      let H = 2 + l(3), D = l(8);
      for (let v = 0; v < 10; v++) T(v, H, v === D || v === D + 1 || v === D + 2);
      A(0, 0, 10, H, S[0]), A(0, H + 1, 10, 7 - H, S[1]);
    }
    let V = Array.from({ length: 80 }, (H, D) => ({ x: D % 10, y: Math.floor(D / 10) })).filter((H) => x4(H, f)), $ = new Set(V.map(as)), N = /* @__PURE__ */ new Set([65, 75, ...p.map(as)]);
    for (let H of y) $.delete(as(H));
    let O = [];
    function R(H) {
      $.delete(H);
      let D = /* @__PURE__ */ new Set([75]);
      for (let b of D) for (let k of S4(b)) $.has(k) && D.add(k);
      let v = D.size === $.size && [...O, H].every((b) => S4(b).some((k) => D.has(k)));
      return $.add(H), v;
    }
    function F(H) {
      let D = M4(V.filter((h) => $.has(as(h)) && !N.has(as(h))), l), v = (h) => h.x === a || h.x === a + u - 1 || h.y === c || h.y === c + d - 1, b = (h) => (H && x4(h, H) ? 10 : 0) + (v(h) ? 2 : 0) - (h.x === 5 ? 2 : 0);
      D.sort((h, x) => b(x) - b(h));
      let k = D.find((h) => R(as(h)));
      return k ? (O.push(as(k)), $.delete(as(k)), k) : null;
    }
    for (let H of ["up", "down"]) {
      if (H === "up" ? r === s - 1 : !r) continue;
      let D = F({ x: H === "up" ? 0 : 7, y: 0, w: 3, h: 4 });
      D && g.push({ ...D, id: H, name: H === "up" ? "上楼" : "下楼" });
    }
    return (Nk[o === "villa" ? "house" : o] || i).forEach(([H, D, v], b) => {
      let k = F(M.find((h) => h.name === v));
      k && m.push({ ...k, index: b, type: H, name: D });
    }), n.forEach(([H, D, v, b], k) => {
      let h = F(M.find((x) => x.name === v));
      h && m.push({ ...h, index: 20 + k, type: H, name: D, supply: b, fixture: true });
    }), { style: o, floor: r, floors: s, bounds: f, walls: y, stairs: g, zones: M, gaps: p, props: m };
  }
  var gn = { fuel: "海湾加油站", books: "潮声书店", diner: "港湾饭店", toys: "鲸鱼玩具店", market: "邻里超市" };
  function R4(e, t) {
    switch (e.style) {
      case "fuel":
        return [[["petrol", 2]], ["parts"], ["water"], [t("boots", "jacket")], ["food"], [t("parts", "petrol")]];
      case "books":
        return [["book"], [["book", 2]], [t("book", "chip")], ["water"], [t("shirt", "fiber")], ["parts"]];
      case "diner":
        return [[["food", 2]], [["grain", 2]], ["water"], ["wood"], [t("food", "water")], ["meds"]];
      case "toys":
        return [["toy"], [["toy", 2]], [t("toy", "book")], ["parts"], [t("chip", "fiber")], ["water"]];
      case "market":
        return [[["food", 3]], [["water", 3]], ["grain"], ["meds"], [t("shirt", "coat")], [t("toy", "book", "chip")], ["parts"]];
      default:
        return null;
    }
  }
  var Bt = (e, t) => e + 96 * t, bn = [1, -1, 96, -96], c1 = [1, 97, 96, 95, -1, -97, -96, -95], Xi = (e, t, r, i, n) => {
    for (let o = t; o < t + i; o++) for (let s = e; s < e + r; s++) n(Bt(s, o));
  }, ad = { factory: [4, 4], tower: [2, 2], hospital: [4, 3], ruin: [4, 3], car: [2, 1], cargo: [3, 1] }, ld = /* @__PURE__ */ new Set(["hospital", "tower", "factory", "ruin"]), A4 = (e) => e % 12 < 2 || e % 12 === 11, O4 = (e, t) => e > 13 && e < 83 && t >= 13 && t < 68;
  function d1(e, t) {
    for (let r = e.length - 1; r > 0; r--) {
      let i = t(r + 1);
      [e[r], e[i]] = [e[i], e[r]];
    }
    return e;
  }
  function u1(e) {
    if (e.d.cityVersion !== 1) return;
    if (e.d.region) {
      let b = oa(e.d.region, e.d.layoutSeed, e.d.zoning);
      for (let k = 0; k < Pi; k++) e.terrain[k] = b.terrain[k];
      e.objects = b.objects, b.homes.some((k) => k.id === e.d.starterId) || (e.d.starterId = b.starterId), e.site?.terrain?.length === Pi && (e.site.terrain = b.terrain.slice());
      return;
    }
    let t = e.terrain, r = [], i = new Uint8Array(9216), n = new Uint8Array(9216), o = (b) => ia(Li(e, { id: b }, "city1")), s = o("roads"), l = (b, k = true) => {
      Xi(b.x, b.y, b.w || 1, b.h || 1, (h) => i[h] = 1), k && r.push(b);
    }, a = { x: 43, y: 44, w: 4, h: 3 };
    for (let b of [a, { x: 45, y: 53 }, { x: 49, y: 44 }]) l(b, false);
    let c = (b) => {
      let k = true;
      return Xi(b.x - 1, b.y - 1, b.w + 2, b.h + 2, (h) => {
        (i[h] || t[h] === "sea" || !t[h]) && (k = false);
      }), Xi(b.x, b.y, b.w, b.h, (h) => {
        (n[h] || ["road", "pier", "sand"].includes(t[h])) && (k = false);
      }), k;
    };
    for (let b of [...Ur, qt]) n[Bt(b.x, b.y)] = 1;
    for (let b = 0; b < 96; b++) for (let k = 0; k < 96; k++) {
      let h = Bt(k, b), x = t[h];
      x === "sea" || x === "pier" || x === "sand" || !O4(k, b) || (A4(k) || A4(b) ? t[h] = "road" : (x === "road" || x === "dirt") && (t[h] = "grass"));
    }
    let u = e.objects.filter((b) => ld.has(b.kind)), d = { i0: [50, 50], i5: [50, 51] };
    for (let b of e.objects) if (["boat", "file", "survivor"].includes(b.kind)) l(b);
    else if (b.id.startsWith("i") && !["i12", "i13", "i16", "i22"].includes(b.id)) {
      let [k, h] = d[b.id] || [b.x, b.y];
      l({ ...b, x: k, y: h });
    }
    let f = [];
    for (let b = 1; b <= 5; b++) for (let k = 1; k <= 6; k++) {
      let h = k * 12 + 2, x = b * 12 + 2, E = o("block" + k + "-" + b), j = k === 6 || k === 5 && b === 5 ? "industrial" : k >= 3 && b < 4 || k === 4 ? "high" : "residential", w = j === "residential" && E(6) === 0, Y = d1([[0, 0], [5, 0], [0, 5], [5, 5]], E);
      for (let [U, q] of Y) {
        let B = q ? E(2) : 0;
        f.push({ x: h + U, y: x + q + B, park: w, type: j, rank: E(1e4), dx: U, dy: q });
      }
    }
    let y = [], g = [], M = (b, k, h) => g.reduce((x, E) => E.style === b ? Math.min(x, Math.abs(E.x - k) + Math.abs(E.y - h)) : x, 1 / 0), p = (b, k, h) => {
      let [x, E] = ad[b.kind], j = [];
      for (let B of f) {
        let _ = B.x, Q = Math.min(B.y, Math.floor(B.y / 12) * 12 + 11 - E);
        if (!c({ x: _, y: Q, w: x, h: E })) continue;
        let K = h && gn[h] ? M(h, _, Q) : 1 / 0, Z = Math.abs(_ - k.x) + Math.abs(Q - k.y) + B.rank / 450 + (B.park ? 15 : 0) + Math.max(0, 18 - K) * 4;
        j.push({ x: _, y: Q, w: x, h: E, score: Z });
      }
      j.sort((B, _) => B.score - _.score);
      let w = j[0];
      if (!w) return;
      let { x: Y, y: U } = w, q = { ...b, x: Y, y: U, w: x, h: E, style: h, seed: s(1e6) };
      l(q), g.push(q), q.kind === "factory" && y.push(q);
    };
    for (let b of u.filter((k) => k.kind !== "ruin")) p(b, b);
    let m = Object.keys(gn);
    for (let b = 0; b < m.length; b++) for (let k = 0; k < 2; k++) {
      let [h, x] = [[50, 34], [36, 36], [46, 54], [37, 50], [52, 38], [64, 56], [30, 28], [72, 20], [24, 42], [48, 19]][b + 5 * k];
      p({ kind: "ruin", id: "shop" + b + "-" + k }, { x: h, y: x }, m[b]);
    }
    let T = ["house", "villa", "office", "school", "house", "office", "villa", "school"], A = 0;
    for (let b of u.filter((k) => k.kind === "ruin")) p(b, b, T[(A++ + e.d.layoutSeed) % T.length]);
    for (let b of f) {
      if (b.park || s(100) > { high: 82, industrial: 48, residential: 59 }[b.type]) continue;
      let k = m.filter((U) => M(U, b.x, b.y) >= 20), h = b.type === "high" ? ["office", "house", "house", "villa", ...k] : b.type === "industrial" ? ["office", "factory", "factory", ...k] : ["house", "house", "villa", "school", ...k], x = h[s(h.length)], E = x === "factory" ? "factory" : "ruin", [j, w] = ad[E], Y = { x: b.x, y: b.y, w: j, h: w, kind: E, style: E === "ruin" ? x : void 0, id: "lot" + Bt(b.x, b.y), seed: s(1e6) };
      c(Y) && (l(Y), g.push(Y), E === "factory" && y.push(Y));
    }
    for (let b of [...g, a]) Xi(b.x - 1, b.y - 1, b.w + 2, b.h + 2, (k) => {
      ["grass", "dirt", "concrete"].includes(t[k]) && (t[k] = "concrete");
    });
    let S = new Int32Array(9216), V = new Uint8Array(9216), $ = Bt(qt.x, qt.y);
    S[0] = $, V[$] = 1;
    for (let b = 0, k = 1; b < k; b++) for (let h of bn) {
      let x = S[b] + h;
      V[x] || i[x] || !t[x] || t[x] === "sea" || (V[x] = 1, S[k++] = x);
    }
    function N(b) {
      if (n[b] || !V[b] || i[b]) return false;
      let k = 0, h = 0;
      for (let x = 0; x < 8; x++) {
        let E = b + c1[x];
        !(x % 2) && V[E] && k++, !V[E] && V[b + c1[(x + 1) % 8]] && h++;
      }
      return k > 0 && h <= 1 && bn.every((x) => !i[b + x] || bn.some((E) => x + E && V[b + x + E]));
    }
    function O(b, k, h) {
      let [x, E] = ad[b] || [1, 1], j = Bt(k, h);
      if (x === 1 ? !N(j) : !c({ x: k, y: h, w: x, h: E }) || !V[j]) return false;
      if (x > 1) {
        let w = true;
        if (Xi(k - 1, h - 1, x + 2, E + 2, (Y) => {
          V[Y] || (w = false);
        }), !w) return false;
      }
      return l({ id: "street" + j, kind: b, x: k, y: h, w: x, h: E, seed: s(1e6) }), Xi(k, h, x, E, (w) => V[w] = 0), true;
    }
    for (let b of g.filter((k) => k.style === "fuel")) for (let [k, h] of [[1, 3], [3, 3], [-1, 1], [4, 1], [2, -1]]) if (t[Bt(b.x + k, b.y + h)] === "concrete" && O("barrel", b.x + k, b.y + h)) break;
    let R = [], F = [], W = [], H = [], D = [];
    for (let b = 2; b < 94; b++) for (let k = 2; k < 94; k++) {
      let h = Bt(k, b), x = t[h];
      !V[h] || n[h] || k >= 40 && k <= 54 && b >= 41 && b <= 55 || x === "sea" || x === "pier" || x === "road" || (x === "grass" && (O4(k, b) ? W.push([k, b]) : H.push([k, b])), (x === "concrete" || x === "dirt") && F.push([k, b]), (t[h + 96] === "road" || t[h - 96] === "road") && R.push([k, b]), (b >= 66 && k > 56 || y.some((E) => Math.abs(E.x - k) + Math.abs(E.y - b) < 9)) && D.push([k, b]));
    }
    function v(b, k, h) {
      d1(b, s);
      for (let [x, E] of b) if (O(k, x, E) && !--h) break;
    }
    v(D, "cargo", 4), v(R, "car", 13), v(R, "lampPost", 33), v(F, "scrap", 28), v(F, "barrel", 5), v(F, "cache", 4), v(F, "crate", 6), v(W, "rock", 18), v(W, "herb", 26), v(W, "tree", 110), v(H, "rock", 54), v(H, "herb", 34), v(H, "tree", 264), e.objects = r, e.site?.terrain?.length === t.length && (e.site.terrain = t.slice());
  }
  var j4 = { nyc: { lots: 106, pavement: 86, trees: 215, cars: 19 }, la: { lots: 75, pavement: 39, trees: 277, cars: 31 }, tokyo: { lots: 116, pavement: 75, trees: 202, cars: 17 }, sg: { lots: 81, pavement: 55, trees: 353, cars: 19 }, canal: { lots: 99, pavement: 73, trees: 244, cars: 19 }, old: { lots: 102, pavement: 69, trees: 245, cars: 13 }, coast: { lots: 79, pavement: 40, trees: 285, cars: 22 }, radial: { lots: 97, pavement: 64, trees: 263, cars: 25 } }, Dp = (e) => e.kind === "ruin" && (e.style === "house" || e.style === "villa"), Rk = ["house", "villa", "office", "school", ...Object.keys(gn)], Pi = 9216, Fp = (e, t) => {
    let r = new Uint8Array(Pi), i = new Int32Array(Pi);
    i[0] = Bt(qt.x, qt.y), r[i[0]] = 1;
    for (let n = 0, o = 1; n < o; n++) for (let s of bn) {
      let l = i[n] + s;
      e[l] && e[l] !== "sea" && !r[l] && !t?.[l] && (r[l] = 1, i[o++] = l);
    }
    return r;
  }, T4 = (e, t) => e > 1 && t > 1 && e < 94 && t < 94;
  function jk(e, t, r) {
    let i = Array(Pi).fill("sea"), n = new Uint8Array(Pi), o = t(64) / 10, s = (p) => t(p * 2 + 1) - p, l = (p, m) => 1.7 * Math.sin(p * 0.18 + o) + 0.95 * Math.cos(m * 0.41 + o) + 0.6 * Math.sin((p + m) * 0.7), a = e === "nyc", c = e === "la", u = e === "tokyo", d = (p, m, T, A, S, V) => ((p - T) / S) ** 2 + ((m - A) / V) ** 2, f = s(2);
    for (let p = 3; p < 93; p++) for (let m = 3; m < 93; m++) {
      let T = Bt(m, p), A = l(m, p), S = l(p, m), V, $;
      if (a) {
        let N = 12 + 0.22 * p + Math.max(0, p - 38) * 0.28 + S, O = 67 - 0.13 * p - Math.max(0, p - 45) * 0.32 + 0.75 * S;
        V = p > 6 + A && p < 77 + A && m > 4 + S && m < 91 + S && Math.abs(m - N) > 2.4 && Math.abs(m - O) > 2.2, $ = m >= 35 + f && m < 47 + f && p >= 15 && p < 35 || d(m, p, 79, 62, 7, 5) < 1;
      } else if (c) {
        let N = 7 + 0.045 * p + Math.max(0, p - 42) * 0.3 + 2 * Math.sin(0.12 * p) + S;
        V = m > N && m < 92 + S && p > 7 + A && p < 77 + A + 6 * Math.cos(m * 0.09 + o), $ = p < 15 + A + Math.max(0, m - 50) * 0.17 || d(m, p, 31 + f, 56, 7, 5) < 1;
      } else if (u) {
        let N = 65 + 4 * Math.sin(p * 0.12 + o) + 0.55 * S;
        V = m > 5 + S && m < 91 + S && p > 5 + A && p < 80 + A && Math.abs(m - N) > 1.65 && !(p > 54 + A && m > 63 + S && m < 74 + 0.32 * (p - 54) + S), $ = d(m, p, 40 + f, 32, 9, 6) < 1 || d(m, p, 19, 63, 5, 8) < 1, d(m, p, 40 + f, 32, 7, 5) < 1 && d(m, p, 40 + f, 32, 5, 3) > 1 && m < 43 + f && (V = false);
      } else if (e === "canal") {
        let N = m + f, O = p - f;
        V = m > 4 + S && m < 92 + S && p > 6 + A && p < 78 + A && !((N >= 16 && N <= 18 || N >= 35 && N <= 37 || N >= 59 && N <= 61 || N >= 81 && N <= 83) && O < 72 || (O >= 23 && O <= 25 || O >= 57 && O <= 59) && N > 12), $ = d(m, p, 27, 38, 6, 6) < 1 || d(m, p, 72, 16, 6, 6) < 1;
      } else if (e === "old") {
        let N = 33 + 9 * Math.sin(p * 0.12 + o) + S;
        V = m > 6 + S && m < 91 + S && p > 5 + A && p < 80 + A && Math.abs(m - N) > 1.35, $ = d(m, p, 47, 42, 37, 33) > 1 || d(m, p, 68, 29, 6, 5) < 1;
      } else if (e === "coast") {
        let N = 80 - 27 * Math.exp(-((p - 44) ** 2) / 190) + 7 * Math.cos(p * 0.077) + S;
        V = m > 5 + S && m < N && p > 5 + A && p < 80 + A || d(m, p, 75, 28, 8, 7) < 1 || d(m, p, 76, 54, 6, 5) < 1, $ = m < 13 + S || d(m, p, 36, 18, 8, 5) < 1 || d(m, p, 31, 59, 6, 6) < 1;
      } else if (e === "radial") V = d(m, p, 47, 43, 44 + S, 39 + A) < 1, $ = d(m, p, 48, 39, 7, 6) < 1 || d(m, p, 27, 24, 5, 5) < 1 || d(m, p, 67, 54, 6, 5) < 1;
      else {
        let N = 57 + 0.14 * (m - 40) + 4 * Math.sin(m * 0.15 + o);
        V = d(m, p, 48, 41, 43 + S, 35 + A) < 1, (m > 34 && Math.abs(p - N) < 1.8 || d(m, p, 65, 61, 9, 7) < 1) && (V = false), (d(m, p, 29, 72, 14 + S, 5) < 1 || d(m, p, 66, 74, 11, 4) < 1) && (V = true), $ = d(m, p, 39 + f, 21, 12, 11) < 1 || p < 16 + A || d(m, p, 76, 42, 7, 6) < 1 || m < 17 + S, d(m, p, 40 + f, 19, 6, 3) < 1 && (V = false);
      }
      V && (i[T] = "grass", n[T] = +$);
    }
    let y = (p, m = 2, T = "road", A = false) => {
      let S = Math.floor(m / 2);
      for (let V = 2; V < p.length; V += 2) {
        let $ = p[V - 2], N = p[V - 1], O = p[V] - $, R = p[V + 1] - N, F = Math.max(1, Math.abs(O), Math.abs(R));
        for (let W = 0; W <= F; W++) {
          let H = Math.round($ + O * W / F), D = Math.round(N + R * W / F);
          for (let v = 0; v < m; v++) for (let b = 0; b < m; b++) {
            let k = H + b - S, h = D + v - S, x = Bt(k, h);
            !T4(k, h) || !A && i[x] === "sea" || T === "dirt" && i[x] === "road" || (i[x] = T);
          }
          if (m === 1 && W) {
            let v = Bt(H, Math.round(N + R * (W - 1) / F));
            T4(H, D) && i[v] === "grass" && (i[v] = T);
          }
        }
      }
    }, g = (p, m = 3) => y(p, m, "road", true);
    if (a) {
      for (let p of [9, 24, 32 + f, 49 + f, 58, 74, 84]) y([p, 7 + t(5), p, 72 + t(4)], p === 49 + f || p === 74 ? 3 : 2);
      for (let p of [11, 19, 28, 39, 48, 57, 65, 73].map((m) => m + s(1))) p > 14 && p < 36 ? (y([7, p, 32 + f, p]), y([49 + f, p, 88, p])) : y([6, p, 89, p], p > 42 && p < 55 ? 3 : 2), [19, 39, 65].some((m) => Math.abs(p - m) <= 1) && g([9, p, 32 + f, p], 2), [28, 48, 65].some((m) => Math.abs(p - m) <= 1) && g([49 + f, p, 74, p], p > 40 && p < 56 ? 3 : 2);
      y([23, 10, 26, 23, 32, 38, 39, 51, 46, 69], 2), y([36 + f, 32, 42 + f, 25, 38 + f, 17], 1, "dirt");
    } else if (c) {
      for (let p of [19, 36, 53, 71, 84]) {
        let m = p + s(2);
        y([m, 16 + t(7), m, 53, m + s(4), 76], p === 53 ? 3 : 2);
        for (let T = 26 + t(4); T < 65; T += 10 + t(7)) y([m, T, m + 6 + t(6), T], 1);
      }
      for (let p of [22, 36, 49, 65]) {
        let m = p + s(2);
        y([9, m, 86, m], p === 49 ? 3 : 2);
      }
      y([16, 70, 32, 59, 47, 52, 61, 43, 72, 29, 87, 17], 3), y([14, 17, 10, 32, 14, 46, 23, 61, 31, 70, 43, 76], 2), y([21, 19, 25, 13, 37, 12, 46, 17, 57, 12, 68, 17, 72, 24], 1, "dirt");
    } else if (u) {
      y([18, 37, 23, 22, 39, 14, 55, 20, 64, 36, 57, 54, 41, 64, 25, 56, 18, 37].map((m) => m + s(2)), 2), y([8, 48, 25, 46, 39, 48, 52, 48, 73, 39, 89, 36], 3), y([13, 12, 34, 27, 49, 39, 61, 54, 63, 71], 2), y([25, 73, 34, 54, 45, 41, 53, 23, 70, 11], 2);
      for (let m of [19, 40, 51]) g([54, m, 75, m], 2);
      for (let m of [13, 27, 52, 80]) y([m, 9, m + s(4), 35, m + s(5), 74], 2);
      for (let m = 12; m < 76; m += 7 + t(4)) for (let T of [10, 33, 56, 76]) {
        let A = T + s(3), S = m + s(2);
        t(6) !== 0 && y([A, S, A + 7, S, A + 10, S + s(3), A + 19, S + s(3)], 1);
      }
    } else if (e === "canal") {
      for (let p of [12, 24, 40, 56, 65, 78, 87]) {
        let m = p - f;
        y([m, 9, m, 73], p === 40 ? 2 : 1);
        for (let T of [24 + f, 58 + f]) (p + T) % 3 && g([m, T - 4, m, T + 4], 2);
      }
      for (let p of [15, 29, 40, 52, 68]) {
        let m = p + f;
        y([7, m, 89, m], p === 40 ? 3 : 2);
        for (let T of [17, 36, 60, 82]) (p === 40 || (T + p) % 3 !== 0) && g([T - f - 4, m, T - f + 4, m], 2);
      }
    } else if (e === "old") {
      for (let p = 14; p < 87; p += 9 + t(6)) {
        let m = [];
        for (let T = 8; T < 79; T += 7) m.push(p + s(3), T);
        y(m, 1);
      }
      for (let p = 13; p < 77; p += 9 + t(4)) {
        let m = [];
        for (let T = 8; T < 92; T += 6) m.push(T, p + s(3));
        y(m, 1);
      }
      y([9, 34, 17, 29, 29, 27, 38, 34, 55, 34, 69, 23, 83, 21], 2), y([15, 65, 31, 58, 50, 51, 62, 53, 73, 60, 81, 60], 2);
      for (let p of [19, 35, 51, 68]) {
        let m = Math.round(33 + 9 * Math.sin(p * 0.12 + o));
        g([m - 5, p, m + 5, p], 2);
      }
      for (let [p, m] of [[53, 23], [42, 40], [63, 60]]) y([p, m, p + 3, m], 5, "concrete");
    } else if (e === "coast") {
      let p = [];
      for (let m = 8; m <= 75; m += 3) p.push(Math.round(73 - 27 * Math.exp(-((m - 44) ** 2) / 190) + 7 * Math.cos(m * 0.077)), m);
      y(p, 3), y([72, 24, 75, 28, 80, 29], 2), y([73, 53, 80, 54], 2);
      for (let m of [17, 29, 41, 58, 69]) {
        let T = m + s(2);
        y([T, 10, T + s(2), 32, T, 58, T - 4, 75], 2);
      }
      for (let m = 14; m < 78; m += 8 + t(6)) {
        let T = m + s(2);
        y([10, T, 32, T + 1, 54, T + s(2), 86, T + s(2)], 2);
      }
      y([14, 15, 34, 23, 46, 34, 34, 46, 21, 54, 17, 71], 1, "dirt");
    } else if (e === "radial") {
      let p = f * 0.08, m = (T, A) => [48 + Math.round(A * Math.cos(p + T * Math.PI / 4)), 39 + Math.round(A * 0.89 * Math.sin(p + T * Math.PI / 4))];
      for (let T = 0; T < 8; T++) y([...m(T, 8), ...m(T, 44)], T % 2 ? 2 : 3);
      for (let T of [9, 24, 36]) {
        let A = [];
        for (let S = 0; S <= 8; S++) A.push(...m(S, T));
        y(A, T === 36 ? 1 : 2);
      }
      y([43, 39, 48, 36, 53, 39, 48, 42, 43, 39], 1, "dirt");
    } else {
      y([10, 44, 18, 28, 30, 18, 53, 13, 69, 17, 82, 31, 84, 45, 75, 55, 59, 50, 34, 46, 10, 44], 2), y([18, 28, 25, 39, 40, 48], 1), y([52, 13, 47, 34, 54, 48, 74, 52, 85, 44], 2), y([14, 60, 28, 47, 32, 34, 53, 32, 69, 26, 79, 28], 2), y([42, 25, 37, 31, 30, 25, 34, 16, 44, 15, 47, 24], 1, "dirt");
      for (let p of [20, 40, 63, 77]) {
        let m = p + s(2);
        y([m, 25, m + s(2), 43, m, 67], p === 40 ? 2 : 1);
      }
      for (let p of [23, 40, 68]) {
        let m = p + s(1);
        y([18, m, 37, m + 1, 61, m, 82, m + s(3)], p === 40 ? 2 : 1);
      }
      g([25, 55, 28, 71], 2), g([54, 49, 57, 67, 67, 74], 2), g([74, 45, 75, 68], 2);
    }
    for (let p of [...r, ...Ur]) p.kind !== "boat" && Xi(p.x - 1, p.y - 1, (p.w || 1) + 2, (p.h || 1) + 2, (m) => {
      i[m] === "sea" && (i[m] = "concrete");
    });
    y([67, 67, 67, 86], 3, "pier", true), y([67, 81, 73, 81], 2, "pier", true);
    for (let p of [60, 74]) y([p, 72, p, 79], 2, "pier", true);
    y([60, 74, 74, 74], 2, "pier", true);
    let M = Fp(i);
    for (let p of [...r, ...Ur]) {
      if (p.kind === "boat" || M[Bt(p.x, p.y)]) continue;
      let m = 1 / 0, T;
      for (let A = 0; A < Pi; A++) if (M[A]) {
        let S = A % 96, V = Math.floor(A / 96), $ = (S - p.x) ** 2 + (V - p.y) ** 2;
        $ < m && (m = $, T = [S, V]);
      }
      g([p.x, p.y, ...T], 2), M = Fp(i);
    }
    for (let p = 0; p < Pi; p++) M[p] || (i[p] = "sea");
    for (let p = 0; p < Pi; p++) i[p] === "grass" && (bn.some((m) => i[p + m] === "sea") ? i[p] = a || e === "canal" || e === "old" ? "concrete" : "sand" : !n[p] && bn.some((m) => i[p + m] === "road") && (i[p] = "concrete"));
    return { terrain: i, park: n };
  }
  var l1;
  function _4(e, t, r, i, n = 154) {
    let o = od(e), s = j4[o], l = (B) => ia(Li({ d: { layoutSeed: t } }, { id: e }, B)), a = l("parcels"), c = l("props");
    l1 ??= $u(31).objects.filter((B) => ld.has(B.kind) || ["boat", "file", "survivor"].includes(B.kind));
    let u = { kind: "ruin", id: "haven", w: 4, h: 3, x: 43, y: 44, seed: 911, style: "house" }, d = [...l1.filter((B) => !ld.has(B.kind)).map((B) => ({ ...B })), u, { kind: "survivor", npc: "lin", id: "findLin", x: 45, y: 53, w: 1, h: 1, seed: 912 }, { kind: "survivor", npc: "ye", id: "findYe", x: 49, y: 44, w: 1, h: 1, seed: 913 }, ...[["crate", 0, 50, 50], ["tree", 2, 51, 51], ["barrel", 15, 46, 43], ["car", 19, 52, 49]].map(([B, _, Q, K]) => ({ kind: B, id: "i" + _, x: Q, y: K, w: B === "car" ? 2 : 1, h: 1, seed: 22 + _ }))], { terrain: f, park: y } = jk(o, l("shore"), d);
    r !== void 0 && W5(r, f, y);
    let g = [], M = new Uint8Array(Pi), p = new Uint8Array(Pi), m = [u];
    for (let B of Ur) p[Bt(B.x, B.y)] = 1;
    function T(B) {
      g.push(B), Xi(B.x, B.y, B.w, B.h, (_) => M[_] = 1), (B.kind === "ruin" || B.footprint) && (p[Bt(B.x + Math.min(2, B.w - 1), B.y + B.h)] = 1);
    }
    for (let B of d) T(B);
    Xi(u.x, u.y, 4, 3, (B) => f[B] = "concrete");
    let A = (B, _, Q, K, Z = false) => {
      for (let P = _ - 1; P <= _ + K; P++) for (let C = B - 1; C <= B + Q; C++) {
        let I = Bt(C, P);
        if (M[I] || f[I] === "sea" || C >= B && C < B + Q && P >= _ && P < _ + K && (p[I] || !Z && y[I] || ["road", "pier", "sand", "dirt"].includes(f[I]))) return false;
      }
      return true;
    }, S = (B, _) => {
      let Q = [];
      for (let K = 3; K < 96 - _ - 2; K++) for (let Z = 3; Z < 96 - B - 2; Z++) {
        if (!A(Z, K, B, _)) continue;
        let P = 0, C = 0;
        for (let L = 0; L < B; L++) for (let z = 1; z <= 3; z++) f[Bt(Z + L, K + _ - 1 + z)] === "road" && (P += 4 - z), f[Bt(Z + L, K - z)] === "road" && (C += 4 - z);
        for (let L = 0; L < _; L++) for (let z = 1; z <= 3; z++) f[Bt(Z - z, K + L)] === "road" && (C += 4 - z), f[Bt(Z + B - 1 + z, K + L)] === "road" && (C += 4 - z);
        let I = a(28) + Math.min(13, P) + Math.min(9, C);
        Q.push({ x: Z, y: K, w: B, h: _, score: I, edge: P + C });
      }
      return Q.sort((K, Z) => Z.score - K.score);
    }, V = (B, _) => m.reduce((Q, K) => K.style === _ ? Math.min(Q, Math.abs(B.x - K.x) + Math.abs(B.y - K.y)) : Q, 1 / 0), $ = (B, _, Q) => {
      let { x: K, y: Z, w: P, h: C } = B, I = { ..._, x: K, y: Z, w: P, h: C, style: Q, seed: a(1e6) };
      T(I), m.push(I);
    }, N = i && I4(i, A, (B, _, Q) => $(B, { ..._, id: "lot" + Bt(B.x, B.y) }, Q), n), O = S(4, 3), R = S(4, 4), F = S(2, 2), W = (B) => A(B.x, B.y, B.w, B.h), H = (B, _) => {
      let Q = B.kind === "factory" ? R : B.kind === "tower" ? F : O, K = -1 / 0, Z;
      for (let P of Q) {
        let C = Math.abs(B.x - P.x) + Math.abs(B.y - P.y), I = P.score - C * 2 - (gn[_] ? Math.max(0, 18 - V(P, _)) * 5 : 0);
        I > K && W(P) && (K = I, Z = P);
      }
      if (!Z) {
        let [P, C] = ad[B.kind];
        for (let I = 3; I < 96 - C - 2 && !Z; I++) for (let L = 3; L < 96 - P - 2; L++) if (A(L, I, P, C, true)) {
          Z = { x: L, y: I, w: P, h: C };
          break;
        }
      }
      if (!Z) throw Error("No parcel for " + B.id + " in " + o + " / " + t);
      $(Z, B, _);
    };
    try {
      for (let Z of l1) ld.has(Z.kind) && Z.kind !== "ruin" && H(Z);
      let B = Object.keys(gn), _ = [[35, 45], [45, 21], [53, 48], [72, 35], [29, 31], [70, 63], [30, 62], [21, 33], [54, 60], [75, 25]];
      for (let Z = 0; Z < _.length; Z++) {
        let P = Z % B.length, [C, I] = _[Z];
        H({ kind: "ruin", id: "shop" + P + "-" + Math.floor(Z / 5), x: C, y: I }, B[P]);
      }
      let Q = d1(["villa", "house", "office", "school", "house", "house", "villa", "office"], a), K = 0;
      for (let Z of l1) Z.kind === "ruin" && H(Z, Q[K++ % Q.length]);
    } catch (B) {
      if (!N?.placed || !B.message.startsWith("No parcel for ")) throw B;
      return _4(e, t, r, i, Math.floor(N.placed * 0.7));
    }
    let D = Object.keys(gn);
    for (let B of O) {
      if (m.length >= s.lots) break;
      if (!W(B) || !B.edge && a(3)) continue;
      let { x: _, y: Q } = B;
      if (N?.placed >= 10 && _ >= 18 && _ <= 77 && Q >= 14 && Q <= 73) continue;
      let K = (_ - 51) ** 2 + (Q - 42) ** 2 < 420, P = o === "nyc" && _ >= 24 && _ <= 59 || o === "sg" && _ > 48 && Q > 34 || K ? ["house", "house", "office", "office", "school"] : ["villa", "house", "house", "villa", "school", "house"];
      B.edge >= 10 && P.push(...D.filter((I) => V(B, I) > 18));
      let C = P[a(P.length)];
      $(B, { kind: "ruin", id: "lot" + Bt(_, Q) }, C);
    }
    let v = [];
    for (let B of m) {
      B.kind === "factory" && v.push(B);
      let _ = !Dp(B) || a(100) < s.pavement;
      if (Xi(B.x - 1, B.y - 1, B.w + 2, B.h + 2, (Q) => {
        f[Q] === "grass" && !y[Q] && (_ || Math.floor(Q / 96) === B.y + B.h) && (f[Q] = "concrete");
      }), Xi(B.x, B.y, B.w, B.h, (Q) => f[Q] = "concrete"), B.kind === "ruin") {
        let Q = B.x + Math.min(2, B.w - 1), K = B.y + B.h;
        for (let Z = 0; Z < 4 && f[Bt(Q, K + Z)] === "grass"; Z++) f[Bt(Q, K + Z)] = "dirt";
      }
    }
    let b = Fp(f, M);
    function k(B, _, Q) {
      let [K, Z] = ad[B] || [1, 1], P = Bt(_, Q);
      if (!b[P] || p[P]) return false;
      if (K === 1) {
        let C = 0;
        for (let I = 0; I < 8; I++) b[P + c1[I]] && !b[P + c1[(I + 1) % 8]] && C++;
        if (C > 1 || !bn.some((I) => b[P + I]) || bn.some((I) => M[P + I] && !bn.some((L) => L + I && b[P + I + L]))) return false;
      } else for (let C = Q - 1; C <= Q + Z; C++) for (let I = _ - 1; I <= _ + K; I++) {
        let L = Bt(I, C);
        if (!b[L] || I >= _ && I < _ + K && C === Q && (p[L] || f[L] === "road" || f[L] === "pier")) return false;
      }
      return T({ id: "street" + P, x: _, y: Q, w: K, h: Z, kind: B, seed: c(1e6) }), Xi(_, Q, K, Z, (C) => b[C] = 0), true;
    }
    let h = [], x = [], E = [], j = [], w = [], Y = [], U = [];
    for (let B = 0; B < Pi; B++) {
      let _ = B % 96, Q = Math.floor(B / 96);
      if (!b[B] || p[B] || f[B] === "road" || f[B] === "pier") continue;
      let K = bn.some((Z) => f[B + Z] === "road");
      (f[B + 96] === "road" || f[B - 96] === "road") && h.push([_, Q]), K && Y.push([_, Q]), f[B] === "grass" && (y[B] ? w : E).push([_, Q]), (f[B] === "concrete" || f[B] === "dirt") && x.push([_, Q]), (_ > 54 && Q > 65 || v.some((Z) => Math.abs(Z.x - _) + Math.abs(Z.y - Q) < 9)) && j.push([_, Q]), (f[B] === "sand" || !K && f[B] === "grass") && U.push([_, Q]);
    }
    function q(B, _, Q) {
      d1(B, c);
      for (let [K, Z] of B) if (k(_, K, Z) && !--Q) break;
    }
    return q(j, "cargo", 4), q(h, "car", s.cars), q(Y, "lampPost", 45), q(x, "cache", 5), q(x, "scrap", 19), q(x, "barrel", 6), q(x, "crate", 4), q(U, "scrap", 12), q(U, "rock", 57), q(w, "herb", 29), q(E, "herb", 48), q(w, "tree", Math.floor(s.trees * 0.35)), q(E, "tree", Math.ceil(s.trees * 0.65)), { region: e, seed: t, terrain: f, objects: g, ...N ? { footprints: N } : {} };
  }
  var C4 = ["o13", "o17", "o15", "o20"];
  function _k(e) {
    let t = N5(e.region);
    if (!t) return;
    let r = C4.map((i) => e.objects.find((n) => n.id === i));
    for (let [i, n] of r.entries()) n.sector = t.stem(i) + t.quarters[i];
    for (let i of e.objects) {
      let n = i.kind === "ruin" ? i.style : i.kind;
      if (!Object.hasOwn(t.types, n)) continue;
      let o = (c) => (c.x - i.x) ** 2 + (c.y - i.y) ** 2, s = r.reduce((c, u) => o(c) <= o(u) ? c : u);
      i.quarter = s.sector;
      let l = i.id.match(/^shop(\d)-(\d)$/), a = C4.indexOf(i);
      a < 0 && (l ? a = Number(l[1]) + Number(l[2]) * 4 : i.kind === "ruin" ? a = r.indexOf(s) : a = 4 + ["o12", "o14", "o16", "o18", "o19"].indexOf(i.id)), i.name = t.stem(a) + t.types[n], Object.hasOwn(gn, n) && (i.sign = i.name);
    }
  }
  function oa(e, t, r = {}) {
    if (!Object.hasOwn(j4, od(e))) throw Error("Unknown region " + e);
    let i = Pp(r?._buildings);
    if (r?._buildings !== void 0 && !i) throw Error("建筑图层无法读取。");
    let n = _4(e, t, r?._roads, i);
    if (i && !n.footprints.placed) throw Error("轮廓与水域、道路或现有设施冲突，请选择其他范围。");
    if (r?._terrain) {
      let a = s1(n, r._terrain);
      a && (n.warning = a);
    }
    let o = n.objects.filter((a) => a.kind === "ruin"), s = o.find((a) => a.id === "haven");
    for (let a of o) Rk.includes(r?.[a.id]) && (a.style = r[a.id]);
    let l = o.filter(Dp);
    return l.length || (s.style = "house", l.push(s)), _k(n), { ...n, homes: l, starterId: l[0].id };
  }
  function L4(e, t, r) {
    return e.objects.find((i) => i.kind === "ruin" && t >= i.x && t < i.x + i.w && r >= i.y && r < i.y + i.h);
  }
  function P4(e, t, r) {
    let i = 1 / 0, n;
    for (let o of e.homes) {
      let s = (o.x + o.w * 0.5 - t) ** 2 + (o.y + o.h * 0.5 - r) ** 2;
      s < i && (i = s, n = o);
    }
    return n;
  }
  var cd = { sea: "#123f52", pier: "#98755b", dirt: "#9e8d6a", road: "#354755", sand: "#d0b982", grass: "#567e64", concrete: "#94a296" }, N4 = { house: "#ffdda0", villa: "#ffdda0", school: "#c2a2d8", office: "#adccdc", hospital: "#fff3dd", tower: "#e4e7da", factory: "#a8b2bc", books: "#58dbcf", toys: "#58dbcf", fuel: "#58dbcf", market: "#58dbcf", diner: "#58dbcf" };
  function F4(e, t, r = t.starterId, i, n = true) {
    let o = e.getContext("2d"), s = t.terrain;
    o.save(), o.setTransform(e.width / 96, 0, 0, e.height / 96, 0, 0);
    let l = (y, g, M, p, m) => {
      o.fillStyle = y, o.fillRect(g, M, p, m);
    }, a = (y, g, M, p) => {
      o.fillStyle = y, o.beginPath(), o.arc(g, M, p, 0, Math.PI * 2), o.fill();
    };
    l(cd.sea, 0, 0, 96, 96);
    for (let y = 0; y < 96; y++) for (let g = 0; g < 96; ) {
      let M = g, p = Bt(g, y), m = s[p];
      for (; g < 96 && s[Bt(g, y)] === m; ) g++;
      m !== "sea" && l(cd[m], M, y, g - M + 0.08, 1.08);
    }
    for (let y = 0; y < Pi; y++) {
      let g = y % 96, M = Math.floor(y / 96);
      s[y] === "sea" ? bn.some((p) => s[y + p] && s[y + p] !== "sea") ? l("#347788", g, M, 1, 1) : (g * 7 + M * 13 + g * M) % 47 === 0 && l("#256176", g, M + 0.45, 1.1, 0.22) : s[y] === "road" && s[y - 1] === "road" && s[y + 1] === "road" && s[y + 96] === "road" && s[y - 96] === "road" && (s[y - 192] !== "road" && s[y + 192] !== "road" && g % 2 && l("#bbaf7a", g, M + 0.4, 1, 0.2), s[y - 2] !== "road" && s[y + 2] !== "road" && M % 2 && l("#bbaf7a", g + 0.4, M, 0.2, 1));
    }
    for (let y of t.objects) {
      let { x: g, y: M, w: p, h: m } = y;
      if (y.kind === "tree") a("#315743", g + 0.5, M + 0.6, 0.72), a("#82aa65", g + 0.39, M + 0.38, 0.47);
      else if (y.kind === "car") l("#c3c4ae", g, M + 0.15, p, 0.7);
      else if (ld.has(y.kind)) {
        let T = N4[y.style] || N4[y.kind];
        if (l("#263e47", g + 0.24, M + 0.36, p, m), l("#47535b", g, M, p, m), l(T, g + 0.15, M + 0.12, p - 0.3, m - 0.48), l("#fff6df75", g + 0.25, M + 0.12, p - 0.5, 0.23), y.footprint) {
          let A = y.outline?.length ? y.outline : [[0, 0], [7, 0], [7, 7], [0, 7]];
          o.beginPath();
          for (let [S, V] of A) o.lineTo(g + 0.1 + S * (p - 0.2) / 7, M + 0.1 + V * (m - 0.2) / 7);
          o.closePath(), o.lineWidth = 0.22, o.strokeStyle = "#184848", o.stroke(), o.lineWidth = 0.11, o.strokeStyle = "#74ffe1", o.stroke();
        }
        y.kind === "hospital" ? (l("#d95147", g + p * 0.275, M + m * 0.35, p * 0.45, m * 0.17), l("#d95147", g + p * 0.435, M + m * 0.13, p * 0.13, m * 0.6)) : Dp(y) ? l("#ba6d41", g + 0.45, M + m * 0.52, p - 0.9, 0.28) : l("#31546666", g + p * 0.46, M + 0.54, p * 0.4, m * 0.34);
      }
    }
    let c = t.homes.find((y) => y.id === r) || t.homes[0], u = c.x + c.w / 2, d = c.y + c.h / 2;
    if (n) {
      o.font = '600 2.65px "Microsoft YaHei",system-ui,sans-serif', o.textAlign = "center", o.textBaseline = "middle";
      let y = [{ x: u, y: d, w: 9, h: 9 }];
      for (let g of t.objects) if (g.sector) {
        let M = g.x + g.w / 2, p = g.y + g.h / 2, m = g.sector.length * 2.7 + 2.3, T = 4.1, A = Math.min(96 - m / 2 - 1, Math.max(m / 2 + 1, M)), S = [-5, 5, -10, 10, -15, 15].map((V) => p + V).find((V) => V > T / 2 && V < 96 - T / 2 && y.every(($) => Math.abs($.x - A) > ($.w + m) / 2 || Math.abs($.y - V) > ($.h + T) / 2 + 0.5));
        if (S == null) continue;
        y.push({ x: A, y: S, w: m, h: T }), o.lineWidth = 0.34, o.strokeStyle = "#ffe3a1", o.beginPath(), o.moveTo(M, p), o.lineTo(A, S), o.stroke(), a("#ffe3a1", M, p, 0.66), l("#0a2027e6", A - m / 2, S - T / 2, m, T), o.fillStyle = "#ffe6ae", o.fillText(g.sector, A, S + 0.1, m - 1);
      }
    }
    a("#ffbc3f66", u, d, 4.4), a("#233137", u, d, 3.25), a("#ffbd43", u, d, 2.74), a("#fff4ce", u, d, 1.84), a("#9a4a21", u, d, 0.96);
    let f = i && t.objects.find((y) => y.id === i);
    f && (o.lineWidth = 0.88, o.strokeStyle = "#192f3a", o.strokeRect(f.x - 0.6, f.y - 0.6, f.w + 1.2, f.h + 1.2), o.lineWidth = 0.48, o.strokeStyle = "#fffbea", o.strokeRect(f.x - 0.6, f.y - 0.6, f.w + 1.2, f.h + 1.2)), o.restore();
  }
  var D4 = '<div id="paint9" hidden><div id="tools9">' + Object.entries({ ...jp, erase: "还原" }).map(([e, t]) => '<button class="btn" data-brush="' + e + '"><i style="background:' + (cd[e] || (e === "tree" ? "#98cb61" : "transparent")) + '"></i>' + t + "</button>").join("") + '</div><div class="seed9"><select id="size9" aria-label="笔刷宽度"><option value="1">细笔 · 1 格</option><option value="3">宽笔 · 3 格</option></select><button class="btn" id="clear9">清空地形修改</button></div><small id="tip9"></small></div>';
  function H4({ by: e, current: t, redraw: r, commit: i }) {
    let n = e("atlas9"), o = "road", s, l = (u) => {
      o = u;
      for (let d of e("tools9").querySelectorAll("[data-brush]")) {
        let f = d.dataset.brush === o;
        d.classList.toggle("sel9", f), d.setAttribute("aria-pressed", String(f));
      }
    };
    l(o), e("tools9").onclick = (u) => {
      let d = u.target.closest("button")?.dataset.brush;
      d && l(d);
    }, e("clear9").onclick = () => i("");
    let a = (u) => {
      let d = n.getBoundingClientRect(), f = (y) => Math.min(95, Math.max(0, Math.floor(y * 96)));
      return { x: f((u.clientX - d.left) / d.width), y: f((u.clientY - d.top) / d.height) };
    };
    function c(u) {
      if (!s || s.id !== u.pointerId) return;
      let d = a(u), f = n.getContext("2d"), y = n.width / 96, { locked: g, marks: M, base: p, width: m, brush: T, wild: A } = s;
      for (let S of m4(s.last, d, m)) {
        if (g[S]) {
          s.skipped = true;
          continue;
        }
        let V = T === "erase" || T === p.terrain[S] && !A.has(S) || T === "tree" && A.has(S);
        V ? M.delete(S) : M.set(S, T), f.fillStyle = T === "tree" ? "#98cb61" : cd[V ? p.terrain[S] : T], f.fillRect(S % 96 * y, Math.floor(S / 96) * y, y, y);
      }
      s.last = d, e("tip9").textContent = "自绘 " + M.size + " / " + So + " 格 · (" + d.x + ", " + d.y + ")";
    }
    n.onpointerdown = (u) => {
      let { active: d, base: f, value: y } = t();
      if (!d || u.button !== 0 || s) return;
      u.preventDefault();
      let g = new Set(f.objects.filter((M) => M.kind === "tree" && M.id.startsWith("street")).map((M) => M.x + M.y * 96));
      s = { id: u.pointerId, last: a(u), marks: o1(y), value: y, base: f, wild: g, locked: _p(f), brush: o, width: o === "tree" ? 1 : Number(e("size9").value) }, n.setPointerCapture(u.pointerId), c(u);
    }, n.onpointermove = c, n.onpointerup = (u) => {
      if (!s || u.pointerId !== s.id) return;
      c(u);
      let { marks: d, base: f, skipped: y, value: g } = s;
      s = null;
      let M = "";
      if (d.size > So) M = "一张地图最多自绘 " + So + " 格。请用还原笔刷腾出空间。";
      else {
        let p = p4(d);
        if (g !== p) {
          if (M = s1({ ...f }, p), !M) {
            i(p);
            return;
          }
        } else y && (M = "这里有建筑、出入口或物资，请在空地上绘制。");
      }
      r(), e("warn9").textContent = M;
    }, n.onlostpointercapture = n.onpointercancel = (u) => {
      s && u.pointerId === s.id && (s = null, r());
    };
  }
  function W4(e, t, r, i) {
    let o = { shops: ["market", "diner", "toys", "books", "fuel"], school: ["school", "books", "school", "toys", "diner"], garden: ["villa", "house", "villa", "house", "villa"] }[i], s = (c) => Math.hypot(c.x - t.x, c.y - t.y), l = e.objects.filter((c) => c.kind === "ruin" && c.id !== t.id && c.id.startsWith("lot") && !Object.hasOwn(r, c.id)).sort((c, u) => s(c) - s(u)), a = {};
    for (let [c, u] of l.slice(0, o.length).entries()) u.style !== o[c] && (a[u.id] = o[c]);
    return a;
  }
  function B4(e, t) {
    let r = t.x + Math.min(2, t.w - 1) + (t.y + t.h) * 96, i = {}, n = new Int16Array(9216).fill(-1), o = new Uint16Array(9216), s = [];
    for (let c of e.objects) for (let u = c.y; u < c.y + c.h; u++) for (let d = c.x; d < c.x + c.w; d++) s[d + u * 96] = c;
    let l = 1;
    o[0] = r, n[r] = 0;
    for (let c = 0; c < l; c++) {
      let u = o[c];
      for (let d of [-1, 1, -96, 96]) {
        let f = u + d;
        if (n[f] !== -1) continue;
        let y = s[f];
        y ? (y.style === "market" && (i.market ??= n[u]), y.kind === "hospital" && (i.hospital ??= n[u])) : e.terrain[f] === "sea" ? i.shore ??= n[u] : (n[f] = n[u] + 1, o[l++] = f);
      }
      if (i.market != null && i.hospital != null && i.shore != null) break;
    }
    let a = (c) => c == null ? "无" : c + " 格";
    return "步行至超市 " + a(i.market) + " · 医院 " + a(i.hospital) + " · 水边 " + a(i.shore);
  }
  var { GridNavigator: Lk, walkGrid: Pk, followGridPath: Fk } = xr, V4 = (e) => ({ x: e.x, y: e.y, w: ur(e), h: fr(e) }), $4 = (e, t) => Math.atan2((e + t) * 0.5, e - t), en = (e, t) => e >= 0 && e < 96 && t >= 0 && t < 96, Fi = class extends Lk {
    constructor(t) {
      let r = new Array(9216);
      super(96, 96, (i, n) => t[n * 96 + i] !== "sea" && !r[n * 96 + i]), this.floor = t, this.solid = r;
    }
    reset(t) {
      this.solid.fill(null);
      for (let r of t) Zr(r, (i, n) => this.solid[Ye(i, n)] = r);
    }
    route(t, r, i = 0, n = 9216) {
      return super.route(t, i ? V4(r) : r, i, n);
    }
    connects(t) {
      return super.connects(V4(t));
    }
  };
  function Eo(e, t, r, i) {
    Pk(e, t, r, i, $4);
  }
  function _t(e, t, r, i) {
    return Fk(e, t, r, i, $4);
  }
  var tn = { sling: { name: "单肩挎包", slots: 12, mass: 3, cost: {} }, trail: { name: "帆布背包", slots: 20, mass: 8, cost: { fiber: 2, parts: 2 } }, frame: { name: "登山背包", slots: 30, mass: 16, cost: { wood: 2, fiber: 4, parts: 4 } } }, z4 = { wood: 6, stone: 3, parts: 6, water: 4, food: 6, meds: 5, fiber: 8, grain: 6, chip: 8, book: 3, toy: 3, petrol: 4, meat: 4, serum: 5 }, gl = (e, t) => t === "ammo" ? 12 : e.d.cityVersion && Object.hasOwn(z4, t) ? z4[t] : 1, q4 = (e, t) => t === e.controlId ? e.d.kit : e.d.personal?.[t]?.kit;
  function Un(e, t = e.controlId) {
    let r = q4(e, t)?.pack;
    return Object.hasOwn(tn, r) ? r : "sling";
  }
  function f1(e, t, r = e.controlId) {
    return Object.hasOwn(tn, t) && (t === "sling" || t === Un(e, r) || !!q4(e, r)?.packs?.includes(t));
  }
  var vl = (e, t = Un(e)) => (Object.hasOwn(tn, t) ? tn[t] : tn.sling).slots + 2 * (e.rank("haul") || 0), dd = (e, t = e.controlId) => e.d.cityVersion ? tn[Un(e, t)].mass : 0, Dk = (e) => e.items.filter((t) => !t.stored);
  function Hp(e, t, r) {
    let i = xr.stackSlots(r.ammo, gl(e, "ammo"));
    for (let n of r.items) n.stored || i++;
    for (let n of Object.keys(He)) t[n] > 0 && (i += xr.stackSlots(t[n], gl(e, n)));
    return i;
  }
  function G4(e) {
    let t = e.d;
    if (t.cityVersion) {
      if (t.drops ??= [], t.dropSerial ??= 0, !t.packVersion) {
        let r = function(i, n, o) {
          if (!i || i.pack) return;
          let s = Hp(e, n || {}, i) - 2 * (o || 0);
          i.pack = s <= 12 ? "sling" : s <= 20 ? "trail" : "frame", i.packs = [i.pack];
        };
        r(t.kit, e.bag, e.rank("haul"));
        for (let i of Object.values(t.personal || {})) r(i.kit, i.bag, i.skills?.haul);
        t.packVersion = 1;
      }
      sa(e, 0);
    }
  }
  function ud(e) {
    let t = e.d.kit, r = e.controlId + "-", i = [];
    for (let o of Dk(t)) {
      let { k: s, hp: l } = o;
      i.push({ id: r + "gear-" + o.id, k: s, n: 1, max: 1, item: o, hp: l, worn: t.wear[Qe[s].slot] === o.id });
    }
    function n(o, s) {
      let l = gl(e, o);
      for (let a = 0; s > 0; a++, s -= l) i.push({ id: r + o + "-" + a, k: o, n: Math.min(s, l), max: l });
    }
    n("ammo", t.ammo);
    for (let o of Object.keys(He)) n(o, e.bag[o] || 0);
    return i;
  }
  function Wp(e) {
    return e.d.cityVersion ? e.d.dead || e.d.panic ? "当前无法整理物品" : e.d.ride || e.d.swimming ? "请先在陆地停下并离开载具" : "" : "请进入城市求生模式";
  }
  function Bp(e, t) {
    let r = Wp(e);
    if (r) return r;
    if (!Object.hasOwn(tn, t)) return "没有这种背包";
    if (t === Un(e)) return "正在使用";
    let i = tn[t], n = f1(e, t) ? {} : i.cost, o = Ao(e, n);
    if (!o) return "制作材料不足";
    let s = wl(e), l = { slots: fd(e), mass: s - dd(e) + i.mass, maxSlots: vl(e, t), maxMass: Math.max(kl(e), s) }, a = Object.entries(o.bag).map(([u, d]) => ({ held: e.bag[u] || 0, stackSize: gl(e, u), unitMass: Yr(u), delta: -d })), c = xr.previewCapacity(l, a);
    return c.reason === "insufficient" ? "制作材料不足" : c.reason === "slots" ? "物品占用 " + c.slots + " 格，请先腾出空间" : c.reason === "mass" ? "更换后会超过负重上限" : "";
  }
  function U4(e, t) {
    let r = Bp(e, t);
    if (r) return r;
    let i = e.d.kit, n = tn[t], o = f1(e, t);
    return !o && !e.payMaterials(n.cost) ? "制作材料不足" : (i.packs = Array.from(/* @__PURE__ */ new Set([...i.packs || [], Un(e), t])), i.pack = t, e.started = true, (o ? "已换上" : "已制作并换上") + n.name + " · " + vl(e) + " 格");
  }
  var Z4 = (e) => e.d.inside || e.p, vn = 1.8;
  function sa(e, t) {
    let r = e.d;
    r.nextDropExpiry == null || r.time < r.nextDropExpiry || (delete r.nextDropExpiry, r.drops = r.drops.filter((i) => i.expires <= r.time ? false : (r.nextDropExpiry = Math.min(r.nextDropExpiry ?? 1 / 0, i.expires), true)));
  }
  function Di(e, t = 1 / 0) {
    let { inside: r, drops: i, time: n } = e.d;
    if (!i?.length) return [];
    let o = r?.id || "", s = r?.floor || 0, l = Z4(e);
    return i.filter((a) => a.room === o && a.floor === s && a.expires > n && (t === 1 / 0 || Se(a, l) <= t && (!r || ls(e, l, a))));
  }
  var Y4 = (e, t) => Number.isSafeInteger(e) && e > 0 && e <= t;
  function K4(e, t, r) {
    let i = Wp(e);
    if (i) return i;
    let n = ud(e).find((d) => d.id === t);
    if (!n) return "物品已不在背包里";
    if (r === void 0 && (r = n.n), !Y4(r, n.n)) return "丢弃数量无效";
    let o = e.d, s = o.kit, l = Z4(e), { k: a, item: c } = n;
    if (c) {
      let d = s.items.indexOf(c);
      if (d < 0 || c.stored) return "装备已不在背包里";
      n.worn && delete s.wear[Qe[a].slot], s.items.splice(d, 1);
    } else a === "ammo" ? s.ammo -= r : e.bag[a] -= r;
    let u = o.time + Je;
    return o.dropSerial = (o.dropSerial || 0) + 1, (o.drops ??= []).push({ id: "drop" + o.dropSerial, k: a, n: r, ...c ? { hp: c.hp } : {}, room: o.inside?.id || "", floor: o.inside?.floor || 0, x: l.x, y: l.y, expires: u }), o.nextDropExpiry = Math.min(o.nextDropExpiry ?? 1 / 0, u), e.started = true, "已放下" + Er(a) + " ×" + r + " · 1 个游戏日后消失";
  }
  function J4(e, t, r) {
    let i = Wp(e);
    if (i) return i;
    let n = e.d, o = n.kit, s = Di(e, vn).find((u) => u.id === t);
    if (!s) return "物品不在附近或已经消失";
    let { k: l } = s, a = Qe[l];
    if (!a && !Object.hasOwn(He, l) && l !== "ammo") return "无法识别物品";
    if (r === void 0 && (r = Oo(e, l, s.n) || 1), !Y4(r, s.n) || a && r !== 1) return "拾取数量无效";
    let c = wt(e, { [l]: r });
    return c ? c + "，物品留在原处" : (a ? o.items.push({ id: "e" + o.next++, k: l, hp: s.hp ?? a.life, stored: false }) : l === "ammo" ? o.ammo += r : e.bag[l] = (e.bag[l] || 0) + r, s.n -= r, s.n || n.drops.splice(n.drops.indexOf(s), 1), e.started = true, "已拾回" + Er(l) + " ×" + r + (s.n ? "，剩余留在原处" : ""));
  }
  var Il = (e) => e?.walk && !e.joined && !e.dead && e.id !== "merchant", Vp = (e, t) => [e.id, t.id].sort().join(":"), h1 = (e, t, r) => e.factions.bonds[Vp(t, r)] ??= t.rogue === r.rogue ? 36 : 12, X4 = (e) => Math.max(-100, Math.min(100, e)), aa = (e, t, r, i) => e.factions.bonds[Vp(t, r)] = X4(h1(e, t, r) + i), la = (e, t) => Object.values(e.persons).filter((r) => r.faction === t.id && Il(r)), Zn = (e, t) => t?.faction && e.factions?.groups.find((r) => r.id === t.faction), Ml = (e, t) => !!e.faction && e.faction === t.faction, pd = (e, t, r) => !!(t.faction && r.faction && !Ml(t, r) && Zn(e, t)?.rivals.includes(r.faction)), p1 = (e) => e.rep <= -25 ? "敌对" : e.rep >= 30 ? "友好" : "中立", ca = (e) => e.met || e.sighted;
  function Sl(e, t, r) {
    let i = e.d.society, n = i.factions.history;
    la(i, t).some(ca) && (t.known = true), n.unshift({ time: e.d.time, day: e.day, group: t.id, text: r, known: t.known }), n.length > 24 && n.pop(), t.known && e.log(r);
  }
  function xl(e, t) {
    t ? (e.faction = t.id, e.gang = true) : (delete e.faction, e.gang = false, e.feud && (delete e.feud, e.hostile = false));
  }
  function $p(e, t, r, i = false) {
    let n = e.d.society, o = n.factions, s = o.seq++, l = t.rogue && r.rogue, a = l ? ["海鸥帮", "铁锚帮", "潮沟帮"] : ["灯塔互助会", "码头联队", "渡口商社"], c = a.find((d) => !o.groups.some((f) => f.name === d)) || a[0] + s, u = { id: s, name: c, rogue: l, rep: 0, rivals: [], since: e.d.time, known: !!(ca(t) || ca(r)) };
    return l && (n.formed = true), o.groups.push(u), xl(t, u), xl(r, u), o.bonds[Vp(t, r)] = Math.max(68, h1(n, t, r)), i || Sl(e, u, Lt[t.id] + "和" + Lt[r.id] + "结成了" + c + "。"), u;
  }
  function ey(e) {
    let t = e.d.society;
    if (t.factions) return;
    t.factions = { seq: 1, groups: [], bonds: {}, history: [], next: e.d.time + 1 };
    let r = Object.values(t.persons).filter((i) => i.gang && Il(i));
    for (let i of Object.values(t.persons)) xl(i, null);
    r.length >= 2 && ($p(e, r[0], r[1], true), t.formed = true);
  }
  function m1(e, t, r) {
    let i = e.d.society, n = Zn(i, t);
    if (!n) return;
    ca(t) && (n.known = true), xl(t, null), t.independentUntil = e.d.time + Je / 2;
    let o = la(i, n);
    for (let l of o) aa(i, t, l, -35);
    let s = Lt[t.id] + r + "，离开了" + n.name + "。";
    if (o.length < 2) {
      for (let l of o) xl(l, null);
      i.factions.groups = i.factions.groups.filter((l) => l !== n);
      for (let l of i.factions.groups) l.rivals = l.rivals.filter((a) => a !== n.id);
      s += "该组织已解散。";
    }
    Sl(e, n, s);
  }
  function To(e, t, r) {
    let i = e.d.society, n = Zn(i, t);
    if (!n) return;
    let o = p1(n);
    n.rep = X4(n.rep + r), n.known = true;
    for (let s of la(i, n)) s !== t && (s.trust = Math.max(0, Math.min(100, s.trust + Math.trunc(r / 3)))), n.rep <= -25 && !s.hostile ? (s.hostile = true, s.feud = true, s.watch = e.d.time + 5) : n.rep > -25 && s.feud && (delete s.feud, s.hostile = false);
    p1(n) !== o && Sl(e, n, n.name + "对你的态度转为" + p1(n) + "。");
  }
  function Hk(e, t, r) {
    let i = e.d.society;
    t.rep <= -25 || la(i, t).length >= 3 || (xl(r, t), Sl(e, t, Lt[r.id] + "加入了" + t.name + "。"));
  }
  function Wk(e, t) {
    return Il(t) && !(t.independentUntil > e.d.time) && !t.atHome && !t.walk.running;
  }
  function Bk(e, t, r) {
    let i = e.d.society, n = Zn(i, t), o = Zn(i, r);
    if (n && o && n !== o) {
      !pd(i, t, r) && (n.rogue !== o.rogue || h1(i, t, r) < 0) && (n.rivals.push(o.id), o.rivals.push(n.id), aa(i, t, r, -48), Sl(e, n, n.name + "和" + o.name + "争夺物资，双方停止交易。"));
      return;
    }
    Ml(t, r) || aa(i, t, r, 8) < 58 || !!t.hostile != !!r.hostile || (n || o ? Hk(e, n || o, n ? t : r) : $p(e, t, r));
  }
  function ty(e, t, r) {
    Il(t) && Il(r) && aa(e.d.society, t, r, 18);
  }
  function Q4(e, t, r) {
    let i = e.d.needs[r.id], n = e.d.bites?.[r.id] && !r.stock.serum ? "serum" : i.thirst < 52 && !r.stock.water ? "water" : i.hunger < 52 && !r.stock.food ? "food" : null;
    if (!n || !(t.stock[n] > (n === "serum" && !e.d.bites?.[t.id] ? 0 : 1)) || rn(e, r, { [n]: 1 })) return;
    t.stock[n]--, r.stock[n] = (r.stock[n] || 0) + 1;
    let o = e.d.society, s = Zn(o, t);
    aa(o, t, r, 14), i.stress = Math.max(0, (i.stress || 0) - 6);
    let l = Lt[t.id] + "分给" + Lt[r.id] + "一份" + He[n] + "。";
    t.walk.last = r.walk.last = l, Sl(e, s, l);
  }
  function ry(e) {
    let t = e.d.society, r = t.factions, i = e.d.time;
    if (!r || i < r.next) return;
    r.next = i + 6;
    let n = Object.values(t.persons).filter(Il), o = n.filter((l) => l.rogue);
    !t.formed && o.length === 2 && (e.day >= 2 || o.some((l) => l.hostile)) && (t.formed = true, o.every((l) => !l.faction && !(l.independentUntil > i)) && $p(e, ...o));
    let s = n.filter((l) => Wk(e, l));
    for (let l = 0; l < s.length; l++) for (let a of s.slice(l + 1)) {
      let c = s[l];
      Se(c.walk, a.walk) > 2.2 || !e.nav.route(c.walk, a.walk, 1, 12) || (Bk(e, c, a), Ml(c, a) && (Q4(e, c, a), Q4(e, a, c)));
    }
    for (let l of r.groups) {
      let a = la(t, l);
      if (a.some(ca) && (l.known = true), !(l.review > i)) {
        l.review = i + Je / 8;
        for (let c of a) {
          let u = e.d.needs[c.id], d = a.filter((y) => y !== c), f = u.stress >= 80 || u.hunger < 20 || u.thirst < 20;
          for (let y of d) f ? aa(t, c, y, -16) : !c.atHome && !y.atHome && Se(c.walk, y.walk) < 4 && aa(t, c, y, 4);
          if (d.every((y) => h1(t, c, y) < 25)) {
            m1(e, c, f ? "因长期缺乏照料" : "因失去信任");
            break;
          }
        }
      }
    }
  }
  function iy(e, t) {
    let r = e.d.society, i = r.factions;
    if (!i) return "";
    let n = i.groups.filter((s) => s.known || la(r, s).some(ca)), o = "<h3>街区势力</h3>";
    for (let s of n) {
      let l = la(r, s), a = n.filter((c) => s.rivals.includes(c.id));
      o += t(s.name + " · " + l.length + " 人", p1(s) + " · 声望 " + s.rep) + "<p>" + l.map((c) => ca(c) ? Lt[c.id] : "未见面").join("、") + (a.length ? "　敌对 " + a.map((c) => c.name).join("、") : "") + "</p>";
    }
    return o += "<p>经常互助的幸存者会结伴，长期挨饿或压抑可能使他们离开。换物和援助能增进信任，威胁或伤害成员会引起同伴敌视。</p>", o + i.history.filter((s) => s.known || n.some((l) => l.id === s.group)).slice(0, 4).map((s) => t("第 " + s.day + " 天", s.text)).join("");
  }
  var Dt = (e, t = e.controlId) => e.d.sandbox ? e.d.personalHomes?.[t] : void 0;
  function Hi(e, t) {
    if (!(!t || !e.d.sandbox)) {
      for (let r in e.d.personalHomes) if (e.d.personalHomes[r].id === t) return r;
      if (e.d.inheritedHomes?.[t]) return "legacy";
    }
  }
  function oi(e, t) {
    let r = Hi(e, t);
    return r === "legacy" ? e.d.inheritedHomes[t] : r && Dt(e, r);
  }
  var Ut = (e, t) => !!t && (t === e.d.baseId || !!Hi(e, t)), Jt = (e, t = e.d.inside?.id) => {
    let r = Hi(e, t);
    return !!r && r !== e.controlId;
  }, El = (e, t) => e === "legacy" ? "遗留住宅" : ot(e, t) + "的家";
  function Rr(e, t = e.controlId) {
    let r = Dt(e, t);
    return r ? e.byId.get(r.id) : e.core;
  }
  function Kr(e, t) {
    let r = oi(e, t);
    return r ? r.furniture.pieces.some((i) => i.type === "cabinet" && !i.packed) : !e.d.sandbox || !!t && t === e.d.baseId && e.hasLocker;
  }
  function hd(e) {
    let t = e.people || ["bo"];
    return t.includes(e.d.teamFounder) ? e.d.teamFounder : t[0];
  }
  function zp(e, t) {
    let r = Dt(e, t);
    if (!r) return;
    let i = r.furniture.pieces.filter((n) => n.packed);
    i.length && ((e.d.packedHomes ??= {})[t] = i), delete e.d.personalHomes[t];
  }
  function ny(e, t, r) {
    let i = Hi(e, t), n = oi(e, t);
    if (n) {
      for (let o of n.furniture.pieces) o.packed || r(o);
      i === "legacy" ? delete e.d.inheritedHomes[t] : zp(e, i);
    }
  }
  function oy(e, t) {
    let r = Dt(e, t);
    r && ((e.d.inheritedHomes ??= {})[r.id] = r, delete e.d.personalHomes[t], e.notify("留下的住宅可由队友接管 · 家具和寄存物保留", "story"));
  }
  var md = (e, t) => "flight:" + e + ":" + t;
  function y1(e, t, r) {
    for (let i = 0; i < r; i++) if (e.d.removed?.[md(t, i)]) return false;
    return true;
  }
  var sy = /* @__PURE__ */ new WeakMap();
  function ay(e, t, r) {
    if (!r.stairs.length) return r;
    let i = r.stairs.reduce((a, c, u) => e.d.removed?.[md(t, r.floor - (c.id === "down" ? 1 : 0))] ? a | 1 << u : a, 0), n = sy.get(r);
    if (n?.mask === i) return n.view;
    let o = [], s = [];
    for (let a of r.stairs) {
      let c = r.floor - (a.id === "down" ? 1 : 0), u = md(t, c), d = { ...a, roomId: t, lower: c, changeId: u, direction: a.id };
      e.d.removed?.[u] ? s.push({ ...d, id: u, type: "hatch", name: "复建楼梯" }) : o.push(d);
    }
    let l = { ...r, stairs: o, hatches: s, gaps: s.length ? [...r.gaps, ...s] : r.gaps };
    return sy.set(r, { mask: i, view: l }), l;
  }
  var ly = { wood: 3, parts: 1 };
  function cy(e, t, r) {
    if (!t?.changeId) return "";
    let i = e.d, n = t.roomId, o = t.lower;
    if (i.inside?.id !== n || i.inside.floor !== o || t.direction !== "up") return "请到下层操作上行楼梯，保留身后的退路";
    if (t.type === "hatch") return i.removed[t.changeId] ? "" : "楼梯已经恢复";
    let s = n === i.baseId ? { floor: i.baseFloor, furniture: i.furniture } : r;
    if (s && (s.floor > o || s.furniture?.pieces?.some((a) => !a.packed && a.floor > o))) return "楼上有住处或家具，请先搬到下层";
    let l = e.linkWorld?.peer?.();
    return l?.room === n && l.floor > o ? "同行者还在楼上，请先让对方下楼" : e.people.some((a) => {
      let c = e.personNeeds(a)?.inside;
      return c?.id === n && c.floor > o;
    }) ? "楼上还有队友，请先让他们下楼" : Object.values(i.containers || {}).some((a) => a.roomId === n && a.floor > o && a.items.some((c) => c.deposited)) ? "楼上还有寄存品，请先取回" : i.drops?.some((a) => a.room === n && a.floor > o) ? "楼上还有掉落的物品，请先收回" : "";
  }
  function yd(e, t) {
    let r = e.d, i = ut(e, t), n = r.inside?.visit;
    return e.linkWorld && !e.linkWorld.host ? "请由房主与居民协商搬迁" : !i || !i.atHome || i.home !== r.inside?.id || !i.walk || !e.byId.has(i.walk.oid) ? "屋主不在家" : i.hostile ? "屋主与你敌对，不愿搬迁" : !n?.invited || n.id !== i.id ? "请离开房屋，敲门获邀后再来商量" : (i.id === "merchant" ? i.walk.needs : r.needs[i.id])?.stress >= 80 ? "屋主过于紧张，暂不愿意搬迁" : r.interiors[t.id]?.floors.some((s) => s.enemies.some((l) => l.hp > 0)) ? "这里还有丧尸，请先排除危险" : "";
  }
  function dy(e, t) {
    let r = e.d;
    if (!t || t.kind !== "ruin" || t.id === r.inside?.id || t.collapsed || t.plan || r.removed[t.id] || Ut(e, t.id) || ut(e, t) || e.linkWorld?.peerHomes?.has(t.id) || e.linkWorld?.occupied(t.id)) return false;
    let i = r.interiors?.[t.id]?.floors, n = r.thresholds?.[t.id];
    return !i?.length || !n || n.collapsed || n.hp <= n.max * 0.3 || n.door === "broken" || n.window === "broken" || !y1(e, t.id, i.length - 1) ? false : i.every((o, s) => o.seen && !o.enemies.some((l) => l.hp > 0) && n.upperWindows?.[s] !== "broken");
  }
  function uy(e, t) {
    let r = ut(e, t);
    return !r || yd(e, t) ? [] : e.props.filter((i) => dy(e, i) && e.nav.route(r.walk, i, 1.45)).sort((i, n) => Se(i, t) - Se(n, t));
  }
  function qp(e, t, r, i) {
    let n = ut(e, t), o = e.byId.get(r);
    if (yd(e, t) || i !== n?.id || !dy(e, o)) return;
    let s = e.nav.route(n.walk, o, 1.45);
    if (s) return { p: n, o, path: s };
  }
  function fy(e, { p: t, o: r, path: i }) {
    let n = e.d, o = t.walk, s = t.home, l = i.at(-1) || o, a = { x: l.x, y: l.y };
    wn(e, t), delete n.inside.visit, t.home = r.id, n.society.homes[r.id] = t.id, t.id === "merchant" && (n.society.market = { ...a });
    let c = n.thresholds[r.id];
    c.door = c.window = "locked", c.key = false;
    for (let d in c.upperWindows) c.upperWindows[d] = "locked";
    n.thresholds[s].key = true, Object.assign(o, { origin: a, wait: n.time, path: i, goal: { kind: "home" }, headingHome: true, working: false, hiding: false, running: false, talk: 0, action: "搬家", last: "收到搬家补给，正在前往新住处。" }), Object.assign(e.byId.get(o.oid), { x: o.x, y: o.y, hiding: false, running: false, working: false });
    let u = t.id === "merchant" ? o.needs : n.needs[t.id];
    u && (u.hunger = Math.min(100, (u.hunger || 0) + 30), u.thirst = Math.min(100, (u.thirst || 0) + 35)), e.refresh();
  }
  var b1 = { both: "合并", sound: "声音", scent: "气味" }, Vk = { both: "声味叠加，越红越容易引来丧尸", sound: "实线波纹 · 只看声音", scent: "虚线波纹 · 只看气味" }, g1 = (e) => Object.hasOwn(b1, e.d.waveLayer) ? e.d.waveLayer : "both", $k = "linear-gradient(90deg,#44dbd4,#9ee65c,#ffc441,#ff6a27,#ff303e)", yy = (e, t) => t ? Up(e, t) : bd(e).filter((r) => !r.unseen), zk = (e, t) => yy(e, t).filter((r) => g1(e) === "both" || r.type === g1(e)), by = '<div style="display:flex;gap:6px;align-items:center;color:#e2efe9;font-size:11px;line-height:15px"><span>弱</span><i style="display:block;flex:1;height:5px;border-radius:4px;background:' + $k + '"></i><span>强</span></div>';
  function gy(e, t) {
    if (!e.d.showNoise) return "";
    let r = (i, n, o, s) => '<button data-cmd="' + i + '" title="' + s + '" ' + (i === "noise" ? "" : 'aria-pressed="' + o + '"') + ' style="font-size:12px;white-space:nowrap;padding:4px 2px;min-width:0;min-height:24px;line-height:16px;flex:1;border-radius:6px;color:' + (o ? "#102a29;background:#89e5cc" : "#e2efe9;background:#749c9128") + '">' + n + "</button>";
    return '<div style="padding:5px 8px 7px;display:grid;gap:4px;background:#0c252bf0;border:1px solid #97d4c336;border-radius:10px">' + by + '<div style="display:flex;gap:4px">' + Object.entries(b1).map(([i, n]) => r("waveLayer:" + i, n, i === g1(e), Vk[i])).join("") + r("noise", "关闭", false, "关闭热图 · N") + "</div></div>";
  }
  function vy(e, t, r, i) {
    let n = e.d;
    if (t === "waveLayer" || t === "noise") {
      if (t === "waveLayer") {
        if (!Object.hasOwn(b1, r)) return true;
        n.waveLayer = r, n.showNoise = true;
      } else n.showNoise = !n.showNoise;
      return i.close(), true;
    }
    if (t !== "soundMap") return false;
    let { show: o, wrap: s, cmd: l, row: a } = i, c = Xe(e), u = c ? c.p : e.p, d = yy(e, c).sort((f, y) => Se(u, f) - Se(u, y));
    return o("声音与气味", by + "<p>红色区域更容易吸引丧尸。实线波纹代表声音，虚线代表气味。热度随距离减弱，多个来源重叠时会增强。</p>" + s(Object.entries(b1).map(([f, y]) => l("waveLayer:" + f, "查看" + y, n.showNoise && g1(e) === f ? "good" : "")).join("")) + "<h3>" + (c ? "本层来源" : "街区来源") + " · " + d.length + "</h3>" + d.map((f) => a(f.label, Math.round(f.radius * 10) / 10 + " 格 · " + (Se(f, u) < 0.5 ? "当前位置" : "相距 " + Math.round(Se(f, u)) + " 格"))).join("") + (c ? "<p>室内图显示当前楼层，室外图显示隔墙衰减后的影响。锁好门窗可以减少外泄。</p>" : "") + s(l("noise", n.showNoise ? "关闭热图" : "打开热图", "good") + l("close", "返回")), "环境监测　/　N"), true;
  }
  function Gp(e, t, r, i) {
    My(e, t, r, i, null);
  }
  function wy(e, t, r) {
    My(e, t, (i, n) => 32 * (i - n), (i, n) => 16 * (i + n), r);
  }
  var py = [[68, 219, 212], [158, 230, 92], [255, 196, 65], [255, 106, 39], [255, 48, 62]], ky = Array.from({ length: 257 }, (e, t) => {
    let r = Math.min(3, t >> 6), i = t / 64 - r;
    return py[r].map((n, o) => Math.round(n + (py[r + 1][o] - n) * i));
  }), qk = Array.from({ length: 257 }, (e, t) => Math.floor(210 * Math.pow(t / 256, 0.38))), Iy = (e) => Math.min(256, Math.max(0, Math.round(256 * e / 9))), xy = (e, t, r, i) => t ? Zp(t, r, i) : Al(e, r, i);
  var hy = /* @__PURE__ */ new WeakMap(), Gk = { x: 0, y: 0, w: 96, h: 96 };
  function Uk(e, t, r, i) {
    let n = t ? 12 : 4, o = r.w * n, s = r.h * n, l = hy.get(e);
    if (!l || l.w !== o || l.h !== s) {
      let T = typeof OffscreenCanvas == "function" ? new OffscreenCanvas(o, s) : typeof document < "u" && document.createElement ? document.createElement("canvas") : null;
      if (!T) return null;
      T.width = o, T.height = s;
      let A = T.getContext("2d");
      if (!A?.createImageData) return null;
      l = { canvas: T, ctx: A, w: o, h: s, image: A.createImageData(o, s), heat: new Float32Array(o * s) }, hy.set(e, l);
    }
    let a = t ? [r.x, r.y, ...(t.walls || []).map((T) => T.x + T.y * 100)].join(",") : e.revision, c = i.map((T) => [T.type, Math.round(T.x * 10), Math.round(T.y * 10), T.radius].join(",")), u = a + "|" + c.join(";");
    if (u === l.stamp) return l.canvas;
    l.stamp = u;
    let { heat: d, image: f } = l, y = { x: 0, y: 0 }, g = r.x - 0.5, M = r.y - 0.5;
    d.fill(0);
    let p = /* @__PURE__ */ new Map();
    for (let [T, A] of i.entries()) {
      let S = Math.max(0, Math.floor((A.x - A.radius - g) * n)), V = Math.min(o, Math.ceil((A.x + A.radius - g) * n)), $ = Math.max(0, Math.floor((A.y - A.radius - M) * n)), N = Math.min(s, Math.ceil((A.y + A.radius - M) * n));
      if (V <= S || N <= $) continue;
      let O = a + "|" + c[T] + "|" + [S, V, $, N], R = l.patches?.get(O), F = R || (!t && A.radius >= 8 ? new Float32Array((V - S) * (N - $)) : null);
      F && p.set(O, F);
      let W = 0;
      for (let H = $; H < N; H++) {
        y.y = M + (H + 0.5) / n;
        for (let D = S; D < V; D++) {
          if (R) {
            d[H * o + D] += R[W++];
            continue;
          }
          y.x = g + (D + 0.5) / n;
          let v = xy(e, t, y, A);
          F && (F[W++] = Math.max(0, v)), v > 0 && (d[H * o + D] += v);
        }
      }
    }
    l.patches = p;
    let m = f.data;
    for (let T = 0; T < d.length; T++) {
      let A = T * 4;
      if (d[T] <= 0) {
        m[A] && (m[A] = m[A + 1] = m[A + 2] = m[A + 3] = 0);
        continue;
      }
      let S = Iy(d[T]), V = ky[S];
      m[A] = V[0], m[A + 1] = V[1], m[A + 2] = V[2], m[A + 3] = qk[S];
    }
    return l.ctx.putImageData(f, 0, 0), l.canvas;
  }
  var v1 = Math.PI * 2;
  function my(e, t, r, i, n, o, s, l, a) {
    let c = Math.max(40, Math.min(196, Math.ceil(v1 * s * 3))), u = false, d = { x: 0, y: 0 };
    e.beginPath();
    for (let M = 0; M <= c; M++) {
      let p = v1 * M / c;
      if (d.x = o.x + s * Math.cos(p), d.y = o.y + s * Math.sin(p), xy(t, r, d, o) < 0) {
        u = false;
        continue;
      }
      let m = i(d.x, d.y), T = n(d.x, d.y);
      u ? e.lineTo(m, T) : e.moveTo(m, T), u = true;
    }
    let f = o.type === "scent", y = s / o.radius, g = ky[Iy(o.radius - s)];
    e.setLineDash(f ? [3, 4] : []), e.lineDashOffset = f ? -l * 8 : 0, a ? (e.strokeStyle = f ? "#dfc1ffe0" : "#afffffc4", e.lineWidth = 1.1, e.stroke()) : (e.globalAlpha = 0.58 * (1 - y) + 0.14, e.strokeStyle = "rgb(" + g.join(",") + ")", e.lineWidth = 4, e.stroke(), e.strokeStyle = f ? "#efd9ff" : "#fff9de", e.lineWidth = 1.6, e.stroke(), e.globalAlpha = 1), e.setLineDash([]), e.lineDashOffset = 0;
  }
  function My(e, t, r, i, n) {
    let o = zk(t, n);
    if (!o.length) return;
    let s = n?.bounds || Gk, l = s.x - 0.5, a = s.y - 0.5;
    e.save(), e.beginPath(), e.moveTo(r(l, a), i(l, a));
    for (let [d, f] of [[l + s.w, a], [l + s.w, a + s.h], [l, a + s.h]]) e.lineTo(r(d, f), i(d, f));
    e.closePath(), e.clip();
    let c = Uk(t, n, s, o);
    c && (e.save(), e.transform(r(1, 0) - r(0, 0), i(1, 0) - i(0, 0), r(0, 1) - r(0, 0), i(0, 1) - i(0, 0), r(l, a), i(l, a)), e.imageSmoothingEnabled = true, e.drawImage(c, 0, 0, s.w, s.h), e.restore());
    let u = typeof performance > "u" ? t.d.time : performance.now() / 1e3;
    e.lineJoin = "round", e.lineCap = "round";
    for (let d of o) {
      let f = r(d.x, d.y), y = i(d.x, d.y), g = d.type === "scent", M = Math.max(2, Math.min(5, Math.ceil(d.radius / 2.5))), p = u * (g ? 0.56 : 1.28) + (g ? 0.43 : 0);
      my(e, t, n, r, i, d, d.radius * 0.999, u, true);
      for (let m = 0; m < M; m++) {
        let T = (m + p % 1) / M;
        T > 0.04 && my(e, t, n, r, i, d, d.radius * T, u, false);
      }
      e.beginPath(), e.ellipse(f, y, 8, 4, 0, 0, v1), e.fillStyle = "#0a212dcc", e.fill(), e.beginPath(), e.ellipse(f, y, 6, 3, 0, 0, v1), e.fillStyle = g ? "#dbbcff" : "#fbf9d8", e.fill();
    }
    e.restore();
  }
  var nn = "#0f1c2a", Ol = "#7392a0", wi = "#afced2", Zt = "#fff4d5", Ar = "#efac4f", br = "#ffdf83", hi = "#a65632", da = "#dc8741", ua = "#8ff0d2", Yp = "#3abca8", cs = "#23796f", gd = "#68ccfc", Wi = "#355677", Sy = "#dd6050", Zk = "#ff9470", Ey = "#78354a", Yk = "#c4a9ff", ct = (e, t, r = "none", i = 1.6) => '<path fill="' + e + '" d="' + t + '" stroke="' + r + '" stroke-width="' + i + '"/>', st = (e, t) => ct(e, t, nn), it = (e, t, r = 1.5) => ct("none", t, e, r), si = (e, t, r, i, n = "none", o = 1.5) => '<circle cx="' + e + '" cy="' + t + '" r="' + r + '" fill="' + i + '" stroke="' + n + '" stroke-width="' + o + '"/>', Tl = (e, t, r) => '<g transform="translate(' + e + " " + t + ')">' + r + "</g>", Jr = (e, t, r = Zt) => Tl(e, t, ct(r, "M0-4 1-1 4 0 1 1 0 4-1 1-4 0-1-1Z")), Kk = "M16 6 19 13 26 16 19 19 16 26 13 19 6 16 13 13Z", Jk = "M18 2 6 18H14L12 30 26 12H18L21 2Z", Qk = (e) => ct(e, "M13 10H19V15H24V21H19V26H13V21H8V15H13Z"), Xk = (e, t, r) => st(t, "M16 2 25 10 22 24 16 30 9 24 6 10Z") + ct(e, "M16 3 24 10 16 26 7 10Z") + ct(r, "M16 3 11 10H7ZM11 10H16V24Z") + ct(t, "M16 3 24 10H16Z") + it(Zt, "M10 8 15 4"), Ay = st("#995037", "M2 1H14V12L16 15H19L22 18V23H12L9 21V23H2Z") + ct("#cd7840", "M4 6H10V13L15 17H20V19H12L9 17H4Z") + st(Ar, "M1 1H15V6H1Z") + it(br, "M3 3H10M14 17H17") + ct("#f5a452", "M3 7H7L6 14 9 17H4Z") + ct("#622e27", "M3 19H9L12 20H21V22H13L9 20H3Z") + it(wi, "M4 20H8M12 21H20") + it(Zt, "M10 9H14M10 12H14M4 7V11"), eI = (e, t, r) => st(e, "M6 3H26V29H6L3 26V6Z") + ct(t, "M7 24H25V28H7L5 26Z") + st(r, "M6 3H27V23H6L3 26V6Z") + it(e, "M8 4V22") + it(t, "M6 6V19M11 5H22"), tI = () => st(Ol, "M2 14H30V18H2Z") + it(Zt, "M3 15H29") + st(Wi, "M5 9H11V23H5ZM21 9H27V23H21Z") + st(wi, "M2 12H6V20H2ZM26 12H30V20H26Z") + it(gd, "M8 11V16M23 11V16") + it(Zt, "M3 13H5M27 13H29"), Kp = (e, t, r) => Tl(e, t, st(r, "M0 0H6V5L3 7 0 5Z") + it(Zt, "M1 2H5", 1.2)), Jp = { club: st(hi, "M3 26V22L11 14V11L20 2H27L30 5V12L21 21H18L10 29H6Z") + ct(da, "M4 24 13 15V12L21 4H27L28 7 18 17H15L6 26Z") + it(br, "M15 12 22 5H24M6 23 11 18") + it(hi, "M18 14 24 8") + st(Ar, "M8 19 11 16 17 22 14 25Z") + Jr(25, 22), pipe: st(Wi, "M3 24V20L18 5H26V12L10 28H6Z") + ct(Ol, "M4 21 19 6 24 11 9 26Z") + it(wi, "M5 21 19 7", 3) + it(Zt, "M6 20 16 10") + st(wi, "M17 7 20 3H27L30 6V10L26 14H22Z") + ct(Wi, "M21 7 23 5H26L28 7V9L26 11H24Z") + st(da, "M8 16 11 13 18 20 15 23Z") + it(br, "M10 16 12 18") + Jr(9, 7, gd), dagger: st("#594d8a", "M4 27 8 15 20 3H29V11L17 23Z") + ct(Yk, "M5 26 10 15 21 4H28Z") + ct("#8977d7", "M5 26 28 4 27 11 16 21Z") + it(Zt, "M9 22 21 10M14 12 21 5H24") + Jr(24, 21, br) + Jr(6, 10), gun: st(Wi, "M11 2H21L29 10V20L23 27H11L3 21V10Z") + ct("#4b7096", "M11 4H21L27 10 9 24 5 20V10Z") + it(gd, "M5 14V10L11 4H18M27 16V19L22 25H16", 2) + st(Ar, "M17 5 8 17H14L12 26 24 13H18L21 5Z") + ct(Zt, "M17 7 11 16H15L18 7Z") + Jr(26, 6) + Jr(6, 26, gd), staff: st(hi, "M2 26 21 7 25 11 6 30H2Z") + it(Ar, "M4 26 21 9", 2) + it(Zt, "M7 23 12 18") + st(cs, "M16 7 23 2H29V10L24 16H20L16 12Z") + ct(Yp, "M18 8 24 3H28L20 12Z") + it(ua, "M19 8 24 4") + st(Ar, "M13 12 16 9 23 16 20 19Z") + Jr(25, 10) + Jr(8, 9, ua), shield: st(Ar, "M16 2 23 5 29 6V15L26 22 21 27 16 30 11 27 6 22 3 15V6L9 5Z") + ct(br, "M4 7 16 3V28L7 21 4 15Z") + st(Wi, "M16 6 25 9V15L22 21 16 26 10 21 7 15V9Z") + ct("#4d86a3", "M8 10 16 7V25L11 20 8 15Z") + ct(Ar, "M16 9 18 14 23 16 18 18 16 23 14 18 9 16 14 14Z") + ct(Zt, "M16 9V17L10 16 14 14Z"), shirt: st("#86b8b0", "M10 4H22L29 9V14L24 17 23 15V28H9V15L8 17 3 14V9Z") + ct("#c4e6cd", "M10 5H21L25 9 20 13V24H10V12L6 15 4 13V10Z") + st(cs, "M11 4H21L19 9H13Z") + it(Zt, "M6 10 10 7M11 13V22", 2) + ct("#579488", "M20 17 23 15V26H17L21 23 17 22 21 20ZM24 12 27 10 26 15Z") + it(cs, "M10 26H22M5 12 8 14M24 14 27 12M14 10V25", 1.2) + Kp(16, 12, cs) + ct(Zt, "M11 4 16 9 13 12 9 6ZM21 4 16 9 19 11 23 6Z") + si(19, 16, 0.9, br), jacket: st(hi, "M10 3H22L28 8 30 22 25 24 23 18V28H9V18L7 24 2 22 4 8Z") + ct(da, "M5 9 10 5 16 13 21 5 25 9 22 14V25H10V12L6 21 4 20Z") + st(Wi, "M10 3H22L16 14Z") + ct(br, "M8 5 11 3 16 13 10 10ZM24 5 21 3 16 13 22 10Z") + ct("#743d2d", "M25 8 27 10 29 21 26 22 25 16 27 15 24 13ZM10 23H22V27H10Z") + it(br, "M4 19 7 20M26 20 29 19M10 25H21") + it(Zt, "M6 10 9 7M16 14V26") + Kp(9, 15, hi) + Kp(17, 15, hi) + si(12, 19, 0.85, Ar) + si(20, 19, 0.85, Ar), coat: st(Wi, "M9 5H23L28 9 30 23H25L23 18 25 29H7L9 18 7 23H2L4 9Z") + ct("#457e8c", "M5 10 10 7H21L24 10 21 15 23 25H9L10 13 7 13 5 21H3Z") + ct("#70a6a7", "M6 10 9 8H15V25H10L11 13H7L6 19H4Z") + ct("#203e5b", "M24 10 27 11 29 22H26ZM20 12 23 25H19L20 20 18 17Z") + it(Wi, "M11 15H21M10 20H22M16 10V26", 2) + it(wi, "M11 17H13M10 22H13M5 13 4 19", 1.3) + st("#e4c89d", "M6 7 9 2H23L26 7 24 11H20L16 14 12 11H8Z") + ct(Zt, "M7 7 10 3H22L24 6 21 9H11Z") + st(Wi, "M11 5H21L16 11Z") + it(Zt, "M3 22H7M25 22H29M9 27H23", 2) + si(16, 17, 1.4, br) + si(16, 22, 1.4, br), boots: Tl(7, 2, Ay) + Tl(1, 6, Ay), ammo: Xk("#fb9456", "#a6494a", br) + Jr(22, 13) + Jr(4, 19, br), haul: st(hi, "M7 7H25L28 12V26L25 29H7L4 26V12Z") + it(Ar, "M11 7V3H21V7", 3) + st(da, "M5 7H27V14L23 17H9L5 14Z") + it(br, "M7 10H23M7 12V14") + st(Ar, "M9 20H23V27H9Z") + st(wi, "M8 13H12V19H8ZM20 13H24V19H20Z") + it(hi, "M11 23H21"), melee: st(Ey, "M6 8 10 6 11 4H23L27 8V17L23 22V29H8V22L3 17V12L6 10Z") + ct(Sy, "M7 9 12 5H22L25 8V15L21 21H11L5 16 6 12Z") + it(Ey, "M11 8V13M16 6V12M21 7V13M5 12H13L16 15 12 17H10") + it(Zk, "M9 9 13 6H21M7 14H11") + st(Ar, "M8 21H24V28H8Z") + it(Zt, "M10 23H19"), aim: si(16, 16, 13, Wi, nn) + si(16, 16, 10, "none", wi, 2) + ct(Ar, Kk) + si(16, 16, 3, Zt, nn) + Jr(25, 6), medical: st(cs, "M4 7H9V3H23V7H28L30 10V26L27 29H5L2 26V10Z") + it(ua, "M11 6V4H21V6", 1.6) + ct(Zt, "M4 10 6 8H26L28 10V25L26 27H6L4 25Z") + ct("#becfc2", "M24 8H26L28 11V25L26 27H6L4 25H23Z") + Qk(Sy) + it(wi, "M3 17H7M25 17H29", 2) + it("#fff", "M7 11H11M6 12V14"), repair: st(Ol, "M19 3H23L18 8 23 13 28 8V14L23 19H18L8 29H5L2 26V23L12 13V9Z") + ct(wi, "M4 23 14 13V9L19 5 16 8 23 15 27 11V13L22 17H17L6 27H4Z") + it(Zt, "M6 23 15 14M15 10 18 7") + si(7, 24, 2, Wi) + Jr(24, 24, br), build: st(hi, "M2 24 17 9 22 14 7 29H2Z") + it(Ar, "M4 25 16 13", 2) + st(Ol, "M6 9 12 3H18L25 9 21 8 18 10 24 16 26 14 30 18 23 25 19 21 21 19 15 13 12 16Z") + ct(wi, "M8 9 13 5H18L20 7H16L12 13ZM17 11 23 17 22 18 16 12ZM21 21 26 16 28 18 23 23Z") + it(Zt, "M10 9 13 6H16M22 21 26 17"), strength: '<g transform="rotate(-35 16 16)">' + tI() + "</g>" + Jr(8, 6, br) + Jr(23, 25), endurance: st(cs, Jk) + ct(Yp, "M17 4 8 17H16L14 26 24 13H17L19 4Z") + ct(ua, "M17 5 10 16H14ZM17 14 15 23 22 14Z") + Jr(7, 7) + Jr(24, 23, br), weight: si(16, 9, 6, nn, wi, 3) + st(Ol, "M8 11H24L29 26 27 29H5L3 26Z") + ct(wi, "M9 12H22L25 25H5Z") + it(Zt, "M7 21 10 13H18") + it(nn, "M11 17V23M14 17 11 20 14 23M21 17H17V23H21V20H20", 1.7), slots: [0, 1, 2, 3].map((e) => Tl(3 + 14 * (e % 2), 3 + 14 * (e >> 1), st([cs, Wi, hi, Ol][e], "M0 0H12V12H0Z") + it([ua, gd, br, wi][e], "M2 9V2H10", 2))).join(""), wardrobe: st(hi, "M4 3H28V28H4Z") + ct(da, "M6 5H25V25H6Z") + it(br, "M7 23V7H13M18 23V7H23") + it(hi, "M16 5V26M4 6H28", 2) + st(Ar, "M2 2H30V6H2ZM4 26H28V29H4Z") + si(12, 16, 2, Zt, nn) + si(20, 16, 2, Zt, nn), training: eI(cs, Zt, Yp) + Tl(2, -2, ct(br, "M16 9 18 14 23 16 18 18 16 23 14 18 9 16 14 14Z")) + it(Ar, "M21 24V30L23 28 25 30V24", 2), door: st(hi, "M4 3H26V29H4Z") + ct(nn, "M7 6H23V28H7Z") + st(da, "M7 6 17 3V29L7 27Z") + it(br, "M9 10V8L14 6M9 13V22") + si(14, 17, 1.6, Zt) + st(ua, "M19 14H24V10L31 16 24 22V18H19Z"), search: st(hi, "M17 21 21 17 30 26 26 30Z") + it(Ar, "M21 20 28 27", 2) + si(13, 13, 11, Ar, nn) + si(13, 13, 8, Wi, nn) + ct("#3c8fa2", "M6 13 8 9 12 6H16L20 12 17 16 12 18 7 16Z") + it(ua, "M7 13 9 9 13 7", 2) + Jr(15, 13), stash: st(hi, "M2 10 6 5H26L30 10V27H2Z") + ct(da, "M3 11 7 6H24L27 11V15H3ZM4 18H27V24H4Z") + ct(Ar, "M3 10 7 6H25L28 10Z") + it(br, "M5 10H26") + it(nn, "M3 16H29", 2) + it(wi, "M8 6V26M24 6V26", 3) + ct("#7a402c", "M3 22H7V26H3ZM25 17H29V26H25ZM11 23H21V26H11Z") + it(Zt, "M8 8V13M24 8V13M11 19H12", 1.2) + st(Ar, "M13 13H19V20H13Z") + si(16, 16, 1.2, nn) };
  function At(e, t = 36) {
    let r = Number.isFinite(t) && t > 0 ? t : 36, i = Object.hasOwn(Jp, e) ? Jp[e] : Jp.stash;
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + r + '" height="' + r + '" aria-hidden="true" focusable="false" viewBox="0 0 32 32" shape-rendering="geometricPrecision" stroke-linejoin="round" stroke-linecap="round">' + i + "</svg>";
  }
  var jr = "#112631", Yn = "#9dbabc", ds = "#fff1c9", Co = "#f5b556", w1 = "#335362", Cl = "#85422e", xt = (e, t, r = "none", i = 2.3) => '<path fill="' + e + '" d="' + t + '" stroke="' + r + '" stroke-width="' + i + '"/>', ir = (e, t) => xt(e, t, jr), at = (e, t, r = 1.65) => xt("none", t, e, r), us = (e, t, r, i) => '<circle fill="' + e + '" cx="' + t + '" cy="' + r + '" r="' + i + '"/>', Qp = (e, t, r) => '<g transform="translate(' + e + " " + t + ')">' + r + "</g>", fa = (e, t) => Qp(e, t, xt(Yn, "M0 0H7V6H0Z", jr, 1.5) + xt(jr, "M1.5 2H5.5V4H1.5Z") + at(ds, "M1 1H5M3.5 2V4", 1)), Cy = (e, t) => Qp(e, t, xt(w1, "M0 0H14V9H0Z", jr, 1.4) + xt(ds, "M1 7 5 2 8 6 10 4 13 7Z") + us(Co, 10, 2, 1.2)), rI = '<g transform="translate(1.5 .5) rotate(-8 32 32)">' + at(jr, "M11 35C13 11 25 4 43 10Q53 13 54 35", 8) + at("#976344", "M11 35C13 11 25 4 43 10Q53 13 54 35", 4) + at("#f9c379", "M12 24Q18 4 41 8", 1.5) + ir(Co, "M40 6 48 9 46 15 38 12Z") + at(Cl, "M41 10 44 11", 2) + ir("#155459", "M7 30Q9 25 16 25H52L58 32V49Q56 55 45 55H13L6 48Z") + xt("#269386", "M9 32H46V51H11L8 47Z") + ir("#40bbaa", "M6 27H48L52 31V40L45 45H10L5 40Z") + xt("#218577", "M6 36 13 40H42L51 35V40L44 44H11L6 39Z") + at("#a0fae0", "M9 37V30H42M14 49H32", 2) + at(jr, "M53 42 54 49 49 53M13 35H28") + at(Co, "M26 35V38", 2) + ir(Cl, "M35 26H43V49L39 52 35 49Z") + at("#ea9d51", "M38 29V38", 2) + fa(35.5, 39) + us(Co, 39, 48, 1.2) + xt(Co, "M3 28H10V34H3ZM51 26H57V32H51Z", jr, 1.6) + xt("#ffe39e", "M13 39H19V41H13Z") + xt("#12484b", "M47 46 53 42 54 48 48 53ZM11 46H34V48H13Z") + at("#fff0aa", "M13 29H25M53 28H55M35 48 38 50", 1.35) + at("#83dcc5", "M12 42H16M19 42H23M26 42H30M46 42 49 40", 1.25) + at("#1f514b", "M15 35H27", 2.5) + at(Co, "M25 35V38", 2.2) + "</g>", iI = at(jr, "M24 11V6L27 4H37L40 6V11", 6) + at(Yn, "M24 11V6L27 4H37L40 6V11", 2) + ir(w1, "M18 14Q9 14 9 24L12 40H53L56 23Q55 13 45 14Z") + ir(Cl, "M14 19 21 11H42L51 19V51L47 58H18L14 54Z") + xt("#e98c39", "M16 22H48V47L44 53H19L16 50Z") + ir("#945031", "M47 33H55L59 38V50L56 53H47Z") + xt("#efa044", "M49 35H55L57 39V43H49Z") + at(ds, "M50 37H54") + ir("#429bad", "M7 23H14V28L17 31V47H4V31L7 28Z") + xt("#96f2ee", "M6 33 9 29H13L9 33V37H6Z") + at(Yn, "M8 25H13", 2) + ir(w1, "M4 37H16V53H7L4 50Z") + at(Yn, "M6 40H13M8 48V45") + ir("#f1a33b", "M16 9H45Q51 9 52 17V25L43 30H21L12 25V15Z") + xt("#ffcb61", "M15 21V16L18 11H44L49 15 35 15 23 22Z") + at(ds, "M17 18V15L20 12H35", 2) + Cy(25, 15) + xt(w1, "M18 11H23V37H18ZM41 11H46V37H41Z", jr, 1.4) + fa(17, 26) + fa(40, 26) + ir("#ffc25b", "M20 37H43L46 41V53H18V41Z") + xt("#d47a33", "M19 45H45V52H19Z") + at(Cl, "M21 42H43M23 51H40") + at(ds, "M22 39H36M39 42V46", 2) + at(Yn, "M22 56H30M35 56H42", 1.4) + xt("#793f2a", "M25 30H39L35 34H25ZM46 44H58V48L47 50Z") + at("#537888", "M20 13V23M43 13V23M6 45V49L8 51", 1.6) + at("#ffa94e", "M22 48H26M29 48H33M36 48H40", 1.2) + at("#ffefbf", "M49 45H53M7 34V36", 1.5) + us(jr, 39, 46, 1.7) + us(Yn, 39, 46, 1), nI = at(jr, "M12 15V59H18M52 15V59H46", 6) + at(Yn, "M12 15V59H18M52 15V59H46", 2.5) + ir("#753c38", "M14 11H50L52 20V48L47 57H17L12 48V22Z") + xt("#cc4939", "M17 16H47V50L44 53H19L16 49Z") + ir("#bc4a39", "M14 16H50L48 28 43 32H21L16 28Z") + xt("#e76a49", "M16 18H46L41 25H19Z") + at("#ffc286", "M22 21H41") + Cy(25, 23) + ir("#305264", "M4 27H15V52H6L3 47V31ZM49 27H60L61 31V47L58 52H49Z") + xt("#6a949d", "M5 31 7 29H13V37H5ZM51 29H58L59 32V37H51Z") + at(ds, "M7 31H11M53 31H56", 1.4) + xt(Co, "M4 39H14V42H4ZM50 39H60V42H50Z") + ir("#ec6944", "M19 35H45V51L42 54H22L19 51Z") + xt("#b54435", "M21 44H43V50L41 53H23L21 50Z") + at("#ffb77b", "M22 38H34M35 51H40") + at(jr, "M22 42H42") + xt("#2d424b", "M16 13H21V56H16ZM43 13H48V56H43Z", jr, 1.4) + fa(15, 32) + fa(42, 32) + at(Yn, "M31 43V48", 2) + ir("#3a807d", "M10 3H54Q61 3 61 11T54 19H10Q3 19 3 11T10 3Z") + xt("#90cfb9", "M9 5H53V13H7Q4 8 9 5Z") + at("#ddffe0", "M10 7H45", 2) + xt("#6cb69e", "M60 11A6.5 7.5 0 1 1 47 11A6.5 7.5 0 1 1 60 11", jr, 1.5) + at("#21494a", "M56 14Q50 16 50 10T56 8Q58 12 54 12L54 10", 1.4) + xt(Cl, "M14 3H21V19H14ZM39 3H46V19H39Z", jr, 1.6) + at(Co, "M17 4V10M42 4V10", 2) + fa(14, 11) + fa(39, 11) + xt("#253e49", "M5 43H13V50H8ZM51 43H59L56 50H51Z") + at("#9dd2c2", "M23 16H31M5 13 8 16", 1.4) + at("#69949b", "M18 22V29M45 22V29M18 41V52M45 41V52", 1.25) + at("#ffcc76", "M6 39H11M52 39H57M23 44H28M34 44H39", 1.25) + us(jr, 31, 48, 2) + us(Yn, 31, 48, 1.25), Oy = ir("#88432e", "M5 26 30 4Q36 0 43 8T45 23L20 44Z") + xt("#d9813d", "M6 27 31 5Q35 3 40 8L15 31Z") + at("#ffdf8e", "M13 24 33 7", 2.5) + at("#462b28", "M19 37 42 17M27 25 36 17", 2.2) + ir("#ffc573", "M5 26Q12 22 18 29T20 44Q14 49 7 42T5 26Z") + at("#ac582c", "M17 38Q14 29 9 31T14 41", 2.6) + at("#fff1be", "M6 28Q10 25 15 29", 1.8) + at("#85402d", "M7 39 9 37M24 28 30 23 36 21", 1.5), Ty = { sling: rI, trail: iI, frame: nI, wood: Oy + Qp(13, 12, Oy), water: ir("#3576a6", "M23 5H41V16L49 24V52L44 59H20L15 52V24L23 16Z") + xt("#72d4eb", "M25 12H39V18L45 24V51L41 56H20L18 50V24L25 18Z") + xt("#378fce", "M18 29Q24 24 32 28T45 28V51L41 55H21L18 50Z") + ir("#def7e6", "M15 31H49V47H15Z") + xt("#2999be", "M32 33Q21 44 32 45Q43 44 32 33") + ir("#346083", "M21 4H43V13H21Z") + at("#b4eaff", "M25 8H36M28 19 21 25V28M23 51H33", 3) + xt("#a4cdca", "M40 32H48V46H37L41 43Z") + at("#1c6b9d", "M22 15H41M23 54H40L44 50", 1.8) + at("#f3fff8", "M18 33V43M32 38 30 41M24 7V10M29 7V10M34 7V10", 1.8) + us(ds, 39, 25, 2), serum: ir("#b2e4dd", "M20 7H44V19L50 25V52Q50 58 44 58H20Q14 58 14 52V25L20 19Z") + xt("#219891", "M17 32Q25 26 33 30T47 30V52L44 55H20L17 52Z") + xt("#8af2b6", "M17 33 22 30 42 33 21 50H17Z") + ir("#237568", "M28 32H36V38H42V46H36V52H28V46H22V38H28Z") + at("#f3fff1", "M32 35V49M25 42H39M25 19 20 24V28", 3) + ir("#49607d", "M16 6H48V16H16Z") + at("#d8e9fb", "M20 9H39", 3) + us("#faffef", 41, 24, 3) + xt("#43888b", "M21 17H43V21L32 19H21Z") + at("#4ad9b6", "M21 53H41L45 49", 1.8) + at("#f8fff9", "M18 34V45M21 10V13M27 10V13M33 10V13", 1.6) };
  function pa(e, t = 40) {
    let r = Number.isFinite(t) && t > 0 ? t : 40;
    return Object.hasOwn(Ty, e) ? '<svg xmlns="http://www.w3.org/2000/svg" width="' + r + '" height="' + r + '" aria-hidden="true" focusable="false" viewBox="0 0 64 64" stroke-linecap="round" stroke-linejoin="round">' + Ty[e] + "</svg>" : Object.hasOwn(He, e) ? Ze(e, r) : At(e, r);
  }
  function k1(e, t, r, i = 0, n = false) {
    let o = n ? "#99ffdb" : "#ffd16d", s = 0.5 + 0.5 * Math.sin(3 * i), l = e.globalAlpha;
    e.save(), e.translate(Math.round(t), Math.round(r)), e.lineJoin = e.lineCap = "round";
    function a(u, d, f = true) {
      e.beginPath(), e.moveTo(d[0], d[1]);
      for (let y = 2; y < d.length; y += 2) e.lineTo(d[y], d[y + 1]);
      e.closePath(), e.fillStyle = u, e.fill(), f && (e.lineWidth = 1.35, e.strokeStyle = jr, e.stroke());
    }
    function c(u, d, f) {
      e.beginPath(), e.ellipse(0, 0, u, u * 0.49, 0, 0, Math.PI * 2), e.globalAlpha = d * l, e.lineWidth = f, e.strokeStyle = o, e.stroke();
    }
    c(17, 0.17, 8), c(17, 0.75, 1.4), c(18 + s * 6, 0.56 * (1 - s), 1), e.globalAlpha = l, e.beginPath(), e.ellipse(0, 0, 14, 6, 0, 0, Math.PI * 2), e.fillStyle = "#0b222bc2", e.fill(), a(Yn, [-5, -18, -5, -23, 3, -24, 6, -22, 6, -18, 3, -18, 2, -21, -2, -21, -2, -18]), a("#265e5d", [-12, -14, -8, -19, 7, -19, 13, -14, 14, -1, 6, 4, -11, 1]), a("#44b39a", [-11, -14, 6, -12, 6, 3, -10, 0], false), a("#287e77", [-10, -4, 5, -2, 5, 2, -10, 0], false), a("#55baa9", [8, -9, 12, -12, 13, -3, 8, 0], false), a("#bd7131", [-13, -15, -8, -20, 7, -20, 13, -14, 5, -10, 4, -6, -11, -8]), a("#ffc362", [-12, -15, -6, -19, 6, -19, 10, -16, 4, -13, 3, -8, -10, -10], false), a("#ffe795", [-12, -15, -7, -19, 6, -19, 9, -17, 4, -14], false), a("#8c472c", [4, -8, 6, -12, 12, -15, 12, -12, 6, -9, 5, -6], false), a("#245357", [-10, -7, 4, -5, 4, -3, -10, -5], false), a(Cl, [-4, -19, 0, -19, -3, -14, -3, 1, -6, 0, -6, -14]), e.fillStyle = ds, e.fillRect(-7, -11, 5, 4), e.fillRect(-10, -14, 3, 1), e.fillStyle = jr, e.fillRect(-6, -10, 3, 1), e.fillStyle = "#bcf7da", e.fillRect(-10, -4, 3, 1), e.fillRect(-1, -3, 3, 1), e.fillStyle = Co, e.fillRect(-5, -4, 1, 2), e.fillRect(9, -7, 2, 2), e.translate(0, -30 - s * 3), n ? (a(o, [0, -10, 8, -4, 0, 4, -8, -4]), a(jr, [-4, -5, 0, -3, 4, -5, 0, 0], false)) : a(o, [0, -9, 2, -5, 6, -3, 2, -1, 0, 3, -2, -1, -6, -3, -2, -5]), e.restore();
  }
  var oI = /* @__PURE__ */ new Set(["house", "villa", "school", "boat", "books", "diner"]), Ny = /* @__PURE__ */ new Set(["厨房", "药房", "医务室", "茶水间"]), sI = { house: "相框与壁柜", villa: "饰画与壁柜", hospital: "医疗挂板", school: "教学挂板", office: "办公挂板", factory: "车间壁架", books: "书店挂架", toys: "玩具挂架", diner: "餐馆挂板", market: "卖场挂板", fuel: "维修间挂件", tower: "值守挂板", car: "车内饰板", boat: "舱壁挂件", pen: "饲料棚挂板" };
  function jy(e, t) {
    let r = [], i = t.bounds, n = t.style, o = new Set([...t.props, ...t.stairs, ...t.walls].map((a) => a.y * 10 + a.x)), s = (a, c, u, d, f, y = 0) => {
      let g = { x: Math.min(i.x + i.w - 1, Math.max(Math.round(u), i.x)), y: Math.min(i.y + i.h - 1, Math.max(Math.round(d), i.y)) }, M = 1 / 0, p = g;
      for (let m = i.y; m < i.y + i.h; m++) for (let T = i.x; T < i.x + i.w; T++) {
        if (o.has(m * 10 + T) || m === 7 && T === 5) continue;
        let A = (T - g.x) ** 2 + (m - g.y) ** 2;
        A < M && (M = A, p = { x: T, y: m });
      }
      r.push({ id: "divider_" + e + "_" + t.floor + "_finish_" + a, type: "trim", name: c, tag: a, roomId: e, material: f, ...p, pixel: g, height: y, empty: true });
    };
    if (t.service) return s("sign", "检修牌", i.x + 2, i.y, "parts", 51), r;
    for (let [a, c] of t.gaps.entries()) s("gap" + a, "过道门槛 " + (a + 1), c.x, c.y, "wood");
    for (let a of [-1, 1]) {
      let c = a < 0, u = c ? "左墙" : "右墙", d = i.x + (c ? 0 : Math.floor(i.w * 0.55)), f = i.y + (c ? Math.floor(i.h * 0.55) : 0);
      s("wall" + a, u + " · " + (sI[n] || "壁板与挂件"), d, f, "wood", 51), s("lamp" + a, u + " · 灯具与线槽", d, f, "parts", 96);
    }
    let l = 0;
    for (let [a, c] of t.zones.entries()) {
      let u = oI.has(n) && !Ny.has(c.name) && !(n === "school" && c.name === "教室") && c.w > 1 && c.h > 1;
      if (!u && !Ny.has(c.name) && !["office", "school", "market", "hospital", "toys", "fuel"].includes(n)) continue;
      let d = u ? "地毯" : n === "toys" ? "地垫" : "地板";
      s("zone" + a, c.name + " · " + d, c.x + (c.w - 1) / 2, c.y + (c.h - 1) / 2, u || n === "toys" ? "fiber" : "stone"), l++;
    }
    return l || s("deck", ["shelter", "watch"].includes(n) ? "旧地毯" : "地面铺装", i.x + (i.w - 1) / 2, i.y + (i.h - 1) / 2, ["shelter", "watch"].includes(n) ? "fiber" : "stone"), r;
  }
  var Ry = /* @__PURE__ */ new WeakMap();
  function _y(e, t) {
    if (!t.trims?.length) return {};
    let r = Ry.get(t);
    if (r && r.revision === e.d.razed) return r.value;
    let i = {}, n = [];
    for (let s of t.trims) e.d.removed[s.id] ? i[s.tag] = true : n.push(s);
    let o = { stripped: i, trims: n, gaps: t.gaps.filter((s, l) => !i["gap" + l]) };
    return Ry.set(t, { revision: e.d.razed, value: o }), o;
  }
  function I1(e, t, r, i, n) {
    let o = e.getTransform();
    e.save(), e.fillStyle = i, e.fillRect(3, -94, r - 6, 86), e.fillStyle = n, e.fillRect(3, -11, r - 6, 3), e.fillStyle = "#37271e37";
    for (let s = 16; s < r - 8; s += 32) e.fillRect(s, -55, 2, 2), e.fillRect(s, -22, 2, 2);
    e.restore();
    for (let s of e.panes?.slice(t) || []) !o || !s || (e.save(), e.setTransform(s.a, s.b, s.c, s.d, s.e, s.f), e.fillStyle = "#503f35", e.fillRect(-3, -3, 74, 49), e.fillStyle = "#628793", e.fillRect(0, 0, 68, 42), e.fillStyle = "#e0be82", e.fillRect(-6, 42, 80, 3), e.restore());
  }
  function Fy(e) {
    let { p: t, spots: r } = e;
    if (t.moving || t.path?.length || t.placing) return;
    let i = t.rest?.active ? t.rest.spot : t.decorWork?.op === "rest" && t.progress > 0 ? t.decorWork.id : null;
    if (i != null) return r.find((n) => n.id === i && (n.type === "bed" || n.type === "sofa"));
  }
  function r2(e, t) {
    if (e.type !== "bed" && e.type !== "sofa") return false;
    let r = e.x === (t.bounds?.x ?? 0) || !!t.walls?.some((n) => n.x === e.x - 1 && n.y === e.y), i = e.y === (t.bounds?.y ?? 0) || !!t.walls?.some((n) => n.y === e.y - 1 && n.x === e.x);
    return e.type === "bed" ? i && !r : r && !i;
  }
  var Ly = ["#e7b570", "#a36740", "#64352a"], x1 = ["#bf8250", "#764134", "#4c2d29"], aI = ["#ffdf91", "#c68840", "#87502e"], Nl = ["#c8e2db", "#82a7aa", "#486473"], Xp = ["#fff4d6", "#e3d6bd", "#ada899"], e2 = ["#fffef1", "#e2eeea", "#a1c4c0"], Py = ["#75c6ac", "#419482", "#256065", "#1d424b", "#def0be"], lI = ["#db7965", "#b04a49", "#772f38", "#4e2531", "#f5c77e"], cI = ["#77accb", "#4b7da4", "#305678", "#20384e", "#c3efef"], dI = ["#b8e5da", "#75c0b9", "#409391", "#2c6977", "#f7fff4"], uI = ["#efb065", "#c66b42", "#8b4234", "#622a29", "#ffde78"], t2 = (e, t) => e.level === 3 ? uI : e.level === 2 || t === "books" ? cI : e.level ? Py : t === "villa" ? lI : t === "hospital" ? dI : Py;
  function Dy({ block: e, box: t, line: r, poly: i, disk: n }) {
    function o(p, m, T, A, S, V) {
      p.save(), S === "top" ? p.transform(1, 0.5, -1, 0.5, m - T, (m + T) * 0.5 - A) : p.transform(S === "left" ? 1 : -1, 0.5, 0, 1, m - T, (m + T) * 0.5 - A), V(), p.restore();
    }
    function s(p, m, T, A, S, V) {
      o(p, m, T, A, "left", () => {
        t(p, 0, 0, S, 5, "#1f2028"), t(p, 0.8, 0.7, S - 1.6, 3.7, "#874833"), t(p, 1, 1, S - 2, 2, "#bd7950"), t(p, 2, 1, S * 0.47, 0.7, "#efb66c"), t(p, S * 0.5 - 3, 1.25, 6, 2.8, De), t(p, S * 0.5 - 2, 1.8, 4, 1.25, V ? "#ac9a80" : "#ffda75"), V || t(p, S * 0.5 - 2, 1.8, 2, 0.7, "#fff4bb");
      });
    }
    function l(p, m, T, A, S, V, $) {
      e(p, m, T, A, S, V, 2.5, ...$), e(p, m + 1, T + 1, A + 2.4, S - 2, V - 2, 1.4, ...$), o(p, m + 1, T + 1, A + 3.9, "top", () => {
        i(p, "#fffef5", 0, 0, S - 2, 0, S - 3, 1.4, 1.5, 2, 1, V - 2, 0, V - 2), r(p, S - 3, 1, S - 2, V - 3, "#d6c3a98a", 0.9), r(p, 0, V - 3, 2, V - 5, "#bba99395", 0.65), r(p, S - 3, V - 3, S - 5, V - 5, "#beab9999", 0.7);
      });
    }
    function a(p, m, T) {
      let A = T ? 18 : 17;
      e(p, -4, -11, A - 4, 23, 22, 4, m[1], m[2], m[3]), o(p, -4, -11, A, "top", () => {
        t(p, 0, 0, 23, 22, m[1]), t(p, 0, 0, 23, 1, m[0]);
        for (let S = 1; S <= 20; S += 5) for (let V = 4; V <= 15; V += 5) i(p, m[0], V, S + 2, V + 2.5, S, V + 5, S + 2, V + 2.5, S + 4.5), i(p, m[1], V + 0.7, S + 2.2, V + 2.5, S + 0.8, V + 4.6, S + 2.2, V + 2.5, S + 4.1), n(p, V + 2.5, S + 2.4, 0.5, m[2]);
        t(p, 16, -0.2, 5, 22.4, m[2]), t(p, 17, 0, 1, 22, m[4]), t(p, 20, 0, 1, 22, m[0]), t(p, 0, 20.6, 23, 1.4, m[0]), t(p, 0, 20.6, 22, 0.6, m[4]), T && (t(p, 17, 7, 1, 7, "#dd5346"), t(p, 15, 9.5, 5, 2, "#dd5346"));
      }), o(p, -4, 11, A, "left", () => {
        for (let S of [2, 7, 12, 17, 20]) t(p, S, 0, 1, 4, m[3]), t(p, S + 0.8, 0, 0.8, 3, m[1]);
        t(p, 17, 0, 1, 4, m[4]), t(p, 0, 0, 23, 0.7, m[0]);
      }), e(p, -5, -11.5, A - 1, 4, 23, 2.5, m[4], m[0], m[2]), o(p, -5, -11.5, A + 1.6, "top", () => {
        t(p, 0, 0, 1.5, 23, "#fff9e3"), t(p, 2.5, 0, 0.7, 23, "#f9f0cc");
      });
    }
    function c(p, m, T) {
      let A = t2(m, T), S = !m.level && T === "hospital", V = m.level === 3 || !m.level && T === "villa", $ = S ? Nl : V ? x1 : Ly, N = S ? Nl : V ? aI : Ly, O = S ? 15 : 14;
      n(p, 1, 2, 31, "#14202b61", 0.54);
      for (let F of [-19, 15]) for (let W of [-11, 8]) S && (n(p, F - W, (F + W) * 0.5, 2.6, De), n(p, F - W, (F + W) * 0.5, 1, "#a7ccd7")), e(p, F, W, S ? 1 : 0, 3, 3, 6, ...$), S || e(p, F, W, 1, 3, 3, 1.5, ...N);
      e(p, -20, -12, 4, 40, 24, 6, ...$), e(p, -20, -12, 9, 40, 24, 1, ...N), m.level ? o(p, -18, 12, 9, "left", () => {
        for (let F of [0, 18]) t(p, F, 0, 17, 4, x1[1]), t(p, F + 1, 0.7, 15, 2.5, $[1]), r(p, F + 1, 1, F + 11, 1, "#f4c37a7d", 0.6);
      }) : s(p, -16, 12, 9.4, 17, m.empty);
      let R = S ? 21 : V ? 28 : 25;
      e(p, -20, -12, 9, 3, 24, R - 9, ...$), o(p, -17, -10, R - 1, "right", () => {
        t(p, 0, 0, 20, 9, $[2]), t(p, 1, 1, 18, 7, S ? "#adcace" : $[1]);
        for (let F = 2; F < 20; F += 4) t(p, F, 1, 1, 7, $[0]), t(p, F + 1, 1, 1, 7, "#2b263753");
        V && i(p, "#ffde90", 6, 3.5, 10, 0.5, 14, 3.5, 10, 6.5);
      }), e(p, -20, -12.5, R, 4, 25, 2, ...N);
      for (let F of [-12, 9]) e(p, -20, F, 6, 4, 3, R - 5, ...$), e(p, -20.5, F - 0.5, R + 1, 5, 4, 2, ...N);
      if (e(p, -17, -11, 10, 36, 22, O - 10, ...S ? e2 : Xp), S ? (e(p, -18, -11, 8, 2, 2, 29, ...Nl), e(p, -18, -11, 36, 11, 2, 1.4, ...Nl), e(p, -11, -11, 27, 5, 3, 9, ...e2), t(p, -0.5, -41, 3, 3, "#7ad0c8"), r(p, 1, -35, 5, -27, "#eaffed", 0.8), l(p, -15, -8, O, 8, 16, e2)) : (l(p, -16, -10, O, 8, 10, Xp), l(p, -16, 1, O, 8, 9, Xp)), a(p, A, S), S) {
        for (let F of [-10, 9]) e(p, 18, F, 6, 2, 2, 14, ...Nl);
        e(p, 18, -10, 19, 2, 21, 2, ...Nl);
      } else {
        e(p, 18, -12, 9, 2, 24, 4.5, ...$), e(p, 18, -12, 13, 2, 24, 1, ...N);
        for (let F of [-12, 9]) e(p, 17.5, F, 10, 3, 3, 5, ...N);
      }
    }
    function u(p, m, T) {
      let A = t2(m, T);
      n(p, 0, 3, 30, "#15222e78", 0.5);
      for (let S of [-17, 14]) for (let V of [-9, 8]) e(p, S, V, 0, 3, 3, 5, ...x1);
      e(p, -18, -11, 3, 36, 22, 5, ...x1), e(p, -18, -11, 7, 36, 22, 2, A[2], A[2], A[3]), s(p, 2, 11, 8, 12, m.empty), e(p, -18, -11, 8, 36, 6, 18, A[1], A[2], A[3]);
      for (let S of [-17, 0]) e(p, S, -10, 13, 16.5, 6, 14, A[0], A[1], A[2]), o(p, S, -4, 27, "left", () => {
        t(p, 0, 0.5, 16, 1, A[0]);
        for (let V of [4.5, 12]) i(p, A[2], V - 4, 3, V, 5.5, V + 4, 3, V, 7.5), i(p, A[0], V - 3, 9, V, 6, V + 3, 9, V, 7.5), n(p, V, 6, 1.45, A[3]), n(p, V, 5.6, 0.83, A[4]);
        t(p, 0, 10, 16, 4, A[2]), t(p, 0, 10, 16, 0.8, A[3]);
      });
      for (let S of [-13, 0.5]) e(p, S, -4, 9, 13, 15, 4.5, A[1], A[2], A[3]), e(p, S + 0.5, -3, 13, 12, 13.5, 1.5, A[0], A[1], A[2]), o(p, S + 0.5, -3, 14.6, "top", () => {
        r(p, 1, 12.5, 11, 12.5, A[4], 0.8), r(p, 1, 1, 1, 12, A[1], 0.7), i(p, A[1], 0, 0, 11, 0, 11, 4, 7, 2, 4, 4, 1, 2);
      });
      for (let S of [-18, 13.5]) e(p, S, -6, 8, 5, 17, 11, A[1], A[2], A[3]), e(p, S - 0.5, -6, 18, 6, 17, 3, A[0], A[1], A[2]), o(p, S, 11, 20, "left", () => {
        t(p, 0, 0, 4.5, 1, A[4]), t(p, 1, 3, 2.5, 4, A[1]), n(p, 2.25, 4.5, 0.8, A[4]);
      });
      o(p, -12, -1, 23, "left", () => {
        i(p, A[3], -1, 3, 7, -1, 10, 7, 2, 11), i(p, "#f8d694", 0, 3, 6.5, 0, 9, 6.5, 2, 10), i(p, "#fff2cf", 0, 3, 6.5, 0, 8, 5, 2, 8), i(p, A[1], 2, 4, 5, 2, 7, 5, 4, 7), n(p, 4.5, 4.5, 0.85, A[4]);
      }), T === "books" && (e(p, 7, -1, 14, 6, 9, 1.5, "#f4d792", "#fff8d5", "#875448"), e(p, 7, -1, 15.5, 6, 9, 1, "#ad4e37", "#842c2a", "#572639"), o(p, 7, -1, 16.6, "top", () => t(p, 1, 2, 4, 1, "#faf2b3")));
    }
    function d(p, m, T) {
      m.type === "bed" ? c(p, m, T) : u(p, m, T);
    }
    function f(p, m, T, A, S, V) {
      p.save(), p.translate(m, T), p.rotate(A), V || p.scale(-1, 1), fl(p, 1, 0, 0, 0.49, S, 1, { sleep: V }), p.restore();
    }
    function y(p, m, T, A, S) {
      p.lineJoin = p.lineCap = "round";
      let V = t2(m, T), $ = A.skin, N = A.top, O = S.body === "jacket" || S.body === "coat", R = S.body === "coat" ? ze : N, F = O ? N : $;
      n(p, -11, -23, 15, "#1c284f61", 0.45), i(p, De, -12, -21, -5, -30, 5, -27, 11, -21, 1, -10, -11, -15), i(p, N[1], -11, -21, -5, -29, 5, -26, 10, -21, 1, -11, -10, -15);
      let { a: W, b: H, g: D } = wo(p);
      H(D(-7, -25, 3, -16, N[2], N[3], N[1]), -10, -21, -8, -25, -7, -28, -5, -28, 0, -28, 4, -24, 7, -21, 5, -18, -1, -15, -9, -16), W(N[4], 0.6, -5, -28, -3, -28, -1, -27, 1, -26), i(p, N[3], -8, -23, -4, -27, 3, -24, 4, -20, 0, -18), O ? (i(p, A.lining[1], -8, -24, -5, -28, 4, -21, 1, -19), r(p, -8, -23, 1, -18, R[4], 1.1), r(p, -4, -27, 4, -22, R[3], 1.1)) : (r(p, -9, -21, -4, -23, N[0], 2), r(p, -4, -23, -4, -27, N[0], 2), r(p, -9, -20, -3, -22, N[4], 0.8), r(p, -3, -22, -3, -27, N[4], 0.8)), i(p, V[2], -9, -9, 5, -25, 9, -25, 15, -20, 0, -8, -8, -7), i(p, V[1], -9, -10, 4, -25, 9, -24, 13, -20, 1, -9, -8, -6), i(p, V[0], -5, -12, 3, -22, 10, -22, 3, -18, 0, -13), r(p, 3, -18, 10, -18, V[2], 1), r(p, -2, -12, 3, -16, V[0], 1.2), i(p, V[4], -12, -12, -1, -23, 4, -27, 7, -25, -5, -13, -9, -10), r(p, -11, -12, 3, -26, "#fffce3", 1.6), i(p, De, -12, -21, -7, -21, -4, -17, 2, -18, 4, -15, 0, -12, -8, -12, -13, -17), i(p, N[2], -11, -20, -7, -20, -4, -15, -8, -13, -12, -17), i(p, N[3], -11, -20, -9, -19, -7, -15, -9, -15, -12, -17), i(p, F[1], -7, -16, 1, -17, 2, -15, 0, -13, -7, -13), r(p, -6, -15, 0, -16, F[3], 1.6), r(p, -8, -13, -5, -16, R[4], 1.3), r(p, -2, -16, -2, -13.5, De, 1.5), n(p, -2, -15, 1, pt[3]), n(p, 1, -15.5, 2, $[2], 0.76), r(p, 0, -16, 2, -16, $[4], 0.9), f(p, -7, -23, -0.92, A, true);
    }
    function g(p, m, T) {
      p.lineJoin = p.lineCap = "round";
      let A = m.top, S = qn, V = m.skin, $ = T.body === "coat", N = $ || T.body === "jacket", O = T.feet === "boots" ? ze : pt;
      n(p, -11, 5, 13, "#15152270", 0.48);
      for (let [D, v] of [[-13, -10], [-6, -6]]) {
        if (i(p, De, D + 1, v - 4, D + 9, v - 8, D + 16, v - 5, D + 13, v, D + 2, v + 3, D + 3, v + 13, D - 4, v + 13, D - 4, v), i(p, S[1], D + 1, v - 3, D + 9, v - 7, D + 15, v - 5, D + 12, v - 1, D + 1, v + 2, D + 2, v + 12, D - 3, v + 12, D - 3, v), i(p, S[2], D - 3, v, D + 6, v - 5, D + 13, v - 4, D + 10, v - 2, D, v + 1, D, v + 10, D - 2, v + 11), r(p, D - 2, v, D + 5, v - 4, S[3], 1.8), r(p, D - 2, v, D + 1, v + 1, S[4], 0.7), T.feet === "boots") {
          t(p, D - 3, v + 5, 5, 7, ze[0]), t(p, D - 3, v + 5, 5, 1.5, ze[3]);
          for (let b of [7, 9]) r(p, D - 3, v + b, D, v + b + 0.7, ze[2], 0.8);
        } else r(p, D - 3, v + 9, D + 1, v + 10, S[3], 1.3);
        i(p, De, D - 7, v + 13, D - 3, v + 10, D + 2, v + 10, D + 3, v + 15, D - 6, v + 15), i(p, O[1], D - 6, v + 13, D - 2, v + 10.5, D + 1, v + 11, D + 2, v + 14, D - 6, v + 14), r(p, D - 6, v + 13.6, D + 2, v + 14, O[3], 0.85), r(p, D - 4, v + 12.5, D - 2, v + 12.5, O[4], 0.9);
      }
      let R = N ? A : V;
      r(p, -2, -25, -4, -17, De, 6), r(p, -2, -25, -4, -17, A[2], 4), r(p, -4, -17, -11, -14, De, 5), r(p, -4, -17, -11, -14, R[2], 3), n(p, -11, -14, 2, V[3]), i(p, De, -3, -27, 5, -30, 11, -25, 7, -11, 2, -9, -6, -13), i(p, A[1], -2, -26, 5, -29, 10, -25, 6, -12, 2, -10, -5, -13);
      let { a: F, b: W, g: H } = wo(p);
      if (W(H(-4, -22, 6, -23, A[1], A[3], A[2]), -2, -26, 1, -27, 3, -28, 6, -28, 8, -21, 3, -16, 2, -12, -1, -12, -3, -13, -4, -14), F(A[1], 0.8, -4, -16, -2, -16, -1, -18, 3, -17.5), i(p, A[3], -1, -26, 5, -26, 4, -22, 0, -19, -3, -21), r(p, -4, -15, 2, -17, A[3], 1.2), r(p, -5, -13, 2, -11, A[0], 1.4), N) {
        let D = $ ? ze : A;
        i(p, m.lining[2], -1, -27, 5, -25, -3, -14), r(p, 5, -26, 0, -21, D[4], 1.4), r(p, -1, -27, 0, -21, D[3], 1.4), r(p, 0, -21, -2, -13, A[4], 1), r(p, 3, -18, 1, -15, A[0], 1);
      } else r(p, -1, -27, 1, -24, A[0], 1.5), r(p, 1, -24, 5, -27, A[0], 1.5), r(p, 1, -23, 5, -26, A[4], 0.8), T.body === "shirt" ? r(p, 1, -24, -2, -13, A[0], 0.9) : (i(p, A[4], -2, -19, 1, -22, 0, -19), r(p, -2, -18, 1, -18, A[0], 0.8));
      r(p, 8, -24, 6, -14, De, 7), r(p, 8, -24, 6, -14, A[1], 5.2), r(p, 7, -24, 5, -15, A[2], 3.3), r(p, 7, -24, 6, -21, A[4], 1), r(p, 6, -14, -3, -10, De, 5.5), r(p, 6, -14, -3, -10, R[1], 4), r(p, 6, -15, -3, -11, R[3], 2), r(p, 4, -17, 9, -16, A[4], 1.2), r(p, -1, -13, 0, -9, De, 1.8), n(p, -0.5, -11, 1, pt[4]), n(p, -3, -10, 2.3, V[2], 0.84), r(p, -4, -11, -2, -11, V[4], 1), f(p, 5, -27, 0.13, m, false);
    }
    function M(p, m, T, A, S) {
      let V = Qs(A, S);
      m.type === "bed" ? y(p, m, T, V, S) : g(p, V, S);
    }
    return { furnish: d, person: M };
  }
  function Hy({ box: e, line: t, poly: r, disk: i, glow: n, block: o, windowPane: s }) {
    let l = Dy({ box: e, line: t, poly: r, disk: i, block: o }), a = "#172832", c = "#e7ba74", u = Math.PI * 2, d = { books: "潮声书店", toys: "鲸鱼玩具店", fuel: "海湾加油站", market: "邻里超市", diner: "港湾饭店" }, f = { books: ["#a66e4c", "#d7b07a", "#673d2a", "#e5ba77", "#593c30"], toys: ["#78a29e", "#bdd3db", "#535d93", "#ffc975", "#324975"], diner: ["#af845c", "#e8bf8a", "#8e4236", "#ffbf65", "#67352c"], market: ["#adc4ad", "#d1dcba", "#2c7e68", "#fff5a6", "#245544"], fuel: ["#6b7378", "#b3c8c6", "#206376", "#ffb243", "#2d4157"], house: ["#b57b4d", "#d3b990", "#486c67", "#c69b60", "#734e34"], villa: ["#8c5940", "#eacf9f", "#365d52", "#edc275", "#643d2b"], school: ["#b78a55", "#ebd6a9", "#42878a", "#f4aa56", "#7b5132"], hospital: ["#7ea7a3", "#d4e5d9", "#377e87", "#e15e4c", "#43677a"], office: ["#586774", "#8aa5aa", "#3b576b", "#93d9e3", "#36556a"], factory: ["#656964", "#596460", "#34434b", "#ffb841", "#38414b"], pen: ["#a87b4b", "#d3b486", "#685039", "#f1cc79", "#503828"], tower: ["#45596c", "#43526c", "#23364e", "#68e9dd", "#323e52"], boat: ["#a56d47", "#bacace", "#283e5a", "#ffb65c", "#304451"], car: ["#443e3d", "#56646b", "#313745", "#efb65c", "#212e3a"], cargo: ["#584c41", "#a45632", "#753f28", "#ffbb5c", "#673522"], container: ["#5e5a4d", "#457877", "#245356", "#ffb458", "#1e4542"] }, y = ["#a2b8b4", "#647a7a", "#384b59"], g = ["#d8a164", "#a76540", "#674331"], M = ["#4d5861", "#2c3b47", a], p = ["#fff2d4", "#dcdac3", "#989a8c"], m = (w, Y, U, q, B = "#c84438") => {
      e(w, Y - q, U - q * 0.32, 2 * q, q * 0.64, B), e(w, Y - q * 0.32, U - q, q * 0.64, 2 * q, B);
    }, T = (w, Y, U, q, B, _ = 1) => {
      w.strokeStyle = B, w.lineWidth = _, w.beginPath(), w.arc(Y, U, q, 0, u), w.stroke();
    }, A = (w, Y, U, q, B, _ = 10, Q = false) => {
      w.save(), w.translate(Y, U), Q && w.scale(-1, 1), w.textAlign = "center", w.textBaseline = "middle", w.fillStyle = B, w.font = "bold " + _ + 'px "Microsoft YaHei",system-ui,sans-serif', w.fillText(q, 0, 0), w.restore();
    }, S = (w) => w === "cargo" || w === "container";
    function V(w, Y, U, q, B) {
      w.save(), w.beginPath(), w.rect(Y, U, q, B), w.clip(), e(w, Y, U, q, B, a);
      for (let _ = -B; _ < q + B; _ += 10) r(w, "#efae46", Y + _, U, Y + _ + 5, U, Y + _ + 5 - B * 0.64, U + B, Y + _ - B * 0.64, U + B);
      w.restore();
    }
    function $(w, Y, U, q) {
      i(w, Y, U + 2, q + 1, "#1b233682"), i(w, Y, U, q + 1.8, a), i(w, Y, U, q, "#fbe8b6");
      for (let B = 0; B < 12; B++) i(w, Y + (q - 2) * Math.cos(B * u / 12), U + (q - 2) * Math.sin(B * u / 12), 0.8, a);
      t(w, Y, U, Y + q * 0.44, U - q * 0.45, a, 1.45), t(w, Y, U, Y - q * 0.28, U - q * 0.29, a, 1.5), i(w, Y, U, 1.4, "#aa422f");
    }
    function N(w, Y, U, q, B = "#e9d9ab") {
      w.save(), w.translate(Y, U), w.rotate(q), e(w, 0, 1, 9, 12, "#16202a73"), e(w, 0, 0, 9, 12, B);
      for (let _ = 0; _ < 3; _++) e(w, 1, 2 + 2.2 * _, 5 + _, 1, "#435361b7");
      w.restore();
    }
    function O(w, Y, U, q, B, _) {
      w.save(), w.translate(Y - q / 2, U - B / 2);
      for (let Q = 1; Q < B; Q += 3) e(w, -3, Q, q + 6, 1, "#d8b88a");
      e(w, 0, 0, q, B, a), e(w, 1, 1, q - 2, B - 2, _);
      for (let Q of [3, 8]) w.strokeStyle = "#edc485", w.lineWidth = 1.4, w.strokeRect(Q, Q, q - 2 * Q, B - 2 * Q);
      w.translate(q / 2, B / 2);
      for (let Q = 0; Q < 3; Q++) {
        let K = Math.min(q, B) * (0.32 - Q * 0.095);
        r(w, [c, "#39464b", c][Q], 0, -K, K, 0, 0, K, -K, 0);
      }
      for (let Q of [-1, 1]) for (let K of [-1, 1]) i(w, Q * (q * 0.5 - 13), K * (B * 0.5 - 13), 2.3, c);
      w.restore();
    }
    function R(w, Y, U, q) {
      let B = Y.style, _ = Y.bounds, Q = _.w * 32, K = _.h * 32, Z = ["house", "villa", "school", "boat", "books", "diner"].includes(B);
      w.save(), w.transform(1, 0.5, -1, 0.5, 0, -16), w.beginPath(), w.rect(0, 0, Q, K), w.clip(), e(w, 0, 0, Q, K, U[0]);
      let P = Z ? 9 : S(B) || B === "hospital" ? 16 : 32, C = Z ? 66 : S(B) ? 128 : P;
      for (let I = 0; I < K; I += P) for (let L = Z ? -q() * C : 0; L < Q; L += C) {
        if (e(w, L, I, C, P, q() < 0.5 ? "#17141c22" : "#ffe8ab18"), e(w, L, I, C, 1.3, "#18212c73"), e(w, L, I, 1, P, "#18212c53"), e(w, L, I + 1, C, 0.8, "#fff6cb44"), B === "hospital" && (L + I) / P % 2 === 0 && e(w, L + 1, I + 1, C - 1, P - 1, "#d3eae047"), B === "office") for (let z = 3; z < 32; z += 4) e(w, L + z, I, 1, 32, "#15263832");
        if (B === "factory" || B === "tower") {
          for (let z of [3, 28]) for (let G of [3, 28]) i(w, L + z, I + G, 1.2, "#192332aa");
          if (q() < 0.25) for (let z = 4; z < 27; z += 3) t(w, L + z, I + 4, L + z - 3, I + 9, "#1d2b346b", 1.3);
        }
        for (let z = 0; z < 4; z++) e(w, L + q() * (C - 9), I + 2 + q() * (P - 3), 2 + 7 * q(), 0.8, q() < 0.5 ? "#f9efd12e" : "#0c142329");
      }
      if (!Y.stripped?.deck) {
        if (B === "pen") {
          for (let I = 0; I < 180; I++) {
            let L = q() * Q, z = q() * K;
            (L < 90 || L > Q - 70 || z < 50) && t(w, L, z, L + 5 + 9 * q(), z - 5 + 10 * q(), I % 2 ? "#f6d574ab" : "#714c2766", 1.6);
          }
          for (let I of [110, 210]) e(w, I, 0, 3, K, "#f2dc9b55");
        }
        if (S(B)) {
          for (let I of [6, Q - 12]) {
            e(w, I, 0, 6, K, a), e(w, I + 1, 0, 3, K, "#778177");
            for (let L = 0; L < K; L += 16) e(w, I + 1, L + 2, 3, 4, "#24303a");
          }
          for (let I of [6, K - 9]) V(w, 15, I, Q - 30, 6);
        }
        if (B === "factory" || B === "tower") {
          for (let I = 0; I < 2; I++) {
            let L = I ? 235 : 15;
            e(w, L, 11, 3, K - 22, U[3]), e(w, L + 62, 11, 3, K - 22, U[3]);
            for (let z = 18; z < K - 16; z += 17) e(w, L + 59, z, 3, 8, U[3]);
          }
          for (let I of [16, K - 21]) V(w, 82, I, 149, 6);
          for (let I of [84, 128, 172]) e(w, 156, I - 6, 8, 22, U[3] + "bb"), r(w, U[3] + "bb", 147, I - 2, 160, I - 15, 173, I - 2);
          for (let I = 0; I < 9; I++) i(w, 37 + 30 * I, 10 + q() * (K - 20), 5 + 14 * q(), "#221d222b", 0.5 + q() * 0.5);
        }
        if (B === "car") {
          e(w, 42, 0, 12, K, "#272731");
          for (let I = 0; I < K; I += 68) for (let L of [4, 54]) {
            e(w, L, I + 6, 38, 49, "#29262a"), e(w, L + 2, I + 8, 34, 45, "#50463e");
            for (let z = 0; z < 10; z++) e(w, L + 4, I + 10 + 4 * z, 31, 2, "#231f2288");
          }
        }
        if (B === "boat") {
          for (let I = 0; I < Q; I += 31) e(w, I, 0, 3, K, "#28344672");
          for (let I of [21, 127]) for (let L of [36, Q - 36]) {
            i(w, L, I, 16, "#292737"), i(w, L, I, 14, "#738584");
            for (let z = 0; z < 9; z++) t(w, L - 10, I - 8 + 2 * z, L + 10, I - 8 + 2 * z, "#0d2233", 1.5);
          }
        }
      }
      for (let [I, L] of (Y.zones || []).entries()) {
        if (Y.stripped?.["zone" + I]) continue;
        let z = (L.x - _.x) * 32, G = (L.y - _.y) * 32, J = L.w * 32, X = L.h * 32, le = L.name;
        if (w.save(), w.translate(z, G), w.beginPath(), w.rect(0, 0, J, X), w.clip(), le === "厨房" || le === "药房" || le === "医务室" || le === "茶水间") for (let de = 0; de < J; de += 12) for (let ce = 0; ce < X; ce += 12) e(w, de, ce, 11, 11, (de + ce) % 24 === 0 ? "#c4e0c8ae" : "#5d9897a8");
        else if (B === "toys") {
          let de = ["#de7a69", "#e5b350", "#60abae", "#8296bb"];
          for (let ce = 0; ce < J; ce += 32) for (let re = 0; re < X; re += 32) {
            let ee = de[(Math.floor(ce / 32) + Math.floor(re / 32) * 3) % 4];
            e(w, ce, re, 31, 31, ee + "cf"), i(w, ce + 16, re + 16, 9, "#fff7d676");
          }
        } else if (B === "fuel") {
          V(w, 6, 4, J - 12, 6), V(w, 6, X - 10, J - 12, 6);
          for (let de = 0; de < 7; de++) i(w, q() * J, q() * X, 5 + q() * 10, "#19213140");
        } else if (B === "market") {
          for (let de = 0; de < J; de += 16) for (let ce = 0; ce < X; ce += 16) e(w, de, ce, 15, 15, (de + ce) / 16 % 2 ? "#77ad8756" : "#dfeac072");
          for (let de of [0, J - 8]) e(w, de, 0, 8, X, "#25685bb4");
        } else if (B === "hospital") e(w, 1, 1, J - 2, X - 2, "#9ed2d634"), e(w, 3, 3, J - 6, 3, "#277375aa"), e(w, 3, X - 6, J - 6, 3, "#277375aa"), m(w, J / 2, X / 2, 17, "#fffdd78d");
        else if (B === "office") e(w, 0, 0, J, X, le === "会议室" ? "#27496085" : "#8ba4b237"), e(w, 5, 6, J - 10, 2, "#7fbfd291"), e(w, 5, X - 8, J - 10, 2, "#7fbfd291");
        else if (B === "school" && le === "教室") for (let de = 0; de < 4; de++) e(w, 8 + de * 5, 5, 2, X - 10, "#efe9ce78");
        else if (Z && J > 46 && X > 44) {
          let de = le === "卧室" ? "#245764" : B === "villa" ? "#953f39" : B === "school" || B === "books" ? "#385349" : "#a24c35";
          O(w, J / 2, X / 2, Math.min(122, J - 15), Math.min(90, X - 15), de);
        }
        w.restore();
      }
      if (["school", "hospital", "office"].includes(B)) {
        let I = B === "hospital" ? "#226e78" : B === "office" ? "#4694b1" : "#b85638", L = Y.zones.find((G) => G.name === "走廊"), z = L ? (L.x + L.w * 0.5) * 32 : 160;
        for (let G of [z - 13, z + 10]) e(w, G, 0, 3, K, I + "a2");
        for (let G = 20; G < K - 30; G += 44) {
          let J = z;
          r(w, "#f6eacd91", J - 9, G + 5, J, G - 4, J + 9, G + 5, J + 9, G + 9, J, G, J - 9, G + 9);
        }
      }
      for (let I = 0; I < Y.walls.length; I++) {
        let L = Y.walls[I], z = (L.x - _.x) * 32, G = (L.y - _.y) * 32;
        e(w, z - 4, G - 3, 40, 38, "#151b2649"), e(w, z + 2, G + 4, 36, 35, "#16162638");
      }
      for (let I of Y.gaps) {
        let L = (I.x - _.x) * 32, z = (I.y - _.y) * 32, G = Y.walls.some((J) => J.y === I.y && Math.abs(J.x - I.x) === 1);
        w.save(), w.translate(L + 16, z + 16), G || w.rotate(Math.PI / 2), e(w, -16, -8, 32, 16, "#34323a"), e(w, -16, -6, 32, 12, "#a18762");
        for (let J = -13; J < 15; J += 5) e(w, J, -5, 2, 10, "#424343");
        t(w, -16, -7, 16, -7, "#ffebae", 1.5), w.restore();
      }
      for (let I = 0; I < (B === "factory" ? 28 : 10); I++) {
        let L = 8 + q() * (Q - 23), z = q() > 0.5 ? K - 46 + q() * 32 : 6 + q() * 30;
        I < 4 && ["hospital", "office", "school", "house", "villa"].includes(B) ? N(w, L, z, q() - 0.5) : e(w, L, z, 1 + 5 * q(), 1 + 4 * q(), q() > 0.5 ? "#e3cf9a75" : "#35282664");
      }
      for (let I of [0, 1]) {
        let L = w.createLinearGradient(0, 0, I * 58, (1 - I) * 58);
        L.addColorStop(0, "#09111dba"), L.addColorStop(1, "#131a2200"), e(w, 0, 0, Q, K, L);
      }
      w.restore();
    }
    function F(w, Y, U, q, B, _, Q) {
      let K = Y.style, Z = U < 0;
      if (K === "pen") {
        for (let P = 16; P < q - 10; P += 22) e(w, P, -92, 2, 60, "#69492c4f"), e(w, P + 2, -92, 1, 60, "#ffecad77");
        if (Z) s(w, 26, Q, "garden", _), s(w, 144, Q, "garden", _);
        else {
          e(w, 23, -91, 130, 57, B[4]), e(w, 26, -88, 124, 51, "#334c40"), A(w, 88, -75, "饲 料 棚", "#ffedca", 15);
          for (let P = 0; P < 3; P++) {
            A(w, 48 + P * 39, -51, ["草料", "谷物", "水"][P], "#d8e6c6", 10);
            for (let C = 0; C <= P; C++) t(w, 42 + P * 39 + C * 5, -44, 45 + P * 39 + C * 5, -49, "#f2d67a", 1.5);
          }
          s(w, 197, Q, "garden", _);
        }
      } else if (d[K]) {
        let P = B[3];
        if (Z) {
          s(w, 24, Q, "cabin", _), e(w, 115, -86, 124, 60, a), e(w, 118, -83, 118, 54, B[2]);
          let C = Y.name || d[K];
          A(w, 178, -66, C, P, Math.min(16, 105 / C.length), true), A(w, 178, -44, { market: "冷藏 · 生鲜", fuel: "92  ｜  95", books: "新书 · 借阅", diner: "今日套餐", toys: "模型 · 玩偶" }[K], "#f6eee1", 11, true);
        } else if (K === "diner") for (let C = 0; C < 3; C++) {
          let I = 22 + C * 96;
          if (e(w, I, -89, 83, 67, B[4]), e(w, I + 3, -86, 77, 61, "#283c3b"), A(w, I + 41, -73, ["菜叶煎蛋", "热牛奶", "炖肉汤"][C], "#fff3cd", 12), i(w, I + 41, -46, 21, "#fffbde", 0.58), i(w, I + 41, -46, 15, ["#f5c245", "#e8eddc", "#ad603c"][C], 0.55), C !== 1) for (let L = 0; L < 8; L++) i(w, I + 31 + _() * 20, -50 + _() * 8, 2.2, L % 2 ? "#59835c" : "#db944b");
        }
        else if (K === "fuel") {
          V(w, 7, -90, q - 14, 8), V(w, 7, -25, q - 14, 8);
          for (let C = 0; C < 4; C++) {
            let I = 43 + 77 * C;
            i(w, I, -54, 23, a), i(w, I, -54, 18, "#475762"), i(w, I, -54, 14, "#c9d4c7"), i(w, I, -54, 11, "#495965");
            for (let L = 0; L < 5; L++) i(w, I + 7 * Math.cos(L * u / 5), -54 + 7 * Math.sin(L * u / 5), 2, "#222d3c");
          }
        } else for (let C = 0; C < 4; C++) {
          let I = 11 + 76 * C;
          e(w, I, -91, 71, 76, B[4]), e(w, I + 3, -87, 65, 68, "#1f272a");
          for (let L = 0; L < 3; L++) {
            let z = -65 + 22 * L;
            for (let G = I + 5; G < I + 64; G += K === "books" ? 5 : K === "toys" ? 20 : 10) {
              let J = ["#6e988e", "#c96550", "#e5af4f", "#6996bf", "#aec2b0"][Math.floor(_() * 5)];
              if (K === "toys") {
                for (let X of [2, 14]) i(w, G + X, z - 13, 3.5, J);
                i(w, G + 8, z - 8, 8, J);
                for (let X of [5, 11]) i(w, G + X, z - 9, 1.1, a);
                i(w, G + 8, z - 5, 3, "#f6ca92");
              } else {
                let X = 8 + _() * 9, le = K === "books" ? 4 : 8;
                e(w, G, z - X, le, X, J), K === "market" && e(w, G + 2, z - X - 2, le - 4, 2, "#e8ecdb"), e(w, G, z - X + 3, le, 2, "#ebd9ab");
              }
            }
            e(w, I + 2, z, 67, 3, B[1]);
          }
        }
      } else if (S(K)) {
        for (let P = 0; P < q; P += 16) {
          r(w, B[2], P + 1, -96, P + 4, -92, P + 4, -9, P + 1, -5), e(w, P + 4, -92, 7, 84, B[2] + "95"), t(w, P + 13, -94, P + 13, -4, "#ffc79069", 1.3);
          for (let C of [-93, -9]) i(w, P + 7, C, 1.4, a);
        }
        for (let P = 0; P < q; P += 64) e(w, P, -95, 3, 90, "#28313790"), e(w, P + 3, -95, 2, 90, "#ffd77d6b");
        if (Z) {
          for (let P = 0; P < 3; P++) {
            let C = 15 + 64 * P;
            e(w, C, -77, 49, 32, B[2]), e(w, C + 1, -76, 47, 30, a), e(w, C + 3, -74, 43, 26, "#0e1d26");
            for (let I = 0; I < 6; I++) e(w, C + 2, -74 + I * 4, 46, 2, "#74817b");
          }
          V(w, 3, -24, q - 6, 8);
        } else {
          e(w, 10, -74, q - 20, 45, "#131a24b7"), A(w, q / 2, -62, "T I D E", "#ffe3a9", 17), A(w, q / 2, -42, "F H  " + String(39020 + Math.floor(_() * 6700)), "#f4e0c1", 10);
          for (let P of [13, q - 17]) e(w, P, -95, 4, 88, "#32404b"), e(w, P, -94, 2, 86, "#b8ae8b");
        }
      } else if (K === "car") {
        let P = Z ? 60 : 47;
        e(w, 3, -94, q - 6, P + 3, a), e(w, 7, -90, q - 14, P - 4, Q ? "#1e3851" : "#73b8c4");
        for (let C = 0; C < 9; C++) {
          let I = 11 + (q - 25) * C / 9;
          e(w, I, -77 + _() * 6, (q - 18) / 9, 18, "#375553");
        }
        e(w, 7, -67, q - 14, P - 27, "#41585c"), e(w, 7, -68, q - 14, 2, "#abb9a5");
        for (let C = 16; C < q - 7; C += 26) e(w, C, -56, 13, 2, "#f4b95b");
        if (Z) {
          e(w, 60, -99, 10, 94, "#272f36"), e(w, 124, -98, 10, 95, "#272f36");
          for (let C of [8, 74]) e(w, C, -31, 45, 21, "#252e38"), e(w, C + 5, -26, 24, 5, "#acb4b2");
        } else {
          for (let C of [10, 62]) t(w, C, -47, C + 23, -64, a, 2), t(w, C + 14, -58, C + 28, -68, a, 3);
          e(w, 36, -89, 24, 8, a), e(w, 38, -88, 20, 6, "#7b9a9e"), e(w, 0, -41, q, 38, "#252831"), e(w, 1, -42, q - 1, 6, "#54636e"), e(w, 41, -32, 21, 21, "#0c151d"), e(w, 44, -29, 15, 11, "#558c8a");
          for (let C of [17, 31]) i(w, C, -25, 7, "#99b2be"), i(w, C, -25, 6, "#0d1725"), t(w, C, -25, C - 3, -29, "#ffc465", 1);
          T(w, 24, -21, 14, a, 5), i(w, 24, -21, 5, "#48535c");
          for (let C of [0, 1, 2]) t(w, 24, -21, 24 + 14 * Math.cos(C * 2.1), -21 + 14 * Math.sin(C * 2.1), a, 3);
          for (let C = 0; C < 4; C++) e(w, 68, -29 + C * 3, 22, 1, a);
        }
      } else if (K === "factory" || K === "tower") {
        for (let P = 4; P < q; P += 32) {
          e(w, P, -95, 5, 88, "#283542"), e(w, P + 1, -94, 1, 86, "#8a9d9b");
          for (let C = -90; C < -4; C += 15) i(w, P + 2, C, 1, "#cfca9a");
        }
        for (let P of [-81, -69, -23]) {
          e(w, 0, P, q, 7, a), e(w, 0, P, q, 5, P === -69 ? "#b35c39" : "#708582"), e(w, 0, P, q, 1, "#e3debc");
          for (let C = 10; C < q; C += 45) e(w, C, P - 2, 4, 10, "#303a40");
        }
        if (Z) {
          for (let P of [54, 125, 198]) {
            i(w, P, -50, 19, a), i(w, P, -50, 17, "#697877"), i(w, P, -50, 15, "#1c2430");
            for (let C = 0; C < 6; C++) w.save(), w.translate(P, -50), w.rotate(C * u / 6), r(w, "#8a9e9b", 0, 2, 14, -5, 12, 4, 3, 5), w.restore();
            i(w, P, -50, 4, "#1a2a34");
            for (let C = -12; C < 13; C += 5) t(w, P + C, -64, P + C, -36, "#293036", 1);
          }
          V(w, 8, -12, q - 16, 8);
        } else {
          e(w, 18, -85, 110, 53, a), e(w, 21, -82, 104, 47, "#19383d");
          for (let P = 27; P < 121; P += 6) e(w, P, -80, 1, 43, "#57ce9c38");
          for (let P = -75; P < -35; P += 6) e(w, 21, P, 104, 0.7, "#57ce9c38");
          if (K === "tower") {
            for (let P of [5, 12, 18]) T(w, 49, -58, P, "#7acba5");
            t(w, 49, -58, 64, -47, "#9df7b8", 2), i(w, 39, -63, 2, "#f3bf68");
          } else for (let P = 26; P < 70; P += 15) i(w, P + 5, -69, 6, "#cae4ca"), t(w, P + 5, -69, P + 8, -72, "#a4523c", 1.4), e(w, P, -55, 11, 14, "#677d7d"), e(w, P + 3, -52, 5, 9, a);
          for (let P = 0; P < 5; P++) e(w, 75, -76 + P * 7, 10 + _() * 36, 4, P % 2 ? "#79ddc2" : "#e1ad69");
          for (let P = 0; P < 2; P++) {
            let C = 166 + P * 79;
            e(w, C, -88, 64, 57, "#1b2430"), e(w, C + 4, -83, 56, 47, "#cca44b"), A(w, C + 32, -60, (K === "tower" ? "HF" : "B") + "-" + String(1 + P + 2 * Y.floor).padStart(2, "0"), a, 18);
          }
        }
      } else if (K === "school" && !Z) {
        e(w, 37, -91, 178, 66, "#362824"), e(w, 41, -87, 170, 58, "#326254"), e(w, 35, -30, 183, 5, "#ae7141"), e(w, 36, -30, 181, 1, "#ffd187");
        for (let P = 0; P < 148; P++) e(w, 44 + _() * 154, -82 + _() * 50, 5 + _() * 7, 1, "#ebf2c814");
        A(w, 84, -71, "雾港 • 自然课", "#f0eac8", 10), A(w, 84, -52, "H₂O    +    CO₂", "#f2dd99", 11), t(w, 49, -63, 120, -63, "#edf7df74", 1);
        for (let P = 0; P < 3; P++) {
          let C = 136 + P * 24;
          t(w, C, -42, C, -63 - P * 4, "#f1d9a7", 1.5);
          for (let I of [-1, 1]) r(w, P > 1 ? "#f1bc81" : "#a1e7b5", C, -52 - 4 * P, C + 9 * I, -60 - 4 * P, C, -55 - 4 * P);
        }
        e(w, 110, -33, 9, 3, "#f5e7cb"), e(w, 128, -34, 15, 4, "#303534"), $(w, 242, -71, 15), e(w, 267, -86, 43, 57, "#986a40"), e(w, 271, -82, 35, 49, "#ffdea7");
        for (let P = 274; P < 304; P += 6) for (let C = -76; C < -37; C += 7) e(w, P, C, 5, 6, _() > 0.4 ? "#387d77" : "#bf6450");
      } else if (K === "office" && !Z) {
        let P = w.createLinearGradient(0, -92, 0, -15);
        P.addColorStop(0, Q ? "#152d4c" : "#68b1c6"), P.addColorStop(1, Q ? "#3b5173" : "#f9d096"), e(w, 3, -95, q - 6, 81, a), e(w, 7, -90, q - 14, 71, P);
        for (let C = 0; C < 20; C++) {
          let I = 9 + C * 15, L = 13 + _() * 44;
          e(w, I, -19 - L, 15, L, C % 2 ? "#365766" : "#567a81");
          for (let z = 2; z < 14; z += 4) for (let G = 2; G < L - 4; G += 6) e(w, I + z, -19 - L + G, 3, 3, _() < 0.25 ? "#f5c488" : "#244352");
        }
        for (let C = 6; C < q - 8; C += 44) {
          e(w, C, -92, 4, 75, "#203844"), e(w, C, -91, 1, 73, "#bad6d0");
          for (let I = 0; I < (Math.floor(C / 44) % 3 + 1) * 3; I++) e(w, C + 3, -91 + 4 * I, 40, 3, "#a5b7b5d5");
        }
        e(w, 2, -18, q - 3, 5, "#314654");
      } else if (K === "boat") if (Z) for (let P = 34; P < q - 20; P += 72) {
        i(w, P, -59, 26, a), i(w, P, -59, 24, "#dae3ca"), i(w, P, -59, 21, "#a77641"), i(w, P, -59, 18, Q ? "#345374" : "#91d7d8");
        for (let C = 0; C < 3; C++) i(w, P, -54 + C * 4, 16 - C * 2, ["#5d99ad", "#337c8b", "#245370"][C], 0.31);
        for (let C = 0; C < 8; C++) i(w, P + 23 * Math.sin(C * u / 8), -59 + 23 * Math.cos(C * u / 8), 1.3, a);
      }
      else {
        s(w, 12, Q, "boat", _);
        let P = 135;
        T(w, P, -56, 20, "#a45e30", 6), T(w, P, -56, 21, "#67412a", 1.6);
        for (let C = 0; C < 8; C++) {
          let I = u * C / 8;
          t(w, P, -56, P + 29 * Math.cos(I), -56 + 29 * Math.sin(I), "#74472a", 3.3), i(w, P + 26 * Math.cos(I), -56 + 26 * Math.sin(I), 3, c);
        }
        i(w, P, -56, 7, c), i(w, P, -56, 3, a);
      }
      else if (K === "hospital") if (Z) {
        s(w, 13, Q, "med", _);
        for (let P of [100, 173]) {
          e(w, P, -87, 64, 60, a), e(w, P + 3, -83, 58, 52, "#e1e6d6");
          for (let C = 0; C < 12; C++) {
            let I = P + 5 + C % 4 * 14, L = -80 + Math.floor(C / 4) * 15;
            e(w, I, L + 5, 10, 8, "#5d786d"), e(w, I, L + 5, 10, 3, "#abd3c1"), e(w, I + 2, L + 2, 6, 3, "#598078");
          }
        }
      } else {
        e(w, 20, -78, 120, 48, "#37676d"), e(w, 23, -75, 114, 42, "#f2ede1"), m(w, 46, -54, 14), A(w, 100, -61, "雾港医院", "#205566", 13), A(w, 99, -45, "W A R D   0" + (Y.floor + 1), "#537678", 9), $(w, 173, -64, 16), e(w, 204, -84, 102, 52, "#466d73"), e(w, 208, -80, 94, 44, "#112733");
        for (let P = 0; P < 4; P++) {
          let C = 211 + P * 21;
          t(w, C, -57, C + 6, -57, "#6be1b1", 1.6), t(w, C + 6, -57, C + 9, -70, "#6be1b1", 1.6), t(w, C + 9, -70, C + 12, -49, "#6be1b1", 1.6), t(w, C + 12, -49, C + 14, -57, "#6be1b1", 1.6), t(w, C + 14, -57, C + 21, -57, "#6be1b1", 1.6);
        }
        A(w, 238, -43, "PULSE   77", "#95ffcd", 8);
      }
      else {
        let P = K === "villa", C = Z ? 24 : 192;
        if (s(w, C, Q, "cabin", _), (K === "school" || K === "office") && s(w, C + 80, Q, "radio", _), K === "villa" || K === "house") for (let I of [-1, 1]) {
          let L = C + (I < 0 ? -13 : 64);
          r(w, P ? "#7e3732" : "#395b65", L, -86, L + 20, -86, L + 12, -52, L + 18, -22, L + 1, -22, L + 8, -52), t(w, L + 5, -52, L + 15, -52, c, 3);
        }
        if (Z && ["office", "school"].includes(K)) $(w, 209, -61, 16);
        else if (Z) {
          e(w, 126, -86, 108, 61, "#51372a"), e(w, 128, -84, 104, 57, "#977246"), e(w, 131, -81, 98, 51, "#302422"), e(w, 134, -78, 92, 45, "#789798"), i(w, 201, -66, 9, "#efcf93"), r(w, "#335461", 134, -54, 160, -68, 186, -51, 207, -59, 226, -53, 226, -33, 134, -33), e(w, 134, -46, 92, 13, "#4c8483");
          for (let I = 0; I < 7; I++) e(w, 138 + _() * 67, -45 + 9 * _(), 13, 1.1, "#fce9b780");
        } else {
          for (let I = 0; I < 2; I++) {
            let L = 15 + 72 * I;
            e(w, L, -89, 64, 76, "#58412f"), e(w, L + 4, -85, 56, 70, "#362923");
            for (let z = 0; z < 3; z++) {
              let G = -63 + z * 22;
              for (let J = 0; J < 9; J++) {
                let X = 8 + _() * 11, le = L + 5 + J * 6;
                e(w, le, G - X, 5, X, ["#64877b", "#ab5646", "#d7a85b", "#c1d1c5"][Math.floor(_() * 4)]), e(w, le, G - X + 2, 5, 1, "#fff1bb90");
              }
              e(w, L + 2, G, 60, 3, "#98653d");
            }
          }
          $(w, 293, -65, 15);
        }
      }
    }
    function W(w, Y, U, q, B, _) {
      let Q = Y.style, K = Y.bounds, Z = (U < 0 ? K.h : K.w) * 32;
      w.save(), w.transform(U, 0.5, 0, 1, 0, -16), e(w, 0, -100, Z, 100, q[1]);
      for (let C = -96; C < -3; C += 12) {
        (Q === "school" || Q === "house" || Q === "villa") && (e(w, 0, C, Z, 0.8, "#30352419"), e(w, 0, C + 1, Z, 0.6, "#fff4c348"));
        for (let I = 0; I < 26; I++) e(w, B() * (Z - 9), C + B() * 6, 1 + B() * 7, 1 + B() * 3, "#32232d12");
      }
      e(w, 0, -31, Z, 31, q[2]), e(w, 0, -32, Z, 2, q[3]), e(w, 0, -30, Z, 1, a);
      for (let C = 0; C < Z; C += 16) e(w, C, -29, 1, 24, "#1b202545"), e(w, C + 2, -26, 1, 19, "#fff2c551");
      e(w, 0, -8, Z, 9, q[4]), e(w, 0, -8, Z, 1, q[3]);
      let P = w.panes?.length || 0;
      F(w, Y, U, Z, q, B, _), Y.stripped?.["wall" + U] && I1(w, P, Z, q[1], q[2]), U < 0 && e(w, 0, -99, Z, 98, "#13233421"), _ && e(w, 0, -96, Z, 96, "#0d1e403b");
      for (let C of [0, Z - 6]) e(w, C - 1, -99, 8, 100, a), e(w, C, -99, 6, 97, q[4]), e(w, C, -99, 1, 97, q[3]), (Q === "villa" || Q === "house") && (e(w, C - 3, -96, 12, 5, q[4]), e(w, C - 3, -92, 12, 2, q[3]), e(w, C - 3, -9, 12, 8, q[4]));
      if (e(w, -3, -101, Z + 6, 7, a), e(w, -2, -99, Z + 4, 5, q[4]), e(w, 0, -94, Z, 1, q[3]), w.restore(), r(w, a, U * Z, -117 + Z / 2, U * (Z + 6), -120 + Z / 2, U * (Z + 6), -13 + Z / 2, U * Z, -15 + Z / 2), r(w, q[4], 0, -117, U * Z, -117 + Z / 2, U * (Z + 6), -120 + Z / 2, U * 6, -120), t(w, 0, -117, U * Z, -117 + Z / 2, q[3], 1.4), !Y.stripped?.["lamp" + U]) for (let C = Z > 200 ? 52 : Z * 0.5; C < Z - 8; C += 128) {
        w.save(), w.transform(U, 0.5, 0, 1, 0, -16), e(w, C - 12, -96, 24, 7, a), e(w, C - 10, -94, 20, 4, "#fef3bd"), w.restore();
        let I = ["house", "villa", "cargo", "boat", "factory", "school"].includes(Q);
        n(w, C * U, -107 + C * 0.5, 46, I ? "#feba5ca8" : "#a4e8ea86"), n(w, C * U, -60 + C * 0.5, 93, I ? "#ffb14a51" : "#a1edfc49");
      }
    }
    function H(w, Y, U) {
      for (let q of [-1, 1]) {
        let B = (q < 0 ? Y.h : Y.w) * 32, _ = (q < 0 ? Y.w : Y.h) * 32;
        w.save(), w.transform(q, 0.5, 0, 1, -q * _, _ * 0.5 - 16), e(w, 0, 0, B, 21, a), e(w, 1, 2, B - 2, 14, U[4]), e(w, 0, 0, B, 2, U[3]);
        for (let Q = 0; Q < B; Q += 32) e(w, Q, 0, 6, 19, "#223139"), e(w, Q, 2, 2, 13, "#829196"), e(w, Q + 8, 4, 20, 3, "#0d132b52");
        w.restore();
      }
    }
    function D(w, Y, U, q) {
      let B = Y.bounds, _ = B.w * 32, Q = B.h * 32, K = Y.style, Z = K === "wall", P = K === "solar" ? "#7bc5d5" : K === "cell" ? "#86deb6" : "#ecc468";
      w.save(), w.translate((B.x - B.y) * 32, (B.x + B.y) * 16), H(w, B, [null, null, null, P, Z ? "#6f503c" : "#495760"]), w.save(), w.transform(1, 0.5, -1, 0.5, 0, -16);
      for (let C = 0; C < Q; C += 16) for (let I = 0; I < _; I += 32) e(w, I, C, 32, 16, "#303940"), e(w, I + 1, C + 1, 31, 15, Z ? "#85664b" : U() > 0.5 ? "#627078" : "#5b676f"), i(w, I + 4, C + 4, 1.3, "#25343b");
      V(w, 0, Q - 5, 57, 5), V(w, _ - 57, Q - 5, 57, 5), e(w, 64, Q - 5, 32, 5, "#78dfad"), q && e(w, 0, 0, _, Q, "#101b345c"), w.restore();
      for (let C of [1, -1]) {
        let I = C < 0 ? Q : _;
        w.save(), w.transform(C, 0.5, 0, 1, 0, -16);
        for (let L = 0; L < I; L += 31) e(w, L, -24, 4, 25, a), e(w, L, -24, 1.5, 24, P);
        e(w, 0, -22, I, 6, a), e(w, 0, -21, I, 3, P), C > 0 && !Y.stripped?.sign && (e(w, 22, -46, 116, 25, a), e(w, 22, -46, 116, 2, P), A(w, 80, -32, Y.name, P, 12)), w.restore();
      }
      w.restore();
    }
    let v = (w) => w.service || w.style === "pen" || !!f[w.style] && (w.bounds?.w < 10 || w.zones?.length > 0);
    function b(w, Y, U, q) {
      if (Y.service) return D(w, Y, U, q);
      let B = Y.bounds, _ = f[Y.style];
      w.save(), w.translate((B.x - B.y) * 32, (B.x + B.y) * 16), H(w, B, _), R(w, Y, _, U);
      for (let Q of [-1, 1]) W(w, Y, Q, _, U, q);
      w.restore();
    }
    function k(w, Y, U) {
      let q = (L, z) => U.walls.some((G) => Y.x + L === G.x && Y.y + z === G.y), B = (L, z) => U.gaps.some((G) => Y.x + L === G.x && Y.y + z === G.y), _ = f[U.style] || f.house, Q = q(-1, 0) || B(-1, 0), K = q(1, 0) || B(1, 0), Z = q(0, -1) || B(0, -1), P = q(0, 1) || B(0, 1), C = U.style === "office" ? 29 : 22, I = [];
      (Z || P) && I.push([-4, Z ? -16 : -4, 8, (Z ? 16 : 4) + (P ? 16 : 4)]), (Q || K) && I.push([Q ? -16 : -4, -4, (Q ? 16 : 4) + (K ? 16 : 4), 8]), I.length || I.push([-6, -6, 12, 12]);
      for (let [L, z, G, J] of I) o(w, L, z, 0, G, J, C, _[4], _[2], _[4]), o(w, L, z, 5, G, J, 1, _[3], _[3], _[1]), o(w, L, z, 7, G, J, C - 10, _[1], _[1], _[2]), o(w, L - 1, z - 1, C - 3, G + 2, J + 2, 3, _[3], _[4], a), U.style === "office" && (o(w, L, z, 8, G, J, 9, "#759999", "#72a5a5", "#3e6871"), o(w, L, z, 11, G, J, 1, "#e4f0d1", "#e4f0d1", "#9ac9c9"));
      for (let [L, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) B(L, z) && (o(w, 13 * L - 3, 13 * z - 3, 0, 6, 6, C + 8, _[3], _[4], a), o(w, 13 * L - 3, 13 * z - 3, C + 4, 6, 6, 2, "#e8e8bf", "#afcab5", _[3]));
    }
    function h(w, Y) {
      let U = Y ? ["#a4b2a9", "#626d76", a] : ["#eeb871", "#b57741", "#774125"];
      i(w, 0, 0, 30, "#11222fa8", 0.44), o(w, -15, -15, 0, 30, 30, 2, ...M);
      for (let q = 0; q < 7; q++) {
        let B = Y ? q + 2 : 30 - 4 * q;
        if (o(w, -13, -14 + 4 * q, 0, 26, 4, B, ...U), q % 3 === 0) for (let _ of [-14, 12]) o(w, _, -14 + 4 * q, B, 2, 2, 12, ...y);
      }
      for (let q of [-13, 13]) {
        let B = Y ? 14 : 42, _ = Y ? 20 : 18;
        t(w, q + 13, (q - 13) * 0.5 - B, q - 11, (q + 11) * 0.5 - _, a, 4), t(w, q + 13, (q - 13) * 0.5 - B, q - 11, (q + 11) * 0.5 - _, "#f8d083", 1.5);
      }
      Y && r(w, "#142333c6", 0, -15, 21, -5, -3, 8, -24, -3);
    }
    function x(w, Y) {
      for (let U of [-14, 11]) for (let q of [-10, 7]) o(w, U, q, 0, 3, 3, 19, ...Y === "school" ? y : M);
      if (o(w, -16, -12, 19, 32, 24, 4, ...Y === "school" ? g : Y === "office" ? p : y), Y === "school") {
        o(w, -14, -8, 23, 12, 12, 2, ...p), o(w, -2, -8, 23, 12, 12, 2, ...p), o(w, -2, -8, 25, 1, 12, 1, ...g), o(w, -9, 6, 23, 13, 2, 2, ...M);
        for (let U of [-7, 6]) o(w, U, 11, 0, 2, 2, 18, ...y);
        o(w, -8, 7, 10, 17, 8, 2, ...g), o(w, -8, 12, 17, 17, 2, 6, ...g);
      } else {
        o(w, -7, -7, 23, 14, 6, 3, ...M), o(w, -2, -6, 25, 4, 3, 4, ...y), o(w, -13, -9, 28, 24, 4, 16, ...M), w.save(), w.transform(1, 0.5, 0, 1, -8, -35), e(w, 1, 1, 21, 13, "#153e52");
        for (let U = 0; U < 3; U++) e(w, 3, 3 + 3 * U, 11 + U * 2, 1.2, "#a0f5dc");
        w.restore(), o(w, -10, 2, 23, 15, 7, 2, ...M), o(w, 8, 2, 23, 3, 4, 2, ...p);
      }
    }
    function E(w, Y, U) {
      let q = U === "hospital", B = f[U]?.[3] || c;
      if (i(w, 1, 3, 23, "#14132278", 0.49), Y.type === "cart") {
        let Q = q ? p : U === "diner" || U === "books" ? g : y;
        for (let K of [-12, 10]) for (let Z of [-7, 6]) i(w, K - Z, (K + Z) * 0.5 - 2, 3, a), i(w, K - Z, (K + Z) * 0.5 - 2, 1.3, "#c6d7d6"), o(w, K, Z, 2, 2, 2, 19, ...y);
        for (let K of [5, 18]) o(w, -13, -8, K, 26, 17, 3, ...Q);
        if (o(w, -13, -8, 20, 2, 2, 6, ...y), o(w, -13, 7, 20, 2, 2, 6, ...y), o(w, -13, -8, 25, 2, 17, 2, ...M), o(w, -11, -6, 8, 22, 12, 7, ...Q), q) o(w, -9, -6, 21, 12, 10, 10, ...p), w.save(), w.transform(1, 0.5, 0, 1, -13, -33), m(w, 6, 5, 4), w.restore();
        else if (U === "diner") for (let K of [-5, 5]) i(w, K, K * 0.5 - 21, 7, a, 0.5), i(w, K, K * 0.5 - 22, 6.5, "#fff2d4", 0.5), Y.empty || i(w, K, K * 0.5 - 23, 4, "#eb9752", 0.5);
        else if (U === "fuel" || U === "factory") o(w, -9, -6, 21, 17, 11, 7, "#eb7955", "#c3402b", "#763425"), o(w, -4, -2, 28, 7, 2, 3, ...M);
        else for (let K = 0; K < 3; K++) o(w, -10 + K * 7, -6, 21, 6, 11, 5 + K * 2, ...[g, p, M][K]);
        return Y.empty || o(w, 7, 1, 21, 4, 5, 7, ...p), true;
      }
      if (Y.type === "rack") {
        for (let K of [-12, 10]) o(w, K, -7, 0, 3, 14, 4, ...g);
        o(w, -13, -8, 3, 26, 3, 34, ...g);
        let Q = [B, "#85c7b2", "#dc6845", "#6c8fab", "#d5e1bb"];
        for (let K = 0; K < 3; K++) {
          let Z = 6 - K * 4, P = 3 + K * 9;
          o(w, -13, Z - 3, P, 26, 4, 4, ...g), w.save(), w.transform(1, 0.5, 0, 1, -12 - Z, (-12 + Z) * 0.5 - P - 13);
          for (let C = 0; C < 4; C++) Y.empty && (C + K) % 3 === 1 || (e(w, C * 6, 0, 5.5, 9, Q[(C + K) % 5]), e(w, 1 + C * 6, 1, 4, 1.5, "#fff4cd"));
          w.restore();
        }
        return true;
      }
      let _ = Y.type === "copier" || q ? p : Y.type === "record" ? M : g;
      o(w, -11, -7, 0, 22, 15, 3, ...M), o(w, -12, -8, 3, 24, 16, 17, ..._), w.save(), w.transform(1, 0.5, 0, 1, -20, -22);
      for (let Q of [1, 9]) e(w, 1, Q, 22, 7, "#17212c5c"), e(w, 2, Q + 1, 20, 5, _[1]), e(w, 9, Q + 2, 6, 1.6, Y.empty ? a : c);
      return w.restore(), Y.type === "nightstand" ? (o(w, -13, -9, 20, 26, 18, 2, ..._), i(w, -4, -25, 5, a, 0.5), t(w, -4, -25, -4, -34, c, 2), r(w, q ? "#9de0cc" : "#f8cc81", -11, -31, -8, -38, 0, -38, 3, -31), i(w, -4, -31, 7, q ? "#458983" : "#be7343", 0.27), i(w, -4, -38, 4, "#ffebbf", 0.32)) : Y.type === "record" ? (o(w, -12, -8, 20, 24, 16, 3, ...g), o(w, -12, -8, 23, 24, 2, 12, ...M), i(w, -3, -25, 9, a, 0.5), i(w, -3, -25, 3, "#ea7158", 0.5), t(w, 13, -22, 5, -24, "#e6c989", 1.8), i(w, 13, -22, 2, "#cdad74")) : (o(w, -12, -8, 20, 24, 16, 9, ...M), o(w, -12, -8, 29, 24, 16, 6, ...p), o(w, -11, -7, 35, 22, 14, 2, ...y), o(w, -11, 3, 24, 15, 7, 1, ...p), o(w, 6, 6, 32, 6, 4, 1, ...M), i(w, 1, -25, 1.2, "#74ecc8", 0.5)), true;
    }
    function j(w, Y, U) {
      let { type: q } = Y, B = U.style;
      if (q === "bed" || q === "sofa") return l.furnish(w, Y, B), true;
      if (Y.fixture) return E(w, Y, B);
      if (d[B] && q === "bench") {
        i(w, 1, 3, 27, "#14132275", 0.49);
        for (let _ of [-14, 11]) for (let Q of [-10, 7]) o(w, _, Q, 0, 3, 3, 19, ...g);
        if (o(w, -16, -12, 17, 32, 24, 4, ...B === "diner" ? g : y), Y.empty) return true;
        if (B === "diner") if (Y.name === "餐桌") {
          i(w, -3, -20, 14, "#79412c", 0.5), i(w, -3, -22, 14, "#fffae6", 0.5), i(w, -3, -22, 10, "#e7b55b", 0.48);
          for (let _ = 0; _ < 6; _++) i(w, -3 + 6 * Math.sin(_), -22 + 3 * Math.cos(_), 2, _ % 2 ? "#609452" : "#a8543d");
          t(w, 16, -19, 8, -14, a, 1.3), t(w, 18, -18, 10, -13, a, 1.3);
        } else {
          o(w, -14, -10, 21, 28, 20, 2, ...M);
          for (let _ of [-8, 7]) i(w, _, -23 + _ / 2, 9, a, 0.5), i(w, _, -27 + _ / 2, 9, "#adb4a3", 0.5), i(w, _, -28 + _ / 2, 7, "#61412c", 0.5);
        }
        else if (B === "toys") for (let _ = 0; _ < 4; _++) o(w, -13 + _ * 6, -6 + _ % 2 * 7, 21, 7, 7, 6, "#fee498", ["#73af68", "#ce683e", "#6aa6c1"][_ % 3], a);
        else {
          for (let _ = 0; _ < 3; _++) o(w, -13 + _ * 8, -8, 21, 6, 15, 2, ...M);
          t(w, 2, -19, 13, -16, "#fade95", 2.1);
        }
        return true;
      }
      if (["market", "toys", "diner"].includes(B) && q === "shelf") {
        i(w, 1, 2, 26, "#14132275", 0.45), o(w, -15, -8, 0, 30, 4, 42, ...M);
        for (let _ = 0; _ <= 3; _++) o(w, -15, -7, 1 + _ * 13, 30, 14, 2, ...y);
        if (!Y.empty) for (let _ = 0; _ < 3; _++) for (let Q = 0; Q < 4; Q++) {
          let K = ["#e1b25a", "#719f94", "#df775d", "#a0ae61"][(Q * 3 + _) % 4], Z = -13 + Q * 7;
          if (B === "toys" || Y.name === "蔬菜架") {
            let P = Z * 0.5 - 5 - 13 * _;
            if (B === "toys") for (let C of [-2, 2]) i(w, Z + C, P - 3, 1.7, K);
            i(w, Z, P, 3.9, K), i(w, Z - 1.5, P - 1, 1.1, "#f6e7bd");
          } else o(w, Z, -2, 3 + 13 * _, 5, 6, 8, K, K, a), o(w, Z + 1, -1, 11 + 13 * _, 3, 3, 1, ...p);
        }
        for (let _ of [-15, 13]) o(w, _, 5, 0, 2, 2, 42, ...M);
        return true;
      }
      if (!["machine", "desk"].includes(q) && B !== "car") return false;
      if (i(w, 1, 3, 25, "#14132275", 0.49), B === "car") {
        let _ = ["#bd8354", "#84573c", "#553620"];
        o(w, -12, -10, 1, 24, 21, 6, ...M), o(w, -12, -8, 6, 24, 19, 8, ..._), o(w, -12, -11, 9, 24, 5, 22, ..._), o(w, -7, -10, 30, 14, 5, 7, ..._);
        for (let Q = 0; Q < 4; Q++) o(w, -8 + Q * 5, -6, 13, 2, 15, 2, ..._);
        Y.empty || o(w, -7, 1, 15, 14, 8, 5, ...p);
      } else if (q === "machine" && B === "toys") {
        o(w, -14, -9, 0, 28, 18, 28, ...M), o(w, -15, -10, 28, 30, 20, 9, "#9ebedf", "#5973a5", "#3e4479"), w.save(), w.transform(1, 0.5, 0, 1, -23, -38), e(w, 4, 9, 21, 13, "#3f6773");
        for (let _ = 0; _ < 5; _++) e(w, 6 + _ * 4, 11 + _ % 2 * 4, 3, 3, _ % 2 ? "#e76a58" : "#edcc63");
        w.restore();
      } else if (q === "machine") {
        o(w, -16, -11, 0, 32, 22, 6, ...M), o(w, -15, -10, 5, 30, 20, 15, ...y), o(w, -14, -9, 18, 9, 16, 17, ...M), o(w, 6, -9, 18, 9, 16, 17, ...M), o(w, -5, -4, 25, 11, 7, 5, ...y);
        for (let _ of [-12, 9]) o(w, _, -7, 35, 4, 4, 3, ...g), e(w, _ - 6, _ * 0.5 - 27, 4, 4, c);
        T(w, 1, -15, 5, "#9b4934", 3), i(w, 1, -15, 1.5, c);
      } else if (q === "desk" && (["office", "school", "hospital", "tower"].includes(B) || d[B])) x(w, B);
      else return false;
      return true;
    }
    return { environment: b, supports: v, barrier: k, steps: h, prop: j, rest: l };
  }
  function Rl(e) {
    let t = e.d, r = t.baseId;
    return !!(r && e.core?.hp > 0 && !t.thresholds?.[r]?.collapsed && !t.interiors?.[r]?.floors.some((i) => i.enemies.some((n) => n.hp > 0)));
  }
  function fI(e, t, r, i, n, o) {
    let s = e.d.baseRoom || { x: 5, y: 6 }, l = t.bounds, a = [];
    for (let u = l.y; u < l.y + l.h; u++) for (let d = l.x; d < l.x + l.w; d++) {
      if (!n.free(d, u) || u === 7 && d === 5 || o.some((g) => Se(g, { x: d, y: u }) < 0.9)) continue;
      let f = { x: d, y: u }, y = t.spots.some((g) => g.type === "bed" && Se(g, f) <= 1.1);
      a.push({ ...f, rank: Se(s, f) + (d === 5 && u === 6 ? 5 : 0) - (y ? 2 : 0) });
    }
    let c = a.sort((u, d) => u.rank - d.rank)[0];
    if (c) return r.actor = { id: t.id, floor: t.floor, x: c.x, y: c.y, anchor: { x: c.x, y: c.y }, path: [], facing: 1.1, moving: false, child: i, task: "安睡", next: e.d.time + 3, turn: 0 };
  }
  function Wy(e, t, r) {
    let i = [];
    for (let [n, o] of e.d.society.families.entries()) {
      let s = o.child;
      if (!s) continue;
      let l = s.actor;
      (!l || l.id !== t.id || l.floor !== t.floor || !r.free(l.x, l.y)) && (l = fI(e, t, s, n, r, i)), l && i.push(l);
    }
    return i;
  }
  function i2(e, t) {
    return !e?.d?.society?.families?.length || e.d.baseId !== t.id || t.floor !== (e.d.baseFloor || 0) || !Rl(e) ? [] : Wy(e, t, ki(t));
  }
  function By(e, t) {
    let r = e.d;
    if (!r.society.families.some((s) => s.child) || !Rl(e)) return;
    let i = r.baseFloor || 0, n = M1(e, e.core, i);
    n.spots.push(...(r.furniture?.pieces || []).filter((s) => !s.packed && (s.floor ?? i) === i));
    let o = ki(n);
    for (let s of Wy(e, n, o)) {
      let l = r.society.families[s.child], a = l.child;
      if (s.path.length) {
        _t(o, s, Math.min(t, 0.25), a.growth < 365 ? 0.52 : 0.96), s.path.length || (s.moving = false, s.task = "玩积木", s.next = r.time + 4);
        continue;
      }
      if (s.next > r.time) continue;
      if (s.next = r.time + 4 + s.turn % 3, s.turn++, s.facing = s.turn % 2 ? 1.1 : 2.1, a.thirst < 25 || a.hunger < 25 || l.nutrition < 25) {
        s.task = "等家人喂食";
        continue;
      }
      if (e.night || a.health < 45) {
        s.task = "安睡";
        continue;
      }
      if (a.growth < 180) {
        s.task = ["打盹", "看摇铃", "咿呀学语", "伸懒腰"][s.turn % 4];
        continue;
      }
      let c = n.zones?.find((f) => s.anchor.x >= f.x && s.anchor.x < f.x + f.w && s.anchor.y >= f.y && s.anchor.y < f.y + f.h), u = (f) => c ? f.x >= c.x && f.x < c.x + c.w && f.y >= c.y && f.y < c.y + c.h : Se(s.anchor, f) < 3, d = [[1, 0], [0, 1], [-1, 0], [0, -1], [0, 0], [1, 1], [-1, -1]];
      for (let f = 0; f < d.length; f++) {
        let [y, g] = d[(f + s.turn) % d.length], M = { x: s.anchor.x + y, y: s.anchor.y + g };
        if (!u(M) || !o.free(M.x, M.y) || Se(M, s) < 0.6) continue;
        let p = o.route(s, M);
        if (!(!p?.length || !p.every(u))) {
          s.path = p, s.task = a.growth < 365 ? "爬行" : "在房里散步";
          break;
        }
      }
      s.path.length || (s.task = s.turn % 2 ? "看图画" : "玩积木");
    }
  }
  function n2(e, t) {
    if (!e.d.society.families[t]?.child || !Rl(e) || e.d.inside?.id !== e.d.baseId || e.d.inside.floor !== (e.d.baseFloor || 0)) return;
    let i = Xe(e);
    return i && i2(e, i).find((n) => n.child === t);
  }
  function Vy(e, t) {
    let r = n2(e, t);
    if (!r) return "请回到安全的基地房间。";
    let i = e.d, n = Xe(e), o = i.society.families[t].child;
    return Se(n.p, r) > 2.1 || !ai(n, n.p, r) ? Ht(e, r, true) ? "" : "暂时无法走近。" : o.comfortUntil > i.time ? "孩子正在安心玩耍。" : (o.comfortUntil = i.time + 30, i.stress = Math.max(0, (i.stress || 0) - 4), Object.assign(r, { path: [], moving: false, task: "和家人玩", next: i.time + 8 }), e.log("陪" + o.name + "玩了一会儿，压抑降低了。"), "孩子安静下来，你的压抑降低了 4 点。");
  }
  var kn = "https://fog-harbor-world-sg.onrender.com";
  var zy = new TextEncoder(), pI = new TextDecoder("utf-8", { fatal: true }), qy = (e) => Array.from(new Uint8Array(e), (t) => t.toString(16).padStart(2, "0")).join(""), $y = (e, t) => crypto.subtle.digest("SHA-256", zy.encode("fog:relay:1:" + t + ":" + e));
  async function S1(e, t, { packet: r, fail: i, signal: n }) {
    if (!/^[a-f\d]{32}$/.test(e) || !["host", "guest"].includes(t) || !kn) throw Error("邀请无效");
    let o = new URL(kn);
    if (o.protocol !== "https:" && !(o.protocol === "http:" && o.hostname === "127.0.0.1")) throw Error("服务不可用");
    let s = qy(await $y(e, "room")), l = await crypto.subtle.importKey("raw", await $y(e, "data"), "AES-GCM", false, ["encrypt", "decrypt"]);
    if (n?.aborted) throw Error("已取消");
    let a = t === "host" ? 0 : 1, c = new URL("/pair", o);
    return c.protocol = o.protocol === "https:" ? "wss:" : "ws:", new Promise((u, d) => {
      let f = false, y = false, g = 0, M = 0, p = 0, m = Promise.resolve(), T = Promise.resolve(), A, S = 0, V = 0, $ = () => {
        clearTimeout(R), n?.removeEventListener("abort", O);
      };
      function N(H) {
        y || (y = true, $(), A?.close(), f ? H && i(H) : d(Error(H || "已取消")));
      }
      let O = () => N(), R = setTimeout(() => N("服务尚未唤醒，请稍后重试。"), 9e4);
      n?.addEventListener("abort", O, { once: true });
      let F = { get readyState() {
        return !y && f && A.readyState === 1 ? "open" : "closed";
      }, get bufferedAmount() {
        return p + A.bufferedAmount;
      }, close: O, send(H) {
        let D = zy.encode(H);
        if (y || D.byteLength > 98304 || p > 256 * 1024) throw Error("中继暂时不可用");
        p += D.byteLength;
        let v = ++g;
        m = m.then(async () => {
          if (y) return;
          let b = crypto.getRandomValues(new Uint8Array(17));
          b[0] = a, new DataView(b.buffer).setUint32(1, v);
          let k = await crypto.subtle.encrypt({ name: "AES-GCM", iv: b.subarray(5), additionalData: b }, l, D);
          if (y) return;
          let h = new Uint8Array(17 + k.byteLength);
          h.set(b), h.set(new Uint8Array(k), 17), A.send(h);
        }).catch(() => N("发送中断。")).finally(() => {
          p -= D.byteLength;
        });
      } };
      function W() {
        if (y) return;
        let H = A = new WebSocket(c.href);
        H.binaryType = "arraybuffer", S++, H.onopen = () => H.send(t + " " + s), H.onmessage = (D) => {
          if (!(H !== A || y)) {
            if (!f) {
              if (D.data !== "ready") return N(D.data === "limit" ? "本月中继试用流量已用完，请改用直连。" : "房间不可用，检查新邀请码或请房主重新创建。");
              f = true, clearTimeout(R), u(F);
              return;
            }
            if (!(D.data instanceof ArrayBuffer) || D.data.byteLength > 98400 || D.data.byteLength < 33 || ++V > 512) return N("中继数据异常。");
            T = T.then(async () => {
              if (y) return;
              let v = new Uint8Array(D.data), b = v.subarray(0, 17);
              if (b[0] === a || new DataView(v.buffer).getUint32(1) !== ++M) throw Error();
              let k = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.subarray(5), additionalData: b }, l, v.subarray(17));
              y || r(pI.decode(k));
            }).catch(() => N("连接校验失败，请使用新的邀请。")).finally(() => V--);
          }
        }, H.onclose = (D) => {
          if (!(y || H !== A)) {
            if (!f && S < 4 && D.code === 1006) {
              setTimeout(W, 3e3 * S);
              return;
            }
            N(D.code === 4008 ? "中继流量已达上限，可改用直连。" : "互联网连接已断开。");
          }
        };
      }
      W();
    });
  }
  var o2 = false;
  async function Gy(e) {
    if (o2) return;
    let t = e.nextElementSibling;
    o2 = true, e.disabled = true, t.textContent = "正在建立两条临时连接，服务唤醒可能需要 90 秒…";
    let r = qy(crypto.getRandomValues(new Uint8Array(16))), i = new AbortController(), n, o, s;
    try {
      await new Promise((l, a) => {
        let c = (u) => a(Error(u));
        s = setTimeout(() => c("连接超时，可改用局域网直连。"), 98e3), (async () => {
          n = await S1(r, "host", { signal: i.signal, packet: (u) => u === "ebb" ? l() : c("回声异常。"), fail: c }), o = await S1(r, "guest", { signal: i.signal, packet: (u) => u === "tide" ? o.send("ebb") : c("连通性校验失败。"), fail: c }), n.send("tide");
        })().catch(a);
      }), t.textContent = "互联网中继正常。已在本机完成双向加密收发，临时房间已关闭。";
    } catch (l) {
      t.textContent = l.message || "中继不可用，请改用局域网直连。";
    } finally {
      clearTimeout(s), i.abort(), n?.close(), o?.close(), o2 = false, e.disabled = false;
    }
  }
  var s2 = (e, t) => e?.spots.find((r) => r.id === t && (r.type === "bed" || r.type === "sofa"));
  function hI(e, t) {
    let r = (n, o) => {
      let s = Math.round(o.x), l = Math.round(o.y);
      return s >= n.x && s < n.x + n.w && l >= n.y && l < n.y + n.h;
    }, i = e.zones?.find((n) => r(n, t));
    return e.enemies.some((n) => n.hp > 0 && (!i || r(i, n) || Se(e.p, n) <= 2 && ai(e, e.p, n) || Se(t, n) <= 2 && ai(e, t, n)));
  }
  function a2(e, t, r, i = false) {
    let n = e.d, o = t.p;
    return hI(t, r) ? "房间里或身边有丧尸，无法休息" : n.dead || e.hp <= 0 || n.infect >= 100 || n.panic > 0 ? "当前无法休息" : (i ? !n.autoSurvive : n.autoSurvive || e.awayRunning) ? "托管或离线时无法手动休息" : n.manualJob || n.entryWork || n.farmWork || n.fishing || n.study || n.lesson?.id === e.controlId || n.crews?.some((s) => s.team.includes(e.controlId)) || e.linkWorld?.assisting?.() || o.placing || o.decorWork || e.work || e.follow ? "请先停止当前工作" : r.furniture && r.ready > n.time ? Math.ceil(r.ready - n.time) + " 秒后可用" : "";
  }
  function l2(e) {
    if (e.type === "sofa") return { label: "小息", seconds: 3, stamina: 16, stress: 4 };
    let t = e.furniture && [2, 3].includes(e.level) ? e.level : 1;
    return { label: "睡觉", seconds: 7, stamina: 25 + t * 15, stress: 5 + t * 5 };
  }
  function jl(e, t) {
    let r = Xe(e), i = s2(r, t);
    return i ? { ...l2(i), why: a2(e, r, i) } : null;
  }
  function E1(e, t, r) {
    let i = jl(e, t);
    if (!i) return "";
    let { label: n, seconds: o, why: s } = i;
    return r("restAt:" + t, n + " · " + (s || o + " 秒"), "good", !!s);
  }
  function Uy(e, t) {
    let r = t.x - e.x, i = t.y - e.y;
    e.facing = Math.atan2((r + i) * 0.5, r - i), e.moving = false, t.active = true;
  }
  function vd(e, t, r = false) {
    let i = Xe(e), n = s2(i, t);
    if (!n) return "这里没有可以休息的床或沙发";
    let o = a2(e, i, n, r);
    if (o) return o;
    let s = i.p;
    if (s.rest?.spot === t) return "";
    if (!Ht(e, { spot: t })) return "无法走到这里休息";
    s.focus = "";
    let l = s.rest = { auto: r, actor: e.controlId, room: s.id, floor: s.floor, spot: t, x: n.x, y: n.y, sleep: n.type === "bed", active: false, elapsed: 0, seconds: l2(n).seconds };
    return !s.path.length && Se(s, n) <= 1.1 && ai(i, s, n) && Uy(s, l), "";
  }
  function fs(e, t = "") {
    let r = e.d.inside;
    return r?.rest ? (delete r.rest, !r.focus && !r.placing && !r.decorWork && (r.path = [], r.moving = false), t && e.notify(t, "quiet"), true) : false;
  }
  function Zy(e, t) {
    let r = e.d.inside?.rest;
    return r ? "<b>" + (r.active ? (r.sleep ? "睡觉" : "小息") + " · " + Math.floor(100 * r.elapsed / r.seconds) + "%" : r.sleep ? "走到床边" : "走到沙发旁") + "</b> " + t("cancel", r.active ? "起身" : "取消") : "";
  }
  function Yy(e, t) {
    let r = e.d, i = r.inside, n = i?.rest;
    if (!n) return;
    let o = Xe(e), s = s2(o, n.spot);
    if (!s || n.actor !== e.controlId || n.room !== i.id || n.floor !== i.floor || s.x !== n.x || s.y !== n.y || s.type === "bed" !== n.sleep) return fs(e, "休息位置改变，已停止休息");
    let l = a2(e, o, s, n.auto);
    if (l) return fs(e, l);
    let { seconds: a, stamina: c, stress: u } = l2(s);
    if (i.focus || n.seconds !== a || !Number.isFinite(n.elapsed) || n.elapsed < 0 || n.elapsed >= a) return fs(e);
    if (!(!n.active && i.path.length)) {
      if (i.path.length || Se(i, s) > 1.1 || !ai(o, i, s)) return fs(e, "已离开休息位置");
      if (!n.active) {
        Uy(i, n);
        return;
      }
      if (t > 0 && Number.isFinite(t) && (n.elapsed += t, !(n.elapsed + 1e-8 < a))) {
        if (s.furniture && !Jt(e) && !e.linkWorld?.peerHomes?.has(i.id)) {
          let f = (oi(e, i.id)?.furniture || r.furniture)?.pieces.find((y) => y.id === s.id);
          f && (f.ready = r.time + 45);
        }
        return fs(e), r.stamina = Math.min(100, r.stamina + c), r.stress = Math.max(0, (r.stress || 0) - u), e.notify((n.sleep ? "睡醒了" : "小息结束") + " · 体力 " + Math.round(r.stamina) + " · 压抑 " + Math.round(r.stress), "gain"), "slept";
      }
    }
  }
  var Ky = Object.keys(Lt), In = (e) => Math.round(Math.max(0, Math.min(100, e)) * 100) / 100, c2 = (e, t) => Number.isFinite(e) ? In(e) : t, d2 = /* @__PURE__ */ new WeakMap(), Jy = (e) => !!e.d.projects?.includes(0), u2 = (e, t) => Object.hasOwn(Lt, t) && e.site.residents.includes(t) && e.w.entities[t].status === "alive" && e.w.entities[t].stats.health > 0 && e.w.entities[t].locationId === "home";
  function Qy(e) {
    let t = e.d.needs, r = e.d.needs = {};
    Ky.forEach((i, n) => {
      let o = t?.[i];
      r[i] = { stress: 0, infect: 0, panic: 0, strain: 0, ...o, hunger: c2(o?.hunger, 96 - n * 4), thirst: c2(o?.thirst, 91 - n * 3), stamina: c2(o?.stamina, 100 - n * 5) };
    }), r.bo = { hunger: 98, thirst: 95, stamina: 100, stress: 0, infect: 0, panic: 0, strain: 0, ...t?.bo };
  }
  function Xy(e, t) {
    return u2(e, t) && e.d.lesson?.id !== t && e.d.needs[t].stamina >= 20;
  }
  var _l = { food: { key: "hunger", gain: 36, energy: 24, name: "口粮" }, water: { key: "thirst", gain: 42, energy: 18, name: "饮水" } };
  function A1(e, t, r, i = "manual") {
    let n = e.personNeeds(t), o = _l[r];
    if (i !== "wild" && !(r === "water" && Jy(e))) {
      let s = i === "auto" && e.d.cityVersion && e.d.personal[t]?.bag, l = s?.[r] >= 1 ? s : e.stock;
      if (!(l[r] >= 1)) return false;
      l[r]--;
    }
    return n[o.key] = In(n[o.key] + o.gain), n.stamina = In(n.stamina + o.energy), true;
  }
  function e6(e, t, r) {
    if (!e.isHome) return "回到营地后才能分配物资";
    if (!e.people.includes(t) || !Object.hasOwn(_l, r)) return "无法分配这份补给";
    let i = e.personNeeds(t), n = _l[r];
    return i[n.key] >= 100 && i.stamina >= 100 ? ot(t, e) + " 暂时不需要" + n.name : r === "water" && Jy(e) && i.thirst >= 100 ? "管网已供水" : A1(e, t, r) ? ot(t, e) + " 已补充" + n.name : "营地缺少" + n.name;
  }
  function t6(e) {
    let t = e.site, r = t.rules.care.rations, i = e.d.needs, n = t.residents.filter((a) => u2(e, a)), o = { tick: e.w.tick, workers: n, jobs: t.jobs.map(({ seq: a, progress: c, type: u, worker: d }) => ({ seq: a, progress: c, type: u, worker: d })) };
    d2.set(e, o);
    for (let a of Ky) {
      if (e.w.entities[a].status !== "alive" || a === e.controlId || e.d.cityVersion && !n.includes(a)) continue;
      let c = i[a], u = t.jobs.find((f) => f.worker === a), d = u?.type === "build" ? 0.5 : u?.type === "produce" ? 0.15 : 0;
      if (c.hunger = In(c.hunger - 1.5 - d), c.thirst = In(c.thirst - 1.75 - d), !n.includes(a)) {
        for (let [f, y] of Object.entries(_l)) c[y.key] <= 100 - y.gain && A1(e, a, f, "wild");
        c.stamina = In(c.stamina - 1);
      }
    }
    if (e.controlId !== "bo" && !e.d.boDead) {
      let a = i.bo;
      a.hunger = In(a.hunger - 1.5), a.thirst = In(a.thirst - 1.75);
      for (let [c, u] of Object.entries(_l)) a[u.key] <= 100 - u.gain && A1(e, "bo", c, "auto");
      e.d.lesson?.id !== "bo" && !e.d.crews?.some((c) => c.team.includes("bo")) && (a.stamina = In(a.stamina + (!a.hunger || !a.thirst ? 1 : 5))), (!a.hunger || !a.thirst) && (e.d.personal.bo.hp = Math.max(1, e.d.personal.bo.hp - 2));
    }
    for (let [a, c] of Object.entries(_l)) {
      let u = n.filter((d) => d !== e.controlId).sort((d, f) => i[d][c.key] - i[f][c.key]);
      for (let d of u) i[d][c.key] <= 100 - c.gain && A1(e, d, a, "auto");
    }
    if ((e.w.tick + 1) % r.every !== 0) return;
    let s = n.filter((a) => a !== e.controlId && (!i[a].hunger || !i[a].thirst)), l = t.residents;
    if (o.meal = { roster: l, cost: r.cost, credit: e.stock.harborMeal }, t.residents = [...l.filter((a) => !s.includes(a)), ...s], r.cost = { harborMeal: 1 }, e.stock.harborMeal = n.length - s.length, s.length) {
      let a = e.w.entities.lin;
      s.includes("lin") && a.stats.health <= r.damage ? (a.stats.health = r.damage + 1, e.notify("林岚靠海边觅食维生。请尽快补充口粮、饮水和药品。", "story")) : e.notify(s.map((c) => Lt[c]).join("、") + " 缺少补给，正在失去生命。", "story");
    }
  }
  function r6(e) {
    let t = d2.get(e);
    if (!t) return;
    d2.delete(e);
    let r = e.site;
    if (t.meal && (r.residents = t.meal.roster, r.rules.care.rations.cost = t.meal.cost, t.meal.credit === void 0 ? delete e.stock.harborMeal : e.stock.harborMeal = t.meal.credit), e.w.tick !== t.tick) for (let i of t.workers) {
      if (i === e.controlId || e.d.crews?.some((l) => l.team.includes(i))) continue;
      if (!u2(e, i)) {
        e.w.entities[i].status === "dead" && e.notify(Lt[i] + " 没能挺过补给短缺。", "story");
        continue;
      }
      let n = e.d.needs[i], o = t.jobs.find((l) => l.worker === i), s = o && r.jobs.find((l) => l.seq === o.seq);
      if (o?.type === "build" && (!s || s.progress > o.progress)) n.stamina = In(n.stamina - 5 + 0.5 * (e.d.lessons?.[i]?.build || 0));
      else {
        let l = !r.jobs.some((a) => a.worker === i);
        e.d.lesson?.id !== i && (n.stamina = In(n.stamina + (!n.hunger || !n.thirst ? 1 : l ? 5 : 2)));
      }
    }
  }
  var T1 = { villa: "庭院别墅", house: "海港民宅", office: "滨海写字楼", school: "海湾学校", ...gn }, Qr = (e) => !!e && !e.plan && !e.collapsed && (["ruin", "hospital", "factory", "tower", "cargo"].includes(e.kind) || !!Ge[e.kind] && !["wall", "solar", "cell", "lamp"].includes(e.kind));
  function Ll(e) {
    let t = e.p, r = Math.round(t.x), i = Math.round(t.y), n = e.zones?.find((o) => r >= o.x && i >= o.y && r < o.x + o.w && i < o.y + o.h);
    return { floor: e.floor, name: n?.name || e.name, x: r, y: i };
  }
  function i6(e) {
    let t = e.d, r = Xe(e);
    if (!r || !Ut(e, r.id) || Jt(e, r.id)) return "请先到家里的房间";
    let i = Ll(r);
    if (r.enemies.some((o) => o.hp > 0)) return "请先清理本层丧尸";
    if (r.p.decorWork || r.p.placing || t.manualJob) return "请先结束施工";
    let n = oi(e, r.id);
    if (n) n.floor = r.floor, n.room = i;
    else {
      if (e.controlId !== hd(e)) return "团队基地由负责人重新标记";
      for (let o of t.furniture.pieces) o.floor ??= t.baseFloor || 0;
      t.baseFloor = r.floor, t.baseRoom = i;
    }
    return e.notify("基地房间 · " + (1 + i.floor) + " 楼 " + i.name, "story"), "";
  }
  var f2 = (e) => T1[e.style] || Ge[e.kind]?.[0] || Sr[e.kind]?.[0] || e.name || "物品";
  function n6(e) {
    let t = e.d;
    t.sandbox = true, t.layoutSeed = Math.floor(Math.random() * 2147483646) + 1, t.workers = {}, t.baseId = "", t.home = false, t.starterId = "haven", t.removed = {}, t.razed = 0, e.site.buildings = [], e.site.jobs = [], delete e.site.power, dr.setResidents(e.w, "home", []);
    for (let r of ["lin", "ye"]) Mr.move(e.w, r, "wild");
    for (let r of Object.keys(e.stock)) e.stock[r] = 0;
    Mr.move(e.w, e.hero.id, "wild"), Object.assign(e.bag, { food: 3, water: 3, meds: 1 }), e.notify("清晨 · 你独自在雾港醒来。留意门窗，再决定在哪里安家。", "story");
  }
  function o6(e) {
    let t = e.d;
    if (t.removed ??= {}, t.fx = [], !t.sandbox) {
      t.sandbox = false, t.baseId ??= e.core?.id;
      return;
    }
    xn(e);
    let r = ["house", "villa", "office", "school", "house", "office", "villa", "school"], i = 0;
    if (t.cityVersion) u1(e);
    else for (let n of e.objects) n.kind === "ruin" && (n.style = r[(i++ + t.layoutSeed) % r.length]);
    t.region || e.objects.push({ kind: "ruin", id: t.starterId, w: 4, h: 3, x: 43, y: 44, seed: 911, style: "house" }, { kind: "survivor", npc: "lin", id: "findLin", x: 45, y: 53, w: 1, h: 1, seed: 912 }, { kind: "survivor", npc: "ye", id: "findYe", x: 49, y: 44, w: 1, h: 1, seed: 913 });
    for (let n of e.objects) Qr(n) && (n.floors = Gn(e, n));
  }
  function C1(e, t, r = false) {
    if (!e.d.sandbox || !Qr(t) || e.d.inside?.id !== t.id) return "请进入希望定居的房屋";
    if (e.linkWorld?.peerHomes?.has(t.id)) return "这栋楼已有联机住户，不能设为基地";
    let i = Hi(e, t.id);
    if (i && (!r || i !== "legacy")) return i === e.controlId ? "这是你的家" : "这里已有屋主，不能设为基地";
    if (t.id === e.d.baseId) return "这是团队基地";
    if (Dt(e)) return "已有个人住处，须先搬离原址";
    if (r) {
      if (!e.core && i !== "legacy" && !e.d.packedHomes?.[e.controlId]) return "请先设立团队基地";
      if (e.people.length < 2 && i !== "legacy" && !e.d.packedHomes?.[e.controlId]) return "独居时团队基地就是你的家";
    } else if (e.core) return "已有基地，须先搬离原址";
    if (ut(e, t)) return "这里已有屋主，不能设为基地";
    let n = ps(e, t);
    return n.unseen ? "还有 " + n.unseen + " 层没有检查" : n.remaining ? "楼内还有 " + n.remaining + " 只丧尸" : "";
  }
  function s6(e) {
    let t = e.d, r = e.byId.get(t.inside?.id), i = C1(e, r, true);
    if (i) return i;
    let n = e.controlId, o = Ll(Xe(e)), s = { x: Math.round(e.p.x), y: Math.round(e.p.y) }, l = t.inheritedHomes?.[r.id]?.furniture || { pieces: [] };
    return t.packedHomes?.[n] && (l.pieces.push(...t.packedHomes[n]), delete t.packedHomes[n]), t.inheritedHomes && delete t.inheritedHomes[r.id], (t.personalHomes ??= {})[n] = { id: r.id, anchor: s, floor: o.floor, room: o, furniture: l }, y2(e, r), xn(e), e.location(), e.log(f2(r) + " · " + o.name + " 已设为个人住处。按 H 回家，公共仓库留在团队基地。"), "";
  }
  function a6(e) {
    let t = e.d, r = e.byId.get(t.inside?.id), i = C1(e, r);
    if (i) return i;
    let n = e.buildings.find((s) => s.id === r.id), o = n || { ...r, level: 1, hp: t.thresholds?.[r.id]?.hp ?? Pt(r.kind), rotation: 0 };
    return o.base = true, n || e.site.buildings.push(o), t.teamFounder = e.controlId, t.baseId = r.id, t.anchor = { x: Math.round(e.p.x), y: Math.round(e.p.y) }, t.baseFloor = t.inside.floor || 0, t.baseRoom = Ll(Xe(e)), y2(e, o), t.setupAt = t.time, e.refresh(), e.location(), e.log(f2(r) + " · " + t.baseRoom.name + " 已标记为基地。检查门窗，建柜后安全储物。"), "";
  }
  function p2(e) {
    let t = Dt(e);
    return t && e.d.inside?.id === t.id ? e.d.inside.decorWork || e.d.inside.placing || e.d.manualJob || e.d.entryWork || e.d.lesson ? "先完成或取消工作" : t.furniture.pieces.some((r) => !r.packed) ? "请先清空并收回个人家具" : Object.values(e.d.containers || {}).some((r) => r.roomId === t.id && r.items.some((i) => i.deposited)) ? "请先取走个人住处的寄存品" : "" : Jt(e) ? "不能搬离其他人的住处" : t && e.d.inside?.id !== e.d.baseId ? "请先进入准备搬离的住处" : !e.d.sandbox || !e.core ? "没有可搬离的基地" : e.controlId !== hd(e) ? "只有团队负责人可搬离公共基地" : e.d.crews.length || e.d.manualJob || e.d.inside?.decorWork || e.d.lesson ? "先完成或取消工作" : e.d.furniture?.pieces?.some((r) => !r.packed) ? "请先清空并收回家具" : Object.values(e.stock).some((r) => r > 0) ? "请先取走仓库物资" : "";
  }
  function l6(e) {
    let t = p2(e);
    if (t) return t;
    if (Dt(e) && Dt(e).id === e.d.inside?.id) return zp(e, e.controlId), xn(e), e.location(), e.log("已搬离个人住处，收回的家具随你搬到下一处个人住宅。"), "";
    let r = e.core;
    return r.id.startsWith("built:") ? delete r.base : (e.disable(r), e.site.buildings = e.buildings.filter((i) => i.id !== r.id)), e.d.baseId = "", delete e.d.teamFounder, delete e.d.anchor, delete e.d.baseFloor, delete e.d.baseRoom, xn(e), e.refresh(), e.location(), e.log("已搬离，原址不再受保护。"), "";
  }
  function kd(e, t, r = false, i = e.controlId) {
    let n = Qr(t) || t.kind === "crane", o = n || ["cargo", "car", "boat", "container"].includes(t.kind), s = yt(e, "salvage", i), l = n ? 2 : o ? 1 : 0;
    if (t.changeId && t.type !== "hatch") return { required: 1, level: s, items: { wood: 2 }, seconds: 12 / (1 + 0.2 * s), energy: 14 - s };
    if (t.type === "hatch") {
      let u = yt(e, "build", i);
      return { required: 0, level: u, cost: ly, seconds: 10 / ((1 + 0.22 * u) * _i(e, "work", i)), energy: 14 - u };
    }
    if (r && t.roomId?.startsWith("built:")) return { required: 0, level: s, items: {}, seconds: 4 / (1 + 0.2 * s), energy: 5 };
    if (t.type === "trim") return { required: 0, level: s, items: { [t.material]: 1 }, seconds: 5 / (1 + 0.2 * s), energy: Math.max(2, 6 - s) };
    if (t.kind === "file") return { required: 0, level: s, items: { fiber: 1 }, seconds: 3 / (1 + 0.2 * s), energy: 3 };
    let a = Ge[t.kind]?.[3], c = a ? Object.fromEntries(Object.entries(a).map(([u, d]) => [u, Math.max(1, Math.floor(d * 0.6))])) : r ? t.type === "partition" ? { stone: 1 } : ["locker", "med", "fridge", "machine", "record", "cart", "copier"].includes(t.type) ? { parts: 1 } : ["bag", "sofa", "bed"].includes(t.type) ? { fiber: 1 } : { wood: 1 } : n ? { wood: 5, stone: 4, parts: 3 } : o ? { parts: 3, wood: 2 } : { tree: { wood: 4 }, rock: { stone: 3 }, herb: { fiber: 1 }, lampPost: { parts: 2 }, barrel: { parts: 1 }, scrap: { parts: 2 } }[t.kind] || { wood: 1, parts: 1 };
    return t.kind === "container" && t.stack > 1 && (c.parts += 2 * (t.stack - 1)), { required: l, level: s, items: c, seconds: (n ? 26 : o ? 15 : r ? 4 : 7) / (1 + 0.2 * s), energy: Math.ceil((n ? 24 : o ? 16 : r ? 5 : 9) / (1 + s * 0.1)) };
  }
  function Mn(e, t) {
    return !t || t.plan || t.npc || t.kind === "file" && (!e.d.sandbox || e.d.gone[t.id]) || t.kind === "shelter" || t.base || ut(e, t.roomId || t) || e.linkWorld?.peerHomes?.has(t.roomId || t.id) || (t.roomId ? Jt(e, t.roomId) : Ut(e, t.id)) ? false : t.type === "hatch" ? !!e.d.removed[t.id] : !e.d.removed[t.changeId || t.id];
  }
  var N1 = (e, t) => cy(e, t, oi(e, t?.roomId)), mI = "拆除";
  function $r(e, t = false) {
    let r = e.d.manualJob;
    r && (Id(e, r.id), e.d.manualJob = null, e.p.working = false, e.cancelMotion(), r.plan && e.refresh(), t && e.notify("已停止" + r.label + " · 材料尚未结算", "quiet"));
  }
  function O1(e, t, r) {
    if (e.d.panic || e.d.ride || e.d.swimming || e.d.dead || e.d.inside?.decorWork || e.d.manualJob || e.d.entryWork || e.d.farmWork || e.d.fishing || e.site.jobs.some((o) => o.worker === e.controlId)) return "当前无法动工";
    let i = Math.ceil((1 - (t.progress || 0)) * t.energy);
    if (e.d.stamina < i) return "体力不足，至少需要 " + i + " 点";
    let n;
    if (t.room) {
      if (Se(e.d.inside, r) > 1.12) return "请先靠近要拆的物品";
      Ot(e);
    } else {
      if (e.d.inside) return "请先离开房间";
      if (n = e.nav.route(e.p, r, 1.46), !n) return "无法走到施工位置";
    }
    if (Xt(e, e.controlId), e.cancelMotion(), e.d.lesson?.id === e.controlId && (e.d.lesson = null), e.d.manualJob = { ...t, actor: e.controlId, progress: t.progress || 0, working: false }, e.started = true, t.plan && e.refresh(), n) e.p.path = n, wd(e, r, No(e, e.d.workLimit ?? 3), t.op);
    else if (t.room) {
      let o = { ...e.byId.get(t.room), id: t.id };
      wd(e, o, No(e, e.d.workLimit ?? 3), t.op === "rebuildStairs" ? "build" : "dismantle");
    }
    return e.notify(t.label + " · " + (e.d.manualJob.teamSize > 1 ? "单人 " : "") + Number(t.seconds.toFixed(1)) + " 秒", "quiet"), "";
  }
  function c6(e, t, r = false) {
    let i = r ? Ro(e, t) : e.byId.get(t);
    if (i && ut(e, i.roomId || i)) return "这里有人居住，不能拆除";
    if (!i || !Mn(e, i)) return "此处不能拆除。拆除基地前请先搬离。";
    let n = N1(e, i);
    if (n) return n;
    if (i.changeId && (t = i.changeId), r && hs(e, t)?.items.length) return "请先取走柜子里的物品";
    if (e.d.crews.some((l) => l.id === t)) return "这栋建筑已有工程";
    let o = kd(e, i, r);
    if (i.type === "hatch") return e.canCraft(o.cost) ? O1(e, { ...o, id: t, room: i.roomId, floor: i.lower, op: "rebuildStairs", label: "复建楼梯" }, i) : "缺少材料 · " + Gt(o.cost);
    if (o.required > o.level) return "需要拆解 " + o.required + " 级，先练习拆小件";
    let s = !e.vault && wt(e, o.items);
    return s || O1(e, { ...o, id: t, room: r ? e.d.inside.id : null, floor: r ? e.d.inside.floor : 0, op: r ? "scrapSpot" : "dismantle", label: mI + (i.changeId ? "楼梯" : i.name || f2(i)) }, i);
  }
  function h2(e, t, r) {
    let i = yt(e, "build", r), n = Ge[t.kind][4] * 3, o = Math.max(1, n / ((1 + 0.22 * i) * _i(e, "work", r))), s = r === e.controlId ? ha(e, t.kind, "build") : Math.ceil((8 + n) * (1 - 0.1 * i));
    return { seconds: o, energy: s };
  }
  function d6(e, t) {
    if (e.d.waitingSite) return "请先回到暂停的工地";
    let r = { ...t, id: "site-" + (e.site.sequence + 1), plan: "self", worker: e.controlId };
    return O1(e, { id: r.id, op: "build", plan: r, label: "建造" + Ge[t.kind][0], ...h2(e, t, e.controlId) }, r);
  }
  function u6(e, t) {
    let r = e.d.waitingSite, i = e.byId.get(t);
    if (!r || r.id !== t || i?.plan !== "self") return "找不到暂停的工地";
    if (!e.canCraft(Ge[i.kind][3])) return "建材不足，进度已保留";
    let n = { ...r.plan, worker: e.controlId }, o = O1(e, { id: t, op: "build", plan: n, label: r.label, progress: r.progress, ...h2(e, i, e.controlId) }, n);
    return o || (e.d.waitingSite = null, e.refresh()), o;
  }
  function m2(e, t = e.controlId) {
    let r = e.d, i = r.lessons[t];
    r.razed = (r.razed || 0) + 1, i.scrapped = (i.scrapped || 0) + 1, i.scrapped % 3 === 0 && yt(e, "salvage", t) < 5 && (i.salvage = yt(e, "salvage", t) + 1, e.notify("拆解提升至 " + i.salvage + " 级", "story"));
  }
  function f6(e, t) {
    let r = e.d, i = r.manualJob;
    if (!i) return;
    let n = i.op === "rebuildStairs", o = i.op === "scrapSpot" || n, s = o ? Ro(e, i.id) : e.byId.get(i.id);
    if (!s || !i.plan && !Mn(e, s) || i.actor !== e.controlId || r.panic || r.dead || r.ride || r.swimming || !!r.inside !== o || Yt(e, i.actor) || r.lesson?.id === i.actor || o && (i.room !== r.inside.id || i.floor != null && i.floor !== r.inside.floor || Se(r.inside, s) > 1.15 || r.inside.path.length || n !== (s.type === "hatch") || N1(e, s) || hs(e, i.id)?.items.length)) return $r(e, true);
    i.working = o || Ve(e.p, s) <= 1.75;
    let l = R1(e, o ? { ...e.byId.get(i.room), id: i.id } : s, i, t);
    if (!i.working) {
      if (e.p.working = false, !e.p.path.length) {
        let a = e.nav.route(e.p, s, 1.46);
        if (!a?.length) return $r(e, true);
        e.p.path = a;
      }
      return;
    }
    if (e.p.path = [], e.p.moving = false, e.p.working = true, !j1(e, i, t, l, (a) => i.plan ? h2(e, s, a) : kd(e, s, o, a))) return $r(e, true);
    if (i.plan && (s.progress = i.progress * Ge[s.kind][4]), !(i.progress < 0.9999999) && !(e.linkWorld && !e.linkWorld.finishJob(i, s))) {
      if (i.plan) {
        if (!e.payMaterials(Ge[s.kind][3])) {
          $r(e), e.notify("建材不足，未扣材料", "quiet");
          return;
        }
        let a = { ...i.plan, id: "built:" + ((e.linkWorld?.idOffset || 0) + ++e.site.sequence), rotation: s.kind === "container" ? s.turn % 2 : 0, w: Ge[s.kind][1], h: Ge[s.kind][2], hp: Pt(s.kind), level: 1 };
        delete a.plan, delete a.worker, a.kind === "container" && (a.stack = 1), e.site.buildings.push(a), r.built++;
      } else if (n) {
        if (!e.payMaterials(i.cost)) {
          $r(e), e.notify("缺少材料，楼梯尚未复建", "quiet");
          return;
        }
        delete r.removed[i.id], r.fixed++;
      } else {
        if (!e.addLoot(i.items, o ? e.p : s)) {
          $r(e);
          return;
        }
        if (e.buildings.some((a) => a.id === s.id) && (e.disable(s), e.site.buildings = e.buildings.filter((a) => a.id !== s.id)), s.kind === "file" && Number.isInteger(s.doc) && !r.files.includes(s.doc) && r.files.push(s.doc), r.removed[i.id] = true, o) delete r.containers[i.id];
        else {
          for (let [a, c] of Object.entries(r.containers)) c.roomId === s.id && delete r.containers[a];
          r.interiors && delete r.interiors[s.id], r.thresholds && delete r.thresholds[s.id], r.drops && (r.drops = r.drops.filter((a) => a.room !== s.id)), xn(e);
        }
        m2(e, i.actor);
      }
      e.linkWorld?.publishJob(i, s), Id(e, i.id), r.manualJob = null, e.p.working = false, e.refresh(), e.notify(i.label + "完成" + (i.items && Object.keys(i.items).length ? " · " + Gt(i.items) : ""), "build", e.p);
    }
  }
  var xd = (e) => e?.collapsed ? "rubble" : e?.plan === "self" ? "foundation" : "";
  function b2(e, t, r, i) {
    let n = t.id, o = e.d.inside?.id === n, s = e.d.waitingSite?.id === n, l = s ? e.d.waitingSite : e.d.manualJob;
    return "<p>" + (s ? "暂停中" : "施工中") + " · " + Math.floor(100 * (l?.progress || 0)) + "%　" + Gt(Ge[t.kind][3]) + "</p><p>进场勘查会暂停建造并保留进度。建材仅在完工时扣除。</p>" + i((o ? "" : r("siteEnter:" + n, "进入工地", "good")) + (s ? r("siteResume:" + n, "继续施工", "good") : "") + r("siteCancel:" + n, "撤销蓝图", "warn"));
  }
  function h6(e, t) {
    let r = e.d, i = xd(t);
    return !i || !r.sandbox || r.inside || r.ride || r.swimming || r.dead || r.panic || e.byId.get(t.id) !== t || Ve(e.p, t) > 1.9 || i === "foundation" && r.waitingSite?.id !== t.id ? false : (e.cancelMotion(), e.started = true, r.inside = { id: t.id, worksite: i, floor: 0, x: 5, y: 6, path: [], focus: "", moving: false, progress: 0, facing: -1.6, outside: { x: e.p.x, y: e.p.y } }, e.notify(i === "rubble" ? "进入废墟 · 检查遗物，拆下可用的断梁" : "进入工地 · 检查蓝图或继续施工", "story"), true);
  }
  var _1 = [], yI = { id: "door", name: "离开", x: 5, y: 7 }, p6 = /* @__PURE__ */ new WeakMap();
  function m6(e, t, r) {
    if (!t || xd(t) !== r.worksite) return null;
    let i = r.worksite === "rubble", n = "beam:" + t.id, o = i && !e.d.removed[n] && !t.id.startsWith("built:"), s = p6.get(r);
    if (!s || s.hasBeam !== o) {
      let l = { x: 6, y: 3, id: "siteCheck", name: i ? "搜救遗物" : "查看蓝图" }, a = o ? [{ x: 3, y: 4, id: n, name: "断梁", roomId: t.id, type: "beam", empty: true }] : [];
      s = { p: r, hasBeam: o, worksite: r.worksite, style: r.worksite, kind: t.kind, id: t.id, name: i ? "坍塌废墟" : Ge[t.kind][0] + " · 工地", floor: 0, floors: 1, bounds: { x: 2, y: 2, w: 7, h: 6 }, service: true, door: yI, markers: [l], walls: a, spots: _1, stairs: _1, gaps: _1, zones: _1, enemies: [] }, p6.set(r, s);
    }
    return s.focus = r.focus, s.progress = r.progress, s;
  }
  function y6(e, t, r, i) {
    if (!["siteEnter", "siteResume", "siteCancel", "siteDiscard", "siteCheck", "siteClear"].includes(t)) return false;
    let n = e.d, o = e.byId.get(r), s = xd(o), l = n.inside?.id === r, a = (f) => (i.toast(f), true);
    if (!s || !n.sandbox || n.ride || n.swimming || n.dead || n.panic || n.inside && !l) return a("请先回到施工地点");
    let { show: c, cmd: u, wrap: d } = i;
    if (t === "siteCheck" && s === "foundation") return c("工地 · " + Ge[o.kind][0], b2(e, o, u, d), "现场勘查"), true;
    if (t === "siteEnter" && !n.inside) {
      if (!e.nav.route(e.p, o, 1.45)) return a("现场无法到达");
      if (s === "foundation" && n.manualJob?.id === r && (n.waitingSite = n.manualJob, n.waitingSite.working = false, $r(e)), s === "foundation" && n.waitingSite?.id !== r) return a("蓝图已变化");
      e.interact(e.byId.get(r), "worksite");
    } else if (t === "siteResume" && s === "foundation") {
      l && gr(e);
      let f = u6(e, r);
      if (f) return a(f);
    } else {
      if (t === "siteCancel" && s === "foundation") return c("撤销蓝图？", "<p>施工进度将丢失。建材尚未扣除，已经消耗的体力不会恢复。</p>" + d(u("siteDiscard:" + r, "确认撤销", "warn") + u("close", "保留")), "未完工工地"), true;
      if (t === "siteDiscard" && s === "foundation") l && gr(e), e.remove(e.byId.get(r));
      else return a("工地状态已变化");
    }
    return i.close(), i.begin(), i.save(0, true), true;
  }
  var ma = "#132734", bI = Math.PI * 2;
  function mi(e, t, r, i = 1.5) {
    e.beginPath();
    for (let [n, o] of t) e.lineTo(n, o);
    e.strokeStyle = r, e.lineWidth = i, e.stroke();
  }
  function Kn(e, t, r, i = ma, n = 1.5) {
    e.beginPath();
    for (let [o, s] of t) e.lineTo(o, s);
    e.closePath(), e.fillStyle = r, e.fill(), i && (e.strokeStyle = i, e.lineWidth = n, e.stroke());
  }
  function Md(e, t, r, i, n, o) {
    e.beginPath(), e.ellipse(t, r, i, n, 0, 0, bI), e.fillStyle = o, e.fill();
  }
  function b6(e, t, r, i) {
    e.save(), e.beginPath(), e.rect(-30, -66, 60, 66 - i), e.clip(), e.translate(0, 26 - i), ni(e, t.controlId, t.p.facing, r, false, "", { ...t.personOutfit(t.controlId), main: null, off: null }), e.restore();
  }
  function g6(e, t, r, i, n) {
    for (let o of [-1, 1]) for (let s = 0; s < 3; s++) {
      let l = (r * (n ? 1.4 : 0.6) + s / 3) % 1, a = i * (0.7 - l * 2.8), c = o * i * (0.43 + l * 0.35);
      mi(e, [t(a, c), t(a - 6, c + o * 1.3), t(a - 9, c)], "#b0f6efaa", 1.4);
    }
  }
