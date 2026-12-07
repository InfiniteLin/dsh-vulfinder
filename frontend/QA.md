# 前端验收记录

记录始于 2026-12-05，后续更新见各节。初版仅涉及前端；漏洞发现连线更新补充了后端快照字段，并同步项目内客户端产物。未修改 DSH 安装配置。

## 复用任务管理为 Agent会话（2026-12-06）

- 阅读本机安装的 Better Sidebar 0.32.1 公共服务类型、`builtins/tabs.tsx` 的 `subagent` 描述和 `SubagentView.tsx`。集成使用公开 `getTab/subscribe` 接口，直接渲染注册描述的 `component`，没有导入或复制其内部实现，也未改动原插件。
- 控制台增加“Agent会话”标签（活动右侧）；sidebar 入口保留宿主完整 props，嵌入时仅更新可见状态。原组件接收同一个 ctx、store、scope 和跳转回调，展示宿主当前会话的任务管理。首次打开后保持挂载，切换内层标签时 visible=false；缺失组件或上下文时明确提示。独立窗口与演示页不具备原生上下文，不展示仿造会话树。
- 控制台通用按钮、文本与滚动条样式排除 `.vf-native-surface` 后代，避免覆盖原生组件的模块样式；360px 标签栏可用。
- `check-sidebar.mjs` 检查新标签及宿主 props 的引用身份。Playwright Edge 使用构建后的真实 sidebar bundle 和模拟宿主描述（测试桩，不是任务管理替代实现）运行 `check-agent-sessions-browser.js`，检查晚注册 / 移除、可见状态、会话切换、折叠状态保留、跳转回调、CSS 隔离和订阅 / 插件清理，均通过。原控制台 `check-browser.js` 交互回归也通过。
- TypeScript、网页与 sidebar 构建、ModuleLoader 检查、独立窗口构建通过；项目客户端已同步。本轮没有在真实 Harness 界面重载验收，需重载客户端使用更新。测试页日志只有 favicon 404。

## 任务产物存储设置（2026-12-06）

- 设置面板增加根目录输入、新任务路径预览、当前任务实际目录、保存进度 / 结果 / 错误与填入默认路径。根目录下仍按 `tasks/<task-id>` 存储。
- `StorageSettings` 将配置固定保存在原始插件目录的 `console-settings.json`，实际创建并写入临时探针检查权限，再原子保存。失败不替换原配置；新任务动态读取当前根目录，旧任务与运行中任务不搬迁，历史根目录保留以供浏览及 Main 工具附加任务。
- `storage-settings.test.mjs`、`http.test.mjs`、`plugin.test.mjs` 共 9 项通过：配置重新读取、中文路径、非法 / 文件目标拒绝、探针清理、HTTP 写入限制、历史任务读取、实际 Main 工具启动使用新根目录，以及切换后任务原位置不变、重新注册工具仍可附加旧任务。
- `storage-preview-fixture.mjs` 以临时目录运行真实 HTTP handler，并提供构建后的独立控制台。Playwright Edge 运行 `check-storage-browser.js` 通过：真实保存、错误保留草稿和旧配置、关闭重开 / 刷新回显、恢复默认、旧任务目录不变、480px 无横向溢出。无网络 mock，没有改写用户真实 profile 配置。人工检查截图 `output/playwright/storage-settings.png`。浏览器日志中的 400 是预期的非法路径测试，另有宿主测试页 favicon 的 404。
- 网页、侧栏、独立窗口构建和 ModuleLoader 检查通过。项目客户端产物已同步，真实 Harness 未重启；初次升级需重启后使用新设置接口，此后保存路径即时生效。
- 测试服务与浏览器已停止。临时目录 `<TEMP>\vulfinder-ui-settings-*` 的递归删除被执行策略以 `blocked by policy` 拦截，未提供具体原因，因此保留少量测试文件；没有尝试绕过策略。

## 事实支撑漏洞发现（2026-12-06）

