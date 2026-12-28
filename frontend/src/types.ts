export interface Intent {
  id: string;
  summary: string;
  status: string;
  origin?: string;
  priority?: number;
  attempts?: number;
  parentIds?: string[];
  workerSessionId?: string | null;
  result?: unknown;
  checkpoint?: unknown;
  createdAt?: string;
  updatedAt?: string;
}
export interface Fact {
  id: string;
  summary: string;
  confidence?: string;
  intentId?: string | null;
  evidenceIds?: string[];
}
export type HumanReviewStatus =
  | "pending"
  | "confirmed"
  | "false_positive"
  | "duplicate"
  | "insufficient_evidence"
  | "fixed"
  | "submitted";

export interface HumanReviewHistoryEntry {
  at: string;
  fromStatus: HumanReviewStatus;
  toStatus: HumanReviewStatus;
  note: string;
  previousNote?: string;
}

export interface HumanReview {
  status: HumanReviewStatus;
  note: string;
  reviewedAt: string | null;
  history: HumanReviewHistoryEntry[];
}

export interface Finding {
  id: string;
  title: string;
  status: string;
  severity?: string | null;
  rating?: { score: number; vector: string } | { exclusion: string } | null;
  estimate?: { score: number; vector: string } | null;
  verification?: {
    status: 'unverified' | 'verifying' | 'verified' | 'rejected' | 'inconclusive' | 'skipped';
    notes?: string | null;
    repro?: string | null;
    evidenceIds?: string[];
    threshold?: number | null;
    skippedAt?: string | null;
    verifiedAt?: string | null;
  };
  humanReview?: HumanReview;
  humanVerified?: boolean;
  humanVerifiedAt?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  evidenceIds?: string[];
  intentId?: string | null;
  factIds?: string[];
  report?: {
    path: string;
    verificationReportPath?: string | null;
    impactCategory?: string | null;
    format: string;
    kind: string;
    origin?: 'verifier' | 'worker' | 'draft' | 'legacy-template';
    verificationStatus?: string;
    missingFields: string[];
  };
}
export type ReportKind = "vulnerability" | "verification";
export interface Edge {
  src?: string;
  dst?: string;
  rel?: string;
  source?: string;
  target?: string;
}
export interface TaskSummary {
  taskId: string;
  title?: string;
  goal: string;
  status: string;
  mainSessionId?: string | null;
  active?: boolean;
  archived?: boolean;
  archivedAt?: string | null;
  archiveMeta?: {
    source?: string;
    importedAt?: string;
    originalTaskId?: string;
    renamed?: boolean;
    exportedAt?: string | null;
  } | null;
  terminationStatus?: 'stopping' | 'failed' | 'complete' | null;
  terminationError?: string | null;
  updatedAt?: string;
  artifactDir?: string;
}
export type ConsolePlacement = "both" | "center" | "sidebar";
export type RoleName = "planner" | "worker" | "verifier" | "builder";
export interface RoleModels {
  planner: string | null;
  worker: string | null;
  verifier: string | null;
  builder: string | null;
}
export interface ModelOption {
  value: string;
  provider: string;
  providerName: string;
  id: string;
  name: string;
  description?: string;
}
export interface HostModelsCatalog {
  available: boolean;
  defaultModel: string | null;
  models: ModelOption[];
}
export interface RuntimePolicy {
  maxWorkerExploreSteps: number | null;
  workerWrapupGraceSeconds: number;
  coldDebounceRounds: number | null;
}
export interface Snapshot extends TaskSummary {
  reason?: string | null;
  taskDir?: string | null;
  goalMet?: boolean;
  scope?: unknown;
  constraints?: string[];
  workerLimit?: number | null;
  workerQueueDepth?: number;
  roleModels?: RoleModels;
  verifyMinScore?: number;
  runtimePolicy?: RuntimePolicy;
  mainSessionId?: string | null;
  plannerSessionId?: string | null;
  activeAgents?: {
    key: string;
    role: string;
    label: string;
    intentId?: string;
    sessionId?: string | null;
    startedAt?: string;
  }[];
  environment?: {
    status: "idle" | "building" | "ready" | "failed" | "blocked";
    composeProject?: string | null;
    endpoints?: string[];
    notes?: string;
    blocker?: string | null;
  };
  stats?: Record<string, unknown>;
  usage?: { calls?: number; inputTokens?: number; outputTokens?: number };
  timeBudget?: { maxSeconds: number | null; elapsedSeconds: number | null };
  intents: Intent[];
  facts: Fact[];
  findings: Finding[];
  edges?: Edge[];
  milestones?: {
    seq: number;
    at: string;
    name: string;
    detail?: unknown;
    data?: unknown;
  }[];
  totals?: {
    intents?: number;
    facts?: number;
    findings?: number;
    evidence?: number;
  };
  createdAt?: string;
}
export interface DataSource {
  kind: "demo" | "live";
  tasks(signal?: AbortSignal): Promise<TaskSummary[]>;
  state(id: string, signal?: AbortSignal): Promise<Snapshot>;
  settings(signal?: AbortSignal): Promise<StorageSettings>;
  storageUsage(index: number, signal?: AbortSignal): Promise<StorageUsage>;
  emptyTrash?(index: number, expectedRoot: string): Promise<{ root: string; removedCount: number; freedBytes: number; remainingCount: number }>;
  clearStorageCache?(index: number, expectedRoot: string): Promise<{ root: string; freedBytes: number }>;
  migrateStorageRoot?(index: number, expectedRoot: string, expectedTarget: string, removeSourceTrash?: boolean): Promise<{
    sourceRoot: string;
    targetRoot: string;
    migratedTasks: string[];
    skippedTasks: { taskId: string; reason: string }[];
    removedTrashCount: number;
    freedBytes: number;
    sourceEmpty: boolean;
    unregistered: boolean;
    settings: StorageSettings;
  }>;
  saveSettings(storageDir: string): Promise<StorageSettings>;
  report(taskId: string, findingId: string, signal?: AbortSignal): Promise<string>;
  verificationReport(taskId: string, findingId: string, signal?: AbortSignal): Promise<string>;
  pause(taskId: string): Promise<{ taskId: string; status: string }>;
  resume(taskId: string, hint?: string): Promise<{ taskId: string; status: string }>;
  cancel(taskId: string): Promise<{ taskId: string; status: string }>;
  deleteTask(taskId: string): Promise<{ taskId: string; deleted: boolean; trashDir?: string }>;
  configureWorkers(taskId: string | null, workerLimit: number | null): Promise<{ workerLimit: number | null; defaultWorkerLimit: number | null; appliedToTask: boolean }>;
  models(signal?: AbortSignal): Promise<HostModelsCatalog>;
  configureRoleModels(taskId: string | null, roleModels: RoleModels): Promise<{ roleModels: RoleModels; defaultRoleModels: RoleModels; appliedToTask: boolean }>;
  configureVerifyThreshold(taskId: string | null, verifyMinScore: number): Promise<{ verifyMinScore: number; defaultVerifyMinScore?: number; appliedToTask: boolean }>;
  configureRuntimePolicy(taskId: string | null, runtimePolicy: RuntimePolicy): Promise<{ runtimePolicy: RuntimePolicy; defaultRuntimePolicy?: RuntimePolicy; appliedToTask: boolean }>;
  configurePlacement(placement: ConsolePlacement): Promise<{ consolePlacement: ConsolePlacement }>;
  verifyFinding(taskId: string, findingId: string): Promise<{ findingId: string; status: string; queued?: boolean }>;
  setFindingHumanVerified?(taskId: string, findingId: string, verified: boolean): Promise<{ taskId: string; findingId: string; humanReview?: HumanReview; humanVerified: boolean; humanVerifiedAt: string | null }>;
  setFindingHumanReview?(taskId: string, findingId: string, update: { status?: HumanReviewStatus; note?: string }): Promise<{ taskId: string; findingId: string; humanReview: HumanReview; humanVerified: boolean; humanVerifiedAt: string | null }>;
  costs?(taskId: string, signal?: AbortSignal): Promise<TaskCostReport>;
  timeline?(taskId: string, signal?: AbortSignal): Promise<TaskTimelineReport>;
  checkArchive?(taskId: string, mode: "full" | "reports", signal?: AbortSignal): Promise<ArchiveIntegrityReport>;
  exportArchiveUrl?(taskId: string, mode: "full" | "reports"): string;
  importArchive?(file: Blob | File, options?: { readOnly?: boolean; conflict?: "rename" | "reject" }): Promise<ArchiveImportResult>;
  setTaskArchived?(taskId: string, archived: boolean): Promise<{ taskId: string; archived: boolean; archivedAt: string | null }>;
}

