# <img src="docs/assets/whale.png" alt="" width="56" height="56" align="absmiddle"> dsh-vulfinder

**DeepSeek Harness (DSH) 原生多智能体自主漏洞挖掘插件**，面向授权安全测试、源代码审计与安全基准测试（Benchmark / CTF）。

通过 **Main → Planner → Builder / Worker / Verifier** 四角色协作与可视化控制台，插件可在明确授权的范围内自主完成环境构建、漏洞探索、取证分析、独立复现、CVSS 3.1 评级与标准化漏洞报告输出。

> [!WARNING]
> **仅限授权安全测试使用。** 请仅对您拥有所有权或已获得明确书面授权的目标系统运行本工具。任何未经授权的扫描与利用行为均可能违反当地法律法规。安全策略与漏洞反馈请见 [SECURITY.md](SECURITY.md)。

![dsh-vulfinder 漏洞控制台预览](docs/assets/console-preview.jpg)

---

## 核心特性

- **四角色原生子 Agent 协作**
  - **Main（控制面）**：专注任务下发、进度汇报与人工交互，不直接接触目标环境。
  - **Planner（策略规划）**：维护持久化意图图（Intent Graph），按深度优先策略动态拆解审计与测试方向，持续复用会话并仅接收增量事件。
  - **Builder（靶场构建）**：针对本地源码或任务包，自动在隔离的 Docker 容器中构建并启动目标应用，严格绑定 `127.0.0.1` 回环地址并验证 HTTP 就绪状态。
  - **Worker（并发审计与取证）**：并发执行具体调查意图，自主读写只读源码、发起受控 HTTP 请求、编写测试脚本并沉淀内容寻址证据。
  - **Verifier（独立复核与报告）** 给出自动复核记录。系统可能误判，复核结果仍需人工核实。
- **可视化漏洞控制台**
  - 内置 DSH 右侧边栏 **「漏洞控制台」**，同时支持在独立浏览器窗口打开（`/vulfinder/app`）。
  - 提供交互式**意图因果图**（目标 → 意图 → 事实 → 漏洞发现）、发现列表、报告预览与 Markdown 下载、宿主 Agent 会话树、任务搜索切换与一键终止。
- **灵活的运行时配置**
  - 在控制台设置面板中随时调整 **Worker / Verifier 并发上限**（默认 `3`，可设为「不设上限」）与**自动复核阈值**（默认 CVSS `4.0`，按预估分值过滤低危以节省复核开销）。
  - 支持为 **Planner / Worker / Verifier / Builder** 分别指定不同的宿主模型。
  - 支持自定义**任务产物存储根目录**、查看文件占用和将任务移入回收站。
- **工程级可靠性与隔离**
  - 零第三方运行时依赖（Node.js >= 22 原生实现）。
  - 单写者文件锁（`owner.lock`）防并发冲突，支持损坏快照的事件日志重放与崩溃恢复。
  - 证据内容寻址（SHA-256），所有 Docker 资源自动注入任务标签并在任务结束时自动清理。

---

## 架构概览

```text
用户 ──▶ Main（DSH「漏洞挖掘模式」会话，仅含 7 个 vulfinder_* 控制工具）
           └─ VulfinderService（持久化图存储 + 异步队列调度 + owner.lock）
                └─ Planner（动态绑定子 Agent，维护意图图与工作记忆）
                     ├─ Builder  ──▶ 隔离 Docker 靶场（仅绑定 127.0.0.1）
                     ├─ Worker   ──▶ 并发源码审计 / 探测 / 证据采集
                     └─ Verifier ──▶ 独立复现 / CVSS 3.1 评级 / 生成漏洞报告
```

> 内部角色（Planner / Builder / Worker / Verifier）通过 DSH `agent/created` 钩子动态隔离工具集与角色人设，不会污染面向用户的模式选择器。

---

## 环境要求

- **Node.js** >= 22（插件核心无第三方运行时依赖）
- **DeepSeek Harness (DSH)**：宿主提供 `tools`、`subagents` 与模型服务（插件不直接读取任何 API 密钥）
- **Docker**（可选）：仅当需要 Builder 自动构建并运行本地源码靶场时需要

---

## 安装

本仓库已包含预构建的前端控制台产物（`client/`），安装后可直接使用，无需额外构建步骤。

### 1. 克隆仓库

```bash
git clone https://github.com/InfiniteLin/dsh-vulfinder.git
```

### 2. 添加到 DeepSeek Harness

- **图形界面**：在 DSH 中打开 **插件 → 添加插件**，选择克隆下来的 `dsh-vulfinder` 目录。
- **命令行**：在已配置 DSH profile 的终端中执行：

```bash
dsh plugin add <path-to>/dsh-vulfinder
```

### 3. 重启并启用模式

