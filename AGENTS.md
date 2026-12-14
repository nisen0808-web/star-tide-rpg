# 交接说明（给接手的开发者或 AI）

这个仓库是一套 2D 日式 RPG 引擎（`src/engine/`）和一款用它做的原创游戏《星潮遗歌》第一章（`src/game/`）。**引擎与玩法已经完整可玩，缺的是正式美术**：现在画面上的所有图形都是代码绘制的占位版本。

## 现在的状态

| 部分 | 状态 |
| --- | --- |
| 引擎（地图、事件脚本、对话、战斗、菜单、商店、存档、音频） | 完成，已从开场自动跑通到结局 |
| 游戏内容（3 张地图、3 名角色、7 种敌人、第一章全部剧情） | 完成 |
| 音乐与音效 | 完成（WebAudio 合成，原创旋律） |
| 美术 | **占位**，等待图片素材替换 |

## 你最可能要做的事：补美术

1. 读 `assets.manifest.json`。每条是一张图：`key`（即文件路径，不含扩展名）、`width`/`height`、`transparent`、`composition`（构图要求）、`prompt`（英文提示词）、`tier`（1 最优先）。顶层的 `style` 要加在每条 `prompt` 前面。
2. 生成图片，按 `key` 存到 `src/assets/` 下，例如 `src/assets/portrait/lan_normal.png`。
3. 运行 `npm run assets:check`，它会报告缺失、宽高比不对、缺透明通道、文件名不在清单里的情况。
4. 运行 `npm run build`，打开 `dist/index.html` 看效果。

不需要改任何代码：`src/game/art/images.ts` 会在构建时扫描 `src/assets/`，有图片的用图片，没有的退回占位绘制。

**构图要求是硬约束**，不是建议。立绘的头部位置决定了头像裁切；敌人要面朝右、脚底贴底边；战斗背景的地平线位置决定了角色是否站在地面上。具体数值都在清单的 `composition` 字段里。

**角色是原创设定**，请按清单里的描述生成，不要生成现成作品里的人物或标志。

素材很多时单文件会很大，改用 `npm run build:multi`，产物在 `dist-multi/`，图片是独立文件，需要放到静态服务器上访问。

## 命令

```bash
npm install
npm run dev            # 本地开发
npm run typecheck      # 只做类型检查
npm run build          # 类型检查 + 单文件打包 → dist/index.html
npm run build:multi    # 多文件打包 → dist-multi/
npm run assets:check   # 素材自检
npm run test:smoke     # 冒烟测试（需要先装 playwright，见 tests/smoke.mjs 开头）
```

## 改内容时去哪里

| 想改的东西 | 文件 |
| --- | --- |
| 角色、技能、合体技配方、道具、敌人数值、音乐 | `src/game/data.ts` |
| 地图、NPC、宝箱、剧情 | `src/game/maps.ts` |
| 游戏用语（货币名、属性名等）、初始队伍 | `src/game/index.ts` |
| 占位美术的画法 | `src/game/art/` |
| 引擎行为 | `src/engine/`，接口说明见 `docs/ENGINE.md` |

## 约定

- 引擎目录里不出现任何具体游戏的名词、角色或数值；这些都从 `GameDef` 注入。
- 画面逻辑分辨率固定为 1280×720，一格 48 像素；所有坐标都按这个写，引擎负责缩放到实际屏幕。
- 剧情脚本是 async 函数，用 `await api.xxx()` 顺序书写；需要记住的进度用 `api.setFlag()`，事件用 `when` 读取开关决定是否出现。
- 存档是 `GameState` 的 JSON。给 `GameState` 加字段时要给默认值，旧存档才能继续读。
- 改完跑一遍 `npm run build`，类型检查通过才算数。

## 调试

浏览器控制台里有两个全局对象：

- `__game`：引擎实例。`__game.state` 是存档数据，`__game.timeScale = 4` 可以整体加速，`__game.scenes[0].load('cave', 19, 27)` 可以直接跳地图。
- `__assets()`：返回已成功加载的图片素材列表。
