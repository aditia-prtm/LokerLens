import { findCanonicalSkill } from "./canonical-skills";
import type {
  CvExtractedSkill,
  ExtractedSkill,
  ExtractionResult,
  RequiredSkillLevel,
  SkillImportance,
} from "./types";

function clampRequiredLevel(value: unknown, fallback: RequiredSkillLevel = 2): RequiredSkillLevel {
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  const rounded = Math.round(num);
  if (rounded < 1) return 1;
  if (rounded > 4) return 4;
  return rounded as RequiredSkillLevel;
}

function normalizeImportance(value: unknown): SkillImportance {
  return value === "nice_to_have" ? "nice_to_have" : "required";
}

export function validateExtraction(raw: unknown): ExtractionResult | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;

  const rawTitle = typeof obj.jobTitle === "string" ? obj.jobTitle.trim() : "";
  const jobTitle = rawTitle.length > 0 ? rawTitle.slice(0, 120) : "Posisi Lowongan";

  if (!Array.isArray(obj.skills)) return null;

  const deduped = new Map<string, ExtractedSkill>();

  for (const item of obj.skills) {
    if (!item || typeof item !== "object") continue;
    const entry = item as Record<string, unknown>;
    if (typeof entry.name !== "string") continue;

    const canonical = findCanonicalSkill(entry.name);
    if (!canonical) continue;

    const importance = normalizeImportance(entry.importance);
    const minLevel = clampRequiredLevel(entry.minLevel, 2);

    const existing = deduped.get(canonical.name);
    if (!existing) {
      deduped.set(canonical.name, {
        name: canonical.name,
        category: canonical.category,
        importance,
        minLevel,
      });
    } else {
      deduped.set(canonical.name, {
        name: canonical.name,
        category: canonical.category,
        importance:
          existing.importance === "required" || importance === "required"
            ? "required"
            : "nice_to_have",
        minLevel: Math.max(existing.minLevel, minLevel) as RequiredSkillLevel,
      });
    }
  }

  return {
    jobTitle,
    skills: Array.from(deduped.values()),
  };
}

export function validateCvExtraction(raw: unknown): CvExtractedSkill[] | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  if (!Array.isArray(obj.skills)) return null;

  const deduped = new Map<string, CvExtractedSkill>();

  for (const item of obj.skills) {
    if (!item || typeof item !== "object") continue;
    const entry = item as Record<string, unknown>;
    if (typeof entry.name !== "string") continue;

    const canonical = findCanonicalSkill(entry.name);
    if (!canonical) continue;

    const level = clampRequiredLevel(entry.level, 2);
    const existing = deduped.get(canonical.name);
    if (!existing || level > existing.level) {
      deduped.set(canonical.name, { name: canonical.name, level });
    }
  }

  return Array.from(deduped.values());
}