重启 DSH 后：
1. **新建一个会话**，在模式选择器中切换至 **「漏洞挖掘模式」**（已有旧会话不会自动切换模式）。
2. 在右侧边栏打开 **「漏洞控制台」** 即可实时查看任务进展。

---

## 快速开始

切换到 **「漏洞挖掘模式」** 后，直接用自然语言向 Main 描述目标、授权范围与约束条件即可。

### 示例 1：测试运行中的 Web 目标

> 帮我审计 `http://127.0.0.1:8080` 的未授权访问与越权漏洞，授权范围仅限 `127.0.0.1`，不要执行破坏性删除操作。

### 示例 2：审计本地代码仓库或 Benchmark 任务包

> 帮我审计本地目录 `D:\targets\demo-app` 中的安全漏洞，按其中的 `README.md` 规则进行测试，授权范围仅限本地 `127.0.0.1`。

启动后：
- Main 会调用 `vulfinder_start` 创建任务（传入 `task_dir` 绝对路径时，由 Planner / Builder / Worker 以只读方式查阅源码，Main 自身不读文件），并立即结束当前回合。
- 后台调度器将自动运行 Planner、Builder（如需起靶场）、Worker 与 Verifier。
- 仅在**任务完成**、**Docker 环境受阻（`paused_env`）**或**预算/模型异常暂停**时，插件才会主动唤醒 Main 向您汇报，避免无意义的轮询刷屏。

### 对话控制能力

您可以随时在对话中向 Main 下达控制指令，底层对应 7 个控制面工具：

| 工具 | 用途 |
|---|---|
| `vulfinder_start` | 创建并启动授权漏洞挖掘任务（支持可选只读 `task_dir`） |
| `vulfinder_status` | 查看任务当前状态、计数与最近里程碑 |
| `vulfinder_hint` | 向下一轮 Planner 注入人工提示、线索或新约束 |
| `vulfinder_config` | 调整任务级 Worker 并发上限（正整数或 `null` 不设上限） |
| `vulfinder_pause` | 暂停任务并中断在途子 Agent 与命令 |
| `vulfinder_resume` | 恢复已暂停的任务 |
| `vulfinder_cancel` | 终止任务并清理关联子会话与临时资源 |

---

## 漏洞控制台

### 侧边栏与独立窗口

- **侧边栏**：在 DSH 右侧边栏切换至 **「漏洞控制台」**，实时查看当前任务的意图图、发现、活动里程碑与宿主 Agent 会话树。
- **独立窗口**：点击控制台右上角的 **在独立窗口打开（↗）** 按钮，可在浏览器中以宽屏视图访问同一套控制台界面（`/vulfinder/app?taskId=<taskId>`）。

### 标准化漏洞报告与 CVSS 3.1 评级

- Worker 上报发现时默认为 `suspected`（待复核），避免仅凭 HTTP 200 或版本号产生误报。
- Planner 派发独立上下文的 Verifier 复现成功后，自动生成或升级标准化 Markdown 报告，保存在：
  ```text
  <storageDir>/tasks/<task-id>/artifacts/reports/<finding-id>.md
  ```
- 报告统一包含 6 个标准章节：`漏洞名称`、`影响版本范围`、`利用前置条件`、`使用效果`、`漏洞成因`、`PoC绝对路径`。
- 后端根据 Verifier 提交的 CVSS 3.1 基础向量自动计算分值与等级：**危急（9.0–10.0）**、**高危（7.0–8.9）**、**中危（4.0–6.9）**、**低危（0.1–3.9）**；不可利用、纯理论、不可复现或已有公开 PoC 的条目标记为「不计」。
- 在控制台的 **「发现」** 标签页或图谱发现节点中，可直接预览并下载漏洞报告及独立复核报告（Markdown），也可对跳过自动复核的条目手动触发复核。
- **人工复核**：支持为每条发现标注人工状态（待复核 / 已确认 / 误报 / 重复 / 证据不足 / 已修复 / 已提交）、附加备注并保留变更历史，同时支持按 CVSS、人工复核状态、自动复核状态或时间排序筛选。
- **费用与时间线**：提供 **「费用」** 与 **「时间线」** 视图，查看 Token/费用明细与任务关键事件脉络。

### 控制台设置与任务管理

