# 潮汐引擎接口说明

需要让居民、商店和角色随世界时间演化时，请参阅[动态世界接入指南](WORLD.md)。`WorldSession` 管理玩家行动和回执，`projectLocation` 把世界中的地点转换为下面使用的 `MapDef`。

在宿主中构造 `GameDef` 并传给 `Game`。本页示例使用源码目录 `src/` 作为相对路径起点，打包使用时可把 `./engine` 改为 `tide-engine`。

```ts
import { Game, TitleScene, type GameDef } from './engine';

export function start(def: GameDef, mount: HTMLElement) {
  const g = new Game(def, mount);
  g.reset(new TitleScene(g));
  g.start();
  return g;
}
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
- 中毒从施放当回合末开始扣除最大生命的 6%。攻防升降立即生效，持续时间从下回合开始扣减。麻痹按阻止行动的回合计数，狂暴首领在该回合剩余的多次行动都会跳过。若该回合已经行动完毕，麻痹保留到下一回合。
- 合体技由配方中最先出手的角色发动，参与者各自支付所选技能的魔力。合体会替换治疗、复活或净化效果时，默认分别出招，玩家可以确认合体。首次发动会记入手册，之后选技能时有 ✦ 提示。
- 敌人 AI 只从当前 MP 足以施放的技能中按权重随机选择，可用 `minTurn`、`hpBelow` 限定条件。`'_attack'` 是普通攻击。`actions` 设每回合行动次数，`enrage` 设低血量后的行动次数与提示语。
- 胜利或逃跑后，倒下的队员保持 0 生命。可在地图上使用复活道具或技能，也可以由宿主调用 healAll 统一恢复。

## 音乐 TrackDef

`voices` 里每一条是一个声部：波形、音量、记谱字符串。记谱用空格分隔：`C4` 一拍，`E4:2` 两拍，`-:0.5` 半拍休止，升降号写 `C#4` / `Eb4`。各声部各自循环，写成等长即可对齐。

## 美术 ArtProvider

宿主提供绘图方法，按逻辑像素设置显示尺寸。

| 方法 | 锚点与尺寸 |
| --- | --- |
| `tile(id, variant, frame)` | 返回一张图。地面画成 48×48；物件缺省按图片宽高除以 ART_SCALE 作为逻辑尺寸，底边对齐格子底边 |
| `objectSize(id)`（可选） | 返回逻辑尺寸 `{width, height}`，更换高分辨率贴图时保持占地不变 |
| `drawProp(ctx, id, x, y, w, h, t)` | (x, y) 是占地左上角，w×h 是占地像素 |
| `drawSprite(ctx, id, x, y, dir, frame, scale)` | (x, y) 是脚底中点；frame 0 站立、1/2 迈步 |
| `drawPortrait(ctx, id, expr, x, y, h, flip)` | (x, y) 是底边中点，h 是显示高度 |
| `drawEnemy(ctx, art, x, y, size, t)` | (x, y) 是脚底中点，size 是显示高度 |
| `drawBackground(ctx, id, t, w, h)` | 铺满 w×h |
| `drawPanel(ctx, id, x, y, w, h, t)` | 铺满给定矩形（引擎已做裁剪） |

素材加载由宿主实现。建议为异步加载设置超时和缺帧替代。

## 场景

`Game` 只对栈顶场景调用 `update`，从最上面的不透明场景开始往上绘制。被覆盖的场景可通过 `updateCovered(dt)` 推进环境表现。例如打开对话后，已起步的 NPC 可以走完当前一步，地名横幅继续计时。继承 `MapScene` 时可覆盖 `openMenu()` 来处理取消键和鼠标右键。

自带的场景包括 `TitleScene`、`MapScene`、`MessageScene`、`ChoiceScene`、`BattleScene`、`MenuScene`、`ShopScene`、`PanelScene` 和 `GameOverScene`。添加新界面时可直接实现 `Scene` 接口，也可继承带列表控件栈的 `UIScene`。

```ts
import { UIScene } from './engine';

export class QuestScene extends UIScene {
  draw(ctx: CanvasRenderingContext2D) {
    this.drawWidgets(ctx);
  }
}
```

