import type { ExtractionResult, MatchResult, SkillLevel } from "./types";

const STORAGE_KEY = "lokerlens_analyze_session_v1";

export interface AnalyzeSession {
  runId: string;
  jobText: string;
  extraction: ExtractionResult;
  userLevels: Record<string, SkillLevel>;
  prefilledCount?: number;
  result?: MatchResult | null;
  explanation?: string | null;
  explainedRunId?: string | null;
  savedRunId?: string | null;
}

export function loadAnalyzeSession(): AnalyzeSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AnalyzeSession;
    if (!parsed || typeof parsed !== "object" || !parsed.extraction) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveAnalyzeSession(session: AnalyzeSession): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearAnalyzeSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function createRunId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