export type TimelineCategory = "lifecycle" | "environment" | "error" | "finding" | "execution" | "budget" | "review";
export type TimelineSeverity = "info" | "success" | "warning" | "error";

export interface TimelineItem {
  id: string;
  seq: number;
  at: string;
  category: TimelineCategory;
  severity: TimelineSeverity;
  kind: string;
  title: string;
  summary: string;
  error: string | null;
  important: boolean;
  refs?: { findingId?: string | null; intentId?: string | null } | null;
  snapshot: {
    status: string;
    envStatus: string;
    intentsTotal: number;
    intentsDone: number;
    intentsRunning: number;
    intentsFailed: number;
    factsTotal: number;
    findingsTotal: number;
    verifiedTotal: number;
    toolCalls: number;
    modelCalls: number;
    inputTokens: number;
    outputTokens: number;
  };
  cost: {
    cumulativeCost: number | null;
    deltaCost: number | null;
    cumulativeTokens: number;
    deltaTokens: number;
    symbol: string;
    priced: boolean;
    source: "meter" | "usage";
  };
  detail: unknown;
}

export interface TaskTimelineReport {
  taskId: string;
  title: string;
  status: string;
  createdAt: string | null;
  updatedAt: string | null;
  durationMs: number | null;
  currency: string;
  symbol: string;
  meterAvailable: boolean;
  totalEventsRead: number;
  summary: {
    totalItems: number;
    importantCount: number;
    errorCount: number;
    pauseCount: number;
    findingCount: number;
    totalCost: number | null;
    totalTokens: number;
  };
  items: TimelineItem[];
}

