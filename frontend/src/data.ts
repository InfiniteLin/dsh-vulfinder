import type { DataSource, HostModelsCatalog, RoleModels, RuntimePolicy, Snapshot, StorageSettings } from "./types";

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
  const snapshot = {
    ...withThreshold,
    findings: withThreshold.findings.map(f => demoForcedVerifications.has(`${id}:${f.id}`)
      ? { ...f, verification: { ...(f.verification ?? {}), status: "verifying" as const } }
      : f),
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
  async verifyFinding(taskId, findingId) {
    demoForcedVerifications.add(`${taskId}:${findingId}`);
    return { findingId, status: "verifying", queued: false };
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
