# dsh-vulfinder 可执行实施方案

> 状态：阶段一（调查/设计）、阶段二（可运行核心）、阶段三 A（CLI/script/http 能力准备）已实现；执行面已从插件内 `ctx.llm.stream` 循环切换为 DSH subagent。本文记录实际源码边界、架构、接口、能力闭环、交互契约与验收结果。
>
> 本项目对 ARTEX 是**移植改写**，不是原样复用。ARTEX 的 Go/PostgreSQL/Next.js 运行时没有嵌入；仅移植提示词契约、意图图不变量、Worker 写回语义与工具装配思想。来源与 AGPL-3.0 义务见 `NOTICE`、`LICENSE` 和提示词文件头。

## 1. 实际源码路径与环境

| 项 | 实际值 |
|---|---|
| 工作目录 | `<workspace>` |
| 插件目录 | `dsh-vulfinder` |
| ARTEX 源码 | `ARTEX-main\ARTEX-main` |
| DSH 接入参考 | `..\dsh-leaklab` |
| DSH 版本 | `0.2.2-rc.5`（Web GUI `http://127.0.0.1:<dsh-port>`） |
| DSH profile | `%USERPROFILE%\.dsh\profiles\desktop` |
| Node | v22.20.0 |
| 其他 | Python 3.12.9；Docker 28.1.1；Go 与 psql 当前未安装（不等于不可安装） |

约束：不提交/推送、不委派；阶段一/二未改宿主 profile。第三阶段 UI 已在用户明确授权下安装到本地 `desktop` profile，安装前备份了 `package.json`/`cordis.patch.yml`。

## 2. 复用边界与技术路线

### 2.1 逐项复用边界

| ARTEX 资产 | 实际位置 | 处理 |
|---|---|---|
| Main 角色定义 | `agent\mainagent.go:20`、`:60`、`:84-101`、`:112` | 移植为“Main 是 DSH 会话 agent，不亲自探索”；不移植 Go 类型 |
| Planner 结构/入口 | `agent\planner.go:23`、`:51`、`:355-472` | 移植“唯一意图生产者、每轮读图、0..4 意图、prove_goal 判定” |
| Planner 提示词 | `agent\planner.go:298-340` | 改写为 `prompts/planner.md`，保留 0 意图规则、parent 约束、量化验收 |
| Worker 提示词/入口 | `agent\worker.go:230-243`、`:349`、`:361-404` | 改写为 `prompts/worker.md`；单意图、证据先于 finding、受阻写图 |
| 意图/图工具 | `agent\tools.go:1032-1146`、`:1157`、`:2033-2053`；`agent\tools_insert.go:643-661` | 移植 add_intent 不变量、prove_goal、Worker 工具契约 |
| 每次 run 重建工具集 | `server\assembly.go:26`、`:239-324`；`agent\assembly.go:39-68` | 用 `catalogVersion` + 每次模型调用重建实现同等热装配 |
| 调度 | `server\engine.go:880`、`:916-960`、`:965-972`、`:982-1024`；`task_llm.go:564/574/589` | 只移植“Planner 产意图、Worker 领意图、主循环结算”语义；实际调度在 `src/orchestrator.mjs` |
| 自定义工具/命令执行 | `server\customtool.go:248-369` | 参考隔离 argv/权限语义；执行器用 Node 实现 |
| 许可 | `ARTEX-main\ARTEX-main\LICENSE`（AGPL-3.0）；`web\LICENSE`（MIT） | 插件整体 AGPL-3.0；保留来源与修改说明 |

不移植：`norma` 类型、`db.AssetStore`/`ExplorationStore`、PostgreSQL schema、Next.js UI、ARTEX 的模型配置与密钥。

### 2.2 路线比较与选择

