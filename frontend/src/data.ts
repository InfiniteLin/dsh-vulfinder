import type {
  ArchiveImportResult,
  ArchiveIntegrityReport,
  ConsolePlacement,
  DataSource,
  HostModelsCatalog,
  HumanReview,
  HumanReviewStatus,
  RoleModels,
  RuntimePolicy,
  Snapshot,
  StorageSettings,
  TaskCostReport,
  TaskTimelineReport,
} from "./types";
import { placementStore } from "./placement";

const stamp = "2026-12-05T10:24:00Z";
export const demoSnapshot: Snapshot = {
  taskId: "demo-auth-review",
  goal: "审计应用的身份认证与访问控制",
  status: "running",
  active: true,
  scope: ["http://localhost:3000"],
  constraints: ["仅测试本地授权环境", "保留可复现的请求证据"],
  createdAt: "2026-12-05T10:12:00Z",
  updatedAt: stamp,
  workerLimit: 3,
  workerQueueDepth: 1,
  intents: [
    {
      id: "intent-01",
      summary: "梳理认证入口与路由边界",
      status: "done",
      priority: 8,
      attempts: 1,
      parentIds: [],
      origin: "planner",
      result: { summary: "已定位登录入口、会话校验与管理接口。" },
    },
    {
      id: "intent-02",
      summary: "验证管理接口的权限校验",
      status: "running",
      priority: 9,
      attempts: 1,
      parentIds: ["fact-01"],
      origin: "planner",
      checkpoint: { step: "对比普通用户与管理员的请求响应" },
    },
    {
      id: "intent-03",
      summary: "检查会话令牌的失效机制",
      status: "running",
      priority: 7,
      attempts: 1,
      parentIds: ["fact-02"],
      origin: "planner",
    },
    {
      id: "intent-04",
      summary: "测试跨账户资源访问边界",
      status: "pending",
      priority: 8,
      attempts: 0,
      parentIds: ["fact-01"],
      origin: "planner",
    },
    {
      id: "intent-05",
      summary: "复核退出后的令牌可用性",
      status: "pending",
      priority: 6,
      attempts: 0,
      parentIds: ["fact-03"],
      origin: "planner",
    },
  ],
  facts: [
    {
      id: "fact-01",
      summary: "发现 /api/admin 用户管理入口",
      confidence: "observed",
      intentId: "intent-01",
    },
    {
      id: "fact-02",
      summary: "认证使用 Cookie 会话令牌",
      confidence: "observed",
      intentId: "intent-01",
    },
    {
      id: "fact-03",
      evidenceIds: ["evidence-demo-01", "evidence-demo-02"],
      summary: "退出登录仅清除客户端 Cookie",
      confidence: "inferred",
      intentId: "intent-03",
    },
  ],
  findings: [
    {
      id: "finding-01",
      factIds: ["fact-03"],
      intentId: "intent-03",
      title: "退出后会话令牌可能仍然有效",
      status: "suspected",
      evidenceIds: ["evidence-demo-01", "evidence-demo-02"],
    },
  ],
  edges: [],
  activeAgents: [
    { key: "planner", role: "planner", label: "Planner", startedAt: stamp },
    {
      key: "worker-01",
      role: "worker",
      label: "Worker 01",
      intentId: "intent-02",
      startedAt: stamp,
    },
    {
      key: "worker-02",
      role: "worker",
      label: "Worker 02",
      intentId: "intent-03",
      startedAt: stamp,
    },
  ],
  milestones: [
    {
      seq: 7,
      at: "2026-12-05T10:24:00Z",
      name: "intent_started",
      detail: "开始准备跨账户测试数据",
    },
    {
      seq: 6,
      at: "2026-12-05T10:23:40Z",
      name: "finding_reported",
      detail: "记录一条待验证的会话失效问题",
    },
    {
      seq: 5,
      at: "2026-12-05T10:22:10Z",
      name: "worker_started",
      detail: "Worker 02 开始检查会话令牌",
    },
    {
      seq: 4,
      at: "2026-12-05T10:21:20Z",
      name: "intent_done",
      detail: "认证入口梳理完成，产出 2 条事实",
    },
  ],
  totals: { intents: 5, facts: 3, findings: 1, evidence: 6 },
  usage: { calls: 18, inputTokens: 24680, outputTokens: 4820 },
  stats: { agentRuns: 4, toolCalls: 27 },
};
const cancelledDemoTasks = new Set<string>();
const pausedDemoTasks = new Set<string>();
const resumedDemoTasks = new Set<string>();
const deletedDemoTasks = new Set<string>();
const demoWorkerLimits = new Map<string, number | null>();
const demoRoleModelsByTask = new Map<string, RoleModels>();
const demoVerifyMinScoreByTask = new Map<string, number>();
const demoRuntimePolicyByTask = new Map<string, RuntimePolicy>();
const demoForcedVerifications = new Set<string>();
const demoHumanReviews = new Map<string, HumanReview>();
const demoArchivedTasks = new Map<string, string>();
const demoModelsCatalog: HostModelsCatalog = {
  available: true,
  defaultModel: "deepseek/deepseek-chat",
  models: [
    { value: "deepseek/deepseek-chat", provider: "deepseek", providerName: "DeepSeek", id: "deepseek-chat", name: "DeepSeek Chat" },
    { value: "deepseek/deepseek-reasoner", provider: "deepseek", providerName: "DeepSeek", id: "deepseek-reasoner", name: "DeepSeek Reasoner" },
  ],
};
function scenario(id: string): Snapshot {
  const base = baseScenario(id);
  const withLimit = demoWorkerLimits.has(id) ? { ...base, workerLimit: demoWorkerLimits.get(id)! } : base;
  const withModels = demoRoleModelsByTask.has(id) ? { ...withLimit, roleModels: demoRoleModelsByTask.get(id)! } : withLimit;
  const withThreshold = {
    ...withModels,
    verifyMinScore: demoVerifyMinScoreByTask.get(id) ?? demoSettings.defaultVerifyMinScore ?? 4.0,
    runtimePolicy: demoRuntimePolicyByTask.get(id) ?? demoSettings.defaultRuntimePolicy ?? {
      maxWorkerExploreSteps: 200,
      workerWrapupGraceSeconds: 120,
      coldDebounceRounds: 3,
    },
  };
  const archivedAt = demoArchivedTasks.get(id) ?? null;
  const snapshot = {
    ...withThreshold,
    archived: Boolean(archivedAt),
    archivedAt,
    findings: withThreshold.findings.map((f) => {
      const forced = demoForcedVerifications.has(`${id}:${f.id}`);
      const review: HumanReview = demoHumanReviews.get(`${id}:${f.id}`) ?? {
        status: "pending",
        note: "",
        reviewedAt: null,
        history: [],
      };
      const verified = review.status === "confirmed" || review.status === "fixed" || review.status === "submitted";
      return {
        ...f,
        ...(forced ? { verification: { ...(f.verification ?? {}), status: "verifying" as const } } : {}),
        humanReview: review,
        humanVerified: verified,
        humanVerifiedAt: verified ? review.reviewedAt : null,
      };
    }),
  };
  if (cancelledDemoTasks.has(id)) {
    return { ...snapshot, status: "cancelled", terminationStatus: "complete", active: false, reason: "cancelled_by_user", activeAgents: [], workerQueueDepth: 0,
      intents: snapshot.intents.map(intent => ["pending", "running"].includes(intent.status) ? { ...intent, status: "cancelled" } : intent) };
  }
  if (pausedDemoTasks.has(id)) {
    return { ...snapshot, status: "paused", active: false, reason: "paused_by_user", activeAgents: [],
      intents: snapshot.intents.map(intent => intent.status === "running" ? { ...intent, status: "pending" } : intent) };
  }
  if (resumedDemoTasks.has(id) && snapshot.status !== "running") {
    return { ...snapshot, status: "running", active: true, reason: null, goalMet: false };
  }
  return snapshot;
}
function baseScenario(id: string): Snapshot {
  const copy = structuredClone(demoSnapshot);
  if (id === "demo-empty")
    return {
      ...copy,
      taskId: id,
      goal: "等待 Planner 创建第一个意图",
      status: "running",
      intents: [],
      facts: [],
      findings: [],
      activeAgents: [],
      milestones: [],
      totals: {},
      usage: { calls: 0, inputTokens: 0, outputTokens: 0 },
      stats: {},
      workerQueueDepth: 0,
    };
  if (id === "demo-paused")
    return {
      ...copy,
      taskId: id,
      status: "paused_model",
      reason: "模型服务暂时不可用，任务已暂停，等待用户指示。",
      activeAgents: [],
      intents: copy.intents.map((i) => ({
        ...i,
        status: i.status === "running" ? "pending" : i.status,
      })),
    };
  if (id === "demo-complete")
    return {
      ...copy,
      taskId: id,
      goal: "认证边界检查已完成",
      status: "done",
      goalMet: true,
      activeAgents: [],
      workerQueueDepth: 0,
      intents: copy.intents.map((i) => ({ ...i, status: "done" })),
    };
  return copy;
}
let demoSettings: StorageSettings = {
  defaultWorkerLimit: 3,
  defaultRoleModels: { planner: null, worker: null, verifier: null, builder: null },
  defaultVerifyMinScore: 4.0,
  defaultRuntimePolicy: {
    maxWorkerExploreSteps: 200,
    workerWrapupGraceSeconds: 120,
    coldDebounceRounds: 3,
  },
  consolePlacement: "both",
  storageDir: "D:\\Vulfinder",
  tasksDir: "D:\\Vulfinder\\tasks",
  defaultDir: "D:\\Vulfinder",
  settingsFile: "D:\\Vulfinder\\console-settings.json",
  storageRoots: ["D:\\Vulfinder"],
};
export const demoSource: DataSource = {
  kind: "demo",
  async models() {
    return structuredClone(demoModelsCatalog);
  },
  async configureRoleModels(taskId, roleModels) {
    const next = structuredClone(roleModels);
    demoSettings = { ...demoSettings, defaultRoleModels: next };
    if (taskId) demoRoleModelsByTask.set(taskId, next);
    return { roleModels: next, defaultRoleModels: next, appliedToTask: Boolean(taskId) };
  },
  async configureVerifyThreshold(taskId, verifyMinScore) {
    demoSettings = { ...demoSettings, defaultVerifyMinScore: verifyMinScore };
    if (taskId) demoVerifyMinScoreByTask.set(taskId, verifyMinScore);
    return { verifyMinScore, defaultVerifyMinScore: verifyMinScore, appliedToTask: Boolean(taskId) };
  },
  async configureRuntimePolicy(taskId, runtimePolicy) {
    const next = structuredClone(runtimePolicy);
    demoSettings = { ...demoSettings, defaultRuntimePolicy: next };
    if (taskId) demoRuntimePolicyByTask.set(taskId, next);
    return { runtimePolicy: next, defaultRuntimePolicy: next, appliedToTask: Boolean(taskId) };
  },
  async configurePlacement(placement: ConsolePlacement) {
    demoSettings = { ...demoSettings, consolePlacement: placement };
    placementStore.set(placement);
    return { consolePlacement: placement };
  },
  async verifyFinding(taskId, findingId) {
    demoForcedVerifications.add(`${taskId}:${findingId}`);
    return { findingId, status: "verifying", queued: false };
  },
  async setFindingHumanReview(taskId, findingId, update) {
    const key = `${taskId}:${findingId}`;
    const prev: HumanReview = demoHumanReviews.get(key) ?? {
      status: "pending",
      note: "",
      reviewedAt: null,
      history: [],
    };
    const at = new Date().toISOString();
    const nextStatus: HumanReviewStatus = update.status ?? prev.status;
    const nextNote = update.note !== undefined ? update.note.trim() : prev.note;
    const changed = nextStatus !== prev.status || nextNote !== prev.note;
    const nextHistory = changed
      ? [...prev.history, { at, fromStatus: prev.status, toStatus: nextStatus, note: nextNote }]
      : [...prev.history];
    const nextReview: HumanReview = {
      status: nextStatus,
      note: nextNote,
      reviewedAt: nextStatus === "pending" && !nextNote ? null : at,
      history: nextHistory,
    };
    demoHumanReviews.set(key, nextReview);
    const verified = nextStatus === "confirmed" || nextStatus === "fixed" || nextStatus === "submitted";
    return {
      taskId,
      findingId,
      humanReview: nextReview,
      humanVerified: verified,
      humanVerifiedAt: verified ? nextReview.reviewedAt : null,
    };
  },
  async setFindingHumanVerified(taskId, findingId, verified) {
    return this.setFindingHumanReview!(taskId, findingId, { status: verified ? "confirmed" : "pending" });
  },
  async timeline(id): Promise<TaskTimelineReport> {
    const s = scenario(id);
    const items: TaskTimelineReport["items"] = [
      {
        id: "demo-tl-1",
        seq: 1,
        at: "2026-12-05T09:00:00Z",
        category: "lifecycle",
        severity: "info",
        kind: "task_created",
        title: "任务创建",
        summary: s.goal,
        error: null,
        important: true,
        snapshot: { status: "running", envStatus: "idle", intentsTotal: 0, intentsDone: 0, intentsRunning: 0, intentsFailed: 0, factsTotal: 0, findingsTotal: 0, verifiedTotal: 0, toolCalls: 0, modelCalls: 0, inputTokens: 0, outputTokens: 0 },
        cost: { cumulativeCost: 0.04, deltaCost: 0.04, cumulativeTokens: 91900, deltaTokens: 91900, symbol: "¥", priced: true, source: "meter" },
        detail: { goal: s.goal },
      },
      {
        id: "demo-tl-2",
        seq: 4,
        at: "2026-12-05T09:02:00Z",
        category: "environment",
        severity: "success",
        kind: "env_ready",
        title: "环境初始化完成",
        summary: "本地 Docker 靶机就绪：http://127.0.0.1:3000",
        error: null,
        important: true,
        snapshot: { status: "running", envStatus: "ready", intentsTotal: 1, intentsDone: 0, intentsRunning: 1, intentsFailed: 0, factsTotal: 0, findingsTotal: 0, verifiedTotal: 0, toolCalls: 8, modelCalls: 4, inputTokens: 42000, outputTokens: 3200 },
        cost: { cumulativeCost: 0.48, deltaCost: 0.44, cumulativeTokens: 4191900, deltaTokens: 4100000, symbol: "¥", priced: true, source: "meter" },
        detail: { endpoints: ["http://127.0.0.1:3000"] },
      },
      {
        id: "demo-tl-3",
        seq: 7,
        at: "2026-12-05T09:05:00Z",
        category: "lifecycle",
        severity: "info",
        kind: "task_started",
        title: "开始运行",
        summary: "Planner 已启动并派发认证边界探索意图",
        error: null,
        important: true,
        snapshot: { status: "running", envStatus: "ready", intentsTotal: 3, intentsDone: 0, intentsRunning: 2, intentsFailed: 0, factsTotal: 1, findingsTotal: 0, verifiedTotal: 0, toolCalls: 14, modelCalls: 7, inputTokens: 86000, outputTokens: 7400 },
        cost: { cumulativeCost: 0.92, deltaCost: 0.44, cumulativeTokens: 9800000, deltaTokens: 5608100, symbol: "¥", priced: true, source: "meter" },
        detail: null,
      },
      {
        id: "demo-tl-4",
        seq: 12,
        at: "2026-12-05T10:32:00Z",
        category: "error",
        severity: "error",
        kind: "model_error",
        title: "模型服务异常",
        summary: "[worker] 上游返回 HTTP 502 Bad Gateway，已触发重试",
        error: "HTTP 502 Bad Gateway from upstream provider",
        important: true,
        snapshot: { status: "paused_model", envStatus: "ready", intentsTotal: 5, intentsDone: 2, intentsRunning: 0, intentsFailed: 0, factsTotal: 3, findingsTotal: 0, verifiedTotal: 0, toolCalls: 21, modelCalls: 14, inputTokens: 190000, outputTokens: 16000 },
        cost: { cumulativeCost: 2.35, deltaCost: 1.43, cumulativeTokens: 22400000, deltaTokens: 12600000, symbol: "¥", priced: true, source: "meter" },
        detail: { role: "worker", attempts: 2 },
      },
      {
        id: "demo-tl-5",
        seq: 15,
        at: "2026-12-05T10:35:00Z",
        category: "lifecycle",
        severity: "success",
        kind: "user_resumed",
        title: "恢复运行",
        summary: "复用原 Planner 与未完成 Worker 会话继续执行",
        error: null,
        important: true,
        snapshot: { status: "running", envStatus: "ready", intentsTotal: 5, intentsDone: 2, intentsRunning: 2, intentsFailed: 0, factsTotal: 3, findingsTotal: 1, verifiedTotal: 0, toolCalls: 27, modelCalls: 18, inputTokens: 246800, outputTokens: 21200 },
        cost: { cumulativeCost: 3.482, deltaCost: 1.132, cumulativeTokens: 32191900, deltaTokens: 9791900, symbol: "¥", priced: true, source: "meter" },
        detail: null,
      },
    ];
    return {
      taskId: id,
      title: s.title || s.goal,
      status: s.status,
      createdAt: "2026-12-05T09:00:00Z",
      updatedAt: "2026-12-05T10:35:00Z",
      durationMs: 5_700_000,
      currency: "CNY",
      symbol: "¥",
      meterAvailable: true,
      totalEventsRead: 42,
      summary: {
        totalItems: items.length,
        importantCount: items.length,
        errorCount: 1,
        pauseCount: 1,
        findingCount: s.findings.length,
        totalCost: 3.482,
        totalTokens: 32191900,
      },
      items,
    };
  },
  async checkArchive(taskId, mode): Promise<ArchiveIntegrityReport> {
    const s = scenario(taskId);
    return {
      taskId,
      mode,
      ok: true,
      checkedAt: new Date().toISOString(),
      warnings: s.status === "running" ? ["演示任务正在运行中，真实导出建议先暂停任务。"] : [],
      errors: [],
      checks: [
        { key: "state", label: "任务状态快照 (state.json)", status: "pass", detail: "演示快照有效" },
        { key: "events", label: "事件日志 (events.jsonl)", status: "pass", detail: "42 条事件完整" },
        { key: "reports", label: "漏洞与验证报告", status: "pass", detail: `${s.findings.length}/${s.findings.length} 份报告完整` },
      ],
      summary: {
        fileCount: mode === "reports" ? 6 : 18,
        totalBytes: mode === "reports" ? 24_576 : 512_000,
        findingsCount: s.findings.length,
        reportsCount: s.findings.length,
        verificationReportsCount: 0,
        eventsCount: 42,
        missingFiles: [],
      },
    };
  },
  async setTaskArchived(taskId, archived) {
    const at = archived ? new Date().toISOString() : null;
    if (at) demoArchivedTasks.set(taskId, at);
    else demoArchivedTasks.delete(taskId);
    return { taskId, archived, archivedAt: at };
  },
  async importArchive(): Promise<ArchiveImportResult> {
    throw new Error("演示模式不支持导入真实 ZIP 文件，请在实时控制台中操作。");
  },
  async configureWorkers(taskId, workerLimit) {
    demoSettings = { ...demoSettings, defaultWorkerLimit: workerLimit };
    if (taskId) demoWorkerLimits.set(taskId, workerLimit);
    return { workerLimit, defaultWorkerLimit: workerLimit, appliedToTask: Boolean(taskId) };
  },
  async pause(taskId) {
    resumedDemoTasks.delete(taskId);
    pausedDemoTasks.add(taskId);
    return { taskId, status: scenario(taskId).status };
  },
  async resume(taskId) {
    cancelledDemoTasks.delete(taskId);
    pausedDemoTasks.delete(taskId);
    resumedDemoTasks.add(taskId);
    return { taskId, status: scenario(taskId).status };
  },
  async cancel(taskId) {
    pausedDemoTasks.delete(taskId);
    resumedDemoTasks.delete(taskId);
    const current = scenario(taskId);
    if (current.status !== "done") cancelledDemoTasks.add(taskId);
    return { taskId, status: scenario(taskId).status };
  },
  async deleteTask(taskId) {
    deletedDemoTasks.add(taskId);
    return { taskId, deleted: true };
  },
  async report(taskId, findingId) {
    const finding = scenario(taskId).findings.find(f => f.id === findingId);
    if (!finding) throw new Error("未找到漏洞发现");
    return `# 漏洞报告\n\n> 演示数据 · 此报告不对应真实漏洞，不保存到磁盘。\n\n## 漏洞名称\n\n${finding.title}\n\n## 危害分类\n\n身份认证绕过 / 会话管理缺陷\n\n## 影响版本范围\n\n待补充\n\n## 利用前置条件\n\n待补充\n\n## 使用效果\n\n待补充\n\n## 漏洞成因\n\n待补充\n\n## PoC绝对路径\n\n待补充\n`;
  },
  async verificationReport(taskId, findingId) {
    const finding = scenario(taskId).findings.find(f => f.id === findingId);
    if (!finding) throw new Error("未找到漏洞发现");
    return `# 验证报告\n\n> 演示数据 · 尚未执行真实 Verifier 复测。\n\n## 候选漏洞\n\n${finding.title}\n\n## 复测结论\n\n待复测\n`;
  },
  async tasks() {
    return [
      "demo-auth-review",
      "demo-paused",
      "demo-complete",
      "demo-empty",
    ].filter(id => !deletedDemoTasks.has(id)).map((id) => {
      const s = scenario(id);
      return { taskId: id, goal: s.goal, status: s.status, active: true };
    });
  },
  async state(id) {
    return scenario(id);
  },
  async costs(id): Promise<TaskCostReport> {
    const s = scenario(id);
    const sessions: TaskCostReport["sessions"] = [
      {
        id: "demo-main",
        parentId: null,
        isRoot: true,
        role: "main",
        badge: "项目",
        title: s.title || s.goal,
        subtitle: null,
        intentId: null,
        status: s.status,
        live: s.status === "running",
        startedAt: "2026-12-05T10:12:00Z",
        endedAt: "2026-12-05T10:24:00Z",
        durationMs: 37_000,
        steps: 6,
        turns: 2,
        calls: 6,
        input: 12_400,
        output: 3_100,
        cacheRead: 76_400,
        cacheWrite: 0,
        reasoning: 800,
        totalTokens: 91_900,
        cacheHitRate: 0.86,
        cost: 0.042,
        totalCostWithPlan: 0.042,
        apiCost: 0.042,
        costUsd: 0.0063,
        priced: true,
        hasLedger: true,
        byModel: [{ key: "deepseek-official:deepseek-flash", provider: "deepseek-official", model: "deepseek-flash", input: 12_400, output: 3_100, cacheRead: 76_400, cacheWrite: 0, reasoning: 800, totalTokens: 91_900, calls: 6, cost: 0.042, apiCost: 0.042, costUsd: 0.0063, priced: true }],
        tokenShare: 0.003,
        costShare: 0.012,
        subtreeTokens: 32_191_900,
        subtreeCost: 3.482,
        descendantCount: 4,
      },
      {
        id: "demo-planner",
        parentId: "demo-main",
        isRoot: false,
        role: "planner",
        badge: "VP",
        title: "vulfinder-planner",
        subtitle: null,
        intentId: null,
        status: s.status === "running" ? "running" : "done",
        live: s.status === "running",
        startedAt: "2026-12-05T10:12:10Z",
        endedAt: "2026-12-05T10:24:00Z",
        durationMs: 710_000,
        steps: 24,
        turns: 8,
        calls: 24,
        input: 680_000,
        output: 120_000,
        cacheRead: 5_400_000,
        cacheWrite: 0,
        reasoning: 42_000,
        totalTokens: 6_200_000,
        cacheHitRate: 0.888,
        cost: 0.78,
        totalCostWithPlan: 0.78,
        apiCost: 0.78,
        costUsd: 0.1168,
        priced: true,
        hasLedger: true,
        byModel: [{ key: "deepseek-official:deepseek-flash", provider: "deepseek-official", model: "deepseek-flash", input: 680_000, output: 120_000, cacheRead: 5_400_000, cacheWrite: 0, reasoning: 42_000, totalTokens: 6_200_000, calls: 24, cost: 0.78, apiCost: 0.78, costUsd: 0.1168, priced: true }],
        tokenShare: 0.193,
        costShare: 0.224,
        subtreeTokens: 32_100_000,
        subtreeCost: 3.44,
        descendantCount: 3,
      },
      {
        id: "demo-builder",
        parentId: "demo-planner",
        isRoot: false,
        role: "builder",
        badge: "VB",
        title: "vulfinder-builder",
        subtitle: null,
        intentId: null,
        status: "done",
        live: false,
        startedAt: "2026-12-05T10:12:30Z",
        endedAt: "2026-12-05T10:16:10Z",
        durationMs: 220_000,
        steps: 15,
        turns: 1,
        calls: 15,
        input: 320_000,
        output: 60_000,
        cacheRead: 3_720_000,
        cacheWrite: 0,
        reasoning: 12_000,
        totalTokens: 4_100_000,
        cacheHitRate: 0.921,
        cost: 0.44,
        totalCostWithPlan: 0.44,
        apiCost: 0.44,
        costUsd: 0.0659,
        priced: true,
        hasLedger: true,
        byModel: [{ key: "workbuddy:deepseek-v4.1-flash", provider: "workbuddy", model: "deepseek-v4.1-flash", input: 320_000, output: 60_000, cacheRead: 3_720_000, cacheWrite: 0, reasoning: 12_000, totalTokens: 4_100_000, calls: 15, cost: 0.44, apiCost: 0.44, costUsd: 0.0659, priced: true }],
        tokenShare: 0.127,
        costShare: 0.126,
        subtreeTokens: 4_100_000,
        subtreeCost: 0.44,
        descendantCount: 0,
      },
      {
        id: "demo-worker-1",
        parentId: "demo-planner",
        isRoot: false,
        role: "worker",
        badge: "VW1",
        title: "vulfinder-worker-intent-01",
        subtitle: "梳理认证入口与路由边界",
        intentId: "intent-01",
        status: "done",
        live: false,
        startedAt: "2026-12-05T10:13:00Z",
        endedAt: "2026-12-05T10:21:20Z",
        durationMs: 500_000,
        steps: 42,
        turns: 1,
        calls: 42,
        input: 940_000,
        output: 210_000,
        cacheRead: 16_850_000,
        cacheWrite: 0,
        reasoning: 65_000,
        totalTokens: 18_000_000,
        cacheHitRate: 0.947,
        cost: 1.84,
        totalCostWithPlan: 1.84,
        apiCost: 1.84,
        costUsd: 0.2755,
        priced: true,
        hasLedger: true,
        byModel: [{ key: "deepseek-official:deepseek-flash", provider: "deepseek-official", model: "deepseek-flash", input: 940_000, output: 210_000, cacheRead: 16_850_000, cacheWrite: 0, reasoning: 65_000, totalTokens: 18_000_000, calls: 42, cost: 1.84, apiCost: 1.84, costUsd: 0.2755, priced: true }],
        tokenShare: 0.559,
        costShare: 0.528,
        subtreeTokens: 18_000_000,
        subtreeCost: 1.84,
        descendantCount: 0,
      },
      {
        id: "demo-verifier-1",
        parentId: "demo-planner",
        isRoot: false,
        role: "verifier",
        badge: "VV1",
        title: "vulfinder-verifier-finding-01",
        subtitle: null,
        intentId: null,
        status: "done",
        live: false,
        startedAt: "2026-12-05T10:21:30Z",
        endedAt: "2026-12-05T10:24:00Z",
        durationMs: 150_000,
        steps: 11,
        turns: 1,
        calls: 11,
        input: 240_000,
        output: 52_000,
        cacheRead: 3_508_000,
        cacheWrite: 0,
        reasoning: 14_000,
        totalTokens: 3_800_000,
        cacheHitRate: 0.936,
        cost: 0.38,
        totalCostWithPlan: 0.38,
        apiCost: 0.38,
        costUsd: 0.0569,
        priced: true,
        hasLedger: true,
        byModel: [{ key: "deepseek-official:deepseek-flash", provider: "deepseek-official", model: "deepseek-flash", input: 240_000, output: 52_000, cacheRead: 3_508_000, cacheWrite: 0, reasoning: 14_000, totalTokens: 3_800_000, calls: 11, cost: 0.38, apiCost: 0.38, costUsd: 0.0569, priced: true }],
        tokenShare: 0.118,
        costShare: 0.109,
        subtreeTokens: 3_800_000,
        subtreeCost: 0.38,
        descendantCount: 0,
      },
    ];
    return {
      taskId: id,
      title: s.title || s.goal,
      rootSessionId: "demo-main",
      currency: "CNY",
      symbol: "¥",
      showTotalWithPlan: true,
      meterAvailable: true,
      generatedAt: stamp,
      totals: {
        input: 2_192_400,
        output: 445_100,
        cacheRead: 29_554_400,
        cacheWrite: 0,
        reasoning: 133_800,
        totalTokens: 32_191_900,
        cacheHitRate: 0.931,
        calls: 98,
        cost: 3.482,
        totalCostWithPlan: 3.482,
        apiCost: 3.482,
        costUsd: 0.5214,
        sessionCount: 5,
        pricedSessionCount: 5,
        unpricedSessionCount: 0,
        durationMs: 720_000,
      },
      byRole: [
        { role: "main", count: 1, totalTokens: 91_900, input: 12_400, output: 3_100, cacheRead: 76_400, calls: 6, cost: 0.042, apiCost: 0.042, tokenShare: 0.003, costShare: 0.012 },
        { role: "planner", count: 1, totalTokens: 6_200_000, input: 680_000, output: 120_000, cacheRead: 5_400_000, calls: 24, cost: 0.78, apiCost: 0.78, tokenShare: 0.193, costShare: 0.224 },
        { role: "builder", count: 1, totalTokens: 4_100_000, input: 320_000, output: 60_000, cacheRead: 3_720_000, calls: 15, cost: 0.44, apiCost: 0.44, tokenShare: 0.127, costShare: 0.126 },
        { role: "worker", count: 1, totalTokens: 18_000_000, input: 940_000, output: 210_000, cacheRead: 16_850_000, calls: 42, cost: 1.84, apiCost: 1.84, tokenShare: 0.559, costShare: 0.528 },
        { role: "verifier", count: 1, totalTokens: 3_800_000, input: 240_000, output: 52_000, cacheRead: 3_508_000, calls: 11, cost: 0.38, apiCost: 0.38, tokenShare: 0.118, costShare: 0.109 },
      ],
      byModel: [
        { key: "deepseek-official:deepseek-flash", provider: "deepseek-official", model: "deepseek-flash", input: 1_872_400, output: 385_100, cacheRead: 25_834_400, cacheWrite: 0, reasoning: 121_800, totalTokens: 28_091_900, calls: 83, cost: 3.042, apiCost: 3.042, costUsd: 0.4555, priced: true, sessionCount: 4, tokenShare: 0.873, costShare: 0.874 },
        { key: "workbuddy:deepseek-v4.1-flash", provider: "workbuddy", model: "deepseek-v4.1-flash", input: 320_000, output: 60_000, cacheRead: 3_720_000, cacheWrite: 0, reasoning: 12_000, totalTokens: 4_100_000, calls: 15, cost: 0.44, apiCost: 0.44, costUsd: 0.0659, priced: true, sessionCount: 1, tokenShare: 0.127, costShare: 0.126 },
      ],
      sessions,
    };
  },
  async settings() {
    return structuredClone(demoSettings);
  },
  async storageUsage(index) {
    const now = Date.now();
    return {
      root: demoSettings.storageRoots[index],
      measuredAt: now,
      tasks: { count: 3, bytes: 12472832, partial: false },
      trash: { count: 1, bytes: 602112, partial: false, records: [
        { taskId: "demo-archive", modifiedAt: now - 45 * 86400000, bytes: 602112, partial: false },
      ] },
      cache: { count: 18, bytes: 4210688, partial: false },
    };
  },
  async emptyTrash(index) {
    return { root: demoSettings.storageRoots[index] ?? demoSettings.storageDir, removedCount: 1, freedBytes: 602112, remainingCount: 0 };
  },
  async clearStorageCache(index) {
    return { root: demoSettings.storageRoots[index] ?? demoSettings.storageDir, freedBytes: 4210688 };
  },
  async migrateStorageRoot(index) {
    const sourceRoot = demoSettings.storageRoots[index] ?? demoSettings.defaultDir;
    const nextRoots = demoSettings.storageRoots.filter((_, i) => i !== index);
    demoSettings = { ...demoSettings, storageRoots: nextRoots.length ? nextRoots : [demoSettings.storageDir] };
    return {
      sourceRoot,
      targetRoot: demoSettings.storageDir,
      migratedTasks: [],
      skippedTasks: [],
      removedTrashCount: 1,
      freedBytes: 602112,
      sourceEmpty: true,
      unregistered: true,
      settings: structuredClone(demoSettings),
    };
  },
  async saveSettings(storageDir) {
    demoSettings = {
      ...demoSettings,
      storageDir,
      tasksDir: `${storageDir.replace(/[\\/]+$/, "")}\\tasks`,
      storageRoots: [...new Set([...demoSettings.storageRoots, storageDir])],
    };
    return structuredClone(demoSettings);
  },
};
async function get<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal, cache: "no-store" });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || `HTTP ${res.status}`);
  return body;
}
export const liveSource: DataSource = {
  kind: "live",
  async models(signal) {
    return get<HostModelsCatalog>("/vulfinder/api/models", signal);
  },
  async configureRoleModels(taskId, roleModels) {
    const response = await fetch("/vulfinder/api/role-models", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...(taskId ? { taskId } : {}), roleModels, saveDefault: true }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    if (!body || typeof body.defaultRoleModels !== "object" || typeof body.roleModels !== "object") {
      throw new Error("Harness 尚未加载新版角色模型配置接口，请重启后再保存。");
    }
    return body;
  },
  async configureVerifyThreshold(taskId, verifyMinScore) {
    const response = await fetch("/vulfinder/api/verify-threshold", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...(taskId ? { taskId } : {}), verifyMinScore, saveDefault: true }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    if (!body || typeof body.verifyMinScore !== "number") {
      throw new Error("Harness 尚未加载新版复核阈值配置接口，请重启后再保存。");
    }
    return body;
  },
  async configureRuntimePolicy(taskId, runtimePolicy) {
    const response = await fetch("/vulfinder/api/runtime-policy", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...(taskId ? { taskId } : {}), runtimePolicy, saveDefault: true }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    if (!body || typeof body.runtimePolicy !== "object" || body.runtimePolicy === null) {
      throw new Error("Harness 尚未加载新版运行策略配置接口，请重启后再保存。");
    }
    return body;
  },
  async configurePlacement(placement: ConsolePlacement) {
    const response = await fetch("/vulfinder/api/placement", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ consolePlacement: placement }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    if (!body || typeof body.consolePlacement !== "string") {
      throw new Error("Harness 尚未加载新版显示位置配置接口，请重启后再保存。");
    }
    const resolved = placementStore.set(body.consolePlacement);
    return { consolePlacement: resolved };
  },
  async verifyFinding(taskId, findingId) {
    const response = await fetch("/vulfinder/api/verify", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ taskId, findingId }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    return body;
  },
  async setFindingHumanReview(taskId, findingId, update) {
    const response = await fetch("/vulfinder/api/finding-human-review", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ taskId, findingId, ...update }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    return body;
  },
  async setFindingHumanVerified(taskId, findingId, verified) {
    const response = await fetch("/vulfinder/api/finding-human-verify", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ taskId, findingId, verified }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    return body;
  },
  timeline(id, signal) {
    return get<TaskTimelineReport>(`/vulfinder/api/timeline?taskId=${encodeURIComponent(id)}`, signal);
  },
  checkArchive(taskId, mode, signal) {
    const query = new URLSearchParams({ taskId, mode });
    return get<ArchiveIntegrityReport>(`/vulfinder/api/archive/check?${query}`, signal);
  },
  exportArchiveUrl(taskId, mode) {
    const query = new URLSearchParams({ taskId, mode });
    return `/vulfinder/api/archive/export?${query}`;
  },
  async importArchive(file, options = {}) {
    const query = new URLSearchParams({
      readOnly: options.readOnly === false ? "0" : "1",
      conflict: options.conflict === "reject" ? "reject" : "rename",
    });
    const response = await fetch(`/vulfinder/api/archive/import?${query}`, {
      method: "POST",
      headers: { "content-type": "application/zip" },
      body: file,
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    return body;
  },
  async setTaskArchived(taskId, archived) {
    const response = await fetch("/vulfinder/api/archive/toggle", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ taskId, archived }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    return body;
  },
  async configureWorkers(taskId, workerLimit) {
    const response = await fetch("/vulfinder/api/config", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...(taskId ? { taskId } : {}), workerLimit, saveDefault: true }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    if (!Object.hasOwn(body, "defaultWorkerLimit") || body.defaultWorkerLimit !== workerLimit || body.workerLimit !== workerLimit) {
      throw new Error("Harness 尚未加载新版并发设置接口，请重启后再保存。");
    }
    return body;
  },
  async pause(taskId) {
    const response = await fetch("/vulfinder/api/pause", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ taskId }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    return body;
  },
  async resume(taskId, hint) {
    const response = await fetch("/vulfinder/api/resume", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ taskId, ...(hint ? { hint } : {}) }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    return body;
  },
  async cancel(taskId) {
    const response = await fetch("/vulfinder/api/cancel", {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ taskId }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    return body;
  },
  async deleteTask(taskId) {
    const response = await fetch("/vulfinder/api/delete", {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ taskId }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    return body;
  },
  async report(taskId, findingId, signal) {
    const query = new URLSearchParams({ taskId, findingId });
    const response = await fetch(`/vulfinder/api/report?${query}`, { signal, cache: "no-store" });
    if (!response.ok) {
      const body = await response.json();
      throw new Error(body.error || `HTTP ${response.status}`);
    }
    return response.text();
  },
  async verificationReport(taskId, findingId, signal) {
    const query = new URLSearchParams({ taskId, findingId });
    const response = await fetch(`/vulfinder/api/verification-report?${query}`, { signal, cache: "no-store" });
    if (!response.ok) {
      const body = await response.json();
      throw new Error(body.error || `HTTP ${response.status}`);
    }
    return response.text();
  },
  async tasks(signal) {
    return (
      (await get<{ tasks: Snapshot[] }>("/vulfinder/api/tasks", signal))
        .tasks ?? []
    );
  },
  state(id, signal) {
    return get(`/vulfinder/api/state?taskId=${encodeURIComponent(id)}`, signal);
  },
  costs(id, signal) {
    return get(`/vulfinder/api/costs?taskId=${encodeURIComponent(id)}`, signal);
  },
  settings(signal) {
    return get("/vulfinder/api/settings", signal);
  },
  async storageUsage(index, signal) {
    const response = await fetch("/vulfinder/api/storage-usage?index=" + index, {
      headers: { "X-Storage-Summary": "1" }, signal, cache: "no-store",
    });
    if (!response.headers.get("content-type")?.includes("application/json")) {
      throw new Error("当前服务未提供存储统计。");
    }
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || "暂时无法统计存储用量。");
    return body;
  },
  async emptyTrash(index, expectedRoot) {
    const response = await fetch("/vulfinder/api/storage-empty-trash", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ index, expectedRoot }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    return body;
  },
  async clearStorageCache(index, expectedRoot) {
    const response = await fetch("/vulfinder/api/storage-clear-cache", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ index, expectedRoot }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    return body;
  },
  async migrateStorageRoot(index, expectedRoot, expectedTarget, removeSourceTrash = true) {
    const response = await fetch("/vulfinder/api/storage-migrate-root", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ index, expectedRoot, expectedTarget, removeSourceTrash }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    return body;
  },
  async saveSettings(storageDir) {
    const response = await fetch("/vulfinder/api/settings", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ storageDir }),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    return body;
  },
};
