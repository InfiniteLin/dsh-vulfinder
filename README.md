# dsh-vulfinder

DeepSeek Harness（DSH）原生漏洞挖掘插件。Main 就是当前 DSH 会话 agent；插件通过 7 个 `vulfinder_*` 工具提供任务控制。Planner 和 Worker 是**真正的 DSH 子 Agent**，不再由插件自建 `ctx.llm.stream` 循环。

```
Main (DSH session agent)
  └─ vulfinder_start / status / config / hint / pause / resume / cancel
       └─ VulfinderService（持久化图 + 后台调度 + owner.lock 单写者）
            ├─ Planner subagent（DSH 动态绑定子 Agent，持续复用会话）
            │    ├─ graph tools → intents / verify_finding
            │    ├─ Worker subagent（Planner 派发的子 Agent，自主调研与取证）
            │    └─ Verifier subagent（独立上下文复核并产出最终 CVE 报告）
```

Main 与子 Agent 共享 DSH 宿主提供的模型、工具与运行时服务，但子 Agent 各有独立 Session。Planner、Worker、Verifier 不再暴露为公开聊天模式 preset，而是通过预留 `childId` 与 `agent/created` 钩子动态隔离工具集并覆盖角色 persona。Planner 是 Main 的直接子 Agent；Worker/Verifier 由 Planner 作用域派发（`exec.agent` 作为 parent），因此层级是 Main → Planner → Worker/Verifier，`maxDepth` 至少为 2。Standalone CLI 不依赖 DSH 宿主，仍用 `ModelGateway` 跑同一套控制面，仅用于无宿主验收。

这是对 ARTEX 的**移植改写**（提示词契约、意图图不变量、工具语义），不是原样复用；ARTEX 的 Go/PostgreSQL/Next.js 运行时没有被嵌入。来源与 AGPL-3.0 声明见 [NOTICE](NOTICE) 和提示词文件头。

## 状态

执行面使用 **DSH subagent**：

- 持久化任务/意图/事实/证据/事件，支持损坏快照重放与死主恢复
- 7 个 Main 控制工具
- `DshSubagentRuntime` + 基于 `agent/created` 的 Planner / Worker / Verifier 动态角色绑定
- 角色工具只注册本角色工具；执行层再按 role 拒绝隐藏工具
- 单写者 `owner.lock`、活 owner 只读、死 owner 恢复为 `paused`/pending
- 证据内容寻址、`report_finding` 默认 `suspected`，支持独立 `Verifier` 复核升级
- 仅暴露“漏洞挖掘模式”主 preset（内部角色子代理不在模式选择器中展示）
- 侧边栏“漏洞控制台”：任务、意图链、Agent 状态、证据计数；只读 HTTP API 不抢 owner
- 独立窗口控制台：`/vulfinder/app?taskId=...`，同一套 React 看板，不再局限于侧边栏 tab

**在本地 DSH 的 `desktop` profile 上已验证安装**：7 个控制工具可用。新增的“漏洞挖掘模式”（preset id `vulfinder`）和右侧“漏洞控制台”已随 bundle 注册；控制台通过 `/vulfinder/api/tasks`、`/vulfinder/api/state` 读取任务图。真实 preset 子 Agent 的宿主模型闭环仍未验收：隔离 headless profile 缺可用凭据，真实模型只在 standalone leaklab 桥路径跑通。

## 运行要求

- Node.js >= 22（无第三方运行时依赖）
- DSH 模式：宿主提供 `tools`、`subagents` 服务与真实模型；插件不读取密钥
- Standalone 模式：可显式连接已存在的 dsh-leaklab 模型桥（endpoint/token 由参数或环境变量传入，不读取凭据文件）

## 安装

这是一个 DSH bundle（`package.json` 的 `dsh.bundle.patch` 指向 `cordis.patch.yml`），没有第三方运行时依赖，也不需要构建步骤即可使用预构建的 `client/`。

```powershell
git clone https://github.com/<your-account>/dsh-vulfinder.git
```

然后在 DSH 的 **插件 → 添加插件** 里选择克隆下来的目录，或在已配置 profile 的终端里安装：

```powershell
dsh plugin add <path-to>/dsh-vulfinder
```

重启 Harness 后，新会话的模式选择器里会出现“漏洞挖掘模式”（preset id `vulfinder`），侧边栏出现“漏洞控制台”。已有会话不会自动切换模式，需要新建会话。