| 路线 | 做法 | 优点 | 代价 |
|---|---|---|---|
| A. ARTEX sidecar | Docker 跑 ARTEX + PG，DSH 做 HTTP 适配 | 执行面几乎全复用 | Go/PG 可安装但增加双进程/双状态/AGPL Go fork；插件无法控制子 Agent 生命周期 |
| B. DSH 原生 JS 控制面 + DSH subagent 执行面 + ARTEX 语义移植 | 持久化图/队列/能力留在插件；Planner/Worker 用 `ctx.subagents` 启动为 DSH 子 Agent | 单进程、零外部服务；子 Agent 有真实 Session、工具、压缩、取消；控制面仍可审计 | 需维护两个 role preset；宿主未装 preset 时需回退；受 `maxDepth`/`maxActiveSubagents` 限制 |
| C. 混合 | DSH 调 ARTEX REST，仅 Planner 在 DSH | 兼顾 | 两套状态机/模型配置，失败恢复跨进程，复杂度最高 |

**选 B。** 理由：
1. DSH 已有真实子 Agent 运行时，插件再写一套 `ctx.llm.stream` 循环会重复实现工具、MCP、压缩、取消、日志与并发上限；v1 已证明这是重复建设。
2. ARTEX 真正高价值的是角色分离、Planner 意图不变量、Worker 写回契约、能力热装配，这些可以直接移植为提示词/协议/测试。
3. 控制面必须留在插件：事件溯源、单写者 `owner.lock`、能力目录、队列与恢复是 ARTEX 没有而本插件必须有的部分。
4. Sidecar 不是“不可行”，而是会引入不可控的双状态与额外进程；DSH subagent 已覆盖执行面需求。

## 3. 目标架构

```
用户
  ↕ 对话
Main = 当前 DSH 会话 agent + vulfinder_* 控制工具
  │ start / status / config / hint / pause / resume / cancel
  ▼
VulfinderService（插件单例，唯一写者）
  ├─ TaskStore + IntentGraph（events.jsonl + state.json + 重放）
  ├─ 后台 Scheduler（start 后自主 pump；status 按需观察，不等待）
  ├─ DshSubagentRuntime（provider=spawn，delivery=caller）
  │    ├─ Planner subagent（preset vulfinder-planner）
  │    │    └─ spawn_worker → Worker subagents（preset vulfinder-worker，worker_limit）
  ├─ ToolRuntime（角色工具；scope/workspace/timeout/budget/AbortSignal）
  └─ CapabilityBroker（discover → prepare → functional probe → active）
```

角色边界：
- **Main**：用户交互、授权、启动与汇报。只做控制，不读任务文件、不拆解漏洞、不执行目标操作；`vulfinder_start` 返回后结束回合，不做长轮询。
- **Planner**：唯一意图生产者。可通过 `task_dir` 只读 README/规则；产出 0..4 条意图，为每个可运行意图调用 `spawn_worker`，用 `prove_goal` 判定目标。模型/预算失败时暂停，绝不伪造最小计划。
- **Worker**：每意图一个 DSH 子 Agent，由 Planner 的 `exec.agent` 作为 parent；只执行该意图、写 facts/evidence/findings、调用 `finish` 结算。

子 Agent 层级为 Main → Planner → Worker，`maxDepth` 至少 2；Worker 上限是任务级 `worker_limit`（1–8，默认 2），由侧边栏控制台修改。

## 4. 模块与接口

```text
src/
  index.mjs        # 导出 apply / service / store / runtime / gateways
  plugin.mjs       # 7 个 Main 工具 + webServer API + role 模式
  service.mjs      # 生命周期、队列、预算、通知、dashboard
  orchestrator.mjs # Planner 回合 → Worker 队列 → 重规划
  subagent.mjs     # DshSubagentRuntime / FakeSubagentRuntime
  role-tools.mjs   # Planner/Worker 角色工具注册（task_id 回查 service）
  planner.mjs      # Planner subagent prompt + round 校验
  worker.mjs       # Worker subagent prompt + 预算失败结算
  store.mjs        # TaskStore、事件重放、snapshot、waitFor
  graph.mjs        # goal/intent/fact/finding/evidence、frontier、proveGoal
  model.mjs        # Dsh/Bridge/Fake gateway、消息与工具转换
  capabilities.mjs # CapabilityBroker
  tools/runtime.mjs# 角色工具执行器、scope/workspace/budget
  http.mjs         # /vulfinder/api/* 只读 + config + /app 独立页面
client/index.js    # 侧边栏“漏洞控制台” tab
client/standalone.js # 独立窗口 React 看板（/vulfinder/app）
prompts/           # planner.md / worker.md（ARTEX 改写）
cordis.patch.yml   # host + vulfinder-planner/worker + vulfinder 主模式 preset
```

