# 动态世界接口

宿主提供 `WorldPort`，用 `WorldSession` 协调命令和单次结算。通过 `projectLocation` 将世界快照投影为 `MapDef`。地图内的居民和交互变化由宿主按需刷新，角色的连续移动进度应独立于实体列表。

## 命令生命周期

为每个世界和用户分别提供日志，发送前持久化指令标识。浏览器使用安全随机源生成标识，在不支持 randomUUID 的环境中可用 getRandomValues。没有可用的安全随机源时应提示失败。

请求结果未知时保留原标识。恢复过程只读回执。找不到回执时，不得把打开面板或切换地图变成重新提交。确认回执过期后，由宿主提示用户处理。

## HTTP 适配

[DurableWorldPort](../src/engine/world-http.ts) 处理请求、状态码和超时，调用者决定何时重试。遇到 401 时停止轮询并要求重新登录。遇到 429 时等待 `retryAfterMs`，无有效提示则采用退避间隔。认证凭据不应写入存档。

[会话实现](../src/engine/world-session.ts) · [类型定义](../src/engine/world-types.ts) · [地图接口](../src/engine/world-map.ts)

运行 `npm run test:world` 检查离线日志、撤销、重复回执、超时、状态恢复和 HTTP 错误。