改了前端（`frontend/src`）才需要重新构建产物：

```powershell
cd dsh-vulfinder/frontend
npm install
npm run build              # 侧边栏 tab
npm run build:standalone   # 独立窗口
```

## 快速验收

```powershell
cd dsh-vulfinder
npm test
```

`npm test` 使用 Node 内置 test runner 的单进程隔离模式（`--experimental-test-isolation=none`），避免受限环境拒绝 test runner 子进程管道。覆盖以下行为：

- 本地 HTTP fixture + 脚本化模型真实执行 `http_request`、`record_evidence`、`report_finding`、Planner `prove_goal`
- pause 真实中断长命令、resume 重新启动、cancel 不重复结算
- 模型错误有限重试后 `paused_model`，不生成假计划
- `cancel` 接受 `paused_model` 等暂停态，并统一结算 pending/running 意图
- 损坏 snapshot 的事件重放恢复
- 真实子进程持有 owner 时 attach 不误恢复；进程退出后 attach 恢复为 paused/pending，可显式 resume
- 同进程两个 service 与两个真实子进程同时 `resume` 时只有一个进入模型/Worker（`owner.lock` 原子认领 + 持锁刷新状态）
- Planner 在 execute 层被拒绝执行隐藏的 Worker 工具，而不是只过滤工具列表
- 同一 filename 的两份证据写入不同的内容寻址文件，旧 hash 仍可校验
- `report_finding` 默认 `suspected`，confirmed 无 repro 被拒；health 200 只作为 suspected 连通性证据
- 真实 `tools.register` 形状、`ctx.inject` 挂载，以及 7 个 Main 工具
- 角色工具输出契约：`add_intent`/`list_findings` 返回命名对象，`role-tools` 对非对象结果做兜底，DSH 不再报 `invalid output: value must be an object`
- 真实 leaklab 桥模型跑通 standalone 生产循环：Planner 规划 → Worker `http_request`/`record_evidence`/`finish` → Planner `prove_goal`，任务 `done`/`goalMet`，9 次模型调用、1 份内容寻址证据（本地 curl 对 HTTP fixture；不是 FakeModel）
- OpenAI 嵌套 `function.name` 的桥接转换回归；scope 保留完整 URL（含端口）且仍按 host 校验
- DSH subagent 生产路径：FakeSubagentRuntime 启动 Planner/Worker，Planner `add_intent`/`prove_goal`，Worker `record_evidence`/`finish`；断言真实 `agentRuns`、goalMet、证据
- 角色插件只注册本角色工具；Planner 子 Agent 无 `run_command`；每个角色工具强制 `task_id`（Worker 另需 `intent_id`）
- `DshSubagentRuntime` 传递 role preset、parent、`spawn` provider 与 `delivery: caller`
- `task_dir` 方案 A：Planner 只能列出/读取任务目录内文件，绝对路径、`..` 与符号链接逃逸被拒；无目录时明确报错；Main 只传路径不读文件
- 异步 Worker 队列：`spawn_worker` 立即返回，Planner 可继续产生意图；并发上限内直接启动，超出 FIFO 排队，Worker 结算后自动补位；`setWorkerLimit` 持久化并即时 drain
- Main 通知：`followup` 唤醒只在暂停/失败/完成时发送，按事件 key 去重；普通进度不唤醒 Main
- 只读控制台 HTTP API：任务列表、单任务快照、preset 诊断（`/vulfinder/api/presets`）、400/404/405，且不注册/不抢 owner；`POST /vulfinder/api/config` 由侧边栏调整 Worker 上限
- 独立窗口控制台：`/vulfinder/app` 返回与侧边栏同一套 React 看板，`/vulfinder/app.js`、`/vulfinder/app.css` 可直接打开；任务选择、意图链、Agent、证据与状态轮询均复用 `/api/tasks`、`/api/state`
- 插件通过 `ctx.inject(['tools','webServer','agentPresets'])` 挂载；没有 webServer 时控制工具仍可用

上述生产循环测试多数用 `FakeSubagentRuntime`/`FakeModelGateway` **脚本化代理与模型**驱动真实工具；单独的真实 leaklab 桥测试证明真实模型能走本地 standalone 循环，但仍不是“真实 DSH 子 Agent + 宿主模型自主选择”验收。

单独运行：