关键接口：
- `VulfinderService.start({dir, goal, scope, constraints, model, gateway, runtime, mainAgent, config, taskDir})`
- `VulfinderService.attach({dir, taskId, ...})`：不抢占活 owner；死 owner 恢复 `paused`、running intent 回 `pending`。
- `enqueueWorker({intentId,parent,subagents,preset,signal})`：槽位未满立即启动，否则 FIFO；返回 `{queued,position,activeWorkers,workerLimit,queueDepth}`。
- `setWorkerLimit(limit)` / `vulfinder_config` / `POST /vulfinder/api/config`。
- `runAgent(role,{prompt,signal,intentId})`：真实 DSH subagent；`runPlannerTurn`/`runWorker` 仅 standalone/测试回退。
- `notifyMain(text,key)`：通过 `Agent.followup` 在 `needs_input`/暂停/完成/失败时唤醒 Main，按 key 去重；普通进度不唤醒。

## 5. 数据模型与图不变量

- `Task`：`taskId/goal/scope/constraints/status/reason/workerLimit/taskDir/owner/stats/usage`。
- `Intent`：`summary/status/parentIds/assetIds/requires/priority/attempts/checkpoint/result`；状态 `pending/running/blocked_capability/done/failed/cancelled`。
- `Fact/Finding/Asset/Evidence`：finding 默认 `suspected`；`confirmed` 必须有非空 `repro` 与 evidence；evidence 内容寻址，不覆盖。
- `Capability/Request`：见 §6。
- 不变量：
  1. Planner 是唯一意图生产者；目标未达成不能留空图。
  2. `parent_ids` 只能是 fact/finding；`requires` 未 active → `blocked_capability`。
  3. 一条意图最多一个 Worker；同 summary 不去重重复派发。
  4. 只有 `finish`/`prove_goal` 能结算；纯文本不结算。
  5. 单写者 `owner.lock`（O_EXCL + token），活 owner 只读，死 owner 恢复为 `paused`/pending。
  6. 预算耗尽进入 `paused_budget`，不伪装成 Planner 协议错误；`finish` 等终结工具在预算耗尽后仍可执行。

## 6. 能力准备闭环（CapabilityBroker）

Planner 和 Worker 都有 `list_capabilities` / `request_capability`；Worker 另有 `invoke_capability`。请求字段：`name/kind/goal_id/reason/source/version/prepare/invoke/probe/success_criteria/script/needs_input`；kind 支持 `cli/script/http`，MCP 明确未实现。

```text
requested ──自动（授权/隔离/预算内）──> preparing ──> probing ──真实功能通过──> active
    │                                      │              │
    ├──凭据/付费/扩范围──> needs_input      └──失败重试──> failed（保留原因，不激活）
    └──取消──> cancelled
```

- 默认在任务授权、`tasks/<taskId>/capabilities/<key>/<fingerprint>/` 独立目录和预算内自动准备；只有新增凭据、付费服务或扩大 scope 才 `needs_input`。
- `probe` 必填且必须是功能自检（exit/stdout/stderr/可选 JSON）；`--version`/安装 exit 0 不算通过。
- 同一 fingerprint 复用；同 key 不同 fingerprint 记冲突；多 Worker 同需求只准备一次。
- 激活递增 `catalogVersion`；下一次模型调用可看到新能力。CLI 通过通用 `invoke_capability`/命令工具 + 说明使用，不把所有命令变成 function。
- `requires` 只阻塞相关意图；依赖 active 后自动解阻并恢复调度；用户 pause/cancel/model 错误优先，不会被能力激活覆盖。
- Worker 在请求前写 checkpoint，恢复时读取已做步骤，避免重复副作用。

