# 星潮遗歌 · 潮汐引擎（Tide Engine）

一套用 TypeScript + Vite 写的 2D 日式 RPG 引擎，以及在它上面做的原创中文科幻 RPG《星潮遗歌》第一章「早到的星潮」。

世界观、角色、剧情、音乐全部原创。自带的美术是 Canvas 代码绘制的占位版本，正式素材通过 `src/assets/` 放图片替换（见 `ASSETS.md`）；音乐和音效由 WebAudio 实时合成。

> 接手开发或补美术，先读 `AGENTS.md`；引擎接口见 `docs/ENGINE.md`；素材规格见 `ASSETS.md` 和 `assets.manifest.json`。

## 新增实时挑战和委托

在汐栖镇南码头东侧找珠婆婆，可以接「逐浪采晶」。新游戏开场结束后，向上走三格，再往右五格，面对她按 Enter。20 秒内至少采集 8 颗潮晶，碰到三次红浪会提前结束。键盘左右换道，空格或 X 跳浪，Esc 暂停。暂停时按 Enter 继续，按 X 撤离。第一次通过获得 30 潮币和潮晶印，再次参加可以练习。原有地图路线、队伍和回合制剧情不变。

新增的 `api.action()` 可以在事件中插入实时环节。任务、互斥选择、领取、交易、同伴与装备强化由 `TideField` 处理。接入方式见 [引擎文档](docs/ENGINE.md#实时动作与委托)。

## 运行

```bash
npm install
npm run dev      # 本地开发，热更新
npm run build          # 类型检查 + 打包，产物是单个 dist/index.html，双击即可游玩
npm run build:multi    # 多文件打包（素材很多时用），产物在 dist-multi/
npm run test:core      # 类型检查、动作控制、委托、存档、独立脚本一致性
npm run build:field    # 生成 dist-field/tide-field.js，供其他 Canvas 项目使用
npm run assets:check   # 对照清单检查 src/assets/ 里的图片
```

## 操作

| 动作 | 按键 |
| --- | --- |
| 移动 / 选择 | 方向键 或 W A S D |
| 确认 / 调查 / 对话 | Z、回车、空格，或点击画面 |
| 取消 / 打开菜单 | X、Esc，或鼠标右键 |
| 加快对话与战斗 | 按住确认键 |
| 触屏 | 画面下方的虚拟按键 |

## 目录

```
src/
  engine/          潮汐引擎：不含任何具体游戏内容
    game.ts        主循环、场景栈、计时器与补间、淡入淡出
    input.ts       键盘 + 触屏输入，带长按连发
    audio.ts       WebAudio 合成器：记谱播放音乐、程序化音效
    state.ts       队伍、数值成长、背包、存读档
    ui.ts          中文排版、窗口、列表控件、对话框、选项
    map.ts         地图场景：格子移动、队伍跟随、事件触发、遇敌、镜头、洞窟光圈
    script.ts      事件脚本接口（剧情用 async/await 书写）
    battle.ts      回合制战斗：属性克制、状态、共鸣技、首领狂暴
    fx.ts          战斗粒子特效
    menu.ts        主菜单：状态 / 物品 / 技能 / 装备 / 共鸣手册 / 记录
    shop.ts        商店
    scenes.ts      标题画面、分镜过场、游戏结束
    types.ts       引擎的数据接口（GameDef、MapDef、SkillDef、ArtProvider……）
  game/            《星潮遗歌》的内容
    data.ts        角色、技能、共鸣技、道具、敌人、图块、音乐
    maps.ts        三张地图与第一章全部剧情
    art/           占位美术（代码绘制）与图片素材接入（images.ts）
    index.ts       打包成引擎要的 GameDef
  assets/          正式图片素材放这里（现在是空的）
  main.ts          入口
```

## 引擎怎么用

引擎只认 `GameDef` 这一个对象。换一个游戏，就是换一份 `GameDef`：

```ts
import { Game } from './engine/game';
import { TitleScene } from './engine/scenes';

const g = new Game(myGameDef, document.getElementById('stage')!);
g.reset(new TitleScene(g));
g.start();
```

**剧情脚本**是普通的 async 函数，读起来就是台本顺序：

```ts
script: async (api) => {
  await api.talk('lan', '这个时辰，潮钟早该响了。', 'surprise');
  const c = await api.choice(['去看看', '再等等']);
  if (c === 0) {
    const result = await api.battle(['jelly', 'jelly']);
    if (result === 'win') await api.give('i_dew', 2);
  }
  api.setFlag('checked_bell');
}
```

**地图**是字符网格加图例，事件（NPC、宝箱、传送点、自动剧情）挂在 `entities` 上，用 `when` 按存档开关决定是否出现。

**合体技（本作里叫「共鸣技」）**：同一回合里，不同角色选中的技能如果凑成 `combos` 里的配方，会在其中先出手的那个人行动时合并成一招。发现过的配方记在共鸣手册里，之后选技能时会有 ✦ 提示。

**美术**通过 `ArtProvider` 接口接入。默认是代码绘制的占位版本；把图片放进 `src/assets/` 就会自动替换立绘、敌人、背景、分镜和行走图，规格与提示词见 `ASSETS.md`。

## 第一章内容

- 3 张地图：汐栖镇、浅礁滩、沉钟洞
- 3 名可用角色，15 个技能，4 个共鸣技
- 7 种敌人（含首领），18 种道具与装备
- 8 首曲子，20 多种音效
- 3 个存档位（保存在浏览器的 localStorage 里）

## 许可

代码以 MIT 许可发布，见 LICENSE。