- `report_finding` 增加 `fact_ids`；Worker 提示词要求先记录支撑观测并明确引用。后端检查事实存在、拒绝错误类型及不存在 ID、去重后保存 `factIds`。旧调用省略时保存空列表，不推断支撑关系，不改变确认机制。
- 快照、`graph_overview` 和 `list_findings` 返回明确事实引用；快照同时返回事实的证据 ID。快照 / 图摘要的最近事实窗口保留被漏洞引用的旧事实。
- 图中来源意图使用虚线，事实支撑使用红色实线；跨层来源线绕开事实卡片。漏洞详情列出可点击支撑事实，事实详情展示证据索引，历史无引用记录显示未关联。
- `runtime.test.mjs`、`http.test.mjs`、`e2e.test.mjs` 共 11 项检查通过，包括同一意图 / 共用证据不自动关联、非法引用拒绝、旧调用兼容及被引用旧事实跨窗口保留。
- Playwright 使用 Edge 完成 `check-fact-support-browser.js` 和 `check-finding-links-browser.js`：支撑边与来源边样式、选择高亮、事实与来源跳转、证据索引、派生后续意图、重复边去重及无效引用不生线。默认 Chrome 在启动时退出，切换 Edge 后检查通过。人工查看截图：`output/playwright/fact-support.png`。
- 已同步项目内侧栏与独立窗口产物；本轮未重启真实 DSH，需重启后加载新接口、工具定义和 Worker 提示词。没有自动改写历史任务的语义关联。

## 漏洞发现来源连线（2026-12-06）

- 根因：持久化 finding 已保存 `intentId`，但 `dashboardFromState` 序列化时漏掉该字段。现已补回，前端从来源意图向发现画红色“发现”箭头；点击发现高亮上游，详情中的关联入口可跳回来源意图。
- `test/http.test.mjs` 新增持久化任务的 API 检查，确认 finding 来源、证据引用保留，缺少来源返回 null；`test/e2e.test.mjs` 检查脚本化模型经真实工具报告发现后，活动任务快照保留来源字段。两份文件共 5 项测试通过。
- `scripts/check-finding-links-browser.js` 检查连线渲染、上游高亮、来源跳转、发现继续派生意图及重复边去重。对缺失来源和不存在的来源意图，不生成虚假连线。截图人工查看：`output/playwright/finding-links.png`。
- 同步侧栏与独立窗口构建。真实 DSH 未重启，需同时加载更新后的接口和客户端才能看到已有任务的连线。

## 拖动选字与 Ctrl 滚轮（2026-12-06）

- 仅画布内禁用文字选择和原生拖放，详情面板仍可选择文字。从节点上拖动也会平移画布；移动超过 4px 后抑制本次点击，避免拖动误打开详情，普通点击保留。
- 画布用非被动原生 wheel 监听器阻止宿主页面默认缩放；Ctrl / Meta 加滚轮以鼠标位置为中心缩放画布，范围沿用 5%–160%。普通滚轮和 Shift 滚轮保持横向 / 纵向平移，监听器随画布卸载清理。
- `scripts/check-canvas-input-browser.js`：实际鼠标从节点文字上拖动，没有选字和详情误触，位移正确，普通点击仍可打开详情；检查 Ctrl 滚轮放大 / 缩小、鼠标锚点不偏移、阻止浏览器默认缩放及画布外不拦截。另有实际按住 Control 并滚动鼠标的检查。
- 同时运行 `check-drag-browser.js`、`check-horizontal-browser.js`，核对松开 / 取消拖动及横向浏览回归；构建后同步项目内两个客户端产物。本轮未重启真实 DSH。

## 拖动空值错误回归

- 修复前，Playwright 将多次 `pointermove` 与 `pointerup` 放在同一浏览器任务中，可复现 `Cannot read properties of null (reading 'ox')`。
- 原因是 React 延迟执行状态更新时，拖动引用已被结束事件清空。修复为在事件处理时计算坐标，更新函数仅使用这些数值；滚轮增量也提前读取，丢失指针捕获时结束拖动。
- 同一脚本 `scripts/check-drag-browser.js` 修复后通过：松开鼠标和取消拖动均不报错，最终位移准确，取消后的移动不会继续拖动画布。
- 网页构建、侧栏 ModuleLoader 检查、独立窗口构建通过；项目 `client/index.js` 与新侧栏产物 hash 一致。当前代码的任务 URL 参数初始化需要浏览器对象，已补齐原有 VM 检查中的 `URLSearchParams` 与 `window.location` 模拟。

