import type { Snapshot, GraphNode, GraphEdge } from "./types";

export const NODE_WIDTH = 168;
export const NODE_HEIGHT = 92;
const COLUMN_STEP = NODE_WIDTH + 64;
const ROW_STEP = NODE_HEIGHT + 28;
const PADDING = 24;

// Derive only relationships provided by the snapshot. Intent.parentIds points
// to facts/findings, NOT to intents. Facts and findings expose their origin intentId.
export function buildGraph(s: Snapshot) {
  const root = `task:${s.taskId}`;
  const nodes: GraphNode[] = [
    {
      id: root,
      kind: "goal",
      title: s.title || s.goal,
      status: s.status,
      raw: null,
      x: 0,
      y: 0,
    },
    ...s.intents.map((i) => ({
      id: i.id,
      kind: "intent" as const,
      title: i.summary,
      status: i.status,
      raw: i,
      x: 0,
      y: 0,
    })),
    ...s.facts.map((f) => ({
      id: f.id,
      kind: "fact" as const,
      title: f.summary,
      status: f.confidence || "observed",
      raw: f,
      x: 0,
      y: 0,
    })),
    ...s.findings.map((f) => ({
      id: f.id,
      kind: "finding" as const,
      title: f.title,
      status: f.status,
      raw: f,
      x: 0,
      y: 0,
    })),
  ];
  const ids = new Set(nodes.map((n) => n.id));
  const edges: GraphEdge[] = [];
  const add = (source: string, target: string, label: string) => {
    if (
      source !== target &&
      ids.has(source) &&
      ids.has(target) &&
      !edges.some((e) => e.source === source && e.target === target)
    )
      edges.push({ source, target, label });
  };
  for (const i of s.intents) {
    if (!i.parentIds?.length) add(root, i.id, "规划");
    for (const p of i.parentIds ?? []) add(p, i.id, "派生");
  }
  for (const f of s.facts) if (f.intentId) add(f.intentId, f.id, "产出");
  for (const f of s.findings) if (f.intentId) add(f.intentId, f.id, "发现");
  const factIds = new Set(s.facts.map((f) => f.id));
  for (const finding of s.findings) {
    for (const id of finding.factIds ?? []) {
      if (factIds.has(id)) add(id, finding.id, "支撑");
    }
  }
  for (const e of s.edges ?? [])
    add(
      e.src ?? e.source ?? "",
      e.dst ?? e.target ?? "",
      (
        {
          yields: "产出",
          derived_from: "派生",
          proves: "证明",
          spawns: "规划",
          supports: "支撑",
        } as Record<string, string>
      )[e.rel ?? ""] ??
        e.rel ??
        "关联",
    );
  // Cycle-safe layering; retain edges but skip back-edges for layout.
  const levels = new Map<string, number>();
  const visit = (id: string, path: Set<string>): number => {
    if (levels.has(id)) return levels.get(id)!;
    if (path.has(id)) return 0;
    const next = new Set(path).add(id);
    const parents = edges.filter((e) => e.target === id && !next.has(e.source));
    const level = parents.length
      ? Math.max(...parents.map((e) => visit(e.source, next))) + 1
      : 0;
    levels.set(id, level);
    return level;
  };
  nodes.forEach((n) => visit(n.id, new Set()));
  const last = Math.max(0, ...levels.values());
  // Unlinked results have their own column; never imply an unprovided causal edge.
  nodes
    .filter(
      (n) =>
        n.kind === "finding" &&
        !edges.some((e) => e.source === n.id || e.target === n.id),
    )
    .forEach((n) => levels.set(n.id, last + 1));
  const columns = new Map<number, GraphNode[]>();
  nodes.forEach((n) => {
    const l = levels.get(n.id) ?? 0;
    columns.set(l, [...(columns.get(l) ?? []), n]);
  });
  const maxNodes = Math.max(1, ...[...columns.values()].map((c) => c.length));
  const height = PADDING * 2 + NODE_HEIGHT + (maxNodes - 1) * ROW_STEP;
  const byId = new Map(nodes.map((n) => [n.id, n]));
  // Keep children with the same upstream near each other to reduce crossings.
  const upstreamY = (node: GraphNode) => {
    const parents = edges
      .filter((e) => e.target === node.id)
      .map((e) => byId.get(e.source)!);
    return parents.length
      ? parents.reduce((sum, parent) => sum + parent.y + NODE_HEIGHT / 2, 0) /
          parents.length
      : height / 2;
  };
  [...columns]
    .sort(([a], [b]) => a - b)
    .forEach(([level, column]) => {
      column.sort((a, b) => upstreamY(a) - upstreamY(b));
      column.forEach((n, index) => {
        n.x = PADDING + level * COLUMN_STEP;
        n.y =
          (height - (NODE_HEIGHT + (column.length - 1) * ROW_STEP)) / 2 +
          index * ROW_STEP;
      });
    });
  return {
    nodes,
    edges,
    width:
      PADDING * 2 + NODE_WIDTH + Math.max(0, ...columns.keys()) * COLUMN_STEP,
    height,
  };
}
export function traceNodes(id: string | null, edges: GraphEdge[]) {
  const result = new Set<string>();
  const walk = (key: string, direction: "source" | "target") => {
    const seen = new Set<string>([key]);
    const queue = [key];
    while (queue.length) {
      const current = queue.shift()!;
      for (const edge of edges) {
        if (edge[direction] !== current) continue;
        const other = edge[direction === "source" ? "target" : "source"];
        if (!seen.has(other)) {
          seen.add(other);
          result.add(other);
          queue.push(other);
        }
      }
    }
  };
  if (id) {
    result.add(id);
    walk(id, "source");
    walk(id, "target");
  }
  return result;
}