```powershell
node --test --experimental-test-isolation=none test/e2e.test.mjs
node --test --experimental-test-isolation=none test/control.test.mjs
node --test --experimental-test-isolation=none test/runtime.test.mjs
node --test --experimental-test-isolation=none test/ownership.test.mjs
node --test --experimental-test-isolation=none test/subagent.test.mjs
node --test --experimental-test-isolation=none test/worker-queue.test.mjs
node --test --experimental-test-isolation=none test/model.test.mjs
```

## Standalone CLI（不改 DSH 宿主配置）

`start` 需要显式模型桥；生产 DSH 模式不使用 CLI，而由插件启动 DSH 子 Agent。CLI 仍使用本地 `ModelGateway` 跑同一套控制面，只用于无宿主验收，不代表真实插件路径。

```powershell
# 终端 A：本地 fixture（打印 URL 后保持运行）
node scripts/fixture.mjs

# 终端 B：连接已存在的 leaklab 桥
$env:VULFINDER_BRIDGE_ENDPOINT = 'http://127.0.0.1:<leaklab-port>'
$env:VULFINDER_BRIDGE_TOKEN = '<token>'
node scripts/cli.mjs start --dir .vulfinder --goal "检查 fixture 的未授权访问" --scope 127.0.0.1 --constraint "只测试本地 fixture"
node scripts/cli.mjs status --dir .vulfinder
node scripts/cli.mjs list --dir .vulfinder
node scripts/cli.mjs run --dir .vulfinder --wait 30000
```

`pause/resume/cancel` 是进程内控制：scheduler 活着时通过 DSH 工具或 `VulfinderService` 调用；独立 CLI 不会假装能操作另一个进程。

## DSH 插件工具

| 工具 | 作用 |
|---|---|
| `vulfinder_start` | 创建任务、启动后台 pump、**立即返回** task 状态；可传 `task_dir` 给 Planner 只读读取 README/规则。Main 随后应结束回合，不要轮询 |
| `vulfinder_status` | 状态、计数、最近里程碑 |
| `vulfinder_config` | 设置/读取任务级 `worker_limit`（正整数；`null` 表示不设上限） |
| `vulfinder_hint` | 给下一轮 Planner 添加提示/约束 |
| `vulfinder_pause` | 置 paused 并 abort 在途子 Agent/命令 |
| `vulfinder_resume` | 重建 AbortController 并重启后台 pump |
| `vulfinder_cancel` | 置 cancelled、abort，并等待结算 |

插件入口：`src/plugin.mjs` 的 `apply()` 通过 `ctx.inject(['tools'], ...)` 挂载，并从 `ctx.subagents` 构造 `DshSubagentRuntime`；`vulfinder_start` 的 `exec.agent` 是 Main，只作为 Planner 的 parent。Worker 的 parent 是调用 `spawn_worker` 的 Planner。`webServer` 与 `agentPresets` 是可选 inject：前者提供控制台 API，后者用于 `/api/presets` 诊断。

**Main 回合边界**：`vulfinder_start` 成功返回后，Main 应直接结束回合，不再调用 `vulfinder_run`（该工具已移除）。调度在后台继续；当任务暂停/失败或完成时，服务通过 `Agent.followup` 主动唤醒 Main，Main 再给用户汇报。普通 intent 进度只写事件与看板，不唤醒 Main。预算/错误暂停的通知明确要求等待用户指示，**不自动 resume**。

## 聊天模式与侧边栏控制台

`cordis.patch.yml` 同时声明 **Main 聊天模式** `vulfinder`（显示名“漏洞挖掘模式”，order 5）。它是**纯控制面**：只挂 persona、agent-instructions、time-context、todo、ask-user、present、compaction，以及宿主注册的 7 个 `vulfinder_*` 工具；**不挂 pwsh/bash/fs/search/web/subagent**，因此 Main 无法自己执行扫描或调查目标，只能启动/观察任务、向用户汇报。模式是 agent preset：**已有会话不会切换**，需要新建会话，在模式选择器里选“漏洞挖掘模式”。

角色工具的 `output.schema` 固定为 object；`add_intent`、`list_findings` 的返回值在 v0.1.0 的回归修复中改为命名对象（`{intents}` / `{findings}`），`role-tools.mjs` 另有非对象兜底包装，避免 DSH 报 `invalid output: value must be an object` 而图写入已发生。