`game.wait(sec)` 和 `game.tween(sec, fn)` 返回 Promise，由游戏时钟驱动，写演出时直接 `await`。地图上的对话、菜单和回合战斗都计入游玩时长。实时场景通过 `ownsPlayTime` 接管计时，只累计实际执行的逻辑步，暂停期间不计时。页面隐藏时主循环停止推进，返回页面后不会补算后台时间。

## 实时动作与委托

地图脚本仍可调用 `await api.battle(...)` 进入原有队伍回合战斗。新的 `api.action` 用于需要逐帧判定的战斗与挑战，两者可在同一个事件里顺序执行。

```ts
import type { ScriptAPI } from './engine';

export async function dodgeTrial(api: ScriptAPI) {
  const out = await api.action<'win' | 'lose'>(() => {
    let t = 0;
    return {
      step(dt, keys) {
        t += dt;
        if (keys.pressed('dodge')) return 'win';
        if (t >= 3) return 'lose';
        return undefined;
      },
      draw(ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.font = '32px sans-serif';
        ctx.fillText('按空格闪避  ' + (3 - t).toFixed(1), 420, 380);
      }
    };
  }, { hz: 60, canEscape: true });
  if (out === 'aborted' || out === 'escape') return;
  if (out === 'win') await api.say('通过！');
}
```

- 逻辑步长默认 60 Hz，可设 30 至 240 Hz。调用方在 `step` 里推进状态。绘制只读取状态，使用 1280 × 720 的逻辑坐标。掉帧时单次最多追赶 250 毫秒。
- `pressed` 只在首次按下的逻辑步有效，`down` 可读取蓄力。键位仅在动作场景置顶时生效。可选的 `suspend` 用来取消蓄力，`dispose` 在退出时清理临时资源。切出窗口后暂停，返回时需确认继续。
- `step` 返回结果字符串即结束。玩家撤离返回 `escape`，场景被重置或重复进入则返回 `aborted`。收到中断结果要退出剧情分支。控制器抛出异常时 Promise 拒绝，事件可自行捕获并记录。
- 键盘和触屏可同时输入。确认键兼作攻击，取消键兼作闪避。行动场景可以提供 `pauseButton` 逻辑矩形，并自行绘制。主菜单、对话和传统战斗保留原来的按键映射。

### 存档与奖励

`GameState.field` 保存可序列化的委托、选择、货币、素材、伙伴、技能与装备等级。读旧档时从空状态初始化。实时场景的帧计数、按键和 Promise 均不入档。存档点由宿主游戏管理。委托进度、奖励和击杀记录应一次保存，防止只恢复其中一项。

```ts
import { TideField as F, type ScriptAPI } from './engine';

// 每次交付一份补给调用一次。完成两次后，发放一次奖励。
export function deliverSupply(api: ScriptAPI) {
  const s = api.state;
  s.field = F.accept(s.field, 'supply', 2).state;
  s.field = F.progress(s.field, 'supply', 1).state;
  const r = F.claim(s.field, 'supply', { shards: 2, flags: { gate: true } });
  if (r.ok) s.field = r.state;
}
```

所有变更返回 `{ok, state, reason}`。失败保持原状态，成功后由宿主接收新的 state。已经领取的任务不能再次领取。`trade` 对两种资源作整体扣款与入账，余额不足、非法数值或超过 999999 会整笔拒绝。`choose` 为同一事件锁定唯一选项。`deploy` 只能选择已招募的伙伴，空串表示召回。`upgrade` 按宿主给定的装备标识扣费和升阶，默认上限三级。物品所有权和属性倍率由宿主校验。

`FieldState.coins` 与 `GameState.gold` 独立记账。宿主需要发放额外奖励时，仅在 `claim` 返回 `ok: true` 时发放，并将奖励与返回的委托状态一起保存。

### 构建与测试

运行 `npm test` 编译库、校验本页示例并执行回归。正常存档写入失败后，本次会话优先读取内存中的最新进度。同一槽位写回成功后恢复读取持久化数据。关闭标签页会丢失仍未落盘的临时进度。