## 7. Main 交互与生命周期

1. 用户给出任务/授权；Main 调 `vulfinder_start(goal, scope, constraints, task_dir?)`。
2. `start` 立即返回 task id 并启动后台 pump；**Main 结束回合，不轮询**。
3. 后台 Planner/Worker 推进；普通进度只写事件，不唤醒 Main。
4. 当 `needs_input`（凭据/付费/扩范围）、暂停、完成或失败时，服务通过 `Agent.followup` 发一条 `[vulfinder]` 消息；Main 向用户汇报。
5. 用户要求暂停/恢复/取消时，Main 调对应工具；`vulfinder_config` 可调 Worker 上限；`vulfinder_status` 按需观察。
6. 预算/模型失败进入 `paused_budget`/`paused_model`；通知明确要求 Main 等待用户指示，不自动 resume。

## 8. 分阶段交付

| 阶段 | 内容 | 状态 |
|---|---|---|
| P1 | 源码调查、复用边界、DSH API、实施文档 | 完成 |
| P2 | 插件骨架、持久化、Main 工具、Planner/Worker 循环、能力请求阻塞 | 完成 |
| P3A | CLI/script/http 能力准备、probe、去重/冲突、解阻、catalogVersion | 完成 |
| P3B | DSH 子 Agent 化、Planner→Worker、Main 纯控制面、task_dir | 完成 |
| P3C | 异步 Worker 队列、worker_limit、Main follow-up、预算修复 | 完成 |
| P4 | 真实模型/宿主长时间回归、MCP、安装器 | 未完成 |

P2-P3 验收命令：

```powershell
cd dsh-vulfinder
npm test
node scripts/real-cli-example.mjs
node scripts/cli.mjs list --dir .vulfinder
```

## 9. 真实模型通道与环境验证

- DSH 0.2.2-rc.5；Web GUI `http://127.0.0.1:<dsh-port>` 根路径 401（需登录），`/vulfinder/health` 公开 200。
- dsh-leaklab 桥实测可用：6 providers / 64 models，默认 `deepseek-account/deepseek-flash`；文本补全 1971ms、工具往返 649 tokens。真实 standalone 任务通过桥完成：`status=done`、`goalMet=true`、9 model calls、1 evidence。
- 隔离 DSH loader 验证（临时 `DSH_HOME=<temp>\dsh-vulfinder-verify`）能解析主机、`vulfinder`/`vulfinder-planner`/`vulfinder-worker` preset；headless 真实模型因无可用凭据未打通（默认 key 401、account 需登录）。
- 本地 desktop 已验证安装并重载插件：7 个 Main 工具、`/vulfinder/api/presets` 无 broken、侧边栏控制台显示、模式菜单显示“漏洞挖掘模式”。
- 未验证：真实宿主模型自主选择、真实 DSH 子 Agent 长任务闭环、DSH 工具超时上限、MCP。不得把 standalone 桥结果当成宿主子 Agent 结果。

## 10. 风险与已知限制

- 宿主预设固定在 Agent 创建时；已有会话不会自动切换，必须新建“漏洞挖掘模式”会话。
- Worker 由 Planner 通过 `spawn_worker` 启动；若 Planner 未调用，orchestrator 会暂停。异步队列不持久化，进程崩溃后需 `attach` 恢复（running→pending），队列本身不恢复。
- DSH `maxDepth` 默认 1；Main→Planner→Worker 需要宿主允许 2。若宿主未装两个角色 preset，可 `config.presets:{}` 回退，但角色工具不可用。
- 预算默认只限制 5400s（90 分钟）wall-clock；工具调用、模型调用、子 Agent 次数均不设上限。真实大型代码审计仍可能超过 90 分钟，应按任务调整时限。
- `run_command` 无命令名 allowlist，靠 scope/workspace/预算/超时约束；不适合不可信多租户。
- 插件整体 AGPL-3.0；分发/修改需保留来源与许可。