侧边栏控制台由 `client/index.js` 通过 `ctx.betterSidebar.registerTab({ id: 'vulfinder:console', title: '漏洞控制台', ... })` 注册；没有 better-sidebar 时只影响看板，不影响 7 个工具。看板轮询：

控制台标签栏的“Agent会话”直接复用 Better Sidebar 原生“任务管理”组件，跟随当前 Harness 会话展示主 / 子 Agent 拓扑及原有交互。此视图依赖宿主传入的上下文，只在 Harness 侧栏内可用；独立窗口明确提示回到宿主查看，不重新实现会话树。

| 端点 | 用途 |
|---|---|
| `GET /vulfinder/api/tasks` | 任务列表（taskId/status/goal/active/updatedAt） |
| `GET /vulfinder/api/state?taskId=` | 任务图快照：intents、edges、activeAgents、workerLimit/workerQueueDepth、facts、findings、milestones |
| `GET /vulfinder/api/report?taskId=&findingId=` | 读取单条发现的 CVE 申报草稿；追加 `&download=1` 下载 Markdown |
| `POST /vulfinder/api/cancel` | `{taskId}`，终止所选任务，等待其主会话、Planner、Worker 与 Verifier 停止 |
| `GET /vulfinder/api/presets` | 诊断：返回 preset id/name/order，broken preset 带具体错误 |
| `POST /vulfinder/api/config` | `{taskId?,workerLimit,saveDefault?}`；正整数为并发上限，`null` 不设上限。提供 taskId 时应用该任务；`saveDefault:true` 同时持久化新任务默认值 |
| `GET /vulfinder/api/settings` | 当前存储根目录、默认根目录、tasks 目录、配置文件位置及 `defaultWorkerLimit`（初始为 3） |
| `POST /vulfinder/api/settings` | `{storageDir}`，创建并检查可写目录，持久化后立即用于插件新任务 |
| `GET /vulfinder/health` | 存活与任务计数 |

控制台的读取接口不抢 `owner.lock`、不触发调度；`POST /api/cancel` 终止任务，`POST /api/config` 修改活跃任务的 worker 上限，`POST /api/settings` 修改新任务的存储根目录。不在本进程注册表中的任务可打开快照；打开历史任务会补生成缺失的漏洞报告，不修改任务事件或验证状态。`/vulfinder/*` 与 DSH 主 GUI 的登录态无关，但只绑定在本机回环地址的 webServer 上。

### 从控制台终止任务

任务选择框右侧的“终止”按钮直接终止**当前选中的任务**。后端取消调度、清空 Worker/Verifier 队列，等待 Planner、Worker 与 Verifier 的启动 / 清理完成；随后停止该任务的 Main 活动和已知可续接子会话，清除它们的待处理输入并等待会话空闲。会话记录、证据和报告保留，完成 / 失败的意图状态不改写，未完成意图标为 `cancelled`，界面显示“已终止”。取消后不能直接恢复该任务。

按钮在无任务、任务已完成或已终止时禁用，处理中防止重复点击和切错任务；失败时显示“重试终止”。即使状态已先写成 cancelled，部分会话清理失败也不会显示全部成功，重试会继续清理。并发 HTTP 请求复用同一终止操作。历史暂停任务通过不带模型的控制句柄取消，不会启动调度；其他进程拥有的任务返回冲突，不绕过所有权。不停止无关任务或其他会话。

此接口是独立的宿主 UI 操作，会等待 Main 自身空闲；Main 的 `vulfinder_cancel` 工具不等待自身，避免当前工具调用等待自己的死锁。宿主 Agent 的取消接口和子会话注册表通过现有注入服务访问，不删除会话。

### 从控制台配置 Worker 并发

控制台设置页的“Worker 并发上限”支持输入正整数，或勾选“不设上限”。新任务初始默认 **3**；已有任务保留原来的设置，直到主动修改。点击“保存并发设置”会持久化新任务默认值，并立即应用当前未结束任务。没有选中任务或当前任务已结束时，仅保存新任务默认值。

配置保存在同一份 `console-settings.json` 的 `defaultWorkerLimit` 字段，修改产物保存目录时保留该值。之后从 Harness 创建的任务使用保存的默认值；其他已有任务不变。提高上限或取消上限会立即释放排队 Worker；调低上限不打断已运行的 Worker，后续 Worker 等待空位。沿用现有调度设计，Verifier 队列也使用此数值，分别统计其并发。

