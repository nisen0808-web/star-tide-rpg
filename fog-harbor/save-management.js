// A shared GitHub Pages origin can hold unrelated games and editor drafts.
const resetKey = "fogport.reset.generation";
function isHarborSave(key) {
  return /^fogport\.(city|field|free)\.v\d+:\d+$/.test(key)
    || /^fogharbor\.pair\.v\d+\.[0-9a-f]{24}(?:\.info|:\d+)$/.test(key)
    || key === "fogport.survival.best" || /^fogport\.trial\.v\d+\.(dusk|echo)$/.test(key);
}
function listHarborSaves() {
  return Object.keys(localStorage).filter(isHarborSave).sort().map(key => [key, localStorage.getItem(key)]);
}
function readGeneration() {
  try { return localStorage.getItem(resetKey) } catch { return null }
}
let generation = readGeneration();
function harborSavesStale() {
  return generation !== readGeneration();
}
function presentSaveManager() {
  const panel = document.createElement("dialog");
  panel.className = "fhSaveDialog";
  panel.setAttribute("aria-labelledby","saveTitle");
  document.body.append(panel);
  let erased = null;
  const close = () => panel.close();
  panel.addEventListener("close", () => { erased = null; panel.remove(); }, {once:true});
  function render(title, body, label, act, cancel = "返回") {
    panel.innerHTML = '<small>雾港　/　本机存档</small><h2 id="saveTitle"></h2><p></p><footer><button type="button" class="btn" autofocus></button></footer>';
    panel.querySelector("h2").textContent = title;
    panel.querySelector("p").textContent = body;
    const back = panel.querySelector("button");
    back.textContent = cancel;
    back.onclick = close;
    if (act) {
      const button = document.createElement("button");
      button.className = "btn fhConfirmSave";
      button.textContent = label;
      button.onclick = act;
      panel.querySelector("footer").append(button);
    }
    if (!panel.open) panel.showModal();
    back.focus();
  }
  const problem = () => render("请检查存档","浏览器限制了存储，或其他窗口更新了进度。请关闭其他游戏页面，刷新后再检查。");
  function refreshMenu() {
    Ui?.destroy(); Ui = null; Qo();
  }
  function restore() {
    try {
      if (!erased || harborSavesStale() || listHarborSaves().length || co()) return problem();
      for (const [key,value] of erased) localStorage.setItem(key,value);
      erased = null;
      refreshMenu();
      close();
    } catch { problem() }
  }
  function clear() {
    try {
      if (co() || Dc() || ne || harborSavesStale() || !Ui) return problem();
      const records = listHarborSaves();
      const marker = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
      localStorage.setItem(resetKey, marker);
      generation = marker;
      erased = records;
      for (const [key] of records) localStorage.removeItem(key);
      for (const key of Object.keys(lp)) if (isHarborSave(key)) delete lp[key];
      if (listHarborSaves().length) return problem();
      refreshMenu();
      render("存档已清空","可以重新开始了。关闭此窗口后将无法撤销。","撤销清空",restore,"返回主菜单");
    } catch { problem() }
  }
  try {
    if (co() || Dc()) return render("请先结束云端托管","回到首页，选择「继续游戏」取回存档，或解除本机托管后再清理。");
    if (!listHarborSaves().length) return render("暂无存档","此浏览器中没有《雾港》存档或挑战纪录。");
    render("清空所有旧存档？","将清除本浏览器的《雾港》自动档、手动档、升级备份、联机进度和最高分。请先关闭其他雾港页面。其他游戏和地图编辑草稿会保留。","确认清空",clear,"取消");
  } catch { problem() }
}
window.addEventListener("storage", event => {
  if (event.key !== resetKey || !harborSavesStale()) return;
  // Drop stale in-memory sessions, including local co-op and background watch.
  Yi = true;
  location.reload();
});
window.addEventListener("pageshow", () => {
  if (harborSavesStale()) { Yi = true; location.reload() }
});
