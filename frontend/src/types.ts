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
  active?: boolean;
  terminationStatus?: 'stopping' | 'failed' | 'complete' | null;
  terminationError?: string | null;
  updatedAt?: string;
  artifactDir?: string;
}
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
  goalMet?: boolean;
  scope?: unknown;
  constraints?: string[];
  workerLimit?: number | null;
  workerQueueDepth?: number;
  roleModels?: RoleModels;
  verifyMinScore?: number;
  runtimePolicy?: RuntimePolicy;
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
  verifyFinding(taskId: string, findingId: string): Promise<{ findingId: string; status: string; queued?: boolean }>;
}
export interface StorageUsage {
  root: string;
  measuredAt: number;
  tasks: { count: number; bytes: number; partial: boolean };
  trash: { count: number; bytes: number; partial: boolean; records: {
    taskId: string; bytes: number; modifiedAt: number; partial: boolean;
  }[] };
}
export interface StorageSettings {
  defaultWorkerLimit: number | null;
  defaultRoleModels?: RoleModels;
  defaultVerifyMinScore?: number;
  defaultRuntimePolicy?: RuntimePolicy;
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
