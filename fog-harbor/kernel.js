  var wv = "M10 2h4l.7 2.6 2 .9L19 4.2 21.8 7l-1.3 2.3.9 2L24 12v3l-2.6.7-.9 2 1.3 2.3L19 22.8l-2.3-1.3-2 .9L14 25h-4l-.7-2.6-2-.9L5 22.8 2.2 20l1.3-2.3-.9-2L0 15v-3l2.6-.7.9-2L2.2 7 5 4.2l2.3 1.3 2-.9Z", H3 = '<g transform="translate(1.68 .39) scale(.86)"><path fill-rule="evenodd" d="' + wv + ' M16.4 13.5a4.4 4.4 0 1 1-8.8 0 4.4 4.4 0 1 1 8.8 0"/></g>', F3 = { book: '<rect x="3" y="2" width="17" height="20" fill="#efce80" rx="2"/><path fill="#39818c" d="M3 4Q3 2 6 2H20V17H6L3 20Z"/><path d="M6 3V17M9 7H17M9 10H14M5 20H20" stroke="#ffebb7" stroke-width="1.5"/>', petrol: '<path fill="#dc714d" d="M2 6 6 2H9L11 6H13V2H21V22H2Z"/><path d="M15 6V4H19V6ZM6 10 17 19M17 10 6 19" stroke="#8a4835" stroke-width="2"/><path d="M4 3 8 1" stroke="#f9d68f" stroke-width="3"/>', toy: '<circle cx="6" cy="6" r="4" fill="#cc9147"/><circle cx="18" cy="6" r="4" fill="#cc9147"/><circle cx="12" cy="13" r="9" fill="#efb668"/><circle cx="9" cy="12" r="1.4" fill="#392c2b"/><circle cx="15" cy="12" r="1.4" fill="#392c2b"/><ellipse cx="12" cy="16" rx="4" ry="3" fill="#ffe8b0"/><circle cx="12" cy="15" r="1.5" fill="#593623"/>', serum: '<path d="M8 4H16V8L19 10V21H5V10L8 8Z" fill="#c2ecee"/><path d="M7 12H17V19H7Z" fill="#259888"/><path stroke="#7d92a9" stroke-width="4" d="M7 4H17"/><path stroke="#fff" stroke-width="2" d="M12 13V18M9 15H15"/>', meat: '<path d="M4 10Q4 1 16 3C25 5 23 16 18 16S12 24 6 21Q1 18 4 10" fill="#cd6856" stroke="#ffe1b6" stroke-width="2"/><ellipse cx="12" cy="9" rx="4" ry="3" fill="#ffe1b6"/>', wood: '<path fill="#af6436" d="M2 14 14 4Q19 2 22 9L10 20Z"/><path fill="#d68a4d" d="M3 13 14 4q3-1 5 1L8 15Z"/><path stroke="#ffcf83" d="m6 12 9-7"/><path stroke="#6d3b2d" d="m13 15 7-6m-10 4 6-5"/><ellipse cx="6.5" cy="16.5" rx="5.4" ry="4.2" transform="rotate(48 6.5 16.5)" fill="#ffcf83"/><path stroke="#ad6135" d="M8 18q-2 2-4-2t3-1l1 1"/>', stone: '<path fill="#8aa0ac" d="m1 16 4-9 7-4 7 3 4 10-7 5-11-1Z"/><path fill="#c4d3d8" d="m5 7 7-4 7 3-6 5-6 1Z"/><path fill="#607888" d="m13 11 6-5 4 10-7 5Z"/><path stroke="#edf1e8" d="m7 8 5-3"/><path stroke="#536d7b" d="m4 16 3-4 2 4"/>', parts: '<g fill="#ecac60" stroke="#fee1a2" stroke-width="1.3">' + H3 + '</g><circle cx="12" cy="12" r="5.6" fill="none" stroke="#a46336"/>', food: '<path fill="#b3c8bf" d="M5 5q7-4 14 0v14q-7 4-14 0Z"/><path fill="#d86046" d="M5 7q7 3 14 0v10q-7 3-14 0Z"/><ellipse cx="12" cy="5" rx="7" ry="2.5" fill="#f6eacf"/><path stroke="#61706a" d="M10 5h4"/><path fill="#ffe6a0" stroke="none" d="m8 13 2-2 3 1 3-1v4l-3-1-3 1Z"/><path stroke="#fff4d5" d="m7 9 .1 7"/>', water: '<path fill="#54bfee" d="M12 1Q9 6 5 11a8 8 0 1 0 14 0Q15 6 12 1Z"/><path fill="#2684bd" stroke="none" d="M18 11q-1 9-10 8 7 5 11-2 1-3-1-6"/><path d="m11 8-3 4q-1 2 0 4" stroke="#c1f7ff" stroke-width="2" fill="none"/>', meds: '<path d="M8 8V4h8v4" stroke="#d6c6a9" stroke-width="2" fill="none"/><rect x="2" y="7" width="20" height="14" rx="3" fill="#d85844"/><path d="M3 12h18" stroke="#963927"/><path fill="#fff5da" stroke="none" d="M10.5 9h3v3.5H17v3h-3.5V19h-3v-3.5H7v-3h3.5Z"/>', fiber: '<path fill="#8fc36d" d="M12 20Q1 19 2 8q11 0 10 12Z"/><path fill="#4f9b6b" d="M12 17Q12 4 22 3q0 12-10 14Z"/><path fill="#b7d782" d="M12 11Q6 8 9 2q7 3 3 9Z"/><path d="m6 13 6 7V10m0 6 6-8m-6 11v3" fill="none" stroke="#d4e69a"/>', grain: '<path fill="#9fca67" d="M14 9q-1-6 2-7l1 4 3-4 2 2-4 4 4 1q-1 3-7 2Z"/><path fill="#f7953f" d="M3 21Q7 6 12 6q6 0 6 6T3 21Z"/><path fill="none" stroke="#ffd184" d="M6 17q4-9 7-9"/><path stroke="#ad502f" d="m10 10 3 2m-4 3 2 2"/>', chip: '<path d="M7 5V2m5 3V2m5 3V2M7 22v-3m5 3v-3m5 3v-3M5 7H2m3 5H2m3 5H2m20-10h-3m3 5h-3m3 5h-3" stroke="#ffc168" stroke-width="2"/><rect x="5" y="5" width="14" height="14" rx="2" fill="#519681"/><rect x="8" y="8" width="8" height="8" rx="1" fill="#203a43" stroke="#a9e8c0"/><path d="M10 10h2" stroke="#ffce65"/>', hp: '<path fill="#ec675d" d="M12 22 3 13C-3 5 7-1 12 6 17-1 27 5 21 13Z"/><path d="M5 9q.3-3 3-3" stroke="#ffc2a1" stroke-width="2" fill="none"/>', energy: '<path d="M14 1 3 14h7L8 23 21 9h-8Z" fill="#ffbf42"/><path stroke="#ffe895" d="m12 7-4 5h3"/>', hunger: '<path stroke="#d7a47b" stroke-width="3.4" d="m12 12-8 8"/><path fill="#f4dfbf" d="M3 17a2 2 0 1 0 0 4 2 2 0 1 0 4-1l2-3-2-2Z"/><path fill="#da7541" d="M8 10a7 7 0 1 1 6 6l-3 1-4-4Z"/><path stroke="#ffca75" stroke-width="2" fill="none" d="M11 9q1-4 5-3"/>', sun: '<circle cx="12" cy="12" r="5.6" fill="#ffcb5f"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" stroke="#ffce6b" stroke-width="2"/>', moon: '<path fill="#b4d5e6" d="M14 2a10 10 0 1 0 8 14A10 10 0 0 1 14 2Z"/><path d="m18 3 1.2 3L22 7l-2.8 1-1.2 3-1-3-3-1 3-1Z" fill="#fff0ac" stroke="none"/>' }, Vr = (e, t) => '<path fill="' + e + '" stroke="none" d="' + t + '"/>', Nr = (e, t = "#fff3c9", r = 1.4) => '<path fill="none" stroke="' + t + '" stroke-width="' + r + '" d="' + e + '"/>', kv = { book: Vr("#215662", "M16 3H19V16H7V14H15Z") + Vr("#f68757", "M13 15H16V22L14.5 20 13 22Z") + Nr("M8 4H14M5 19H11"), petrol: Vr("#9c4137", "M18 8H20V21H3V19H18Z") + Vr("#ff9562", "M3 8H16L10 12 6 9 4 15H3Z") + Nr("M4 13V8H9M14 3H19"), toy: Vr("#a66438", "M4 6Q4 3 8 5L6 7ZM16 5Q20 3 20 7ZM19 9Q21 17 14 21Q24 18 19 9") + Nr("M6 10Q8 7 11 7M8.5 11.5h.1M14.5 11.5h.1") + Nr("M10 17Q12 19 14 17M12 16V17", "#77462c", 0.9), serum: Nr("M8 3H14M7 11 9 9") + Vr("#60d5b6", "M7 13 10 12 7 18Z"), meat: Vr("#a4393f", "M20 7Q21 13 15 14L6 18Q8 22 13 17L19 14Q22 12 20 7") + Nr("M6 14Q7 16 10 15M16 5 18 6", "#ffa176"), stone: Vr("#4a697e", "M3 17 12 18 15 20 6 19ZM15 12 19 8 17 15Z") + Nr("M4 12 6 8 9 6M10 12 13 11", "#daeee9"), parts: Nr("M4 13A8 8 0 0 1 12 4") + Nr("M12 20Q19 19 20 12", "#b46a35", 2), food: Vr("#913a2e", "M16 9 18 8V16L15 17Z") + Nr("M8 19Q12 20 16 19M9 4H12"), meds: Vr("#a33833", "M18 8 21 10V18L19 20H5L3 18H18Z") + Nr("M4 11Q4 9 6 9H8M9 4H13", "#ffc381"), fiber: Vr("#367757", "M4 12 9 18 5 16ZM14 16 21 6Q21 13 14 16") + Nr("M4 10 7 11M14 10 17 6", "#daf2a4"), grain: Vr("#cb5336", "M4 20 14 14 17 11Q18 17 4 20") + Nr("M10 10 13 8M16 7 17 5"), chip: Vr("#31655d", "M17 6 18 7V17L17 18H6L8 17H17Z") + Nr("M6 10V6H11", "#bcf6c6"), hp: Vr("#b84147", "M4 13Q12 19 20 9Q21 12 18 14L12 20Z") + Nr("M5 9Q6 6 8 6", "#ffe0b9"), energy: Vr("#e97620", "M9 21 15 12 19 10Z") + Nr("M12 7 8 12H12"), hunger: Vr("#ae4b30", "M9 14Q17 16 20 7Q23 14 13 16L11 16Z") + Nr("M12 9 14 7"), sun: Vr("#f18f38", "M8 14Q15 16 16 9Q19 14 13 17Q10 17 8 14") + Nr("M9 11Q9 9 12 9"), moon: Vr("#6995b8", "M4 12Q10 22 20 16Q12 26 4 12") + Nr("M5 11Q5 7 10 5", "#e5fbff") }, D3 = { build: "m13 11-9 10-2-2 10-9M9 7l4-4q4-2 8 3l-4-1-2 2 5 5 2-1v3l-4 4h-3l1-2-5-5Z", repair: "M21 5.5a6.5 6.5 0 0 1-8.5 8.8L5.8 21A2 2 0 0 1 3 18.2l6.7-6.7A6.5 6.5 0 0 1 18 3l-4 4 3 3Z", pack: "M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 12a7 7 0 0 1 7-7h2a7 7 0 0 1 7 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2ZM8 19v-5h8v5M10 9h4", notes: "M5 3h14v18H5zM3 7h4m-4 5h4m-4 5h4m3-9h6m-6 4h6m-6 4h4", map: "M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15m6-12v15", camp: "m10 3 11 17H3L14 3M8 20l4-7 4 7M1 20h22", gear: "M8 3 2 6l2 5 3-1v11h10V10l3 1 2-5-6-3c-.8 4-7.2 4-8 0ZM12 6v15M14 11h3", skills: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM3 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 3 .8M15 19h7m-3.5-3.5v7", save: "M3 3h14l4 4v14H3ZM7 3v7h9V3M7 21v-7h10v7", play: "M6 3v18l15-9Z", pause: "M6 4h3v16H6zm9 0h3v16h-3Z", fast: "M2 5v14l10-7Zm10 0v14l10-7Z", close: "M5 5l14 14M5 19 19 5", sound: "M3 9h4l6-5v16l-6-5H3ZM16 9q3 3 0 6m3-9q6 6 0 12", mute: "M3 9h4l6-5v16l-6-5H3Zm13 0 6 6m-6 0 6-6", home: "M2 11 12 3l10 8m-17-2v12h5v-7h4v7h5V9", plus: "M4 12h16M12 4v16", minus: "M4 12h16", hand: "M6 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v6-4a1.5 1.5 0 0 1 3 0v6l1.5-2a1.7 1.7 0 0 1 2.5 2l-5 7a5 5 0 0 1-4 2h-2q-4 0-6-5l-3-5a1.5 1.5 0 0 1 2.5-1L6 13Z", shield: "M12 2q4 3 9 3v6q-1 7-9 11-8-4-9-11V5q5 0 9-3Z", target: "M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM12 1v6m0 10v6M1 12h6m10 0h6m-11 0h.1", clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2", people: "M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 21v-2q0-5 7-5t7 5v2M16 4q6 4 0 8m2 3q4 1 4 6", loc: "M12 22Q4 14 4 10a8 8 0 1 1 16 0q0 4-8 12Zm3-12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z", alert: "M11 4a1.2 1.2 0 0 1 2 0l9 15a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1ZM12 9v4m0 3v.2", check: "m4 12 5 5L20 6" };
  function Ze(e, t = 20) {
    let r = Number.isFinite(t) && t > 0 ? t : 20, i = Object.hasOwn(F3, e), n = i ? F3[e] + (kv[e] || "") : e === "settings" ? H3 : Object.hasOwn(D3, e) ? '<path d="' + D3[e] + '"/>' : "";
    return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" width="' + r + '" height="' + r + '" viewBox="0 0 24 24" fill="none" stroke="' + (i ? "#223037" : "currentColor") + '" stroke-width="' + (i ? r < 22 ? "1.4" : "1.2" : r < 22 ? "2.15" : "1.9") + '" stroke-linecap="round" stroke-linejoin="round">' + n + "</svg>";
  }
  var Iv = Object.create, U3 = Object.defineProperty, xv = Object.getOwnPropertyDescriptor, Mv = Object.getOwnPropertyNames, Sv = Object.getPrototypeOf, Ev = Object.prototype.hasOwnProperty, qe = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports), Av = (e, t, r, i) => {
    if (t && typeof t == "object" || typeof t == "function") for (let n of Mv(t)) !Ev.call(e, n) && n !== r && U3(e, n, { get: () => t[n], enumerable: !(i = xv(t, n)) || i.enumerable });
    return e;
  }, Ov = (e, t, r) => (r = e != null ? Iv(Sv(e)) : {}, Av(t || !e || !e.__esModule ? U3(r, "default", { value: e, enumerable: true }) : r, e)), Et = qe((e, t) => {
    "use strict";
    function r(c) {
      if (!c || typeof c != "object") throw new Error("ensureWorldIdState requires world");
      if ((!c.engineIds || typeof c.engineIds != "object") && (c.engineIds = { version: 1, counters: {} }), c.engineIds.version !== 1) throw new Error(`Unsupported world id state version ${c.engineIds.version}`);
      return (!c.engineIds.counters || typeof c.engineIds.counters != "object") && (c.engineIds.counters = {}), (!c.engineIds.prefixCounters || typeof c.engineIds.prefixCounters != "object") && (c.engineIds.prefixCounters = {}, c.engineIds.legacySequenceFloor = Object.values(c.engineIds.counters).reduce((u, d) => Math.max(u, l(d)), 0)), c.engineIds;
    }
    function i(c, u = "default") {
      let d = r(c), f = a(u), y = l(Object.hasOwn(d.counters, f) ? d.counters[f] : 0) + 1;
      return l(y), d.counters[f] = y, y;
    }
    function n(c, u, d = u) {
      let f = a(u || "id"), y = r(c), g = a(d || f), M = Object.hasOwn(y.prefixCounters, f) ? l(y.prefixCounters[f]) : l(y.legacySequenceFloor ?? 0), p = l(Object.hasOwn(y.counters, g) ? y.counters[g] : 0), m = l(Math.max(M, p) + 1), T = l(c.tick ?? 0);
      return y.counters[g] = m, y.prefixCounters[f] = m, `${f}_${T.toString(36)}_${m.toString(36)}`;
    }
    function o(c, u, d) {
      let f = r(c), y = a(u), g = l(d ?? 0);
      return f.counters[y] = Math.max(l(Object.hasOwn(f.counters, y) ? f.counters[y] : 0), g), f.counters[y];
    }
    function s(c) {
      let u = r(c);
      return { version: u.version, legacySequenceFloor: u.legacySequenceFloor ?? 0, prefixCounters: Object.fromEntries(Object.entries(u.prefixCounters).sort(([d], [f]) => d < f ? -1 : d > f ? 1 : 0)), counters: Object.fromEntries(Object.entries(u.counters).sort(([d], [f]) => d.localeCompare(f)).map(([d, f]) => [d, Number(f || 0)])) };
    }
    function l(c) {
      let u = Number(c);
      if (!Number.isSafeInteger(u) || u < 0) throw new Error("World ID counters and ticks must be non-negative safe integers");
      return u;
    }
    function a(c) {
      return String(c || "id").normalize("NFKC").toLowerCase().replace(/[^a-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "") || "id";
    }
    t.exports = { WORLD_ID_STATE_VERSION: 1, ensureWorldIdState: r, nextWorldSequence: i, nextWorldId: n, reserveWorldSequence: o, getWorldIdSummary: s };
  }), Us = qe((e, t) => {
    "use strict";
    var r = { id: "world", seed: 1, tick: 0, calendar: { year: 1, season: 0, day: 1, phase: "day", daysPerSeason: 90, seasonsPerYear: 4 } }, i = ["affection", "trust", "fear", "hatred", "debt", "loyalty"], n = ["alive", "dead", "missing", "inactive"], o = ["pending", "resolved", "cancelled"];
    function s(m = {}) {
      let T = M(r, m);
      return { id: T.id, version: 1, seed: T.seed, tick: T.tick, calendar: { ...T.calendar }, entities: {}, locations: {}, factions: {}, resources: {}, relationships: {}, events: [], causality: [], memory: [], actionQueue: [], indexes: { entitiesByLocation: {}, entitiesByFaction: {} } };
    }
    function l(m = {}) {
      if (!m.id) throw new Error("Entity requires id");
      return { id: m.id, type: m.type || "agent", name: m.name || m.id, status: m.status || "alive", locationId: m.locationId || null, factionId: m.factionId || null, traits: { ...m.traits || {} }, stats: { health: 100, maxHealth: 100, energy: 100, maxEnergy: 100, power: 10, defense: 5, speed: 10, intelligence: 10, social: 10, ...m.stats || {} }, resources: { ...m.resources || {} }, inventory: Array.isArray(m.inventory) ? [...m.inventory] : [], tags: Array.isArray(m.tags) ? [...m.tags] : [], memory: [], cooldowns: {}, demographics: { birthTick: m.demographics?.birthTick ?? null, deathTick: m.demographics?.deathTick ?? null, age: m.demographics?.age ?? m.meta?.age ?? 0, ageGroup: m.demographics?.ageGroup || "adult", sex: m.demographics?.sex || null, generation: m.demographics?.generation ?? 1, fatherId: m.demographics?.fatherId || null, motherId: m.demographics?.motherId || null, childrenIds: Array.isArray(m.demographics?.childrenIds) ? [...m.demographics.childrenIds] : [], fertility: m.demographics?.fertility ?? 1, lifeExpectancy: m.demographics?.lifeExpectancy || null, familyId: m.demographics?.familyId || m.familyId || null, ...m.demographics || {} }, meta: { ...m.meta || {} } };
    }
    function a(m = {}) {
      if (!m.id) throw new Error("Location requires id");
      return { id: m.id, type: m.type || "location", name: m.name || m.id, regionId: m.regionId || null, neighbors: Array.isArray(m.neighbors) ? [...m.neighbors] : [], traits: { ...m.traits || {} }, resources: { ...m.resources || {} }, danger: Number(m.danger || 0), capacity: m.capacity || null, tags: Array.isArray(m.tags) ? [...m.tags] : [], meta: { ...m.meta || {} } };
    }
    function c(m = {}) {
      if (!m.id) throw new Error("Faction requires id");
      return { id: m.id, type: m.type || "faction", name: m.name || m.id, homeLocationId: m.homeLocationId || null, resources: { ...m.resources || {} }, reputation: Number(m.reputation || 0), policies: { ...m.policies || {} }, tags: Array.isArray(m.tags) ? [...m.tags] : [], meta: { ...m.meta || {} } };
    }
    function u(m = {}) {
      if (!m.type) throw new Error("Event requires type");
      if (!m.id) throw new Error("Event requires an id allocated by its world");
      return { id: m.id, type: m.type, status: m.status || "pending", tick: m.tick || 0, actorIds: Array.isArray(m.actorIds) ? [...m.actorIds] : [], locationId: m.locationId || null, factionIds: Array.isArray(m.factionIds) ? [...m.factionIds] : [], payload: { ...m.payload || {} }, effects: Array.isArray(m.effects) ? [...m.effects] : [], causeIds: Array.isArray(m.causeIds) ? [...m.causeIds] : [], tags: Array.isArray(m.tags) ? [...m.tags] : [] };
    }
    function d(m = {}) {
      if (!m.type) throw new Error("Action requires type");
      if (!m.id) throw new Error("Action requires an id allocated by its world");
      return { id: m.id, type: m.type, actorId: m.actorId || null, targetId: m.targetId || null, locationId: m.locationId || null, duration: Math.max(1, Number(m.duration || 1)), remaining: Math.max(1, Number(m.remaining || m.duration || 1)), priority: Number(m.priority || 0), payload: { ...m.payload || {} }, tags: Array.isArray(m.tags) ? [...m.tags] : [] };
    }
    function f(m, T) {
      return `${m}->${T}`;
    }
    function y(m = {}) {
      let T = {};
      for (let A of i) T[A] = Number(m[A] || 0);
      return T;
    }
    function g(m) {
      return JSON.parse(JSON.stringify(m));
    }
    function M(m, T) {
      let A = { ...m };
      for (let [S, V] of Object.entries(T || {})) V && typeof V == "object" && !Array.isArray(V) && m[S] && typeof m[S] == "object" ? A[S] = M(m[S], V) : A[S] = V;
      return A;
    }
    function p(m, T, A) {
      return Math.max(T, Math.min(A, Number(m || 0)));
    }
    t.exports = { DEFAULT_WORLD_OPTIONS: r, RELATION_KEYS: i, ENTITY_STATUS: n, EVENT_STATUS: o, createWorldState: s, createEntity: l, createLocation: a, createFaction: c, createEvent: u, createAction: d, createRelationship: y, relationKey: f, clone: g, clamp: p };
  }), Xc = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), i = { MATERIAL: "material", CONSUMABLE: "consumable", EQUIPMENT: "equipment", TREASURE: "treasure" }, n = { COMMON: "common", UNCOMMON: "uncommon", RARE: "rare", EPIC: "epic", LEGENDARY: "legendary" }, o = Object.freeze([]);
    function s(R) {
      return typeof R == "string" && R.trim().length > 0 && R.length <= 200 && !/[\u0000-\u001f]/.test(R) && !Object.hasOwn(Object.prototype, R);
    }
    function l(R) {
      if (!Number.isSafeInteger(R) || R < 1 || R > 1e6) throw new Error("Invalid item quantity");
      return R;
    }
    function a(R, F, W) {
      if (F && (!s(F) || !s(W))) throw new Error("Invalid item owner");
      if (F === "entity" && !Object.hasOwn(R.entities, W)) throw new Error("Missing item owner");
    }
    var c = { maxInstances: 1e3 };
    function u(R) {
      return R.items || (R.items = { definitions: {}, instances: {}, byOwner: {}, stats: { definitions: 0, created: 0, granted: 0, removed: 0, equipped: 0, unequipped: 0, used: 0, pruned: 0 } }), R.items;
    }
    function d(R, F = o) {
      let W = u(R);
      for (let H of F) Object.hasOwn(W.definitions, H.id) || f(R, H);
    }
    function f(R, F = {}) {
      if (!s(F.id)) throw new Error("Invalid item definition id");
      if (!Number.isSafeInteger(F.price ?? 1) || (F.price ?? 1) < 1 || (F.price ?? 1) > 1e6) throw new Error("Invalid item price");
      let W = R.items || (R.items = { definitions: {}, instances: {}, byOwner: {}, stats: { definitions: 0, created: 0, granted: 0, removed: 0, equipped: 0, unequipped: 0, used: 0, pruned: 0 } }), H = { id: F.id, name: F.name || F.id, type: F.type || i.MATERIAL, rarity: F.rarity || n.COMMON, slot: F.slot || null, price: F.price ?? 1, stackable: F.stackable !== false, stats: { ...F.stats || {} }, effects: { ...F.effects || {} }, tags: Array.isArray(F.tags) ? [...F.tags] : [], meta: { ...F.meta || {} } };
      return W.definitions[H.id] = H, W.stats.definitions = Object.keys(W.definitions).length, H;
    }
    function y(R, F) {
      return u(R).definitions[F] || null;
    }
    function g(R, F = {}) {
      let W = u(R), H = y(R, F.definitionId || F.itemId);
      if (!H) throw new Error(`Missing item definition ${F.definitionId || F.itemId}`);
      let D = l(F.quantity === void 0 ? 1 : F.quantity);
      if (!H.stackable && D !== 1) throw new Error("Nonstackable quantity must be one");
      let v = F.ownerType || null, b = F.ownerId || null;
      if (a(R, v, b), F.id !== void 0 && (!s(F.id) || Object.hasOwn(W.instances, F.id))) throw new Error("Invalid or duplicate item id");
      let k = F.id || r(R, "item", "item.create"), h = { id: k, definitionId: H.id, name: F.name || H.name, type: H.type, rarity: H.rarity, slot: H.slot, quantity: H.stackable ? D : 1, ownerType: v, ownerId: b, equipped: false, createdAt: R.tick, updatedAt: R.tick, stats: { ...H.stats, ...F.stats || {} }, effects: { ...H.effects, ...F.effects || {} }, tags: Array.from(/* @__PURE__ */ new Set([...H.tags || [], ...F.tags || []])), meta: { ...H.meta || {}, ...F.meta || {} } };
      return W.instances[k] = h, V(R, h), W.stats.created += 1, S(R, c.maxInstances), h;
    }
    function M(R, F, W, H, D = 1, v = {}) {
      l(D), a(R, F, W);
      let b = u(R), k = y(R, H);
      if (!k) throw new Error(`Missing item definition ${H}`);
      if (k.stackable) {
        let x = m(R, F, W).find((E) => E.definitionId === H && !E.equipped);
        if (x) return l(x.quantity + D), x.quantity += D, x.updatedAt = R.tick, b.stats.granted += 1, x;
      }
      let h = g(R, { definitionId: H, quantity: D, ownerType: F, ownerId: W, ...v });
      return b.stats.granted += 1, h;
    }
    function p(R, F, W = 1) {
      let H = u(R), D = H.instances[F];
      if (!D) return null;
      let v = l(W);
      if (D.equipped) throw new Error("Unequip item before removing it");
      if (v > D.quantity) throw new Error("Insufficient item quantity");
      return D.quantity > v ? (D.quantity -= v, D.updatedAt = R.tick, H.stats.removed += v, D) : ($(R, D), delete H.instances[F], H.stats.removed += D.quantity, null);
    }
    function m(R, F, W) {
      let H = u(R);
      return (H.byOwner[N(F, W)] || []).map((D) => H.instances[D]).filter(Boolean);
    }
    function T(R, F, W, H) {
      a(R, W, H);
      let D = u(R).instances[F];
      if (!D) return null;
      if (D.equipped) throw new Error("Unequip item before transferring it");
      return $(R, D), D.ownerType = W, D.ownerId = H, D.equipped = false, D.updatedAt = R.tick, V(R, D), D;
    }
    function A(R) {
      let F = u(R), W = Object.values(F.instances || {});
      return { definitions: Object.keys(F.definitions || {}).length, instances: W.length, equipped: W.filter((H) => H.equipped).length, byType: O(W.map((H) => H.type)), byRarity: O(W.map((H) => H.rarity)), stats: { ...F.stats } };
    }
    function S(R, F) {
      let W = u(R), H = Object.keys(W.instances || {});
      if (H.length <= F) return [];
      let D = H.map((b) => W.instances[b]).filter((b) => b.ownerType !== "entity" && !b.equipped).sort((b, k) => Number(b.updatedAt || b.createdAt || 0) - Number(k.updatedAt || k.createdAt || 0)), v = [];
      for (; Object.keys(W.instances).length > F && D.length; ) {
        let b = D.shift();
        $(R, b), delete W.instances[b.id], v.push(b.id);
      }
      return W.stats.pruned += v.length, v;
    }
    function V(R, F) {
      let W = u(R), H = N(F.ownerType, F.ownerId);
      W.byOwner[H] || (W.byOwner[H] = []), W.byOwner[H].includes(F.id) || W.byOwner[H].push(F.id);
    }
    function $(R, F) {
      let W = u(R), H = N(F.ownerType, F.ownerId);
      W.byOwner[H] = (W.byOwner[H] || []).filter((D) => D !== F.id);
    }
    function N(R, F) {
      return `${R || "none"}:${F || "none"}`;
    }
    function O(R) {
      let F = {};
      for (let W of R || []) {
        let H = W == null ? "unknown" : String(W);
        F[H] = (F[H] || 0) + 1;
      }
      return F;
    }
    t.exports = { ITEM_TYPES: i, ITEM_RARITY: n, DEFAULT_ITEM_DEFINITIONS: o, DEFAULT_ITEM_OPTIONS: c, ensureItemState: u, seedDefaultItems: d, defineItem: f, getItemDefinition: y, createItemInstance: g, grantItem: M, removeItem: p, getOwnerItems: m, transferItem: T, getItemStats: A };
  }), Tv = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), { applyPlayerRuleAction: i } = _u(), { clamp: n, createEvent: o } = Us(), s = { move: u, gather: d, rest: f, work: y, interact: g, transfer: M, damage: p };
    function l(A, S, V = {}) {
      let $ = S.actorId ? A.entities[S.actorId] : null;
      if (S.actorId && !$) return m(S, "missing_actor");
      if ($ && $.status !== "alive") return m(S, "actor_not_alive");
      if (S.playerActionRuleVersion !== void 0) return i(A, S, $, V);
      let N = V.actionHandlers && Object.hasOwn(V.actionHandlers, S.type) && V.actionHandlers[S.type] || Object.hasOwn(s, S.type) && s[S.type];
      if (!N) return m(S, `unknown_action:${S.type}`);
      let O = a(A, S, $);
      if (!O.ok) return m(S, O.reason);
      if (Object.hasOwn(s, S.type) && N === s[S.type]) {
        let F = c(A, S, $);
        if (F) return m(S, F);
      }
      if (S.remaining -= 1, S.remaining > 0) return { status: "active", actionId: S.id, type: S.type, remaining: S.remaining };
      let R = N(A, S, $, V);
      return { status: "completed", actionId: S.id, type: S.type, result: R };
    }
    function a(A, S, V) {
      return S.locationId && !A.locations[S.locationId] ? { ok: false, reason: "missing_location" } : S.targetId && !A.entities[S.targetId] && !A.locations[S.targetId] && !A.factions[S.targetId] ? { ok: false, reason: "missing_target" } : V && S.locationId && V.locationId !== S.locationId ? { ok: false, reason: "actor_not_at_required_location" } : { ok: true };
    }
    function c(A, S, V) {
      if (!V) return "missing_actor";
      if (!Number.isSafeInteger(S.remaining) || S.remaining < 1) return "invalid_duration";
      let $ = S.payload || {};
      for (let N of ["amount", "health", "energy", "energyCost"]) if ($[N] !== void 0 && (typeof $[N] != "number" || !Number.isFinite($[N]) || $[N] < 0)) return "invalid_number";
      if ($.resource !== void 0 && (typeof $.resource != "string" || !$.resource || Object.hasOwn(Object.prototype, $.resource))) return "invalid_resource";
      if (S.type === "move" && !Object.hasOwn(A.locations, $.to || S.targetId || S.locationId) || S.type === "gather" && !Object.hasOwn(A.locations, V.locationId)) return "missing_location";
      if (["interact", "transfer", "damage"].includes(S.type)) {
        let N = Object.hasOwn(A.entities, S.targetId) ? A.entities[S.targetId] : null;
        if (!N) return "missing_entity_target";
        if (S.playerLocationRequired && N.locationId !== V.locationId) return "target_not_at_location";
        if (S.playerCommandId && N.status !== "alive") return "target_not_alive";
      }
      return S.type === "work" && !Number.isFinite(Number(V.resources[$.resource || "currency"] || 0) + ($.amount ?? 5)) || S.type === "gather" && !Number.isFinite(Number(V.resources[$.resource || "material"] || 0) + ($.amount ?? 1)) || S.type === "transfer" && !Number.isFinite(Number(A.entities[S.targetId].resources[$.resource || "currency"] || 0) + ($.amount ?? 0)) ? "resource_overflow" : null;
    }
    function u(A, S, V, $ = {}) {
      let N = S.payload.to || S.targetId || S.locationId;
      if (!N || !A.locations[N]) throw new Error("move action requires valid target location");
      let O = V.locationId;
      return !O || A.locations[O]?.neighbors.includes(N) || S.payload.ignoreNeighbors === true ? (V.locationId = N, T(A, { type: "entity.moved", actorIds: [V.id], locationId: N, payload: { from: O, to: N }, actionId: S.id }, $), { moved: true, from: O, to: N }) : { moved: false, reason: "not_neighbors", from: O, to: N };
    }
    function d(A, S, V, $ = {}) {
      let N = A.locations[V.locationId];
      if (!N) throw new Error("gather requires actor location");
      let O = S.payload.resource || "material", R = Number(S.payload.amount ?? 1), F = Number(N.resources[O] || 0), W = Math.min(F, R);
      return N.resources[O] = F - W, V.resources[O] = Number(V.resources[O] || 0) + W, T(A, { type: "resource.gathered", actorIds: [V.id], locationId: V.locationId, payload: { resource: O, amount: W }, actionId: S.id }, $), { resource: O, amount: W };
    }
    function f(A, S, V, $ = {}) {
      let N = Number(S.payload.health ?? 10), O = Number(S.payload.energy ?? 15);
      return V.stats.health = n(V.stats.health + N, 0, V.stats.maxHealth || 100), V.stats.energy = n(V.stats.energy + O, 0, V.stats.maxEnergy || 100), T(A, { type: "entity.rested", actorIds: [V.id], locationId: V.locationId, payload: { healthGain: N, energyGain: O }, actionId: S.id }, $), { health: V.stats.health, energy: V.stats.energy };
    }
    function y(A, S, V, $ = {}) {
      let N = S.payload.resource || "currency", O = Number(S.payload.amount ?? 5), R = Number(S.payload.energyCost ?? 5);
      return V.stats.energy = n(V.stats.energy - R, 0, V.stats.maxEnergy || 100), V.resources[N] = Number(V.resources[N] || 0) + O, T(A, { type: "entity.worked", actorIds: [V.id], locationId: V.locationId, payload: { resource: N, amount: O, energyCost: R }, actionId: S.id }, $), { resource: N, amount: O, energyCost: R };
    }
    function g(A, S, V, $ = {}) {
      let N = A.entities[S.targetId];
      if (!N) throw new Error("interact requires entity target");
      let O = S.payload.effect || "social", R = Number(S.payload.amount ?? 1);
      return T(A, { type: "entity.interacted", actorIds: [V.id, N.id], locationId: V.locationId, payload: { effect: O, amount: R }, actionId: S.id }, $), { targetId: N.id, effect: O, amount: R };
    }
    function M(A, S, V, $ = {}) {
      let N = A.entities[S.targetId];
      if (!N) throw new Error("transfer requires entity target");
      let O = S.payload.resource || "currency", R = Math.max(0, Number(S.payload.amount ?? 0)), F = Number(V.resources[O] || 0), W = Math.min(F, R);
      return V.resources[O] = F - W, N.resources[O] = Number(N.resources[O] || 0) + W, T(A, { type: "resource.transferred", actorIds: [V.id, N.id], locationId: V.locationId, payload: { resource: O, amount: W }, actionId: S.id }, $), { targetId: N.id, resource: O, amount: W };
    }
    function p(A, S, V, $ = {}) {
      let N = A.entities[S.targetId];
      if (!N) throw new Error("damage requires entity target");
      let O = Math.max(0, Number(S.payload.amount ?? V.stats.power ?? 1));
      return N.stats.health = n(N.stats.health - O, 0, N.stats.maxHealth || 100), N.stats.health <= 0 && (N.status = S.payload.lethal === false ? "inactive" : "dead"), T(A, { type: "entity.damaged", actorIds: [V.id, N.id], locationId: N.locationId, payload: { amount: O, targetStatus: N.status }, actionId: S.id }, $), { targetId: N.id, amount: O, targetStatus: N.status };
    }
    function m(A, S) {
      return { status: "failed", actionId: A.id, type: A.type, reason: S };
    }
    function T(A, S, V = {}) {
      if (typeof V.emitEvent == "function") return V.emitEvent(A, S);
      let $ = o({ ...S, id: S.id || r(A, "event", "action.event"), tick: S.tick ?? A.tick });
      return A.events.push($), $;
    }
    t.exports = { DEFAULT_ACTION_HANDLERS: s, applyActionTick: l, checkActionPreconditions: a, handleMove: u, handleGather: d, handleRest: f, handleWork: y, handleInteract: g, handleTransfer: M, handleDamage: p, pushEvent: T };
  }), Cv = qe((e, t) => {
    "use strict";
    function r(o, { check: s, list: l, record: a, own: c, integer: u }) {
      if (o.bills === void 0) return;
      s(l(o.bills, 256), "invalid_bills");
      let d = /* @__PURE__ */ new Set();
      for (let f of o.bills) {
        let y = a(f) && c(o.rules.recipes, f.recipe);
        s(y && !d.has(f.recipe) && c(y.output, f.resource) && u(f.target, 0) && u(f.priority, 0, 255), "invalid_bill"), d.add(f.recipe);
      }
    }
    function i(o, s, l, a) {
      let c = /* @__PURE__ */ new Map(), u = [];
      for (let f of o.bills) {
        let y = o.rules.recipes[f.recipe];
        if (!a.has(y.station) || (l[f.resource] || 0) >= f.target) continue;
        let g = { bill: f, rule: y, rank: f.priority };
        u.push(g);
        for (let M of Object.keys(y.output)) c.has(M) || c.set(M, []), c.get(M).push(g);
      }
      let d = /* @__PURE__ */ new Set();
      for (let f of [...u].sort((y, g) => y.rank - g.rank)) {
        let y = [f];
        for (; y.length; ) {
          let g = y.pop();
          if (!d.has(g)) {
            d.add(g), g.rank = f.rank;
            for (let [M, p] of Object.entries(g.rule.cost)) if ((s[M] || 0) < p) for (let m of c.get(M) || []) y.push(m);
          }
        }
      }
      return u.sort((f, y) => f.rank - y.rank);
    }
    function n(o, s, l, a, c) {
      if (!o.bills?.length && !o.jobs.some((m) => m.automatic)) return;
      let u = new Set(o.jobs.map((m) => m.worker)), d = o.residents.filter((m) => !u.has(m) && l(m));
      if (!d.length) return;
      let f = 0;
      for (let m of o.jobs) if (m.automatic && c(m.station) && !l(m.worker) && (m.worker = d[f++], f === d.length)) return;
      if (!o.bills?.length) return;
      let y = { ...s }, g = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Map();
      function p(m) {
        for (let [T, A] of Object.entries(m)) y[T] = (y[T] || 0) + A;
      }
      for (let m of o.jobs) m.type === "produce" && (g.add(m.station), p(o.rules.recipes[m.recipe].output));
      for (let m of o.buildings) c(m.id) && (M.has(m.kind) || M.set(m.kind, []), g.has(m.id) || M.get(m.kind).push(m.id));
      for (let { bill: m, rule: T } of i(o, s, y, M)) {
        let A = M.get(T.station);
        for (; A.length && (y[m.resource] || 0) < m.target; ) {
          if (o.sequence === Number.MAX_SAFE_INTEGER) return;
          if (!a(s, T.cost, -1)) break;
          if (o.jobs.push({ type: "produce", automatic: true, seq: ++o.sequence, station: A.shift(), worker: d[f++], recipe: m.recipe, progress: 0, reserved: { ...T.cost } }), p(T.output), f === d.length) return;
        }
      }
    }
    t.exports = { validateBills: r, schedule: n };
  }), Nv = qe((e, t) => {
    "use strict";
    function r(o, { check: s, key: l, integer: a, quantities: c, record: u, list: d }, f) {
      let { crops: y = {} } = o.rules, { plots: g = [], terrain: M } = o;
      s(u(y) && d(g, M.length), "invalid_crops");
      for (let [p, m] of Object.entries(y)) {
        s(l(p) && u(m) && a(m.work, 1), "invalid_crop"), c(m.cost), c(m.output, true), s(m.terrain === void 0 || d(m.terrain, 256) && m.terrain.every(l), "invalid_crop_terrain"), s(m.seasons === void 0 || d(m.seasons, 256) && m.seasons.every((A) => a(A, 0)), "invalid_crop_seasons"), s(m.light === void 0 || ["day", "dark", "any"].includes(m.light), "invalid_crop_light");
        let T = m.temperature;
        s(T === void 0 || d(T, 2) && T.length === 2 && T.every(Number.isFinite) && T[0] <= T[1], "invalid_crop_temperature");
      }
      for (let p of g) {
        s(u(p) && a(p.cell, 0, M.length - 1) && l(p.crop) && Object.hasOwn(y, p.crop), "invalid_plot"), s(!f.has(p.cell), "occupied_cell"), f.add(p.cell);
        let m = y[p.crop];
        s(!m.terrain || m.terrain.includes(M[p.cell]), "invalid_terrain"), s(p.progress === void 0 || a(p.progress, 0, m.work), "invalid_crop_progress"), s(p.light === void 0 || ["natural", "lit", "dark"].includes(p.light), "invalid_plot_light"), s(p.temperature === void 0 || d(p.temperature, 256) && p.temperature.every(Number.isFinite), "invalid_plot_temperature");
      }
    }
    function i({ phase: o, season: s }, l, a) {
      if (a.seasons && !a.seasons.includes(s)) return false;
      if (a.temperature) {
        let u = l.temperature?.[s];
        if (!Number.isFinite(u) || u < a.temperature[0] || u > a.temperature[1]) return false;
      }
      let c = l.light === "lit" || (l.light ?? "natural") === "natural" && o === "day";
      return a.light === "any" || (a.light === "dark" ? !c : c);
    }
    function n(o, s, l, a, c) {
      if (!l.plots?.length) return;
      let u = o.locations[s].resources;
      for (let d of l.plots) {
        let f = l.rules.crops[d.crop], y = d.progress ?? 0;
        y < f.work && (!i(o.calendar, d, f) || y === 0 && !c(u, f.cost, -1) || (d.progress = y + 1, d.progress < f.work)) || c(u, f.output, 1) && (d.progress = 0, a(o, { type: "colony.harvested", locationId: s, payload: { cell: d.cell, subject: d.crop, text: "收获完成 · " + d.crop } }));
      }
    }
    t.exports = { validateCrops: r, stepCrops: n };
  }), Qi = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), i = { BIRTH: "birth", GOAL_ASSIGNED: "goal_assigned", GOAL_COMPLETED: "goal_completed", MOVED: "moved", WORKED: "worked", GATHERED: "gathered", RESTED: "rested", RELATIONSHIP_CHANGED: "relationship_changed", RESOURCE_TRANSFERRED: "resource_transferred", DAMAGED: "damaged", DEATH: "death", WORLD_EVENT: "world_event" }, n = [{ id: "origin", minAge: 0, maxAge: 12 }, { id: "youth", minAge: 13, maxAge: 25 }, { id: "growth", minAge: 26, maxAge: 60 }, { id: "peak", minAge: 61, maxAge: 140 }, { id: "decline", minAge: 141, maxAge: 1 / 0 }], o = { birth: 100, goal_assigned: 12, goal_completed: 80, moved: 8, worked: 5, gathered: 6, rested: 3, relationship_changed: 24, resource_transferred: 20, damaged: 65, death: 200, world_event: 35 };
    function s(O) {
      return O.history || (O.history = { lifeEventsByEntity: {}, arcsByEntity: {}, globalTimeline: [], indexes: { byType: {}, byLocation: {}, byTick: {} } }), O.history;
    }
    function l(O, R) {
      let F = s(O);
      return F.lifeEventsByEntity[R] || (F.lifeEventsByEntity[R] = []), F.arcsByEntity[R] || (F.arcsByEntity[R] = []), F.lifeEventsByEntity[R];
    }
    function a(O, R = {}) {
      if (!R.entityId) throw new Error("Life event requires entityId");
      if (!R.type) throw new Error("Life event requires type");
      let F = O.entities[R.entityId], W = R.age ?? F?.meta?.age ?? F?.age ?? null, H = R.stage || V(W), D = N(R.importance ?? o[R.type] ?? 10);
      return { id: R.id || r(O, "life", "history.create"), entityId: R.entityId, type: R.type, tick: R.tick ?? O.tick, calendar: R.calendar ? { ...R.calendar } : { ...O.calendar || {} }, age: W, stage: H, title: R.title || R.type, summary: R.summary || "", importance: D, participants: Array.isArray(R.participants) ? [...R.participants] : [R.entityId], locationId: R.locationId || F?.locationId || null, causeIds: Array.isArray(R.causeIds) ? [...R.causeIds] : [], eventId: R.eventId || null, actionId: R.actionId || null, goalId: R.goalId || null, effects: Array.isArray(R.effects) ? [...R.effects] : [], tags: Array.isArray(R.tags) ? [...R.tags] : [], payload: { ...R.payload || {} } };
    }
    function c(O, R = {}) {
      let F = a(O, R), W = s(O);
      return l(O, F.entityId).push(F), W.globalTimeline.push({ id: F.id, entityId: F.entityId, type: F.type, tick: F.tick, importance: F.importance }), $(W.indexes.byType, F.type, F.id), F.locationId && $(W.indexes.byLocation, F.locationId, F.id), $(W.indexes.byTick, String(F.tick), F.id), p(O, F.entityId), F;
    }
    function u(O, R = {}) {
      let F = d(R);
      s(O);
      let W = Number(R.minImportance || 0), H = new Set(O.history.consumedMemoryIds || []), D = [];
      for (let v of O.memory || []) {
        if (H.has(v.id)) continue;
        let b = y(O, v).filter((k) => k.importance >= W);
        for (let k of b) D.push(c(O, k));
        H.add(v.id);
      }
      return O.history.consumedMemoryIds = Array.from(H), F && f(O, F), D;
    }
    function d(O = {}) {
      let R = {};
      for (let F of ["maxEventsPerEntity", "maxTimelineEvents"]) if (O[F] !== void 0) {
        if (!Number.isSafeInteger(O[F]) || O[F] < 1 || O[F] > 1e6) throw new Error(`Invalid history ${F}`);
        R[F] = O[F];
      }
      return Object.keys(R).length ? R : null;
    }
    function f(O, R = {}) {
      let F = d(R);
      if (!F) return { removed: 0 };
      let W = s(O), H = Object.values(W.lifeEventsByEntity).reduce((x, E) => x + E.length, 0), D = /* @__PURE__ */ new Set();
      for (let [x, E] of Object.entries(W.lifeEventsByEntity)) {
        let j = F.maxEventsPerEntity ? E.slice(-F.maxEventsPerEntity) : E;
        W.lifeEventsByEntity[x] = j;
        for (let w of j) D.add(w.id);
      }
      let v = W.globalTimeline.filter((x) => D.has(x.id));
      F.maxTimelineEvents && (v = v.slice(-F.maxTimelineEvents));
      let b = new Set(v.map((x) => x.id));
      W.globalTimeline = v, W.indexes = { byType: {}, byLocation: {}, byTick: {} };
      let k = 0;
      for (let [x, E] of Object.entries(W.lifeEventsByEntity)) {
        let j = E.filter((w) => b.has(w.id));
        W.lifeEventsByEntity[x] = j, k += j.length;
        for (let w of j) $(W.indexes.byType, w.type, w.id), w.locationId && $(W.indexes.byLocation, w.locationId, w.id), $(W.indexes.byTick, String(w.tick), w.id);
        p(O, x);
      }
      let h = new Set((O.memory || []).map((x) => x.id));
      return W.consumedMemoryIds = (W.consumedMemoryIds || []).filter((x) => h.has(x)), W.retention = { ...F, removedEvents: (W.retention?.removedEvents || 0) + H - k }, { removed: H - k };
    }
    function y(O, R) {
      let F = R.payload || {}, W = R.type || "", H = [];
      if (W === "entity.registered" && H.push({ entityId: F.entityId || R.entityId, type: i.BIRTH, tick: R.tick, title: "entity entered the world", summary: "A new entity began its life in the world simulation.", importance: o.birth, tags: ["origin"] }), W === "goal.assigned" && H.push({ entityId: F.entityId, type: i.GOAL_ASSIGNED, tick: R.tick, title: `new goal: ${F.goalType}`, summary: `The entity formed a new ${F.scope || "goal"}: ${F.goalType}.`, importance: F.scope === "dream" ? 45 : o.goal_assigned, goalId: F.goalId, payload: F, tags: ["goal"] }), W === "goal.completed" && H.push({ entityId: F.entityId, type: i.GOAL_COMPLETED, tick: R.tick, title: `completed goal: ${F.goalType}`, summary: `The entity completed a meaningful goal: ${F.goalType}.`, importance: F.scope === "dream" ? 150 : o.goal_completed, goalId: F.goalId, payload: F, tags: ["goal", "achievement"] }), W.startsWith("event.")) {
        let D = F.actorIds || [];
        for (let v of D) {
          let b = g(W);
          H.push({ entityId: v, type: b.type, tick: R.tick, title: b.title, summary: M(W, F, v), importance: b.importance, participants: D, locationId: F.locationId, eventId: F.eventId, payload: F, tags: b.tags });
        }
      }
      return H.filter((D) => D.entityId);
    }
    function g(O) {
      return { "event.entity.moved": { type: i.MOVED, title: "changed location", importance: o.moved, tags: ["movement"] }, "event.entity.rested": { type: i.RESTED, title: "rested and recovered", importance: o.rested, tags: ["recovery"] }, "event.entity.worked": { type: i.WORKED, title: "worked for resources", importance: o.worked, tags: ["labor"] }, "event.resource.gathered": { type: i.GATHERED, title: "gathered resources", importance: o.gathered, tags: ["resource"] }, "event.resource.transferred": { type: i.RESOURCE_TRANSFERRED, title: "transferred resources", importance: o.resource_transferred, tags: ["resource", "relationship"] }, "event.entity.interacted": { type: i.RELATIONSHIP_CHANGED, title: "formed a social interaction", importance: o.relationship_changed, tags: ["relationship"] }, "event.entity.damaged": { type: i.DAMAGED, title: "suffered conflict", importance: o.damaged, tags: ["conflict"] }, "event.entity.dead": { type: i.DEATH, title: "life ended", importance: o.death, tags: ["death"] } }[O] || { type: i.WORLD_EVENT, title: O.replace("event.", ""), importance: o.world_event, tags: ["world"] };
    }
    function M(O, R, F) {
      return O === "event.entity.moved" ? `Entity ${F} moved from ${R.from || "unknown"} to ${R.to || R.locationId || "unknown"}.` : O === "event.entity.worked" ? `Entity ${F} worked and gained ${R.resource || "resource"}.` : O === "event.resource.transferred" ? `Entity ${F} participated in a resource transfer.` : O === "event.entity.interacted" ? `Entity ${F} participated in a social interaction.` : O === "event.entity.damaged" ? `Entity ${F} was involved in a harmful conflict.` : O === "event.entity.dead" ? `Entity ${F}'s life ended.` : `Entity ${F} participated in ${O}.`;
    }
    function p(O, R) {
      let F = s(O), W = F.lifeEventsByEntity[R] || [], H = [], D = null;
      for (let v of W) {
        let b = m(v);
        (!D || D.key !== b) && (D = { id: `arc_${R}_${H.length + 1}`, entityId: R, key: b, title: T(b), startTick: v.tick, endTick: v.tick, eventIds: [], importance: 0, tags: [] }, H.push(D)), D.endTick = v.tick, D.eventIds.push(v.id), D.importance += v.importance;
        for (let k of v.tags || []) D.tags.includes(k) || D.tags.push(k);
      }
      return F.arcsByEntity[R] = H, H;
    }
    function m(O) {
      return O.tags.includes("origin") ? "origin" : O.tags.includes("goal") && O.importance >= 100 ? "great_ambition" : O.tags.includes("achievement") ? "achievement" : O.tags.includes("conflict") ? "conflict" : O.tags.includes("relationship") ? "relationship" : O.tags.includes("death") ? "ending" : O.stage || "ordinary_life";
    }
    function T(O) {
      return { origin: "Origin", great_ambition: "Great Ambition", achievement: "Achievement", conflict: "Conflict", relationship: "Relationship", ending: "Ending", ordinary_life: "Ordinary Life", youth: "Youth", growth: "Growth", peak: "Peak", decline: "Decline" }[O] || O;
    }
    function A(O, R, F = {}) {
      let W = s(O), H = [...W.lifeEventsByEntity[R] || []], D = [...W.arcsByEntity[R] || []], v = Number(F.minImportance || 0);
      return { entityId: R, events: H.filter((b) => b.importance >= v), arcs: D, summary: S(H, D) };
    }
    function S(O, R) {
      let F = O.reduce((H, D) => H + D.importance, 0), W = O.filter((H) => H.importance >= 80).length;
      return { eventCount: O.length, arcCount: R.length, majorEvents: W, totalImportance: F, firstTick: O[0]?.tick ?? null, lastTick: O[O.length - 1]?.tick ?? null };
    }
    function V(O) {
      if (O == null) return "unknown";
      let R = n.find((F) => O >= F.minAge && O <= F.maxAge);
      return R ? R.id : "unknown";
    }
    function $(O, R, F) {
      O[R] || (O[R] = []), O[R].push(F);
    }
    function N(O) {
      return Math.max(0, Math.min(1e3, Number(O || 0)));
    }
    t.exports = { LIFE_EVENT_TYPES: i, LIFE_STAGES: n, EVENT_IMPORTANCE: o, ensureHistoryState: s, ensureEntityHistory: l, createLifeEvent: a, recordLifeEvent: c, ingestWorldMemory: u, pruneHistory: f, memoryToLifeEvents: y, updateLifeArcs: p, getEntityChronicle: A, summarizeChronicle: S, inferLifeStage: V };
  }), tl = qe((e, t) => {
    "use strict";
    var { RELATION_KEYS: r, createRelationship: i, relationKey: n, clamp: o } = Us(), s = { "entity.interacted": (m) => {
      let T = m.payload.effect || "social", A = Number(m.payload.amount || 1);
      return T === "hostile" ? { affection: -A, trust: -A, fear: A, hatred: A } : T === "help" ? { affection: A, trust: A, debt: A } : T === "trade" ? { trust: A * 0.5, debt: -A * 0.25 } : { affection: A, trust: A * 0.5 };
    }, "resource.transferred": (m) => {
      let T = Number(m.payload.amount || 0);
      return { affection: Math.min(10, T * 0.1), trust: Math.min(8, T * 0.08), debt: Math.min(20, T * 0.15) };
    }, "entity.damaged": (m) => {
      let T = Number(m.payload.amount || 0);
      return { affection: -Math.min(30, T * 0.5), trust: -Math.min(20, T * 0.35), fear: Math.min(40, T * 0.45), hatred: Math.min(45, T * 0.55) };
    } };
    function l(m, T, A) {
      let S = n(T, A);
      return m.relationships[S] || (m.relationships[S] = i()), m.relationships[S];
    }
    function a(m, T, A, S, V) {
      if (!r.includes(S)) throw new Error(`Unknown relationship key ${S}`);
      let $ = l(m, T, A);
      return $[S] = o(V, -100, 100), $[S];
    }
    function c(m, T, A, S = {}, V = {}) {
      let $ = l(m, T, A), N = {};
      for (let [O, R] of Object.entries(S)) {
        if (!r.includes(O)) continue;
        let F = o(Number($[O] || 0) + Number(R || 0), -100, 100);
        $[O] = F, N[O] = F;
      }
      return V.record !== false && p(m, { id: `memory_${m.tick}_${m.memory.length + 1}`, tick: m.tick, type: "relationship.changed", payload: { fromId: T, toId: A, changes: S, applied: N, reason: V.reason || null } }), $;
    }
    function u(m, T) {
      let A = T.actorIds || [];
      if (A.length < 2) return [];
      let [S, V] = A;
      if (!S || !V || S === V) return [];
      let $ = s[T.type];
      if (!$) return [];
      let N = $(T), O = d(N, T), R = c(m, S, V, N, { reason: T.type }), F = c(m, V, S, O, { reason: T.type });
      return [{ fromId: S, toId: V, relationship: R }, { fromId: V, toId: S, relationship: F }];
    }
    function d(m, T) {
      return T.type === "entity.damaged" ? { affection: m.affection, trust: m.trust, fear: m.fear * 0.7, hatred: m.hatred } : m;
    }
    function f(m, T, A) {
      let S = l(m, T, A);
      return { cooperation: S.affection + S.trust + S.loyalty + S.debt * 0.5 - S.fear * 0.3 - S.hatred, hostility: S.hatred + S.fear * 0.5 - S.trust * 0.4, vulnerability: S.trust + S.affection + S.loyalty - S.fear, obligation: S.debt + S.loyalty + S.affection * 0.3 };
    }
    function y(m, T = 0.01) {
      let A = Number(T && typeof T == "object" ? T.rate ?? 0.01 : T);
      if (!Number.isFinite(A) || A < 0) throw new RangeError("Relationship decay rate must be finite and nonnegative");
      for (let S of Object.values(m.relationships || {})) for (let V of r) {
        let $ = Number(S[V] ?? 0);
        if (!Number.isFinite($)) throw new RangeError("Relationship values must be finite");
        S[V] = $ > 0 ? Math.max(0, $ - A) : Math.min(0, $ + A);
      }
    }
    function g(m, T, A, S = 1) {
      for (let V of Object.values(m.entities || {})) {
        if (V.id === T || V.id === A) continue;
        let $ = l(m, V.id, T);
        $.trust + $.affection < 20 || c(m, V.id, A, { trust: S * 0.2, affection: S * 0.2 }, { reason: "relationship.propagated" });
      }
    }
    function M(m) {
      m.relationshipIndexes || (m.relationshipIndexes = { byEntity: {} }), m.relationshipIndexes.byEntity = {};
      for (let T of Object.keys(m.relationships || {})) {
        let [A, S] = T.split("->");
        m.relationshipIndexes.byEntity[A] || (m.relationshipIndexes.byEntity[A] = []), m.relationshipIndexes.byEntity[S] || (m.relationshipIndexes.byEntity[S] = []), m.relationshipIndexes.byEntity[A].push(T), m.relationshipIndexes.byEntity[S].push(T);
      }
    }
    function p(m, T) {
      return m.memory.push(T), m.memory.length > 1e3 && m.memory.shift(), T;
    }
    t.exports = { EVENT_RELATION_EFFECTS: s, getRelationship: l, setRelationshipValue: a, changeRelationship: c, applyEventRelationshipEffects: u, invertRelationshipChanges: d, scoreRelationship: f, decayRelationships: y, propagateRelationship: g, rebuildRelationshipIndexes: M };
  }), ed = qe((e, t) => {
    "use strict";
    var r = { human: { id: "human", name: "Human", category: "mortal", adultAge: 18, elderAge: 60, lifeExpectancy: 78, maxNaturalAge: 115, fertility: 1, birthChanceMultiplier: 1, mortalityMultiplier: 1, traits: { ambition: 50, social: 55, adaptability: 70 }, cultureBias: ["family", "trade", "organization"], compatibleSpecies: ["human"], domestication: { canDomesticate: true, canBeDomesticated: false } }, spirit_beast: { id: "spirit_beast", name: "Spirit Beast", category: "beast", adultAge: 20, elderAge: 180, lifeExpectancy: 260, maxNaturalAge: 500, fertility: 0.35, birthChanceMultiplier: 0.35, mortalityMultiplier: 0.7, traits: { instinct: 80, loyalty: 45, aggression: 45 }, cultureBias: ["territory", "bond"], compatibleSpecies: ["spirit_beast"], domestication: { canDomesticate: false, canBeDomesticated: true } }, demon: { id: "demon", name: "Demon", category: "supernatural", adultAge: 30, elderAge: 400, lifeExpectancy: 800, maxNaturalAge: 1500, fertility: 0.12, birthChanceMultiplier: 0.12, mortalityMultiplier: 0.5, traits: { ambition: 85, aggression: 75, deception: 70 }, cultureBias: ["power", "domination"], compatibleSpecies: ["demon"], domestication: { canDomesticate: true, canBeDomesticated: false } }, dragon: { id: "dragon", name: "Dragon", category: "ancient", adultAge: 300, elderAge: 2500, lifeExpectancy: 5e3, maxNaturalAge: 1e4, fertility: 0.015, birthChanceMultiplier: 0.015, mortalityMultiplier: 0.15, traits: { pride: 95, power: 95, isolation: 75 }, cultureBias: ["territory", "legacy", "domination"], compatibleSpecies: ["dragon"], domestication: { canDomesticate: true, canBeDomesticated: false } } };
    function i(T) {
      return T.species || (T.species = { byId: { ...m(r) }, relations: {}, indexes: { byCategory: {} } }, g(T), y(T)), T.species;
    }
    function n(T, A) {
      if (!A || !A.id) throw new Error("Species requires id");
      let S = i(T);
      return S.byId[A.id] = { id: A.id, name: A.name || A.id, category: A.category || "unknown", adultAge: Number(A.adultAge ?? 18), elderAge: Number(A.elderAge ?? 60), lifeExpectancy: Number(A.lifeExpectancy ?? 80), maxNaturalAge: Number(A.maxNaturalAge ?? 120), fertility: Number(A.fertility ?? 1), birthChanceMultiplier: Number(A.birthChanceMultiplier ?? A.fertility ?? 1), mortalityMultiplier: Number(A.mortalityMultiplier ?? 1), traits: { ...A.traits || {} }, cultureBias: Array.isArray(A.cultureBias) ? [...A.cultureBias] : [], compatibleSpecies: Array.isArray(A.compatibleSpecies) ? [...A.compatibleSpecies] : [A.id], domestication: { canDomesticate: false, canBeDomesticated: false, ...A.domestication || {} }, meta: { ...A.meta || {} } }, g(T), S.byId[A.id];
    }
    function o(T, A = "human") {
      let S = i(T);
      return S.byId[A] || S.byId.human;
    }
    function s(T, A, S = "human", V = {}) {
      let $ = T.entities[A];
      if (!$) throw new Error(`Missing entity ${A}`);
      let N = o(T, S);
      return $.species = N.id, $.meta = { ...$.meta || {}, species: N.id }, $.traits = { ...N.traits || {}, ...$.traits || {} }, $.demographics && ($.demographics.lifeExpectancy = V.lifeExpectancy || N.lifeExpectancy, $.demographics.fertility = V.fertility ?? N.fertility), $;
    }
    function l(T, A) {
      let S = o(T, A.species || A.meta?.species || "human");
      return A.species = S.id, A.meta = { ...A.meta || {}, species: S.id }, A.traits = { ...S.traits || {}, ...A.traits || {} }, A.demographics && (A.demographics.lifeExpectancy = A.demographics.lifeExpectancy || S.lifeExpectancy, A.demographics.fertility = A.demographics.fertility ?? S.fertility), A;
    }
    function a(T, A) {
      let S = o(T, A);
      return { minAdultAge: S.adultAge, elderAge: S.elderAge, defaultLifeExpectancy: S.lifeExpectancy, maxNaturalAge: S.maxNaturalAge, birthChanceMultiplier: S.birthChanceMultiplier, mortalityMultiplier: S.mortalityMultiplier, fertility: S.fertility };
    }
    function c(T, A, S) {
      let V = o(T, A), $ = o(T, S);
      return V.compatibleSpecies.includes($.id) || $.compatibleSpecies.includes(V.id);
    }
    function u(T, A, S, V = {}) {
      let $ = i(T), N = p(A, S);
      return $.relations[N] = { fromSpeciesId: A, toSpeciesId: S, trust: Number(V.trust || 0), fear: Number(V.fear || 0), hostility: Number(V.hostility || 0), dominance: Number(V.dominance || 0), affinity: Number(V.affinity || 0), tags: Array.isArray(V.tags) ? [...V.tags] : [] }, $.relations[N];
    }
    function d(T, A, S) {
      return i(T).relations[p(A, S)] || { fromSpeciesId: A, toSpeciesId: S, trust: 0, fear: 0, hostility: 0, dominance: 0, affinity: 0, tags: [] };
    }
    function f(T, A, S) {
      let V = T.entities[A], $ = T.entities[S];
      if (!V || !$) return null;
      let N = d(T, V.species || "human", $.species || "human"), O = `${A}->${S}`;
      return T.relationships[O] || (T.relationships[O] = { affection: 0, trust: 0, fear: 0, hatred: 0, debt: 0, loyalty: 0 }), T.relationships[O].trust += N.trust + N.affinity * 0.25, T.relationships[O].fear += N.fear, T.relationships[O].hatred += N.hostility, T.relationships[O];
    }
    function y(T) {
      u(T, "human", "spirit_beast", { trust: 5, fear: 10, affinity: 12, tags: ["domestication_possible"] }), u(T, "spirit_beast", "human", { trust: 3, fear: 8, affinity: 10, tags: ["bond_possible"] }), u(T, "human", "demon", { trust: -20, fear: 25, hostility: 18, tags: ["danger"] }), u(T, "demon", "human", { trust: -10, fear: 0, hostility: 20, dominance: 25, tags: ["domination"] }), u(T, "human", "dragon", { trust: -5, fear: 45, hostility: 0, tags: ["awe"] }), u(T, "dragon", "human", { trust: -5, fear: 0, hostility: 0, dominance: 45, tags: ["superiority"] });
    }
    function g(T) {
      let A = i(T);
      A.indexes.byCategory = {};
      for (let S of Object.values(A.byId)) A.indexes.byCategory[S.category] || (A.indexes.byCategory[S.category] = []), A.indexes.byCategory[S.category].push(S.id);
    }
    function M(T) {
      i(T);
      let A = {};
      for (let S of Object.values(T.entities || {})) {
        let V = S.species || S.meta?.species || "human";
        A[V] || (A[V] = { total: 0, alive: 0, dead: 0 }), A[V].total += 1, S.status === "alive" && (A[V].alive += 1), S.status === "dead" && (A[V].dead += 1);
      }
      return A;
    }
    function p(T, A) {
      return `${T}->${A}`;
    }
    function m(T) {
      let A = {};
      for (let [S, V] of Object.entries(T)) A[S] = { ...V, traits: { ...V.traits || {} }, cultureBias: [...V.cultureBias || []], compatibleSpecies: [...V.compatibleSpecies || []], domestication: { ...V.domestication || {} } };
      return A;
    }
    t.exports = { DEFAULT_SPECIES: r, ensureSpeciesState: i, registerSpecies: n, getSpecies: o, assignSpecies: s, applySpeciesDefaultsToEntity: l, getSpeciesPopulationOptions: a, areSpeciesCompatible: c, setSpeciesRelation: u, getSpeciesRelation: d, applySpeciesRelationshipBias: f, getSpeciesStats: M, rebuildSpeciesIndexes: g };
  }), Bn = qe((e, t) => {
    "use strict";
    var r = "default";
    function i(O) {
      if (!O || typeof O != "object") throw new Error("ensureRandomState requires world");
      let R = o(O.seed ?? 1);
      (!O.random || typeof O.random != "object") && (O.random = n(R));
      let F = O.random;
      if (F.version !== 1) throw new Error(`Unsupported random state version ${F.version}`);
      return Number.isInteger(F.baseSeed) || (F.baseSeed = R), F.baseSeed >>>= 0, (!F.streams || typeof F.streams != "object") && (F.streams = {}), (!F.clock || typeof F.clock != "object") && (F.clock = { epochMs: $(F.baseSeed), sequence: 0 }), Number.isFinite(F.clock.epochMs) || (F.clock.epochMs = $(F.baseSeed)), (!Number.isInteger(F.clock.sequence) || F.clock.sequence < 0) && (F.clock.sequence = 0), (!Number.isInteger(F.draws) || F.draws < 0) && (F.draws = 0), F;
    }
    function n(O = 1) {
      let R = o(O);
      return { version: 1, algorithm: "xorshift32", baseSeed: R, draws: 0, streams: {}, clock: { epochMs: $(R), sequence: 0 } };
    }
    function o(O) {
      if (typeof O == "number" && Number.isFinite(O)) return Math.trunc(O) >>> 0 || 1831565813;
      let R = typeof O == "string" ? O : N(O);
      return S(R || "1") || 1831565813;
    }
    function s(O, R = r) {
      let F = i(O), W = A(F, R), H = W.state >>> 0;
      return H ^= H << 13, H ^= H >>> 17, H ^= H << 5, H >>>= 0, H === 0 && (H = 1831565813), W.state = H, W.draws += 1, F.draws += 1, H;
    }
    function l(O, R = r) {
      return s(O, R) / 4294967296;
    }
    function a(O, R, F, W = r) {
      let H = Math.ceil(Number(R)), D = Math.floor(Number(F));
      if (!Number.isFinite(H) || !Number.isFinite(D)) throw new Error("randomInt requires finite bounds");
      D < H && ([H, D] = [D, H]);
      let v = D - H + 1;
      if (v <= 0 || v > 4294967296) throw new Error("randomInt range is unsupported");
      return H + Math.floor(l(O, W) * v);
    }
    function c(O, R, F = r) {
      let W = Math.max(0, Math.min(1, Number(R || 0)));
      return W <= 0 ? false : W >= 1 ? true : l(O, F) < W;
    }
    function u(O, R, F = r) {
      return !Array.isArray(R) || R.length === 0 ? null : R[a(O, 0, R.length - 1, F)];
    }
    function d(O, R, F = r) {
      let W = (R || []).map((v) => Array.isArray(v) ? { value: v[0], weight: Number(v[1] || 0) } : { value: v?.value, weight: Number(v?.weight || 0) }).filter((v) => Number.isFinite(v.weight) && v.weight > 0);
      if (!W.length) return null;
      let H = W.reduce((v, b) => v + b.weight, 0), D = l(O, F) * H;
      for (let v of W) if (D -= v.weight, D < 0) return v.value;
      return W[W.length - 1].value;
    }
    function f(O, R, F = r) {
      let W = Array.isArray(R) ? [...R] : [];
      for (let H = W.length - 1; H > 0; H -= 1) {
        let D = a(O, 0, H, F);
        [W[H], W[D]] = [W[D], W[H]];
      }
      return W;
    }
    function y(O, R = "clock") {
      let F = i(O), W = Math.max(0, Number(O.tick || 0)), H = F.clock.sequence++, D = S(String(R || "clock")) % 1e3;
      return Number(F.clock.epochMs) + W * 1e5 + D * 100 + H;
    }
    function g(O, R, F) {
      if (typeof F != "function") throw new Error("withDeterministicGlobals requires callback");
      let W = `compat:${String(R || r)}`, H = Math.random, D = Date.now;
      Math.random = () => l(O, W), Date.now = () => y(O, W);
      try {
        let v = F();
        if (v && typeof v.then == "function") throw new Error("Deterministic global scope only supports synchronous callbacks");
        return v;
      } finally {
        Math.random = H, Date.now = D;
      }
    }
    function M(O, R = r) {
      let F = String(R || r), W = (H) => H ? `${F}:${H}` : F;
      return { uint32: (H) => s(O, W(H)), float: (H) => l(O, W(H)), int: (H, D, v) => a(O, H, D, W(v)), chance: (H, D) => c(O, H, W(D)), pick: (H, D) => u(O, H, W(D)), weightedPick: (H, D) => d(O, H, W(D)), shuffle: (H, D) => f(O, H, W(D)), now: (H) => y(O, W(H)) };
    }
    function p(O) {
      return JSON.parse(JSON.stringify(i(O)));
    }
    function m(O, R) {
      if (!R || R.version !== 1) throw new Error("Invalid random state snapshot");
      return O.random = JSON.parse(JSON.stringify(R)), i(O);
    }
    function T(O) {
      let R = i(O);
      return { version: R.version, algorithm: R.algorithm, baseSeed: R.baseSeed, draws: R.draws, streams: Object.entries(R.streams).map(([F, W]) => ({ id: F, draws: Number(W.draws || 0), state: W.state >>> 0 })).sort((F, W) => F.id.localeCompare(W.id)), clockSequence: R.clock.sequence };
    }
    function A(O, R) {
      let F = String(R || r);
      if (!O.streams[F]) {
        let H = V((O.baseSeed ^ S(F)) >>> 0) || 1831565813;
        O.streams[F] = { state: H >>> 0, draws: 0 };
      }
      let W = O.streams[F];
      return Number.isInteger(W.state) || (W.state = 1831565813), W.state >>>= 0, W.state === 0 && (W.state = 1831565813), (!Number.isInteger(W.draws) || W.draws < 0) && (W.draws = 0), W;
    }
    function S(O) {
      let R = 2166136261, F = String(O || "");
      for (let W = 0; W < F.length; W += 1) R ^= F.charCodeAt(W), R = Math.imul(R, 16777619);
      return R >>> 0;
    }
    function V(O) {
      let R = O >>> 0;
      return R ^= R >>> 16, R = Math.imul(R, 2146121005), R ^= R >>> 15, R = Math.imul(R, 2221713035), R ^= R >>> 16, R >>> 0;
    }
    function $(O) {
      return 17e11 + O % 1e9;
    }
    function N(O) {
      return O == null ? "1" : typeof O != "object" ? String(O) : Array.isArray(O) ? `[${O.map(N).join(",")}]` : `{${Object.keys(O).sort().map((R) => `${R}:${N(O[R])}`).join(",")}}`;
    }
    t.exports = { RANDOM_STATE_VERSION: 1, DEFAULT_RANDOM_STREAM: r, createRandomState: n, ensureRandomState: i, normalizeSeed: o, nextRandomUint32: s, randomFloat: l, randomInt: a, randomChance: c, randomPick: u, randomWeightedPick: d, shuffleDeterministic: f, deterministicNow: y, withDeterministicGlobals: g, createRandomContext: M, snapshotRandomState: p, restoreRandomState: m, getRandomSummary: T, hashString32: S };
  }), cp = qe((e, t) => {
    "use strict";
    var { createEntity: r, clamp: i } = Us(), { recordLifeEvent: n, LIFE_EVENT_TYPES: o } = Qi(), { getRelationship: s, scoreRelationship: l } = tl(), { areSpeciesCompatible: a, getSpeciesPopulationOptions: c, applySpeciesDefaultsToEntity: u } = ed(), { randomChance: d } = Bn(), { nextWorldId: f } = Et(), { emitEvent: y } = hn(), g = { ticksPerYear: 720, defaultLifeExpectancy: 72, minAdultAge: 18, elderAge: 60, maxNaturalAge: 110, baseBirthChance: 0.015, baseMortalityChance: 2e-3, childMortalityMultiplier: 1.8, elderMortalityMultiplier: 4, environmentMortalityWeight: 1, environmentBirthWeight: 1 }, M = { CHILD: "child", YOUTH: "youth", ADULT: "adult", ELDER: "elder" };
    function p(P) {
      P.population || (P.population = { options: { ...g }, births: 0, deaths: 0, lastProcessedTick: null, environment: v(), indexes: { byAgeGroup: {}, byGeneration: {} } }), P.population.options || (P.population.options = { ...g }), P.population.environment || (P.population.environment = v()), (!P.population.indexes || typeof P.population.indexes != "object") && (P.population.indexes = {});
      for (let C of ["byAgeGroup", "byGeneration"]) (!P.population.indexes[C] || typeof P.population.indexes[C] != "object") && (P.population.indexes[C] = {});
      return Number.isFinite(P.population.births) || (P.population.births = 0), Number.isFinite(P.population.deaths) || (P.population.deaths = 0), P.population;
    }
    function m(P, C, I = {}) {
      u(C, P);
      let L = c(C, P.species || "human");
      P.demographics || (P.demographics = { birthTick: I.birthTick ?? null, deathTick: I.deathTick ?? null, age: I.age ?? 0, ageGroup: I.ageGroup || M.CHILD, sex: I.sex || _(P.id), generation: I.generation ?? 1, fatherId: I.fatherId || null, motherId: I.motherId || null, childrenIds: Array.isArray(I.childrenIds) ? [...I.childrenIds] : [], fertility: I.fertility ?? L.fertility ?? 1, lifeExpectancy: I.lifeExpectancy || L.defaultLifeExpectancy || g.defaultLifeExpectancy, familyId: I.familyId || P.familyId || null });
      let z = P.demographics;
      if (z.birthTick === null || z.birthTick === void 0) {
        let G = Number(z.age ?? I.age ?? 0), J = Number(C.population?.options?.ticksPerYear ?? g.ticksPerYear);
        if (!Number.isFinite(G) || G < 0 || !Number.isFinite(J) || J <= 0) throw new Error("Population age and calendar must be finite non-negative age and positive ticks per year");
        let X = C.tick - Math.floor(G * J);
        if (!Number.isSafeInteger(X)) throw new Error("Population birthday exceeds safe tick range");
        z.birthTick = X;
      }
      return z.sex || (z.sex = I.sex || _(P.id)), Array.isArray(z.childrenIds) || (z.childrenIds = []), P.demographics.age = V(C, P), P.demographics.ageGroup = N(P.demographics.age, Y(C, P)), P.demographics;
    }
    function T(P, C = {}) {
      let I = { ...g, ...C || {} };
      $(I);
      let L = p(P);
      L.options = I;
      for (let z of Object.values(P.entities)) m(z, P, z.demographics || {});
      return U(P), L;
    }
    function A(P, C = {}) {
      let I = p(P), L = { ...I.options, ...C || {} };
      $(L), I.options = L;
      let z = [], G = [], J = {};
      for (let de of Object.values(P.entities)) de.status === "alive" && (m(de, P), S(P, de), J[de.id] = H(P, de, Y(P, de)), R(P, de, Y(P, de), J[de.id]) && G.push(F(P, de, J[de.id])));
      let X = Object.values(P.entities).filter((de) => de.status === "alive" && O(de, Y(P, de)));
      for (let de of X) {
        let ce = J[de.id] || H(P, de, Y(P, de));
        if (!W(P, de, Y(P, de), ce)) continue;
        let re = x(P, de, X);
        re && z.push(j(P, de, re, C.childFactory || {}));
      }
      let le = D(P, J);
      return I.environment = le, I.births += z.length, I.deaths += G.length, I.lastProcessedTick = P.tick, U(P), { births: z, deaths: G, environment: le, stats: q(P) };
    }
    function S(P, C) {
      let I = m(C, P);
      return I.age = V(P, C), I.ageGroup = N(I.age, Y(P, C)), I.age;
    }
    function V(P, C) {
      let I = P.population?.options || g, L = C.demographics?.birthTick ?? P.tick;
      return Math.max(0, Math.floor((P.tick - L) / I.ticksPerYear));
    }
    function $(P) {
      if (!Number.isFinite(P.ticksPerYear) || P.ticksPerYear <= 0) throw new Error("Population ticksPerYear must be a positive finite number");
    }
    function N(P, C = g) {
      return P < 13 ? M.CHILD : P < C.minAdultAge ? M.YOUTH : P < C.elderAge ? M.ADULT : M.ELDER;
    }
    function O(P, C = g) {
      let I = P.demographics?.age || 0;
      return P.status === "alive" && I >= C.minAdultAge && I < C.elderAge;
    }
    function R(P, C, I, L = null) {
      if (C.meta?.manualControl || C.meta?.anchor) return false;
      let z = C.demographics?.age || 0, G = C.demographics?.lifeExpectancy || I.defaultLifeExpectancy, J = L || H(P, C, I), X = I.baseMortalityChance * (I.mortalityMultiplier || 1);
      return z < 5 && (X *= I.childMortalityMultiplier), z >= I.elderAge && (X *= I.elderMortalityMultiplier + (z - I.elderAge) * 0.15), z > G && (X += (z - G) * 0.015), z > I.maxNaturalAge && (X = 1), X = X * J.mortalityMultiplier + J.mortalityBonus, d(P, i(X, 0, 1), `population.mortality:${C.id}`);
    }
    function F(P, C, I = null) {
      return C.status = "dead", C.demographics.deathTick = P.tick, n(P, { entityId: C.id, type: o.DEATH, title: "natural death", summary: `${C.name || C.id} died naturally at age ${C.demographics.age}.`, importance: 180, locationId: C.locationId, tags: ["death", "population"], payload: { age: C.demographics.age, reason: "natural", pressure: I } }), y(P, { type: "population.death", tick: P.tick, actorIds: [C.id], locationId: C.locationId, payload: { reason: "natural", age: C.demographics.age, pressure: I }, tags: ["population", "death"] }), C;
    }
    function W(P, C, I, L = null) {
      let z = i(C.demographics?.fertility ?? I.fertility ?? 1, 0, 3), G = C.demographics?.age || 0, J = L || H(P, C, I), X = I.baseBirthChance * z * (I.birthChanceMultiplier || 1);
      return (G < I.minAdultAge || G > 45) && (X *= 0.2), G >= 25 && G <= 35 && (X *= 1.4), X *= J.birthMultiplier, d(P, i(X, 0, 0.2), `population.birth:${C.id}`);
    }
    function H(P, C, I = g) {
      let L = C.locationId, z = P.locations?.[L] || {}, G = P.natural?.weather?.byLocation?.[L] || { type: "clear", severity: 0 }, J = P.ecology?.habitats?.byLocation?.[L] || null, X = C.species || C.meta?.species || "human", le = P.ecology?.populations?.byKey?.[`${L}:${X}`] || null, de = z.resources || {}, ce = b(G.type, G.severity), re = k(P, L), ee = h(de), ie = i(Number(le?.diseaseLoad || 0), 0, 1), oe = i(Math.max(0, Number(le?.pressure || 0) - 1), 0, 2) / 2, ge = J ? i(1 - Number(J.suitability?.[X] ?? 0.5), 0, 1) * 0.35 : 0.1, we = le ? i(Number(le.health ?? 0.75), 0, 1) : 0.75, xe = Number(I.environmentMortalityWeight ?? 1), Ne = Number(I.environmentBirthWeight ?? 1), Ce = i(ce * 0.18 + re * 0.25 + ee * 0.2 + ie * 0.18 + oe * 0.12 + ge * 0.07, 0, 1), ye = i(1 + Ce * 4 * xe + (1 - we) * 0.35, 0.25, 8), be = i((re * 0.02 + ie * 0.012 + ee * 0.01) * xe, 0, 0.12), te = i((1 - Ce * 0.85 * Ne) * (0.75 + we * 0.35), 0.05, 1.5);
      return { locationId: L, speciesId: X, weatherRisk: Z(ce, 3), disasterRisk: Z(re, 3), resourceRisk: Z(ee, 3), diseaseRisk: Z(ie, 3), overcrowdingRisk: Z(oe, 3), habitatRisk: Z(ge, 3), ecologyHealth: Z(we, 3), totalRisk: Z(Ce, 3), mortalityMultiplier: Z(ye, 3), mortalityBonus: Z(be, 4), birthMultiplier: Z(te, 3) };
    }
    function D(P, C) {
      let I = Object.values(C || {});
      if (!I.length) return v(P.tick);
      let L = I.filter((G) => G.totalRisk >= 0.5 || G.mortalityMultiplier >= 2).length, z = {};
      for (let G of I) {
        z[G.locationId] || (z[G.locationId] = { entities: 0, totalRisk: 0, mortalityMultiplier: 0, birthMultiplier: 0 });
        let J = z[G.locationId];
        J.entities += 1, J.totalRisk += G.totalRisk, J.mortalityMultiplier += G.mortalityMultiplier, J.birthMultiplier += G.birthMultiplier;
      }
      for (let G of Object.values(z)) G.averageRisk = Z(G.totalRisk / G.entities, 3), G.averageMortalityMultiplier = Z(G.mortalityMultiplier / G.entities, 3), G.averageBirthMultiplier = Z(G.birthMultiplier / G.entities, 3), delete G.totalRisk, delete G.mortalityMultiplier, delete G.birthMultiplier;
      return { tick: Number(P.tick || 0), entities: I.length, highRisk: L, averageRisk: Z(K(I.map((G) => G.totalRisk)), 3), averageMortalityMultiplier: Z(K(I.map((G) => G.mortalityMultiplier)), 3), averageBirthMultiplier: Z(K(I.map((G) => G.birthMultiplier)), 3), byLocation: z };
    }
    function v(P = null) {
      return { tick: P, entities: 0, highRisk: 0, averageRisk: 0, averageMortalityMultiplier: 1, averageBirthMultiplier: 1, byLocation: {} };
    }
    function b(P, C) {
      let I = { clear: 0, cloudy: 0.02, rain: 0.06, storm: 0.6, snow: 0.25, drought: 0.55, heatwave: 0.5, cold_snap: 0.45 }[P] || 0.05;
      return i(I + Number(C || 0) * 0.35, 0, 1);
    }
    function k(P, C) {
      return i(Object.values(P.natural?.disasters?.active || {}).filter((I) => I.locationId === C).reduce((I, L) => I + Number(L.severity || 0) * 0.65, 0), 0, 1);
    }
    function h(P = {}) {
      let C = Number(P.food || 0), I = Number(P.water || 0), L = C <= 0 ? 1 : C < 20 ? 0.65 : C < 60 ? 0.25 : 0, z = I <= 0 ? 1 : I < 20 ? 0.75 : I < 60 ? 0.3 : 0;
      return i(L * 0.55 + z * 0.45, 0, 1);
    }
    function x(P, C, I) {
      let L = I.filter((G) => G.id === C.id || G.locationId !== C.locationId || G.demographics?.sex === C.demographics?.sex ? false : a(P, C.species || "human", G.species || "human"));
      if (!L.length) return null;
      L.sort((G, J) => E(P, C.id, J.id) - E(P, C.id, G.id) || String(G.id).localeCompare(String(J.id)));
      let z = L[0];
      return E(P, C.id, z.id) >= -20 ? z : null;
    }
    function E(P, C, I) {
      s(P, C, I);
      let L = l(P, C, I);
      return L.cooperation - L.hostility;
    }
    function j(P, C, I, L = {}) {
      let z = Math.max(C.demographics?.generation || 1, I.demographics?.generation || 1) + 1, G = C.demographics?.familyId || I.demographics?.familyId || null, J = L.species || C.species || I.species || "human", X = r({ id: L.id || f(P, "entity", "population.child"), name: L.name || `Child ${P.tick}`, type: L.type || "agent", locationId: L.locationId || C.locationId || I.locationId, factionId: L.factionId || C.factionId || I.factionId || null, traits: w(C, I, L.traits || {}), stats: L.stats || { health: 40, maxHealth: 40, energy: 60, maxEnergy: 60, power: 1, defense: 1, speed: 5, intelligence: 5, social: 5 }, resources: L.resources || {}, meta: { ...L.meta || {}, age: 0, species: J } });
      return X.species = J, u(P, X), X.demographics = { birthTick: P.tick, deathTick: null, age: 0, ageGroup: M.CHILD, sex: L.sex || _(X.id), generation: z, fatherId: C.demographics?.sex === "male" ? C.id : I.id, motherId: C.demographics?.sex === "female" ? C.id : I.id, childrenIds: [], fertility: L.fertility ?? Q(C.demographics?.fertility || 1, I.demographics?.fertility || 1), lifeExpectancy: L.lifeExpectancy || Q(C.demographics?.lifeExpectancy || 72, I.demographics?.lifeExpectancy || 72), familyId: G }, P.entities[X.id] = X, C.demographics.childrenIds.push(X.id), I.demographics.childrenIds.push(X.id), n(P, { entityId: X.id, type: o.BIRTH, title: "born into the world", summary: `${X.name} was born as generation ${z}.`, importance: 100, participants: [X.id, C.id, I.id], locationId: X.locationId, tags: ["birth", "population"], payload: { fatherId: X.demographics.fatherId, motherId: X.demographics.motherId, generation: z, familyId: G, species: J } }), y(P, { type: "population.birth", tick: P.tick, actorIds: [X.id, C.id, I.id], locationId: X.locationId, payload: { childId: X.id, parentIds: [C.id, I.id], generation: z, familyId: G, species: J }, tags: ["population", "birth"] }), X;
    }
    function w(P, C, I = {}) {
      let L = { ...I }, z = /* @__PURE__ */ new Set([...Object.keys(P.traits || {}), ...Object.keys(C.traits || {})]);
      for (let G of z) {
        let J = Number(P.traits?.[G]), X = Number(C.traits?.[G]);
        Number.isFinite(J) && Number.isFinite(X) && (L[G] = Math.round(Q(J, X)));
      }
      return L;
    }
    function Y(P, C) {
      let I = P.population?.options || g, L = c(P, C.species || C.meta?.species || "human");
      return { ...I, ...L };
    }
    function U(P) {
      let C = p(P);
      C.indexes.byAgeGroup = {}, C.indexes.byGeneration = {};
      for (let I of Object.values(P.entities)) m(I, P), B(C.indexes.byAgeGroup, I.demographics.ageGroup, I.id), B(C.indexes.byGeneration, String(I.demographics.generation), I.id);
    }
    function q(P) {
      p(P);
      let C = Object.values(P.entities), I = C.filter((G) => G.status === "alive"), L = C.filter((G) => G.status === "dead"), z = {};
      for (let G of I) {
        let J = G.demographics?.ageGroup || "unknown";
        z[J] = (z[J] || 0) + 1;
      }
      return { total: C.length, alive: I.length, dead: L.length, births: P.population.births, deaths: P.population.deaths, byAgeGroup: z, generations: Object.keys(P.population.indexes.byGeneration).length, environment: P.population.environment || v() };
    }
    function B(P, C, I) {
      P[C] || (P[C] = []), P[C].includes(I) || P[C].push(I);
    }
    function _(P) {
      return String(P).split("").reduce((C, I) => C + I.charCodeAt(0), 0) % 2 === 0 ? "female" : "male";
    }
    function Q(P, C) {
      return (Number(P || 0) + Number(C || 0)) / 2;
    }
    function K(P) {
      let C = (P || []).filter(Number.isFinite);
      return C.length ? C.reduce((I, L) => I + L, 0) / C.length : 0;
    }
    function Z(P, C = 3) {
      let I = 10 ** C;
      return Math.round(Number(P || 0) * I) / I;
    }
    t.exports = { DEFAULT_POPULATION_OPTIONS: g, AGE_GROUPS: M, ensurePopulationState: p, ensureDemographics: m, initializePopulation: T, processPopulationTick: A, updateAge: S, calculateAge: V, getAgeGroup: N, isAdult: O, createChild: j, markNaturalDeath: F, calculatePopulationEnvironmentalPressure: H, summarizePopulationEnvironment: D, rebuildPopulationIndexes: U, getPopulationStats: q };
  }), Rv = qe((e, t) => {
    "use strict";
    var { recordLifeEvent: r, LIFE_EVENT_TYPES: i } = Qi();
    function n(l, { check: a, integer: c, record: u, quantities: d }) {
      let f = l.rules.care;
      if (f !== void 0) {
        a(u(f) && (f.rations !== void 0 || f.treatment !== void 0), "invalid_care");
        for (let [y, g] of [[f.rations, "damage"], [f.treatment, "heal"]]) y !== void 0 && (a(u(y) && c(y.every, 1) && c(y[g], 1), "invalid_care"), d(y.cost, true));
      }
    }
    function o(l, a, c, u) {
      let d = Math.min(a.stats.health, c);
      if (a.stats.health -= d, u(l, { type: "colony.shortage", actorIds: [a.id], locationId: a.locationId, payload: { amount: d, health: a.stats.health, text: "口粮不足" } }), a.stats.health > 0) return;
      a.status = "dead", (a.demographics ||= {}).deathTick = l.tick, cp().ensurePopulationState(l).deaths++, l.simulation?.counters && l.simulation.counters.deaths++;
      let f = { reason: "shortage", age: a.demographics.age ?? null }, y = ["population", "death"], g = u(l, { type: "population.death", actorIds: [a.id], locationId: a.locationId, payload: f, tags: y });
      r(l, { type: i.DEATH, entityId: a.id, eventId: g.id, age: f.age, title: "口粮耗尽", locationId: a.locationId, payload: f, tags: y });
    }
    function s(l, a, c, u, d) {
      let f = /* @__PURE__ */ new Set(), { rations: y, treatment: g } = c.rules.care || {}, M = y && l.tick % y.every === 0, p = g && l.tick % g.every === 0;
      if (!M && !p) return f;
      let m = l.locations[a].resources, T = [];
      for (let S of c.residents) {
        let V = l.entities[S];
        if (!(V.locationId !== a || V.status !== "alive" || V.stats.health <= 0)) {
          if (M && !d(m, y.cost, -1)) {
            o(l, V, y.damage, u);
            continue;
          }
          p && V.stats.health < V.stats.maxHealth && T.push(V);
        }
      }
      let A = (S) => S.stats.health / S.stats.maxHealth;
      T.sort((S, V) => A(S) - A(V));
      for (let S of T) {
        if (!d(m, g.cost, -1)) break;
        let V = S.stats.health;
        S.stats.health = Math.min(S.stats.maxHealth, V + g.heal), f.add(S.id), u(l, { type: "colony.treated", actorIds: [S.id], locationId: a, payload: { amount: S.stats.health - V, health: S.stats.health, text: "接受治疗" } });
      }
      return f;
    }
    t.exports = { validateCare: n, stepCare: s };
  }), jv = qe((e, t) => {
    "use strict";
    var r = /* @__PURE__ */ new Set(["generation", "nightGeneration", "demand", "capacity", "priority"]), i = () => true, n = (u, d) => u.id < d.id ? -1 : u.id > d.id ? 1 : 0;
    function o(u, { check: d, integer: f, key: y, record: g, list: M }) {
      for (let { power: A } of Object.values(u.rules.buildings)) if (A !== void 0) {
        d(g(A), "invalid_power_rule");
        for (let [S, V] of Object.entries(A)) d(r.has(S) && f(V, 0, S === "priority" ? 255 : 4294967295), "invalid_power_rule");
      }
      let p = u.power;
      if (p === void 0) return;
      let m = s(u);
      d(m.size && g(p) && g(p.charge) && M(p.powered, m.size), "invalid_power_state");
      for (let [A, S] of Object.entries(p.charge)) {
        let V = m.get(A)?.capacity;
        d(y(A) && V > 0 && f(S, 0, V), "invalid_charge");
      }
      let T = /* @__PURE__ */ new Set();
      for (let A of p.powered) d(y(A) && m.get(A)?.demand > 0 && !T.has(A), "invalid_powered"), T.add(A);
    }
    function s(u) {
      let d = /* @__PURE__ */ new Map();
      for (let { id: f, kind: y } of u.buildings) {
        let g = u.rules.buildings[y]?.power;
        g && d.set(f, g);
      }
      return d;
    }
    function l(u) {
      if (u.power === void 0) return;
      let d = s(u);
      if (!d.size) {
        delete u.power;
        return;
      }
      let { charge: f, powered: y } = u.power;
      for (let g of Object.keys(f)) {
        let M = d.get(g)?.capacity;
        M ? f[g] = Math.min(M, f[g]) : delete f[g];
      }
      u.power.powered = y.filter((g) => d.get(g)?.demand > 0);
    }
    function a(u, d, f, y) {
      let g = 0, M = 0, p = [], m = [];
      for (let A of u) {
        let S = A.rule;
        g += (d ? S.nightGeneration ?? S.generation : S.generation) ?? 0, S.capacity && (p.push(A), M += f[A.id]), S.demand && m.push(A);
      }
      m.sort((A, S) => (A.rule.priority ?? 128) - (S.rule.priority ?? 128) || n(A, S));
      let T = g;
      for (let A of m) A.rule.demand > T + M || (T -= A.rule.demand, y.add(A.id));
      p.sort(n);
      for (let { id: A, rule: S } of p) {
        if (!T) break;
        let V = Math.max(-f[A], Math.min(T, S.capacity - f[A]));
        f[A] += V, T -= V;
      }
    }
    function c(u, d, f, y) {
      let { width: g, height: M, rules: p } = f, m = [], T = {}, A = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Set(), V;
      for (let $ of f.buildings) {
        let N = p.buildings[$.kind].power;
        if (!N) continue;
        V ||= new Array(g * M);
        let O = { id: $.id, rule: N, footprint: y($, g, M), seen: false };
        for (let R of O.footprint) V[R] = O;
        N.capacity && (T[O.id] = f.power?.charge[O.id] ?? 0), N.demand && A.add(O.id), m.push(O);
      }
      if (!m.length) return i;
      for (let $ of m) {
        let N = function(R) {
          !R || R.seen || (R.seen = true, O.push(R));
        };
        if ($.seen) continue;
        let O = [$];
        $.seen = true;
        for (let R = 0; R < O.length; R++) for (let F of O[R].footprint) F % g && N(V[F - 1]), F % g !== g - 1 && N(V[F + 1]), N(V[F - g]), N(V[F + g]);
        a(O, u.calendar.phase === "night", T, S);
      }
      return f.power = { charge: T, powered: [...S].sort() }, ($) => !A.has($) || S.has($);
    }
    t.exports = { validatePower: o, stepPower: c, prunePower: l };
  }), W3 = qe((e, t) => {
    "use strict";
    var { createWorld: r, registerLocation: i, registerEntity: n } = hn(), { api: o } = td(), s = "tide-colony-template/1", l = /* @__PURE__ */ new Set(["_cacheSet", "_consumedSet", "_seenSet"]), a = (m) => typeof m == "string" && /^[\w.:-]{1,80}$/.test(m) && !(m in Object.prototype) && !l.has(m), c = (m) => JSON.parse(JSON.stringify(m));
    function u(m) {
      if (!m) throw Error("invalid_colony_template");
    }
    function d(m, T) {
      return u(m && typeof m == "object" && !Array.isArray(m)), Object.fromEntries(T.filter((A) => Object.hasOwn(m, A)).map((A) => [A, m[A]]));
    }
    var f = (m, T) => (u(m && typeof m == "object" && !Array.isArray(m)), Object.fromEntries(Object.entries(m).map(([A, S]) => [A, T(S)])));
    function y(m) {
      let T = d(m, ["width", "height", "terrain", "blocked"]), A = ["kind", "x", "y", "w", "h", "rotation"], S = new Set(m.buildings.map((N) => N.id)), V = 0;
      T.buildings = m.buildings.map((N) => {
        let O = d(N, ["id", ...A]);
        if (O.id.startsWith("built:")) {
          do
            O.id = "layout:" + V++;
          while (S.has(O.id));
          S.add(O.id);
        }
        return O;
      }), T.obstacles = (m.obstacles ?? []).map((N) => d(N, [...A, "blueprint"])), T.bills = (m.bills ?? []).map((N) => d(N, ["recipe", "resource", "target", "priority"])), T.plots = (m.plots ?? []).map((N) => d(N, ["cell", "crop", "light", "temperature"]));
      let $ = m.rules;
      if (T.rules = { buildings: f($.buildings, (N) => {
        let O = d(N, ["w", "h", "terrain", "cost", "work"]);
        return N.power !== void 0 && (O.power = d(N.power, ["generation", "nightGeneration", "demand", "capacity", "priority"])), O;
      }), recipes: f($.recipes, (N) => d(N, ["station", "cost", "work", "output"])) }, $.crops !== void 0 && (T.rules.crops = f($.crops, (N) => d(N, ["work", "cost", "output", "terrain", "seasons", "light", "temperature"]))), $.care !== void 0) {
        let { rations: N, treatment: O } = $.care;
        T.rules.care = {}, N !== void 0 && (T.rules.care.rations = d(N, ["every", "cost", "damage"])), O !== void 0 && (T.rules.care.treatment = d(O, ["every", "cost", "heal"]));
      }
      return T;
    }
    function g(m, T) {
      let { id: A, name: S, health: V, maxHealth: $, position: N } = m;
      u(a(A) && typeof S == "string" && S.trim() && Number.isFinite(V) && V > 0 && Number.isFinite($) && V <= $);
      let O = { id: A, name: S, health: V, maxHealth: $ };
      if (N !== void 0) {
        let { x: R, y: F } = N;
        u(Number.isFinite(R) && R >= 0 && R < T.width && Number.isFinite(F) && F >= 0 && F < T.height), O.position = { x: R, y: F };
      }
      return O;
    }
    function M(m, T) {
      o.validate(m);
      let A = o.inspect(m, T), { resources: S } = A, V = { locations: { [T]: { resources: S } }, colonies: { [T]: A } };
      for (let O of [...A.jobs]) o.cancel(V, T, O.seq);
      let $ = y(A), N = [];
      for (let O of A.residents) {
        let R = m.entities[O];
        R.locationId !== T || R.status !== "alive" || R.stats.health <= 0 || N.push(g({ id: R.id, name: R.name, health: R.stats.health, maxHealth: R.stats.maxHealth, position: R.meta.position }, $));
      }
      return { format: s, layout: $, resources: S, people: N };
    }
    function p(m, { id: T, seed: A, locationId: S }) {
      u(m?.format === s && a(T) && a(S) && Number.isInteger(A) && A >= 0 && A <= 4294967295 && Array.isArray(m.people) && m.people.length <= 4096);
      let { layout: V, resources: $, people: N } = c(m);
      u(V && !["sequence", "jobs", "residents", "power"].some((F) => Object.hasOwn(V, F)) && $ && typeof $ == "object" && !Array.isArray($)), u(Array.isArray(V.buildings ?? []) && Array.isArray(V.plots ?? [])), u(!(V.plots ?? []).some((F) => F.progress !== void 0)), u(!(V.buildings ?? []).some((F) => F.id?.startsWith("built:")));
      let O = r({ id: T, seed: A });
      i(O, { id: S, resources: $ });
      let R = [];
      for (let F of N) {
        let W = g(F, V);
        u(!Object.hasOwn(O.entities, W.id)), n(O, { id: W.id, name: W.name, locationId: S, stats: { health: W.health, maxHealth: W.maxHealth }, meta: { manualControl: true, ...W.position ? { position: W.position } : {} } }), R.push(W.id);
      }
      return o.install(O, S, { ...y({ buildings: [], ...V }), residents: R }), O;
    }
    t.exports = { exportTemplate: M, createFromTemplate: p };
  }), _v = qe((e, t) => {
    "use strict";
    var { createWorld: r, registerLocation: i, registerEntity: n } = hn(), { cells: o, install: s } = td();
    function l(p, m) {
      if (!p) throw Error("invalid_camp_" + m);
    }
    var a = (p) => p !== null && typeof p == "object" && [null, Object.prototype].includes(Object.getPrototypeOf(p)), c = /* @__PURE__ */ new Set(["_cacheSet", "_consumedSet", "_seenSet"]), u = (p) => typeof p == "string" && /^[\w.:-]{1,80}$/.test(p) && !(p in Object.prototype) && !c.has(p), d = (p, m) => Number.isInteger(p) && p >= 1 && p <= m;
    function f(p, m, T) {
      let A = (p[m] ?? 0) + T;
      l(Number.isSafeInteger(A), "total"), p[m] = A;
    }
    function y(p, { items: m, zone: T }, { resources: A, skipped: S }) {
      l(a(p.items), "items");
      let V = p.forbiddenItems;
      V !== void 0 && l(a(V) && Object.entries(V).every(([$, N]) => u($) && typeof N == "boolean"), "forbidden");
      for (let [$, N] of Object.entries(p.items)) l(u($) && Number.isSafeInteger(N) && N >= 0, "quantity"), N && (V?.[$] ? f(S.forbidden, $, N) : T !== void 0 && T !== p.zone ? f(S.outsideZone, $, N) : Object.hasOwn(m, $) ? f(A, m[$], N) : f(S.items, $, N));
    }
    function g({ width: p, height: m, map: T }, A, S) {
      l(d(p, 256) && d(m, 256) && Array.isArray(T) && T.length === p * m, "map");
      let V = [], $ = [], N = [], O = [], R = new Int32Array(T.length).fill(-1);
      for (let [F, W] of T.entries()) {
        l(a(W) && W.x === F % p && W.y === Math.floor(F / p) && u(W.terrain), "tile"), l(W.base === void 0 && W.baseId == null, "multiple_bases"), V.push(W.terrain), y(W, A, S);
        let { obj: H, blueprint: D, footprint: v, structure: b, x: k, y: h } = W;
        if (l((H == null || u(H)) && (D == null || u(D)), "object"), b !== void 0) {
          l(Number.isInteger(b) && b >= 0 && b < T.length && b !== F && v == null && (H === "structurePart" || H == null), "part");
          continue;
        }
        if (l(H !== "structurePart" && (v == null || a(v) && (H || D)), "root"), !H && !D) continue;
        let { w: x, h: E, rotation: j } = v ?? { w: 1, h: 1, rotation: 0 };
        l(d(x, 32) && d(E, 32) && Number.isInteger(j) && j >= 0 && j < 4, "footprint");
        let w = { x: k, y: h, w: x, h: E, rotation: j }, Y = o(w, p, m);
        for (let U of Y) l(R[U] === -1 && (U === F || T[U]?.structure === F && (D || T[U].obj === "structurePart")), "footprint_part"), R[U] = F;
        !D && H && Object.hasOwn(A.structures, H) ? O.push({ id: "site:" + F, kind: A.structures[H], ...w }) : ($.push(...Y), N.push({ ...w, kind: H ?? null, blueprint: D ?? null }), H && f(S.skipped.structures, H, 1), D && f(S.skipped.blueprints, D, 1));
      }
      for (let [F, W] of T.entries()) W.structure !== void 0 && l(R[F] === W.structure, "orphan_part");
      return { width: p, height: m, terrain: V, blocked: $, obstacles: N, buildings: O };
    }
    function M(p, m) {
      l(a(p) && p.version === 1 && Array.isArray(p.people), "snapshot"), l(a(m), "options");
      let { id: T, seed: A, locationId: S, rules: V, structures: $, items: N, zone: O } = m;
      l(u(T) && u(S) && Number.isInteger(A) && A >= 0 && A <= 4294967295 && (O === void 0 || u(O)), "options"), l(a(V) && a(V.buildings) && a($) && a(N), "mapping");
      for (let [b, k] of Object.entries($)) l(u(b) && b !== "structurePart" && u(k) && Object.hasOwn(V.buildings, k), "structure_mapping");
      for (let [b, k] of Object.entries(N)) l(u(b) && u(k), "item_mapping");
      let R = { structures: {}, blueprints: {}, items: {}, forbidden: {}, outsideZone: {}, dead: 0 }, F = { resources: {}, skipped: R }, W = g(p, m, F), H = r({ id: T, seed: A });
      i(H, { id: S, resources: F.resources });
      let D = [], v = /* @__PURE__ */ new Set();
      for (let b of p.people) {
        l(a(b), "person");
        let { id: k, name: h, x, y: E, hp: j } = b;
        if (l(Number.isSafeInteger(k) && k >= 0 && !v.has(k) && Number.isFinite(j), "person"), v.add(k), j <= 0) {
          R.dead++;
          continue;
        }
        l(D.length < 4096 && typeof h == "string" && h.trim() && Number.isFinite(x) && x >= 0 && x < W.width && Number.isFinite(E) && E >= 0 && E < W.height, "resident");
        let w = "resident:" + k;
        n(H, { id: w, locationId: S, name: h, stats: { health: j, maxHealth: Math.max(100, j) }, meta: { manualControl: true, position: { x, y: E } } }), D.push(w);
      }
      return s(H, S, { ...W, rules: V, residents: D, plots: m.plots, bills: m.bills }), { world: H, report: { ...F, buildings: W.buildings.length, blocked: W.blocked.length, residents: D.length } };
    }
    t.exports = { importCamp: M };
  }), td = qe((e, t) => {
    "use strict";
    var { validateBills: r, schedule: i } = Cv(), { validateCrops: n, stepCrops: o } = Nv(), { validateCare: s, stepCare: l } = Rv(), { validatePower: a, stepPower: c } = jv(), u = /* @__PURE__ */ new Set(["_consumedSet", "_seenSet", "_cacheSet"]), d = (j) => typeof j == "string" && /^[\w.:-]{1,80}$/.test(j) && !(j in Object.prototype) && !u.has(j), f = (j, w, Y = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(j) && j >= w && j <= Y, y = (j) => j !== null && typeof j == "object" && !Array.isArray(j), g = (j, w) => Array.isArray(j) && j.length <= w, M = (j) => JSON.parse(JSON.stringify(j)), p = (j, w) => d(w) && Object.hasOwn(j, w) ? j[w] : void 0;
    function m(j, w = "invalid_colony") {
      if (!j) throw Error(w);
    }
    function T(j, w = false) {
      m(y(j) && Object.keys(j).length <= 64 && (!w || Object.keys(j).length));
      for (let [Y, U] of Object.entries(j)) m(d(Y) && f(U, 1));
    }
    var A = { check: m, key: d, integer: f, quantities: T, record: y, list: g, own: p };
    function S(j) {
      m(y(j) && y(j.buildings) && y(j.recipes));
      for (let [w, Y] of Object.entries(j.buildings)) m(d(w) && y(Y) && f(Y.w, 1, 32) && f(Y.h, 1, 32) && f(Y.work, 1)), m(Y.terrain === void 0 || g(Y.terrain, 256) && Y.terrain.every(d)), T(Y.cost);
      for (let [w, Y] of Object.entries(j.recipes)) m(d(w) && y(Y) && p(j.buildings, Y.station) && f(Y.work, 1)), T(Y.cost), T(Y.output, true);
    }
    function V({ x: j, y: w, w: Y, h: U, rotation: q }, B, _) {
      m(f(Y, 1, 32) && f(U, 1, 32) && f(q, 0, 3) && f(j, 0, B - 1) && f(w, 0, _ - 1), "invalid_footprint");
      let Q = [];
      for (let K = 0; K < U; ++K) for (let Z = 0; Z < Y; ++Z) {
        let P = [Z, -K, -Z, K][q], C = [K, Z, -K, -Z][q], I = j + P, L = w + C;
        m(I >= 0 && I < B && L >= 0 && L < _, "out_of_bounds"), Q.push(L * B + I);
      }
      return Q;
    }
    function $(j, w, Y) {
      m(y(j) && j.version === 1 && f(j.sequence, 0) && p(w.locations, Y));
      let { width: U, height: q, terrain: B, blocked: _, rules: Q, buildings: K, residents: Z, jobs: P } = j, C = w.locations[Y].resources;
      m(y(C) && Object.entries(C).every(([ee, ie]) => !(ee in Object.prototype) && !u.has(ee) && Number.isFinite(ie) && ie >= 0 && ie <= Number.MAX_SAFE_INTEGER), "invalid_stock"), m(f(U, 1, 256) && f(q, 1, 256));
      let I = U * q;
      m(g(B, I) && B.length === I && B.every(d) && g(_, I)), m(g(K, I) && g(Z, 4096) && g(P, Z.length)), S(Q), r(j, A), s(j, A);
      let L = new Set(_);
      m(L.size === _.length && _.every((ee) => f(ee, 0, I - 1)));
      let z = j.obstacles === void 0 ? [] : j.obstacles;
      m(g(z, _.length));
      let G = /* @__PURE__ */ new Set();
      for (let ee of z) {
        let { kind: ie, blueprint: oe } = ee;
        m((ie === null || d(ie)) && (oe === null || d(oe)) && (ie || oe), "invalid_obstacle");
        for (let ge of V(ee, U, q)) m(L.has(ge) && !G.has(ge), "invalid_obstacle_cell"), G.add(ge);
      }
      let J = new Set(Z);
      m(J.size === Z.length);
      for (let ee of Z) {
        let ie = p(w.entities, ee);
        m(ie && ie.id === ee && !ie.meta?.playerId && ie.meta?.manualControl === true, "invalid_resident"), m(Number.isFinite(ie.stats?.health) && (!Q.care || Number.isFinite(ie.stats.maxHealth) && ie.stats.maxHealth > 0 && ie.stats.health >= 0 && ie.stats.health <= ie.stats.maxHealth), "invalid_health");
      }
      let X = /* @__PURE__ */ new Set(), le = /* @__PURE__ */ new Set();
      function de(ee, ie) {
        let oe = p(Q.buildings, ee.kind);
        m(oe && d(ee.id) && !X.has(ee.id), "invalid_building"), X.add(ee.id), ie && m(ee.w === oe.w && ee.h === oe.h, "invalid_footprint");
        for (let ge of V(ee, U, q)) m(!L.has(ge), "occupied_cell"), ie && oe.terrain && m(oe.terrain.includes(B[ge]), "invalid_terrain"), L.add(ge);
      }
      for (let ee of K) de(ee, false), ee.id.startsWith("built:") && m(/^built:[1-9]\d*$/.test(ee.id) && f(Number(ee.id.slice(6)), 1, j.sequence), "invalid_sequence");
      let ce = new Map(K.map((ee) => [ee.id, ee.kind])), re = 0;
      for (let ee of P) {
        m(f(ee.seq, re + 1, j.sequence) && !X.has("built:" + ee.seq) && J.delete(ee.worker), "invalid_assignment"), re = ee.seq;
        let ie;
        ee.type === "build" ? (m(ee.building?.id === "built:" + ee.seq), de(ee.building, true), ie = Q.buildings[ee.building.kind]) : (m(ee.type === "produce"), ie = p(Q.recipes, ee.recipe), m(ie && !le.has(ee.station) && ce.get(ee.station) === ie.station, "invalid_station"), le.add(ee.station)), m(f(ee.progress, 0, ie.work - 1), "invalid_progress"), m(ee.automatic === void 0 || ee.automatic === true && ee.type === "produce", "invalid_assignment"), ee.reserved !== void 0 && (T(ee.reserved), m(Object.keys(ee.reserved).length === Object.keys(ie.cost).length && Object.entries(ie.cost).every(([oe, ge]) => ee.reserved[oe] === ge), "invalid_reserve"));
      }
      n(j, A, L), a(j, A);
    }
    function N(j) {
      if (j.colonies === void 0) return;
      m(y(j.colonies));
      let w = /* @__PURE__ */ new Set();
      for (let [Y, U] of Object.entries(j.colonies)) {
        $(U, j, Y);
        for (let q of U.residents) m(!w.has(q), "duplicate_resident"), w.add(q);
      }
    }
    function O(j, w, Y) {
      m(p(j.locations, w) && !p(j.colonies || {}, w), "invalid_location");
      let { width: U, height: q, terrain: B, blocked: _ = [], obstacles: Q = [], buildings: K = [], residents: Z = [], rules: P, plots: C = [], bills: I = [] } = Y;
      m(Y.sequence === void 0 && Y.jobs === void 0, "expected_new_layout");
      let L = M({ version: 1, sequence: 0, width: U, height: q, terrain: B, blocked: _, obstacles: Q, buildings: K, residents: Z, rules: P, plots: C, bills: I, jobs: [] });
      N({ ...j, colonies: { ...j.colonies, [w]: L } }), m(L.plots.every((z) => !z.progress), "invalid_crop_progress");
      for (let z of Z) m(j.entities[z].locationId === w, "resident_away");
      (j.colonies ||= {})[w] = L;
    }
    function R(j, w) {
      let Y = p(j.colonies || {}, w);
      return m(Y && p(j.locations, w), "missing_colony"), Y;
    }
    function F(j, w) {
      let Y = R(j, w);
      return M({ obstacles: [], plots: [], bills: [], ...Y, resources: j.locations[w].resources });
    }
    function W(j, w, Y) {
      let U = R(j, w);
      m(Array.isArray(Y), "invalid_bills");
      let q = M(Y);
      r({ ...U, bills: q }, A), U.bills = q;
    }
    function H(j, w, Y) {
      let U = R(j, w);
      m(Array.isArray(Y), "invalid_resident");
      let q = [...Y];
      N({ ...j, colonies: { ...j.colonies, [w]: { ...U, residents: q } } });
      let B = new Set(U.residents);
      for (let _ of q) B.has(_) || m(D(j, w, _), "absent_worker");
      U.residents = q;
    }
    function D(j, w, Y) {
      let U = p(j.entities, Y);
      return U && U.locationId === w && U.status === "alive" && U.stats?.health > 0 && U.meta?.manualControl === true && !U.meta?.playerId;
    }
    function v(j, w, Y) {
      let U = {};
      for (let [q, B] of Object.entries(w)) {
        let _ = Object.hasOwn(j, q) ? j[q] : 0, Q = _ + Y * B;
        if (!Number.isFinite(_) || Q < 0 || Q > Number.MAX_SAFE_INTEGER) return false;
        U[q] = Q;
      }
      return Object.assign(j, U), true;
    }
    function b(j, w) {
      return w.type === "build" ? j.rules.buildings[w.building.kind] : j.rules.recipes[w.recipe];
    }
    function k(j, w, Y) {
      let U = R(j, w), { type: q, worker: B, seq: _ } = Y;
      m(f(_, 1) && _ === U.sequence + 1, "stale_order"), m(D(j, w, B), "absent_worker");
      let Q = { seq: _, type: q, worker: B, progress: 0 };
      if (q === "build") {
        let { kind: K, x: Z, y: P, rotation: C = 0 } = Y, I = p(U.rules.buildings, K);
        m(I, "unknown_building"), Q.building = { id: "built:" + _, kind: K, x: Z, y: P, rotation: C, w: I.w, h: I.h };
      } else m(q === "produce", "unknown_order"), Q.recipe = Y.recipe, Q.station = Y.station;
      return $({ ...U, sequence: _, jobs: [...U.jobs, Q] }, j, w), Q.reserved = { ...b(U, Q).cost }, m(v(j.locations[w].resources, Q.reserved, -1), "insufficient_stock"), U.sequence = _, U.jobs.push(Q), _;
    }
    function h(j, w, Y, U) {
      let q = R(j, w), B = q.jobs.find((_) => _.seq === Y);
      m(B && D(j, w, U) && q.residents.includes(U) && !q.jobs.some((_) => _ !== B && _.worker === U), "invalid_assignment"), B.worker = U, delete B.automatic;
    }
    function x(j, w, Y) {
      let U = R(j, w), q = U.jobs.findIndex((_) => _.seq === Y);
      if (q < 0) return false;
      let B = U.jobs[q];
      return m(v(j.locations[w].resources, B.reserved ?? b(U, B).cost, 1), "stock_overflow"), U.jobs.splice(q, 1), true;
    }
    function E(j, w) {
      if (j.colonies) for (let Y of Object.keys(j.colonies).sort()) {
        let U = j.colonies[Y], q = l(j, Y, U, w, v), B = (Z) => !q.has(Z) && D(j, Y, Z), _ = c(j, Y, U, V);
        i(U, j.locations[Y].resources, B, v, _);
        let Q = [], K = [];
        for (let Z of U.jobs) {
          let P = b(U, Z);
          if (!B(Z.worker) || Z.type === "produce" && !_(Z.station)) {
            Q.push(Z);
            continue;
          }
          if (Z.progress + 1 < P.work) {
            Z.progress++, Q.push(Z);
            continue;
          }
          let C = Z.type === "build";
          if (C) U.buildings.push(Z.building);
          else if (!v(j.locations[Y].resources, P.output, 1)) {
            Q.push(Z);
            continue;
          }
          let I = C ? Z.building.kind : Z.recipe;
          K.push({ type: C ? "colony.built" : "colony.produced", locationId: Y, actorIds: [Z.worker], payload: { seq: Z.seq, subject: I, station: C ? Z.building.id : Z.station, text: (C ? "建造完成 · " : "生产完成 · ") + I } });
        }
        U.jobs = Q;
        for (let Z of K) w(j, Z);
        o(j, Y, U, w, v);
      }
    }
    t.exports = { cells: V, install: O, validate: N, step: E, api: Object.freeze({ install: O, inspect: F, order: k, assign: h, cancel: x, validate: N, setBills: W, setResidents: H, exportTemplate: (j, w) => W3().exportTemplate(j, w), createFromTemplate: (j, w) => W3().createFromTemplate(j, w), importCamp: (j, w) => _v().importCamp(j, w) }) };
  }), Lv = qe((e, t) => {
    "use strict";
    function r(i, n, o) {
      let s = n.playerCommandId;
      if (!s || !Object.hasOwn(i.commands?.byId || {}, s)) return;
      let l = i.commands.byId[s];
      if (l.status !== "accepted" || l.result?.actionId !== n.id) return;
      let a = o.status === "completed" && o.result?.moved !== false;
      l.status = a ? "completed" : "rejected", l.updatedAt = i.tick, l.result = { ...l.result, ok: a, completed: true, actionStatus: o.status, ...a ? { value: o.result } : { reason: o.reason || o.result?.reason || "action_failed" } }, i.commands.stats[a ? "completed" : "rejected"] += 1;
    }
    t.exports = { settlePlayerAction: r };
  }), Pv = qe((e, t) => {
    "use strict";
    var { randomFloat: r } = Bn(), { nextWorldId: i } = Et(), { createEvent: n } = Us(), { applyEventRelationshipEffects: o, decayRelationships: s, propagateRelationship: l, scoreRelationship: a } = tl(), c = { "entity.moved": f, "entity.rested": y, "entity.worked": g, "entity.interacted": p, "resource.gathered": M, "resource.transferred": p, "entity.damaged": m };
    function u($, N = {}) {
      let O = [], R = [], F = { ...c, ...N.eventHandlers || {} };
      for (let W of $.events) {
        if (W.status !== "pending") continue;
        let H = (F[W.type] || d)($, W, N);
        W.status = H.cancelled ? "cancelled" : "resolved", W.resolvedAt = $.tick, W.result = H, O.push({ id: W.id, type: W.type, status: W.status, result: H });
        for (let D of H.generatedEvents || []) {
          let v = n({ ...D, id: D.id || i($, "event", "event.generated"), tick: $.tick, causeIds: [W.id, ...D.causeIds || []] });
          $.events.push(v), R.push(v);
        }
      }
      return N.relationshipDecay !== false && s($, N.relationshipDecayOptions || {}), V($, N.maxResolvedEvents || 500), { processed: O, generated: R };
    }
    function d($, N) {
      return A($, N, { generic: true }), S($, N, "generic"), { ok: true };
    }
    function f($, N) {
      let O = N.actorIds[0], R = $.entities[O];
      return A($, N, { actorId: O, from: N.payload.from, to: N.payload.to }), S($, N, "movement"), { ok: true, actorId: O, locationId: R?.locationId || N.locationId };
    }
    function y($, N) {
      return A($, N, N.payload), S($, N, "recovery"), { ok: true };
    }
    function g($, N) {
      return A($, N, N.payload), S($, N, "labor"), { ok: true };
    }
    function M($, N) {
      return A($, N, N.payload), S($, N, "resource"), { ok: true };
    }
    function p($, N, O = {}) {
      let R = o($, N);
      for (let F of R) O.propagateRelationships !== false && l($, F.fromId, F.toId, O.relationshipPropagationOptions || {});
      return A($, N, { relationshipResults: R }), S($, N, "relationship"), { ok: true, relationshipResults: R };
    }
    function m($, N, O = {}) {
      let R = o($, N), [F, W] = N.actorIds || [], H = $.entities[W], D = [];
      if (H && H.status === "dead" && D.push({ type: "entity.dead", actorIds: [W], locationId: H.locationId, payload: { killerId: F || null, sourceEventId: N.id }, tags: ["death"] }), F && W) {
        let v = a($, W, F);
        v.hostility > 50 && D.push({ type: "conflict.escalated", actorIds: [W, F], locationId: N.locationId, payload: { hostility: v.hostility, reason: "damage_event" }, tags: ["conflict"] });
      }
      for (let v of R) O.propagateRelationships !== false && l($, v.fromId, v.toId, O.relationshipPropagationOptions || {});
      return A($, N, { relationshipResults: R, generatedEvents: D }), S($, N, "damage"), { ok: true, relationshipResults: R, generatedEvents: D };
    }
    function T($, N = {}) {
      let O = [], R = Number(N.chance || 0.03), F = N.random || (() => r($, "event.incident"));
      if (F() > R) return O;
      let W = Object.values($.entities).filter((k) => k.status === "alive"), H = Object.values($.locations);
      if (!W.length || !H.length) return O;
      let D = W[Math.floor(F() * W.length)], v = $.locations[D.locationId] || H[Math.floor(F() * H.length)], b = n({ id: i($, "event", "event.incident"), type: "world.random_incident", tick: $.tick, actorIds: [D.id], locationId: v.id, payload: { danger: v.danger || 0, intensity: Math.round(F() * 100) }, tags: ["random"] });
      return $.events.push(b), O.push(b), O;
    }
    function A($, N, O = {}) {
      $.memory.push({ id: i($, "memory", "event.memory"), tick: $.tick, type: `event.${N.type}`, payload: { eventId: N.id, actorIds: N.actorIds, locationId: N.locationId, ...O } }), $.memory.length > 1e3 && $.memory.shift();
    }
    function S($, N, O) {
      $.causality.push({ id: i($, "cause", "event.causality"), tick: $.tick, type: O, sourceId: N.actorIds?.[0] || null, targetId: N.actorIds?.[1] || null, eventId: N.id, actionId: N.actionId || null, weight: Number(N.payload?.amount || N.payload?.intensity || 1), payload: { eventType: N.type, locationId: N.locationId, tags: N.tags || [] } });
    }
    function V($, N) {
      let O = $.events.filter((W) => W.status === "pending"), R = $.events.filter((W) => W.status !== "pending"), F = R.slice(Math.max(0, R.length - N));
      $.events = [...F, ...O];
    }
    t.exports = { DEFAULT_EVENT_HANDLERS: c, processEvents: u, scheduleRandomEvents: T, handleGenericEvent: d, handleEntityMoved: f, handleRelationshipEvent: p, handleDamageEvent: m, recordEventMemory: A, recordCausalityFromEvent: S };
  }), Fv = qe((e, t) => {
    "use strict";
    var r = new Uint32Array([1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298]), i = (l, a) => l >>> a | l << 32 - a, n = new TextEncoder();
    function o(l) {
      let a = n.encode(l), c = new Uint8Array(Math.ceil((a.length + 9) / 64) * 64), u = new DataView(c.buffer);
      c.set(a), c[a.length] = 128, u.setUint32(c.length - 8, Math.floor(a.length / 536870912)), u.setUint32(c.length - 4, a.length * 8);
      let d = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]), f = new Uint32Array(64);
      for (let y = 0; y < c.length; y += 64) {
        for (let $ = 0; $ < 16; $++) f[$] = u.getUint32(y + 4 * $);
        for (let $ = 16; $ < 64; $++) {
          let N = f[$ - 15], O = f[$ - 2];
          f[$] = (i(N, 7) ^ i(N, 18) ^ N >>> 3) + f[$ - 16] + (i(O, 17) ^ i(O, 19) ^ O >>> 10) + f[$ - 7];
        }
        let g = d[0], M = d[1], p = d[2], m = d[3], T = d[4], A = d[5], S = d[6], V = d[7];
        for (let $ = 0; $ < 64; $++) {
          let N = V + (i(T, 6) ^ i(T, 11) ^ i(T, 25)) + (T & A ^ ~T & S) + r[$] + f[$], O = (i(g, 2) ^ i(g, 13) ^ i(g, 22)) + (g & M ^ g & p ^ M & p);
          V = S, S = A, A = T, T = m + N | 0, m = p, p = M, M = g, g = N + O | 0;
        }
        d[0] += g, d[1] += M, d[2] += p, d[3] += m, d[4] += T, d[5] += A, d[6] += S, d[7] += V;
      }
      return Array.from(d, (y) => y.toString(16).padStart(8, "0")).join("");
    }
    function s(l) {
      if (l !== "sha256") throw new Error("Expected SHA-256");
      return { update(a, c = "utf8") {
        if (c !== "utf8" || typeof a != "string") throw new Error("Expected a UTF-8 string");
        return { digest(u) {
          if (u !== "hex") throw new Error("Expected hex output");
          return o(a);
        } };
      } };
    }
    t.exports = { createHash: s };
  }), dp = qe((e, t) => {
    "use strict";
    var r = Fv(), i = { algorithm: "sha256", excludePaths: [], maxDifferences: 25 };
    function n(M, p = {}, m = "", T = /* @__PURE__ */ new WeakSet()) {
      let A = { ...i, ...p || {} };
      return o(M, A, m, T);
    }
    function o(M, p, m, T) {
      if (y(m, p.excludePaths)) return;
      if (M === null) return null;
      let A = typeof M;
      if (A === "string" || A === "boolean") return M;
      if (A === "number") return Number.isNaN(M) ? { $number: "NaN" } : M === 1 / 0 ? { $number: "Infinity" } : M === -1 / 0 ? { $number: "-Infinity" } : Object.is(M, -0) ? 0 : M;
      if (A === "bigint") return { $bigint: M.toString() };
      if (A === "undefined") return { $undefined: true };
      if (A === "function" || A === "symbol") return;
      if (typeof Buffer < "u" && Buffer.isBuffer(M)) return { $buffer: M.toString("base64") };
      if (M instanceof Date) return { $date: M.toISOString() };
      if (T.has(M)) throw new Error(`Cannot canonicalize circular value at ${m || "<root>"}`);
      T.add(M);
      let S;
      if (Array.isArray(M)) S = M.map((V, $) => {
        let N = o(V, p, g(m, String($)), T);
        return N === void 0 ? null : N;
      });
      else if (M instanceof Map) S = { $map: [...M.entries()].map(([V, $]) => [o(V, p, g(m, "$key"), T), o($, p, g(m, String(V)), T)]).sort((V, $) => s(V[0]).localeCompare(s($[0]))) };
      else if (M instanceof Set) S = { $set: [...M.values()].map((V) => o(V, p, g(m, "$set"), T)).sort((V, $) => s(V).localeCompare(s($))) };
      else {
        S = {};
        for (let V of Object.keys(M).sort()) {
          let $ = g(m, V);
          if (y($, p.excludePaths)) continue;
          let N = o(M[V], p, $, T);
          N !== void 0 && (S[V] = N);
        }
      }
      return T.delete(M), S;
    }
    function s(M, p = {}) {
      return JSON.stringify(n(M, p));
    }
    function l(M, p = {}) {
      let m = { ...i, ...p || {} };
      return r.createHash(m.algorithm).update(s(M, m), "utf8").digest("hex");
    }
    function a(M, p = {}) {
      if (!M || typeof M != "object") throw new Error("hashWorldState requires world");
      return l(M, p);
    }
    function c(M, p, m = {}) {
      let T = { ...i, ...m || {} }, A = n(M, T), S = n(p, T), V = l(A, { algorithm: T.algorithm }), $ = l(S, { algorithm: T.algorithm }), N = [];
      return V !== $ && f(A, S, "", N, T.maxDifferences), { equal: V === $, leftHash: V, rightHash: $, differences: N };
    }
    function u(M, p, m = {}) {
      let T = l(M, m);
      return { ok: T === p, expectedHash: p, actualHash: T };
    }
    function d(M, p = {}) {
      return JSON.parse(s(M, p));
    }
    function f(M, p, m, T, A) {
      if (T.length >= A || Object.is(M, p)) return;
      let S = Array.isArray(M), V = Array.isArray(p);
      if (!(M && typeof M == "object") || !(p && typeof p == "object") || S !== V) {
        T.push({ path: m || "<root>", left: M, right: p });
        return;
      }
      if (S && V) {
        let N = Math.max(M.length, p.length);
        for (let O = 0; O < N && T.length < A; O += 1) O >= M.length || O >= p.length ? T.push({ path: g(m, String(O)), left: O < M.length ? M[O] : { $missing: true }, right: O < p.length ? p[O] : { $missing: true } }) : f(M[O], p[O], g(m, String(O)), T, A);
        return;
      }
      let $ = [.../* @__PURE__ */ new Set([...Object.keys(M), ...Object.keys(p)])].sort();
      for (let N of $) {
        if (T.length >= A) break;
        !Object.prototype.hasOwnProperty.call(M, N) || !Object.prototype.hasOwnProperty.call(p, N) ? T.push({ path: g(m, N), left: Object.prototype.hasOwnProperty.call(M, N) ? M[N] : { $missing: true }, right: Object.prototype.hasOwnProperty.call(p, N) ? p[N] : { $missing: true } }) : f(M[N], p[N], g(m, N), T, A);
      }
    }
    function y(M, p = []) {
      return M ? (p || []).some((m) => {
        if (m instanceof RegExp) return m.test(M);
        let T = String(m || "").trim();
        if (!T) return false;
        if (T.endsWith(".*")) {
          let A = T.slice(0, -2);
          return M === A || M.startsWith(`${A}.`);
        }
        return M === T;
      }) : false;
    }
    function g(M, p) {
      return M ? `${M}.${p}` : p;
    }
    t.exports = { DEFAULT_HASH_OPTIONS: i, canonicalize: n, stableStringify: s, hashState: l, hashWorldState: a, compareStates: c, verifyStateHash: u, cloneCanonical: d };
  }), Vn = qe((e, t) => {
    "use strict";
    var { createRandomContext: r, withDeterministicGlobals: i } = Bn(), { nextWorldId: n } = Et(), { hashState: o, cloneCanonical: s } = dp(), l = 1, a = ["bootstrap", "pre", "core", "post", "finalize"], c = { failurePolicy: "halt", atomic: false, strictDependencies: true, recordResults: false };
    function u(E = {}) {
      let j = $(E.phases || a);
      return { version: l, phases: j, systems: {} };
    }
    function d(E, j) {
      V(E);
      let w = S(j, E.phases);
      if (E.systems[w.id]) throw new Error(`System ${w.id} is already registered`);
      return E.systems[w.id] = w, w;
    }
    function f(E, j) {
      V(E);
      let w = E.systems[j] || null;
      return w && delete E.systems[j], w;
    }
    function y(E, j = {}) {
      V(E);
      let w = j.strictDependencies ?? true, Y = Object.values(E.systems).filter((_) => _.enabled !== false), U = Object.fromEntries(Y.map((_) => [_.id, _])), q = Object.fromEntries(E.phases.map((_, Q) => [_, Q])), B = [];
      for (let _ of E.phases) {
        let Q = Y.filter((I) => I.phase === _), K = new Map(Q.map((I) => [I.id, /* @__PURE__ */ new Set()])), Z = new Map(Q.map((I) => [I.id, 0]));
        for (let I of Q) {
          for (let L of I.after) {
            let z = U[L];
            if (!z) {
              if (w) throw new Error(`System ${I.id} depends on missing system ${L}`);
              continue;
            }
            if (q[z.phase] > q[I.phase]) throw new Error(`System ${I.id} cannot run after later phase system ${L}`);
            z.phase === I.phase && O(K, Z, z.id, I.id);
          }
          for (let L of I.before) {
            let z = U[L];
            if (!z) {
              if (w) throw new Error(`System ${I.id} references missing system ${L}`);
              continue;
            }
            if (q[z.phase] < q[I.phase]) throw new Error(`System ${I.id} cannot run before earlier phase system ${L}`);
            z.phase === I.phase && O(K, Z, I.id, z.id);
          }
        }
        let P = Q.filter((I) => Z.get(I.id) === 0);
        P.sort(R);
        let C = 0;
        for (; P.length; ) {
          let I = P.shift();
          B.push(I), C += 1;
          for (let L of K.get(I.id) || []) Z.set(L, Z.get(L) - 1), Z.get(L) === 0 && (P.push(U[L]), P.sort(R));
        }
        if (C !== Q.length) {
          let I = Q.filter((L) => Z.get(L.id) > 0).map((L) => L.id).sort();
          throw new Error(`System dependency cycle detected: ${I.join(", ")}`);
        }
      }
      return B;
    }
    function g(E, j, w = {}) {
      if (!E || typeof E != "object") throw new Error("runSystemSchedule requires world");
      let Y = { ...c, ...w || {} };
      if (Y.atomic && Y.failurePolicy === "continue") throw new Error("Atomic schedule cannot continue after failure");
      let U = M(E), q = y(j, Y), B = Number(w.tick ?? E.tick ?? 0), _ = w.shared || {}, Q = Y.atomic ? b(E) : null, K = { id: n(E, "schedule", "scheduler.run"), tick: B, targetTick: Number(w.targetTick ?? B + 1), systems: [], completed: 0, skipped: 0, failed: 0, halted: false };
      for (let Z of q) {
        let P = { id: Z.id, phase: Z.phase, status: "pending", resultDigest: null, result: null, error: null };
        K.systems.push(P);
        let C = T(E, Z, K, Y, _);
        if (!A(Z, C)) {
          P.status = "skipped", K.skipped += 1, W(U, Z, P, B);
          continue;
        }
        try {
          let I = i(E, `system:${Z.id}`, () => Z.run(C));
          if (I && typeof I.then == "function") throw new Error(`System ${Z.id} returned a Promise; scheduler systems must be synchronous`);
          P.status = "completed", P.resultDigest = o(I), Y.recordResults && (P.result = v(I)), K.completed += 1, W(U, Z, P, B);
        } catch (I) {
          if (P.status = "failed", P.error = D(I), K.failed += 1, U.failures += 1, W(U, Z, P, B), Y.atomic && Q && k(E, Q), Y.failurePolicy !== "continue") {
            K.halted = true, U.lastReport = H(K);
            let L = new Error(`System ${Z.id} failed: ${I.message}`);
            throw L.code = "system_schedule_failed", L.systemId = Z.id, L.cause = I, L.report = K, L;
          }
        }
      }
      return U.runs += 1, U.lastRunAtTick = Number(E.tick || B), U.lastReport = H(K), U.history.push(U.lastReport), U.history.length > 100 && U.history.shift(), K;
    }
    function M(E) {
      (!E.kernel || typeof E.kernel != "object") && (E.kernel = { version: l, runs: 0, failures: 0, lastRunAtTick: null, systems: {}, lastReport: null, history: [] });
      let j = E.kernel;
      if (j.version === void 0 && (j.version = l), j.version !== l) throw new Error(`Unsupported scheduler state version ${j.version}`);
      return (!j.systems || typeof j.systems != "object") && (j.systems = {}), Array.isArray(j.history) || (j.history = []), (!Number.isInteger(j.runs) || j.runs < 0) && (j.runs = 0), (!Number.isInteger(j.failures) || j.failures < 0) && (j.failures = 0), j;
    }
    function p(E) {
      let j = M(E);
      return { version: j.version, runs: j.runs, failures: j.failures, lastRunAtTick: j.lastRunAtTick, lastReport: j.lastReport ? s(j.lastReport) : null, systems: Object.values(j.systems).map((w) => ({ ...w })).sort((w, Y) => w.id.localeCompare(Y.id)) };
    }
    function m(E) {
      let j = y(E), w = [];
      for (let Y = 0; Y < j.length; Y += 1) for (let U = Y + 1; U < j.length; U += 1) {
        let q = j[Y], B = j[U];
        if (q.phase !== B.phase) continue;
        let _ = h(q.writes, B.writes);
        _.length && (q.before.includes(B.id) || B.after.includes(q.id) || B.before.includes(q.id) || q.after.includes(B.id) || w.push({ type: "unordered_write_conflict", systems: [q.id, B.id], paths: _ }));
      }
      return { phases: [...E.phases], order: j.map((Y) => Y.id), warnings: w };
    }
    function T(E, j, w, Y, U) {
      return { world: E, system: j, report: w, shared: U, options: Y, tick: Number(Y.tick ?? E.tick ?? 0), targetTick: Number(Y.targetTick ?? Number(E.tick || 0) + 1), random: r(E, `system:${j.id}`), nextId: (q, B) => n(E, q, B || `${j.id}.${q}`), hash: (q) => o(q) };
    }
    function A(E, j) {
      if (E.enabled === false) return false;
      let w = Math.max(1, Number(E.everyTicks || 1)), Y = F(Number(E.offsetTicks || 0), w);
      return !(F(j.targetTick, w) !== Y || typeof E.when == "function" && E.when(j) === false);
    }
    function S(E, j) {
      if (!E || typeof E != "object") throw new Error("System definition is required");
      let w = String(E.id || "").trim();
      if (!w) throw new Error("System requires id");
      if (typeof E.run != "function") throw new Error(`System ${w} requires run function`);
      let Y = String(E.phase || "core");
      if (!j.includes(Y)) throw new Error(`System ${w} uses unknown phase ${Y}`);
      return { id: w, phase: Y, priority: Number(E.priority || 0), enabled: E.enabled !== false, everyTicks: Math.max(1, Math.floor(Number(E.everyTicks || 1))), offsetTicks: Math.floor(Number(E.offsetTicks || 0)), after: N(E.after), before: N(E.before), reads: N(E.reads), writes: N(E.writes), tags: N(E.tags), when: typeof E.when == "function" ? E.when : null, run: E.run };
    }
    function V(E) {
      if (!E || E.version !== l || !E.systems) throw new Error("Invalid system registry");
    }
    function $(E) {
      let j = N(E);
      if (!j.length) throw new Error("System registry requires at least one phase");
      return j;
    }
    function N(E) {
      let j = Array.isArray(E) ? E : E ? [E] : [];
      return [...new Set(j.map((w) => String(w || "").trim()).filter(Boolean))];
    }
    function O(E, j, w, Y) {
      let U = E.get(w);
      !U || U.has(Y) || (U.add(Y), j.set(Y, j.get(Y) + 1));
    }
    function R(E, j) {
      return j.priority !== E.priority ? j.priority - E.priority : E.id.localeCompare(j.id);
    }
    function F(E, j) {
      return (E % j + j) % j;
    }
    function W(E, j, w, Y) {
      E.systems[j.id] || (E.systems[j.id] = { id: j.id, phase: j.phase, runs: 0, skips: 0, failures: 0, lastStatus: null, lastRunAtTick: null, lastResultDigest: null, lastError: null });
      let U = E.systems[j.id];
      w.status === "completed" && (U.runs += 1), w.status === "skipped" && (U.skips += 1), w.status === "failed" && (U.failures += 1), U.phase = j.phase, U.lastStatus = w.status, U.lastRunAtTick = Y, U.lastResultDigest = w.resultDigest, U.lastError = w.error;
    }
    function H(E) {
      return { id: E.id, tick: E.tick, targetTick: E.targetTick, completed: E.completed, skipped: E.skipped, failed: E.failed, halted: E.halted, systems: E.systems.map((j) => ({ id: j.id, phase: j.phase, status: j.status, resultDigest: j.resultDigest, error: j.error })) };
    }
    function D(E) {
      return { name: E?.name || "Error", message: E?.message || String(E), code: E?.code || null };
    }
    function v(E) {
      if (E === void 0) return null;
      try {
        return s(E);
      } catch {
        return { unrecordable: true, digest: o(String(E)) };
      }
    }
    function b(E) {
      return JSON.parse(JSON.stringify(E));
    }
    function k(E, j) {
      for (let w of Object.keys(E)) delete E[w];
      for (let [w, Y] of Object.entries(j)) E[w] = Y;
    }
    function h(E, j) {
      let w = [];
      for (let Y of E || []) for (let U of j || []) x(Y, U) && w.push([Y, U]);
      return w;
    }
    function x(E, j) {
      return E === "*" || j === "*" ? true : E === j || E.startsWith(`${j}.`) || j.startsWith(`${E}.`);
    }
    t.exports = { SCHEDULER_STATE_VERSION: l, DEFAULT_PHASES: a, DEFAULT_SCHEDULER_OPTIONS: c, createSystemRegistry: u, registerSystem: d, unregisterSystem: f, resolveSystemOrder: y, runSystemSchedule: g, ensureSchedulerState: M, getSchedulerSummary: p, analyzeSystemRegistry: m, pathsOverlap: x };
  }), hn = qe((e, t) => {
    "use strict";
    var { createWorldState: r, createEntity: i, createLocation: n, createFaction: o, createEvent: s, createAction: l, clone: a } = Us(), { applyActionTick: c } = Tv(), u = td(), { settlePlayerAction: d } = Lv(), { processEvents: f } = Pv(), { rebuildRelationshipIndexes: y } = tl(), { ensureRandomState: g } = Bn(), { ensureWorldIdState: M, nextWorldId: p } = Et(), { ensureSchedulerState: m } = Vn();
    function T(Y = {}) {
      let U = r(Y);
      return g(U), M(U), m(U), U;
    }
    function A(Y, U) {
      let q = i(U);
      return Y.entities[q.id] = q, x(Y, q), h(Y, { type: "entity.registered", entityId: q.id, tick: Y.tick }), q;
    }
    function S(Y, U) {
      let q = n(U);
      return Y.locations[q.id] = q, Y.indexes.entitiesByLocation[q.id] || (Y.indexes.entitiesByLocation[q.id] = []), q;
    }
    function V(Y, U, q) {
      let B = Y.locations[U], _ = Y.locations[q];
      if (!B || !_) throw new Error("Cannot connect missing locations");
      B.neighbors.includes(q) || B.neighbors.push(q), _.neighbors.includes(U) || _.neighbors.push(U);
    }
    function $(Y, U) {
      let q = o(U);
      return Y.factions[q.id] = q, Y.indexes.entitiesByFaction[q.id] || (Y.indexes.entitiesByFaction[q.id] = []), q;
    }
    function N(Y, U) {
      let q = l({ ...U, id: U.id || p(Y, "action", "action") });
      return U.playerActionRuleVersion !== void 0 && (q.playerActionRuleVersion = U.playerActionRuleVersion), Y.actionQueue.push(q), Y.actionQueue.sort((B, _) => Number(_.priority || 0) - Number(B.priority || 0) || String(B.id).localeCompare(String(_.id))), q;
    }
    function O(Y, U) {
      let q = s({ ...U, id: U.id || p(Y, "event", "event"), tick: U.tick ?? Y.tick });
      return Y.events.push(q), q;
    }
    function R(Y, U = 1, q = {}) {
      let B = [];
      for (let _ = 0; _ < U; _ += 1) B.push(F(Y, q));
      return B;
    }
    function F(Y, U = {}) {
      g(Y), M(Y), m(Y), Y.tick += 1, H(Y);
      let q = W(Y, U);
      u.step(Y, O);
      let B = f(Y, U);
      E(Y), y(Y);
      let _ = { tick: Y.tick, calendar: a(Y.calendar), actions: q, events: B };
      return U.recordReports !== false && h(Y, { type: "world.tick", tick: Y.tick, report: _ }), _;
    }
    function W(Y, U = {}) {
      let q = [], B = [], _ = [], Q = { ...U, emitEvent: O };
      for (let K of Y.actionQueue) {
        let Z = c(Y, K, Q);
        Z.status !== "active" && d(Y, K, Z), Z.status === "completed" ? q.push(Z) : Z.status === "failed" ? _.push(Z) : B.push(K);
      }
      return Y.actionQueue = B, { completed: q, failed: _, activeCount: B.length };
    }
    function H(Y) {
      let U = Y.calendar;
      if (U.phase === "day") {
        U.phase = "night";
        return;
      }
      U.phase = "day", U.day += 1, U.day > U.daysPerSeason && (U.day = 1, U.season += 1), U.season >= U.seasonsPerYear && (U.season = 0, U.year += 1);
    }
    function D(Y, U, q) {
      let B = Y.entities[U];
      if (!B) throw new Error(`Missing entity ${U}`);
      if (!Y.locations[q]) throw new Error(`Missing location ${q}`);
      let _ = B.locationId;
      return B.locationId = q, E(Y), O(Y, { type: "entity.moved", actorIds: [U], locationId: q, payload: { from: _, to: q } }), B;
    }
    function v(Y, U, q, B) {
      let _ = Y.entities[U];
      if (!_) throw new Error(`Missing entity ${U}`);
      let Q = Number(_.resources[q] || 0);
      return _.resources[q] = Q + Number(B || 0), _.resources[q];
    }
    function b(Y, U, q, B) {
      let _ = Y.entities[U];
      if (!_) throw new Error(`Missing entity ${U}`);
      let Q = Number(_.stats[q] || 0);
      return _.stats[q] = Q + Number(B || 0), _.stats[q];
    }
    function k(Y, U) {
      let q = { id: U.id || p(Y, "cause", "causality"), tick: Y.tick, type: U.type, sourceId: U.sourceId || null, targetId: U.targetId || null, eventId: U.eventId || null, actionId: U.actionId || null, weight: Number(U.weight || 1), payload: { ...U.payload || {} } };
      return Y.causality.push(q), q;
    }
    function h(Y, U) {
      let q = { id: U.id || p(Y, "memory", "memory"), tick: U.tick ?? Y.tick, type: U.type, payload: U.payload || U };
      return Y.memory.push(q), Y.memory.length > 1e3 && Y.memory.shift(), q;
    }
    function x(Y, U) {
      U.locationId && (Y.indexes.entitiesByLocation[U.locationId] || (Y.indexes.entitiesByLocation[U.locationId] = []), Y.indexes.entitiesByLocation[U.locationId].includes(U.id) || Y.indexes.entitiesByLocation[U.locationId].push(U.id)), U.factionId && (Y.indexes.entitiesByFaction[U.factionId] || (Y.indexes.entitiesByFaction[U.factionId] = []), Y.indexes.entitiesByFaction[U.factionId].includes(U.id) || Y.indexes.entitiesByFaction[U.factionId].push(U.id));
    }
    function E(Y) {
      Y.indexes.entitiesByLocation = {}, Y.indexes.entitiesByFaction = {};
      for (let U of Object.keys(Y.locations)) Y.indexes.entitiesByLocation[U] = [];
      for (let U of Object.keys(Y.factions)) Y.indexes.entitiesByFaction[U] = [];
      for (let U of Object.values(Y.entities)) x(Y, U);
    }
    function j(Y, U) {
      return (Y.indexes.entitiesByLocation[U] || []).map((q) => Y.entities[q]).filter(Boolean);
    }
    function w(Y, U) {
      return (Y.indexes.entitiesByFaction[U] || []).map((q) => Y.entities[q]).filter(Boolean);
    }
    t.exports = { createWorld: T, registerEntity: A, registerLocation: S, connectLocations: V, registerFaction: $, enqueueAction: N, emitEvent: O, advanceWorld: R, advanceOneTick: F, moveEntity: D, changeEntityResource: v, changeEntityStat: b, recordCausality: k, recordMemory: h, rebuildIndexes: E, getEntitiesAt: j, getFactionMembers: w };
  }), rd = qe((e, t) => {
    "use strict";
    var { clamp: r } = Us(), { nextWorldId: i } = Et(), n = { ACTIVE: "active", COMPLETED: "completed", FAILED: "failed", ABANDONED: "abandoned" }, o = { NEED: "need", GOAL: "goal", DREAM: "dream" }, s = { survive: { scope: o.NEED, title: "survive", priority: 100, actionTypes: ["rest", "move", "gather", "work"], completion: ($) => $.status === "alive" }, recover: { scope: o.NEED, title: "recover", priority: 85, actionTypes: ["rest"], completion: ($) => $.stats.health >= $.stats.maxHealth * 0.8 }, seek_shelter: { scope: o.NEED, title: "seek_shelter", priority: 90, actionTypes: ["move", "rest"], completion: ($, N) => $.locationId === N.payload.targetLocationId }, migrate: { scope: o.GOAL, title: "migrate", priority: 75, actionTypes: ["move"], completion: ($, N) => $.locationId === N.payload.targetLocationId }, stockpile_resource: { scope: o.GOAL, title: "stockpile_resource", priority: 72, actionTypes: ["gather", "work"], completion: ($, N) => Number($.resources[N.payload.resource || "food"] || 0) >= Number(N.payload.amount || 10) }, gather_resources: { scope: o.GOAL, title: "gather_resources", priority: 65, actionTypes: ["gather"], completion: ($, N) => Number($.resources[N.payload.resource || "food"] || 0) >= Number(N.payload.amount || 5) }, find_work: { scope: o.GOAL, title: "find_work", priority: 62, actionTypes: ["work"], completion: ($, N) => Number($.resources.currency || 0) >= Number(N.payload.amount || 50) }, support_city: { scope: o.GOAL, title: "support_city", priority: 58, actionTypes: ["work", "gather"], completion: ($, N, O) => {
      let R = N.payload.cityId, F = R ? O.cities?.byId?.[R] : null;
      return F ? Number(F.risk || 0) <= Number(N.payload.targetRisk || 0.35) : false;
    } }, gain_resources: { scope: o.GOAL, title: "gain_resources", priority: 55, actionTypes: ["work", "gather"], completion: ($, N) => Number($.resources[N.payload.resource || "currency"] || 0) >= Number(N.payload.amount || 100) }, build_relationship: { scope: o.GOAL, title: "build_relationship", priority: 45, actionTypes: ["interact", "transfer"], completion: () => false }, gain_power: { scope: o.DREAM, title: "gain_power", priority: 65, actionTypes: ["work", "gather", "rest"], completion: ($, N) => Number($.stats.power || 0) >= Number(N.payload.power || 100) }, lead_faction: { scope: o.DREAM, title: "lead_faction", priority: 75, actionTypes: ["interact", "work", "transfer"], completion: ($) => $.meta && $.meta.role === "leader" } };
    function l($) {
      return $.goals || ($.goals = []), $.goalMemory || ($.goalMemory = []), $.goals;
    }
    function a($ = {}) {
      if (!$.type) throw new Error("Goal requires type");
      let N = s[$.type] || {};
      return { id: $.id || `goal_unbound_${$.type}`, type: $.type, scope: $.scope || N.scope || o.GOAL, title: $.title || N.title || $.type, status: $.status || n.ACTIVE, priority: r($.priority ?? N.priority ?? 50, 0, 100), progress: r($.progress || 0, 0, 100), targetId: $.targetId || null, locationId: $.locationId || null, createdAt: $.createdAt || 0, updatedAt: $.updatedAt || 0, completedAt: $.completedAt || null, payload: { ...N.payload || {}, ...$.payload || {} }, tags: Array.isArray($.tags) ? [...$.tags] : [] };
    }
    function c($, N, O) {
      let R = $.entities[N];
      if (!R) throw new Error(`Missing entity ${N}`);
      l(R);
      let F = a({ ...O, id: O.id || i($, "goal", `goal.${O.type || "generic"}`), createdAt: $.tick, updatedAt: $.tick });
      return R.goals.push(F), V($, R, F, "goal.assigned"), F;
    }
    function u($, N, O = {}) {
      let R = $.entities[N];
      if (!R) throw new Error(`Missing entity ${N}`);
      l(R);
      let F = [];
      return S(R, "survive") || F.push(c($, N, { type: "survive", scope: o.NEED, priority: 100 })), R.stats.health < R.stats.maxHealth * 0.6 && !S(R, "recover") && F.push(c($, N, { type: "recover", scope: o.NEED, priority: 90 })), S(R, "gain_resources") || F.push(c($, N, { type: "gain_resources", scope: o.GOAL, priority: O.resourcePriority || 55, payload: { resource: O.resource || "currency", amount: O.amount || 100 } })), R.goals.some((W) => W.scope === o.DREAM && W.status === n.ACTIVE) || F.push(c($, N, O.dream || d(R))), F;
    }
    function d($) {
      let N = Number($.traits.ambition || $.stats.power || 50);
      return N >= 80 ? { type: "lead_faction", scope: o.DREAM, priority: 85 } : N >= 55 ? { type: "gain_power", scope: o.DREAM, priority: 70, payload: { power: 100 } } : { type: "gain_resources", scope: o.DREAM, priority: 60, payload: { resource: "currency", amount: 1e3 } };
    }
    function f($, N) {
      let O = $.entities[N];
      if (!O) throw new Error(`Missing entity ${N}`);
      l(O);
      let R = [];
      for (let F of O.goals) {
        if (F.status !== n.ACTIVE) continue;
        F.progress = y($, O, F), F.updatedAt = $.tick;
        let W = s[F.type];
        (W && typeof W.completion == "function" ? W.completion(O, F, $) : F.progress >= 100) && F.type !== "survive" && (F.status = n.COMPLETED, F.completedAt = $.tick, R.push(F), V($, O, F, "goal.completed"), g($, O, F));
      }
      return R;
    }
    function y($, N, O) {
      if (O.type === "survive") return N.status === "alive" ? 100 : 0;
      if (O.type === "recover") return r(N.stats.health / Math.max(1, N.stats.maxHealth) * 100, 0, 100);
      if (O.type === "migrate" || O.type === "seek_shelter") return N.locationId === O.payload.targetLocationId ? 100 : 0;
      if (O.type === "stockpile_resource" || O.type === "gather_resources" || O.type === "gain_resources") {
        let R = O.payload.resource || (O.type === "gain_resources" ? "currency" : "food"), F = Number(O.payload.amount || 100);
        return r(Number(N.resources[R] || 0) / Math.max(1, F) * 100, 0, 100);
      }
      if (O.type === "find_work") return r(Number(N.resources.currency || 0) / Math.max(1, Number(O.payload.amount || 50)) * 100, 0, 100);
      if (O.type === "support_city") {
        let R = O.payload.cityId ? $.cities?.byId?.[O.payload.cityId] : null;
        if (!R) return 0;
        let F = Number(R.risk || 0), W = Number(O.payload.targetRisk || 0.35);
        return r((1 - F / Math.max(0.01, W)) * 100, 0, 100);
      }
      return O.type === "gain_power" ? r(Number(N.stats.power || 0) / Math.max(1, Number(O.payload.power || 100)) * 100, 0, 100) : O.type === "lead_faction" ? N.meta && N.meta.role === "leader" ? 100 : 0 : O.progress || 0;
    }
    function g($, N, O) {
      O.type === "gain_resources" && O.scope !== o.DREAM && c($, N.id, { type: "gain_resources", scope: o.GOAL, priority: Math.max(30, O.priority - 5), payload: { resource: O.payload.resource || "currency", amount: Number(O.payload.amount || 100) * 2 }, tags: ["follow_up"] }), O.type === "gain_power" && c($, N.id, { type: "gain_power", scope: o.DREAM, priority: O.priority, payload: { power: Number(O.payload.power || 100) * 2 }, tags: ["escalated_dream"] });
    }
    function M($, N) {
      let O = $.entities[N];
      if (!O) throw new Error(`Missing entity ${N}`);
      return l(O), f($, N), O.goals.filter((R) => R.status === n.ACTIVE && !(O.meta?.playerId && R.type === "survive" && O.stats.health >= O.stats.maxHealth * 0.8 && Number(O.resources.food || 0) >= 5)).sort((R, F) => p(O, F) - p(O, R))[0] || null;
    }
    function p($, N) {
      let O = N.scope === o.NEED ? 1.4 : N.scope === o.DREAM ? 1.05 : 1, R = 100 - Number(N.progress || 0), F = Number($.traits.ambition || 50), W = N.tags?.includes("environment_generated") ? 18 : 0, H = N.scope === o.DREAM ? F * 0.15 : 0;
      return N.priority * O + R * 0.2 + H + W;
    }
    function m($, N, O) {
      let R = $.entities[N];
      if (!R || !O) return null;
      if (O.type === "recover") return { type: "rest", actorId: R.id, duration: 1, priority: O.priority, payload: { health: 12, energy: 20, goalId: O.id } };
      if (O.type === "seek_shelter" || O.type === "migrate") {
        let F = O.payload.targetLocationId;
        return !F || !$.locations[F] ? null : { type: "move", actorId: R.id, targetId: F, duration: 1, priority: O.priority, payload: { to: F, ignoreNeighbors: O.payload.ignoreNeighbors !== false, goalId: O.id } };
      }
      return O.type === "survive" ? R.stats.health < R.stats.maxHealth * 0.5 ? { type: "rest", actorId: R.id, duration: 1, priority: O.priority, payload: { health: 10, energy: 10, goalId: O.id } } : { type: "gather", actorId: R.id, duration: 1, priority: O.priority, payload: { resource: "food", amount: 1, goalId: O.id } } : O.type === "stockpile_resource" || O.type === "gather_resources" ? { type: "gather", actorId: R.id, duration: 1, priority: O.priority, payload: { resource: O.payload.resource || "food", amount: O.payload.gatherAmount || 3, goalId: O.id } } : O.type === "find_work" ? { type: "work", actorId: R.id, duration: 1, priority: O.priority, payload: { resource: "currency", amount: O.payload.workAmount || 8, energyCost: 6, goalId: O.id } } : O.type === "support_city" ? { type: "work", actorId: R.id, duration: 1, priority: O.priority, payload: { resource: O.payload.resource || "service", amount: O.payload.workAmount || 4, energyCost: 5, goalId: O.id } } : O.type === "gain_resources" ? { type: "work", actorId: R.id, duration: 1, priority: O.priority, payload: { resource: O.payload.resource || "currency", amount: 5, energyCost: 5, goalId: O.id } } : O.type === "build_relationship" && O.targetId ? { type: "interact", actorId: R.id, targetId: O.targetId, duration: 1, priority: O.priority, payload: { effect: "social", amount: 3, goalId: O.id } } : O.type === "gain_power" ? { type: "work", actorId: R.id, duration: 1, priority: O.priority, payload: { resource: "training", amount: 1, energyCost: 8, goalId: O.id } } : O.type === "lead_faction" ? { type: "interact", actorId: R.id, duration: 1, priority: O.priority, payload: { effect: "social", amount: 2, goalId: O.id } } : null;
    }
    function T($, N) {
      let O = M($, N);
      if (!O) return null;
      let R = m($, N, O);
      return R ? { goal: O, action: R } : null;
    }
    function A($, N = {}) {
      let O = [], R = Object.values($.entities).filter((F) => F.status === "alive");
      for (let F of R) {
        if (F.meta?.manualControl || F.meta?.playerId && $.actionQueue.some((H) => H.actorId === F.id && H.playerActionRuleVersion)) continue;
        u($, F.id, N.defaultGoalOptions || {});
        let W = T($, F.id);
        if (!(!W || F.meta?.anchor && W.action?.type === "move")) {
          if (F.meta?.playerId) {
            let { preparePlayerAction: H, RULE_VERSION: D } = _u(), v = $.players?.byId?.[F.meta.playerId];
            if (!v?.controlledEntityIds?.includes(F.id) || $.players.byEntityId[F.id] !== v.id) continue;
            let b = W.action, k = b.payload || {}, h = b.type === "work" && k.resource === "training" ? "train" : b.type, x = { ...b.targetId ? { targetId: b.targetId } : {}, ...h === "move" ? { locationId: k.to } : {}, ...["work", "gather", "transfer"].includes(h) && k.resource ? { resource: k.resource } : {} }, E = H($, F, h, x);
            if (E.reason === "insufficient_energy" && (E = H($, F, "rest")), E.reason) continue;
            W.action = { ...E.action, playerActionRuleVersion: D };
          }
          O.push({ entityId: F.id, ...W });
        }
      }
      return O;
    }
    function S($, N) {
      return l($), $.goals.some((O) => O.type === N && O.status === n.ACTIVE);
    }
    function V($, N, O, R) {
      let F = { id: i($, "memory", "goal.memory"), tick: $.tick, type: R, payload: { entityId: N.id, goalId: O.id, goalType: O.type, scope: O.scope, priority: O.priority, progress: O.progress } };
      $.memory.push(F), $.memory.length > 1e3 && $.memory.shift(), N.goalMemory.push(F.id);
    }
    t.exports = { GOAL_STATUS: n, GOAL_SCOPE: o, DEFAULT_GOAL_TEMPLATES: s, ensureGoalState: l, createGoal: a, assignGoal: c, seedDefaultGoals: u, evaluateGoals: f, calculateGoalProgress: y, chooseActiveGoal: M, goalToActionIntent: m, planEntityAction: T, planAllEntityActions: A, scoreGoal: p };
  }), up = qe((e, t) => {
    "use strict";
    var { DEFAULT_GOAL_TEMPLATES: r } = rd(), { DEFAULT_SPECIES: i } = ed(), n = new Set(Object.getOwnPropertyNames(Object.prototype)), o = Object.freeze({ equip_item: ["itemId"], unequip_item: ["slot"], use_item: ["itemId"], buy_item: ["shopId", "definitionId", "quantity"], sell_item: ["shopId", "itemId", "quantity"], give_item: ["itemId", "targetId"], wait: ["ticks"], move: ["locationId", "priority"], gather: ["resource", "amount", "priority"], work: ["resource", "amount", "energyCost", "priority"], train: ["amount", "energyCost", "power", "priority"], rest: ["health", "energy", "priority"], interact: ["targetId", "effect", "amount", "priority"], transfer: ["targetId", "resource", "amount", "priority"], damage: ["targetId", "amount", "lethal", "priority"], join_organization: ["organizationId", "role", "createContract"], set_goal: ["goalType", "type", "priority", "payload"], create_character: ["name", "species", "locationId", "sex", "active"], switch_character: ["entityId"], observe: ["locationId"], inspect: ["targetType", "targetId"] }), s = 100, l = 100, a = 100;
    function c(M) {
      return M !== null && typeof M == "object" && !Array.isArray(M);
    }
    function u(M, p = 256) {
      return typeof M == "string" && M.trim().length > 0 && M.length <= p && !/[\u0000-\u001f]/.test(M) && !n.has(M);
    }
    function d(M, p) {
      return M && Object.hasOwn(M, p) ? M[p] : void 0;
    }
    function f(M, p = 0, m = { left: 1e4 }, T = /* @__PURE__ */ new Set()) {
      if (--m.left < 0 || p > 20) return false;
      if (M === null || typeof M == "string" || typeof M == "boolean") return true;
      if (typeof M == "number") return Number.isFinite(M);
      if (!M || typeof M != "object" || T.has(M) || !Array.isArray(M) && ![Object.prototype, null].includes(Object.getPrototypeOf(M))) return false;
      T.add(M);
      let A = Object.keys(M).every((S) => !n.has(S) && (!Array.isArray(M) && M[S] === void 0 || f(M[S], p + 1, m, T)));
      return T.delete(M), A;
    }
    function y(M, p, m, T = false) {
      return typeof M == "number" && Number.isFinite(M) && M >= p && M <= m && (!T || Number.isSafeInteger(M));
    }
    function g(M, p, m = {}) {
      if (!u(M.playerId) || !u(M.id)) return "invalid_identifier";
      let T = d(o, M.type);
      if (!T) return "unknown_command";
      let A = M.payload;
      if (!c(A) || !f(A)) return "invalid_payload";
      if (m.publicPlayer && Object.keys(A).some((V) => !T.includes(V))) return "unsupported_field";
      for (let V of ["locationId", "targetId", "organizationId", "entityId", "resource", "effect", "role", "goalType", "species", "itemId", "shopId", "definitionId", "slot"]) if (A[V] !== void 0 && !(M.type === "observe" && V === "locationId" && A[V] === null) && !u(A[V], 200)) return "invalid_identifier";
      for (let V of ["active", "lethal", "createContract"]) if (A[V] !== void 0 && typeof A[V] != "boolean") return "invalid_boolean";
      if (A.quantity !== void 0 && !y(A.quantity, 1, 100, true)) return "invalid_quantity";
      if (A.priority !== void 0 && !y(A.priority, 0, 100)) return "invalid_number";
      let S = { amount: [0, M.type === "transfer" ? 1e6 : 100], energyCost: [0, 100], health: [0, 100], energy: [0, 100], power: [0, 1e6], ticks: [1, 1e3] };
      for (let [V, [$, N]] of Object.entries(S)) if (A[V] !== void 0 && !y(A[V], $, m.publicPlayer ? N : Number.MAX_SAFE_INTEGER, V === "ticks")) return "invalid_number";
      if (A.name !== void 0 && !u(A.name, 100)) return "invalid_name";
      if (A.sex !== void 0 && !["male", "female", "unknown"].includes(A.sex)) return "invalid_sex";
      if (A.targetType !== void 0 && !["world", "entity", "location", "player", "organization"].includes(A.targetType)) return "invalid_target_type";
      if (M.type === "create_character") {
        let V = A.species || m.player?.defaultSpecies || "human";
        if (!d(p.species?.byId || i, V)) return "missing_species";
        let $ = A.locationId || m.player?.defaultLocationId || Object.keys(p.locations || {})[0];
        if ($ && !d(p.locations, $) || m.publicPlayer && !$) return "missing_location";
        if (m.publicPlayer && (d(p.players?.byId, M.playerId)?.controlledEntityIds.length || 0) >= s) return "character_limit";
      }
      if (M.type === "join_organization" && m.publicPlayer && A.role !== void 0 && !["member", "student"].includes(A.role)) return "invalid_role";
      if (M.type === "set_goal") {
        let V = A.goalType || A.type || "gain_resources";
        if (!d(r, V)) return "invalid_goal";
        let $ = A.payload || {};
        if (!c($) || m.publicPlayer && Object.keys($).some((N) => !["resource", "amount", "power", "targetLocationId", "cityId", "targetRisk"].includes(N))) return "invalid_goal";
        for (let N of ["amount", "power"]) if ($[N] !== void 0 && !y($[N], 0, 1e6)) return "invalid_goal";
        if ($.targetRisk !== void 0 && !y($.targetRisk, 0, 1)) return "invalid_goal";
        for (let N of ["resource", "targetLocationId", "cityId"]) if ($[N] !== void 0 && !u($[N])) return "invalid_goal";
        if ($.targetLocationId !== void 0 && !d(p.locations, $.targetLocationId)) return "missing_location";
        if ($.cityId !== void 0 && !d(p.cities?.byId, $.cityId)) return "missing_city";
      }
      return null;
    }
    t.exports = { COMMAND_FIELDS: o, MAX_PLAYER_CHARACTERS: s, MAX_ACTIVE_PLAYER_GOALS: l, MAX_PENDING_PLAYER_ACTIONS: a, record: c, identifier: u, own: d, finiteData: f, numeric: y, validateCommand: g };
  }), Zs = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), { registerEntity: i, recordMemory: n } = hn(), { assignSpecies: o, DEFAULT_SPECIES: s } = ed(), { identifier: l, finiteData: a, own: c } = up(), u = { ACTIVE: "active", OBSERVING: "observing", DEAD: "dead", INACTIVE: "inactive" }, d = { CHARACTER: "character", OBSERVER: "observer" }, f = { defaultSpecies: "human", defaultLocationId: null };
    function y(b) {
      return b.players || (b.players = { byId: {}, byEntityId: {}, activePlayerId: null, stats: { created: 0, charactersCreated: 0, switched: 0, deathsObserved: 0 } }), b.players;
    }
    function g(b, k = {}) {
      let h = y(b), x = k.id || r(b, "player", "player.create");
      if (!l(x)) throw new Error("Invalid player id");
      if (Object.hasOwn(h.byId, x)) throw new Error(`Player already exists: ${x}`);
      if (k.activeEntityId) {
        let j = c(b.entities, k.activeEntityId);
        if (!j || c(h.byEntityId, j.id) || j.meta?.playerId) throw new Error("Character unavailable");
      }
      let E = { id: x, name: k.name || x, status: k.status || u.ACTIVE, controlMode: k.controlMode || d.CHARACTER, activeEntityId: k.activeEntityId || null, controlledEntityIds: Array.isArray(k.controlledEntityIds) ? [...k.controlledEntityIds] : [], observerLocationId: k.observerLocationId || null, createdAt: b.tick, updatedAt: b.tick, memory: [], preferences: { ...k.preferences || {} }, meta: { ...k.meta || {} } };
      return h.byId[x] = E, h.stats.created += 1, h.activePlayerId || (h.activePlayerId = x), E.activeEntityId && m(b, x, E.activeEntityId, { active: true }), v(b, E, "player.created", {}), E;
    }
    function M(b, k, h = {}, x = {}) {
      if (!l(k) || !a(h)) throw new Error("Invalid character input");
      let E = V(b, k), j = h.locationId || x.defaultLocationId || D(b), w = h.id || `${k}_character_${(E?.controlledEntityIds.length || 0) + 1}`, Y = h.species || x.defaultSpecies || f.defaultSpecies;
      if (!l(w) || Object.hasOwn(b.entities, w)) throw new Error("Character id unavailable");
      if (j && !c(b.locations, j)) throw new Error("Missing character location");
      if (!c(b.species?.byId || s, Y)) throw new Error("Missing character species");
      for (let q of ["stats", "resources", "traits"]) if (h[q] !== void 0 && (typeof h[q] != "object" || h[q] === null || Array.isArray(h[q]) || Object.values(h[q]).some((B) => typeof B != "number" || !Number.isFinite(B) || B < 0))) throw new Error("Invalid character attributes");
      if (h.tags !== void 0 && (!Array.isArray(h.tags) || h.tags.some((q) => typeof q != "string"))) throw new Error("Invalid character tags");
      E || (E = g(b, { id: k, name: h.playerName || k }));
      let U = i(b, { id: w, name: h.name || E.name || w, type: h.type || "player_character", locationId: j, traits: { ambition: 60, social: 55, ...h.traits || {} }, stats: { health: 100, maxHealth: 100, energy: 100, maxEnergy: 100, power: 12, defense: 5, speed: 10, intelligence: 16, social: 50, ...h.stats || {} }, resources: { currency: 100, food: 5, ...h.resources || {} }, demographics: { age: h.age ?? h.demographics?.age ?? 18, generation: h.demographics?.generation ?? 1, sex: h.sex || h.demographics?.sex || null, ...h.demographics || {} }, tags: ["player_character", ...h.tags || []], meta: { ...h.meta || {}, playerId: k, control: "player" } });
      return o(b, U.id, h.species || x.defaultSpecies || f.defaultSpecies), m(b, E.id, U.id, { active: h.active !== false }), y(b).stats.charactersCreated += 1, v(b, E, "player.character_created", { entityId: U.id }), n(b, { type: "player.character_created", payload: { playerId: E.id, entityId: U.id } }), U;
    }
    function p(b, k = {}) {
      let h = g(b, k.player || { id: k.playerId, name: k.playerName }), x = M(b, h.id, k.character || k.entity || {}, k.options || {});
      return { player: h, entity: x };
    }
    function m(b, k, h, x = {}) {
      let E = V(b, k), j = b.entities[h];
      if (!E) throw new Error(`Missing player ${k}`);
      if (!j) throw new Error(`Missing entity ${h}`);
      let w = c(y(b).byEntityId, h);
      if (w && w !== k || j.meta?.playerId && j.meta.playerId !== k) throw new Error("Character already controlled");
      return E.controlledEntityIds.includes(h) || E.controlledEntityIds.push(h), x.active !== false && (E.activeEntityId = h, E.controlMode = d.CHARACTER, E.status = j.status === "alive" ? u.ACTIVE : u.DEAD), E.updatedAt = b.tick, j.meta = { ...j.meta || {}, playerId: k, control: "player" }, y(b).byEntityId[h] = k, y(b).stats.switched += x.active === false ? 0 : 1, v(b, E, "player.bound_entity", { entityId: h, active: x.active !== false }), E;
    }
    function T(b, k, h) {
      let x = V(b, k), E = b.entities[h];
      if (!x) throw new Error(`Missing player ${k}`);
      if (!E) throw new Error(`Missing entity ${h}`);
      if (!x.controlledEntityIds.includes(h) || c(y(b).byEntityId, h) !== k || E.meta?.playerId !== k) throw new Error(`Player ${k} does not control ${h}`);
      if (E.status !== "alive") throw new Error("Character is not alive");
      return x.activeEntityId = h, x.controlMode = d.CHARACTER, x.status = E.status === "alive" ? u.ACTIVE : u.DEAD, x.updatedAt = b.tick, y(b).stats.switched += 1, v(b, x, "player.switched_character", { entityId: h }), x;
    }
    function A(b, k, h = null) {
      let x = V(b, k);
      if (!x) throw new Error(`Missing player ${k}`);
      if (h && !b.locations[h]) throw new Error(`Missing location ${h}`);
      return x.controlMode = d.OBSERVER, x.status = u.OBSERVING, x.observerLocationId = h || x.observerLocationId || b.entities[x.activeEntityId]?.locationId || D(b), x.updatedAt = b.tick, v(b, x, "player.observer_mode", { locationId: x.observerLocationId }), x;
    }
    function S(b) {
      let k = y(b), h = [];
      for (let x of Object.values(k.byId)) {
        let E = x.status, j = x.activeEntityId ? b.entities[x.activeEntityId] : null;
        if (x.controlMode === d.CHARACTER && j?.status !== "alive") {
          let w = H(b, x);
          w ? (x.activeEntityId = w.id, x.status = u.ACTIVE, v(b, x, "player.auto_switched_after_death", { entityId: w.id })) : (x.status = u.DEAD, k.stats.deathsObserved += E !== u.DEAD ? 1 : 0, E !== u.DEAD && v(b, x, "player.character_dead", { entityId: j?.id || null }));
        }
        x.updatedAt = b.tick, E !== x.status && h.push(x.id);
      }
      return { changed: h, stats: { ...k.stats } };
    }
    function V(b, k) {
      return c(y(b).byId, k) || null;
    }
    function $(b, k) {
      let h = y(b).byEntityId[k];
      return h ? V(b, h) : null;
    }
    function N(b, k) {
      let h = V(b, k);
      return !h || !h.activeEntityId ? null : b.entities[h.activeEntityId] || null;
    }
    function O(b, k) {
      let h = V(b, k);
      if (!h) return null;
      let x = N(b, k);
      return { player: R(h), activeEntity: x ? F(x) : null, controlledEntities: h.controlledEntityIds.map((E) => b.entities[E]).filter(Boolean).map(F), observerLocation: h.observerLocationId ? W(b.locations[h.observerLocationId]) : null };
    }
    function R(b) {
      return { id: b.id, name: b.name, status: b.status, controlMode: b.controlMode, activeEntityId: b.activeEntityId, controlledEntityIds: [...b.controlledEntityIds], observerLocationId: b.observerLocationId, createdAt: b.createdAt, updatedAt: b.updatedAt, preferences: { ...b.preferences }, meta: { ...b.meta } };
    }
    function F(b) {
      return { id: b.id, name: b.name, status: b.status, species: b.species || b.meta?.species || "unknown", locationId: b.locationId, stats: { ...b.stats || {} }, resources: { ...b.resources || {} }, demographics: { ...b.demographics || {} }, organizations: [...b.organizationIds || []], meta: { ...b.meta || {} } };
    }
    function W(b) {
      return b ? { id: b.id, name: b.name, type: b.type, neighbors: [...b.neighbors || []], resources: { ...b.resources || {} } } : null;
    }
    function H(b, k) {
      return k.controlledEntityIds.map((h) => c(b.entities, h)).find((h) => h?.status === "alive" && h.meta?.playerId === k.id && c(b.players.byEntityId, h.id) === k.id) || null;
    }
    function D(b) {
      return Object.keys(b.locations || {})[0] || null;
    }
    function v(b, k, h, x = {}) {
      let E = { id: `player_memory_${b.tick}_${k.memory.length + 1}`, tick: b.tick, type: h, payload: { playerId: k.id, ...x } };
      return k.memory.push(E), k.memory.length > 500 && k.memory.shift(), E;
    }
    t.exports = { PLAYER_STATUS: u, PLAYER_CONTROL_MODE: d, DEFAULT_PLAYER_OPTIONS: f, ensurePlayerState: y, createPlayer: g, createPlayerCharacter: M, createPlayerWithCharacter: p, bindPlayerToEntity: m, switchPlayerCharacter: T, setPlayerObserverMode: A, processPlayersTick: S, getPlayer: V, getPlayerByEntity: $, getActivePlayerCharacter: N, getPlayerView: O };
  }), Dv = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), { recordMemory: i } = hn(), { getPlayerView: n } = Zs(), o = { SYSTEM: "system", COMMAND: "command", QUEST: "quest", ENCOUNTER: "encounter", EXPLORATION: "exploration", REWARD: "reward", LOCATION: "location" }, s = { maxEntriesPerPlayer: 300 };
    function l(M) {
      return M.journals || (M.journals = { byPlayer: {}, stats: { entries: 0, pruned: 0 } }), M.journals;
    }
    function a(M, p, m = {}, T = {}) {
      let A = l(M);
      A.byPlayer[p] || (A.byPlayer[p] = []);
      let S = n(M, p)?.activeEntity || null, V = { id: m.id || r(M, "journal", "player-journal.create"), tick: m.tick ?? M.tick, playerId: p, entityId: m.entityId || S?.id || null, locationId: m.locationId || S?.locationId || null, type: m.type || o.SYSTEM, title: m.title || m.type || "journal", summary: m.summary || m.title || m.type || "journal entry", importance: Number(m.importance || 10), tags: Array.isArray(m.tags) ? [...m.tags] : [], payload: { ...m.payload || {} } };
      return A.byPlayer[p].push(V), A.stats.entries += 1, d(M, p, T.maxEntriesPerPlayer || s.maxEntriesPerPlayer), i(M, { type: `player.journal.${V.type}`, payload: { playerId: p, journalId: V.id, title: V.title, locationId: V.locationId } }), V;
    }
    function c(M, p, m = {}) {
      let T = [...l(M).byPlayer[p] || []];
      return T.filter((A) => !m.type || A.type === m.type).filter((A) => !m.tag || A.tags.includes(m.tag)).filter((A) => m.sinceTick === void 0 || A.tick >= m.sinceTick).filter((A) => m.locationId === void 0 || A.locationId === m.locationId).sort((A, S) => Number(S.tick || 0) - Number(A.tick || 0)).slice(0, m.limit || T.length);
    }
    function u(M) {
      let p = l(M), m = Object.values(p.byPlayer).flat();
      return { players: Object.keys(p.byPlayer).length, total: m.length, byType: g(m.map((T) => T.type)), stats: { ...p.stats } };
    }
    function d(M, p, m = s.maxEntriesPerPlayer) {
      let T = l(M), A = T.byPlayer[p] || [];
      if (A.length <= m) return [];
      let S = A.length - m, V = A.splice(0, S);
      return T.stats.pruned += V.length, V;
    }
    function f(M = []) {
      return M.length ? M.slice().reverse().map((p) => `[${p.tick}] ${p.title} (${p.type})
${p.summary}`).join(`

`) : "No journal entries.";
    }
    function y(M, p, m = 10) {
      return { playerId: p, entries: c(M, p, { limit: m }).map((T) => ({ id: T.id, tick: T.tick, type: T.type, title: T.title, summary: T.summary, locationId: T.locationId, importance: T.importance, tags: [...T.tags || []] })) };
    }
    function g(M) {
      let p = {};
      for (let m of M || []) {
        let T = m == null ? "unknown" : String(m);
        p[T] = (p[T] || 0) + 1;
      }
      return p;
    }
    t.exports = { JOURNAL_TYPES: o, DEFAULT_JOURNAL_OPTIONS: s, ensureJournalState: l, recordPlayerJournal: a, getPlayerJournal: c, getJournalStats: u, trimPlayerJournal: d, formatJournalEntries: f, summarizePlayerJournal: y };
  }), go = qe((e, t) => {
    "use strict";
    var r = Object.freeze(["equip_item", "unequip_item", "use_item", "buy_item", "sell_item", "give_item"]), i = Object.freeze(["weapon", "armor", "accessory", "tool"]), n = Object.freeze(["power", "defense", "speed", "intelligence", "social", "maxHealth", "maxEnergy"]), o = 128, s = 1e3, l = 1e6, a = 64, c = (O, R) => O && Object.hasOwn(O, R) ? O[R] : void 0, u = (O) => typeof O == "number" && Number.isFinite(O) && O >= 0 && O <= Number.MAX_SAFE_INTEGER, d = (O) => Number.isSafeInteger(O) && O > 0 && O <= l, f = (O) => ({ reason: O });
    function y(O, R) {
      return Object.values(O.items?.instances || {}).filter((F) => F.ownerType === "entity" && F.ownerId === R);
    }
    function g(O, R, F) {
      let W = c(O.items?.instances, F);
      return W && W.ownerType === "entity" && W.ownerId === R && O.items.byOwner?.[`entity:${R}`]?.includes(F) ? W : null;
    }
    function M(O, R) {
      let F = c(O.items?.definitions, R.definitionId) || {}, W = (D, v) => Object.fromEntries(v.filter((b) => u(D?.[b])).map((b) => [b, D[b]])), H = (D) => typeof D == "string" ? D.slice(0, 200) : null;
      return { id: R.id, definitionId: R.definitionId, name: H(R.name || F.name), type: H(R.type), rarity: H(R.rarity), slot: i.includes(R.slot) ? R.slot : null, quantity: R.quantity, equipped: R.equipped === true, stats: W(R.stats, [...n, "health", "energy"]), effects: W(R.effects, ["health", "energy"]) };
    }
    function p(O, R = {}) {
      return { id: O.id, name: typeof O.name == "string" ? O.name.slice(0, 200) : null, locationId: O.locationId, stock: Object.keys(O.stock || {}).sort().slice(0, a).map((F) => {
        let W = O.stock[F], H = c(R.items?.definitions, F) || {}, D = (v, b) => Object.fromEntries(b.filter((k) => u(v?.[k])).map((k) => [k, v[k]]));
        return { definitionId: F, price: W.price, quantity: W.quantity, name: typeof H.name == "string" ? H.name.slice(0, 200) : null, type: typeof H.type == "string" ? H.type.slice(0, 200) : null, slot: i.includes(H.slot) ? H.slot : null, stats: D(H.stats, [...n, "health", "energy"]), effects: D(H.effects, ["health", "energy"]) };
      }), stockCount: Object.keys(O.stock || {}).length };
    }
    function m(O, R) {
      if (!R) return { items: [], equipment: {}, shops: [], itemCount: 0, shopCount: 0 };
      let F = y(O, R.id).sort((H, D) => H.id < D.id ? -1 : H.id > D.id ? 1 : 0), W = Object.values(O.shops?.byId || {}).filter((H) => R.locationId && H.locationId === R.locationId).sort((H, D) => H.id < D.id ? -1 : H.id > D.id ? 1 : 0);
      return { items: F.slice(0, o).map((H) => M(O, H)), itemCount: F.length, equipment: Object.fromEntries(i.filter((H) => g(O, R.id, R.meta?.equipment?.[H])).map((H) => [H, R.meta.equipment[H]])), shops: W.slice(0, 8).map((H) => p(H, O)), shopCount: W.length };
    }
    function T(O) {
      return O && d(O.quantity) && O.id && O.definitionId;
    }
    function A(O, R = false) {
      let F = O.equipmentApplied || O.stats || {}, W = {};
      for (let [H, D] of Object.entries(F)) {
        if (!u(D) || D > 1e6 || ![...n, "health", "energy"].includes(H)) return null;
        !R && !O.equipmentApplied && ["health", "energy"].includes(H) && (H = H === "health" ? "maxHealth" : "maxEnergy"), W[H] = (W[H] || 0) + D;
      }
      return W;
    }
    function S(O, R = {}, F = {}) {
      let W = { ...O.stats };
      for (let H of /* @__PURE__ */ new Set([...Object.keys(R), ...Object.keys(F)])) {
        let D = (W[H] ?? 0) - (R[H] || 0) + (F[H] || 0);
        if (!u(D)) return null;
        W[H] = D;
      }
      return !u(W.maxHealth) || W.maxHealth < 1 || !u(W.maxEnergy) || (W.health = Math.min(W.health, W.maxHealth), W.energy = Math.min(W.energy, W.maxEnergy), !u(W.health) || W.health <= 0 || !u(W.energy)) ? null : W;
    }
    function V(O, R, F, W = {}) {
      if (!r.includes(F)) return f("unknown_action");
      if (!R || R.status !== "alive" || !u(R.stats?.health) || R.stats.health <= 0) return f("actor_not_alive");
      let H = { type: F, entityId: R.id, payload: { ...W } }, D;
      if (F !== "buy_item") {
        let v = F === "unequip_item" ? c(R.meta?.equipment, W.slot) : W.itemId;
        if (D = g(O, R.id, v), !T(D)) return f("item_not_owned");
        H.itemId = D.id;
      }
      if (F === "equip_item" || F === "unequip_item") {
        let v = c(O.items?.definitions, D.definitionId), b = D.slot || v?.slot;
        if (v?.type !== "equipment" || D.type !== "equipment" || !i.includes(b) || D.quantity !== 1) return f("invalid_equipment");
        H.slot = b;
        let k = c(R.meta?.equipment, b);
        if (F === "equip_item" && k === D.id && D.equipped) return H.unchanged = true, H;
        if (F === "equip_item" && D.equipped) return f("invalid_equipment_state");
        let h = k ? g(O, R.id, k) : null;
        if (k && (!h || !h.equipped)) return f("invalid_equipment_state");
        let x = h ? A(h, true) : {}, E = F === "equip_item" ? A(D) : {};
        if (!x || !E) return f("invalid_equipment");
        if (H.stats = S(R, x, E), !H.stats) return f("invalid_equipment_state");
        H.previousId = h?.id || null, H.applied = E;
      } else if (F === "use_item") {
        if (D.type !== "consumable" || D.equipped || c(O.items?.definitions, D.definitionId)?.type !== "consumable") return f("not_consumable");
        let v = D.effects || {}, b = { ...R.stats }, k = {};
        if (!Object.keys(v).length) return f("invalid_item_effect");
        for (let [h, x] of Object.entries(v)) {
          let E = h === "health" ? "maxHealth" : h === "energy" ? "maxEnergy" : null;
          if (!E || !u(x) || x > 1e6 || !u(b[h]) || !u(b[E])) return f("invalid_item_effect");
          k[h] = Math.min(x, Math.max(0, b[E] - b[h])), b[h] += k[h];
        }
        if (!Object.values(k).some((h) => h > 0)) return f("no_item_effect");
        H.stats = b, H.effects = k;
      } else if (F === "give_item") {
        let v = c(O.entities, W.targetId);
        if (!v || v.id === R.id || v.status !== "alive" || !u(v.stats?.health) || v.stats.health <= 0) return f("invalid_target");
        if (!R.locationId || R.locationId !== v.locationId) return f("target_not_at_location");
        if (D.equipped) return f("item_equipped");
        if (y(O, v.id).length >= o) return f("inventory_full");
        H.targetId = v.id;
      } else {
        let v = c(O.shops?.byId, W.shopId), b = W.quantity === void 0 ? 1 : W.quantity;
        if (!v) return f("missing_shop");
        if (!R.locationId || v.locationId !== R.locationId) return f("shop_not_at_location");
        if (!Number.isSafeInteger(b) || b < 1 || b > 100) return f("invalid_quantity");
        if (!u(v.currency) || !u(R.resources?.currency)) return f("invalid_currency");
        let k = F === "buy_item" ? W.definitionId : D.definitionId, h = c(O.items?.definitions, k), x = c(v.stock, k);
        if (!h) return f("missing_item_definition");
        let E = x?.price ?? h.price;
        if (!Number.isSafeInteger(E) || E < 1 || E > 1e6) return f("invalid_price");
        if (x && (!Number.isSafeInteger(x.quantity) || x.quantity < 0 || x.quantity > l)) return f("invalid_stock");
        if (H.shopId = v.id, H.definitionId = k, H.quantity = b, H.price = E, F === "buy_item") {
          if (!x || x.quantity < b) return f("insufficient_stock");
          if (!h.stackable && b !== 1) return f("nonstackable_quantity");
          let j = h.stackable && y(O, R.id).find((w) => w.definitionId === k && !w.equipped);
          if (j && (!T(j) || j.quantity + b > l) || !j && (y(O, R.id).length >= o || Object.keys(O.items.instances).length >= s)) return f("inventory_full");
          if (H.cost = E * b, R.resources.currency < H.cost) return f("insufficient_currency");
          if (!u(v.currency + H.cost)) return f("invalid_currency");
        } else {
          if (D.equipped) return f("item_equipped");
          if (b > D.quantity) return f("insufficient_items");
          if (!x && Object.keys(v.stock).length >= a || (x?.quantity || 0) + b > l) return f("shop_stock_full");
          if (H.revenue = Math.max(1, Math.floor(E / 2)) * b, v.currency < H.revenue) return f("shop_insufficient_currency");
          if (!u(R.resources.currency + H.revenue)) return f("invalid_currency");
        }
      }
      return H;
    }
    function $(O, R) {
      let { removeItem: F, grantItem: W, transferItem: H } = Xc(), D = O.entities[R.entityId], v = O.items?.instances[R.itemId], b = { entityId: D.id, ...v ? { itemId: v.id, definitionId: v.definitionId } : {} };
      if (R.unchanged) return { ...b, slot: R.slot, unchanged: true };
      if (R.type === "equip_item" || R.type === "unequip_item") {
        D.meta ||= {}, D.meta.equipment ||= {};
        let k = O.items.instances[R.previousId];
        k && (k.equipped = false, delete k.equipmentApplied, k.updatedAt = O.tick), D.stats = R.stats, R.type === "equip_item" ? (v.equipped = true, v.equipmentApplied = R.applied, v.updatedAt = O.tick, D.meta.equipment[R.slot] = v.id) : delete D.meta.equipment[R.slot], Object.assign(b, { slot: R.slot, previousId: R.previousId });
      } else if (R.type === "use_item") D.stats = R.stats, F(O, v.id, 1), b.effects = R.effects;
      else if (R.type === "give_item") H(O, v.id, "entity", R.targetId), b.targetId = R.targetId, b.quantity = v.quantity;
      else {
        let k = O.shops.byId[R.shopId];
        if (R.type === "buy_item") {
          let h = W(O, "entity", D.id, R.definitionId, R.quantity);
          D.resources.currency -= R.cost, k.currency += R.cost, k.stock[R.definitionId].quantity -= R.quantity, O.shops.stats.bought += R.quantity, Object.assign(b, { itemId: h.id, cost: R.cost });
        } else F(O, v.id, R.quantity), D.resources.currency += R.revenue, k.currency -= R.revenue, k.stock[R.definitionId] ||= { definitionId: R.definitionId, name: O.items.definitions[R.definitionId].name, price: R.price, quantity: 0 }, k.stock[R.definitionId].quantity += R.quantity, O.shops.stats.sold += R.quantity, b.revenue = R.revenue;
        k.updatedAt = O.tick, Object.assign(b, { shopId: k.id, definitionId: R.definitionId, quantity: R.quantity });
      }
      return b;
    }
    function N(O, R, F, W) {
      let H = V(O, R, F, W);
      if (H.reason) throw Object.assign(new Error(H.reason), { code: "WORLD_ITEM_OPERATION_REJECTED", reason: H.reason });
      let D = $(O, H);
      if (!H.unchanged) {
        hn().recordMemory(O, { type: F, actorIds: [R.id], payload: D });
        let v = R.meta?.playerId;
        if (O.players?.byId?.[v]?.controlledEntityIds?.includes(R.id)) {
          let { recordPlayerJournal: b, JOURNAL_TYPES: k } = Dv();
          b(O, v, { type: k.SYSTEM, title: F, summary: `${R.name}: ${F}`, entityId: R.id, locationId: R.locationId, tags: ["inventory", F], payload: D });
        }
      }
      return D;
    }
    t.exports = { TYPES: r, SLOTS: i, MAX_OWNER_ITEMS: o, MAX_WORLD_ITEMS: s, MAX_STACK: l, MAX_SHOP_STOCK: a, ownedItems: y, ownedItem: g, itemView: M, shopView: p, commerceView: m, planInventoryOperation: V, applyInventoryOperation: $, performInventoryOperation: N };
  }), Hv = qe((e, t) => {
    "use strict";
    (function(r, i) {
      let n = i();
      typeof t == "object" && t.exports ? t.exports = n : Object.defineProperty(r, "PhyrexTemplateValidation", { value: n });
    })(globalThis, function() {
      let r = Object.freeze({ version: 1, workResource: "currency", workYield: 10, workEnergy: 6, gatherYield: 3, gatherEnergy: 4, trainingExperience: 2, trainingEnergy: 8, experiencePerPower: 10, trainingPowerCap: 1e3, restHealth: 12, restEnergy: 20, attackEnergy: 8, moveEnergy: 2, transferEnergy: 1, interactEnergy: 2, interactStrength: 3, maxResourceKinds: 128 }), i = (a) => a && typeof a == "object" && !Array.isArray(a), n = (a) => typeof a == "string" && a.trim().length > 0 && a.length <= 200 && !/[\u0000-\u001f]/.test(a) && !Object.hasOwn(Object.prototype, a);
      function o(a = {}) {
        if (!i(a) || Object.keys(a).some((u) => !Object.hasOwn(r, u))) throw s();
        let c = { ...r, ...a };
        if (c.version !== 1 || !n(c.workResource)) throw s();
        for (let [u, d] of Object.entries(c)) {
          if (["version", "workResource"].includes(u)) continue;
          let f = ["trainingPowerCap", "experiencePerPower"].includes(u) ? 1e6 : u === "maxResourceKinds" ? 1e3 : 100, y = ["restHealth", "restEnergy"].includes(u) ? 0 : 1;
          if (!Number.isSafeInteger(d) || d < y || d > f) throw s();
        }
        return c;
      }
      function s() {
        return Object.assign(new Error("Invalid player action rules"), { code: "WORLD_RUNTIME_INVALID_ACTION_RULES" });
      }
      function l(a) {
        a = Object.freeze([...a]);
        let c = 1024 * 1024, u = (g) => typeof g == "string" && /^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,127}$/.test(g) && !Object.hasOwn(Object.prototype, g) && g !== "prototype", d = { invalid_json: "只接受有限数值与普通 JSON 数据，不能包含循环引用或特殊属性。", capacity: "超过此字段允许的容量。", object: "此字段必须是对象。", array: "此字段必须是数组。", unknown_field: "包含当前正式模板入口不支持的字段。", identifier: "编号须为 1–128 位字母、数字、下划线、点或短横线，并以字母或数字开头。", text: "此字段必须是长度合规的非空文本。", number: "数值类型或范围不符合要求。", duplicate: "编号、成员或连接重复。", reference: "引用的地点、人物或组织不存在。", value: "此字段的值不受支持。", selection: "请明确选择模板包中的一个模板编号。", rules: "行动规则不符合引擎现有的服务端约束。", reserved: "此人物编号占用内置观察者创建角色时的保留编号，请使用其他编号。" };
        function f(g, M = {}) {
          let p = [], m = (j, w) => {
            p.length < 64 && p.push({ path: j, code: w, message: d[w] });
          }, T = 0, A = /* @__PURE__ */ new Set();
          function S(j, w = 0) {
            if (++T > 1e5 || w > 16) return false;
            if (j === null || typeof j == "boolean" || typeof j == "string") return true;
            if (typeof j == "number") return Number.isFinite(j);
            if (typeof j != "object" || A.has(j) || !Array.isArray(j) && ![Object.prototype, null].includes(Object.getPrototypeOf(j))) return false;
            A.add(j);
            let Y = Object.getOwnPropertyDescriptors(j);
            if (Array.isArray(j) && (Object.keys(Y).length !== j.length + 1 || Object.keys(Y).some((U) => U !== "length" && !/^(0|[1-9][0-9]*)$/.test(U)))) return false;
            for (let U of Reflect.ownKeys(Y)) {
              if (Array.isArray(j) && U === "length") continue;
              let q = Y[U];
              if (typeof U != "string" || ["__proto__", "constructor", "prototype"].includes(U) || !q.enumerable || !Object.hasOwn(q, "value") || !S(q.value, w + 1)) return false;
            }
            return A.delete(j), true;
          }
          if (!S(g)) return { valid: false, issues: [{ path: "$", code: "invalid_json", message: d.invalid_json }] };
          if (new TextEncoder().encode(JSON.stringify(g)).byteLength > c) return { valid: false, issues: [{ path: "$", code: "capacity", message: d.capacity }] };
          function V(j, w, Y) {
            return i(j) ? (Object.keys(j).some((U) => !Y.includes(U)) && m(w, "unknown_field"), true) : (m(w, "object"), false);
          }
          function $(j, w, Y, U = 0) {
            return Array.isArray(j) ? j.length < U || j.length > Y ? (m(w, "capacity"), j.slice(0, Y)) : j : (m(w, "array"), []);
          }
          let N = (j, w) => {
            u(j) || m(w, "identifier");
          }, O = (j, w, Y = 256) => {
            (typeof j != "string" || !j.trim() || j.length > Y || /[\u0000-\u001f]/.test(j)) && m(w, "text");
          }, R = (j, w, Y = 0, U = 1e6, q = false) => {
            (typeof j != "number" || !Number.isFinite(j) || j < Y || j > U || q && !Number.isSafeInteger(j)) && m(w, "number");
          }, F = (j, w, Y) => {
            j !== void 0 && Y(j, w);
          };
          function W(j, w, Y = 32) {
            $(j, w, Y).forEach((U, q) => O(U, `${w}[${q}]`, 128));
          }
          function H(j, w, Y = 1e6, U) {
            if (!i(j)) {
              m(w, "object");
              return;
            }
            let q = Object.entries(j);
            q.length > 128 && m(w, "capacity"), q.slice(0, 128).forEach(([B, _], Q) => {
              N(B, `${w}[${Q}]`), R(_, `${w}[${Q}]`, 0, Y), U && !U.includes(B) && m(w, "unknown_field");
            });
          }
          function D(j, w, Y = (U) => U.id) {
            let U = /* @__PURE__ */ new Set();
            return j.forEach((q, B) => {
              let _ = i(q) ? Y(q) : void 0;
              N(_, `${w}[${B}].id`), U.has(_) && m(`${w}[${B}].id`, "duplicate"), U.add(_);
            }), U;
          }
          let v = (j, w, Y) => {
            N(j, w), Y.has(j) || m(w, "reference");
          }, b = i(g) && Object.hasOwn(g, "templates"), k;
          b ? (V(g, "$", ["schemaVersion", "packId", "packName", "description", "author", "tags", "templates"]), g.schemaVersion !== 1 && m("$.schemaVersion", "value"), F(g.packId, "$.packId", N), F(g.packName, "$.packName", O), F(g.description, "$.description", (j, w) => O(j, w, 2e3)), F(g.author, "$.author", O), F(g.tags, "$.tags", W), k = $(g.templates, "$.templates", 16, 1)) : k = [g];
          let h = D(k, "$.templates");
          if (k.forEach((j, w) => {
            let Y = b ? `$.templates[${w}]` : "$";
            if (!V(j, Y, ["id", "name", "description", "version", "tags", "seedTicks", "definition", "playerRules", "starterShops", "observerLocationId"])) return;
            O(j.name, `${Y}.name`), F(j.description, `${Y}.description`, (G, J) => O(G, J, 2e3)), F(j.tags, `${Y}.tags`, W), F(j.version, `${Y}.version`, (G, J) => R(G, J, 1, 1e6, true)), F(j.seedTicks, `${Y}.seedTicks`, (G, J) => R(G, J, 0, 100, true));
            let U = j.definition, q = `${Y}.definition`;
            if (!V(U, q, ["world", "locations", "connections", "entities", "organizations", "organizationRelations", "resources"])) return;
            if (U.world !== void 0 && V(U.world, `${q}.world`, ["id", "seed", "calendar"])) {
              F(U.world.id, `${q}.world.id`, N), F(U.world.seed, `${q}.world.seed`, (J, X) => typeof J == "string" ? O(J, X) : R(J, X, 0, Number.MAX_SAFE_INTEGER, true));
              let G = U.world.calendar;
              if (G !== void 0 && V(G, `${q}.world.calendar`, ["year", "season", "day", "phase", "daysPerSeason", "seasonsPerYear"])) {
                for (let J of ["year", "day", "daysPerSeason", "seasonsPerYear"]) F(G[J], `${q}.world.calendar.${J}`, (X, le) => R(X, le, 1, 1e6, true));
                F(G.season, `${q}.world.calendar.season`, (J, X) => R(J, X, 0, 1e6, true)), G.phase !== void 0 && !["day", "night"].includes(G.phase) && m(`${q}.world.calendar.phase`, "value"), ((G.day ?? 1) > (G.daysPerSeason ?? 90) || (G.season ?? 0) >= (G.seasonsPerYear ?? 4)) && m(`${q}.world.calendar`, "value");
              }
            }
            let B = $(U.locations, `${q}.locations`, 128, 1), _ = D(B, `${q}.locations`);
            B.forEach((G, J) => {
              let X = `${q}.locations[${J}]`;
              V(G, X, ["id", "name", "type", "resources", "danger", "tags"]) && (F(G.name, `${X}.name`, O), F(G.type, `${X}.type`, N), F(G.resources, `${X}.resources`, H), F(G.danger, `${X}.danger`, (le, de) => R(le, de, 0, 100)), F(G.tags, `${X}.tags`, W));
            });
            let Q = /* @__PURE__ */ new Set();
            $(U.connections ?? [], `${q}.connections`, 2048).forEach((G, J) => {
              let X = `${q}.connections[${J}]`, le = $(G, X, 2, 2);
              if (le.length !== 2) return;
              le.forEach((ce, re) => v(ce, `${X}[${re}]`, _));
              let de = JSON.stringify([...le].sort());
              (le[0] === le[1] || Q.has(de)) && m(X, "duplicate"), Q.add(de);
            });
            let K = $(U.entities ?? [], `${q}.entities`, 1e3), Z = D(K, `${q}.entities`);
            K.forEach((G, J) => {
              let X = `${q}.entities[${J}]`;
              if (!V(G, X, ["id", "name", "species", "locationId", "traits", "stats", "resources", "demographics", "tags"])) return;
              typeof G.id == "string" && /^observer_character_[1-9][0-9]*$/.test(G.id) && m(`${X}.id`, "reserved"), v(G.locationId, `${X}.locationId`, _), F(G.name, `${X}.name`, O), G.species !== void 0 && !a.includes(G.species) && m(`${X}.species`, "reference"), F(G.traits, `${X}.traits`, (de, ce) => H(de, ce, 100)), F(G.resources, `${X}.resources`, H), F(G.stats, `${X}.stats`, (de, ce) => H(de, ce, 1e6, ["health", "maxHealth", "energy", "maxEnergy", "power", "defense", "speed", "intelligence", "social"]));
              let le = G.stats;
              i(le) && ((le.health ?? 100) > (le.maxHealth ?? 100) || (le.energy ?? 100) > (le.maxEnergy ?? 100) || (le.health ?? 100) <= 0 || (le.maxEnergy ?? 100) <= 0) && m(`${X}.stats`, "value"), F(G.tags, `${X}.tags`, W), G.demographics !== void 0 && V(G.demographics, `${X}.demographics`, ["age", "sex", "generation"]) && (F(G.demographics.age, `${X}.demographics.age`, (de, ce) => R(de, ce, 0, 1e4)), F(G.demographics.generation, `${X}.demographics.generation`, (de, ce) => R(de, ce, 1, 1e4, true)), G.demographics.sex !== void 0 && !["female", "male"].includes(G.demographics.sex) && m(`${X}.demographics.sex`, "value"));
            });
            let P = $(U.organizations ?? [], `${q}.organizations`, 128);
            D(P, `${q}.organizations`, (G) => G.id ?? G.key);
            let C = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Map();
            P.forEach((G, J) => {
              let X = `${q}.organizations[${J}]`;
              if (!V(G, X, ["id", "key", "type", "name", "leaderId", "homeLocationId", "currency", "members", "roles"])) return;
              for (let ce of new Set([G.id, G.key].filter((re) => re !== void 0))) N(ce, X), C.has(ce) && m(X, "duplicate"), C.add(ce), I.set(ce, G.id ?? G.key);
              N(G.type, `${X}.type`), F(G.name, `${X}.name`, O), v(G.leaderId, `${X}.leaderId`, Z), v(G.homeLocationId, `${X}.homeLocationId`, _), F(G.currency, `${X}.currency`, R);
              let le = $(G.members ?? [], `${X}.members`, 1e3), de = /* @__PURE__ */ new Set();
              le.forEach((ce, re) => {
                v(ce, `${X}.members[${re}]`, Z), de.has(ce) && m(`${X}.members[${re}]`, "duplicate"), de.add(ce);
              }), de.add(G.leaderId), G.roles !== void 0 && i(G.roles) ? Object.entries(G.roles).forEach(([ce, re], ee) => {
                de.has(ce) || m(`${X}.roles[${ee}]`, "reference"), (ce === G.leaderId ? re !== "leader" : !["member", "student"].includes(re)) && m(`${X}.roles[${ee}]`, "value");
              }) : G.roles !== void 0 && m(`${X}.roles`, "object");
            });
            let L = /* @__PURE__ */ new Set();
            $(U.organizationRelations ?? [], `${q}.organizationRelations`, 512).forEach((G, J) => {
              let X = `${q}.organizationRelations[${J}]`;
              if (!V(G, X, ["from", "to", "type", "value"])) return;
              v(G.from, `${X}.from`, C), v(G.to, `${X}.to`, C), ["ally", "rival"].includes(G.type) || m(`${X}.type`, "value"), F(G.value, `${X}.value`, (re, ee) => R(re, ee, 1, 100));
              let le = I.get(G.from), de = I.get(G.to), ce = JSON.stringify([le, de, G.type]);
              (le === de || L.has(ce)) && m(X, "duplicate"), L.add(ce);
            }), F(U.resources, `${q}.resources`, H), F(j.observerLocationId, `${Y}.observerLocationId`, (G, J) => v(G, J, _));
            let z = /* @__PURE__ */ new Set();
            if ($(j.starterShops ?? [], `${Y}.starterShops`, 8).forEach((G, J) => {
              v(G, `${Y}.starterShops[${J}]`, _), z.has(G) && m(`${Y}.starterShops[${J}]`, "duplicate"), z.add(G);
            }), j.playerRules !== void 0) try {
              o(j.playerRules);
            } catch {
              m(`${Y}.playerRules`, "rules");
            }
          }), M.templateId !== void 0 && (!u(M.templateId) || !h.has(M.templateId)) && m("$.selection", "selection"), k.length !== 1 && M.templateId === void 0 && m("$.selection", "selection"), F(M.worldId, "$.options.worldId", N), F(M.seed, "$.options.seed", (j, w) => typeof j == "string" ? O(j, w) : R(j, w, 0, Number.MAX_SAFE_INTEGER, true)), p.length) return { valid: false, issues: p };
          let x = JSON.parse(JSON.stringify(k.find((j) => j.id === M.templateId) || k[0])), E = x.definition;
          return { valid: true, issues: [], template: x, summary: { id: x.id, name: x.name, version: x.version ?? 1, worldId: M.worldId ?? E.world?.id ?? x.id, seedTicks: x.seedTicks ?? 0, locations: E.locations.length, connections: (E.connections ?? []).length, population: (E.entities ?? []).length, organizations: (E.organizations ?? []).length, starterShopLocations: (x.starterShops ?? []).length } };
        }
        function y(g, M) {
          let { template: p, ...m } = f(g, M);
          return m;
        }
        return Object.freeze({ MAX_TEMPLATE_BYTES: c, inspectEngineTemplate: f, validateEngineTemplate: y });
      }
      return Object.freeze({ DEFAULT_PLAYER_ACTION_RULES: r, normalizePlayerActionRules: o, createTemplateValidator: l });
    });
  }), _u = qe((e, t) => {
    "use strict";
    var { createEvent: r } = Us(), { nextWorldId: i } = Et(), { TYPES: n, planInventoryOperation: o, applyInventoryOperation: s } = go(), l = 1, a = Object.freeze({ equip_item: 60, unequip_item: 60, use_item: 65, buy_item: 55, sell_item: 55, give_item: 50, move: 70, gather: 50, work: 55, train: 60, rest: 65, interact: 45, transfer: 50, damage: 80 }), { DEFAULT_PLAYER_ACTION_RULES: c, normalizePlayerActionRules: u } = Hv(), d = ($, N) => $ && Object.hasOwn($, N) ? $[N] : void 0, f = ($) => $ && typeof $ == "object" && !Array.isArray($), y = ($) => typeof $ == "string" && $.trim().length > 0 && $.length <= 200 && !/[\u0000-\u001f]/.test($) && !Object.hasOwn(Object.prototype, $);
    function g($) {
      return u($.playerActionRules);
    }
    function M($, N) {
      let O = u(N);
      return $.playerActionRules = O, { ...O };
    }
    function p($) {
      let N = $.playerActionState;
      return N === void 0 ? { version: 1, lastTick: -1, experience: 0 } : !f(N) || N.version !== 1 || !Number.isSafeInteger(N.lastTick) || N.lastTick < -1 || !Number.isSafeInteger(N.experience) || N.experience < 0 || N.experience > 1e9 ? null : { version: 1, lastTick: N.lastTick, experience: N.experience };
    }
    function m($) {
      return typeof $ == "number" && Number.isFinite($) && $ >= 0 && $ <= Number.MAX_SAFE_INTEGER;
    }
    function T($, N) {
      let O = d($.resources, N);
      return O === void 0 ? 0 : O;
    }
    function A($, N, O, R) {
      return !m(T($, N)) || !m(T($, N) + O) ? false : d($.resources, N) !== void 0 || Object.keys($.resources || {}).length < R.maxResourceKinds;
    }
    function S($, N, O, R = {}, F = g($)) {
      if (!Object.hasOwn(a, O)) return { reason: "unknown_action" };
      if (!f(R)) return { reason: "invalid_payload" };
      if (!N || N.status !== "alive") return { reason: "actor_not_alive" };
      if (!p(N) || !["energy", "maxEnergy", "health", "maxHealth", "power", "defense"].every((v) => m(N.stats?.[v]))) return { reason: "invalid_actor_state" };
      if (N.stats.health === 0 || N.stats.maxHealth === 0) return { reason: "invalid_actor_state" };
      if (R.priority !== void 0 && R.priority !== a[O]) return { reason: "server_controlled_parameter" };
      let W = { equip_item: 0, unequip_item: 0, use_item: 0, buy_item: 0, sell_item: 0, give_item: 0, work: F.workEnergy, gather: F.gatherEnergy, train: F.trainingEnergy, damage: F.attackEnergy, move: F.moveEnergy, transfer: F.transferEnergy, interact: F.interactEnergy, rest: 0 }[O];
      if (R.energyCost !== void 0 && R.energyCost !== W) return { reason: "server_controlled_parameter" };
      let H = {}, D = { energyCost: W };
      if (n.includes(O)) {
        let v = o($, N, O, R);
        if (v.reason) return { reason: v.reason };
        Object.assign(H, R), D.inventory = v;
      }
      if (O === "move") {
        let v = R.locationId;
        if (!d($.locations, v)) return { reason: "missing_location" };
        if (!$.locations[N.locationId]?.neighbors?.includes(v)) return { reason: "not_neighbors" };
        H.locationId = v;
      }
      if (["work", "gather", "transfer"].includes(O)) {
        let v = R.resource || (O === "gather" ? "food" : F.workResource);
        if (!y(v)) return { reason: "invalid_resource" };
        if (O === "work" && v !== F.workResource) return { reason: "work_resource_not_allowed" };
        let b = O === "work" ? F.workYield : O === "gather" ? F.gatherYield : 1e6, k = R.amount ?? (O === "transfer" ? 1 : b);
        if (!m(k) || k <= 0 || k > b) return { reason: "invalid_quantity" };
        if (H.resource = v, H.amount = k, O === "gather") {
          let h = d($.locations[N.locationId]?.resources, v);
          if (!m(h) || h === 0) return { reason: "resource_unavailable" };
          D.amount = Math.min(h, k);
        } else D.amount = k;
        if (O !== "transfer" && !A(N, v, D.amount, F)) return { reason: "resource_capacity" };
        if (O === "transfer" && (!m(T(N, v)) || T(N, v) < k)) return { reason: "insufficient_resource" };
      }
      if (["interact", "transfer", "damage"].includes(O)) {
        let v = d($.entities, R.targetId);
        if (!v) return { reason: "missing_target" };
        if (v.id === N.id) return { reason: "self_target" };
        if (v.status !== "alive") return { reason: "target_not_alive" };
        if (!N.locationId || v.locationId !== N.locationId) return { reason: "target_not_at_location" };
        if (H.targetId = v.id, O === "transfer" && !A(v, H.resource, D.amount, F)) return { reason: "resource_capacity" };
        if (O === "damage") {
          if (!["health", "maxHealth", "defense"].every((k) => m(v.stats?.[k]))) return { reason: "invalid_target_state" };
          if (v.stats.health === 0 || v.stats.maxHealth === 0) return { reason: "invalid_target_state" };
          let b = Math.max(1, Math.floor(N.stats.power - v.stats.defense));
          if (N.stats.power <= 0) return { reason: "no_attack_power" };
          if (R.amount !== void 0 && (!m(R.amount) || R.amount <= 0 || R.amount > b)) return { reason: "invalid_quantity" };
          if (R.lethal !== void 0 && typeof R.lethal != "boolean") return { reason: "invalid_boolean" };
          H.lethal = R.lethal !== false, R.amount !== void 0 && (H.amount = R.amount), D.damage = Math.min(R.amount ?? b, Math.max(0, v.stats.health - (H.lethal ? 0 : 1)));
        }
        if (O === "interact") {
          if (R.effect !== void 0 && R.effect !== "social") return { reason: "invalid_effect" };
          let b = R.amount ?? F.interactStrength;
          if (!m(b) || b <= 0 || b > F.interactStrength) return { reason: "invalid_quantity" };
          H.amount = b;
        }
      }
      if (O === "rest" && (R.health !== void 0 && R.health !== F.restHealth || R.energy !== void 0 && R.energy !== F.restEnergy)) return { reason: "server_controlled_parameter" };
      if (O === "train") {
        if (R.power !== void 0) return { reason: "server_controlled_parameter" };
        let v = R.amount ?? F.trainingExperience, b = p(N).experience;
        if (!Number.isSafeInteger(v) || v <= 0 || v > F.trainingExperience) return { reason: "invalid_quantity" };
        if (b + v > 1e9 || N.stats.power >= F.trainingPowerCap) return { reason: "training_cap" };
        H.amount = v, D.experience = b + v, D.powerGain = Math.min(F.trainingPowerCap - N.stats.power, Math.floor((b + v) / F.experiencePerPower) - Math.floor(b / F.experiencePerPower));
      }
      return N.stats.energy < W ? { reason: "insufficient_energy" } : { action: { type: O, actorId: N.id, targetId: H.targetId || (O === "move" ? H.locationId : null), duration: 1, priority: a[O], payload: H }, terms: D };
    }
    function V($, N, O, R = {}) {
      let F = (Y) => ({ status: "failed", actionId: N.id, type: N.type, reason: Y });
      if (!O) return F("missing_actor");
      if (N.playerActionRuleVersion !== l || N.remaining !== 1) return F("invalid_rule_action");
      let W = p(O);
      if (!W) return F("invalid_actor_state");
      if (W.lastTick >= $.tick) return F("action_budget_exhausted");
      let H = g($), D = S($, O, N.type, N.payload, H);
      if (D.reason) return F(D.reason);
      let { terms: v } = D, b = D.action.payload, k = N.type, h, x, E = [O.id], j = O.locationId;
      if (n.includes(k)) h = s($, v.inventory), x = `inventory.${k}`;
      else if (k === "move") h = { moved: true, from: O.locationId, to: b.locationId }, O.locationId = b.locationId, j = b.locationId, x = "entity.moved";
      else if (k === "work" || k === "gather") k === "gather" && ($.locations[O.locationId].resources[b.resource] -= v.amount), O.resources[b.resource] = T(O, b.resource) + v.amount, h = { resource: b.resource, amount: v.amount }, x = k === "work" ? "entity.worked" : "resource.gathered";
      else if (k === "train") W.experience = v.experience, O.stats.power += v.powerGain, h = { experience: W.experience, gainedExperience: b.amount, power: O.stats.power, powerGain: v.powerGain }, x = "entity.trained";
      else if (k === "rest") {
        let Y = Math.min(H.restHealth, Math.max(0, O.stats.maxHealth - O.stats.health)), U = Math.min(H.restEnergy, Math.max(0, O.stats.maxEnergy - O.stats.energy));
        O.stats.health += Y, O.stats.energy += U, h = { health: O.stats.health, energy: O.stats.energy, healthGain: Y, energyGain: U }, x = "entity.rested";
      } else {
        let Y = $.entities[b.targetId];
        E.push(Y.id), k === "transfer" ? (O.resources[b.resource] -= v.amount, Y.resources[b.resource] = T(Y, b.resource) + v.amount, h = { targetId: Y.id, resource: b.resource, amount: v.amount }, x = "resource.transferred") : k === "damage" ? (Y.stats.health -= v.damage, Y.stats.health === 0 && (Y.status = "dead"), h = { targetId: Y.id, amount: v.damage, targetStatus: Y.status, targetHealth: Y.stats.health }, x = "entity.damaged") : (h = { targetId: Y.id, effect: "social", amount: b.amount }, x = "entity.interacted");
      }
      O.stats.energy -= v.energyCost, W.lastTick = $.tick, O.playerActionState = W, N.remaining = 0, h.energyCost = v.energyCost;
      let w = { type: x, actorIds: E, locationId: j, payload: h, actionId: N.id };
      return R.emitEvent ? R.emitEvent($, w) : $.events.push(r({ ...w, id: i($, "event", "action.event"), tick: $.tick })), { status: "completed", actionId: N.id, type: k, result: h };
    }
    t.exports = { RULE_VERSION: l, PRIORITY: a, DEFAULT_PLAYER_ACTION_RULES: c, normalizePlayerActionRules: u, getPlayerActionRules: g, configurePlayerActionRules: M, preparePlayerAction: S, applyPlayerRuleAction: V, stateOf: p };
  }), rl = qe((e, t) => {
    "use strict";
    function r(s, l) {
      if (s !== void 0 && (!Number.isInteger(s) || s < 0 || s > 1e6)) throw new RangeError(`${l} must be an integer between 0 and 1000000`);
    }
    function i(s, l, { isTerminal: a, terminalTick: c, protectedIds: u }) {
      if (r(l, "terminal record limit"), l === void 0) return null;
      let d = Object.values(s.byId).filter(a), f = d.filter((M) => !u.has(M.id));
      f.sort((M, p) => c(M) - c(p) || (M.id < p.id ? -1 : M.id > p.id ? 1 : 0));
      let y = Math.min(f.length, Math.max(0, d.length - l)), g = f.slice(0, y).map((M) => M.id);
      for (let M of g) delete s.byId[M];
      return s.retention = { limit: l, removed: (s.retention?.removed || 0) + y, retainedTerminal: d.length - y, protectedTerminal: d.length - f.length, overLimit: Math.max(0, d.length - y - l) }, { ...s.retention, removedIds: g };
    }
    function n(s, l) {
      let a = /* @__PURE__ */ new Set();
      for (let c of Object.values(s.processes?.byId || {})) {
        if (c.status === "resolved") continue;
        c.ownerType === l && typeof c.ownerId == "string" && a.add(c.ownerId);
        let u = c.payload?.[`${l}Id`];
        typeof u == "string" && a.add(u);
        let d = c.payload?.key;
        typeof d == "string" && d.startsWith(`${l}:`) && a.add(d.slice(l.length + 1));
      }
      return a;
    }
    function o(...s) {
      return s.find((l) => Number.isFinite(l)) ?? 0;
    }
    t.exports = { validateTerminalLimit: r, pruneTerminalRecords: i, processReferences: n, finiteTick: o };
  }), Lu = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), { validateTerminalLimit: i, pruneTerminalRecords: n, processReferences: o, finiteTick: s } = rl(), { changeRelationship: l } = tl(), { recordLifeEvent: a, LIFE_EVENT_TYPES: c } = Qi(), { getSpecies: u } = ed(), d = { ACTIVE: "active", COMPLETED: "completed", BROKEN: "broken", CANCELLED: "cancelled", EXPIRED: "expired" }, f = { EMPLOYMENT: "employment", APPRENTICESHIP: "apprenticeship", SERVICE: "service", BOND: "bond", VASSALAGE: "vassalage", DOMESTICATION: "domestication", ALLIANCE: "alliance", MARRIAGE: "marriage" }, y = { employment: { title: "Employment Contract", controllerRole: "employer", subjectRole: "worker", authority: 25, protection: 10, obligations: ["work"], rights: ["wage", "shelter"], defaultDuration: 720 }, apprenticeship: { title: "Apprenticeship Contract", controllerRole: "mentor", subjectRole: "student", authority: 35, protection: 20, obligations: ["study", "assist"], rights: ["training", "shelter"], defaultDuration: 7200 }, service: { title: "Service Contract", controllerRole: "patron", subjectRole: "servant", authority: 45, protection: 25, obligations: ["serve", "obey"], rights: ["shelter", "food", "protection"], defaultDuration: 3600 }, bond: { title: "Bond Contract", controllerRole: "holder", subjectRole: "bonded", authority: 70, protection: 15, obligations: ["obey", "labor"], rights: ["survival_support"], defaultDuration: null }, vassalage: { title: "Vassalage Contract", controllerRole: "lord", subjectRole: "vassal", authority: 55, protection: 45, obligations: ["tribute", "service"], rights: ["protection", "land_access"], defaultDuration: null }, domestication: { title: "Domestication Bond", controllerRole: "keeper", subjectRole: "companion", authority: 60, protection: 35, obligations: ["follow", "assist"], rights: ["food", "shelter", "protection"], defaultDuration: null }, alliance: { title: "Alliance Pact", controllerRole: "ally", subjectRole: "ally", authority: 10, protection: 35, obligations: ["support"], rights: ["support"], defaultDuration: 7200 }, marriage: { title: "Marriage Contract", controllerRole: "partner", subjectRole: "partner", authority: 5, protection: 30, obligations: ["household", "support"], rights: ["support", "family_membership"], defaultDuration: null } };
    function g(h) {
      return h.contracts || (h.contracts = { byId: {}, indexes: { byEntity: {}, byController: {}, bySubject: {}, byType: {}, byStatus: {} }, stats: { created: 0, completed: 0, broken: 0, cancelled: 0, expired: 0 } }), h.contracts;
    }
    function M(h, x = {}) {
      if (!x.type) throw new Error("Contract requires type");
      if (!x.controllerId) throw new Error("Contract requires controllerId");
      if (!x.subjectId) throw new Error("Contract requires subjectId");
      if (!h.entities[x.controllerId]) throw new Error(`Missing controller ${x.controllerId}`);
      if (!h.entities[x.subjectId]) throw new Error(`Missing subject ${x.subjectId}`);
      let E = y[x.type] || {}, j = x.id || r(h, "contract", "contract.create"), w = x.durationTicks ?? E.defaultDuration ?? null, Y = { id: j, type: x.type, title: x.title || E.title || x.type, status: d.ACTIVE, controllerId: x.controllerId, subjectId: x.subjectId, controllerRole: x.controllerRole || E.controllerRole || "controller", subjectRole: x.subjectRole || E.subjectRole || "subject", authority: Number(x.authority ?? E.authority ?? 0), protection: Number(x.protection ?? E.protection ?? 0), obligations: Array.isArray(x.obligations) ? [...x.obligations] : [...E.obligations || []], rights: Array.isArray(x.rights) ? [...x.rights] : [...E.rights || []], createdAt: h.tick, expiresAt: w === null ? null : h.tick + w, completedAt: null, brokenAt: null, terms: { ...x.terms || {} }, metrics: { compliance: 100, satisfaction: 50, dependency: Number(x.dependency || 0) }, history: [], tags: Array.isArray(x.tags) ? [...x.tags] : [], meta: { ...x.meta || {} } };
      return g(h).byId[j] = Y, g(h).stats.created += 1, N(h, Y, "created"), H(h, Y, "contract.created", {}), D(h, Y, "created"), v(h), Y;
    }
    function p(h, x = {}) {
      i(x.maxTerminalContracts, "maxTerminalContracts");
      let E = g(h), j = [];
      for (let w of Object.values(E.byId)) if (w.status === d.ACTIVE) {
        if (T(h, w, x), w.expiresAt !== null && h.tick >= w.expiresAt) {
          $(h, w.id, "duration_elapsed"), j.push(w);
          continue;
        }
        if (w.metrics.compliance <= 0) {
          S(h, w.id, "compliance_failed"), j.push(w);
          continue;
        }
        w.metrics.satisfaction <= -50 && (S(h, w.id, "subject_revolt"), j.push(w));
      }
      return m(h, x) || v(h), j;
    }
    function m(h, x = {}) {
      if (i(x.maxTerminalContracts, "maxTerminalContracts"), x.maxTerminalContracts === void 0 || !h.contracts) return null;
      let E = n(h.contracts, x.maxTerminalContracts, { isTerminal: (j) => ["completed", "broken", "cancelled", "expired"].includes(j.status), terminalTick: (j) => s(j.completedAt, j.brokenAt, j.expiresAt, j.createdAt), protectedIds: o(h, "contract") });
      return v(h), E;
    }
    function T(h, x, E = {}) {
      let j = h.entities[x.controllerId], w = h.entities[x.subjectId];
      if (!j || !w || j.status !== "alive" || w.status !== "alive") return x.metrics.compliance -= 30, x.metrics;
      let Y = `${x.subjectId}->${x.controllerId}`, U = h.relationships[Y] || {}, q = Number(U.loyalty || 0), B = Number(U.fear || 0), _ = Number(U.hatred || 0), Q = Number(U.trust || 0);
      return x.metrics.compliance = k(x.metrics.compliance + (q + B + Q - _) * 0.01, 0, 100), x.metrics.satisfaction = k(x.metrics.satisfaction + (Q + x.protection - x.authority - _) * 0.01, -100, 100), x.metrics.dependency = k(x.metrics.dependency + x.protection * 2e-3, 0, 100), x.metrics;
    }
    function A(h, x, E = "completed") {
      let j = R(h, x);
      if (!j) throw new Error(`Missing contract ${x}`);
      return j.status = d.COMPLETED, j.completedAt = h.tick, g(h).stats.completed += 1, N(h, j, "completed"), H(h, j, "contract.completed", { reason: E }), v(h), j;
    }
    function S(h, x, E = "broken") {
      let j = R(h, x);
      if (!j) throw new Error(`Missing contract ${x}`);
      return j.status = d.BROKEN, j.brokenAt = h.tick, g(h).stats.broken += 1, N(h, j, "broken"), H(h, j, "contract.broken", { reason: E }), D(h, j, "broken"), v(h), j;
    }
    function V(h, x, E = "cancelled") {
      let j = R(h, x);
      if (!j) throw new Error(`Missing contract ${x}`);
      return j.status = d.CANCELLED, j.completedAt = h.tick, g(h).stats.cancelled += 1, H(h, j, "contract.cancelled", { reason: E }), v(h), j;
    }
    function $(h, x, E = "expired") {
      let j = R(h, x);
      if (!j) throw new Error(`Missing contract ${x}`);
      return j.status = d.EXPIRED, j.completedAt = h.tick, g(h).stats.expired += 1, N(h, j, "expired"), H(h, j, "contract.expired", { reason: E }), v(h), j;
    }
    function N(h, x, E) {
      E === "created" && (l(h, x.subjectId, x.controllerId, { loyalty: x.protection * 0.15, fear: x.authority * 0.08, trust: x.protection * 0.08 }, { reason: "contract.created" }), l(h, x.controllerId, x.subjectId, { loyalty: x.authority * 0.05, trust: x.protection * 0.05 }, { reason: "contract.created" })), (E === "completed" || E === "expired") && l(h, x.subjectId, x.controllerId, { trust: 8, loyalty: 5, debt: -5 }, { reason: `contract.${E}` }), E === "broken" && (l(h, x.subjectId, x.controllerId, { trust: -20, hatred: 15, loyalty: -15 }, { reason: "contract.broken" }), l(h, x.controllerId, x.subjectId, { trust: -12, hatred: 8 }, { reason: "contract.broken" }));
    }
    function O(h, x, E, j = {}) {
      let w = h.entities[x], Y = h.entities[E];
      if (!w || !Y) throw new Error("Missing domestication participant");
      let U = u(h, w.species || "human"), q = u(h, Y.species || "human");
      if (!U.domestication.canDomesticate && j.force !== true) throw new Error(`${U.id} cannot create domestication contracts`);
      if (!q.domestication.canBeDomesticated && j.force !== true) throw new Error(`${q.id} cannot be domesticated by default`);
      return M(h, { ...j, type: f.DOMESTICATION, controllerId: x, subjectId: E, tags: [...j.tags || [], "domestication"] });
    }
    function R(h, x) {
      return g(h).byId[x] || null;
    }
    function F(h, x, E = {}) {
      let j = g(h);
      return (j.indexes.byEntity[x] || []).map((w) => j.byId[w]).filter(Boolean).filter((w) => !E.status || w.status === E.status);
    }
    function W(h, x) {
      let E = F(h, x, { status: d.ACTIVE }), j = 0, w = 0, Y = 0;
      for (let U of E) U.controllerId === x && (j += U.authority, Y += U.protection * 0.4), U.subjectId === x && (w += U.authority, Y += U.protection);
      return { entityId: x, controlled: j, obligated: w, protection: Y, netPower: j + Y - w };
    }
    function H(h, x, E, j = {}) {
      let w = { id: r(h, "contract_memory", "contract.memory"), tick: h.tick, type: E, payload: { contractId: x.id, controllerId: x.controllerId, subjectId: x.subjectId, ...j } };
      return x.history.push(w), x.history.length > 200 && x.history.shift(), w;
    }
    function D(h, x, E) {
      let j = h.entities[x.controllerId], w = h.entities[x.subjectId], Y = E === "created" ? `entered ${x.type} contract` : `${x.type} contract ${E}`;
      for (let U of [j, w]) U && a(h, { entityId: U.id, type: c.WORLD_EVENT, title: Y, summary: `${U.name || U.id} was part of ${x.title}.`, importance: Math.max(20, x.authority + x.protection), participants: [x.controllerId, x.subjectId], locationId: U.locationId, tags: ["contract", x.type, E], payload: { contractId: x.id, role: U.id === x.controllerId ? x.controllerRole : x.subjectRole } });
    }
    function v(h) {
      let x = g(h);
      x.indexes = { byEntity: {}, byController: {}, bySubject: {}, byType: {}, byStatus: {} };
      for (let E of Object.values(x.byId)) b(x.indexes.byEntity, E.controllerId, E.id), b(x.indexes.byEntity, E.subjectId, E.id), b(x.indexes.byController, E.controllerId, E.id), b(x.indexes.bySubject, E.subjectId, E.id), b(x.indexes.byType, E.type, E.id), b(x.indexes.byStatus, E.status, E.id);
    }
    function b(h, x, E) {
      h[x] || (h[x] = []), h[x].includes(E) || h[x].push(E);
    }
    function k(h, x, E) {
      return Math.max(x, Math.min(E, Number(h || 0)));
    }
    t.exports = { CONTRACT_STATUS: d, CONTRACT_TYPES: f, DEFAULT_CONTRACT_TEMPLATES: y, ensureContractState: g, createContract: M, createDomesticationContract: O, processContractsTick: p, pruneContracts: m, completeContract: A, breakContract: S, cancelContract: V, expireContract: $, getContract: R, getEntityContracts: F, getPowerScore: W, rebuildContractIndexes: v };
  }), Wv = qe((e, t) => {
    "use strict";
    var r = { maxProcessRecruitsPerOrganizationTick: 3, minProcessRecruitScore: 28, processMemoryLimit: 300 };
    function i(g) {
      return g.organizations || (g.organizations = { byId: {}, indexes: { byType: {}, byStatus: {}, byMember: {}, byLocation: {} }, stats: { created: 0, dissolved: 0 } }), (!g.organizations.stats || typeof g.organizations.stats != "object") && (g.organizations.stats = { created: 0, dissolved: 0 }), g.organizations.stats.processLinkedRecruits === void 0 && (g.organizations.stats.processLinkedRecruits = 0), g.organizations.stats.processSupportActions === void 0 && (g.organizations.stats.processSupportActions = 0), g.organizations.stats;
    }
    function n(g, M, p = {}, m = {}) {
      i(g);
      let T = { ...r, ...p || {} }, A = o(g, M), S = [], V = 0, $ = [];
      for (let R of A) {
        let F = String(R.payload?.responseType || ""), W = s(g, M, R, F);
        W && S.push(W);
        let H = c(M, F);
        H && $.push({ process: R, responseType: F, role: H });
      }
      let N = Math.max(0, Math.floor(Number(T.maxProcessRecruitsPerOrganizationTick ?? 0))), O = Number(T.minProcessRecruitScore ?? r.minProcessRecruitScore);
      for (; V < N && $.length; ) {
        let R = false;
        for (let { process: F, responseType: W, role: H } of $) {
          if (V >= N) break;
          let D = l(g, M, F, H).find((v) => v.score >= O);
          D && (m.addOrganizationMember(g, M.id, D.entity.id, { role: H, createContract: true }), M.members.includes(D.entity.id) && (V += 1, R = true, S.push({ type: "process_recruit", processId: F.id, responseType: W, entityId: D.entity.id, role: H, score: f(D.score) })));
        }
        if (!R) break;
      }
      return S.length && m.recordOrganizationMemory && m.recordOrganizationMemory(g, M, "organization.process_link", { actions: S }), g.organizations.stats.processLinkedRecruits += V, g.organizations.stats.processSupportActions += S.length, d(M, T), S;
    }
    function o(g, M) {
      return Object.values(g.processes?.byId || {}).filter((p) => p.status === "active").filter((p) => p.type === "governance_response").filter((p) => p.payload?.organizationId === M.id || p.ownerId === M.id || p.payload?.governmentId && u(g, p.payload.governmentId, M.id)).sort((p, m) => String(p.id).localeCompare(String(m.id)));
    }
    function s(g, M, p, m) {
      let T = y(Number(p.payload?.severity || 0.1), 0, 1), A = y(Number(p.progress || 0) / 100, 0, 1), S = 0.5 + T + A * 0.5, V = { cohesion: Number(M.cohesion || 0), reputation: Number(M.reputation || 0), authority: Number(M.authority || 0), currency: Number(M.assets?.currency || 0) };
      if (M.assets || (M.assets = {}), m === "disaster_relief") M.reputation = f(Number(M.reputation || 0) + 4 * S), M.cohesion = y(Number(M.cohesion || 0) + 1.5 * S, 0, 100);
      else if (m === "public_works") M.assets.currency = f(Number(M.assets.currency || 0) + 18 * S), M.reputation = f(Number(M.reputation || 0) + 2.5 * S);
      else if (m === "rationing") M.reputation = f(Number(M.reputation || 0) + 1.8 * S), M.cohesion = y(Number(M.cohesion || 0) + 0.8 * S, 0, 100);
      else if (m === "security_crackdown") M.authority = f(Number(M.authority || 0) + 2.5 * S), M.cohesion = y(Number(M.cohesion || 0) + 0.5 * S, 0, 100);
      else if (m === "mobilization") M.authority = f(Number(M.authority || 0) + 3.2 * S), M.cohesion = y(Number(M.cohesion || 0) + 2.2 * S, 0, 100);
      else return null;
      return { type: "process_support", processId: p.id, responseType: m, deltas: { cohesion: f(Number(M.cohesion || 0) - V.cohesion), reputation: f(Number(M.reputation || 0) - V.reputation), authority: f(Number(M.authority || 0) - V.authority), currency: f(Number(M.assets.currency || 0) - V.currency) } };
    }
    function l(g, M, p, m) {
      let T = new Set([M.homeLocationId, ...p.payload?.locationIds || []].filter(Boolean));
      return Object.values(g.entities || {}).filter((A) => A.status === "alive").filter((A) => !M.members.includes(A.id)).map((A) => ({ entity: A, score: a(A, T, m) })).sort((A, S) => S.score - A.score || String(A.entity.id).localeCompare(String(S.entity.id)));
    }
    function a(g, M, p) {
      let m = M.has(g.locationId) ? 20 : 0, T = Number(g.stats?.social || 0), A = Number(g.stats?.intelligence || 0), S = Number(g.stats?.power || 0), V = Number(g.stats?.health || 0) / Math.max(1, Number(g.stats?.maxHealth || 100)) * 20, $ = 0;
      return ["relief_worker", "logistics"].includes(p) ? $ = T * 0.5 + A * 0.5 + V : ["worker", "engineer"].includes(p) ? $ = S * 0.35 + A * 0.55 + V : ["guard", "auxiliary"].includes(p) ? $ = S * 0.75 + T * 0.2 + V : $ = T * 0.4 + A * 0.3 + S * 0.3, m + $;
    }
    function c(g, M) {
      return M === "disaster_relief" ? "relief_worker" : M === "rationing" ? "logistics" : M === "public_works" ? g.type === "school" ? "engineer" : "worker" : M === "security_crackdown" ? g.type === "state" ? "guard" : "member" : M === "mobilization" ? g.type === "state" ? "auxiliary" : "member" : null;
    }
    function u(g, M, p) {
      return g.governance?.governments?.[M]?.organizationId === p;
    }
    function d(g, M) {
      let p = Number(M.processMemoryLimit || r.processMemoryLimit);
      for (; g.memory.length > p; ) g.memory.shift();
    }
    function f(g, M = 3) {
      let p = 10 ** M;
      return Math.round(Number(g || 0) * p) / p;
    }
    function y(g, M, p) {
      return Math.max(M, Math.min(p, Number(g || 0)));
    }
    t.exports = { DEFAULT_ORGANIZATION_PROCESS_LINK_OPTIONS: r, ensureOrganizationProcessStats: i, processOrganizationLinkedProcesses: n, getActiveLinkedProcesses: o, roleForProcess: c };
  }), Pu = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), { recordLifeEvent: i, LIFE_EVENT_TYPES: n } = Qi(), { createContract: o, CONTRACT_TYPES: s } = Lu(), { processOrganizationLinkedProcesses: l } = Wv(), a = { ACTIVE: "active", DECLINING: "declining", DISSOLVED: "dissolved" }, c = { GUILD: "guild", SECT: "sect", GANG: "gang", STATE: "state", CHURCH: "church", COMPANY: "company", SCHOOL: "school", HOUSE: "house" }, u = { guild: { culture: ["trade", "mutual_aid"], wealthBias: 1.2, authority: 30, goalBias: ["profit", "network"] }, sect: { culture: ["discipline", "training"], wealthBias: 0.8, authority: 55, goalBias: ["power", "legacy"] }, gang: { culture: ["loyalty", "territory"], wealthBias: 1, authority: 65, goalBias: ["control", "survival"] }, state: { culture: ["law", "taxation"], wealthBias: 1.5, authority: 80, goalBias: ["order", "expansion"] }, church: { culture: ["faith", "ritual"], wealthBias: 0.9, authority: 60, goalBias: ["belief", "influence"] }, company: { culture: ["profit", "efficiency"], wealthBias: 1.4, authority: 35, goalBias: ["profit", "expansion"] }, school: { culture: ["knowledge", "teaching"], wealthBias: 0.7, authority: 40, goalBias: ["knowledge", "students"] }, house: { culture: ["bloodline", "legacy"], wealthBias: 1, authority: 50, goalBias: ["legacy", "status"] } };
    function d(b) {
      return b.organizations || (b.organizations = { byId: {}, indexes: { byType: {}, byStatus: {}, byMember: {}, byLocation: {} }, stats: { created: 0, dissolved: 0, processLinkedRecruits: 0, processSupportActions: 0 } }), (!b.organizations.stats || typeof b.organizations.stats != "object") && (b.organizations.stats = { created: 0, dissolved: 0 }), b.organizations.stats.processLinkedRecruits === void 0 && (b.organizations.stats.processLinkedRecruits = 0), b.organizations.stats.processSupportActions === void 0 && (b.organizations.stats.processSupportActions = 0), b.organizations;
    }
    function f(b, k = {}) {
      if (!k.type) throw new Error("Organization requires type");
      let h = u[k.type] || {}, x = k.id || r(b, "org", "organization.create"), E = k.leaderId || null, j = E ? b.entities[E] : null, w = { id: x, type: k.type, name: k.name || H(k.type, x), status: a.ACTIVE, foundedTick: b.tick, dissolvedTick: null, leaderId: E, homeLocationId: k.homeLocationId || j?.locationId || null, members: [], roles: {}, assets: { currency: Number(k.currency || 0), ...k.assets || {} }, reputation: Number(k.reputation || 10), authority: Number(k.authority ?? h.authority ?? 30), cohesion: Number(k.cohesion || 60), culture: Array.isArray(k.culture) ? [...k.culture] : [...h.culture || []], goals: Array.isArray(k.goals) ? [...k.goals] : N(k.type, h), allies: {}, rivals: {}, memory: [], meta: { ...k.meta || {} } };
      return d(b).byId[x] = w, d(b).stats.created += 1, E && y(b, x, E, { role: "leader", createContract: false }), F(b, w, "organization.created", { leaderId: E }), W(b), w;
    }
    function y(b, k, h, x = {}) {
      let E = O(b, k), j = b.entities[h];
      if (!E) throw new Error(`Missing organization ${k}`);
      if (!j) throw new Error(`Missing entity ${h}`);
      E.members.includes(h) || E.members.push(h);
      let w = x.role || "member";
      return E.roles[h] = w, j.organizationIds = Array.isArray(j.organizationIds) ? j.organizationIds : [], j.organizationIds.includes(k) || j.organizationIds.push(k), j.factionId || (j.factionId = k), x.createContract !== false && w !== "leader" && o(b, { type: w === "student" ? s.APPRENTICESHIP : s.SERVICE, controllerId: E.leaderId || h, subjectId: h, authority: E.authority, protection: Math.round(E.cohesion / 3), tags: ["organization", k, w], meta: { organizationId: k, role: w } }), F(b, E, "organization.member_added", { entityId: h, role: w }), i(b, { entityId: h, type: n.WORLD_EVENT, title: `joined organization: ${E.name}`, summary: `${j.name || h} joined ${E.name} as ${w}.`, importance: w === "leader" ? 100 : 35, participants: [h, E.leaderId].filter(Boolean), locationId: j.locationId, tags: ["organization", E.type, w], payload: { organizationId: k, role: w } }), W(b), E;
    }
    function g(b, k, h, x = "removed") {
      let E = O(b, k), j = b.entities[h];
      return E ? (E.members = E.members.filter((w) => w !== h), delete E.roles[h], j?.organizationIds && (j.organizationIds = j.organizationIds.filter((w) => w !== k)), F(b, E, "organization.member_removed", { entityId: h, reason: x }), W(b), E) : null;
    }
    function M(b, k = {}) {
      let h = [];
      for (let x of Object.values(d(b).byId)) {
        if (x.status !== a.ACTIVE && x.status !== a.DECLINING) continue;
        let E = l(b, x, k, { addOrganizationMember: y, recordOrganizationMemory: F });
        E.length && (x.meta.lastProcessLinkActions = E), p(b, x.id), m(b, x.id, k), x.members.length === 0 || x.cohesion <= 0 ? V(b, x.id, x.members.length === 0 ? "no_members" : "lost_cohesion") : x.cohesion < 25 ? x.status = a.DECLINING : x.status = a.ACTIVE, h.push(x);
      }
      return W(b), h;
    }
    function p(b, k) {
      let h = O(b, k);
      if (!h) return null;
      let x = h.members.map((j) => b.entities[j]).filter(Boolean).filter((j) => j.status === "alive"), E = x.reduce((j, w) => j + Object.values(w.resources || {}).reduce((Y, U) => Y + Number(U || 0), 0), 0);
      return h.assets.currency = Math.round(Number(h.assets.currency || 0) * 0.98 + E * 0.02), h.reputation = Math.round(h.reputation + x.length * 0.05 + h.assets.currency * 5e-4), h.cohesion = v(h.cohesion + x.length * 0.01 - Math.max(0, h.members.length - x.length) * 0.05, 0, 100), h;
    }
    function m(b, k, h = {}) {
      let x = O(b, k);
      if (!x) return [];
      let E = [];
      for (let j of x.goals || []) if (!(j.status && j.status !== "active")) {
        if (j.type === "recruit" && x.members.length < Number(j.target || 10)) {
          let w = T(b, x.id, h);
          w && E.push({ type: "recruit", entityId: w.id });
        }
        j.type === "accumulate_wealth" && Number(x.assets.currency || 0) < Number(j.target || 1e3) && (x.assets.currency = Number(x.assets.currency || 0) + Math.max(1, Math.round(x.members.length * 2)), E.push({ type: "earn", amount: Math.max(1, Math.round(x.members.length * 2)) })), j.type === "expand_influence" && x.reputation < Number(j.target || 500) && (x.reputation += Math.max(1, Math.round(x.members.length * 0.5)), E.push({ type: "influence", amount: Math.max(1, Math.round(x.members.length * 0.5)) }));
      }
      return E.length && F(b, x, "organization.goal_progress", { actions: E }), E;
    }
    function T(b, k, h = {}) {
      let x = O(b, k);
      if (!x) return null;
      let E = Object.values(b.entities).filter((w) => w.status === "alive" && !x.members.includes(w.id));
      E.sort((w, Y) => A(b, x, Y) - A(b, x, w));
      let j = E[0];
      return !j || A(b, x, j) < (h.minRecruitScore || 20) ? null : (y(b, x.id, j.id, { role: S(x), createContract: true }), j);
    }
    function A(b, k, h) {
      let x = Number(h.stats?.social || 0), E = Number(h.stats?.intelligence || 0), j = Number(h.stats?.power || 0), w = h.locationId === k.homeLocationId ? 20 : 0, Y = (k.culture || []).reduce((U, q) => U + Number(h.traits?.[q] || 0) * 0.1, 0);
      return w + x + E * 0.5 + j * 0.5 + Y;
    }
    function S(b) {
      return b.type === c.SECT || b.type === c.SCHOOL ? "student" : b.type === c.STATE ? "official" : b.type === c.GANG ? "member" : b.type === c.COMPANY || b.type === c.GUILD ? "worker" : b.type === c.CHURCH ? "believer" : "member";
    }
    function V(b, k, h = "dissolved") {
      let x = O(b, k);
      if (!x || x.status === a.DISSOLVED) return x;
      x.status = a.DISSOLVED, x.dissolvedTick = b.tick, d(b).stats.dissolved += 1, F(b, x, "organization.dissolved", { reason: h });
      for (let E of [...x.members]) g(b, k, E, h);
      return W(b), x;
    }
    function $(b, k, h, x, E = 1) {
      let j = O(b, k), w = O(b, h);
      if (!j || !w) throw new Error("Missing organization relation participant");
      let Y = x === "ally" ? j.allies : j.rivals;
      return Y[h] = Number(Y[h] || 0) + Number(E || 0), F(b, j, `organization.${x}`, { targetId: h, amount: E }), Y[h];
    }
    function N(b, k = {}) {
      let h = [{ type: "recruit", target: b === "state" ? 100 : 20, status: "active" }];
      for (let x of k.goalBias || []) x === "profit" && h.push({ type: "accumulate_wealth", target: 5e3, status: "active" }), (x === "expansion" || x === "influence" || x === "belief") && h.push({ type: "expand_influence", target: 800, status: "active" }), x === "power" && h.push({ type: "expand_influence", target: 1200, status: "active" });
      return h;
    }
    function O(b, k) {
      return d(b).byId[k] || null;
    }
    function R(b, k) {
      let h = O(b, k);
      return h ? { organizationId: k, name: h.name, type: h.type, status: h.status, foundedTick: h.foundedTick, dissolvedTick: h.dissolvedTick, leaderId: h.leaderId, memberCount: h.members.length, assets: { ...h.assets }, reputation: h.reputation, authority: h.authority, cohesion: h.cohesion, culture: [...h.culture], goals: [...h.goals], allies: { ...h.allies }, rivals: { ...h.rivals }, roles: { ...h.roles }, meta: { ...h.meta || {} }, memory: [...h.memory] } : null;
    }
    function F(b, k, h, x = {}) {
      let E = { id: `org_memory_${b.tick}_${k.memory.length + 1}`, tick: b.tick, type: h, payload: { organizationId: k.id, ...x } };
      return k.memory.push(E), k.memory.length > 1e3 && k.memory.shift(), E;
    }
    function W(b) {
      let k = d(b);
      k.indexes = { byType: {}, byStatus: {}, byMember: {}, byLocation: {} };
      for (let h of Object.values(k.byId)) {
        D(k.indexes.byType, h.type, h.id), D(k.indexes.byStatus, h.status, h.id), h.homeLocationId && D(k.indexes.byLocation, h.homeLocationId, h.id);
        for (let x of h.members) D(k.indexes.byMember, x, h.id);
      }
    }
    function H(b, k) {
      return `${{ guild: "Guild", sect: "Sect", gang: "Gang", state: "State", church: "Church", company: "Company", school: "School", house: "House" }[b] || "Organization"} ${k.slice(-6)}`;
    }
    function D(b, k, h) {
      b[k] || (b[k] = []), b[k].includes(h) || b[k].push(h);
    }
    function v(b, k, h) {
      return Math.max(k, Math.min(h, Number(b || 0)));
    }
    t.exports = { ORGANIZATION_STATUS: a, ORGANIZATION_TYPES: c, DEFAULT_ORG_TEMPLATES: u, ensureOrganizationState: d, createOrganization: f, addOrganizationMember: y, removeOrganizationMember: g, processOrganizationsTick: M, updateOrganizationStats: p, processOrganizationGoals: m, recruitOrganizationMember: T, dissolveOrganization: V, setOrganizationRelation: $, getOrganization: O, getOrganizationChronicle: R, rebuildOrganizationIndexes: W };
  }), Bv = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), { PRIORITY: i, RULE_VERSION: n, preparePlayerAction: o, getPlayerActionRules: s } = _u(), { validateCommand: l, finiteData: a, record: c, identifier: u, own: d, MAX_ACTIVE_PLAYER_GOALS: f, MAX_PENDING_PLAYER_ACTIONS: y } = up(), { enqueueAction: g, recordMemory: M } = hn(), { assignGoal: p } = rd(), { addOrganizationMember: m, getOrganization: T } = Pu(), { createPlayerCharacter: A, getPlayer: S, getActivePlayerCharacter: V, setPlayerObserverMode: $, switchPlayerCharacter: N } = Zs(), O = { ACCEPTED: "accepted", COMPLETED: "completed", REJECTED: "rejected" }, R = { EQUIP_ITEM: "equip_item", UNEQUIP_ITEM: "unequip_item", USE_ITEM: "use_item", BUY_ITEM: "buy_item", SELL_ITEM: "sell_item", GIVE_ITEM: "give_item", WAIT: "wait", MOVE: "move", GATHER: "gather", WORK: "work", TRAIN: "train", REST: "rest", INTERACT: "interact", TRANSFER: "transfer", DAMAGE: "damage", JOIN_ORGANIZATION: "join_organization", SET_GOAL: "set_goal", CREATE_CHARACTER: "create_character", SWITCH_CHARACTER: "switch_character", OBSERVE: "observe", INSPECT: "inspect" }, F = { maxLog: 500 };
    function W(B) {
      return B.commands || (B.commands = { byId: {}, byPlayer: {}, log: [], stats: { submitted: 0, accepted: 0, rejected: 0, completed: 0 } }), B.commands;
    }
    function H(B, _, Q = {}, K = {}) {
      let Z = W(B), P = b(B, _, Q);
      if (Object.hasOwn(Z.byId, P.id)) throw new Error("command_id_collision");
      return Object.defineProperty(Z.byId, P.id, { value: P, writable: true, enumerable: true, configurable: true }), Object.hasOwn(Z.byPlayer, _) || Object.defineProperty(Z.byPlayer, _, { value: [], writable: true, enumerable: true, configurable: true }), Z.byPlayer[_].push(P.id), Z.log.push(P.id), Z.stats.submitted += 1, Y(B, K.maxLog || F.maxLog), P;
    }
    function D(B, _, Q = {}, K = {}) {
      let Z = c(Q) && a(Q) && (Q.id === void 0 || u(Q.id)), P = Z ? Q : { id: u(Q?.id) ? Q.id : void 0, type: "invalid" }, C = H(B, _, P, K), I = Z ? l(C, B, K) : "invalid_payload", L = I ? E(C, I) : v(B, C, K);
      C.status = L.ok ? L.completed ? O.COMPLETED : O.ACCEPTED : O.REJECTED, C.result = L, C.updatedAt = B.tick;
      let z = W(B);
      return C.status === O.ACCEPTED && (z.stats.accepted += 1), C.status === O.COMPLETED && (z.stats.completed += 1), C.status === O.REJECTED && (z.stats.rejected += 1), w(B, C), { command: C, result: L };
    }
    function v(B, _, Q = {}) {
      let K = S(B, _.playerId);
      if (!K) return E(_, "missing_player");
      let Z = _.type;
      if (Z === R.CREATE_CHARACTER) {
        let C = _.payload.id || `${K.id}_character_${K.controlledEntityIds.length + 1}`;
        if (!u(C) || Object.hasOwn(B.entities, C)) return E(_, "character_id_collision");
        let I = A(B, K.id, _.payload, Q.player || {});
        return x(_, Q.publicPlayer ? { entityId: I.id, name: I.name, species: I.species } : I);
      }
      if (Z === R.SWITCH_CHARACTER) {
        let C = _.payload.entityId, I = d(B.entities, C);
        if (!I) return E(_, "missing_character");
        if (!K.controlledEntityIds.includes(C) || d(B.players.byEntityId, C) !== K.id || I.meta?.playerId !== K.id) return E(_, "character_not_owned");
        if (I.status !== "alive") return E(_, "character_not_alive");
        let L = N(B, K.id, C);
        return x(_, Q.publicPlayer ? { entityId: L.activeEntityId } : L);
      }
      if (Z === R.OBSERVE) {
        if (_.payload.locationId && !d(B.locations, _.payload.locationId)) return E(_, "missing_location");
        let C = $(B, K.id, _.payload.locationId || null);
        return x(_, Q.publicPlayer ? { locationId: C.observerLocationId } : C);
      }
      if (Z === R.INSPECT) return x(_, { targetType: _.payload.targetType || "world", targetId: _.payload.targetId || null });
      if (Z === R.WAIT) return x(_, { ticks: Number(_.payload.ticks ?? 1) });
      if (K.controlMode !== "character") return E(_, "observer_cannot_act");
      let P = V(B, K.id);
      if (!P) return E(_, "missing_active_character");
      if (P.status !== "alive") return E(_, "active_character_not_alive");
      if (!K.controlledEntityIds.includes(P.id) || d(B.players.byEntityId, P.id) !== K.id || P.meta?.playerId !== K.id) return E(_, "character_not_owned");
      if (Q.publicPlayer && B.actionQueue.filter((C) => C.actorId === P.id).length >= y) return E(_, "action_limit");
      if (Z === "set_goal" && Q.publicPlayer && (P.goals || []).filter((C) => C.status === "active").length >= f) return E(_, "goal_limit");
      if (["interact", "transfer", "damage"].includes(Z)) {
        let C = d(B.entities, _.payload.targetId);
        if (!C) return E(_, "missing_target");
        if (C.status !== "alive") return E(_, "target_not_alive");
        if (Q.publicPlayer && C.locationId !== P.locationId) return E(_, "target_not_at_location");
      }
      if (Z === "gather" && !d(B.locations, P.locationId)) return E(_, "missing_location");
      if ((Q.publicPlayer || ["equip_item", "unequip_item", "use_item", "buy_item", "sell_item", "give_item"].includes(Z)) && Object.hasOwn(i, Z)) {
        if (B.actionQueue.some((z) => z.actorId === P.id && z.playerActionRuleVersion)) return E(_, "character_busy");
        let C = s(B), I = o(B, P, Z, _.payload, C);
        if (I.reason) return E(_, I.reason);
        B.playerActionRules = C;
        let L = g(B, I.action);
        return L.playerActionRuleVersion = n, h(_, L, Q);
      }
      if (Z === R.MOVE) {
        let C = _.payload.locationId;
        if (!B.locations[C]) return E(_, "missing_location");
        let I = g(B, { type: "move", actorId: P.id, targetId: C, priority: j(_, 70), payload: { to: C } });
        return h(_, I, Q);
      }
      if (Z === R.GATHER) {
        let C = g(B, { type: "gather", actorId: P.id, priority: j(_, 50), payload: { resource: _.payload.resource || "food", amount: Number(_.payload.amount ?? 3) } });
        return h(_, C, Q);
      }
      if (Z === R.WORK) {
        let C = g(B, { type: "work", actorId: P.id, priority: j(_, 55), payload: { resource: _.payload.resource || "currency", amount: Number(_.payload.amount ?? 10), energyCost: Number(_.payload.energyCost ?? 6) } });
        return h(_, C, Q);
      }
      if (Z === R.TRAIN) {
        let C = g(B, { type: "work", actorId: P.id, priority: j(_, 60), payload: { resource: "training", amount: Number(_.payload.amount ?? 2), energyCost: Number(_.payload.energyCost ?? 8), commandType: "train" } });
        return p(B, P.id, { type: "gain_power", priority: 70, payload: { power: Math.max(Number(P.stats.power || 0) + 10, Number(_.payload.power ?? 50)) }, tags: ["player_command"] }), h(_, C, Q);
      }
      if (Z === R.REST) {
        let C = g(B, { type: "rest", actorId: P.id, priority: j(_, 65), payload: { health: Number(_.payload.health ?? 12), energy: Number(_.payload.energy ?? 20) } });
        return h(_, C, Q);
      }
      if (Z === R.INTERACT) {
        let C = _.payload.targetId, I = g(B, { type: "interact", actorId: P.id, targetId: C, priority: j(_, 45), payload: { effect: _.payload.effect || "social", amount: Number(_.payload.amount ?? 3) } });
        return h(_, I, Q);
      }
      if (Z === R.TRANSFER) {
        let C = _.payload.targetId, I = g(B, { type: "transfer", actorId: P.id, targetId: C, priority: j(_, 50), payload: { resource: _.payload.resource || "currency", amount: Number(_.payload.amount ?? 1) } });
        return h(_, I, Q);
      }
      if (Z === R.DAMAGE) {
        let C = _.payload.targetId, I = g(B, { type: "damage", actorId: P.id, targetId: C, priority: j(_, 80), payload: { amount: Number(_.payload.amount ?? P.stats.power ?? 1), lethal: _.payload.lethal !== false } });
        return h(_, I, Q);
      }
      if (Z === R.JOIN_ORGANIZATION) {
        let C = _.payload.organizationId, I = T(B, C);
        return I ? I.status === "dissolved" ? E(_, "organization_dissolved") : I.members.includes(P.id) ? x(_, { organizationId: C, entityId: P.id, role: I.roles[P.id] }) : (m(B, C, P.id, { role: _.payload.role || "member", createContract: _.payload.createContract !== false }), x(_, { organizationId: C, entityId: P.id, role: _.payload.role || "member" })) : E(_, "missing_organization");
      }
      if (Z === R.SET_GOAL) {
        let C = p(B, P.id, { type: _.payload.goalType || _.payload.type || "gain_resources", priority: Number(_.payload.priority ?? 50), payload: _.payload.payload || _.payload, tags: ["player_command"] });
        return x(_, { goalId: C.id, goalType: C.type });
      }
      return E(_, `unknown_command:${Z}`);
    }
    function b(B, _, Q = {}) {
      (!Q || typeof Q != "object") && (Q = {});
      let K = typeof Q.type == "string" && Q.type.length <= 128 ? Q.type : "invalid";
      return { id: Q.id || r(B, "cmd", "command.create"), playerId: _, type: K, status: "submitted", createdAt: B.tick, updatedAt: B.tick, payload: Q.payload !== void 0 && !c(Q.payload) ? null : { ...Q.payload || {}, ...k(Q) }, result: null, tags: Array.isArray(Q.tags) ? [...Q.tags] : [] };
    }
    function k(B) {
      let _ = {};
      for (let Q of ["itemId", "shopId", "definitionId", "quantity", "slot", "locationId", "targetId", "targetType", "organizationId", "entityId", "resource", "amount", "ticks", "role", "goalType", "priority", "effect", "energyCost", "health", "energy", "power", "lethal", "createContract"]) B[Q] !== void 0 && (_[Q] = B[Q]);
      return _;
    }
    function h(B, _, Q) {
      return _.playerCommandId = B.id, Q.publicPlayer && ["interact", "transfer", "damage"].includes(B.type) && (_.playerLocationRequired = true), { ok: true, completed: false, actionId: _.id, actionType: _.type, commandId: B.id };
    }
    function x(B, _) {
      return { ok: true, completed: true, value: _, commandId: B.id };
    }
    function E(B, _) {
      return { ok: false, completed: true, reason: _, commandId: B.id };
    }
    function j(B, _) {
      return Number(B.payload.priority ?? _);
    }
    function w(B, _) {
      M(B, { type: `player.command.${_.status}`, payload: { commandId: _.id, playerId: _.playerId, commandType: _.type, result: _.result } });
    }
    function Y(B, _) {
      let Q = W(B);
      for (; Q.log.length > _; ) {
        let K = Q.log.shift();
        delete Q.byId[K];
      }
      for (let K of Object.keys(Q.byPlayer)) Q.byPlayer[K] = Q.byPlayer[K].filter((Z) => Q.byId[Z]);
    }
    function U(B, _, Q = 50) {
      let K = W(B);
      return (K.byPlayer[_] || []).slice(-Q).map((Z) => K.byId[Z]).filter(Boolean);
    }
    function q(B) {
      return { ...W(B).stats };
    }
    t.exports = { COMMAND_STATUS: O, COMMAND_TYPES: R, DEFAULT_COMMAND_OPTIONS: F, ensureCommandState: W, submitPlayerCommand: H, executePlayerCommand: D, dispatchCommand: v, getPlayerCommands: U, getCommandStats: q };
  }), Vv = qe((e, t) => {
    "use strict";
    var { commerceView: r } = go(), { getPlayerActionRules: i, stateOf: n } = _u(), { DEFAULT_SPECIES: o } = ed(), { MAX_PLAYER_CHARACTERS: s, identifier: l, own: a } = up();
    function c(m) {
      return typeof m == "string" ? m.slice(0, 256) : null;
    }
    function u(m, T) {
      return Object.fromEntries(T.filter((A) => Number.isFinite(m?.[A])).map((A) => [A, m[A]]));
    }
    var d = /* @__PURE__ */ new Set(["entity.moved", "entity.rested", "entity.worked", "resource.gathered", "colony.built", "colony.produced", "colony.harvested"]);
    function f(m) {
      return m ? { id: m.id, name: c(m.name) } : null;
    }
    function y(m, T, A) {
      let S = a(m.entities, A);
      return S && T.controlledEntityIds?.includes(A) && a(m.players.byEntityId, A) === T.id && S.meta?.playerId === T.id ? S : null;
    }
    function g(m, T, A, S) {
      let V = S && a(m.colonies, S.id), $ = [...new Set(T.controlledEntityIds || [])].map((D) => y(m, T, D)).filter(Boolean), N = Object.values(m.locations || {}).filter((D) => l(D.id, 200)), O = Object.values(m.species?.byId || o).filter((D) => l(D.id, 200)), R = [...new Set(S?.neighbors || [])].map((D) => a(m.locations, D)).filter((D) => D && l(D.id, 200)), F = S ? Object.values(m.entities || {}).filter((D) => D.locationId === S.id && D.status === "alive") : [], W = S ? Object.values(m.organizations?.byId || {}).filter((D) => D.homeLocationId === S.id && D.status !== "dissolved") : [], H = [];
      if (S) for (let D = (m.events?.length || 0) - 1; D >= 0 && H.length < 20; D--) {
        let v = m.events[D];
        v.locationId !== S.id || v.status !== "resolved" || !d.has(v.type) || H.push({ id: c(v.id), type: v.type, tick: Number.isSafeInteger(v.tick) ? v.tick : null, actors: (v.actorIds || []).slice(0, 4).map((b) => ({ id: c(b), name: c(a(m.entities, b)?.name) })) });
      }
      return { characters: $.slice(0, s).map((D) => ({ id: D.id, name: c(D.name), status: c(D.status), species: c(D.species), location: f(a(m.locations, D.locationId)), active: D.id === A?.id && T.controlMode === "character" })), characterCount: $.length, characterCreation: { count: T.controlledEntityIds?.length || 0, limit: s, locations: N.slice(0, 128).map(f), locationCount: N.length, species: O.slice(0, 32).map((D) => ({ id: D.id, name: c(D.name) })), speciesCount: O.length }, surroundings: { neighbors: R.slice(0, 128).map(f), neighborCount: R.length, ...V ? { colony: { buildings: V.buildings.length, residents: V.residents.length, orders: V.jobs.length } } : {}, people: F.slice(0, 32).map((D) => ({ id: D.id, name: c(D.name), current: D.id === A?.id && T.controlMode === "character" })), peopleCount: F.length, organizations: W.slice(0, 16).map((D) => ({ id: D.id, name: c(D.name), memberCount: D.members?.length || 0 })), organizationCount: W.length, events: H } };
    }
    function M(m, T, A) {
      let S = m.players.byId[A], V = S.controlMode === "character" ? y(m, S, S.activeEntityId) : null, $ = a(m.locations, S.controlMode === "observer" ? S.observerLocationId : V?.locationId);
      return { worldId: m.id, revision: T, tick: m.tick, player: { id: S.id, name: c(S.name), status: c(S.status), controlMode: c(S.controlMode) }, character: V ? { id: V.id, name: c(V.name), status: c(V.status), stats: u(V.stats, ["health", "maxHealth", "energy", "maxEnergy", "power", "defense", "speed", "intelligence", "social"]), resources: u(V.resources, ["currency", "food"]), actionState: n(V) } : null, actionRules: i(m), inventory: r(m, V), location: f($), ...g(m, S, V, $) };
    }
    function p(m, T) {
      let A = 0, S = 0;
      for (let V of Object.values(m.entities || {})) A++, V.status === "alive" && S++;
      return { worldId: m.id, revision: T, tick: m.tick, counts: { entities: A, alive: S, locations: Object.keys(m.locations || {}).length, factions: Object.keys(m.factions || {}).length, organizations: Object.keys(m.organizations?.byId || {}).length, players: Object.keys(m.players?.byId || {}).length } };
    }
    t.exports = { playerStateView: M, worldSummaryView: p };
  }), Z3 = qe((e, t) => {
    "use strict";
    var { validateTerminalLimit: r } = rl();
    function i(n, o = {}) {
      let s = o.maxCausalityRecords;
      if (r(s, "maxCausalityRecords"), s === void 0) return null;
      let l = n.causality || [], a = /* @__PURE__ */ new Set();
      for (let f of [...(n.events || []).filter((y) => y.status === "pending"), ...n.actionQueue || []]) {
        for (let y of f.causeIds || []) a.add(y);
        typeof f.payload?.causeId == "string" && a.add(f.payload.causeId);
      }
      for (let f of Object.values(n.processes?.byId || {})) if (f.status !== "resolved") {
        for (let y of f.sourceIds || []) a.add(y);
        typeof f.payload?.causeId == "string" && a.add(f.payload.causeId);
      }
      let c = Math.max(0, l.length - s), u = l.findIndex((f) => a.has(f.id));
      u >= 0 && (c = Math.min(c, u));
      let d = new Map(Object.entries(n.causalityArchive?.scoresByEntity || {}));
      for (let f of l.slice(0, c)) {
        let y = Number(f.weight || 1);
        if (!Number.isFinite(y)) throw new Error("Causality weight must be finite");
        for (let g of new Set([f.sourceId, f.targetId].filter((M) => typeof M == "string"))) {
          let M = (d.get(g) || 0) + y;
          if (!Number.isFinite(M)) throw new Error("Causality score exceeds finite range");
          d.set(g, M);
        }
      }
      return n.causality = l.slice(c), n.causalityArchive = { version: 1, scoresByEntity: Object.fromEntries(d), removedRecords: (n.causalityArchive?.removedRecords || 0) + c, limit: s, retained: l.length - c, overLimit: Math.max(0, l.length - c - s), protectedPrefix: u >= 0 && u < l.length - s }, { removed: c, retained: n.causalityArchive.retained, overLimit: n.causalityArchive.overLimit };
    }
    t.exports = { pruneCausality: i };
  }), Y3 = qe((e, t) => {
    "use strict";
    var { validateTerminalLimit: r, pruneTerminalRecords: i, processReferences: n, finiteTick: o } = rl();
    function s(l, a = {}) {
      let c = a.maxTerminalGoalsPerEntity;
      if (r(c, "maxTerminalGoalsPerEntity"), c === void 0) return null;
      let u = n(l, "goal");
      for (let g of [...l.actionQueue || [], ...(l.events || []).filter((M) => M.status === "pending")]) typeof g.payload?.goalId == "string" && u.add(g.payload.goalId);
      let d = new Set((l.memory || []).map((g) => g.id)), f = 0, y = 0;
      for (let g of Object.values(l.entities || {})) {
        if (!Array.isArray(g.goals)) continue;
        let M = { byId: Object.fromEntries(g.goals.map((m) => [m.id, m])), retention: g.goalRetention }, p = i(M, c, { isTerminal: (m) => ["completed", "failed", "abandoned"].includes(m.status), terminalTick: (m) => o(m.completedAt, m.updatedAt, m.createdAt), protectedIds: u });
        g.goals = g.goals.filter((m) => Object.hasOwn(M.byId, m.id)), g.goalRetention = M.retention, Array.isArray(g.goalMemory) && (g.goalMemory = g.goalMemory.filter((m) => d.has(m))), f += p.removedIds.length, y += p.overLimit;
      }
      return { removed: f, overLimit: y };
    }
    t.exports = { pruneWorldGoalHistory: s };
  }), fp = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), { recordLifeEvent: i, LIFE_EVENT_TYPES: n } = Qi(), o = { foundingReputation: 10, foundingWealth: 0, maxFamilyNameLength: 32 }, s = { ACTIVE: "active", EXTINCT: "extinct", DORMANT: "dormant" };
    function l(v) {
      return v.families || (v.families = { byId: {}, indexes: { byFounder: {}, byGeneration: {}, byLocation: {}, byStatus: {} }, stats: { founded: 0, extinct: 0 } }), v.families;
    }
    function a(v, b = {}) {
      l(v);
      let k = b.founderId ? v.entities[b.founderId] : null, h = b.id || r(v, "family", "family.create"), x = { id: h, name: W(b.name || F(k, h)), status: s.ACTIVE, founderId: b.founderId || null, foundedTick: b.foundedTick ?? v.tick, homeLocationId: b.homeLocationId || k?.locationId || null, wealth: Number(b.wealth ?? o.foundingWealth), reputation: Number(b.reputation ?? o.foundingReputation), generation: Number(b.generation || 1), members: [], elders: [], heirs: [], traditions: Array.isArray(b.traditions) ? [...b.traditions] : [], rivals: {}, allies: {}, memory: [], meta: { ...b.meta || {} } };
      return v.families.byId[h] = x, v.families.stats.founded += 1, k && u(v, h, k.id, { role: "founder", record: true }), R(v), x;
    }
    function c(v, b, k, h = {}) {
      let x = v.entities[b], E = N(v, k);
      if (!x) throw new Error(`Missing entity ${b}`);
      if (!E) throw new Error(`Missing family ${k}`);
      return u(v, k, b, h);
    }
    function u(v, b, k, h = {}) {
      let x = v.entities[k], E = N(v, b);
      if (!x || !E) return null;
      d(v, k), E.members.includes(k) || E.members.push(k), x.familyId = b, x.demographics && (x.demographics.familyId = b);
      let j = h.role || x.meta?.familyRole || "member";
      return x.meta = { ...x.meta || {}, familyRole: j }, (j === "founder" || j === "elder") && H(E.elders, k), j === "heir" && H(E.heirs, k), E.generation = Math.max(E.generation, x.demographics?.generation || 1), h.record !== false && $(v, E, "family.member_added", { entityId: k, role: j }), h.record !== false && i(v, { entityId: k, type: n.WORLD_EVENT, title: "joined family", summary: `${x.name || k} joined ${E.name}.`, importance: j === "founder" ? 100 : 25, participants: [k, E.founderId].filter(Boolean), locationId: x.locationId, tags: ["family"], payload: { familyId: b, role: j } }), R(v), E;
    }
    function d(v, b) {
      let k = v.entities[b];
      if (!k) return;
      let h = k.familyId || k.demographics?.familyId;
      if (!h) return;
      let x = N(v, h);
      x && (x.members = x.members.filter((E) => E !== b), x.elders = x.elders.filter((E) => E !== b), x.heirs = x.heirs.filter((E) => E !== b));
    }
    function f(v, b = {}) {
      let k = l(v), h = [], x = [];
      for (let E of Object.values(v.entities)) {
        if (!E.demographics) continue;
        if (E.demographics.familyId && k.byId[E.demographics.familyId]) {
          let w = u(v, E.demographics.familyId, E.id, { record: false });
          w && x.push(w);
          continue;
        }
        let j = y(v, E);
        if (j) {
          let w = u(v, j, E.id, { record: false });
          w && x.push(w);
          continue;
        }
        if (b.createForUnassigned !== false && E.status === "alive" && (E.demographics.generation || 1) === 1) {
          let w = a(v, { founderId: E.id, name: b.nameFactory ? b.nameFactory(E) : void 0 });
          h.push(w);
        }
      }
      return g(v), R(v), { created: h, updated: x };
    }
    function y(v, b) {
      let k = b.demographics?.fatherId ? v.entities[b.demographics.fatherId] : null, h = b.demographics?.motherId ? v.entities[b.demographics.motherId] : null;
      return k?.familyId || k?.demographics?.familyId || h?.familyId || h?.demographics?.familyId || null;
    }
    function g(v) {
      l(v);
      for (let b of Object.values(v.families.byId)) {
        let k = b.members.map((h) => v.entities[h]).filter((h) => h && h.status === "alive");
        !k.length && b.status !== s.EXTINCT ? (b.status = s.EXTINCT, v.families.stats.extinct += 1, $(v, b, "family.extinct", {})) : k.length && b.status !== s.ACTIVE && (b.status = s.ACTIVE, $(v, b, "family.reactivated", {})), b.generation = Math.max(1, ...b.members.map((h) => v.entities[h]?.demographics?.generation || 1)), b.wealth = M(v, b.id), b.reputation = p(v, b.id), b.heirs = m(v, b.id), b.elders = T(v, b.id);
      }
    }
    function M(v, b) {
      let k = N(v, b);
      return k ? k.members.reduce((h, x) => {
        let E = v.entities[x];
        return E ? h + Object.values(E.resources || {}).reduce((j, w) => j + Number(w || 0), 0) : h;
      }, 0) : 0;
    }
    function p(v, b) {
      let k = N(v, b);
      if (!k) return 0;
      let h = k.members.length * 2 + k.generation * 8, x = k.elders.length * 5, E = k.memory.length * 0.5;
      return Math.round(h + x + E);
    }
    function m(v, b) {
      let k = N(v, b);
      return k ? k.members.map((h) => v.entities[h]).filter((h) => h && h.status === "alive").sort((h, x) => A(x) - A(h)).slice(0, 3).map((h) => h.id) : [];
    }
    function T(v, b) {
      let k = N(v, b);
      return k ? k.members.map((h) => v.entities[h]).filter((h) => h && h.status === "alive").sort((h, x) => (x.demographics?.age || 0) - (h.demographics?.age || 0)).slice(0, 5).map((h) => h.id) : [];
    }
    function A(v) {
      let b = v.demographics?.age || 0, k = Number(v.stats?.power || 0), h = Number(v.stats?.social || 0), x = Number(v.stats?.intelligence || 0);
      return (b >= 18 ? 30 : 0) + k + h + x + Math.max(0, 60 - Math.abs(b - 35));
    }
    function S(v, b, k) {
      let h = N(v, b);
      if (!h) throw new Error(`Missing family ${b}`);
      return h.traditions.includes(k) || h.traditions.push(k), $(v, h, "family.tradition_added", { tradition: k }), h;
    }
    function V(v, b, k, h, x = 1) {
      let E = N(v, b), j = N(v, k);
      if (!E || !j) throw new Error("Missing family relation participant");
      let w = h === "ally" ? E.allies : E.rivals;
      return w[k] = Number(w[k] || 0) + Number(x || 0), $(v, E, `family.${h}`, { targetFamilyId: k, amount: x }), w[k];
    }
    function $(v, b, k, h = {}) {
      let x = { id: `family_memory_${v.tick}_${b.memory.length + 1}`, tick: v.tick, type: k, payload: { familyId: b.id, ...h } };
      return b.memory.push(x), b.memory.length > 500 && b.memory.shift(), x;
    }
    function N(v, b) {
      return l(v), v.families.byId[b] || null;
    }
    function O(v, b) {
      let k = N(v, b);
      if (!k) return null;
      let h = k.members.map((x) => v.entities[x]).filter(Boolean);
      return { familyId: b, name: k.name, status: k.status, foundedTick: k.foundedTick, generation: k.generation, wealth: k.wealth, reputation: k.reputation, memberCount: h.length, aliveCount: h.filter((x) => x.status === "alive").length, elderIds: [...k.elders], heirIds: [...k.heirs], traditions: [...k.traditions], rivals: { ...k.rivals }, allies: { ...k.allies }, memory: [...k.memory] };
    }
    function R(v) {
      let b = l(v);
      b.indexes = { byFounder: {}, byGeneration: {}, byLocation: {}, byStatus: {} };
      for (let k of Object.values(b.byId)) k.founderId && (b.indexes.byFounder[k.founderId] = k.id), D(b.indexes.byGeneration, String(k.generation), k.id), k.homeLocationId && D(b.indexes.byLocation, k.homeLocationId, k.id), D(b.indexes.byStatus, k.status, k.id);
    }
    function F(v, b) {
      return v?.name ? `${String(v.name).trim().split(/\s+/)[0]} Family` : b.replace(/^family_/, "Family ");
    }
    function W(v) {
      return String(v || "Unnamed Family").slice(0, o.maxFamilyNameLength);
    }
    function H(v, b) {
      v.includes(b) || v.push(b);
    }
    function D(v, b, k) {
      v[b] || (v[b] = []), v[b].includes(k) || v[b].push(k);
    }
    t.exports = { DEFAULT_FAMILY_OPTIONS: o, FAMILY_STATUS: s, ensureFamilyState: l, createFamily: a, assignEntityToFamily: c, addMemberToFamily: u, syncFamiliesFromPopulation: f, updateFamilyStatuses: g, calculateFamilyWealth: M, calculateFamilyReputation: p, chooseFamilyHeirs: m, chooseFamilyElders: T, addFamilyTradition: S, setFamilyRelation: V, getFamily: N, getFamilyChronicle: O, rebuildFamilyIndexes: R };
  }), K3 = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), { changeRelationship: i, getRelationship: n } = tl(), { getFamily: o, getFamilyChronicle: s, updateFamilyStatuses: l } = fp(), { recordLifeEvent: a, LIFE_EVENT_TYPES: c } = Qi(), u = { resourceInheritanceRate: 0.85, reputationInheritanceRate: 0.35, debtInheritanceRate: 0.4, hatredInheritanceRate: 0.28, loyaltyInheritanceRate: 0.2, maxInheritedRelationshipMagnitude: 50, maxLegacyRecordsPerEntity: 50 }, d = { PENDING: "pending", SETTLED: "settled", DISPUTED: "disputed", FAILED: "failed" };
    function f(k) {
      return k.legacy || (k.legacy = { records: {}, byEntity: {}, byFamily: {}, pending: [], settled: [], disputes: [], stats: { created: 0, settled: 0, disputed: 0 } }), k.legacy;
    }
    function y(k, h, x = {}) {
      let E = k.entities[h];
      if (!E) throw new Error(`Missing deceased entity ${h}`);
      let j = f(k), w = E.familyId || E.demographics?.familyId || null, Y = m(k, h, x), U = { id: x.id || `legacy_${k.tick}_${h}`, deceasedId: h, familyId: w, status: Y.length ? d.PENDING : d.FAILED, createdAt: k.tick, settledAt: null, heirs: Y, estate: A(E), relationshipLegacy: S(k, h, x), goalLegacy: V(E), reputationLegacy: $(k, E), disputes: [], payload: { ...x.payload || {} } };
      return j.records[U.id] = U, b(j.byEntity, h, U.id), w && b(j.byFamily, w, U.id), U.status === d.PENDING && j.pending.push(U.id), j.stats.created += 1, a(k, { entityId: h, type: c.WORLD_EVENT, title: "legacy created", summary: `${E.name || h} left a legacy record for future inheritance.`, importance: 90, participants: [h, ...Y.map((q) => q.entityId)], locationId: E.locationId, tags: ["legacy", "inheritance"], payload: { legacyId: U.id, familyId: w, heirs: Y } }), U;
    }
    function g(k, h, x = {}) {
      let E = f(k), j = E.records[h];
      if (!j) throw new Error(`Missing legacy record ${h}`);
      if (j.status !== d.PENDING && x.force !== true) return j;
      let w = j.heirs.map((U) => ({ ...U, entity: k.entities[U.entityId] })).filter((U) => U.entity && U.entity.status === "alive");
      if (!w.length) return j.status = d.FAILED, j;
      let Y = w.reduce((U, q) => U + Number(q.weight || 1), 0) || 1;
      for (let U of w) {
        let q = Number(U.weight || 1) / Y;
        N(k, j, U.entity, q, x), O(k, j, U.entity, q, x), R(k, j, U.entity, q, x), F(k, j, U.entity, q, x), a(k, { entityId: U.entityId, type: c.WORLD_EVENT, title: "received inheritance", summary: `${U.entity.name || U.entityId} inherited part of ${j.deceasedId}'s legacy.`, importance: 70, participants: [j.deceasedId, U.entityId], locationId: U.entity.locationId, tags: ["legacy", "inheritance"], payload: { legacyId: j.id, share: q } });
      }
      return j.status = d.SETTLED, j.settledAt = k.tick, E.pending = E.pending.filter((U) => U !== h), E.settled.includes(h) || E.settled.push(h), E.stats.settled += 1, j.familyId && l(k), j;
    }
    function M(k, h = {}) {
      let x = f(k), E = [], j = [];
      for (let w of [...x.pending]) {
        let Y = g(k, w, h);
        Y.status === d.SETTLED && E.push(Y), Y.status === d.FAILED && j.push(Y);
      }
      return { settled: E, failed: j, pending: x.pending.length };
    }
    function p(k, h = {}) {
      let x = f(k), E = [];
      for (let j of Object.values(k.entities)) {
        if (j.status !== "dead" || x.byEntity[j.id]?.length) continue;
        let w = j.demographics?.deathTick;
        w != null && k.tick - w > (h.maxDeathAgeTicks || 10) || E.push(y(k, j.id, h));
      }
      return E;
    }
    function m(k, h, x = {}) {
      let E = k.entities[h];
      if (!E) return [];
      let j = E.familyId || E.demographics?.familyId || null, w = j ? o(k, j) : null, Y = [];
      for (let q of E.demographics?.childrenIds || []) {
        let B = k.entities[q];
        B && B.status === "alive" && Y.push({ entityId: B.id, reason: "child", weight: 5 });
      }
      if (w) {
        for (let q of w.heirs || []) {
          let B = k.entities[q];
          B && B.status === "alive" && B.id !== h && Y.push({ entityId: B.id, reason: "family_heir", weight: 3 });
        }
        for (let q of w.elders || []) {
          let B = k.entities[q];
          B && B.status === "alive" && B.id !== h && Y.push({ entityId: B.id, reason: "family_elder", weight: 1 });
        }
      }
      E.demographics?.fatherId && T(k, Y, E.demographics.fatherId), E.demographics?.motherId && T(k, Y, E.demographics.motherId);
      let U = /* @__PURE__ */ new Map();
      for (let q of Y) {
        let B = U.get(q.entityId);
        B ? B.weight += q.weight : U.set(q.entityId, q);
      }
      return Array.from(U.values()).sort((q, B) => B.weight - q.weight).slice(0, x.maxHeirs || 5);
    }
    function T(k, h, x) {
      let E = k.entities[x];
      E && E.status === "alive" && h.push({ entityId: E.id, reason: "parent", weight: 2 });
    }
    function A(k) {
      return { resources: { ...k.resources || {} }, inventory: Array.isArray(k.inventory) ? [...k.inventory] : [], familyRole: k.meta?.familyRole || null, factionId: k.factionId || null, locationId: k.locationId || null };
    }
    function S(k, h, x = {}) {
      let E = [], j = x.maxRelationships || 50;
      for (let [w, Y] of Object.entries(k.relationships || {})) {
        let [U, q] = w.split("->");
        U !== h && q !== h || E.push({ fromId: U, toId: q, relation: { ...Y } });
      }
      return E.slice(0, j);
    }
    function V(k) {
      return (k.goals || []).filter((h) => h.status === "active" && (h.scope === "dream" || h.priority >= 70)).map((h) => ({ ...h, inheritedFrom: k.id }));
    }
    function $(k, h) {
      let x = h.familyId || h.demographics?.familyId || null, E = x ? o(k, x) : null;
      return { personal: Number(h.meta?.reputation || 0), family: E ? Number(E.reputation || 0) : 0, familyId: x };
    }
    function N(k, h, x, E, j = {}) {
      let w = Number(j.resourceInheritanceRate ?? u.resourceInheritanceRate);
      for (let [Y, U] of Object.entries(h.estate.resources || {})) {
        let q = Math.floor(Number(U || 0) * E * w);
        q && (x.resources[Y] = Number(x.resources[Y] || 0) + q);
      }
      if (Array.isArray(h.estate.inventory) && h.estate.inventory.length) {
        let Y = Math.floor(h.estate.inventory.length * E * w), U = h.estate.inventory.splice(0, Y);
        x.inventory = Array.isArray(x.inventory) ? x.inventory : [], x.inventory.push(...U);
      }
    }
    function O(k, h, x, E, j = {}) {
      let w = Number(j.hatredInheritanceRate ?? u.hatredInheritanceRate), Y = Number(j.debtInheritanceRate ?? u.debtInheritanceRate), U = Number(j.loyaltyInheritanceRate ?? u.loyaltyInheritanceRate), q = Number(j.maxInheritedRelationshipMagnitude ?? u.maxInheritedRelationshipMagnitude);
      for (let B of h.relationshipLegacy || []) {
        let _ = B.fromId === h.deceasedId ? B.toId : B.fromId;
        if (!k.entities[_] || _ === x.id) continue;
        let Q = B.relation || {}, K = { hatred: v(Number(Q.hatred || 0) * w * E, q), debt: v(Number(Q.debt || 0) * Y * E, q), loyalty: v(Number(Q.loyalty || 0) * U * E, q), fear: v(Number(Q.fear || 0) * w * 0.5 * E, q) };
        i(k, x.id, _, K, { reason: "legacy.inherited_relationship" });
      }
    }
    function R(k, h, x, E, j = {}) {
      x.goals = Array.isArray(x.goals) ? x.goals : [];
      for (let w of h.goalLegacy || []) {
        if (E < (j.minGoalShare || 0.2)) continue;
        let Y = { ...w, id: r(k, "goal", "legacy.create"), priority: Math.max(30, Math.round(Number(w.priority || 50) * E * 0.8)), progress: 0, createdAt: k.tick, updatedAt: k.tick, completedAt: null, tags: [...w.tags || [], "inherited"], payload: { ...w.payload || {}, inheritedFrom: h.deceasedId, legacyId: h.id } };
        x.goals.push(Y);
      }
    }
    function F(k, h, x, E, j = {}) {
      let w = Number(j.reputationInheritanceRate ?? u.reputationInheritanceRate), Y = Math.round((h.reputationLegacy.personal + h.reputationLegacy.family * 0.1) * E * w);
      x.meta = { ...x.meta || {} }, x.meta.reputation = Number(x.meta.reputation || 0) + Y;
    }
    function W(k, h, x, E = "inheritance_dispute") {
      let j = f(k), w = j.records[h];
      if (!w) throw new Error(`Missing legacy record ${h}`);
      let Y = { id: `dispute_${k.tick}_${w.disputes.length + 1}`, legacyId: h, challengerId: x, reason: E, tick: k.tick, status: "open" };
      return w.status = d.DISPUTED, w.disputes.push(Y), j.disputes.push(Y), j.stats.disputed += 1, Y;
    }
    function H(k, h) {
      let x = f(k);
      return (x.byEntity[h] || []).map((E) => x.records[E]).filter(Boolean);
    }
    function D(k, h) {
      let x = f(k);
      return (x.byFamily[h] || []).map((E) => x.records[E]).filter(Boolean);
    }
    function v(k, h) {
      return k > h ? h : k < -h ? -h : k;
    }
    function b(k, h, x) {
      h && (k[h] || (k[h] = []), k[h].includes(x) || k[h].push(x));
    }
    t.exports = { DEFAULT_LEGACY_OPTIONS: u, LEGACY_STATUS: d, ensureLegacyState: f, createLegacyRecord: y, settleLegacy: g, processPendingLegacies: M, createLegacyForRecentDeaths: p, chooseLegacyHeirs: m, snapshotEstate: A, snapshotRelationshipLegacy: S, snapshotGoalLegacy: V, snapshotReputationLegacy: $, markLegacyDispute: W, getLegacySummary: H, getFamilyLegacySummary: D };
  }), $v = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), i = ["food", "water", "wood", "stone", "metal", "fuel", "luxury"], n = { maxTradeFlowsPerTick: 12, minimumSurplus: 25, minimumDeficit: 10, maxRouteShare: 0.25, cityRiskPenalty: 0.45, pricePressureMultiplier: 0.35, flowMemoryLimit: 400 };
    function o(A) {
      return A.economy || (A.economy = { markets: {}, industries: {}, transactions: [], stats: { ticks: 0, production: {}, consumption: {}, transactionVolume: 0 } }), (!A.economy.tradeFlows || typeof A.economy.tradeFlows != "object") && (A.economy.tradeFlows = u(A.tick)), Array.isArray(A.economy.tradeFlowLog) || (A.economy.tradeFlowLog = []), (!A.economy.stats || typeof A.economy.stats != "object") && (A.economy.stats = { ticks: 0, production: {}, consumption: {}, transactionVolume: 0 }), A.economy.stats.tradeFlowVolume === void 0 && (A.economy.stats.tradeFlowVolume = 0), A.economy.stats.tradeFlowCount === void 0 && (A.economy.stats.tradeFlowCount = 0), A.economy.tradeFlows;
    }
    function s(A, S = {}, V = {}) {
      let $ = { ...n, ...S || {} };
      o(A);
      let N = l(A, $), O = [];
      for (let F of N) {
        if (O.length >= Number($.maxTradeFlowsPerTick || n.maxTradeFlowsPerTick)) break;
        let W = a(A, F, $, V);
        W && O.push(W);
      }
      let R = c(A, O);
      for (A.economy.tradeFlows = R, A.economy.tradeFlowLog.push(...O); A.economy.tradeFlowLog.length > Number($.flowMemoryLimit || n.flowMemoryLimit); ) A.economy.tradeFlowLog.shift();
      return A.economy.stats.tradeFlowCount += O.length, A.economy.stats.tradeFlowVolume += O.reduce((F, W) => F + Number(W.amount || 0), 0), R;
    }
    function l(A, S = {}) {
      let V = [], $ = {}, N = Object.values(A.locations || {}).filter((O) => O && O.id);
      for (let O of i) {
        let R = N.map((W) => ({ location: W, score: d(A, W, O, S) })).filter((W) => W.score.surplus >= Number(S.minimumSurplus || n.minimumSurplus)).sort((W, H) => H.score.surplus - W.score.surplus || String(W.location.id).localeCompare(String(H.location.id))), F = N.map((W) => ({ location: W, score: f(A, W, O, S) })).filter((W) => W.score.deficit >= Number(S.minimumDeficit || n.minimumDeficit)).sort((W, H) => H.score.priority - W.score.priority || String(W.location.id).localeCompare(String(H.location.id)));
        for (let W of F) {
          let H = R.find((E) => {
            let j = `${E.location.id}:${O}`, w = Number(E.location.resources?.[O] || 0) - Number($[j] || 0);
            return E.location.id !== W.location.id && w > Number(S.minimumSurplus || 25);
          });
          if (!H) continue;
          let D = `${H.location.id}:${O}`, v = Number(H.location.resources?.[O] || 0) - Number($[D] || 0), b = p(A, O), k = M(A, H.location.id) * 0.35 + M(A, W.location.id) * 0.65, h = Math.max(0, 1 - k * Number(S.cityRiskPenalty || n.cityRiskPenalty)), x = Math.max(0, Math.floor(Math.min(H.score.surplus * Number(S.maxRouteShare || n.maxRouteShare), W.score.deficit, v * 0.5) * h * (1 + b * Number(S.pricePressureMultiplier || n.pricePressureMultiplier))));
          x <= 0 || ($[D] = Number($[D] || 0) + x, V.push({ resource: O, fromLocationId: H.location.id, toLocationId: W.location.id, amount: x, routeRisk: m(k), marketPressure: m(b), priority: m(W.score.priority + b * 30 - k * 10) }));
        }
      }
      return V.sort((O, R) => R.priority - O.priority || String(O.resource).localeCompare(String(R.resource))).slice(0, Number(S.maxTradeFlowsPerTick || n.maxTradeFlowsPerTick) * 2);
    }
    function a(A, S, V = {}, $ = {}) {
      let N = A.locations?.[S.fromLocationId], O = A.locations?.[S.toLocationId];
      if (!N || !O) return null;
      N.resources || (N.resources = {}), O.resources || (O.resources = {});
      let R = Number(N.resources[S.resource] || 0), F = Math.max(0, Math.min(Number(S.amount || 0), Math.floor(R)));
      if (F <= 0) return null;
      N.resources[S.resource] = m(R - F, 3), O.resources[S.resource] = m(Number(O.resources[S.resource] || 0) + F, 3);
      let W = A.economy?.markets?.global, H = Number(W?.resources?.[S.resource]?.price || 1);
      W?.resources?.[S.resource] && (W.resources[S.resource].supply += F * 0.05, W.resources[S.resource].demand = Math.max(1, Number(W.resources[S.resource].demand || 1) - F * 0.03));
      let D = { id: r(A, "trade_flow", `economy.trade_flow.${S.resource}`), tick: Number(A.tick || 0), resource: S.resource, fromLocationId: S.fromLocationId, toLocationId: S.toLocationId, amount: m(F, 3), price: m(H, 3), value: m(F * H, 3), routeRisk: S.routeRisk, marketPressure: S.marketPressure, priority: S.priority };
      return $.recordTransaction && $.recordTransaction(A, { type: "trade_flow", sellerType: "location", sellerId: D.fromLocationId, buyerType: "location", buyerId: D.toLocationId, resource: D.resource, amount: D.amount, price: D.price, total: D.value }), D;
    }
    function c(A, S = []) {
      let V = {}, $ = {};
      for (let N of S) {
        V[N.resource] = m(Number(V[N.resource] || 0) + Number(N.amount || 0), 3);
        let O = `${N.fromLocationId}->${N.toLocationId}`;
        $[O] = m(Number($[O] || 0) + Number(N.amount || 0), 3);
      }
      return { tick: Number(A.tick || 0), count: S.length, volume: m(S.reduce((N, O) => N + Number(O.amount || 0), 0), 3), value: m(S.reduce((N, O) => N + Number(O.value || 0), 0), 3), byResource: V, byRoute: $, flows: S.map((N) => ({ id: N.id, resource: N.resource, fromLocationId: N.fromLocationId, toLocationId: N.toLocationId, amount: N.amount, value: N.value, routeRisk: N.routeRisk, marketPressure: N.marketPressure })) };
    }
    function u(A = 0) {
      return { tick: Number(A || 0), count: 0, volume: 0, value: 0, byResource: {}, byRoute: {}, flows: [] };
    }
    function d(A, S, V, $ = {}) {
      let N = Number(S.resources?.[V] || 0), O = y(A, S.id, V), R = O * 1.5 + 20;
      return { surplus: Math.max(0, N - R), available: N, localNeed: O };
    }
    function f(A, S, V, $ = {}) {
      let N = Number(S.resources?.[V] || 0), O = y(A, S.id, V), R = g(A, S.id, V), F = Math.max(0, O * (1 + R) + 15 - N), W = M(A, S.id);
      return { deficit: F, available: N, localNeed: O, priority: F * (1 + R + W * 0.5) };
    }
    function y(A, S, V) {
      let $ = (A.cities?.indexes?.byLocation?.[S] || []).reduce((F, W) => F + Number(A.cities?.byId?.[W]?.population || 0), 0), N = Object.values(A.entities || {}).filter((F) => F.status === "alive" && F.locationId === S).length, O = Math.max($, N, 1), R = { food: 1.2, water: 1.4, wood: 0.25, stone: 0.12, metal: 0.08, fuel: 0.18, luxury: 0.04 }[V] || 0.1;
      return O * R;
    }
    function g(A, S, V) {
      let $ = (A.cities?.indexes?.byLocation?.[S] || [])[0], N = $ ? A.cities?.byId?.[$] : null, O = $ ? A.cities?.pressure?.bySettlement?.[$] : null;
      return T(V === "food" ? Number(N?.pressure?.resourcePressure ?? O?.resourcePressure ?? 0) : V === "water" ? Number(N?.pressure?.waterCoverage !== void 0 ? 1 - N.pressure.waterCoverage : N?.pressure?.resourcePressure ?? O?.resourcePressure ?? 0) : Number(O?.riskScore ?? N?.risk ?? A.cities?.pressure?.averageRisk ?? 0) * 0.5, 0, 1);
    }
    function M(A, S) {
      let V = (A.cities?.indexes?.byLocation?.[S] || [])[0], $ = V ? Number(A.cities?.pressure?.bySettlement?.[V]?.riskScore ?? A.cities?.byId?.[V]?.risk ?? 0) : 0, N = Object.values(A.natural?.disasters?.active || {}).filter((O) => O.locationId === S).reduce((O, R) => O + Number(R.severity || 0) * 0.35, 0);
      return T($ + N, 0, 1);
    }
    function p(A, S) {
      let V = A.economy?.markets?.global?.resources?.[S];
      return V ? T(Number(V.demand || 0) / Math.max(1, Number(V.supply || 0)) - 1, 0, 3) / 3 : 0;
    }
    function m(A, S = 3) {
      let V = 10 ** S;
      return Math.round(Number(A || 0) * V) / V;
    }
    function T(A, S, V) {
      return Math.max(S, Math.min(V, Number(A || 0)));
    }
    t.exports = { TRADE_FLOW_RESOURCE_TYPES: i, DEFAULT_TRADE_FLOW_OPTIONS: n, ensureTradeFlowState: o, processTradeFlows: s, buildTradeFlowCandidates: l, applyTradeFlow: a, summarizeTradeFlows: c, createEmptyTradeFlowSummary: u };
  }), J3 = qe((e, t) => {
    "use strict";
    var { recordLifeEvent: r, LIFE_EVENT_TYPES: i } = Qi(), { getOrganization: n } = Pu(), { nextWorldId: o } = Et(), { processTradeFlows: s, createEmptyTradeFlowSummary: l } = $v(), a = { FOOD: "food", WOOD: "wood", STONE: "stone", METAL: "metal", FUEL: "fuel", LUXURY: "luxury", KNOWLEDGE: "knowledge", SERVICE: "service", CURRENCY: "currency" }, c = { AGRICULTURE: "agriculture", MINING: "mining", CRAFT: "craft", TRADE: "trade", SERVICE: "service", ENTERTAINMENT: "entertainment", EDUCATION: "education", RELIGION: "religion" }, u = { ACTIVE: "active", CONSTRAINED: "constrained", DECLINING: "declining", STALLED: "stalled" }, d = { food: { basePrice: 1, supply: 1e3, demand: 1e3, volatility: 0.08 }, wood: { basePrice: 2, supply: 600, demand: 500, volatility: 0.1 }, stone: { basePrice: 2, supply: 600, demand: 450, volatility: 0.1 }, metal: { basePrice: 8, supply: 250, demand: 300, volatility: 0.18 }, fuel: { basePrice: 5, supply: 300, demand: 350, volatility: 0.14 }, luxury: { basePrice: 20, supply: 100, demand: 150, volatility: 0.25 }, knowledge: { basePrice: 15, supply: 80, demand: 120, volatility: 0.2 }, service: { basePrice: 6, supply: 300, demand: 300, volatility: 0.12 } }, f = { agriculture: { food: 8 }, mining: { stone: 3, metal: 1, fuel: 1 }, craft: { luxury: 1, service: 1 }, trade: { currency: 8 }, service: { service: 4, currency: 3 }, entertainment: { service: 5, luxury: 1, currency: 4 }, education: { knowledge: 3, service: 1 }, religion: { service: 2, knowledge: 1, currency: 2 } }, y = { cityPressureWeight: 0.28, disasterWeight: 0.22, ecologyWeight: 0.18, populationWeight: 0.16, resourceWeight: 0.16, minProductionMultiplier: 0.08, maxProductionMultiplier: 1.35, pricePressureMultiplier: 0.45, constrainedThreshold: 0.35, decliningThreshold: 0.6, stalledThreshold: 0.82, environmentMemoryLimit: 160 };
    function g(ee) {
      return ee.economy || (ee.economy = { markets: {}, industries: {}, transactions: [], environment: z(ee.tick), tradeFlows: l(ee.tick), tradeFlowLog: [], indexes: { industriesByLocation: {}, industriesByType: {} }, stats: { ticks: 0, production: {}, consumption: {}, transactionVolume: 0, environmentUpdates: 0, constrainedIndustries: 0, stalledIndustries: 0, tradeFlowCount: 0, tradeFlowVolume: 0 } }, M(ee, { id: "global", name: "Global Market" })), ee.economy.environment || (ee.economy.environment = z(ee.tick)), ee.economy.tradeFlows || (ee.economy.tradeFlows = l(ee.tick)), Array.isArray(ee.economy.tradeFlowLog) || (ee.economy.tradeFlowLog = []), ee.economy.stats || (ee.economy.stats = { ticks: 0, production: {}, consumption: {}, transactionVolume: 0 }), G(ee.economy), ee.economy;
    }
    function M(ee, ie = {}) {
      let oe = g(ee), ge = ie.id || I(ee, oe.markets, "market", "economy.market");
      if (oe.markets[ge]) throw new Error(`Market id already exists: ${ge}`);
      let we = {};
      for (let [xe, Ne] of Object.entries(d)) we[xe] = { resource: xe, price: ie.resources?.[xe]?.price || Ne.basePrice, basePrice: Ne.basePrice, supply: ie.resources?.[xe]?.supply ?? Ne.supply, demand: ie.resources?.[xe]?.demand ?? Ne.demand, environmentalDemand: 0, environmentalSupplyShock: 0, volatility: Ne.volatility, history: [] };
      return oe.markets[ge] = { id: ge, name: ie.name || ge, locationId: ie.locationId || null, resources: we, createdAt: ee.tick, memory: [] }, oe.markets[ge];
    }
    function p(ee, ie = {}) {
      if (!ie.type) throw new Error("Industry requires type");
      let oe = g(ee), ge = ie.id || I(ee, oe.industries, "industry", `economy.industry.${ie.type}`);
      if (oe.industries[ge]) throw new Error(`Industry id already exists: ${ge}`);
      let we = { id: ge, type: ie.type, name: ie.name || `${ie.type} ${ge.slice(-6)}`, ownerType: ie.ownerType || "organization", ownerId: ie.ownerId || null, locationId: ie.locationId || null, scale: Number(ie.scale || 1), efficiency: Number(ie.efficiency || 1), workforce: Array.isArray(ie.workforce) ? [...ie.workforce] : [], inputs: { ...ie.inputs || {} }, outputs: { ...ie.outputs || f[ie.type] || {} }, inventory: {}, environment: L(ee.tick), revenue: 0, cost: 0, status: u.ACTIVE, createdAt: ee.tick, memory: [] };
      return oe.industries[ge] = we, C(ee), we;
    }
    function m(ee, ie = {}) {
      let oe = J(ie), ge = g(ee), we = [], xe = [], Ne = [], Ce = [];
      for (let te of Object.values(ge.industries)) {
        let se = O(ee, te, oe);
        R(ee, te, se, oe), Ce.push({ industryId: te.id, locationId: te.locationId, ...se }), te.status !== u.STALLED && (we.push(...T(ee, te.id, oe)), Ne.push(...S(ee, te.id, oe)));
      }
      xe.push(...V(ee, oe));
      let ye = s(ee, oe, { recordTransaction: U }), be = F(ee, Ce);
      return ge.environment = be, W(ee, be, oe), N(ee, oe), ge.stats.ticks += 1, ge.stats.environmentUpdates += Ce.length, ge.stats.constrainedIndustries += Ce.filter((te) => te.status === u.CONSTRAINED || te.status === u.DECLINING).length, ge.stats.stalledIndustries += Ce.filter((te) => te.status === u.STALLED).length, C(ee), { produced: we, consumed: xe, transactions: Ne, tradeFlows: ye, environment: be, environmentUpdates: Ce, markets: Z(ee) };
    }
    function T(ee, ie, oe = {}) {
      let ge = K(ee, ie);
      if (!ge) return [];
      let we = [], xe = ge.environment || L(ee.tick), Ne = Math.max(1, ge.workforce.length || _(ee, ge)), Ce = Number(ge.scale || 1), ye = Number(ge.efficiency || 1) * Number(xe.productionMultiplier || 1);
      if (!A(ee, ge)) return ge.cost += 1 + Math.round(xe.riskScore * 3), P(ee, ge, "industry.input_shortage", { environment: xe }), we;
      for (let [be, te] of Object.entries(ge.outputs || {})) {
        let se = Math.max(0, Math.round(Number(te || 0) * Ce * ye * Math.sqrt(Ne)));
        se && (ge.inventory[be] = Number(ge.inventory[be] || 0) + se, ee.economy.stats.production[be] = Number(ee.economy.stats.production[be] || 0) + se, we.push({ industryId: ie, resource: be, amount: se, productionMultiplier: de(xe.productionMultiplier, 3) }));
      }
      return we.length && P(ee, ge, "industry.produced", { results: we, environment: xe }), we;
    }
    function A(ee, ie) {
      for (let [oe, ge] of Object.entries(ie.inputs || {})) if (Number(ie.inventory[oe] || 0) < Number(ge || 0)) return false;
      for (let [oe, ge] of Object.entries(ie.inputs || {})) ie.inventory[oe] -= Number(ge || 0);
      return true;
    }
    function S(ee, ie, oe = {}) {
      let ge = K(ee, ie), we = Q(ee, oe.marketId || "global");
      if (!ge || !we) return [];
      let xe = [], Ne = ge.environment || L(ee.tick);
      for (let [Ce, ye] of Object.entries({ ...ge.inventory })) {
        if (Ce === a.CURRENCY || ye <= 0 || !we.resources[Ce]) continue;
        let be = re(1 - Ne.riskScore * 0.35, 0.15, 1), te = Math.max(0, Math.floor(Number(ye) * (oe.sellRatio ?? 0.5) * be));
        if (!te) continue;
        let se = we.resources[Ce].price, pe = Math.round(te * se);
        ge.inventory[Ce] -= te, ge.revenue += pe, we.resources[Ce].supply += te, we.resources[Ce].demand = Math.max(0, we.resources[Ce].demand - te * 0.2), Y(ee, ge, pe), xe.push(U(ee, { type: "industry_sale", sellerType: "industry", sellerId: ge.id, buyerType: "market", buyerId: we.id, resource: Ce, amount: te, price: se, total: pe }));
      }
      return xe;
    }
    function V(ee, ie = {}) {
      let oe = Q(ee, ie.marketId || "global"), ge = [];
      if (!oe) return ge;
      let we = Object.values(ee.entities || {}).filter((be) => be.status === "alive"), xe = re(Number(ee.population?.environment?.averageRisk || 0), 0, 1), Ne = re(Number(ee.cities?.pressure?.averageRisk || 0), 0, 1), Ce = we.length * (ie.foodPerEntity || 1) * (1 + xe * 0.35 + Ne * 0.25), ye = Math.round(we.length * (ie.servicePerEntity || 0.2) * (1 + Ne * 0.3));
      return $(ee, oe.id, a.FOOD, Ce, ge), $(ee, oe.id, a.SERVICE, ye, ge), ge;
    }
    function $(ee, ie, oe, ge, we) {
      let xe = Q(ee, ie);
      if (!xe?.resources?.[oe]) return;
      let Ne = xe.resources[oe], Ce = Math.min(Ne.supply, ge);
      Ne.supply -= Ce, Ne.demand += Math.max(0, ge - Ce) + ge * 0.1, ee.economy.stats.consumption[oe] = Number(ee.economy.stats.consumption[oe] || 0) + Ce, we.push({ marketId: ie, resource: oe, amount: de(Ce, 3), shortage: de(Math.max(0, ge - Ce), 3) });
    }
    function N(ee, ie = {}) {
      let oe = g(ee).environment || z(ee.tick);
      for (let ge of Object.values(g(ee).markets)) for (let we of Object.values(ge.resources)) {
        let xe = we.demand / Math.max(1, we.supply), Ne = Number(we.environmentalDemand || 0) + Number(we.environmentalSupplyShock || 0) + Number(oe.averageRisk || 0) * 0.15, Ce = we.basePrice * Math.max(0.2, xe * (1 + Ne * Number(ie.pricePressureMultiplier || y.pricePressureMultiplier)));
        we.price = ce(we.price * 0.8 + Ce * 0.2), we.history.push({ tick: ee.tick, price: we.price, supply: we.supply, demand: we.demand, environmentPressure: de(Ne, 3) }), we.history.length > 200 && we.history.shift(), we.supply = Math.max(0, we.supply * 0.995), we.demand = Math.max(1, we.demand * 0.995), we.environmentalDemand = 0, we.environmentalSupplyShock = 0;
      }
    }
    function O(ee, ie, oe = {}) {
      let ge = J(oe), we = ie.locationId, xe = H(ee, we), Ne = D(ee, we), Ce = v(ee, we, ie.type), ye = ee.population?.environment?.byLocation?.[we]?.averageRisk, be = ee.population?.environment?.averageRisk, te = re(Number(ye ?? be ?? 0), 0, 1), se = b(ee, we, ie.type), pe = re(xe * ge.cityPressureWeight + Ne * ge.disasterWeight + Ce * ge.ecologyWeight + te * ge.populationWeight + se * ge.resourceWeight, 0, 1), _e = re(1 - pe * 0.85 + E(ie.type) * 0.12, ge.minProductionMultiplier, ge.maxProductionMultiplier), Ae = re(pe * 0.7 + se * 0.3, 0, 1);
      return { tick: Number(ee.tick || 0), cityPressure: de(xe, 3), disasterRisk: de(Ne, 3), ecologyRisk: de(Ce, 3), populationRisk: de(te, 3), resourceRisk: de(se, 3), riskScore: de(pe, 3), productionMultiplier: de(_e, 3), pricePressure: de(Ae, 3), status: k(pe, _e, ge) };
    }
    function R(ee, ie, oe, ge = {}) {
      let we = ie.status;
      return ie.environment = oe, ie.status = oe.status, ie.efficiency = re(Number(ie.efficiency || 1) + (oe.riskScore < 0.25 ? 0.01 : -oe.riskScore * 0.015), 0.1, 2.5), ie.cost += Math.round(oe.riskScore * Math.max(1, ie.scale || 1)), we !== ie.status && P(ee, ie, "industry.status.changed", { from: we, to: ie.status, environment: oe }), ie;
    }
    function F(ee, ie) {
      return ie.length ? { tick: Number(ee.tick || 0), industries: ie.length, highRisk: ie.filter((oe) => oe.riskScore >= 0.65).length, stalled: ie.filter((oe) => oe.status === u.STALLED).length, averageRisk: de(le(ie.map((oe) => oe.riskScore)), 3), averageProductionMultiplier: de(le(ie.map((oe) => oe.productionMultiplier)), 3), averagePricePressure: de(le(ie.map((oe) => oe.pricePressure)), 3), byIndustry: Object.fromEntries(ie.map((oe) => [oe.industryId, { locationId: oe.locationId, status: oe.status, riskScore: oe.riskScore, productionMultiplier: oe.productionMultiplier, pricePressure: oe.pricePressure }])) } : z(ee.tick);
    }
    function W(ee, ie, oe = {}) {
      let ge = Q(ee, "global");
      if (!ge) return;
      let we = Number(ie.averageRisk || 0), xe = Number(ie.averagePricePressure || 0);
      for (let [Ne, Ce] of Object.entries(ge.resources || {})) {
        let ye = j(Ne);
        Ce.environmentalDemand = Number(Ce.environmentalDemand || 0) + xe * ye.demand, Ce.environmentalSupplyShock = Number(Ce.environmentalSupplyShock || 0) + we * ye.supply, Ce.demand += Ce.demand * Ce.environmentalDemand * 0.03, Ce.supply = Math.max(0, Ce.supply * (1 - Ce.environmentalSupplyShock * 0.02));
      }
    }
    function H(ee, ie) {
      if (!ie) return Number(ee.cities?.pressure?.averageRisk || 0);
      let oe = (ee.cities?.indexes?.byLocation?.[ie] || [])[0], ge = oe ? ee.cities?.pressure?.bySettlement?.[oe] : null;
      if (ge) return re(Number(ge.riskScore || 0), 0, 1);
      let we = oe ? ee.cities?.byId?.[oe] : null;
      return re(Number(we?.risk || ee.cities?.pressure?.averageRisk || 0), 0, 1);
    }
    function D(ee, ie) {
      let oe = ee.natural?.weather?.byLocation?.[ie] || { type: "clear", severity: 0 }, ge = w(oe.type, oe.severity), we = Object.values(ee.natural?.disasters?.active || {}).filter((xe) => !ie || xe.locationId === ie).reduce((xe, Ne) => xe + Number(Ne.severity || 0) * 0.45, 0);
      return re(ge + we, 0, 1);
    }
    function v(ee, ie, oe) {
      let ge = ee.ecology?.habitats?.byLocation?.[ie], we = ee.ecology?.populations?.byKey?.[`${ie}:human`], xe = Number(ge?.suitability?.human ?? 0.6), Ne = re(Number(we?.diseaseLoad || 0), 0, 1), Ce = we ? re(Math.max(0, Number(we.pressure || 0) - 1), 0, 2) / 2 : 0, ye = x(oe);
      return re((1 - xe) * 0.25 * ye + Ne * 0.35 + Ce * 0.4, 0, 1);
    }
    function b(ee, ie, oe) {
      let ge = ee.locations?.[ie]?.resources || {}, we = h(oe), xe = 0, Ne = 0;
      for (let [Ce, ye] of Object.entries(we)) {
        Ne += ye;
        let be = Number(ge[Ce] || 0), te = re(be / Math.max(1, ye * 100), 0, 1);
        xe += (1 - te) * ye;
      }
      return Ne ? re(xe / Ne, 0, 1) : 0;
    }
    function k(ee, ie, oe) {
      return ee >= oe.stalledThreshold || ie <= oe.minProductionMultiplier + 0.02 ? u.STALLED : ee >= oe.decliningThreshold ? u.DECLINING : ee >= oe.constrainedThreshold ? u.CONSTRAINED : u.ACTIVE;
    }
    function h(ee) {
      return { agriculture: { food: 1, water: 1 }, mining: { wood: 0.4, water: 0.3 }, craft: { wood: 0.7, metal: 0.4, service: 0.2 }, trade: { food: 0.2, service: 0.5 }, service: { food: 0.1, service: 0.5 }, entertainment: { luxury: 0.5, service: 0.6 }, education: { knowledge: 0.5, service: 0.4 }, religion: { service: 0.4, knowledge: 0.2 } }[ee] || { food: 0.2 };
    }
    function x(ee) {
      return { agriculture: 1.5, mining: 0.7, craft: 0.8, trade: 0.9, service: 0.8, entertainment: 0.7, education: 0.5, religion: 0.5 }[ee] || 1;
    }
    function E(ee) {
      return { agriculture: 0.15, mining: 0.25, craft: 0.35, trade: 0.45, service: 0.4, entertainment: 0.25, education: 0.55, religion: 0.5 }[ee] || 0.3;
    }
    function j(ee) {
      return { food: { demand: 1.4, supply: 1.2 }, wood: { demand: 0.7, supply: 0.8 }, stone: { demand: 0.6, supply: 0.7 }, metal: { demand: 0.8, supply: 0.9 }, fuel: { demand: 0.9, supply: 0.9 }, luxury: { demand: 0.45, supply: 0.55 }, knowledge: { demand: 0.35, supply: 0.25 }, service: { demand: 0.65, supply: 0.35 } }[ee] || { demand: 0.5, supply: 0.5 };
    }
    function w(ee, ie) {
      let oe = { clear: 0, cloudy: 0.03, rain: 0.08, storm: 0.55, snow: 0.25, drought: 0.65, heatwave: 0.55, cold_snap: 0.45 }[ee] || 0.04;
      return re(oe + Number(ie || 0) * 0.28, 0, 1);
    }
    function Y(ee, ie, oe) {
      if (oe) {
        if (ie.ownerType === "organization") {
          let ge = n(ee, ie.ownerId);
          ge && (ge.assets.currency = Number(ge.assets.currency || 0) + oe);
        }
        if (ie.ownerType === "entity") {
          let ge = ee.entities[ie.ownerId];
          ge && (ge.resources.currency = Number(ge.resources.currency || 0) + oe);
        }
      }
    }
    function U(ee, ie) {
      let oe = g(ee), ge = { id: ie.id || o(ee, "tx", "economy.transaction"), tick: ee.tick, type: ie.type, sellerType: ie.sellerType || null, sellerId: ie.sellerId || null, buyerType: ie.buyerType || null, buyerId: ie.buyerId || null, resource: ie.resource, amount: Number(ie.amount || 0), price: Number(ie.price || 0), total: Number(ie.total || 0) };
      return oe.transactions.push(ge), oe.stats.transactionVolume += ge.total, oe.transactions.length > 1e3 && oe.transactions.shift(), ge;
    }
    function q(ee, ie = {}) {
      let oe = [], ge = Object.values(ee.organizations?.byId || {});
      for (let we of ge) {
        if (Object.values(ee.economy?.industries || {}).some((Ne) => Ne.ownerType === "organization" && Ne.ownerId === we.id)) continue;
        let xe = B(we.type);
        oe.push(p(ee, { type: xe, ownerType: "organization", ownerId: we.id, locationId: we.homeLocationId, scale: Math.max(1, Math.ceil(we.members.length / 10)), workforce: [...we.members] }));
      }
      return oe;
    }
    function B(ee) {
      return ee === "guild" || ee === "company" ? c.TRADE : ee === "sect" ? c.EDUCATION : ee === "church" ? c.RELIGION : ee === "gang" || ee === "state" ? c.SERVICE : ee === "school" ? c.EDUCATION : c.SERVICE;
    }
    function _(ee, ie) {
      if (ie.ownerType === "organization") {
        let oe = n(ee, ie.ownerId);
        return oe ? Math.max(1, oe.members.length) : 1;
      }
      return 1;
    }
    function Q(ee, ie = "global") {
      return g(ee).markets[ie] || null;
    }
    function K(ee, ie) {
      return g(ee).industries[ie] || null;
    }
    function Z(ee) {
      let ie = {};
      for (let [oe, ge] of Object.entries(g(ee).markets)) {
        ie[oe] = {};
        for (let [we, xe] of Object.entries(ge.resources)) ie[oe][we] = { price: xe.price, supply: Math.round(xe.supply), demand: Math.round(xe.demand) };
      }
      return ie;
    }
    function P(ee, ie, oe, ge = {}) {
      let we = { id: `industry_memory_${ee.tick}_${ie.memory.length + 1}`, tick: ee.tick, type: oe, payload: { industryId: ie.id, ...ge } };
      return ie.memory.push(we), ie.memory.length > 300 && ie.memory.shift(), we;
    }
    function C(ee) {
      let ie = g(ee);
      ie.indexes = { industriesByLocation: {}, industriesByType: {}, industriesByStatus: {} };
      for (let oe of Object.values(ie.industries)) X(ie.indexes.industriesByType, oe.type, oe.id), X(ie.indexes.industriesByStatus, oe.status, oe.id), oe.locationId && X(ie.indexes.industriesByLocation, oe.locationId, oe.id);
    }
    function I(ee, ie, oe, ge) {
      let we = o(ee, oe, ge);
      for (; ie[we]; ) we = o(ee, oe, ge);
      return we;
    }
    function L(ee = 0) {
      return { tick: ee, cityPressure: 0, disasterRisk: 0, ecologyRisk: 0, populationRisk: 0, resourceRisk: 0, riskScore: 0, productionMultiplier: 1, pricePressure: 0, status: u.ACTIVE };
    }
    function z(ee = 0) {
      return { tick: ee, industries: 0, highRisk: 0, stalled: 0, averageRisk: 0, averageProductionMultiplier: 1, averagePricePressure: 0, byIndustry: {} };
    }
    function G(ee) {
      for (let ie of ["ticks", "transactionVolume", "environmentUpdates", "constrainedIndustries", "stalledIndustries", "tradeFlowCount", "tradeFlowVolume"]) ee.stats[ie] === void 0 && (ee.stats[ie] = 0);
      ee.stats.production || (ee.stats.production = {}), ee.stats.consumption || (ee.stats.consumption = {});
    }
    function J(ee = {}) {
      return { ...y, ...ee || {} };
    }
    function X(ee, ie, oe) {
      ee[ie] || (ee[ie] = []), ee[ie].includes(oe) || ee[ie].push(oe);
    }
    function le(ee) {
      let ie = (ee || []).filter(Number.isFinite);
      return ie.length ? ie.reduce((oe, ge) => oe + ge, 0) / ie.length : 0;
    }
    function de(ee, ie = 3) {
      let oe = 10 ** ie;
      return Math.round(Number(ee || 0) * oe) / oe;
    }
    function ce(ee) {
      return Math.round(Number(ee || 0) * 100) / 100;
    }
    function re(ee, ie, oe) {
      return Math.max(ie, Math.min(oe, Number(ee || 0)));
    }
    t.exports = { RESOURCE_TYPES: a, INDUSTRY_TYPES: c, INDUSTRY_STATUS: u, DEFAULT_MARKET_RESOURCES: d, DEFAULT_ECONOMY_ENVIRONMENT_OPTIONS: y, INDUSTRY_OUTPUTS: f, ensureEconomyState: g, createMarket: M, createIndustry: p, processEconomyTick: m, produceIndustryOutput: T, sellIndustryOutput: S, consumePopulationNeeds: V, updateMarketPrices: N, calculateIndustryEnvironment: O, applyIndustryEnvironment: R, summarizeEconomyEnvironment: F, processTradeFlows: s, seedIndustriesFromOrganizations: q, inferIndustryFromOrganization: B, getMarket: Q, getIndustry: K, snapshotMarkets: Z, rebuildEconomyIndexes: C };
  }), Q3 = qe((e, t) => {
    "use strict";
    var { recordLifeEvent: r, LIFE_EVENT_TYPES: i } = Qi(), { nextWorldId: n } = Et(), o = { CAMP: "camp", VILLAGE: "village", TOWN: "town", CITY: "city", METROPOLIS: "metropolis", CAPITAL: "capital" }, s = { ACTIVE: "active", STRAINED: "strained", DECLINING: "declining", FAILING: "failing" }, l = [{ type: o.CAMP, minPopulation: 1 }, { type: o.VILLAGE, minPopulation: 50 }, { type: o.TOWN, minPopulation: 500 }, { type: o.CITY, minPopulation: 5e3 }, { type: o.METROPOLIS, minPopulation: 5e4 }, { type: o.CAPITAL, minPopulation: 12e4 }], a = { foodDemandPerPerson: 0.35, waterDemandPerPerson: 0.45, minimumFoodDemand: 10, minimumWaterDemand: 10, pressureMemoryLimit: 120, infrastructureRepairRate: 1, infrastructureDecayRate: 2, wealthStressRate: 0.02, securityStressRate: 2 };
    function c(P) {
      return P.cities || (P.cities = { byId: {}, indexes: { byType: {}, byLocation: {}, byStatus: {} }, pressure: U(P.tick), stats: { created: 0, upgraded: 0, declined: 0, pressureUpdates: 0, degraded: 0, maintained: 0, statusChanged: 0 } }), P.cities.indexes || (P.cities.indexes = { byType: {}, byLocation: {}, byStatus: {} }), P.cities.stats || (P.cities.stats = { created: 0, upgraded: 0, declined: 0 }), P.cities.pressure || (P.cities.pressure = U(P.tick)), q(P.cities), P.cities;
    }
    function u(P, C = {}) {
      let I = c(P), L = C.id || n(P, "city", "city.create"), z = { id: L, name: C.name || `Settlement ${String(L).slice(-6)}`, type: C.type || o.CAMP, status: C.status || s.ACTIVE, locationId: C.locationId || L, foundedTick: C.foundedTick ?? P.tick, population: Number(C.population || 0), wealth: Number(C.wealth || 0), infrastructure: Number(C.infrastructure ?? 5), security: Number(C.security ?? 50), culture: Number(C.culture ?? 5), stability: Number(C.stability ?? 70), risk: Number(C.risk || 0), migrationAppeal: Number(C.migrationAppeal ?? 50), pressure: Y(P.tick), maintenance: { demand: 0, capacity: 0, gap: 0 }, marketId: C.marketId || "global", rulerOrganizationId: C.rulerOrganizationId || null, organizationIds: Array.isArray(C.organizationIds) ? [...C.organizationIds] : [], industryIds: Array.isArray(C.industryIds) ? [...C.industryIds] : [], memory: [], meta: { ...C.meta || {} } };
      return I.byId[L] = z, I.stats.created += 1, x(P, z, "city.created", {}), j(P), z;
    }
    function d(P, C = {}) {
      let I = m(P), L = [], z = [];
      c(P);
      for (let [G, J] of Object.entries(I)) {
        let X = D(P, G);
        !X && J.length >= (C.minPopulationForSettlement || 5) && (X = u(P, { locationId: G, population: J.length, type: v(J.length) }), L.push(X)), X && (w(P, X), X.population = J.length, X.type = v(X.population), X.wealth = T(P, X.id), X.infrastructure = Math.max(X.infrastructure, Math.round(Math.sqrt(X.population))), X.security = A(P, X), X.organizationIds = W(P, G), X.industryIds = H(P, G), z.push(X));
      }
      return f(P), j(P), { created: L, updated: z };
    }
    function f(P) {
      let C = c(P);
      for (let I of Object.values(C.byId)) {
        let L = I.meta.lastType || I.type, z = v(I.population);
        I.type = z, b(z) > b(L) && (C.stats.upgraded += 1, x(P, I, "city.upgraded", { from: L, to: z }), E(P, I, "city upgraded", `Settlement ${I.name} grew from ${L} to ${z}.`)), b(z) < b(L) && (C.stats.declined += 1, x(P, I, "city.declined", { from: L, to: z })), I.meta.lastType = z;
      }
    }
    function y(P, C = {}) {
      let I = B(C), L = d(P, I), z = [], G = [], J = [], X = [];
      for (let ce of Object.values(c(P).byId)) {
        w(P, ce);
        let re = g(P, ce, I), ee = M(P, ce, re, I);
        z.push({ settlementId: ce.id, locationId: ce.locationId, ...re }), ee.maintained && G.push(ee.maintained), ee.degraded && J.push(ee.degraded), ee.statusChanged && X.push(ee.statusChanged), ce.wealth += Math.round((ce.infrastructure + ce.organizationIds.length * 3 + ce.industryIds.length * 5) * 0.1 * (1 - re.riskScore * 0.55)), ce.culture += Math.round((ce.organizationIds.length + ce.industryIds.length) * 0.02 * (1 - re.riskScore * 0.25)), ce.security = A(P, ce);
      }
      let le = p(P, z), de = c(P);
      return de.pressure = le, de.stats.pressureUpdates += z.length, de.stats.maintained += G.length, de.stats.degraded += J.length, de.stats.statusChanged += X.length, j(P), { ...L, pressure: le, pressureUpdates: z, maintained: G, degraded: J, statusChanged: X };
    }
    function g(P, C, I = {}) {
      let L = B(I), z = (P.locations?.[C.locationId] || {}).resources || {}, G = P.population?.environment?.byLocation?.[C.locationId] || null, J = P.natural?.weather?.byLocation?.[C.locationId] || { type: "clear", severity: 0 }, X = P.ecology?.habitats?.byLocation?.[C.locationId] || null, le = P.ecology?.populations?.byKey?.[`${C.locationId}:human`] || null, de = S(C, z, L), ce = G ? Z(Number(G.averageRisk || 0), 0, 1) : 0, re = V(P, C.locationId, J), ee = $(X, le), ie = N(C), oe = Z(1 - Number(C.security || 0) / 100, 0, 1), ge = O(C, de, re, ee), we = Z(de.total * 0.25 + ce * 0.18 + re * 0.22 + ee * 0.14 + ie * 0.13 + oe * 0.08, 0, 1), xe = Z(1 - (1 - we) * (1 - ge.gap * 0.35), 0, 1), Ne = C.population > 0 ? Number(C.wealth || 0) / C.population : Number(C.wealth || 0), Ce = Z(100 - xe * 85 - ge.gap * 18 + Number(C.security || 0) * 0.18 + Number(C.infrastructure || 0) * 0.12 + Math.min(20, Ne * 0.2), 0, 100), ye = Z(Ce * 0.55 + Number(C.security || 0) * 0.2 + Math.min(25, Ne * 0.25) - de.total * 35 - re * 25, 0, 100);
      return { tick: Number(P.tick || 0), resourcePressure: K(de.total, 3), foodCoverage: K(de.foodCoverage, 3), waterCoverage: K(de.waterCoverage, 3), populationPressure: K(ce, 3), disasterRisk: K(re, 3), ecologyPressure: K(ee, 3), infrastructurePressure: K(ie, 3), securityPressure: K(oe, 3), riskScore: K(xe, 3), stability: K(Ce, 2), migrationAppeal: K(ye, 2), maintenance: ge };
    }
    function M(P, C, I, L = {}) {
      let z = B(L), G = C.status, J = C.infrastructure, X = C.wealth;
      C.pressure = I, C.risk = I.riskScore, C.stability = I.stability, C.migrationAppeal = I.migrationAppeal, C.maintenance = I.maintenance, C.status = R(I);
      let le = { settlementId: C.id };
      if (I.maintenance.gap > 0.35 || I.riskScore > 0.65) {
        let de = Math.max(1, Math.round(z.infrastructureDecayRate * I.riskScore + I.maintenance.gap)), ce = Math.max(0, Math.round(C.population * z.wealthStressRate * I.riskScore + I.maintenance.gap * 3));
        C.infrastructure = Z(C.infrastructure - de, 0, 1e6), C.wealth = Math.max(0, Math.round(C.wealth - ce)), le.degraded = { settlementId: C.id, infrastructureLoss: de, wealthLoss: ce }, x(P, C, "city.pressure.degraded", { riskScore: I.riskScore, infrastructureLoss: de, wealthLoss: ce });
      } else I.riskScore < 0.25 && I.maintenance.gap <= 0.05 && (C.infrastructure += z.infrastructureRepairRate, le.maintained = { settlementId: C.id, infrastructureGain: z.infrastructureRepairRate }, x(P, C, "city.pressure.maintained", { riskScore: I.riskScore, infrastructureGain: z.infrastructureRepairRate }));
      return G !== C.status && (le.statusChanged = { settlementId: C.id, from: G, to: C.status }, x(P, C, "city.status.changed", { from: G, to: C.status, riskScore: I.riskScore })), C.security = Z(C.security - I.riskScore * z.securityStressRate + Math.max(0, 0.4 - I.riskScore), 0, 100), C.meta.lastPressure = I, C.meta.lastPressureTick = Number(P.tick || 0), C.meta.lastInfrastructureDelta = K(C.infrastructure - J, 3), C.meta.lastWealthDelta = K(C.wealth - X, 3), le;
    }
    function p(P, C) {
      let I = C || [];
      if (!I.length) return U(P.tick);
      let L = I.filter((z) => z.riskScore >= 0.65).length;
      return { tick: Number(P.tick || 0), settlements: I.length, highRisk: L, averageRisk: K(Q(I.map((z) => z.riskScore)), 3), averageStability: K(Q(I.map((z) => z.stability)), 2), averageMigrationAppeal: K(Q(I.map((z) => z.migrationAppeal)), 2), bySettlement: Object.fromEntries(I.map((z) => [z.settlementId, { locationId: z.locationId, riskScore: z.riskScore, stability: z.stability, migrationAppeal: z.migrationAppeal, resourcePressure: z.resourcePressure, disasterRisk: z.disasterRisk, ecologyPressure: z.ecologyPressure, populationPressure: z.populationPressure }])) };
    }
    function m(P) {
      let C = {};
      for (let I of Object.values(P.entities || {})) {
        if (I.status !== "alive") continue;
        let L = I.locationId || "unknown";
        C[L] || (C[L] = []), C[L].push(I.id);
      }
      return C;
    }
    function T(P, C) {
      let I = k(P, C);
      if (!I) return 0;
      let L = Object.values(P.entities || {}).filter((G) => G.locationId === I.locationId && G.status === "alive").reduce((G, J) => G + Object.values(J.resources || {}).reduce((X, le) => X + Number(le || 0), 0), 0), z = W(P, I.locationId).reduce((G, J) => {
        let X = P.organizations?.byId?.[J];
        return G + Number(X?.assets?.currency || 0);
      }, 0);
      return Math.round(L + z + Number(I.wealth || 0) * 0.98);
    }
    function A(P, C) {
      let I = W(P, C.locationId).map((J) => P.organizations?.byId?.[J]).filter(Boolean), L = I.reduce((J, X) => J + Number(X.authority || 0), 0), z = I.filter((J) => J.type === "gang").length * 8, G = Number(C.risk || 0) * 12;
      return Z(40 + L * 0.2 - z + C.infrastructure * 0.1 - G, 0, 100);
    }
    function S(P, C, I) {
      let L = Math.max(1, Number(P.population || 0)), z = Math.max(I.minimumFoodDemand, L * I.foodDemandPerPerson), G = Math.max(I.minimumWaterDemand, L * I.waterDemandPerPerson), J = Z(Number(C.food || 0) / z, 0, 2), X = Z(Number(C.water || 0) / G, 0, 2), le = Z(1 - J, 0, 1), de = Z(1 - X, 0, 1);
      return { total: Z(le * 0.48 + de * 0.52, 0, 1), foodCoverage: J, waterCoverage: X };
    }
    function V(P, C, I) {
      let L = F(I.type, I.severity), z = Object.values(P.natural?.disasters?.active || {}).filter((G) => G.locationId === C).reduce((G, J) => G + Number(J.severity || 0) * 0.55, 0);
      return Z(L + z, 0, 1);
    }
    function $(P, C) {
      let I = P ? Number(P.suitability?.human ?? P.suitability?.sentient ?? 0.5) : 0.5, L = C ? Z(Math.max(0, Number(C.pressure || 0) - 1), 0, 2) / 2 : 0, z = C ? Z(Number(C.diseaseLoad || 0), 0, 1) : 0, G = C ? Z(1 - Number(C.health ?? 0.75), 0, 1) : 0;
      return Z((1 - I) * 0.35 + L * 0.35 + z * 0.2 + G * 0.1, 0, 1);
    }
    function N(P) {
      let C = Math.max(5, Math.sqrt(Math.max(1, Number(P.population || 0))) * 2);
      return Z(1 - Number(P.infrastructure || 0) / C, 0, 1);
    }
    function O(P, C, I, L) {
      let z = Number(P.infrastructure || 0) * (0.02 + I * 0.06 + C.total * 0.03) + Number(P.population || 0) * 4e-3, G = Math.max(0, Number(P.wealth || 0)) * 2e-3, J = Number(P.security || 0) * 0.03 + (P.organizationIds || []).length * 1.5 + (P.industryIds || []).length * 1.2 + Math.max(0, 1 - L) * 2, X = (1 - Z(I, 0, 1) * 0.6) * (1 - Z(C.total, 0, 1) * 0.5), le = Math.min(G, Math.max(0, J)) * X, de = z <= 0 ? 0 : Z((z - le) / z, 0, 1);
      return { demand: K(z, 3), capacity: K(le, 3), gap: K(de, 3) };
    }
    function R(P) {
      return P.stability <= 20 || P.riskScore >= 0.85 ? s.FAILING : P.stability <= 40 || P.riskScore >= 0.68 ? s.DECLINING : P.stability <= 60 || P.riskScore >= 0.45 ? s.STRAINED : s.ACTIVE;
    }
    function F(P, C) {
      let I = { clear: 0, cloudy: 0.02, rain: 0.08, storm: 0.55, snow: 0.22, drought: 0.6, heatwave: 0.55, cold_snap: 0.45 }[P] || 0.03;
      return Z(I + Number(C || 0) * 0.3, 0, 1);
    }
    function W(P, C) {
      return Object.values(P.organizations?.byId || {}).filter((I) => I.homeLocationId === C && I.status !== "dissolved").map((I) => I.id);
    }
    function H(P, C) {
      return Object.values(P.economy?.industries || {}).filter((I) => I.locationId === C && I.status !== "stalled").map((I) => I.id);
    }
    function D(P, C) {
      return Object.values(c(P).byId).find((I) => I.locationId === C) || null;
    }
    function v(P) {
      let C = o.CAMP;
      for (let I of l) P >= I.minPopulation && (C = I.type);
      return C;
    }
    function b(P) {
      return l.findIndex((C) => C.type === P);
    }
    function k(P, C) {
      return c(P).byId[C] || null;
    }
    function h(P, C) {
      let I = k(P, C);
      return I ? { settlementId: C, name: I.name, type: I.type, status: I.status, foundedTick: I.foundedTick, locationId: I.locationId, population: I.population, wealth: I.wealth, infrastructure: I.infrastructure, security: I.security, culture: I.culture, stability: I.stability, risk: I.risk, migrationAppeal: I.migrationAppeal, pressure: I.pressure, maintenance: I.maintenance, organizationIds: [...I.organizationIds], industryIds: [...I.industryIds], memory: [...I.memory] } : null;
    }
    function x(P, C, I, L = {}) {
      let z = { id: `city_memory_${P.tick}_${C.memory.length + 1}`, tick: P.tick, type: I, payload: { settlementId: C.id, ...L } };
      return C.memory.push(z), C.memory.length > 500 && C.memory.shift(), z;
    }
    function E(P, C, I, L) {
      let z = Object.values(P.entities || {}).find((G) => G.locationId === C.locationId && G.status === "alive");
      return z ? r(P, { entityId: z.id, type: i.WORLD_EVENT, title: I, summary: L, importance: 90, locationId: C.locationId, tags: ["city", C.type], payload: { settlementId: C.id } }) : null;
    }
    function j(P) {
      let C = c(P);
      C.indexes = { byType: {}, byLocation: {}, byStatus: {} };
      for (let I of Object.values(C.byId)) _(C.indexes.byType, I.type, I.id), _(C.indexes.byLocation, I.locationId, I.id), _(C.indexes.byStatus, I.status, I.id);
    }
    function w(P, C) {
      C.stability === void 0 && (C.stability = 70), C.risk === void 0 && (C.risk = 0), C.migrationAppeal === void 0 && (C.migrationAppeal = 50), C.pressure || (C.pressure = Y(P.tick)), C.maintenance || (C.maintenance = { demand: 0, capacity: 0, gap: 0 }), C.meta || (C.meta = {});
    }
    function Y(P = 0) {
      return { tick: P, resourcePressure: 0, foodCoverage: 1, waterCoverage: 1, populationPressure: 0, disasterRisk: 0, ecologyPressure: 0, infrastructurePressure: 0, securityPressure: 0, riskScore: 0, stability: 70, migrationAppeal: 50, maintenance: { demand: 0, capacity: 0, gap: 0 } };
    }
    function U(P = 0) {
      return { tick: P, settlements: 0, highRisk: 0, averageRisk: 0, averageStability: 0, averageMigrationAppeal: 0, bySettlement: {} };
    }
    function q(P) {
      for (let C of ["created", "upgraded", "declined", "pressureUpdates", "degraded", "maintained", "statusChanged"]) P.stats[C] === void 0 && (P.stats[C] = 0);
    }
    function B(P = {}) {
      return { ...a, ...P || {} };
    }
    function _(P, C, I) {
      P[C] || (P[C] = []), P[C].includes(I) || P[C].push(I);
    }
    function Q(P) {
      let C = (P || []).filter(Number.isFinite);
      return C.length ? C.reduce((I, L) => I + L, 0) / C.length : 0;
    }
    function K(P, C = 3) {
      let I = 10 ** C;
      return Math.round(Number(P || 0) * I) / I;
    }
    function Z(P, C, I) {
      return Math.max(C, Math.min(I, Number(P || 0)));
    }
    t.exports = { SETTLEMENT_TYPES: o, CITY_STATUS: s, SETTLEMENT_THRESHOLDS: l, DEFAULT_CITY_PRESSURE_OPTIONS: a, ensureCityState: c, createSettlement: u, syncSettlementsFromWorld: d, processCityTick: y, updateSettlementGrowth: f, calculateCityPressure: g, applyCityPressureEffects: M, summarizeCityPressure: p, inferSettlementType: v, getSettlement: k, getSettlementChronicle: h, findSettlementByLocation: D, rebuildCityIndexes: j };
  }), pp = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), i = { ACTIVE: "active", INACTIVE: "inactive", REVOKED: "revoked" }, n = { PERSONAL: "personal", FAMILY: "family", ORGANIZATION: "organization", CONTRACT: "contract", CITY: "city", SPECIES: "species", SOCIAL_CLASS: "social_class" }, o = { CHILD: "child", PARENT: "parent", ELDER: "elder", HEIR: "heir", FOUNDER: "founder", LEADER: "leader", MEMBER: "member", WORKER: "worker", STUDENT: "student", OFFICIAL: "official", BELIEVER: "believer", RESIDENT: "resident", RULER: "ruler", CONTROLLER: "controller", SUBJECT: "subject", FREE: "free", BOUND: "bound", NOBLE: "noble", COMMONER: "commoner" }, s = { leader: { authority: 80, obligation: 60, prestige: 80 }, founder: { authority: 70, obligation: 50, prestige: 90 }, heir: { authority: 45, obligation: 45, prestige: 55 }, elder: { authority: 35, obligation: 35, prestige: 60 }, member: { authority: 10, obligation: 25, prestige: 10 }, worker: { authority: 5, obligation: 35, prestige: 8 }, student: { authority: 3, obligation: 30, prestige: 12 }, official: { authority: 45, obligation: 55, prestige: 45 }, resident: { authority: 0, obligation: 10, prestige: 0 }, controller: { authority: 55, obligation: 35, prestige: 35 }, subject: { authority: -20, obligation: 70, prestige: -5 }, bound: { authority: -45, obligation: 90, prestige: -20 }, noble: { authority: 40, obligation: 20, prestige: 70 }, commoner: { authority: 0, obligation: 10, prestige: 0 } };
    function l(H) {
      return H.identities || (H.identities = { byId: {}, byEntity: {}, indexes: { byType: {}, byScope: {}, byStatus: {}, bySource: {} }, stats: { created: 0, revoked: 0, synced: 0 } }), H.identities;
    }
    function a(H, D = {}) {
      if (!D.entityId) throw new Error("Identity requires entityId");
      if (!H.entities[D.entityId]) throw new Error(`Missing entity ${D.entityId}`);
      let v = D.type || o.MEMBER, b = s[v] || {}, k = D.id || r(H, "identity", "identity.create"), h = { id: k, entityId: D.entityId, type: v, scope: D.scope || n.PERSONAL, status: D.status || i.ACTIVE, sourceType: D.sourceType || null, sourceId: D.sourceId || null, title: D.title || v, authority: Number(D.authority ?? b.authority ?? 0), obligation: Number(D.obligation ?? b.obligation ?? 0), prestige: Number(D.prestige ?? b.prestige ?? 0), rank: Number(D.rank ?? 0), createdAt: D.createdAt ?? H.tick, updatedAt: D.updatedAt ?? H.tick, revokedAt: null, tags: Array.isArray(D.tags) ? [...D.tags] : [], payload: { ...D.payload || {} } }, x = l(H);
      return x.byId[k] = h, x.byEntity[D.entityId] || (x.byEntity[D.entityId] = []), x.byEntity[D.entityId].push(k), x.stats.created += 1, R(H, h), $(H, D.entityId), h;
    }
    function c(H, D = {}) {
      let v = A(H, D.entityId, D.scope, D.type, D.sourceType, D.sourceId);
      return v ? (v.status = D.status || i.ACTIVE, v.title = D.title || v.title, v.authority = Number(D.authority ?? v.authority), v.obligation = Number(D.obligation ?? v.obligation), v.prestige = Number(D.prestige ?? v.prestige), v.rank = Number(D.rank ?? v.rank), v.updatedAt = H.tick, v.payload = { ...v.payload, ...D.payload || {} }, $(H, D.entityId), v) : a(H, D);
    }
    function u(H, D, v = "revoked") {
      let b = l(H), k = b.byId[D];
      return k ? (k.status = i.REVOKED, k.revokedAt = H.tick, k.payload.revocationReason = v, b.stats.revoked += 1, $(H, k.entityId), O(H), k) : null;
    }
    function d(H, D = {}) {
      l(H);
      let v = [];
      return v.push(...f(H)), v.push(...y(H)), v.push(...g(H)), v.push(...M(H)), v.push(...p(H)), m(H), O(H), l(H).stats.synced += v.length, { synced: v, stats: N(H) };
    }
    function f(H) {
      let D = [];
      for (let v of Object.values(H.families?.byId || {})) {
        for (let b of v.members || []) H.entities[b] && D.push(c(H, { entityId: b, type: o.MEMBER, scope: n.FAMILY, sourceType: "family", sourceId: v.id, title: `${v.name} member`, prestige: Math.min(80, Number(v.reputation || 0) * 0.1) }));
        for (let b of v.elders || []) H.entities[b] && D.push(c(H, { entityId: b, type: o.ELDER, scope: n.FAMILY, sourceType: "family", sourceId: v.id, title: `${v.name} elder`, rank: 80 }));
        for (let b of v.heirs || []) H.entities[b] && D.push(c(H, { entityId: b, type: o.HEIR, scope: n.FAMILY, sourceType: "family", sourceId: v.id, title: `${v.name} heir`, rank: 70 }));
        v.founderId && H.entities[v.founderId] && D.push(c(H, { entityId: v.founderId, type: o.FOUNDER, scope: n.FAMILY, sourceType: "family", sourceId: v.id, title: `${v.name} founder`, rank: 100 }));
      }
      return D;
    }
    function y(H) {
      let D = [];
      for (let v of Object.values(H.organizations?.byId || {})) if (v.status !== "dissolved") for (let b of v.members || []) {
        if (!H.entities[b]) continue;
        let k = v.roles?.[b] || "member";
        D.push(c(H, { entityId: b, type: T(k), scope: n.ORGANIZATION, sourceType: "organization", sourceId: v.id, title: `${v.name} ${k}`, rank: k === "leader" ? 100 : 20, authority: k === "leader" ? v.authority : Math.round(v.authority * 0.2), obligation: k === "leader" ? 60 : 35, prestige: Math.round(Number(v.reputation || 0) * (k === "leader" ? 0.2 : 0.05)) }));
      }
      return D;
    }
    function g(H) {
      let D = [];
      for (let v of Object.values(H.contracts?.byId || {})) v.status === "active" && (H.entities[v.controllerId] && D.push(c(H, { entityId: v.controllerId, type: o.CONTROLLER, scope: n.CONTRACT, sourceType: "contract", sourceId: v.id, title: v.controllerRole, authority: v.authority, obligation: v.protection, prestige: v.authority * 0.2 })), H.entities[v.subjectId] && D.push(c(H, { entityId: v.subjectId, type: v.type === "bond" ? o.BOUND : o.SUBJECT, scope: n.CONTRACT, sourceType: "contract", sourceId: v.id, title: v.subjectRole, authority: -v.authority * 0.4, obligation: v.authority, prestige: -v.authority * 0.05 })));
      return D;
    }
    function M(H) {
      let D = [];
      for (let v of Object.values(H.cities?.byId || {})) for (let b of Object.values(H.entities || {})) b.status !== "alive" || b.locationId !== v.locationId || D.push(c(H, { entityId: b.id, type: o.RESIDENT, scope: n.CITY, sourceType: "city", sourceId: v.id, title: `${v.name} resident`, prestige: Math.min(30, v.wealth * 1e-3) }));
      return D;
    }
    function p(H) {
      let D = [];
      for (let v of Object.values(H.entities || {})) v.species && D.push(c(H, { entityId: v.id, type: v.species, scope: n.SPECIES, sourceType: "species", sourceId: v.species, title: v.species, prestige: 0 }));
      return D;
    }
    function m(H) {
      for (let D of Object.values(H.entities || {})) {
        let v = V(H, D.id), b = v.prestige >= 80 || v.authority >= 80 ? o.NOBLE : o.COMMONER;
        c(H, { entityId: D.id, type: b, scope: n.SOCIAL_CLASS, sourceType: "identity_score", sourceId: "global", title: b, rank: b === o.NOBLE ? 70 : 10 });
      }
    }
    function T(H) {
      return H === "leader" ? o.LEADER : H === "worker" ? o.WORKER : H === "student" ? o.STUDENT : H === "official" ? o.OFFICIAL : H === "believer" ? o.BELIEVER : o.MEMBER;
    }
    function A(H, D, v, b, k, h) {
      let x = l(H);
      return (x.byEntity[D] || []).map((E) => x.byId[E]).find((E) => E && E.scope === v && E.type === b && E.sourceType === k && E.sourceId === h) || null;
    }
    function S(H, D, v = {}) {
      let b = l(H);
      return (b.byEntity[D] || []).map((k) => b.byId[k]).filter(Boolean).filter((k) => k.status === (v.status || i.ACTIVE)).filter((k) => !v.scope || k.scope === v.scope).filter((k) => !v.type || k.type === v.type).sort((k, h) => h.rank + h.prestige + h.authority - (k.rank + k.prestige + k.authority));
    }
    function V(H, D) {
      return S(H, D).reduce((v, b) => (v.authority += Number(b.authority || 0), v.obligation += Number(b.obligation || 0), v.prestige += Number(b.prestige || 0), v.rank += Number(b.rank || 0), v), { entityId: D, authority: 0, obligation: 0, prestige: 0, rank: 0 });
    }
    function $(H, D) {
      let v = H.entities[D];
      if (!v) return null;
      let b = V(H, D);
      return v.meta = { ...v.meta || {} }, v.meta.identityScore = b, b;
    }
    function N(H) {
      let D = l(H);
      return { total: Object.keys(D.byId).length, byType: F(D.indexes.byType), byScope: F(D.indexes.byScope), byStatus: F(D.indexes.byStatus) };
    }
    function O(H) {
      let D = l(H);
      D.indexes = { byType: {}, byScope: {}, byStatus: {}, bySource: {} }, D.byEntity = {};
      for (let v of Object.values(D.byId)) D.byEntity[v.entityId] || (D.byEntity[v.entityId] = []), D.byEntity[v.entityId].push(v.id), R(H, v);
    }
    function R(H, D) {
      let v = l(H);
      W(v.indexes.byType, D.type, D.id), W(v.indexes.byScope, D.scope, D.id), W(v.indexes.byStatus, D.status, D.id), D.sourceId && W(v.indexes.bySource, `${D.sourceType}:${D.sourceId}`, D.id);
    }
    function F(H) {
      let D = {};
      for (let [v, b] of Object.entries(H || {})) D[v] = b.length;
      return D;
    }
    function W(H, D, v) {
      H[D] || (H[D] = []), H[D].includes(v) || H[D].push(v);
    }
    t.exports = { IDENTITY_STATUS: i, IDENTITY_SCOPE: n, IDENTITY_TYPES: o, DEFAULT_IDENTITY_WEIGHTS: s, ensureIdentityState: l, createIdentity: a, upsertIdentity: c, revokeIdentity: u, processIdentityTick: d, getEntityIdentities: S, calculateIdentityScore: V, getIdentityStats: N, rebuildIdentityIndexes: O };
  }), X3 = qe((e, t) => {
    "use strict";
    function r(i, n, o, s) {
      i[n] || (i[n] = []);
      let l = i[n];
      if (!s || !Array.isArray(l)) {
        l.includes(o) || l.push(o);
        return;
      }
      let a = s.get(l);
      a || (a = new Set(l), s.set(l, a)), a.has(o) || (l.push(o), a.add(o));
    }
    t.exports = { addOrderedIndex: r };
  }), Ys = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), { addOrderedIndex: i } = X3(), n = { ENTITY: "entity", FAMILY: "family", ORGANIZATION: "organization", CITY: "city", WORLD: "world" }, o = { PERSONAL: "personal", RELATIONSHIP: "relationship", TRAUMA: "trauma", ACHIEVEMENT: "achievement", OBLIGATION: "obligation", LEGACY: "legacy", CULTURE: "culture", RUMOR: "rumor" }, s = { importanceDecay: 0.5, clarityDecay: 0.25, traumaRetentionMultiplier: 0.35, maxMemoriesPerOwner: 50, maxGlobalMemories: 3e3, maxConsumedWorldMemoryIds: 3e3 };
    function l(v) {
      return v.memories || (v.memories = { byId: {}, byOwner: {}, indexes: { byType: {}, byScope: {}, byTag: {} }, consumedWorldMemoryIds: [], _consumedSet: /* @__PURE__ */ new Set(), _indexDirty: true, _lastIndexedCount: 0, stats: { created: 0, reinforced: 0, faded: 0, pruned: 0 } }), v.memories._consumedSet || (v.memories._consumedSet = new Set(v.memories.consumedWorldMemoryIds || [])), v.memories._indexDirty === void 0 && (v.memories._indexDirty = true), v.memories._lastIndexedCount === void 0 && (v.memories._lastIndexedCount = 0), v.memories.stats.pruned === void 0 && (v.memories.stats.pruned = 0), v.memories;
    }
    function a(v, b = {}) {
      if (!b.ownerType || !b.ownerId) throw new Error("Memory requires ownerType and ownerId");
      if (!b.summary) throw new Error("Memory requires summary");
      let k = l(v), h = b.id || r(v, "mem", "memory.create"), x = { id: h, ownerType: b.ownerType, ownerId: b.ownerId, scope: b.scope || b.ownerType, type: b.type || o.PERSONAL, createdAt: v.tick, lastReinforcedAt: v.tick, sourceId: b.sourceId || null, summary: b.summary, importance: D(b.importance ?? 30, 0, 1e3), clarity: D(b.clarity ?? 100, 0, 100), emotionalWeight: D(b.emotionalWeight ?? 0, -100, 100), participants: Array.isArray(b.participants) ? [...b.participants] : [], tags: Array.isArray(b.tags) ? [...b.tags] : [], payload: { ...b.payload || {} } };
      return k.byId[h] = x, c(v, x.ownerType, x.ownerId, h, b.maxMemoriesPerOwner), W(v, x), k._indexDirty = true, k.stats.created += 1, A(v, b.maxGlobalMemories || s.maxGlobalMemories, b.maxMemoriesPerOwner || s.maxMemoriesPerOwner), x;
    }
    function c(v, b, k, h, x) {
      let E = l(v), j = H(b, k);
      E.byOwner[j] || (E.byOwner[j] = []), E.byOwner[j].push(h);
      let w = x || s.maxMemoriesPerOwner;
      if (E.byOwner[j].length > w) {
        E.byOwner[j] = E.byOwner[j].map((U) => E.byId[U]).filter(Boolean).sort((U, q) => V(q) - V(U)).slice(0, w).map((U) => U.id);
        let Y = new Set(E.byOwner[j]);
        for (let [U, q] of Object.entries(E.byId)) H(q.ownerType, q.ownerId) === j && !Y.has(U) && delete E.byId[U];
        E._indexDirty = true;
      }
    }
    function u(v, b = {}) {
      l(v);
      let k = { ...s, ...b || {} }, h = d(v, k), x = M(v, k), E = p(v, k), j = A(v, k.maxGlobalMemories, k.maxMemoriesPerOwner);
      return S(v, k.maxConsumedWorldMemoryIds), F(v, !!(E.length || j.length)), { created: h, reinforced: x, faded: E, pruned: j };
    }
    function d(v, b = {}) {
      let k = l(v), h = k._consumedSet || new Set(k.consumedWorldMemoryIds || []);
      k._consumedSet = h;
      let x = [];
      for (let E of v.memory || []) {
        if (h.has(E.id)) continue;
        if (!E.type || E.type === "world.tick") {
          h.add(E.id);
          continue;
        }
        let j = E.payload || {}, w = f(E), Y = y(E, v), U = g(E, v);
        for (let q of w) v.entities[q] && x.push(a(v, { ownerType: n.ENTITY, ownerId: q, type: N(E.type), summary: E.type, sourceId: E.id, importance: O(E.type, j), emotionalWeight: R(E.type), participants: w, tags: ["world_memory", E.type], payload: j, maxMemoriesPerOwner: b.maxMemoriesPerOwner, maxGlobalMemories: b.maxGlobalMemories }));
        for (let q of Y) x.push(a(v, { ownerType: n.FAMILY, ownerId: q, type: N(E.type), summary: E.type, sourceId: E.id, importance: O(E.type, j) * 0.8, emotionalWeight: R(E.type), participants: w, tags: ["family_memory", E.type], payload: j, maxMemoriesPerOwner: b.maxMemoriesPerOwner, maxGlobalMemories: b.maxGlobalMemories }));
        for (let q of U) x.push(a(v, { ownerType: n.ORGANIZATION, ownerId: q, type: N(E.type), summary: E.type, sourceId: E.id, importance: O(E.type, j) * 0.7, emotionalWeight: R(E.type), participants: w, tags: ["organization_memory", E.type], payload: j, maxMemoriesPerOwner: b.maxMemoriesPerOwner, maxGlobalMemories: b.maxGlobalMemories }));
        h.add(E.id);
      }
      return S(v, b.maxConsumedWorldMemoryIds || s.maxConsumedWorldMemoryIds), x;
    }
    function f(v) {
      let b = v.payload || {}, k = /* @__PURE__ */ new Set();
      for (let h of b.actorIds || []) k.add(h);
      b.entityId && k.add(b.entityId), b.fromId && k.add(b.fromId), b.toId && k.add(b.toId), b.childId && k.add(b.childId);
      for (let h of b.parentIds || []) k.add(h);
      return Array.from(k).filter(Boolean);
    }
    function y(v, b) {
      let k = /* @__PURE__ */ new Set(), h = v.payload || {};
      h.familyId && k.add(h.familyId);
      for (let x of f(v)) {
        let E = b.entities[x], j = E?.familyId || E?.demographics?.familyId;
        j && k.add(j);
      }
      return Array.from(k).filter(Boolean);
    }
    function g(v, b) {
      let k = /* @__PURE__ */ new Set(), h = v.payload || {};
      h.organizationId && k.add(h.organizationId);
      for (let x of f(v)) {
        let E = b.entities[x];
        for (let j of E?.organizationIds || []) k.add(j);
      }
      return Array.from(k).filter(Boolean);
    }
    function M(v, b = {}) {
      let k = [];
      for (let h of Object.values(l(v).byId)) (h.importance >= 150 || Math.abs(h.emotionalWeight) >= 75) && (h.clarity = D(h.clarity + 0.2, 0, 100), h.lastReinforcedAt = v.tick, k.push(h.id));
      return l(v).stats.reinforced += k.length, k;
    }
    function p(v, b = {}) {
      let k = l(v), h = [];
      for (let x of Object.values(k.byId)) {
        let E = x.type === o.TRAUMA ? b.traumaRetentionMultiplier : 1;
        x.importance = D(x.importance - b.importanceDecay * E, 0, 1e3), x.clarity = D(x.clarity - b.clarityDecay * E, 0, 100), (x.clarity <= 1 || x.importance <= 1) && h.push(x.id);
      }
      for (let x of h) T(v, x);
      return k.stats.faded += h.length, h.length && (k._indexDirty = true), h;
    }
    function m(v, b, k = 10) {
      let h = l(v).byId[b];
      return h ? (h.importance = D(h.importance + k, 0, 1e3), h.clarity = D(h.clarity + k * 0.5, 0, 100), h.lastReinforcedAt = v.tick, l(v).stats.reinforced += 1, l(v)._indexDirty = true, h) : null;
    }
    function T(v, b) {
      let k = l(v), h = k.byId[b];
      if (!h) return false;
      let x = H(h.ownerType, h.ownerId);
      return k.byOwner[x] = (k.byOwner[x] || []).filter((E) => E !== b), delete k.byId[b], k._indexDirty = true, true;
    }
    function A(v, b = s.maxGlobalMemories, k = s.maxMemoriesPerOwner) {
      let h = l(v), x = [];
      for (let j of Object.keys(h.byOwner)) {
        let w = (h.byOwner[j] || []).map((q) => h.byId[q]).filter(Boolean);
        if (Number.isSafeInteger(k) && k >= w.length) {
          let q = true, B = 1 / 0;
          for (let _ of w) {
            let Q = V(_);
            if (!Number.isFinite(Q) || Q > B) {
              q = false;
              break;
            }
            B = Q;
          }
          if (q) {
            h.byOwner[j] = w.map((_) => _.id);
            continue;
          }
        }
        let Y = w.sort((q, B) => V(B) - V(q)).slice(0, k), U = new Set(Y.map((q) => q.id));
        for (let q of w) U.has(q.id) || (delete h.byId[q.id], x.push(q.id));
        h.byOwner[j] = Y.map((q) => q.id);
      }
      let E = Object.keys(h.byId);
      if (E.length > b) {
        let j = E.map((U) => h.byId[U]), w = null, Y = 1 / 0;
        if (Number.isSafeInteger(b) && b >= 0 && j.length === b + 1) for (let U = 0; U < j.length; U++) {
          let q = j[U], B = V(q);
          if (!Number.isFinite(B) || !["string", "number"].includes(typeof q.id) || String(q.id) !== E[U]) {
            w = null;
            break;
          }
          B <= Y && (Y = B, w = q);
        }
        if (w) {
          delete h.byId[w.id], x.push(w.id);
          for (let U of Object.keys(h.byOwner)) h.byOwner[U] = h.byOwner[U].filter((q) => Object.hasOwn(h.byId, q) && h.byId[q].id === q);
        } else {
          let U = new Set(j.sort((q, B) => V(B) - V(q)).slice(0, b).map((q) => q.id));
          for (let q of j) U.has(q.id) || (delete h.byId[q.id], x.push(q.id));
          for (let q of Object.keys(h.byOwner)) h.byOwner[q] = (h.byOwner[q] || []).filter((B) => U.has(B));
        }
      }
      return x.length && (h.stats.pruned += x.length, h._indexDirty = true), x;
    }
    function S(v, b = s.maxConsumedWorldMemoryIds) {
      let k = l(v);
      if (k._consumedSet || (k._consumedSet = new Set(k.consumedWorldMemoryIds || [])), k._consumedSet.size > b) {
        let h = Array.from(k._consumedSet).slice(-b);
        k._consumedSet = new Set(h);
      }
      k.consumedWorldMemoryIds = Array.from(k._consumedSet).slice(-b);
    }
    function V(v) {
      return Number(v.importance || 0) * 2 + Number(v.clarity || 0) + Math.abs(Number(v.emotionalWeight || 0)) + Number(v.lastReinforcedAt || v.createdAt || 0) * 0.01;
    }
    function $(v, b, k, h = {}) {
      let x = l(v), E = H(b, k), j = x.byOwner[E] || [], w = j.map((Y) => x.byId[Y]).filter(Boolean).filter((Y) => !h.type || Y.type === h.type).filter((Y) => !h.tag || Y.tags.includes(h.tag)).filter((Y) => h.minImportance === void 0 || Y.importance >= h.minImportance).sort((Y, U) => U.importance - Y.importance);
      return w.length !== j.length && (x.byOwner[E] = w.map((Y) => Y.id)), w;
    }
    function N(v) {
      return v.includes("death") || v.includes("damaged") ? o.TRAUMA : v.includes("goal.completed") ? o.ACHIEVEMENT : v.includes("relationship") || v.includes("interacted") ? o.RELATIONSHIP : v.includes("legacy") ? o.LEGACY : v.includes("contract") ? o.OBLIGATION : v.includes("rumor") ? o.RUMOR : o.PERSONAL;
    }
    function O(v, b = {}) {
      return v.includes("death") ? 200 : v.includes("goal.completed") ? b.scope === "dream" ? 180 : 90 : v.includes("legacy") ? 120 : v.includes("contract") ? 70 : v.includes("organization") ? 60 : v.includes("city") ? 90 : 25;
    }
    function R(v) {
      return v.includes("death") ? -90 : v.includes("damaged") ? -70 : v.includes("goal.completed") ? 60 : v.includes("relationship") ? 30 : v.includes("legacy") ? 40 : 0;
    }
    function F(v, b = false) {
      let k = l(v), h = Object.keys(k.byId).length;
      if (!b && !k._indexDirty && k._lastIndexedCount === h) return;
      k.indexes = { byType: {}, byScope: {}, byTag: {} };
      let x = /* @__PURE__ */ new Map();
      for (let E of Object.values(k.byId)) W(v, E, x);
      k._indexDirty = false, k._lastIndexedCount = h;
    }
    function W(v, b, k) {
      let h = l(v);
      i(h.indexes.byType, b.type, b.id, k), i(h.indexes.byScope, b.scope, b.id, k);
      for (let x of b.tags || []) i(h.indexes.byTag, x, b.id, k);
    }
    function H(v, b) {
      return `${v}:${b}`;
    }
    function D(v, b, k) {
      return Math.max(b, Math.min(k, Number(v || 0)));
    }
    t.exports = { MEMORY_SCOPE: n, MEMORY_TYPES: o, DEFAULT_MEMORY_OPTIONS: s, ensureMemoryState: l, createMemory: a, processMemoryTick: u, ingestWorldMemory: d, reinforceMemory: m, getMemories: $, trimGlobalMemories: A, rebuildMemoryIndexes: F };
  }), e5 = qe((e, t) => {
    "use strict";
    var { assignGoal: r } = rd(), { calculateIdentityScore: i } = pp(), { getMemories: n } = Ys(), { getEntityContracts: o, CONTRACT_STATUS: s } = Lu(), l = { WEALTH: "wealth", POWER: "power", RECOGNITION: "recognition", SECURITY: "security", LOVE: "love", REVENGE: "revenge", EXPLORATION: "exploration", KNOWLEDGE: "knowledge", FAITH: "faith", FAMILY: "family", FREEDOM: "freedom" }, a = { DEATH: "death", POVERTY: "poverty", ISOLATION: "isolation", HUMILIATION: "humiliation", CONTROL: "control", BETRAYAL: "betrayal", OBLIVION: "oblivion" }, c = { driftRate: 0.04, goalThreshold: 70, fearGoalThreshold: 65, environmentGoalThreshold: 0.35, happinessBaseline: 50, maxGeneratedGoalsPerTick: 2, maxEnvironmentGoalsPerTick: 2 };
    function u(I) {
      return I.desires || (I.desires = { byEntity: {}, stats: { initialized: 0, updated: 0, goalsGenerated: 0, environmentGoalsGenerated: 0 } }), I.desires.stats.environmentGoalsGenerated === void 0 && (I.desires.stats.environmentGoalsGenerated = 0), I.desires;
    }
    function d(I, L, z = {}) {
      let G = I.entities[L];
      if (!G) throw new Error(`Missing entity ${L}`);
      let J = u(I);
      return J.byEntity[L] || (J.byEntity[L] = { entityId: L, createdAt: I.tick, updatedAt: I.tick, desires: W(G, z.desires || {}), fears: H(G, z.fears || {}), happiness: z.happiness ?? c.happinessBaseline, satisfaction: {}, dominantDesire: null, dominantFear: null, environment: S(G.locationId), generatedGoalIds: [], memory: [] }, J.stats.initialized += 1), J.byEntity[L];
    }
    function f(I, L = {}) {
      let z = { ...c, ...L || {} }, G = [], J = [], X = Object.values(I.entities || {}), le = x(I, new Set(X.filter((ce) => ce.status === "alive").map((ce) => ce.id)));
      for (let ce of X) {
        if (ce.status !== "alive") continue;
        d(I, ce.id), y(I, ce.id, z, le.get(ce.id) || h());
        let re = g(I, ce.id, z);
        G.push(ce.id), J.push(...re);
      }
      let de = u(I);
      return de.stats.updated += G.length, de.stats.goalsGenerated += J.length, de.stats.environmentGoalsGenerated += J.filter((ce) => ce.tags?.includes("environment_generated")).length, { updated: G, generatedGoals: J, stats: U(I) };
    }
    function y(I, L, z = {}, G = null) {
      let J = I.entities[L], X = d(I, L), le = D(I, L), de = v(I, L), ce = b(I, L), re = G || k(I, L), ee = A(I, J), ie = J.resources || {}, oe = J.stats || {};
      return q(X.desires, l.WEALTH, Number(ie.currency || 0) < 100 ? 0.8 : -0.1), q(X.desires, l.POWER, le.authority < 20 ? Number(J.traits?.ambition || 50) * 0.01 : -0.05), q(X.desires, l.RECOGNITION, le.prestige < 30 ? Number(J.traits?.ambition || 50) * 8e-3 : -0.05), q(X.desires, l.SECURITY, oe.health < (oe.maxHealth || 100) * 0.6 ? 1.5 : -0.05), q(X.desires, l.SECURITY, ee.totalRisk * 2.4 + ee.disasterRisk * 2.2 + ee.cityRisk * 1.3), q(X.desires, l.WEALTH, ee.economyRisk * 1.5 + ee.pricePressure * 1.2), q(X.desires, l.FREEDOM, ee.cityRisk > 0.55 ? 1.1 : -0.03), q(X.desires, l.EXPLORATION, ee.migrationAppeal > 0.65 ? 0.7 : -0.02), q(X.desires, l.LOVE, re.affection < 10 ? 0.4 : -0.05), q(X.desires, l.REVENGE, re.hatred > 20 ? re.hatred * 0.01 : -0.08), q(X.desires, l.FREEDOM, ce.obligated > ce.controlled ? 1 : -0.05), q(X.desires, l.FAMILY, J.familyId || J.demographics?.familyId ? -0.02 : 0.2), E(de, "trauma") && (q(X.fears, a.DEATH, 0.8), q(X.fears, a.BETRAYAL, 0.3), q(X.desires, l.SECURITY, 0.6)), E(de, "achievement") && (q(X.desires, l.RECOGNITION, 0.3), q(X.fears, a.OBLIVION, 0.2)), q(X.fears, a.POVERTY, Number(ie.currency || 0) < 20 ? 1 : -0.05), q(X.fears, a.POVERTY, ee.economyRisk * 1.7 + ee.resourceRisk * 1.2), q(X.fears, a.DEATH, oe.health < (oe.maxHealth || 100) * 0.4 ? 1.2 : -0.03), q(X.fears, a.DEATH, ee.disasterRisk * 2.5 + ee.totalRisk * 1.3), q(X.fears, a.ISOLATION, re.relationshipCount < 2 ? 0.4 : -0.03), q(X.fears, a.CONTROL, ce.obligated > 80 ? 0.8 : -0.03), q(X.fears, a.HUMILIATION, le.prestige < -10 ? 0.6 : -0.03), B(X.desires, z.driftRate), B(X.fears, z.driftRate * 0.5), X.environment = ee, X.happiness = T(I, L, { identityScore: le, memories: de, contracts: ce, relationSummary: re, environment: ee }), X.dominantDesire = _(X.desires), X.dominantFear = _(X.fears), X.updatedAt = I.tick, J.meta = { ...J.meta || {}, happiness: X.happiness, dominantDesire: X.dominantDesire, dominantFear: X.dominantFear, environmentPressure: ee.totalRisk }, w(I, X, "desire.updated", { dominantDesire: X.dominantDesire, dominantFear: X.dominantFear, happiness: X.happiness, environmentRisk: ee.totalRisk }), X;
    }
    function g(I, L, z = {}) {
      let G = I.entities[L];
      if (G?.meta?.manualControl) return [];
      let J = d(I, L), X = [];
      X.push(...M(I, G, J, z));
      let le = Object.entries(J.desires).sort((ce, re) => re[1] - ce[1]), de = Object.entries(J.fears).sort((ce, re) => re[1] - ce[1]);
      for (let [ce, re] of le) {
        if (X.length >= z.maxGeneratedGoalsPerTick + z.maxEnvironmentGoalsPerTick) break;
        if (re < z.goalThreshold) continue;
        let ee = p(G, ce, re);
        if (!ee || j(G, ee.type, ee.payload)) continue;
        let ie = r(I, L, { ...ee, tags: [...ee.tags || [], "desire_generated"] });
        J.generatedGoalIds.push(ie.id), X.push(ie);
      }
      for (let [ce, re] of de) {
        if (X.length >= z.maxGeneratedGoalsPerTick + z.maxEnvironmentGoalsPerTick) break;
        if (re < z.fearGoalThreshold) continue;
        let ee = m(G, ce, re);
        if (!ee || j(G, ee.type, ee.payload)) continue;
        let ie = r(I, L, { ...ee, tags: [...ee.tags || [], "fear_generated"] });
        J.generatedGoalIds.push(ie.id), X.push(ie);
      }
      return X.length && w(I, J, "desire.goals_generated", { goalIds: X.map((ce) => ce.id) }), X;
    }
    function M(I, L, z, G = {}) {
      if (L.meta?.manualControl) return [];
      let J = z.environment || A(I, L);
      if (J.totalRisk < Number(G.environmentGoalThreshold ?? c.environmentGoalThreshold)) return [];
      let X = [], le = J.safeLocationId;
      (J.disasterRisk >= 0.45 || J.cityRisk >= 0.72) && le && le !== L.locationId && X.push({ type: "seek_shelter", priority: C(82 + J.disasterRisk * 20 + J.cityRisk * 10, 0, 100), payload: { targetLocationId: le, reason: "environment_risk" } }), J.cityRisk >= 0.58 && J.migrationAppeal <= 0.45 && le && le !== L.locationId && X.push({ type: "migrate", priority: C(70 + J.cityRisk * 25, 0, 100), payload: { targetLocationId: le, reason: "city_pressure" } }), (J.resourceRisk >= 0.42 || J.pricePressure >= 0.55) && X.push({ type: "stockpile_resource", priority: C(68 + J.resourceRisk * 25 + J.pricePressure * 10, 0, 100), payload: { resource: "food", amount: 12, gatherAmount: 4 } }), (J.economyRisk >= 0.45 || J.localIndustryStalled) && X.push({ type: "find_work", priority: C(60 + J.economyRisk * 30, 0, 100), payload: { amount: 80, reason: "economic_pressure" } }), J.cityRisk >= 0.42 && J.cityId && X.push({ type: "support_city", priority: C(52 + J.cityRisk * 22, 0, 100), payload: { cityId: J.cityId, targetRisk: 0.35, resource: "service" } });
      let de = [];
      for (let ce of X.sort((re, ee) => ee.priority - re.priority)) {
        if (de.length >= Number(G.maxEnvironmentGoalsPerTick ?? c.maxEnvironmentGoalsPerTick)) break;
        if (j(L, ce.type, ce.payload)) continue;
        let re = r(I, L.id, { ...ce, tags: ["environment_generated"] });
        z.generatedGoalIds.push(re.id), de.push(re);
      }
      return de;
    }
    function p(I, L, z) {
      return L === l.WEALTH ? { type: "gain_resources", priority: C(50 + z * 0.3, 0, 100), payload: { resource: "currency", amount: 200 } } : L === l.POWER || L === l.RECOGNITION ? { type: "gain_power", priority: C(45 + z * 0.35, 0, 100), payload: { power: Math.max(100, Number(I.stats?.power || 0) * 2) } } : L === l.SECURITY ? { type: "survive", priority: C(60 + z * 0.25, 0, 100) } : L === l.FAMILY ? { type: "build_relationship", priority: C(35 + z * 0.2, 0, 100), payload: { reason: "family" } } : null;
    }
    function m(I, L, z) {
      return L === a.DEATH ? { type: "recover", priority: C(60 + z * 0.3, 0, 100) } : L === a.POVERTY ? { type: "gain_resources", priority: C(55 + z * 0.2, 0, 100), payload: { resource: "currency", amount: 100 } } : L === a.CONTROL ? { type: "gain_power", priority: C(50 + z * 0.25, 0, 100), payload: { power: Math.max(80, Number(I.stats?.power || 0) * 2) } } : null;
    }
    function T(I, L, z = {}) {
      let G = I.entities[L];
      if (!G) return 0;
      let J = G.resources || {}, X = G.stats || {}, le = d(I, L), de = z.environment || le.environment || S(G.locationId), ce = C((X.health || 0) / Math.max(1, X.maxHealth || 100) * 25, 0, 25), re = C(Math.log10(Math.max(1, Number(J.currency || 0))) * 6, 0, 20), ee = C((z.relationSummary?.affection || 0) * 0.1 + (z.relationSummary?.trust || 0) * 0.08, -20, 20), ie = C((z.identityScore?.prestige || 0) * 0.05, -15, 15), oe = Z(Object.values(le.fears)) * 0.2, ge = C((z.contracts?.obligated || 0) * 0.05, 0, 10), we = de.totalRisk * 22 + de.disasterRisk * 10 + de.pricePressure * 6;
      return C(c.happinessBaseline + ce + re + ee + ie - oe - ge - we, 0, 100);
    }
    function A(I, L) {
      let z = L.locationId, G = V(I, z), J = G ? I.cities?.byId?.[G] : null, X = G ? I.cities?.pressure?.bySettlement?.[G] : null, le = I.economy?.environment, de = Object.values(I.economy?.industries || {}).filter((ye) => ye.locationId === z), ce = I.natural?.weather?.byLocation?.[z] || { type: "clear", severity: 0 }, re = Number(I.population?.environment?.byLocation?.[z]?.averageRisk ?? I.population?.environment?.averageRisk ?? 0), ee = Number(X?.riskScore ?? J?.risk ?? I.cities?.pressure?.averageRisk ?? 0), ie = Number(X?.migrationAppeal ?? J?.migrationAppeal ?? 50) / 100, oe = Number(le?.averageRisk || 0), ge = Number(le?.averagePricePressure || 0), we = C(O(ce.type, ce.severity) + R(I, z), 0, 1), xe = F(I, z), Ne = de.some((ye) => ye.status === "stalled"), Ce = C(ee * 0.24 + oe * 0.18 + ge * 0.12 + re * 0.16 + we * 0.2 + xe * 0.1, 0, 1);
      return { locationId: z, cityId: G, cityRisk: P(ee), economyRisk: P(oe), pricePressure: P(ge), populationRisk: P(re), disasterRisk: P(we), resourceRisk: P(xe), migrationAppeal: P(ie), localIndustryStalled: Ne, safeLocationId: $(I, z), totalRisk: P(Ce) };
    }
    function S(I = null) {
      return { locationId: I, cityId: null, cityRisk: 0, economyRisk: 0, pricePressure: 0, populationRisk: 0, disasterRisk: 0, resourceRisk: 0, migrationAppeal: 0.5, localIndustryStalled: false, safeLocationId: null, totalRisk: 0 };
    }
    function V(I, L) {
      return (I.cities?.indexes?.byLocation?.[L] || [])[0] || Object.values(I.cities?.byId || {}).find((z) => z.locationId === L)?.id || null;
    }
    function $(I, L) {
      let z = Object.values(I.locations || {}).map((G) => ({ id: G.id, risk: N(I, G.id) })).sort((G, J) => G.risk - J.risk || G.id.localeCompare(J.id));
      return z.find((G) => G.id !== L && G.risk < N(I, L))?.id || z[0]?.id || null;
    }
    function N(I, L) {
      let z = V(I, L), G = Number((z && I.cities?.pressure?.bySettlement?.[z]?.riskScore) ?? (z && I.cities?.byId?.[z]?.risk) ?? 0), J = Number(I.population?.environment?.byLocation?.[L]?.averageRisk ?? 0), X = I.natural?.weather?.byLocation?.[L] || { type: "clear", severity: 0 };
      return C(G * 0.4 + J * 0.25 + O(X.type, X.severity) * 0.25 + F(I, L) * 0.1, 0, 1);
    }
    function O(I, L) {
      let z = { clear: 0, cloudy: 0.02, rain: 0.06, storm: 0.55, snow: 0.25, drought: 0.6, heatwave: 0.55, cold_snap: 0.45 }[I] || 0.03;
      return C(z + Number(L || 0) * 0.3, 0, 1);
    }
    function R(I, L) {
      return C(Object.values(I.natural?.disasters?.active || {}).filter((z) => z.locationId === L).reduce((z, G) => z + Number(G.severity || 0) * 0.55, 0), 0, 1);
    }
    function F(I, L) {
      let z = I.locations?.[L]?.resources || {}, G = Number(z.food || 0), J = Number(z.water || 0), X = G <= 0 ? 1 : G < 20 ? 0.65 : G < 80 ? 0.25 : 0, le = J <= 0 ? 1 : J < 20 ? 0.75 : J < 80 ? 0.3 : 0;
      return C(X * 0.55 + le * 0.45, 0, 1);
    }
    function W(I, L = {}) {
      let z = Number(I.traits?.ambition || 50), G = Number(I.stats?.social || I.traits?.social || 50), J = Number(I.stats?.intelligence || 50);
      return Q({ wealth: 35 + z * 0.2, power: 25 + z * 0.35, recognition: 20 + z * 0.25, security: 45, love: 25 + G * 0.25, revenge: 5, exploration: 20 + J * 0.15, knowledge: 20 + J * 0.2, faith: 15, family: 30, freedom: 35, ...L });
    }
    function H(I, L = {}) {
      return Q({ death: 40, poverty: 25, isolation: 20, humiliation: 20, control: 25, betrayal: 15, oblivion: 20, ...L });
    }
    function D(I, L) {
      try {
        return i(I, L);
      } catch {
        return { authority: 0, obligation: 0, prestige: 0, rank: 0 };
      }
    }
    function v(I, L) {
      try {
        return n(I, "entity", L);
      } catch {
        return [];
      }
    }
    function b(I, L) {
      try {
        return o(I, L, { status: s.ACTIVE }).reduce((z, G) => (G.controllerId === L && (z.controlled += G.authority), G.subjectId === L && (z.obligated += G.authority), z), { controlled: 0, obligated: 0 });
      } catch {
        return { controlled: 0, obligated: 0 };
      }
    }
    function k(I, L) {
      let z = { affection: 0, trust: 0, hatred: 0, fear: 0, relationshipCount: 0 };
      for (let [G, J] of Object.entries(I.relationships || {})) {
        let [X, le] = G.split("->");
        X !== L && le !== L || (z.affection += Number(J.affection || 0), z.trust += Number(J.trust || 0), z.hatred += Number(J.hatred || 0), z.fear += Number(J.fear || 0), z.relationshipCount += 1);
      }
      return z;
    }
    function h() {
      return { affection: 0, trust: 0, hatred: 0, fear: 0, relationshipCount: 0 };
    }
    function x(I, L) {
      let z = /* @__PURE__ */ new Map();
      for (let [G, J] of Object.entries(I.relationships || {})) {
        let [X, le] = G.split("->");
        for (let de of X === le ? [X] : [X, le]) {
          if (!L.has(de)) continue;
          let ce = z.get(de);
          ce || (ce = h(), z.set(de, ce)), ce.affection += Number(J.affection || 0), ce.trust += Number(J.trust || 0), ce.hatred += Number(J.hatred || 0), ce.fear += Number(J.fear || 0), ce.relationshipCount += 1;
        }
      }
      return z;
    }
    function E(I, L) {
      return I.some((z) => z.type === L);
    }
    function j(I, L, z = {}) {
      return (I.goals || []).some((G) => !(G.type !== L || G.status !== "active" || z.resource && G.payload?.resource !== z.resource || z.targetLocationId && G.payload?.targetLocationId !== z.targetLocationId || z.cityId && G.payload?.cityId !== z.cityId));
    }
    function w(I, L, z, G = {}) {
      let J = { id: `desire_memory_${I.tick}_${L.memory.length + 1}`, tick: I.tick, type: z, payload: G };
      return L.memory.push(J), L.memory.length > 100 && L.memory.shift(), J;
    }
    function Y(I, L) {
      return d(I, L);
    }
    function U(I) {
      let L = u(I), z = Object.values(L.byEntity);
      return { profiles: z.length, averageHappiness: Z(z.map((G) => G.happiness)), dominantDesires: K(z.map((G) => G.dominantDesire).filter(Boolean)), dominantFears: K(z.map((G) => G.dominantFear).filter(Boolean)), averageEnvironmentRisk: Z(z.map((G) => G.environment?.totalRisk || 0)) };
    }
    function q(I, L, z) {
      I[L] = C(Number(I[L] || 0) + Number(z || 0), 0, 100);
    }
    function B(I, L = 0.04) {
      for (let z of Object.keys(I)) I[z] = C(I[z] - L, 0, 100);
    }
    function _(I) {
      return Object.entries(I || {}).sort((L, z) => z[1] - L[1])[0]?.[0] || null;
    }
    function Q(I = {}) {
      let L = {};
      for (let [z, G] of Object.entries(I)) L[z] = C(Number(G || 0), 0, 100);
      return L;
    }
    function K(I) {
      let L = {};
      for (let z of I) L[z] = (L[z] || 0) + 1;
      return L;
    }
    function Z(I) {
      let L = (Array.isArray(I) ? I : []).map(Number).filter(Number.isFinite);
      return L.length ? L.reduce((z, G) => z + G, 0) / L.length : 0;
    }
    function P(I, L = 3) {
      let z = 10 ** L;
      return Math.round(Number(I || 0) * z) / z;
    }
    function C(I, L, z) {
      return Math.max(L, Math.min(z, Number(I || 0)));
    }
    t.exports = { DESIRE_TYPES: l, FEAR_TYPES: a, DEFAULT_DESIRE_OPTIONS: c, ensureDesireState: u, ensureEntityDesires: d, processDesireTick: f, updateDesireProfile: y, generateGoalsFromDesires: g, generateEnvironmentGoals: M, calculateEntityEnvironmentSignal: A, calculateHappiness: T, getEntityDesireProfile: Y, getDesireStats: U };
  }), es = qe((e, t) => {
    "use strict";
    var { randomChance: r } = Bn(), { nextWorldId: i } = Et(), { addOrderedIndex: n } = X3(), o = { ACTIVE: "active", EXPIRED: "expired", DISCREDITED: "discredited" }, s = { FACT: "fact", SECRET: "secret", RUMOR: "rumor", REPORT: "report", DISCOVERY: "discovery" }, l = { spreadChance: 0.18, rumorMutationChance: 0.08, confidenceDecay: 2e-3, maxKnownItemsPerOwner: 120, maxInformationItems: 1e3, maxConsumedMemoryIds: 3e3 };
    function a(D) {
      return D.information || (D.information = { items: {}, knownBy: {}, indexes: { byType: {}, byStatus: {}, byLocation: {}, byTag: {} }, consumedMemoryIds: [], _consumedSet: /* @__PURE__ */ new Set(), _indexDirty: true, _lastIndexedItemCount: 0, stats: { created: 0, spread: 0, rumors: 0, pruned: 0 } }), D.information._consumedSet || (D.information._consumedSet = new Set(D.information.consumedMemoryIds || [])), D.information._indexDirty === void 0 && (D.information._indexDirty = true), D.information._lastIndexedItemCount === void 0 && (D.information._lastIndexedItemCount = 0), D.information.stats.pruned === void 0 && (D.information.stats.pruned = 0), D.information;
    }
    function c(D, v = {}) {
      if (!v.content && !v.summary) throw new Error("Information requires content or summary");
      let b = a(D), k = v.id || i(D, "info", "information.create"), h = { id: k, type: v.type || s.FACT, status: o.ACTIVE, createdAt: D.tick, updatedAt: D.tick, expiresAt: v.expiresAt ?? null, originEntityId: v.originEntityId || null, originOrganizationId: v.originOrganizationId || null, originLocationId: v.originLocationId || null, content: v.content || v.summary, summary: v.summary || v.content, truth: v.truth ?? true, confidence: H(v.confidence ?? 80, 0, 100), secrecy: H(v.secrecy ?? (v.type === s.SECRET ? 80 : 0), 0, 100), spreadability: H(v.spreadability ?? (v.type === s.SECRET ? 10 : 50), 0, 100), sourceInformationId: v.sourceInformationId || null, tags: Array.isArray(v.tags) ? [...v.tags] : [], payload: { ...v.payload || {} } };
      b.items[k] = h, b.stats.created += 1, b._indexDirty = true, F(D, h);
      for (let x of v.knownBy || []) u(D, k, x.ownerType, x.ownerId, x);
      return V(D, v.maxInformationItems || l.maxInformationItems), h;
    }
    function u(D, v, b, k, h = {}) {
      let x = a(D), E = x.items[v];
      if (!E) return null;
      let j = W(b, k);
      x.knownBy[j] || (x.knownBy[j] = []);
      let w = x.knownBy[j].find((q) => q.informationId === v);
      if (w) return w.confidence = Math.max(w.confidence, H(h.confidence ?? E.confidence, 0, 100)), w.lastUpdatedAt = D.tick, w;
      let Y = { informationId: v, ownerType: b, ownerId: k, learnedAt: D.tick, lastUpdatedAt: D.tick, confidence: H(h.confidence ?? E.confidence, 0, 100), sourceOwnerType: h.sourceOwnerType || null, sourceOwnerId: h.sourceOwnerId || null, tags: Array.isArray(h.tags) ? [...h.tags] : [] };
      x.knownBy[j].push(Y);
      let U = h.maxKnownItemsPerOwner || l.maxKnownItemsPerOwner;
      return x.knownBy[j].length > U && (x.knownBy[j] = x.knownBy[j].sort((q, B) => O(x, B) - O(x, q)).slice(0, U)), Y;
    }
    function d(D, v = {}) {
      a(D);
      let b = { ...l, ...v || {} }, k = f(D, b), h = y(D, b), x = M(D, b);
      p(D, b);
      let E = V(D, b.maxInformationItems);
      return $(D, b.maxConsumedMemoryIds), R(D, x.length > 0 || E.length > 0), { createdFromMemory: k, spread: h, expired: x, pruned: E };
    }
    function f(D, v = {}) {
      let b = a(D), k = b._consumedSet || new Set(b.consumedMemoryIds || []);
      b._consumedSet = k;
      let h = [];
      for (let x of D.memory || []) {
        if (k.has(x.id)) continue;
        if (!x.type || x.type === "world.tick") {
          k.add(x.id);
          continue;
        }
        let E = x.payload || {}, j = E.actorIds || (E.entityId ? [E.entityId] : []), w = c(D, { type: s.REPORT, summary: x.type, content: `${x.type} at tick ${x.tick}`, confidence: 70, spreadability: S(x.type), originEntityId: j[0] || null, originLocationId: E.locationId || null, tags: ["memory", x.type], payload: { memoryId: x.id, ...E }, knownBy: j.map((Y) => ({ ownerType: "entity", ownerId: Y, confidence: 90 })), maxInformationItems: v.maxInformationItems });
        h.push(w), k.add(x.id);
      }
      return $(D, v.maxConsumedMemoryIds || l.maxConsumedMemoryIds), h;
    }
    function y(D, v = {}) {
      let b = a(D), k = [], h = T(D);
      for (let x of Object.values(h)) for (let E of x) {
        let j = m(D, "entity", E, { status: o.ACTIVE });
        if (j.length) {
          for (let w of x) if (w !== E) for (let Y of j.slice(0, 6)) {
            let U = b.items[Y.informationId];
            if (!U || !r(D, A(U, Y, v), "information.spread")) continue;
            let q = g(D, U, v);
            u(D, q.id, "entity", w, { confidence: Math.max(5, Y.confidence - U.secrecy * 0.1 - 5), sourceOwnerType: "entity", sourceOwnerId: E, maxKnownItemsPerOwner: v.maxKnownItemsPerOwner }), b.stats.spread += 1, k.push({ from: E, to: w, informationId: q.id });
          }
        }
      }
      return k;
    }
    function g(D, v, b = {}) {
      let k = a(D);
      if (v.type === s.SECRET || !r(D, b.rumorMutationChance ?? l.rumorMutationChance, "information.mutation")) return v;
      let h = c(D, { type: s.RUMOR, summary: `Rumor: ${v.summary}`, content: `Rumor based on: ${v.content}`, truth: v.truth, confidence: Math.max(10, v.confidence - 25), secrecy: Math.max(0, v.secrecy - 10), spreadability: Math.min(100, v.spreadability + 20), sourceInformationId: v.id, originEntityId: v.originEntityId, originLocationId: v.originLocationId, tags: [...v.tags || [], "rumor"], payload: { sourceInformationId: v.id }, maxInformationItems: b.maxInformationItems });
      return k.stats.rumors += 1, h;
    }
    function M(D) {
      let v = [];
      for (let b of Object.values(a(D).items)) b.status === o.ACTIVE && b.expiresAt !== null && D.tick >= b.expiresAt && (b.status = o.EXPIRED, b.updatedAt = D.tick, v.push(b.id));
      return v.length && (a(D)._indexDirty = true), v;
    }
    function p(D, v = {}) {
      let b = v.confidenceDecay ?? l.confidenceDecay;
      for (let k of Object.values(a(D).knownBy)) for (let h of k) h.confidence = H(h.confidence - b, 0, 100);
    }
    function m(D, v, b, k = {}) {
      let h = a(D), x = W(v, b), E = h.knownBy[x] || [], j = E.map((w) => ({ ...w, item: h.items[w.informationId] })).filter((w) => w.item).filter((w) => !k.status || w.item.status === k.status).filter((w) => !k.type || w.item.type === k.type).filter((w) => !k.tag || w.item.tags.includes(k.tag));
      return j.length !== E.length && (h.knownBy[x] = j.map(({ item: w, ...Y }) => Y)), j;
    }
    function T(D) {
      let v = {};
      for (let b of Object.values(D.entities || {})) {
        if (b.status !== "alive") continue;
        let k = b.locationId || "unknown";
        v[k] || (v[k] = []), v[k].push(b.id);
      }
      return v;
    }
    function A(D, v, b = {}) {
      let k = b.spreadChance ?? l.spreadChance, h = H(v.confidence, 0, 100) / 100, x = H(D.spreadability, 0, 100) / 100, E = 1 - H(D.secrecy, 0, 100) / 100;
      return k * h * x * Math.max(0.05, E);
    }
    function S(D) {
      return D.includes("death") ? 80 : D.includes("legacy") ? 55 : D.includes("organization") ? 65 : D.includes("contract") ? 45 : D.includes("city") ? 70 : 35;
    }
    function V(D, v = l.maxInformationItems) {
      let b = a(D), k = Object.values(b.items);
      if (k.length <= v) return [];
      let h = k.sort((E, j) => N(E) - N(j)).slice(0, k.length - v).map((E) => E.id);
      for (let E of h) delete b.items[E];
      let x = new Set(h);
      for (let E of Object.keys(b.knownBy)) b.knownBy[E] = (b.knownBy[E] || []).filter((j) => !x.has(j.informationId));
      return b.stats.pruned += h.length, b._indexDirty = true, h;
    }
    function $(D, v = l.maxConsumedMemoryIds) {
      let b = a(D);
      if (b._consumedSet || (b._consumedSet = new Set(b.consumedMemoryIds || [])), b._consumedSet.size > v) {
        let k = Array.from(b._consumedSet).slice(-v);
        b._consumedSet = new Set(k);
      }
      b.consumedMemoryIds = Array.from(b._consumedSet).slice(-v);
    }
    function N(D) {
      let v = D.status === o.ACTIVE ? 1e3 : D.status === o.EXPIRED ? 100 : 0, b = D.type === s.SECRET ? 500 : D.type === s.FACT ? 300 : D.type === s.DISCOVERY ? 200 : 0;
      return v + b + Number(D.confidence || 0) + Number(D.spreadability || 0) + Number(D.createdAt || 0) * 0.01;
    }
    function O(D, v) {
      let b = D.items[v.informationId];
      return b ? Number(v.confidence || 0) + Number(v.lastUpdatedAt || v.learnedAt || 0) * 0.01 + (b.status === o.ACTIVE ? 10 : 0) : -1 / 0;
    }
    function R(D, v = false) {
      let b = a(D), k = Object.keys(b.items).length;
      if (!v && !b._indexDirty && b._lastIndexedItemCount === k) return;
      b.indexes = { byType: {}, byStatus: {}, byLocation: {}, byTag: {} };
      let h = /* @__PURE__ */ new Map();
      for (let x of Object.values(b.items)) F(D, x, h);
      b._indexDirty = false, b._lastIndexedItemCount = k;
    }
    function F(D, v, b) {
      let k = a(D);
      n(k.indexes.byType, v.type, v.id, b), n(k.indexes.byStatus, v.status, v.id, b), v.originLocationId && n(k.indexes.byLocation, v.originLocationId, v.id, b);
      for (let h of v.tags || []) n(k.indexes.byTag, h, v.id, b);
    }
    function W(D, v) {
      return `${D}:${v}`;
    }
    function H(D, v, b) {
      return Math.max(v, Math.min(b, Number(D || 0)));
    }
    t.exports = { INFORMATION_STATUS: o, INFORMATION_TYPES: s, DEFAULT_INFORMATION_OPTIONS: l, ensureInformationState: a, createInformation: c, revealInformation: u, processInformationTick: d, ingestWorldMemoryAsInformation: f, spreadInformation: y, getKnownInformation: m, trimInformationItems: V, rebuildInformationIndexes: R };
  }), zv = qe((e, t) => {
    "use strict";
    var r = { highRiskThreshold: 0.62, resourcePressureThreshold: 0.55, migrationPressureThreshold: 0.45, conflictIntensityThreshold: 65, maxGovernanceOpportunitiesPerTick: 10 };
    function i(f, y = {}, g = {}) {
      let M = { ...r, ...y || {} }, p = g.createOpportunity, m = g.OPPORTUNITY_TYPES;
      if (!p || !m) return [];
      let T = [];
      return T.push(...n(f, M, p, m)), T.push(...o(f, M, p, m)), T.push(...s(f, M, p, m)), T.slice(0, Number(M.maxGovernanceOpportunitiesPerTick || r.maxGovernanceOpportunitiesPerTick));
    }
    function n(f, y, g, M) {
      let p = [], m = f.governance?.environment;
      if (!m?.byGovernment) return p;
      for (let [T, A] of Object.entries(m.byGovernment).sort(([S], [V]) => S.localeCompare(V))) {
        let S = f.governance?.governments?.[T], V = u(f, S);
        Number(A.totalRisk || 0) >= Number(y.highRiskThreshold || 0.62) && p.push(l(f, g, { key: `governance:environment:${T}:high_risk`, type: M.CRISIS, title: `public relief: ${S?.name || T}`, locationId: V, targetId: T, difficulty: Math.round(Number(A.totalRisk || 0) * 100), importance: 140, reward: { reputation: 100 }, risk: { governance: Math.round(Number(A.totalRisk || 0) * 50) }, tags: ["governance", "public_relief", "environment"], payload: { governmentId: T, environment: A } })), (Number(A.resourcePressure || 0) >= Number(y.resourcePressureThreshold || 0.55) || Number(A.pricePressure || 0) >= 0.55) && p.push(l(f, g, { key: `governance:environment:${T}:supply_route`, type: M.TRADE, title: `relief supply route: ${S?.name || T}`, locationId: V, targetId: T, difficulty: 55, importance: 95, reward: { currency: 120, reputation: 30 }, risk: { shortage: Math.round(Math.max(Number(A.resourcePressure || 0), Number(A.pricePressure || 0)) * 40) }, tags: ["governance", "trade", "relief_supply"], payload: { governmentId: T, resourcePressure: A.resourcePressure, pricePressure: A.pricePressure } })), Number(A.migrationPressure || 0) >= Number(y.migrationPressureThreshold || 0.45) && p.push(l(f, g, { key: `governance:environment:${T}:migration_support`, type: M.MIGRATION, title: `migration support: ${S?.name || T}`, locationId: V, targetId: T, difficulty: 50, importance: 90, reward: { reputation: 60 }, risk: { travel: Math.round(Number(A.migrationPressure || 0) * 45) }, tags: ["governance", "migration", "support"], payload: { governmentId: T, migrationPressure: A.migrationPressure } }));
      }
      return p.filter(Boolean);
    }
    function o(f, y, g, M) {
      let p = [], m = Object.values(f.processes?.byId || {}).filter((T) => T.status === "active").filter((T) => T.type === "governance_response").sort((T, A) => String(T.id).localeCompare(String(A.id)));
      for (let T of m) {
        let A = String(T.payload?.responseType || ""), S = T.payload?.governmentId || T.ownerId, V = d(T.payload?.locationIds) || u(f, f.governance?.governments?.[S]);
        A === "disaster_relief" && p.push(l(f, g, { key: `governance:process:${T.id}:relief_work`, type: M.CRISIS, title: `relief work: ${T.title}`, locationId: V, targetId: S, difficulty: 45, importance: 115, reward: { reputation: 80, food: 20 }, risk: { disaster: 35 }, tags: ["governance", "disaster_relief", "process"], payload: { processId: T.id, responseType: A, governmentId: S } })), A === "public_works" && p.push(l(f, g, { key: `governance:process:${T.id}:public_works`, type: M.CRISIS, title: `public works contract: ${T.title}`, locationId: V, targetId: S, difficulty: 55, importance: 100, reward: { currency: 100, reputation: 40 }, risk: { labor: 25 }, tags: ["governance", "public_works", "process"], payload: { processId: T.id, responseType: A, governmentId: S } })), A === "rationing" && p.push(l(f, g, { key: `governance:process:${T.id}:ration_logistics`, type: M.TRADE, title: `ration logistics: ${T.title}`, locationId: V, targetId: S, difficulty: 50, importance: 85, reward: { currency: 80, reputation: 30 }, risk: { shortage: 35 }, tags: ["governance", "rationing", "logistics"], payload: { processId: T.id, responseType: A, governmentId: S } })), (A === "security_crackdown" || A === "mobilization") && p.push(l(f, g, { key: `governance:process:${T.id}:mediation`, type: M.ALLIANCE, title: `stabilization channel: ${T.title}`, locationId: V, targetId: S, difficulty: 65, importance: 95, reward: { reputation: 70, authority: 10 }, risk: { negotiation: 45 }, tags: ["governance", "stabilization", A], payload: { processId: T.id, responseType: A, governmentId: S } }));
      }
      return p.filter(Boolean);
    }
    function s(f, y, g, M) {
      let p = [], m = Object.values(f.conflicts?.byId || {}).filter((T) => T.status !== "resolved").filter((T) => Number(T.intensity || 0) >= Number(y.conflictIntensityThreshold || 65) || T.tags?.some((A) => ["governance_suppressed", "governance_mobilization"].includes(A))).sort((T, A) => String(T.id).localeCompare(String(A.id)));
      for (let T of m) p.push(l(f, g, { key: `governance:conflict:${T.id}:mediation`, type: M.ALLIANCE, title: `conflict mediation: ${T.title}`, locationId: d(T.locationIds), targetId: T.id, difficulty: Math.min(95, 45 + Math.round(Number(T.intensity || 0) * 0.25)), importance: 100 + Math.round(Number(T.intensity || 0) * 0.25), reward: { reputation: 90, authority: 15 }, risk: { conflict: Math.round(Number(T.intensity || 0) * 0.35) }, tags: ["governance", "conflict", "mediation"], payload: { conflictId: T.id, intensity: T.intensity, conflictType: T.type } }));
      return p.filter(Boolean);
    }
    function l(f, y, g) {
      return !g.key || a(f, g.key) ? null : y(f, { type: g.type, title: g.title, locationId: g.locationId || null, targetId: g.targetId || null, difficulty: g.difficulty, importance: g.importance, reward: g.reward, risk: g.risk, visibility: g.visibility ?? 65, durationTicks: g.durationTicks || 180, tags: ["governance_generated", ...g.tags || []], payload: { governanceOpportunityKey: g.key, ...g.payload || {} } });
    }
    function a(f, y) {
      return Object.values(f.opportunities?.byId || {}).some((g) => g.payload?.governanceOpportunityKey === y && ["active", "claimed"].includes(g.status));
    }
    function c(f, y) {
      let g = y.payload || {}, M = g.governanceOpportunityKey;
      if (y.status !== "claimed" || !M) return false;
      if (typeof M == "string" && g.processId && M.startsWith(`governance:process:${g.processId}:`)) return f.processes?.byId?.[g.processId]?.status === "active";
      if (typeof M == "string" && g.conflictId && M.startsWith(`governance:conflict:${g.conflictId}:`)) {
        let p = f.conflicts?.byId?.[g.conflictId];
        return !!(p && p.status !== "resolved");
      }
      return true;
    }
    function u(f, y) {
      if (!y) return null;
      for (let g of y.cityIds || []) {
        let M = f.cities?.byId?.[g];
        if (M?.locationId) return M.locationId;
      }
      return f.organizations?.byId?.[y.organizationId]?.homeLocationId || null;
    }
    function d(f) {
      return Array.isArray(f) && f.length ? f[0] : null;
    }
    t.exports = { DEFAULT_GOVERNANCE_OPPORTUNITY_OPTIONS: r, generateGovernanceOpportunities: i, protectsGovernanceClaim: c };
  }), hp = qe((e, t) => {
    "use strict";
    var { randomChance: r, randomPick: i } = Bn(), { nextWorldId: n } = Et(), { createInformation: o, revealInformation: s, INFORMATION_TYPES: l } = es(), { createMemory: a } = Ys(), { generateGovernanceOpportunities: c, protectsGovernanceClaim: u } = zv(), { validateTerminalLimit: d, pruneTerminalRecords: f, processReferences: y, finiteTick: g } = rl(), M = { ACTIVE: "active", CLAIMED: "claimed", EXPIRED: "expired", FAILED: "failed" }, p = { RESOURCE_DISCOVERY: "resource_discovery", TRADE: "trade", ALLIANCE: "alliance", LEARNING: "learning", FAITH: "faith", POWER_VACUUM: "power_vacuum", MIGRATION: "migration", CRISIS: "crisis", RUMOR_LEAD: "rumor_lead" }, m = { discoveryChance: 0.04, crisisChance: 0.02, claimChance: 0.2, defaultDuration: 120, maxActive: 200, maxGovernanceOpportunitiesPerTick: 10 };
    function T(Z) {
      return Z.opportunities || (Z.opportunities = { byId: {}, indexes: { byType: {}, byStatus: {}, byLocation: {}, byEntity: {} }, stats: { created: 0, claimed: 0, expired: 0, failed: 0, governanceGenerated: 0 } }), (!Z.opportunities.stats || typeof Z.opportunities.stats != "object") && (Z.opportunities.stats = { created: 0, claimed: 0, expired: 0, failed: 0 }), Z.opportunities.stats.governanceGenerated === void 0 && (Z.opportunities.stats.governanceGenerated = 0), Z.opportunities;
    }
    function A(Z, P = {}) {
      let C = T(Z), I = P.id || n(Z, "opp", "opportunity.create"), L = { id: I, type: P.type || p.RESOURCE_DISCOVERY, status: P.status || M.ACTIVE, createdAt: Z.tick, expiresAt: P.expiresAt ?? Z.tick + (P.durationTicks || m.defaultDuration), discoveredByEntityId: P.discoveredByEntityId || null, claimedByEntityId: null, locationId: P.locationId || null, targetId: P.targetId || null, title: P.title || P.type || "opportunity", difficulty: K(P.difficulty ?? 40, 0, 100), reward: { ...P.reward || {} }, risk: { ...P.risk || {} }, visibility: K(P.visibility ?? 40, 0, 100), importance: K(P.importance ?? 40, 0, 500), tags: Array.isArray(P.tags) ? [...P.tags] : [], payload: { ...P.payload || {} }, memory: [] };
      return C.byId[I] = L, C.stats.created += 1, U(Z, L), E(Z, L), L;
    }
    function S(Z, P = {}) {
      let C = { ...m, ...P || {} };
      d(C.maxTerminalOpportunities, "maxTerminalOpportunities");
      let I = $(Z, C), L = H(Z, C), z = x(Z, C);
      return V(Z, C) || Y(Z), { generated: I, claimed: L, expired: z, stats: w(Z) };
    }
    function V(Z, P = {}) {
      let C = P.maxTerminalOpportunities;
      if (d(C, "maxTerminalOpportunities"), C === void 0 || !Z.opportunities) return null;
      let I = y(Z, "opportunity");
      for (let z of Object.values(Z.opportunities.byId)) u(Z, z) && I.add(z.id);
      let L = f(Z.opportunities, C, { isTerminal: (z) => ["claimed", "expired", "failed"].includes(z.status), terminalTick: (z) => g(z.status === "claimed" ? z.claimedAt : z.status === "expired" ? z.expiresAt : z.failedAt, z.createdAt), protectedIds: I });
      return Y(Z, true), L;
    }
    function $(Z, P = {}) {
      if (Object.values(T(Z).byId).filter((L) => L.status === M.ACTIVE).length >= (P.maxActive || m.maxActive)) return [];
      let C = [];
      C.push(...N(Z, P)), C.push(...O(Z, P)), C.push(...R(Z, P)), C.push(...F(Z, P)), C.push(...c(Z, P, { createOpportunity: A, OPPORTUNITY_TYPES: p })), C.push(...W(Z, P));
      let I = C.filter((L) => L?.tags?.includes("governance_generated")).length;
      return T(Z).stats.governanceGenerated += I, C;
    }
    function N(Z, P = {}) {
      let C = [];
      for (let I of Object.values(Z.locations || {})) {
        if (!r(Z, P.discoveryChance ?? m.discoveryChance, "opportunity.discovery")) continue;
        let L = B(Z, I);
        C.push(A(Z, { type: p.RESOURCE_DISCOVERY, title: `resource discovery: ${L}`, locationId: I.id, reward: { resource: L, amount: 50 }, difficulty: 30, importance: 60, tags: ["resource", L], payload: { resource: L } }));
      }
      return C;
    }
    function O(Z, P = {}) {
      let C = [], I = Z.economy?.markets?.global;
      if (!I) return C;
      for (let [L, z] of Object.entries(I.resources || {})) {
        let G = Number(z.demand || 0) / Math.max(1, Number(z.supply || 0));
        G < 1.5 || C.push(A(Z, { type: p.TRADE, title: `shortage trade: ${L}`, reward: { currency: Math.round(Number(z.price || 1) * 20) }, difficulty: 45, importance: 50, tags: ["trade", L], payload: { resource: L, pressure: G } }));
      }
      return C.slice(0, 3);
    }
    function R(Z, P = {}) {
      let C = [];
      for (let I of Object.values(Z.organizations?.byId || {})) I.status !== "dissolved" && (I.leaderId && Z.entities[I.leaderId]?.status === "alive" || C.push(A(Z, { type: p.POWER_VACUUM, title: `power vacuum: ${I.name}`, locationId: I.homeLocationId, targetId: I.id, reward: { authority: I.authority || 30 }, difficulty: Math.min(90, Number(I.authority || 30)), importance: 100, tags: ["organization", "power"], payload: { organizationId: I.id } })));
      return C;
    }
    function F(Z, P = {}) {
      let C = [];
      for (let I of Object.values(Z.cities?.byId || {})) {
        if (!r(Z, P.crisisChance ?? m.crisisChance, "opportunity.crisis")) continue;
        let L = Number(Z.economy?.markets?.global?.resources?.food?.supply || 0) < Math.max(100, I.population * 2), z = Number(I.security || 0) < 35;
        !L && !z || C.push(A(Z, { type: p.CRISIS, title: L ? `food crisis: ${I.name}` : `security crisis: ${I.name}`, locationId: I.locationId, targetId: I.id, difficulty: L ? 60 : 50, importance: 120, risk: { unrest: 30 }, reward: { reputation: 80 }, tags: ["crisis", L ? "food" : "security"], payload: { cityId: I.id, lowFood: L, lowSecurity: z } }));
      }
      return C;
    }
    function W(Z, P = {}) {
      let C = [];
      for (let I of Object.values(Z.information?.items || {})) I.type !== "rumor" || I.payload?.opportunityCreated || (I.payload.opportunityCreated = true, C.push(A(Z, { type: p.RUMOR_LEAD, title: `rumor lead: ${I.summary}`, locationId: I.originLocationId, difficulty: 55, importance: 35, reward: { knowledge: 10 }, tags: ["rumor"], payload: { informationId: I.id } })));
      return C;
    }
    function H(Z, P = {}) {
      let C = [], I = Object.values(T(Z).byId).filter((L) => L.status === M.ACTIVE);
      for (let L of I) {
        let z = D(Z, L);
        for (let G of z) {
          let J = b(Z, L, G, P);
          if (r(Z, J, "opportunity.rumor_lead")) {
            k(Z, L.id, G.id), C.push({ opportunityId: L.id, entityId: G.id });
            break;
          }
        }
      }
      return C;
    }
    function D(Z, P) {
      return Object.values(Z.entities || {}).filter((C) => C.status === "alive" && !C.meta?.manualControl).filter((C) => !P.locationId || C.locationId === P.locationId).sort((C, I) => v(Z, P, I) - v(Z, P, C)).slice(0, 10);
    }
    function v(Z, P, C) {
      let I = Number(C.stats?.intelligence || 0), L = Number(C.stats?.social || 0), z = Number(C.stats?.power || 0), G = Number(C.resources?.currency || 0), J = C.meta?.dominantDesire || "", X = I + L * 0.5 + z * 0.5 + Math.log10(Math.max(1, G)) * 5;
      return P.type === p.TRADE && J === "wealth" && (X += 20), P.type === p.POWER_VACUUM && J === "power" && (X += 25), P.type === p.CRISIS && J === "recognition" && (X += 20), P.tags?.includes("governance_generated") && ["recognition", "power", "security"].includes(J) && (X += 12), X;
    }
    function b(Z, P, C, I = {}) {
      let L = I.claimChance || m.claimChance, z = v(Z, P, C);
      return K(L + (z - P.difficulty) * 5e-3, 0.01, 0.85);
    }
    function k(Z, P, C) {
      let I = j(Z, P), L = Z.entities[C];
      return !I || !L || I.status !== M.ACTIVE ? null : (I.status = M.CLAIMED, I.claimedByEntityId = C, I.claimedAt = Z.tick, h(Z, I, L), T(Z).stats.claimed += 1, q(Z, I, "opportunity.claimed", { entityId: C }), a(Z, { ownerType: "entity", ownerId: C, type: "achievement", summary: `claimed opportunity: ${I.title}`, importance: I.importance, emotionalWeight: 30, tags: ["opportunity", I.type], payload: { opportunityId: P } }), I);
    }
    function h(Z, P, C) {
      for (let [I, L] of Object.entries(P.reward || {})) ["currency", "food", "wood", "stone", "metal", "fuel", "luxury", "knowledge", "service"].includes(I) ? C.resources[I] = Number(C.resources[I] || 0) + Number(L || 0) : I === "reputation" ? (C.meta = { ...C.meta || {} }, C.meta.reputation = Number(C.meta.reputation || 0) + Number(L || 0)) : I === "authority" && (C.meta = { ...C.meta || {} }, C.meta.authority = Number(C.meta.authority || 0) + Number(L || 0));
    }
    function x(Z) {
      let P = [];
      for (let C of Object.values(T(Z).byId)) C.status === M.ACTIVE && (Z.tick < C.expiresAt || (C.status = M.EXPIRED, P.push(C.id), T(Z).stats.expired += 1));
      return P;
    }
    function E(Z, P) {
      try {
        let C = o(Z, { type: l.DISCOVERY, summary: P.title, content: `Opportunity appeared: ${P.title}`, confidence: 65, spreadability: P.visibility, secrecy: Math.max(0, 100 - P.visibility), originLocationId: P.locationId, tags: ["opportunity", P.type], payload: { opportunityId: P.id } });
        P.discoveredByEntityId && s(Z, C.id, "entity", P.discoveredByEntityId, { confidence: 90 });
      } catch {
      }
    }
    function j(Z, P) {
      return T(Z).byId[P] || null;
    }
    function w(Z) {
      let P = T(Z);
      return { total: Object.keys(P.byId).length, active: Object.values(P.byId).filter((C) => C.status === M.ACTIVE).length, claimed: Object.values(P.byId).filter((C) => C.status === M.CLAIMED).length, governanceGenerated: P.stats.governanceGenerated, ...P.retention ? { retention: { ...P.retention } } : {}, byType: _(P.indexes.byType), byStatus: _(P.indexes.byStatus) };
    }
    function Y(Z, P = false) {
      let C = T(Z);
      C.indexes = { byType: {}, byStatus: {}, byLocation: {}, byEntity: {} };
      let I = Object.values(C.byId);
      P && I.sort((L, z) => L.id < z.id ? -1 : L.id > z.id ? 1 : 0);
      for (let L of I) U(Z, L);
    }
    function U(Z, P) {
      let C = T(Z);
      Q(C.indexes.byType, P.type, P.id), Q(C.indexes.byStatus, P.status, P.id), P.locationId && Q(C.indexes.byLocation, P.locationId, P.id), P.discoveredByEntityId && Q(C.indexes.byEntity, P.discoveredByEntityId, P.id), P.claimedByEntityId && Q(C.indexes.byEntity, P.claimedByEntityId, P.id);
    }
    function q(Z, P, C, I = {}) {
      let L = { id: `opportunity_memory_${Z.tick}_${P.memory.length + 1}`, tick: Z.tick, type: C, payload: I };
      return P.memory.push(L), P.memory.length > 100 && P.memory.shift(), L;
    }
    function B(Z, P) {
      let C = Object.keys(P.resources || {});
      return C.length ? i(Z, C, "opportunity.resource") : i(Z, ["food", "wood", "stone", "metal"], "opportunity.resource");
    }
    function _(Z) {
      let P = {};
      for (let [C, I] of Object.entries(Z || {})) P[C] = I.length;
      return P;
    }
    function Q(Z, P, C) {
      Z[P] || (Z[P] = []), Z[P].includes(C) || Z[P].push(C);
    }
    function K(Z, P, C) {
      return Math.max(P, Math.min(C, Number(Z || 0)));
    }
    t.exports = { OPPORTUNITY_STATUS: M, OPPORTUNITY_TYPES: p, DEFAULT_OPPORTUNITY_OPTIONS: m, ensureOpportunityState: T, createOpportunity: A, processOpportunityTick: S, generateOpportunities: $, generateGovernanceOpportunities: c, claimOpportunity: k, getOpportunity: j, getOpportunityStats: w, rebuildOpportunityIndexes: Y, pruneOpportunities: V };
  }), Fu = qe((e, t) => {
    "use strict";
    var r = { FAMILY: "family", ORGANIZATION: "organization", CITY: "city", SPECIES: "species", WORLD: "world" }, i = { MARTIAL: "martial", TRADE: "trade", FAITH: "faith", KNOWLEDGE: "knowledge", LEGACY: "legacy", ORDER: "order", FREEDOM: "freedom", EXPANSION: "expansion", SECRECY: "secrecy", HEDONISM: "hedonism", CRAFT: "craft", SURVIVAL: "survival" }, n = { driftRate: 0.02, reinforcementRate: 0.25, memoryInfluence: 0.05, economyInfluence: 0.04, identityInfluence: 0.03 };
    function o(H) {
      return H.cultures || (H.cultures = { byId: {}, indexes: { byScope: {}, byOwner: {}, byTrait: {} }, stats: { created: 0, updated: 0 } }), H.cultures;
    }
    function s(H, D = {}) {
      if (!D.ownerType || !D.ownerId) throw new Error("Culture requires ownerType and ownerId");
      let v = D.id || `culture_${D.ownerType}_${D.ownerId}`, b = { id: v, ownerType: D.ownerType, ownerId: D.ownerId, scope: D.scope || D.ownerType, createdAt: H.tick, updatedAt: H.tick, traits: N(D.traits || {}), traditions: Array.isArray(D.traditions) ? [...D.traditions] : [], taboos: Array.isArray(D.taboos) ? [...D.taboos] : [], values: Array.isArray(D.values) ? [...D.values] : [], memory: [], meta: { ...D.meta || {} } }, k = o(H);
      return k.byId[v] = b, k.stats.created += 1, V(H, b), b;
    }
    function l(H, D = {}) {
      let v = m(H, D.ownerType, D.ownerId);
      return v ? (v.traits = N({ ...v.traits, ...D.traits || {} }), v.traditions = O(v.traditions, D.traditions || []), v.taboos = O(v.taboos, D.taboos || []), v.values = O(v.values, D.values || []), v.updatedAt = H.tick, o(H).stats.updated += 1, S(H), v) : s(H, D);
    }
    function a(H, D = {}) {
      let v = { ...n, ...D || {} }, b = [];
      b.push(...c(H)), b.push(...u(H)), b.push(...d(H)), b.push(...f(H));
      let k = y(H, v);
      return S(H), { synced: b, drifted: k, stats: A(H) };
    }
    function c(H) {
      let D = [];
      for (let v of Object.values(H.families?.byId || {})) {
        let b = {};
        for (let k of v.traditions || []) b[$(k)] = 40;
        b[i.LEGACY] = Math.min(100, Number(v.generation || 1) * 8 + Number(v.reputation || 0) * 0.1), Number(v.wealth || 0) > 1e3 && (b[i.TRADE] = 35), D.push(l(H, { ownerType: r.FAMILY, ownerId: v.id, scope: r.FAMILY, traits: b, traditions: v.traditions || [], values: ["bloodline", "inheritance"] }));
      }
      return D;
    }
    function u(H) {
      let D = [];
      for (let v of Object.values(H.organizations?.byId || {})) {
        let b = {};
        for (let k of v.culture || []) b[$(k)] = 45;
        (v.type === "sect" || v.type === "school") && (b[i.KNOWLEDGE] = 50), (v.type === "guild" || v.type === "company") && (b[i.TRADE] = 55), v.type === "state" && (b[i.ORDER] = 60), v.type === "church" && (b[i.FAITH] = 65), v.type === "gang" && (b[i.SECRECY] = 35), D.push(l(H, { ownerType: r.ORGANIZATION, ownerId: v.id, scope: r.ORGANIZATION, traits: b, traditions: v.culture || [], values: v.goals?.map((k) => k.type) || [] }));
      }
      return D;
    }
    function d(H) {
      let D = [];
      for (let v of Object.values(H.cities?.byId || {})) {
        let b = {};
        v.security >= 70 && (b[i.ORDER] = 45), v.security < 35 && (b[i.SURVIVAL] = 50), v.wealth > 1e3 && (b[i.TRADE] = 45), v.culture > 50 && (b[i.KNOWLEDGE] = 35), (v.industryIds || []).length > 3 && (b[i.CRAFT] = 35), D.push(l(H, { ownerType: r.CITY, ownerId: v.id, scope: r.CITY, traits: b, values: ["settlement", v.type] }));
      }
      return D;
    }
    function f(H) {
      let D = [];
      for (let v of Object.values(H.species?.byId || {})) {
        let b = {};
        for (let k of v.cultureBias || []) b[$(k)] = 50;
        D.push(l(H, { ownerType: r.SPECIES, ownerId: v.id, scope: r.SPECIES, traits: b, values: v.cultureBias || [] }));
      }
      return D;
    }
    function y(H, D = {}) {
      let v = [];
      for (let b of Object.values(o(H).byId)) {
        let k = [g(H, b, D), M(H, b, D), p(H, b, D)];
        for (let h of k) for (let [x, E] of Object.entries(h)) b.traits[x] = W(Number(b.traits[x] || 0) + E, 0, 100);
        for (let h of Object.keys(b.traits)) b.traits[h] = W(b.traits[h] - (D.driftRate || n.driftRate), 0, 100);
        b.updatedAt = H.tick, v.push(b.id);
      }
      return v;
    }
    function g(H, D, v = {}) {
      let b = {}, k = `${D.ownerType}:${D.ownerId}`, h = H.memories?.byOwner?.[k] || [];
      for (let x of h.slice(-20)) {
        let E = H.memories.byId[x];
        E && (E.type === "trauma" && (b[i.SURVIVAL] = (b[i.SURVIVAL] || 0) + v.memoryInfluence), E.type === "achievement" && (b[i.LEGACY] = (b[i.LEGACY] || 0) + v.memoryInfluence), E.type === "obligation" && (b[i.ORDER] = (b[i.ORDER] || 0) + v.memoryInfluence), E.type === "rumor" && (b[i.SECRECY] = (b[i.SECRECY] || 0) + v.memoryInfluence));
      }
      return N(b);
    }
    function M(H, D, v = {}) {
      let b = {};
      if (D.ownerType === r.CITY) {
        let k = H.cities?.byId?.[D.ownerId];
        k && k.wealth > 1e3 && (b[i.TRADE] = v.economyInfluence);
      }
      if (D.ownerType === r.ORGANIZATION) {
        let k = H.organizations?.byId?.[D.ownerId];
        k && Number(k.assets?.currency || 0) > 1e3 && (b[i.TRADE] = v.economyInfluence);
      }
      return N(b);
    }
    function p(H, D, v = {}) {
      let b = {};
      if (D.ownerType === r.CITY) {
        let k = H.cities?.byId?.[D.ownerId];
        if (!k) return b;
        let h = Object.values(H.entities || {}).filter((x) => x.locationId === k.locationId).filter((x) => x.meta?.identityScore?.prestige >= 80 || x.meta?.identityScore?.authority >= 80).length;
        h > 0 && (b[i.ORDER] = h * v.identityInfluence);
      }
      return N(b);
    }
    function m(H, D, v) {
      return Object.values(o(H).byId).find((b) => b.ownerType === D && b.ownerId === v) || null;
    }
    function T(H, D, v) {
      let b = m(H, D, v);
      return b ? { id: b.id, ownerType: D, ownerId: v, dominantTraits: Object.entries(b.traits).sort((k, h) => h[1] - k[1]).slice(0, 5).map(([k, h]) => ({ trait: k, value: h })), traditions: [...b.traditions], taboos: [...b.taboos], values: [...b.values] } : null;
    }
    function A(H) {
      let D = o(H);
      return { total: Object.keys(D.byId).length, byScope: R(D.indexes.byScope), byTrait: R(D.indexes.byTrait) };
    }
    function S(H) {
      let D = o(H);
      D.indexes = { byScope: {}, byOwner: {}, byTrait: {} };
      for (let v of Object.values(D.byId)) V(H, v);
    }
    function V(H, D) {
      let v = o(H);
      F(v.indexes.byScope, D.scope, D.id), F(v.indexes.byOwner, `${D.ownerType}:${D.ownerId}`, D.id);
      for (let b of Object.keys(D.traits || {})) F(v.indexes.byTrait, b, D.id);
    }
    function $(H) {
      let D = String(H || "").toLowerCase();
      return { trade: i.TRADE, profit: i.TRADE, efficiency: i.CRAFT, discipline: i.ORDER, training: i.MARTIAL, law: i.ORDER, taxation: i.ORDER, faith: i.FAITH, ritual: i.FAITH, loyalty: i.LEGACY, territory: i.EXPANSION, power: i.MARTIAL, domination: i.EXPANSION, knowledge: i.KNOWLEDGE, teaching: i.KNOWLEDGE, secrecy: i.SECRECY, bond: i.LEGACY, family: i.LEGACY, organization: i.ORDER, survival: i.SURVIVAL }[D] || D || i.LEGACY;
    }
    function N(H) {
      let D = {};
      for (let [v, b] of Object.entries(H || {})) D[$(v)] = W(Number(b || 0), 0, 100);
      return D;
    }
    function O(H = [], D = []) {
      return Array.from(/* @__PURE__ */ new Set([...H || [], ...D || []]));
    }
    function R(H) {
      let D = {};
      for (let [v, b] of Object.entries(H || {})) D[v] = b.length;
      return D;
    }
    function F(H, D, v) {
      H[D] || (H[D] = []), H[D].includes(v) || H[D].push(v);
    }
    function W(H, D, v) {
      return Math.max(D, Math.min(v, Number(H || 0)));
    }
    t.exports = { CULTURE_SCOPE: r, CULTURE_TRAITS: i, DEFAULT_CULTURE_OPTIONS: n, ensureCultureState: o, createCulture: s, upsertCulture: l, processCultureTick: a, getCultureByOwner: m, getCultureSummary: T, getCultureStats: A, rebuildCultureIndexes: S };
  }), Du = qe((e, t) => {
    "use strict";
    var { randomChance: r } = Bn(), { nextWorldId: i } = Et(), n = { ACTIVE: "active", DECLINING: "declining", EXTINCT: "extinct" }, o = { ANCESTOR: "ancestor_worship", HERO: "hero_worship", DEITY: "deity_worship", DOCTRINE: "doctrine", CIVIC: "civic_cult" }, s = { spreadChance: 0.08, conversionThreshold: 20, memoryFaithInfluence: 0.03, cultureFaithInfluence: 0.05, organizationFaithInfluence: 0.08, decayRate: 0.01 };
    function l(k) {
      return k.religions || (k.religions = { byId: {}, indexes: { byType: {}, byStatus: {}, byFounder: {}, byBeliever: {}, byOrganization: {} }, stats: { created: 0, conversions: 0, spread: 0, extinct: 0 } }), k.religions;
    }
    function a(k, h = {}) {
      let x = l(k), E = h.id || i(k, "religion", "religion.create"), j = { id: E, name: h.name || H(h), type: h.type || o.DOCTRINE, status: n.ACTIVE, founderEntityId: h.founderEntityId || null, founderFamilyId: h.founderFamilyId || null, originLocationId: h.originLocationId || null, createdAt: h.createdAt ?? k.tick, extinctAt: null, doctrines: Array.isArray(h.doctrines) ? [...h.doctrines] : [], taboos: Array.isArray(h.taboos) ? [...h.taboos] : [], virtues: Array.isArray(h.virtues) ? [...h.virtues] : [], believers: [], organizationIds: Array.isArray(h.organizationIds) ? [...h.organizationIds] : [], influence: Number(h.influence || 10), zeal: Number(h.zeal || 40), tolerance: Number(h.tolerance || 50), memory: [], meta: { ...h.meta || {} } };
      x.byId[E] = j, x.stats.created += 1;
      for (let w of h.believers || []) m(k, E, w, { record: false });
      return R(k, j, "religion.created", {}), F(k), j;
    }
    function c(k, h = {}) {
      let x = { ...s, ...h || {} }, E = u(k, x), j = g(k, x), w = T(k, x);
      return F(k), { created: E, spread: j, updated: w, stats: O(k) };
    }
    function u(k, h = {}) {
      l(k);
      let x = [];
      return x.push(...d(k, h)), x.push(...f(k, h)), x.push(...y(k, h)), x;
    }
    function d(k, h = {}) {
      let x = [];
      for (let E of Object.values(k.families?.byId || {})) {
        if ((E.generation || 1) < 3 || A(k, E.id)) continue;
        let j = E.founderId ? k.entities[E.founderId] : null;
        x.push(a(k, { type: o.ANCESTOR, name: `${E.name} Ancestor Rite`, founderFamilyId: E.id, founderEntityId: E.founderId, originLocationId: j?.locationId || E.homeLocationId || null, doctrines: ["honor_ancestors", "preserve_bloodline"], virtues: ["legacy", "loyalty"], believers: E.members || [], influence: Math.min(80, Number(E.reputation || 0) * 0.1 + E.generation * 2) }));
      }
      return x;
    }
    function f(k, h = {}) {
      let x = [], E = Object.values(k.narrativeScores?.byEntity || {}).filter((j) => j.totalScore >= 500).sort((j, w) => w.totalScore - j.totalScore).slice(0, 5);
      for (let j of E) {
        if (S(k, j.entityId)) continue;
        let w = k.entities[j.entityId];
        x.push(a(k, { type: o.HERO, name: `${w?.name || j.entityId} Cult`, founderEntityId: j.entityId, originLocationId: w?.locationId || null, doctrines: ["imitate_hero", "remember_legend"], virtues: ["legacy", "courage"], influence: Math.min(100, j.totalScore * 0.02) }));
      }
      return x;
    }
    function y(k, h = {}) {
      let x = [];
      for (let E of Object.values(k.organizations?.byId || {})) E.type === "church" && (V(k, E.id) || x.push(a(k, { type: o.DEITY, name: `${E.name} Faith`, originLocationId: E.homeLocationId || null, organizationIds: [E.id], doctrines: ["faith", "ritual", "community"], virtues: ["faith", "order"], believers: E.members || [], influence: Math.max(20, Number(E.reputation || 0) * 0.1), zeal: Math.min(100, Number(E.authority || 0)) })));
      return x;
    }
    function g(k, h = {}) {
      let x = [], E = W(k);
      for (let j of Object.values(l(k).byId)) if (j.status === n.ACTIVE) for (let w of Object.values(E)) {
        let Y = w.filter((U) => j.believers.includes(U));
        if (Y.length) for (let U of w) {
          if (j.believers.includes(U)) continue;
          let q = M(k, j, U, Y.length, h);
          r(k, q, "religion.spread") && (m(k, j.id, U, { source: "local_spread" }), l(k).stats.spread += 1, x.push({ religionId: j.id, entityId: U }));
        }
      }
      return x;
    }
    function M(k, h, x, E, j = {}) {
      let w = k.entities[x];
      if (!w) return 0;
      let Y = j.spreadChance ?? s.spreadChance, U = Number(w.stats?.social || 0) / 100, q = b(h.influence, 0, 100) / 100, B = Math.min(1, E / 10), _ = p(k, w);
      return Y * (0.5 + U) * (0.5 + q) * (0.5 + B) * (0.7 + _);
    }
    function p(k, h) {
      let x = 0;
      for (let E of Object.values(k.cultures?.byId || {})) if (E.ownerType === "species" && E.ownerId === h.species && (x += Number(E.traits?.faith || 0) / 100), E.ownerType === "city") {
        let j = k.cities?.byId?.[E.ownerId];
        j && j.locationId === h.locationId && (x += Number(E.traits?.faith || 0) / 100);
      }
      return Math.min(2, x);
    }
    function m(k, h, x, E = {}) {
      let j = $(k, h);
      return !j || !k.entities[x] ? null : (j.believers.includes(x) || (j.believers.push(x), j.influence += 0.1, l(k).stats.conversions += 1, E.record !== false && R(k, j, "religion.converted", { entityId: x, source: E.source || null })), j);
    }
    function T(k, h = {}) {
      let x = [];
      for (let E of Object.values(l(k).byId)) {
        let j = E.believers.filter((Y) => k.entities[Y]?.status === "alive"), w = E.organizationIds.reduce((Y, U) => Y + Number(k.organizations?.byId?.[U]?.reputation || 0) * 0.01, 0);
        E.believers = j, E.influence = b(E.influence + j.length * 0.02 + w - (h.decayRate || s.decayRate), 0, 1e3), !j.length && !E.organizationIds.length && E.influence <= 1 && E.status !== n.EXTINCT ? (E.status = n.EXTINCT, E.extinctAt = k.tick, l(k).stats.extinct += 1, R(k, E, "religion.extinct", {})) : E.influence < 5 ? E.status = n.DECLINING : E.status !== n.EXTINCT && (E.status = n.ACTIVE), x.push(E.id);
      }
      return x;
    }
    function A(k, h) {
      return Object.values(l(k).byId).find((x) => x.founderFamilyId === h) || null;
    }
    function S(k, h) {
      return Object.values(l(k).byId).find((x) => x.founderEntityId === h && x.type === o.HERO) || null;
    }
    function V(k, h) {
      return Object.values(l(k).byId).find((x) => x.organizationIds.includes(h)) || null;
    }
    function $(k, h) {
      return l(k).byId[h] || null;
    }
    function N(k, h) {
      let x = $(k, h);
      return x ? { religionId: h, name: x.name, type: x.type, status: x.status, founderEntityId: x.founderEntityId, founderFamilyId: x.founderFamilyId, originLocationId: x.originLocationId, believers: x.believers.length, influence: x.influence, zeal: x.zeal, doctrines: [...x.doctrines], virtues: [...x.virtues], taboos: [...x.taboos], memory: [...x.memory] } : null;
    }
    function O(k) {
      let h = l(k);
      return { total: Object.keys(h.byId).length, active: Object.values(h.byId).filter((x) => x.status === n.ACTIVE).length, believers: Object.values(h.byId).reduce((x, E) => x + E.believers.length, 0), byType: D(h.indexes.byType), byStatus: D(h.indexes.byStatus) };
    }
    function R(k, h, x, E = {}) {
      let j = { id: `religion_memory_${k.tick}_${h.memory.length + 1}`, tick: k.tick, type: x, payload: { religionId: h.id, ...E } };
      return h.memory.push(j), h.memory.length > 500 && h.memory.shift(), j;
    }
    function F(k) {
      let h = l(k);
      h.indexes = { byType: {}, byStatus: {}, byFounder: {}, byBeliever: {}, byOrganization: {} };
      for (let x of Object.values(h.byId)) {
        v(h.indexes.byType, x.type, x.id), v(h.indexes.byStatus, x.status, x.id), x.founderEntityId && v(h.indexes.byFounder, x.founderEntityId, x.id);
        for (let E of x.believers || []) v(h.indexes.byBeliever, E, x.id);
        for (let E of x.organizationIds || []) v(h.indexes.byOrganization, E, x.id);
      }
    }
    function W(k) {
      let h = {};
      for (let x of Object.values(k.entities || {})) {
        if (x.status !== "alive") continue;
        let E = x.locationId || "unknown";
        h[E] || (h[E] = []), h[E].push(x.id);
      }
      return h;
    }
    function H(k = {}) {
      return k.type === o.ANCESTOR ? "Ancestor Rite" : k.type === o.HERO ? "Hero Cult" : k.type === o.DEITY ? "Temple Faith" : "Doctrine";
    }
    function D(k) {
      let h = {};
      for (let [x, E] of Object.entries(k || {})) h[x] = E.length;
      return h;
    }
    function v(k, h, x) {
      k[h] || (k[h] = []), k[h].includes(x) || k[h].push(x);
    }
    function b(k, h, x) {
      return Math.max(h, Math.min(x, Number(k || 0)));
    }
    t.exports = { RELIGION_STATUS: n, RELIGION_TYPES: o, DEFAULT_RELIGION_OPTIONS: s, ensureReligionState: l, createReligion: a, processReligionTick: c, syncReligionsFromWorld: u, spreadReligions: g, addBeliever: m, getReligion: $, getReligionChronicle: N, getReligionStats: O, rebuildReligionIndexes: F };
  }), t5 = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), i = { ACTIVE: "active", DECLINING: "declining", COLLAPSED: "collapsed" }, n = [{ level: "band", minScore: 0 }, { level: "tribe", minScore: 100 }, { level: "settlement_network", minScore: 300 }, { level: "city_state", minScore: 800 }, { level: "kingdom", minScore: 1800 }, { level: "empire", minScore: 4e3 }, { level: "civilization", minScore: 9e3 }], o = { minPopulation: 1, collapseScore: 30, memoryLimit: 1e3 };
    function s(D) {
      return D.civilizations || (D.civilizations = { byId: {}, indexes: { byStatus: {}, byLevel: {}, byDominantSpecies: {} }, stats: { created: 0, collapsed: 0, updated: 0 } }), D.civilizations;
    }
    function l(D, v = {}) {
      let b = s(D), k = v.id || r(D, "civ", "civilization.create"), h = { id: k, name: v.name || V(D, v), status: v.status || i.ACTIVE, foundedTick: v.foundedTick ?? D.tick, collapsedTick: null, dominantSpecies: v.dominantSpecies || S(D), locationIds: Array.isArray(v.locationIds) ? [...v.locationIds] : [], cityIds: Array.isArray(v.cityIds) ? [...v.cityIds] : [], organizationIds: Array.isArray(v.organizationIds) ? [...v.organizationIds] : [], familyIds: Array.isArray(v.familyIds) ? [...v.familyIds] : [], religionIds: Array.isArray(v.religionIds) ? [...v.religionIds] : [], cultureIds: Array.isArray(v.cultureIds) ? [...v.cultureIds] : [], level: v.level || "band", score: Number(v.score || 0), metrics: { population: 0, wealth: 0, cities: 0, organizations: 0, families: 0, religions: 0, culture: 0, stability: 50, knowledge: 0, military: 0, trade: 0 }, values: [], memory: [], meta: { ...v.meta || {} } };
      return b.byId[k] = h, b.stats.created += 1, T(D, h, "civilization.created", {}), A(D), h;
    }
    function a(D, v = {}) {
      let b = { ...o, ...v || {} }, k = c(D, b), h = [], x = [];
      for (let E of Object.values(s(D).byId)) {
        if (E.status === i.COLLAPSED) continue;
        u(D, E.id), d(D, E.id);
        let j = E.level;
        E.score = f(E), E.level = y(E.score), E.values = g(D, E.id), j !== E.level && T(D, E, "civilization.level_changed", { from: j, to: E.level }), E.score < b.collapseScore && E.metrics.population <= 0 ? (E.status = i.COLLAPSED, E.collapsedTick = D.tick, s(D).stats.collapsed += 1, x.push(E.id), T(D, E, "civilization.collapsed", {})) : E.score < 100 ? E.status = i.DECLINING : E.status = i.ACTIVE, h.push(E.id);
      }
      return s(D).stats.updated += h.length, A(D), { created: k, updated: h, collapsed: x, stats: m(D) };
    }
    function c(D, v = {}) {
      let b = s(D), k = [], h = Object.values(D.entities || {}).filter((E) => E.status === "alive");
      if (!h.length) return k;
      let x = $(h, (E) => E.species || "human");
      for (let [E, j] of Object.entries(x)) j.length < (v.minPopulation || o.minPopulation) || Object.values(b.byId).find((w) => w.dominantSpecies === E && w.status !== i.COLLAPSED) || k.push(l(D, { name: `${H(E)} Civilization`, dominantSpecies: E, locationIds: N(j.map((w) => w.locationId).filter(Boolean)) }));
      return k;
    }
    function u(D, v) {
      let b = M(D, v);
      if (!b) return null;
      let k = b.dominantSpecies, h = Object.values(D.entities || {}).filter((E) => E.status === "alive" && (E.species || "human") === k), x = N(h.map((E) => E.locationId).filter(Boolean));
      return b.locationIds = x, b.cityIds = Object.values(D.cities?.byId || {}).filter((E) => x.includes(E.locationId)).map((E) => E.id), b.organizationIds = Object.values(D.organizations?.byId || {}).filter((E) => E.status !== "dissolved" && (!E.homeLocationId || x.includes(E.homeLocationId))).map((E) => E.id), b.familyIds = Object.values(D.families?.byId || {}).filter((E) => E.status !== "extinct").filter((E) => E.members?.some((j) => {
        let w = D.entities[j];
        return w && (w.species || "human") === k;
      })).map((E) => E.id), b.religionIds = Object.values(D.religions?.byId || {}).filter((E) => E.status !== "extinct").filter((E) => E.believers?.some((j) => {
        let w = D.entities[j];
        return w && (w.species || "human") === k;
      })).map((E) => E.id), b.cultureIds = Object.values(D.cultures?.byId || {}).filter((E) => E.ownerType === "species" ? E.ownerId === k : E.ownerType === "city" ? b.cityIds.includes(E.ownerId) : E.ownerType === "organization" ? b.organizationIds.includes(E.ownerId) : E.ownerType === "family" ? b.familyIds.includes(E.ownerId) : false).map((E) => E.id), b;
    }
    function d(D, v) {
      let b = M(D, v);
      if (!b) return null;
      let k = b.dominantSpecies, h = Object.values(D.entities || {}).filter((U) => U.status === "alive" && (U.species || "human") === k), x = b.cityIds.map((U) => D.cities?.byId?.[U]).filter(Boolean), E = b.organizationIds.map((U) => D.organizations?.byId?.[U]).filter(Boolean), j = b.familyIds.map((U) => D.families?.byId?.[U]).filter(Boolean), w = b.religionIds.map((U) => D.religions?.byId?.[U]).filter(Boolean), Y = b.cultureIds.map((U) => D.cultures?.byId?.[U]).filter(Boolean);
      return b.metrics.population = h.length, b.metrics.wealth = Math.round(h.reduce((U, q) => U + Object.values(q.resources || {}).reduce((B, _) => B + Number(_ || 0), 0), 0) + x.reduce((U, q) => U + Number(q.wealth || 0), 0) + E.reduce((U, q) => U + Number(q.assets?.currency || 0), 0)), b.metrics.cities = x.length, b.metrics.organizations = E.length, b.metrics.families = j.length, b.metrics.religions = w.length, b.metrics.culture = Math.round(Y.reduce((U, q) => U + O(Object.values(q.traits || {})), 0)), b.metrics.stability = Math.round(O([O(x.map((U) => U.security || 0)), O(E.map((U) => U.cohesion || 0)), O(j.map((U) => U.reputation || 0))])), b.metrics.knowledge = Math.round(R(Y, "knowledge") + Number(D.economy?.markets?.global?.resources?.knowledge?.supply || 0) * 0.01), b.metrics.military = Math.round(R(Y, "martial") + E.reduce((U, q) => U + Number(q.authority || 0), 0) * 0.1), b.metrics.trade = Math.round(R(Y, "trade") + Number(D.economy?.stats?.transactionVolume || 0) * 1e-3), b.metrics;
    }
    function f(D) {
      let v = D.metrics;
      return Math.round(v.population * 2 + v.wealth * 0.02 + v.cities * 80 + v.organizations * 60 + v.families * 40 + v.religions * 30 + v.culture * 1.5 + v.stability * 3 + v.knowledge * 4 + v.military * 3 + v.trade * 3);
    }
    function y(D) {
      let v = n[0].level;
      for (let b of n) D >= b.minScore && (v = b.level);
      return v;
    }
    function g(D, v) {
      let b = M(D, v);
      if (!b) return [];
      let k = b.cultureIds.map((x) => D.cultures?.byId?.[x]).filter(Boolean), h = {};
      for (let x of k) for (let [E, j] of Object.entries(x.traits || {})) h[E] = (h[E] || 0) + Number(j || 0);
      return Object.entries(h).sort((x, E) => E[1] - x[1]).slice(0, 5).map(([x]) => x);
    }
    function M(D, v) {
      return s(D).byId[v] || null;
    }
    function p(D, v) {
      let b = M(D, v);
      return b ? { civilizationId: v, name: b.name, status: b.status, level: b.level, score: b.score, dominantSpecies: b.dominantSpecies, foundedTick: b.foundedTick, collapsedTick: b.collapsedTick, metrics: { ...b.metrics }, values: [...b.values], cityIds: [...b.cityIds], organizationIds: [...b.organizationIds], familyIds: [...b.familyIds], religionIds: [...b.religionIds], cultureIds: [...b.cultureIds], memory: [...b.memory] } : null;
    }
    function m(D) {
      let v = s(D);
      return { total: Object.keys(v.byId).length, active: Object.values(v.byId).filter((b) => b.status === i.ACTIVE).length, byLevel: F(v.indexes.byLevel), byStatus: F(v.indexes.byStatus), byDominantSpecies: F(v.indexes.byDominantSpecies) };
    }
    function T(D, v, b, k = {}) {
      let h = { id: `civilization_memory_${D.tick}_${v.memory.length + 1}`, tick: D.tick, type: b, payload: { civilizationId: v.id, ...k } };
      return v.memory.push(h), v.memory.length > o.memoryLimit && v.memory.shift(), h;
    }
    function A(D) {
      let v = s(D);
      v.indexes = { byStatus: {}, byLevel: {}, byDominantSpecies: {} };
      for (let b of Object.values(v.byId)) W(v.indexes.byStatus, b.status, b.id), W(v.indexes.byLevel, b.level, b.id), W(v.indexes.byDominantSpecies, b.dominantSpecies, b.id);
    }
    function S(D) {
      let v = Object.values(D.entities || {}).filter((k) => k.status === "alive"), b = {};
      for (let k of v) b[k.species || "human"] = (b[k.species || "human"] || 0) + 1;
      return Object.entries(b).sort((k, h) => h[1] - k[1])[0]?.[0] || "human";
    }
    function V(D, v = {}) {
      let b = v.dominantSpecies || S(D);
      return `${H(b)} Civilization`;
    }
    function $(D, v) {
      let b = {};
      for (let k of D) {
        let h = v(k);
        b[h] || (b[h] = []), b[h].push(k);
      }
      return b;
    }
    function N(D) {
      return Array.from(new Set(D));
    }
    function O(D) {
      let v = (Array.isArray(D) ? D : []).map(Number).filter(Number.isFinite);
      return v.length ? v.reduce((b, k) => b + k, 0) / v.length : 0;
    }
    function R(D, v) {
      return D.reduce((b, k) => b + Number(k.traits?.[v] || 0), 0);
    }
    function F(D) {
      let v = {};
      for (let [b, k] of Object.entries(D || {})) v[b] = k.length;
      return v;
    }
    function W(D, v, b) {
      D[v] || (D[v] = []), D[v].includes(b) || D[v].push(b);
    }
    function H(D) {
      let v = String(D || "unknown");
      return v.charAt(0).toUpperCase() + v.slice(1);
    }
    t.exports = { CIVILIZATION_STATUS: i, CIVILIZATION_LEVELS: n, DEFAULT_CIVILIZATION_OPTIONS: o, ensureCivilizationState: s, createCivilization: l, processCivilizationTick: a, ensureDefaultCivilizations: c, updateCivilizationMembership: u, updateCivilizationMetrics: d, calculateCivilizationScore: f, inferCivilizationLevel: y, getCivilization: M, getCivilizationChronicle: p, getCivilizationStats: m, rebuildCivilizationIndexes: A };
  }), r5 = qe((e, t) => {
    "use strict";
    var r = { LOCKED: "locked", RESEARCHING: "researching", UNLOCKED: "unlocked" }, i = { AGRICULTURE: "agriculture", MINING: "mining", CRAFT: "craft", TRADE: "trade", GOVERNANCE: "governance", MILITARY: "military", MEDICINE: "medicine", KNOWLEDGE: "knowledge", RELIGION: "religion", INFRASTRUCTURE: "infrastructure" }, n = { irrigation: { domain: "agriculture", tier: 1, cost: 120, effects: { foodProduction: 0.08 }, prerequisites: [] }, granary_storage: { domain: "agriculture", tier: 1, cost: 100, effects: { foodStorage: 0.12 }, prerequisites: [] }, bronze_working: { domain: "craft", tier: 1, cost: 160, effects: { craftOutput: 0.08, militaryPower: 0.04 }, prerequisites: [] }, written_records: { domain: "knowledge", tier: 1, cost: 140, effects: { research: 0.08, governance: 0.05 }, prerequisites: [] }, road_building: { domain: "infrastructure", tier: 1, cost: 120, effects: { trade: 0.08, migration: 0.04 }, prerequisites: [] }, formal_law: { domain: "governance", tier: 2, cost: 260, effects: { legitimacy: 0.08, unrestReduction: 0.05 }, prerequisites: ["written_records"] }, iron_tools: { domain: "craft", tier: 2, cost: 320, effects: { miningOutput: 0.1, agricultureOutput: 0.08 }, prerequisites: ["bronze_working"] }, organized_medicine: { domain: "medicine", tier: 2, cost: 260, effects: { mortalityReduction: 0.08 }, prerequisites: ["written_records"] }, military_drill: { domain: "military", tier: 2, cost: 280, effects: { militaryPower: 0.12 }, prerequisites: ["formal_law"] }, accounting: { domain: "trade", tier: 2, cost: 240, effects: { taxEfficiency: 0.08, trade: 0.08 }, prerequisites: ["written_records"] } }, o = { passiveResearch: 1, knowledgeMultiplier: 0.04, cultureKnowledgeMultiplier: 0.03, organizationResearchMultiplier: 0.5, maxResearchPerTick: 80 };
    function s(N) {
      return N.technologies || (N.technologies = { definitions: {}, byCivilization: {}, indexes: { byDomain: {}, byStatus: {}, byCivilization: {} }, stats: { registered: 0, unlocked: 0, researchTicks: 0 } }, l(N)), N.technologies;
    }
    function l(N) {
      let O = s(N);
      return Object.keys(O.definitions).length ? [] : Object.entries(n).map(([R, F]) => a(N, { id: R, ...F }));
    }
    function a(N, O = {}) {
      if (!O.id) throw new Error("Technology requires id");
      let R = s(N), F = { id: O.id, name: O.name || S(O.id), domain: O.domain || i.KNOWLEDGE, tier: Number(O.tier || 1), cost: Number(O.cost || 100), prerequisites: Array.isArray(O.prerequisites) ? [...O.prerequisites] : [], effects: { ...O.effects || {} }, tags: Array.isArray(O.tags) ? [...O.tags] : [] };
      return R.definitions[F.id] = F, R.stats.registered += 1, A(N), F;
    }
    function c(N, O = {}) {
      let R = { ...o, ...O || {} };
      s(N);
      let F = u(N), W = [], H = [];
      for (let D of Object.values(N.civilizations?.byId || {})) {
        if (D.status === "collapsed") continue;
        let v = d(N, D.id, R);
        W.push(...v.researched), H.push(...v.unlocked);
      }
      return s(N).stats.researchTicks += 1, A(N), { initialized: F, researched: W, unlocked: H, stats: T(N) };
    }
    function u(N) {
      let O = s(N), R = [];
      for (let F of Object.values(N.civilizations?.byId || {})) {
        O.byCivilization[F.id] || (O.byCivilization[F.id] = { civilizationId: F.id, techs: {}, activeResearchId: null, researchPool: 0, modifiers: {} }, R.push(F.id));
        for (let W of Object.keys(O.definitions)) O.byCivilization[F.id].techs[W] || (O.byCivilization[F.id].techs[W] = { technologyId: W, status: r.LOCKED, progress: 0, unlockedAt: null });
      }
      return R;
    }
    function d(N, O, R = {}) {
      let F = s(N), W = F.byCivilization[O], H = N.civilizations?.byId?.[O];
      if (!W || !H) return { researched: [], unlocked: [] };
      let D = [], v = [], b = Math.min(R.maxResearchPerTick, f(N, O, R));
      W.researchPool += b;
      let k = W.activeResearchId;
      if ((!k || !g(N, O, k)) && (k = y(N, O), W.activeResearchId = k), !k) return { researched: D, unlocked: v };
      let h = W.techs[k], x = F.definitions[k];
      h.status = r.RESEARCHING;
      let E = Math.min(W.researchPool, x.cost - h.progress);
      return h.progress += E, W.researchPool -= E, D.push({ civilizationId: O, technologyId: k, amount: E, progress: h.progress, cost: x.cost }), h.progress >= x.cost && (h.status = r.UNLOCKED, h.unlockedAt = N.tick, W.activeResearchId = null, F.stats.unlocked += 1, p(N, O, k), v.push({ civilizationId: O, technologyId: k })), { researched: D, unlocked: v };
    }
    function f(N, O, R = {}) {
      let F = N.civilizations?.byId?.[O];
      if (!F) return 0;
      let W = F.cultureIds.map((v) => N.cultures?.byId?.[v]).filter(Boolean).reduce((v, b) => v + Number(b.traits?.knowledge || 0), 0), H = Number(N.economy?.markets?.global?.resources?.knowledge?.supply || 0), D = F.organizationIds.map((v) => N.organizations?.byId?.[v]).filter((v) => ["school", "sect", "church", "company"].includes(v?.type)).length;
      return (R.passiveResearch || 1) + Number(F.metrics?.knowledge || 0) * 0.2 + W * (R.cultureKnowledgeMultiplier || 0.03) + H * (R.knowledgeMultiplier || 0.04) + D * (R.organizationResearchMultiplier || 0.5);
    }
    function y(N, O) {
      let R = s(N), F = R.byCivilization[O], W = N.civilizations?.byId?.[O];
      return !F || !W ? null : Object.values(R.definitions).filter((H) => g(N, O, H.id)).sort((H, D) => M(N, O, D) - M(N, O, H))[0]?.id || null;
    }
    function g(N, O, R) {
      let F = s(N), W = F.byCivilization[O], H = F.definitions[R], D = W?.techs?.[R];
      return !H || !D || D.status === r.UNLOCKED ? false : H.prerequisites.every((v) => W.techs[v]?.status === r.UNLOCKED);
    }
    function M(N, O, R) {
      let F = N.civilizations?.byId?.[O], W = 100 - R.cost * 0.05 - R.tier * 5, H = F?.values || [];
      return H.includes("trade") && R.domain === "trade" && (W += 20), H.includes("order") && R.domain === "governance" && (W += 20), H.includes("martial") && R.domain === "military" && (W += 20), H.includes("knowledge") && R.domain === "knowledge" && (W += 20), F?.metrics?.trade > 100 && R.domain === "trade" && (W += 10), F?.metrics?.military > 100 && R.domain === "military" && (W += 10), W;
    }
    function p(N, O, R) {
      let F = s(N).definitions[R], W = N.civilizations?.byId?.[O];
      if (!F || !W) return null;
      W.meta = { ...W.meta || {} }, W.meta.technologyEffects = W.meta.technologyEffects || {};
      for (let [H, D] of Object.entries(F.effects || {})) W.meta.technologyEffects[H] = Number(W.meta.technologyEffects[H] || 0) + Number(D || 0);
      for (let H of W.cityIds || []) {
        let D = N.cities?.byId?.[H];
        D && (D.meta = { ...D.meta || {} }, D.meta.technologyEffects = { ...D.meta.technologyEffects || {}, ...W.meta.technologyEffects });
      }
      return F;
    }
    function m(N, O) {
      let R = s(N), F = R.byCivilization[O];
      return F ? Object.values(F.techs).map((W) => ({ ...W, definition: R.definitions[W.technologyId] })).sort((W, H) => W.definition.tier - H.definition.tier) : [];
    }
    function T(N) {
      let O = s(N), R = Object.values(O.byCivilization);
      return { definitions: Object.keys(O.definitions).length, civilizations: R.length, unlocked: R.reduce((F, W) => F + Object.values(W.techs).filter((H) => H.status === r.UNLOCKED).length, 0), researching: R.reduce((F, W) => F + Object.values(W.techs).filter((H) => H.status === r.RESEARCHING).length, 0), byDomain: V(O.indexes.byDomain) };
    }
    function A(N) {
      let O = s(N);
      O.indexes = { byDomain: {}, byStatus: {}, byCivilization: {} };
      for (let R of Object.values(O.definitions)) $(O.indexes.byDomain, R.domain, R.id);
      for (let [R, F] of Object.entries(O.byCivilization)) for (let W of Object.values(F.techs || {})) $(O.indexes.byStatus, W.status, W.technologyId), $(O.indexes.byCivilization, R, W.technologyId);
    }
    function S(N) {
      return String(N || "").split("_").map((O) => O.charAt(0).toUpperCase() + O.slice(1)).join(" ");
    }
    function V(N) {
      let O = {};
      for (let [R, F] of Object.entries(N || {})) O[R] = F.length;
      return O;
    }
    function $(N, O, R) {
      N[O] || (N[O] = []), N[O].includes(R) || N[O].push(R);
    }
    t.exports = { TECHNOLOGY_STATUS: r, TECHNOLOGY_DOMAINS: i, DEFAULT_TECHNOLOGIES: n, DEFAULT_TECHNOLOGY_OPTIONS: o, ensureTechnologyState: s, seedDefaultTechnologies: l, registerTechnology: a, processTechnologyTick: c, syncCivilizationTechnologyStates: u, advanceCivilizationResearch: d, chooseNextResearch: y, canResearch: g, getCivilizationTechnologies: m, getTechnologyStats: T, rebuildTechnologyIndexes: A };
  }), i5 = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), i = { PLANNED: "planned", BUILDING: "building", ACTIVE: "active", DAMAGED: "damaged", RUINED: "ruined" }, n = { ROAD: "road", MARKET: "market", WALL: "wall", SCHOOL: "school", TEMPLE: "temple", GRANARY: "granary", WORKSHOP: "workshop", BARRACKS: "barracks", HARBOR: "harbor", HOSPITAL: "hospital" }, o = { road: { cost: 120, buildProgress: 40, maintenance: 1, effects: { trade: 8, migration: 5 } }, market: { cost: 180, buildProgress: 50, maintenance: 2, effects: { trade: 12, wealth: 8 } }, wall: { cost: 260, buildProgress: 65, maintenance: 3, effects: { security: 18, military: 5 } }, school: { cost: 220, buildProgress: 60, maintenance: 3, effects: { knowledge: 15, culture: 6 } }, temple: { cost: 200, buildProgress: 55, maintenance: 2, effects: { faith: 12, legitimacy: 6, culture: 4 } }, granary: { cost: 150, buildProgress: 45, maintenance: 1, effects: { foodStorage: 20, stability: 5 } }, workshop: { cost: 210, buildProgress: 55, maintenance: 2, effects: { craft: 12, wealth: 6 } }, barracks: { cost: 240, buildProgress: 60, maintenance: 3, effects: { military: 15, security: 8 } }, harbor: { cost: 320, buildProgress: 75, maintenance: 4, effects: { trade: 20, migration: 8 } }, hospital: { cost: 280, buildProgress: 70, maintenance: 4, effects: { health: 15, stability: 8 } } }, s = { autoPlan: true, buildRate: 10, decayRate: 0.02, damageDecayThreshold: 35, ruinDecayThreshold: 5, maxProjectsPerCity: 3 };
    function l(R) {
      return R.infrastructure || (R.infrastructure = { byId: {}, indexes: { byCity: {}, byType: {}, byStatus: {} }, stats: { planned: 0, completed: 0, damaged: 0, ruined: 0, maintained: 0 } }), R.infrastructure;
    }
    function a(R, F = {}) {
      if (!F.cityId) throw new Error("Infrastructure requires cityId");
      if (!F.type) throw new Error("Infrastructure requires type");
      let W = R.cities?.byId?.[F.cityId];
      if (!W) throw new Error(`Missing city ${F.cityId}`);
      let H = o[F.type] || { cost: 100, buildProgress: 50, maintenance: 1, effects: {} }, D = l(R), v = F.id || r(R, "infra", "infrastructure.create"), b = { id: v, cityId: F.cityId, locationId: W.locationId, type: F.type, name: F.name || `${W.name} ${F.type}`, status: F.status || i.PLANNED, createdAt: R.tick, completedAt: null, level: Number(F.level || 1), progress: Number(F.progress || 0), condition: Number(F.condition || 100), cost: Number(F.cost || H.cost), buildProgressRequired: Number(F.buildProgressRequired || H.buildProgress), maintenance: Number(F.maintenance || H.maintenance), effects: { ...H.effects, ...F.effects || {} }, memory: [], tags: Array.isArray(F.tags) ? [...F.tags] : [], payload: { ...F.payload || {} } };
      return D.byId[v] = b, D.stats.planned += 1, W.infrastructureIds = Array.isArray(W.infrastructureIds) ? W.infrastructureIds : [], W.infrastructureIds.includes(v) || W.infrastructureIds.push(v), S(R, b, "infrastructure.created", {}), V(R), b;
    }
    function c(R, F = {}) {
      let W = { ...s, ...F || {} }, H = W.autoPlan ? u(R, W) : [], D = [], v = [], b = [];
      for (let k of Object.values(l(R).byId)) k.status !== i.RUINED && ([i.PLANNED, i.BUILDING].includes(k.status) && f(R, k.id, W)?.completed && D.push(k.id), y(R, k.id, W)?.maintained && v.push(k.id), g(R, k.id, W)?.degraded && b.push(k.id));
      return M(R), V(R), { planned: H, built: D, maintained: v, degraded: b, stats: A(R) };
    }
    function u(R, F = {}) {
      let W = [];
      for (let H of Object.values(R.cities?.byId || {})) {
        let D = (H.infrastructureIds || []).map((b) => R.infrastructure?.byId?.[b]).filter(Boolean);
        if (D.filter((b) => [i.PLANNED, i.BUILDING].includes(b.status)).length >= (F.maxProjectsPerCity || s.maxProjectsPerCity)) continue;
        let v = d(R, H);
        v && (D.some((b) => b.type === v && b.status !== i.RUINED) || H.wealth < (o[v]?.cost || 100) * 0.25 || W.push(a(R, { cityId: H.id, type: v })));
      }
      return W;
    }
    function d(R, F) {
      let W = F.meta?.technologyEffects || {};
      return F.population > 50 && !p(R, F.id, n.ROAD) ? n.ROAD : F.wealth > 500 && !p(R, F.id, n.MARKET) ? n.MARKET : F.security < 45 && !p(R, F.id, n.WALL) ? n.WALL : (F.culture || 0) > 15 && !p(R, F.id, n.SCHOOL) ? n.SCHOOL : W.foodStorage && !p(R, F.id, n.GRANARY) ? n.GRANARY : W.mortalityReduction && !p(R, F.id, n.HOSPITAL) ? n.HOSPITAL : p(R, F.id, n.WORKSHOP) ? null : n.WORKSHOP;
    }
    function f(R, F, W = {}) {
      let H = m(R, F);
      if (!H) return null;
      let D = R.cities?.byId?.[H.cityId];
      if (!D) return null;
      H.status = i.BUILDING;
      let v = D.wealth || 0, b = Math.min(v, Math.max(1, H.cost * 0.05));
      D.wealth = Math.max(0, v - b);
      let k = Number(D.meta?.technologyEffects?.infrastructure || 0);
      return H.progress += (W.buildRate || s.buildRate) * (1 + k), H.progress >= H.buildProgressRequired ? (H.progress = H.buildProgressRequired, H.status = i.ACTIVE, H.completedAt = R.tick, l(R).stats.completed += 1, S(R, H, "infrastructure.completed", {}), { completed: true, item: H }) : { completed: false, item: H };
    }
    function y(R, F) {
      let W = m(R, F);
      if (!W || W.status !== i.ACTIVE) return null;
      let H = R.cities?.byId?.[W.cityId];
      return !H || H.wealth < W.maintenance ? { maintained: false } : (H.wealth -= W.maintenance, W.condition = O(W.condition + 0.5, 0, 100), l(R).stats.maintained += 1, { maintained: true });
    }
    function g(R, F, W = {}) {
      let H = m(R, F);
      return !H || H.status === i.RUINED ? null : (H.condition = O(H.condition - (W.decayRate || s.decayRate), 0, 100), H.condition <= (W.ruinDecayThreshold || s.ruinDecayThreshold) ? (H.status = i.RUINED, l(R).stats.ruined += 1, S(R, H, "infrastructure.ruined", {}), { degraded: true, status: H.status }) : H.condition <= (W.damageDecayThreshold || s.damageDecayThreshold) && H.status === i.ACTIVE ? (H.status = i.DAMAGED, l(R).stats.damaged += 1, S(R, H, "infrastructure.damaged", {}), { degraded: true, status: H.status }) : { degraded: false });
    }
    function M(R) {
      for (let F of Object.values(R.cities?.byId || {})) {
        let W = (F.infrastructureIds || []).map((D) => R.infrastructure?.byId?.[D]).filter((D) => D && D.status === i.ACTIVE), H = {};
        for (let D of W) {
          let v = D.condition / 100;
          for (let [b, k] of Object.entries(D.effects || {})) H[b] = Number(H[b] || 0) + Number(k || 0) * D.level * v;
        }
        F.meta = { ...F.meta || {}, infrastructureEffects: H }, F.security = O(Number(F.security || 0) + Number(H.security || 0) * 0.01, 0, 100), F.culture = Number(F.culture || 0) + Number(H.culture || 0) * 0.01;
      }
    }
    function p(R, F, W) {
      return (R.cities?.byId?.[F]?.infrastructureIds || []).some((H) => R.infrastructure?.byId?.[H]?.type === W && R.infrastructure?.byId?.[H]?.status !== i.RUINED);
    }
    function m(R, F) {
      return l(R).byId[F] || null;
    }
    function T(R, F) {
      return Object.values(l(R).byId).filter((W) => W.cityId === F);
    }
    function A(R) {
      let F = l(R);
      return { total: Object.keys(F.byId).length, active: Object.values(F.byId).filter((W) => W.status === i.ACTIVE).length, byType: $(F.indexes.byType), byStatus: $(F.indexes.byStatus) };
    }
    function S(R, F, W, H = {}) {
      let D = { id: `infrastructure_memory_${R.tick}_${F.memory.length + 1}`, tick: R.tick, type: W, payload: { infrastructureId: F.id, cityId: F.cityId, ...H } };
      return F.memory.push(D), F.memory.length > 200 && F.memory.shift(), D;
    }
    function V(R) {
      let F = l(R);
      F.indexes = { byCity: {}, byType: {}, byStatus: {} };
      for (let W of Object.values(F.byId)) N(F.indexes.byCity, W.cityId, W.id), N(F.indexes.byType, W.type, W.id), N(F.indexes.byStatus, W.status, W.id);
    }
    function $(R) {
      let F = {};
      for (let [W, H] of Object.entries(R || {})) F[W] = H.length;
      return F;
    }
    function N(R, F, W) {
      R[F] || (R[F] = []), R[F].includes(W) || R[F].push(W);
    }
    function O(R, F, W) {
      return Math.max(F, Math.min(W, Number(R || 0)));
    }
    t.exports = { INFRASTRUCTURE_STATUS: i, INFRASTRUCTURE_TYPES: n, DEFAULT_INFRASTRUCTURE_DEFS: o, DEFAULT_INFRASTRUCTURE_OPTIONS: s, ensureInfrastructureState: l, createInfrastructure: a, processInfrastructureTick: c, autoPlanInfrastructure: u, buildInfrastructure: f, maintainInfrastructure: y, decayInfrastructure: g, applyInfrastructureEffects: M, getInfrastructure: m, getCityInfrastructure: T, getInfrastructureStats: A, rebuildInfrastructureIndexes: V };
  }), qv = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), i = { DISASTER_RELIEF: "disaster_relief", PUBLIC_WORKS: "public_works", RATIONING: "rationing", SECURITY_CRACKDOWN: "security_crackdown", TAX_ADJUSTMENT: "tax_adjustment", MOBILIZATION: "mobilization" }, n = { responseCooldownTicks: 12, maxResponsesPerGovernmentPerTick: 4, responseMemoryLimit: 160, minimumTreasuryReserve: 100, disasterReliefThreshold: 0.45, publicWorksThreshold: 0.55, rationingThreshold: 0.45, securityThreshold: 0.45, taxAdjustmentThreshold: 0.45, mobilizationThreshold: 0.55, foodDemandPerPerson: 0.35, waterDemandPerPerson: 0.45 };
    function o(q, B) {
      return (!B.environment || typeof B.environment != "object") && (B.environment = c(q?.tick || 0)), (!B.environmentResponseCooldowns || typeof B.environmentResponseCooldowns != "object") && (B.environmentResponseCooldowns = {}), Array.isArray(B.responses) || (B.responses = []), B;
    }
    function s(q, B, _ = {}) {
      o(q, B);
      let Q = { ...n, ..._ || {} }, K = V(q, B), Z = $(q, B, K), P = N(q, B, K, Z), C = j(K.map((oe) => O(q, oe)), Number(q.cities?.pressure?.averageRisk || 0)), I = j(K.map((oe) => U(1 - Number(oe.security ?? 50) / 100, 0, 1)), 0), L = j(K.map((oe) => {
        let ge = q.cities?.pressure?.bySettlement?.[oe.id], we = Number(ge?.migrationAppeal ?? oe.migrationAppeal ?? 50);
        return U((50 - we) / 50, 0, 1);
      }), 0), z = j(K.map((oe) => Number(oe.pressure?.maintenance?.gap ?? oe.maintenance?.gap ?? 0)), 0), G = R(q, Z), J = U(Number(q.economy?.environment?.averageRisk || 0), 0, 1), X = U(Number(q.economy?.environment?.averagePricePressure || 0), 0, 1), le = F(q, Z), de = H(q, B, K, Z, Q), ce = W(P), re = K.filter((oe) => ["declining", "failing"].includes(oe.status)).length, ee = U(C * 0.22 + le.disasterRisk * 0.18 + de.resourcePressure * 0.18 + J * 0.14 + X * 0.1 + G * 0.08 + ce.industrialRisk * 0.07 + I * 0.03, 0, 1), ie = { tick: Number(q.tick || 0), governmentId: B.id, cityIds: K.map((oe) => oe.id), locationIds: Z, subjectCount: Array.isArray(B.subjectEntityIds) ? B.subjectEntityIds.length : 0, cityRisk: Y(C), securityRisk: Y(I), migrationPressure: Y(L), maintenanceGap: Y(z), populationRisk: Y(G), economyRisk: Y(J), pricePressure: Y(X), weatherRisk: Y(le.weatherRisk), disasterRisk: Y(le.disasterRisk), resourcePressure: Y(de.resourcePressure), foodCoverage: Y(de.foodCoverage), waterCoverage: Y(de.waterCoverage), industrialRisk: Y(ce.industrialRisk), stalledIndustries: ce.stalledIndustries, constrainedIndustries: ce.constrainedIndustries, failingCities: re, activeDisasters: le.activeDisasters, totalRisk: Y(ee), recommendedResponses: [] };
      return ie.recommendedResponses = f(B, ie, Q).map((oe) => oe.type), ie;
    }
    function l(q, B, _ = null, Q = {}) {
      o(q, B);
      let K = { ...n, ...Q || {} }, Z = _ || s(q, B, K), P = f(B, Z, K), C = [];
      for (let I of P) {
        if (C.length >= Math.max(0, Number(K.maxResponsesPerGovernmentPerTick || 0))) break;
        if (!b(q, B, I.type, K)) continue;
        let L = y(q, B, I, Z, K);
        L && (C.push(L), B.environmentResponseCooldowns[I.type] = Number(q.tick || 0));
      }
      return C;
    }
    function a(q, B = [], _ = []) {
      if (!B.length) return u(q.tick);
      let Q = {};
      for (let K of B) Q[K.governmentId] = { totalRisk: K.totalRisk, cityRisk: K.cityRisk, economyRisk: K.economyRisk, pricePressure: K.pricePressure, disasterRisk: K.disasterRisk, resourcePressure: K.resourcePressure, recommendedResponses: [...K.recommendedResponses || []] };
      return { tick: Number(q.tick || 0), governments: B.length, highRisk: B.filter((K) => Number(K.totalRisk || 0) >= 0.65).length, averageRisk: Y(w(B.map((K) => K.totalRisk))), averageCityRisk: Y(w(B.map((K) => K.cityRisk))), averageEconomyRisk: Y(w(B.map((K) => K.economyRisk))), averagePricePressure: Y(w(B.map((K) => K.pricePressure))), activeDisasters: B.reduce((K, Z) => K + Number(Z.activeDisasters || 0), 0), stalledIndustries: B.reduce((K, Z) => K + Number(Z.stalledIndustries || 0), 0), migrationPressure: Y(w(B.map((K) => K.migrationPressure))), responses: _.length, byResponseType: E(_.map((K) => K.type)), byGovernment: Q };
    }
    function c(q = 0) {
      return { tick: Number(q || 0), governmentId: null, cityIds: [], locationIds: [], subjectCount: 0, cityRisk: 0, securityRisk: 0, migrationPressure: 0, maintenanceGap: 0, populationRisk: 0, economyRisk: 0, pricePressure: 0, weatherRisk: 0, disasterRisk: 0, resourcePressure: 0, foodCoverage: 1, waterCoverage: 1, industrialRisk: 0, stalledIndustries: 0, constrainedIndustries: 0, failingCities: 0, activeDisasters: 0, totalRisk: 0, recommendedResponses: [] };
    }
    function u(q = 0) {
      return { tick: Number(q || 0), governments: 0, highRisk: 0, averageRisk: 0, averageCityRisk: 0, averageEconomyRisk: 0, averagePricePressure: 0, activeDisasters: 0, stalledIndustries: 0, migrationPressure: 0, responses: 0, byResponseType: {}, byGovernment: {} };
    }
    function d(q) {
      let B = q.governance?.environment || u(q.tick);
      return { ...B, byResponseType: { ...B.byResponseType || {} }, byGovernment: { ...B.byGovernment || {} } };
    }
    function f(q, B, _) {
      let Q = [], K = U(Number(q.unrest || 0) / 100, 0, 1), Z = Math.max(B.totalRisk, B.cityRisk, B.disasterRisk, B.resourcePressure);
      return (B.disasterRisk >= _.disasterReliefThreshold || B.activeDisasters > 0) && Q.push({ type: i.DISASTER_RELIEF, severity: Math.max(Z, B.disasterRisk), reason: "active disaster or severe weather risk" }), (B.resourcePressure >= _.rationingThreshold || B.foodCoverage < 0.7 || B.waterCoverage < 0.7) && Q.push({ type: i.RATIONING, severity: Math.max(Z, B.resourcePressure), reason: "food or water shortage" }), (B.cityRisk >= _.publicWorksThreshold || B.maintenanceGap >= 0.3 || B.failingCities > 0) && Q.push({ type: i.PUBLIC_WORKS, severity: Math.max(Z, B.cityRisk), reason: "city infrastructure or stability pressure" }), (B.securityRisk >= _.securityThreshold || K >= 0.5) && Q.push({ type: i.SECURITY_CRACKDOWN, severity: Math.max(Z, K, B.securityRisk), reason: "security pressure or unrest" }), (B.stalledIndustries > 0 || B.industrialRisk >= _.mobilizationThreshold || B.totalRisk >= _.mobilizationThreshold) && Q.push({ type: i.MOBILIZATION, severity: Math.max(Z, B.industrialRisk), reason: "industrial stoppage or systemic emergency" }), (B.pricePressure >= _.taxAdjustmentThreshold || B.economyRisk >= _.taxAdjustmentThreshold || B.totalRisk >= 0.62 || Number(q.treasury || 0) < Number(_.minimumTreasuryReserve || 0)) && Q.push({ type: i.TAX_ADJUSTMENT, severity: Math.max(Z, B.pricePressure, B.economyRisk), reason: "price pressure or fiscal stress" }), Q.sort((P, C) => k(C.type) - k(P.type) || Number(C.severity || 0) - Number(P.severity || 0));
    }
    function y(q, B, _, Q, K) {
      let Z = { id: r(q, "gov_response", `governance.response.${_.type}`), tick: Number(q.tick || 0), type: _.type, status: "active", governmentId: B.id, organizationId: B.organizationId, cityIds: [...Q.cityIds || []], locationIds: [...Q.locationIds || []], severity: Y(U(_.severity || Q.totalRisk || 0, 0, 1)), reason: _.reason || null, cost: 0, effects: {}, inputs: { totalRisk: Q.totalRisk, cityRisk: Q.cityRisk, disasterRisk: Q.disasterRisk, economyRisk: Q.economyRisk, pricePressure: Q.pricePressure, resourcePressure: Q.resourcePressure, industrialRisk: Q.industrialRisk } };
      if (g(q, B, Z, Q, K) === false) return null;
      for (B.responses.push(Z); B.responses.length > Number(K.responseMemoryLimit || n.responseMemoryLimit); ) B.responses.shift();
      return Array.isArray(q.governance.responseLog) || (q.governance.responseLog = []), q.governance.responseLog.push(Z), Z;
    }
    function g(q, B, _, Q, K) {
      return _.type === i.DISASTER_RELIEF ? M(q, B, _, Q) : _.type === i.RATIONING ? p(q, B, _) : _.type === i.PUBLIC_WORKS ? m(q, B, _) : _.type === i.SECURITY_CRACKDOWN ? T(q, B, _) : _.type === i.TAX_ADJUSTMENT ? A(B, _, Q, K) : _.type === i.MOBILIZATION ? S(q, B, _) : false;
    }
    function M(q, B, _, Q) {
      let K = D(q, B, 30 + _.severity * 180 + Math.max(1, Q.subjectCount || 0) * 1.5);
      return _.cost = K, B.services = U(B.services + _.severity * 8 + K * 0.02, 0, 100), B.legitimacy = U(B.legitimacy + _.severity * 6 + K * 5e-3, 0, 100), B.unrest = U(B.unrest - _.severity * 5, 0, 100), _.effects.treasuryDelta = -K, _.effects.locationRelief = v(q, _.locationIds, K, _.severity), true;
    }
    function p(q, B, _) {
      let Q = q.economy?.markets?.global?.resources?.food;
      _.effects.foodDemandBefore = Q ? Number(Q.demand || 0) : null, Q && (Q.demand = Math.max(1, Q.demand * (1 - _.severity * 0.05))), B.services = U(B.services + _.severity * 3, 0, 100), B.unrest = U(B.unrest + _.severity * 1.8 - Number(B.policies.welfare || 0) * 0.01, 0, 100);
      for (let K of _.locationIds) {
        let Z = q.locations?.[K];
        Z && (Z.meta || (Z.meta = {}), Z.meta.rationingTick = Number(q.tick || 0), Z.meta.rationingSeverity = _.severity);
      }
      return _.effects.foodDemandAfter = Q ? Y(Q.demand) : null, true;
    }
    function m(q, B, _) {
      let Q = D(q, B, 40 + _.severity * 220 + _.cityIds.length * 15);
      _.cost = Q, _.effects.cities = [];
      for (let K of _.cityIds) {
        let Z = q.cities?.byId?.[K];
        if (!Z) continue;
        let P = Math.max(1, Math.round(_.severity * 4 + Q / Math.max(1, _.cityIds.length) * 0.01)), C = Y(_.severity * 4 + Q * 3e-3);
        Z.infrastructure = U(Number(Z.infrastructure || 0) + P, 0, 1e6), Z.stability = U(Number(Z.stability || 0) + C, 0, 100), Z.maintenance && (Z.maintenance.gap = U(Number(Z.maintenance.gap || 0) - _.severity * 0.08, 0, 1)), _.effects.cities.push({ cityId: K, infrastructureGain: P, stabilityGain: C });
      }
      return B.services = U(B.services + _.severity * 4 + Q * 0.01, 0, 100), B.legitimacy = U(B.legitimacy + _.severity * 3, 0, 100), _.effects.treasuryDelta = -Q, true;
    }
    function T(q, B, _) {
      _.effects.policyBefore = { ...B.policies }, B.policies.lawLevel = U(Number(B.policies.lawLevel || 0) + Math.round(_.severity * 8), 0, 100), B.policies.military = U(Number(B.policies.military || 0) + Math.round(_.severity * 5), 0, 100), B.policies.openness = U(Number(B.policies.openness || 0) - Math.round(_.severity * 4), 0, 100), B.enforcement = U(B.enforcement + _.severity * 10, 0, 100), B.unrest = U(B.unrest - _.severity * 9, 0, 100), B.legitimacy = U(B.legitimacy - _.severity * 2.5, 0, 100), _.effects.cities = [];
      for (let Q of _.cityIds) {
        let K = q.cities?.byId?.[Q];
        if (!K) continue;
        let Z = Y(_.severity * 7);
        K.security = U(Number(K.security || 0) + Z, 0, 100), _.effects.cities.push({ cityId: Q, securityGain: Z });
      }
      return _.effects.policyAfter = { ...B.policies }, true;
    }
    function A(q, B, _, Q) {
      let K = Number(q.policies.taxRate || 0), Z = Number(q.treasury || 0) < Number(Q.minimumTreasuryReserve || 0), P = _.totalRisk >= 0.55 || _.pricePressure >= Q.taxAdjustmentThreshold || Number(q.unrest || 0) >= 45, C = K;
      return P ? C = U(K - Math.max(2, Math.round(B.severity * 8)), 0, 80) : Z && (C = U(K + Math.max(1, Math.round(B.severity * 4)), 0, 80)), C === K ? false : (q.policies.taxRate = C, B.effects.policy = "taxRate", B.effects.from = K, B.effects.to = C, B.effects.delta = C - K, true);
    }
    function S(q, B, _) {
      let Q = D(q, B, 25 + _.severity * 150);
      _.cost = Q;
      let K = q.organizations?.byId?.[B.organizationId];
      K && (K.cohesion = U(Number(K.cohesion || 0) + _.severity * 4, 0, 100)), B.policies.military = U(Number(B.policies.military || 0) + Math.round(_.severity * 6), 0, 100), B.enforcement = U(B.enforcement + _.severity * 6, 0, 100), _.effects.cities = [];
      for (let Z of _.cityIds) {
        let P = q.cities?.byId?.[Z];
        if (!P) continue;
        let C = Y(_.severity * 4);
        P.security = U(Number(P.security || 0) + C, 0, 100), _.effects.cities.push({ cityId: Z, securityGain: C });
      }
      return _.effects.treasuryDelta = -Q, true;
    }
    function V(q, B) {
      let _ = new Set(B.cityIds || []);
      for (let Q of Object.values(q.cities?.byId || {})) (Q.rulerOrganizationId === B.organizationId || Q.organizationIds?.includes(B.organizationId)) && _.add(Q.id);
      return [..._].map((Q) => q.cities?.byId?.[Q]).filter(Boolean).sort((Q, K) => String(Q.id).localeCompare(String(K.id)));
    }
    function $(q, B, _) {
      let Q = /* @__PURE__ */ new Set(), K = q.organizations?.byId?.[B.organizationId];
      K?.homeLocationId && Q.add(K.homeLocationId);
      for (let Z of _ || []) Z.locationId && Q.add(Z.locationId);
      for (let Z of B.subjectEntityIds || []) q.entities?.[Z]?.locationId && Q.add(q.entities[Z].locationId);
      return [...Q].sort();
    }
    function N(q, B, _, Q) {
      let K = new Set((_ || []).flatMap((P) => Array.isArray(P.industryIds) ? P.industryIds : [])), Z = new Set(Q || []);
      return Object.values(q.economy?.industries || {}).filter((P) => P.ownerId === B.organizationId || K.has(P.id) || Z.has(P.locationId));
    }
    function O(q, B) {
      return U(Number(q.cities?.pressure?.bySettlement?.[B.id]?.riskScore ?? B.risk ?? B.pressure?.riskScore ?? 0), 0, 1);
    }
    function R(q, B) {
      let _ = (B || []).map((Q) => Number(q.population?.environment?.byLocation?.[Q]?.averageRisk)).filter(Number.isFinite);
      return U(_.length ? w(_) : Number(q.population?.environment?.averageRisk || 0), 0, 1);
    }
    function F(q, B) {
      let _ = new Set(B || []), Q = [..._].map((Z) => x(q.natural?.weather?.byLocation?.[Z]?.type, q.natural?.weather?.byLocation?.[Z]?.severity)), K = Object.values(q.natural?.disasters?.active || {}).filter((Z) => !_.size || _.has(Z.locationId));
      return { weatherRisk: j(Q, 0), disasterRisk: U(K.reduce((Z, P) => Z + Number(P.severity || 0) * 0.55, 0), 0, 1), activeDisasters: K.length };
    }
    function W(q) {
      let B = q || [], _ = B.filter((Z) => Z.status === "stalled").length, Q = B.filter((Z) => ["constrained", "declining"].includes(Z.status)).length, K = B.map((Z) => Number(Z.environment?.riskScore ?? (Z.status === "stalled" ? 1 : Z.status === "declining" ? 0.7 : Z.status === "constrained" ? 0.45 : 0))).filter(Number.isFinite);
      return { stalledIndustries: _, constrainedIndustries: Q, industrialRisk: U(j(K, 0), 0, 1) };
    }
    function H(q, B, _, Q, K) {
      let Z = [], P = [], C = [];
      for (let z of _ || []) Number.isFinite(Number(z.pressure?.foodCoverage)) && Z.push(Number(z.pressure.foodCoverage)), Number.isFinite(Number(z.pressure?.waterCoverage)) && P.push(Number(z.pressure.waterCoverage)), Number.isFinite(Number(z.pressure?.resourcePressure)) && C.push(Number(z.pressure.resourcePressure));
      if (!C.length) {
        let z = Math.max(1, (B.subjectEntityIds || []).length);
        for (let G of Q || []) {
          let J = q.locations?.[G]?.resources || {}, X = U(Number(J.food || 0) / Math.max(10, z * Number(K.foodDemandPerPerson || 0.35)), 0, 2), le = U(Number(J.water || 0) / Math.max(10, z * Number(K.waterDemandPerPerson || 0.45)), 0, 2);
          Z.push(X), P.push(le), C.push(U((1 - Math.min(1, X)) * 0.55 + (1 - Math.min(1, le)) * 0.45, 0, 1));
        }
      }
      let I = j(Z, 1), L = j(P, 1);
      return { foodCoverage: I, waterCoverage: L, resourcePressure: j(C, U((1 - Math.min(1, I)) * 0.55 + (1 - Math.min(1, L)) * 0.45, 0, 1)) };
    }
    function D(q, B, _) {
      let Q = Math.min(Math.max(0, Math.round(_)), Math.max(0, Math.round(Number(B.treasury || 0))));
      B.treasury = Math.max(0, Number(B.treasury || 0) - Q);
      let K = q.organizations?.byId?.[B.organizationId];
      return K?.assets && (K.assets.currency = Math.max(0, Number(K.assets.currency || 0) - Q)), Q;
    }
    function v(q, B, _, Q) {
      let K = (B || []).map((P) => q.locations?.[P]).filter(Boolean);
      if (!K.length) return [];
      let Z = [];
      for (let P of K) {
        P.resources || (P.resources = {});
        let C = Y(_ / K.length * 0.28 + Q * 12), I = Y(_ / K.length * 0.32 + Q * 14);
        P.resources.food = Y(Number(P.resources.food || 0) + C), P.resources.water = Y(Number(P.resources.water || 0) + I), Z.push({ locationId: P.id, food: C, water: I });
      }
      return Z;
    }
    function b(q, B, _, Q) {
      let K = B.environmentResponseCooldowns?.[_];
      return K === void 0 || Number(q.tick || 0) - Number(K) >= Number(Q.responseCooldownTicks || 0);
    }
    function k(q) {
      return { disaster_relief: 100, rationing: 90, public_works: 80, security_crackdown: 70, mobilization: 60, tax_adjustment: 50 }[q] || 0;
    }
    function h(q, B) {
      for (; q.responseLog.length > Math.max(0, Number(B || n.responseMemoryLimit) * 2); ) q.responseLog.shift();
    }
    function x(q, B) {
      let _ = { clear: 0, cloudy: 0.02, rain: 0.06, storm: 0.55, snow: 0.25, drought: 0.65, heatwave: 0.5, cold_snap: 0.45 }[q] || 0.04;
      return U(_ + Number(B || 0) * 0.28, 0, 1);
    }
    function E(q) {
      let B = {};
      for (let _ of q || []) B[_] = Number(B[_] || 0) + 1;
      return B;
    }
    function j(q, B) {
      let _ = (q || []).map(Number).filter(Number.isFinite);
      return _.length ? w(_) : B;
    }
    function w(q) {
      let B = (q || []).map(Number).filter(Number.isFinite);
      return B.length ? B.reduce((_, Q) => _ + Q, 0) / B.length : 0;
    }
    function Y(q, B = 3) {
      let _ = 10 ** B;
      return Math.round(Number(q || 0) * _) / _;
    }
    function U(q, B, _) {
      return Math.max(B, Math.min(_, Number(q || 0)));
    }
    t.exports = { GOVERNANCE_RESPONSE_TYPES: i, DEFAULT_GOVERNANCE_ENVIRONMENT_OPTIONS: n, ensureGovernmentEnvironmentFields: o, calculateGovernmentEnvironment: s, applyGovernanceEnvironmentResponses: l, summarizeGovernanceEnvironment: a, createEmptyGovernmentEnvironment: c, createEmptyGovernanceEnvironmentSummary: u, getGovernanceEnvironmentSummary: d, trimGovernanceResponseLog: h };
  }), n5 = qe((e, t) => {
    "use strict";
    var { createInformation: r, INFORMATION_TYPES: i } = es(), { createOpportunity: n, OPPORTUNITY_TYPES: o } = hp(), { GOVERNANCE_RESPONSE_TYPES: s, DEFAULT_GOVERNANCE_ENVIRONMENT_OPTIONS: l, ensureGovernmentEnvironmentFields: a, calculateGovernmentEnvironment: c, applyGovernanceEnvironmentResponses: u, summarizeGovernanceEnvironment: d, createEmptyGovernanceEnvironmentSummary: f, getGovernanceEnvironmentSummary: y, trimGovernanceResponseLog: g } = qv(), M = { ACTIVE: "active", UNSTABLE: "unstable", COLLAPSED: "collapsed" }, p = { TAX_RATE: "taxRate", LAW_LEVEL: "lawLevel", WELFARE: "welfare", MILITARY: "military", OPENNESS: "openness" }, m = { unrestThreshold: 70, collapseLegitimacy: 5, taxEfficiency: 0.08, ...l, defaultPolicies: { taxRate: 12, lawLevel: 50, welfare: 20, military: 30, openness: 40 } };
    function T(q) {
      q.governance || (q.governance = { governments: {}, indexes: { byStatus: {}, byOrganization: {}, byCity: {} }, environment: f(q.tick), responseLog: [], stats: k() });
      let B = q.governance;
      (!B.governments || typeof B.governments != "object") && (B.governments = {}), (!B.indexes || typeof B.indexes != "object") && (B.indexes = { byStatus: {}, byOrganization: {}, byCity: {} }), (!B.environment || typeof B.environment != "object") && (B.environment = f(q.tick)), Array.isArray(B.responseLog) || (B.responseLog = []), (!B.stats || typeof B.stats != "object") && (B.stats = k()), h(B.stats);
      for (let _ of Object.values(B.governments)) a(q, _);
      return B;
    }
    function A(q, B = {}) {
      if (!B.organizationId) throw new Error("Government requires organizationId");
      let _ = q.organizations?.byId?.[B.organizationId];
      if (!_) throw new Error(`Missing organization ${B.organizationId}`);
      let Q = T(q), K = B.id || `government_${B.organizationId}`, Z = { id: K, organizationId: B.organizationId, name: B.name || `${_.name} Government`, status: B.status || M.ACTIVE, foundedTick: B.foundedTick ?? q.tick, collapsedTick: null, cityIds: Array.isArray(B.cityIds) ? [...B.cityIds] : [], subjectEntityIds: [], policies: { ...m.defaultPolicies, ...B.policies || {} }, treasury: Number(B.treasury ?? _.assets?.currency ?? 0), legitimacy: Number(B.legitimacy ?? Math.min(100, Number(_.reputation || 0) * 0.1 + Number(_.authority || 0) * 0.5)), unrest: Number(B.unrest || 10), enforcement: Number(B.enforcement || 30), services: Number(B.services || 20), memory: [], meta: { ...B.meta || {} } };
      return a(q, Z), Q.governments[K] = Z, Q.stats.created += 1, v(q, Z, "government.created", {}), b(q), Z;
    }
    function S(q, B = {}) {
      let _ = { ...m, ...B || {} }, Q = V(q, _), K = [], Z = [], P = [], C = [], I = [], L = 0;
      for (let J of Object.values(T(q).governments)) {
        if (a(q, J), J.status === M.COLLAPSED) continue;
        $(q, J.id);
        let X = c(q, J, _);
        J.environment = X, C.push({ governmentId: J.id, ...X });
        let le = N(q, J.id, _);
        L += le, O(q, J.id, _, X);
        let de = u(q, J, X, _);
        for (let ce of de) v(q, J, `government.response.${ce.type}`, { responseId: ce.id, severity: ce.severity, cost: ce.cost, effects: ce.effects });
        if (I.push(...de), J.unrest >= _.unrestThreshold) {
          let ce = R(q, J);
          ce && Z.push(ce);
        }
        J.legitimacy <= _.collapseLegitimacy && J.unrest >= 90 ? (J.status = M.COLLAPSED, J.collapsedTick = q.tick, P.push(J.id), T(q).stats.collapsed += 1, v(q, J, "government.collapsed", { environment: X })) : J.unrest >= 50 || J.legitimacy < 25 || X.totalRisk >= 0.72 ? J.status = M.UNSTABLE : J.status = M.ACTIVE, K.push(J.id);
      }
      let z = T(q), G = d(q, C, I);
      z.environment = G, z.stats.updated += K.length, z.stats.unrestEvents += Z.length, z.stats.taxCollected += L, z.stats.environmentUpdates += C.length, z.stats.environmentResponses += I.length;
      for (let J of I) x(z.stats, J.type);
      return g(z, _.responseMemoryLimit), b(q), { created: Q, updated: K, unrest: Z, collapsed: P, taxCollected: L, environment: G, responses: I, stats: H(q) };
    }
    function V(q, B = {}) {
      let _ = [], Q = new Set(Object.values(T(q).governments).map((K) => K.organizationId));
      for (let K of Object.values(q.organizations?.byId || {})) K.status !== "dissolved" && ["state", "gang"].includes(K.type) && (Q.has(K.id) || _.push(A(q, { organizationId: K.id, cityIds: Object.values(q.cities?.byId || {}).filter((Z) => Z.rulerOrganizationId === K.id || Z.organizationIds?.includes(K.id)).map((Z) => Z.id), policies: K.type === "gang" ? { taxRate: 20, lawLevel: 20, welfare: 5, military: 45, openness: 20 } : B.defaultPolicies })));
      return _;
    }
    function $(q, B) {
      let _ = W(q, B);
      if (!_) return null;
      let Q = q.organizations?.byId?.[_.organizationId], K = /* @__PURE__ */ new Set();
      Q?.homeLocationId && K.add(Q.homeLocationId);
      for (let P of _.cityIds || []) {
        let C = q.cities?.byId?.[P];
        C?.locationId && K.add(C.locationId);
      }
      let Z = Object.values(q.cities?.byId || {}).filter((P) => P.rulerOrganizationId === _.organizationId || P.organizationIds?.includes(_.organizationId));
      for (let P of Z) _.cityIds = E([..._.cityIds, P.id]), P.locationId && K.add(P.locationId);
      return _.subjectEntityIds = Object.values(q.entities || {}).filter((P) => P.status === "alive" && K.has(P.locationId)).map((P) => P.id), _;
    }
    function N(q, B, _ = {}) {
      let Q = W(q, B);
      if (!Q) return 0;
      let K = U(Q.policies.taxRate, 0, 80) / 100, Z = 0;
      for (let C of Q.subjectEntityIds || []) {
        let I = q.entities[C];
        if (!I || I.meta?.manualControl) continue;
        let L = Number(I.resources?.currency || 0), z = Math.floor(L * K * (_.taxEfficiency || m.taxEfficiency));
        z <= 0 || (I.resources.currency = L - z, Z += z);
      }
      Q.treasury += Z;
      let P = q.organizations?.byId?.[Q.organizationId];
      return P && (P.assets.currency = Number(P.assets?.currency || 0) + Z), Z > 0 && v(q, Q, "government.tax_collected", { amount: Z }), Z;
    }
    function O(q, B, _ = {}, Q = null) {
      let K = W(q, B);
      if (!K) return null;
      let Z = q.organizations?.byId?.[K.organizationId], P = K.policies, C = j((K.cityIds || []).map((le) => q.cities?.byId?.[le]?.security || 0)), I = j((K.subjectEntityIds || []).map((le) => Number(q.entities[le]?.meta?.happiness ?? 50))), L = Number(Z?.cohesion || 50), z = Number(Z?.reputation || 0), G = Q || K.environment || {}, J = Number(G.totalRisk || 0) * 1.25 + Number(G.pricePressure || 0) * 0.35, X = Number(G.totalRisk || 0) * 2 + Number(G.resourcePressure || 0) * 1.4 + Number(G.pricePressure || 0) * 0.8 + Number(G.migrationPressure || 0) * 0.7;
      return K.enforcement = U((P.lawLevel || 0) * 0.5 + (P.military || 0) * 0.4 + C * 0.1, 0, 100), K.services = U((P.welfare || 0) * 0.6 + (K.treasury > 1e3 ? 10 : 0), 0, 100), K.legitimacy = U(K.legitimacy + I * 0.02 + L * 0.02 + z * 2e-3 + K.services * 0.03 - P.taxRate * 0.05 - K.unrest * 0.03 - J, 0, 100), K.unrest = U(K.unrest + P.taxRate * 0.04 - K.enforcement * 0.02 - K.services * 0.02 - I * 0.015 + (K.legitimacy < 25 ? 0.8 : -0.1) + X, 0, 100), K;
    }
    function R(q, B) {
      return Object.values(q.opportunities?.byId || {}).find((_) => _.status === "active" && _.type === "crisis" && _.payload?.governmentId === B.id) ? null : n(q, { type: o.CRISIS, title: `unrest crisis: ${B.name}`, locationId: q.organizations?.byId?.[B.organizationId]?.homeLocationId || null, targetId: B.id, difficulty: Math.round(B.unrest), importance: 120, risk: { revolt: B.unrest }, reward: { reputation: 100 }, tags: ["governance", "unrest"], payload: { governmentId: B.id, unrest: B.unrest, legitimacy: B.legitimacy } });
    }
    function F(q, B, _, Q) {
      let K = W(q, B);
      if (!K) throw new Error(`Missing government ${B}`);
      return K.policies[_] = Number(Q), v(q, K, "government.policy_changed", { key: _, value: Q }), K;
    }
    function W(q, B) {
      return T(q).governments[B] || null;
    }
    function H(q) {
      let B = T(q);
      return { total: Object.keys(B.governments).length, active: Object.values(B.governments).filter((_) => _.status === M.ACTIVE).length, unstable: Object.values(B.governments).filter((_) => _.status === M.UNSTABLE).length, collapsed: Object.values(B.governments).filter((_) => _.status === M.COLLAPSED).length, byStatus: w(B.indexes.byStatus), environment: y(q) };
    }
    function D(q, B) {
      let _ = W(q, B);
      return _ ? (a(q, _), { governmentId: B, name: _.name, status: _.status, organizationId: _.organizationId, foundedTick: _.foundedTick, collapsedTick: _.collapsedTick, policies: { ..._.policies }, treasury: _.treasury, legitimacy: _.legitimacy, unrest: _.unrest, enforcement: _.enforcement, services: _.services, cityIds: [..._.cityIds], subjectCount: _.subjectEntityIds.length, environment: { ..._.environment }, responses: [..._.responses], memory: [..._.memory] }) : null;
    }
    function v(q, B, _, Q = {}) {
      let K = { id: `government_memory_${q.tick}_${B.memory.length + 1}`, tick: q.tick, type: _, payload: { governmentId: B.id, ...Q } };
      B.memory.push(K), B.memory.length > 500 && B.memory.shift();
      try {
        r(q, { type: i.REPORT, summary: _, content: `${_} for ${B.name}`, confidence: 75, spreadability: 50, tags: ["governance", _], payload: K.payload });
      } catch {
      }
      return K;
    }
    function b(q) {
      let B = T(q);
      B.indexes = { byStatus: {}, byOrganization: {}, byCity: {} };
      for (let _ of Object.values(B.governments)) {
        Y(B.indexes.byStatus, _.status, _.id), Y(B.indexes.byOrganization, _.organizationId, _.id);
        for (let Q of _.cityIds || []) Y(B.indexes.byCity, Q, _.id);
      }
    }
    function k() {
      return { created: 0, updated: 0, collapsed: 0, unrestEvents: 0, taxCollected: 0, environmentUpdates: 0, environmentResponses: 0, disasterRelief: 0, rationing: 0, publicWorks: 0, securityCrackdowns: 0, taxAdjustments: 0, mobilizations: 0 };
    }
    function h(q) {
      let B = k();
      for (let [_, Q] of Object.entries(B)) q[_] === void 0 && (q[_] = Q);
      return q;
    }
    function x(q, B) {
      let _ = { disaster_relief: "disasterRelief", public_works: "publicWorks", rationing: "rationing", security_crackdown: "securityCrackdowns", tax_adjustment: "taxAdjustments", mobilization: "mobilizations" }[B];
      _ && (q[_] = Number(q[_] || 0) + 1);
    }
    function E(q) {
      return Array.from(new Set(q));
    }
    function j(q) {
      let B = (Array.isArray(q) ? q : []).map(Number).filter(Number.isFinite);
      return B.length ? B.reduce((_, Q) => _ + Q, 0) / B.length : 0;
    }
    function w(q) {
      let B = {};
      for (let [_, Q] of Object.entries(q || {})) B[_] = Q.length;
      return B;
    }
    function Y(q, B, _) {
      q[B] || (q[B] = []), q[B].includes(_) || q[B].push(_);
    }
    function U(q, B, _) {
      return Math.max(B, Math.min(_, Number(q || 0)));
    }
    t.exports = { GOVERNMENT_STATUS: M, POLICY_KEYS: p, GOVERNANCE_RESPONSE_TYPES: s, DEFAULT_GOVERNANCE_OPTIONS: m, ensureGovernanceState: T, createGovernment: A, processGovernanceTick: S, syncGovernmentsFromOrganizations: V, updateGovernmentSubjects: $, updateGovernmentMetrics: O, calculateGovernmentEnvironment: c, applyGovernanceEnvironmentResponses: u, collectTaxes: N, setPolicy: F, getGovernment: W, getGovernmentChronicle: D, getGovernanceStats: H, getGovernanceEnvironmentSummary: y, rebuildGovernanceIndexes: b };
  }), Gv = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), i = 1, n = { DISASTER_RELIEF: "disaster_relief", PUBLIC_WORKS: "public_works", RATIONING: "rationing", SECURITY_CRACKDOWN: "security_crackdown", TAX_ADJUSTMENT: "tax_adjustment", MOBILIZATION: "mobilization" }, o = { maxGovernanceResponseIds: 3e3, defaultDurationTicks: 8, minimumProgressPerTick: 4, maximumProgressPerTick: 28 };
    function s(S) {
      return (!S.processes || typeof S.processes != "object") && (S.processes = { byId: {}, indexes: { byType: {}, byStatus: {}, byParticipant: {}, byOwner: {} }, consumedMemoryIds: [], stats: { created: 0, updated: 0, resolved: 0, stalled: 0, pruned: 0 } }), Array.isArray(S.processes.consumedGovernanceResponseIds) || (S.processes.consumedGovernanceResponseIds = []), (!S.processes.stats || typeof S.processes.stats != "object") && (S.processes.stats = { created: 0, updated: 0, resolved: 0, stalled: 0, pruned: 0 }), S.processes.stats.governanceResponsesIngested === void 0 && (S.processes.stats.governanceResponsesIngested = 0), S.processes.stats.governanceProcessesAdvanced === void 0 && (S.processes.stats.governanceProcessesAdvanced = 0), S.processes;
    }
    function l(S, V = {}, $ = {}) {
      let N = s(S), O = { ...o, ...V || {} }, R = new Set(N.consumedGovernanceResponseIds || []), F = [], W = [], H = (Array.isArray(S.governance?.responseLog) ? S.governance.responseLog : []).filter((D) => D && D.id).sort(M);
      for (let D of H) {
        if (R.has(D.id)) continue;
        let v = a(S, D, $.processType || "governance_response");
        if (!v) {
          R.add(D.id);
          continue;
        }
        let b = $.findActiveProcess?.(S, v.type, v.ownerType, v.ownerId, v.key) || null;
        b || (b = $.createProcess(S, { id: r(S, "process", `process.${v.type}`), type: v.type, title: v.title, ownerType: v.ownerType, ownerId: v.ownerId, participants: v.participants, sourceIds: [D.id], tags: v.tags, payload: v.payload }), F.push(b)), c(b, D, v), $.addProcessStep(S, b.id, { tick: D.tick ?? S.tick, sourceId: D.id, type: `governance.response.${D.type}`, importance: v.importance, participants: v.participants, payload: v.payload }, V), W.push(b), R.add(D.id);
      }
      return N.consumedGovernanceResponseIds = Array.from(R).slice(-Number(O.maxGovernanceResponseIds || o.maxGovernanceResponseIds)), N.stats.governanceResponsesIngested += W.length, { created: F, updated: W };
    }
    function a(S, V, $) {
      let N = V.governmentId ? S.governance?.governments?.[V.governmentId] : null, O = String(V.type || "").trim();
      if (!O) return null;
      let R = V.governmentId || V.organizationId || "world", F = p(V.cityIds), W = p(V.locationIds), H = f(S, V, N), D = `governance:${R}:${O}:${F.join("|") || W.join("|") || "world"}`, v = A(Number(V.severity || V.inputs?.totalRisk || 0.1), 0, 1);
      return { type: $, key: D, title: `${O}: ${N?.name || R}`, ownerType: "government", ownerId: R, participants: H, tags: ["governance", "governance_response", O], importance: g(O, v), payload: { version: i, key: D, responseType: O, governmentId: R, organizationId: V.organizationId || N?.organizationId || null, cityIds: F, locationIds: W, severity: v, startedByResponseId: V.id, lastResponseId: V.id, lastResponseTick: Number(V.tick ?? S.tick ?? 0), responseCount: 1, durationTicks: y(O, v), ticksAdvanced: 0, effectsApplied: {} } };
    }
    function c(S, V, $) {
      return (!S.payload || typeof S.payload != "object") && (S.payload = {}), S.payload.version = i, S.payload.key = $.key, S.payload.responseType = $.payload.responseType, S.payload.governmentId = $.payload.governmentId, S.payload.organizationId = $.payload.organizationId, S.payload.cityIds = m([...S.payload.cityIds || [], ...$.payload.cityIds || []]), S.payload.locationIds = m([...S.payload.locationIds || [], ...$.payload.locationIds || []]), S.payload.severity = Math.max(Number(S.payload.severity || 0), Number($.payload.severity || 0)), S.payload.durationTicks = Math.max(Number(S.payload.durationTicks || 0), Number($.payload.durationTicks || 0)), S.payload.lastResponseId = V.id, S.payload.lastResponseTick = Number(V.tick ?? 0), S.payload.responseCount = Number(S.payload.responseCount || 0) + 1, S;
    }
    function u(S, V, $ = {}) {
      s(S);
      let N = { ...o, ...$ || {} }, O = V.payload || {}, R = A(Number(O.severity || 0.1), 0, 1), F = Math.max(2, Number(O.durationTicks || N.defaultDurationTicks || 8)), W = A(100 / F * (0.75 + R * 0.5), N.minimumProgressPerTick, N.maximumProgressPerTick), H = d(S, V, W, N);
      V.progress = A(Number(V.progress || 0) + W, 0, 100), V.lastUpdatedAt = S.tick, V.payload.ticksAdvanced = Number(V.payload.ticksAdvanced || 0) + 1, V.payload.lastTickEffects = H, (!V.payload.effectsApplied || typeof V.payload.effectsApplied != "object") && (V.payload.effectsApplied = {});
      for (let [D, v] of Object.entries(H || {})) typeof v == "number" && (V.payload.effectsApplied[D] = T(Number(V.payload.effectsApplied[D] || 0) + v));
      return S.processes.stats.governanceProcessesAdvanced += 1, V;
    }
    function d(S, V, $, N = {}) {
      let O = V.payload || {}, R = O.responseType, F = A(Number(O.severity || 0.1), 0, 1), W = O.governmentId ? S.governance?.governments?.[O.governmentId] : null, H = O.organizationId ? S.organizations?.byId?.[O.organizationId] : null, D = p(O.cityIds), v = p(O.locationIds), b = A($ / 100, 0.01, 0.35) * (0.8 + F), k = {};
      if (R === n.DISASTER_RELIEF) {
        for (let h of v) {
          let x = S.locations?.[h];
          if (!x) continue;
          x.resources || (x.resources = {});
          let E = T(12 * b, 3), j = T(14 * b, 3);
          x.resources.food = T(Number(x.resources.food || 0) + E, 3), x.resources.water = T(Number(x.resources.water || 0) + j, 3), k.foodAdded = T(Number(k.foodAdded || 0) + E, 3), k.waterAdded = T(Number(k.waterAdded || 0) + j, 3);
        }
        W && (W.services = A(Number(W.services || 0) + 4 * b, 0, 100), W.legitimacy = A(Number(W.legitimacy || 0) + 2 * b, 0, 100), W.unrest = A(Number(W.unrest || 0) - 3 * b, 0, 100), k.unrestDelta = T(Number(k.unrestDelta || 0) - 3 * b, 3));
      }
      if (R === n.PUBLIC_WORKS) for (let h of D) {
        let x = S.cities?.byId?.[h];
        if (!x) continue;
        let E = T(5 * b, 3), j = T(3 * b, 3);
        x.infrastructure = T(A(Number(x.infrastructure || 0) + E, 0, 1e6), 3), x.stability = T(A(Number(x.stability || 0) + j, 0, 100), 3), x.maintenance && (x.maintenance.gap = T(A(Number(x.maintenance.gap || 0) - 0.04 * b, 0, 1), 3)), k.infrastructureGain = T(Number(k.infrastructureGain || 0) + E, 3), k.stabilityGain = T(Number(k.stabilityGain || 0) + j, 3);
      }
      if (R === n.RATIONING) {
        let h = S.economy?.markets?.global?.resources?.food;
        if (h) {
          let x = Number(h.demand || 0);
          h.demand = T(Math.max(1, x * (1 - 0.035 * b)), 3), k.foodDemandReduced = T(x - h.demand, 3);
        }
        for (let x of v) {
          let E = S.locations?.[x];
          E && (E.meta || (E.meta = {}), E.meta.rationingProcessTick = Number(S.tick || 0), E.meta.rationingProcessSeverity = F);
        }
      }
      if (R === n.SECURITY_CRACKDOWN) {
        for (let h of D) {
          let x = S.cities?.byId?.[h];
          if (!x) continue;
          let E = T(4 * b, 3);
          x.security = T(A(Number(x.security || 0) + E, 0, 100), 3), k.securityGain = T(Number(k.securityGain || 0) + E, 3);
        }
        W && (W.enforcement = A(Number(W.enforcement || 0) + 4 * b, 0, 100), W.unrest = A(Number(W.unrest || 0) - 4 * b, 0, 100), W.legitimacy = A(Number(W.legitimacy || 0) - 0.8 * b, 0, 100), k.unrestDelta = T(Number(k.unrestDelta || 0) - 4 * b, 3));
      }
      if (R === n.TAX_ADJUSTMENT && W) {
        let h = Number(W.policies?.taxRate || 0) <= 40 ? 2 : 0.5;
        W.legitimacy = A(Number(W.legitimacy || 0) + h * b, 0, 100), W.unrest = A(Number(W.unrest || 0) - h * b, 0, 100), k.unrestDelta = T(Number(k.unrestDelta || 0) - h * b, 3);
      }
      if (R === n.MOBILIZATION) {
        H && (H.cohesion = A(Number(H.cohesion || 0) + 3 * b, 0, 100), k.cohesionGain = T(3 * b, 3)), W && (W.enforcement = A(Number(W.enforcement || 0) + 3 * b, 0, 100), W.services = A(Number(W.services || 0) + 1.5 * b, 0, 100));
        for (let h of D) {
          let x = S.cities?.byId?.[h];
          if (!x) continue;
          let E = T(2.5 * b, 3);
          x.security = T(A(Number(x.security || 0) + E, 0, 100), 3), k.securityGain = T(Number(k.securityGain || 0) + E, 3);
        }
      }
      return k;
    }
    function f(S, V, $ = null) {
      let N = /* @__PURE__ */ new Set();
      for (let R of V.participants || []) N.add(R);
      for (let R of $?.subjectEntityIds || []) N.add(R);
      let O = V.organizationId ? S.organizations?.byId?.[V.organizationId] : null;
      return O?.leaderId && N.add(O.leaderId), Array.from(N).filter(Boolean).slice(0, 200);
    }
    function y(S, V) {
      let $ = { disaster_relief: 6, rationing: 8, public_works: 14, security_crackdown: 7, tax_adjustment: 5, mobilization: 10 }[S] || o.defaultDurationTicks;
      return Math.max(2, Math.round($ * (0.8 + A(V, 0, 1) * 0.6)));
    }
    function g(S, V) {
      let $ = { disaster_relief: 110, rationing: 85, public_works: 95, security_crackdown: 90, tax_adjustment: 60, mobilization: 100 }[S] || 50;
      return Math.round($ * (0.8 + A(V, 0, 1) * 0.4));
    }
    function M(S, V) {
      return Number(S.tick || 0) - Number(V.tick || 0) || String(S.id).localeCompare(String(V.id));
    }
    function p(S) {
      return Array.isArray(S) ? S.map((V) => String(V || "").trim()).filter(Boolean).sort() : [];
    }
    function m(S) {
      return Array.from(new Set((S || []).filter(Boolean))).sort();
    }
    function T(S, V = 3) {
      let $ = 10 ** V;
      return Math.round(Number(S || 0) * $) / $;
    }
    function A(S, V, $) {
      return Math.max(V, Math.min($, Number(S || 0)));
    }
    t.exports = { GOVERNANCE_PROCESS_VERSION: i, GOVERNANCE_PROCESS_TYPES: n, DEFAULT_GOVERNANCE_PROCESS_OPTIONS: o, ensureGovernanceProcessState: s, ingestGovernanceResponsesAsProcesses: l, describeGovernanceResponseProcess: a, updateGovernanceProcessProgress: u, applyGovernanceProcessTickEffects: d };
  }), Hu = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), { processReferences: i } = rl(), { ingestGovernanceResponsesAsProcesses: n, updateGovernanceProcessProgress: o } = Gv(), s = { ACTIVE: "active", RESOLVED: "resolved", STALLED: "stalled" }, l = { RISE: "rise", DECLINE: "decline", CONFLICT: "conflict", LEGACY: "legacy", MIGRATION: "migration", ECONOMIC_CYCLE: "economic_cycle", CULTURAL_SHIFT: "cultural_shift", RELIGIOUS_SPREAD: "religious_spread", CIVILIZATION_GROWTH: "civilization_growth", OPPORTUNITY_CHAIN: "opportunity_chain", LIFE_ARC: "life_arc", GOVERNANCE_RESPONSE: "governance_response" }, a = { maxSteps: 200, maxSourceIds: 200, maxParticipants: 200, maxProcesses: 1e3, maxInactiveProcesses: 300, staleAfterTicks: 720, resolveProgress: 100, memoryLimit: 1e3, maxGovernanceResponseIds: 3e3 };
    function c(h) {
      return h.processes || (h.processes = { byId: {}, indexes: { byType: {}, byStatus: {}, byParticipant: {}, byOwner: {} }, consumedMemoryIds: [], consumedGovernanceResponseIds: [], stats: { created: 0, updated: 0, resolved: 0, stalled: 0, pruned: 0, governanceResponsesIngested: 0, governanceProcessesAdvanced: 0 } }), Array.isArray(h.processes.consumedMemoryIds) || (h.processes.consumedMemoryIds = []), Array.isArray(h.processes.consumedGovernanceResponseIds) || (h.processes.consumedGovernanceResponseIds = []), (!h.processes.stats || typeof h.processes.stats != "object") && (h.processes.stats = { created: 0, updated: 0, resolved: 0, stalled: 0, pruned: 0 }), h.processes.stats.pruned === void 0 && (h.processes.stats.pruned = 0), h.processes.stats.governanceResponsesIngested === void 0 && (h.processes.stats.governanceResponsesIngested = 0), h.processes.stats.governanceProcessesAdvanced === void 0 && (h.processes.stats.governanceProcessesAdvanced = 0), h.processes;
    }
    function u(h, x = {}) {
      let E = c(h), j = x.id || r(h, "process", "process.create");
      for (; !x.id && E.byId[j]; ) j = r(h, "process", "process.create");
      let w = { id: j, type: x.type || l.LIFE_ARC, status: x.status || s.ACTIVE, title: x.title || x.type || "process", ownerType: x.ownerType || null, ownerId: x.ownerId || null, startedAt: x.startedAt ?? h.tick, lastUpdatedAt: x.lastUpdatedAt ?? h.tick, resolvedAt: null, progress: k(x.progress ?? 0, 0, 100), strength: Number(x.strength || 1), participants: Array.isArray(x.participants) ? [...x.participants].slice(-a.maxParticipants) : [], sourceIds: Array.isArray(x.sourceIds) ? [...x.sourceIds].slice(-a.maxSourceIds) : [], steps: Array.isArray(x.steps) ? [...x.steps].slice(-a.maxSteps) : [], tags: Array.isArray(x.tags) ? [...x.tags] : [], payload: { ...x.payload || {} } };
      E.byId[j] = w, E.stats.created += 1, F(h, w);
      let Y = { ...a, ...h.simulation?.options?.process || {}, ...E.retention || {} };
      return A(h, { ...Y, protectedId: j }), w;
    }
    function d(h, x = {}) {
      let E = { ...a, ...x || {} };
      if (E.preserveActive !== void 0 && typeof E.preserveActive != "boolean") throw new Error("preserveActive must be boolean");
      c(h).retention = { maxProcesses: S(E.maxProcesses, a.maxProcesses), maxInactiveProcesses: S(E.maxInactiveProcesses, a.maxInactiveProcesses), preserveActive: E.preserveActive === true };
      let j = [], w = [], Y = [], U = [], q = f(h, E);
      j.push(...q.created), w.push(...q.updated);
      let B = n(h, E, { processType: l.GOVERNANCE_RESPONSE, createProcess: u, addProcessStep: m, findActiveProcess: V });
      j.push(...B.created), w.push(...B.updated);
      for (let Q of Object.values(c(h).byId)) Q.status === s.ACTIVE && (T(h, Q.id, E), Q.progress >= E.resolveProgress ? (Q.status = s.RESOLVED, Q.resolvedAt = h.tick, c(h).stats.resolved += 1, Y.push(Q.id)) : h.tick - Q.lastUpdatedAt > E.staleAfterTicks && (Q.status = s.STALLED, c(h).stats.stalled += 1, U.push(Q.id)));
      let _ = A(h, E);
      return R(h), { created: j, updated: w, resolved: Y, stalled: U, pruned: _, stats: O(h) };
    }
    function f(h, x = {}) {
      let E = c(h), j = new Set(E.consumedMemoryIds || []), w = [], Y = [];
      for (let U of h.memory || []) {
        if (j.has(U.id)) continue;
        if (!U.type || U.type === "world.tick") {
          j.add(U.id);
          continue;
        }
        let q = y(h, U);
        if (!q) {
          j.add(U.id);
          continue;
        }
        let B = V(h, q.type, q.ownerType, q.ownerId, q.key);
        B || (B = u(h, { type: q.type, title: q.title, ownerType: q.ownerType, ownerId: q.ownerId, participants: q.participants, tags: q.tags, payload: { key: q.key } }), w.push(B)), m(h, B.id, { tick: U.tick ?? h.tick, sourceId: U.id, type: U.type, importance: q.importance, participants: q.participants, payload: q.payload }, x), Y.push(B), j.add(U.id);
      }
      return E.consumedMemoryIds = Array.from(j).slice(-x.memoryLimit), { created: w, updated: Y };
    }
    function y(h, x) {
      let E = x.payload || {}, j = W(x), w = M(x, h), Y = g(x.type, E);
      if (!Y) return null;
      let U = p(Y, w, E, j);
      return { type: Y, key: U, title: `${Y}: ${w.ownerId || j[0] || "world"}`, ownerType: w.ownerType, ownerId: w.ownerId, participants: j, tags: ["memory", x.type, Y], importance: H(x.type, E), payload: E };
    }
    function g(h, x = {}) {
      return h === "entity.registered" || h === "location.registered" ? null : h.includes("government.response") || h.includes("governance.response") || x.responseId ? l.GOVERNANCE_RESPONSE : h.includes("contract.broken") || h.includes("damaged") ? l.CONFLICT : h.includes("goal.completed") ? l.RISE : h.includes("death") ? l.DECLINE : h.includes("relationship") || h.includes("interacted") ? l.LIFE_ARC : h.includes("legacy") ? l.LEGACY : h.includes("moved") ? l.MIGRATION : h.includes("economy") || h.includes("industry") || h.includes("trade") ? l.ECONOMIC_CYCLE : h.includes("culture") ? l.CULTURAL_SHIFT : h.includes("religion") ? l.RELIGIOUS_SPREAD : h.includes("civilization") ? l.CIVILIZATION_GROWTH : h.includes("opportunity") ? l.OPPORTUNITY_CHAIN : l.LIFE_ARC;
    }
    function M(h, x) {
      let E = h.payload || {};
      if (E.governmentId) return { ownerType: "government", ownerId: E.governmentId };
      if (E.conflictId) return { ownerType: "conflict", ownerId: E.conflictId };
      if (E.civilizationId) return { ownerType: "civilization", ownerId: E.civilizationId };
      if (E.religionId) return { ownerType: "religion", ownerId: E.religionId };
      if (E.organizationId) return { ownerType: "organization", ownerId: E.organizationId };
      if (E.familyId) return { ownerType: "family", ownerId: E.familyId };
      if (E.entityId) return { ownerType: "entity", ownerId: E.entityId };
      let j = W(h);
      return j[0] ? { ownerType: "entity", ownerId: j[0] } : { ownerType: "world", ownerId: "world" };
    }
    function p(h, x, E = {}, j = []) {
      return E.responseId ? `governance_response:${E.responseId}` : E.conflictId ? `conflict:${E.conflictId}` : E.contractId ? `contract:${E.contractId}` : E.opportunityId ? `opportunity:${E.opportunityId}` : E.cityId ? `city:${E.cityId}:${h}` : x.ownerId ? `${x.ownerType}:${x.ownerId}:${h}` : `${h}:${j.slice().sort().join(",") || "world"}`;
    }
    function m(h, x, E, j = {}) {
      let w = $(h, x);
      return w ? (w.steps.push(E), w.steps.length > (j.maxSteps || a.maxSteps) && w.steps.shift(), w.lastUpdatedAt = h.tick, w.strength += Number(E.importance || 1) * 0.01, w.sourceIds = D([...w.sourceIds, E.sourceId].filter(Boolean)).slice(-(j.maxSourceIds || a.maxSourceIds)), w.participants = D([...w.participants, ...E.participants || []].filter(Boolean)).slice(-(j.maxParticipants || a.maxParticipants)), c(h).stats.updated += 1, w) : null;
    }
    function T(h, x, E = {}) {
      let j = $(h, x);
      if (!j) return null;
      if (j.type === l.GOVERNANCE_RESPONSE) return o(h, j, E);
      let w = j.steps.length * 8, Y = j.strength * 5, U = j.participants.length * 2;
      return j.progress = k(w + Y + U, 0, 100), j;
    }
    function A(h, x = {}) {
      if (x.preserveActive !== void 0 && typeof x.preserveActive != "boolean") throw new Error("preserveActive must be boolean");
      let E = c(h), j = S(x.maxProcesses, a.maxProcesses), w = S(x.maxInactiveProcesses, a.maxInactiveProcesses), Y = Object.values(E.byId);
      if (x.preserveActive === true) {
        let Q = i(h, "process");
        for (let C of Object.values(h.opportunities?.byId || {})) C.status === "active" && typeof C.payload?.processId == "string" && Q.add(C.payload.processId);
        let K = Y.filter((C) => ["resolved", "stalled"].includes(C.status) && !Q.has(C.id)).sort((C, I) => Number(C.resolvedAt ?? C.lastUpdatedAt ?? 0) - Number(I.resolvedAt ?? I.lastUpdatedAt ?? 0) || (C.id < I.id ? -1 : C.id > I.id ? 1 : 0)), Z = Y.filter((C) => ["resolved", "stalled"].includes(C.status)).length, P = K.slice(0, Math.max(0, Z - w, Y.length - j)).map((C) => C.id);
        for (let C of P) delete E.byId[C];
        return E.stats.pruned += P.length, E.capacity = { maxProcesses: j, maxInactiveProcesses: w, retained: Y.length - P.length, protected: Y.length - K.length, overLimit: Math.max(0, Y.length - P.length - j), inactiveOverLimit: Math.max(0, Z - P.length - w) }, P.length && R(h), P;
      }
      let U = (Q, K) => Number(Q.resolvedAt ?? Q.lastUpdatedAt ?? 0) - Number(K.resolvedAt ?? K.lastUpdatedAt ?? 0) || (Q.id < K.id ? -1 : Q.id > K.id ? 1 : 0), q = Y.filter((Q) => Q.status !== s.ACTIVE).sort(U), B = new Set(q.slice(0, Math.max(0, q.length - w)).map((Q) => Q.id)), _ = Y.length - B.size - j;
      if (_ > 0) {
        let Q = Y.filter((K) => !B.has(K.id)).sort((K, Z) => +(K.id === x.protectedId) - +(Z.id === x.protectedId) || +(K.status === s.ACTIVE) - +(Z.status === s.ACTIVE) || U(K, Z));
        for (let K of Q.slice(0, _)) B.add(K.id);
      }
      for (let Q of B) delete E.byId[Q];
      return E.stats.pruned += B.size, B.size && R(h), [...B];
    }
    function S(h, x) {
      let E = Number(h ?? x);
      if (!Number.isSafeInteger(E) || E < 0) throw new Error("Process limits must be non-negative safe integers");
      return E;
    }
    function V(h, x, E, j, w) {
      return Object.values(c(h).byId).find((Y) => Y.status === s.ACTIVE && Y.type === x && Y.ownerType === E && Y.ownerId === j && Y.payload?.key === w) || null;
    }
    function $(h, x) {
      return c(h).byId[x] || null;
    }
    function N(h, x) {
      let E = $(h, x);
      return E ? { processId: x, type: E.type, status: E.status, title: E.title, ownerType: E.ownerType, ownerId: E.ownerId, startedAt: E.startedAt, lastUpdatedAt: E.lastUpdatedAt, resolvedAt: E.resolvedAt, progress: E.progress, strength: E.strength, participants: [...E.participants], steps: [...E.steps], tags: [...E.tags], payload: { ...E.payload || {} } } : null;
    }
    function O(h) {
      let x = c(h);
      return { total: Object.keys(x.byId).length, active: Object.values(x.byId).filter((E) => E.status === s.ACTIVE).length, resolved: Object.values(x.byId).filter((E) => E.status === s.RESOLVED).length, stalled: Object.values(x.byId).filter((E) => E.status === s.STALLED).length, pruned: x.stats.pruned, governanceResponsesIngested: x.stats.governanceResponsesIngested, governanceProcessesAdvanced: x.stats.governanceProcessesAdvanced, byType: v(x.indexes.byType), byStatus: v(x.indexes.byStatus) };
    }
    function R(h) {
      let x = c(h);
      x.indexes = { byType: {}, byStatus: {}, byParticipant: {}, byOwner: {} };
      for (let E of Object.values(x.byId)) F(h, E);
    }
    function F(h, x) {
      let E = c(h);
      b(E.indexes.byType, x.type, x.id), b(E.indexes.byStatus, x.status, x.id), x.ownerId && b(E.indexes.byOwner, `${x.ownerType}:${x.ownerId}`, x.id);
      for (let j of x.participants || []) b(E.indexes.byParticipant, j, x.id);
    }
    function W(h) {
      let x = h.payload || {}, E = /* @__PURE__ */ new Set();
      for (let j of x.actorIds || []) E.add(j);
      for (let j of x.participants || []) E.add(j);
      for (let j of x.parentIds || []) E.add(j);
      return x.entityId && E.add(x.entityId), x.childId && E.add(x.childId), x.fromId && E.add(x.fromId), x.toId && E.add(x.toId), x.controllerId && E.add(x.controllerId), x.subjectId && E.add(x.subjectId), Array.from(E).filter(Boolean);
    }
    function H(h, x = {}) {
      return h.includes("government.response") || h.includes("governance.response") ? Math.round(70 + Number(x.severity || 0) * 80) : h.includes("death") ? 100 : h.includes("goal.completed") ? x.scope === "dream" ? 120 : 60 : h.includes("civilization") ? 120 : h.includes("religion") ? 80 : h.includes("contract") ? 60 : h.includes("city") ? 80 : 30;
    }
    function D(h) {
      return Array.from(new Set(h));
    }
    function v(h) {
      let x = {};
      for (let [E, j] of Object.entries(h || {})) x[E] = j.length;
      return x;
    }
    function b(h, x, E) {
      h[x] || (h[x] = []), h[x].includes(E) || h[x].push(E);
    }
    function k(h, x, E) {
      return Math.max(x, Math.min(E, Number(h || 0)));
    }
    t.exports = { PROCESS_STATUS: s, PROCESS_TYPES: l, DEFAULT_PROCESS_OPTIONS: a, ensureProcessState: c, createProcess: u, processProcessesTick: d, ingestWorldMemoryAsProcesses: f, ingestGovernanceResponsesAsProcesses: n, addProcessStep: m, updateProcessProgress: T, pruneProcesses: A, getProcess: $, getProcessChronicle: N, getProcessStats: O, rebuildProcessIndexes: R };
  }), o5 = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), { createInformation: i, INFORMATION_TYPES: n } = es(), { createMemory: o } = Ys(), { createProcess: s, PROCESS_TYPES: l } = Hu(), a = { CITY_RISE: "city_rise", CITY_DECLINE: "city_decline", ORGANIZATION_HEGEMONY: "organization_hegemony", ECONOMIC_SHORTAGE: "economic_shortage", CULTURAL_DOMINANCE: "cultural_dominance", RELIGIOUS_EXPANSION: "religious_expansion", CIVILIZATION_ASCENT: "civilization_ascent", POWER_CONCENTRATION: "power_concentration", LEGEND_CLUSTER: "legend_cluster" }, c = { ACTIVE: "active", RESOLVED: "resolved" }, u = { minCityPopulation: 50, shortagePressure: 2, cultureDominanceThreshold: 70, religionBelieverThreshold: 5, civilizationScoreThreshold: 800, memoryLimit: 1e3 };
    function d(b) {
      return b.emergence || (b.emergence = { byId: {}, indexes: { byType: {}, byStatus: {}, byTarget: {} }, stats: { detected: 0, resolved: 0 } }), b.emergence;
    }
    function f(b, k = {}) {
      let h = d(b), x = k.id || r(b, "emergence", "emergence.create"), E = { id: x, type: k.type, status: k.status || c.ACTIVE, title: k.title || k.type, detectedAt: k.detectedAt ?? b.tick, updatedAt: b.tick, resolvedAt: null, targetType: k.targetType || null, targetId: k.targetId || null, score: Number(k.score || 0), severity: Number(k.severity || 0), participants: Array.isArray(k.participants) ? [...k.participants] : [], sourceIds: Array.isArray(k.sourceIds) ? [...k.sourceIds] : [], tags: Array.isArray(k.tags) ? [...k.tags] : [], payload: { ...k.payload || {} } };
      return h.byId[x] = E, h.stats.detected += 1, H(b, E), $(b, E), E;
    }
    function y(b, k = {}) {
      let h = { ...u, ...k || {} }, x = [];
      x.push(...g(b, h)), x.push(...M(b, h)), x.push(...p(b, h)), x.push(...m(b, h)), x.push(...T(b, h)), x.push(...A(b, h));
      let E = S(b, h);
      return W(b), { detected: x, resolved: E, stats: F(b) };
    }
    function g(b, k = {}) {
      let h = [];
      for (let x of Object.values(b.cities?.byId || {})) x.population >= k.minCityPopulation && !O(b, a.CITY_RISE, "city", x.id) && h.push(f(b, { type: a.CITY_RISE, title: `city rising: ${x.name}`, targetType: "city", targetId: x.id, score: x.population + x.wealth * 0.01, severity: Math.min(100, x.population / 10), participants: x.organizationIds || [], tags: ["city", x.type], payload: { population: x.population, wealth: x.wealth, cityType: x.type } })), x.security < 25 && !O(b, a.CITY_DECLINE, "city", x.id) && h.push(f(b, { type: a.CITY_DECLINE, title: `city declining: ${x.name}`, targetType: "city", targetId: x.id, score: 100 - x.security, severity: 100 - x.security, tags: ["city", "decline"], payload: { security: x.security, population: x.population } }));
      return h;
    }
    function M(b) {
      let k = [];
      for (let h of Object.values(b.organizations?.byId || {})) {
        if (h.status === "dissolved") continue;
        let x = Number(h.reputation || 0) + Number(h.assets?.currency || 0) * 0.01 + Number(h.members?.length || 0) * 5;
        x > 300 && !O(b, a.ORGANIZATION_HEGEMONY, "organization", h.id) && k.push(f(b, { type: a.ORGANIZATION_HEGEMONY, title: `organization hegemony: ${h.name}`, targetType: "organization", targetId: h.id, score: x, severity: Math.min(100, x / 10), participants: h.members || [], tags: ["organization", h.type], payload: { reputation: h.reputation, assets: h.assets, members: h.members?.length || 0 } }));
      }
      return k;
    }
    function p(b, k = {}) {
      let h = [], x = b.economy?.markets?.global;
      if (!x) return h;
      for (let [E, j] of Object.entries(x.resources || {})) {
        let w = Number(j.demand || 0) / Math.max(1, Number(j.supply || 0));
        w >= k.shortagePressure && !O(b, a.ECONOMIC_SHORTAGE, "resource", E) && h.push(f(b, { type: a.ECONOMIC_SHORTAGE, title: `shortage: ${E}`, targetType: "resource", targetId: E, score: w * 100, severity: Math.min(100, w * 20), tags: ["economy", "shortage", E], payload: { resource: E, pressure: w, supply: j.supply, demand: j.demand, price: j.price } }));
      }
      return h;
    }
    function m(b, k = {}) {
      let h = [];
      for (let x of Object.values(b.cultures?.byId || {})) {
        let E = Object.entries(x.traits || {}).sort((U, q) => q[1] - U[1])[0];
        if (!E) continue;
        let [j, w] = E, Y = `${x.ownerType}:${x.ownerId}:${j}`;
        w >= k.cultureDominanceThreshold && !O(b, a.CULTURAL_DOMINANCE, "culture_trait", Y) && h.push(f(b, { type: a.CULTURAL_DOMINANCE, title: `cultural dominance: ${j}`, targetType: "culture_trait", targetId: Y, score: w, severity: w, tags: ["culture", j, x.ownerType], payload: { cultureId: x.id, ownerType: x.ownerType, ownerId: x.ownerId, trait: j, value: w } }));
      }
      return h;
    }
    function T(b, k = {}) {
      let h = [];
      for (let x of Object.values(b.religions?.byId || {})) x.status !== "extinct" && (x.believers?.length || 0) >= k.religionBelieverThreshold && !O(b, a.RELIGIOUS_EXPANSION, "religion", x.id) && h.push(f(b, { type: a.RELIGIOUS_EXPANSION, title: `religion expanding: ${x.name}`, targetType: "religion", targetId: x.id, score: x.influence + x.believers.length * 10, severity: Math.min(100, x.believers.length * 10), participants: x.believers || [], tags: ["religion", x.type], payload: { believers: x.believers.length, influence: x.influence } }));
      return h;
    }
    function A(b, k = {}) {
      let h = [];
      for (let x of Object.values(b.civilizations?.byId || {})) x.status !== "collapsed" && x.score >= k.civilizationScoreThreshold && !O(b, a.CIVILIZATION_ASCENT, "civilization", x.id) && h.push(f(b, { type: a.CIVILIZATION_ASCENT, title: `civilization ascent: ${x.name}`, targetType: "civilization", targetId: x.id, score: x.score, severity: Math.min(100, x.score / 100), tags: ["civilization", x.level, x.dominantSpecies], payload: { level: x.level, score: x.score, metrics: x.metrics } }));
      return h;
    }
    function S(b) {
      let k = [];
      for (let h of Object.values(d(b).byId)) h.status === c.ACTIVE && (V(b, h) || (h.status = c.RESOLVED, h.resolvedAt = b.tick, d(b).stats.resolved += 1, k.push(h.id)));
      return k;
    }
    function V(b, k) {
      return !k.targetType || !k.targetId ? true : k.targetType === "city" ? !!b.cities?.byId?.[k.targetId] : k.targetType === "organization" ? !!b.organizations?.byId?.[k.targetId] : k.targetType === "religion" ? !!b.religions?.byId?.[k.targetId] : k.targetType === "civilization" ? !!b.civilizations?.byId?.[k.targetId] : true;
    }
    function $(b, k) {
      try {
        i(b, { type: n.REPORT, summary: k.title, content: `Emergence detected: ${k.title}`, confidence: 80, spreadability: 70, secrecy: 0, tags: ["emergence", k.type], payload: { emergenceId: k.id, targetType: k.targetType, targetId: k.targetId } }), s(b, { type: N(k.type), title: k.title, ownerType: k.targetType || "world", ownerId: k.targetId || "world", participants: k.participants || [], sourceIds: [k.id], tags: ["emergence", k.type], payload: { emergenceId: k.id }, progress: Math.min(95, k.severity), strength: Math.max(1, k.score * 0.01) }), k.participants?.[0] && o(b, { ownerType: "entity", ownerId: k.participants[0], type: "personal", summary: k.title, importance: k.severity, emotionalWeight: k.type.includes("decline") || k.type.includes("shortage") ? -40 : 35, tags: ["emergence", k.type], payload: { emergenceId: k.id } });
      } catch {
      }
    }
    function N(b) {
      return b === a.CITY_DECLINE || b === a.ECONOMIC_SHORTAGE ? l.DECLINE : b === a.CIVILIZATION_ASCENT ? l.CIVILIZATION_GROWTH : b === a.RELIGIOUS_EXPANSION ? l.RELIGIOUS_SPREAD : b === a.CULTURAL_DOMINANCE ? l.CULTURAL_SHIFT : b === a.ORGANIZATION_HEGEMONY || b === a.CITY_RISE ? l.RISE : l.LIFE_ARC;
    }
    function O(b, k, h, x) {
      return Object.values(d(b).byId).some((E) => E.status === c.ACTIVE && E.type === k && E.targetType === h && E.targetId === x);
    }
    function R(b, k) {
      return d(b).byId[k] || null;
    }
    function F(b) {
      let k = d(b);
      return { total: Object.keys(k.byId).length, active: Object.values(k.byId).filter((h) => h.status === c.ACTIVE).length, byType: D(k.indexes.byType), byStatus: D(k.indexes.byStatus) };
    }
    function W(b) {
      let k = d(b);
      k.indexes = { byType: {}, byStatus: {}, byTarget: {} };
      for (let h of Object.values(k.byId)) H(b, h);
    }
    function H(b, k) {
      let h = d(b);
      v(h.indexes.byType, k.type, k.id), v(h.indexes.byStatus, k.status, k.id), k.targetType && k.targetId && v(h.indexes.byTarget, `${k.targetType}:${k.targetId}`, k.id);
    }
    function D(b) {
      let k = {};
      for (let [h, x] of Object.entries(b || {})) k[h] = x.length;
      return k;
    }
    function v(b, k, h) {
      b[k] || (b[k] = []), b[k].includes(h) || b[k].push(h);
    }
    t.exports = { EMERGENCE_TYPES: a, EMERGENCE_STATUS: c, DEFAULT_EMERGENCE_OPTIONS: u, ensureEmergenceState: d, createEmergence: f, processEmergenceTick: y, getEmergence: R, getEmergenceStats: F, rebuildEmergenceIndexes: W };
  }), Uv = qe((e, t) => {
    "use strict";
    var r = { SUPPRESS_REVOLT: "suppress_revolt", MOBILIZE_CONFLICT: "mobilize_conflict" }, i = { crackdownSuppressionBase: 8, crackdownSuppressionScale: 20, mobilizationEscalationBase: 4, mobilizationEscalationScale: 12 };
    function n(y, g, M = {}) {
      let p = { ...i, ...M || {} }, m = [], T = o(y);
      for (let A of T) {
        let S = String(A.payload?.responseType || "");
        if (S === "security_crackdown") {
          let V = s(y, g, A, p);
          V && m.push(V);
        }
        if (S === "mobilization") {
          let V = l(y, g, A, p);
          V && m.push(V);
        }
      }
      return m;
    }
    function o(y) {
      return Object.values(y.processes?.byId || {}).filter((g) => g.status === "active").filter((g) => g.type === "governance_response").filter((g) => ["security_crackdown", "mobilization"].includes(g.payload?.responseType)).sort((g, M) => String(g.id).localeCompare(String(M.id)));
    }
    function s(y, g, M, p) {
      let m = M.payload?.governmentId;
      if (!m || g.type !== "revolt" || !a(g.sideA, "government", m) && !a(g.sideB, "government", m)) return null;
      let T = f(Number(M.payload?.severity || 0.1), 0, 1), A = f(Number(M.progress || 0) / 100, 0, 1), S = Number(g.intensity || 0), V = -d((Number(p.crackdownSuppressionBase || 8) + T * Number(p.crackdownSuppressionScale || 20)) * (0.75 + A * 0.5), 3);
      return g.intensity = d(f(S + V, 0, 200), 3), c(g, "governance_suppressed"), u(g, "security_crackdown"), { conflictId: g.id, processId: M.id, responseType: "security_crackdown", effect: r.SUPPRESS_REVOLT, governmentId: m, intensityBefore: d(S, 3), intensityDelta: V, intensityAfter: g.intensity };
    }
    function l(y, g, M, p) {
      if (!["organization_rivalry", "war", "resource_conflict", "religious_conflict"].includes(g.type)) return null;
      let m = M.payload?.governmentId, T = M.payload?.organizationId;
      if (!m && !T || !(a(g.sideA, "government", m) || a(g.sideB, "government", m) || a(g.sideA, "organization", T) || a(g.sideB, "organization", T))) return null;
      let A = f(Number(M.payload?.severity || 0.1), 0, 1), S = f(Number(M.progress || 0) / 100, 0, 1), V = Number(g.intensity || 0), $ = d((Number(p.mobilizationEscalationBase || 4) + A * Number(p.mobilizationEscalationScale || 12)) * (0.5 + S), 3);
      return g.intensity = d(f(V + $, 0, 200), 3), c(g, "governance_mobilization"), u(g, "mobilization"), { conflictId: g.id, processId: M.id, responseType: "mobilization", effect: r.MOBILIZE_CONFLICT, governmentId: m || null, organizationId: T || null, intensityBefore: d(V, 3), intensityDelta: $, intensityAfter: g.intensity };
    }
    function a(y, g, M) {
      return M ? y?.type === g && y?.id === M : false;
    }
    function c(y, g) {
      Array.isArray(y.tags) || (y.tags = []), y.tags.includes(g) || y.tags.push(g);
    }
    function u(y, g) {
      Array.isArray(y.causes) || (y.causes = []), y.causes.includes(g) || y.causes.push(g);
    }
    function d(y, g = 3) {
      let M = 10 ** g;
      return Math.round(Number(y || 0) * M) / M;
    }
    function f(y, g, M) {
      return Math.max(g, Math.min(M, Number(y || 0)));
    }
    t.exports = { GOVERNANCE_CONFLICT_EFFECTS: r, DEFAULT_CONFLICT_GOVERNANCE_PROCESS_OPTIONS: i, applyGovernanceProcessConflictEffects: n, getActiveGovernanceConflictProcesses: o };
  }), s5 = qe((e, t) => {
    "use strict";
    var { randomChance: r } = Bn(), { nextWorldId: i } = Et(), { createProcess: n, PROCESS_TYPES: o } = Hu(), { createInformation: s, INFORMATION_TYPES: l } = es(), { applyGovernanceProcessConflictEffects: a } = Uv(), { validateTerminalLimit: c, pruneTerminalRecords: u, processReferences: d, finiteTick: f } = rl(), y = { TENSION: "tension", ACTIVE: "active", CEASEFIRE: "ceasefire", RESOLVED: "resolved" }, g = { PERSONAL: "personal", FAMILY_FEUD: "family_feud", ORGANIZATION_RIVALRY: "organization_rivalry", CIVIL_WAR: "civil_war", WAR: "war", REVOLT: "revolt", RELIGIOUS_CONFLICT: "religious_conflict", RESOURCE_CONFLICT: "resource_conflict" }, M = { tensionThreshold: 60, activeThreshold: 100, resolveThreshold: 10, decayRate: 0.1, battleChance: 0.12, maxActiveConflicts: 200 };
    function p(P) {
      return P.conflicts || (P.conflicts = { byId: {}, indexes: { byStatus: {}, byType: {}, byParticipant: {} }, stats: { created: 0, escalated: 0, resolved: 0, battles: 0, governanceProcessEffects: 0, governanceSuppressions: 0, governanceMobilizations: 0 } }), (!P.conflicts.stats || typeof P.conflicts.stats != "object") && (P.conflicts.stats = { created: 0, escalated: 0, resolved: 0, battles: 0 }), P.conflicts.stats.governanceProcessEffects === void 0 && (P.conflicts.stats.governanceProcessEffects = 0), P.conflicts.stats.governanceSuppressions === void 0 && (P.conflicts.stats.governanceSuppressions = 0), P.conflicts.stats.governanceMobilizations === void 0 && (P.conflicts.stats.governanceMobilizations = 0), P.conflicts;
    }
    function m(P, C = {}) {
      let I = p(P), L = C.id || i(P, "conflict", "conflict.create"), z = { id: L, type: C.type || g.PERSONAL, status: C.status || y.TENSION, title: C.title || C.type || "conflict", startedAt: P.tick, resolvedAt: null, sideA: q(C.sideA || {}), sideB: q(C.sideB || {}), locationIds: Array.isArray(C.locationIds) ? [...C.locationIds] : [], intensity: Z(C.intensity ?? 20, 0, 200), casualties: 0, winner: null, causes: Array.isArray(C.causes) ? [...C.causes] : [], memory: [], tags: Array.isArray(C.tags) ? [...C.tags] : [], payload: { ...C.payload || {} } };
      return I.byId[L] = z, I.stats.created += 1, U(P, z), h(P, z, "conflict.created"), n(P, { type: o.CONFLICT, title: z.title, ownerType: "conflict", ownerId: z.id, participants: [...z.sideA.entityIds, ...z.sideB.entityIds], tags: ["conflict", z.type], payload: { conflictId: z.id } }), z;
    }
    function T(P, C = {}) {
      let I = { ...M, ...C || {} };
      c(I.maxResolvedConflicts, "maxResolvedConflicts");
      let L = S(P, I), z = [], G = [], J = [], X = [];
      for (let le of Object.values(p(P).byId)) {
        if (le.status === y.RESOLVED) continue;
        let de = a(P, le, I);
        for (let ce of de) X.push(ce), x(P, le, `conflict.governance_process.${ce.effect}`, ce), p(P).stats.governanceProcessEffects += 1, ce.effect === "suppress_revolt" && (p(P).stats.governanceSuppressions += 1), ce.effect === "mobilize_conflict" && (p(P).stats.governanceMobilizations += 1);
        R(P, le.id, I), le.status === y.TENSION && le.intensity >= I.activeThreshold && (le.status = y.ACTIVE, p(P).stats.escalated += 1, z.push(le.id), h(P, le, "conflict.escalated")), le.status === y.ACTIVE && r(P, I.battleChance, "conflict.battle") && G.push(F(P, le.id, I)), (le.intensity <= I.resolveThreshold || v(P, le.sideA) <= 0 || v(P, le.sideB) <= 0) && (H(P, le.id, D(P, le)), J.push(le.id));
      }
      return A(P, I) || Y(P), { created: L, escalated: z, battles: G.filter(Boolean), resolved: J, governanceProcessEffects: X, stats: j(P) };
    }
    function A(P, C = {}) {
      let I = C.maxResolvedConflicts;
      if (c(I, "maxResolvedConflicts"), I === void 0 || !P.conflicts) return null;
      let L = d(P, "conflict");
      for (let G of Object.values(P.opportunities?.byId || {})) G.status === "active" && (G.payload?.conflictId && L.add(G.payload.conflictId), G.targetId && L.add(G.targetId));
      let z = u(P.conflicts, I, { isTerminal: (G) => G.status === "resolved", terminalTick: (G) => f(G.resolvedAt, G.startedAt), protectedIds: L });
      return Y(P, true), z;
    }
    function S(P, C = {}) {
      if (Object.values(p(P).byId).filter((L) => L.status !== y.RESOLVED).length >= C.maxActiveConflicts) return [];
      let I = [];
      return I.push(...V(P, C)), I.push(...$(P)), I.push(...N(P, C)), I.push(...O(P)), I;
    }
    function V(P, C = {}) {
      let I = [], L = Object.values(P.organizations?.byId || {}).filter((z) => z.status !== "dissolved");
      for (let z of L) for (let [G, J] of Object.entries(z.rivals || {})) {
        if (Number(J || 0) < C.tensionThreshold) continue;
        let X = P.organizations?.byId?.[G];
        !X || k(P, "organization", z.id, "organization", G) || I.push(m(P, { type: g.ORGANIZATION_RIVALRY, title: `${z.name} vs ${X.name}`, sideA: { type: "organization", id: z.id, entityIds: z.members || [] }, sideB: { type: "organization", id: X.id, entityIds: X.members || [] }, locationIds: _([z.homeLocationId, X.homeLocationId].filter(Boolean)), intensity: Number(J || 0), causes: ["rivalry"], tags: ["organization"] }));
      }
      return I;
    }
    function $(P) {
      let C = [], I = Object.values(P.families?.byId || {}).filter((L) => L.status !== "extinct");
      for (let L of I) for (let z of B(L.rivals || L.enemies || [])) {
        let G = P.families?.byId?.[z];
        !G || k(P, "family", L.id, "family", G.id) || C.push(m(P, { type: g.FAMILY_FEUD, title: `${L.name} feud with ${G.name}`, sideA: { type: "family", id: L.id, entityIds: L.members || [] }, sideB: { type: "family", id: G.id, entityIds: G.members || [] }, intensity: 70, causes: ["family_rivalry"], tags: ["family"] }));
      }
      return C;
    }
    function N(P, C = {}) {
      let I = [];
      for (let L of Object.values(P.governance?.governments || {})) {
        if (L.status === "collapsed" || L.unrest < C.tensionThreshold || k(P, "government", L.id, "subjects", L.id)) continue;
        let z = P.organizations?.byId?.[L.organizationId];
        I.push(m(P, { type: g.REVOLT, title: `revolt against ${L.name}`, sideA: { type: "government", id: L.id, entityIds: z?.members || [] }, sideB: { type: "subjects", id: L.id, entityIds: L.subjectEntityIds || [] }, locationIds: (L.cityIds || []).map((G) => P.cities?.byId?.[G]?.locationId).filter(Boolean), intensity: L.unrest, causes: ["unrest", "legitimacy_crisis"], tags: ["governance", "revolt"] }));
      }
      return I;
    }
    function O(P) {
      let C = [];
      for (let I of Object.values(P.emergence?.byId || {})) {
        if (I.type !== "economic_shortage" || I.status !== "active" || k(P, "resource", I.targetId, "world", "world")) continue;
        let L = Object.values(P.entities || {}).filter((z) => z.status === "alive").slice(0, 20).map((z) => z.id);
        C.push(m(P, { type: g.RESOURCE_CONFLICT, title: `resource conflict: ${I.targetId}`, sideA: { type: "resource_claimants", id: `${I.targetId}_a`, entityIds: L.slice(0, 10) }, sideB: { type: "resource_claimants", id: `${I.targetId}_b`, entityIds: L.slice(10) }, intensity: I.severity, causes: ["shortage"], tags: ["resource", I.targetId] }));
      }
      return C;
    }
    function R(P, C, I = {}) {
      let L = E(P, C);
      if (!L) return null;
      let z = b(P, L.sideA, L.sideB), G = Math.abs(v(P, L.sideA) - v(P, L.sideB));
      return L.intensity = Z(L.intensity + z * 0.01 + G * 1e-3 - I.decayRate, 0, 200), L;
    }
    function F(P, C) {
      let I = E(P, C);
      if (!I) return null;
      let L = v(P, I.sideA), z = v(P, I.sideB), G = Math.max(1, L + z), J = r(P, L / G, "conflict.outcome"), X = J ? "A" : "B", le = J ? I.sideB : I.sideA, de = W(P, le, Math.max(1, Math.round(I.intensity / 50)));
      I.casualties += de.length, I.intensity = Z(I.intensity + 5 - de.length, 0, 200), p(P).stats.battles += 1, x(P, I, "conflict.battle", { winner: X, casualties: de });
      for (let ce of de) {
        let re = P.entities[ce];
        re && (re.status = "dead", re.stats.health = 0);
      }
      return { conflictId: C, winner: X, casualties: de };
    }
    function W(P, C, I) {
      let L = (C.entityIds || []).map((z) => P.entities[z]).filter((z) => z?.status === "alive");
      return L.sort((z, G) => Number(z.stats?.power || 0) - Number(G.stats?.power || 0)), L.slice(0, I).map((z) => z.id);
    }
    function H(P, C, I = null) {
      let L = E(P, C);
      return !L || L.status === y.RESOLVED || (L.status = y.RESOLVED, L.resolvedAt = P.tick, L.winner = I, p(P).stats.resolved += 1, x(P, L, "conflict.resolved", { winner: I }), h(P, L, "conflict.resolved")), L;
    }
    function D(P, C) {
      let I = v(P, C.sideA), L = v(P, C.sideB);
      return Math.abs(I - L) < 5 ? "draw" : I > L ? "A" : "B";
    }
    function v(P, C) {
      let I = 0;
      for (let L of C.entityIds || []) {
        let z = P.entities[L];
        z?.status === "alive" && (I += Number(z.stats?.power || 1) + Number(z.meta?.authority || 0) * 0.2);
      }
      return C.type === "organization" && (I += Number(P.organizations?.byId?.[C.id]?.authority || 0)), C.type === "government" && (I += Number(P.governance?.governments?.[C.id]?.enforcement || 0)), I;
    }
    function b(P, C, I) {
      let L = 0;
      for (let z of C.entityIds || []) for (let G of I.entityIds || []) L += Number(P.relationships?.[`${z}->${G}`]?.hatred || 0), L += Number(P.relationships?.[`${G}->${z}`]?.hatred || 0);
      return L;
    }
    function k(P, C, I, L, z) {
      return Object.values(p(P).byId).some((G) => {
        if (G.status === y.RESOLVED) return false;
        let J = `${G.sideA.type}:${G.sideA.id}`, X = `${G.sideB.type}:${G.sideB.id}`;
        return J === `${C}:${I}` && X === `${L}:${z}` || J === `${L}:${z}` && X === `${C}:${I}`;
      });
    }
    function h(P, C, I) {
      try {
        s(P, { type: l.REPORT, summary: `${I}: ${C.title}`, content: `${I}: ${C.title}`, confidence: 80, spreadability: 80, tags: ["conflict", C.type, I], payload: { conflictId: C.id, status: C.status, intensity: C.intensity } });
      } catch {
      }
    }
    function x(P, C, I, L = {}) {
      let z = { id: `conflict_memory_${P.tick}_${C.memory.length + 1}`, tick: P.tick, type: I, payload: { conflictId: C.id, ...L } };
      return C.memory.push(z), C.memory.length > 500 && C.memory.shift(), z;
    }
    function E(P, C) {
      return p(P).byId[C] || null;
    }
    function j(P) {
      let C = p(P);
      return { total: Object.keys(C.byId).length, active: Object.values(C.byId).filter((I) => I.status === y.ACTIVE).length, tension: Object.values(C.byId).filter((I) => I.status === y.TENSION).length, resolved: Object.values(C.byId).filter((I) => I.status === y.RESOLVED).length, governanceProcessEffects: C.stats.governanceProcessEffects, governanceSuppressions: C.stats.governanceSuppressions, governanceMobilizations: C.stats.governanceMobilizations, ...C.retention ? { retention: { ...C.retention } } : {}, byType: Q(C.indexes.byType), byStatus: Q(C.indexes.byStatus) };
    }
    function w(P, C) {
      let I = E(P, C);
      return I ? { conflictId: C, type: I.type, status: I.status, title: I.title, startedAt: I.startedAt, resolvedAt: I.resolvedAt, sideA: { ...I.sideA }, sideB: { ...I.sideB }, intensity: I.intensity, casualties: I.casualties, winner: I.winner, causes: [...I.causes], tags: [...I.tags], memory: [...I.memory] } : null;
    }
    function Y(P, C = false) {
      let I = p(P);
      I.indexes = { byStatus: {}, byType: {}, byParticipant: {} };
      let L = Object.values(I.byId);
      C && L.sort((z, G) => z.id < G.id ? -1 : z.id > G.id ? 1 : 0);
      for (let z of L) U(P, z);
    }
    function U(P, C) {
      let I = p(P);
      K(I.indexes.byStatus, C.status, C.id), K(I.indexes.byType, C.type, C.id);
      for (let L of [...C.sideA.entityIds || [], ...C.sideB.entityIds || []]) K(I.indexes.byParticipant, L, C.id);
    }
    function q(P) {
      return { type: P.type || "unknown", id: P.id || "unknown", entityIds: Array.isArray(P.entityIds) ? [...P.entityIds] : [] };
    }
    function B(P) {
      return Array.isArray(P) ? P : P && typeof P == "object" ? Object.keys(P) : [];
    }
    function _(P) {
      return Array.from(new Set(P));
    }
    function Q(P) {
      let C = {};
      for (let [I, L] of Object.entries(P || {})) C[I] = L.length;
      return C;
    }
    function K(P, C, I) {
      P[C] || (P[C] = []), P[C].includes(I) || P[C].push(I);
    }
    function Z(P, C, I) {
      return Math.max(C, Math.min(I, Number(P || 0)));
    }
    t.exports = { CONFLICT_STATUS: y, CONFLICT_TYPES: g, DEFAULT_CONFLICT_OPTIONS: M, ensureConflictState: p, createConflict: m, processConflictTick: T, detectConflicts: S, resolveBattle: F, resolveConflict: H, getConflict: E, getConflictStats: j, getConflictChronicle: w, rebuildConflictIndexes: Y, pruneConflicts: A };
  }), mp = qe((e, t) => {
    "use strict";
    var { ensureHistoryState: r, getEntityChronicle: i } = Qi(), { scoreRelationship: n } = tl(), o = { lifeImportance: 1, majorEvents: 35, arcDiversity: 28, goalCompletions: 60, dreamCompletions: 220, relationshipNetwork: 8, hostilityNetwork: 6, causalityWeight: 1.4, factionInfluence: 18, survivalSpan: 0.15, deathBonus: 120 }, s = [{ id: "none", minScore: 0, label: "not selected", targetWords: 0 }, { id: "biography", minScore: 300, label: "biography candidate", targetWords: 3e4 }, { id: "short_novel", minScore: 900, label: "short novel candidate", targetWords: 2e5 }, { id: "long_novel", minScore: 2200, label: "long novel candidate", targetWords: 1e6 }, { id: "epic", minScore: 6e3, label: "epic candidate", targetWords: 5e6 }, { id: "world_legend", minScore: 12e3, label: "world legend", targetWords: 1e7 }];
    function l(A) {
      return A.narrative || (A.narrative = { scoresByEntity: {}, rankings: [], candidates: [], lastCalculatedTick: null }), A.narrative;
    }
    function a(A, S, V = {}) {
      r(A);
      let $ = { ...o, ...V.weights || {} }, N = A.entities[S];
      if (!N) throw new Error(`Missing entity ${S}`);
      let O = i(A, S), R = O.events || [], F = O.arcs || [], W = R.reduce((q, B) => q + Number(B.importance || 0), 0), H = R.filter((q) => Number(q.importance || 0) >= 80).length, D = new Set(F.map((q) => q.key)).size, v = R.filter((q) => q.type === "goal_completed").length, b = R.filter((q) => q.type === "goal_completed" && q.payload?.scope === "dream").length, k = R.filter((q) => q.type === "death").length, h = M(R, A.tick), x = f(A, S), E = y(A, S), j = g(A, N), w = W * $.lifeImportance + H * $.majorEvents + D * $.arcDiversity + v * $.goalCompletions + b * $.dreamCompletions + x.cooperation * $.relationshipNetwork + x.hostility * $.hostilityNetwork + E * $.causalityWeight + j * $.factionInfluence + h * $.survivalSpan + k * $.deathBonus, Y = p(w), U = { entityId: S, score: Math.round(w), tier: Y.id, tierLabel: Y.label, targetWords: Y.targetWords, breakdown: { lifeImportance: W, majorEvents: H, arcDiversity: D, goalCompletions: v, dreamCompletions: b, relationshipNetwork: x, causalityScore: E, factionInfluence: j, survivalSpan: h, deathEvents: k }, updatedAt: A.tick };
      return l(A).scoresByEntity[S] = U, U;
    }
    function c(A, S = {}) {
      let V = l(A), $ = [];
      for (let N of Object.keys(A.entities)) $.push(a(A, N, S));
      return $.sort((N, O) => O.score - N.score), V.rankings = $.map((N, O) => ({ rank: O + 1, entityId: N.entityId, score: N.score, tier: N.tier, targetWords: N.targetWords })), V.candidates = $.filter((N) => N.tier !== "none").map((N, O) => ({ rank: O + 1, entityId: N.entityId, score: N.score, tier: N.tier, targetWords: N.targetWords, status: A.entities[N.entityId]?.status || "unknown" })), V.lastCalculatedTick = A.tick, V;
    }
    function u(A, S = 20, V = {}) {
      let $ = l(A);
      return (!$.rankings.length || V.recalculate) && c(A, V), $.rankings.slice(0, S);
    }
    function d(A, S = {}) {
      let V = l(A);
      (!V.candidates.length || S.recalculate) && c(A, S);
      let $ = S.minTier || "biography", N = s.findIndex((O) => O.id === $);
      return V.candidates.filter((O) => s.findIndex((R) => R.id === O.tier) >= N);
    }
    function f(A, S) {
      let V = 0, $ = 0, N = 0;
      for (let O of Object.keys(A.entities)) {
        if (O === S) continue;
        let R = n(A, S, O);
        Math.max(Math.abs(R.cooperation), Math.abs(R.hostility)) < 5 || (N += 1, V += Math.max(0, R.cooperation) / 20, $ += Math.max(0, R.hostility) / 20);
      }
      return { cooperation: Math.round(V + N * 0.5), hostility: Math.round($ + N * 0.35), meaningfulConnections: N };
    }
    function y(A, S) {
      let V = A.causalityArchive?.scoresByEntity, $ = V && Object.hasOwn(V, S) ? V[S] : 0;
      return (A.causality || []).reduce((N, O) => O.sourceId === S || O.targetId === S ? N + Number(O.weight || 1) : N, $);
    }
    function g(A, S) {
      if (!S.factionId) return 0;
      let V = A.indexes?.entitiesByFaction?.[S.factionId] || [], $ = S.meta?.role || "", N = $ === "leader" ? 20 : $ === "elite" ? 8 : 2;
      return V.length + N;
    }
    function M(A, S) {
      if (!A.length) return 0;
      let V = A[0].tick || 0, $ = A[A.length - 1].tick || S;
      return Math.max(0, $ - V);
    }
    function p(A) {
      let S = s[0];
      for (let V of s) A >= V.minScore && (S = V);
      return S;
    }
    function m(A, S) {
      let V = l(A).scoresByEntity[S] || a(A, S), $ = A.entities[S];
      return { entityId: S, name: $?.name || S, score: V.score, tier: V.tier, targetWords: V.targetWords, reasons: T(V.breakdown), breakdown: V.breakdown };
    }
    function T(A) {
      let S = [];
      return A.lifeImportance > 300 && S.push("accumulated many important life events"), A.majorEvents >= 5 && S.push("participated in multiple major events"), A.dreamCompletions > 0 && S.push("completed a dream-level goal"), A.relationshipNetwork.meaningfulConnections >= 10 && S.push("formed a wide relationship network"), A.relationshipNetwork.hostility >= 20 && S.push("generated significant conflict pressure"), A.causalityScore > 100 && S.push("appears frequently in causality chains"), A.factionInfluence > 20 && S.push("has meaningful faction influence"), A.deathEvents > 0 && S.push("life has reached an ending point"), S.length || S.push("not enough legendary material yet"), S;
    }
    t.exports = { DEFAULT_SCORE_WEIGHTS: o, NOVEL_TIERS: s, ensureNarrativeState: l, calculateEntityNarrativeScore: a, calculateAllNarrativeScores: c, getTopNarrativeEntities: u, getNovelCandidates: d, calculateRelationshipNetworkScore: f, calculateCausalityScore: y, calculateFactionInfluence: g, getNovelTier: p, explainNarrativeScore: m };
  }), a5 = qe((e, t) => {
    "use strict";
    var { getEntityChronicle: r } = Qi(), { calculateEntityNarrativeScore: i, getNovelTier: n } = mp(), o = { SERIALIZING: "serializing", COMPLETED: "completed", PAUSED: "paused", NOT_STARTED: "not_started" }, s = 3200, l = 18e4;
    function a(F) {
      return F.novels || (F.novels = { byEntity: {}, library: [], lastUpdatedTick: null }), F.novels;
    }
    function c(F, W, H = {}) {
      let D = F.entities[W];
      if (!D) throw new Error(`Missing entity ${W}`);
      let v = a(F), b = r(F, W), k = H.narrativeScore || i(F, W), h = n(k.score), x = v.byEntity[W] || null, E = D.status === "dead" ? o.COMPLETED : h.id === "none" ? o.NOT_STARTED : o.SERIALIZING, j = x?.title || d(D, b, k), w = H.targetWords || h.targetWords || 0, Y = V(b, k, w, E), U = { id: x?.id || `novel_${W}`, entityId: W, title: j, status: E, tier: h.id, tierLabel: h.label, targetWords: w, currentWords: Y, estimatedChapters: w ? Math.ceil(w / s) : 0, updatedAt: F.tick, protagonist: { id: D.id, name: D.name || D.id, status: D.status, factionId: D.factionId || null }, premise: f(D, b, k), themes: M(b, k), volumes: p(F, W, b, k, w), supportingCharacters: A(F, W, b), majorConflicts: S(b), source: { eventCount: b.summary.eventCount, arcCount: b.summary.arcCount, majorEvents: b.summary.majorEvents, narrativeScore: k.score } };
      return v.byEntity[W] = U, $(F, U), v.lastUpdatedTick = F.tick, U;
    }
    function u(F, W = {}) {
      let H = a(F), D = W.minTier || "biography", v = [];
      for (let b of Object.keys(F.entities)) {
        let k = i(F, b), h = n(k.score);
        N(h.id, D) && v.push(c(F, b, { narrativeScore: k }));
      }
      return H.library.sort((b, k) => k.narrativeScore - b.narrativeScore), H.library.forEach((b, k) => {
        b.rank = k + 1;
      }), v;
    }
    function d(F, W, H) {
      let D = F.name || F.id, v = M(W, H)[0] || "life";
      return { origin: `${D}: Origin Chronicle`, ambition: `${D}: Road of Ambition`, achievement: `${D}: The Long Ascent`, conflict: `${D}: Years of Conflict`, relationship: `${D}: Bonds and Debts`, ending: `${D}: Final Chronicle`, legend: `${D}: World Legend` }[v] || `${D}: A Life in the World`;
    }
    function f(F, W, H) {
      let D = W.events.filter((b) => b.importance >= 80).length, v = F.status === "dead" ? "completed life" : "ongoing life";
      return { logline: `${F.name || F.id} has an ${v} shaped by ${D} major life events and a narrative score of ${H.score}.`, centralQuestion: y(W, H), promise: g(W, H) };
    }
    function y(F, W) {
      let H = M(F, W);
      return H.includes("ambition") ? "Can ambition reshape a life before the world reshapes it first?" : H.includes("conflict") ? "Can a person survive the consequences of conflict and still remain themselves?" : H.includes("relationship") ? "How much can bonds, debts, and loyalty change a life?" : H.includes("ending") ? "What remains after a life becomes history?" : "How does an ordinary life become worthy of memory?";
    }
    function g(F, W) {
      return W.tier === "world_legend" ? "A world-level epic built from real simulated history." : W.tier === "epic" ? "A long-form epic following ambition, conflict, and consequence." : W.tier === "long_novel" ? "A traditional long novel shaped by growth, setbacks, and major turning points." : W.tier === "short_novel" ? "A focused character novel built around the strongest arcs." : "A concise biography of a life that mattered.";
    }
    function M(F, W) {
      let H = /* @__PURE__ */ new Set();
      for (let D of F.arcs || []) D.key === "origin" && H.add("origin"), D.key === "great_ambition" && H.add("ambition"), D.key === "achievement" && H.add("achievement"), D.key === "conflict" && H.add("conflict"), D.key === "relationship" && H.add("relationship"), D.key === "ending" && H.add("ending");
      return W.score >= 6e3 && H.add("legend"), H.size || H.add("ordinary_life"), Array.from(H);
    }
    function p(F, W, H, D, v) {
      let b = H.arcs || [];
      if (!b.length) return [];
      let k = Math.max(1, b.reduce((h, x) => h + x.importance, 0));
      return b.map((h, x) => {
        let E = v ? Math.max(s, Math.round(v * (h.importance / k))) : 0, j = E ? Math.max(1, Math.ceil(E / s)) : 0;
        return { id: `volume_${W}_${x + 1}`, index: x + 1, title: h.title, arcKey: h.key, startTick: h.startTick, endTick: h.endTick, sourceEventIds: [...h.eventIds], importance: h.importance, wordBudget: E, chapterCount: j, chapters: m(W, h, j, E), tags: [...h.tags || []] };
      });
    }
    function m(F, W, H, D) {
      let v = [];
      if (!H) return v;
      let b = Math.max(1e3, Math.round(D / H));
      for (let k = 0; k < H; k += 1) v.push({ id: `chapter_${F}_${W.key}_${k + 1}`, index: k + 1, title: `${W.title} ${k + 1}`, sourceEventIds: T(W.eventIds, k, H), targetWords: b, status: "planned", summary: "" });
      return v;
    }
    function T(F, W, H) {
      if (!F || !F.length) return [];
      let D = Math.max(1, Math.ceil(F.length / H)), v = W * D;
      return F.slice(v, v + D);
    }
    function A(F, W, H) {
      let D = /* @__PURE__ */ new Map();
      for (let v of H.events || []) for (let b of v.participants || []) !b || b === W || D.set(b, (D.get(b) || 0) + Math.max(1, Math.round(v.importance / 20)));
      return Array.from(D.entries()).sort((v, b) => b[1] - v[1]).slice(0, 20).map(([v, b]) => ({ id: v, name: F.entities[v]?.name || v, weight: b }));
    }
    function S(F) {
      return (F.events || []).filter((W) => W.tags?.includes("conflict") || W.type === "damaged").sort((W, H) => H.importance - W.importance).slice(0, 20).map((W) => ({ eventId: W.id, tick: W.tick, title: W.title, importance: W.importance, participants: W.participants || [] }));
    }
    function V(F, W, H, D) {
      if (!H) return 0;
      if (D === o.COMPLETED) return H;
      let v = Math.min(1, Math.max(0.03, F.summary.totalImportance / Math.max(1, W.score + 1e3)));
      return Math.round(H * v);
    }
    function $(F, W) {
      let H = a(F), D = { id: W.id, entityId: W.entityId, title: W.title, tier: W.tier, status: W.status, narrativeScore: W.source.narrativeScore, currentWords: W.currentWords, targetWords: W.targetWords, updatedAt: W.updatedAt }, v = H.library.findIndex((b) => b.id === D.id);
      v >= 0 ? H.library[v] = { ...H.library[v], ...D } : H.library.push(D);
    }
    function N(F, W) {
      let H = ["none", "biography", "short_novel", "long_novel", "epic", "world_legend"];
      return H.indexOf(F) >= H.indexOf(W);
    }
    function O(F, W) {
      return a(F).byEntity[W] || null;
    }
    function R(F, W = {}) {
      let H = a(F), D = W.minTier || "biography";
      return H.library.filter((v) => N(v.tier, D)).sort((v, b) => b.narrativeScore - v.narrativeScore).slice(0, W.limit || 100);
    }
    t.exports = { NOVEL_STATUS: o, DEFAULT_CHAPTER_WORDS: s, DEFAULT_VOLUME_WORDS: l, ensureNovelState: a, createOrUpdateNovelBlueprint: c, updateNovelBlueprints: u, generateWorkingTitle: d, buildPremise: f, inferThemes: M, buildVolumes: p, getNovelBlueprint: O, getLibraryEntries: R };
  }), yp = qe((e, t) => {
    "use strict";
    var { pruneCausality: r } = Z3(), { pruneWorldGoalHistory: i } = Y3(), { advanceOneTick: n, enqueueAction: o } = hn(), { planAllEntityActions: s } = rd(), { processPopulationTick: l, initializePopulation: a } = cp(), { syncFamiliesFromPopulation: c, updateFamilyStatuses: u } = fp(), { createLegacyForRecentDeaths: d, processPendingLegacies: f } = K3(), { processContractsTick: y } = Lu(), { processOrganizationsTick: g } = Pu(), { ensureEconomyState: M, seedIndustriesFromOrganizations: p, processEconomyTick: m } = J3(), { processCityTick: T } = Q3(), { processIdentityTick: A } = pp(), { processDesireTick: S } = e5(), { processOpportunityTick: V } = hp(), { processInformationTick: $ } = es(), { processMemoryTick: N } = Ys(), { processCultureTick: O } = Fu(), { processReligionTick: R } = Du(), { processCivilizationTick: F } = t5(), { processTechnologyTick: W } = r5(), { processInfrastructureTick: H } = i5(), { processGovernanceTick: D } = n5(), { processProcessesTick: v } = Hu(), { processEmergenceTick: b } = o5(), { processConflictTick: k } = s5(), { processPlayersTick: h } = Zs(), { ingestWorldMemory: x } = Qi(), { calculateAllNarrativeScores: E } = mp(), { updateNovelBlueprints: j } = a5(), w = { autoPlanActions: true, autoPopulation: true, autoFamilies: true, autoLegacy: true, autoContracts: true, autoOrganizations: true, autoEconomy: true, autoCity: true, autoIdentity: true, autoDesire: true, autoOpportunity: true, autoInformation: true, autoMemory: true, autoCulture: true, autoReligion: true, autoCivilization: true, autoTechnology: true, autoInfrastructure: true, autoGovernance: true, autoProcess: true, autoEmergence: true, autoConflict: true, autoPlayers: true, autoHistory: true, autoNarrative: true, autoNovel: true, narrativeEveryTicks: 24, novelEveryTicks: 72, seedIndustriesEveryTicks: 24, maxActionPlansPerTick: 500, maxWorldMemory: 1e3 };
    function Y(C) {
      return C.simulation || (C.simulation = { options: { ...w }, startedAtTick: C.tick || 0, lastTickReport: null, reports: [], counters: { ticks: 0, plannedActions: 0, births: 0, deaths: 0, legaciesCreated: 0, legaciesSettled: 0, contractsProcessed: 0, organizationsProcessed: 0, industriesSeeded: 0, economyTicks: 0, cityTicks: 0, identitiesSynced: 0, desiresUpdated: 0, desireGoalsGenerated: 0, opportunitiesGenerated: 0, opportunitiesClaimed: 0, opportunitiesExpired: 0, informationCreated: 0, informationSpread: 0, memoriesCreated: 0, memoriesFaded: 0, culturesSynced: 0, culturesDrifted: 0, religionsCreated: 0, religionConversions: 0, civilizationsCreated: 0, civilizationsUpdated: 0, technologiesInitialized: 0, technologiesResearched: 0, technologiesUnlocked: 0, infrastructurePlanned: 0, infrastructureBuilt: 0, infrastructureMaintained: 0, infrastructureDegraded: 0, governmentsCreated: 0, governmentsUpdated: 0, unrestEvents: 0, taxCollected: 0, processesCreated: 0, processesUpdated: 0, processesResolved: 0, emergencesDetected: 0, emergencesResolved: 0, conflictsCreated: 0, conflictsEscalated: 0, conflictEvents: 0, conflictsResolved: 0, playersChanged: 0, historyEvents: 0 } }), C.simulation.counters.playersChanged === void 0 && (C.simulation.counters.playersChanged = 0), C.simulation;
    }
    function U(C, I = {}) {
      let L = Y(C);
      if (L.options = { ...w, ...I || {} }, a(C, I.population || {}), M(C), I.seedIndustries !== false) {
        let z = p(C, I.economy || {});
        L.counters.industriesSeeded += z.length;
      }
      return L;
    }
    function q(C, I = 1, L = {}) {
      let z = [];
      for (let G = 0; G < I; G += 1) z.push(B(C, L));
      return z;
    }
    function B(C, I = {}) {
      let L = Y(C), z = { ...L.options, ...I || {} }, G = { tickBefore: C.tick, tickAfter: null, population: null, families: null, legacy: null, contracts: null, contractsProcessed: 0, organizations: null, economy: null, city: null, identities: null, desires: null, opportunities: null, information: null, memories: null, cultures: null, religions: null, civilizations: null, technologies: null, infrastructure: null, governance: null, processes: null, emergences: null, conflicts: null, players: null, plans: [], world: null, history: [], narrative: null, novels: null };
      if (z.autoPopulation && (G.population = l(C, z.population || {}), L.counters.births += G.population.births.length, L.counters.deaths += G.population.deaths.length), z.autoFamilies && (G.families = c(C, { createForUnassigned: true }), u(C)), z.autoLegacy) {
        let J = d(C, z.legacy || {}), X = f(C, z.legacy || {});
        G.legacy = { created: J, processed: X }, L.counters.legaciesCreated += J.length, L.counters.legaciesSettled += X.settled.length;
      }
      if (z.autoContracts && (G.contractsProcessed = K(C), G.contracts = y(C, z.contract || {}), L.counters.contractsProcessed += G.contractsProcessed), z.autoOrganizations && (G.organizations = g(C, z.organization || {}), L.counters.organizationsProcessed += G.organizations.length), z.autoEconomy) {
        let J = z.seedIndustriesEveryTicks === 1 || Z(C.tick || 1, z.seedIndustriesEveryTicks) ? p(C, z.economy || {}) : [];
        G.economy = m(C, z.economy || {}), G.economy.seededIndustries = J, L.counters.industriesSeeded += J.length, L.counters.economyTicks += 1;
      }
      if (z.autoCity && (G.city = T(C, z.city || {}), L.counters.cityTicks += 1), z.autoIdentity && (G.identities = A(C, z.identity || {}), L.counters.identitiesSynced += G.identities.synced.length), z.autoDesire && (G.desires = S(C, z.desire || {}), L.counters.desiresUpdated += G.desires.updated.length, L.counters.desireGoalsGenerated += G.desires.generatedGoals.length), z.autoOpportunity && (G.opportunities = V(C, z.opportunity || {}), L.counters.opportunitiesGenerated += G.opportunities.generated.length, L.counters.opportunitiesClaimed += G.opportunities.claimed.length, L.counters.opportunitiesExpired += G.opportunities.expired.length), z.autoPlanActions) {
        let J = s(C, z.goal || {}).slice(0, z.maxActionPlansPerTick);
        for (let X of J) o(C, X.action);
        G.plans = J.map((X) => ({ entityId: X.entityId, goalId: X.goal.id, actionType: X.action.type })), L.counters.plannedActions += G.plans.length;
      }
      return G.world = n(C, z.world || {}), G.tickAfter = C.tick, z.autoInformation && (G.information = $(C, z.information || {}), L.counters.informationCreated += G.information.createdFromMemory.length, L.counters.informationSpread += G.information.spread.length), z.autoMemory && (G.memories = N(C, z.memory || {}), L.counters.memoriesCreated += G.memories.created.length, L.counters.memoriesFaded += G.memories.faded.length), z.autoCulture && (G.cultures = O(C, z.culture || {}), L.counters.culturesSynced += G.cultures.synced.length, L.counters.culturesDrifted += G.cultures.drifted.length), z.autoReligion && (G.religions = R(C, z.religion || {}), L.counters.religionsCreated += G.religions.created.length, L.counters.religionConversions += G.religions.spread.length), z.autoCivilization && (G.civilizations = F(C, z.civilization || {}), L.counters.civilizationsCreated += G.civilizations.created.length, L.counters.civilizationsUpdated += G.civilizations.updated.length), z.autoTechnology && (G.technologies = W(C, z.technology || {}), L.counters.technologiesInitialized += G.technologies.initialized.length, L.counters.technologiesResearched += G.technologies.researched.length, L.counters.technologiesUnlocked += G.technologies.unlocked.length), z.autoInfrastructure && (G.infrastructure = H(C, z.infrastructure || {}), L.counters.infrastructurePlanned += G.infrastructure.planned.length, L.counters.infrastructureBuilt += G.infrastructure.built.length, L.counters.infrastructureMaintained += G.infrastructure.maintained.length, L.counters.infrastructureDegraded += G.infrastructure.degraded.length), z.autoGovernance && (G.governance = D(C, z.governance || {}), L.counters.governmentsCreated += G.governance.created.length, L.counters.governmentsUpdated += G.governance.updated.length, L.counters.unrestEvents += G.governance.unrest.length, L.counters.taxCollected += G.governance.taxCollected), z.autoProcess && (G.processes = v(C, z.process || {}), L.counters.processesCreated += G.processes.created.length, L.counters.processesUpdated += G.processes.updated.length, L.counters.processesResolved += G.processes.resolved.length), z.autoEmergence && (G.emergences = b(C, z.emergence || {}), L.counters.emergencesDetected += G.emergences.detected.length, L.counters.emergencesResolved += G.emergences.resolved.length), z.autoConflict && (G.conflicts = k(C, z.conflict || {}), L.counters.conflictsCreated += G.conflicts.created.length, L.counters.conflictsEscalated += G.conflicts.escalated.length, L.counters.conflictEvents += G.conflicts.battles.length, L.counters.conflictsResolved += G.conflicts.resolved.length), z.autoPlayers && (G.players = h(C, z.player || {}), L.counters.playersChanged += G.players.changed.length), z.autoHistory && (G.history = x(C, z.history || {}), L.counters.historyEvents += G.history.length), z.autoNarrative && Z(C.tick, z.narrativeEveryTicks) && (G.narrative = E(C, z.narrative || {})), z.autoNovel && Z(C.tick, z.novelEveryTicks) && (G.novels = j(C, z.novel || {})), Q(C, z.maxWorldMemory), r(C, z.retention || {}), i(C, z.retention || {}), L.counters.ticks += 1, L.lastTickReport = _(G), L.reports.push(L.lastTickReport), L.reports.length > 200 && L.reports.shift(), G;
    }
    function _(C) {
      return { tickBefore: C.tickBefore, tickAfter: C.tickAfter, births: C.population?.births?.length || 0, deaths: C.population?.deaths?.length || 0, familyCreated: C.families?.created?.length || 0, legacyCreated: C.legacy?.created?.length || 0, legacySettled: C.legacy?.processed?.settled?.length || 0, contractsProcessed: C.contractsProcessed || C.contracts?.length || 0, organizationsProcessed: C.organizations?.length || 0, industriesSeeded: C.economy?.seededIndustries?.length || 0, economyProcessed: !!C.economy, cityProcessed: !!C.city, identitiesSynced: C.identities?.synced?.length || 0, desiresUpdated: C.desires?.updated?.length || 0, desireGoalsGenerated: C.desires?.generatedGoals?.length || 0, opportunitiesGenerated: C.opportunities?.generated?.length || 0, opportunitiesClaimed: C.opportunities?.claimed?.length || 0, opportunitiesExpired: C.opportunities?.expired?.length || 0, informationCreated: C.information?.createdFromMemory?.length || 0, informationSpread: C.information?.spread?.length || 0, memoriesCreated: C.memories?.created?.length || 0, memoriesFaded: C.memories?.faded?.length || 0, culturesSynced: C.cultures?.synced?.length || 0, culturesDrifted: C.cultures?.drifted?.length || 0, religionsCreated: C.religions?.created?.length || 0, religionConversions: C.religions?.spread?.length || 0, civilizationsCreated: C.civilizations?.created?.length || 0, civilizationsUpdated: C.civilizations?.updated?.length || 0, technologiesInitialized: C.technologies?.initialized?.length || 0, technologiesResearched: C.technologies?.researched?.length || 0, technologiesUnlocked: C.technologies?.unlocked?.length || 0, infrastructurePlanned: C.infrastructure?.planned?.length || 0, infrastructureBuilt: C.infrastructure?.built?.length || 0, infrastructureMaintained: C.infrastructure?.maintained?.length || 0, infrastructureDegraded: C.infrastructure?.degraded?.length || 0, governmentsCreated: C.governance?.created?.length || 0, governmentsUpdated: C.governance?.updated?.length || 0, unrestEvents: C.governance?.unrest?.length || 0, taxCollected: C.governance?.taxCollected || 0, processesCreated: C.processes?.created?.length || 0, processesUpdated: C.processes?.updated?.length || 0, processesResolved: C.processes?.resolved?.length || 0, emergencesDetected: C.emergences?.detected?.length || 0, emergencesResolved: C.emergences?.resolved?.length || 0, conflictsCreated: C.conflicts?.created?.length || 0, conflictsEscalated: C.conflicts?.escalated?.length || 0, conflictEvents: C.conflicts?.battles?.length || 0, conflictsResolved: C.conflicts?.resolved?.length || 0, playersChanged: C.players?.changed?.length || 0, plannedActions: C.plans?.length || 0, completedActions: C.world?.actions?.completed?.length || 0, processedEvents: C.world?.events?.processed?.length || 0, historyEvents: C.history?.length || 0, narrativeUpdated: !!C.narrative, novelsUpdated: Array.isArray(C.novels) ? C.novels.length : 0 };
    }
    function Q(C, I = 1e3) {
      for (Array.isArray(C.memory) || (C.memory = []); C.memory.length > I; ) C.memory.shift();
      return C.memory.length;
    }
    function K(C) {
      return Object.values(C.contracts?.byId || {}).filter((I) => I.status === "active").length;
    }
    function Z(C, I) {
      return !I || I <= 0 ? false : C % I === 0;
    }
    function P(C) {
      let I = Y(C);
      return { startedAtTick: I.startedAtTick, currentTick: C.tick, counters: { ...I.counters }, lastTickReport: I.lastTickReport };
    }
    t.exports = { DEFAULT_SIMULATION_OPTIONS: w, ensureSimulationState: Y, initializeSimulation: U, runSimulationTick: B, runSimulationTicks: q, getSimulationSummary: P };
  }), Zv = qe((e, t) => {
    "use strict";
    var { pruneCausality: r } = Z3(), { pruneWorldGoalHistory: i } = Y3(), { advanceOneTick: n, enqueueAction: o } = hn(), { planAllEntityActions: s } = rd(), { processPopulationTick: l } = cp(), { syncFamiliesFromPopulation: a, updateFamilyStatuses: c } = fp(), { createLegacyForRecentDeaths: u, processPendingLegacies: d } = K3(), { processContractsTick: f } = Lu(), { processOrganizationsTick: y } = Pu(), { seedIndustriesFromOrganizations: g, processEconomyTick: M } = J3(), { processCityTick: p } = Q3(), { processIdentityTick: m } = pp(), { processDesireTick: T } = e5(), { processOpportunityTick: A } = hp(), { processInformationTick: S } = es(), { processMemoryTick: V } = Ys(), { processCultureTick: $ } = Fu(), { processReligionTick: N } = Du(), { processCivilizationTick: O } = t5(), { processTechnologyTick: R } = r5(), { processInfrastructureTick: F } = i5(), { processGovernanceTick: W } = n5(), { processProcessesTick: H } = Hu(), { processEmergenceTick: D } = o5(), { processConflictTick: v } = s5(), { processPlayersTick: b } = Zs(), { ingestWorldMemory: k } = Qi(), { calculateAllNarrativeScores: h } = mp(), { updateNovelBlueprints: x } = a5(), { DEFAULT_SIMULATION_OPTIONS: E, ensureSimulationState: j } = yp(), { createSystemRegistry: w, registerSystem: Y, runSystemSchedule: U, analyzeSystemRegistry: q } = Vn(), B = 1, _ = ["before", "population", "social", "economy", "agency", "advance", "knowledge", "civilization", "finalize", "after"];
    function Q(re = {}) {
      let ee = w({ phases: re.phases || _ });
      for (let ie of K(re)) Y(ee, ie);
      return ee;
    }
    function K() {
      return [G("population.lifecycle", "population", { reads: ["entities", "species", "locations", "population"], writes: ["entities", "locations", "population", "memory"], enabledBy: "autoPopulation", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = l(ee, ie.config.population || {});
        return ie.report.population = oe, X(ie.simulation, "births", oe.births.length), X(ie.simulation, "deaths", oe.deaths.length), oe;
      } }), G("population.families", "population", { after: ["population.lifecycle"], reads: ["entities", "population", "families"], writes: ["entities", "families"], enabledBy: "autoFamilies", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = a(ee, { createForUnassigned: true });
        return c(ee), ie.report.families = oe, oe;
      } }), G("population.legacy", "population", { after: ["population.families"], reads: ["entities", "population", "families", "legacies"], writes: ["entities", "families", "legacies", "memory"], enabledBy: "autoLegacy", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = u(ee, ie.config.legacy || {}), ge = d(ee, ie.config.legacy || {}), we = { created: oe, processed: ge };
        return ie.report.legacy = we, X(ie.simulation, "legaciesCreated", oe.length), X(ie.simulation, "legaciesSettled", ge.settled.length), we;
      } }), G("social.contracts", "social", { reads: ["contracts", "entities", "organizations"], writes: ["contracts", "entities", "organizations", "memory"], enabledBy: "autoContracts", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = de(ee), ge = f(ee, ie.config.contract || {});
        return ie.report.contractsProcessed = oe, ie.report.contracts = ge, X(ie.simulation, "contractsProcessed", oe), ge;
      } }), G("social.organizations", "social", { after: ["social.contracts"], reads: ["organizations", "entities", "contracts"], writes: ["organizations", "entities", "memory"], enabledBy: "autoOrganizations", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = y(ee, ie.config.organization || {});
        return ie.report.organizations = oe, X(ie.simulation, "organizationsProcessed", oe.length), oe;
      } }), G("economy.production", "economy", { reads: ["economy", "organizations", "entities", "locations"], writes: ["economy", "organizations", "entities", "locations", "memory"], enabledBy: "autoEconomy", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = ie.config.seedIndustriesEveryTicks === 1 || ce(ee.tick || 1, ie.config.seedIndustriesEveryTicks) ? g(ee, ie.config.economy || {}) : [], ge = M(ee, ie.config.economy || {});
        return ge.seededIndustries = oe, ie.report.economy = ge, X(ie.simulation, "industriesSeeded", oe.length), X(ie.simulation, "economyTicks", 1), ge;
      } }), G("economy.cities", "economy", { after: ["economy.production"], reads: ["cities", "locations", "entities", "economy"], writes: ["cities", "locations", "entities", "organizations", "memory"], enabledBy: "autoCity", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = p(ee, ie.config.city || {});
        return ie.report.city = oe, X(ie.simulation, "cityTicks", 1), oe;
      } }), G("agency.identity", "agency", { reads: ["entities", "identities", "cultures", "organizations"], writes: ["entities", "identities"], enabledBy: "autoIdentity", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = m(ee, ie.config.identity || {});
        return ie.report.identities = oe, X(ie.simulation, "identitiesSynced", oe.synced.length), oe;
      } }), G("agency.desire", "agency", { after: ["agency.identity"], reads: ["entities", "desires", "goals", "identities"], writes: ["entities", "desires", "goals"], enabledBy: "autoDesire", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = T(ee, ie.config.desire || {});
        return ie.report.desires = oe, X(ie.simulation, "desiresUpdated", oe.updated.length), X(ie.simulation, "desireGoalsGenerated", oe.generatedGoals.length), oe;
      } }), G("agency.opportunity", "agency", { after: ["agency.desire"], reads: ["entities", "opportunities", "goals", "locations", "processes", "conflicts", "governance"], writes: ["entities", "opportunities", "goals"], enabledBy: "autoOpportunity", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = A(ee, ie.config.opportunity || {});
        return ie.report.opportunities = oe, X(ie.simulation, "opportunitiesGenerated", oe.generated.length), X(ie.simulation, "opportunitiesClaimed", oe.claimed.length), X(ie.simulation, "opportunitiesExpired", oe.expired.length), oe;
      } }), G("agency.planning", "agency", { after: ["agency.opportunity"], reads: ["entities", "goals", "opportunities", "locations"], writes: ["actions"], enabledBy: "autoPlanActions", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = s(ee, ie.config.goal || {}).slice(0, ie.config.maxActionPlansPerTick);
        for (let we of oe) o(ee, we.action);
        let ge = oe.map((we) => ({ entityId: we.entityId, goalId: we.goal.id, actionType: we.action.type }));
        return ie.report.plans = ge, X(ie.simulation, "plannedActions", ge.length), ge;
      } }), G("world.advance", "advance", { reads: ["actions", "events", "entities", "locations"], writes: ["tick", "actions", "events", "entities", "locations", "memory"], run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = n(ee, ie.config.world || {});
        return ie.report.world = oe, ie.report.tickAfter = ee.tick, oe;
      } }), G("knowledge.information", "knowledge", { reads: ["information", "memory", "entities"], writes: ["information", "entities"], enabledBy: "autoInformation", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = S(ee, ie.config.information || {});
        return ie.report.information = oe, X(ie.simulation, "informationCreated", oe.createdFromMemory.length), X(ie.simulation, "informationSpread", oe.spread.length), oe;
      } }), G("knowledge.memory", "knowledge", { after: ["knowledge.information"], reads: ["memories", "memory", "entities", "information"], writes: ["memories", "entities"], enabledBy: "autoMemory", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = V(ee, ie.config.memory || {});
        return ie.report.memories = oe, X(ie.simulation, "memoriesCreated", oe.created.length), X(ie.simulation, "memoriesFaded", oe.faded.length), oe;
      } }), G("knowledge.culture", "knowledge", { after: ["knowledge.memory"], reads: ["cultures", "entities", "memories", "information"], writes: ["cultures", "entities"], enabledBy: "autoCulture", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = $(ee, ie.config.culture || {});
        return ie.report.cultures = oe, X(ie.simulation, "culturesSynced", oe.synced.length), X(ie.simulation, "culturesDrifted", oe.drifted.length), oe;
      } }), G("knowledge.religion", "knowledge", { after: ["knowledge.culture"], reads: ["religions", "cultures", "entities"], writes: ["religions", "entities", "organizations"], enabledBy: "autoReligion", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = N(ee, ie.config.religion || {});
        return ie.report.religions = oe, X(ie.simulation, "religionsCreated", oe.created.length), X(ie.simulation, "religionConversions", oe.spread.length), oe;
      } }), G("civilization.civilization", "civilization", { reads: ["civilizations", "cities", "organizations", "cultures", "religions"], writes: ["civilizations", "entities", "organizations"], enabledBy: "autoCivilization", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = O(ee, ie.config.civilization || {});
        return ie.report.civilizations = oe, X(ie.simulation, "civilizationsCreated", oe.created.length), X(ie.simulation, "civilizationsUpdated", oe.updated.length), oe;
      } }), G("civilization.technology", "civilization", { after: ["civilization.civilization"], reads: ["technology", "civilizations", "organizations", "entities"], writes: ["technology", "civilizations", "organizations", "entities"], enabledBy: "autoTechnology", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = R(ee, ie.config.technology || {});
        return ie.report.technologies = oe, X(ie.simulation, "technologiesInitialized", oe.initialized.length), X(ie.simulation, "technologiesResearched", oe.researched.length), X(ie.simulation, "technologiesUnlocked", oe.unlocked.length), oe;
      } }), G("civilization.infrastructure", "civilization", { after: ["civilization.technology"], reads: ["infrastructure", "technology", "cities", "organizations"], writes: ["infrastructure", "cities", "locations", "organizations"], enabledBy: "autoInfrastructure", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = F(ee, ie.config.infrastructure || {});
        return ie.report.infrastructure = oe, X(ie.simulation, "infrastructurePlanned", oe.planned.length), X(ie.simulation, "infrastructureBuilt", oe.built.length), X(ie.simulation, "infrastructureMaintained", oe.maintained.length), X(ie.simulation, "infrastructureDegraded", oe.degraded.length), oe;
      } }), G("civilization.governance", "civilization", { after: ["civilization.infrastructure"], reads: ["governance", "civilizations", "organizations", "cities", "economy"], writes: ["governance", "organizations", "cities", "economy", "entities"], enabledBy: "autoGovernance", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = W(ee, ie.config.governance || {});
        return ie.report.governance = oe, X(ie.simulation, "governmentsCreated", oe.created.length), X(ie.simulation, "governmentsUpdated", oe.updated.length), X(ie.simulation, "unrestEvents", oe.unrest.length), X(ie.simulation, "taxCollected", oe.taxCollected), oe;
      } }), G("civilization.processes", "civilization", { after: ["civilization.governance"], reads: ["processes", "entities", "organizations", "civilizations"], writes: ["processes", "entities", "organizations", "memory"], enabledBy: "autoProcess", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = H(ee, ie.config.process || {});
        return ie.report.processes = oe, X(ie.simulation, "processesCreated", oe.created.length), X(ie.simulation, "processesUpdated", oe.updated.length), X(ie.simulation, "processesResolved", oe.resolved.length), oe;
      } }), G("civilization.emergence", "civilization", { after: ["civilization.processes"], reads: ["emergences", "processes", "entities", "organizations"], writes: ["emergences", "processes", "memory"], enabledBy: "autoEmergence", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = D(ee, ie.config.emergence || {});
        return ie.report.emergences = oe, X(ie.simulation, "emergencesDetected", oe.detected.length), X(ie.simulation, "emergencesResolved", oe.resolved.length), oe;
      } }), G("civilization.conflict", "civilization", { after: ["civilization.emergence"], reads: ["conflicts", "entities", "organizations", "governance", "processes", "opportunities"], writes: ["conflicts", "entities", "organizations", "memory"], enabledBy: "autoConflict", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = v(ee, ie.config.conflict || {});
        return ie.report.conflicts = oe, X(ie.simulation, "conflictsCreated", oe.created.length), X(ie.simulation, "conflictsEscalated", oe.escalated.length), X(ie.simulation, "conflictEvents", oe.battles.length), X(ie.simulation, "conflictsResolved", oe.resolved.length), oe;
      } }), G("civilization.players", "civilization", { after: ["civilization.conflict"], reads: ["players", "entities"], writes: ["players", "entities"], enabledBy: "autoPlayers", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = b(ee, ie.config.player || {});
        return ie.report.players = oe, X(ie.simulation, "playersChanged", oe.changed.length), oe;
      } }), G("finalize.history", "finalize", { reads: ["memory", "history"], writes: ["history"], enabledBy: "autoHistory", run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = k(ee, ie.config.history || {});
        return ie.report.history = oe, X(ie.simulation, "historyEvents", oe.length), oe;
      } }), G("finalize.narrative", "finalize", { after: ["finalize.history"], reads: ["entities", "history", "narrative"], writes: ["narrative"], when: (re) => {
        let ee = re.shared.simulationFrame;
        return !!ee?.config.autoNarrative && ce(re.targetTick, ee.config.narrativeEveryTicks);
      }, run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = h(ee, ie.config.narrative || {});
        return ie.report.narrative = oe, oe;
      } }), G("finalize.novel", "finalize", { after: ["finalize.narrative"], reads: ["narrative", "novels", "history"], writes: ["novels"], when: (re) => {
        let ee = re.shared.simulationFrame;
        return !!ee?.config.autoNovel && ce(re.targetTick, ee.config.novelEveryTicks);
      }, run: (re) => {
        let { world: ee, frame: ie } = J(re), oe = x(ee, ie.config.novel || {});
        return ie.report.novels = oe, oe;
      } }), G("finalize.report", "finalize", { after: ["finalize.novel"], reads: ["simulation", "memory", "causality", "events", "actionQueue", "processes", "causalityArchive", "entities"], writes: ["simulation", "memory", "causality", "causalityArchive", "entities"], run: (re) => {
        let { world: ee, frame: ie } = J(re);
        return I(ee, ie), re.shared.simulationReport = ie.report, L(ie.report);
      } })];
    }
    function Z(re, ee = {}, ie = null, oe = {}) {
      let ge = P(re, ee), we = ie || Q(), xe = { simulationFrame: ge, simulationOptions: ge.config, simulationReport: null }, Ne = U(re, we, { ...oe, tick: ge.report.tickBefore, targetTick: ge.report.tickBefore + 1, shared: xe });
      if (!xe.simulationReport) throw new Error("Simulation pipeline did not finalize its report");
      return { report: xe.simulationReport, schedule: Ne, frame: ge };
    }
    function P(re, ee = {}) {
      let ie = j(re), oe = { ...E, ...ie.options || {}, ...ee || {} };
      return { version: B, simulation: ie, config: oe, report: C(re), finalized: false };
    }
    function C(re) {
      return { tickBefore: re.tick, tickAfter: null, population: null, families: null, legacy: null, contracts: null, contractsProcessed: 0, organizations: null, economy: null, city: null, identities: null, desires: null, opportunities: null, information: null, memories: null, cultures: null, religions: null, civilizations: null, technologies: null, infrastructure: null, governance: null, processes: null, emergences: null, conflicts: null, players: null, plans: [], world: null, history: [], narrative: null, novels: null };
    }
    function I(re, ee) {
      if (!ee || ee.version !== B) throw new Error("Invalid simulation pipeline frame");
      return ee.finalized || (ee.report.tickAfter === null && (ee.report.tickAfter = re.tick), le(re, ee.config.maxWorldMemory), r(re, ee.config.retention || {}), i(re, ee.config.retention || {}), X(ee.simulation, "ticks", 1), ee.simulation.lastTickReport = L(ee.report), ee.simulation.reports.push(ee.simulation.lastTickReport), ee.simulation.reports.length > 200 && ee.simulation.reports.shift(), ee.finalized = true), ee.report;
    }
    function L(re) {
      return { tickBefore: re.tickBefore, tickAfter: re.tickAfter, births: re.population?.births?.length || 0, deaths: re.population?.deaths?.length || 0, familyCreated: re.families?.created?.length || 0, legacyCreated: re.legacy?.created?.length || 0, legacySettled: re.legacy?.processed?.settled?.length || 0, contractsProcessed: re.contractsProcessed || re.contracts?.length || 0, organizationsProcessed: re.organizations?.length || 0, industriesSeeded: re.economy?.seededIndustries?.length || 0, economyProcessed: !!re.economy, cityProcessed: !!re.city, identitiesSynced: re.identities?.synced?.length || 0, desiresUpdated: re.desires?.updated?.length || 0, desireGoalsGenerated: re.desires?.generatedGoals?.length || 0, opportunitiesGenerated: re.opportunities?.generated?.length || 0, opportunitiesClaimed: re.opportunities?.claimed?.length || 0, opportunitiesExpired: re.opportunities?.expired?.length || 0, informationCreated: re.information?.createdFromMemory?.length || 0, informationSpread: re.information?.spread?.length || 0, memoriesCreated: re.memories?.created?.length || 0, memoriesFaded: re.memories?.faded?.length || 0, culturesSynced: re.cultures?.synced?.length || 0, culturesDrifted: re.cultures?.drifted?.length || 0, religionsCreated: re.religions?.created?.length || 0, religionConversions: re.religions?.spread?.length || 0, civilizationsCreated: re.civilizations?.created?.length || 0, civilizationsUpdated: re.civilizations?.updated?.length || 0, technologiesInitialized: re.technologies?.initialized?.length || 0, technologiesResearched: re.technologies?.researched?.length || 0, technologiesUnlocked: re.technologies?.unlocked?.length || 0, infrastructurePlanned: re.infrastructure?.planned?.length || 0, infrastructureBuilt: re.infrastructure?.built?.length || 0, infrastructureMaintained: re.infrastructure?.maintained?.length || 0, infrastructureDegraded: re.infrastructure?.degraded?.length || 0, governmentsCreated: re.governance?.created?.length || 0, governmentsUpdated: re.governance?.updated?.length || 0, unrestEvents: re.governance?.unrest?.length || 0, taxCollected: re.governance?.taxCollected || 0, processesCreated: re.processes?.created?.length || 0, processesUpdated: re.processes?.updated?.length || 0, processesResolved: re.processes?.resolved?.length || 0, emergencesDetected: re.emergences?.detected?.length || 0, emergencesResolved: re.emergences?.resolved?.length || 0, conflictsCreated: re.conflicts?.created?.length || 0, conflictsEscalated: re.conflicts?.escalated?.length || 0, conflictEvents: re.conflicts?.battles?.length || 0, conflictsResolved: re.conflicts?.resolved?.length || 0, playersChanged: re.players?.changed?.length || 0, plannedActions: re.plans?.length || 0, completedActions: re.world?.actions?.completed?.length || 0, processedEvents: re.world?.events?.processed?.length || 0, historyEvents: re.history?.length || 0, narrativeUpdated: !!re.narrative, novelsUpdated: Array.isArray(re.novels) ? re.novels.length : 0 };
    }
    function z(re) {
      let ee = q(re || Q());
      return { version: B, phases: [...ee.phases], order: [...ee.order], warnings: ee.warnings, systems: ee.order.length };
    }
    function G(re, ee, ie) {
      let oe = ie.enabledBy || null, ge = ie.when || null;
      return { id: re, phase: ee, priority: Number(ie.priority || 0), after: ie.after || [], before: ie.before || [], reads: ie.reads || [], writes: ie.writes || [], tags: ["simulation", ee, ...ie.tags || []], when: (we) => {
        let xe = we.shared.simulationFrame;
        return !xe || oe && !xe.config[oe] ? false : ge ? ge(we) : true;
      }, run: ie.run };
    }
    function J(re) {
      let ee = re.shared.simulationFrame;
      if (!ee || ee.version !== B) throw new Error(`System ${re.system.id} requires a simulation pipeline frame`);
      return { world: re.world, frame: ee };
    }
    function X(re, ee, ie) {
      re.counters[ee] === void 0 && (re.counters[ee] = 0), re.counters[ee] += Number(ie || 0);
    }
    function le(re, ee = 1e3) {
      for (Array.isArray(re.memory) || (re.memory = []); re.memory.length > ee; ) re.memory.shift();
      return re.memory.length;
    }
    function de(re) {
      return Object.values(re.contracts?.byId || {}).filter((ee) => ee.status === "active").length;
    }
    function ce(re, ee) {
      return !ee || ee <= 0 ? false : Number(re || 0) % Number(ee) === 0;
    }
    t.exports = { SIMULATION_PIPELINE_VERSION: B, SIMULATION_PIPELINE_PHASES: _, createSimulationPipelineRegistry: Q, createSimulationSystemDefinitions: K, runSimulationPipelineTick: Z, createSimulationFrame: P, createEmptySimulationReport: C, finalizeSimulationFrame: I, compactSimulationReport: L, getSimulationPipelineSummary: z };
  }), l5 = qe((e, t) => {
    "use strict";
    var { cloneCanonical: r } = dp(), { ensureSchedulerState: i } = Vn(), n = 1, o = { OFF: "off", WARN: "warn", ERROR: "error" }, s = { policy: o.ERROR, maxViolations: 50, recordValues: false };
    function l(I = {}) {
      if (!I || typeof I != "object") throw new Error("System contract definition must be an object");
      return { version: n, description: I.description ? String(I.description) : null, inputs: W(I.inputs), output: I.output === void 0 ? null : H(I.output), postconditions: W(I.postconditions), validateInput: typeof I.validateInput == "function" ? I.validateInput : null, validateOutput: typeof I.validateOutput == "function" ? I.validateOutput : null, metadata: { ...I.metadata || {} } };
    }
    function a(I, L, z = {}) {
      if (!I || typeof I != "object" || typeof I.run != "function") throw new Error("attachSystemContract requires a normalized system");
      let G = L?.version === n ? L : l(L || {}), J = I.contractRuntime?.originalRun || I.run;
      return I.contract = G, I.contractRuntime = { version: n, originalRun: J, options: R(z) }, I.run = (X) => f(I, X), I;
    }
    function c(I) {
      return I?.contractRuntime?.originalRun && (I.run = I.contractRuntime.originalRun, delete I.contract, delete I.contractRuntime), I;
    }
    function u(I, L = {}, z = {}) {
      C(I);
      let G = [], J = [];
      for (let [le, de] of Object.entries(L || {})) {
        let ce = I.systems[le];
        if (!ce) {
          J.push(le);
          continue;
        }
        a(ce, de, z), G.push(le);
      }
      let X = Object.keys(I.systems).filter((le) => !I.systems[le].contract).sort();
      return { attached: G.sort(), missingSystems: J.sort(), missingContracts: X, coverage: Object.keys(I.systems).length ? G.length / Object.keys(I.systems).length : 1 };
    }
    function d(I) {
      C(I);
      let L = Object.values(I.systems), z = L.filter((J) => J.contract).map((J) => J.id).sort(), G = L.filter((J) => !J.contract).map((J) => J.id).sort();
      return { systems: L.length, contracted: z.length, uncontracted: G.length, coverage: L.length ? z.length / L.length : 1, contractedIds: z, uncontractedIds: G };
    }
    function f(I, L) {
      let z = I.contractRuntime;
      if (!z?.originalRun || !I.contract) throw new Error(`System ${I?.id || "unknown"} has an invalid contract runtime`);
      let G = F(L.options?.contractPolicy ?? z.options.policy), J = Q(L.report, I.id), X = { version: n, policy: G, input: x("not_run"), output: x("not_run"), postconditions: x("not_run") };
      if (J && (J.contract = X), G === o.OFF) return X.input.status = "disabled", X.output.status = "disabled", X.postconditions.status = "disabled", z.originalRun(L);
      let le = V(L.world), de = y(I.contract, L, z.options);
      X.input = x(de.length ? "invalid" : "valid", de), N(le, I, "input", de, L.tick, G), O(I, "input", de, L, G);
      let ce = z.originalRun(L);
      if (ce && typeof ce.then == "function") return ce;
      let re = g(I.contract, ce, L, z.options);
      X.output = x(re.length ? "invalid" : "valid", re), N(le, I, "output", re, L.tick, G), O(I, "output", re, L, G);
      let ee = M(I.contract, L, z.options);
      return X.postconditions = x(ee.length ? "invalid" : "valid", ee), N(le, I, "postconditions", ee, L.tick, G), O(I, "postconditions", ee, L, G), ce;
    }
    function y(I, L, z = {}) {
      let G = k(L), J = h(L, "input", z), X = p(I.inputs, G, J);
      return v(X, I.validateInput, G, J), K(X, z.maxViolations);
    }
    function g(I, L, z, G = {}) {
      let J = h(z, "output", G, L), X = [];
      return I.output && m(L, I.output, "$result", X, J), v(X, I.validateOutput, L, J), K(X, G.maxViolations);
    }
    function M(I, L, z = {}) {
      let G = h(L, "postconditions", z);
      return K(p(I.postconditions, k(L), G), z.maxViolations);
    }
    function p(I, L, z) {
      let G = [];
      for (let J of I || []) {
        let X = D(L, J.path);
        if (!X.exists) {
          J.optional || G.push(E(z.stage, J.path, "required_path_missing", `Required contract path ${J.path} is missing`, U(J.schema), "missing"));
          continue;
        }
        m(X.value, J.schema, J.path, G, z);
      }
      return G;
    }
    function m(I, L, z = "$", G = [], J = {}) {
      let X = H(L);
      return X.nullable && I === null ? G : X.anyOf?.length ? (X.anyOf.map((le) => {
        let de = [];
        return m(I, le, z, de, J), de;
      }).some((le) => le.length === 0) || G.push(E(J.stage, z, "any_of_mismatch", `${z} does not match any allowed schema`, X.anyOf.map(U), q(I))), G) : X.type !== "any" && !w(I, X.type) ? (G.push(E(J.stage, z, "type_mismatch", `${z} must be ${X.type}, received ${q(I)}`, X.type, q(I))), G) : (T(I, X, z, G, J), Array.isArray(I) && A(I, X, z, G, J), P(I) && S(I, X, z, G, J), typeof X.validate == "function" && v(G, X.validate, I, { ...J, path: z, schema: X }), G);
    }
    function T(I, L, z, G, J) {
      if (L.const !== void 0 && !Object.is(I, L.const) && G.push(E(J.stage, z, "const_mismatch", `${z} must equal ${String(L.const)}`, L.const, B(I, J.recordValues))), L.enum && !L.enum.some((X) => Object.is(X, I)) && G.push(E(J.stage, z, "enum_mismatch", `${z} is not an allowed value`, [...L.enum], B(I, J.recordValues))), typeof I == "number" && Number.isFinite(I) && (L.minimum !== void 0 && I < L.minimum && G.push(j(J.stage, z, "minimum", L.minimum, I)), L.maximum !== void 0 && I > L.maximum && G.push(j(J.stage, z, "maximum", L.maximum, I))), typeof I == "string") {
        let X = Array.from(I).length;
        L.minLength !== void 0 && X < L.minLength && G.push(j(J.stage, z, "minLength", L.minLength, X)), L.maxLength !== void 0 && X > L.maxLength && G.push(j(J.stage, z, "maxLength", L.maxLength, X)), L.pattern && !L.pattern.test(I) && G.push(E(J.stage, z, "pattern_mismatch", `${z} does not match ${L.pattern}`, String(L.pattern), J.recordValues ? I : `string(${I.length})`));
      }
    }
    function A(I, L, z, G, J) {
      L.minItems !== void 0 && I.length < L.minItems && G.push(j(J.stage, z, "minItems", L.minItems, I.length)), L.maxItems !== void 0 && I.length > L.maxItems && G.push(j(J.stage, z, "maxItems", L.maxItems, I.length)), L.items && I.forEach((X, le) => m(X, L.items, `${z}[${le}]`, G, J));
    }
    function S(I, L, z, G, J) {
      for (let X of L.required || []) Object.prototype.hasOwnProperty.call(I, X) || G.push(E(J.stage, `${z}.${X}`, "required_property_missing", `${z} is missing required property ${X}`, U(L.properties?.[X] || "any"), "missing"));
      for (let [X, le] of Object.entries(L.properties || {})) Object.prototype.hasOwnProperty.call(I, X) && m(I[X], le, `${z}.${X}`, G, J);
      if (L.additionalProperties === false) {
        let X = new Set(Object.keys(L.properties || {}));
        for (let le of Object.keys(I)) X.has(le) || G.push(E(J.stage, `${z}.${le}`, "additional_property", `${z} contains undeclared property ${le}`, "declared property", le));
      }
    }
    function V(I) {
      let L = i(I);
      (!L.contracts || typeof L.contracts != "object") && (L.contracts = { version: n, validations: 0, violations: 0, warnings: 0, failures: 0, inputFailures: 0, outputFailures: 0, postconditionFailures: 0, systems: {}, lastViolation: null, recentViolations: [] });
      let z = L.contracts;
      if (z.version !== n) throw new Error(`Unsupported system contract state version ${z.version}`);
      (!z.systems || typeof z.systems != "object") && (z.systems = {}), Array.isArray(z.recentViolations) || (z.recentViolations = []);
      for (let G of ["validations", "violations", "warnings", "failures", "inputFailures", "outputFailures", "postconditionFailures"]) (!Number.isInteger(z[G]) || z[G] < 0) && (z[G] = 0);
      return z;
    }
    function $(I) {
      let L = V(I);
      return r({ version: L.version, validations: L.validations, violations: L.violations, warnings: L.warnings, failures: L.failures, inputFailures: L.inputFailures, outputFailures: L.outputFailures, postconditionFailures: L.postconditionFailures, lastViolation: L.lastViolation, recentViolations: L.recentViolations, systems: Object.values(L.systems || {}).sort((z, G) => z.id.localeCompare(G.id)) });
    }
    function N(I, L, z, G, J, X) {
      I.validations += 1, I.systems[L.id] || (I.systems[L.id] = { id: L.id, validations: 0, violations: 0, warnings: 0, failures: 0, lastStage: null, lastTick: null, lastViolation: null });
      let le = I.systems[L.id];
      if (le.validations += 1, le.lastStage = z, le.lastTick = J, !G.length) return;
      I.violations += G.length, le.violations += G.length, z === "input" && (I.inputFailures += 1), z === "output" && (I.outputFailures += 1), z === "postconditions" && (I.postconditionFailures += 1), X === o.WARN ? (I.warnings += 1, le.warnings += 1) : (I.failures += 1, le.failures += 1);
      let de = { systemId: L.id, stage: z, tick: J, policy: X, violations: r(G) };
      I.lastViolation = de, le.lastViolation = de, I.recentViolations.push(de), I.recentViolations.length > 100 && I.recentViolations.shift();
    }
    function O(I, L, z, G, J) {
      if (!z.length || J === o.WARN) return;
      let X = new Error(`System ${I.id} ${L} contract failed with ${z.length} violation(s)`);
      throw X.name = "SystemContractError", X.code = "system_contract_violation", X.systemId = I.id, X.stage = L, X.violations = r(z), X.tick = G.tick, X;
    }
    function R(I = {}) {
      return { ...s, ...I || {}, policy: F(I.policy ?? s.policy), maxViolations: Math.max(1, Number(I.maxViolations || s.maxViolations)), recordValues: !!I.recordValues };
    }
    function F(I) {
      let L = String(I || s.policy).trim().toLowerCase();
      if (!Object.values(o).includes(L)) throw new Error(`Unsupported system contract policy ${L}`);
      return L;
    }
    function W(I) {
      return (Array.isArray(I) ? I : I ? [I] : []).map((L) => {
        if (typeof L == "string") return { path: L, optional: false, schema: H("any") };
        if (!L || typeof L != "object") throw new Error("Contract path rule must be a string or object");
        let z = String(L.path || "").trim();
        if (!z) throw new Error("Contract path rule requires path");
        return { path: z, optional: !!L.optional, schema: H(L.schema ?? L.type ?? "any") };
      });
    }
    function H(I) {
      if (typeof I == "string") return { type: Y(I) };
      if (typeof I == "function") return { type: "any", validate: I };
      if (!I || typeof I != "object") return { type: "any" };
      let L = { ...I };
      return Array.isArray(L.anyOf) && (L.anyOf = L.anyOf.map(H)), L.items !== void 0 && (L.items = H(L.items)), L.properties && typeof L.properties == "object" && (L.properties = Object.fromEntries(Object.entries(L.properties).map(([z, G]) => [z, H(G)]))), L.required = Z(L.required), L.enum = Array.isArray(L.enum) ? [...L.enum] : null, L.pattern && !(L.pattern instanceof RegExp) && (L.pattern = new RegExp(String(L.pattern))), L.type = L.type ? Y(L.type) : L.anyOf ? null : "any", L;
    }
    function D(I, L) {
      let z = I;
      for (let G of _(L)) {
        if (z == null) return { exists: false, value: void 0 };
        if (!Object.prototype.hasOwnProperty.call(Object(z), G)) return { exists: false, value: void 0 };
        z = z[G];
      }
      return { exists: true, value: z };
    }
    function v(I, L, z, G) {
      if (typeof L != "function") return;
      let J;
      try {
        J = L(z, G);
      } catch (X) {
        J = { path: G.path || "$custom", code: "validator_exception", message: X.message || String(X), expected: "validator success", actual: "exception" };
      }
      for (let X of b(J, G)) I.push(X);
    }
    function b(I, L) {
      return I == null || I === true ? [] : I === false ? [E(L.stage, L.path || "$custom", "custom_validation_failed", "Custom contract validator returned false", "validator success", false)] : typeof I == "string" ? [E(L.stage, L.path || "$custom", "custom_validation_failed", I, "validator success", "invalid")] : (Array.isArray(I) ? I : [I]).map((z) => E(z?.stage || L.stage, z?.path || L.path || "$custom", z?.code || "custom_validation_failed", z?.message || "Custom contract validation failed", z?.expected ?? "validator success", z?.actual ?? "invalid"));
    }
    function k(I) {
      return { world: I.world, shared: I.shared, options: I.options, system: I.system, report: I.report, tick: I.tick, targetTick: I.targetTick };
    }
    function h(I, L, z, G) {
      return { stage: L, systemId: I.system.id, context: I, result: G, recordValues: !!z.recordValues };
    }
    function x(I, L = []) {
      return { status: I, violations: r(L) };
    }
    function E(I, L, z, G, J, X) {
      return { stage: I || "unknown", path: L || "$", code: z || "contract_violation", message: G || "System contract violation", expected: J ?? null, actual: X ?? null };
    }
    function j(I, L, z, G, J) {
      return E(I, L, `${z}_violation`, `${L} violates ${z} ${G}`, G, J);
    }
    function w(I, L) {
      return L === "any" || L === null ? true : L === "null" ? I === null : L === "array" ? Array.isArray(I) : L === "object" ? P(I) : L === "integer" ? Number.isInteger(I) : L === "number" ? typeof I == "number" && Number.isFinite(I) : L === "string" ? typeof I == "string" : L === "boolean" ? typeof I == "boolean" : false;
    }
    function Y(I) {
      let L = String(I || "").trim();
      if (!["any", "null", "array", "object", "integer", "number", "string", "boolean"].includes(L)) throw new Error(`Unsupported contract schema type ${L}`);
      return L;
    }
    function U(I) {
      let L = H(I);
      return L.anyOf ? `anyOf(${L.anyOf.map(U).join(", ")})` : L.const !== void 0 ? `const(${String(L.const)})` : L.enum ? `enum(${L.enum.map(String).join(", ")})` : L.type || "any";
    }
    function q(I) {
      return I === null ? "null" : Array.isArray(I) ? `array(${I.length})` : Number.isInteger(I) ? "integer" : typeof I == "number" ? Number.isFinite(I) ? "number" : String(I) : P(I) ? "object" : typeof I;
    }
    function B(I, L) {
      if (!L) return q(I);
      try {
        return r(I);
      } catch {
        return q(I);
      }
    }
    function _(I) {
      return String(I || "").replace(/\[(\d+)\]/g, ".$1").split(".").map((L) => L.trim()).filter(Boolean);
    }
    function Q(I, L) {
      if (!Array.isArray(I?.systems)) return null;
      for (let z = I.systems.length - 1; z >= 0; z -= 1) if (I.systems[z].id === L) return I.systems[z];
      return null;
    }
    function K(I, L) {
      return I.slice(0, Math.max(1, Number(L || s.maxViolations)));
    }
    function Z(I) {
      let L = Array.isArray(I) ? I : I ? [I] : [];
      return [...new Set(L.map((z) => String(z || "").trim()).filter(Boolean))];
    }
    function P(I) {
      return !!I && typeof I == "object" && !Array.isArray(I);
    }
    function C(I) {
      if (!I?.systems || typeof I.systems != "object") throw new Error("System contract operation requires a system registry");
    }
    t.exports = { SYSTEM_CONTRACT_VERSION: n, CONTRACT_POLICIES: o, DEFAULT_CONTRACT_OPTIONS: s, createSystemContract: l, attachSystemContract: a, detachSystemContract: c, attachRegistryContracts: u, analyzeContractCoverage: d, validateContractInputs: y, validateContractOutput: g, validateContractPostconditions: M, validateSchema: m, ensureSystemContractState: V, getSystemContractSummary: $, normalizeContractOptions: R, normalizeContractPolicy: F, normalizeSchema: H, resolvePath: D, describeSchema: U, describeValue: q };
  }), Yv = qe((e, t) => {
    "use strict";
    var { createSystemContract: r, attachRegistryContracts: i, analyzeContractCoverage: n } = l5(), o = 1;
    function s() {
      return { "natural.world": c({ calendar: g(), climate: g(), weather: g(), resources: g(), disasters: g() }, ["calendar", "climate", "weather", "resources", "disasters"]), "ecology.world": c({ habitats: g(), seeded: M(), populations: g(), foodWeb: g(), disease: g(), migration: g() }, ["habitats", "seeded", "populations", "foodWeb", "disease", "migration"]), "population.lifecycle": c({ births: M(), deaths: M() }, ["births", "deaths"]), "population.families": c({ created: M() }, ["created"]), "population.legacy": c({ created: M(), processed: g() }, ["created", "processed"]), "social.contracts": u(), "social.organizations": u(), "economy.production": c({ seededIndustries: M() }, ["seededIndustries"]), "economy.cities": c(), "agency.identity": c({ synced: M() }, ["synced"]), "agency.desire": c({ updated: M(), generatedGoals: M() }, ["updated", "generatedGoals"]), "agency.opportunity": c({ generated: M(), claimed: M(), expired: M() }, ["generated", "claimed", "expired"]), "agency.planning": u({ type: "object", required: ["entityId", "goalId", "actionType"], properties: { entityId: T(), goalId: T(), actionType: T() } }), "world.advance": r({ description: "Advance the canonical world clock and process queued actions and events.", inputs: f(), output: g(), postconditions: [y("world.tick", p({ minimum: 0 }))], validateOutput(A, S) {
        return S.context.world.tick !== S.context.targetTick ? { path: "world.tick", code: "target_tick_mismatch", message: "World advance must leave world.tick at targetTick", expected: S.context.targetTick, actual: S.context.world.tick } : true;
      } }), "knowledge.information": c({ createdFromMemory: M(), spread: M() }, ["createdFromMemory", "spread"]), "knowledge.memory": c({ created: M(), faded: M() }, ["created", "faded"]), "knowledge.culture": c({ synced: M(), drifted: M() }, ["synced", "drifted"]), "knowledge.religion": c({ created: M(), spread: M() }, ["created", "spread"]), "civilization.civilization": c({ created: M(), updated: M() }, ["created", "updated"]), "civilization.technology": c({ initialized: M(), researched: M(), unlocked: M() }, ["initialized", "researched", "unlocked"]), "civilization.infrastructure": c({ planned: M(), built: M(), maintained: M(), degraded: M() }, ["planned", "built", "maintained", "degraded"]), "civilization.governance": c({ created: M(), updated: M(), unrest: M(), taxCollected: m({ minimum: 0 }), environment: g(), responses: M() }, ["created", "updated", "unrest", "taxCollected", "environment", "responses"]), "civilization.processes": c({ created: M(), updated: M(), resolved: M() }, ["created", "updated", "resolved"]), "civilization.emergence": c({ detected: M(), resolved: M() }, ["detected", "resolved"]), "civilization.conflict": c({ created: M(), escalated: M(), battles: M(), resolved: M() }, ["created", "escalated", "battles", "resolved"]), "civilization.players": c({ changed: M() }, ["changed"]), "finalize.history": u(), "finalize.narrative": d(["array", "object"]), "finalize.novel": d(["array", "object"]), "world.consistency": r({ description: "Audit and optionally repair core world state consistency before the final tick report is persisted.", inputs: f(), output: { type: "object", required: ["version", "tick", "ok", "issueCount", "repairedCount", "issues", "repairs"], properties: { version: p({ const: 1 }), tick: p({ minimum: 0 }), ok: { type: "boolean" }, issueCount: p({ minimum: 0 }), repairedCount: p({ minimum: 0 }), issues: M(), repairs: M() } }, postconditions: [y("world.consistency.lastReport", g())] }), "finalize.report": r({ description: "Finalize simulation counters and persist the compact tick report.", inputs: f(), output: { type: "object", required: ["tickBefore", "tickAfter", "completedActions", "processedEvents"], properties: { tickBefore: p({ minimum: 0 }), tickAfter: p({ minimum: 0 }), completedActions: p({ minimum: 0 }), processedEvents: p({ minimum: 0 }) } }, postconditions: [y("shared.simulationFrame.finalized", { type: "boolean", const: true }), y("world.simulation.lastTickReport", g())] }) };
    }
    function l(A, S = {}) {
      let V = s(), $ = i(A, V, S);
      return { version: o, ...$ };
    }
    function a(A) {
      return { version: o, ...n(A) };
    }
    function c(A = {}, S = []) {
      return r({ inputs: f(), output: g(A, S) });
    }
    function u(A = null) {
      return r({ inputs: f(), output: M(A) });
    }
    function d(A) {
      return r({ inputs: f(), output: { anyOf: (A || []).map((S) => ({ type: S })) } });
    }
    function f() {
      return [y("world", g()), y("world.tick", p({ minimum: 0 })), y("shared.simulationFrame", g()), y("shared.simulationFrame.version", p({ const: 1 })), y("shared.simulationFrame.config", g()), y("shared.simulationFrame.report", g()), y("targetTick", p({ minimum: 1 }))];
    }
    function y(A, S, V = false) {
      return { path: A, schema: S, optional: V };
    }
    function g(A = {}, S = []) {
      return { type: "object", required: S, properties: A };
    }
    function M(A = null) {
      return A ? { type: "array", items: A } : { type: "array" };
    }
    function p(A = {}) {
      return { type: "integer", ...A };
    }
    function m(A = {}) {
      return { type: "number", ...A };
    }
    function T() {
      return { type: "string", minLength: 1 };
    }
    t.exports = { SIMULATION_CONTRACT_SET_VERSION: o, createSimulationSystemContracts: s, attachSimulationSystemContracts: l, getSimulationContractCoverage: a, baseInputs: f, objectSchema: g, arraySchema: M, integerSchema: p, numberSchema: m, nonEmptyStringSchema: T };
  }), Kv = qe((e, t) => {
    "use strict";
    var r = ["spring", "summer", "autumn", "winter"], i = ["clear", "cloudy", "rain", "storm", "snow", "drought", "heatwave", "cold_snap"], n = ["flood", "wildfire", "drought", "blizzard", "earthquake", "pestilence"], o = { ticksPerDay: 24, daysPerMonth: 30, monthsPerYear: 12, resourceRegenerationRate: 0.05, resourceCapacityMultiplier: 2, disasterChance: 0.015, maxDisastersPerTick: 3, weatherMemory: 120, disasterMemory: 100, baselineTemperature: 16, baselineHumidity: 0.55, baselinePrecipitation: 0.35, biomeResourceProfiles: { plains: { food: 1.2, water: 1, wood: 0.7, herbs: 0.4 }, forest: { food: 0.8, water: 1.1, wood: 1.5, herbs: 0.8 }, mountain: { food: 0.35, water: 0.8, stone: 1.6, ore: 1.1, herbs: 0.35 }, desert: { food: 0.2, water: 0.25, stone: 0.7, ore: 0.45 }, tundra: { food: 0.25, water: 0.7, wood: 0.25, stone: 0.6 }, wetland: { food: 1, water: 1.6, herbs: 1.1, wood: 0.4 }, coast: { food: 1.1, water: 1.2, salt: 1, wood: 0.3 }, urban: { food: 0.2, water: 0.6, wood: 0.1, stone: 0.4 } } };
    function s(K, Z = {}) {
      (!K.natural || typeof K.natural != "object") && (K.natural = l(K, Z));
      let P = K.natural;
      if (P.version !== 1) throw new Error(`Unsupported natural world state version ${P.version}`);
      return (!P.calendar || typeof P.calendar != "object") && (P.calendar = $(K, Z)), (!P.climate || typeof P.climate != "object") && (P.climate = { zones: {}, stats: Y() }), (!P.weather || typeof P.weather != "object") && (P.weather = { byLocation: {}, history: [], stats: Y() }), (!P.resources || typeof P.resources != "object") && (P.resources = { capacities: {}, regenerated: {}, depleted: {}, stats: Y() }), (!P.disasters || typeof P.disasters != "object") && (P.disasters = { active: {}, history: [], stats: Y() }), (!P.stats || typeof P.stats != "object") && (P.stats = Y()), P;
    }
    function l(K, Z = {}) {
      return { version: 1, createdAtTick: Number(K?.tick || 0), calendar: $(K, Z), climate: { zones: {}, stats: Y() }, weather: { byLocation: {}, history: [], stats: Y() }, resources: { capacities: {}, regenerated: {}, depleted: {}, stats: Y() }, disasters: { active: {}, history: [], stats: Y() }, stats: Y() };
    }
    function a(K, Z = {}, P = {}) {
      let C = s(K, Z), I = P.random || w(), L = j(Z), z = c(K, L), G = u(K, L, I), J = d(K, L, I), X = f(K, L, I), le = y(K, L, I);
      return C.stats.ticks = Number(C.stats.ticks || 0) + 1, { calendar: z, climate: G, weather: J, resources: X, disasters: le };
    }
    function c(K, Z = {}) {
      let P = s(K, Z), C = j(Z), I = Math.max(0, Number(K.tick || 0)), L = Math.max(1, Number(C.ticksPerDay)), z = Math.max(1, Number(C.daysPerMonth)), G = Math.max(1, Number(C.monthsPerYear)), J = Math.floor(I / L), X = I % L, le = J % z + 1, de = Math.floor(J / z) % G, ce = Math.floor(J / (z * G)) + 1, re = O(de, G), ee = P.calendar, ie = { tick: I, hour: X, dayIndex: J, dayOfMonth: le, month: de + 1, year: ce, season: re, isNewDay: !ee || ee.dayIndex !== J, isNewMonth: !ee || ee.month !== de + 1 || ee.year !== ce, isNewYear: !ee || ee.year !== ce };
      return P.calendar = ie, ie;
    }
    function u(K, Z = {}, P = null) {
      let C = s(K, Z), I = j(Z), L = P || w(), z = {};
      for (let G of Object.values(K.locations || {})) {
        let J = G.id, X = W(G, I), le = _(Number(G.altitude || G.elevation || G.meta?.altitude || G.meta?.elevation || 0), -500, 9e3), de = _(Number(G.latitude || G.lat || G.meta?.latitude || G.meta?.lat || D(X)), -90, 90), ce = R(C.calendar.season), re = L.float(`climate:${J}:humidity`) - 0.5, ee = L.float(`climate:${J}:temperature`) - 0.5, ie = Number(I.baselineTemperature) + v(X) - Math.abs(de) * 0.22 - le * 6e-3 + ce.temperature + ee * 3, oe = _(Number(I.baselineHumidity) + b(X) + ce.humidity + re * 0.12, 0, 1), ge = _(Number(I.baselinePrecipitation) + k(X) + ce.precipitation + re * 0.15, 0, 1);
        z[J] = { locationId: J, biome: X, latitude: de, altitude: le, temperature: Q(ie, 2), humidity: Q(oe, 3), precipitation: Q(ge, 3), fertility: Q(h({ biome: X, humidity: oe, precipitation: ge, temperature: ie }), 3), aridity: Q(_(1 - oe + (ie > 28 ? 0.1 : 0), 0, 1), 3) };
      }
      return C.climate.zones = z, C.climate.stats = { ticks: Number(C.climate.stats?.ticks || 0) + 1, zones: Object.keys(z).length, averageTemperature: Q(U(Object.values(z).map((G) => G.temperature)), 2), averageHumidity: Q(U(Object.values(z).map((G) => G.humidity)), 3) }, { zones: z, stats: { ...C.climate.stats } };
    }
    function d(K, Z = {}, P = null) {
      let C = s(K, Z), I = j(Z), L = P || w(), z = [];
      for (let [G, J] of Object.entries(C.climate.zones || {})) {
        let X = C.weather.byLocation[G] || null, le = m(J, X, C.calendar, L, G);
        C.weather.byLocation[G] = le, z.push(le), C.weather.history.push({ tick: Number(K.tick || 0), locationId: G, type: le.type, severity: le.severity, temperature: le.temperature, precipitation: le.precipitation });
      }
      return B(C.weather.history, I.weatherMemory), C.weather.stats = { ticks: Number(C.weather.stats?.ticks || 0) + 1, updated: z.length, byType: q(z.map((G) => G.type)) }, { updated: z, byType: { ...C.weather.stats.byType } };
    }
    function f(K, Z = {}, P = null) {
      let C = s(K, Z), I = j(Z), L = P || w(), z = [], G = [];
      for (let J of Object.values(K.locations || {})) {
        let X = J.id;
        J.resources || (J.resources = {});
        let le = C.climate.zones[X] || { biome: W(J, I), fertility: 0.5 }, de = C.weather.byLocation[X] || { type: "clear", severity: 0 }, ce = I.biomeResourceProfiles[le.biome] || I.biomeResourceProfiles.plains;
        C.resources.capacities[X] || (C.resources.capacities[X] = {});
        for (let [re, ee] of Object.entries(ce)) {
          let ie = Number(J.resources[re] ?? 0);
          if (!Number.isFinite(ie) || ie < 0) continue;
          let oe = N(C, X, re, ie, ee, I), ge = Math.max(0, oe * Number(I.resourceRegenerationRate) * Number(le.fertility || 0.5) * x(de.type, de.severity) * (0.85 + L.float(`resource:${X}:${re}`) * 0.3)), we = Math.min(oe, ie + ge), xe = we - ie;
          xe > 1e-4 && (J.resources[re] = Q(we, 3), C.resources.regenerated[re] = Q(Number(C.resources.regenerated[re] || 0) + xe, 3), z.push({ locationId: X, resource: re, amount: Q(xe, 3), value: J.resources[re], capacity: Q(oe, 3) })), we <= oe * 0.05 && G.push({ locationId: X, resource: re, value: Q(we, 3), capacity: Q(oe, 3) });
        }
      }
      return C.resources.stats = { ticks: Number(C.resources.stats?.ticks || 0) + 1, regenerated: z.length, depleted: G.length }, { regenerated: z, depleted: G };
    }
    function y(K, Z = {}, P = null) {
      let C = s(K, Z), I = j(Z), L = P || w(), z = [], G = [], J = [];
      for (let X of Object.values(C.disasters.active || {})) {
        X.remainingTicks = Math.max(0, Number(X.remainingTicks || 0) - 1);
        let le = p(K, X);
        le && J.push(le), X.remainingTicks <= 0 && (X.status = "ended", X.endedAtTick = Number(K.tick || 0), delete C.disasters.active[X.id], C.disasters.history.push(X), G.push(X));
      }
      for (let [X, le] of Object.entries(C.weather.byLocation || {})) {
        if (z.length >= Math.max(0, Number(I.maxDisastersPerTick || 0))) break;
        if (E(C, X)) continue;
        let de = C.climate.zones[X] || {};
        if (!L.chance(A(le, de, I), `disaster:${X}:start`)) continue;
        let ce = M(K, X, le, de, L);
        C.disasters.active[ce.id] = ce, z.push(ce);
      }
      return B(C.disasters.history, I.disasterMemory), C.disasters.stats = { ticks: Number(C.disasters.stats?.ticks || 0) + 1, active: Object.keys(C.disasters.active || {}).length, started: Number(C.disasters.stats?.started || 0) + z.length, ended: Number(C.disasters.stats?.ended || 0) + G.length, impacts: Number(C.disasters.stats?.impacts || 0) + J.length }, { started: z, ended: G, impacts: J, active: Object.values(C.disasters.active || {}) };
    }
    function g(K) {
      let Z = s(K);
      return { version: Z.version, calendar: { ...Z.calendar }, climate: { ...Z.climate.stats }, weather: { ...Z.weather.stats }, resources: { ...Z.resources.stats, regenerated: { ...Z.resources.regenerated } }, disasters: { ...Z.disasters.stats } };
    }
    function M(K, Z, P, C, I) {
      let L = S(P, C, I, Z), z = _(Number(P.severity || 0.2) + I.float(`disaster:${Z}:severity`) * 0.35, 0.1, 1), G = 1 + I.int(0, Math.max(0, Math.round(z * 5)), `disaster:${Z}:duration`);
      return { id: `disaster_${Number(K.tick || 0)}_${Z}_${L}`, type: L, locationId: Z, status: "active", startedAtTick: Number(K.tick || 0), remainingTicks: G, durationTicks: G, severity: Q(z, 3) };
    }
    function p(K, Z) {
      let P = K.locations?.[Z.locationId];
      if (!P) return null;
      P.resources || (P.resources = {});
      let C = {};
      for (let [I, L] of Object.entries(V(Z.type))) {
        let z = Number(P.resources[I] || 0);
        if (z <= 0) continue;
        let G = z * L * _(Number(Z.severity || 0), 0, 1);
        P.resources[I] = Q(Math.max(0, z - G), 3), C[I] = Q(G, 3);
      }
      return Object.keys(C).length ? (Array.isArray(K.memory) || (K.memory = []), K.memory.push({ tick: Number(K.tick || 0), type: "natural_disaster_impact", locationId: Z.locationId, disasterType: Z.type, severity: Z.severity, losses: C }), { disasterId: Z.id, locationId: Z.locationId, type: Z.type, losses: C }) : null;
    }
    function m(K, Z, P, C, I) {
      let L = Number(K.temperature || 0), z = Number(K.precipitation || 0), G = Number(K.humidity || 0.5), J = C.float(`weather:${I}:type`), X = Z && Z.type === "cloudy" ? 0.12 : 0, le = "clear";
      L <= -5 && z > 0.45 && J < 0.55 ? le = "snow" : L < 0 && J < 0.12 ? le = "cold_snap" : L > 32 && G < 0.35 && J < 0.3 ? le = "heatwave" : z < 0.12 && G < 0.25 && J < 0.25 ? le = "drought" : z > 0.65 && J < 0.18 ? le = "storm" : z > 0.35 && J < 0.58 ? le = "rain" : J < 0.72 + X && (le = "cloudy");
      let de = T(le, K, C, I);
      return { locationId: I, type: le, severity: de, temperature: Q(L + C.float(`weather:${I}:temp`) * 2 - 1, 2), humidity: Q(G, 3), precipitation: Q(z, 3), season: P.season, tick: P.tick };
    }
    function T(K, Z, P, C) {
      let I = { clear: 0.05, cloudy: 0.12, rain: 0.3, storm: 0.65, snow: 0.45, drought: 0.55, heatwave: 0.55, cold_snap: 0.5 }[K] ?? 0.1, L = K === "storm" ? Number(Z.precipitation || 0) * 0.2 : Number(Z.aridity || 0) * 0.1;
      return Q(_(I + L + P.float(`weather:${C}:severity`) * 0.2, 0, 1), 3);
    }
    function A(K, Z, P) {
      let C = ["storm", "drought", "heatwave", "cold_snap", "snow"].includes(K.type) ? Number(K.severity || 0) * 0.08 : 0, I = K.type === "heatwave" || K.type === "drought" ? Number(Z.aridity || 0) * 0.04 : 0;
      return _(Number(P.disasterChance || 0) + C + I, 0, 0.8);
    }
    function S(K, Z, P, C) {
      return K.type === "storm" ? Number(Z.temperature || 0) < 0 ? "blizzard" : "flood" : K.type === "drought" ? "drought" : K.type === "heatwave" ? P.chance(0.55, `disaster:${C}:wildfire`) ? "wildfire" : "drought" : K.type === "snow" || K.type === "cold_snap" ? "blizzard" : P.weightedPick([["earthquake", 0.1], ["pestilence", 0.15], ["flood", 0.2], ["wildfire", 0.15], ["drought", 0.15]], `disaster:${C}:type`) || "flood";
    }
    function V(K) {
      return { flood: { food: 0.04, wood: 0.02, herbs: 0.03 }, wildfire: { food: 0.05, wood: 0.12, herbs: 0.05 }, drought: { food: 0.06, water: 0.08, herbs: 0.04 }, blizzard: { food: 0.05, wood: 0.03 }, earthquake: { stone: 0.02, ore: 0.02, food: 0.03 }, pestilence: { food: 0.03, herbs: 0.08 } }[K] || { food: 0.02 };
    }
    function $(K, Z = {}) {
      return { tick: Number(K?.tick || 0), hour: 0, dayIndex: 0, dayOfMonth: 1, month: 1, year: 1, season: O(0, Math.max(1, Number(Z.monthsPerYear || o.monthsPerYear))), isNewDay: true, isNewMonth: true, isNewYear: true };
    }
    function N(K, Z, P, C, I, L) {
      if (K.resources.capacities[Z] || (K.resources.capacities[Z] = {}), !Number.isFinite(K.resources.capacities[Z][P])) {
        let z = Math.max(20, C || 0, Number(I || 1) * 100);
        K.resources.capacities[Z][P] = z * Number(L.resourceCapacityMultiplier || 2);
      }
      return Number(K.resources.capacities[Z][P]);
    }
    function O(K, Z) {
      let P = (Number(K) % Z + Z) % Z;
      return r[Math.min(3, Math.floor(P / (Z / 4)))] || "spring";
    }
    function R(K) {
      return { spring: { temperature: 3, humidity: 0.08, precipitation: 0.08 }, summer: { temperature: 9, humidity: -0.03, precipitation: 0.02 }, autumn: { temperature: 1, humidity: 0.04, precipitation: 0.04 }, winter: { temperature: -8, humidity: -0.02, precipitation: -0.02 } }[K] || { temperature: 0, humidity: 0, precipitation: 0 };
    }
    function F(K) {
      let Z = String(K || "plains").trim().toLowerCase();
      return o.biomeResourceProfiles[Z] ? Z : "plains";
    }
    function W(K, Z = o) {
      let P = [K?.biome, K?.terrain, K?.meta?.biome, K?.meta?.terrain, K?.type];
      for (let C of P) {
        let I = String(C || "").trim().toLowerCase();
        if (I && Z.biomeResourceProfiles[I]) return I;
      }
      return H(K);
    }
    function H(K) {
      let Z = String(K?.name || K?.id || "").toLowerCase();
      return Z.includes("forest") ? "forest" : Z.includes("mount") ? "mountain" : Z.includes("desert") ? "desert" : Z.includes("coast") || Z.includes("port") ? "coast" : Z.includes("city") || Z.includes("town") ? "urban" : "plains";
    }
    function D(K) {
      return { tundra: 65, desert: 25, coast: 20, wetland: 15, mountain: 35, forest: 30, urban: 25, plains: 20 }[K] ?? 20;
    }
    function v(K) {
      return { desert: 12, tundra: -18, mountain: -6, forest: -1, wetland: 1, coast: 0, urban: 2, plains: 0 }[K] || 0;
    }
    function b(K) {
      return { desert: -0.35, tundra: -0.12, mountain: -0.08, forest: 0.12, wetland: 0.28, coast: 0.18, urban: -0.05, plains: 0 }[K] || 0;
    }
    function k(K) {
      return { desert: -0.28, tundra: -0.12, mountain: 0.02, forest: 0.14, wetland: 0.25, coast: 0.18, urban: -0.04, plains: 0 }[K] || 0;
    }
    function h(K) {
      let Z = Number(K.temperature || 0), P = _(1 - Math.abs(Z - 18) / 35, 0, 1);
      return _(Number(K.humidity || 0) * 0.35 + Number(K.precipitation || 0) * 0.35 + P * 0.3, 0, 1);
    }
    function x(K, Z) {
      let P = Number(Z || 0);
      return K === "rain" ? 1.1 + P * 0.2 : K === "storm" ? Math.max(0.45, 0.9 - P * 0.45) : K === "drought" || K === "heatwave" ? Math.max(0.15, 0.65 - P * 0.4) : K === "snow" || K === "cold_snap" ? Math.max(0.2, 0.7 - P * 0.35) : 1;
    }
    function E(K, Z) {
      return Object.values(K.disasters.active || {}).some((P) => P.locationId === Z);
    }
    function j(K = {}) {
      return { ...o, ...K || {}, biomeResourceProfiles: { ...o.biomeResourceProfiles, ...K.biomeResourceProfiles || {} } };
    }
    function w() {
      return { float: () => 0.5, int: (K, Z) => Math.floor((Number(K) + Number(Z)) / 2), chance: (K) => Number(K || 0) >= 0.5, weightedPick: (K) => (K || [])[0]?.[0] || null };
    }
    function Y() {
      return { ticks: 0 };
    }
    function U(K) {
      let Z = (K || []).filter(Number.isFinite);
      return Z.length ? Z.reduce((P, C) => P + C, 0) / Z.length : 0;
    }
    function q(K) {
      let Z = {};
      for (let P of K || []) Z[P || "unknown"] = (Z[P || "unknown"] || 0) + 1;
      return Z;
    }
    function B(K, Z) {
      for (; Array.isArray(K) && K.length > Math.max(0, Number(Z || 0)); ) K.shift();
    }
    function _(K, Z, P) {
      let C = Number(K);
      return Number.isFinite(C) ? Math.max(Z, Math.min(P, C)) : Z;
    }
    function Q(K, Z = 3) {
      let P = 10 ** Z;
      return Math.round(Number(K || 0) * P) / P;
    }
    t.exports = { NATURAL_WORLD_VERSION: 1, SEASONS: r, WEATHER_TYPES: i, DISASTER_TYPES: n, DEFAULT_NATURAL_OPTIONS: o, ensureNaturalWorldState: s, createNaturalWorldState: l, processNaturalWorldTick: a, processCalendarTick: c, processClimateTick: u, processWeatherTick: d, processResourceRegenerationTick: f, processDisasterTick: y, getNaturalWorldSummary: g, seasonForMonth: O, normalizeBiome: F, resolveLocationBiome: W, mergeNaturalOptions: j };
  }), c5 = qe((e, t) => {
    "use strict";
    var { registerSystem: r } = Vn(), { processNaturalWorldTick: i } = Kv(), n = "natural.world";
    function o(l, a = {}) {
      if (!l || !l.systems) throw new Error("registerNaturalWorldSystem requires a system registry");
      return l.systems[n] ? l.systems[n] : r(l, { id: n, phase: a.phase || "before", priority: Number(a.priority ?? 100), reads: ["locations", "natural"], writes: ["natural", "locations", "memory"], tags: ["simulation", "natural", "world"], when: (c) => {
        let u = c.shared?.simulationFrame;
        return u ? u.config.autoNatural !== false : false;
      }, run: (c) => {
        let u = c.shared.simulationFrame, d = i(c.world, u.config.natural || {}, c);
        u.report.natural = d;
        let f = u.simulation.counters;
        return s(f, "naturalTicks", 1), s(f, "weatherUpdates", d.weather.updated.length), s(f, "resourcesRegenerated", d.resources.regenerated.length), s(f, "naturalDisastersStarted", d.disasters.started.length), s(f, "naturalDisasterImpacts", d.disasters.impacts.length), d;
      } });
    }
    function s(l, a, c) {
      l && (l[a] === void 0 && (l[a] = 0), l[a] += Number(c || 0));
    }
    t.exports = { NATURAL_WORLD_SYSTEM_ID: n, registerNaturalWorldSystem: o };
  }), Jv = qe((e, t) => {
    "use strict";
    var r = { seedPopulation: true, habitatMemory: 120, migrationMemory: 100, diseaseMemory: 100, maxMigrationsPerTick: 12, baseDiseaseRisk: 0.01, densityDiseaseMultiplier: 0.08, migrationRate: 0.12, growthRateMultiplier: 0.04, minimumViablePopulation: 2, speciesProfiles: { human: { role: "sentient", trophicLevel: 3, basePopulation: 18, baseCapacity: 80, growthRate: 0.025, diet: { food: 0.7, water: 0.3 }, habitats: ["plains", "forest", "coast", "urban"], prey: [], predators: ["demon"], diseaseSensitivity: 0.7 }, spirit_beast: { role: "megafauna", trophicLevel: 4, basePopulation: 8, baseCapacity: 35, growthRate: 0.018, diet: { food: 0.5, water: 0.25, herbs: 0.25 }, habitats: ["forest", "mountain", "wetland"], prey: ["rabbit", "deer"], predators: ["dragon", "demon"], diseaseSensitivity: 0.45 }, demon: { role: "apex", trophicLevel: 5, basePopulation: 2, baseCapacity: 8, growthRate: 6e-3, diet: { food: 0.35 }, habitats: ["mountain", "desert", "urban"], prey: ["human", "spirit_beast", "deer"], predators: ["dragon"], diseaseSensitivity: 0.25 }, dragon: { role: "ancient_apex", trophicLevel: 6, basePopulation: 1, baseCapacity: 3, growthRate: 2e-3, diet: { food: 0.2, ore: 0.1 }, habitats: ["mountain", "desert"], prey: ["demon", "spirit_beast"], predators: [], diseaseSensitivity: 0.08 }, deer: { role: "herbivore", trophicLevel: 2, basePopulation: 35, baseCapacity: 160, growthRate: 0.08, diet: { food: 0.6, water: 0.25, herbs: 0.15 }, habitats: ["forest", "plains", "wetland"], prey: [], predators: ["wolf", "spirit_beast", "human"], diseaseSensitivity: 0.55 }, rabbit: { role: "small_herbivore", trophicLevel: 2, basePopulation: 80, baseCapacity: 300, growthRate: 0.16, diet: { food: 0.75, water: 0.2, herbs: 0.05 }, habitats: ["plains", "forest", "coast"], prey: [], predators: ["wolf", "spirit_beast"], diseaseSensitivity: 0.75 }, wolf: { role: "predator", trophicLevel: 4, basePopulation: 10, baseCapacity: 45, growthRate: 0.035, diet: { food: 0.6, water: 0.2 }, habitats: ["forest", "plains", "mountain"], prey: ["rabbit", "deer"], predators: ["spirit_beast", "dragon"], diseaseSensitivity: 0.45 } } };
    function i(k, h = {}) {
      (!k.ecology || typeof k.ecology != "object") && (k.ecology = n(k, h));
      let x = k.ecology;
      if (x.version === void 0 && (x.version = 1), x.version !== 1) throw new Error(`Unsupported ecology state version ${x.version}`);
      (!x.habitats || typeof x.habitats != "object") && (x.habitats = { byLocation: {}, history: [], stats: W() }), (!x.populations || typeof x.populations != "object") && (x.populations = { byKey: {}, byLocation: {}, stats: W() }), (!x.foodWeb || typeof x.foodWeb != "object") && (x.foodWeb = { interactions: [], stats: W() }), (!x.migration || typeof x.migration != "object") && (x.migration = { events: [], pressure: {}, stats: W() }), (!x.disease || typeof x.disease != "object") && (x.disease = { outbreaks: [], byPopulation: {}, stats: W() }), (!x.stats || typeof x.stats != "object") && (x.stats = W());
      let E = n(k, h);
      for (let j of ["habitats", "populations", "foodWeb", "migration", "disease"]) for (let [w, Y] of Object.entries(E[j])) {
        let U = x[j][w];
        (Array.isArray(Y) ? !Array.isArray(U) : !U || typeof U != "object" || Array.isArray(U)) && (x[j][w] = Y);
      }
      return x;
    }
    function n(k, h = {}) {
      return { version: 1, createdAtTick: Number(k?.tick || 0), habitats: { byLocation: {}, history: [], stats: W() }, populations: { byKey: {}, byLocation: {}, stats: W() }, foodWeb: { interactions: [], stats: W() }, migration: { events: [], pressure: {}, stats: W() }, disease: { outbreaks: [], byPopulation: {}, stats: W() }, stats: W() };
    }
    function o(k, h = {}, x = {}) {
      let E = i(k, h), j = R(h), w = x.random || F(), Y = s(k, j), U = j.seedPopulation ? l(k, j, w) : [], q = a(k, j, w), B = c(k, j, w), _ = u(k, j, w), Q = d(k, j, w);
      return E.stats.ticks = Number(E.stats.ticks || 0) + 1, { habitats: Y, seeded: U, populations: q, foodWeb: B, disease: _, migration: Q };
    }
    function s(k, h = {}) {
      let x = i(k, h), E = R(h), j = {};
      for (let w of Object.values(k.locations || {})) {
        let Y = k.natural?.climate?.zones?.[w.id] || {}, U = Y.biome || S(w), q = w.resources || {}, B = Number(q.food || 0), _ = Number(q.water || 0), Q = v(Number(Y.fertility ?? 0.45), 0, 1), K = v(Number(Y.aridity ?? 0.4), 0, 1), Z = k.natural?.weather?.byLocation?.[w.id] || { type: "clear", severity: 0 }, P = V(Z.type, Z.severity) + $(k, w.id);
        j[w.id] = { locationId: w.id, biome: U, fertility: b(Q, 3), aridity: b(K, 3), food: b(B, 3), water: b(_, 3), resources: { ...q }, hazard: b(v(P, 0, 1), 3), suitability: {} };
        for (let [C, I] of Object.entries(E.speciesProfiles)) j[w.id].suitability[C] = b(M(j[w.id], I), 3);
      }
      return x.habitats.byLocation = j, x.habitats.history.push({ tick: Number(k.tick || 0), locations: Object.keys(j).length }), H(x.habitats.history, E.habitatMemory), x.habitats.stats = { ticks: Number(x.habitats.stats?.ticks || 0) + 1, locations: Object.keys(j).length, averageFertility: b(D(Object.values(j).map((w) => w.fertility)), 3), averageHazard: b(D(Object.values(j).map((w) => w.hazard)), 3) }, { habitats: j, stats: { ...x.habitats.stats } };
    }
    function l(k, h = {}, x = null) {
      let E = i(k, h), j = R(h), w = [];
      for (let Y of Object.values(E.habitats.byLocation || {})) for (let [U, q] of Object.entries(j.speciesProfiles)) {
        let B = N(Y.locationId, U);
        if (E.populations.byKey[B]) continue;
        let _ = Number(Y.suitability?.[U] || 0);
        if (_ < 0.18 && !A(k, Y.locationId, U)) continue;
        let Q = A(k, Y.locationId, U), K = 0.85 + (x || F()).float(`seed:${B}`) * 0.3, Z = Math.max(Q, Math.round(Number(q.basePopulation || 1) * _ * K)), P = g(Y, q, h);
        E.populations.byKey[B] = y(Y.locationId, U, Z, P), w.push({ locationId: Y.locationId, speciesId: U, population: Z, carryingCapacity: P });
      }
      return T(E), w;
    }
    function a(k, h = {}, x = null) {
      let E = i(k, h), j = R(h), w = [], Y = [];
      for (let U of Object.values(E.populations.byKey || {})) {
        let q = j.speciesProfiles[U.speciesId], B = E.habitats.byLocation[U.locationId];
        if (!q || !B) continue;
        let _ = g(B, q, j), Q = _ > 0 ? U.population / _ : 2, K = p(U, q, B, Q, x || F());
        U.population = b(Math.max(0, U.population + K), 3), U.carryingCapacity = b(_, 3), U.pressure = b(Q, 3), U.health = b(v(U.health + (Q > 1 ? -0.03 : 0.015) - B.hazard * 0.04, 0, 1), 3), U.updatedAtTick = Number(k.tick || 0), U.population < Number(j.minimumViablePopulation) && Y.push({ ...U }), w.push({ ...U, growth: b(K, 3) });
      }
      for (let U of Y) delete E.populations.byKey[N(U.locationId, U.speciesId)];
      return T(E), E.populations.stats = { ticks: Number(E.populations.stats?.ticks || 0) + 1, populations: Object.keys(E.populations.byKey).length, collapsed: Y.length, totalIndividuals: b(Object.values(E.populations.byKey).reduce((U, q) => U + Number(q.population || 0), 0), 3) }, { updated: w, collapsed: Y, stats: { ...E.populations.stats } };
    }
    function c(k, h = {}, x = null) {
      let E = i(k, h), j = R(h), w = [];
      for (let [Y, U] of Object.entries(E.populations.byLocation || {})) for (let q of U) {
        let B = E.populations.byKey[N(Y, q)], _ = j.speciesProfiles[q];
        if (!(!B || !_?.prey?.length)) for (let Q of _.prey) {
          let K = E.populations.byKey[N(Y, Q)];
          if (!K || K.population <= 0 || B.population <= 0) continue;
          let Z = Math.min(K.population * 0.12, B.population * 0.035 * (0.75 + (x || F()).float(`predation:${Y}:${q}:${Q}`) * 0.5));
          Z <= 0 || (K.population = b(Math.max(0, K.population - Z), 3), B.health = b(v(Number(B.health || 0.5) + Z / Math.max(1, B.carryingCapacity) * 0.25, 0, 1), 3), w.push({ locationId: Y, predatorId: q, preyId: Q, amount: b(Z, 3) }));
        }
      }
      return T(E), E.foodWeb.interactions.push(...w.map((Y) => ({ tick: Number(k.tick || 0), ...Y }))), H(E.foodWeb.interactions, 300), E.foodWeb.stats = { ticks: Number(E.foodWeb.stats?.ticks || 0) + 1, interactions: w.length, biomassMoved: b(w.reduce((Y, U) => Y + U.amount, 0), 3) }, { interactions: w, stats: { ...E.foodWeb.stats } };
    }
    function u(k, h = {}, x = null) {
      let E = i(k, h), j = R(h), w = [], Y = [];
      for (let U of Object.values(E.populations.byKey || {})) {
        let q = j.speciesProfiles[U.speciesId] || {}, B = U.carryingCapacity > 0 ? U.population / U.carryingCapacity : 1, _ = v(Number(j.baseDiseaseRisk) + Math.max(0, B - 0.75) * Number(j.densityDiseaseMultiplier) + (1 - Number(U.health || 0.5)) * 0.05, 0, 0.85), Q = x || F();
        if (Q.chance(_ * Number(q.diseaseSensitivity ?? 0.5), `disease:${U.locationId}:${U.speciesId}`)) {
          let K = v(0.1 + _ + Q.float(`disease:${U.locationId}:${U.speciesId}:severity`) * 0.25, 0, 1), Z = Math.min(U.population, U.population * K * 0.025);
          U.population = b(Math.max(0, U.population - Z), 3), U.health = b(v(U.health - K * 0.08, 0, 1), 3), U.diseaseLoad = b(v(Number(U.diseaseLoad || 0) + K * 0.2, 0, 1), 3);
          let P = { tick: Number(k.tick || 0), locationId: U.locationId, speciesId: U.speciesId, severity: b(K, 3), loss: b(Z, 3) };
          w.push(P), E.disease.outbreaks.push(P);
        } else U.diseaseLoad = b(v(Number(U.diseaseLoad || 0) * 0.92, 0, 1), 3);
        E.disease.byPopulation[N(U.locationId, U.speciesId)] = U.diseaseLoad || 0, Y.push({ locationId: U.locationId, speciesId: U.speciesId, risk: b(_, 3), diseaseLoad: U.diseaseLoad || 0 });
      }
      return H(E.disease.outbreaks, j.diseaseMemory), E.disease.stats = { ticks: Number(E.disease.stats?.ticks || 0) + 1, outbreaks: w.length }, { outbreaks: w, updates: Y, stats: { ...E.disease.stats } };
    }
    function d(k, h = {}, x = null) {
      let E = i(k, h), j = R(h), w = [], Y = x || F(), U = Object.values(E.populations.byKey || {}).filter((q) => q.pressure > 1.05 || q.health < 0.35 || q.diseaseLoad > 0.45).sort((q, B) => B.pressure - q.pressure || q.locationId.localeCompare(B.locationId));
      for (let q of U) {
        if (w.length >= Number(j.maxMigrationsPerTick)) break;
        let B = m(k, E, q, j, Y);
        if (!B) continue;
        let _ = b(Math.max(0, q.population * Number(j.migrationRate) * O(q)), 3);
        if (_ <= 0) continue;
        let Q = N(q.locationId, q.speciesId), K = N(B, q.speciesId);
        if (q.population = b(Math.max(0, q.population - _), 3), !E.populations.byKey[K]) {
          let P = E.habitats.byLocation[B], C = j.speciesProfiles[q.speciesId];
          E.populations.byKey[K] = y(B, q.speciesId, 0, g(P, C, j));
        }
        E.populations.byKey[K].population = b(E.populations.byKey[K].population + _, 3);
        let Z = { tick: Number(k.tick || 0), speciesId: q.speciesId, fromLocationId: q.locationId, toLocationId: B, amount: _ };
        w.push(Z), E.migration.events.push(Z), E.migration.pressure[Q] = b(O(q), 3);
      }
      return H(E.migration.events, j.migrationMemory), T(E), E.migration.stats = { ticks: Number(E.migration.stats?.ticks || 0) + 1, events: w.length, moved: b(w.reduce((q, B) => q + B.amount, 0), 3) }, { events: w, stats: { ...E.migration.stats } };
    }
    function f(k) {
      let h = i(k);
      return { version: h.version, habitats: { ...h.habitats.stats }, populations: { ...h.populations.stats }, foodWeb: { ...h.foodWeb.stats }, disease: { ...h.disease.stats }, migration: { ...h.migration.stats } };
    }
    function y(k, h, x, E) {
      return { locationId: k, speciesId: h, population: b(x, 3), carryingCapacity: b(E, 3), pressure: 0, health: 0.75, diseaseLoad: 0, updatedAtTick: 0 };
    }
    function g(k, h = {}, x = {}) {
      if (!k || !h) return 0;
      let E = Object.entries(h.diet || {}).reduce((Y, [U, q]) => Y + Number(k[U] || 0) * Number(q || 0), 0), j = Number(k.suitability?.[h.id] ?? M(k, h)), w = Number(h.baseCapacity || 10);
      return Math.max(1, w * Math.max(0.05, j) + E * 0.35 - Number(k.hazard || 0) * w * 0.4 + Number(x.capacityBonus || 0));
    }
    function M(k, h = {}) {
      let x = (h.habitats || []).includes(k.biome) ? 1 : 0.35, E = { ...k.resources || {}, food: k.food ?? k.resources?.food ?? 0, water: k.water ?? k.resources?.water ?? 0 }, j = { food: 120, water: 100, herbs: 40, ore: 60 }, w = Object.entries(h.diet || { food: 0.7, water: 0.3 }).filter(([, _]) => Number.isFinite(Number(_)) && Number(_) > 0), Y = w.reduce((_, [, Q]) => _ + Number(Q), 0), U = Y ? w.reduce((_, [Q, K]) => _ + Number(K) * v(Number(E[Q] ?? 0) / (j[Q] || 100), 0, 1), 0) / Y : 1, q = v(Number(k.fertility ?? 0.4), 0, 1), B = Number(k.hazard || 0) * 0.55;
      return v(x * (0.55 + U * 0.3 + q * 0.15) - B, 0, 1);
    }
    function p(k, h, x, E, j) {
      let w = Number(h.growthRate || 0.02) * r.growthRateMultiplier, Y = Number(x.suitability?.[k.speciesId] || 0.3), U = Math.max(0, E - 0.85) * 0.08, q = Number(k.health || 0.5), B = 0.85 + j.float(`growth:${k.locationId}:${k.speciesId}`) * 0.3;
      return k.population * (w * Y * q * B - U - Number(k.diseaseLoad || 0) * 0.04 - Number(x.hazard || 0) * 0.02);
    }
    function m(k, h, x, E, j) {
      let w = k.locations?.[x.locationId], Y = Array.isArray(w?.neighbors) ? w.neighbors : [];
      if (!Y.length) return null;
      let U = E.speciesProfiles[x.speciesId], q = Y.map((B) => {
        let _ = h.habitats.byLocation[B];
        if (!_) return [B, 0];
        let Q = h.populations.byKey[N(B, x.speciesId)], K = g(_, U, E), Z = Q ? Q.population / Math.max(1, K) : 0, P = Math.max(0, Number(_.suitability?.[x.speciesId] || 0) * 2 - Z - _.hazard);
        return [B, P];
      }).filter((B) => B[1] > 0);
      return j.weightedPick(q, `migration:${x.locationId}:${x.speciesId}`);
    }
    function T(k) {
      k.populations.byLocation = {};
      for (let h of Object.values(k.populations.byKey || {})) !h || !h.locationId || !h.speciesId || !Number.isFinite(Number(h.population)) || Number(h.population) < 0 || (k.populations.byLocation[h.locationId] || (k.populations.byLocation[h.locationId] = []), k.populations.byLocation[h.locationId].includes(h.speciesId) || k.populations.byLocation[h.locationId].push(h.speciesId));
      for (let h of Object.values(k.populations.byLocation)) h.sort();
    }
    function A(k, h, x) {
      return Object.values(k.entities || {}).filter((E) => E.locationId === h && (E.species || E.meta?.species || "human") === x && E.status !== "dead").length;
    }
    function S(k) {
      let h = `${k?.name || ""} ${k?.id || ""}`.toLowerCase();
      return h.includes("forest") ? "forest" : h.includes("desert") ? "desert" : h.includes("mount") ? "mountain" : h.includes("coast") || h.includes("port") ? "coast" : h.includes("city") || h.includes("town") ? "urban" : "plains";
    }
    function V(k, h) {
      let x = { clear: 0, cloudy: 0.02, rain: 0.04, storm: 0.35, snow: 0.18, drought: 0.35, heatwave: 0.3, cold_snap: 0.25 }[k] || 0;
      return v(x + Number(h || 0) * 0.25, 0, 1);
    }
    function $(k, h) {
      return Object.values(k.natural?.disasters?.active || {}).filter((x) => x.locationId === h).reduce((x, E) => x + Number(E.severity || 0) * 0.4, 0);
    }
    function N(k, h) {
      return `${k}:${h}`;
    }
    function O(k) {
      return v(Math.max(0, Number(k.pressure || 0) - 1) + Math.max(0, 0.45 - Number(k.health || 0)) + Number(k.diseaseLoad || 0), 0, 2);
    }
    function R(k = {}) {
      return { ...r, ...k || {}, speciesProfiles: { ...r.speciesProfiles, ...k.speciesProfiles || {} } };
    }
    function F() {
      return { float: () => 0.5, chance: (k) => Number(k || 0) >= 0.5, weightedPick: (k) => (k || []).filter((h) => Number(h[1]) > 0)[0]?.[0] || null };
    }
    function W() {
      return { ticks: 0 };
    }
    function H(k, h) {
      for (; Array.isArray(k) && k.length > Number(h || 0); ) k.shift();
    }
    function D(k) {
      let h = (k || []).filter(Number.isFinite);
      return h.length ? h.reduce((x, E) => x + E, 0) / h.length : 0;
    }
    function v(k, h, x) {
      let E = Number(k);
      return Number.isFinite(E) ? Math.max(h, Math.min(x, E)) : h;
    }
    function b(k, h = 3) {
      let x = 10 ** h;
      return Math.round(Number(k || 0) * x) / x;
    }
    t.exports = { ECOLOGY_VERSION: 1, DEFAULT_ECOLOGY_OPTIONS: r, ensureEcologyState: i, createEcologyState: n, processEcologyTick: o, processHabitats: s, seedEcologyPopulations: l, processPopulations: a, processFoodWeb: c, processDisease: u, processMigration: d, getEcologySummary: f, habitatSuitability: M, calculateCarryingCapacity: g, populationKey: N };
  }), Qv = qe((e, t) => {
    "use strict";
    var { registerSystem: r } = Vn(), { processEcologyTick: i } = Jv(), { NATURAL_WORLD_SYSTEM_ID: n } = c5(), o = "ecology.world";
    function s(a, c = {}) {
      if (!a || !a.systems) throw new Error("registerEcologyWorldSystem requires a system registry");
      return a.systems[o] ? a.systems[o] : r(a, { id: o, phase: c.phase || "before", priority: Number(c.priority ?? 90), after: a.systems[n] ? [n] : [], reads: ["locations", "entities", "species", "natural", "ecology"], writes: ["ecology", "memory"], tags: ["simulation", "ecology", "world"], when: (u) => {
        let d = u.shared?.simulationFrame;
        return d ? d.config.autoEcology !== false : false;
      }, run: (u) => {
        let d = u.shared.simulationFrame, f = i(u.world, d.config.ecology || {}, u);
        d.report.ecology = f;
        let y = d.simulation.counters;
        return l(y, "ecologyTicks", 1), l(y, "ecologyPopulations", f.populations.stats.populations), l(y, "ecologyMigrations", f.migration.events.length), l(y, "ecologyDiseaseOutbreaks", f.disease.outbreaks.length), l(y, "ecologyFoodWebInteractions", f.foodWeb.interactions.length), f;
      } });
    }
    function l(a, c, u) {
      a && (a[c] === void 0 && (a[c] = 0), a[c] += Number(u || 0));
    }
    t.exports = { ECOLOGY_WORLD_SYSTEM_ID: o, registerEcologyWorldSystem: s };
  }), d5 = qe((e, t) => {
    "use strict";
    var r = { repair: false, maxIssues: 500, reportLimit: 120, memoryLimit: 1e3, simulationReportLimit: 200, kernelHistoryLimit: 100, naturalWeatherHistoryLimit: 120, naturalDisasterHistoryLimit: 100, contractViolationLimit: 100 };
    function i(v, b = {}) {
      (!v.consistency || typeof v.consistency != "object") && (v.consistency = n(v, b));
      let k = v.consistency;
      return k.version !== 1 && (k.version = 1), Array.isArray(k.reports) || (k.reports = []), (!k.stats || typeof k.stats != "object") && (k.stats = { checks: 0, repairs: 0, issues: 0 }), k;
    }
    function n(v, b = {}) {
      return { version: 1, createdAtTick: Number(v?.tick || 0), lastCheckTick: null, lastRepairTick: null, lastReport: null, reports: [], stats: { checks: 0, repairs: 0, issues: 0 } };
    }
    function o(v, b = {}) {
      let k = D(b), h = [], x = [], E = (U) => {
        h.length >= k.maxIssues || h.push({ severity: "error", repairable: true, ...U });
      };
      if (!v || typeof v != "object") return E({ code: "invalid_world", path: "world", message: "World must be an object", repairable: false }), M(v, h, x, k, { dryRun: true });
      (!Number.isFinite(Number(v.tick)) || Number(v.tick) < 0) && E({ code: "invalid_tick", path: "tick", message: "World tick must be a non-negative number", action: "normalize_tick" }), (!v.entities || typeof v.entities != "object") && E({ code: "missing_entities", path: "entities", message: "World entities map is missing", action: "create_map" }), (!v.locations || typeof v.locations != "object") && E({ code: "missing_locations", path: "locations", message: "World locations map is missing", action: "create_map" });
      let j = v.locations && typeof v.locations == "object" ? v.locations : {}, w = v.entities && typeof v.entities == "object" ? v.entities : {}, Y = H(j) || "void";
      Object.keys(j).length || E({ code: "no_locations", path: "locations", message: "World has no locations", action: "create_fallback_location" });
      for (let [U, q] of Object.entries(j)) {
        if (!q || typeof q != "object") {
          E({ code: "invalid_location_record", path: `locations.${U}`, message: "Location record must be an object", action: "replace_location" });
          continue;
        }
        q.id !== U && E({ code: "location_id_mismatch", path: `locations.${U}.id`, message: "Location id must match map key", action: "fix_location_id", data: { locationId: U } }), (!q.resources || typeof q.resources != "object") && E({ code: "missing_location_resources", path: `locations.${U}.resources`, message: "Location resources map is missing", action: "create_resource_map" });
        for (let [B, _] of Object.entries(q.resources || {})) (!Number.isFinite(Number(_)) || Number(_) < 0) && E({ code: "invalid_resource_value", path: `locations.${U}.resources.${B}`, message: "Resource value must be non-negative finite number", action: "clamp_resource", data: { locationId: U, resource: B } });
        if (Array.isArray(q.neighbors)) for (let B of q.neighbors) j[B] || E({ code: "missing_neighbor_location", path: `locations.${U}.neighbors`, message: `Neighbor ${B} does not exist`, action: "remove_missing_neighbor", data: { locationId: U, neighborId: B } });
      }
      for (let [U, q] of Object.entries(w)) {
        if (!q || typeof q != "object") {
          E({ code: "invalid_entity_record", path: `entities.${U}`, message: "Entity record must be an object", action: "remove_invalid_entity", data: { entityId: U } });
          continue;
        }
        if (q.id !== U && E({ code: "entity_id_mismatch", path: `entities.${U}.id`, message: "Entity id must match map key", action: "fix_entity_id", data: { entityId: U } }), q.status || E({ code: "missing_entity_status", path: `entities.${U}.status`, message: "Entity status is missing", action: "set_entity_alive", data: { entityId: U } }), q.locationId && !j[q.locationId] && E({ code: "missing_entity_location", path: `entities.${U}.locationId`, message: `Entity location ${q.locationId} does not exist`, action: "move_entity_to_fallback", data: { entityId: U, fallbackLocationId: Y } }), !q.locationId && Object.keys(j).length && E({ code: "missing_entity_location_id", path: `entities.${U}.locationId`, message: "Entity locationId is missing", action: "move_entity_to_fallback", data: { entityId: U, fallbackLocationId: Y } }), q.stats && typeof q.stats == "object") for (let [B, _] of Object.entries(q.stats)) Number.isFinite(Number(_)) || E({ code: "invalid_entity_stat", path: `entities.${U}.stats.${B}`, message: "Entity stat must be finite number", action: "clamp_entity_stat", data: { entityId: U, stat: B } });
      }
      return c(v, h, E), u(v, j, E, k), d(v, j, E, k), f(v, E, k), M(v, h, x, k, { dryRun: true });
    }
    function s(v, b = {}) {
      let k = D({ ...b, repair: true });
      T(v);
      let h = o(v, k), x = [];
      for (let w of h.issues) {
        let Y = g(v, w, k);
        Y && x.push(Y);
      }
      let E = o(v, k), j = M(v, E.issues, E.diagnostics, k, { dryRun: false, beforeIssues: h.issues.length, repairs: x });
      return p(v, j, k), j;
    }
    function l(v, b = {}) {
      let k = D(b);
      i(v, k);
      let h = k.repair ? s(v, k) : o(v, k);
      return k.repair || p(v, h, k), h;
    }
    function a(v) {
      let b = i(v);
      return { version: b.version, lastCheckTick: b.lastCheckTick, lastRepairTick: b.lastRepairTick, stats: { ...b.stats }, lastReport: b.lastReport ? m(b.lastReport) : null };
    }
    function c(v, b, k) {
      let h = v.population;
      if (!h || typeof h != "object") return;
      (!h.indexes || typeof h.indexes != "object") && k({ code: "missing_population_indexes", path: "population.indexes", message: "Population indexes are missing", action: "rebuild_population_indexes" });
      let x = {}, E = {};
      for (let [j, w] of Object.entries(v.entities || {})) {
        let Y = w?.demographics;
        if (!Y) continue;
        let U = Y.ageGroup || "unknown", q = String(Y.generation || 1);
        O(x, U, j), O(E, q, j);
      }
      N(h.indexes?.byAgeGroup || {}, x) || k({ code: "stale_population_age_index", path: "population.indexes.byAgeGroup", message: "Population age index is stale", action: "rebuild_population_indexes" }), N(h.indexes?.byGeneration || {}, E) || k({ code: "stale_population_generation_index", path: "population.indexes.byGeneration", message: "Population generation index is stale", action: "rebuild_population_indexes" });
    }
    function u(v, b, k, h) {
      let x = v.natural;
      if (!(!x || typeof x != "object")) {
        for (let E of Object.keys(x.weather?.byLocation || {})) b[E] || k({ code: "weather_for_missing_location", path: `natural.weather.byLocation.${E}`, message: "Weather references missing location", action: "remove_weather_location", data: { locationId: E } });
        for (let [E, j] of Object.entries(x.disasters?.active || {})) !j || typeof j != "object" ? k({ code: "invalid_disaster_record", path: `natural.disasters.active.${E}`, message: "Active disaster must be object", action: "remove_active_disaster", data: { id: E } }) : j.locationId && !b[j.locationId] && k({ code: "disaster_missing_location", path: `natural.disasters.active.${E}.locationId`, message: "Active disaster references missing location", action: "remove_active_disaster", data: { id: E } });
        (x.weather?.history || []).length > h.naturalWeatherHistoryLimit && k({ code: "natural_weather_history_over_limit", path: "natural.weather.history", message: "Weather history exceeds limit", action: "trim_natural_weather_history" }), (x.disasters?.history || []).length > h.naturalDisasterHistoryLimit && k({ code: "natural_disaster_history_over_limit", path: "natural.disasters.history", message: "Disaster history exceeds limit", action: "trim_natural_disaster_history" });
      }
    }
    function d(v, b, k) {
      let h = v.ecology;
      if (!h || typeof h != "object") return;
      for (let j of Object.keys(h.habitats?.byLocation || {})) b[j] || k({ code: "habitat_missing_location", path: `ecology.habitats.byLocation.${j}`, message: "Habitat references missing location", action: "remove_habitat_location", data: { locationId: j } });
      let x = {};
      for (let [j, w] of Object.entries(h.populations?.byKey || {})) {
        if (!w || typeof w != "object") {
          k({ code: "invalid_ecology_population", path: `ecology.populations.byKey.${j}`, message: "Ecology population must be object", action: "remove_ecology_population", data: { key: j } });
          continue;
        }
        if (!b[w.locationId]) {
          k({ code: "ecology_population_missing_location", path: `ecology.populations.byKey.${j}.locationId`, message: "Ecology population references missing location", action: "remove_ecology_population", data: { key: j } });
          continue;
        }
        (!Number.isFinite(Number(w.population)) || Number(w.population) < 0) && k({ code: "invalid_ecology_population_value", path: `ecology.populations.byKey.${j}.population`, message: "Ecology population must be non-negative finite number", action: "clamp_ecology_population", data: { key: j } }), (!Number.isFinite(Number(w.carryingCapacity)) || Number(w.carryingCapacity) < 0) && k({ code: "invalid_ecology_capacity_value", path: `ecology.populations.byKey.${j}.carryingCapacity`, message: "Ecology capacity must be non-negative finite number", action: "clamp_ecology_capacity", data: { key: j } }), b[w.locationId] && w.speciesId && O(x, w.locationId, w.speciesId);
      }
      let E = h.populations?.byLocation || {};
      N(E, x) || k({ code: "stale_ecology_location_index", path: "ecology.populations.byLocation", message: "Ecology byLocation index is stale", action: "rebuild_ecology_location_index" });
    }
    function f(v, b, k) {
      (v.memory || []).length > k.memoryLimit && b({ code: "world_memory_over_limit", path: "memory", message: "World memory exceeds limit", action: "trim_memory" }), (v.simulation?.reports || []).length > k.simulationReportLimit && b({ code: "simulation_reports_over_limit", path: "simulation.reports", message: "Simulation reports exceed limit", action: "trim_simulation_reports" }), (v.kernel?.history || []).length > k.kernelHistoryLimit && b({ code: "kernel_history_over_limit", path: "kernel.history", message: "Kernel history exceeds limit", action: "trim_kernel_history" }), (v.kernel?.contracts?.recentViolations || []).length > k.contractViolationLimit && b({ code: "contract_violations_over_limit", path: "kernel.contracts.recentViolations", message: "Contract violations exceed limit", action: "trim_contract_violations" });
    }
    function y(v) {
      let b = Number(v);
      return Number.isFinite(b) ? b : 0;
    }
    function g(v, b, k) {
      let h = b.action;
      if (!h) return null;
      switch (T(v), h) {
        case "normalize_tick":
          v.tick = Math.max(0, y(v.tick));
          break;
        case "create_map":
          R(v, b.path, {});
          break;
        case "create_fallback_location":
          v.locations.void = { id: "void", name: "Void", resources: {} };
          break;
        case "replace_location":
          v.locations[b.path.split(".")[1]] = { id: b.path.split(".")[1], name: b.path.split(".")[1], resources: {} };
          break;
        case "fix_location_id":
          v.locations[b.data.locationId].id = b.data.locationId;
          break;
        case "create_resource_map":
          R(v, b.path, {});
          break;
        case "clamp_resource":
          v.locations[b.data.locationId].resources[b.data.resource] = Math.max(0, y(v.locations[b.data.locationId].resources[b.data.resource]));
          break;
        case "remove_missing_neighbor":
          F(v.locations[b.data.locationId].neighbors, b.data.neighborId);
          break;
        case "remove_invalid_entity":
          delete v.entities[b.data.entityId];
          break;
        case "fix_entity_id":
          v.entities[b.data.entityId].id = b.data.entityId;
          break;
        case "set_entity_alive":
          v.entities[b.data.entityId].status = "alive";
          break;
        case "move_entity_to_fallback":
          A(v, b.data.fallbackLocationId), v.entities[b.data.entityId].locationId = b.data.fallbackLocationId;
          break;
        case "clamp_entity_stat":
          v.entities[b.data.entityId].stats[b.data.stat] = y(v.entities[b.data.entityId].stats[b.data.stat]);
          break;
        case "rebuild_population_indexes":
          S(v);
          break;
        case "remove_weather_location":
          delete v.natural.weather.byLocation[b.data.locationId];
          break;
        case "remove_active_disaster":
          delete v.natural.disasters.active[b.data.id];
          break;
        case "trim_natural_weather_history":
          W(v.natural.weather.history, k.naturalWeatherHistoryLimit);
          break;
        case "trim_natural_disaster_history":
          W(v.natural.disasters.history, k.naturalDisasterHistoryLimit);
          break;
        case "remove_habitat_location":
          delete v.ecology.habitats.byLocation[b.data.locationId];
          break;
        case "remove_ecology_population":
          delete v.ecology.populations.byKey[b.data.key];
          break;
        case "clamp_ecology_population":
          v.ecology.populations.byKey[b.data.key].population = Math.max(0, y(v.ecology.populations.byKey[b.data.key].population));
          break;
        case "clamp_ecology_capacity":
          v.ecology.populations.byKey[b.data.key].carryingCapacity = Math.max(0, y(v.ecology.populations.byKey[b.data.key].carryingCapacity));
          break;
        case "rebuild_ecology_location_index":
          V(v);
          break;
        case "trim_memory":
          W(v.memory, k.memoryLimit);
          break;
        case "trim_simulation_reports":
          W(v.simulation.reports, k.simulationReportLimit);
          break;
        case "trim_kernel_history":
          W(v.kernel.history, k.kernelHistoryLimit);
          break;
        case "trim_contract_violations":
          W(v.kernel.contracts.recentViolations, k.contractViolationLimit);
          break;
        default:
          return null;
      }
      return { code: b.code, action: h, path: b.path };
    }
    function M(v, b, k, h, x = {}) {
      return { version: 1, tick: Number(v?.tick || 0), ok: b.length === 0, dryRun: !!x.dryRun, checkedAtTick: Number(v?.tick || 0), issues: b, diagnostics: k, issueCount: b.length, repairableCount: b.filter((E) => E.repairable !== false).length, beforeIssues: x.beforeIssues ?? b.length, repairs: x.repairs || [], repairedCount: (x.repairs || []).length, limits: { maxIssues: h.maxIssues, memoryLimit: h.memoryLimit, reportLimit: h.reportLimit } };
    }
    function p(v, b, k) {
      let h = i(v, k);
      return h.lastCheckTick = b.tick, !b.dryRun && b.repairedCount > 0 && (h.lastRepairTick = b.tick), h.lastReport = m(b), h.reports.push(m(b)), W(h.reports, k.reportLimit), h.stats.checks += 1, h.stats.repairs += b.repairedCount, h.stats.issues += b.issueCount, h;
    }
    function m(v) {
      return { version: v.version, tick: v.tick, ok: v.ok, dryRun: v.dryRun, issueCount: v.issueCount, repairedCount: v.repairedCount, topIssues: (v.issues || []).slice(0, 10).map((b) => ({ code: b.code, path: b.path, action: b.action })) };
    }
    function T(v) {
      (!v.entities || typeof v.entities != "object") && (v.entities = {}), (!v.locations || typeof v.locations != "object") && (v.locations = {}), Array.isArray(v.memory) || (v.memory = []);
    }
    function A(v, b = "void") {
      v.locations[b] || (v.locations[b] = { id: b, name: b === "void" ? "Void" : b, resources: {} });
    }
    function S(v) {
      v.population || (v.population = {}), v.population.indexes || (v.population.indexes = {}), v.population.indexes.byAgeGroup = {}, v.population.indexes.byGeneration = {};
      for (let [b, k] of Object.entries(v.entities || {})) {
        let h = k?.demographics;
        h && (O(v.population.indexes.byAgeGroup, h.ageGroup || "unknown", b), O(v.population.indexes.byGeneration, String(h.generation || 1), b));
      }
    }
    function V(v) {
      if (v.ecology?.populations) {
        v.ecology.populations.byLocation = {};
        for (let b of Object.values(v.ecology.populations.byKey || {})) !b || !v.locations?.[b.locationId] || !b.speciesId || O(v.ecology.populations.byLocation, b.locationId, b.speciesId);
        for (let b of Object.values(v.ecology.populations.byLocation)) b.sort();
      }
    }
    function $(v) {
      let b = {};
      for (let [k, h] of Object.entries(v || {}).sort(([x], [E]) => x.localeCompare(E))) b[k] = [...h || []].sort();
      return b;
    }
    function N(v, b) {
      return !v || typeof v != "object" || Array.isArray(v) || Object.values(v).some((k) => !Array.isArray(k) || k.some((h) => typeof h != "string")) ? false : JSON.stringify($(v)) === JSON.stringify($(b));
    }
    function O(v, b, k) {
      v[b] || (v[b] = []), v[b].includes(k) || v[b].push(k);
    }
    function R(v, b, k) {
      let h = String(b || "").split("."), x = v;
      for (let E = 0; E < h.length - 1; E += 1) (!x[h[E]] || typeof x[h[E]] != "object") && (x[h[E]] = {}), x = x[h[E]];
      x[h[h.length - 1]] = k;
    }
    function F(v, b) {
      if (!Array.isArray(v)) return;
      let k = v.indexOf(b);
      for (; k >= 0; ) v.splice(k, 1), k = v.indexOf(b);
    }
    function W(v, b) {
      if (Array.isArray(v)) for (; v.length > Number(b || 0); ) v.shift();
    }
    function H(v) {
      return Object.keys(v || {}).sort()[0] || null;
    }
    function D(v = {}) {
      return { ...r, ...v || {} };
    }
    t.exports = { WORLD_CONSISTENCY_VERSION: 1, DEFAULT_CONSISTENCY_OPTIONS: r, ensureWorldConsistencyState: i, createWorldConsistencyState: n, auditWorldConsistency: o, repairWorldConsistency: s, runWorldConsistencyCheck: l, getWorldConsistencySummary: a };
  }), Xv = qe((e, t) => {
    "use strict";
    var { registerSystem: r } = Vn(), { runWorldConsistencyCheck: i } = d5(), n = "world.consistency";
    function o(l, a = {}) {
      if (!l || !l.systems) throw new Error("registerWorldConsistencySystem requires a system registry");
      return l.systems[n] ? l.systems[n] : r(l, { id: n, phase: a.phase || "finalize", priority: Number(a.priority ?? 100), before: ["finalize.report"], reads: ["*"], writes: ["consistency", "entities", "locations", "population", "natural", "ecology", "memory", "simulation", "kernel"], tags: ["simulation", "consistency", "repair"], when: (c) => {
        let u = c.shared?.simulationFrame;
        return u ? u.config.autoConsistency !== false : false;
      }, run: (c) => {
        let u = c.shared.simulationFrame, d = { ...u.config.consistency || {}, repair: u.config.autoRepairConsistency !== false }, f = i(c.world, d);
        return u.report.consistency = f, s(u.simulation, "consistencyChecks", 1), s(u.simulation, "consistencyIssues", f.beforeIssues ?? f.issueCount), s(u.simulation, "consistencyRepairs", f.repairedCount), f;
      } });
    }
    function s(l, a, c) {
      l?.counters && (l.counters[a] === void 0 && (l.counters[a] = 0), l.counters[a] += Number(c || 0));
    }
    t.exports = { WORLD_CONSISTENCY_SYSTEM_ID: n, registerWorldConsistencySystem: o };
  }), ew = qe((e, t) => {
    "use strict";
    var { initializeSimulation: r, runSimulationTick: i, getSimulationSummary: n } = yp(), { createSystemRegistry: o, registerSystem: s, runSystemSchedule: l, getSchedulerSummary: a, analyzeSystemRegistry: c } = Vn(), { createSimulationPipelineRegistry: u, createSimulationFrame: d, getSimulationPipelineSummary: f } = Zv(), { attachSimulationSystemContracts: y, getSimulationContractCoverage: g } = Yv(), { attachSystemContract: M, getSystemContractSummary: p, normalizeContractPolicy: m } = l5(), { ensureRandomState: T, withDeterministicGlobals: A, getRandomSummary: S } = Bn(), { ensureWorldIdState: V } = Et(), { hashWorldState: $ } = dp(), { registerNaturalWorldSystem: N } = c5(), { registerEcologyWorldSystem: O } = Qv(), { registerWorldConsistencySystem: R } = Xv(), { getWorldConsistencySummary: F } = d5(), W = 1, H = { MODULAR: "modular", LEGACY: "legacy" };
    function D(U = {}) {
      let q = w(U.pipeline), B = m(U.contractPolicy || "error"), _ = q === H.LEGACY ? v(U) : u({ phases: U.phases });
      q === H.MODULAR && U.includeNaturalWorld !== false && N(_, U.naturalWorldSystem || {}), q === H.MODULAR && U.includeEcologyWorld !== false && O(_, U.ecologyWorldSystem || {}), q === H.MODULAR && U.includeConsistencyWorld !== false && R(_, U.consistencyWorldSystem || {});
      let Q = q === H.MODULAR ? y(_, { policy: B, maxViolations: U.maxContractViolations, recordValues: U.recordContractValues }) : null;
      return { version: W, pipeline: q, registry: _, contractAttachment: Q, options: { failurePolicy: U.failurePolicy || "halt", atomic: !!U.atomic, recordResults: !!U.recordResults, contractPolicy: B } };
    }
    function v(U = {}) {
      let q = o({ phases: U.phases || ["before", "simulation", "after"] });
      return s(q, { id: "world.simulation", phase: "simulation", priority: 0, reads: ["*"], writes: ["*"], tags: ["simulation", "legacy"], run: (B) => {
        let _ = i(B.world, B.shared.simulationOptions || {});
        return B.shared.simulationReport = _, _;
      } }), q;
    }
    function b(U, q) {
      Y(U);
      let B = s(U.registry, q);
      return q?.contract && M(B, q.contract, { policy: q.contractPolicy || U.options.contractPolicy, maxViolations: q.maxContractViolations, recordValues: q.recordContractValues }), B;
    }
    function k(U, q = {}) {
      return j(U), A(U, "simulation.initialize", () => r(U, q));
    }
    function h(U, q = {}, B = null) {
      j(U);
      let _ = B || D(q.kernel || {});
      Y(_);
      let Q = q.simulation || q, K = Number(U.tick || 0), Z = { simulationOptions: Q, simulationReport: null, simulationFrame: _.pipeline === H.MODULAR ? d(U, Q) : null, metadata: { ...q.metadata || {} } }, P = l(U, _.registry, { ..._.options, ...q.scheduler || {}, tick: K, targetTick: K + 1, shared: Z });
      if (!Z.simulationReport) throw new Error(`Deterministic ${_.pipeline} pipeline did not finalize a simulation report`);
      let C = _.pipeline === H.MODULAR ? p(U) : null;
      return Z.simulationReport.kernel = { version: _.version, pipeline: _.pipeline, scheduleId: P.id, completed: P.completed, skipped: P.skipped, failed: P.failed, order: P.systems.map((I) => I.id), contracts: C ? { policy: _.options.contractPolicy, validations: C.validations, violations: C.violations, warnings: C.warnings, failures: C.failures } : null, worldDigest: $(U, q.hashOptions || {}) }, Z.simulationReport;
    }
    function x(U, q = 1, B = {}, _ = null) {
      let Q = _ || D(B.kernel || {}), K = [];
      for (let Z = 0; Z < Math.max(0, Number(q || 0)); Z += 1) K.push(h(U, B, Q));
      return K;
    }
    function E(U, q = null) {
      return j(U), { simulation: n(U), random: S(U), scheduler: a(U), contracts: p(U), consistency: F(U), pipeline: q?.pipeline || null, registry: q ? c(q.registry) : null, contractCoverage: q ? g(q.registry) : null, modularPipeline: q?.pipeline === H.MODULAR ? f(q.registry) : null, worldDigest: $(U) };
    }
    function j(U) {
      return T(U), V(U), U;
    }
    function w(U) {
      if (U == null || U === "") return H.MODULAR;
      let q = String(U).trim().toLowerCase();
      if (!Object.values(H).includes(q)) throw new Error(`Unsupported deterministic simulation pipeline ${q}`);
      return q;
    }
    function Y(U) {
      if (!U || U.version !== W || !U.registry) throw new Error("Invalid deterministic simulation kernel");
      return U.pipeline = w(U.pipeline || H.LEGACY), U.options.contractPolicy = m(U.options.contractPolicy || "error"), U;
    }
    t.exports = { DETERMINISTIC_KERNEL_VERSION: W, KERNEL_PIPELINES: H, createDeterministicSimulationKernel: D, createLegacySimulationRegistry: v, registerKernelSystem: b, initializeDeterministicSimulation: k, runDeterministicSimulationTick: h, runDeterministicSimulationTicks: x, getDeterministicSimulationSummary: E, ensureDeterministicWorldState: j, normalizePipeline: w };
  }), tw = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), { INFORMATION_STATUS: i, getKnownInformation: n, revealInformation: o, ensureInformationState: s } = es(), { MEMORY_SCOPE: l, MEMORY_TYPES: a, createMemory: c, getMemories: u, ensureMemoryState: d } = Ys(), { CULTURE_SCOPE: f, CULTURE_TRAITS: y, getCultureByOwner: g, upsertCulture: M } = Fu(), { RELIGION_STATUS: p, ensureReligionState: m, addBeliever: T } = Du(), A = 1, S = { maxLinksPerTick: 120, maxInformationPerLink: 4, minShareScore: 18, memoryConfidenceThreshold: 65, cultureConfidenceThreshold: 70, religionConfidenceThreshold: 70, eventLimit: 600 };
    function V(Z) {
      (!Z.infoFlow || typeof Z.infoFlow != "object") && (Z.infoFlow = { version: A, links: [], events: [], stats: { linksCreated: 0, informationShared: 0, memoriesCreated: 0, cultureInfluences: 0, religionLinks: 0 } });
      let P = Z.infoFlow;
      Array.isArray(P.links) || (P.links = []), Array.isArray(P.events) || (P.events = []), (!P.stats || typeof P.stats != "object") && (P.stats = {});
      for (let C of ["linksCreated", "informationShared", "memoriesCreated", "cultureInfluences", "religionLinks"]) P.stats[C] === void 0 && (P.stats[C] = 0);
      return P;
    }
    function $(Z, P = {}) {
      s(Z), d(Z), m(Z);
      let C = V(Z), I = { ...S, ...P || {} }, L = N(Z, I), z = F(Z, L, I), G = W(Z, I), J = H(Z, I), X = D(Z, I);
      return C.links = L.slice(0, I.maxLinksPerTick), q(Z, I.eventLimit), { links: L.length, shared: z, memories: G, culture: J, religion: X, stats: { ...C.stats } };
    }
    function N(Z, P = {}) {
      let C = Math.max(0, Number(P.maxLinksPerTick || S.maxLinksPerTick)), I = O(C), L = /* @__PURE__ */ new Set(), z = j(Z);
      for (let [G, J] of Object.entries(z)) {
        let X = Y(Z, G);
        for (let le of J) {
          for (let de of J) le !== de && R(Z, I, L, "entity", le, "entity", de, "same_location", 65);
          X && (R(Z, I, L, "entity", le, "city", X.id, "local_city", 55), R(Z, I, L, "city", X.id, "entity", le, "city_context", 35));
          for (let de of w(Z, le)) R(Z, I, L, "entity", le, "organization", de, "member_to_organization", 60), R(Z, I, L, "organization", de, "entity", le, "organization_to_member", 55), X && R(Z, I, L, "organization", de, "city", X.id, "organization_city", 40);
        }
      }
      return I.result();
    }
    function O(Z) {
      let P = Number.isNaN(Z) ? 0 : Math.floor(Z), C = [], I = 0, L = (z, G) => G.link.weight - z.link.weight || z.key.localeCompare(G.key) || z.sequence - G.sequence;
      return { push(z, G) {
        let J = { link: z, key: G, sequence: I++ };
        if (P) {
          if (P === 1 / 0) {
            C.push(J);
            return;
          }
          if (C.length < P) {
            let X = C.length;
            for (C.push(J); X > 0; ) {
              let le = Math.floor((X - 1) / 2);
              if (L(C[X], C[le]) <= 0) break;
              [C[X], C[le]] = [C[le], C[X]], X = le;
            }
          } else if (L(J, C[0]) < 0) {
            C[0] = J;
            let X = 0;
            for (; X * 2 + 1 < C.length; ) {
              let le = X * 2 + 1;
              if (le + 1 < C.length && L(C[le + 1], C[le]) > 0 && le++, L(C[le], C[X]) <= 0) break;
              [C[X], C[le]] = [C[le], C[X]], X = le;
            }
          }
        }
      }, result() {
        return C.sort(L).map((z) => z.link);
      } };
    }
    function R(Z, P, C, I, L, z, G, J, X) {
      if (!L || !G) return;
      let le = { sourceType: I, sourceId: L, targetType: z, targetId: G, reason: J, weight: Number(X || 0) }, de = Q(le);
      if (C.has(de)) return;
      C.add(de), P.push(le, de);
      let ce = V(Z);
      ce.stats.linksCreated += 1;
    }
    function F(Z, P, C = {}) {
      let I = V(Z), L = [];
      for (let z of P) {
        let G = n(Z, z.sourceType, z.sourceId, { status: i.ACTIVE }).sort((J, X) => E(X) - E(J)).slice(0, Math.max(1, Number(C.maxInformationPerLink || S.maxInformationPerLink)));
        for (let J of G) {
          let X = J.item;
          if (x(X, J, z) < (C.minShareScore ?? S.minShareScore)) continue;
          let le = Math.max(5, Math.min(100, Number(J.confidence || 0) * (z.weight / 100) - Number(X.secrecy || 0) * 0.05));
          if (!o(Z, X.id, z.targetType, z.targetId, { confidence: le, sourceOwnerType: z.sourceType, sourceOwnerId: z.sourceId, tags: ["info_flow", z.reason], maxKnownItemsPerOwner: C.maxKnownItemsPerOwner })) continue;
          let de = U(Z, "information.shared", { ...z, informationId: X.id, confidence: le });
          L.push(de), I.stats.informationShared += 1;
        }
      }
      return L;
    }
    function W(Z, P = {}) {
      let C = V(Z), I = [], L = s(Z);
      for (let [z, G] of Object.entries(L.knownBy || {})) {
        let { ownerType: J, ownerId: X } = K(z);
        if (["entity", "organization", "city"].includes(J)) for (let le of G || []) {
          if (Number(le.confidence || 0) < (P.memoryConfidenceThreshold ?? S.memoryConfidenceThreshold)) continue;
          let de = L.items[le.informationId];
          if (!de || de.status !== i.ACTIVE || h(Z, J, X, de.id)) continue;
          let ce = c(Z, { ownerType: J, ownerId: X, scope: J, type: de.type === "rumor" ? a.RUMOR : a.CULTURE, summary: de.summary || de.content, sourceId: de.id, importance: Math.max(20, Number(le.confidence || 0) * 0.75 + Number(de.spreadability || 0) * 0.2), clarity: Number(le.confidence || 0), tags: ["information", ...(de.tags || []).slice(0, 6)], payload: { informationId: de.id, informationType: de.type }, maxMemoriesPerOwner: P.maxMemoriesPerOwner, maxGlobalMemories: P.maxGlobalMemories });
          I.push(ce), U(Z, "memory.created", { ownerType: J, ownerId: X, informationId: de.id, memoryId: ce.id }), C.stats.memoriesCreated += 1;
        }
      }
      return I;
    }
    function H(Z, P = {}) {
      let C = V(Z), I = s(Z), L = [];
      for (let [z, G] of Object.entries(I.knownBy || {})) {
        let { ownerType: J, ownerId: X } = K(z);
        if (![f.ORGANIZATION, f.CITY].includes(J)) continue;
        let le = {};
        for (let re of G || []) {
          if (Number(re.confidence || 0) < (P.cultureConfidenceThreshold ?? S.cultureConfidenceThreshold)) continue;
          let ee = I.items[re.informationId];
          !ee || ee.status !== i.ACTIVE || B(le, v(ee, re));
        }
        if (!Object.keys(le).length) continue;
        let de = { ...g(Z, J, X)?.traits || {} };
        for (let [re, ee] of Object.entries(le)) de[re] = Math.max(Number(de[re] || 0), ee);
        let ce = M(Z, { ownerType: J, ownerId: X, scope: J, traits: de, values: ["information_flow"] });
        L.push(ce), U(Z, "culture.influenced", { ownerType: J, ownerId: X, traits: le }), C.stats.cultureInfluences += 1;
      }
      return L;
    }
    function D(Z, P = {}) {
      let C = V(Z), I = s(Z), L = [], z = Object.values(m(Z).byId || {}).filter((G) => G.status === p.ACTIVE);
      for (let [G, J] of Object.entries(I.knownBy || {})) {
        let { ownerType: X, ownerId: le } = K(G);
        if (X !== "entity") continue;
        let de = Z.entities?.[le];
        if (!(!de || de.status !== "alive" || !(J || []).filter((ce) => {
          if (Number(ce.confidence || 0) < (P.religionConfidenceThreshold ?? S.religionConfidenceThreshold)) return false;
          let re = I.items[ce.informationId];
          return re && re.status === i.ACTIVE && b(re);
        }).length)) {
          for (let ce of z) if (!ce.believers.includes(de.id) && k(Z, ce, de)) {
            T(Z, ce.id, de.id, { source: "information_flow" }), L.push({ religionId: ce.id, entityId: de.id }), U(Z, "religion.linked", { religionId: ce.id, entityId: de.id }), C.stats.religionLinks += 1;
            break;
          }
        }
      }
      return L;
    }
    function v(Z, P) {
      let C = {}, I = new Set([...Z.tags || [], Z.type, Z.summary, Z.content].map((G) => String(G || "").toLowerCase())), L = Math.max(10, Number(P.confidence || Z.confidence || 0)), z = Math.min(100, Math.max(15, L * 0.45));
      return _(I, ["trade", "market", "economy", "industry"]) && (C[y.TRADE] = z), _(I, ["knowledge", "discovery", "research", "teaching"]) && (C[y.KNOWLEDGE] = z), _(I, ["faith", "religion", "ritual"]) && (C[y.FAITH] = z), _(I, ["organization", "contract", "law", "governance"]) && (C[y.ORDER] = z), _(I, ["legacy", "family", "ancestor"]) && (C[y.LEGACY] = z), _(I, ["danger", "disaster", "shortage", "death"]) && (C[y.SURVIVAL] = z), _(I, ["craft", "building", "infrastructure"]) && (C[y.CRAFT] = z), C;
    }
    function b(Z) {
      let P = `${Z.type || ""} ${(Z.tags || []).join(" ")} ${Z.summary || ""} ${Z.content || ""}`.toLowerCase();
      return P.includes("faith") || P.includes("religion") || P.includes("ritual") || P.includes("ancestor");
    }
    function k(Z, P, C) {
      if (!P.originLocationId || P.originLocationId === C.locationId) return true;
      let I = Y(Z, C.locationId);
      return I ? P.organizationIds.some((L) => Z.organizations?.byId?.[L]?.homeLocationId === I.locationId) : false;
    }
    function h(Z, P, C, I) {
      return u(Z, P, C).some((L) => L.payload?.informationId === I);
    }
    function x(Z, P, C) {
      let I = Number(P.confidence || 0) / 100, L = Number(Z.spreadability || 0) / 100, z = 1 - Number(Z.secrecy || 0) / 100;
      return I * L * Math.max(0.05, z) * Number(C.weight || 0);
    }
    function E(Z) {
      let P = Z.item || {};
      return Number(Z.confidence || 0) + Number(P.spreadability || 0) - Number(P.secrecy || 0) * 0.5;
    }
    function j(Z) {
      let P = {};
      for (let C of Object.values(Z.entities || {})) {
        if (C.status !== "alive") continue;
        let I = C.locationId || "unknown";
        P[I] || (P[I] = []), P[I].push(C.id);
      }
      return P;
    }
    function w(Z, P) {
      let C = Z.entities?.[P], I = new Set(C?.organizationIds || []);
      for (let L of Object.values(Z.organizations?.byId || {})) (L.members || []).includes(P) && I.add(L.id);
      return Array.from(I).filter((L) => Z.organizations?.byId?.[L]);
    }
    function Y(Z, P) {
      return Object.values(Z.cities?.byId || {}).find((C) => C.locationId === P) || null;
    }
    function U(Z, P, C = {}) {
      let I = V(Z), L = { id: r(Z, "info_flow", `info_flow.${P}`), tick: Number(Z.tick || 0), type: P, payload: { ...C } };
      return I.events.push(L), L;
    }
    function q(Z, P = S.eventLimit) {
      let C = V(Z);
      C.events.length > P && (C.events = C.events.slice(-P));
    }
    function B(Z, P) {
      for (let [C, I] of Object.entries(P || {})) Z[C] = Math.max(Number(Z[C] || 0), Number(I || 0));
    }
    function _(Z, P) {
      for (let C of Z) for (let I of P) if (String(C || "").includes(I)) return true;
      return false;
    }
    function Q(Z) {
      return `${Z.sourceType}:${Z.sourceId}->${Z.targetType}:${Z.targetId}:${Z.reason}`;
    }
    function K(Z) {
      let P = String(Z || "").indexOf(":");
      return P < 0 ? { ownerType: String(Z || ""), ownerId: "" } : { ownerType: Z.slice(0, P), ownerId: Z.slice(P + 1) };
    }
    t.exports = { INFO_FLOW_VERSION: A, DEFAULT_INFO_FLOW_OPTIONS: S, ensureInfoFlowState: V, processInfoFlowTick: $, buildInfoFlowLinks: N, shareInformationAcrossLinks: F, consolidateInformationMemories: W, applyInformationCultureInfluence: H, applyInformationReligionLinks: D };
  }), rw = qe((e, t) => {
    "use strict";
    var { registerSystem: r } = Vn(), { processInfoFlowTick: i } = tw(), n = "knowledge.info_flow";
    function o(l, a = {}) {
      return r(l, { id: n, phase: a.phase || "knowledge", priority: Number(a.priority || 0), after: a.after || ["knowledge.religion"], before: a.before || ["civilization.civilization"], reads: ["information", "memories", "cultures", "religions", "entities", "organizations", "cities"], writes: ["infoFlow", "information", "memories", "cultures", "religions", "entities"], tags: ["simulation", "knowledge", "info-flow"], when: (c) => {
        let u = c.shared?.simulationFrame;
        return u ? u.config.autoInfoFlow !== false : false;
      }, run: (c) => {
        let u = c.shared.simulationFrame, d = i(c.world, u.config.infoFlow || {});
        return u.report.infoFlow = d, s(u.simulation, "infoFlowLinks", d.links), s(u.simulation, "infoFlowShared", d.shared.length), s(u.simulation, "infoFlowMemories", d.memories.length), s(u.simulation, "infoFlowCulture", d.culture.length), s(u.simulation, "infoFlowReligion", d.religion.length), d;
      } });
    }
    function s(l, a, c) {
      l.counters || (l.counters = {}), l.counters[a] === void 0 && (l.counters[a] = 0), l.counters[a] += Number(c || 0);
    }
    t.exports = { INFO_FLOW_SYSTEM_ID: n, registerInfoFlowSystem: o };
  }), iw = qe((e, t) => {
    "use strict";
    var { createDeterministicSimulationKernel: r, runDeterministicSimulationTick: i } = ew(), { INFO_FLOW_SYSTEM_ID: n, registerInfoFlowSystem: o } = rw();
    function s(c = {}) {
      let u = r(c.kernel || c);
      return l(u, c.infoFlowSystem || {}), u;
    }
    function l(c, u = {}) {
      if (!c || !c.registry) throw new Error("attachInfoFlowSystemToKernel requires deterministic kernel");
      return c.registry.systems?.[n] ? c.registry.systems[n] : o(c.registry, u);
    }
    function a(c, u = {}, d = null) {
      let f = d || s(u.kernel || {});
      return i(c, u, f);
    }
    t.exports = { createInfoFlowDeterministicKernel: s, attachInfoFlowSystemToKernel: l, runDeterministicSimulationTickWithInfoFlow: a };
  }), nw = qe((e, t) => {
    "use strict";
    var { nextWorldId: r } = Et(), { CULTURE_SCOPE: i, CULTURE_TRAITS: n, ensureCultureState: o, getCultureByOwner: s, upsertCulture: l } = Fu(), { RELIGION_STATUS: a, RELIGION_TYPES: c, ensureReligionState: u } = Du(), d = 1, f = { maxLinksPerTick: 160, traitTransferRatio: 0.22, faithInfluenceRatio: 0.35, organizationFaithThreshold: 20, eventLimit: 600 };
    function y(W) {
      (!W.cultureBeliefFlow || typeof W.cultureBeliefFlow != "object") && (W.cultureBeliefFlow = { version: d, links: [], events: [], stats: { linksCreated: 0, cultureTransfers: 0, beliefCultureInfluences: 0, organizationLinks: 0 } });
      let H = W.cultureBeliefFlow;
      Array.isArray(H.links) || (H.links = []), Array.isArray(H.events) || (H.events = []), (!H.stats || typeof H.stats != "object") && (H.stats = {});
      for (let D of ["linksCreated", "cultureTransfers", "beliefCultureInfluences", "organizationLinks"]) H.stats[D] === void 0 && (H.stats[D] = 0);
      return H;
    }
    function g(W, H = {}) {
      o(W), u(W);
      let D = { ...f, ...H || {} }, v = M(W, D), b = p(W, v, D), k = m(W, D), h = T(W, D), x = y(W);
      return x.links = v, R(W, D.eventLimit), { links: v.length, transfers: b, beliefCulture: k, organizationLinks: h, stats: { ...x.stats } };
    }
    function M(W, H = {}) {
      let D = y(W), v = [], b = /* @__PURE__ */ new Set();
      for (let h of Object.values(W.cities?.byId || {})) {
        let x = s(W, i.CITY, h.id);
        if (x) {
          for (let E of Object.values(W.organizations?.byId || {})) {
            if (E.homeLocationId !== h.locationId) continue;
            let j = s(W, i.ORGANIZATION, E.id);
            j && (N(W, v, b, "culture", x.id, "culture", j.id, "city_to_organization", V(h, E)), N(W, v, b, "culture", j.id, "culture", x.id, "organization_to_city", V(h, E) * 0.85));
          }
          for (let E of Object.values(W.religions?.byId || {})) E.status === a.ACTIVE && S(W, E, h) && (N(W, v, b, "religion", E.id, "culture", x.id, "belief_to_city", $(W, E, h)), Number(x.traits?.faith || 0) > 20 && N(W, v, b, "culture", x.id, "religion", E.id, "city_to_belief", Number(x.traits.faith || 0)));
        }
      }
      for (let h of Object.values(W.religions?.byId || {})) if (h.status === a.ACTIVE) for (let x of h.organizationIds || []) {
        let E = s(W, i.ORGANIZATION, x);
        E && N(W, v, b, "religion", h.id, "culture", E.id, "belief_to_organization", Math.min(100, Number(h.influence || 0) + Number(h.zeal || 0) * 0.5));
      }
      let k = v.sort((h, x) => x.weight - h.weight || F(h).localeCompare(F(x))).slice(0, Number(H.maxLinksPerTick || f.maxLinksPerTick));
      return D.stats.linksCreated += k.length, k;
    }
    function p(W, H, D = {}) {
      let v = y(W), b = [];
      for (let k of H) {
        if (k.sourceType !== "culture" || k.targetType !== "culture") continue;
        let h = W.cultures?.byId?.[k.sourceId], x = W.cultures?.byId?.[k.targetId];
        if (!h || !x) continue;
        let E = {}, j = Number(D.traitTransferRatio || f.traitTransferRatio) * (Number(k.weight || 0) / 100);
        for (let [Y, U] of Object.entries(h.traits || {})) Number(U || 0) <= 0 || (E[Y] = Math.min(100, Math.max(Number(x.traits?.[Y] || 0), Number(U || 0) * j)));
        if (!Object.keys(E).length) continue;
        let w = l(W, { ownerType: x.ownerType, ownerId: x.ownerId, scope: x.scope, traits: { ...x.traits, ...E }, values: ["culture_flow"] });
        b.push(w.id), O(W, "culture.transfer", { from: h.id, to: x.id, traits: E }), v.stats.cultureTransfers += 1;
      }
      return b;
    }
    function m(W, H = {}) {
      let D = y(W), v = [];
      for (let b of Object.values(W.cities?.byId || {})) {
        let k = s(W, i.CITY, b.id);
        if (!k) continue;
        let h = Object.values(W.religions?.byId || {}).filter((j) => j.status === a.ACTIVE && S(W, j, b)), x = {};
        for (let j of h) {
          let w = j.believers.filter((U) => W.entities?.[U]?.locationId === b.locationId).length, Y = Math.min(100, w * 12 + Number(j.influence || 0) * Number(H.faithInfluenceRatio || f.faithInfluenceRatio));
          Y <= 0 || (x[n.FAITH] = Math.max(Number(x[n.FAITH] || 0), Y), (j.type === c.ANCESTOR || j.type === c.HERO) && (x[n.LEGACY] = Math.max(Number(x[n.LEGACY] || 0), Y * 0.65)), (j.type === c.CIVIC || j.type === c.DOCTRINE) && (x[n.ORDER] = Math.max(Number(x[n.ORDER] || 0), Y * 0.55)));
        }
        if (!Object.keys(x).length) continue;
        let E = { ...k.traits };
        for (let [j, w] of Object.entries(x)) E[j] = Math.max(Number(E[j] || 0), Number(w || 0));
        l(W, { ownerType: k.ownerType, ownerId: k.ownerId, scope: k.scope, traits: E, values: ["belief_flow"] }), v.push(k.id), O(W, "belief.culture", { cultureId: k.id, traits: x }), D.stats.beliefCultureInfluences += 1;
      }
      return v;
    }
    function T(W, H = {}) {
      let D = y(W), v = [];
      for (let b of Object.values(W.religions?.byId || {})) if (b.status === a.ACTIVE) for (let k of Object.values(W.organizations?.byId || {})) (b.organizationIds || []).includes(k.id) || A(W, k, b, H) && (b.organizationIds.push(k.id), v.push({ religionId: b.id, organizationId: k.id }), O(W, "belief.organization", { religionId: b.id, organizationId: k.id }), D.stats.organizationLinks += 1);
      return v;
    }
    function A(W, H, D, v = {}) {
      if (!H || H.status === "inactive" || D.originLocationId && H.homeLocationId !== D.originLocationId) return false;
      if (H.type === "church") return true;
      let b = s(W, i.ORGANIZATION, H.id);
      return Number(b?.traits?.faith || 0) >= Number(v.organizationFaithThreshold || f.organizationFaithThreshold);
    }
    function S(W, H, D) {
      return !H || !D ? false : !H.originLocationId || H.originLocationId === D.locationId ? true : (H.organizationIds || []).some((v) => W.organizations?.byId?.[v]?.homeLocationId === D.locationId);
    }
    function V(W, H) {
      return Math.min(100, 30 + Number(W.culture || 0) * 0.35 + Number(H.reputation || 0) * 0.08 + (H.members || []).length * 2);
    }
    function $(W, H, D) {
      let v = (H.believers || []).filter((b) => W.entities?.[b]?.locationId === D.locationId).length;
      return Math.min(100, Number(H.influence || 0) * 0.4 + Number(H.zeal || 0) * 0.25 + v * 8);
    }
    function N(W, H, D, v, b, k, h, x, E) {
      if (!b || !h || Number(E || 0) <= 0) return;
      let j = { sourceType: v, sourceId: b, targetType: k, targetId: h, reason: x, weight: Math.round(Number(E || 0) * 100) / 100 }, w = F(j);
      D.has(w) || (D.add(w), H.push(j));
    }
    function O(W, H, D = {}) {
      let v = y(W), b = { id: r(W, "culture_belief_flow", `culture_belief_flow.${H}`), tick: Number(W.tick || 0), type: H, payload: { ...D } };
      return v.events.push(b), b;
    }
    function R(W, H = f.eventLimit) {
      let D = y(W);
      D.events.length > H && (D.events = D.events.slice(-H));
    }
    function F(W) {
      return `${W.sourceType}:${W.sourceId}->${W.targetType}:${W.targetId}:${W.reason}`;
    }
    t.exports = { CULTURE_BELIEF_FLOW_VERSION: d, DEFAULT_CULTURE_BELIEF_FLOW_OPTIONS: f, ensureCultureBeliefFlowState: y, processCultureBeliefFlowTick: g, buildCultureBeliefLinks: M, applyCultureTraitTransfers: p, applyBeliefCultureInfluence: m, linkBeliefOrganizations: T };
  }), ow = qe((e, t) => {
    "use strict";
    var { registerSystem: r } = Vn(), { processCultureBeliefFlowTick: i } = nw(), n = "knowledge.culture_belief_flow";
    function o(l, a = {}) {
      return r(l, { id: n, phase: a.phase || "knowledge", priority: Number(a.priority || 10), after: a.after || ["knowledge.religion"], before: a.before || ["civilization.civilization"], reads: ["cultures", "religions", "entities", "organizations", "cities"], writes: ["cultureBeliefFlow", "cultures", "religions", "organizations"], tags: ["simulation", "knowledge", "culture-belief-flow"], when: (c) => {
        let u = c.shared?.simulationFrame;
        return u ? u.config.autoCultureBeliefFlow !== false : false;
      }, run: (c) => {
        let u = c.shared.simulationFrame, d = i(c.world, u.config.cultureBeliefFlow || {});
        return u.report.cultureBeliefFlow = d, s(u.simulation, "cultureBeliefFlowLinks", d.links), s(u.simulation, "cultureBeliefTransfers", d.transfers.length), s(u.simulation, "beliefCultureInfluences", d.beliefCulture.length), s(u.simulation, "beliefOrganizationLinks", d.organizationLinks.length), d;
      } });
    }
    function s(l, a, c) {
      l.counters || (l.counters = {}), l.counters[a] === void 0 && (l.counters[a] = 0), l.counters[a] += Number(c || 0);
    }
    t.exports = { CULTURE_BELIEF_FLOW_SYSTEM_ID: n, registerCultureBeliefFlowSystem: o };
  }), sw = qe((e, t) => {
    "use strict";
    var { createInfoFlowDeterministicKernel: r, runDeterministicSimulationTickWithInfoFlow: i } = iw(), { CULTURE_BELIEF_FLOW_SYSTEM_ID: n, registerCultureBeliefFlowSystem: o } = ow();
    function s(c = {}) {
      let u = r(c.kernel || c);
      return l(u, c.cultureBeliefFlowSystem || {}), u;
    }
    function l(c, u = {}) {
      if (!c || !c.registry) throw new Error("attachCultureBeliefFlowSystemToKernel requires deterministic kernel");
      return c.registry.systems?.[n] ? c.registry.systems[n] : o(c.registry, u);
    }
    function a(c, u = {}, d = null) {
      let f = d || s(u.kernel || {});
      return i(c, u, f);
    }
    t.exports = { createCultureBeliefFlowDeterministicKernel: s, attachCultureBeliefFlowSystemToKernel: l, runDeterministicSimulationTickWithCultureBeliefFlow: a };
  }), u5 = qe((e, t) => {
    "use strict";
    function r() {
      throw new Error("Account state requires a server");
    }
    function i(n, o) {
      return Object.assign(new Error(o || n), { code: "WORLD_DB_" + n });
    }
    t.exports = { isProxy: null, databaseError: i, repairAccountSessionState: r };
  }), aw = qe((e, t) => {
    "use strict";
    var { repairAccountSessionState: r, databaseError: i } = u5(), { ensureRandomState: n } = Bn(), { ensureWorldIdState: o } = Et(), { ensureSchedulerState: s } = Vn(), l = td();
    function a(f) {
      return !f || typeof f != "object" || (l.validate(f), c(f), u(f)), f;
    }
    function c(f) {
      return !f || typeof f != "object" || (f.accounts && r(f), n(f), o(f), s(f)), f;
    }
    function u(f, y = /* @__PURE__ */ new Set()) {
      if (!(!f || typeof f != "object") && !y.has(f)) {
        y.add(f), Object.prototype.hasOwnProperty.call(f, "_consumedSet") && delete f._consumedSet, Object.prototype.hasOwnProperty.call(f, "_seenSet") && delete f._seenSet, Object.prototype.hasOwnProperty.call(f, "_cacheSet") && delete f._cacheSet;
        for (let g of Object.values(f)) u(g, y);
      }
    }
    function d(f) {
      try {
        return JSON.parse(JSON.stringify(f, (y, g) => {
          if (typeof g == "number" && !Number.isFinite(g)) throw new Error("nonfinite");
          if (["bigint", "function", "symbol"].includes(typeof g)) throw new Error("unsupported");
          return g;
        }));
      } catch {
        throw i("INVALID_INPUT", "Value is not finite JSON data");
      }
    }
    t.exports = { repairLoadedWorld: a, repairEngineState: c, detachedJson: d };
  }), lw = qe((e, t) => {
    "use strict";
    var { detachedJson: r, repairLoadedWorld: i } = aw(), { isProxy: n } = u5(), o = /* @__PURE__ */ Symbol("legacy JSON capture");
    function s(u) {
      if (!n) return a(r(u));
      try {
        let d = l(u, /* @__PURE__ */ new Set());
        if (d !== void 0) return d;
      } catch (d) {
        if (d !== o) throw d;
      }
      return a(r(u));
    }
    function l(u, d) {
      if (u === null || typeof u == "string" || typeof u == "boolean" || u === void 0) return u;
      if (typeof u == "number" && Number.isFinite(u)) return u === 0 ? 0 : u;
      if (typeof u != "object" || n(u)) throw o;
      let f = Array.isArray(u), y = Object.getPrototypeOf(u);
      if ((f ? y !== Array.prototype : y !== Object.prototype && y !== null) || "toJSON" in u || d.has(u) || d.size >= 256) throw o;
      d.add(u);
      let g;
      if (f) {
        g = [];
        for (let M = 0; M < u.length; M++) {
          if (M in Array.prototype) throw o;
          let p = Object.getOwnPropertyDescriptor(u, M);
          if (!p && M in u || p && !Object.hasOwn(p, "value")) throw o;
          let m = l(p?.value, d);
          g[M] = m === void 0 ? null : m;
        }
      } else {
        g = {};
        for (let M of Object.keys(u).sort()) {
          if (M !== "__proto__" && M in Object.prototype) throw o;
          let p = Object.getOwnPropertyDescriptor(u, M);
          if (!Object.hasOwn(p, "value")) throw o;
          let m = l(p.value, d);
          m !== void 0 && (M === "__proto__" ? Object.defineProperty(g, M, { value: m, enumerable: true, writable: true, configurable: true }) : g[M] = m);
        }
      }
      return d.delete(u), g;
    }
    function a(u) {
      if (!u || typeof u != "object") return u;
      if (Array.isArray(u)) {
        for (let f = 0; f < u.length; f++) u[f] = a(u[f]);
        return u;
      }
      let d = {};
      for (let f of Object.keys(u).sort()) {
        let y = a(u[f]);
        f === "__proto__" ? Object.defineProperty(d, f, { value: y, enumerable: true, writable: true, configurable: true }) : d[f] = y;
      }
      return d;
    }
    function c(u) {
      i(u);
      let d = s(u);
      for (let f of Object.keys(u)) delete u[f];
      return Object.assign(u, d), u;
    }
    t.exports = { canonicalWorldCopy: s, canonicalizeWorldInPlace: c };
  }), cw = qe((e, t) => {
    "use strict";
    var { getActivePlayerCharacter: r } = Zs(), { getOwnerItems: i, getItemDefinition: n, grantItem: o, getItemStats: s } = Xc(), l = ["weapon", "armor", "accessory", "tool"];
    function a(S, V) {
      if (!S.entities?.[V]) return null;
      let $ = i(S, "entity", V);
      return { entityId: V, items: $.map((N) => m(S, N)), equipment: g(S, V), equipmentStats: M(S, V), stats: s(S) };
    }
    function c(S, V) {
      let $ = r(S, V);
      return $ ? { playerId: V, ...a(S, $.id) } : { playerId: V, entityId: null, items: [], equipment: {}, equipmentStats: {} };
    }
    function u(S, V, $, N = {}) {
      return { ...go().performInventoryOperation(S, S.entities?.[V], "equip_item", { itemId: $ }), item: m(S, S.items.instances[$]) };
    }
    function d(S, V, $, N = {}) {
      let O = S.entities?.[V];
      if (!O) throw new Error("Missing entity");
      let R = l.includes($) ? $ : A(O, $);
      if (!R || !O.meta?.equipment?.[R]) return null;
      let F = go().performInventoryOperation(S, O, "unequip_item", { slot: R });
      return { ...F, item: m(S, S.items.instances[F.itemId]) };
    }
    function f(S, V, $, N = {}) {
      return go().performInventoryOperation(S, S.entities?.[V], "use_item", { itemId: $ });
    }
    function y(S, V, $ = []) {
      return $.map(({ definitionId: N, quantity: O = 1 }) => o(S, "entity", V, N, O));
    }
    function g(S, V) {
      let $ = S.entities?.[V];
      if (!$) return {};
      T($);
      let N = {};
      for (let O of l) {
        let R = $.meta.equipment[O];
        N[O] = R && S.items?.instances?.[R] ? m(S, S.items.instances[R]) : null;
      }
      return N;
    }
    function M(S, V) {
      let $ = S.entities?.[V];
      if (!$) return {};
      T($);
      let N = {};
      for (let O of Object.values($.meta.equipment)) {
        let R = S.items?.instances?.[O];
        if (R) for (let [F, W] of Object.entries(R.equipmentApplied || R.stats || {})) N[F] = Number(N[F] || 0) + Number(W || 0);
      }
      return N;
    }
    function p(S) {
      if (!S || !S.entityId) return "No inventory.";
      let V = [`Inventory: ${S.entityId}`], $ = Object.entries(S.equipment || {}).filter(([, N]) => N);
      if ($.length) {
        V.push("Equipment:");
        for (let [N, O] of $) V.push(`- ${N}: ${O.name} [${O.id}]`);
      } else V.push("Equipment: none");
      V.push("Items:");
      for (let N of S.items || []) {
        let O = N.equipped ? " equipped" : "";
        V.push(`- ${N.id} ${N.name} x${N.quantity} ${N.type}/${N.rarity}${O}`);
      }
      return S.items?.length || V.push("- none"), V.join(`
`);
    }
    function m(S, V) {
      let $ = n(S, V.definitionId) || {};
      return { id: V.id, definitionId: V.definitionId, name: V.name || $.name, type: V.type || $.type, rarity: V.rarity || $.rarity, slot: V.slot || $.slot || null, quantity: V.quantity, equipped: !!V.equipped, price: Number($.price || 0), stats: { ...V.stats || $.stats || {} }, effects: { ...V.effects || $.effects || {} }, tags: [...V.tags || $.tags || []] };
    }
    function T(S) {
      S.meta || (S.meta = {}), S.meta.equipment || (S.meta.equipment = {});
    }
    function A(S, V) {
      for (let [$, N] of Object.entries(S.meta?.equipment || {})) if (N === V) return $;
      return null;
    }
    t.exports = { EQUIPMENT_SLOTS: l, getEntityInventory: a, getPlayerInventory: c, equipItem: u, unequipItem: d, useItem: f, grantStarterItems: y, getEntityEquipment: g, getEquipmentStats: M, formatInventory: p, summarizeItem: m };
  }), dw = qe((e, t) => {
    "use strict";
    var { getActivePlayerCharacter: r } = Zs(), { getItemDefinition: i } = Xc(), { summarizeItem: n } = cw(), o = { GENERAL: "general", HERBALIST: "herbalist", BLACKSMITH: "blacksmith" }, s = Object.freeze({});
    function l(S) {
      return S.shops || (S.shops = { byId: {}, byLocation: {}, stats: { created: 0, bought: 0, sold: 0 } }), S.shops;
    }
    function a(S, V = {}) {
      let $ = l(S), N = V.id || `shop_${V.locationId || "world"}_${V.type || o.GENERAL}`;
      if ($.byId[N]) return $.byId[N];
      let O = { id: N, name: V.name || T(S, V.locationId, V.type), type: V.type || o.GENERAL, locationId: V.locationId || null, stock: m(S, V.stock ?? []), currency: V.currency ?? 1e3, createdAt: S.tick, updatedAt: S.tick, tags: Array.isArray(V.tags) ? [...V.tags] : [] };
      return $.byId[N] = O, O.locationId && ($.byLocation[O.locationId] || ($.byLocation[O.locationId] = []), $.byLocation[O.locationId].includes(N) || $.byLocation[O.locationId].push(N)), $.stats.created += 1, O;
    }
    function c(S, V) {
      let $ = l(S);
      return ($.byLocation[V] || []).map((N) => $.byId[N]).filter(Boolean);
    }
    function u(S, V) {
      let $ = r(S, V), N = $?.locationId || null;
      return { playerId: V, entityId: $?.id || null, locationId: N, shops: N ? c(S, N).map(M) : [] };
    }
    function d(S, V, $) {
      let N = S.locations?.[V];
      return N ? [a(S, { id: "shop_" + V + "_general", type: o.GENERAL, locationId: V, name: N.name || V, stock: $ ?? Object.keys(S.items?.definitions || {}) })] : [];
    }
    function f(S, V, $, N, O = 1) {
      let R = r(S, V), F = go().performInventoryOperation(S, R, "buy_item", { shopId: $, definitionId: N, quantity: O });
      return { ...F, shop: M(S.shops.byId[$]), item: n(S, S.items.instances[F.itemId]) };
    }
    function y(S, V, $, N = 1, O) {
      let R = r(S, V), F = Object.values(S.shops?.byId || {}).filter((W) => W.locationId === R?.locationId).sort((W, H) => W.id < H.id ? -1 : W.id > H.id ? 1 : 0);
      return go().performInventoryOperation(S, R, "sell_item", { shopId: O || F[0]?.id, itemId: $, quantity: N });
    }
    function g(S) {
      let V = l(S), $ = Object.values(V.byId || {});
      return { total: $.length, byType: A($.map((N) => N.type)), stats: { ...V.stats } };
    }
    function M(S) {
      return { id: S.id, name: S.name, type: S.type, locationId: S.locationId, currency: S.currency, stock: Object.values(S.stock || {}).map((V) => ({ ...V })), updatedAt: S.updatedAt };
    }
    function p(S) {
      let V = S?.shops || [];
      if (!V.length) return "No shops at current location.";
      let $ = [`Shops at ${S.locationId || "unknown"}:`];
      for (let N of V) {
        $.push(`${N.name} [${N.id}] ${N.type}`);
        for (let O of N.stock || []) $.push(`  - ${O.definitionId} ${O.name} price=${O.price} qty=${O.quantity}`);
      }
      return $.join(`
`);
    }
    function m(S, V) {
      let $ = {};
      if (Array.isArray(V)) {
        for (let N of V) {
          let O = i(S, N);
          O && ($[N] = { definitionId: N, name: O.name, price: O.price, quantity: 10 });
        }
        return $;
      }
      for (let [N, O] of Object.entries(V || {})) {
        let R = i(S, N);
        R && ($[N] = { definitionId: N, name: R.name, price: Number(O.price ?? R.price ?? 1), quantity: Number(O.quantity ?? O ?? 1) });
      }
      return $;
    }
    function T(S, V, $) {
      let N = S.locations?.[V]?.name || V || "World";
      return $ === o.HERBALIST ? `${N} Herbalist` : $ === o.BLACKSMITH ? `${N} Blacksmith` : `${N} Market`;
    }
    function A(S) {
      let V = {};
      for (let $ of S || []) {
        let N = $ == null ? "unknown" : String($);
        V[N] = (V[N] || 0) + 1;
      }
      return V;
    }
    t.exports = { SHOP_TYPES: o, DEFAULT_SHOP_STOCK: s, ensureShopState: l, createShop: a, getLocationShops: c, getPlayerShop: u, seedLocationShops: d, buyItem: f, sellItem: y, getShopStats: g, summarizeShop: M, formatShopList: p };
  }), f5 = qe((e, t) => {
    "use strict";
    var { defineItem: r, grantItem: i, removeItem: n, getOwnerItems: o, ITEM_TYPES: s } = Xc(), { createShop: l } = dw(), { performInventoryOperation: a, MAX_STACK: c, MAX_WORLD_ITEMS: u } = go(), d = { weapon: "weapon", armor: "armor", acc: "accessory" }, f = { atk: "power", def: "defense", hp: "maxHealth", mp: "maxEnergy", spd: "speed", mag: "intelligence" }, y = (v, b) => v && typeof b == "string" && Object.hasOwn(v, b) ? v[b] : void 0, g = (v, b) => !!b && y(v.entities, b.id) === b, M = (v, b) => o(v, "entity", b.id), p = (v, b, k) => M(v, b).filter((h) => !h.equipped && h.definitionId === k);
    function m(v, b) {
      let k = y(v.items?.definitions, b);
      return k?.meta?.rpgType ? k : void 0;
    }
    function T(v, b, k) {
      if (k.id !== b || !Number.isSafeInteger(k.price) || k.price < 0) throw Error("invalid_rpg_item");
      let h = y(d, k.type), x = {}, E = {};
      for (let [j, w] of Object.entries(k.stats || {})) Object.hasOwn(f, j) && (x[f[j]] = w);
      k.heal && (E.health = k.heal), k.healMp && (E.energy = k.healMp), r(v, { id: b, name: k.name, type: h ? s.EQUIPMENT : k.type === "key" ? s.TREASURE : s.CONSUMABLE, slot: h, stackable: !h, price: k.price || 1, stats: x, effects: E, meta: { rpgType: k.type, tradable: k.price > 0 && k.type !== "key", users: k.users ? [...k.users] : null, cure: !!k.cure, revive: !!k.revive } });
    }
    function A(v, b, k, h, x) {
      if (!g(v, b) || b.meta?.rpg?.inventoryVersion) throw Error("invalid_inventory_seed");
      let E = /* @__PURE__ */ new Set(), j = 0;
      for (let [w, Y] of Object.entries(h)) {
        let U = y(k, w);
        if (!U || !Number.isSafeInteger(Y) || Y < 0 || Y > c) throw Error("invalid_rpg_count");
        j += y(d, U.type) ? Y : +(Y > 0);
      }
      for (let w of x) {
        if (!w.id || E.has(w.id)) throw Error("invalid_party_member");
        E.add(w.id);
        for (let [Y, U] of Object.entries(w.equip)) {
          if (U === void 0) continue;
          let q = y(k, U);
          if (!y(d, Y) || q?.type !== Y || q.users && !q.users.includes(w.id)) throw Error("invalid_rpg_equipment");
          j++;
        }
      }
      if (j + Object.keys(v.items?.instances || {}).length > u) throw Error("inventory_full");
      for (let [w, Y] of Object.entries(k)) T(v, w, Y);
      b.meta ||= {}, b.meta.rpg ||= {}, b.meta.rpg.party = x;
      for (let [w, Y] of Object.entries(h)) if (Y && !V(v, b, w, Y)) throw Error("invalid_rpg_count");
      for (let w of x) if (!O(v, b, w)) throw Error("invalid_rpg_equipment");
      return b.meta.rpg.inventoryVersion = 1, true;
    }
    function S(v, b) {
      if (!g(v, b)) throw Error("stale_inventory_owner");
      let k = {};
      for (let h of M(v, b)) !h.equipped && m(v, h.definitionId) && (k[h.definitionId] = (k[h.definitionId] || 0) + h.quantity);
      return k;
    }
    function V(v, b, k, h = 1) {
      let x = m(v, k);
      if (!x || !g(v, b) || !Number.isSafeInteger(h) || !h || Math.abs(h) > c) return false;
      let E = p(v, b, k), j = E.reduce((w, Y) => w + Y.quantity, 0);
      if (j + h < 0 || j + h > c) return false;
      if (h > 0) {
        let w = x.stackable ? +!E.length : h;
        if (Object.keys(v.items.instances).length + w > u) return false;
        if (x.stackable) i(v, "entity", b.id, k, h);
        else for (let Y = 0; Y < h; Y++) i(v, "entity", b.id, k);
      } else {
        let w = -h;
        for (let Y of E) {
          let U = Math.min(Y.quantity, w);
          if (n(v, Y.id, U), w -= U, !w) break;
        }
      }
      return true;
    }
    function $(v, b, k, h) {
      let x = m(v, h);
      return !!x && !!y(d, k) && x.slot === d[k] && (!x.meta.users || x.meta.users.includes(b.id));
    }
    function N(v, b, k, h, x) {
      let E = b.meta.rpg.party[0], j = b.meta.equipment ||= {};
      x ? (x.equipped = true, x.meta.rpgWearer = k.id, x.updatedAt = v.tick, k.equip[h] = x.definitionId, (!E || E.id === k.id) && (j[d[h]] = x.id), v.items.stats.equipped++) : (delete k.equip[h], E?.id === k.id && delete j[d[h]]);
    }
    function O(v, b, k) {
      if (!g(v, b) || !k?.id || !b.meta?.rpg?.party) return false;
      let h = Object.entries(k.equip).filter(([, x]) => x !== void 0);
      if (!h.every(([x, E]) => $(v, k, x, E)) || M(v, b).some((x) => x.equipped && x.meta.rpgWearer === k.id) || Object.keys(v.items.instances).length + h.length > u) return false;
      for (let [x, E] of h) N(v, b, k, x, i(v, "entity", b.id, E));
      return true;
    }
    function R(v, b, k, h, x) {
      if (!g(v, b) || !y(d, h) || !b.meta?.rpg?.party?.includes(k) || x !== void 0 && !$(v, k, h, x)) return false;
      let E = M(v, b).find((w) => w.equipped && w.meta.rpgWearer === k.id && w.slot === d[h]);
      if (k.equip[h] !== E?.definitionId) return false;
      if (x === E?.definitionId) return true;
      let j = x === void 0 ? void 0 : p(v, b, x)[0];
      return x !== void 0 && !j ? false : (E && (E.equipped = false, E.updatedAt = v.tick, delete E.meta.rpgWearer, v.items.stats.unequipped++), N(v, b, k, h, j), true);
    }
    function F(v, b, k, h) {
      if (!g(v, b) || !y(v.locations, b.locationId) || !k || !Array.isArray(h)) return null;
      let x = "rpg:" + JSON.stringify([b.locationId, k]), E = h.filter((w) => m(v, w)?.meta.tradable), j = l(v, { id: x, locationId: b.locationId, name: k, stock: E });
      return j.rpgCatalog ||= E, j;
    }
    function W(v) {
      for (let b of Object.values(v.shops?.byId || {})) {
        let k = v.locations[b.locationId];
        if (!(!k || !b.rpgCatalog || b.restockTick === v.tick)) for (let h of b.rpgCatalog) {
          let x = b.stock[h], E = m(v, h);
          if (!x || !E || x.quantity >= 10) continue;
          let j = E.stackable ? "food" : "wood";
          if (k.resources[j] >= 1) {
            k.resources[j]--, x.quantity++, b.updatedAt = b.restockTick = v.tick, hn().emitEvent(v, { type: "campaign.restock", locationId: k.id, actorIds: [], payload: { text: b.name + "补货 · " + E.name + " ×1", definitionId: h, resource: j } });
            break;
          }
        }
      }
    }
    function H(v, b, k, h) {
      let x = F(v, b, k, h);
      if (!x) throw Error("invalid_rpg_shop");
      let E = {}, j = {};
      for (let w of Object.values(x.stock)) E[w.definitionId] = w.quantity, j[w.definitionId] = w.price;
      return { stock: E, prices: j, currency: x.currency };
    }
    function D(v, b, k, h, x, E) {
      if (!m(v, E)?.meta.tradable || !["buy", "sell"].includes(x) || !Array.isArray(h) || x === "buy" && !h.includes(E)) return false;
      let j = x === "sell" && p(v, b, E)[0];
      if (x === "sell" && !j) return false;
      let w = F(v, b, k, h);
      if (!w) return false;
      let Y = x === "buy" ? { definitionId: E } : { itemId: j.id };
      try {
        return a(v, b, x + "_item", { ...Y, shopId: w.id, quantity: 1 }), true;
      } catch (U) {
        if (U.code === "WORLD_ITEM_OPERATION_REJECTED") return false;
        throw U;
      }
    }
    t.exports = { seedInventory: A, bag: S, change: V, equip: R, joinGear: O, store: H, trade: D, restock: W };
  }), p5 = qe((e, t) => {
    "use strict";
    var { createCultureBeliefFlowDeterministicKernel: r, runDeterministicSimulationTickWithCultureBeliefFlow: i } = sw(), { canonicalizeWorldInPlace: n } = lw();
    function o(l) {
      let a = new Error(`Durable runtime: ${l}`);
      return a.code = `WORLD_RUNTIME_${l}`, a;
    }
    function s(l, a, c = {}, u) {
      let d = r();
      for (let f = 0; f < a; f += 1) {
        n(l);
        let y = i(l, c, d);
        if (!y.kernel || y.kernel.failed !== 0) throw o("SIMULATION_FAILED");
        l.tick % 6 === 0 && l.shops?.byId && f5().restock(l), u && u(l);
      }
    }
    t.exports = { advanceDeterministicBatch: s, runtimeError: o };
  }), uw = qe((e, t) => {
    "use strict";
    var r = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, 1], [-1, -1], [1, -1]], i = (l, a) => Math.atan2(a, l), n = class {
      #r;
      #e;
      #i;
      constructor(l, a, c) {
        if (!Number.isInteger(l) || !Number.isInteger(a) || l < 1 || a < 1 || l * a > 2147483647) throw new RangeError("Invalid grid dimensions");
        if (typeof c != "function") throw new TypeError("Expected a tile predicate");
        this.width = l, this.height = a, this.#r = c, this.#e = new Int32Array(l * a), this.#i = new Int32Array(l * a);
      }
      #t(l, a) {
        return l >= 0 && l < this.width && a >= 0 && a < this.height;
      }
      free(l, a) {
        return l = Math.round(l), a = Math.round(a), this.#t(l, a) && !!this.#r(l, a);
      }
      #n(l, a, c, u) {
        let d = this.width, f = this.#i, y = this.#e, g = u ? (m, T) => (m < u.x || m >= u.endX || T < u.y || T >= u.endY) && this.free(m, T) : (m, T) => this.free(m, T);
        f.fill(-1), f[l] = l, y[0] = l;
        let M = 0, p = 1;
        for (; M < p && M < c; ) {
          let m = y[M++], T = m % d, A = Math.floor(m / d);
          if (a(T, A, m)) return m;
          for (let [S, V] of r) {
            let $ = T + S, N = A + V, O = N * d + $;
            f[O] !== -1 || !this.#t($, N) || !g($, N) || S && V && (!g(T, N) || !g($, A)) || (f[O] = m, y[p++] = O);
          }
        }
        return -1;
      }
      route(l, a, c = 0, u = this.width * this.height) {
        let d = Math.round(l.x), f = Math.round(l.y), { x: y, y: g, w: M = 1, h: p = 1 } = a, m = Math.round(y), T = Math.round(g);
        if (!this.#t(d, f) || !(u > 0) || !Number.isFinite(c) || c < 0 || !Number.isFinite(y) || !Number.isFinite(g) || !c && !this.#t(m, T) || c && (!Number.isInteger(M) || !Number.isInteger(p) || M < 1 || p < 1)) return null;
        let A = f * this.width + d, S = T * this.width + m, V = c ? (O, R) => Math.hypot(Math.max(y - O, 0, O - y - M + 1), Math.max(g - R, 0, R - g - p + 1)) <= c : (O, R, F) => F === S, $ = this.#n(A, V, u);
        if ($ < 0) return null;
        if ($ === A && c && !V(l.x, l.y)) return [{ x: $ % this.width, y: Math.floor($ / this.width) }];
        let N = [];
        for (; $ !== A; $ = this.#i[$]) N.push({ x: $ % this.width, y: Math.floor($ / this.width) });
        return N.reverse();
      }
      connects({ x: l, y: a, w: c = 1, h: u = 1 }) {
        let d = l + c, f = a + u;
        if (![l, a, c, u].every(Number.isInteger) || c < 1 || u < 1 || !this.#t(l, a) || d > this.width || f > this.height) return false;
        let y = /* @__PURE__ */ new Set(), g = (p, m) => {
          this.#t(p, m) && this.free(p, m) && y.add(m * this.width + p);
        };
        for (let p = l; p < d; p++) g(p, a - 1), g(p, f);
        for (let p = a; p < f; p++) g(l - 1, p), g(d, p);
        let M = { x: l, y: a, endX: d, endY: f };
        for (; y.size > 1; ) {
          let p = y.values().next().value;
          if (this.#n(p, (m, T, A) => y.delete(A) && !y.size, 1 / 0, M), y.size && this.#n(p, (m, T, A) => y.has(A), 1 / 0) !== -1) return false;
        }
        return true;
      }
    };
    function o(l, a, c, u, d = i) {
      a.moving = false;
      let f = Math.ceil(Math.max(Math.abs(c), Math.abs(u)));
      if (!f || !Number.isSafeInteger(f)) return false;
      let y = c / f, g = u / f;
      for (let M = 0; M < f; M++) {
        let p = Math.round(a.x), m = Math.round(a.y), T = Math.round(a.x + y), A = Math.round(a.y + g), S = y && l.free(T, m);
        S && (a.x += y);
        let V = g && l.free(Math.round(a.x), A) && l.free(p, A);
        if (V && (a.y += g), !S && !V) break;
        a.moving = true;
      }
      return a.moving && (a.facing = d(c, u)), a.moving;
    }
    function s(l, a, c, u, d = i) {
      a.moving = false;
      let f = a.path?.[0];
      if (!f || !Number.isFinite(c) || !Number.isFinite(u) || u < 0 || c < 0) return false;
      if (!l.free(f.x, f.y)) return a.path = [], false;
      let y = f.x - a.x, g = f.y - a.y, M = Math.hypot(y, g);
      return M <= u * c + 1e-3 ? (a.x = f.x, a.y = f.y, a.path.shift(), a.moving = true) : o(l, a, y / M * u * c, g / M * u * c, d), true;
    }
    t.exports = { GridNavigator: n, walkGrid: o, followGridPath: s };
  }), fw = qe((e, t) => {
    "use strict";
    function r(u) {
      if (!Number.isSafeInteger(u) || u < 0) throw new RangeError("invalid_capacity_count");
    }
    function i(u) {
      if (!Number.isFinite(u) || u < 0) throw new RangeError("invalid_capacity_mass");
    }
    function n(u) {
      r(u.slots), r(u.maxSlots), i(u.mass), i(u.maxMass);
    }
    function o(u) {
      if (r(u.held), !Number.isSafeInteger(u.stackSize) || u.stackSize < 1) throw new RangeError("invalid_stack_size");
      i(u.unitMass);
    }
    function s(u, d) {
      return Math.abs(u - d) <= Math.min(1e-9, Number.EPSILON * 4 * Math.max(u, d));
    }
    function l(u, d = 1) {
      if (r(u), !Number.isSafeInteger(d) || d < 1) throw new RangeError("invalid_stack_size");
      return Math.ceil(u / d);
    }
    function a(u, d) {
      n(u);
      let f = u.slots, y = 0, g = 0;
      for (let A of d) {
        o(A);
        let { held: S, stackSize: V, unitMass: $, delta: N } = A;
        if (!Number.isSafeInteger(N)) throw new RangeError("invalid_capacity_delta");
        if (S + N < 0) return { slots: u.slots, mass: u.mass, reason: "insufficient" };
        r(S + N), f += Math.ceil((S + N) / V) - Math.ceil(S / V), r(f), N < 0 ? g -= $ * N : y += $ * N;
      }
      let M = s(u.mass, g) ? 0 : u.mass - g;
      i(M);
      let p = M + y;
      i(p);
      let m = s(p, u.maxMass) ? u.maxMass : p, T = f > u.maxSlots ? "slots" : m > u.maxMass ? "mass" : null;
      return { slots: f, mass: m, reason: T };
    }
    function c(u, d, f) {
      n(u), o(d), r(f);
      let { held: y, stackSize: g, unitMass: M } = d, p = Math.ceil(y / g), m = u.maxSlots - u.slots;
      function T(V) {
        if (Math.ceil((y + V) / g) - p > m) return false;
        let $ = u.mass + M * V;
        return $ <= u.maxMass || s($, u.maxMass);
      }
      let A = 0, S = Math.min(f, Number.MAX_SAFE_INTEGER - y);
      if (T(S)) return S;
      for (; A < S; ) {
        let V = A + Math.ceil((S - A) / 2);
        T(V) ? A = V : S = V - 1;
      }
      return A;
    }
    t.exports = Object.freeze({ stackSlots: l, previewCapacity: a, acceptedUnits: c });
  }), pw = qe((e, t) => {
    "use strict";
    function r(n, o, s) {
      if (!Number.isFinite(n) || (o ? n <= 0 : n < 0)) throw new RangeError("Invalid " + s);
    }
    function i(n, o, s, l = false) {
      if (r(n, false, "progress"), n > 1) throw new RangeError("Invalid progress");
      if (r(o, false, "duration"), !Array.isArray(s) || typeof l != "boolean") throw new TypeError("Expected workers and a boolean requireLead");
      let a = [], c = 0;
      for (let { seconds: g, energy: M, available: p } of s) {
        r(g, true, "seconds"), r(M, false, "energy"), r(p, false, "available");
        let m = l && !a.length || M === 0 ? o / g : Math.min(o / g, p / M);
        c += m, a.push(m);
      }
      r(c, false, "aggregate rate");
      let u = (g) => ({ progress: n, spent: a.map(() => 0), remainingSeconds: n === 1 ? 0 : null, blocked: g });
      if (n === 1 || !o) return u(false);
      if (!c) return u(true);
      if (c > 1 - n) {
        let g = 1 - n, M = a.map((p, m) => m);
        for (; M.length; ) {
          let p = M.reduce((A, S) => A + 1 / s[S].seconds, 0);
          r(p, true, "completion rate");
          let m = g / p, T = [];
          for (let A of M) a[A] < m / s[A].seconds ? g -= a[A] : T.push(A);
          if (M.length === T.length) {
            for (let A of T) a[A] = m / s[A].seconds;
            break;
          }
          M = T;
        }
      }
      let d = (g, M) => g * s[M].energy;
      if (l && d(a[0], 0) > s[0].available + 1e-6) return u(true);
      let f = c >= 1 - n ? 1 : n + c, y = (1 - f) * o / c;
      return { progress: f, spent: a.map((g, M) => Math.min(s[M].available, d(g, M))), remainingSeconds: Number.isFinite(y) ? y : null, blocked: false };
    }
    t.exports = { planWorkStep: i };
  }), hw = qe((e, t) => {
    "use strict";
    function r(a) {
      if (!Number.isSafeInteger(a) || a < 0) throw new RangeError("invalid_origin_limit");
    }
    function i(a) {
      if (!Array.isArray(a)) throw new TypeError("Expected an array of names");
      let c = new Set(a);
      for (let u of c) if (typeof u != "string") throw new TypeError("Expected string names");
      return c;
    }
    function n(a) {
      return a !== null && typeof a == "object" && !Array.isArray(a);
    }
    function o(a, c) {
      return n(a) && Object.hasOwn(a, c) ? a[c] : void 0;
    }
    function s(a, c, u, d) {
      r(u), r(d);
      let f = u;
      return { values: Object.fromEntries(Array.from(i(c), (y) => {
        let g = o(a, y), M = Number.isSafeInteger(g) && g > 0 ? Math.min(g, f, d) : 0;
        return f -= M, [y, M];
      })), remaining: f };
    }
    function l(a, c, u) {
      if (r(u), !Array.isArray(a)) throw new TypeError("Expected an array of origins");
      let d = new Map(Array.from(i(c), (y) => [y, 0n])), f = /* @__PURE__ */ new Map();
      for (let y of a) {
        let g = o(y, "skills");
        if (n(g)) for (let [p, m] of Object.entries(g)) d.has(p) && Number.isSafeInteger(m) && d.set(p, d.get(p) + BigInt(m));
        let M = o(y, "factors");
        if (n(M)) for (let [p, m] of Object.entries(M)) {
          if (!Number.isFinite(m) || m <= 0) continue;
          let T = (f.get(p) ?? 1) * m;
          if (!Number.isFinite(T) || T === 0) throw new RangeError("invalid_origin_product");
          f.set(p, T);
        }
      }
      return { skills: Object.fromEntries(Array.from(d, ([y, g]) => [y, Math.max(0, Math.min(u, Number(g)))])), factors: Object.fromEntries(f) };
    }
    t.exports = Object.freeze({ allocatePoints: s, composeOrigins: l });
  }), mw = qe((e, t) => {
    "use strict";
    t.exports = Object.freeze({ ...uw(), ...fw(), ...pw(), ...hw() });
  }), yw = qe((e, t) => {
    "use strict";
    var { ensureSimulationState: r } = yp(), { trimGlobalMemories: i, rebuildMemoryIndexes: n } = Ys(), { trimInformationItems: o, rebuildInformationIndexes: s } = es(), l = { history: { maxEventsPerEntity: 20, maxTimelineEvents: 120 }, memory: { maxGlobalMemories: 128, maxMemoriesPerOwner: 14 }, information: { maxInformationItems: 96, maxKnownItemsPerOwner: 16 }, retention: { maxCausalityRecords: 128, maxTerminalGoalsPerEntity: 12 }, opportunity: { maxTerminalOpportunities: 24 }, contract: { maxTerminalContracts: 24 }, process: { maxProcesses: 80, maxInactiveProcesses: 16, staleAfterTicks: 24 }, conflict: { maxResolvedConflicts: 24 }, infoFlow: { eventLimit: 64 }, cultureBeliefFlow: { eventLimit: 64 } };
    function a(f, y) {
      return Number.isSafeInteger(f) && f >= 0 ? Math.min(f, y) : y;
    }
    function c(f) {
      let y = r(f), g = y.options ||= {};
      g.autoNovel = false, g.maxWorldMemory = a(g.maxWorldMemory, 128);
      for (let [M, p] of Object.entries(l)) {
        let m = g[M] = { ...g[M] };
        for (let [T, A] of Object.entries(p)) m[T] = a(m[T], A);
      }
      return g.process.preserveActive = true, g.process.memoryLimit = 256, g.information.maxConsumedMemoryIds = 256, g.memory.maxConsumedWorldMemoryIds = 256, f;
    }
    function u(f, y) {
      Array.isArray(f) && f.length > y && f.splice(0, f.length - y);
    }
    function d(f) {
      let y = f.simulation?.options;
      if (!y) return f;
      u(f.kernel?.history, 4), u(f.simulation.reports, 8), u(f.consistency?.reports, 8), u(f.economy?.transactions, 48);
      for (let g of Object.values(f.economy?.markets || {})) for (let M of Object.values(g.resources || {})) u(M.history, 16);
      for (let g of Object.values(f.economy?.industries || {})) u(g.memory, 16);
      for (let [g, M] of Object.entries(f.desires?.byEntity || {})) if (u(M.memory, 16), M.generatedGoalIds?.length) {
        let p = new Set((f.entities[g]?.goals || []).map((m) => m.id));
        M.generatedGoalIds = M.generatedGoalIds.filter((m) => p.has(m));
      }
      for (let g of Object.values(f.cities?.byId || {})) u(g.memory, 24);
      return f.memories && y.memory && (i(f, y.memory.maxGlobalMemories, y.memory.maxMemoriesPerOwner), n(f)), f.information && y.information && (o(f, y.information.maxInformationItems), s(f)), f;
    }
    t.exports = { prepare: c, maintain: d };
  }), bw = qe((e, t) => {
    "use strict";
    var r = hn(), i = td().api, { createPlayerCharacter: n } = Zs(), { grantItem: o, getOwnerItems: s } = Xc(), { MAX_STACK: l, MAX_WORLD_ITEMS: a, MAX_OWNER_ITEMS: c } = go(), u = f5(), d = yw(), { advanceDeterministicBatch: f } = p5(), y = (F) => typeof F == "string" && /^[\w.:-]{1,80}$/.test(F) && !(F in Object.prototype), g = (F) => y(F) && !["_consumedSet", "_seenSet", "_cacheSet"].includes(F), M = (F, W) => F.entities[F.players.byId[W].activeEntityId], p = (F) => F.meta.rpg;
    function m(F, W, H) {
      if (!W || F.entities[W.id] !== W) throw Error("missing_player");
      if (W.meta.manualControl = true, W.meta.rpg ||= { version: 1, field: H || { quests: {}, flags: {} }, flags: {}, party: [], combos: [], sequence: 0, resolved: 0 }, p(W).version !== 1) throw Error("unsupported_campaign");
      return d.prepare(F), p(W);
    }
    function T(F, W) {
      let H = r.createWorld({ id: F.id, seed: F.seed });
      for (let b of F.places) r.registerLocation(H, b);
      for (let [b, k] of F.links) r.connectLocations(H, b, k);
      for (let b of F.people) r.registerEntity(H, { ...b, resources: { ...b.resources }, meta: { ...b.meta, role: b.role, anchor: b.anchor } });
      let D = n(H, F.player, { name: F.name, locationId: W.map, resources: { currency: W.gold } }), v = m(H, D, W.field);
      v.flags = W.flags, v.combos = W.combos, u.seedInventory(H, D, F.items, W.inventory, W.party);
      for (let [b, k] of Object.entries(F.colonies || {})) {
        for (let h of k.residents || []) Object.hasOwn(H.entities, h) && (H.entities[h].meta.manualControl = true);
        i.install(H, b, k);
      }
      return H;
    }
    function A(F, W, H, D, v) {
      let b = [W.id];
      v && Object.hasOwn(F.entities, v) && b.push(v), r.emitEvent(F, { type: H, actorIds: b, locationId: W.locationId, payload: D });
    }
    function S(F, W) {
      let H = p(M(F, W));
      f(F, 1);
      let D = M(F, W);
      return D.meta.rpg = H, d.maintain(F), D;
    }
    function V(F, W, H = 1) {
      if (!y(W) || !Number.isSafeInteger(H) || H < 1) throw Error("invalid_objective");
      let D = p(F).field.quests;
      return Object.hasOwn(D, W) || (D[W] = { goal: H, count: 0, paid: false }), D[W];
    }
    function $(F, W, H = 1) {
      if (!Number.isSafeInteger(H) || H < 0) throw Error("invalid_progress");
      let D = V(F, W);
      return D.paid || (D.count = Math.min(D.goal, D.count + H)), D;
    }
    function N(F) {
      let W = p(F);
      if (W.sequence !== W.resolved) throw Error("encounter_in_progress");
      if (!Number.isSafeInteger(W.sequence + 1)) throw Error("invalid_encounter");
      return ++W.sequence;
    }
    function O(F, W) {
      let H = p(F);
      return W !== H.sequence || W <= H.resolved ? false : (H.resolved = W, true);
    }
    function R(F, W, H) {
      if (F.entities[W.id] !== W || W.status !== "alive") return null;
      let D = p(W), v = H.quest, b = y(v) && Object.hasOwn(D.field.quests, v) ? D.field.quests[v] : null;
      if ((v !== void 0 ? !b || b.paid || b.count !== b.goal : !Number.isSafeInteger(H.ticket) || H.ticket !== D.sequence || H.ticket <= D.resolved) || v !== void 0 && H.ticket !== void 0) return null;
      let k = H.growth;
      if (k !== void 0) {
        if (v !== void 0 || !Array.isArray(k) || k.length !== D.party.length) return null;
        for (let [B, _] of k.entries()) if (!_ || _.id !== D.party[B].id || !Number.isSafeInteger(_.level) || _.level < D.party[B].level || ![_.exp, _.hp, _.mp].every((Q) => Number.isSafeInteger(Q) && Q >= 0) || !Array.isArray(_.skills) || !_.skills.every((Q) => typeof Q == "string")) return null;
      }
      let h = { ...H.resources || {} }, x = F.locations[W.locationId];
      for (let B of [H.fromLocation, H.toLocation]) if (B !== void 0 && (!B || typeof B != "object" || Array.isArray(B))) return null;
      let E = Object.entries(H.fromLocation || {}), j = Object.entries(H.toLocation || {});
      for (let [B, _] of E) {
        let Q = x?.resources?.[B];
        if (!g(B) || Object.hasOwn(h, B) || !Number.isSafeInteger(_) || _ <= 0 || !Number.isFinite(Q) || Q < _) return null;
        h[B] = _;
      }
      for (let [B, _] of j) {
        if (!x?.resources || !g(B) || Object.hasOwn(h, B) || !Number.isSafeInteger(_) || _ <= 0) return null;
        let Q = x.resources[B] ?? 0;
        if (!Number.isFinite(Q) || Q < 0 || Q + _ > Number.MAX_SAFE_INTEGER) return null;
        h[B] = -_;
      }
      if (Object.entries(H.flags || {}).some(([B, _]) => !y(B) || typeof _ != "boolean")) return null;
      for (let [B, _] of Object.entries(h)) {
        let Q = (W.resources[B] ?? 0) + _;
        if (!g(B) || !Number.isSafeInteger(_) || !Number.isSafeInteger(Q) || Q < 0) return null;
      }
      let w = Object.entries(H.items || {}), Y = a - Object.keys(F.items?.instances || {}).length, U = w.length ? s(F, "entity", W.id) : [];
      Y = Math.min(Y, c - U.length);
      for (let [B, _] of w) {
        let Q = y(B) && F.items?.definitions?.[B];
        if (!Q || !Number.isSafeInteger(_) || _ < 1 || _ > l) return null;
        let K = U.filter((Z) => !Z.equipped && Z.definitionId === B).reduce((Z, P) => Z + P.quantity, 0);
        if (K + _ > l) return null;
        Y -= Q.stackable ? +!K : _;
      }
      if (w.length && Y < 0) return null;
      let q = [];
      for (let [B, _] of w) {
        let Q = F.items.definitions[B].stackable;
        for (let K = 0; K < (Q ? 1 : _); K++) q.push(o(F, "entity", W.id, B, Q ? _ : 1).id);
      }
      for (let [B, _] of E) x.resources[B] -= _;
      for (let [B, _] of j) x.resources[B] = (x.resources[B] ?? 0) + _;
      for (let [B, _] of Object.entries(h)) W.resources[B] = (W.resources[B] ?? 0) + _;
      if (k) for (let [B, { level: _, exp: Q, hp: K, mp: Z, skills: P }] of k.entries()) Object.assign(D.party[B], { level: _, exp: Q, hp: K, mp: Z, skills: [...P] });
      return b ? b.paid = true : D.resolved = H.ticket, H.flags && Object.assign(D.field.flags, H.flags), A(F, W, b ? "campaign.claim" : "campaign.battle", { quest: v || null, ticket: H.ticket || null, rewards: h, items: H.items || {}, text: H.text || "" }), { granted: q };
    }
    t.exports = { attach: m, create: T, heroOf: M, record: A, advance: S, move: r.moveEntity, objective: V, progress: $, begin: N, cancel: O, settle: R, inventory: u, colony: i };
  }), gw = qe((e, t) => {
    "use strict";
    var { executePlayerCommand: r } = Bv(), { playerStateView: i } = Vv(), { advanceDeterministicBatch: n } = p5();
    function o(a) {
      n(a, 1);
    }
    function s(a, c, u) {
      return r(a, c, u, { publicPlayer: true });
    }
    function l(a, c, u) {
      let d = a.commands?.byId;
      if (!d || !Object.hasOwn(d, u) || d[u].playerId !== c) return null;
      let { status: f, result: y, updatedAt: g } = d[u];
      return JSON.parse(JSON.stringify({ id: u, status: f, result: y, updatedAt: g }));
    }
    t.exports = { fieldTools: mw(), advance: o, submit: s, view: i, result: l, campaign: bw() };
  }), Wu = Ov(gw(), 1);
