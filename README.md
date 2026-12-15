# 潮汐引擎 · Tide Engine

面向浏览器的 TypeScript 二维游戏引擎。提供 Canvas 场景栈、地图、输入、文字排版、回合战斗、固定步长动作、合成音频、存档与动态世界适配器。宿主注入角色、数值、地图、剧情和美术。

## 构建

使用 Node.js 22.12 以上版本，在仓库根目录运行。

```sh
npm ci
npm test
npm pack
```

`npm run build` 生成 `dist/index.js` 和 `dist/index.d.ts`。安装本地生成的 tgz 后，从 `tide-engine` 导入。仅使用委托与交易规则时，`npm run build:field` 会生成无模块依赖的 `dist-field/tide-field.js`。

## 接口

| 范围 | 入口 |
| --- | --- |
| 宿主、场景、脚本、输入与绘制 | [引擎 API](docs/ENGINE.md) |
| 持久化指令、回执与地图投影 | [动态世界接口](docs/WORLD.md) |
| 完整导出与类型 | [src/engine/index.ts](src/engine/index.ts) |

## 更新与检查

`npm test` 依次检查源码依赖边界、构建、公开接口、类型、输入、动作、存档、交易、网络恢复、列表和音频调度。开发引擎无需素材、联网服务或游戏子模块。应用仓库从外部固定引擎版本，升级后由应用自行运行内容和画面回归。