`null` 在配置、任务状态和 API 中统一表示不设上限，不会悄悄替换为 8 或其他固定数字；界面显示“不设上限”或 `∞`。历史暂停任务可在不加载模型、不恢复任务的情况下修改配置；不绕过其他进程的任务所有权。初次升级需重启 Harness 加载新接口与客户端，后续保存即时生效。

### 每条漏洞的报告

发现阶段保持轻量：Worker 调用 `report_finding` 时 `report_markdown` 为**可选**（省略时后端自动生成初始结构化草稿，等待独立复核）；若传入正文，后端仍会严格校验章节并脱敏保存。Planner 通过 `verify_finding` 派发独立上下文的 **Verifier** 复现后，由 Verifier 在 `submit_verification(verdict="verified")` 时提供独立验证 `evidence_ids`、清晰 `repro`、PoC 文件绝对路径和完整漏洞报告 `report_markdown`，自动升级未人工编辑的草稿文件。报告保存于当前任务目录下：

```text
tasks/<task-id>/artifacts/reports/<finding-id>.md
```

每条漏洞报告统一采用以下 6 个中文标准章节（由 `src/finding-reports.mjs` 集中校验并在工具 Schema 中展示）：
- `## 漏洞名称`
- `## 影响版本范围`
- `## 利用前置条件`
- `## 使用效果`
- `## 漏洞成因`
- `## PoC绝对路径`（由 `write_file` 返回的 `absolutePath` 填写）

漏洞评级由 Verifier 根据复核证据提交。后端从 CVSS 3.1 基础向量计算分数，按 9.0–10.0 为危急、7.0–8.9 为高危、4.0–6.9 为中危、0.1–3.9 为低危分档。不可利用、已有公开 PoC、纯理论或不可复现的条目标为「不计」，保留发现和复核记录。证据不足时显示「未评级」。

报告校验或保存失败时，不将该漏洞记录为成功。报告写入时保存评级，更新前用文件哈希检查是否有人工编辑。控制台“发现”中的“查看漏洞报告”和发现节点详情均可打开预览、下载 Markdown，也可单独运行补生成脚本（不会启动 / 恢复任务）：

```powershell
node scripts/backfill-reports.mjs --dir '%USERPROFILE%\.dsh\profiles\desktop\.vulfinder'
```

此命令读取该根目录的存储设置，并处理配置中保留的历史根目录。新增报告随当前任务的实际产物目录保存，不搬迁任务。首次升级需要重启 Harness 加载服务端、Worker 工具定义 / 提示词及客户端。

### 任务产物保存位置

