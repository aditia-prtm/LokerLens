import { findCanonicalSkill } from "./canonical-skills";
import { IMPORTANCE_WEIGHTS } from "./constants";
import type {
  ExtractedSkill,
  MatchResult,
  SkillLevel,
  SkillMatchItem,
} from "./types";

export function calcMatch(
  skills: ExtractedSkill[],
  userLevels: Record<string, SkillLevel>,
): MatchResult {
  if (skills.length === 0) {
    return { score: 0, matched: [], gaps: [] };
  }

  let weightedSum = 0;
  let totalWeight = 0;
  const matched: SkillMatchItem[] = [];
  const gaps: SkillMatchItem[] = [];

  for (const skill of skills) {
    const rawLevel = userLevels[skill.name] ?? 0;
    const userLevel = Math.max(0, Math.min(4, Math.round(rawLevel))) as SkillLevel;
    const ratio = Math.min(userLevel / skill.minLevel, 1);
    const weight = IMPORTANCE_WEIGHTS[skill.importance];

    weightedSum += ratio * weight;
    totalWeight += weight;

    const canonical = findCanonicalSkill(skill.name);
    const item: SkillMatchItem = {
      name: skill.name,
      category: skill.category,
      importance: skill.importance,
      minLevel: skill.minLevel,
      userLevel,
      ratio,
      hasRoadmap: canonical?.has_roadmap ?? false,
    };

    if (ratio < 1) {
      gaps.push(item);
    } else {
      matched.push(item);
    }
  }

  // Sort gaps: required first, then largest deficit
  gaps.sort((a, b) => {
    if (a.importance !== b.importance) {
      return a.importance === "required" ? -1 : 1;
    }
    return a.ratio - b.ratio;
  });

  const score = totalWeight > 0 ? Math.round((weightedSum / totalWeight) * 100) : 0;
  return { score, matched, gaps };
}
