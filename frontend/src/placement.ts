import { useSyncExternalStore } from "react";
import type { ConsolePlacement } from "./types";

const STORAGE_KEY = "vulfinder:consolePlacement";

export function isConsolePlacement(value: unknown): value is ConsolePlacement {
  return value === "both" || value === "center" || value === "sidebar";
}

export function normalizePlacement(value: unknown): ConsolePlacement {
  return isConsolePlacement(value) ? value : "both";
}

export function placementTargets(placement: ConsolePlacement): {
  center: boolean;
  sidebar: boolean;
} {
  return {
    center: placement === "both" || placement === "center",
    sidebar: placement === "both" || placement === "sidebar",
  };
}

function readCachedPlacement(): ConsolePlacement {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (isConsolePlacement(raw)) return raw;
    }
  } catch {
    // localStorage may be unavailable in sandboxed or SSR contexts.
  }
  return "both";
}

function writeCachedPlacement(next: ConsolePlacement): void {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, next);
    }
  } catch {
    // Ignore storage write restrictions.
  }
}

let currentPlacement: ConsolePlacement = readCachedPlacement();
const listeners = new Set<() => void>();
let syncInFlight: Promise<ConsolePlacement> | null = null;

export const placementStore = {
  getSnapshot(): ConsolePlacement {
    return currentPlacement;
  },
  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  set(value: unknown): ConsolePlacement {
    const next = normalizePlacement(value);
    writeCachedPlacement(next);
    if (next !== currentPlacement) {
      currentPlacement = next;
      for (const listener of [...listeners]) listener();
    }
    return currentPlacement;
  },
  syncFromServer(): Promise<ConsolePlacement> {
    if (typeof fetch !== "function") return Promise.resolve(currentPlacement);
    if (syncInFlight) return syncInFlight;
    syncInFlight = fetch("/vulfinder/api/settings", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((body) => {
        if (body && isConsolePlacement(body.consolePlacement)) {
          return placementStore.set(body.consolePlacement);
        }
        return currentPlacement;
      })
      .catch(() => currentPlacement)
      .finally(() => {
        syncInFlight = null;
      });
    return syncInFlight;
  },
};

export function useConsolePlacement(): ConsolePlacement {
  return useSyncExternalStore(
    placementStore.subscribe,
    placementStore.getSnapshot,
    placementStore.getSnapshot,
  );
}