点击控制台右上角 **设置** 图标可配置：
- **任务产物保存位置**：自定义存储根目录（例如 `D:\Vulfinder`），保存前自动校验写权限，立即对新任务生效且重启保留。
- **Worker 并发上限**：设置正整数或勾选「不设上限」（默认 `3`，同时约束 Verifier 队列并发），支持即时生效并保存为新任务默认值。
- **自动复核阈值**：设置自动派发 Verifier 的最低预估 CVSS 3.1 分值（默认 `4.0`，范围 `0–10`，`0` 表示全部自动复核）；低于阈值的条目可在发现列表按需手动触发复核。
- **运行策略**：配置单意图探索步数上限（默认 `200`，可不设上限）、临终收尾宽限时长（默认 `120s`）与冷分支折叠轮次（默认 `3` 轮），支持即时生效并保存为默认值。
- **控制台显示位置**：支持选择在侧边栏、主区域或两者同时显示控制台入口（`sidebar` / `center` / `both`）。
- **分角色模型配置**：为 Planner、Worker、Verifier、Builder 单独选择宿主可用模型（留空则继承宿主默认模型）。
- **任务归档与导入导出**：支持将任务归档切换、校验并导出/导入 `.zip` 归档包。
- **终止与移入回收站**　终止后任务仍在列表中。确认移入回收站后，任务从列表移除，整个任务目录移至原存储根目录的 `.trash/`。文件仍占用磁盘空间，外部工作区和会话历史会保留。
- **存储占用与维护**　在「设置 → 存储」选择已登记的目录，点击「统计存储占用」。页面分别列出任务文件和回收文件的大小，并支持清空回收站、清理缓存与迁移存储根目录。保留提醒只在查看统计时显示，以回收目录最后修改时间为准，默认 30 天，不会自动移除文件。
- **用量**　在「设置 → 任务」查看本轮时间预算、累计调用次数和已上报的 Token 数量。历史任务缺少计时信息时不推算已有用量。费用以账单为准。

---

## 安全边界

- **严格 Scope 校验**：所有 HTTP 请求均按授权 `scope` 执行 Host 级校验，并对**每一跳重定向**重新校验，防止 SSRF 或跳转越界。
- **目录与命令隔离**：
  - 文件读写与命令工作目录严格限制在任务独立的 `workspace/` 内，拒绝路径穿越与符号链接逃逸。
  - `task_dir` 对子 Agent 严格只读，拒绝绝对路径、`..` 与符号链接逃逸。
  - `run_command` 直接以 `argv` 数组执行，不经过 shell，受超时、100 KB 输出上限与 `AbortSignal` 约束，并对输出中的常见密钥/Token 模式做轻量脱敏。
- **Docker 隔离与防泄漏**：Builder 仅允许将容器端口发布到 `127.0.0.1`，禁止暴露至 `0.0.0.0`；所有任务容器、网络与卷均自动注入 `vulfinder.task` 标签并在任务结束时自动清理。
- **角色权限双层隔离**：子 Agent 仅注册本角色工具，且在工具执行层（`ToolRuntime`）再次校验角色权限，拒绝越权调用。
- **时间预算**　每轮默认 90 分钟，已有显式配置优先。计时从本轮开始，超时后在预算检查时进入 `paused_budget`，等待人工决定。该限额不代表累计运行时间或费用上限。

---

## 产物目录结构

```text
<defaultDir>/
  console-settings.json           # 保存设置和历史根目录，切换存储位置后仍留在默认目录
<storageDir>/
  .trash/                         # 已移出列表的任务，保留在各自原来的存储位置
  tasks/<task-id>/
    state.json                    # 任务图快照
    events.jsonl                  # 追加式事件日志（支持崩溃重放恢复）
    owner.lock                    # 单写者排他锁
    artifacts/
      evidence/<sha256>.json      # 内容寻址证据文件
      reports/<finding-id>.md     # 标准化 Markdown 漏洞报告
      tmp/                        # 命令输出临时文件
    workspace/                    # Worker / Verifier 隔离工作区（PoC、脚本、任务级工具）
    env/                          # Builder 隔离构建目录（Dockerfile / docker-compose.yml）
```

---

## 开发与测试

### 运行单元测试与集成测试

插件使用 Node.js 原生测试运行器，测试数量以当次输出为准。

```bash
npm test
```

### 前端控制台开发与构建

修改 `frontend/src` 后，需重新构建侧边栏与独立窗口两份产物并同步至 `client/`：

```bash
cd frontend
npm install
npm run dev                # 本地开发预览（内置演示数据）
npm run check              # TypeScript 类型检查
npm run build              # 构建侧边栏产物 -> frontend/dist/sidebar/index.js
npm run build:standalone   # 构建独立窗口产物 -> client/standalone.js
```

将 `frontend/dist/sidebar/index.js` 复制覆盖至 `client/index.js` 后，重启 DSH 即可加载新版侧边栏界面。

### 历史任务报告补生成

如需为历史任务补生成缺失的漏洞报告（只读补齐，不会启动或恢复任务）：

```bash
node scripts/backfill-reports.mjs --dir <storageDir>
```

### Standalone CLI（无宿主调试模式）

如需在不启动 DSH 宿主的情况下使用兼容模型桥进行本地联调，可使用内置 CLI：