## 11. 引用索引

- ARTEX：`agent\mainagent.go:20/60/84-101/112`；`agent\planner.go:23/51/298-340/355-472`；`agent\worker.go:54/156/230-243/349/361-404`；`agent\tools.go:1032-1146/1157/2033-2053`；`agent\tools_insert.go:643-661`；`agent\assembly.go:39-68`；`server\assembly.go:26/239-324`；`server\engine.go:880/916-960/965-972/982-1024`；`server\task_llm.go:564/574/589`；`server\customtool.go:248-369`。
- DSH：`@deepseek-ai/dsh-subagent`、`dsh-subagent-spawn-in-process`、`dsh-tool-subagent`、`dsh-agent-preset`/`-registry`、`dsh-compaction`、`dsh-mcp-client`、`docs/subsystems/tools.md`。
- 本地接口：`dsh-leaklab\desktop.mjs:315-336/506-583`；`dsh-leaklab\client\index.js`；`dsh-better-sidebar` 的 `ctx.betterSidebar.registerTab`。

## 12. 实施与验收状态

| 项 | 状态 | 证据 |
|---|---|---|
| 插件骨架 / Main 7 工具 | 已实现并安装 | `vulfinder_start/status/config/hint/pause/resume/cancel`；`/vulfinder/health` 200 |
| 持久化图/事件/证据 | 已实现 | `test/store.test.mjs`、`test/attach.test.mjs` |
| Planner/Worker DSH 子 Agent | 已实现，宿主未验证真实模型 | `test/subagent.test.mjs`；`DshSubagentRuntime` |
| Planner→Worker 父子边 | 已实现 | `spawn_worker` 用 `exec.agent`；`maxDepth=2` |
| 异步 Worker 队列/上限 | 已实现 | `test/worker-queue.test.mjs`；侧边栏 `vulfinder_config` |
| Main 不轮询 + follow-up | 已实现 | `notifyMain` + `fail/pauseForCapability`；`test/worker-queue.test.mjs` |
| 预算耗尽处理 | 已实现 | `test/budget.test.mjs`；`paused_budget` 优先于 protocol error |
| CLI/script/http 能力准备 | 已实现 | `test/capability*.test.mjs`；真实 curl 示例 |
| 任务目录方案 A | 已实现 | `test/task-dir.test.mjs`；`vulfinder_start.task_dir` |
| 模式 preset / 侧边栏 | 已实现并安装 | `/vulfinder/api/presets` 无 broken；UI 截图/菜单读取 |
| 独立窗口控制台 | 已实现并验证 | `/vulfinder/app` 复用 React 看板；`client/standalone.js` |
| 真实 standalone 模型 | 已实现 | leaklab 桥 9 calls、done、1 evidence |
| 真实宿主子 Agent 模型 | 未验证 | 缺可用宿主凭据 |
| MCP / 安装器 | 未实现 | 下一阶段 |

最近结果：`npm test` → `tests 51 / pass 51 / fail 0`，exit 0；根目录独立审查 6/6，exit 0；`node --check` BAD=0。

真实会话 `session-8078698e-...` 的诊断：4 个代码审计意图下 Planner 59 次、Worker 91 次工具调用耗尽 150 次全局预算；Worker 同时耗尽 300s，Planner 后续的工具调用被预算错误挡住，未能 `spawn_worker`，被误判为协议错误。已改为 5400s（90 分钟），并取消工具/模型/子 Agent 调用次数上限，在 orphan 判定前检查预算；暂停通知明确要求 Main 报告用户并等待指示，禁止自动 resume。