export interface ArchiveCheckItem {
  key: string;
  label: string;
  status: "pass" | "warn" | "fail";
  detail: string;
}

export interface ArchiveIntegrityReport {
  taskId: string;
  mode: "full" | "reports";
  ok: boolean;
  checkedAt: string;
  warnings: string[];
  errors: string[];
  checks: ArchiveCheckItem[];
  summary: {
    fileCount: number;
    totalBytes: number;
    findingsCount: number;
    reportsCount: number;
    verificationReportsCount: number;
    eventsCount: number;
    missingFiles: string[];
  };
}

export interface ArchiveImportResult {
  taskId: string;
  originalTaskId: string;
  renamed: boolean;
  archived: boolean;
  title: string;
  status: string;
  findingsCount: number;
  intentsCount: number;
  importedAt: string;
}

export type CostRole = "main" | "planner" | "builder" | "worker" | "verifier" | "subagent";

export interface CostModelRow {
  key: string;
  provider: string;
  model: string;
  input: number;
  output: number;
  cacheRead: number;
  cacheWrite: number;
  reasoning: number;
  totalTokens: number;
  calls: number;
  cost: number;
  apiCost: number;
  costUsd: number;
  priced: boolean;
  sessionCount?: number;
  tokenShare?: number;
  costShare?: number;
}

export interface CostRoleSummary {
  role: CostRole;
  count: number;
  totalTokens: number;
  input: number;
  output: number;
  cacheRead: number;
  calls: number;
  cost: number;
  apiCost: number;
  tokenShare: number;
  costShare: number;
}

export interface CostSessionNode {
  id: string;
  parentId: string | null;
  isRoot: boolean;
  role: CostRole;
  badge: string;
  title: string;
  subtitle: string | null;
  intentId: string | null;
  status: string;
  live: boolean;
  startedAt: string | null;
  endedAt: string | null;
  durationMs: number | null;
  steps: number;
  turns: number;
  calls: number;
  input: number;
  output: number;
  cacheRead: number;
  cacheWrite: number;
  reasoning: number;
  totalTokens: number;
  cacheHitRate: number;
  cost: number;
  totalCostWithPlan: number;
  apiCost: number;
  costUsd: number;
  priced: boolean;
  hasLedger: boolean;
  byModel: CostModelRow[];
  tokenShare: number;
  costShare: number;
  subtreeTokens: number;
  subtreeCost: number;
  descendantCount: number;
}

export interface TaskCostReport {
  taskId: string;
  title: string;
  rootSessionId: string | null;
  currency: string;
  symbol: string;
  showTotalWithPlan: boolean;
  meterAvailable: boolean;
  generatedAt: string;
  totals: {
    input: number;
    output: number;
    cacheRead: number;
    cacheWrite: number;
    reasoning: number;
    totalTokens: number;
    cacheHitRate: number;
    calls: number;
    cost: number;
    totalCostWithPlan: number;
    apiCost: number;
    costUsd: number;
    sessionCount: number;
    pricedSessionCount: number;
    unpricedSessionCount: number;
    durationMs: number | null;
  };
  byRole: CostRoleSummary[];
  byModel: CostModelRow[];
  sessions: CostSessionNode[];
}
export interface StorageUsage {
  root: string;
  measuredAt: number;
  tasks: { count: number; bytes: number; partial: boolean };
  trash: { count: number; bytes: number; partial: boolean; records: {
    taskId: string; bytes: number; modifiedAt: number; partial: boolean;
  }[] };
  cache?: { count: number; bytes: number; partial: boolean };
}
export interface StorageSettings {
  defaultWorkerLimit: number | null;
  defaultRoleModels?: RoleModels;
  defaultVerifyMinScore?: number;
  defaultRuntimePolicy?: RuntimePolicy;
  consolePlacement?: ConsolePlacement;
  storageDir: string;
  tasksDir: string;
  defaultDir: string;
  settingsFile: string;
  storageRoots: string[];
}
export type NodeKind = "goal" | "intent" | "fact" | "finding";
export interface GraphNode {
  id: string;
  kind: NodeKind;
  title: string;
  status: string;
  raw: Intent | Fact | Finding | null;
  x: number;
  y: number;
}
export interface GraphEdge {
  source: string;
  target: string;
  label: string;
}