## 横向生长

- 图谱改为从左向右分层，同层分支上下排列；依照上游节点的位置排序分支，减少连线交叉。连线从上游右侧连接到下游左侧。
- 默认阅读视图保留节点字号，滚轮横向浏览，Shift 加滚轮纵向浏览；全图视图同时适应宽高。任务图增长不主动重置正在浏览的位置。
- `scripts/check-horizontal-browser.js` 验证演示图全部箭头从左向右、窄侧栏缩放、横向 / 纵向滚轮及从列表跳转后的节点可见性。同时运行拖动结束 / 取消回归。截图人工查看：`output/playwright/horizontal-480.png`、`output/playwright/horizontal-overview.png`。

## 已完成

- `npm run build`：TypeScript 检查、Vite 网页构建、DSH 侧栏 bundle 构建通过。
- `npm run check:sidebar`：在模拟 ModuleLoader 中执行真实侧栏 bundle，确认只依赖宿主 `react`，注册正确 tab，能通过 React 服务端渲染，隐藏时不输出控制台，清理函数可注销 tab。初检发现了额外 `react/jsx-runtime` 依赖，已通过明确的侧栏 JSX 构建配置消除。
- Playwright Chromium：搜索、清除搜索、状态筛选、列表 / 图谱切换、节点详情、上下游高亮、发现定位、证据 ID 展开、活动记录。
- 场景切换：运行中、模型暂停、完成、空图。确认暂停时无运行 Agent，完成进度正确，空图显示说明。
- 480×900 与 360×800 默认亮色：白色背景、浅灰分隔、蓝色强调；没有页面横向溢出，小侧栏图谱占据剩余高度；页面无左侧介绍区或外层预览框。检查图谱适应宽度与全图缩放，截图人工查看。额外验证了明暗切换后可恢复亮色。
- 真实前端请求逻辑 + Playwright 模拟 HTTP：成功读取 API 形状的快照，轮询遇到 503 时保留上一份快照并标注，点击重试后恢复。此项没有连接真实 DSH 服务。

浏览器检查脚本：`scripts/check-browser.js`、`scripts/check-live-browser.js`。它们是 Playwright CLI 的 `run-code --filename` 输入，运行时先启动本地 5173 开发服务并打开浏览器 session。

截图（本地生成、已忽略提交）：

- `output/playwright/sidebar-final-480-light.png`：480px 默认亮色，默认阅读缩放。
- `output/playwright/compact-480-light.png`：480px 默认亮色，全图。
- `output/playwright/compact-360-light.png`：360px 浅色，全图。

## 尚未执行

本次未重启真实 DeepSeek Harness，也未对其已加载的客户端做现场验证。项目内客户端文件已更新；宿主需重新加载客户端代码后生效。浏览器回归与模拟 ModuleLoader 验证不能替代宿主内验收。
# 任务切换精简（2026-12-06）

- 原生 select 改为侧栏内的搜索浮层：单行入口、双行任务名、当前项标记、状态、任务 ID、更新时间。任务名与 ID 均可搜索，长内容不横向溢出，列表在浮层内滚动。支持键盘导航、Esc、选中后返回入口焦点及点击外部关闭。
- 删除任务范围副标题、完成进度条和 reason / goal_met 展示条，保留同步错误提示；任务状态移至入口，范围仍在目标节点详情中。
- `check-task-switcher-browser.js` 使用真实界面与模拟 API，覆盖 16 个中英文长任务、相同任务名的 ID 区分、搜索与无结果、键盘切换、焦点恢复、点击外部关闭、空列表，以及 360 / 480 / 1180px 布局和滚动。截图 `output/playwright/task-switcher-360.png`、`task-switcher-480.png` 人工检查通过。
- `check-browser.js` 更新为新入口交互，图谱 / 列表、筛选、发现 / 证据、活动、暂停 / 完成 / 空图、明暗切换和窄侧栏回归通过。TypeScript、网页与侧栏构建、ModuleLoader 检查、独立窗口构建通过。项目客户端已同步，真实 Harness 未重载。

