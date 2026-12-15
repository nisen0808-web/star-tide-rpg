# 潮汐引擎 · Tide Engine

**一套支持动态世界的浏览器 2D RPG 引擎。** 潮汐引擎用 TypeScript 和 Canvas 处理地图、输入、剧情与战斗。[Phyrex World Engine](https://github.com/nisen0808-web/Phyrex/tree/8e504905e2f9e9bd1d1b61c6a5828c1ef5fe816e/world-engine) 推进世界时间，模拟居民和经济，处理角色行动、交易和装备。两者通过同一套玩家接口协作。

玩家在岔路口选择走山道，你可以用 `api.battle()` 触发一场回合制战斗。选择走水路，就用 `api.action()` 运行你编写的限时渡河挑战。两条路线可以写在同一段事件脚本里，引擎负责场景切换和输入处理，脚本拿到结果后继续剧情。

[快速开始](#快速开始) · [运行动态世界](#运行动态世界) · [世界接口与联机](docs/WORLD.md) · [引擎接口](docs/ENGINE.md) · [实时挑战示例](#写一段实时挑战) · [独立接入 TideField](#独立接入-tidefield) · [试玩《雾港》](https://nisen0808-web.github.io/star-tide-rpg/fog-harbor/) · [许可](#许可)

| 开发目标 | 从哪里开始 |
| --- | --- |
| 从头做一款 RPG | 从 [`GameDef`](docs/ENGINE.md#gamedef) 定义角色、地图、战斗规则和开场剧情，复用 [`src/engine/`](src/engine/) |
| 让世界在玩家停留时继续变化 | 通过 [`WorldSession`](src/engine/world-session.ts) 提交行动，在 [`projectLocation`](src/engine/world-map.ts) 中将居民和相邻地点映射为地图事件 |
| 给已有游戏增加委托、交易或装备强化 | 单独引入 [`TideField`](src/engine/field.ts)，保留自己的渲染、输入和战斗逻辑 |

## 快速开始

建议使用 Node.js 22 和 npm。在终端运行以下命令，打开 Vite 显示的本地地址。

```bash
git clone https://github.com/nisen0808-web/star-tide-rpg.git
cd star-tide-rpg
npm ci
npm run dev
```

默认入口 [`src/main.ts`](src/main.ts) 会加载[本地示例《星潮遗歌》](#本地开发示例)。想先试着改一处，可以打开 [`src/game/index.ts`](src/game/index.ts)，修改 `title`，保存后查看标题画面。开始自己的项目时，给 `saveKey` 换一个独立的值，避免同一域名下的游戏共用存档。

## 运行动态世界

完成上面的克隆和依赖安装后，在仓库根目录运行以下命令。只使用单机 RPG 功能时可以跳过这一步。

```bash
git submodule update --init vendor/Phyrex
npm run build:living
```

用电脑浏览器打开 `dist-living/index.html`，即可离线进入 **《雾帆港 · 守灯人》**。在港口工作、买外衣、去棕榈湾采草，再到回声洞挑战星帷鳐。点亮航灯后，重新打开页面，检查背包里的罗盘和岛上居民的变化。

按 **E** 推进委托，**1–6** 打开常用功能，**WASD** 或点击地面移动。试炼中长按 **J** 连击、**K** 释放潮涌，白圈收拢时按空格闪避。

同一页面也可以连接已运行的世界服务。[接入说明](docs/WORLD.md) 包含服务配置、指令恢复、测试方法和本地存档的适用范围。

## 引擎模块

| 模块 | 功能 | 源码 |
| --- | --- | --- |
| 场景与输入 | 管理场景栈、转场和镜头演出，支持键盘和触屏。画面按 1280 × 720 的逻辑尺寸绘制 | [game.ts](src/engine/game.ts) · [input.ts](src/engine/input.ts) |
| 地图与剧情 | 用字符网格搭建地图，为 NPC、宝箱和传送点设置触发条件。用 `async/await` 编排对话、选择和分镜 | [map.ts](src/engine/map.ts) · [script.ts](src/engine/script.ts) |
| 回合制战斗 | 全队下达指令后结算，支持属性克制、状态变化、合体技和首领狂暴 | [battle.ts](src/engine/battle.ts) |
| 实时场景 | `api.action()` 按固定时间步长运行，自定义判定与绘制。默认 60 Hz，支持 30–240 Hz，窗口失焦时暂停 | [action.ts](src/engine/action.ts) |
| 队伍与存档 | 管理成员成长、背包和装备。三个存档位保存在当前浏览器的 `localStorage` 中 | [state.ts](src/engine/state.ts) · [menu.ts](src/engine/menu.ts) |
| 委托与养成 | 记录任务进度和分支选择，处理奖励、交易、伙伴出战与装备强化 | [field.ts](src/engine/field.ts) |
| 动态世界 | 读取角色、居民、资源和商店，提交行动，查询回执。支持浏览器本地模拟与远程世界 | [world-types.ts](src/engine/world-types.ts) · [world-session.ts](src/engine/world-session.ts) · [world-http.ts](src/engine/world-http.ts) |
| 美术与声音 | 通过 `ArtProvider` 绘制地图、角色、立绘和分镜，用 Web Audio 合成配乐和音效 | [types.ts](src/engine/types.ts) · [audio.ts](src/engine/audio.ts) |

### 接入自己的游戏

[`src/engine/index.ts`](src/engine/index.ts) 统一导出引擎接口。把游戏数据、地图、绘制方法和开场脚本组织成一份 `GameDef`，传给 `Game`。下面是最小启动流程，沿用仓库的 `#stage` 容器和示例数据。

```ts
import { Game, TitleScene } from './engine';
import { game } from './game';
import { assetsReady } from './game/art/images';

const app = new Game(game, document.getElementById('stage')!);
void assetsReady.then(() => {
  app.reset(new TitleScene(app));
  app.start();
});
```

接入自己的内容时，替换 `game` 和素材加载逻辑。需要触屏按键时，保留 [`src/main.ts`](src/main.ts) 中的 `#pad` 绑定。角色与技能见[数据表](src/game/data.ts)，地图事件见[脚本示例](src/game/maps.ts)，图片规格见[美术接入指南](ASSETS.md)。

### 写一段实时挑战

下面是一场三秒钟的开锁挑战。白色指针经过绿色区域时按空格，成功后剧情会记住门已打开。把代码放进地图事件的 `async script(api)` 函数体即可试用。

```ts
if (api.flag('gateOpen')) return api.say('门已经开了。');
await api.say('指针进入绿色区域时，按下空格。');

let x = 340;
const result = await api.action<'win' | 'lose'>(() => ({
  step(dt, keys) {
    if (keys.pressed('dodge')) return x >= 580 && x <= 700 ? 'win' : 'lose';
    x += 200 * dt;
    if (x >= 940) return 'lose';
    return undefined;
  },
  draw(ctx) {
    ctx.fillStyle = '#102033';
    ctx.fillRect(0, 0, 1280, 720);
    ctx.fillStyle = '#496079';
    ctx.fillRect(340, 348, 600, 24);
    ctx.fillStyle = '#43d69a';
    ctx.fillRect(580, 348, 120, 24);
    ctx.fillStyle = '#fff';
    ctx.fillRect(x - 3, 334, 6, 52);
  },
}));

if (result === 'aborted' || result === 'escape') return;
if (result === 'win') api.setFlag('gateOpen');
await api.say(result === 'win' ? '锁开了。' : '再试一次吧。');
```

`step` 负责更新状态和返回结果，`draw` 只负责绘制。用 [`when(state)`](docs/ENGINE.md#事件-entitydef) 中的 `state.flag('gateOpen')` 就能切换门的外观或通行条件。回合战斗则通过 [`api.battle()`](docs/ENGINE.md#剧情脚本-scriptapi) 启动。

## 独立接入 TideField

已有 Canvas 游戏也可以直接使用委托和养成规则。运行 `npm run build:field` 生成 `dist-field/tide-field.js`。把下面的 HTML 保存到仓库根目录，用浏览器打开，就能看到一份委托从接取到领奖的结果。

```html
<!doctype html>
<meta charset="utf-8">
<output id="reward"></output>
<script src="./dist-field/tide-field.js"></script>
<script>
  const F = TideField;
  let state = F.restore();
  state = F.accept(state, 'pearls', 2).state;
  state = F.progress(state, 'pearls', 2).state;
  const reward = F.claim(state, 'pearls', { coins: 30 });
  if (reward.ok) state = reward.state;
  const again = F.claim(state, 'pearls', { coins: 30 });
  document.getElementById('reward').textContent =
    `余额 ${state.coins}，重复领取${again.ok ? '成功' : '失败'}`;
</script>
```

页面应显示 **余额 30，重复领取失败**。每次变更都会返回 `{ ok, state, reason }`。游戏负责保存新状态、绘制界面和应用装备属性。读档时，把解析后的数据交给 `TideField.restore(data)`。详见[存档与奖励](docs/ENGINE.md#存档与奖励)。

**实际接入案例** · [在线体验《逆鳞岛》的猎人营地](https://nisen0808-web.github.io/IslandHunt-Five/) · [查看委托配置](https://github.com/nisen0808-web/IslandHunt-Five/blob/main/expedition.js)

登岛后按 **C** 打开营地。这个项目只接入了 TideField，地图和实时战斗由游戏自己实现。

## 构建与测试

| 命令 | 用途 |
| --- | --- |
| `npm run build` | 类型检查并打包为单个 `dist/index.html`，可离线打开 |
| `npm run build:multi` | 分开打包代码与素材，将 `dist-multi/` 部署到静态服务器 |
| `npm run build:field` | 构建可独立加载的 TideField 脚本 |
| `npm run build:living` | 构建带世界模拟的单文件示例，需要先初始化 Phyrex 子模块 |
| `npm run test:world` | 检查两端世界状态一致性、指令恢复和真实 HTTP 接口 |
| `npm run test:living` | 运行离线与联机浏览器测试，需要 [Playwright 和 Chromium](docs/WORLD.md#自动测试) |
| `npm run test:core` | 检查类型、实时动作、委托、存档和独立脚本的一致性 |
| `npm run assets:check` | 按[素材清单](assets.manifest.json)检查 `src/assets/` 中的图片 |

完整接口和浏览器测试说明见[引擎文档](docs/ENGINE.md)。参与开发前可先看[项目约定](AGENTS.md)。

## 附赠示例

**[在线游玩《雾港》](https://nisen0808-web.github.io/star-tide-rpg/fog-harbor/)** · 电脑和手机浏览器均可直接打开，无需下载。

《雾港》是一款由潮汐引擎驱动的城市生存游戏。你在一间陌生的屋子里醒来，搜集物资，选择住处，建造储物柜。外出探索时，留守的居民会继续在基地工作。

主选单第四项「港区挑战」提供两种独立挑战。主选单的「存档管理」可清空当前浏览器中的《雾港》进度和纪录。云端值守期间请先取回存档。清空后可在当前提示框内撤销。

[《雾港》维护代码、构建和试玩测试](fog-harbor/README.md) · [查看《雾港》生存手册](https://nisen0808-web.github.io/star-tide-rpg/fog-harbor/#guide)

## 本地开发示例

[直接游玩《星潮遗歌》第一章](https://nisen0808-web.github.io/star-tide-rpg/) · 浏览器打开即可开始，无需下载或登录。存档保存在当前浏览器中。

**《星潮遗歌》第一章「早到的星潮」** 是本地开发时默认启动的原创中文科幻 RPG。游戏内容集中在 [`src/game/`](src/game/)，可作为开发参考。示例使用 Canvas 绘制占位美术，按[素材规格](ASSETS.md)放入图片并重新构建即可替换。

<details>
<summary>展开查看示例内容、操作和「逐浪采晶」支线</summary>

第一章包含 3 张地图、3 名可用角色、15 个技能、4 个共鸣技、7 种敌人、18 种道具与装备，以及 8 首曲子和 20 多种音效。

| 操作 | 按键 |
| --- | --- |
| 移动或选择 | 方向键或 WASD |
| 确认、调查或对话 | Z、Enter、空格，或点击画面 |
| 取消或打开菜单 | X、Esc，或鼠标右键 |
| 加快对话与战斗 | 按住确认键 |
| 触屏操作 | 使用画面下方的虚拟按键 |

开场结束后，向上走 3 格，再向右走 5 格，面对珠婆婆按 Enter 接取「逐浪采晶」。用左右键换道，空格或 X 跳浪，20 秒内至少收集 8 颗潮晶，撞上红浪 3 次会提前结束。按 Esc 暂停，暂停后按 Enter 继续或按 X 撤离。

首次通过可获得 30 潮币和潮晶印，之后可以重复练习。查看 [`surf.ts`](src/game/surf.ts) 了解如何从对话启动实时挑战、返回地图并发放一次性奖励。

</details>

## 许可

本仓库自有代码采用 [MIT 许可](LICENSE)。`vendor/Phyrex` 引用独立维护的上游仓库，相关代码适用上游的许可条款。
