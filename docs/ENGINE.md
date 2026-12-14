# 潮汐引擎接口说明

引擎只认一个对象：`GameDef`（定义在 `src/engine/types.ts`）。换一个游戏，就是换一份 `GameDef`。

```ts
const g = new Game(def, document.getElementById('stage')!);
g.reset(new TitleScene(g));
g.start();
```

## GameDef

| 字段 | 说明 |
| --- | --- |
| `title` `subtitle` `version` | 标题画面上的文字 |
| `saveKey` | 存档在 localStorage 里的前缀 |
| `actors` | 可加入队伍的角色：基础数值、每级成长、各等级学会的技能、初始装备、行走图与立绘的 id |
| `skills` | 技能表，敌我共用 |
| `combos` | 合体技配方：`needs` 是同一回合里不同角色选中的技能 id，`result` 是合并后的技能 |
| `items` | 消耗品、武器、防具、饰品、贵重品 |
| `enemies` | 敌人：数值、弱点与抗性、掉落、AI 的技能权重、`enrage`（低血量狂暴） |
| `tiles` | 图块属性：是否阻挡、动画帧数、是否算物件 |
| `maps` | 地图，见下 |
| `music` | 曲目，见下 |
| `art` | 美术提供者，见下 |
| `newGame(state)` | 初始化一份新存档 |
| `intro(api)` | 新游戏开场剧情 |
| `titleBg` `titleMusic` | 标题画面的背景与音乐 id |
| `terms` | 界面用语：货币名、生命/魔力的叫法、合体技的叫法、各属性名 |
| `system` | 普通战斗、首领战、胜利的曲目 id，以及默认战斗背景 |

## 地图 MapDef

- `grid`：字符串数组，每个字符是一格。
- `legend`：字符 → `{ ground, over? }`，`ground` 是地面图块，`over` 是叠在上面的物件图块。
- `entities`：地图上的一切可交互物，见下。
- `encounter`：遇敌步数范围与敌群权重；省略则不遇敌。
- `music` `battleBg` `dark`（0~1 的环境暗度）`backdrop`（地图外底色）。

### 事件 EntityDef

| 字段 | 说明 |
| --- | --- |
| `id` `x` `y` | 标识与所在格 |
| `sprite` | 用行走图显示（NPC） |
| `prop` + `w` `h` | 用大型物件显示，占地 w×h 格 |
| `trigger` | `action` 面向它按确认键（默认）；`touch` 踩上去；`auto` 条件满足时自动执行 |
| `when(state)` | 返回 false 时这个事件不存在。用它配合开关做「开箱前 / 开箱后」这类切换 |
| `wander` | NPC 在原地附近随机走动 |
| `solid` | 是否阻挡；默认有图形且不是 touch 的会阻挡 |
| `script(api, self)` | 触发时执行的剧情 |

## 剧情脚本 ScriptAPI

| 方法 | 作用 |
| --- | --- |
| `say(text, { speaker, portrait, expr, right })` | 对话或旁白，等玩家翻页 |
| `talk(actorId, text, expr?, right?)` | 以队伍角色身份说话，自动带名字和立绘 |
| `choice(options, cancelable?)` | 选项，返回下标，取消返回 -1 |
| `flag(k)` / `setFlag(k, v?)` | 读写剧情开关 |
| `give(item, n?, silent?)` / `gold(n, silent?)` | 给道具、给钱 |
| `join(actorId, level?)` / `healAll()` | 入队、全员回复 |
| `battle(enemyIds, { boss, bg, music, noEscape, canLose })` | 进入战斗，返回 `'win'` / `'lose'` / `'escape'`；默认全灭即游戏结束 |
| `shop(name, itemIds)` | 打开商店 |
| `panels(pages)` | 分镜过场，结束后保持黑屏，需自行 `fadeIn` |
| `teleport(map, x, y, dir?)` / `setMap(...)` | 带 / 不带淡入淡出的换图 |
| `walk(path)` / `walkEnt(id, path, speed?)` | 让主角或 NPC 按 `"uudl"` 这样的路径走 |
| `face(dir)` / `turnEnt(id, dir)` | 转向 |
| `fadeOut` `fadeIn` `wait` `shake` `music` `sfx` | 演出控制 |

## 战斗规则

- 每回合先给全队下指令，再按速度（带 ±15% 浮动）结算；防御最先生效。
- 伤害：物理 `(攻 − 防/2) × 威力`，法术 `(魔攻 − 魔防/2) × 威力`，再乘 0.9~1.1 的浮动。弱点 ×1.5，抵抗 ×0.5，物理有 8% 会心 ×1.5，防御中 ×0.5。
- 状态：中毒（每回合 6% 最大生命）、麻痹（跳过一次行动）、攻防升降。
- 合体技：配方里的技能在同一回合被不同角色选中时，由其中先出手的人发动，其余人的行动被合并；各自消耗自己那一招的魔力。首次发动会记入手册，之后选技能时有 ✦ 提示。
- 敌人 AI：从 `skills` 里按权重随机，可用 `minTurn`、`hpBelow` 限定条件；`'_attack'` 是普通攻击。`actions` 设每回合行动次数，`enrage` 设低血量后的行动次数与提示语。

## 音乐 TrackDef

`voices` 里每一条是一个声部：波形、音量、记谱字符串。记谱用空格分隔：`C4` 一拍，`E4:2` 两拍，`-:0.5` 半拍休止，升降号写 `C#4` / `Eb4`。各声部各自循环，写成等长即可对齐。

## 美术 ArtProvider

引擎只调这七个方法，不关心图是怎么来的：

| 方法 | 锚点与尺寸 |
| --- | --- |
| `tile(id, variant, frame)` | 返回一张图。地面画成 48×48；物件按图片宽高的一半作为逻辑尺寸，底边对齐格子底边 |
| `drawProp(ctx, id, x, y, w, h, t)` | (x, y) 是占地左上角，w×h 是占地像素 |
| `drawSprite(ctx, id, x, y, dir, frame, scale)` | (x, y) 是脚底中点；frame 0 站立、1/2 迈步 |
| `drawPortrait(ctx, id, expr, x, y, h, flip)` | (x, y) 是底边中点，h 是显示高度 |
| `drawEnemy(ctx, art, x, y, size, t)` | (x, y) 是脚底中点，size 是显示高度 |
| `drawBackground(ctx, id, t, w, h)` | 铺满 w×h |
| `drawPanel(ctx, id, x, y, w, h, t)` | 铺满给定矩形（引擎已做裁剪） |

本仓库的实现是「代码绘制的占位版本 + `src/assets/` 里的图片覆盖」，见 `src/game/art/images.ts`。

## 场景

`Game` 维护一个场景栈，只更新最上面的场景，从最上面的不透明场景开始往上绘制。自带的场景：`TitleScene`、`MapScene`、`MessageScene`、`ChoiceScene`、`BattleScene`、`MenuScene`、`ShopScene`、`PanelScene`、`GameOverScene`。要加新界面，继承 `UIScene`（带列表控件栈）或直接实现 `Scene` 接口。

`game.wait(sec)` 和 `game.tween(sec, fn)` 返回 Promise，由游戏时钟驱动，写演出时直接 `await`。