点击控制台右上角的设置按钮，在“任务产物保存位置”输入**存储根目录**并保存。例如设置 `D:\Vulfinder`，新任务产物会保存到 `D:\Vulfinder\tasks\<task-id>\`。保存时会创建目录并实际检查写入权限；错误时保留上一份配置。

设置文件固定保存在原始插件目录的 `console-settings.json`；默认桌面 profile 为 `%USERPROFILE%\.dsh\profiles\desktop\.vulfinder\console-settings.json`。设置重启后保留，之后每次修改都立即用于插件新任务。正在运行的任务不搬迁，历史根目录会保留在配置中，任务列表及 Main 工具可继续查找这些目录下的任务。设置面板同时显示当前任务的实际目录。“填入默认路径”只填入默认值，仍需点击保存。

本次功能更新涉及服务端接口与客户端，需要先重启 Harness 加载新版；以后修改保存路径无需再次重启。Standalone CLI 显式传入的 `--dir` 仍由 CLI 参数决定。

### 独立窗口 / 工作区

侧边栏“漏洞控制台”头部有 **在独立窗口打开** 按钮（↗），打开：

```text
http://127.0.0.1:<dsh-port>/vulfinder/app?taskId=<taskId>
```

该页面与侧边栏使用同一份 React 看板（`frontend/src`），由宿主的 `/vulfinder/app` 路由提供，`client/standalone.js` 是它的独立构建产物；不依赖 DSH 登录态，可直接作为浏览器窗口/工作区页面使用。若浏览器拦截弹窗，手动打开上面的 URL 即可。

前端改动后需要同时重建两个产物：

```powershell
cd dsh-vulfinder\frontend
npm run build              # 侧边栏 tab -> dist/sidebar/index.js
npm run build:standalone   # 独立窗口 -> ../client/standalone.js
```

把 `dist/sidebar/index.js` 覆盖到 `client/index.js` 后再重载 bundle；独立窗口只需重载 host（`/vulfinder/app.js` 由 `client/standalone.js` 提供）。

## 子 Agent 与动态角色绑定

`cordis.patch.yml` 仅声明面向用户的 `vulfinder`（“漏洞挖掘模式”）主 preset；Planner、Worker、Verifier 不注册为公开聊天模式，避免污染模式选择器。插件通过预留 `childId` 与宿主 `agent/created` 事件动态绑定每个子 Agent：先屏蔽继承工具（`tools.restrict({ allow: [] })`），再注册本角色工具集并写入 `deployment:persona-prefix` 隔离人设。

| 内部角色 | 主要工具 |
|---|---|
| `planner` | `graph_overview` / `update_notes` / `list_findings` / `verify_finding` / `list_task_dir` / `read_task_file` / `grep_task_dir` / `add_intent` / `spawn_worker` / `prove_goal` |
| `worker` | `get_intent` / `list_task_dir` / `read_task_file` / `grep_task_dir` / `read_file` / `write_file` / `run_command` / `http_request` / `record_evidence` / `add_fact` / `add_asset` / `report_finding` / `finish` |
| `verifier` | `list_task_dir` / `read_task_file` / `grep_task_dir` / `read_file` / `write_file` / `run_command` / `http_request` / `record_evidence` / `submit_verification` |

`DshSubagentRuntime` 使用 `provider: spawn`、`delivery: caller`。`add_intent` 会自动将可运行意图入队给 Worker（`spawn_worker` 保持幂等可用）；Worker 和 Verifier 队列均按 `worker_limit`（初始默认 3，正整数或 `null` 不设上限）并发调度，超出按 FIFO 等待。角色工具 schema 强制 `task_id`（Worker 另需 `intent_id`，Verifier 另需 `finding_id`），执行时按 id 回查同一 `VulfinderService`，共享图、队列与 `owner.lock`。

### 任务目录（方案 A）

`vulfinder_start` 可选参数 `task_dir` 是用户授权的本地任务目录（例如 benchmark 目录）。Main 只传递绝对路径，不读文件、不让用户粘贴 README；Planner 用只读 `list_task_dir` / `read_task_file` 读取 `README.md`、规则与 scope 说明，再规划意图。读取限制在 `task_dir` 内，拒绝绝对路径、`..` 和符号链接逃逸，单文件默认最多 200 KB；没有 `task_dir` 时 Planner 只根据 `goal/scope/constraints` 规划。

## 工具安装与使用

Worker 和 Verifier 可以根据任务自主选择、安装、验证和使用工具（包括静态分析器）。使用普通 `run_command` 执行安装和分析，优先把虚拟环境、工具和缓存放在任务 workspace 中，并在当前任务内复用。安装后用实际命令检查工具可用性；遵守用户任务的联网、执行和范围约束。

工具无需登记、激活或申请；意图创建后按并发上限执行。安装失败由 Agent 根据输出诊断、换用其他方案，或在结算时说明实际阻碍。工具输出和安装成功本身不等于漏洞成立，漏洞仍须有真实复现证据。

本次删除能力目录、能力请求/调用工具、`requires` 调度条件和能力等待/恢复状态。历史任务不做迁移或修复。重启 Harness 并新建任务以使用新的执行流程。Docker 执行后端尚未接入。

## Planner 事件与会话

Planner 首次启动接收任务上下文和图快照；派发工作后等待 Worker / Verifier 完成或失败、用户新提示等实际事件。Worker 普通工具调用、看板轮询和没有变化的状态不会持续触发 Planner。事件更新只包含发生变化的意图、事实、发现、目标状态和新提示，不重复发送完整目标与固定操作说明；没有有效增量时不调用模型。

默认持续复用 Planner 会话，不再每 12 轮重建；上下文压缩交给宿主处理。会话恢复时才重新提供初始上下文。`maxPlannerRoundsPerSession` 默认为 null，仍可显式配置轮换策略。

更新的送达边界在发送前记录，因此 Planner 推理期间到达的结果和提示会保留到下一轮；新增事实不再只截取最后 20 条。Worker 在提示词构造等启动阶段发生异常，也会记录失败并释放并发槽位。若调度状态出现 running 意图却没有对应活跃工作，任务明确暂停并报告原因，避免反复询问 Planner。

回归：`node --test --experimental-test-isolation=none test/planner-session.test.mjs`。测试覆盖无变化不发送、等待期间不重复唤醒、用户提示 / 完成事件唤醒、推理期间消息保留、启动失败结算和异常状态停止空转。

## 数据布局

```text
.vulfinder/
  tasks/<taskId>/
    state.json events.jsonl
    owner.lock               # O_EXCL + token 原子认领
    artifacts/
      evidence/*.json        # 内容寻址 + sha256
      tmp/                   # argv 命令 stdout/stderr 临时文件
    workspace/               # 文件工具与命令 cwd，路径逃逸被拒绝
      bin/                   # 脚本/可执行入口
      home/ tmp/             # 隔离 HOME/TMP（不写全局）
```

## 安全边界

- `scope` 保存任务授权的原始目标（URL 会保留端口，供模型使用），host 级校验仍只比较 hostname；HTTP 每跳重定向都重新校验，文件工具限制在任务 workspace，命令 cwd 同样限制。
- `run_command` 用 argv 执行、不经过 shell、**不静态限制可执行名**；受 scope、workspace、超时、100KB 输出上限、AbortSignal 约束。是否允许某命令由任务授权与预算决定，而不是硬编码名单。
- 输出中的常见 token/密码模式会做轻量脱敏，但不能替代宿主级密钥管理。
- 角色执行层在 `ToolRuntime.execute` 查 handler 前按 role 拒绝；隐藏工具不只是“不出现在 schema 里”。
- 默认预算：只限制任务 5400s（90 分钟）wall-clock；**不设工具调用、模型调用或子 Agent 次数上限**。超时进入 `paused_budget`，不会伪装成 Planner 协议错误；暂停通知要求 Main 向用户报告并等待明确指示，不自动 resume。
- `worker_limit`（初始默认 3，正整数或 null 表示不设上限）可在侧边栏控制台修改；Planner 的 `spawn_worker` 只入队并立即返回，超出上限的意图按 FIFO 等待。

## 已知限制

- 本地宿主安装已验证；真实 preset 子 Agent 的启动与宿主模型自主选择仍未验收。真实模型只在 standalone leaklab 桥路径跑通（9 次调用、任务 done、证据 1 份），不等于 `ctx.subagents` + 宿主模型闭环。
- `vulfinder-planner`/`vulfinder-worker` 两个角色 preset 已随 bundle 安装；宿主若没有 `ctx.subagents` 或 spawn provider，`vulfinder_start` 会明确报缺服务，需改 `config.presets:{}` 回退（此时角色工具不可用）。
- “漏洞挖掘模式”主 preset 已通过 `/vulfinder/api/presets` 诊断为无 broken，并在新会话的模式菜单中确认显示（UI Automation 读取到“漏洞挖掘模式”及说明）。已有会话仍显示创建时的模式，需新会话才生效。
- 客户端 bundle 由宿主在启动时加载；修改 `client/` 后通常需要重启 DSH 客户端或重新启用插件才刷新，`npm test` 不覆盖浏览器端渲染。
- preset 的 `plugins` 目前只挂角色工具；其 `tools`/`llm` 等服务是否由宿主 preset 作用域注入，需要真实 spawn 验证；Worker 由 Planner 通过 `spawn_worker` 启动，因此 `maxDepth` 设为 2（DSH 默认 1，不够）。`maxActiveSubagents` 默认 8。
- 角色子 Agent 没有直接 cancel API；`pause/cancel` 通过子 Agent 的 `signal` 与 `ToolRunContext.signal` 传递，真实宿主下能否在工具批次中途立即中断未验证。
- 进程崩溃后任务可能保持 `running` 但 owner 已死；`attach` 会把它恢复为 `paused` 并把未结算的 running 意图放回 `pending`，需要显式 `resume` 才继续。若 owner 进程仍存活，`attach` 只读观察，不会抢占。
- CLI `run` 读取持久化快照，不是跨进程 SSE 订阅；`pause/resume/cancel` 只在 scheduler 所在进程有效。

## 许可

本项目按 **AGPL-3.0** 发布，因为 Planner/Worker 提示词与意图契约移植并改写了 AGPL-3.0 的 ARTEX。完整文本见 [LICENSE](LICENSE)，来源与修改说明见 [NOTICE](NOTICE)。`web/LICENSE` 的 MIT 仅适用于 ARTEX 原 Web 目录，不适用于本插件。