## 每条发现的 CVE 申报草稿（2026-12-06）

- 生成链路在 `addFinding` 内统一执行：先原子写入独立 Markdown 文件，再持久化发现。Worker 可通过 `report` 传入 CVE 申报字段；旧调用仍可用，未知信息保留待补充。报告含复现步骤、事实、证据文件路径和 SHA-256，区分待验证和 Worker 自报确认，不分配 CVE ID、不自动提交。
- `TaskStore.open` 补齐历史报告，不改事件 / 快照，不覆盖人工文件。`scripts/backfill-reports.mjs` 支持读取存储设置和历史根目录；本机实际 5 个任务、14 条发现已补生成 14 份报告，无错误。
- `finding-reports.test.mjs` 覆盖一发现一文件、字段与证据、未知信息和脱敏、非法元数据、文件写入失败不持久化发现、历史补生成、人工修改保留、并发、真实 HTTP 预览 / 下载、HEAD 和非法标识。全量后端 61 项通过。同步修正旧 app 资产检查中对已删除原生 task-select 的断言。
- `reports-preview-fixture.mjs` 运行真实 HTTP handler 和构建后的独立控制台；`check-report-browser.js` 检查真实文件读取、下载逐字一致、失败 / 重试、图节点入口、Esc 和 360 / 480px 布局。预览把有限 Markdown 格式转为 React 文本节点，不解释 HTML；下载保持原文。截图 `output/playwright/finding-report-360.png`、`finding-report-480.png` 人工检查。
- 网页 / 侧栏 / 独立窗口构建与 ModuleLoader 检查通过；项目客户端同步。真实 Harness 未重启，需要重启加载新服务端和 Worker 契约。测试中的 503 为主动模拟读取故障，另有 favicon 404。

## 发现漏洞的 Worker 撰写报告（2026-12-06）

- 新 `report_finding` 必须提交 `report_markdown`：正文由发现漏洞的 Worker 编写，后端仅校验必备非空章节、脱敏并原样保存。正文随 finding 事件 / 快照持久化，丢失产物文件时从该正文恢复，不再用模板替代新报告。
- 角色提示词列出 CVE 正文章节，要求案例分析、根因、影响、真实 PoC / 观察结果和已有证据引用，不转交 Planner / Main 代写。结构化 `report` 仍为可选索引。
- 控制台入口和报告预览标注“Worker 撰写”或“历史模板草稿”。之前补生成的 14 份文件保留，其元数据明确属于历史模板，不宣称来自原 Worker；未知信息保持未知。
- 后端检查包括缺失 / 空正文、缺失章节、只有空标题、保存内容与 Worker 输入逐字一致（脱敏除外）、来源 intent、持久化及文件恢复、旧草稿不覆盖。能力测试原先用系统提示词任意出现 Planner 来判断角色，新 Worker 提示词提到该角色后产生误判；改为识别角色声明 `You are the Planner`。
- 真实 HTTP fixture 上运行报告预览 / 下载回归，确认 Worker 来源标识及下载与磁盘内容一致；同时检查读取失败 / 重试、节点入口及 360 / 480px 布局。界面 / 侧栏 / 独立窗口构建及 ModuleLoader 检查通过。宿主未自动重启；需重启加载本轮新契约。

## 控制台终止任务（2026-12-06）