```bash
# 终端 A：启动本地测试靶场
node scripts/fixture.mjs

# 终端 B：连接模型桥并启动任务
export VULFINDER_BRIDGE_ENDPOINT="http://127.0.0.1:<port>"
export VULFINDER_BRIDGE_TOKEN="<token>"
node scripts/cli.mjs start --dir .vulfinder --goal "检查本地靶场未授权访问" --scope 127.0.0.1
node scripts/cli.mjs status --dir .vulfinder
node scripts/cli.mjs list --dir .vulfinder
```

### 控制台 HTTP API 速查

插件在 DSH 本机回环 `webServer` 上提供以下接口（写操作校验同源 `Origin` 与 `Content-Type`）：

| 方法与路径 | 说明 |
|---|---|
| `GET /vulfinder/app` | 独立窗口控制台页面 |
| `GET /vulfinder/api/tasks` | 任务列表摘要 |
| `GET /vulfinder/api/state?taskId=` | 单任务完整图快照与运行状态 |
| `GET /vulfinder/api/report?taskId=&findingId=` | 读取单条漏洞报告（附加 `&download=1` 下载 `.md`） |
| `GET /vulfinder/api/verification-report?taskId=&findingId=` | 读取独立复核报告（附加 `&download=1` 下载 `.md`） |
| `GET /vulfinder/api/models` | 查询宿主可用模型目录 |
| `GET /vulfinder/api/presets` | 查询宿主可用预设列表 |
| `GET /vulfinder/api/costs` | 查询任务费用与 Token 用量明细 |
| `GET /vulfinder/api/timeline` | 查询任务时间线事件 |
| `GET /vulfinder/api/archive/check` | 校验任务归档状态 |
| `GET /vulfinder/api/archive/export` | 导出任务为 `.zip` 归档包 |
| `GET /vulfinder/api/settings` | 读取存储目录、默认并发、复核阈值、显示位置与分角色模型设置 |
| `GET /vulfinder/api/storage-usage` | 按已登记的目录序号读取文件大小统计和最近修改的回收记录，仅在用户请求时统计 |
| `POST /vulfinder/api/settings` | 修改新任务的产物存储根目录 |
| `POST /vulfinder/api/placement` | 修改控制台显示位置（`both` / `center` / `sidebar`） |
| `POST /vulfinder/api/config` | 修改任务或默认的 Worker 并发上限 |
| `POST /vulfinder/api/verify-threshold` | 修改任务或默认的自动复核 CVSS 阈值 |
| `POST /vulfinder/api/runtime-policy` | 修改任务或默认的运行策略（探索步数上限、收尾宽限、冷分支折叠） |
| `POST /vulfinder/api/verify` | 手动为单条漏洞发现派发独立复核 |
| `POST /vulfinder/api/finding-human-review` | 更新漏洞发现的人工复核状态与备注（保留历史记录） |
| `POST /vulfinder/api/finding-human-verify` | 快捷更新漏洞发现的人工核实标记 |
| `POST /vulfinder/api/archive/toggle` | 切换任务归档状态 |
| `POST /vulfinder/api/archive/import` | 导入任务 `.zip` 归档包 |
| `POST /vulfinder/api/storage-empty-trash` | 清空回收站目录 |
| `POST /vulfinder/api/storage-clear-cache` | 清理存储缓存文件 |
| `POST /vulfinder/api/storage-migrate-root` | 迁移任务产物存储根目录 |
| `POST /vulfinder/api/role-models` | 修改任务或默认的分角色模型配置 |
| `POST /vulfinder/api/pause` | 暂停指定任务 |
| `POST /vulfinder/api/resume` | 恢复已暂停的任务 |
| `POST /vulfinder/api/cancel` | 终止指定任务并清理关联会话 |
| `POST /vulfinder/api/delete` | 终止并将任务目录移至原存储根目录的 `.trash/`，保留磁盘文件 |
| `GET /vulfinder/health` | 插件存活检查 |

---

## 开源协议与致谢

本项目采用 **GNU Affero General Public License v3.0 (AGPL-3.0)** 许可协议发布，完整协议见 [LICENSE](LICENSE)。

本项目的 Planner / Worker 提示词契约、意图图不变量与部分调度设计移植并改写自开源项目 [ARTEX](https://github.com/Autumn-27/artex)（AGPL-3.0），未嵌入 ARTEX 的 Go / PostgreSQL / Next.js 运行时代码。详细的改编范围与版权声明请见 [NOTICE](NOTICE)。

---

## Star History

<a href="https://www.star-history.com/#InfiniteLin/dsh-vulfinder&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=InfiniteLin/dsh-vulfinder&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=InfiniteLin/dsh-vulfinder&type=Date" />
   <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=InfiniteLin/dsh-vulfinder&type=Date" />
 </picture>
</a>