- 任务选择框右侧增加紧凑“终止”按钮，直接操作当前任务；处理中防重复点击 / 切错任务，失败可重试，成功显示已终止，无任务 / 已完成 / 已终止禁用。选择浮层仍占满侧栏可用宽度。演示源只修改演示状态。
- `POST /api/cancel` 仅接受同源 JSON 写入，按任务合并并发操作。历史暂停任务用无模型的 control-only 句柄取消，不启动调度、不夺取其他进程的任务。终止等待 Main、Planner、独立 Worker、已知可续接子会话空闲，取消能力准备及排队工作，保留已有产物和会话记录。
- 修复启动竞态及异步 dispose 仅设标记未等完成的问题，重试保留失败清理句柄；记录独立 Worker 运行时和所属子会话，清理期间禁止队列再次派发。取消后持有 / 重新取得所有权再结算未完成意图；部分清理失败不返回全部成功。
- `termination.test.mjs`：晚启动、异步清理等待、Main / Planner / Worker 全部终止、排队 Worker 不启动、重复请求复用、已完成的可续接会话、无关会话不受影响、历史无模型取消、部分失败可重试、HTTP 方法 / JSON / 来源 / 参数检查及其他进程所有权拒绝。全量后端 68 项通过。
- 浏览器以真实 HTTP handler 和服务配合受控宿主 Agent fixture，验证一次真实取消、失败重试、按钮禁用、等待主 / 子会话清理、队列归零和 360px 无溢出；没有取消用户真实任务。`check-browser.js` 与任务切换长列表回归通过；截图 `output/playwright/task-terminated-360.png` 人工查看。
- 能力去重测试原先仅等 active 状态，在依赖意图尚未完成解阻塞时就断言 pending；改为等待对应准备操作整体完成再断言。网页 / 侧栏 / 独立窗口构建及 ModuleLoader 检查通过。客户端同步，真实 Harness 未重启，本轮更新需重启加载新接口。

## Worker 并发设置（2026-12-06）

- 设置页增加并发数量、不设上限、当前任务 / 新任务默认值及保存反馈。新任务初始默认 3，旧任务显式的 2 等值保留；当前未结束任务立即应用，无任务 / 已结束仅保存默认。输入非法时禁用保存，失败保留草稿并可重试；轮询或保存路径不会覆盖未提交的并发草稿。
- `defaultWorkerLimit` 与存储根目录共存于原始 `console-settings.json`，两类保存串行并保留彼此字段；Main 新任务读取保存的默认值。`null` 为不设上限，持久化、API、Main 工具、Planner 增量和控制台展示均保留此语义。移除旧 1–8 限制；调度按无限容量释放排队工作，调低上限保留正在运行的工作。
- 当前任务修改串行执行并验证所有权；历史暂停任务通过 control-only 句柄配置，不加载模型或启动调度。Verifier 队列沿用共用此数值、分别计数的现有行为。独立模型路径按实际任务上限选择批次。
- `worker-limits.test.mjs`：默认 3、空值持久化、非法值拒绝、目录变更保留并发配置、Main 新任务 / null 工具参数、超过 8 个 Worker 调度、调低上限排队、历史任务修改不恢复、默认值单独保存、独立模型路径无限批次。全量后端 88 项通过。
- `worker-settings-preview-fixture.mjs` 使用真实 HTTP handler / 服务和测试子 Agent，`check-worker-settings-browser.js` 验证固定数量保存、无限模式启动全部 9 个 Worker、重载回显、失败 / 重试、调低上限不打断、无任务只改默认及 360px 无溢出。用户真实配置和任务未改动。日志 500 是主动模拟失败，另有 favicon 404。
- 网页、侧栏、独立窗口构建与 ModuleLoader 检查通过。截图 `output/playwright/worker-settings-unlimited-480.png`、`worker-settings-360.png` 人工查看；项目客户端同步，真实 Harness 未重启，需重启加载新版接口。



## 2026-12-06 删除能力登记与依赖阻塞机制

删除能力目录、依赖筛选和等待提示。Worker/Verifier 直接通过命令选择、安装、验证和使用工具；不迁移或修复历史任务。后端覆盖普通命令安装本地 npm 分析工具、复用执行、安装失败后继续执行、移除角色工具和调度条件；没有下载外部分析器。前端完成 TypeScript/Vite 构建、standalone 构建和 ModuleLoader/SSR 检查。
